// leer-espanol-zh/js/datos/palabras.js
/* ============================================================
   DATOS DIDACTICOS: PALABRAS, FRASES Y LECTURAS
   sil = palabra separada en silabas | py = apoyo de pronunciacion
   ============================================================ */
window.LE = window.LE || {};
LE.datos = LE.datos || {};

/* ------------------------------------------------------------
   BLOQUE 1: VOCABULARIO POR CATEGORIAS
   ------------------------------------------------------------ */
LE.datos.categorias = [
  {
    id: 'familia', titulo: 'La familia', tituloZh: '\u5BB6\u5EAD',
    palabras: [
      { es: 'mama',   sil: 'ma-ma',      py: 'ma-ma',      zh: '\u5988\u5988',  dibujo: '\uD83D\uDC69' },
      { es: 'papa',   sil: 'pa-pa',      py: 'ba-ba',      zh: '\u7238\u7238',  dibujo: '\uD83D\uDC68' },
      { es: 'bebe',   sil: 'be-be',      py: 'be-be',      zh: '\u5A74\u513F',  dibujo: '\uD83C\uDF7C' },
      { es: 'abuela', sil: 'a-bue-la',   py: 'a-bue-la',   zh: '\u5976\u5976',  dibujo: '\uD83D\uDC75' },
      { es: 'abuelo', sil: 'a-bue-lo',   py: 'a-bue-luo',  zh: '\u7237\u7237',  dibujo: '\uD83D\uDC74' },
      { es: 'ni\u00F1o',   sil: 'ni-\u00F1o',      py: 'ni-nio',     zh: '\u7537\u5B69',  dibujo: '\uD83D\uDC66' },
      { es: 'ni\u00F1a',   sil: 'ni-\u00F1a',      py: 'ni-nia',     zh: '\u5973\u5B69',  dibujo: '\uD83D\uDC67' }
    ]
  },
  {
    id: 'casa', titulo: 'La casa', tituloZh: '\u5BB6\u91CC',
    palabras: [
      { es: 'casa',   sil: 'ca-sa',    py: 'ga-sa',    zh: '\u623F\u5B50',  dibujo: '\uD83C\uDFE0' },
      { es: 'mesa',   sil: 'me-sa',    py: 'me-sa',    zh: '\u684C\u5B50',  dibujo: '\uD83E\uDE91' },
      { es: 'cama',   sil: 'ca-ma',    py: 'ga-ma',    zh: '\u5E8A',    dibujo: '\uD83D\uDECF\uFE0F' },
      { es: 'silla',  sil: 'si-lla',   py: 'si-ya',    zh: '\u6905\u5B50',  dibujo: '\uD83E\uDE91' },
      { es: 'puerta', sil: 'puer-ta',  py: 'buer-da',  zh: '\u95E8',    dibujo: '\uD83D\uDEAA' },
      { es: 'sol',    sil: 'sol',      py: 'sol',      zh: '\u592A\u9633',  dibujo: '\u2600\uFE0F' },
      { es: 'luna',   sil: 'lu-na',    py: 'lu-na',    zh: '\u6708\u4EAE',  dibujo: '\uD83C\uDF19' },
      { es: 'agua',   sil: 'a-gua',    py: 'a-gua',    zh: '\u6C34',    dibujo: '\uD83D\uDCA7' }
    ]
  },
  {
    id: 'comida', titulo: 'La comida', tituloZh: '\u98DF\u7269',
    palabras: [
      { es: 'pan',     sil: 'pan',        py: 'ban',        zh: '\u9762\u5305',  dibujo: '\uD83C\uDF5E' },
      { es: 'leche',   sil: 'le-che',     py: 'le-che',     zh: '\u725B\u5976',  dibujo: '\uD83E\uDD5B' },
      { es: 'queso',   sil: 'que-so',     py: 'ge-suo',     zh: '\u5976\u916A',  dibujo: '\uD83E\uDDC0' },
      { es: 'huevo',   sil: 'hue-vo',     py: 'gue-vo',     zh: '\u9E21\u86CB',  dibujo: '\uD83E\uDD5A' },
      { es: 'arroz',   sil: 'a-rroz',     py: 'a-rro',      zh: '\u7C73\u996D',  dibujo: '\uD83C\uDF5A' },
      { es: 'sopa',    sil: 'so-pa',      py: 'suo-ba',     zh: '\u6C64',    dibujo: '\uD83C\uDF72' },
      { es: 'manzana', sil: 'man-za-na',  py: 'man-sa-na',  zh: '\u82F9\u679C',  dibujo: '\uD83C\uDF4E' },
      { es: 'uva',     sil: 'u-va',       py: 'u-ba',       zh: '\u8461\u8404',  dibujo: '\uD83C\uDF47' }
    ]
  },
  {
    id: 'animales', titulo: 'Los animales', tituloZh: '\u52A8\u7269',
    palabras: [
      { es: 'gato',  sil: 'ga-to',   py: 'ga-tuo',   zh: '\u732B',    dibujo: '\uD83D\uDC31' },
      { es: 'perro', sil: 'pe-rro',  py: 'be-rro',   zh: '\u72D7',    dibujo: '\uD83D\uDC36' },
      { es: 'pato',  sil: 'pa-to',   py: 'ba-tuo',   zh: '\u9E2D\u5B50',  dibujo: '\uD83E\uDD86' },
      { es: 'oso',   sil: 'o-so',    py: 'o-suo',    zh: '\u718A',    dibujo: '\uD83D\uDC3B' },
      { es: 'pez',   sil: 'pez',     py: 'bes',      zh: '\u9C7C',    dibujo: '\uD83D\uDC1F' },
      { es: 'vaca',  sil: 'va-ca',   py: 'ba-ga',    zh: '\u5976\u725B',  dibujo: '\uD83D\uDC04' },
      { es: 'pollo', sil: 'po-llo',  py: 'bo-yuo',   zh: '\u5C0F\u9E21',  dibujo: '\uD83D\uDC24' },
      { es: 'rat\u00F3n', sil: 'ra-t\u00F3n',  py: 'ra-don',   zh: '\u8001\u9F20',  dibujo: '\uD83D\uDC2D' }
    ]
  },
  {
    id: 'numeros', titulo: 'Los numeros', tituloZh: '\u6570\u5B57',
    palabras: [
      { es: 'uno',    sil: 'u-no',     py: 'u-nuo',    zh: '\u4E00',  dibujo: '1' },
      { es: 'dos',    sil: 'dos',      py: 'dos',      zh: '\u4E8C',  dibujo: '2' },
      { es: 'tres',   sil: 'tres',     py: 'dres',     zh: '\u4E09',  dibujo: '3' },
      { es: 'cuatro', sil: 'cua-tro',  py: 'gua-dro',  zh: '\u56DB',  dibujo: '4' },
      { es: 'cinco',  sil: 'cin-co',   py: 'sin-go',   zh: '\u4E94',  dibujo: '5' },
      { es: 'seis',   sil: 'seis',     py: 'seis',     zh: '\u516D',  dibujo: '6' },
      { es: 'siete',  sil: 'sie-te',   py: 'sie-de',   zh: '\u4E03',  dibujo: '7' },
      { es: 'ocho',   sil: 'o-cho',    py: 'o-cho',    zh: '\u516B',  dibujo: '8' },
      { es: 'nueve',  sil: 'nue-ve',   py: 'nue-be',   zh: '\u4E5D',  dibujo: '9' },
      { es: 'diez',   sil: 'diez',     py: 'dies',     zh: '\u5341',  dibujo: '10' }
    ]
  },
  {
    id: 'colores', titulo: 'Los colores', tituloZh: '\u989C\u8272',
    palabras: [
      { es: 'rojo',     sil: 'ro-jo',       py: 'ro-jo',      zh: '\u7EA2\u8272',  dibujo: '\uD83D\uDD34' },
      { es: 'azul',     sil: 'a-zul',       py: 'a-sul',      zh: '\u84DD\u8272',  dibujo: '\uD83D\uDD35' },
      { es: 'verde',    sil: 'ver-de',      py: 'ber-de',     zh: '\u7EFF\u8272',  dibujo: '\uD83D\uDFE2' },
      { es: 'amarillo', sil: 'a-ma-ri-llo', py: 'a-ma-ri-yuo', zh: '\u9EC4\u8272',  dibujo: '\uD83D\uDFE1' },
      { es: 'blanco',   sil: 'blan-co',     py: 'blan-go',    zh: '\u767D\u8272',  dibujo: '\u26AA' },
      { es: 'negro',    sil: 'ne-gro',      py: 'ne-gro',     zh: '\u9ED1\u8272',  dibujo: '\u26AB' }
    ]
  },
  {
    id: 'cuerpo', titulo: 'El cuerpo', tituloZh: '\u8EAB\u4F53',
    palabras: [
      { es: 'mano',  sil: 'ma-no',  py: 'ma-nuo',  zh: '\u624B',    dibujo: '\u270B' },
      { es: 'ojo',   sil: 'o-jo',   py: 'o-jo',    zh: '\u773C\u775B',  dibujo: '\uD83D\uDC41\uFE0F' },
      { es: 'boca',  sil: 'bo-ca',  py: 'bo-ga',   zh: '\u5634',    dibujo: '\uD83D\uDC44' },
      { es: 'pie',   sil: 'pie',    py: 'bie',     zh: '\u811A',    dibujo: '\uD83E\uDDB6' },
      { es: 'nariz', sil: 'na-riz', py: 'na-ris',  zh: '\u9F3B\u5B50',  dibujo: '\uD83D\uDC43' }
    ]
  }
];

