/* mySites.guru live chat (chat.mysites.guru, site "philtaylor"). w.js reads a cached status.json and does nothing
   more unless Phil is at his desk; it sets no cookies. Loaded on the first interaction so idle page views cost nothing. */
(function () {
  'use strict';
  var loaded = false;
  function go() {
    if (loaded) return;
    loaded = true;
    var s = document.createElement('script');
    s.src = 'https://chat.mysites.guru/w.js';
    s.async = true;
    s.setAttribute('data-site', 'philtaylor');
    document.body.appendChild(s);
  }
  // "Phil is online now" line under the About text: w.js reports desk state with 'mgchat:state' and opens on 'mgchat:start'.
  document.addEventListener('mgchat:state', function (e) {
    var p = document.getElementById('chat-online');
    if (p) p.hidden = !(e.detail && e.detail.desk);
  });
  document.addEventListener('click', function (e) {
    if (!e.target.closest || !e.target.closest('#chat-start')) return;
    e.preventDefault();
    document.dispatchEvent(new Event('mgchat:start'));
  });
  ['scroll', 'click', 'mousemove', 'touchstart', 'keydown'].forEach(function (e) {
    document.addEventListener(e, go, { once: true, passive: true });
  });
})();
