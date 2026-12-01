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
})();
