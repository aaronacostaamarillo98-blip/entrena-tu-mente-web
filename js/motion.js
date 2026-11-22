/* Entrena tu mente · animaciones (GSAP + Lottie).
   No reemplaza el sistema .reveal de main.js: solo anima el inicio y la confirmación de la cita.
   Sin JS el contenido se ve completo; con "reducir movimiento" solo hay fundidos suaves. */
(function () {
  'use strict';
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function safe(fn) { try { fn(); } catch (e) { /* nunca romper la página */ } }

  // Cita confirmada: la tilde se dibuja (Lottie) en lugar del ícono fijo
  safe(function () {
    if (!window.lottie || !('MutationObserver' in window)) return;
    new MutationObserver(function () {
      var ico = document.querySelector('.ag-done-ico:not([data-lottie])');
      if (!ico) return;
      ico.setAttribute('data-lottie', '1');
      ico.innerHTML = '';
      var a = lottie.loadAnimation({ container: ico, renderer: 'svg', loop: false, autoplay: !reduce, path: 'anim/check.json' });
      if (reduce) a.addEventListener('DOMLoaded', function () { a.goToAndStop(44, true); });
    }).observe(document.body, { childList: true, subtree: true });
  });

  if (!window.gsap) return;
  var R = reduce ? 0 : 1;

  // Inicio: el título entra palabra por palabra y después el resto, en orden
  safe(function () {
    var h1 = document.querySelector('.hero h1');
    if (!h1) return;
    function w(t) { return t ? '<etm-w style="display:inline-block;overflow:hidden;vertical-align:top;padding-bottom:.06em"><etm-i style="display:inline-block">' + t + '</etm-i></etm-w>' : ''; }
    h1.innerHTML = h1.innerHTML.split(/(<span>.*?<\/span>)/).map(function (part) {
      if (part.indexOf('<span>') === 0) return '<span>' + part.slice(6, -7).split(' ').map(w).join(' ') + '</span>';
      return part.split(' ').map(w).join(' ');
    }).join('');
    var tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
    tl.from('.hero-card', { opacity: 0, scale: reduce ? 1 : .97, duration: 1 })
      .from('.hero .eyebrow', { y: 14 * R, opacity: 0, duration: .6 }, .2)
      .from('.hero h1 etm-i', { yPercent: 110 * R, opacity: reduce ? 0 : 1, duration: 1, stagger: .06 }, .3)
      .from('.hero-lead', { y: 20 * R, opacity: 0, duration: .7 }, '-=.6')
      .from('.hero .btn-row .btn', { y: 18 * R, opacity: 0, duration: .6, stagger: .08 }, '-=.5')
      .from('.hero-chip', { y: 14 * R, opacity: 0, duration: .5, stagger: .07 }, '-=.4');
  });
})();
