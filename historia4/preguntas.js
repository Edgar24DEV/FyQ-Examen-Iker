/* =========================================================
   MISIÓN HISTORIA · 2º ESO · Tema 4
   Entre la Antigüedad y el Medievo
   (reinos germánicos, Imperio carolingio, feudalismo y economía feudal)
   - Preguntas fijas (S) sacadas de las páginas del libro.
   - Generadores que inventan preguntas nuevas cada vez.
   Para añadir una pregunta, copia una línea S(...) y cambia el texto.
   ========================================================= */

const PLANETAS = [
  { id: 'germ',  emoji: '🛡️', nombre: 'Planeta Reinos germánicos', desc: 'Poder y economía, siglos V-IX', grupo: 'Antes del feudalismo' },
  { id: 'carol', emoji: '👑', nombre: 'Planeta Carolingios',       desc: 'Carlomagno, su imperio y Verdún', grupo: 'Antes del feudalismo' },
  { id: 'feud',  emoji: '🏰', nombre: 'Planeta Origen feudal',     desc: 'Feudos, campesinos y violencia feudal', grupo: 'El feudalismo' },
  { id: 'soc',   emoji: '⚖️', nombre: 'Planeta Sociedad feudal',   desc: 'Estamentos y vasallaje', grupo: 'El feudalismo' },
  { id: 'eco',   emoji: '🌾', nombre: 'Planeta Economía feudal',   desc: 'Tierra, mercado, ferias y diezmo', grupo: 'El feudalismo' },
  { id: 'crono', emoji: '⏳', nombre: 'Planeta Fechas',            desc: 'Años, orden de los hechos y siglos', grupo: 'Para repasar' },
  { id: 'gente', emoji: '🧑‍✈️', nombre: 'Planeta Personajes',        desc: '¿Quién hizo qué?', grupo: 'Para repasar' },
  { id: 'pal',   emoji: '📖', nombre: 'Planeta Palabras',          desc: 'Vocabulario clave del tema', grupo: 'Para repasar' },
];

/* ---------- utilidades ---------- */
const R = (a, b) => Math.floor(Math.random() * (b - a + 1)) + a;
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
const mezclar = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const sacar = (arr, n, excepto = []) => mezclar(arr.filter((x) => !excepto.includes(x))).slice(0, n);
const mayus = (s) => s.charAt(0).toUpperCase() + s.slice(1);
/* Pregunta fija: S(id, planeta, texto, correcta, [mala1, mala2], explicación, [pistas], píldora opcional) */
const S = (id, p, t, ok, no, ex, tr, pil) => ({ id, p, t, ok, no, ex, tr, pil });

/* ---------- DATOS COMPARTIDOS (los usan los generadores y la chuleta) ---------- */
// c = nombre corto del hecho · q = lo que va detrás de "¿En qué año…?"
const EVENTOS = [
  { y: 476, c: 'Cae el Imperio romano de Occidente',         q: 'cayó el Imperio romano de Occidente' },
  { y: 768, c: 'Carlomagno empieza a reinar',                q: 'empezó a reinar Carlomagno' },
  { y: 772, c: 'Carlomagno ocupa el reino lombardo',         q: 'ocupó Carlomagno el reino lombardo' },
  { y: 785, c: 'Carlomagno empieza a crear la Marca Hispánica', q: 'empezó a crearse la Marca Hispánica' },
  { y: 800, c: 'Carlomagno es coronado emperador',           q: 'fue coronado emperador Carlomagno' },
  { y: 814, c: 'Muere Carlomagno',                           q: 'murió Carlomagno' },
  { y: 843, c: 'Tratado de Verdún: se reparte el imperio',   q: 'se firmó el Tratado de Verdún' },
];

// d = qué fue/hizo · h = pista
const PERSONAS = [
  { n: 'Carlomagno', d: 'fue el rey de los francos que quiso restaurar el Imperio romano en Occidente', h: 'Reinó de 768 a 814 y tuvo su capital en Aquisgrán.' },
  { n: 'Lotario I',  d: 'heredó la Francia central y el título imperial tras el reparto de 843', h: 'Fue el hijo primogénito del emperador y reinó de 843 a 855.' },
  { n: 'El papa', d: 'pidió ayuda a Carlomagno en Italia y se quedó con el centro del país tras ocupar el reino lombardo', h: 'Fue en el año 772.' },
  { n: 'El vasallo', d: 'juraba fidelidad al señor y recibía de él un feudo', h: 'A cambio ayudaba al señor con las armas.' },
  { n: 'El señor feudal', d: 'gobernaba su feudo, hacía las normas, juzgaba y cobraba impuestos', h: 'Sustituyó a la autoridad pública dentro del feudo.' },
];

