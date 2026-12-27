// Runs before the first paint, so the page never flashes the wrong colors. Theme.tsx takes over from here.
// It is a file of its own because the security rules in firebase.json allow no script inside the page.
(function () {
  var theme = null;
  try {
    theme = localStorage.getItem('theme');
  } catch (e) {
    // The browser blocks storage, so follow the device.
  }
  if (theme !== 'dark' && theme !== 'light') {
    theme = matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  document.documentElement.dataset.theme = theme;
})();
