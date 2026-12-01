// leer-espanol-zh/js/vistas/vistas.js
/* ============================================================
   MODULO DE VISTAS
   Genera el HTML de cada pagina del libro.
   Ahora usa el campo "decir" de cada entrada para enviar al TTS
   la pronunciacion correcta, evitando lecturas raras.
   ============================================================ */
window.LE = window.LE || {};
LE.vistas = (function () {

  var esc = LE.util.esc;

  /* ------------------------------------------------------------
     BLOQUE 1: COMPONENTES REUTILIZABLES
     ------------------------------------------------------------ */
  function btnAudio(texto, etiqueta, lang) {
    return '<button type="button" class="btn-sonido" data-decir="' + esc(texto) + '"' +
      (lang ? ' data-lang="' + esc(lang) + '"' : '') + '>' + esc(etiqueta || 'Oír') + '</button>';
  }

  function btnAprender(clave) {
    var activo = LE.estado.esAprendido(clave);
    return '<button type="button" class="btn-aprender' + (activo ? ' activo' : '') +
      '" data-aprender="' + esc(clave) + '">' + (activo ? '✓ Aprendido' : 'Marcar') + '</button>';
  }

  function apoyoChino(hz, py) {
    return '<div class="detalle">' +
      '<span class="hanzi zh">' + esc(hz) + '</span> ' +
      '<span class="py">' + esc(py) + '</span>' +
      '</div>';
  }

  function tituloPagina(es, zh) {
    return '<h2>' + esc(es) + '<small class="zh">' + esc(zh) + '</small></h2>';
  }

  /* ------------------------------------------------------------
     BLOQUE 2: PORTADA
     ------------------------------------------------------------ */
  function portada() {
    var html = '<div class="portada">';
    html += '<p class="titulo-grande">Mi primer libro de español</p>';
    html += '<p class="zh" style="font-size:1.4rem">我的第一本西班牙语读本</p>';
    html += '<p class="dibujo">📖 🗣️ ✏️</p>';
    html += '</div>';

    html += '<div class="nota-libro zh">';
    html += '<strong>使用说明 / Cómo usar este libro</strong><ol class="lista-pasos">';
    html += '<li>Siga el orden: vocales, consonantes, sílabas, palabras, frases, lectura y práctica.</li>';
    html += '<li>Pulse "Oír", escuche y repita en voz alta tres veces.</li>';
    html += '<li>Los hanzi y el pinyin son solo aproximaciones: guíese por el audio.</li>';
    html += '<li>Tres claves: p/t/c sin aire, h muda, v igual a b.</li>';
    html += '<li>Marque lo aprendido; el progreso se guarda en este navegador.</li>';
    html += '</ol></div>';

    html += '<div class="nota-libro">';
    html += '<strong>Requisito de audio:</strong> el navegador usa las voces instaladas en el sistema. ' +
            'Si no escucha nada, instale una voz en español (Windows: Configuración &gt; Hora e idioma &gt; Voz).';
    html += '</div>';
    return html;
  }

  /* ------------------------------------------------------------
     BLOQUE 3: VOCALES (usa campo "decir")
     ------------------------------------------------------------ */
  function vocales() {
    var html = tituloPagina('Las cinco vocales', '五个元音：a e i o u');
    html += '<div class="nota-libro zh">西班牙语只有五个元音，每个元音<strong>只有一个固定的音</strong>，' +
            '长短一样，不滑动。这是最重要的一课。</div>';
    html += '<div class="rejilla">';

    LE.datos.vocales.forEach(function (v) {
      var clave = 'voc-' + v.letra;
      html += '<article class="tarjeta' + (LE.estado.esAprendido(clave) ? ' aprendida' : '') + '" data-tarjeta="' + esc(clave) + '">';
      html += '<div class="grafema vocal">' + esc(v.letra.toUpperCase()) + ' ' + esc(v.letra) + '</div>';
      html += '<div class="ipa">' + esc(v.ipa) + '</div>';
      html += apoyoChino(v.hz, v.py);
      html += '<p class="detalle zh">' + esc(v.nota) + '</p>';
      html += '<div class="dibujo">' + v.dibujo + '</div>';
      html += '<p class="ejemplo"><strong>' + esc(v.ejemplo) + '</strong> · <span class="zh">' + esc(v.ejemploZh) + '</span></p>';
      html += '<div class="acciones">' + btnAudio(v.decir, 'Letra 字母') + btnAudio(v.ejemplo, 'Palabra 单词') + btnAprender(clave) + '</div>';
      html += '</article>';
    });

    html += '</div>';
    return html;
  }

  /* ------------------------------------------------------------
     BLOQUE 4: CONSONANTES (usa campo "decir")
     ------------------------------------------------------------ */
  function consonantes() {
    var html = tituloPagina('Las consonantes', '辅音：用汉语搭桥');
    html += '<div class="nota-libro zh"><strong>三条黄金规则：</strong>' +
            '1) p / t / c(a,o,u) 不送气；' +
            '2) h 永远不发音；' +
            '3) v 读成 b。r 与 rr 汉语没有，需要单独练习。</div>';
    html += '<div class="rejilla">';

    LE.datos.consonantes.forEach(function (c, i) {
      var clave = 'con-' + i;
      html += '<article class="tarjeta' + (LE.estado.esAprendido(clave) ? ' aprendida' : '') + '" data-tarjeta="' + esc(clave) + '">';
      html += '<div class="grafema" style="font-size:calc(1.9rem * var(--escala))">' + esc(c.letra) + '</div>';
      html += '<div class="ipa">' + esc(c.nombre) + ' · ' + esc(c.ipa) + '</div>';
      html += apoyoChino(c.hz, c.py);
      html += '<p class="detalle zh">' + esc(c.nota) + '</p>';
      html += '<div class="dibujo">' + c.dibujo + '</div>';
      html += '<p class="ejemplo"><strong>' + esc(c.ejemplo) + '</strong> · <span class="zh">' + esc(c.ejemploZh) + '</span></p>';
      html += '<div class="acciones">' + btnAudio(c.decir, 'Oír 听') + btnAprender(clave) + '</div>';
      html += '</article>';
    });

    html += '</div>';
    return html;
  }

  /* ------------------------------------------------------------
     BLOQUE 5: SILABAS (usa campo "decir")
     ------------------------------------------------------------ */
  function silabas() {
    var html = tituloPagina('Silabario: leer uniendo sonidos', '音节表：拼读练习');
    html += '<div class="nota-libro zh">方法：先读辅音，再读元音，然后<strong>一口气连起来</strong>。' +
            '标注 "拼读" 的组合汉语里没有，请多听录音。</div>';

    LE.datos.familias.forEach(function (f) {
      html += '<h3>' + esc(f.titulo) + ' <span class="zh" style="font-weight:400;font-size:0.9em">' + esc(f.tituloZh) + '</span></h3>';
      html += '<p class="detalle zh">' + esc(f.nota) + '</p>';
      html += '<div class="rejilla rejilla-silabas">';

      f.silabas.forEach(function (s, i) {
        var clave = 'sil-' + f.id + '-' + i;
        html += '<article class="tarjeta' + (LE.estado.esAprendido(clave) ? ' aprendida' : '') + '" data-tarjeta="' + esc(clave) + '">';
        html += '<div class="grafema silaba">' + esc(s.s) + '</div>';
        html += apoyoChino(s.hz, s.py);
        if (s.ap) { html += '<div class="ipa zh">近似音，请听录音</div>'; }
        html += '<div class="acciones">' + btnAudio(s.decir, 'Oír 听') + btnAprender(clave) + '</div>';
        html += '</article>';
      });

      html += '</div>';
    });

    return html;
  }

  /* ------------------------------------------------------------
     BLOQUE 6: PALABRAS
     ------------------------------------------------------------ */
  function palabras() {
    var html = tituloPagina('Primeras palabras', '第一批单词（按音节读）');
    html += '<div class="nota-libro zh">先一个音节一个音节地读，再读整个单词。' +
            '西班牙语的重音在带 <strong>´</strong> 的音节上；没有符号时，' +
            '以元音 / n / s 结尾读<strong>倒数第二个</strong>音节，其他读<strong>最后一个</strong>音节。</div>';

    LE.datos.categorias.forEach(function (cat, ci) {
      html += '<h3>' + esc(cat.titulo) + ' <span class="zh" style="font-weight:400;font-size:0.9em">' + esc(cat.tituloZh) + '</span></h3>';
      html += '<div class="rejilla">';

      cat.palabras.forEach(function (p, pi) {
        var clave = 'pal-' + ci + '-' + pi;
        html += '<article class="tarjeta' + (LE.estado.esAprendido(clave) ? ' aprendida' : '') + '" data-tarjeta="' + esc(clave) + '">';
        html += '<div class="dibujo">' + p.dibujo + '</div>';
        html += '<div class="grafema palabra">' + esc(p.es) + '</div>';
        html += '<div class="detalle"><strong>' + esc(p.sil) + '</strong></div>';
        html += apoyoChino(p.zh, p.py);
        html += '<div class="acciones">' +
                btnAudio(p.es, 'Palabra 单词') +
                btnAprender(clave) + '</div>';
        html += '</article>';
      });

      html += '</div>';
    });

    return html;
  }

  /* ------------------------------------------------------------
     BLOQUE 7: FRASES
     ------------------------------------------------------------ */
  function frases() {
    var html = tituloPagina('Frases para hablar', '开口说：常用句子');
    html += '<div class="nota-libro zh">听一句，读三句。注意句子的<strong>语调</strong>：' +
            '问句结尾上扬，陈述句结尾下降。</div>';

    LE.datos.frases.forEach(function (f) {
      html += '<div class="linea">';
      html += '<div>' + btnAudio(f.es, '▶') + '</div>';
      html += '<div class="linea-cuerpo">';
      html += '<div class="linea-es">' + esc(f.es) + '</div>';
      html += '<div class="linea-zh zh">' + esc(f.zh) + '</div>';
      html += '<div class="py">' + esc(f.py) + '</div>';
      html += '</div></div>';
    });

    return html;
  }

  /* ------------------------------------------------------------
     BLOQUE 8: LECTURA
     ------------------------------------------------------------ */
  function lectura() {
    var html = tituloPagina('Mis primeras lecturas', '我的第一篇阅读');
    html += '<div class="nota-libro zh">用手指着每个音节读，读完一句再听录音检查。</div>';

    LE.datos.lecturas.forEach(function (c) {
      var textoCompleto = c.lineas.map(function (l) { return l.es; }).join(' ');
      html += '<h3>' + esc(c.dibujo) + ' ' + esc(c.titulo) + ' <span class="zh" style="font-weight:400;font-size:0.9em">' + esc(c.tituloZh) + '</span></h3>';
      html += '<div class="cuento">';

      c.lineas.forEach(function (l) {
        html += '<p class="es">' + esc(l.es) + ' ' + btnAudio(l.es, '▶') + '</p>';
        html += '<p class="zh2 zh">' + esc(l.zh) + '</p>';
      });

      html += '<div class="acciones">' + btnAudio(textoCompleto, 'Leer todo 全部朗读') + '</div>';
      html += '</div>';
    });

    return html;
  }

  return {
    portada: portada,
    vocales: vocales,
    consonantes: consonantes,
    silabas: silabas,
    palabras: palabras,
    frases: frases,
    lectura: lectura
  };
})();