// t = término · d = definición · q = frase tras "¿Qué palabra designa…?" · g = grupo (para que los fallos sean parecidos)
const TERMINOS = [
  { t: 'Ruralización', d: 'Paso a una economía que depende casi solo del campo', q: 'el proceso por el que la economía pasa a depender casi solo del campo', g: 'germ' },
  { t: 'Latifundio', d: 'Gran propiedad de tierra, de la nobleza o de la Iglesia', q: 'a una gran propiedad de tierra de la nobleza o de la Iglesia', g: 'germ' },
  { t: 'Nobleza guerrera', d: 'Grupo que aportaba los ejércitos a los reyes y ganó poder', q: 'al grupo que aportaba los ejércitos a los reyes y ganó mucho poder', g: 'germ' },
  { t: 'Autosuficiencia', d: 'Producir casi todo lo que se necesita, sin depender del comercio', q: 'a producir casi todo lo necesario sin depender del comercio', g: 'germ' },
  { t: 'Comunidad de aldea', d: 'Aldea de campesinos libres con autonomía frente a un poder débil', q: 'a la aldea de campesinos libres con autonomía frente a un poder político débil', g: 'germ' },
  { t: 'Imperio carolingio', d: 'El imperio de Carlomagno, con capital en Aquisgrán', q: 'al imperio de Carlomagno', g: 'carol' },
  { t: 'Marca Hispánica', d: 'Provincia franca creada para defender la frontera frente a Córdoba', q: 'a la provincia franca que defendía la frontera sur frente al emirato de Córdoba', g: 'carol' },
  { t: 'Missi dominici', d: 'Enviados del emperador que vigilaban a los condes', q: 'a los enviados del emperador que vigilaban a los condes', g: 'carol' },
  { t: 'Conde', d: 'Gobernante de un territorio del imperio, nombrado por el rey', q: 'al gobernante de un territorio, nombrado por el rey o el emperador', g: 'carol' },
  { t: 'Tratado de Verdún', d: 'Acuerdo de 843 que repartió el imperio en tres reinos', q: 'al acuerdo de 843 que repartió el Imperio carolingio', g: 'carol' },
  { t: 'Feudalismo', d: 'Sistema económico, social y político dominante en la Edad Media', q: 'al sistema económico, social y político dominante en la Edad Media', g: 'feudal' },
  { t: 'Alta Edad Media', d: 'Primera etapa del Medievo (siglos IX y X, cuando se forma el feudalismo)', q: 'a la primera etapa del Medievo, cuando se forma el feudalismo', g: 'feudal' },
  { t: 'Feudo', d: 'Propiedad cedida a un noble con el privilegio de gobernar a sus habitantes', q: 'a la propiedad que se cedía a un noble junto con el privilegio de gobernar a sus habitantes', g: 'feudal' },
  { t: 'Señorío', d: 'Otro nombre de feudo: tierras y gente bajo el mando de un señor', q: 'a otro nombre de feudo: las tierras y la gente bajo el mando de un señor', g: 'feudal' },
  { t: 'Campesino libre', d: 'El que vive en pequeñas granjas propias', q: 'al campesino que vivía en pequeñas granjas propias', g: 'feudal' },
  { t: 'Campesino dependiente', d: 'El que vive dentro de un feudo', q: 'al campesino que vivía dentro de un feudo', g: 'feudal' },
  { t: 'Violencia feudal', d: 'Ataques y abusos de los nobles contra los campesinos para quitarles tierras', q: 'a los ataques y abusos de los nobles contra los campesinos libres', g: 'feudal' },
  { t: 'Sociedad estamental', d: 'Sociedad en grupos cerrados (estamentos), a los que se pertenece por nacimiento', q: 'a la sociedad dividida en grupos cerrados a los que se pertenece por nacimiento', g: 'soc' },
  { t: 'Estamento', d: 'Cada uno de los grupos cerrados de la sociedad feudal', q: 'a cada uno de los grupos cerrados de la sociedad feudal', g: 'soc' },
  { t: 'Vasallo', d: 'El que jura fidelidad a un señor y recibe de él un feudo', q: 'al que jura fidelidad a un señor y recibe de él un feudo', g: 'soc' },
  { t: 'Señor feudal', d: 'El que concede un feudo y protege a su vasallo', q: 'al que concede un feudo y protege a su vasallo', g: 'soc' },
  { t: 'Vasallaje', d: 'Relación entre señor y vasallo: protección y feudo a cambio de fidelidad y ayuda militar', q: 'a la relación entre señor y vasallo: feudo y protección a cambio de fidelidad y ayuda militar', g: 'soc' },
  { t: 'Servidumbre', d: 'Situación del campesino dependiente que trabaja para su señor', q: 'a la situación del campesino dependiente que trabaja para su señor', g: 'soc' },
  { t: 'Realengo', d: 'Tierras del rey donde vivían campesinos propietarios libres', q: 'a las tierras del rey donde vivían campesinos propietarios libres', g: 'eco' },
  { t: 'Arado de vertedera', d: 'Arado que removía mejor la tierra y facilitaba la siembra', q: 'al arado que removía mejor la tierra y facilitaba la siembra', g: 'eco' },
  { t: 'Comercio de proximidad', d: 'El de la ciudad y su entorno, en mercados semanales', q: 'al comercio de la ciudad y su entorno, en mercados semanales', g: 'eco' },
  { t: 'Ferias', d: 'Grandes mercados anuales del comercio de larga distancia', q: 'a los grandes mercados anuales del comercio de larga distancia', g: 'eco' },
  { t: 'Usura', d: 'Préstamo con interés, que la Iglesia condenaba', q: 'al préstamo con interés, que la Iglesia condenaba', g: 'eco' },
  { t: 'Monopolio', d: 'Privilegio de ser el único que puede vender o producir algo', q: 'al privilegio de ser el único que puede producir o vender algo', g: 'eco' },
  { t: 'Diezmo', d: 'Impuesto obligatorio de la décima parte de la producción para la Iglesia', q: 'al impuesto de la décima parte de la producción que cobraba la Iglesia', g: 'eco' },
];

const ZONA = {
  germ: 'los reinos germánicos', carol: 'el Imperio carolingio', feudal: 'el origen del feudalismo',
  soc: 'la sociedad feudal', eco: 'la economía feudal',
};

