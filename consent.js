/* Google Analytics loads only after the visitor accepts. */
(function () {
  var ID = 'G-B9W2M5V7GV', KEY = 'beta-analytics-consent', memory = null, loaded = false, bar;
  function read() { try { return localStorage.getItem(KEY) || memory; } catch (e) { return memory; } }
  function save(v) { memory = v; try { localStorage.setItem(KEY, v); } catch (e) {} }
  function load() {
    window['ga-disable-' + ID] = false;
    if (loaded) return;
    loaded = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { dataLayer.push(arguments); };
    gtag('js', new Date());
    gtag('config', ID, { allow_google_signals: false, allow_ad_personalization_signals: false });
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + ID;
    document.head.appendChild(s);
  }
  function stop() {
    window['ga-disable-' + ID] = true;
    var parts = location.hostname.split('.'), domains = [''];
    while (parts.length > 1) { domains.push('; domain=.' + parts.join('.')); parts.shift(); }
    document.cookie.split(';').forEach(function (c) {
      var name = c.split('=')[0].trim();
      if (name.indexOf('_ga') !== 0) return;
      domains.forEach(function (d) { document.cookie = name + '=; Max-Age=0; path=/' + d; });
    });
  }
  function hide() { if (bar) { bar.remove(); bar = null; } }
  function choose(v) { save(v); hide(); if (v === 'granted') load(); else stop(); }
  function show() {
    if (bar) return;
    bar = document.createElement('div');
    bar.className = 'consent';
    bar.setAttribute('role', 'region');
    bar.setAttribute('aria-label', 'Cookie consent');
    bar.innerHTML = '<p>We would like to use Google Analytics cookies to measure how this website is used. <a href="/privacy.html">Privacy and cookies</a></p>' +
      '<div><button type="button" data-v="granted">Accept</button><button type="button" data-v="denied">Reject</button></div>';
    bar.addEventListener('click', function (e) { var v = e.target.getAttribute('data-v'); if (v) choose(v); });
    document.body.appendChild(bar);
  }
  var style = document.createElement('style');
  style.textContent = '.consent{position:fixed;z-index:5;left:16px;right:16px;bottom:16px;max-width:640px;margin:0 auto;background:#3b3c44;border:1px solid var(--rule);border-radius:8px;padding:16px 20px;display:flex;flex-wrap:wrap;gap:12px 20px;align-items:center;justify-content:space-between;font-size:14px;line-height:21px}' +
    '.consent p{margin:0;flex:1 1 280px;color:var(--text)}.consent a{color:inherit}.consent div{display:flex;gap:8px}' +
    '.consent button{font:inherit;font-weight:600;min-width:96px;padding:9px 16px;border-radius:4px;border:1px solid var(--sea);background:var(--sea);color:var(--ink);cursor:pointer}' +
    '.linkbtn{font:inherit;color:inherit;background:none;border:0;padding:0;text-decoration:underline;cursor:pointer}';
  document.head.appendChild(style);
  document.querySelectorAll('[data-cookie-settings]').forEach(function (b) { b.addEventListener('click', show); });
  var choice = read();
  if (choice === 'granted') load(); else if (choice !== 'denied') show();
})();
