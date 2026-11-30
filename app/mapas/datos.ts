// Mapas del mes. Cada año tiene su mapa del mundo; cada mes marca un tema.
// centro = [longitud, latitud] adonde se acerca el mapa; zoom = cuánto (1 = mundo entero).
// puntos = lugares marcados; ruta = línea opcional entre puntos (en orden).

export type Punto = { nombre: string; coord: [number, number]; detalle?: string };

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
    titulo: "A cuatro años de la guerra en Ucrania",
    bajada: "Cómo está el frente: los avances rusos y las contraofensivas ucranianas, del norte al mar Negro.",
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
    titulo: "El estrecho de Ormuz",
    bajada: "El paso que une el golfo Pérsico con el golfo de Omán, entre Irán y la península arábiga.",
    region: "Medio Oriente",
    centro: [55, 26],
    zoom: 5,
    puntos: [{ nombre: "Estrecho de Ormuz", coord: [56.3, 26.6] }],
    datos: [
      { valor: "20%", texto: "del petróleo mundial" },
      { valor: "35%", texto: "del petróleo que se comercia por mar" },
      { valor: "20 M", texto: "de barriles por día" },
    ],
    autores: ["Stefano Boubeta"],
  },
  {
    anio: 2026,
    mes: 4,
    titulo: "El estrecho de Taiwán",
    bajada: "Una ruta clave entre el Pacífico occidental y el resto del mundo, en una zona de alta sensibilidad geopolítica y presencia militar.",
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
    titulo: "Protestas estudiantiles en Europa",
    bajada:
      "Estudiantes y docentes salieron a la calle en buena parte de Europa por el financiamiento de la educación pública y el futuro de los jóvenes.",
    region: "Europa",
    centro: [12, 47],
    zoom: 4,
    marcador: [1, 46.5],
    puntos: [
      { nombre: "Francia", coord: [2.35, 48.86], detalle: "Paquete de 4.000 M€ para secundarias" },
      { nombre: "Bélgica", coord: [4.35, 50.85] },
      { nombre: "Italia", coord: [12.5, 41.9] },
      { nombre: "Albania", coord: [19.8, 41.3] },
      { nombre: "Grecia", coord: [23.7, 37.98] },
      { nombre: "Alemania", coord: [13.4, 52.5], detalle: "Marchas en 23 ciudades" },
      { nombre: "España", coord: [-3.7, 40.4], detalle: "Huelga docente en Madrid" },
      { nombre: "Serbia", coord: [20.46, 44.8], detalle: "La lista estudiantil ganó las elecciones" },
    ],
    datos: [
      { valor: "8", texto: "países con protestas por la educación" },
      { valor: "4.000 M€", texto: "anunció Francia para reformar las secundarias" },
      { valor: "733 M€", texto: "de inversión educativa anunciada en Grecia" },
    ],
    autores: ["Lourdes Torres", "Joaquín Campoy"],
  },
];
