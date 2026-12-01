// leer-espanol-zh/js/nucleo/estado.js
/* ============================================================
   MODULO DE ESTADO
   Configuracion del usuario y progreso guardado en localStorage
   ============================================================ */
window.LE = window.LE || {};

LE.estado = (function () {

  var CLAVE = 'LAN26_LECTURA_ES_ZH_V1';

  // Estructura por defecto del estado persistente
  var porDefecto = {
    config: {
      voz: '',
      velocidad: 0.65,
      escala: 1,
      verPinyin: true,
      verHanzi: true
    },
    progreso: {
      paginas: {},
      aprendidos: {},
      mejorPuntaje: 0
    }
  };

  var datos = JSON.parse(JSON.stringify(porDefecto));

  // Carga el estado guardado tolerando errores de almacenamiento local
  function cargar() {
    try {
      var crudo = localStorage.getItem(CLAVE);
      if (crudo) {
        var leido = JSON.parse(crudo);
        datos.config = Object.assign({}, porDefecto.config, leido.config || {});
        datos.progreso = Object.assign({}, porDefecto.progreso, leido.progreso || {});
      }
    } catch (e) {
      // Sin almacenamiento disponible se continua solo en memoria
    }
    return datos;
  }

  function guardar() {
    try {
      localStorage.setItem(CLAVE, JSON.stringify(datos));
    } catch (e) {
      // Se ignora: el uso en memoria sigue siendo funcional
    }
  }

  function setConfig(clave, valor) {
    datos.config[clave] = valor;
    guardar();
  }

  function marcarPagina(id) {
    datos.progreso.paginas[id] = true;
    guardar();
  }

  function esVisitada(id) {
    return !!datos.progreso.paginas[id];
  }

  function toggleAprendido(clave) {
    if (datos.progreso.aprendidos[clave]) {
      delete datos.progreso.aprendidos[clave];
    } else {
      datos.progreso.aprendidos[clave] = true;
    }
    guardar();
    return !!datos.progreso.aprendidos[clave];
  }

  function esAprendido(clave) {
    return !!datos.progreso.aprendidos[clave];
  }

  function totalAprendidos() {
    return Object.keys(datos.progreso.aprendidos).length;
  }

  function guardarPuntaje(puntos) {
    if (puntos > (datos.progreso.mejorPuntaje || 0)) {
      datos.progreso.mejorPuntaje = puntos;
      guardar();
      return true;
    }
    return false;
  }

  function reiniciar() {
    datos.progreso = JSON.parse(JSON.stringify(porDefecto.progreso));
    guardar();
  }

  return {
    datos: datos,
    cargar: cargar,
    guardar: guardar,
    setConfig: setConfig,
    marcarPagina: marcarPagina,
    esVisitada: esVisitada,
    toggleAprendido: toggleAprendido,
    esAprendido: esAprendido,
    totalAprendidos: totalAprendidos,
    guardarPuntaje: guardarPuntaje,
    reiniciar: reiniciar
  };
})();