/* ---------- PÍLDORAS (mini-teoría de 2-3 frases) ---------- */
const PIL = {
  cambio: '🏚️ Entre los siglos V y IX el mundo antiguo (Derecho romano, ciudades, poder público) se fue <b>diluyendo</b>. El Imperio carolingio lo revitalizó un poco, pero su desaparición confirmó el cambio.',
  ruralizacion: '🌾 Decayeron las <b>ciudades</b> y el comercio a larga distancia: la economía se <b>ruralizó</b> (menos diversa, casi solo agraria). Truco: ciudades ⬇️ → campo ⬆️.',
  estado: '🏛️ El Estado romano cobraba impuestos para pagar defensa y beneficencia. Con las <b>monarquías inestables</b> y la decadencia urbana, los reyes ya <b>no podían recaudar</b> tributos.',
  nobleza: '⚔️ Los reyes no tenían recursos para sus propios ejércitos y había guerras frecuentes, así que recurrieron a los <b>ejércitos de la nobleza</b>, que ganó poder. Además los reinos se repartían entre varios hijos y la monarquía era electiva.',
  rural: '🏡 El campo se hizo <b>autosuficiente</b>. En los latifundios se redujo el trabajo <b>esclavo</b> y creció el <b>campesinado dependiente</b>, que trabajaba a cambio de <b>protección</b>. En zonas aisladas había <b>comunidades de aldea</b> libres.',
  carol: '👑 <b>Carlomagno</b> (768-814) quiso <b>restaurar el Imperio romano en Occidente</b> y difundir el cristianismo. Ocupó el reino lombardo (772), conquistó Sajonia, Frisia y Baviera y creó la <b>Marca Hispánica</b>.',
  marca: '🏯 La <b>Marca Hispánica</b> (785-801) fue una provincia para defender la frontera sur del reino franco frente al <b>emirato de Córdoba</b>. La gobernaban condes en nombre del rey franco; su autoridad duró hasta mediados del siglo IX.',
  gobierno: '📜 El emperador mandaba desde <b>Aquisgrán</b>. Los <b>condes</b> gobernaban los territorios y los <b>missi dominici</b> (enviados del emperador) vigilaban lo que hacían.',
  verdun: '✂️ Muerto el emperador, hubo guerra entre sus herederos y el <b>Tratado de Verdún (843)</b> repartió el imperio en tres: <b>Francia occidental</b> (París), <b>central</b> (Aquisgrán, con Lotario I y el título imperial) y <b>oriental</b> o Germania.',
  feudalismo: '🏰 El <b>feudalismo</b> fue el sistema económico, social y político dominante en Europa en la Edad Media y la Moderna. No fue uniforme: <b>evolucionó</b>. Se formó en la <b>Alta Edad Media</b> (siglos IX y X).',
  feudo: '📜 Un <b>feudo</b> (o señorío) era una propiedad que el rey cedía a un noble junto con el <b>privilegio de gobernar a sus habitantes</b>, y se heredaba. A cambio, juramento de <b>fidelidad</b> y apoyo de sus <b>ejércitos privados</b>.',
  campesinos: '🌱 La esclavitud rural se disolvió. Quedaron campesinos <b>libres</b> (pequeñas granjas propias) y <b>dependientes</b> (dentro de los feudos). Solo siguió habiendo esclavos en las ciudades, de reyes, alta nobleza y alto clero.',
  violencia: '🔥 Los campesinos libres, sin más protección que unas monarquías frágiles, fueron presa de la nobleza: <b>ataques, robos, secuestros</b> y obligaciones ilegales para quitarles tierras. El feudo mandaba: el señor <b>gobernaba, hacía normas, juzgaba y cobraba impuestos</b>.',
  estamentos: '⚖️ La sociedad feudal era <b>estamental</b>: grupos cerrados, a los que se pertenecía <b>por nacimiento</b>, con derechos y deberes distintos. Estamentos: <b>nobleza, clero y campesinos</b> (nobleza y clero, privilegiados).',
  vasallaje: '🤝 <b>Vasallaje</b>: el <b>señor</b> daba un <b>feudo</b> y <b>protección</b>; el <b>vasallo</b> juraba <b>fidelidad</b> y le ayudaba con las armas. Truco: <b>Vasallo = el que se Vincula</b> con un señor.',
  economiaf: '🌾 La economía feudal era <b>rural</b> y se basaba en la <b>posesión de la tierra</b>: ganadería y agricultura extensivas (sobre todo cereales). Desde el siglo XI creció gracias a los <b>molinos</b> de viento y agua y al <b>arado de vertedera</b>.',
  trabajo: '👨‍🌾 En Roma trabajaban sobre todo <b>esclavos</b>. En el feudalismo, familias <b>libres</b> (propietarias en el <b>realengo</b>) y <b>dependientes</b> (en <b>servidumbre</b> en los señoríos).',
  comercio: '🛒 Comercio de <b>proximidad</b>: la ciudad y su entorno, en mercados semanales. Desde el <b>siglo XII</b>, comercio de <b>larga distancia</b> en <b>ferias anuales</b>. Y el mercado dependía también de fuerzas <b>políticas e ideológicas</b>.',
  privilegios: '👑 Los agentes económicos tenían <b>privilegios</b>. Los más importantes eran de la <b>nobleza y el clero</b>: cobrar impuestos, quedar exentos de pagarlos o tener <b>monopolios</b>.',
  diezmo: '⛪ El <b>diezmo</b>: impuesto <b>obligatorio</b> de la <b>décima parte</b> de la producción, que pagaban todas las familias para mantener al <b>clero</b>.',
  siglos: '🔢 <b>Truco de los siglos</b>: quita las dos últimas cifras y <b>suma 1</b>. 768 → 7 + 1 = <b>siglo VIII</b>. Romanos: V=5, VI=6, VII=7, VIII=8, IX=9, X=10, XI=11, XII=12.',
  fechas: '⏳ Línea del tiempo: <b>476</b> cae Roma de Occidente · <b>768</b> Carlomagno rey · <b>772</b> reino lombardo · <b>785</b> Marca Hispánica · <b>800</b> emperador · <b>814</b> muere · <b>843</b> Verdún.',
  palabras: '📖 Pregunta de vocabulario: fíjate en la palabra y piensa en el apartado del libro donde salía (reinos germánicos, Carlomagno, feudalismo o economía).',
  personas: '🧑‍✈️ Pregunta de personajes: relaciona cada nombre con lo que hizo. Las pistas te ayudan si te atascas.',
};

