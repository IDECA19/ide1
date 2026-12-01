// leer-espanol-zh/js/nucleo/audio.js
/* ============================================================
   MODULO DE AUDIO
   Sintesis de voz del navegador (espanol y chino mandarin)
   ============================================================ */
window.LE = window.LE || {};

LE.audio = (function () {

  var sintetizador = window.speechSynthesis || null;
  var voces = [];
  var listo = false;

  function iniciar(alCerrar) {
    if (!sintetizador) { listo = true; if (alCerrar) alCerrar(); return; }

    function refrescar() {
      voces = sintetizador.getVoices() || [];
      listo = true;
      if (alCerrar) alCerrar();
    }

    refrescar();
    sintetizador.onvoiceschanged = refrescar;
    setTimeout(refrescar, 600);
  }

  function vocesEspanol() {
    return voces.filter(function (v) { return /^es/i.test(v.lang); });
  }

  function hayVozEspanol() {
    return vocesEspanol().length > 0;
  }

  function vozPreferida(prefijo) {
    var nombre = (LE.estado && LE.estado.datos && LE.estado.datos.config && LE.estado.datos.config.voz) || "";
    var candidatas = voces.filter(function (v) {
      return new RegExp("^" + prefijo, "i").test(v.lang);
    });
    if (prefijo === "es" && nombre) {
      var elegida = candidatas.filter(function (v) { return v.name === nombre; })[0]
        || voces.filter(function (v) { return v.name === nombre; })[0];
      if (elegida) return elegida;
    }
    return candidatas[0] || null;
  }

  function hablar(texto, opciones) {
    opciones = opciones || {};
    if (!sintetizador) return false;

    sintetizador.cancel();

    var idioma = opciones.lang || "es-ES";
    var prefijo = idioma.slice(0, 2).toLowerCase();
    var voz = vozPreferida(prefijo);
    var tasaConfig = (LE.estado && LE.estado.datos && LE.estado.datos.config && LE.estado.datos.config.velocidad) || 0.95;
    var tasaBase = opciones.rate || (prefijo === "zh" ? 0.9 : tasaConfig);

    var u = new SpeechSynthesisUtterance(String(texto || ""));
    u.lang = idioma;
    if (voz) u.voice = voz;

    if (LE.pronunciacionPro && typeof LE.pronunciacionPro.prepararUtterance === "function") {
      LE.pronunciacionPro.prepararUtterance(u, texto, opciones, tasaBase);
    } else {
      u.rate = tasaBase;
      u.pitch = 1;
      u.volume = 1;
    }

    if (opciones.elemento) {
      opciones.elemento.classList.add("hablando");
      u.onend = function () { opciones.elemento.classList.remove("hablando"); };
      u.onerror = function () { opciones.elemento.classList.remove("hablando"); };
    }

    sintetizador.speak(u);
    return true;
  }

  function parar() {
    if (sintetizador) sintetizador.cancel();
  }

  function disponible() {
    return !!sintetizador;
  }

  return {
    iniciar: iniciar,
    hablar: hablar,
    parar: parar,
    disponible: disponible,
    hayVozEspanol: hayVozEspanol,
    vocesEspanol: vocesEspanol,
    todas: function () { return voces; },
    estaListo: function () { return listo; }
  };
})();
