/* worklynq.com product pages (Modules, Assist, Integrations).
   - A big play button over an inline video starts it.
   - Anything with data-video plays that tutorial in a pop-up player; .shot-zoom pictures open larger.
     Without JavaScript, those links go to the video tutorials page and pictures stay as they are.
   - The sticky section bar (.ibar) highlights where you are.
   - On phones, long benefit lists show three items and a "Show more" button. */
(function () {
  // Inline videos with a big play button
  document.querySelectorAll('.tour-frame').forEach(function (frame) {
    var video = frame.querySelector('video'), btn = frame.querySelector('.tour-play');
    if (!video || !btn) return;
    video.removeAttribute('controls');
    btn.addEventListener('click', function () {
      frame.classList.add('is-playing'); video.setAttribute('controls', '');
      var p = video.play(); if (p && p.catch) p.catch(function () {});
      video.focus();
    });
    video.addEventListener('play', function () { frame.classList.add('is-playing'); video.setAttribute('controls', ''); });
  });

  // Pop-up viewer for videos and pictures
  var dlg = document.getElementById('iviewer');
  if (!dlg) {
    dlg = document.createElement('dialog');
    dlg.className = 'iviewer'; dlg.id = 'iviewer'; dlg.setAttribute('aria-label', 'Video');
    dlg.innerHTML = '<div class="iviewer-bar"><span class="iviewer-title"></span><button type="button" class="iviewer-close" aria-label="Close">&times;</button></div><div class="iviewer-body"></div>';
    document.body.appendChild(dlg);
  }
  if (dlg.showModal) {
    var body = dlg.querySelector('.iviewer-body'), title = dlg.querySelector('.iviewer-title');
    var open = function (label, node) {
      body.innerHTML = ''; body.appendChild(node); title.textContent = label;
      dlg.setAttribute('aria-label', label);
      dlg.showModal();
    };
    document.querySelectorAll('[data-video]').forEach(function (a) {
      a.addEventListener('click', function (e) {
        e.preventDefault();
        var key = a.getAttribute('data-video');
        var v = document.createElement('video');
        v.controls = true; v.playsInline = true; v.preload = 'auto';
        v.poster = '/assets/videos/' + key + '.webp';
        v.innerHTML = '<source src="/assets/videos/' + key + '.mp4" type="video/mp4">' +
          '<track kind="captions" src="/assets/videos/' + key + '.vtt" srclang="en" label="English">';
        open(a.getAttribute('data-title') || 'Video', v);
        var p = v.play(); if (p && p.catch) p.catch(function () {});
      });
    });
    document.querySelectorAll('.shot-zoom').forEach(function (b) {
      b.addEventListener('click', function () {
        var img = new Image();
        img.src = b.getAttribute('data-full');
        img.alt = b.querySelector('img').alt;
        var cap = b.closest('figure') && b.closest('figure').querySelector('figcaption');
        open(cap ? cap.textContent : img.alt, img);
      });
    });
    dlg.querySelector('.iviewer-close').addEventListener('click', function () { dlg.close(); });
    dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });
    dlg.addEventListener('close', function () { var v = body.querySelector('video'); if (v) v.pause(); body.innerHTML = ''; });
  }

  // Section bar: highlight where you are
  var links = [].slice.call(document.querySelectorAll('.ibar a'));
  var map = {}; links.forEach(function (a) { map[a.getAttribute('href').slice(1)] = a; });
  if (links.length && 'IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        links.forEach(function (a) { a.removeAttribute('aria-current'); });
        var a = map[e.target.id]; if (!a) return; // sections marked data-bar-clear just clear it
        a.setAttribute('aria-current', 'true');
        var bar = a.closest('ul'); if (bar && bar.scrollWidth > bar.clientWidth) bar.scrollTo({ left: a.offsetLeft - 16, behavior: 'smooth' });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    Object.keys(map).forEach(function (id) { var el = document.getElementById(id); if (el) io.observe(el); });
    document.querySelectorAll('[data-bar-clear]').forEach(function (el) { io.observe(el); });
  }

  // Phones: three benefits, then a button for the rest
  if (!window.matchMedia('(max-width: 640px)').matches) return;
  document.querySelectorAll('.ibenefits').forEach(function (ul) {
    var n = ul.children.length; if (n <= 3) return;
    ul.classList.add('is-short');
    var name = (ul.closest('.irow') || document).querySelector('h3');
    var b = document.createElement('button'); b.type = 'button'; b.className = 'imore';
    b.textContent = 'Show ' + (n - 3) + ' more';
    b.setAttribute('aria-label', 'Show ' + (n - 3) + ' more about ' + (name ? name.textContent : 'this'));
    b.addEventListener('click', function () { ul.classList.remove('is-short'); b.remove(); });
    ul.after(b);
  });
})();
