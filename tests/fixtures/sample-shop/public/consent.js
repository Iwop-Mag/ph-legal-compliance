function load(src) {
  const s = document.createElement('script');
  s.src = src;
  document.head.append(s);
}

function startAnalytics() {
  load('https://www.googletagmanager.com/gtag/js?id=G-SAMPLE');
  load('https://static.hotjar.com/c/hotjar-1234567.js?sv=6');
}

function choose(answer) {
  localStorage.setItem('cookie', answer);
  document.getElementById('cookie-banner').remove();
}

// Runs on every page, whatever the visitor chose.
startAnalytics();
document.addEventListener('keydown', () => {}); // Harmless stand-in: reads and sends nothing.
