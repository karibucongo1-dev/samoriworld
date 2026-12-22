/* Samori World consent manager (samori.net). Same behaviour and look as samori.co.uk/consent.js.
 * Optional analytics and affiliate-tracking scripts load ONLY after the visitor clicks "Accept".
 * The choice is stored in localStorage for 12 months, then asked again.
 * This is the karibucongo.com copy: it has its own Travelpayouts ID and a Google Fonts loader.
 * Pages ask for a script by name, before this file loads:
 *   (window.__samoriConsentQueue = window.__samoriConsentQueue || []).push('kc-travelpayouts', 'google-fonts');
 * or with data-load="metricool" on the consent.js tag, or later with window.samoriConsent.load('...').
 */
(function () {
  'use strict';
  var KEY = 'samori_consent_v1';
  var MAX_AGE = 365 * 24 * 60 * 60 * 1000;
  var FONT = "system-ui, -apple-system, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif";
  var me = document.currentScript;

  /* Metricool hash for the main site; a page can override it with data-metricool-hash. */
  var METRICOOL_HASH = (me && me.getAttribute('data-metricool-hash')) || '80ef38afb3ce1d8cbe475d061ec93daa';
  /* Travelpayouts Drive script for the Karibu Congo project (551717, not samori.net's 551169). */
  var TRAVELPAYOUTS_SRC = 'https://emrld.ltd/NTUxNzE3.js?t=551717';
  var FONTS_HREF = 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap';

  var loaders = {
    metricool: function () {
      var s = document.createElement('script');
      s.src = 'https://tracker.metricool.com/resources/be.js';
      s.async = true;
      s.onload = function () {
        if (typeof beTracker !== 'undefined') { beTracker.t({ hash: METRICOOL_HASH }); }
      };
      document.head.appendChild(s);
    },
    /* Not called 'travelpayouts': a browser still holding the older copy of this file would
       load the samori.net ID under that name. An unknown name loads nothing. */
    'kc-travelpayouts': function () {
      var s = document.createElement('script');
      s.src = TRAVELPAYOUTS_SRC;
      s.async = true;
      s.setAttribute('data-cmp-ab', '2');
      document.head.appendChild(s);
    },
    /* Until this runs, pages use the system-ui fallback in their font-family. */
    'google-fonts': function () {
      var l = document.createElement('link');
      l.rel = 'stylesheet';
      l.href = FONTS_HREF;
      document.head.appendChild(l);
    }
  };

  /* Booking widgets (Travelpayouts tpembd.com). The page HTML holds them as
     <script type="text/plain" data-consent-src="...">; they are switched on only after Accept. */
  loaders.widgets = function () {
    var list = document.querySelectorAll('script[data-consent-src]');
    for (var i = 0; i < list.length; i++) {
      var old = list[i];
      var s = document.createElement('script');
      s.async = true;
      s.charset = 'utf-8';
      s.src = old.getAttribute('data-consent-src');
      old.parentNode.replaceChild(s, old);
    }
    var notes = document.querySelectorAll('[data-consent-note]');
    for (var j = 0; j < notes.length; j++) notes[j].parentNode.removeChild(notes[j]);
  };
  /* YouTube videos. The page HTML holds each one as <iframe hidden data-kc-video="..."> with no src,
     next to a [data-kc-video-note] placeholder (title, Accept button, Watch on YouTube link).
     Nothing is fetched from YouTube until the visitor accepts. */
  loaders.videos = function () {
    var list = document.querySelectorAll('iframe[data-kc-video]');
    for (var i = 0; i < list.length; i++) {
      var f = list[i];
      if (!f.getAttribute('src')) f.src = f.getAttribute('data-kc-video');
      f.hidden = false;
    }
    var notes = document.querySelectorAll('[data-kc-video-note]');
    for (var j = 0; j < notes.length; j++) notes[j].parentNode.removeChild(notes[j]);
  };
  function videoButtons() {
    document.addEventListener('click', function (e) {
      var t = e.target;
      var b = t && t.closest ? t.closest('[data-kc-video-accept]') : null;
      if (b) { e.preventDefault(); decide('granted'); }
    });
  }

  function widgetNotes() {
    if (read() === 'granted') return;
    var list = document.querySelectorAll('script[data-consent-src]');
    for (var i = 0; i < list.length; i++) {
      var prev = list[i].previousElementSibling;
      if (!prev || prev.tagName.toLowerCase() !== 'tp-cascoon') continue;
      var p = document.createElement('p');
      p.setAttribute('data-consent-note', '');
      css(p, { margin: '8px 0', padding: '12px 14px', border: '1px dashed rgba(20,20,28,.35)', borderRadius: '8px', font: '400 14px/1.5 ' + FONT });
      p.appendChild(document.createTextNode('This booking search box is provided by a partner and stays hidden until you allow optional partner scripts. '));
      var b = document.createElement('button');
      b.type = 'button';
      b.textContent = 'Cookie settings';
      css(b, { background: 'none', border: '0', padding: '0', color: 'inherit', textDecoration: 'underline', cursor: 'pointer', font: 'inherit' });
      b.addEventListener('click', function () { showBanner(); });
      p.appendChild(b);
      prev.parentNode.insertBefore(p, prev);
    }
  }

  var wanted = [];
  var loaded = {};

  function read() {
    try {
      var o = JSON.parse(localStorage.getItem(KEY) || 'null');
      if (o && (o.v === 'granted' || o.v === 'denied') && (Date.now() - o.t) < MAX_AGE) return o.v;
    } catch (e) {}
    return null;
  }
  function write(v) {
    try { localStorage.setItem(KEY, JSON.stringify({ v: v, t: Date.now() })); } catch (e) {}
  }
  function css(el, s) { for (var k in s) { el.style[k] = s[k]; } return el; }

  function flush() {
    if (read() !== 'granted') return;
    wanted.forEach(function (name) {
      if (loaded[name] || !loaders[name]) return;
      loaded[name] = true;
      loaders[name]();
    });
  }
  function request(names) {
    [].concat(names).forEach(function (name) {
      if (wanted.indexOf(name) === -1) wanted.push(name);
    });
    flush();
  }

  var banner = null;
  function button(label, value) {
    var b = document.createElement('button');
    b.type = 'button';
    b.textContent = label;
    css(b, {
      flex: '1 1 0', minWidth: '120px', padding: '10px 16px', borderRadius: '8px',
      border: '1px solid #14141C', background: '#14141C', color: '#FFFFFF',
      font: '600 14px/1.2 ' + FONT, cursor: 'pointer'
    });
    b.addEventListener('click', function () { decide(value); });
    return b;
  }
  function showBanner() {
    if (banner && banner.isConnected) { banner.querySelector('button').focus(); return; }
    banner = document.createElement('div');
    banner.setAttribute('role', 'region');
    banner.setAttribute('aria-label', 'Cookie consent');
    css(banner, {
      position: 'fixed', left: '16px', right: '16px', bottom: '16px', maxWidth: '640px',
      margin: '0 auto', background: '#FFFFFF', color: '#14141C',
      border: '1px solid rgba(20,20,28,.14)', borderRadius: '12px',
      boxShadow: '0 12px 32px rgba(20,20,28,.18)', padding: '16px 18px',
      zIndex: '2147483000', font: '400 14px/1.55 ' + FONT
    });
    var p = document.createElement('p');
    css(p, { margin: '0 0 12px' });
    p.appendChild(document.createTextNode('We’d like to use optional analytics and affiliate-tracking scripts (Google Analytics, Metricool and Travelpayouts) and show YouTube videos. They only load if you accept. '));
    var a = document.createElement('a');
    a.href = '/privacy/';
    a.textContent = 'Privacy policy';
    css(a, { color: 'inherit', textDecoration: 'underline' });
    p.appendChild(a);
    var row = document.createElement('div');
    css(row, { display: 'flex', gap: '10px', flexWrap: 'wrap' });
    row.appendChild(button('Reject', 'denied'));
    row.appendChild(button('Accept', 'granted'));
    banner.appendChild(p);
    banner.appendChild(row);
    document.body.appendChild(banner);
    /* Next.js hydration can remove nodes added to <body> before it finishes.
       Put the banner back until the visitor makes a choice. */
    if (window.MutationObserver) {
      var keep = new MutationObserver(function () {
        if (!banner) { keep.disconnect(); return; }
        if (!banner.isConnected && read() === null) document.body.appendChild(banner);
      });
      keep.observe(document.documentElement, { childList: true, subtree: true });
      setTimeout(function () { keep.disconnect(); }, 15000);
    }
  }
  function hideBanner() {
    if (banner && banner.parentNode) banner.parentNode.removeChild(banner);
    banner = null;
  }
  function decide(v) {
    var anyLoaded = Object.keys(loaded).length > 0;
    write(v);
    hideBanner();
    if (v === 'granted') { flush(); }
    else if (anyLoaded) { location.reload(); }  /* withdrawing: reload so the scripts stop */
  }

  function footerLinks() {
    var f = document.querySelector('footer');
    if (!f || f.querySelector('[data-samori-legal]')) return;
    var host = f.querySelector('.wrap') ||
      (f.firstElementChild && f.firstElementChild.tagName === 'DIV' ? f.firstElementChild : f);
    var d = document.createElement('div');
    d.setAttribute('data-samori-legal', '');
    css(d, { marginTop: '10px', fontSize: '12px', opacity: '.85' });
    var aAbout = document.createElement('a');
    aAbout.href = '/about/';
    aAbout.textContent = 'About';
    var aContact = document.createElement('a');
    aContact.href = '/contact/';
    aContact.textContent = 'Contact';
    var a1 = document.createElement('a');
    a1.href = '/privacy/';
    a1.textContent = 'Privacy';
    var a2 = document.createElement('a');
    a2.href = '#';
    a2.textContent = 'Cookie settings';
    a2.addEventListener('click', function (e) { e.preventDefault(); showBanner(); });
    [aAbout, aContact, a1, a2].forEach(function (x) { css(x, { color: 'inherit', textDecoration: 'underline' }); });
    d.appendChild(aAbout);
    d.appendChild(document.createTextNode(' · '));
    d.appendChild(aContact);
    d.appendChild(document.createTextNode(' · '));
    d.appendChild(a1);
    d.appendChild(document.createTextNode(' · '));
    d.appendChild(a2);
    /* Company details: operator, company number and registered office. */
    var co = document.createElement('div');
    co.setAttribute('data-samori-company', '');
    css(co, { marginTop: '6px' });
    co.textContent = 'Karibu Congo is run by Samori Ltd, registered in England and Wales, no. 17363551. ' +
      'Registered office: 2c Whitefriars Drive, Harrow, HA3 5HN, United Kingdom.';
    d.appendChild(co);
    host.appendChild(d);
  }

  window.samoriConsent = { open: showBanner, status: read, load: request };

  /* The footer on karibucongo.com is rendered by React. If the footer line is added before the page
     has hydrated, React removes it again, so keep checking and put it back until it stays. */
  function watchFooter() {
    var timer = null;
    function check() {
      timer = null;
      var f = document.querySelector('footer');
      if (f && !f.querySelector('[data-samori-legal]')) footerLinks();
    }
    function schedule() { if (timer === null) timer = setTimeout(check, 300); }
    try { new MutationObserver(schedule).observe(document.documentElement, { childList: true, subtree: true }); } catch (e) {}
    window.addEventListener('load', function () { setTimeout(check, 1500); });
  }

  function init() {
    footerLinks();
    watchFooter();
    widgetNotes();
    videoButtons();
    request(['widgets', 'videos']);
    var attr = me && me.getAttribute('data-load');
    if (attr) request(attr.split(',').map(function (s) { return s.trim(); }));
    request(window.__samoriConsentQueue || []);
    window.__samoriConsentQueue = [];
    if (read() === null) showBanner();
  }
  /* Wait until React has taken over the page before changing it (React #418 and #423). */
  function afterHydration() {
    if (!window.__next_f) { init(); return; }
    var tries = 0;
    (function wait() {
      var f = document.querySelector('footer');
      var ready = f && Object.keys(f).some(function (k) { return k.indexOf('__reactFiber') === 0; });
      if (ready || ++tries > 200) { setTimeout(init, 200); }
      else { setTimeout(wait, 50); }
    })();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', afterHydration);
  else afterHydration();
})();