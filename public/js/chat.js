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
  ['scroll', 'click', 'mousemove', 'touchstart', 'keydown'].forEach(function (e) {
    document.addEventListener(e, go, { once: true, passive: true });
  });
})();
