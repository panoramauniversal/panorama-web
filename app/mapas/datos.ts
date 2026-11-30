// Mapas del mes. Cada año tiene su mapa del mundo; cada mes marca un tema.
// centro = [longitud, latitud] adonde se acerca el mapa; zoom = cuánto (1 = mundo entero).
// puntos = lugares marcados; ruta = línea opcional entre puntos (en orden).

export type Punto = { nombre: string; coord: [number, number]; detalle?: string; menor?: boolean };

export type MapaDelMes = {
  anio: number;
  mes: number; // 1 a 12
  titulo: string;
  bajada: string;
  region: string;
  centro: [number, number];
  zoom: number;
  marcador?: [number, number]; // dónde va el punto en el mapa del mundo (si no, en el centro)
  puntos: Punto[];
  ruta?: boolean;
  datos: { valor: string; texto: string }[];
  imagen?: string; // placa del mes en public/mapas/ (se pone sola si existe 2026-MM.webp)
  texto?: string[]; // copy del posteo, un párrafo por elemento
  fuente?: string; // crédito de la cartografía, si el posteo lo indica
  autores: string[];
  instagram?: string; // posteo con el carrusel completo
};

export const MESES = [
  "Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio",
  "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre",
];

export const mapas: MapaDelMes[] = [
  {
    anio: 2026,
    mes: 1,
    titulo: "Groenlandia: el nuevo eje de la disputa geopolítica en el Ártico",
    bajada:
      "Un territorio clave en la reconfiguración del Ártico, donde convergen los intereses de Estados Unidos, China, Rusia y la Unión Europea.",
    texto: [
      "Este mes se pone el foco en Groenlandia, un territorio clave en la reconfiguración geopolítica del Ártico, donde convergen intereses estratégicos de Estados Unidos, China, Rusia y la UE, en un contexto de deshielo acelerado, competencia por recursos naturales y control de nuevas rutas marítimas.",
      "Groenlandia, región autónoma dentro de Dinamarca, ocupa una posición geográfica central entre América del Norte y Europa, lo que la convierte en un punto estratégico para la seguridad transatlántica, la proyección militar en el Ártico y la vigilancia de rutas emergentes entre Asia, Europa y Norteamérica.",
      "En este escenario, EE.UU. emerge como el actor más activo, al considerar a la isla una pieza central para su seguridad nacional y su proyección estratégica en el hemisferio norte. La presencia de la base aérea Thule refuerza su valor dentro de la arquitectura de defensa occidental, y Washington ha manifestado en los últimos años un interés creciente en profundizar su influencia política, económica y militar sobre la isla.",
      "El interés internacional también está vinculado al potencial acceso a minerales críticos, hidrocarburos y tierras raras, esenciales para la transición energética y la competencia tecnológica global. En particular, EE.UU. busca asegurar estos recursos para reducir su dependencia de cadenas de suministro dominadas por China, al tiempo que refuerza su posición frente a Rusia en el Alto Norte.",
      "Este escenario ha generado tensiones e intensificado los debates internos sobre autonomía, independencia y alineamiento estratégico, en una sociedad que enfrenta el dilema entre aprovechar su valor geopolítico, preservar su soberanía política y proteger su entorno ambiental.",
      "Groenlandia se consolida como uno de los nuevos tableros centrales de la competencia entre grandes potencias, donde el cambio climático, la seguridad internacional y la economía estratégica convergen en una disputa que trasciende lo regional y reconfigura el equilibrio global.",
    ],
    region: "América del Norte",
    centro: [-40, 68],
    zoom: 3,
    puntos: [
      { nombre: "Groenlandia", coord: [-42, 72], detalle: "Región autónoma de Dinamarca" },
      { nombre: "Base aérea Thule", coord: [-68.7, 76.5], detalle: "Estados Unidos" },
    ],
    datos: [],
    autores: ["Stefano Boubeta"],
  },
  {
    anio: 2026,
    mes: 2,
    titulo: "Ucrania: cuatro años de guerra y un frente que se redefine",
    bajada:
      "A cuatro años de la invasión a gran escala, la guerra entró en una etapa de desgaste prolongado, con un frente dinámico y una creciente dimensión internacional.",
    texto: [
      "Este mes se pone el foco en la guerra entre Rusia y Ucrania, a cuatro años del inicio de la invasión a gran escala en febrero de 2022. El conflicto continúa activo y ha entrado en una etapa de desgaste prolongado, con una línea de frente dinámica y una creciente dimensión internacional.",
      "En el terreno, el este y el sur del país siguen siendo los principales escenarios de combate. En los últimos días, Ucrania logró recuperar algunos territorios en sectores estratégicos, en lo que representa uno de los avances más relevantes de los últimos meses, aunque Rusia mantiene la presión con ataques aéreos, drones y bombardeos sobre infraestructura energética y logística.",
      "En paralelo, el plano diplomático gana peso: las discusiones sobre eventuales negociaciones, garantías de seguridad y continuidad del apoyo occidental marcan el pulso del conflicto. La asistencia militar de Europa y Estados Unidos sigue siendo clave para Kiev, mientras Moscú apuesta a sostener el desgaste a largo plazo.",
      "Cuatro años después, la guerra en Ucrania no solo redefine el equilibrio militar en Europa del Este, sino que también sigue impactando en la arquitectura de seguridad continental y en la competencia estratégica entre Rusia y Occidente.",
    ],
    fuente: "cartografía del Institute for the Study of War (ISW) y Critical Threats",
    region: "Europa",
    centro: [33, 48],
    zoom: 4,
    marcador: [34, 48.5],
    puntos: [
      { nombre: "Kiev", coord: [30.5, 50.45] },
      { nombre: "Járkov", coord: [36.23, 49.99] },
      { nombre: "Donetsk", coord: [37.8, 48.0], detalle: "Frente oriental" },
      { nombre: "Crimea", coord: [34.1, 44.95], detalle: "Bajo control ruso desde 2014" },
    ],
    datos: [],
    autores: ["Stefano Boubeta"],
  },
  {
    anio: 2026,
    mes: 3,
    titulo: "Estrecho de Ormuz: el chokepoint energético del mundo",
    bajada:
      "Entre Irán y Omán, conecta el golfo Pérsico con el resto del mundo y es un eje crítico para la seguridad energética global.",
    texto: [
      "Este mes se pone foco en el Estrecho de Ormuz, uno de los puntos más estratégicos del sistema internacional, por donde transita más de un cuarto del comercio mundial de petróleo por mar. Ubicado entre Irán y Omán, conecta el Golfo Pérsico con el resto del mundo, convirtiéndose en un eje crítico para la seguridad energética global.",
      "En las últimas semanas, el estrecho volvió al centro de la escena tras la escalada entre Estados Unidos, Israel e Irán, lo que reavivó temores sobre un posible bloqueo o interrupción del tránsito marítimo. Teherán ha reiterado en múltiples ocasiones su capacidad para cerrar el paso en caso de conflicto, mientras que Washington mantiene una fuerte presencia naval para garantizar la libre circulación.",
      "El área también es escenario de incidentes recurrentes: ataques a buques, incautaciones y despliegues militares que reflejan la fragilidad del equilibrio regional. A esto se suma la dependencia de países asiáticos y europeos del petróleo que atraviesa esta ruta, lo que amplifica cualquier impacto en los mercados internacionales.",
      "El Estrecho de Ormuz no es solo un paso marítimo, sino un verdadero “cuello de botella” geopolítico: cualquier interrupción puede disparar los precios del petróleo, afectar cadenas de suministro globales y escalar rápidamente en un conflicto de alcance internacional.",
    ],
    region: "Medio Oriente",
    centro: [55, 26],
    zoom: 5,
    puntos: [{ nombre: "Estrecho de Ormuz", coord: [56.3, 26.6] }],
    fuente: "cifras de la EIA y la AIE",
    datos: [
      { valor: "20 M", texto: "de barriles de petróleo por día (2024–2025)" },
      { valor: "20%", texto: "del consumo mundial de petróleo" },
      { valor: "25%", texto: "del comercio de petróleo por mar (y un 34% del crudo)" },
    ],
    autores: ["Stefano Boubeta"],
  },
  {
    anio: 2026,
    mes: 4,
    titulo: "Estrecho de Taiwán: el epicentro de la disputa entre grandes potencias",
    bajada:
      "Una franja marítima que separa a Taiwán de China continental y se convirtió en un eje central de la competencia entre Estados Unidos y China en Asia-Pacífico.",
    texto: [
      "Este mes se pone el foco en el Estrecho de Taiwán, uno de los puntos más sensibles y estratégicos del sistema internacional actual. Esta franja marítima de aproximadamente 180 kilómetros separa a Taiwán de China continental, pero su relevancia excede lo geográfico: se ha convertido en un eje central de la competencia entre Estados Unidos y China por el equilibrio de poder en Asia-Pacífico.",
      "Para Beijing, Taiwán es una provincia separatista cuya reunificación considera irrenunciable, incluso por la fuerza si fuera necesario. Para Washington, en cambio, la estabilidad del estrecho resulta clave para la seguridad regional, la credibilidad de sus alianzas asiáticas y la contención estratégica de China. Esta tensión se refleja en ejercicios militares chinos, patrullajes navales, ventas de armas estadounidenses a Taiwán y crecientes maniobras de disuasión en la zona.",
      "El estrecho también posee una dimensión económica crítica: por allí circula una parte sustancial del comercio marítimo global, y Taiwán alberga a TSMC, líder mundial en semiconductores avanzados, esenciales para industrias que van desde inteligencia artificial hasta defensa. Cualquier crisis en la zona tendría impacto inmediato sobre cadenas de suministro, mercados financieros y estabilidad tecnológica global.",
      "El Estrecho de Taiwán no es solo una frontera marítima; es uno de los principales puntos de fricción del siglo XXI, donde convergen soberanía, tecnología, seguridad internacional y la disputa estructural entre Estados Unidos y China por el orden global.",
    ],
    region: "Asia",
    centro: [119, 22],
    zoom: 6,
    puntos: [
      { nombre: "Taiwán", coord: [121, 23.7] },
      { nombre: "Mar de China Meridional", coord: [114, 13] },
    ],
    datos: [
      { valor: "130 km", texto: "de ancho en su punto más angosto" },
      { valor: "+50.000", texto: "buques por año" },
      { valor: "60%", texto: "de las importaciones energéticas de China pasan por la zona" },
    ],
    autores: ["Stefano Boubeta"],
  },
  {
    anio: 2026,
    mes: 5,
    titulo: "Alerta global por hantavirus",
    bajada:
      "La OMS sigue un brote multinacional vinculado al crucero MV Hondius, que salió de Ushuaia y llevó casos hasta Europa.",
    region: "Global",
    centro: [-38, -6],
    zoom: 1.5,
    marcador: [-23.5, 14.9],
    ruta: true,
    puntos: [
      { nombre: "Ushuaia", coord: [-68.3, -54.8], detalle: "Salida del crucero" },
      { nombre: "Cabo Verde", coord: [-23.5, 14.9], detalle: "Escala en el Atlántico" },
      { nombre: "España", coord: [-3.7, 40.4], detalle: "Nuevos casos a fin de mayo" },
    ],
    autores: ["Lourdes Torres"],
    datos: [
      { valor: "13–17", texto: "casos confirmados vinculados al brote" },
      { valor: "3", texto: "fallecidos confirmados" },
      { valor: "+600", texto: "contactos monitoreados en unos 30 países" },
    ],
  },
  {
    anio: 2026,
    mes: 6,
    titulo: "Geografía del Mundial 2026",
    bajada:
      "Tres países y un solo torneo: Canadá, Estados Unidos y México organizan la Copa del Mundo más grande de la historia.",
    region: "América del Norte",
    centro: [-98, 38],
    zoom: 2.6,
    puntos: [
      { nombre: "Ciudad de México", coord: [-99.1, 19.4], detalle: "Estadio Azteca" },
      { nombre: "Los Ángeles", coord: [-118.2, 34.0] },
      { nombre: "Dallas", coord: [-96.8, 32.8] },
      { nombre: "Nueva York", coord: [-74.0, 40.7] },
      { nombre: "Toronto", coord: [-79.4, 43.7] },
      { nombre: "Vancouver", coord: [-123.1, 49.3] },
    ],
    datos: [
      { valor: "48", texto: "selecciones, por primera vez" },
      { valor: "104", texto: "partidos en 39 días" },
      { valor: "16", texto: "ciudades sede: 11 en Estados Unidos, 3 en México y 2 en Canadá" },
      { valor: "+5 M", texto: "de visitantes internacionales esperados" },
    ],
    autores: ["Lourdes Torres"],
  },
  {
    anio: 2026,
    mes: 7,
    titulo: "Giro a la derecha en América Latina",
    bajada:
      "12 de los 20 países de América Latina están gobernados por administraciones de derecha.",
    region: "América del Sur",
    centro: [-72, -12],
    zoom: 2.3,
    puntos: [{ nombre: "América Latina", coord: [-62, -12] }],
    autores: ["Agostina Granero Vocos", "Joaquín Campoy"],
    datos: [{ valor: "12 de 20", texto: "países con gobiernos de derecha" }],
  },
  {
    anio: 2026,
    mes: 8,
    titulo: "Agosto sísmico",
    bajada: "Dónde y cuánto tembló la tierra: los movimientos sísmicos más fuertes del mes.",
    region: "Global",
    centro: [20, 0],
    zoom: 1,
    marcador: [121.0, -8.6],
    puntos: [
      { nombre: "Colombia", coord: [-76.6, 4.9], detalle: "7,4 · 10/8 · 331 muertos" },
      { nombre: "Indonesia", coord: [121.0, -8.6], detalle: "7,7 · 14/8 · 111 muertos" },
      { nombre: "Perú", coord: [-74.2, -13.2], detalle: "7,2 · 20/8 · 3 heridos" },
      { nombre: "México", coord: [-92.2, 14.7], detalle: "Réplicas en Chiapas" },
    ],
    autores: ["Lourdes Torres", "Iara Bornaz", "Santiago Provensale", "Joaquín Campoy"],
    datos: [
      { valor: "7,7", texto: "el más fuerte, en la isla de Flores (Indonesia)" },
      { valor: "331", texto: "muertos en Colombia" },
      { valor: "+35.000", texto: "viviendas destruidas en Colombia" },
    ],
  },
  {
    anio: 2026,
    mes: 9,
    titulo: "Una ruta marítima estratégica",
    bajada:
      "El estrecho de Bab el-Mandeb une el mar Rojo con el golfo de Adén, entre Yemen y el Cuerno de África.",
    region: "Medio Oriente",
    centro: [43, 16],
    zoom: 5,
    puntos: [
      { nombre: "Bab el-Mandeb", coord: [43.4, 12.6], detalle: "Estrecho" },
      { nombre: "Saná", coord: [44.2, 15.4] },
    ],
    autores: ["Lourdes Torres", "Iara Bornaz"],
    datos: [
      { valor: "30%", texto: "de los contenedores del comercio marítimo mundial" },
      { valor: "12%", texto: "del petróleo" },
      { valor: "8%", texto: "del gas natural licuado" },
    ],
  },
  {
    anio: 2026,
    mes: 10,
    titulo: "Protestas estudiantiles en Europa: un continente, múltiples reclamos",
    bajada:
      "Estudiantes y docentes salieron a la calle en buena parte de Europa por el financiamiento de la educación pública y el futuro de los jóvenes.",
    region: "Europa",
    centro: [9, 47],
    zoom: 4.4,
    marcador: [1, 46.5],
    puntos: [
      { nombre: "Francia", coord: [2.35, 48.86], detalle: "Plan de 4.000 M€" },
      { nombre: "Bélgica", coord: [4.35, 50.85] },
      { nombre: "Italia", coord: [12.5, 41.9] },
      { nombre: "Albania", coord: [19.8, 41.3] },
      { nombre: "Grecia", coord: [23.7, 37.98] },
      { nombre: "Alemania", coord: [13.4, 52.5], detalle: "Marchas en 23 ciudades" },
      { nombre: "España", coord: [-3.7, 40.4], detalle: "Huelga docente en Madrid" },
      { nombre: "Serbia", coord: [20.46, 44.8], detalle: "La lista estudiantil ganó las elecciones" },
      { nombre: "Londres", coord: [-0.13, 51.5], menor: true },
      { nombre: "Dublín", coord: [-6.26, 53.35], menor: true },
      { nombre: "Edimburgo", coord: [-3.19, 55.95], menor: true },
      { nombre: "Viena", coord: [16.37, 48.21], menor: true },
      { nombre: "Lisboa", coord: [-9.14, 38.72], menor: true },
    ],
    texto: [
      "Durante el mes de octubre, Europa fue escenario de múltiples manifestaciones que pusieron de relieve tensiones económicas, sociales y políticas que trascienden las fronteras nacionales. Si bien los reclamos variaron según el contexto de cada país, una preocupación atravesó buena parte de las movilizaciones: el financiamiento de la educación pública y las perspectivas de futuro de la juventud.",
      "Los estudiantes y jóvenes fueron los principales protagonistas, acompañados por docentes, sindicatos y otros colectivos sociales. Sin embargo, estas movilizaciones no responden a un movimiento coordinado a escala continental, sino a demandas que, pese a sus particularidades nacionales, presentan puntos en común.",
      "Su coincidencia temporal tampoco es casual. Con el fin del verano y el inicio de un nuevo ciclo lectivo, el regreso a las aulas reactivó las redes de organización estudiantil y volvió a poner en primer plano problemas estructurales del sistema educativo, vinculados con su precariedad y la insuficiencia de financiamiento. A su vez, las movilizaciones en un país pueden generar efectos de contagio en otros, amplificando los reclamos más allá de las fronteras nacionales.",
    ],
    datos: [
      { valor: "8", texto: "países con protestas por la educación" },
      { valor: "4.000 M€", texto: "anunció Francia para reformar las secundarias" },
      { valor: "733 M€", texto: "de inversión educativa anunciada en Grecia" },
    ],
    autores: ["Lourdes Torres", "Joaquín Campoy"],
  },
];