/* ---------- PREGUNTAS FIJAS ---------- */
const FIJAS = [
  // ===== REINOS GERMÁNICOS (apartado 2.2) =====
  S('g1', 'germ', 'Entre los siglos V y IX se fueron diluyendo rasgos del mundo antiguo. ¿Cuáles?', '🏛️ El Derecho romano, la primacía de las ciudades y la idea de poder público', ['⛪ El cristianismo y la escritura', '🌾 La agricultura y la ganadería'],
    'Se diluyeron el <b>Derecho romano</b>, la <b>primacía del mundo urbano</b> y la idea de <b>poder público</b>.', ['🏛️ Piensa en lo que caracterizaba a Roma: leyes, ciudades, Estado.'], 'cambio'),
  S('g2', 'germ', 'Con la decadencia de las ciudades, la economía pasó a ser…', '🌾 Menos diversa y abrumadoramente agraria', ['⚓ Basada en el comercio marítimo', '🏭 Basada en la artesanía de las ciudades'],
    'La economía se <b>ruralizó</b>: menos diversa y casi solo agraria.', ['🏙️ Si las ciudades decaen, ¿de qué vive la gente?'], 'ruralizacion'),
  S('g3', 'germ', 'Con la decadencia urbana disminuyeron…', '🛒 Los intercambios comerciales a larga distancia y la artesanía de calidad', ['🌾 Los cultivos de cereales', '🐑 Las aldeas del campo'],
    'Bajaron el <b>comercio a larga distancia</b> y la <b>artesanía</b> de calidad.', ['🛒 Lo que se hacía en las ciudades.'], 'ruralizacion'),
  S('g4', 'germ', '¿Por qué los reinos germánicos no podían financiar sus gastos?', '💸 Porque, con monarquías inestables y ciudades en decadencia, no podían recaudar tributos', ['💸 Porque la Iglesia lo prohibía', '💸 Porque no existían los gastos'],
    'La <b>inestabilidad</b> de las monarquías y la <b>decadencia urbana</b> les hicieron incapaces de recaudar tributos.', ['💸 El Estado romano cobraba impuestos; ellos ya no podían.'], 'estado'),
  S('g5', 'germ', 'Los reyes germánicos recurrieron a los ejércitos de la nobleza porque…', '⚔️ No tenían recursos suficientes y había guerras frecuentes', ['⚔️ La nobleza se lo exigía por ley', '⚔️ Querían conquistar el mundo'],
    'No disponían de recursos para ejércitos propios y vivían en un contexto de <b>frecuentes guerras</b>.', ['⚔️ Sin dinero, no podían pagar un ejército propio.'], 'nobleza'),
  S('g6', 'germ', 'La monarquía se debilitaba por el reparto de los reinos entre varios descendientes y por…', '🗳️ Su carácter electivo', ['👑 Tener un solo heredero siempre', '🏰 Tener demasiadas ciudades'],
    'Los reinos se repartían entre varios hijos y la monarquía era <b>electiva</b>. Además, hubo segundas invasiones.', ['🗳️ Elegir al rey, en vez de heredarlo siempre.'], 'nobleza'),
  S('g7', 'germ', 'Las aldeas y los latifundios de la nobleza y la Iglesia se hicieron…', '🏡 Autosuficientes: producían casi todo lo que necesitaban', ['🏙️ Dependientes del comercio de las ciudades', '🌍 Más grandes gracias al comercio exterior'],
    'Se hicieron <b>autosuficientes</b>.', ['🏡 «Auto» = por sí mismas.'], 'rural'),
  S('g8', 'germ', 'En los latifundios…', '👨‍🌾 Se redujo el trabajo esclavo y aumentó el de familias campesinas dependientes', ['⛓️ Aumentó el trabajo esclavo', '🏭 Desapareció el trabajo agrícola'],
    'Se redujo el trabajo <b>esclavo</b> y creció el de <b>familias campesinas dependientes</b>.', ['👨‍🌾 Los propietarios asentaron a familias campesinas.'], 'rural'),
  S('g9', 'germ', 'Las familias campesinas aceptaban trabajar para los propietarios a cambio de…', '🛡️ Protección ante el clima de violencia', ['💰 Un sueldo muy alto', '🏰 Un castillo'],
    'A cambio de <b>protección</b> ante la violencia.', ['🛡️ Había mucha violencia y nadie las defendía.'], 'rural'),
  S('g10', 'germ', 'Las <b>comunidades de aldea</b> eran…', '🏡 Aldeas de campesinos libres, con autonomía frente a un poder político débil', ['🏰 Grandes ciudades amuralladas', '⛪ Latifundios de la Iglesia'],
    'Aldeas de <b>campesinos libres</b>, sobre todo en zonas aisladas y montañosas, organizadas en pequeñas explotaciones familiares.', ['🏔️ Se daban en zonas aisladas y montañosas.'], 'rural'),
  S('g11', 'germ', 'El campesinado europeo estuvo formado por…', '👥 Esclavos y campesinos dependientes, con algunos núcleos de campesinos libres', ['👑 Solo campesinos libres', '🏰 Solo nobles y clérigos'],
    'Sobre todo <b>esclavos y dependientes</b>, con núcleos de campesinos <b>libres</b>.', ['👥 Eran mayoría los que dependían de otros.'], 'rural'),

  // ===== CAROLINGIOS (apartado 1.1 y 1.2) =====
  S('c1', 'carol', 'Las entidades germánicas más duraderas fueron el reino visigodo de Toledo y…', '🇫🇷 El reino franco', ['🏰 El reino vándalo', '🏰 El reino suevo'],
    'El <b>reino visigodo</b> y el <b>reino franco</b>.', ['🇫🇷 Fue el germen del Imperio carolingio.'], 'carol'),
  S('c2', 'carol', 'El reino visigodo de Toledo cayó ante…', '🌙 El califato omeya', ['🏰 El reino franco', '🏛️ El Imperio romano de Oriente'],
    'Cayó ante el <b>califato omeya</b> (lo viste en el tema 3).', ['🌙 Piensa en el año 711.'], 'carol'),
  S('c3', 'carol', 'El reino franco fue el germen del…', '👑 Imperio carolingio', ['🌙 Califato de Córdoba', '🏛️ Imperio romano de Oriente'],
    'Del <b>Imperio carolingio</b>.', ['👑 Lleva el nombre de Carlomagno (Carolus).'], 'carol'),
  S('c4', 'carol', '¿Cuándo reinó <b>Carlomagno</b>?', '📅 768-814', ['📅 632-711', '📅 843-855'],
    'Entre <b>768 y 814</b>.', ['📅 Siglos VIII y IX.'], 'fechas'),
  S('c5', 'carol', 'Todos los esfuerzos de Carlomagno se encaminaron a…', '👑 Restaurar el Imperio romano en Occidente y difundir el cristianismo', ['🌙 Conquistar al-Ándalus entera', '🏰 Repartir el imperio entre sus hijos'],
    '<b>Restaurar el Imperio romano en Occidente</b> y <b>difundir el cristianismo</b>.', ['👑 Quería volver a la grandeza de Roma.'], 'carol'),
  S('c6', 'carol', 'En el año 772, a petición del papado, Carlomagno ocupó…', '🇮🇹 El reino lombardo', ['🏰 Sajonia', '🏰 La Marca Hispánica'],
    'Ocupó el <b>reino lombardo</b>, en Italia.', ['🇮🇹 El papa pidió ayuda en Italia.'], 'carol'),
  S('c7', 'carol', 'Tras ocupar el reino lombardo, el centro de Italia quedó para…', '⛪ El pontífice (el papa)', ['👑 Carlomagno', '🏛️ El Imperio romano de Oriente'],
    'El centro de Italia fue para el <b>papa</b>; el Véneto lo conservó el Imperio romano de Oriente.', ['⛪ Carlomagno actuó a petición suya.'], 'carol'),
  S('c8', 'carol', 'Entre los territorios germánicos que conquistó Carlomagno están…', '🗺️ Sajonia, Frisia y Baviera', ['🗺️ Egipto, Siria y Persia', '🗺️ Britania, Irlanda y Escocia'],
    '<b>Sajonia, Frisia y Baviera</b>.', ['🗺️ Están en Germania, al este del reino franco.'], 'carol'),
  S('c9', 'carol', 'Las expediciones de Carlomagno contra pueblos de las estepas y eslavos eran…', '⚔️ De castigo por sus ataques a los territorios del imperio', ['⚔️ Para conquistar al-Ándalus', '⚔️ Para repartir tierras entre campesinos'],
    'Eran expediciones de <b>castigo</b> contra quienes atacaron sus territorios.', ['⚔️ Castigaban ataques recibidos.'], 'carol'),
  S('c10', 'carol', 'La <b>Marca Hispánica</b> fue…', '🏯 Una provincia creada para defender la frontera sur del reino franco frente al emirato de Córdoba', ['🏯 Un reino visigodo', '🏯 Una provincia del emirato de Córdoba'],
    'Una provincia de <b>defensa</b>, creada por Carlomagno frente al <b>emirato de Córdoba</b>.', ['🏯 «Marca» = zona de frontera.'], 'marca'),
  S('c11', 'carol', '¿Cuándo se creó la <b>Marca Hispánica</b>?', '📅 Entre 785 y 801', ['📅 Entre 476 y 500', '📅 Entre 843 y 855'],
    'Entre <b>785 y 801</b>.', ['📅 En tiempos de Carlomagno.'], 'marca'),
  S('c12', 'carol', 'Los condes de la Marca Hispánica gobernaban…', '👑 En nombre del rey franco', ['🌙 En nombre del emir de Córdoba', '⛪ En nombre del papa'],
    'En nombre del <b>rey franco</b>.', ['👑 Eran sus representantes.'], 'marca'),
  S('c13', 'carol', 'La autoridad de los condes de la Marca Hispánica no duró más allá de…', '📅 Mediados del siglo IX', ['📅 Finales del siglo V', '📅 Principios del siglo XII'],
    'No duró más allá de <b>mediados del siglo IX</b>, pero los condados se consideraron herederos de la legitimidad carolingia.', ['📅 Unos 50-80 años después de Carlomagno.'], 'marca'),
  S('c14', 'carol', '¿Quién coronó emperador a Carlomagno en el año 800?', '⛪ El papa', ['🏛️ El emperador de Oriente', '🌙 El emir de Córdoba'],
    'Lo coronó el <b>papa</b>, que así reforzaba su alianza con el rey franco. <i>(Comprueba este dato en tu libro.)</i>', ['⛪ Fue en Roma, y era un acto religioso.'], 'carol'),
  S('c15', 'carol', 'La capital del Imperio carolingio estaba en…', '🏙️ Aquisgrán', ['🏙️ Roma', '🏙️ Toledo'],
    'En <b>Aquisgrán</b>.', ['🏙️ Una ciudad del norte, cerca del Rin.'], 'gobierno'),
  S('c16', 'carol', 'Los <b>missi dominici</b> eran…', '🕵️ Enviados del emperador que vigilaban a los condes', ['🕵️ Sacerdotes del papa', '🕵️ Soldados de la frontera'],
    'Los <b>enviados del emperador</b>: los condes rendían cuentas ante ellos.', ['🕵️ En latín: «enviados del señor».'], 'gobierno'),
  S('c17', 'carol', 'El <b>Tratado de Verdún</b> (843) sirvió para…', '✂️ Repartir el Imperio carolingio entre los herederos del emperador', ['🤝 Hacer la paz con el emirato de Córdoba', '👑 Coronar a Carlomagno'],
    'Tras una guerra por la herencia, <b>repartió el imperio</b>.', ['✂️ Verdún = repartir lo que dejó el emperador.'], 'verdun'),
  S('c18', 'carol', 'Tras Verdún, el imperio quedó dividido en…', '🧩 Francia occidental, Francia central y Francia oriental (Germania)', ['🧩 Hispania, Italia y Germania', '🧩 Roma, Aquisgrán y París'],
    'Tres reinos: <b>occidental</b>, <b>central</b> y <b>oriental</b> (o Germania).', ['🧩 Tres partes: oeste, centro y este.'], 'verdun'),
  S('c19', 'carol', 'El reino de la <b>Francia central</b> lo heredó…', '👑 Lotario I, hijo primogénito del emperador, que conservó el título imperial', ['👑 Carlomagno', '👑 Un rey visigodo'],
    '<b>Lotario I</b> (843-855), con capital en Aquisgrán.', ['👑 El hijo mayor.'], 'verdun'),
  S('c20', 'carol', 'En la <b>Francia occidental</b>, la dinastía carolingia fue sustituida por…', '👑 La dinastía capeta', ['👑 La dinastía omeya', '👑 La dinastía abasí'],
    'Por la <b>dinastía capeta</b> (los Capetos). Su capital se estableció en París.', ['👑 Empieza por «Cap».'], 'verdun'),

  // ===== ORIGEN DEL FEUDALISMO (apartado 3.1) =====
  S('f1', 'feud', 'El <b>feudalismo</b> fue…', '🏰 El sistema económico, social y político dominante en Europa durante la Edad Media y Moderna', ['🏛️ Un sistema de gobierno de los romanos', '🌾 Solo una forma de cultivar la tierra'],
    'Fue el <b>sistema económico, social y político</b> dominante.', ['🏰 Es económico, social y político a la vez.'], 'feudalismo'),
  S('f2', 'feud', '¿Fue el feudalismo igual en todos los lugares y épocas?', '🔄 No: no fue uniforme, evolucionó con el tiempo', ['✅ Sí, siempre igual', '✅ Sí, pero solo en Hispania'],
    '<b>No fue uniforme ni invariable</b>: evolucionó, fruto de las crisis y cambios que él mismo generó.', ['🔄 Evolucionó a lo largo del tiempo.'], 'feudalismo'),
  S('f3', 'feud', 'El sistema feudal se formó durante la <b>Alta Edad Media</b>, que son los siglos…', '📅 IX y X', ['📅 V y VI', '📅 XIII y XIV'],
    'Siglos <b>IX y X</b>, la primera etapa del Medievo.', ['📅 Después del Imperio carolingio.'], 'feudalismo'),
  S('f4', 'feud', 'Los cambios de los reinos germánicos entre los siglos V y IX…', '🌱 Prefiguraron la aparición del feudalismo', ['🌱 Evitaron el feudalismo', '🌱 Recuperaron el Imperio romano'],
    '<b>Prefiguraron</b> el feudalismo: su intensificación lo formó.', ['🌱 Fueron el «ensayo» de lo que vino después.'], 'feudalismo'),
  S('f5', 'feud', 'Por su debilidad, la monarquía cedió a la nobleza guerrera…', '🏰 Nuevos latifundios', ['👑 La corona', '🏙️ Las ciudades'],
    'Cedió <b>nuevos latifundios</b>.', ['🏰 Tierras, no el trono.'], 'feudo'),
  S('f6', 'feud', '¿Qué era un <b>feudo</b> o señorío?', '📜 Una propiedad que el rey cedía a un noble, con el privilegio de gobernar a sus habitantes, y que se heredaba', ['📜 Una ciudad libre sin rey', '📜 Un impuesto de la Iglesia'],
    'Propiedad <b>cedida</b> a un noble junto con el <b>privilegio de gobernar</b> a sus habitantes, <b>heredable</b>.', ['📜 Otro nombre: señorío.'], 'feudo'),
  S('f7', 'feud', 'A cambio de recibir feudos, los nobles daban a los monarcas…', '🤝 Un juramento de fidelidad y el apoyo de sus ejércitos privados', ['💰 Monedas de oro cada año', '🌾 Cereales para el rey'],
    '<b>Juramento de fidelidad</b> y apoyo de <b>ejércitos privados</b>.', ['🤝 Se comprometían a ser fieles y a luchar.'], 'feudo'),
  S('f8', 'feud', 'Los feudos o señoríos eran, por tanto, posesiones…', '🧬 Hereditarias', ['🧬 Que se devolvían al rey cada año', '🧬 Que se compraban en el mercado'],
    '<b>Heredadas</b> por descendencia.', ['🧬 Pasaban de padres a hijos.'], 'feudo'),
  S('f9', 'feud', '¿Qué pasó con la esclavitud en el medio rural?', '⛓️ Se disolvió: las familias esclavas se fusionaron con campesinos libres y dependientes', ['⛓️ Aumentó mucho', '⛓️ Se prohibió por un decreto del papa'],
    'La esclavitud <b>se disolvió</b> en el campo.', ['⛓️ Los esclavos pasaron a ser campesinos.'], 'campesinos'),
  S('f10', 'feud', 'Un <b>campesino libre</b> vivía…', '🏡 En pequeñas granjas familiares propias', ['🏰 Dentro de un feudo', '⛓️ Como esclavo en la ciudad'],
    'En <b>pequeñas granjas familiares propias</b>. Los <b>dependientes</b> estaban dentro de los feudos.', ['🏡 «Libre» = sin señor.'], 'campesinos'),
  S('f11', 'feud', '¿Quiénes siguieron siendo esclavos, sobre todo en las ciudades?', '⛓️ Personas de reyes, de la alta nobleza y del alto clero', ['⛓️ Todos los campesinos', '⛓️ Los soldados'],
    'Personas esclavizadas <b>de reyes, alta nobleza y alto clero</b>.', ['⛓️ Poca gente, y de los más poderosos.'], 'campesinos'),
  S('f12', 'feud', '¿Por qué el campesinado libre fue presa fácil de la nobleza?', '🛡️ Porque solo tenía la protección de unas monarquías frágiles', ['🛡️ Porque tenía muchos esclavos', '🛡️ Porque no tenía tierras'],
    'Sin más protección que la de unas <b>monarquías fragilizadas</b>.', ['🛡️ Los reyes eran débiles.'], 'violencia'),
  S('f13', 'feud', 'La aristocracia aumentó su patrimonio…', '🌾 Arrebatando tierras de labranza a las familias campesinas libres', ['🌾 Comprándolas en el mercado', '🌾 Heredándolas de los reyes sin más'],
    '<b>Arrebatando</b> las tierras a las familias libres.', ['🌾 A la fuerza.'], 'violencia'),
  S('f14', 'feud', 'Los nobles y caballeros atacaron, robaron, secuestraron y…', '⚠️ Impusieron obligaciones ilegales', ['🤝 Firmaron pactos de paz', '⛪ Pagaron el diezmo'],
    'Impusieron <b>obligaciones ilegales</b> a los campesinos libres.', ['⚠️ Eran abusos.'], 'violencia'),
  S('f15', 'feud', 'Los feudos se ampliaron a costa del territorio de los reyes, lo que…', '📉 Aumentó la debilidad de los reyes', ['📈 Reforzó a los reyes', '🤝 Unió a los campesinos'],
    'Los reyes quedaron <b>más débiles</b>.', ['📉 Si pierdes tierras, pierdes poder.'], 'violencia'),
  S('f16', 'feud', 'Dentro de un feudo, la autoridad pública fue sustituida por la de…', '👤 Un señor que gobernaba, creaba normas, juzgaba y cobraba impuestos en beneficio propio', ['👑 El rey, que juzgaba a todos', '⛪ El papa'],
    'Por la de un <b>señor</b> que gobernaba, hacía normas, juzgaba y cobraba impuestos <b>para sí mismo</b>.', ['👤 Mandaba en todo en su feudo.'], 'violencia'),
  S('f17', 'feud', 'El proceso de formación del feudalismo fue violento. Su contexto fue…', '🏚️ La fragilidad del poder político y la desaparición del concepto de bien público', ['🕊️ Una época de paz', '🏙️ El auge de las ciudades'],
    'La <b>fragilidad del poder político</b> y la <b>desaparición del bien público</b> de la Antigüedad.', ['🏚️ Poder débil, sin idea de «bien común».'], 'violencia'),

  // ===== SOCIEDAD FEUDAL (estamentos y vasallaje; comprueba con tu libro) =====
  S('s1', 'soc', 'Una <b>sociedad estamental</b> es la que está dividida en…', '⚖️ Grupos cerrados (estamentos) a los que se pertenece por nacimiento', ['⚖️ Clases que cambian cada año', '⚖️ Ciudades independientes'],
    'En <b>estamentos</b>: grupos cerrados, por <b>nacimiento</b>, con derechos y obligaciones distintos.', ['⚖️ Nacías en un estamento y casi siempre te quedabas.'], 'estamentos'),
  S('s2', 'soc', 'Los estamentos de la sociedad feudal eran…', '⚖️ Nobleza, clero y campesinos (pueblo llano)', ['⚖️ Jassa, mawali y dimmi', '⚖️ Reyes, ciudadanos y esclavos'],
    '<b>Nobleza, clero y campesinos</b>. (Jassa, mawali y dimmi eran de la sociedad islámica.)', ['⚖️ Los que luchan, los que rezan y los que trabajan.'], 'estamentos'),
  S('s3', 'soc', '¿Qué estamentos tenían <b>privilegios</b> (impuestos, exenciones, monopolios)?', '👑 La nobleza y el clero', ['👑 Los campesinos', '👑 Solo los esclavos'],
    'La <b>nobleza y el clero</b> eran los privilegiados.', ['👑 Los dos grupos más poderosos.'], 'privilegios'),
  S('s4', 'soc', 'El <b>vasallaje</b> era una relación entre…', '🤝 Un señor y su vasallo', ['🤝 Dos reyes de reinos distintos', '🤝 Un campesino y un esclavo'],
    'Entre un <b>señor</b> y un <b>vasallo</b>.', ['🤝 «Vasallo» viene del que sirve a un señor.'], 'vasallaje'),
  S('s5', 'soc', 'En el vasallaje, el <b>señor</b> daba al vasallo…', '📜 Un feudo y protección', ['💰 Un sueldo en monedas', '⛪ El diezmo'],
    '<b>Un feudo y protección</b>.', ['📜 Tierras y defensa.'], 'vasallaje'),
  S('s6', 'soc', 'En el vasallaje, el <b>vasallo</b> prometía…', '⚔️ Fidelidad y ayuda militar', ['🌾 Un tercio de la cosecha', '⛪ Una peregrinación'],
    '<b>Fidelidad</b> (juramento) y <b>ayuda con las armas</b>.', ['⚔️ Recuerda el juramento de fidelidad y los ejércitos privados.'], 'vasallaje'),
  S('s7', 'soc', 'Los campesinos dependientes vivían en los señoríos en régimen de…', '⛓️ Servidumbre', ['👑 Realeza', '💰 Comercio'],
    'En <b>servidumbre</b>: dependían del señor.', ['⛓️ Servir a un señor → servidumbre.'], 'trabajo'),

  // ===== ECONOMÍA FEUDAL (apartado 7) =====
  S('e1', 'eco', 'La economía feudal era fundamentalmente…', '🌾 Rural: se basaba en la posesión de la tierra', ['🏙️ Urbana: se basaba en el comercio', '⚓ Marítima: se basaba en la pesca'],
    '<b>Rural</b>, basada en la <b>posesión de la tierra</b>.', ['🌾 Quien tenía la tierra tenía el poder.'], 'economiaf'),
  S('e2', 'eco', 'Destacaban la ganadería y la agricultura extensivas, esta última centrada en el cultivo de…', '🌾 Cereales', ['🍇 Viñedos', '🫒 Olivos'],
    'En los <b>cereales</b>.', ['🌾 Trigo, cebada, centeno…'], 'economiaf'),
  S('e3', 'eco', 'A partir del siglo <b>XI</b> la agricultura creció gracias a…', '⚙️ Los molinos de viento y agua y el arado de vertedera', ['⚙️ La máquina de vapor', '⚙️ Los tractores y abonos'],
    '<b>Molinos</b> de viento y agua (harina) y <b>arado de vertedera</b>.', ['⚙️ Eran avances tecnológicos de la época.'], 'economiaf'),
  S('e4', 'eco', 'El <b>arado de vertedera</b> servía para…', '🚜 Remover mejor la tierra y facilitar la siembra', ['🚜 Moler el trigo', '🚜 Regar los campos'],
    'Removía mejor la tierra y <b>facilitaba la siembra</b>.', ['🚜 Prepara la tierra.'], 'economiaf'),
  S('e5', 'eco', 'En el feudalismo, la fuerza de trabajo provenía de…', '👨‍🌾 Familias libres y dependientes (no sobre todo esclavos, como en Roma)', ['⛓️ Sobre todo de esclavos', '🏭 Obreros con sueldo'],
    'De <b>familias libres y dependientes</b>.', ['👨‍🌾 En Roma, esclavos. Aquí, no tanto.'], 'trabajo'),
  S('e6', 'eco', 'Los campesinos <b>propietarios libres</b> vivían en el…', '👑 Realengo', ['🏰 Señorío', '⛪ Monasterio'],
    'En el <b>realengo</b>; los dependientes, en <b>señoríos</b>.', ['👑 Tierras del rey.'], 'trabajo'),
  S('e7', 'eco', 'Las ciudades feudales eran importantes como…', '🛒 Mercados: consumían la producción agraria del ámbito rural próximo', ['🏭 Fábricas', '⚔️ Campos de batalla'],
    'Como <b>mercados</b>: consumían lo que producía el campo cercano.', ['🛒 Compraban comida.'], 'comercio'),
  S('e8', 'eco', 'El <b>comercio de proximidad</b> tenía como radio de acción…', '📍 La ciudad y su ámbito circundante', ['🌍 Toda Europa', '🌊 El Mediterráneo'],
    'La <b>ciudad y su entorno</b>, en mercados semanales.', ['📍 «Proximidad» = cerca.'], 'comercio'),
  S('e9', 'eco', 'En los mercados semanales se intercambiaban…', '🔁 Recursos agrarios y naturales por productos manufacturados (ropa, armas…)', ['🔁 Solo monedas por monedas', '🔁 Esclavos por tierras'],
    'Recursos <b>agrarios y naturales</b> por <b>manufacturas</b>.', ['🔁 Del campo a cambio de objetos hechos.'], 'comercio'),
  S('e10', 'eco', 'A partir del siglo <b>XII</b> se recuperaron…', '🌍 Circuitos comerciales a larga distancia, articulados en ferias anuales', ['🌍 Los mercados semanales', '🌍 Las rutas del Imperio romano'],
    'Los <b>circuitos de larga distancia</b> en torno a <b>ferias anuales</b>.', ['🌍 Más lejos, pero solo una vez al año.'], 'comercio'),
  S('e11', 'eco', 'En el comercio a larga distancia se vendían…', '💎 Mercancías caras y exóticas, y cereales y materias primas para las ciudades', ['💎 Solo ropa de campesinos', '💎 Solo armas'],
    'Mercancías <b>caras y exóticas</b> y grandes cantidades de <b>cereales y materias primas</b>.', ['💎 Cosas que no se encontraban cerca.'], 'comercio'),
  S('e12', 'eco', 'El mercado feudal no dependía solo de la oferta y la demanda, sino también de…', '🏛️ Fuerzas políticas e ideológicas de la sociedad', ['🌦️ El clima', '🚢 Los barcos'],
    'De <b>fuerzas políticas e ideológicas</b>.', ['🏛️ El poder y las creencias también mandaban.'], 'comercio'),
  S('e13', 'eco', 'Los créditos estaban poco desarrollados porque la Iglesia…', '⛪ Los consideraba usura', ['⛪ No tenía dinero', '⛪ Los prestaba gratis'],
    'Porque la Iglesia consideraba el préstamo con interés <b>usura</b>.', ['⛪ Mal vistos por motivos religiosos.'], 'comercio'),
  S('e14', 'eco', 'Las actividades crediticias las desempeñó sobre todo la población…', '✡️ Judía', ['⛪ Del clero', '👑 De la nobleza'],
    'Como la Iglesia las condenaba, las hizo la población <b>judía</b>, lo que fomentó la animadversión de los cristianos hacia ella.', ['✡️ A los cristianos se lo prohibía la Iglesia.'], 'comercio'),
  S('e15', 'eco', 'Las autoridades podían imponer restricciones económicas, como…', '🚫 Prohibir el comercio de cereales en épocas de escasez', ['🚫 Prohibir rezar', '🚫 Prohibir viajar'],
    'Por ejemplo, <b>prohibir el comercio de cereales</b> cuando faltaba comida.', ['🚫 Querían asegurar la alimentación de la población.'], 'comercio'),
  S('e16', 'eco', 'Los privilegios económicos más importantes estaban reservados a…', '👑 La nobleza y el clero', ['👨‍🌾 Los campesinos', '🛒 Los comerciantes'],
    'A la <b>nobleza y el clero</b>: cobrar impuestos, estar exentos de pagarlos o tener monopolios.', ['👑 Los dos estamentos privilegiados.'], 'privilegios'),
  S('e17', 'eco', 'El <b>diezmo</b> era…', '⛪ Un impuesto obligatorio: la décima parte de la producción', ['⛪ Una limosna voluntaria', '⛪ Un tipo de moneda'],
    'Un <b>impuesto obligatorio</b>: la <b>décima parte</b> de la producción.', ['⛪ Diez → décima parte.'], 'diezmo'),
  S('e18', 'eco', 'El diezmo lo cobraba y se destinaba al mantenimiento…', '⛪ Del clero (sacerdotes, abadesas, obispos, monjes y monjas)', ['👑 Del rey y su ejército', '🏰 De los nobles'],
    'La <b>Iglesia católica</b> lo cobraba para mantener al <b>clero</b>.', ['⛪ Lo pagaban todas las familias.'], 'diezmo'),
];

