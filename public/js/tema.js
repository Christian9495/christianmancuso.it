// Caricato in modo sincrono nel <head>: applica il tema salvato prima del
// primo disegno, così non c'è il lampo di colore sbagliato.
(function () {
  try {
    var tema = localStorage.getItem('tema');
    if (tema === 'chiaro' || tema === 'scuro') {
      document.documentElement.setAttribute('data-tema', tema);
    }
  } catch (e) {
    // localStorage non disponibile: si segue il tema di sistema.
  }
})();
