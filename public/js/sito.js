// Comportamenti a data-*: il sito funziona anche senza questo file.
(function () {
  var radice = document.documentElement;

  function temaAttuale() {
    var scelto = radice.getAttribute('data-tema');
    if (scelto) return scelto;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'scuro' : 'chiaro';
  }

  document.querySelectorAll('[data-cambia-tema]').forEach(function (pulsante) {
    pulsante.hidden = false;
    pulsante.setAttribute('aria-pressed', String(temaAttuale() === 'scuro'));
    pulsante.addEventListener('click', function () {
      var nuovo = temaAttuale() === 'scuro' ? 'chiaro' : 'scuro';
      radice.setAttribute('data-tema', nuovo);
      pulsante.setAttribute('aria-pressed', String(nuovo === 'scuro'));
      try {
        localStorage.setItem('tema', nuovo);
      } catch (e) {
        // Scelta valida solo per questa pagina.
      }
    });
  });

  // Il telaio si inclina seguendo il puntatore. Proprietà CSS impostate via
  // CSSOM (consentito dalla CSP, a differenza dell'attributo style).
  var movimentoRidotto = window.matchMedia('(prefers-reduced-motion: reduce)');
  var puntatoreFine = window.matchMedia('(pointer: fine)');
  document.querySelectorAll('[data-scena]').forEach(function (scena) {
    if (movimentoRidotto.matches || !puntatoreFine.matches) return;
    var attesa = 0;
    window.addEventListener(
      'pointermove',
      function (evento) {
        if (attesa) return;
        attesa = window.requestAnimationFrame(function () {
          attesa = 0;
          var x = evento.clientX / window.innerWidth - 0.5;
          var y = evento.clientY / window.innerHeight - 0.5;
          scena.style.setProperty('--inclina-x', (x * 14).toFixed(2) + 'deg');
          scena.style.setProperty('--inclina-y', (y * -10).toFixed(2) + 'deg');
        });
      },
      { passive: true }
    );
  });
})();
