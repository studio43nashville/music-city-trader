/*
USAGE: Include <link rel="stylesheet" href="/mct-shared.css"> in <head>
and <script src="/mct-shared.js" defer></script>. Replace existing headers and
mobile menus rather than adding a second navigation. Use this exact structure;
the menu ID must be unique per page. The unhidden menu is a no-JS fallback.

<header class="mct-shared-header">
  <nav class="mct-nav" aria-label="Main navigation">
    <a class="mct-logo" href="/" aria-label="Music City Trader home"><img src="/music-city-trader-logo.png" alt=""></a>
    <button class="mct-menu-toggle" type="button" aria-expanded="false" aria-controls="mct-main-menu">Menu</button>
    <ul class="mct-nav-links" id="mct-main-menu">
      <li><a href="/">Home</a></li>
      <li><a href="/journal/">Futures</a></li>
      <li><a href="/forex/">Forex</a></li>
      <li><a href="/binaryoptions/">Binary</a></li>
      <li><a href="https://www.youtube.com/@musiccitytrader">YouTube</a></li>
      <li><a href="/blog/">Blog</a></li>
      <li><a href="https://www.skool.com/music-city-trader-1427">Trader Tribe</a></li>
    </ul>
  </nav>
</header>

Place this immediately before the footer on each page:
<aside class="mct-tribe-promo" aria-label="Trader Tribe">
  <div class="mct-tribe-inner">
    <div class="mct-tribe-copy"><h2 class="mct-tribe-title">JOIN THE TRADER TRIBE</h2><p class="mct-tribe-text">Connect with other traders and follow the journey.</p></div>
    <a class="mct-tribe-link" href="https://www.skool.com/music-city-trader-1427">Join the Trader Tribe</a>
  </div>
</aside>
Optionally add aria-current="page" to the active link. Do not add hidden to
the menu in HTML: this keeps links usable when JavaScript is unavailable.
*/
(function () {
  'use strict';
  function init() {
    document.querySelectorAll('.mct-shared-header').forEach(function (header) {
      var button = header.querySelector('.mct-menu-toggle');
      var menu = header.querySelector('.mct-nav-links');
      if (!button || !menu || !menu.id || button.getAttribute('aria-controls') !== menu.id) return;
      var mobile = window.matchMedia('(max-width: 1050px)');
      function setOpen(open, returnFocus) {
        button.setAttribute('aria-expanded', String(open));
        menu.hidden = mobile.matches && !open;
        if (returnFocus) button.focus();
      }
      setOpen(false, false);
      header.classList.add('mct-nav-ready');
      button.addEventListener('click', function () {
        setOpen(button.getAttribute('aria-expanded') !== 'true', false);
      });
      document.addEventListener('click', function (event) {
        if (mobile.matches && !header.contains(event.target) && button.getAttribute('aria-expanded') === 'true') setOpen(false, false);
      });
      document.addEventListener('keydown', function (event) {
        if (event.key === 'Escape' && mobile.matches && button.getAttribute('aria-expanded') === 'true') {
          event.preventDefault();
          setOpen(false, true);
        }
      });
      menu.addEventListener('click', function (event) {
        if (event.target.closest('a')) setOpen(false, false);
      });
      function onResize() {
        var wasFocused = menu.contains(document.activeElement);
        setOpen(false, mobile.matches && wasFocused);
      }
      if (mobile.addEventListener) mobile.addEventListener('change', onResize);
      else mobile.addListener(onResize);
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
}());
