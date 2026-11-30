/* Guess My Name: a small engine for a tale told in steps.
   The words live in content.js. This file only knows how to turn pages. */
(function () {
  'use strict';
  var T = window.TALE;
  var stage = document.getElementById('stage');
  var live = document.getElementById('live');
  var rail = document.querySelector('.chapters');
  var toast = document.getElementById('toast');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var saved = {};
  try { saved = JSON.parse(sessionStorage.getItem('gmn') || '{}'); } catch (e) {}
  var state = {
    scene: null,
    prev: 'cover',
    named: !!saved.named,
    tries: saved.tries || 0,       // names offered across all three days
    typed: saved.typed || 0,       // names typed on the third day
    seen: saved.seen || {}
  };
  function save() {
    try { sessionStorage.setItem('gmn', JSON.stringify({ named: state.named, tries: state.tries, typed: state.typed, seen: state.seen })); } catch (e) {}
  }

  /* ---------- tiny helpers ---------- */
  function el(tag, cls, html) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (html != null) n.innerHTML = html;
    return n;
  }
  function wait(ms) { return new Promise(function (r) { setTimeout(r, reduce ? 0 : ms); }); }
  function say(text) { live.textContent = ''; setTimeout(function () { live.textContent = text.replace(/<[^>]+>/g, ''); }, 30); }
  function flash(msg) {
    toast.textContent = msg; toast.classList.add('on');
    clearTimeout(flash.t); flash.t = setTimeout(function () { toast.classList.remove('on'); }, 2200);
  }
  function byId(id) { for (var i = 0; i < T.scenes.length; i++) if (T.scenes[i].id === id) return T.scenes[i]; return null; }

  /* the withheld name: a bar until it has been said */
  function paintNames(root, fresh) {
    (root || document).querySelectorAll('.rn[data-n]').forEach(function (s) {
      // one slot per letter, like any word game; the letters drop in once the name is said
      var said = !!state.named, k = 0;
      if (s.dataset.painted !== String(said)) {
        s.innerHTML = s.dataset.n.split('').map(function (c) {
          return c === ' ' ? '<i class="gap">&nbsp;</i>' : '<i style="--i:' + (k++) + '">' + (said ? c : 'x') + '</i>';
        }).join('');
        s.dataset.painted = String(said);
        if (said && (fresh || s.dataset.fresh)) s.classList.add('fresh');
      }
      if (said) { s.classList.add('said-it'); s.removeAttribute('aria-label'); s.removeAttribute('title'); }
      else { s.classList.remove('said-it'); s.setAttribute('aria-label', 'a name, left blank'); s.setAttribute('title', 'A name, left blank until you say it'); }
    });
  }
  function noteEl(n, enter) {
    var d = el('div', 'note ' + (n.k || 'tale') + (enter ? ' enter' : ''), '<span class="tag">' + (n.k === 'world' ? 'Our world' : 'The old tale') + '</span>' + (n.y ? '<b class="y">' + n.y + '.</b> ' : '') + n.h);
    return d;
  }
  function inkFig(art, cls) {
    var f = el('figure', cls || 'plate');
    var i = el('span', 'ink'); i.style.setProperty('--src', 'url("' + art.src + '")'); i.style.aspectRatio = art.ratio;
    i.setAttribute('role', 'img'); i.setAttribute('aria-label', art.alt);
    f.appendChild(i);
    if (art.caption) f.appendChild(el('figcaption', null, art.caption));
    return f;
  }
  function settle(node) {
    var r = node.getBoundingClientRect();
    if (r.bottom > window.innerHeight - 60 || r.top < 80) {
      window.scrollTo({ top: window.scrollY + r.top - Math.max(96, window.innerHeight * 0.22), behavior: reduce ? 'auto' : 'smooth' });
    }
  }

  /* the puzzle itself, shown large: on the cover unsolved, at the ending solved */
  function puzzleEl(label) {
    var p = el('p', 'puzzle', '<span class="puzzle-label">' + label + '</span>' + T.N.replace('class="rn"', 'class="rn big"'));
    return p;
  }

  /* the first letter of each chapter, set large as in a printed storybook.
     The first chapter uses Walter Crane's own initial for this tale. */
  function dropCap(sc, steps) {
    if (sc.cap === false) return;
    var ps = steps.querySelectorAll('.step:first-child .tale > p:not(.primer)'), p = ps[0];
    if (!p || !/^[A-Za-z]/.test(p.innerHTML)) return;
    var ch = p.innerHTML.charAt(0), rest = p.innerHTML.slice(1);
    if (sc.initial) {
      p.innerHTML = '<span class="initial" aria-hidden="true" style="--src:url(&quot;' + sc.initial.src + '&quot;)"></span><span class="cap-hide">' + ch + '</span>' + rest;
      p.classList.add('has-initial');
    } else {
      p.innerHTML = '<span class="dc" aria-hidden="true">' + ch + '</span><span class="cap-hide">' + ch + '</span>' + rest;
    }
  }

  /* the sky over each page: a moon that fills over the three nights, a sun that climbs over the three days */
  function skyEl(k) {
    var NS = 'http://www.w3.org/2000/svg', s = '', i;
    function hatch(x0, x1, y0, y1, step, clip) {
      var o = '<g clip-path="url(#' + clip + ')" stroke="currentColor" stroke-width="1.1" opacity=".5">';
      for (var y = y0; y <= y1; y += step) o += '<path d="M' + x0 + ' ' + y + 'H' + x1 + '"/>';
      return o + '</g>';
    }
    function star(x, y, r) { return '<path d="M' + x + ' ' + (y - r) + 'Q' + x + ' ' + y + ' ' + (x + r) + ' ' + y + 'Q' + x + ' ' + y + ' ' + x + ' ' + (y + r) + 'Q' + x + ' ' + y + ' ' + (x - r) + ' ' + y + 'Q' + x + ' ' + y + ' ' + x + ' ' + (y - r) + 'Z" fill="currentColor"/>'; }
    if (k.moon != null) {
      var p = k.moon, r = 58, cx = 110, cy = 100, rx = (r * Math.abs(1 - 2 * p)).toFixed(1);
      var lit = 'M' + cx + ' ' + (cy - r) + 'A' + r + ' ' + r + ' 0 0 1 ' + cx + ' ' + (cy + r) + 'A' + rx + ' ' + r + ' 0 0 ' + (p > 0.5 ? 1 : 0) + ' ' + cx + ' ' + (cy - r) + 'Z';
      s += '<defs><clipPath id="sk-disc"><circle cx="' + cx + '" cy="' + cy + '" r="' + r + '"/></clipPath></defs>';
      s += '<g' + (k.wane ? ' transform="translate(220 0) scale(-1 1)"' : '') + '>';
      s += hatch(cx - r, cx + r, cy - r + 5, cy + r, 7, 'sk-disc').replace('opacity=".5"', 'opacity=".22"');
      s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="none" stroke="currentColor" stroke-width="1.2" opacity=".4"/>';
      s += '<path d="' + lit + '" fill="currentColor"/></g>';
      [[22, 34, 7], [196, 150, 5], [40, 168, 4], [178, 22, 4], [14, 104, 3]].forEach(function (a) { s += star(a[0], a[1], a[2]); });
    } else {
      var h = k.sun, R = 40, sx = 110, sy = 152 - h * 62, hz = 152;
      s += '<defs><clipPath id="sk-sky"><rect x="0" y="0" width="220" height="' + hz + '"/></clipPath><clipPath id="sk-sun"><circle cx="' + sx + '" cy="' + sy + '" r="' + R + '"/></clipPath></defs>';
      s += '<g clip-path="url(#sk-sky)"><g stroke="currentColor" stroke-linecap="round">';
      for (i = 0; i < 24; i++) {
        var a = i * Math.PI / 12, r0 = R + 9, r1 = R + (i % 2 ? 22 : 40);
        s += '<path stroke-width="' + (i % 2 ? 1.2 : 2) + '" d="M' + (sx + Math.cos(a) * r0).toFixed(1) + ' ' + (sy + Math.sin(a) * r0).toFixed(1) + 'L' + (sx + Math.cos(a) * r1).toFixed(1) + ' ' + (sy + Math.sin(a) * r1).toFixed(1) + '"/>';
      }
      s += '</g><circle cx="' + sx + '" cy="' + sy + '" r="' + R + '" fill="var(--sun)" stroke="currentColor" stroke-width="2"/>';
      s += hatch(sx - R, sx + R, sy + 6, sy + R, 6, 'sk-sun') + '</g>';
      s += '<path d="M4 ' + hz + 'H216" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>';
      s += '<path d="M30 ' + (hz + 8) + 'H190M64 ' + (hz + 16) + 'H156" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" opacity=".5"/>';
    }
    var d = el('div', 'sky ' + (k.moon != null ? 'moon' : 'sun'));
    d.setAttribute('aria-hidden', 'true');
    d.innerHTML = '<svg xmlns="' + NS + '" viewBox="0 0 220 200">' + s + '</svg>';
    return d;
  }
  function shiftSky(kind) {
    var s = document.getElementById('shift');
    if (!s) { s = el('div'); s.id = 'shift'; s.setAttribute('aria-hidden', 'true'); document.body.appendChild(s); }
    s.className = ''; void s.offsetWidth; s.className = kind;
  }

  /* ---------- chapter rail ---------- */
  function drawRail() {
    rail.innerHTML = '';
    T.rail.forEach(function (c) {
      if (c.gap) { rail.appendChild(el('span', 'gap')); return; }
      var b = el('button', (state.seen[c.id] ? 'seen ' : '') + (state.scene === c.id ? 'here' : ''), '<span class="tip">' + c.label + '</span>');
      b.type = 'button'; b.setAttribute('aria-label', c.label + (state.seen[c.id] ? '' : ', not reached yet'));
      if (state.scene === c.id) b.setAttribute('aria-current', 'step');
      if (!state.seen[c.id]) b.disabled = true; else b.dataset.go = c.id;
      rail.appendChild(b);
    });
  }

  /* ---------- scenes ---------- */
  function go(id, opts) {
    var sc = byId(id) || byId('cover');
    if (state.scene && state.scene !== 'about' && sc.id === 'about') state.prev = state.scene;
    state.scene = sc.id;
    if (sc.id === 'named') state.named = true;
    if (sc.rail !== false) state.seen[sc.id] = 1;
    save();
    var was = document.body.dataset.theme;
    document.body.dataset.theme = sc.theme;
    document.body.dataset.scene = sc.id;
    if (was && was !== sc.theme && !reduce) shiftSky(sc.theme === 'day' ? 'dawn' : 'dusk');
    document.querySelector('meta[name=theme-color]').setAttribute('content', sc.theme === 'night' ? '#101733' : '#E9ECE4');
    if (!(opts && opts.silent) && location.hash !== '#' + sc.id) history.pushState(null, '', '#' + sc.id);
    stage.innerHTML = '';
    window.scrollTo(0, 0);
    drawRail();
    if (sc.kind === 'cover') drawCover(sc);
    else if (sc.kind === 'about') drawAbout(sc);
    else drawScene(sc);
    var sk = T.sky[sc.id]; if (sk) stage.appendChild(skyEl(sk));
    paintNames(document);
    document.title = (sc.title ? sc.title + '. ' : '') + 'Guess My Name';
    stage.focus({ preventScroll: true });
  }

  function drawCover(sc) {
    var w = el('div', 'scene cover');
    var left = el('div');
    left.appendChild(el('h1', null, sc.h1));
    left.appendChild(el('p', 'lede', sc.lede));
    left.appendChild(puzzleEl(sc.puzzle));
    var a = el('div', 'actions');
    var b = el('button', 'btn', sc.begin); b.type = 'button'; b.dataset.go = sc.next; a.appendChild(b);
    var h = el('button', 'btn ghost', 'How it works'); h.type = 'button'; h.dataset.open = 'how'; a.appendChild(h);
    left.appendChild(a);
    left.appendChild(el('p', 'byline', sc.byline));
    w.appendChild(left);
    w.appendChild(inkFig(sc.art, 'emblem'));
    stage.appendChild(w);
  }

  function drawAbout(sc) {
    var w = el('article', 'scene about');
    w.innerHTML = sc.html;
    var back = el('button', 'btn', state.prev && state.prev !== 'cover' ? 'Back to the tale' : 'Begin the tale');
    back.type = 'button'; back.dataset.go = state.prev && state.prev !== 'cover' ? state.prev : 'boast';
    var holder = w.querySelector('[data-slot=back]'); if (holder) holder.appendChild(back);
    stage.appendChild(w);
  }

  function drawScene(sc) {
    var w = el('div', 'scene');
    var head = el('header', 'scene-head');
    if (sc.solved) { var pz = puzzleEl(sc.solved); pz.querySelector('.rn').dataset.fresh = '1'; head.appendChild(pz); }
    head.appendChild(el('h1', 'scene-title', sc.title));
    w.appendChild(head);
    if (sc.art) w.appendChild(inkFig(sc.art));
    var steps = el('div', 'steps'); w.appendChild(steps);
    stage.appendChild(w);
    reveal(sc, steps, 0, true);
    dropCap(sc, steps);
    var idx = T.order.indexOf(sc.id);
    if (idx > 0) {
      var back = el('button', 'back', 'Back a page'); back.type = 'button'; back.dataset.go = T.order[idx - 1];
      w.appendChild(back);
    }
  }

  function reveal(sc, steps, i, first) {
    var st = sc.steps[i];
    if (!st) { go(sc.next); return; }
    var row = el('section', 'step' + (first ? '' : ' enter'));
    var tale = el('div', 'tale');
    var margin = el('aside', 'margin');
    margin.setAttribute('aria-label', 'Notes in the margin');
    (st.tale || []).forEach(function (h) {
      if (h.charAt(0) === '<') { var t = document.createElement('template'); t.innerHTML = h; tale.appendChild(t.content); }
      else tale.appendChild(el('p', null, h));
    });
    (st.notes || []).forEach(function (n) { margin.appendChild(noteEl(n)); });
    if (st.sideArt) margin.insertBefore(sideArt(st.sideArt), margin.firstChild);
    row.appendChild(tale); row.appendChild(margin);
    steps.appendChild(row);

    var api = {
      next: function () {
        row.querySelectorAll('.actions').forEach(function (a) { a.remove(); });
        reveal(sc, steps, i + 1);
      },
      row: row, tale: tale, margin: margin
    };
    var widget = null;
    if (st.widget) widget = W[st.widget.type](st.widget, api);
    if (widget && widget.spin) lastSpin = widget;       // a later step may spin an earlier room
    if (st.act) action(st.act, api, widget && widget.spin ? widget : lastSpin);
    paintNames(row);
    if (!first) settle(row);
  }

  function sideArt(a) {
    var f = el('figure', 'tear plate-side');
    var art = el('span', 'tear-art');
    ['l', 'r'].forEach(function (s) { var h = el('span', 'half ' + s); h.style.setProperty('--src', 'url("' + a.src + '")'); art.appendChild(h); });
    art.setAttribute('role', 'img'); art.setAttribute('aria-label', a.alt);
    f.appendChild(art);
    f.appendChild(el('figcaption', 'credit', a.caption));
    return f;
  }

  function action(act, api, widget) {
    var wrap = el('div', 'actions');
    if (act.t === 'go') {
      var b = el('button', 'btn', act.label); b.type = 'button';
      b.addEventListener('click', function () { if (act.to) go(act.to); else api.next(); });
      wrap.appendChild(b);
    } else if (act.t === 'choose') {
      act.options.forEach(function (o) {
        var b = el('button', 'btn' + (o.ghost ? ' ghost' : ''), o.label); b.type = 'button';
        b.addEventListener('click', function () {
          if (o.dead) {                      // a choice that was never really on offer
            b.disabled = true;
            var p = el('p', 'dead-line', o.dead);
            api.tale.insertBefore(p, wrap);
            say(o.dead);
            var other = wrap.querySelector('.btn:not([disabled])'); if (other) other.focus();
            return;
          }
          if (o.spin && widget && widget.spin) {
            wrap.remove();
            widget.spin().then(api.next);
          } else api.next();
        });
        wrap.appendChild(b);
      });
    }
    api.tale.appendChild(wrap);
  }

  /* ---------- widgets ---------- */
  var W = {};
  var lastSpin = null;

  /* ---------- the three rooms ---------- */
  /* One bale is one billion tonnes of CO2 and the three rooms are drawn to the same scale, so the count is the chart.
     The whole picture is one canvas: stone rooms, straw that burns into bars of gold,
     and smoke that leaves by the chimney and stays in the sky over the room it came from. */
  function rng(a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; var t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  function sheet(w, h, s) { var c = document.createElement('canvas'); c.width = Math.ceil(w * s); c.height = Math.ceil(h * s); var g = c.getContext('2d'); g.scale(s, s); return { c: c, g: g }; }
  function rrect(g, x, y, w, h, r) { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); }
  function sm(a, b, x) { x = Math.max(0, Math.min(1, (x - a) / (b - a))); return x * x * (3 - 2 * x); }
  var SM = 4;   // room around a sprite for the stalks that stick out

  /* a bale of straw: a few hundred fine stalks, two bands of twine, loose ends */
  function strawSprite(bw, bh, s, seed) {
    var o = sheet(bw + SM * 2, bh + SM * 2, s), g = o.g, R = rng(seed), i, x, y, len, tilt;
    var cols = ['#F4EAB6', '#E8DB98', '#D9C97C', '#C4B163', '#A8954A', '#8A7734', '#6F5E27'];
    g.translate(SM, SM); g.lineCap = 'round';
    var gr = g.createLinearGradient(0, 0, 0, bh); gr.addColorStop(0, '#CDBB70'); gr.addColorStop(1, '#94813C');
    rrect(g, 0, 0, bw, bh, bh * .14); g.fillStyle = gr; g.fill();
    g.save(); rrect(g, 0, 0, bw, bh, bh * .14); g.clip();
    for (i = 0; i < 170; i++) {
      y = R() * bh; x = R() * (bw + 6) - 6; len = 3 + R() * bw * .5; tilt = (R() - .5) * 2.6;
      g.strokeStyle = cols[(R() * 7) | 0]; g.globalAlpha = .5 + R() * .5; g.lineWidth = .35 + R() * .55;
      g.beginPath(); g.moveTo(x, y); g.lineTo(x + len, y + tilt); g.stroke();
    }
    g.globalAlpha = 1;
    gr = g.createLinearGradient(0, 0, 0, bh); gr.addColorStop(0, 'rgba(255,248,205,.3)'); gr.addColorStop(.3, 'rgba(255,248,205,0)'); gr.addColorStop(.62, 'rgba(50,36,6,0)'); gr.addColorStop(1, 'rgba(50,36,6,.5)');
    g.fillStyle = gr; g.fillRect(0, 0, bw, bh);
    [.3, .7].forEach(function (f) {
      var tx = bw * f + (R() - .5) * 1.4, bow = (R() - .5) * 1.6;
      gr = g.createLinearGradient(tx - 3.5, 0, tx + 3.5, 0); gr.addColorStop(0, 'rgba(50,36,6,0)'); gr.addColorStop(.5, 'rgba(50,36,6,.42)'); gr.addColorStop(1, 'rgba(50,36,6,0)');
      g.fillStyle = gr; g.fillRect(tx - 3.5, 0, 7, bh);
      g.strokeStyle = '#4E3D15'; g.lineWidth = 1.25; g.beginPath(); g.moveTo(tx, -1); g.quadraticCurveTo(tx + bow, bh / 2, tx, bh + 1); g.stroke();
      g.strokeStyle = 'rgba(214,190,120,.55)'; g.lineWidth = .4; g.beginPath(); g.moveTo(tx - .5, -1); g.quadraticCurveTo(tx + bow - .5, bh / 2, tx - .5, bh + 1); g.stroke();
    });
    g.restore();
    rrect(g, 0, 0, bw, bh, bh * .14); g.strokeStyle = 'rgba(46,34,6,.55)'; g.lineWidth = .6; g.stroke();
    for (i = 0; i < 11; i++) {
      var side = R(); x = R() * bw; g.strokeStyle = cols[(R() * 4) | 0]; g.lineWidth = .45; g.globalAlpha = .75; g.beginPath();
      if (side < .62) { g.moveTo(x, 1.5); g.lineTo(x + (R() - .5) * 7, -1 - R() * 2.6); }
      else if (side < .81) { y = R() * bh; g.moveTo(1, y); g.lineTo(-1 - R() * 2.6, y + (R() - .6) * 4); }
      else { y = R() * bh; g.moveTo(bw - 1, y); g.lineTo(bw + 1 + R() * 2.6, y + (R() - .6) * 4); }
      g.stroke();
    }
    return o.c;
  }

  /* a bar of gold seen slightly from above */
  function goldSprite(bw, bh, s) {
    var o = sheet(bw + SM * 2, bh + SM * 2, s), g = o.g, ins = bw * .13, th = bh * .36, lip = bw * .06, gr;
    g.translate(SM, SM);
    g.beginPath(); g.moveTo(.4, bh); g.lineTo(bw - .4, bh); g.lineTo(bw - ins, th); g.lineTo(ins, th); g.closePath();
    gr = g.createLinearGradient(0, th, 0, bh); gr.addColorStop(0, '#F2BE2C'); gr.addColorStop(.55, '#D9A211'); gr.addColorStop(1, '#A87807');
    g.fillStyle = gr; g.fill();
    g.save(); g.clip();
    gr = g.createLinearGradient(0, 0, bw, 0); gr.addColorStop(0, 'rgba(255,246,200,.42)'); gr.addColorStop(.22, 'rgba(255,246,200,0)'); gr.addColorStop(.7, 'rgba(90,52,0,0)'); gr.addColorStop(1, 'rgba(90,52,0,.42)');
    g.fillStyle = gr; g.fillRect(0, 0, bw, bh);
    g.strokeStyle = 'rgba(255,248,214,.62)'; g.lineWidth = bw * .045; g.lineCap = 'round'; g.beginPath(); g.moveTo(bw * .27, bh * .9); g.lineTo(bw * .34, th + 1.5); g.stroke();
    g.restore();
    g.beginPath(); g.moveTo(ins, th); g.lineTo(bw - ins, th); g.lineTo(bw - ins - lip, .8); g.lineTo(ins + lip, .8); g.closePath();
    gr = g.createLinearGradient(0, 0, bw, th); gr.addColorStop(0, '#FFF6CF'); gr.addColorStop(.5, '#FBE08A'); gr.addColorStop(1, '#EEC548');
    g.fillStyle = gr; g.fill();
    g.strokeStyle = '#FFFBE6'; g.lineWidth = .7; g.beginPath(); g.moveTo(ins, th); g.lineTo(bw - ins, th); g.stroke();
    g.strokeStyle = 'rgba(98,66,0,.8)'; g.lineWidth = .7; g.beginPath(); g.moveTo(.4, bh - .3); g.lineTo(bw - .4, bh - .3); g.stroke();
    return o.c;
  }

  /* soft, lumpy puffs of smoke, and a flame */
  function puffSprite(rgb) {
    var o = sheet(96, 96, 1), g = o.g, i;
    for (i = 0; i < 7; i++) {
      var a = i * .9, d = i ? 15 : 0, x = 48 + Math.cos(a) * d, y = 48 + Math.sin(a) * d, r = i ? 19 + (i % 3) * 5 : 33;
      var gr = g.createRadialGradient(x, y, 0, x, y, r);
      gr.addColorStop(0, 'rgba(' + rgb + ',.58)'); gr.addColorStop(.58, 'rgba(' + rgb + ',.27)'); gr.addColorStop(1, 'rgba(' + rgb + ',0)');
      g.fillStyle = gr; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill();
    }
    return o.c;
  }
  function glowSprite(stops) {
    var o = sheet(64, 64, 1), g = o.g, gr = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    stops.forEach(function (s) { gr.addColorStop(s[0], s[1]); });
    g.fillStyle = gr; g.fillRect(0, 0, 64, 64); return o.c;
  }
  var ART = null;
  function art() {
    return ART || (ART = {
      cool: puffSprite('168,172,198'), warm: puffSprite('238,184,108'),
      fire: glowSprite([[0, 'rgba(255,240,186,1)'], [.3, 'rgba(255,164,50,.62)'], [1, 'rgba(255,84,10,0)']]),
      glow: glowSprite([[0, 'rgba(255,200,84,1)'], [.45, 'rgba(255,186,60,.38)'], [1, 'rgba(255,170,40,0)']])
    });
  }

  W.rooms = function (cfg, api) {
    var fig = el('div', 'rooms'), cv = el('canvas', 'rooms-cv'), g = cv.getContext('2d'), caps = el('div', 'rooms-caps');
    var PX = 24, PER = 8, LEAD = 520, BURN = 600, dpr = Math.min(window.devicePixelRatio || 1, 2), A = art(), L = null, spr = null, shell = null;
    fig.setAttribute('role', 'img'); fig.setAttribute('aria-label', T.roomsAlt(cfg.n));
    cv.setAttribute('aria-hidden', 'true');
    fig.appendChild(cv); fig.appendChild(caps);

    var rooms = T.rooms.map(function (r, i) {
      var n = Math.round(r.gt), R = rng(900 + i * 131), k, j;
      var cap = el('div', 'room-cap' + (i > cfg.n - 1 ? ' waiting' : '') + (i < cfg.n - 1 ? ' gold' : ''), '<b>' + r.year + '</b><span class="co2"><span class="num">' + n + '</span> ' + T.roomsUnit.replace(' CO', '\u00a0CO') + '</span>');
      caps.appendChild(cap);
      var o = { i: i, n: n, cols: r.cols, rows: Math.ceil(n / r.cols), vis: i <= cfg.n - 1, gold: i < cfg.n - 1, t0: null, span: 0, cap: cap, num: cap.querySelector('.num'), bales: [], parts: [], floor: [] };
      for (k = 0; k < n; k++) o.bales.push({ col: k % r.cols, row: (k / r.cols) | 0, v: (R() * 4) | 0, dx: (R() - .5) * 1.1, rot: (R() - .5) * .045, ph: R() * 6.283, em: [R(), R(), R(), R(), R(), R(), R(), R(), R(), R(), R(), R()], rank: 0 });
      /* the fire starts in the bottom left corner and climbs */
      o.bales.map(function (b, k) { return { k: k, d: b.col + b.row * 1.35 + R() * .9 }; }).sort(function (a, b) { return a.d - b.d; }).forEach(function (e, idx) { o.bales[e.k].rank = idx; });
      /* PER particles of smoke for every bale, so the cloud is as big as the stack under it */
      for (k = 0; k < n; k++) for (j = 0; j < PER; j++) o.parts.push({ k: k, ox: (R() - .5) * 1.05, oy: (R() - .5) * 1.15, r: .3 + R() * .36, a: .6 + R() * .4, ph: R() * 6.283, rot: R() * 6.283, wob: (R() - .5) * 2, lag: j / PER * BURN + R() * 180, dur: 1900 + R() * 1100 });
      for (k = 0; k < 5 + r.cols * 2; k++) o.floor.push([R(), R(), R(), R()]);
      return o;
    });
    var SR = rng(4242), stars = [], si;
    for (si = 0; si < 78; si++) stars.push({ x: SR(), y: SR(), r: .45 + SR() * SR() * 1.1, b: SR(), ph: SR() * 6.283, sp: 700 + SR() * 1500 });

    function line(c, x1, y1, x2, y2) { c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke(); }
    /* a wall or a roof slab laid in blocks */
    function stone(c, x, y, w, h, R) {
      var tones = ['#3A416B', '#434A76', '#343B63', '#3E4570', '#474E7A'], along = w >= h, len = along ? w : h, t = along ? h : w, p = 0, b;
      while (p < len - .5) {
        b = Math.min(len - p, t * (1.25 + R() * .9)); if (len - p - b < t * .6) b = len - p;
        c.fillStyle = tones[(R() * 5) | 0];
        if (along) c.fillRect(x + p, y, b, h); else c.fillRect(x, y + p, w, b);
        c.fillStyle = 'rgba(8,11,30,.7)';
        if (p > 0) { if (along) c.fillRect(x + p - .5, y, 1, h); else c.fillRect(x, y + p - .5, w, 1); }
        p += b;
      }
      c.fillStyle = 'rgba(240,233,208,.13)'; c.fillRect(x, y, w, 1);
      c.fillStyle = 'rgba(8,11,30,.35)'; c.fillRect(x, y + h - 1, w, 1);
    }
    function shellRoom(c, o) {
      var t = L.t, x = o.x, F = L.F, ew = o.ew, R = rng(77 + o.i * 19), y, xx, row = 0, cw = L.cw, cx = Math.round(o.cx);
      c.fillStyle = '#080C20'; c.fillRect(o.ix, o.iy, o.iw, o.ih);
      c.strokeStyle = 'rgba(240,233,208,.05)'; c.lineWidth = 1;
      for (y = F - 10; y > o.iy + 2; y -= 10, row++) {
        line(c, o.ix, y + .5, o.ix + o.iw, y + .5);
        for (xx = o.ix + (row % 2 ? 9 : 19); xx < o.ix + o.iw - 2; xx += 20) line(c, xx + .5, y, xx + .5, y + 10);
      }
      var sh = c.createLinearGradient(0, o.iy, 0, o.iy + 12); sh.addColorStop(0, 'rgba(0,0,0,.5)'); sh.addColorStop(1, 'rgba(0,0,0,0)');
      c.fillStyle = sh; c.fillRect(o.ix, o.iy, o.iw, 12);
      stone(c, x, o.top, t, F - o.top, R); stone(c, x + ew - t, o.top, t, F - o.top, R); stone(c, x, o.top, ew, t, R);
      /* battlements */
      var mw = Math.round(t * 1.45), m = Math.max(2, Math.floor((ew + mw) / (mw * 2.1))), stp = (ew - mw) / (m - 1), q;
      for (q = 0; q < m; q++) { xx = Math.round(x + q * stp); if (xx + mw > cx - cw / 2 - 2 && xx < cx + cw / 2 + 2) continue; stone(c, xx, o.top - L.ch, mw, L.ch, R); }
      /* chimney, and the flue through the roof under it */
      stone(c, cx - cw / 2, o.top - L.chim, cw, L.chim, R);
      c.fillStyle = '#4B527E'; c.fillRect(cx - cw / 2 - 1.5, o.top - L.chim - 2, cw + 3, 3);
      c.fillStyle = 'rgba(240,233,208,.18)'; c.fillRect(cx - cw / 2 - 1.5, o.top - L.chim - 2, cw + 3, 1);
      c.fillStyle = '#04060F'; c.fillRect(cx - cw / 2 + 2.5, o.top - L.chim - 2, cw - 5, 2); c.fillRect(cx - cw / 2 + 2.5, o.top, cw - 5, t);
      /* floor */
      c.fillStyle = '#4B527E'; c.fillRect(x - 5, F, ew + 10, 4);
      c.fillStyle = 'rgba(240,233,208,.2)'; c.fillRect(x - 5, F, ew + 10, 1);
    }

    function layout() {
      var Wd = fig.clientWidth; if (!Wd) return;
      var t = Wd > 440 ? 6 : 5, gap = Math.max(12, Math.round(Wd * .04));
      var u = Math.max(13, Math.min(32, Math.floor((Wd - 28 - 6 * t - 2 * gap) / 13)));
      var v = Math.round(u * .66), big = rooms[rooms.length - 1], x = 8;
      L = { W: Wd, u: u, v: v, bw: u - 2, bh: v - 2, t: t, hv: Math.round(u * .5), ch: Math.round(t * 1.1), chim: Math.round(u * .56), cgap: Math.round(u * .5), cw: Math.max(9, Math.round(u * .5)) };
      L.F = 20 + big.rows * v * 2 + L.hv + t + L.chim + L.cgap + 6;
      L.H = L.F + 14;
      rooms.forEach(function (o) {
        o.x = x; o.iw = o.cols * u + 2; o.ew = o.iw + 2 * t; o.ix = x + t; o.ih = o.rows * v + L.hv; o.iy = L.F - o.ih; o.top = o.iy - t; o.cx = x + o.ew / 2;
        o.bx = o.ix + 2; o.cb = o.top - L.chim - L.cgap; o.cl = o.cx - o.cols * u / 2;
        x += o.ew + gap;
      });
      cv.style.width = (Wd + PX * 2) + 'px'; cv.style.height = L.H + 'px';
      cv.width = Math.round((Wd + PX * 2) * dpr); cv.height = Math.round(L.H * dpr);
      spr = { straw: [0, 1, 2, 3].map(function (q) { return strawSprite(L.bw, L.bh, dpr, 31 + q * 7); }), gold: goldSprite(L.bw, L.bh, dpr) };
      shell = sheet(Wd + PX * 2, L.H, dpr);
      var c = shell.g, GR = rng(5), gx, gd = c.createLinearGradient(0, 0, Wd + PX * 2, 0);
      gd.addColorStop(0, 'rgba(240,233,208,0)'); gd.addColorStop(.08, 'rgba(240,233,208,.2)'); gd.addColorStop(.92, 'rgba(240,233,208,.2)'); gd.addColorStop(1, 'rgba(240,233,208,0)');
      c.fillStyle = gd; c.fillRect(0, L.F + 4, Wd + PX * 2, 1);
      c.translate(PX, 0);
      c.strokeStyle = 'rgba(240,233,208,.2)'; c.lineWidth = .8; c.lineCap = 'round';
      for (gx = 10; gx < Wd - 6; gx += 9 + GR() * 26) { line(c, gx, L.F + 4, gx - 2, L.F + 1 - GR() * 2.5); line(c, gx + 1.5, L.F + 4, gx + 2.5, L.F + .5 - GR() * 3); line(c, gx + 3, L.F + 4, gx + 5.5, L.F + 1.5); }
      rooms.forEach(function (o) { if (o.vis) shellRoom(c, o); });
      /* captions sit under their rooms and wrap before the next one */
      var vis = rooms.filter(function (o) { return o.vis; }), hh = 0;
      vis.forEach(function (o, q) { o.cap.style.left = o.x + 'px'; o.cap.style.width = (vis[q + 1] ? vis[q + 1].x - o.x - 8 : Wd - o.x) + 'px'; });
      vis.forEach(function (o) { hh = Math.max(hh, o.cap.offsetHeight); });
      caps.style.height = hh + 'px';
    }

    function baleXY(o, b) { return [o.bx + b.col * L.u, L.F - (b.row + 1) * L.v + 2]; }
    function start(o, b) { return LEAD + b.rank * o.span / o.n; }

    function draw(T) {
      var Wd = L.W, u = L.u, v = L.v, bw = L.bw, bh = L.bh, sw = bw + SM * 2, shh = bh + SM * 2, taken = 0;
      g.setTransform(dpr, 0, 0, dpr, PX * dpr, 0); g.clearRect(-PX, 0, Wd + PX * 2, L.H);
      g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1;

      /* where every room is in its story */
      rooms.forEach(function (o) {
        o.el = o.t0 == null ? null : T - o.t0; o.lit = 0;
        if (!o.vis) return;
        o.bales.forEach(function (b) { b.p = o.el == null ? (o.gold ? 1 : 0) : Math.max(0, Math.min(1, (o.el - start(o, b)) / BURN)); o.lit += b.p / o.n; });
        taken += o.lit * o.n;
      });
      taken = Math.min(1, taken / 50);

      /* stars: the smoke is drawn over them later, and the rest dim as the sky fills */
      g.fillStyle = '#F0E9D0';
      stars.forEach(function (s) {
        var x = s.x * (Wd + PX * 2) - PX, y = 6 + s.y * (L.F - 26), hid = false;
        rooms.forEach(function (o) { if (o.vis && x > o.x - 5 && x < o.x + o.ew + 5 && y > o.top - L.chim - 8) hid = true; });
        if (hid) return;
        var a = (.3 + .6 * s.b) * (1 - .6 * taken) * (reduce ? .85 : .68 + .32 * Math.sin(T / s.sp + s.ph)) * sm(-PX, 14, x) * sm(Wd + PX, Wd - 14, x);
        g.globalAlpha = a; g.beginPath(); g.arc(x, y, s.r, 0, 7); g.fill();
        if (s.r > 1.15) { g.globalAlpha = a * .5; g.fillRect(x - s.r * 3, y - .3, s.r * 6, .6); g.fillRect(x - .3, y - s.r * 3, .6, s.r * 6); }
      });
      g.globalAlpha = 1;
      g.drawImage(shell.c, -PX, 0, Wd + PX * 2, L.H);

      rooms.forEach(function (o) {
        if (!o.vis) return;
        var lit = o.lit, mx = o.ix + o.iw / 2, rad = Math.max(o.iw, o.ih) * 1.1, gr;
        /* gold light on the back wall and the floor */
        if (lit > 0) {
          gr = g.createRadialGradient(mx, L.F, 0, mx, L.F, rad); gr.addColorStop(0, 'rgba(255,196,70,' + (.42 * lit) + ')'); gr.addColorStop(1, 'rgba(255,196,70,0)');
          g.fillStyle = gr; g.fillRect(o.ix, o.iy, o.iw, o.ih);
          g.fillStyle = 'rgba(244,196,49,' + (.95 * lit) + ')'; g.fillRect(o.x - 5, L.F, o.ew + 10, 4);
          g.fillStyle = 'rgba(255,244,196,' + (.7 * lit) + ')'; g.fillRect(o.x - 5, L.F, o.ew + 10, 1);
          g.strokeStyle = 'rgba(255,208,96,' + (.5 * lit) + ')'; g.lineWidth = 1; g.strokeRect(o.ix + .5, o.iy + .5, o.iw - 1, o.ih - .5);
        }
        /* loose straw on the floor, gone once the room has burned */
        if (lit < 1) {
          g.globalAlpha = 1 - lit; g.lineWidth = .7; g.lineCap = 'round';
          o.floor.forEach(function (f) {
            var fx = o.x - 4 + f[0] * (o.ew + 8), fl = 4 + f[1] * 7;
            g.strokeStyle = f[2] > .5 ? '#D9C97C' : '#A8954A'; line(g, fx, L.F - .5 - f[3] * 1.2, fx + fl, L.F - .5 - f[2] * 2.4);
          });
          g.globalAlpha = 1;
        }
        /* the bales: straw, then a line of fire crossing each one, then gold */
        o.bales.forEach(function (b) {
          var xy = baleXY(o, b), x = xy[0], y = xy[1], p = b.p, s, pts, f;
          if (p <= 0) {
            g.save(); g.translate(x + bw / 2 + b.dx, y + bh / 2); g.rotate(b.rot); g.drawImage(spr.straw[b.v], -sw / 2, -shh / 2, sw, shh); g.restore();
          } else if (p >= 1) {
            g.drawImage(spr.gold, x - SM, y - SM, sw, shh);
          } else {
            f = p * (bw + 8) - 4; pts = [];
            for (s = 0; s <= 4; s++) pts.push([x + f + Math.sin(b.ph + s * 1.9) * 1.5 + Math.sin(b.ph * 3 + s * .8 + T / 80) * .8, y - SM + s * shh / 4]);
            g.save(); g.beginPath(); g.moveTo(x - SM, y - SM); pts.forEach(function (q) { g.lineTo(q[0], q[1]); }); g.lineTo(x - SM, y + bh + SM); g.closePath(); g.clip();
            g.drawImage(spr.gold, x - SM, y - SM, sw, shh); g.restore();
            g.save(); g.beginPath(); g.moveTo(x + bw + SM, y - SM); pts.forEach(function (q) { g.lineTo(q[0], q[1]); }); g.lineTo(x + bw + SM, y + bh + SM); g.closePath(); g.clip();
            g.translate(x + bw / 2 + b.dx, y + bh / 2); g.rotate(b.rot); g.drawImage(spr.straw[b.v], -sw / 2, -shh / 2, sw, shh);
            g.rotate(-b.rot); g.translate(-(x + bw / 2 + b.dx), -(y + bh / 2));
            g.strokeStyle = 'rgba(24,12,0,.62)'; g.lineWidth = 5; g.lineJoin = 'round'; g.beginPath(); pts.forEach(function (q, k) { if (k) g.lineTo(q[0] + 2, q[1]); else g.moveTo(q[0] + 2, q[1]); }); g.stroke();
            g.restore();
          }
        });
        /* fire, drawn as light */
        g.globalCompositeOperation = 'lighter';
        o.bales.forEach(function (b) {
          var xy = baleXY(o, b), x = xy[0], y = xy[1], p = b.p, since, k, fx, s;
          if (p > 0 && p < 1) {
            fx = x + p * (bw + 8) - 4; s = bh * (2.5 + .5 * Math.sin(T / 47 + b.ph));
            g.lineJoin = 'round'; g.lineCap = 'round';
            [[4.5, 'rgba(255,104,20,.38)'], [2, 'rgba(255,160,48,.6)'], [.7, 'rgba(255,226,150,.7)']].forEach(function (w) {
              g.strokeStyle = w[1]; g.lineWidth = w[0]; g.beginPath();
              for (k = 0; k <= 4; k++) { var px = fx + Math.sin(b.ph + k * 1.9) * 1.5 + Math.sin(b.ph * 3 + k * .8 + T / 80) * .8, py = y + k * bh / 4; if (k) g.lineTo(px, py); else g.moveTo(px, py); }
              g.stroke();
            });
            g.globalAlpha = .8; g.drawImage(A.fire, fx - s / 2, y + bh / 2 - s / 2, s, s);
            for (k = 0; k < 2; k++) { s = bh * (1.1 + .5 * Math.abs(Math.sin(T / (60 + k * 23) + b.ph + k))); g.globalAlpha = .55; g.drawImage(A.fire, fx - s / 2 + Math.sin(T / 70 + b.ph + k * 2) * 2.5, y - s * .55 - k * 2, s, s * 1.25); }
            g.globalAlpha = 1;
          }
          /* fresh gold is still hot */
          if (p >= 1 && o.el != null) {
            since = o.el - start(o, b) - BURN;
            if (since < 650) { s = bw * 1.7; g.globalAlpha = .5 * (1 - since / 650); g.drawImage(A.fire, x + bw / 2 - s / 2, y + bh / 2 - s / 2, s, s); g.globalAlpha = 1; }
          }
          /* embers */
          if (o.el != null && !reduce) for (k = 0; k < 4; k++) {
            var age = o.el - start(o, b) - k * BURN / 4 - b.em[k] * 90, life = 650 + b.em[k + 4] * 850;
            if (age > 0 && age < life) {
              var q = age / life, ex = x + (k + .5) / 4 * bw + (b.em[k + 8] - .5) * 26 * q + Math.sin(age / 130 + b.ph + k) * 2.4, ey = y + bh * .3 - age * (.045 + b.em[k] * .06) - q * q * 10;
              g.globalAlpha = (1 - q) * (.65 + .35 * Math.sin(age / 38 + k)); g.fillStyle = k % 2 ? '#FFD27A' : '#FF9A3C';
              g.beginPath(); g.arc(ex, ey, .8 + b.em[k + 4] * .8, 0, 7); g.fill();
            }
          }
          g.globalAlpha = 1;
        });
        /* the room glows from outside once there is gold in it */
        if (lit > 0) {
          var gw = o.ew * 1.34, gh = Math.max(o.ih * 2.1, 64); g.globalAlpha = .22 * lit * (reduce ? 1 : .93 + .07 * Math.sin(T / 900 + o.i));
          g.save(); g.beginPath(); g.rect(-PX, 0, Wd + PX * 2, L.F + 4); g.clip();
          g.drawImage(A.glow, mx - gw / 2, L.F - o.ih / 2 - gh / 2, gw, gh); g.restore(); g.globalAlpha = 1;
        }
        g.globalCompositeOperation = 'source-over';
        /* light running across the bars, and one glint at a time */
        if (lit >= 1 && !reduce) {
          var ph = o.el != null && o.el < o.total + 1600 ? (o.el - o.total - 150) / 1100 : ((T / 1000 + o.i * 2.3) % 7.5) / 1.2;
          if (ph > 0 && ph < 1) {
            var bx0 = o.ix - 40 + (o.iw + 80) * ph; g.save(); g.beginPath(); g.rect(o.ix, o.iy, o.iw, o.ih); g.clip();
            g.globalCompositeOperation = 'overlay'; gr = g.createLinearGradient(bx0 - 26, 0, bx0 + 26, 0);
            gr.addColorStop(0, 'rgba(255,255,255,0)'); gr.addColorStop(.5, 'rgba(255,255,255,.85)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
            g.fillStyle = gr; g.transform(1, 0, -.45, 1, .45 * (L.F - o.ih / 2), 0); g.fillRect(bx0 - 26, o.iy - 4, 52, o.ih + 8); g.restore();
          }
          var slot = Math.floor(T / 820 + o.i * 3.7), gq = (T / 820 + o.i * 3.7) % 1, gb = o.bales[(slot * 7919 + o.i * 13) % o.n], gxy = baleXY(o, gb), ga = Math.sin(gq * Math.PI), gs = 4.5 * ga + 1;
          g.globalCompositeOperation = 'lighter'; g.globalAlpha = ga * .95; g.fillStyle = '#FFF8DC';
          var sx = gxy[0] + bw * (.2 + ((slot * 31) % 60) / 100), sy = gxy[1] + bh * .34;
          g.fillRect(sx - gs, sy - .35, gs * 2, .7); g.fillRect(sx - .35, sy - gs, .7, gs * 2); g.beginPath(); g.arc(sx, sy, 1, 0, 7); g.fill();
          g.globalAlpha = 1; g.globalCompositeOperation = 'source-over';
        }
      });

      /* smoke: out of the burning bale, up the chimney, into its place in the cloud */
      rooms.forEach(function (o) {
        if (!o.vis || (o.el == null && !o.gold)) return;
        var lit = o.lit, fy = o.top - L.chim * .5, k, q;
        o.parts.forEach(function (p) {
          var b = o.bales[p.k]; q = 1;
          if (o.el != null) { q = (o.el - start(o, b) - p.lag) / p.dur; if (q <= 0) return; if (q > 1) q = 1; }
          var a = sm(0, .4, q), c = sm(.34, 1, q), idle = reduce ? 0 : c;
          var sx = o.bx + b.col * u + bw * (.15 + .7 * p.lag / (BURN + 180)), sy = L.F - (b.row + 1) * v + 2 + bh * .3;
          var hx = o.cl + b.col * u + u / 2 + p.ox * bw, hy = o.cb - b.row * v - v / 2 + p.oy * bh;
          hx = o.cx + (hx - o.cx) * (1 - .1 * b.row / o.rows);
          var x = sx + (o.cx + p.wob * L.cw * .16 - sx) * a, y = sy + (fy - sy) * a;
          x += (hx - x) * c; y += (hy - y) * c;
          x += Math.sin(p.ph + q * 7) * p.wob * u * .5 * c * (1 - c) * 2.2 + idle * Math.sin(T / 2600 + p.ph) * 1.6;
          y += idle * Math.cos(T / 3300 + p.ph * 1.7) * 1.2;
          var R = u * p.r * (.3 + .16 * a + .84 * c), al = p.a * Math.min(1, q / .08) * (.4 + .16 * c);
          var wm = Math.max(.82 * (1 - sm(.2, .6, q)), lit * c * Math.max(0, .62 - (b.row + .5 + p.oy) / o.rows * 1.15));
          g.save(); g.translate(x, y); g.rotate(p.rot + (reduce ? 0 : T / 11000 * (p.wob > 0 ? 1 : -1)));
          g.globalAlpha = al * (1 - wm); g.drawImage(A.cool, -R, -R, R * 2, R * 2);
          if (wm > .02) { g.globalAlpha = al * wm; g.drawImage(A.warm, -R, -R, R * 2, R * 2); }
          g.restore();
        });
        /* a thin thread of smoke keeps the cloud tied to its chimney */
        if (lit >= 1 && !reduce) for (k = 0; k < 5; k++) {
          q = ((T + k * 920 + o.i * 610) % 4600) / 4600;
          var wy = o.top - L.chim - 1 + (o.cb - (o.top - L.chim)) * q, wx = o.cx + Math.sin(q * 5 + k * 1.7 + T / 1900) * 3.5 * q, wr = u * (.16 + .34 * q);
          g.globalAlpha = Math.sin(q * Math.PI) * .34; g.drawImage(A.cool, wx - wr, wy - wr, wr * 2, wr * 2);
        }
        g.globalAlpha = 1;
      });
    }

    var raf = 0, seen = true, tick = 0;
    function frame(T) {
      raf = 0; if (!cv.isConnected || !L) return;
      var active = rooms.some(function (o) { return o.t0 != null && T - o.t0 < o.total + 3600; });
      if (active || reduce || ++tick % 2 === 0) draw(T);
      if (!reduce && seen) raf = requestAnimationFrame(frame);
    }
    function kick() { if (!raf) raf = requestAnimationFrame(frame); }

    api.tale.appendChild(fig);
    layout(); kick();
    if (window.ResizeObserver) new ResizeObserver(function () { var w = L && L.W; if (fig.clientWidth !== w) { layout(); kick(); } }).observe(fig);
    if (window.IntersectionObserver) new IntersectionObserver(function (e) { seen = e[e.length - 1].isIntersecting; if (seen) kick(); }, { rootMargin: '120px' }).observe(fig);

    /* the key is drawn with the same art as the picture */
    var key = el('p', 'rooms-key', '<span class="key-art" aria-hidden="true"><canvas></canvas><b>→</b><canvas></canvas><b>+</b><canvas></canvas></span><span>' + T.roomsKey + '</span>');
    var kc = key.querySelectorAll('canvas'), ks = [strawSprite(30, 19, 2, 31), goldSprite(30, 19, 2), null];
    Array.prototype.forEach.call(kc, function (c, q) {
      c.width = 76; c.height = 54; var k = c.getContext('2d');
      if (ks[q]) k.drawImage(ks[q], 0, 0, 76, 54);
      else [[22, 34, 15], [38, 22, 17], [54, 32, 15], [36, 36, 15], [46, 26, 12], [28, 26, 12]].forEach(function (d) { k.globalAlpha = 1; k.drawImage(A.cool, d[0] - d[2], d[1] - d[2], d[2] * 2, d[2] * 2); });
    });
    api.tale.appendChild(key);
    var whir = el('p', 'whir', '<svg class="wheel" viewBox="0 0 24 24" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><circle cx="12" cy="12" r="9.5"/><circle cx="12" cy="12" r="1.8"/><path d="M12 2.5v19M2.5 12h19M5.3 5.3l13.4 13.4M18.7 5.3L5.3 18.7"/></g></svg><span>Whir,</span> <span>whir,</span> <span>whir.</span>');
    whir.setAttribute('aria-hidden', 'true');
    api.tale.appendChild(whir);
    return {
      spin: function () {
        var o = rooms[cfg.n - 1], words = whir.querySelectorAll('span');
        say('Whir, whir, whir. The straw burns into gold, and smoke rises out of the room.');
        o.span = Math.min(2800, 500 + o.n * 110); o.total = LEAD + o.span + BURN;
        o.cap.classList.add('gold');
        whir.style.setProperty('--spin', (o.total + 900) + 'ms'); whir.classList.add('on');
        words.forEach(function (s, i) { setTimeout(function () { s.classList.add('on'); }, reduce ? 0 : i * 620); });
        if (reduce) { o.gold = true; kick(); return wait(0); }
        o.num.textContent = '0';
        o.bales.forEach(function (b) { setTimeout(function () { o.num.textContent = +o.num.textContent + 1; }, start(o, b) + BURN / 2 + 1700); });
        o.t0 = performance.now(); kick();
        return wait(o.total + 1500);
      }
    };
  };

  /* the names you have been given */
  W.names = function (cfg, api) {
    var box = el('div', 'names');
    var list = el('div', 'name-list');
    var reply = el('p', 'reply');
    var tally = el('p', 'tally');
    var n = 0, done = false, current = null;
    function offer(item, old) {
      var b = el('button', 'name' + (old ? ' old' : ''), item.name); b.type = 'button';
      b.addEventListener('click', function () {
        if (current) current.classList.remove('current');
        b.classList.add('tried', 'current'); current = b; b.setAttribute('aria-disabled', 'true');
        state.tries++; save();
        reply.innerHTML = '<span class="who">' + cfg.asked.replace('%s', item.name) + '</span><span class="said">' + (item.reply || cfg.reply) + '</span>';
        say((item.reply || cfg.reply));
        if (item.note) {
          var ne = noteEl(item.note, true);
          api.margin.insertBefore(ne, api.margin.firstChild);
          paintNames(ne);
        }
        if (!old) n++;
        tally.textContent = n < cfg.min ? cfg.more.replace('%d', cfg.min - n) : '';
        if (n >= cfg.min && !done) {
          done = true;
          action({ t: 'go', label: cfg.next, to: cfg.to }, api);
          settle(api.row.querySelector('.actions'));
        }
      });
      list.appendChild(b);
    }
    cfg.list.forEach(function (i) { offer(i, false); });
    cfg.old.forEach(function (i) { offer(i, true); });
    box.appendChild(list); box.appendChild(reply);
    api.tale.appendChild(box);

    /* the field that will not take your words yet */
    var ask = el('div', 'ask locked');
    ask.innerHTML = '<label for="locked-' + cfg.id + '">' + cfg.lockLabel + '</label><div class="row"><input id="locked-' + cfg.id + '" type="text" readonly aria-disabled="true" aria-describedby="lock-note-' + cfg.id + '" placeholder="' + cfg.lockHint + '"></div><p class="help" id="lock-note-' + cfg.id + '">' + cfg.lockNote + '</p><p class="help lock-say" hidden></p>';
    var lockIn = ask.querySelector('input'), lockSay = ask.querySelector('.lock-say'), lockRow = ask.querySelector('.row');
    function refuse(e) {
      if (e && e.type === 'keydown' && (e.key === 'Tab' || e.key === 'Shift')) return;   // let the keyboard move on
      if (e && e.type === 'keydown') e.preventDefault();
      lockSay.hidden = false; lockSay.textContent = cfg.lockSay;
      lockRow.classList.remove('shake'); void ask.offsetWidth; lockRow.classList.add('shake');
      say(cfg.lockSay + ' ' + cfg.lockNote);
    }
    // a read-only field, not a disabled one: disabled inputs swallow clicks in Safari and Firefox
    lockIn.addEventListener('mousedown', function (e) { e.preventDefault(); refuse(); });
    lockIn.addEventListener('touchstart', function () { refuse(); }, { passive: true });
    lockIn.addEventListener('keydown', refuse);
    lockIn.addEventListener('paste', function (e) { e.preventDefault(); refuse(); });
    api.tale.appendChild(ask);
    api.tale.appendChild(tally);
    tally.textContent = cfg.more.replace('%d', cfg.min);
    return {};
  };

  /* the third day: now you may type */
  W.ask = function (cfg, api) {
    var form = el('form', 'ask');
    form.innerHTML = '<label for="ask-in">' + cfg.label + '</label><div class="row"><input id="ask-in" type="text" autocomplete="off" autocapitalize="words" spellcheck="false" placeholder="' + cfg.hint + '"><button class="btn" type="submit">' + cfg.button + '</button></div>';
    var reply = el('p', 'reply');
    var help = el('p', 'help'); help.textContent = cfg.help0;
    var input = form.querySelector('input');
    var wrong = 0, busy = false;
    // nobody should be stuck here: after one wrong name the messenger will repeat it
    var tell = el('button', 'tell', cfg.tell); tell.type = 'button'; tell.hidden = true;
    tell.addEventListener('click', function () {
      input.value = cfg.answer; help.textContent = cfg.told; say(cfg.told);
      form.querySelector('button[type=submit]').focus();
    });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var v = input.value.trim(); if (!v || busy) return;
      state.typed++; state.tries++; save();
      var verdict = T.judge(v);
      reply.innerHTML = '<span class="who">' + cfg.asked.replace('%s', v.replace(/[<>&]/g, '')) + '</span><span class="said">' + verdict.reply + '</span>';
      say(verdict.reply);
      if (verdict.note) { var ne = noteEl(verdict.note, true); api.margin.insertBefore(ne, api.margin.firstChild); paintNames(ne); }
      if (verdict.ok) {
        busy = true; state.named = true; save(); paintNames(document, true);
        input.disabled = true; form.querySelector('button').disabled = true;
        wait(1500).then(function () { go(cfg.to); });
      } else {
        wrong++; input.select();
        form.querySelector('.row').classList.remove('shake'); void form.offsetWidth; form.querySelector('.row').classList.add('shake');
        help.textContent = cfg.hints[Math.min(wrong - 1, cfg.hints.length - 1)];
        tell.hidden = false;
      }
    });
    form.appendChild(help);
    form.appendChild(tell);
    api.tale.appendChild(form); api.tale.appendChild(reply);
    return {};
  };

  /* three printed endings, struck out one by one */
  W.endings = function (cfg, api) {
    var ul = el('ol', 'endings');
    var items = cfg.list.map(function (e) {
      var li = el('li', e.now ? 'now' : '', '<span class="yr">' + e.y + '</span><span class="txt">' + e.t + '</span>');
      if (e.now) li.style.opacity = 0;
      ul.appendChild(li); return li;
    });
    api.tale.appendChild(ul);
    var fig = api.row.querySelector('.tear');
    var t = 700;
    items.forEach(function (li, i) {
      if (cfg.list[i].now) {
        setTimeout(function () { li.style.transition = 'opacity .8s'; li.style.opacity = 1; }, reduce ? 0 : t + 500);
      } else {
        setTimeout(function () { li.classList.add('struck'); if (cfg.list[i].tear && fig) fig.classList.add('torn'); }, reduce ? 0 : t);
        t += 1300;
      }
    });
    return {};
  };

  /* the names he offers instead */
  W.rebrand = function (cfg, api) {
    var ul = el('ul', 'rebrand');
    cfg.list.forEach(function (r, i) {
      var li = el('li', null, r.name + '<small>' + r.was + '</small>');
      ul.appendChild(li);
      setTimeout(function () { li.classList.add('on'); }, reduce ? 0 : 350 + i * 420);
    });
    api.tale.appendChild(ul);
    return {};
  };

  /* the last page: pass it on */
  W.finish = function (cfg, api) {
    var a = el('div', 'actions');
    var share = el('button', 'btn', cfg.share); share.type = 'button';
    share.addEventListener('click', function () { copy(T.shareText(state)); });
    var score = el('button', 'btn ghost', cfg.score); score.type = 'button'; score.dataset.open = 'score';
    var about = el('button', 'btn ghost', cfg.about); about.type = 'button'; about.dataset.go = 'about';
    a.appendChild(share); a.appendChild(score); a.appendChild(about);
    api.tale.appendChild(a);
    var again = el('button', 'back', cfg.again); again.type = 'button';
    again.addEventListener('click', function () { state.named = false; state.tries = 0; state.typed = 0; state.seen = {}; save(); go('cover'); });
    api.tale.appendChild(again);
    return {};
  };

  function copy(text) {
    function done() { flash('Copied. Paste it anywhere.'); }
    if (navigator.clipboard && window.isSecureContext) { navigator.clipboard.writeText(text).then(done, fallback); } else fallback();
    function fallback() {
      var ta = el('textarea'); ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = 0; document.body.appendChild(ta);
      ta.select(); try { document.execCommand('copy'); done(); } catch (e) { flash('Could not copy. Select the text by hand.'); }
      ta.remove();
    }
  }

  /* ---------- dialogs and global clicks ---------- */
  function openSheet(id) {
    var d = document.getElementById(id);
    if (id === 'score') { d.innerHTML = T.scoreHTML(state); paintNames(d); }
    if (d.showModal) d.showModal(); else d.setAttribute('open', '');
  }
  document.addEventListener('click', function (e) {
    var g = e.target.closest('[data-go]');
    if (g) { var d = g.closest('dialog'); if (d) d.close(); go(g.dataset.go); return; }
    var o = e.target.closest('[data-open]');
    if (o) { openSheet(o.dataset.open); return; }
    var c = e.target.closest('[data-copy]');
    if (c) { copy(T.shareText(state)); return; }
    if (e.target.tagName === 'DIALOG') e.target.close();      // click on the backdrop
  });
  window.addEventListener('popstate', function () { go((location.hash || '#cover').slice(1), { silent: true }); });

  go((location.hash || '#cover').slice(1), { silent: true });
})();
