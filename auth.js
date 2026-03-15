var SB_URL = 'https://elwgccesbvurbzaugsqz.supabase.co';
var SB_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVsd2djY2VzYnZ1cmJ6YXVnc3F6Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzM1MjkyMDIsImV4cCI6MjA4OTEwNTIwMn0.UqUS55OcAfFIwFjJvE03tFcv1ypabHs7pKRpy5bwNXk';

var sbClient = window.supabase.createClient(SB_URL, SB_KEY);

function showAlert(id, msg, type) {
  if (!type) type = 'error';
  var el = document.getElementById(id);
  if (!el) return;
  el.textContent = msg;
  el.className = 'alert alert-' + type + ' show';
}

function clearAlert(id) {
  var el = document.getElementById(id);
  if (!el) return;
  el.className = 'alert';
  el.textContent = '';
}

function setLoading(btnId, loading, origText) {
  var btn = document.getElementById(btnId);
  if (!btn) return;
  if (loading) {
    btn.disabled = true;
    btn.innerHTML = '<span class="spinner"></span>';
  } else {
    btn.disabled = false;
    btn.textContent = origText;
  }
}

function getUserName(user) {
  var meta = user.user_metadata || {};
  return meta.full_name || meta.name || user.email.split('@')[0];
}
