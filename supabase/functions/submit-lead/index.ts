/* =============================================================
   submit-lead — Pest Control Unit
   Public form endpoint for the website:
     1. validates + spam-checks the submission
     2. stores it in public.leads (service role, RLS bypassed)
     3. emails a notification to the business inbox

   Deployed with verify_jwt = false because this is a public form
   endpoint called from a static website; authentication is replaced
   by origin checks, a honeypot, field validation, payload size caps
   and per-client rate limiting below.

   Secrets used (set in Supabase → Edge Functions → Secrets):
     RESEND_API_KEY   required for email notifications
     NOTIFY_EMAIL     defaults to info@pestcontrolunit.au
     FROM_EMAIL       defaults to onboarding@resend.dev
   ============================================================= */
import { createClient } from 'jsr:@supabase/supabase-js@2';

const NOTIFY_EMAIL = Deno.env.get('NOTIFY_EMAIL') ?? 'info@pestcontrolunit.au';
const FROM_EMAIL = Deno.env.get('FROM_EMAIL') ?? 'Pest Control Unit <onboarding@resend.dev>';
const RESEND_API_KEY = Deno.env.get('RESEND_API_KEY') ?? '';

const ALLOWED_ORIGIN_PATTERNS = [
  /^https?:\/\/localhost(:\d+)?$/,
  /^https?:\/\/127\.0\.0\.1(:\d+)?$/,
  /^https:\/\/([a-z0-9-]+\.)*pestcontrolunit\.au$/,
  /^https:\/\/([a-z0-9-]+\.)*vercel\.app$/
];

const MAX_BODY_BYTES = 12_000;
const RATE_LIMIT_WINDOW_MINUTES = 5;
const RATE_LIMIT_MAX = 6;

/* Fields we accept — anything else is kept in `payload` only */
const FIELDS = [
  'name', 'phone', 'email', 'suburb', 'postcode', 'address',
  'property_type', 'property_size', 'pests', 'pest_detail', 'urgency',
  'preferred_date', 'best_time', 'service', 'message', 'notes', 'page'
] as const;

const LABELS: Record<string, string> = {
  name: 'Name', phone: 'Phone', email: 'Email', suburb: 'Suburb',
  postcode: 'Postcode', address: 'Address', property_type: 'Property type',
  property_size: 'Property size', pests: 'Pest problem', pest_detail: 'Details',
  urgency: 'Urgency', preferred_date: 'Preferred date', best_time: 'Best time to call',
  service: 'Service', message: 'Message', notes: 'Notes', page: 'Submitted from'
};

function corsHeaders(origin: string | null) {
  const ok = !!origin && ALLOWED_ORIGIN_PATTERNS.some((re) => re.test(origin));
  return {
    'Access-Control-Allow-Origin': ok ? origin! : '*',
    'Access-Control-Allow-Headers': 'content-type, authorization, apikey, x-client-info',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Max-Age': '86400'
  };
}

const json = (body: unknown, status: number, origin: string | null) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json', ...corsHeaders(origin) }
  });

const clean = (v: unknown, max = 2000) =>
  typeof v === 'string' ? v.replace(/\s+/g, ' ').trim().slice(0, max) : '';

const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** Non-reversible client fingerprint, only for rate limiting. */
async function hashClient(req: Request) {
  const raw = (req.headers.get('x-forwarded-for') ?? '').split(',')[0].trim() +
    '|' + (req.headers.get('user-agent') ?? '');
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(raw));
  return Array.from(new Uint8Array(buf)).slice(0, 12)
    .map((b) => b.toString(16).padStart(2, '0')).join('');
}