/* ---------- GENERADORES (preguntas nuevas cada vez) ---------- */
const ROM = ['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII', 'XIII'];
const siglo = (y) => Math.floor((y - 1) / 100) + 1;
const lineaTiempo = () => '<div class="ladder" aria-hidden="true">' + EVENTOS.map((e) => `<div class="step path"><span>${e.y}</span><em>${e.c}</em></div>`).join('') + '</div>';

function genAnio(nivel) {
  const e = pick(EVENTOS);
  const otros = EVENTOS.filter((x) => x !== e);
  let malos;
  if (nivel === 1) malos = sacar(otros, 2).map((x) => x.y);
  else {
    const cerca = otros.sort((a, b) => Math.abs(a.y - e.y) - Math.abs(b.y - e.y)).slice(0, 4);
    malos = sacar(cerca, 2).map((x) => x.y);
  }
  return {
    id: 'gen:anio', p: 'crono', pil: 'fechas',
    t: `¿En qué año ${e.q}?`,
    ok: String(e.y), no: malos.map(String),
    ex: `${e.c} → <b>${e.y}</b>.`,
    tr: ['🧠 Recuerda la línea del tiempo:' + lineaTiempo(), `🔎 Busca «${e.c}» y fíjate en su año.`],
  };
}

function genOrden(nivel) {
  const sep = nivel === 1 ? 30 : nivel === 2 ? 10 : 1;
  let tres, intentos = 0;
  do { tres = sacar(EVENTOS, 3); intentos++; }
  while (intentos < 60 && tres.some((a, i) => tres.some((b, j) => i < j && Math.abs(a.y - b.y) < sep)));
  const primero = nivel < 3 ? Math.random() < 0.6 : Math.random() < 0.5;
  const ord = tres.slice().sort((a, b) => a.y - b.y);
  const bien = primero ? ord[0] : ord[2];
  const malos = tres.filter((x) => x !== bien);
  return {
    id: 'gen:orden', p: 'crono', pil: 'fechas',
    t: `¿Cuál de estos hechos ocurrió <b>${primero ? 'PRIMERO' : 'el ÚLTIMO'}</b>?`,
    ok: bien.c, no: malos.map((x) => x.c),
    ex: 'Orden: ' + ord.map((x) => `${x.c} (<b>${x.y}</b>)`).join(' → ') + '.',
    tr: ['🧠 Recuerda la línea del tiempo:' + lineaTiempo(), `📏 ${primero ? 'El año más pequeño' : 'El año más grande'} es el ${primero ? 'primero' : 'último'}.`],
  };
}

