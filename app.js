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
          return c === ' ' ? '<i class="gap"> </i>' : '<i style="--i:' + (k++) + '">' + (said ? c : 'x') + '</i>';
        }).join('');
        s.dataset.painted = String(said);
        if (said && fresh) s.classList.add('fresh');
      }
      if (said) { s.classList.add('said-it'); s.removeAttribute('aria-label'); s.removeAttribute('title'); }
      else { s.classList.remove('said-it'); s.setAttribute('aria-label', 'a name, left blank'); s.setAttribute('title', 'A name, left blank until you say it'); }
    });
  }
  function noteEl(n, enter) {
    var d = el('div', 'note ' + (n.k || 'tale') + (enter ? ' enter' : ''), (n.y ? '<b class="y">' + n.y + '.</b> ' : '') + n.h);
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
    document.body.dataset.theme = sc.theme;
    document.body.dataset.scene = sc.id;
    document.querySelector('meta[name=theme-color]').setAttribute('content', sc.theme === 'night' ? '#101733' : '#E9ECE4');
    if (!(opts && opts.silent) && location.hash !== '#' + sc.id) history.pushState(null, '', '#' + sc.id);
    stage.innerHTML = '';
    window.scrollTo(0, 0);
    drawRail();
    if (sc.kind === 'cover') drawCover(sc);
    else if (sc.kind === 'about') drawAbout(sc);
    else drawScene(sc);
    paintNames(document);
    document.title = (sc.title ? sc.title + '. ' : '') + 'Guess My Name';
    stage.focus({ preventScroll: true });
  }

  function drawCover(sc) {
    var w = el('div', 'scene cover');
    var left = el('div');
    left.appendChild(el('h1', null, sc.h1));
    left.appendChild(el('p', 'lede', sc.lede));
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
    head.appendChild(el('h1', 'scene-title', sc.title));
    w.appendChild(head);
    if (sc.art) w.appendChild(inkFig(sc.art));
    var steps = el('div', 'steps'); w.appendChild(steps);
    stage.appendChild(w);
    reveal(sc, steps, 0, true);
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

  /* three rooms of straw, drawn to scale: area = what was burned that year */
  /* one bale = one billion tonnes of CO2; bales stack from the floor up, so the count is the chart */
  W.rooms = function (cfg, api) {
    var fig = el('div', 'rooms');
    var boxes = T.rooms.map(function (r, i) {
      var f = el('figure', 'room' + (i < cfg.n - 1 ? ' gold' : '') + (i > cfg.n - 1 ? ' waiting' : ''));
      var n = Math.round(r.gt), walls = el('div', 'walls'), stack = el('div', 'stack');
      stack.style.setProperty('--cols', r.cols);
      for (var k = 0; k < n; k++) {
        var b = el('i', 'bale');
        b.style.setProperty('--d', Math.round(k * 1700 / n) + 'ms');
        stack.appendChild(b);
      }
      walls.appendChild(stack);
      f.appendChild(walls);
      f.appendChild(el('figcaption', null, '<b>' + r.year + '</b>' + r.cap));
      fig.appendChild(f); return f;
    });
    fig.setAttribute('role', 'img');
    fig.setAttribute('aria-label', T.roomsAlt(cfg.n));
    api.tale.appendChild(fig);
    var key = el('p', 'rooms-key', '<span class="key-art" aria-hidden="true"><i class="bale"></i><i class="bale ingot"></i></span><span>' + T.roomsKey + '</span>');
    api.tale.appendChild(key);
    var whir = el('p', 'whir', '<span>Whir,</span> <span>whir,</span> <span>whir.</span>');
    whir.setAttribute('aria-hidden', 'true');
    api.tale.appendChild(whir);
    return {
      spin: function () {
        var room = boxes[cfg.n - 1], words = whir.querySelectorAll('span');
        say('Whir, whir, whir. The straw turns to gold.');
        room.classList.add('spinning');
        requestAnimationFrame(function () { requestAnimationFrame(function () { room.classList.add('gold'); }); });
        words.forEach(function (s, i) { setTimeout(function () { s.classList.add('on'); }, reduce ? 0 : i * 620); });
        return wait(2350);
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
