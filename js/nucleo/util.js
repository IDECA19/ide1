// leer-espanol-zh/js/nucleo/util.js
/* ============================================================
   MODULO UTILITARIO
   Funciones genericas de escape, aleatoriedad y seleccion
   ============================================================ */
window.LE = window.LE || {};

LE.util = (function () {

  // Escapa texto para insertarlo con seguridad en atributos HTML
  function esc(valor) {
    return String(valor === undefined || valor === null ? '' : valor)
      .replace(/&/g, '&amp;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  // Devuelve una copia mezclada del arreglo (algoritmo Fisher-Yates)
  function mezclar(arreglo) {
    var copia = arreglo.slice();
    for (var i = copia.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = copia[i];
      copia[i] = copia[j];
      copia[j] = tmp;
    }
    return copia;
  }

  // Toma n elementos distintos al azar
  function muestra(arreglo, n) {
    return mezclar(arreglo).slice(0, n);
  }

  // Entero aleatorio entre min y max inclusive
  function azar(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  return { esc: esc, mezclar: mezclar, muestra: muestra, azar: azar };
})();
