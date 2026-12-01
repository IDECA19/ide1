// leer-espanol-zh/js/vistas/practica.js
/* ============================================================
   MODULO DE PRACTICA
   Juego de 8 preguntas con dos modos:
   - auditivo: escucha el audio y elige la escritura correcta
   - visual: sin voces disponibles, mira el chino y elige la palabra
   ============================================================ */
window.LE = window.LE || {};
LE.practica = (function () {

  var esc = LE.util.esc;

  // Estado interno de la ronda actual
  var ronda = {
    modo: 'silabas',
    preguntas: [],
    indice: 0,
    aciertos: 0,
    bloqueado: false,
    forzarVisual: false
  };

  /* ------------------------------------------------------------
     BLOQUE 1: CONSTRUCCION DEL BANCO DE PREGUNTAS
     Incluye el campo "decir" con la pronunciacion forzada
     ------------------------------------------------------------ */
  function bancoSilabas() {
    var lista = [];
    LE.datos.familias.forEach(function (f) {
      f.silabas.forEach(function (s) {
        if (s.ap) return;
        var texto = s.s.split('/')[0].trim();
        if (texto.indexOf('+') >= 0) return;
        lista.push({ clave: texto, decir: s.decir || (texto + '.'), apoyo: s.hz + ' ' + s.py });
      });
    });
    var vistos = {};
    return lista.filter(function (x) {
      if (vistos[x.clave]) return false;
      vistos[x.clave] = true;
      return true;
    });
  }

  function bancoPalabras() {
    var lista = [];
    LE.datos.categorias.forEach(function (c) {
      c.palabras.forEach(function (p) {
        lista.push({ clave: p.es, apoyo: p.dibujo + ' ' + p.zh });
      });
    });
    return lista;
  }

  function construirRonda() {
    var banco = ronda.modo === 'silabas' ? bancoSilabas() : bancoPalabras();
    var elegidas = LE.util.muestra(banco, 8);

    ronda.preguntas = elegidas.map(function (item) {
      var distractores = LE.util.muestra(
        banco.filter(function (x) { return x.clave !== item.clave; }), 2
      );
      return {
        correcta: item,
        opciones: LE.util.muestra([item].concat(distractores))
      };
    });

    ronda.indice = 0;
    ronda.aciertos = 0;
    ronda.bloqueado = false;
  }

  /* ------------------------------------------------------------
     BLOQUE 2: RENDERIZADO DE LA PAGINA
     Usa p.correcta.decir para el audio del boton y la reproduccion
     ------------------------------------------------------------ */
  function vista() {
    var audioOk = LE.audio.disponible() && LE.audio.hayVozEspanol();
    ronda.forzarVisual = !audioOk;

    var html = '<h2>Practica</h2>';
    html += '<div class="nota-libro">' +
      (audioOk
        ? 'Escuche el audio y seleccione la escritura correcta. Ocho preguntas por ronda.'
        : 'No hay voz en espanol instalada. Se activo el modo visual: mire el chino y elija la palabra espanola.') +
      '</div>';

    html += '<div class="barra-grupo" style="margin-bottom:12px">' +
      '<span class="etiqueta">Contenido</span>' +
      '<select id="selModo">' +
      '<option value="silabas"' + (ronda.modo === 'silabas' ? ' selected' : '') + '>Silabas</option>' +
      '<option value="palabras"' + (ronda.modo === 'palabras' ? ' selected' : '') + '>Palabras</option>' +
      '</select>' +
      '<button type="button" class="btn-mini" id="btnNuevaRonda">Nueva ronda</button>' +
      '</div>';

    html += '<div id="zonaJuego"></div>';
    return html;
  }

  function pintarPregunta() {
    var zona = document.getElementById('zonaJuego');
    if (!zona) return;

    if (ronda.indice >= ronda.preguntas.length) {
      var nuevo = LE.estado.guardarPuntaje(ronda.aciertos);
      zona.innerHTML =
        '<div class="practica-caja">' +
        '<p class="practica-pregunta">Resultado: ' + ronda.aciertos + ' / ' + ronda.preguntas.length + '</p>' +
        '<p class="detalle">' + (ronda.aciertos >= 6 ? 'Muy bien, puede pasar a la siguiente leccion.' : 'Escuche de nuevo el audio e intente otra vez.') + '</p>' +
        '<p class="detalle">Mejor puntaje: ' + (LE.estado.datos.progreso.mejorPuntaje || 0) +
        (nuevo ? ' &middot; <strong>Nuevo record</strong>' : '') + '</p>' +
        '<button type="button" class="btn-nav" id="btnNuevaRonda2">Otra ronda</button>' +
        '</div>';
      return;
    }

    var p = ronda.preguntas[ronda.indice];
    var html = '<div class="practica-caja">';
    html += '<p class="detalle">Pregunta ' + (ronda.indice + 1) + ' / ' + ronda.preguntas.length + '</p>';

    if (ronda.forzarVisual) {
      html += '<p class="practica-pregunta">' + p.correcta.apoyo + '</p>';
      html += '<p class="detalle">Seleccione la palabra espanola correspondiente</p>';
    } else {
      html += '<p class="practica-pregunta">Escuche y elija</p>';
      html += '<button type="button" class="btn-sonido" id="btnRepetir" data-decir="' + esc(p.correcta.decir) + '">\u25B6 Repetir</button>';
    }

    html += '<div class="opciones">';
    p.opciones.forEach(function (op) {
      html += '<button type="button" class="opcion" data-respuesta="' + esc(op.clave) + '">' + esc(op.clave) + '</button>';
    });
    html += '</div>';

    html += '<p class="marcador" id="marcador">Aciertos: ' + ronda.aciertos + '</p>';
    html += '</div>';

    zona.innerHTML = html;
    ronda.bloqueado = false;

    if (!ronda.forzarVisual) {
      LE.audio.hablar(p.correcta.decir);
    }
  }

  /* ------------------------------------------------------------
     BLOQUE 3: RESPUESTA DEL ALUMNO
     ------------------------------------------------------------ */
  function responder(boton) {
    if (ronda.bloqueado) return;
    ronda.bloqueado = true;

    var p = ronda.preguntas[ronda.indice];
    var elegida = boton.getAttribute('data-respuesta');
    var acerto = elegida === p.correcta.clave;

    if (acerto) {
      ronda.aciertos++;
      boton.classList.add('bien');
    } else {
      boton.classList.add('mal');
      Array.prototype.forEach.call(document.querySelectorAll('.opcion'), function (b) {
        if (b.getAttribute('data-respuesta') === p.correcta.clave) b.classList.add('bien');
      });
    }

    if (!ronda.forzarVisual) LE.audio.hablar(p.correcta.decir);

    var marcador = document.getElementById('marcador');
    if (marcador) marcador.textContent = 'Aciertos: ' + ronda.aciertos;

    setTimeout(function () {
      ronda.indice++;
      pintarPregunta();
    }, 1400);
  }

  /* ------------------------------------------------------------
     BLOQUE 4: MONTAJE Y DELEGACION INTERNA
     ------------------------------------------------------------ */
  function montar(contenedor) {
    contenedor.innerHTML = vista();
    construirRonda();
    pintarPregunta();

    var sel = document.getElementById('selModo');
    if (sel) {
      sel.addEventListener('change', function () {
        ronda.modo = sel.value;
        LE.audio.parar();
        construirRonda();
        pintarPregunta();
      });
    }

    contenedor.addEventListener('click', function (ev) {
      var t = ev.target;
      if (t.id === 'btnNuevaRonda' || t.id === 'btnNuevaRonda2') {
        LE.audio.parar();
        construirRonda();
        pintarPregunta();
        return;
      }
      if (t.classList.contains('opcion')) responder(t);
    });
  }

  return { montar: montar };
})();
