// AGK ERP - Supabase connection. This file must load before app.js.
(function () {
  const url = 'https://fvrvdqtufsiynqculmmo.supabase.co';
  const key = 'sb_publishable_a-0l-dmu59SYnt-dzjUP-A_MV4kccGl';
  if (!window.supabase || typeof window.supabase.createClient !== 'function') {
    window.agkSupabaseError = 'Supabase library failed to load. Check your network or content blocker.';
    return;
  }
  window.supabaseClient = window.supabase.createClient(url, key);
})();