function genSiglo() {
  const e = pick(EVENTOS.filter((x) => x.y % 100 !== 0)); // en años redondos (800) el truco confunde
  const s = siglo(e.y);
  const malos = sacar([s - 2, s - 1, s + 1, s + 2].filter((x) => x >= 4 && x <= 12), 2);
  return {
    id: 'gen:siglo', p: 'crono', pil: 'siglos',
    t: `¿En qué <b>siglo</b> ${e.q}? <span class="small">(año ${e.y})</span>`,
    ok: 'Siglo ' + ROM[s], no: malos.map((x) => 'Siglo ' + ROM[x]),
    ex: `${e.y}: quitas las dos últimas cifras (${Math.floor(e.y / 100)}) y sumas 1 → <b>${s}</b> → siglo <b>${ROM[s]}</b>.`,
    tr: [`✂️ Mira el año ${e.y} y quita las dos últimas cifras: te quedas con <b>${Math.floor(e.y / 100)}</b>.`, '➕ Súmale 1.', '🔤 Pásalo a romanos: IV=4, V=5, VI=6, VII=7, VIII=8, IX=9, X=10.'],
  };
}

function genQuien() {
  const p = pick(PERSONAS);
  const otras = PERSONAS.filter((x) => x !== p);
  const alReves = Math.random() < 0.5;
  if (!alReves) {
    return {
      id: 'gen:quien', p: 'gente', pil: 'personas',
      t: `¿Quién ${p.d}?`,
      ok: p.n, no: sacar(otras, 2).map((x) => x.n),
      ex: `<b>${p.n}</b> ${p.d}.`,
      tr: [`💡 Pista: ${p.h}`],
    };
  }
  return {
    id: 'gen:quien', p: 'gente', pil: 'personas',
    t: `¿Qué hizo (o qué fue) <b>${p.n}</b>?`,
    ok: mayus(p.d), no: sacar(otras, 2).map((x) => mayus(x.d)),
    ex: `<b>${p.n}</b> ${p.d}.`,
    tr: [`💡 Pista: ${p.h}`],
  };
}

