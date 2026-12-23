/* A CAR EVENING · 사이트 맨 아래 인스타그램·유튜브 아이콘 (아임웹 공통 코드 Footer에서 불러옴) */
(function () {
  if (window.__acarSocial) return; window.__acarSocial = 1;
  var LINKS = [
    { name: 'Instagram', url: 'https://www.instagram.com/acarevening/',
      path: 'M12 2.2c3.2 0 3.6 0 4.8.1 1.2.1 1.8.2 2.2.4.6.2 1 .5 1.4.9.4.4.7.8.9 1.4.2.4.4 1.1.4 2.2.1 1.3.1 1.6.1 4.8s0 3.6-.1 4.8c-.1 1.2-.2 1.8-.4 2.2-.2.6-.5 1-.9 1.4-.4.4-.8.7-1.4.9-.4.2-1.1.4-2.2.4-1.3.1-1.6.1-4.8.1s-3.6 0-4.8-.1c-1.2-.1-1.8-.2-2.2-.4-.6-.2-1-.5-1.4-.9-.4-.4-.7-.8-.9-1.4-.2-.4-.4-1.1-.4-2.2C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.8c.1-1.2.2-1.8.4-2.2.2-.6.5-1 .9-1.4.4-.4.8-.7 1.4-.9.4-.2 1.1-.4 2.2-.4C8.4 2.2 8.8 2.2 12 2.2zm0 1.8c-3.1 0-3.5 0-4.7.1-1.1.1-1.7.2-2.1.4-.5.2-.9.4-1.3.8-.4.4-.6.8-.8 1.3-.2.4-.3 1-.4 2.1C2.6 9.9 2.6 10.3 2.6 12s0 2.1.1 3.3c.1 1.1.2 1.7.4 2.1.2.5.4.9.8 1.3.4.4.8.6 1.3.8.4.2 1 .3 2.1.4 1.2.1 1.6.1 4.7.1s3.5 0 4.7-.1c1.1-.1 1.7-.2 2.1-.4.5-.2.9-.4 1.3-.8.4-.4.6-.8.8-1.3.2-.4.3-1 .4-2.1.1-1.2.1-1.6.1-3.3s0-2.1-.1-3.3c-.1-1.1-.2-1.7-.4-2.1-.2-.5-.4-.9-.8-1.3-.4-.4-.8-.6-1.3-.8-.4-.2-1-.3-2.1-.4C15.5 4 15.1 4 12 4zm0 3.1a4.9 4.9 0 1 1 0 9.8 4.9 4.9 0 0 1 0-9.8zm0 8.1a3.2 3.2 0 1 0 0-6.4 3.2 3.2 0 0 0 0 6.4zm6.2-8.3a1.15 1.15 0 1 1-2.3 0 1.15 1.15 0 0 1 2.3 0z' },
    { name: 'YouTube', url: 'https://www.youtube.com/@acarevening',
      path: 'M23 7.2c-.3-1-1-1.8-2-2.1C19.3 4.6 12 4.6 12 4.6s-7.3 0-9 .5c-1 .3-1.7 1.1-2 2.1C.5 8.9.5 12 .5 12s0 3.1.5 4.8c.3 1 1 1.8 2 2.1 1.7.5 9 .5 9 .5s7.3 0 9-.5c1-.3 1.7-1.1 2-2.1.5-1.7.5-4.8.5-4.8s0-3.1-.5-4.8zM9.7 15.1V8.9l6 3.1-6 3.1z' }
  ];
  var css = '#acarSocial{display:flex;justify-content:center;gap:22px;padding:22px 0 26px;background:transparent}' +
    '#acarSocial a{display:block;width:22px;height:22px;color:#141312;opacity:.85;transition:opacity .2s}' +
    '#acarSocial a:hover{opacity:1}#acarSocial svg{width:100%;height:100%;fill:currentColor;display:block}' +
    'html.acar-land #acarSocial{display:none!important}';
  function build() {
    if (document.getElementById('acarSocial')) return;
    var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
    var box = document.createElement('div'); box.id = 'acarSocial';
    LINKS.forEach(function (l) {
      var a = document.createElement('a');
      a.href = l.url; a.target = '_blank'; a.rel = 'noopener'; a.setAttribute('aria-label', 'A CAR EVENING ' + l.name);
      a.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + l.path + '"/></svg>';
      box.appendChild(a);
    });
    var foot = document.querySelector('footer, #doz_footer, ._footer, .footer');
    if (foot) foot.insertBefore(box, foot.firstChild); else document.body.appendChild(box);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build); else build();
})();
