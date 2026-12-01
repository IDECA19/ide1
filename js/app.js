// leer-espanol-zh/js/app.js
/* ============================================================
   MODULO PRINCIPAL / ARRANQUE
   Navegacion del libro, barra de herramientas y delegacion de eventos
   ============================================================ */
window.LE = window.LE || {};

(function () {

  /* ------------------------------------------------------------
     BLOQUE 1: DEFINICION DE PAGINAS
     ------------------------------------------------------------ */
  var PAGINAS = [
    { id: 'portada',     es: 'Portada',     zh: 'Portada' },
    { id: 'vocales',     es: 'Vocales',     zh: 'Vocales' },
    { id: 'consonantes', es: 'Consonantes', zh: 'Consonantes' },
    { id: 'silabas',     es: 'Silabas',     zh: 'Silabas' },
    { id: 'palabras',    es: 'Palabras',    zh: 'Palabras' },
    { id: 'frases',      es: 'Frases',      zh: 'Frases' },
    { id: 'lectura',     es: 'Lectura',     zh: 'Lectura' },
    { id: 'practica',    es: 'Practica',    zh: 'Practica' }
  ];

  var paginaActual = 0;
  var refs = {};

  /* ------------------------------------------------------------
     BLOQUE 2: REFERENCIAS AL DOM
     ------------------------------------------------------------ */
  function cachearDOM() {
    refs.libro       = document.getElementById('libro');
    refs.nav         = document.getElementById('nav');
    refs.contador    = document.getElementById('contadorPagina');
    refs.anterior    = document.getElementById('btnAnterior');
    refs.siguiente   = document.getElementById('btnSiguiente');
    refs.selVoz      = document.getElementById('selVoz');
    refs.selVel      = document.getElementById('selVelocidad');
    refs.btnMas      = document.getElementById('btnMas');
    refs.btnMenos    = document.getElementById('btnMenos');
    refs.btnPinyin   = document.getElementById('btnPinyin');
    refs.btnHanzi    = document.getElementById('btnHanzi');
    refs.btnImprimir = document.getElementById('btnImprimir');
    refs.btnReiniciar= document.getElementById('btnReiniciar');
    refs.avisoVoz    = document.getElementById('avisoVoz');
    refs.pieProgreso = document.getElementById('pieProgreso');
  }

  /* ------------------------------------------------------------
     BLOQUE 3: NAVEGACION Y RENDERIZADO
     ------------------------------------------------------------ */
  function pintarNav() {
    var html = '';
    PAGINAS.forEach(function (p, i) {
      var clases = [];
      if (i === paginaActual) clases.push('activa');
      if (LE.estado.esVisitada(p.id)) clases.push('visitada');
      html += '<button type="button" class="' + clases.join(' ') + '" data-ir="' + i + '">' +
              (i + 1) + '. ' + p.es + '<small class="zh">' + p.zh + '</small></button>';
    });
    refs.nav.innerHTML = html;
  }

  function render() {
    var p = PAGINAS[paginaActual];
    LE.audio.parar();

    if (p.id === 'practica') {
      LE.practica.montar(refs.libro);
    } else {
      refs.libro.innerHTML = LE.vistas[p.id]();
    }

    LE.estado.marcarPagina(p.id);
    refs.contador.textContent = (paginaActual + 1) + ' / ' + PAGINAS.length;
    refs.anterior.disabled = paginaActual === 0;
    refs.siguiente.disabled = paginaActual === PAGINAS.length - 1;

    pintarNav();
    actualizarPie();
    refs.libro.focus();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function ir(indice) {
    if (indice < 0 || indice >= PAGINAS.length) return;
    paginaActual = indice;
    render();
  }

  function actualizarPie() {
    refs.pieProgreso.textContent = 'Elementos aprendidos: ' + LE.estado.totalAprendidos();
  }

  /* ------------------------------------------------------------
     BLOQUE 4: CONFIGURACION VISUAL (escala y ayudas)
     ------------------------------------------------------------ */
  function aplicarConfig() {
    var c = LE.estado.datos.config;
    document.documentElement.style.setProperty('--escala', c.escala);
    document.body.classList.toggle('sin-pinyin', !c.verPinyin);
    document.body.classList.toggle('sin-hanzi', !c.verHanzi);
    refs.btnPinyin.classList.toggle('activo', c.verPinyin);
    refs.btnHanzi.classList.toggle('activo', c.verHanzi);
    refs.selVel.value = String(c.velocidad);
  }

  function cambiarEscala(delta) {
    var c = LE.estado.datos.config;
    var nueva = Math.min(1.8, Math.max(0.8, Math.round((c.escala + delta) * 100) / 100));
    LE.estado.setConfig('escala', nueva);
    aplicarConfig();
  }

  /* ------------------------------------------------------------
     BLOQUE 5: VOCES DEL SISTEMA
     ------------------------------------------------------------ */
  function llenarVoces() {
    var voces = LE.audio.vocesEspanol();
    var guardada = LE.estado.datos.config.voz;
    var html = '';

    if (!voces.length) {
      html = '<option value="">Sin voz en espanol</option>';
    } else {
      voces.forEach(function (v) {
        html += '<option value="' + LE.util.esc(v.name) + '"' +
                (v.name === guardada ? ' selected' : '') + '>' +
                LE.util.esc(v.name) + ' (' + LE.util.esc(v.lang) + ')</option>';
      });
    }
    refs.selVoz.innerHTML = html;

    if (!LE.audio.disponible()) {
      refs.avisoVoz.classList.remove('oculto');
      refs.avisoVoz.innerHTML = 'Este navegador no soporta sintesis de voz. Use Chrome o Edge.';
    } else if (!LE.audio.hayVozEspanol()) {
      refs.avisoVoz.classList.remove('oculto');
      refs.avisoVoz.innerHTML = 'No hay voz en espanol instalada. ' +
        'Windows &gt; Configuracion &gt; Hora e idioma &gt; Voz &gt; Agregar voz (Espanol). ' +
        'La practica funcionara en modo visual.';
    } else {
      refs.avisoVoz.classList.add('oculto');
    }
  }

  /* ------------------------------------------------------------
     BLOQUE 6: EVENTOS GLOBALES (delegacion)
     ------------------------------------------------------------ */
  function conectarEventos() {

    refs.nav.addEventListener('click', function (ev) {
      var b = ev.target.closest('[data-ir]');
      if (b) ir(parseInt(b.getAttribute('data-ir'), 10));
    });

    refs.anterior.addEventListener('click', function () { ir(paginaActual - 1); });
    refs.siguiente.addEventListener('click', function () { ir(paginaActual + 1); });

    document.addEventListener('click', function (ev) {
      var btnSon = ev.target.closest('.btn-sonido');
      if (btnSon) {
        LE.audio.hablar(btnSon.getAttribute('data-decir'), {
          lang: btnSon.getAttribute('data-lang') || 'es-ES',
          elemento: btnSon
        });
        return;
      }

      var btnApr = ev.target.closest('.btn-aprender');
      if (btnApr) {
        var clave = btnApr.getAttribute('data-aprender');
        var activo = LE.estado.toggleAprendido(clave);
        btnApr.classList.toggle('activo', activo);
        btnApr.textContent = activo ? 'Aprendido' : 'Marcar';
        var tarjeta = btnApr.closest('[data-tarjeta]');
        if (tarjeta) tarjeta.classList.toggle('aprendida', activo);
        actualizarPie();
      }
    });

    refs.selVoz.addEventListener('change', function () {
      LE.estado.setConfig('voz', refs.selVoz.value);
      LE.audio.hablar('Hola, vamos a leer espanol.');
    });

    refs.selVel.addEventListener('change', function () {
      LE.estado.setConfig('velocidad', parseFloat(refs.selVel.value));
      LE.audio.hablar('ma me mi mo mu');
    });

    refs.btnMas.addEventListener('click', function () { cambiarEscala(0.1); });
    refs.btnMenos.addEventListener('click', function () { cambiarEscala(-0.1); });

    refs.btnPinyin.addEventListener('click', function () {
      LE.estado.setConfig('verPinyin', !LE.estado.datos.config.verPinyin);
      aplicarConfig();
    });

    refs.btnHanzi.addEventListener('click', function () {
      LE.estado.setConfig('verHanzi', !LE.estado.datos.config.verHanzi);
      aplicarConfig();
    });

    refs.btnImprimir.addEventListener('click', function () { window.print(); });

    refs.btnReiniciar.addEventListener('click', function () {
      if (confirm('Borrar todo el progreso guardado?')) {
        LE.estado.reiniciar();
        render();
      }
    });

    document.addEventListener('keydown', function (ev) {
      if (ev.target.tagName === 'SELECT' || ev.target.tagName === 'INPUT') return;
      if (ev.key === 'ArrowRight') ir(paginaActual + 1);
      if (ev.key === 'ArrowLeft') ir(paginaActual - 1);
    });
  }

  /* ------------------------------------------------------------
     BLOQUE 7: ARRANQUE
     ------------------------------------------------------------ */
  function iniciar() {
    LE.estado.cargar();
    cachearDOM();
    aplicarConfig();
    conectarEventos();
    render();
    LE.audio.iniciar(function () { llenarVoces(); });
  }

  document.addEventListener('DOMContentLoaded', iniciar);
})();
