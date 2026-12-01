/* ============================================================
   OPCION DE INSTRUCCIONES EN CHINO SIMPLIFICADO (NO INVASIVO)
   ============================================================ */
(function (global) {
  "use strict";

  var STORAGE_KEY = "le_mostrar_instrucciones_zh";

  // Traducciones frecuentes de instrucciones y notas didacticas al chino simplificado
  var TRADUCCIONES_INSTRUCCIONES = {
    "la mas facil: primero m, luego la vocal, todo de un soplo.": "最简单：先发 m 的音，再发元音，一口气连读。",
    "p sin aire, suena como b china.": "不送气的 p，听起来像汉语拼音的 b。",
    "t sin aire, suena como d china.": "不送气的 t，听起来像汉语拼音的 d。",
    "la lengua no se enrolla, posicion en los alveolos.": "舌尖不卷起，放在上齿龈处。",
    "distinga bien n y ñ.": "注意区分 n 和 ñ 的发音。",
    "s sorda, cuerdas vocales sin vibrar.": "清辅音 s，声带不振动。",
    "lengua tocando suavemente los dientes de arriba.": "舌尖轻触上齿背。",
    "b y v suenan igual.": "b 和 v 发音相同。",
    "fe / fi no existen en chino, se leen rapido.": "汉语中没有 fe / fi，请快速连读。",
    "en gue / gui la u no suena.": "在 gue / gui 中，u 不发音。",
    "en que / qui la u no suena, y no lleva aire.": "在 que / qui 中，u 不发音且不送气。",
    "como h china; ante e / i se parece a x china.": "像汉语的 h；在 e / i 前接近汉语的 x。",
    "un solo sonido, no separe en t + sh.": "一个整体音，不要拆成 t + sh。",
    "ll y y suenan igual (yeismo).": "ll 和 y 发音相同（西班牙语常见拼读合并现象）。",
    "lengua pegada al paladar, como ni + vocal rapido.": "舌面贴近硬腭，类似快速拼读 ni + 元音。",
    "no existe en chino: use una d rapidisima y muy suave.": "汉语中没有此音：用非常轻且极快的 d 来近似。",
    "en america latina z y ce/ci suenan como s.": "在拉丁美洲，z 和 ce/ci 的发音与 s 相同。",
    "los dos consonantes deben ir muy pegados, sin vocal entre ellos.": "两个辅音要紧密相连，中间不要加元音。",
    "las vocales debiles i / u se unen con las fuertes a / e / o en una sola silaba.": "弱元音 i / u 与强元音 a / e / o 组合成一个音节。",
    "vocal al principio, consonante al final: cierre suave, sin anadir vocal.": "元音在前，辅音在后：轻柔收音，不要额外加元音。"
  };

  function normalizarClave(texto) {
    return String(texto || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/\s+/g, " ")
      .trim()
      .toLowerCase();
  }

  function traducirInstruccion(texto) {
    var limpio = String(texto || "").trim();
    if (!limpio) return "";
    var clave = normalizarClave(limpio);
    return TRADUCCIONES_INSTRUCCIONES[clave] || "";
  }

  function estaActivo() {
    try {
      return localStorage.getItem(STORAGE_KEY) === "1";
    } catch (e) {
      return false;
    }
  }

  function establecerActivo(activo) {
    try {
      localStorage.setItem(STORAGE_KEY, activo ? "1" : "0");
    } catch (e) {}
    renderizarEtiquetasZh();
  }

  function esElementoInstruccion(el) {
    if (!el || !el.tagName) return false;
    if (el.classList && el.classList.contains("le-zh-instr")) return false;
    if (el.closest && el.closest("button, select, input, textarea, .le-zh-instr-control")) return false;

    var tag = el.tagName.toUpperCase();
    if (["SCRIPT", "STYLE", "NOSCRIPT", "CODE", "PRE"].indexOf(tag) !== -1) return false;

    var txt = (el.textContent || "").trim();
    if (!txt || txt.length < 10) return false;

    var cls = (typeof el.className === "string" ? el.className : "").toLowerCase();
    var id = (el.id || "").toLowerCase();
    var esTextoCortoDidactico =
      cls.indexOf("nota") !== -1 ||
      cls.indexOf("instruc") !== -1 ||
      cls.indexOf("ayuda") !== -1 ||
      cls.indexOf("hint") !== -1 ||
      id.indexOf("nota") !== -1 ||
      id.indexOf("instruc") !== -1;

    if (esTextoCortoDidactico) return true;
    return ["P", "SMALL", "SPAN", "LI", "LABEL"].indexOf(tag) !== -1 && txt.length <= 220;
  }

  function limpiarMarcadoresZh() {
    var nodes = document.querySelectorAll(".le-zh-instr");
    for (var i = 0; i < nodes.length; i++) {
      nodes[i].remove();
    }
  }

  function renderizarEtiquetasZh() {
    limpiarMarcadoresZh();
    if (!estaActivo()) return;

    var candidatos = document.querySelectorAll("p, small, span, li, label, div");
    for (var i = 0; i < candidatos.length; i++) {
      var el = candidatos[i];
      if (!esElementoInstruccion(el)) continue;

      // Evitar duplicar si un contenedor padre ya fue marcado
      if (el.querySelector && el.querySelector(".le-zh-instr")) continue;

      var trad = traducirInstruccion(el.textContent);
      if (!trad) continue;

      var badge = document.createElement("span");
      badge.className = "le-zh-instr";
      badge.textContent = " [" + trad + "]";
      badge.style.display = "block";
      badge.style.marginTop = "4px";
      badge.style.color = "#1f5a8a";
      badge.style.fontSize = "0.92em";
      el.appendChild(badge);
    }
  }

  function insertarInterruptorZh() {
    if (document.getElementById("le-toggle-zh-btn")) return;

    var cont = document.createElement("div");
    cont.className = "le-zh-instr-control";
    cont.style.cssText =
      "position:fixed;right:12px;bottom:12px;z-index:9999;" +
      "background:#ffffff;border:1px solid #cbd5e1;border-radius:8px;" +
      "padding:6px 10px;box-shadow:0 2px 8px rgba(0,0,0,0.12);font-size:13px;";

    var label = document.createElement("label");
    label.style.cssText = "display:flex;align-items:center;gap:6px;cursor:pointer;margin:0;";

    var chk = document.createElement("input");
    chk.type = "checkbox";
    chk.id = "le-toggle-zh-btn";
    chk.checked = estaActivo();

    var span = document.createElement("span");
    span.textContent = "简体中文说明 (CH)";

    chk.addEventListener("change", function () {
      establecerActivo(chk.checked);
    });

    label.appendChild(chk);
    label.appendChild(span);
    cont.appendChild(label);
    document.body.appendChild(cont);
  }

  function iniciar() {
    insertarInterruptorZh();
    renderizarEtiquetasZh();

    var observer = new MutationObserver(function () {
      var chk = document.getElementById("le-toggle-zh-btn");
      if (chk) chk.checked = estaActivo();
      renderizarEtiquetasZh();
    });

    if (document.body) {
      observer.observe(document.body, { childList: true, subtree: true });
    }
  }

  global.LE = global.LE || {};
  global.LE.instruccionesZh = {
    estaActivo: estaActivo,
    establecerActivo: establecerActivo,
    traducirInstruccion: traducirInstruccion,
    refrescar: renderizarEtiquetasZh
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", iniciar);
  } else {
    iniciar();
  }
})(window);
