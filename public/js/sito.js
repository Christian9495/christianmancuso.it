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

  if (movimentoRidotto.matches || !puntatoreFine.matches) return;

  // Magneti: il controllo segue il puntatore di una frazione (data-magnete="0.3").
  // Il centro si misura all'ingresso, prima che l'elemento si sposti.
  document.querySelectorAll('[data-magnete]').forEach(function (elemento) {
    var forza = parseFloat(elemento.getAttribute('data-magnete')) || 0.35;
    var centroX = 0;
    var centroY = 0;
    elemento.addEventListener('pointerenter', function () {
      var r = elemento.getBoundingClientRect();
      centroX = r.left + r.width / 2;
      centroY = r.top + r.height / 2;
    });
    elemento.addEventListener('pointermove', function (evento) {
      elemento.style.setProperty('--magnete-x', ((evento.clientX - centroX) * forza).toFixed(1) + 'px');
      elemento.style.setProperty('--magnete-y', ((evento.clientY - centroY) * forza).toFixed(1) + 'px');
    });
    elemento.addEventListener('pointerleave', function () {
      elemento.style.removeProperty('--magnete-x');
      elemento.style.removeProperty('--magnete-y');
    });
  });

  // Bolla: un cerchio con un'etichetta (data-segui="Apri") insegue il puntatore
  // sopra un elenco. Decorativa: i link restano quelli dell'elenco.
  document.querySelectorAll('[data-segui]').forEach(function (zona) {
    var bolla = document.createElement('span');
    bolla.className = 'bolla';
    bolla.setAttribute('aria-hidden', 'true');
    bolla.textContent = zona.getAttribute('data-segui');
    document.body.appendChild(bolla);
    function sposta(evento) {
      bolla.style.setProperty('--bolla-x', evento.clientX + 'px');
      bolla.style.setProperty('--bolla-y', evento.clientY + 'px');
    }
    zona.addEventListener('pointerenter', function (evento) {
      // Entra dal punto in cui si trova il puntatore, senza volare dall'angolo.
      bolla.classList.add('bolla--ferma');
      sposta(evento);
      window.requestAnimationFrame(function () {
        bolla.classList.remove('bolla--ferma');
        bolla.classList.add('bolla--attiva');
      });
    });
    zona.addEventListener('pointermove', sposta, { passive: true });
    zona.addEventListener('pointerleave', function () {
      bolla.classList.remove('bolla--attiva');
    });
  });
})();
