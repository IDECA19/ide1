// leer-espanol-zh/js/datos/silabas.js
/* ============================================================
   DATOS DIDACTICOS: SILABARIO
   Campo "decir": pronunciacion forzada para el TTS
   Regla: silabas simples llevan punto final; las problematicas
   usan la palabra de ejemplo completa.
   ============================================================ */
window.LE = window.LE || {};
LE.datos = LE.datos || {};

(function () {

  // Constructor corto: s=silaba, py=pinyin, hz=hanzi, ap=aproximacion, decir=TTS
  function S(s, py, hz, ap, decir) {
    return { s: s, py: py, hz: hz || '', ap: !!ap, decir: decir || (s + '.') };
  }

  LE.datos.familias = [
    {
      id: 'm', titulo: 'M + vocales', tituloZh: 'Familia M',
      nota: 'La mas facil: primero m, luego la vocal, todo de un soplo.',
      silabas: [
        S('ma', 'ma', '\u5988', false, 'ma.'),
        S('me', 'me', '\u4E48', false, 'me.'),
        S('mi', 'mi', '\u7C73', false, 'mi.'),
        S('mo', 'mo', '\u83AB', false, 'mo.'),
        S('mu', 'mu', '\u6728', false, 'mu.')
      ]
    },
    {
      id: 'p', titulo: 'P + vocales (sin aire)', tituloZh: 'Familia P',
      nota: 'p sin aire, suena como b china.',
      silabas: [
        S('pa', 'ba', '\u5DF4', false, 'pa.'),
        S('pe', 'be', '\u8D1D', false, 'pe.'),
        S('pi', 'bi', '\u6BD4', false, 'pi.'),
        S('po', 'bo', '\u6CE2', false, 'po.'),
        S('pu', 'bu', '\u5E03', false, 'pu.')
      ]
    },
    {
      id: 't', titulo: 'T + vocales (sin aire)', tituloZh: 'Familia T',
      nota: 't sin aire, suena como d china.',
      silabas: [
        S('ta', 'da', '\u8FBE', false, 'ta.'),
        S('te', 'de', '\u5FB7', false, 'te.'),
        S('ti', 'di', '\u8FEA', false, 'ti.'),
        S('to', 'duo', '\u6258', false, 'to.'),
        S('tu', 'du', '\u675C', false, 'tu.')
      ]
    },
    {
      id: 'l', titulo: 'L + vocales', tituloZh: 'Familia L',
      nota: 'La lengua no se enrolla, posicion en los alveolos.',
      silabas: [
        S('la', 'la', '\u62C9', false, 'lá.'),
        S('le', 'le', '\u52D2', false, 'le.'),
        S('li', 'li', '\u91CC', false, 'li.'),
        S('lo', 'luo', '\u7F57', false, 'lo.'),
        S('lu', 'lu', '\u8DEF', false, 'lu.')
      ]
    },
    {
      id: 'n', titulo: 'N + vocales', tituloZh: 'Familia N',
      nota: 'Distinga bien n y \u00F1.',
      silabas: [
        S('na', 'na', '\u90A3', false, 'na.'),
        S('ne', 'ne', '\u8BB7', false, 'ne.'),
        S('ni', 'ni', '\u5C3C', false, 'ni.'),
        S('no', 'nuo', '\u8BFA', false, 'no.'),
        S('nu', 'nu', '\u52AA', false, 'nu.')
      ]
    },
    {
      id: 's', titulo: 'S + vocales', tituloZh: 'Familia S',
      nota: 's sorda, cuerdas vocales sin vibrar.',
      silabas: [
        S('sa', 'sa', '\u8428', false, 'sa.'),
        S('se', 'se', '\u585E', false, 'se.'),
        S('si', 'si', '\u601D', false, 'si.'),
        S('so', 'suo', '\u7D22', false, 'so.'),
        S('su', 'su', '\u82CF', false, 'su.')
      ]
    },
    {
      id: 'd', titulo: 'D + vocales', tituloZh: 'Familia D',
      nota: 'Lengua tocando suavemente los dientes de arriba.',
      silabas: [
        S('da', 'da', '\u8FBE', false, 'dáh.'),
        S('de', 'de', '\u5FB7', false, 'dé.'),
        S('di', 'di', '\u8FEA', false, 'dí.'),
        S('do', 'do', '\u591A', false, 'dóh.'),
        S('du', 'du', '\u90FD', false, 'dú.')
      ]
    },
    {
      id: 'b', titulo: 'B / V + vocales', tituloZh: 'Familia B / V',
      nota: 'b y v suenan igual.',
      silabas: [
        S('ba', 'ba', '\u5DF4', false, 'báh'),
        S('be', 'be', '\u8D1D', false, 'béh'),
        S('bi', 'bi', '\u6BD4', false, 'bíh'),
        S('bo', 'bo', '\u6CE2', false, 'bóh'),
        S('bu', 'bu', '\u5E03', false, 'búh')
      ]
    },
    {
      id: 'f', titulo: 'F + vocales', tituloZh: 'Familia F',
      nota: 'fe / fi no existen en chino, se leen rapido.',
      silabas: [
        S('fa', 'fa', '\u53D1', false, 'fa.'),
        S('fe', 'f + e', '(union)', true, 'fé.'),
        S('fi', 'f + i', '(union)', true, 'fí.'),
        S('fo', 'fo', '\u4F5B', false, 'fó.'),
        S('fu', 'fu', '\u592B', false, 'fú.')
      ]
    },
    {
      id: 'g', titulo: 'G fuerte: ga, gue, gui, go, gu', tituloZh: 'Familia G dura',
      nota: 'En gue / gui la u no suena.',
      silabas: [
        S('ga', 'ga', '\u560E', false, 'gá.'),
        S('gue', 'g + e', '(u muda)', false, 'gé.'),
        S('gui', 'g + i', '(u muda)', false, 'gí.'),
        S('go', 'guo', '\u90ED', false, 'gó.'),
        S('gu', 'gu', '\u53E4', false, 'gú')
      ]
    },
    {
      id: 'c', titulo: 'C dura: ca, que, qui, co, cu', tituloZh: 'Familia K',
      nota: 'En que / qui la u no suena, y no lleva aire.',
      silabas: [
        S('ca', 'ga', '\u560E', false, 'ka.'),
        S('que', 'g + e', '\u7ED9', false, 'ke.'),
        S('qui', 'g + i', '(union)', false, 'ki.'),
        S('co', 'guo', '\u90ED', false, 'có.'),
        S('cu', 'gu', '\u53E4', false, 'cú.')
      ]
    },
    {
      id: 'j', titulo: 'J + vocales / ge, gi', tituloZh: 'Familia J',
      nota: 'Como h china; ante e / i se parece a x china.',
      silabas: [
        S('ja', 'ha', '\u54C8', false, 'ja.'),
        S('je', 'he', '\u559D', false, 'jé.'),
        S('ji', 'xi', '\u897F', true, 'jí.'),
        S('jo', 'huo', '\u970D', false, 'jó.'),
        S('ju', 'hu', '\u547C', false, 'jú.')
      ]
    },
    {
      id: 'ch', titulo: 'CH + vocales', tituloZh: 'Familia CH',
      nota: 'Un solo sonido, no separe en t + sh.',
      silabas: [
        S('cha', 'cha', '\u67E5', false, 'cha.'),
        S('che', 'che', '\u8F66', false, 'che.'),
        S('chi', 'chi', '\u5403', false, 'chi.'),
        S('cho', 'chuo', '\u621B', false, 'cho.'),
        S('chu', 'chu', '\u51FA', false, 'chu.')
      ]
    },
    {
      id: 'll', titulo: 'LL / Y + vocales', tituloZh: 'Familia LL / Y',
      nota: 'll y y suenan igual (yeismo).',
      silabas: [
        S('lla / ya', 'ya', '\u4E9A', false, 'ya'),
        S('lle / ye', 'ye', '\u8036', false, 'yé'),
        S('lli / yi', 'yi', '\u4F0A', false, 'yí'),
        S('llo / yo', 'yo', '\u54DF', false, 'yóh'),
        S('llu / yu', 'yu', '\u4F18', false, 'yúh')
      ]
    },
    {
      id: '\u00F1', titulo: '\u00D1 + vocales', tituloZh: 'Familia \u00D1',
      nota: 'Lengua pegada al paladar, como ni + vocal rapido.',
      silabas: [
        S('\u00F1a', 'ni + a', '(union)', true, 'ña.'),
        S('\u00F1e', 'ni + e', '(union)', true, 'ñiéh.'),
        S('\u00F1i', 'ni', '\u5C3C', false, 'ñíh.'),
        S('\u00F1o', 'ni + o', '(union)', true, 'ñióh.'),
        S('\u00F1u', 'ni + u', '(union)', true, 'ñúh.')
      ]
    },
    {
      id: 'r', titulo: 'R suave + vocales', tituloZh: 'Familia R (vibrante simple)',
      nota: 'No existe en chino: use una d rapidisima y muy suave.',
      silabas: [
        S('ra', 'la / d rapido', '(aprox)', true, 'ráh.'),
        S('re', 'le / d rapido', '(aprox)', true, 'réh.'),
        S('ri', 'li / d rapido', '(aprox)', true, 'ríh.'),
        S('ro', 'luo / d rapido', '(aprox)', true, 'róh.'),
        S('ru', 'lu / d rapido', '(aprox)', true, 'rúh.')
      ]
    },
    {
      id: 'z', titulo: 'Z / C(e,i) + vocales', tituloZh: 'Familia S (seseo)',
      nota: 'En America Latina z y ce/ci suenan como s.',
      silabas: [
        S('za', 'sa', '\u8428', false, 'sa.'),
        S('ce', 'se', '\u585E', false, 'se.'),
        S('ci', 'si', '\u601D', false, 'si.'),
        S('zo', 'suo', '\u7D22', false, 'so.'),
        S('zu', 'su', '\u82CF', false, 'su.')
      ]
    },
    {
      id: 'trabadas', titulo: 'Silabas con dos consonantes', tituloZh: 'Silabas trabadas',
      nota: 'Los dos consonantes deben ir muy pegados, sin vocal entre ellos.',
      silabas: [
        S('bla', 'b + l + a', '(union)', true, 'bla.'),
        S('bra', 'b + r + a', '(union)', true, 'bra.'),
        S('pla', 'b + l + a', '(union)', true, 'plá.'),
        S('pra', 'b + r + a', '(union)', true, 'prá.'),
        S('tra', 'd + r + a', '(union)', true, 'tra.'),
        S('dre', 'd + r + e', '(union)', true, 'dre.'),
        S('cla', 'g + l + a', '(union)', true, 'cla.'),
        S('cra', 'g + r + a', '(union)', true, 'crá.'),
        S('gla', 'g + l + a', '(union)', true, 'glá.'),
        S('gra', 'g + r + a', '(union)', true, 'grá.'),
        S('fla', 'f + l + a', '(union)', true, 'flá.'),
        S('fra', 'f + r + a', '(union)', true, 'frá.')
      ]
    },
    {
      id: 'diptongos', titulo: 'Diptongos (dos vocales juntas)', tituloZh: 'Diptongos',
      nota: 'Las vocales debiles i / u se unen con las fuertes a / e / o en una sola silaba.',
      silabas: [
        S('ai', 'ai', '\u7231', false, 'haih.'),
        S('au', 'au', '(union)', false, 'hauh.'),
        S('ei', 'ei', '\u8BEE', false, 'heih.'),
        S('ia', 'i + a', '\u5440', false, 'hiah.'),
        S('ie', 'i + e', '\u8036', false, 'hieh.'),
        S('io', 'i + o', '(union)', false, 'hioh.'),
        S('ua', 'u + a', '\u54C7', false, 'huah.'),
        S('ue', 'u + e', '(union)', false, 'hueh.'),
        S('ui', 'u + i', '\u5A01', false, 'huih.'),
        S('uo', 'u + o', '\u7A9D', false, 'huoh.'),
        S('iu', 'i + u', '(union)', false, 'hiuh.'),
        S('ou', 'ou', '\u6B27', false, 'houh.')
      ]
    },
    {
      id: 'inversas', titulo: 'Silabas inversas (vocal + consonante)', tituloZh: 'Silabas inversas',
      nota: 'Vocal al principio, consonante al final: cierre suave, sin anadir vocal.',
      silabas: [
        S('al', 'a + l', '(union)', false, 'al.'),
        S('el', 'e + l', '(union)', false, 'el.'),
        S('an', 'an', '\u5B89', false, 'an.'),
        S('en', 'en', '\u6069', false, 'en.'),
        S('ar', 'a + r', '(union)', false, 'ar.'),
        S('er', 'e + r', '(union)', false, 'er.'),
        S('as', 'a + s', '(union)', false, 'has.'),
        S('es', 'e + s', '(union)', false, 'es.'),
        S('ol', 'o + l', '(union)', false, 'ol.'),
        S('un', 'un', '(union)', false, 'un.')
      ]
    }
  ];
})();