/* ------------------------------------------------------------
   BLOQUE 2: FRASES DE USO DIARIO
   ------------------------------------------------------------ */
LE.datos.frases = [
  { es: 'Hola.',              zh: '\u4F60\u597D\u3002',            py: 'o-la' },
  { es: 'Buenos dias.',       zh: '\u65E9\u4E0A\u597D\u3002',          py: 'bue-nos di-as' },
  { es: 'Buenas tardes.',     zh: '\u4E0B\u5348\u597D\u3002',          py: 'bue-nas tar-des' },
  { es: '\u00BFC\u00F3mo est\u00E1s?',       zh: '\u4F60\u597D\u5417\uFF1F',          py: 'go-mo es-tas' },
  { es: 'Estoy bien.',        zh: '\u6211\u5F88\u597D\u3002',          py: 'es-toy bien' },
  { es: 'Me llamo Ana.',      zh: '\u6211\u53EB\u5B89\u5A1C\u3002',        py: 'me ya-mo a-na' },
  { es: '\u00BFC\u00F3mo te llamas?',   zh: '\u4F60\u53EB\u4EC0\u4E48\u540D\u5B57\uFF1F',    py: 'go-mo te ya-mas' },
  { es: 'Soy de China.',      zh: '\u6211\u6765\u81EA\u4E2D\u56FD\u3002',      py: 'soy de chi-na' },
  { es: 'Aprendo espanol.',   zh: '\u6211\u5B66\u897F\u73ED\u7259\u8BED\u3002',    py: 'a-pren-do es-pan-yol' },
  { es: 'Gracias.',           zh: '\u8C22\u8C22\u3002',            py: 'gra-sias' },
  { es: 'Por favor.',         zh: '\u8BF7\u3002',              py: 'por fa-vor' },
  { es: 'Si. / No.',          zh: '\u662F\u3002/ \u4E0D\u3002',        py: 'si / no' },
  { es: 'No entiendo.',       zh: '\u6211\u4E0D\u660E\u767D\u3002',        py: 'no en-tien-do' },
  { es: 'Repita, por favor.', zh: '\u8BF7\u518D\u8BF4\u4E00\u904D\u3002',      py: 're-pi-da por fa-vor' },
  { es: 'Adios.',             zh: '\u518D\u89C1\u3002',            py: 'a-dios' }
];

