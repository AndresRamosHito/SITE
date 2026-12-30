/* Lepanthes 3D viewer: choose a species, choose the organs to show, pull the flower apart.
   Needs /js/model-viewer.min.js and /js/draco/ (already on the site) and /models/lepanthes-models.json.
   Use: <div data-lep3d></div>   options: data-lang="es", data-models="id,id" */
(function () {
  'use strict';
  var T = {
    en: { whole: 'Whole flower', sepals: 'Sepals', petals: 'Petals', laminae: 'Laminae', lip: 'Lip body', appendix: 'Appendix', column: 'Column', stalk: 'Stalk and bud', show: 'Show', apart: 'Pull apart', load: 'View the 3D model', views: 'Views', species: 'Species', lateral: 'Lateral', frontal: 'Frontal', ventral: 'Ventral', oblique: 'Oblique', cut: 'Flat dark pink faces are cuts made to separate the laminae from the lip body. They are not real surfaces.', help: 'Drag to turn, scroll or pinch to zoom. Choose one or more parts; your choice stays when you change species.', fail: 'The model could not be loaded.', alt: 'Three-dimensional model of ' },
    es: { whole: 'Flor completa', sepals: 'Sépalos', petals: 'Pétalos', laminae: 'Láminas', lip: 'Cuerpo del labelo', appendix: 'Apéndice', column: 'Columna', stalk: 'Tallo y botón', show: 'Mostrar', apart: 'Separar', load: 'Ver el modelo 3D', views: 'Vistas', species: 'Especies', lateral: 'Lateral', frontal: 'Frontal', ventral: 'Ventral', oblique: 'Oblicua', cut: 'Las caras planas de color rosa oscuro son cortes hechos para separar las láminas del cuerpo del labelo. No son superficies reales.', help: 'Arrastra para girar, usa la rueda o pellizca para acercar. Elige una o varias partes; tu elección se mantiene al cambiar de especie.', fail: 'No se pudo cargar el modelo.', alt: 'Modelo tridimensional de ' }
  };
  // Which organ each object of the GLB belongs to. The first match wins. "push" is where the organ goes when the flower is pulled apart.
  var PARTS = [
    ['appendix', /^appendix/, [0, 0.15, 1.1]],
    ['laminae', /^lamina/, [0, 1.75, 0]],
    ['lip', /^(lip|labellum|connective|pad)/, [0, 0.35, 0]],
    ['column', /^(column|anther|pollinia|viscidium)/, [0, 1.05, 0]],
    ['petals', /^petal/, [1.1, 0.25, 0]],
    ['sepals', /sepal|raised_centre/, [0, -0.75, 0]],
    ['stalk', /./, [0, -1.6, 0]]
  ];
  var ORDER = ['sepals', 'petals', 'laminae', 'lip', 'appendix', 'column', 'stalk'];
  var VIEWS = { frontal: [0, 0], lateral: [90, 90], ventral: [0, 90], oblique: [-30, 40] };
  var FOV = 30, base = (window.LEP3D_BASE || '');
  function el(t, c, x) { var e = document.createElement(t); if (c) e.className = c; if (x) e.textContent = x; return e; }
  function pill(x) { var b = el('button', '', x); b.type = 'button'; b.setAttribute('aria-pressed', 'false'); return b; }

  function sample(a) { var n = Math.max(1, Math.floor(a.count / 1500)), q = []; for (var i = 0; i < a.count; i += n) q.push(a.getX(i), a.getY(i), a.getZ(i)); return q; }

  function build(root, list) {
    var L = T[root.dataset.lang] || T.en, lang = T[root.dataset.lang] ? root.dataset.lang : 'en';
    var only = root.dataset.models && root.dataset.models.split(','); if (only) list = list.filter(function (m) { return only.indexOf(m.id) >= 0; });
    if (!list.length) return;
    var model = list[0], chosen = {}, groups = {}, scene = null, view = 'oblique', live = false, apart = 0;
    root.classList.add('lep3d');
    var tabs = el('div', 'lep3d__tabs'); tabs.setAttribute('role', 'group'); tabs.setAttribute('aria-label', L.species);
    var box = el('div', 'lep3d__box'), go = el('button', 'lep3d__load'); go.type = 'button';
    var bar = el('div', 'lep3d__views'); bar.setAttribute('role', 'group'); bar.setAttribute('aria-label', L.views);
    var panel = el('div', 'lep3d__panel'), row = el('div', 'lep3d__parts'); row.setAttribute('role', 'group'); row.setAttribute('aria-label', L.show);
    var note = el('p', 'lep3d__note'), cut = el('p', 'lep3d__note lep3d__cut', L.cut), help = el('p', 'lep3d__help', L.help);
    var mv = null, slide = el('input'); slide.type = 'range'; slide.min = 0; slide.max = 100; slide.value = 0;
    var tabOf = {}, partOf = {}, viewOf = {};

    list.forEach(function (m) { var b = pill(''); var i = el('i', '', m.name); b.appendChild(i); if (m.tag) b.appendChild(document.createTextNode(' ' + m.tag)); b.onclick = function () { pick(m); }; tabs.appendChild(b); tabOf[m.id] = b; });
    ['lateral', 'frontal', 'ventral', 'oblique'].forEach(function (v) { var b = pill(L[v]); b.onclick = function () { view = v; frame(true); marks(); }; bar.appendChild(b); viewOf[v] = b; });
    var all = pill(L.whole); all.className = 'is-all'; all.onclick = function () { chosen = {}; update(true); }; row.appendChild(all);
    ORDER.forEach(function (k) { var b = pill(L[k]); b.onclick = function () { if (chosen[k]) delete chosen[k]; else chosen[k] = 1; if (!live) start(); update(true); }; row.appendChild(b); partOf[k] = b; });
    var lab = el('label', 'lep3d__apart'); lab.appendChild(el('span', '', L.apart)); lab.appendChild(slide); slide.oninput = function () { apart = slide.value / 100; if (!live) start(); update(false); }; slide.onchange = function () { frame(false); };
    var head = el('div', 'lep3d__row'); head.appendChild(row); head.appendChild(lab); panel.appendChild(head); panel.appendChild(help); panel.appendChild(note); panel.appendChild(cut);
    box.appendChild(go); box.appendChild(bar); root.textContent = ''; if (list.length > 1) root.appendChild(tabs); root.appendChild(box); root.appendChild(panel);
    go.onclick = start;

    function marks() {
      Object.keys(tabOf).forEach(function (k) { tabOf[k].setAttribute('aria-pressed', k === model.id); });
      Object.keys(viewOf).forEach(function (k) { viewOf[k].setAttribute('aria-pressed', k === view); });
      var some = shown().length; all.setAttribute('aria-pressed', !some);
      ORDER.forEach(function (k) { partOf[k].setAttribute('aria-pressed', !!chosen[k]); partOf[k].disabled = !!scene && !groups[k]; });
      cut.hidden = model.cut === false || !(groups.laminae && (apart > 0 || some && !(chosen.laminae && chosen.lip)) && (!some || chosen.laminae || chosen.lip));
    }
    function shown() { return Object.keys(chosen).filter(function (k) { return !scene || groups[k]; }); }
    function text() { var n = model.note || {}; note.textContent = n[lang] || n.en || ''; go.textContent = L.load; go.appendChild(el('span', '', model.mb + ' MB')); box.style.backgroundImage = live ? 'none' : 'url(' + base + model.poster + ')'; }
    function pick(m) { if (m === model) return; model = m; scene = null; groups = {}; text(); marks(); if (live) { box.classList.add('is-loading'); mv.alt = L.alt + m.name; mv.src = base + m.file; } }

    function start() {
      if (live) return; live = true; box.classList.add('is-loading'); self.ModelViewerElement = self.ModelViewerElement || {}; self.ModelViewerElement.dracoDecoderLocation = base + '/js/draco/';
      mv = document.createElement('model-viewer');
      var A = { 'camera-controls': '', 'touch-action': 'pan-y', 'interaction-prompt': 'none', exposure: '1', 'shadow-intensity': '0', 'tone-mapping': 'aces', 'field-of-view': FOV + 'deg', 'min-camera-orbit': 'auto 0deg 0.6m', 'max-camera-orbit': 'auto 180deg 60m', alt: L.alt + model.name };
      Object.keys(A).forEach(function (k) { mv.setAttribute(k, A[k]); });
      mv.addEventListener('load', ready); mv.addEventListener('error', function () { box.classList.remove('is-loading'); note.textContent = L.fail; });
      mv.src = base + model.file; box.insertBefore(mv, bar);
      import(window.LEP3D_VIEWER || base + '/js/model-viewer.min.js').catch(function () { live = false; mv.remove(); box.classList.remove('is-loading'); note.textContent = L.fail; });
    }
    function ready() {
      var s = Object.getOwnPropertySymbols(mv).filter(function (q) { return q.description === 'scene'; })[0]; scene = s && mv[s]; groups = {};
      if (scene) scene.traverse(function (o) {
        // an object with two materials arrives as a group of meshes: take the name from the nearest named parent that matches
        if (!o.isMesh) return; var n = o; while (n.parent && n.parent.isGroup && /_\d+$/.test(n.name) && n.parent.name) n = n.parent;
        for (var i = 0; i < PARTS.length; i++) if (PARTS[i][1].test(n.name)) { o.geometry.computeBoundingBox(); (groups[PARTS[i][0]] = groups[PARTS[i][0]] || []).push({ o: o, p: o.position.clone(), push: PARTS[i][2], pts: sample(o.geometry.attributes.position) }); break; }
      });
      root.classList.toggle('no-parts', !scene); go.remove(); box.classList.remove('is-loading'); box.classList.add('is-on'); box.style.backgroundImage = 'none'; update(true, true);
    }
    function update(move, jump) {
      marks(); if (!scene) return; var some = shown().length;
      Object.keys(groups).forEach(function (k) { groups[k].forEach(function (g) {
        g.o.visible = !some || !!chosen[k]; var b = g.o.geometry.boundingBox, side = k === 'petals' ? (b.min.x + b.max.x < 0 ? -1 : 1) : 1;
        g.o.position.set(g.p.x + g.push[0] * side * apart, g.p.y + g.push[1] * apart, g.p.z + g.push[2] * apart); }); });
      scene.queueRender(); if (move) frame(false, jump);
    }
    function frame(turn, jump) {
      if (!scene) return; var o = mv.getCameraOrbit(), set = turn || jump, th = set ? VIEWS[view][0] * Math.PI / 180 : o.theta, ph = set ? Math.max(VIEWS[view][1], 0.01) * Math.PI / 180 : o.phi;
      // extent of the visible parts as this camera sees them: right, up, towards the camera
      var ax = [[Math.cos(th), 0, -Math.sin(th)], [-Math.cos(ph) * Math.sin(th), Math.sin(ph), -Math.cos(ph) * Math.cos(th)], [Math.sin(ph) * Math.sin(th), Math.cos(ph), Math.sin(ph) * Math.cos(th)]];
      var lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9];
      Object.keys(groups).forEach(function (k) { groups[k].forEach(function (g) { if (!g.o.visible) return; var q = g.pts, t = g.o.position, i, j, v;
        for (i = 0; i < q.length; i += 3) for (j = 0; j < 3; j++) { v = (q[i] + t.x) * ax[j][0] + (q[i + 1] + t.y) * ax[j][1] + (q[i + 2] + t.z) * ax[j][2]; if (v < lo[j]) lo[j] = v; if (v > hi[j]) hi[j] = v; } }); });
      if (lo[0] > hi[0]) return; var m = lo.map(function (v, i) { return (v + hi[i]) / 2; }), h = lo.map(function (v, i) { return (hi[i] - v) / 2; }), c = [0, 1, 2].map(function (i) { return ax[0][i] * m[0] + ax[1][i] * m[1] + ax[2][i] * m[2]; });
      var asp = mv.clientWidth / mv.clientHeight, R = Math.max(h[1], h[0] / asp) * 1.2 / Math.tan(FOV * Math.PI / 360) + h[2] * 0.7;
      mv.cameraTarget = c.map(function (q) { return q.toFixed(3) + 'm'; }).join(' '); mv.cameraOrbit = th + 'rad ' + ph + 'rad ' + R.toFixed(3) + 'm'; if (jump) mv.jumpCameraToGoal();
    }
    root.lep3d = { show: function (a) { chosen = {}; a.forEach(function (k) { chosen[k] = 1; }); update(true); }, apart: function (x) { apart = x; slide.value = x * 100; update(true); }, view: function (v) { view = v; frame(true); marks(); }, pick: function (id) { list.forEach(function (m) { if (m.id === id) pick(m); }); }, start: start, ready: function () { return !!scene; }, groups: function () { return Object.keys(groups); } };
    text(); marks();
  }
  function init() {
    var roots = [].slice.call(document.querySelectorAll('[data-lep3d]')); if (!roots.length) return;
    fetch(base + '/models/lepanthes-models.json', { cache: 'no-cache' }).then(function (r) { return r.json(); }).then(function (j) { roots.forEach(function (r) { build(r, j.models); }); }).catch(function () { roots.forEach(function (r) { r.textContent = ''; }); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
