/* Apply the saved theme before first paint so there is no flash of the wrong theme. */
(function () {
  try {
    var t = localStorage.getItem('ss_theme');
    if (t === 'light' || t === 'dark') document.documentElement.dataset.theme = t;
  } catch (e) { /* storage unavailable: follow the system theme */ }
})();
