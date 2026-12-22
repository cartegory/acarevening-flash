/* 크리스마스 리스 (2026-12-22). 사이트 모든 페이지 로고 옆 구석에 작은 리스를 단다.
   서울 시간 12월 26일 0시가 되면 저절로 안 보인다. 끄려면 아임웹에서 이 스크립트 한 줄만 지우면 된다. */
(function () {
  var END = Date.UTC(2026, 11, 25, 15, 0, 0); // 2026-12-26 00:00 서울
  if (Date.now() >= END || document.getElementById('acarWreath')) return;
  var G1 = '#2f5d34', G2 = '#3f7d3a', G3 = '#6f9a3f', R = '#d42a1f', Y = '#f2c318';
  var leaves = '';
  for (var i = 0; i < 18; i++) {
    var a = i / 18 * Math.PI * 2, x = 32 + Math.cos(a) * 20, y = 32 + Math.sin(a) * 20, d = a * 180 / Math.PI + 90;
    var c = [G1, G2, G3][i % 3];
    leaves += '<ellipse cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" rx="4.6" ry="9" fill="' + c + '" transform="rotate(' + (d + (i % 2 ? 28 : -28)).toFixed(0) + ' ' + x.toFixed(1) + ' ' + y.toFixed(1) + ')"/>';
  }
  var berries = '';
  [[14, 22], [50, 18], [54, 40], [20, 48], [36, 54], [10, 34]].forEach(function (p, i) {
    berries += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="2.4" fill="' + (i % 3 === 2 ? Y : R) + '"/>';
  });
  var bow = '<path d="M32 50 L22 44 Q19 50 22 56 Z M32 50 L42 44 Q45 50 42 56 Z" fill="' + R + '"/>' +
            '<path d="M30 52 L26 63 L29 61 L31 64 Z M34 52 L38 63 L35 61 L33 64 Z" fill="#a81f17"/>' +
            '<circle cx="32" cy="50" r="3" fill="#a81f17"/>';
  var svg = '<svg viewBox="0 0 64 66" width="100%" height="100%" aria-hidden="true">' + leaves + berries + bow + '</svg>';
  var el = document.createElement('div');
  el.id = 'acarWreath';
  el.setAttribute('role', 'img');
  el.setAttribute('aria-label', '크리스마스 리스');
  el.innerHTML = svg;
  el.style.cssText = 'position:absolute;width:62px;height:64px;z-index:2147482990;pointer-events:none;transform-origin:50% 0;animation:acarSwing 3.2s ease-in-out infinite';
  var st = document.createElement('style');
  st.textContent = '@keyframes acarSwing{0%,100%{transform:rotate(-4deg)}50%{transform:rotate(4deg)}}@media (prefers-reduced-motion:reduce){#acarWreath{animation:none!important}}html.acar-land #acarWreath{display:none!important}';
  document.head.appendChild(st);
  var inkCache = {};
  // 로고 그림을 따로(교차 출처 허용으로) 불러 글자가 있는 칸을 잰다. 재기 전에는 리스를 숨겨 둔다
  function inkBox(img) {
    var key = img.currentSrc || img.src;
    if (inkCache[key]) return inkCache[key] === 'wait' ? null : inkCache[key];
    inkCache[key] = 'wait';
    var im = new Image();
    im.crossOrigin = 'anonymous';
    im.onload = function () {
      var nw = im.naturalWidth, nh = im.naturalHeight, box = [0, nw, 0, nh];
      try {
        var c = document.createElement('canvas'), sc = Math.min(1, 600 / nw);
        c.width = Math.max(1, Math.round(nw * sc)); c.height = Math.max(1, Math.round(nh * sc));
        var g = c.getContext('2d'); g.drawImage(im, 0, 0, c.width, c.height);
        var d = g.getImageData(0, 0, c.width, c.height).data, x0 = 1e9, x1 = -1, y0 = 1e9, y1 = -1;
        for (var y = 0; y < c.height; y++) for (var xx = 0; xx < c.width; xx++) {
          var i = (y * c.width + xx) * 4;
          if (d[i + 3] > 40 && (d[i] + d[i + 1] + d[i + 2]) < 600) { if (xx < x0) x0 = xx; if (xx > x1) x1 = xx; if (y < y0) y0 = y; if (y > y1) y1 = y; }
        }
        if (x1 > 0) box = [x0 / sc, (x1 + 1) / sc, y0 / sc, (y1 + 1) / sc];
      } catch (e) { /* 못 읽으면 그림 전체를 글자 칸으로 본다 */ }
      inkCache[key] = [box[0] / nw, box[1] / nw, box[2] / nh, box[3] / nh];
      place();
    };
    im.onerror = function () { inkCache[key] = [0, 1, 0, 1]; place(); };
    im.src = key;
    return null;
  }
  function place() {
    var logos = [].slice.call(document.querySelectorAll('img.normal_logo')).filter(function (i) { var r = i.getBoundingClientRect(); return r.width > 20 && r.height > 4; });
    if (!logos.length) { // 로고를 못 찾으면 화면 왼쪽 아래 구석
      el.style.position = 'fixed'; el.style.left = '12px'; el.style.bottom = '12px'; el.style.top = 'auto';
      if (!el.parentNode) document.body.appendChild(el);
      return;
    }
    var img = logos[0], r = img.getBoundingClientRect();
    // 로고 그림 안에서 글자가 실제로 있는 칸(투명 여백 제외)을 재서 그 오른쪽 끝에 붙인다
    var k = inkBox(img);
    if (!k) { el.style.visibility = 'hidden'; if (!el.parentNode) document.body.appendChild(el); return; }
    el.style.visibility = 'visible';
    var inkR = r.left + k[1] * r.width, inkT = r.top + k[2] * r.height, inkB = r.top + k[3] * r.height;
    var inkH = inkB - inkT;
    // 크기: 글자 높이의 0.58배(PC 62px), 최소 28px·최대 62px
    var w = Math.round(Math.max(28, Math.min(62, inkH * 0.58))), h = Math.round(w * 66 / 64);
    var x = Math.min(inkR + w * 0.12, window.innerWidth - w - 4);
    el.style.position = 'absolute';
    el.style.width = w + 'px'; el.style.height = h + 'px';
    el.style.left = (x + window.scrollX) + 'px';
    el.style.top = ((inkT + inkB) / 2 + window.scrollY - h * 0.55) + 'px';
    el.style.bottom = 'auto';
    if (!el.parentNode) document.body.appendChild(el);
  }
  function go() { place(); setTimeout(place, 600); setTimeout(place, 2000); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
  window.addEventListener('resize', place);
  window.addEventListener('scroll', place, { passive: true });
  window.addEventListener('load', place);
})();