/* ------------------------------------------------------------
   BLOQUE 3: LECTURAS CORTAS (nivel primera lectura)
   ------------------------------------------------------------ */
LE.datos.lecturas = [
  {
    id: 'cuento1',
    titulo: 'Mi mama',
    tituloZh: '\u6211\u7684\u5988\u5988',
    dibujo: '\uD83D\uDC69\u200D\uD83D\uDC66',
    lineas: [
      { es: 'Mi mama me ama.',     zh: '\u6211\u5988\u5988\u7231\u6211\u3002' },
      { es: 'Yo amo a mi mama.',   zh: '\u6211\u7231\u6211\u7684\u5988\u5988\u3002' },
      { es: 'Mi mama me da pan.',  zh: '\u5988\u5988\u7ED9\u6211\u9762\u5305\u3002' },
      { es: 'El pan es muy rico.', zh: '\u9762\u5305\u5F88\u597D\u5403\u3002' },
      { es: 'Yo doy un beso.',     zh: '\u6211\u7ED9\u4E00\u4E2A\u543B\u3002' }
    ]
  },
  {
    id: 'cuento2',
    titulo: 'El pato y el sol',
    tituloZh: '\u9E2D\u5B50\u548C\u592A\u9633',
    dibujo: '\uD83E\uDD86',
    lineas: [
      { es: 'Sale el sol.',            zh: '\u592A\u9633\u51FA\u6765\u4E86\u3002' },
      { es: 'El pato va al agua.',     zh: '\u9E2D\u5B50\u53BB\u6C34\u91CC\u3002' },
      { es: 'El pato nada y nada.',    zh: '\u9E2D\u5B50\u6E38\u554A\u6E38\u3002' },
      { es: 'La luna sale de noche.',  zh: '\u6708\u4EAE\u5728\u591C\u91CC\u5347\u8D77\u3002' },
      { es: 'El pato duerme ya.',      zh: '\u9E2D\u5B50\u5DF2\u7ECF\u7761\u4E86\u3002' }
    ]
  }
];