function distractoresTermino(t, n = 2) {
  const mismos = TERMINOS.filter((x) => x.g === t.g && x !== t);
  const resto = TERMINOS.filter((x) => x.g !== t.g);
  return [...sacar(mismos, n), ...sacar(resto, n)].slice(0, n);
}

function genDefinicion() {
  const t = pick(TERMINOS);
  const malos = distractoresTermino(t);
  return {
    id: 'gen:def', p: 'pal', pil: 'palabras',
    t: `¿Qué significa <b>«${t.t}»</b>?`,
    ok: t.d, no: malos.map((x) => x.d),
    ex: `<b>${t.t}</b>: ${t.d.charAt(0).toLowerCase() + t.d.slice(1)}.`,
    tr: [`📚 Piensa en dónde salía «${t.t}» en el libro (${ZONA[t.g]}).`],
  };
}

function genTermino() {
  const t = pick(TERMINOS);
  const malos = distractoresTermino(t);
  return {
    id: 'gen:term', p: 'pal', pil: 'palabras',
    t: `¿Qué palabra designa ${t.q}?`,
    ok: t.t, no: malos.map((x) => x.t),
    ex: `<b>${t.t}</b>: ${t.d.charAt(0).toLowerCase() + t.d.slice(1)}.`,
    tr: [`📚 Está en el apartado de ${ZONA[t.g]}.`],
  };
}

const GENERADORES = {
  germ: [], carol: [], feud: [], soc: [], eco: [],
  crono: [genAnio, genOrden, genSiglo],
  gente: [genQuien],
  pal: [genDefinicion, genTermino],
};

if (typeof module !== 'undefined') module.exports = { PLANETAS, FIJAS, GENERADORES, PIL, EVENTOS, PERSONAS, TERMINOS };
