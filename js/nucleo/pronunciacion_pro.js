/* ============================================================
   MOTOR FONETICO PRO PARA TTS (ESPANOL Y CHINO MANDARIN)
   ============================================================ */
(function (global) {
  "use strict";

  // Mapa fonetico refinado para evitar deletreo ("b-a") y expansion a palabras
  // largas ("niña", "lluvia") en sintetizadores de voz en espanol.
  const SILABAS_FONETICAS = {
    "ba": "ba",
    "be": "be",
    "bi": "bi",
    "bo": "bo",
    "bu": "bu",
    "bá": "ba",
    "bé": "be",
    "bí": "bi",
    "bó": "bo",
    "bú": "bu",
    "ña": "ñia",
    "ñe": "ñie",
    "ñi": "ñii",
    "ño": "ñio",
    "ñu": "ñiu",
    "lla": "ya",
    "lle": "ye",
    "lli": "yi",
    "llo": "yo",
    "llu": "yu",
    "lla / ya": "ya",
    "lle / ye": "ye",
    "lli / yi": "yi",
    "llo / yo": "yo",
    "llu / yu": "yu",
    "ya": "ya",
    "ye": "ye",
    "yi": "yi",
    "yo": "yo",
    "yu": "yu",
    "cha": "cha",
    "che": "che",
    "chi": "chi",
    "cho": "cho",
    "chu": "chu",
    "que": "ke",
    "qui": "ki",
    "gue": "gue",
    "gui": "gui",
    "güe": "güe",
    "güi": "güi",
    "ce": "se",
    "ci": "si"
  };

  const LETRAS_AISLADAS = {
    "a": "a",
    "e": "e",
    "i": "i",
    "o": "o",
    "u": "u",
    "b": "be",
    "c": "ce",
    "d": "de",
    "f": "efe",
    "g": "ge",
    "h": "ache",
    "j": "jota",
    "k": "ka",
    "l": "ele",
    "m": "eme",
    "n": "ene",
    "ñ": "eñe",
    "p": "pe",
    "q": "cu",
    "r": "ere",
    "rr": "erre",
    "s": "ese",
    "t": "te",
    "v": "uve",
    "w": "doble ve",
    "x": "equis",
    "y": "ye",
    "z": "zeta"
  };

  function sanearTexto(texto) {
    if (texto === null || texto === undefined) return "";
    return String(texto)
      .replace(/<[^>]+>/g, " ")
      .replace(/[\u200B-\u200D\uFEFF]/g, "")
      .replace(/\s+/g, " ")
      .trim();
  }

  function normalizarEspanol(texto, opciones) {
    const opts = opciones || {};
    const limpio = sanearTexto(texto);
    if (!limpio) return "";

    const clave = limpio.toLowerCase().replace(/[.!?,;:]+$/g, "").trim();

    if (opts.modo === "letra" && LETRAS_AISLADAS[clave]) {
      return LETRAS_AISLADAS[clave];
    }
    if (opts.modo === "silaba" && SILABAS_FONETICAS[clave]) {
      return SILABAS_FONETICAS[clave];
    }
    if (opts.modo !== "frase") {
      if (LETRAS_AISLADAS[clave]) return LETRAS_AISLADAS[clave];
      if (SILABAS_FONETICAS[clave]) return SILABAS_FONETICAS[clave];
    }

    return limpio
      .replace(/([,;:])(?=[\p{L}\p{N}])/gu, "$1 ")
      .replace(/\s+([.,;!?¿¡])/g, "$1");
  }

  function prepararUtterance(utterance, textoOriginal, opciones, tasaBase) {
    const opts = opciones || {};
    const idioma = opts.lang || utterance.lang || "es-ES";
    const prefijo = idioma.slice(0, 2).toLowerCase();
    const limpio = sanearTexto(textoOriginal);

    utterance.lang = idioma;
    utterance.pitch = typeof opts.pitch === "number" ? opts.pitch : 1.0;
    utterance.volume = typeof opts.volume === "number" ? opts.volume : 1.0;

    if (prefijo === "zh") {
      utterance.text = limpio;
      utterance.rate = typeof opts.rate === "number" ? opts.rate : (tasaBase || 0.9);
      return utterance;
    }

    const textoNormalizado = normalizarEspanol(limpio, opts);
    utterance.text = textoNormalizado;

    const esCorto = textoNormalizado.replace(/[.!?]/g, "").trim().length <= 4;
    const rateSolicitado = typeof opts.rate === "number" ? opts.rate : (tasaBase || 0.95);
    utterance.rate = esCorto ? Math.min(rateSolicitado, 0.88) : rateSolicitado;

    return utterance;
  }

  global.LE = global.LE || {};
  global.LE.pronunciacionPro = {
    SILABAS_FONETICAS,
    LETRAS_AISLADAS,
    sanearTexto,
    normalizarEspanol,
    prepararUtterance
  };
})(window);
