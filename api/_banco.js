'use strict';
/* =========================================================
   Banco de preguntas de DESARROLLO (las corrige la IA).
   Vive en el servidor: así las respuestas modelo y los criterios
   no viajan en el código de la web hasta que se corrige.
   Cada pregunta: id, tema, enunciado, puntos, modelo, criterios[{t, p}]
   · la suma de los puntos de los criterios debe dar `puntos` (lo comprueba tests/api.test.js)
   · p se escribe en múltiplos de 0,05
   ========================================================= */
const C = (t, p) => ({ t, p });

const HISTORIA = [
  { id: 'd1', tema: 'El islam', puntos: 1,
    enunciado: 'Explica qué son el Corán y la sunna.',
    modelo: 'El Corán es el libro sagrado del islam: recoge la palabra de Alá revelada a Mahoma. La sunna, que significa «estilo de vida», recoge las enseñanzas y los dichos de Mahoma y de algunos de sus discípulos.',
    criterios: [C('Dice que el Corán es el libro sagrado y contiene la palabra de Alá revelada a Mahoma', 0.5),
                C('Dice que la sunna recoge enseñanzas y dichos de Mahoma (y de algunos discípulos) / su estilo de vida', 0.5)] },
  { id: 'd2', tema: 'El islam', puntos: 1.5,
    enunciado: 'Nombra los cinco pilares del islam y explica en qué consiste cada uno.',
    modelo: 'Profesión de fe: hay un único Dios, Alá, y Mahoma es su profeta. Oración: cinco veces al día, hacia La Meca. Azaque: limosna o impuesto anual para ayudar a los más necesitados. Ayuno: no comer durante las horas de sol en el mes de Ramadán. Peregrinación: viajar a La Meca al menos una vez en la vida, si se puede.',
    criterios: [C('Profesión de fe: un solo Dios (Alá) y Mahoma es su profeta', 0.3),
                C('Oración: cinco veces al día (mirando hacia La Meca)', 0.3),
                C('Azaque: limosna o impuesto para ayudar a los necesitados', 0.3),
                C('Ayuno: no comer durante las horas de sol en el mes de Ramadán', 0.3),
                C('Peregrinación a La Meca al menos una vez en la vida', 0.3)] },
  { id: 'd3', tema: 'La expansión del islam', puntos: 1.5,
    enunciado: 'Explica qué fue el califato ortodoxo: cuándo fue, cómo se elegía a los califas y qué territorios conquistaron.',
    modelo: 'El califato ortodoxo fue el primero (632-661). Empezó con la muerte de Mahoma y el primer califa, Abu-Bakr. Los califas, líderes de los creyentes con poder político y religioso, se elegían entre los familiares y seguidores más cercanos de Mahoma. Conquistaron Mesopotamia, Siria, Persia y Egipto en una expansión muy rápida.',
    criterios: [C('Fechas aproximadas: de 632 (muerte de Mahoma) a 661', 0.4),
                C('Los califas se elegían entre familiares y seguidores cercanos de Mahoma (el primero fue Abu-Bakr)', 0.4),
                C('Explica que el califa era el líder de los creyentes con poder político y religioso', 0.3),
                C('Territorios: Mesopotamia, Siria, Persia y Egipto (vale con la mayoría)', 0.4)] },
  { id: 'd4', tema: 'La expansión del islam', puntos: 1,
    enunciado: '¿Qué fue la fitna y qué consecuencia tuvo para el islam?',
    modelo: 'La fitna o «gran discordia» fue una guerra civil dentro del islam que estalló tras el asesinato del califa Otmán. Como consecuencia el islam se dividió en dos corrientes: los suníes (seguidores de la sunna, la tradición) y los chiitas, que creen que el califa debe ser descendiente de Alí.',
    criterios: [C('Fue una guerra civil / «gran discordia» entre musulmanes (tras el asesinato de Otmán)', 0.4),
                C('Consecuencia: el islam se dividió en suníes y chiitas', 0.4),
                C('Diferencia: los chiitas piensan que el califa debe descender de Alí; los suníes siguen la sunna', 0.2)] },
  { id: 'd5', tema: 'Los omeyas', puntos: 1.5,
    enunciado: 'Describe el califato omeya: capital, fechas, quién lo fundó y sus características.',
    modelo: 'El califato omeya (661-750) lo fundó Moawiya, gobernador de Siria, y su capital fue Damasco. El cargo de califa pasó a ser hereditario dentro de la familia. El árabe se convirtió en lengua oficial y se acuñó moneda propia (el dinar, de oro). El imperio llegó desde Hispania y el norte de África hasta el valle del Indo, dividido en provincias (valiatos) gobernadas por un valí.',
    criterios: [C('Capital en Damasco', 0.3),
                C('Fechas aproximadas (661-750) y/o fundador Moawiya', 0.3),
                C('El califato pasó a ser hereditario (de padres a hijos)', 0.3),
                C('Al menos una característica: el árabe lengua oficial, moneda propia (dinar) o provincias gobernadas por un valí', 0.3),
                C('Extensión: desde Hispania / norte de África hasta el valle del Indo', 0.3)] },
  { id: 'd6', tema: 'Los abasíes', puntos: 1.5,
    enunciado: 'Explica por qué cayeron los omeyas y qué cambió con los abasíes.',
    modelo: 'Muchos musulmanes, sobre todo los mawali (musulmanes no árabes), estaban descontentos con los omeyas y apoyaron a los abasíes. En 750 Abu-l-Abbás al-Saffah derrocó a los omeyas y casi toda su familia fue asesinada. Los abasíes llevaron la capital a Bagdad, desapareció la diferencia entre árabes y no árabes y los persas ganaron mucho peso en la administración. Bagdad se convirtió en una ciudad rica y culta, con la Casa de la Sabiduría.',
    criterios: [C('Causa de la caída: descontento de muchos musulmanes, sobre todo los mawali (no árabes)', 0.4),
                C('Los abasíes derrocaron a los omeyas hacia el año 750 (casi toda la familia omeya fue asesinada)', 0.3),
                C('La capital pasó a Bagdad', 0.3),
                C('Al menos un cambio: desaparece la diferencia árabes / no árabes, influencia persa, Casa de la Sabiduría o esplendor cultural de Bagdad', 0.5)] },
  { id: 'd7', tema: 'La sociedad islámica', puntos: 1.5,
    enunciado: 'Explica cómo era la sociedad islámica y nombra los grupos sociales, de arriba abajo.',
    modelo: 'En lo más alto estaba la jassa, la pequeña aristocracia árabe y siria, dueña de grandes tierras. Debajo estaba la mayoría de la población: los mawali (musulmanes no árabes) y los dimmi o «gentes del libro» (cristianos y judíos), que podían practicar su religión pero pagaban impuestos (jarach y yizya) y tenían menos derechos. Trabajaban en el campo, la ganadería, el comercio y la artesanía. En la base estaban las personas esclavizadas.',
    criterios: [C('Arriba: la jassa, aristocracia árabe/siria con grandes tierras', 0.4),
                C('Mawali: musulmanes no árabes', 0.25),
                C('Dimmi: cristianos y judíos, que pagaban impuestos (jarach y yizya) y conservaban su religión', 0.35),
                C('En la base: las personas esclavizadas', 0.25),
                C('Orden jerárquico correcto (jassa, luego mawali/dimmi, y los esclavos abajo)', 0.25)] },
  { id: 'd8', tema: 'La conquista de Hispania', puntos: 1.5,
    enunciado: 'Cuenta cómo fue la conquista musulmana de la península ibérica en el año 711.',
    modelo: 'En 711 Tariq, gobernador de Tánger, desembarcó en Gibraltar con un ejército de bereberes del norte de África. El reino visigodo estaba dividido por una guerra civil (Rodrigo contra Agila II) y Tariq derrotó al rey Rodrigo. Musa ibn Nusayr, valí del norte de África, lo reforzó con más tropas. Como tenían pocos soldados, hicieron pactos de rendición, como el de Teodomiro (713), que respetaban los bienes y las creencias a cambio de la sumisión.',
    criterios: [C('Tariq desembarca en Gibraltar en 711 con un ejército (de bereberes) del norte de África', 0.4),
                C('Los visigodos estaban divididos (guerra civil) y Tariq derrota al rey Rodrigo', 0.4),
                C('Musa ibn Nusayr refuerza a Tariq con más tropas', 0.3),
                C('Pactos de rendición (como el de Teodomiro) que respetaban bienes y creencias', 0.4)] },
  { id: 'd9', tema: 'Al-Ándalus', puntos: 2,
    enunciado: 'Explica las etapas políticas de al-Ándalus, desde la conquista hasta 1031, con sus fechas.',
    modelo: 'Tras la conquista, al-Ándalus fue un valiato (provincia) del califato omeya. En 756 Abderramán I, que escapó de la matanza de los omeyas, proclamó el emirato independiente de Córdoba. En 912 Abderramán III se proclamó califa y al-Ándalus alcanzó su mayor esplendor; Almanzor gobernó de hecho con Hisham II. En 1031 desapareció el califato de Córdoba y lo sustituyeron las taifas, reinos musulmanes independientes.',
    criterios: [C('Primera etapa: valiato (provincia) del califato omeya', 0.4),
                C('756: Abderramán I proclama el emirato independiente de Córdoba', 0.5),
                C('912: Abderramán III se proclama califa; mayor esplendor político y cultural', 0.5),
                C('1031: desaparece el califato y aparecen las taifas (reinos independientes)', 0.4),
                C('Menciona a Almanzor (caudillo militar que gobernó con Hisham II) o la crisis final del califato', 0.2)] },
  { id: 'd10', tema: 'La convivencia en al-Ándalus', puntos: 1.5,
    enunciado: 'Explica quiénes eran los muladíes, los mozárabes y los bereberes, y por qué hubo conflictos en al-Ándalus.',
    modelo: 'Los muladíes eran hispanovisigodos convertidos al islam; los mozárabes, cristianos que mantuvieron su religión pero asimilaron la cultura árabe; los bereberes, población del norte de África que formaba la mayoría del ejército de Tariq. Hubo enfrentamientos entre árabes y bereberes por el reparto desigual de tierras y botín, y rebeliones de muladíes humildes que, aunque se habían convertido, seguían pagando impuestos (como Ibn Jafsún).',
    criterios: [C('Muladíes: hispanovisigodos convertidos al islam', 0.3),
                C('Mozárabes: cristianos que adoptaron la cultura árabe', 0.3),
                C('Bereberes: población del norte de África (la mayoría del ejército de Tariq)', 0.3),
                C('Conflicto árabes-bereberes por tierras y botín', 0.3),
                C('Conflicto muladíes: seguían pagando impuestos aunque se convirtieron (rebelión de Ibn Jafsún)', 0.3)] },
  { id: 'd11', tema: 'Economía y ciudades', puntos: 1.5,
    enunciado: 'Describe la economía y las ciudades de al-Ándalus en la época del califato de Córdoba.',
    modelo: 'El esplendor se basó en el comercio a larga distancia, un buen sistema de impuestos, la artesanía (seda, cuero y cerámica) y la agricultura de regadío en las vegas y huertas. Córdoba (Kurduba) fue la capital y llegó a tener más de 200 000 habitantes, la mayor ciudad de Europa occidental. En las ciudades había zocos (mercados) y medinas con talleres artesanales. Se usaban el dinar y el dirham como monedas.',
    criterios: [C('Bases de la economía: comercio, impuestos, artesanía y/o regadío (al menos dos)', 0.4),
                C('Córdoba (Kurduba) como capital y gran ciudad (más de 200 000 habitantes)', 0.3),
                C('Zocos (mercados) y/o medinas con talleres', 0.3),
                C('Artesanía: seda, cuero o cerámica', 0.25),
                C('Agricultura de regadío en vegas y huertas, o monedas dinar/dirham', 0.25)] },
  { id: 'd12', tema: 'Economía y ciudades', puntos: 1,
    enunciado: '¿Qué fue Medina Azahara y para qué sirvió?',
    modelo: 'Medina Azahara fue una ciudad palaciega a las afueras de Córdoba, mandada construir por Abderramán III. Sirvió como residencia y corte del califa y como sede de las dependencias administrativas del Gobierno.',
    criterios: [C('Ciudad palaciega a las afueras de Córdoba', 0.4),
                C('La mandó construir Abderramán III (el primer califa de Córdoba)', 0.3),
                C('Sirvió de residencia, corte y sede del gobierno / administración del califa', 0.3)] },
];

const MATERIAS = {
  historia: { titulo: 'Historia · Tema 3', preguntas: HISTORIA },
};

const publicas = (materia) => (MATERIAS[materia] ? MATERIAS[materia].preguntas.map(({ id, tema, enunciado, puntos }) => ({ id, tema, enunciado, puntos })) : null);
const buscar = (materia, id) => (MATERIAS[materia] ? MATERIAS[materia].preguntas.find((q) => q.id === id) || null : null);

module.exports = { MATERIAS, publicas, buscar };