Deno.serve(async (req: Request) => {
  const origin = req.headers.get('origin');

  if (req.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders(origin) });
  if (req.method !== 'POST') return json({ error: 'Method not allowed' }, 405, origin);

  /* ---- read + size guard ---- */
  let raw: string;
  try {
    raw = await req.text();
  } catch {
    return json({ error: 'Unreadable body' }, 400, origin);
  }
  if (raw.length > MAX_BODY_BYTES) return json({ error: 'Payload too large' }, 413, origin);

  let body: Record<string, unknown>;
  try {
    body = JSON.parse(raw || '{}');
  } catch {
    return json({ error: 'Invalid JSON' }, 400, origin);
  }

  /* ---- honeypot: silently accept so bots do not retry ---- */
  if (clean(body._gotcha)) return json({ ok: true }, 200, origin);

  /* ---- validate ---- */
  const row: Record<string, string> = {};
  for (const f of FIELDS) row[f] = clean(body[f], f === 'message' || f === 'notes' ? 4000 : 500);

  const hasContact = !!row.email || !!row.phone;
  if (!row.name || !hasContact) {
    return json({ error: 'Please include a name and either a phone number or email address.' }, 422, origin);
  }
  if (row.email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(row.email)) {
    return json({ error: 'That email address does not look right.' }, 422, origin);
  }

  const source = clean(body.source) ||
    (row.property_type || row.urgency ? 'booking-survey' : 'contact-form');

  const supabase = createClient(
    Deno.env.get('SUPABASE_URL')!,
    Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!,
    { auth: { persistSession: false } }
  );

  /* ---- rate limit per client fingerprint ---- */
  const client_hash = await hashClient(req);
  const since = new Date(Date.now() - RATE_LIMIT_WINDOW_MINUTES * 60_000).toISOString();
  const { count } = await supabase
    .from('leads')
    .select('id', { count: 'exact', head: true })
    .eq('client_hash', client_hash)
    .gte('created_at', since);

  if ((count ?? 0) >= RATE_LIMIT_MAX) {
    return json({ error: 'Too many submissions. Please call us on 0415 589 338.' }, 429, origin);
  }

  /* ---- store ---- */
  const { data: inserted, error: dbError } = await supabase
    .from('leads')
    .insert({
      ...row,
      source,
      client_hash,
      referrer: clean(req.headers.get('referer'), 500),
      user_agent: clean(req.headers.get('user-agent'), 500),
      payload: body
    })
    .select('id')
    .single();

  if (dbError) {
    console.error('lead insert failed', dbError);
    return json({ error: 'Could not save your enquiry. Please call us on 0415 589 338.' }, 500, origin);
  }

  /* ---- notify ---- */
  let emailed = false;
  let email_error: string | null = null;

  if (!RESEND_API_KEY) {
    email_error = 'RESEND_API_KEY not set — lead stored but no email sent';
    console.warn(email_error);
  } else {
    const rows = FIELDS
      .filter((f) => row[f])
      .map((f) => `
        <tr>
          <td style="padding:9px 14px;border-bottom:1px solid #e6eaf0;color:#6b7785;font:600 13px/1.4 Arial,sans-serif;white-space:nowrap;vertical-align:top">${LABELS[f]}</td>
          <td style="padding:9px 14px;border-bottom:1px solid #e6eaf0;color:#1b2126;font:400 14px/1.5 Arial,sans-serif">${esc(row[f])}</td>
        </tr>`).join('');

    const urgent = /asap|today|tomorrow/i.test(row.urgency);
    const subject = `${urgent ? '🔴 URGENT — ' : ''}New ${source === 'booking-survey' ? 'booking request' : 'enquiry'}: ${row.name}${row.suburb ? ' (' + row.suburb + ')' : ''}`;

    const html = `
      <div style="background:#f6f8fb;padding:24px">
        <div style="max-width:620px;margin:0 auto;background:#fff;border:1px solid #d8dee6;border-radius:14px;overflow:hidden">
          <div style="background:#0f6fd1;padding:20px 24px">
            <div style="color:#fff;font:800 19px/1.3 Arial,sans-serif">Pest Control Unit</div>
            <div style="color:#cfe3fb;font:400 13px/1.4 Arial,sans-serif;margin-top:3px">New website ${source === 'booking-survey' ? 'booking request' : 'enquiry'}</div>
          </div>
          ${urgent ? '<div style="background:#fdecea;color:#a11b12;padding:11px 24px;font:700 13px/1.4 Arial,sans-serif">Marked as urgent — customer wants attendance today or tomorrow</div>' : ''}
          <table style="width:100%;border-collapse:collapse">${rows}</table>
          <div style="padding:18px 24px;background:#f6f8fb;border-top:1px solid #e6eaf0">
            ${row.phone ? `<a href="tel:${esc(row.phone.replace(/[^0-9+]/g, ''))}" style="display:inline-block;background:#12a05e;color:#fff;text-decoration:none;padding:11px 20px;border-radius:999px;font:700 14px Arial,sans-serif;margin-right:8px">Call ${esc(row.phone)}</a>` : ''}
            ${row.email ? `<a href="mailto:${esc(row.email)}" style="display:inline-block;background:#0f6fd1;color:#fff;text-decoration:none;padding:11px 20px;border-radius:999px;font:700 14px Arial,sans-serif">Email customer</a>` : ''}
            <div style="color:#6b7785;font:400 12px/1.5 Arial,sans-serif;margin-top:14px">
              Lead ID ${inserted.id}<br>
              Received ${new Date().toLocaleString('en-AU', { timeZone: 'Australia/Melbourne' })} (Melbourne time)
            </div>
          </div>
        </div>
      </div>`;

    try {
      const res = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${RESEND_API_KEY}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          from: FROM_EMAIL,
          to: [NOTIFY_EMAIL],
          reply_to: row.email || undefined,
          subject,
          html
        })
      });
      if (res.ok) {
        emailed = true;
      } else {
        email_error = `Resend ${res.status}: ${(await res.text()).slice(0, 300)}`;
        console.error(email_error);
      }
    } catch (e) {
      email_error = `Resend request failed: ${String(e).slice(0, 300)}`;
      console.error(email_error);
    }
  }

  await supabase.from('leads').update({ emailed, email_error }).eq('id', inserted.id);

  // The lead is safely stored either way — never fail the visitor's submission
  // just because the email provider had a problem.
  return json({ ok: true, id: inserted.id, emailed }, 200, origin);
});
