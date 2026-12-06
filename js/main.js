/* js/main.js – shared helpers (all pages) */
function showToast(message) {
  var el = document.getElementById('siteToast');
  if (!el) return;
  document.getElementById('toastMessage').textContent = message;
  bootstrap.Toast.getOrCreateInstance(el, { delay: 3000 }).show();
}
$(function () { $('.year').text(new Date().getFullYear()); });