/* =============================================================
   Pest Control Unit — site configuration
   The only file you need to edit to change where leads go.
   No rebuild required — save and re-upload this file.
   ============================================================= */
window.PCU_CONFIG = {

  /* Supabase edge function that stores the enquiry in the database
     and emails a notification to the business inbox. */
  formEndpoint: 'https://dqsyirnbpoklefvdxsin.supabase.co/functions/v1/submit-lead',

  /* Fallback inbox — used only if the endpoint above is unreachable,
     in which case the visitor's email app opens pre-filled so the
     enquiry is never simply lost. */
  email: 'info@primepestsolutions.au'
};
