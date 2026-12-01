// Mapas del mes. Cada año tiene su mapa del mundo; cada mes marca un tema.
// centro = [longitud, latitud] adonde se acerca el mapa; zoom = cuánto (1 = mundo entero).
// puntos = lugares marcados; ruta = línea opcional entre puntos (en orden).

export type Punto = {
  nombre: string;
  coord: [number, number];
  detalle?: string;
  menor?: boolean; // punto chico, sin detalle
  posicion?: "izquierda" | "arriba" | "abajo" | "izquierda-arriba" | "izquierda-abajo"; // dónde va el nombre (por defecto, a la derecha)
};

// Países pintados en el acercamiento (nombres en inglés, como en world-atlas).
export type GrupoPaises = { etiqueta: string; color: string; paises: string[] };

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
  grupos?: GrupoPaises[];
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
    grupos: [
      { etiqueta: "Groenlandia (Dinamarca)", color: "#b5543a", paises: ["Greenland"] },
    ],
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
    grupos: [
      { etiqueta: "Ucrania", color: "#d9a441", paises: ["Ukraine"] },
      { etiqueta: "Rusia", color: "#b8352b", paises: ["Russia"] },
    ],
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
    grupos: [
      { etiqueta: "Irán", color: "#b8352b", paises: ["Iran"] },
      { etiqueta: "Península arábiga sobre el estrecho", color: "#d9a441", paises: ["Oman", "United Arab Emirates"] },
    ],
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
    grupos: [
      { etiqueta: "China", color: "#b8352b", paises: ["China"] },
      { etiqueta: "Taiwán", color: "#d9a441", paises: ["Taiwan"] },
    ],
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
    titulo: "Hantavirus en alerta global",
    bajada:
      "La OMS sigue un brote multinacional vinculado al crucero MV Hondius, que salió de Ushuaia y llevó casos hasta Europa.",
    region: "Global",
    centro: [-38, -6],
    zoom: 1.5,
    marcador: [-23.5, 14.9],
    ruta: true,
    grupos: [
      { etiqueta: "Países con casos vinculados o monitoreo activo", color: "#b5543a", paises: ["Argentina", "United States of America", "Spain", "France", "Netherlands", "South Africa"] },
    ],
    puntos: [
      { nombre: "Ushuaia", coord: [-68.3, -54.8], detalle: "Salida del crucero MV Hondius", posicion: "arriba" },
      { nombre: "Cabo Verde", coord: [-23.5, 14.9], detalle: "Escala en el Atlántico" },
      { nombre: "Tenerife", coord: [-16.25, 28.46], detalle: "Principal nodo sanitario" },
      { nombre: "Madrid", coord: [-3.7, 40.4], detalle: "Nuevos casos a fin de mayo" },
      { nombre: "Atlanta", coord: [-84.39, 33.75], menor: true },
      { nombre: "París", coord: [2.35, 48.86], menor: true },
      { nombre: "Países Bajos", coord: [4.9, 52.37], menor: true },
      { nombre: "Johannesburgo", coord: [28.05, -26.2], menor: true },
    ],
    texto: [
      "Desde Ushuaia hasta Europa, Sudáfrica y Estados Unidos, el hantavirus volvió al centro de la agenda sanitaria internacional. El brote detectado en el crucero MV Hondius reactivó protocolos sanitarios y puso en alerta a distintos países tras la confirmación de nuevos casos vinculados a la cepa Andes del virus.",
      "El hantavirus es una enfermedad viral grave transmitida principalmente por roedores silvestres. Puede causar síndrome pulmonar por hantavirus, con alta mortalidad. La OMS monitorea el brote multinacional vinculado al crucero y mantiene vigilancia en más de 30 países, aunque considera que el riesgo para la población general es de moderado a bajo.",
      "Argentina fue el punto de partida: el MV Hondius salió de Ushuaia y las investigaciones epidemiológicas apuntan a la posible exposición de pasajeros a zonas vinculadas a la cepa Andes, endémica en la Patagonia andina. Desde allí, la ruta del brote siguió por el Atlántico Sur y Cabo Verde hasta Europa.",
      "España activó protocolos sanitarios tras la llegada del crucero, y Tenerife se transformó en el principal nodo sanitario del brote. Francia reforzó los controles y el rastreo de contactos tras la llegada de pasajeros evacuados, y Países Bajos, país de origen de parte de los pasajeros, participó del seguimiento epidemiológico.",
      "En Estados Unidos, el CDC monitorea a los pasajeros repatriados y mantiene controles preventivos. Sudáfrica participó en la detección científica de la cepa y en el monitoreo de pasajeros, y se convirtió en un punto clave de cooperación sanitaria internacional.",
      "La crisis del MV Hondius demuestra cómo una enfermedad detectada en un punto remoto puede activar protocolos sanitarios internacionales en cuestión de días: la movilidad global y las rutas internacionales transforman los brotes epidemiológicos en desafíos globales.",
    ],
    fuente: "OMS, OPS, ECDC, CDC y Hantavirusmap.net",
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
    grupos: [
      { etiqueta: "Países sede", color: "#b5543a", paises: ["Canada", "United States of America", "Mexico"] },
    ],
    puntos: [
      { nombre: "Ciudad de México", coord: [-99.1, 19.4], detalle: "Estadio Azteca" },
      { nombre: "Los Ángeles", coord: [-118.2, 34.0], detalle: "SoFi Stadium" },
      { nombre: "Dallas", coord: [-96.8, 32.8], detalle: "AT&T Stadium" },
      { nombre: "Nueva York", coord: [-74.0, 40.7], posicion: "abajo" },
      { nombre: "Toronto", coord: [-79.4, 43.7], posicion: "izquierda-arriba" },
      { nombre: "Vancouver", coord: [-123.1, 49.3] },
      { nombre: "Seattle", coord: [-122.3, 47.6], menor: true },
      { nombre: "San Francisco", coord: [-122.4, 37.8], menor: true },
      { nombre: "Kansas City", coord: [-94.6, 39.1], menor: true },
      { nombre: "Houston", coord: [-95.4, 29.8], menor: true },
      { nombre: "Atlanta", coord: [-84.4, 33.75], menor: true },
      { nombre: "Miami", coord: [-80.2, 25.8], menor: true },
      { nombre: "Boston", coord: [-71.1, 42.4], menor: true, posicion: "arriba" },
      { nombre: "Filadelfia", coord: [-75.2, 39.95], menor: true, posicion: "izquierda" },
      { nombre: "Monterrey", coord: [-100.3, 25.7], menor: true },
      { nombre: "Guadalajara", coord: [-103.35, 20.67], menor: true },
    ],
    datos: [
      { valor: "48", texto: "selecciones, por primera vez" },
      { valor: "104", texto: "partidos en 39 días" },
      { valor: "16", texto: "ciudades sede: 11 en Estados Unidos, 3 en México y 2 en Canadá" },
      { valor: "+5 M", texto: "de visitantes internacionales esperados" },
    ],
    texto: [
      "Tres países y un solo torneo: Canadá, Estados Unidos y México se unen para organizar la Copa Mundial de la FIFA más grande de todos los tiempos, con 48 selecciones por primera vez en la historia, 104 partidos en 39 días y 16 ciudades sede: 11 en Estados Unidos, 3 en México y 2 en Canadá.",
      "Millones de personas cruzan fronteras y conectan ciudades a través de cuatro corredores: el Pacífico (Vancouver, Seattle, San Francisco y Los Ángeles), el central (Kansas City, Dallas y Houston), el Atlántico (Toronto, Boston, Nueva York, Filadelfia, Atlanta y Miami) y el mexicano (Monterrey, Guadalajara y Ciudad de México).",
      "La red que sostiene el Mundial incluye más de 20 aeropuertos clave, más de 10.000 kilómetros de vías ferroviarias regionales, más de 75.000 kilómetros de autopistas y más de 200.000 habitaciones de hotel en las sedes y sus alrededores. Se esperan más de 5 millones de visitantes internacionales durante el torneo.",
      "El impacto económico se estima en US$ 53.500 millones en América del Norte entre 2024 y 2030, repartido entre turismo, infraestructura, comercio, hotelería y empleo.",
      "Más que fútbol, el Mundial es también una herramienta de poder: mejora la proyección internacional de los tres países, impulsa inversiones con impacto a largo plazo, fortalece la integración de América del Norte y exige coordinación entre gobiernos para garantizar un evento seguro.",
      "El Mundial 2026 no solo conecta selecciones: une ciudades, economías y millones de personas a través de una infraestructura sin precedentes.",
    ],
    fuente: "FIFA, Departamento de Transporte de Estados Unidos y Secretaría de Infraestructura, Comunicaciones y Transportes de México",
    autores: ["Lourdes Torres"],
  },
  {
    anio: 2026,
    mes: 7,
    titulo: "Giro a la derecha en América Latina",
    bajada:
      "12 de los 20 países de América Latina están gobernados por administraciones de derecha.",
    region: "América Latina",
    centro: [-78, -10],
    zoom: 1.75,
    grupos: [
      {
        etiqueta: "Gobiernos de derecha",
        color: "#3f5fb5",
        paises: ["Argentina", "Chile", "Bolivia", "Paraguay", "Peru", "Ecuador", "Colombia", "Panama", "Costa Rica", "Honduras", "El Salvador", "Dominican Rep."],
      },
      {
        etiqueta: "Gobiernos de izquierda",
        color: "#b8352b",
        paises: ["Mexico", "Guatemala", "Cuba", "Nicaragua", "Venezuela", "Brazil", "Uruguay"],
      },
    ],
    puntos: [
      { nombre: "Argentina", coord: [-64.5, -35], detalle: "Derecha libertaria (Milei)" },
      { nombre: "Chile", coord: [-70.8, -27], posicion: "izquierda" },
      { nombre: "Bolivia", coord: [-64.7, -16.7] },
      { nombre: "Paraguay", coord: [-58.2, -23.2] },
      { nombre: "Perú", coord: [-75, -9.5], posicion: "izquierda" },
      { nombre: "Ecuador", coord: [-78.4, -1.4], detalle: "Derecha tecnocrática (Noboa)", posicion: "izquierda" },
      { nombre: "Colombia", coord: [-73.3, 4.3], posicion: "abajo" },
      { nombre: "Panamá", coord: [-80.1, 8.6], posicion: "arriba" },
      { nombre: "Costa Rica", coord: [-84.1, 10], posicion: "izquierda-abajo" },
      { nombre: "Honduras", coord: [-86.6, 14.9], posicion: "arriba" },
      { nombre: "El Salvador", coord: [-88.9, 13.7], detalle: "Derecha de seguridad (Bukele)", posicion: "izquierda-arriba" },
      { nombre: "Rep. Dominicana", coord: [-70.4, 18.9] },
    ],
    texto: [
      "Actualmente, 12 de los 20 países que conforman América Latina están gobernados por administraciones de orientación política de derecha.",
      "El denominado “giro a la derecha” no responde necesariamente a un cambio ideológico, sino a una combinación de factores como la crisis económica, la inseguridad, la desconfianza en los partidos tradicionales y el voto de castigo. Más que un realineamiento político permanente, diversos autores lo interpretan como un proceso de alternancia impulsado por el desgaste de los oficialismos anteriores.",
      "Los nuevos oficialismos de derecha comparten algunas características: liderazgos personalistas, con perfil de outsider y discurso antipolítica; una narrativa antiestablishment contra la “casta”, los partidos tradicionales, la burocracia y la corrupción; una gestión empresarial que pone el énfasis en la eficiencia, la meritocracia, la reducción del gasto y la modernización del Estado; y la seguridad como prioridad, con endurecimiento de penas, fortalecimiento policial y control fronterizo.",
      "A eso se suman la liberalización económica (baja de impuestos, desregulación, privatizaciones e incentivos a la inversión), la comunicación directa a través de las redes sociales, la apelación emocional con mensajes centrados en la indignación, el orden, la esperanza y el orgullo nacional, y la construcción de un adversario —la élite política, el progresismo, el Estado o los organismos internacionales— como responsable de los problemas del país.",
      "Sin embargo, no todas las derechas son iguales. Hay una derecha libertaria, que prioriza la reducción del Estado y el libre mercado (por ejemplo, Javier Milei); una derecha de seguridad, que centra su legitimidad en el combate al crimen organizado y el control territorial (Nayib Bukele); una derecha tecnocrática, que enfatiza la eficiencia administrativa, la inversión y una imagen gerencial (Daniel Noboa); y una derecha conservadora, que incorpora con más fuerza agendas vinculadas a valores tradicionales, religión o familia.",
    ],
    fuente: "cartografía de Mapcreator y OpenStreetMap",
    autores: ["Agostina Granero Vocos", "Joaquín Campoy"],
    datos: [
      { valor: "12 de 20", texto: "países de América Latina con gobiernos de derecha" },
      { valor: "7", texto: "con gobiernos de izquierda (Haití, sin gobierno electo, queda afuera)" },
    ],
  },
  {
    anio: 2026,
    mes: 8,
    titulo: "Agosto sísmico: dónde y cuánto tembló la tierra",
    bajada: "Dónde y cuánto tembló la tierra: los movimientos sísmicos más fuertes del mes.",
    region: "Global",
    centro: [20, 0],
    zoom: 1,
    marcador: [121.0, -8.6],
    grupos: [
      { etiqueta: "Magnitud 7 o más", color: "#b8352b", paises: ["Colombia", "Indonesia", "Peru"] },
      { etiqueta: "Magnitud 6 a 6,9", color: "#d9822b", paises: ["Philippines", "Japan"] },
      { etiqueta: "Magnitud 5 a 5,9", color: "#cfa93f", paises: ["New Zealand", "China", "Fiji", "Taiwan", "Papua New Guinea", "El Salvador", "Nepal", "Afghanistan", "Spain", "Pakistan", "Mexico", "Kyrgyzstan", "Egypt"] },
    ],
    puntos: [
      { nombre: "Colombia", coord: [-76.6, 4.9], detalle: "7,4 · 10/8 · 331 muertos" },
      { nombre: "Indonesia", coord: [121.0, -8.6], detalle: "7,7 · 14/8 · 111 muertos" },
      { nombre: "Perú", coord: [-74.6, -14.6], detalle: "7,2 · 20/8 · 3 heridos" },
      { nombre: "Filipinas", coord: [122.0, 12.0], detalle: "6,3 · 5/8" },
      { nombre: "Japón", coord: [139.7, 36.0], detalle: "6,0 · 23/8" },
      { nombre: "Nueva Zelanda", coord: [174.0, -41.0], menor: true },
      { nombre: "China", coord: [104.0, 32.0], menor: true },
      { nombre: "El Salvador", coord: [-89.2, 13.7], menor: true },
      { nombre: "México", coord: [-99.1, 19.4], menor: true },
      { nombre: "España", coord: [-3.7, 40.4], menor: true },
      { nombre: "Egipto", coord: [31.2, 30.0], menor: true },
      { nombre: "Nepal", coord: [84.1, 28.4], menor: true },
      { nombre: "Afganistán", coord: [67.7, 34.5], menor: true },
    ],
    texto: [
      "Un repaso global de los movimientos sísmicos más significativos de agosto de 2026. Los datos fueron tomados del Servicio Geológico de Estados Unidos (USGS): se consideraron los terremotos de magnitud 5,0 o superior con epicentro en tierra firme y, para cada país, se registró el de mayor magnitud.",
      "Colombia sufrió el más grave: el sismo de magnitud 7,4 del 10 de agosto dejó 331 muertos y 4.449 heridos, con afectaciones en 497 municipios de 16 departamentos, daños en más de 370 centros de salud y 3.731 instituciones educativas, más de 200 tramos viales interrumpidos y cortes de energía, agua y telecomunicaciones. El Ministerio de Hacienda estimó el costo de la reconstrucción en 20 billones de pesos, unos USD 6.350 millones, cerca del 1% del PBI.",
      "Indonesia registró el más fuerte del mes, de magnitud 7,7, el 14 de agosto: 111 muertos y 1.678 heridos, al menos 914 viviendas con graves daños, además de 93 escuelas, 36 centros sanitarios y 38 edificios gubernamentales. Más de 176.000 personas quedaron en refugios temporales y se registraron más de 8.000 réplicas en Nusa Tenggara Oriental.",
      "En Perú, el sismo de magnitud 7,2 del 20 de agosto no dejó víctimas fatales gracias a su profundidad, aunque hubo 3 heridos, daños en 122 viviendas, 12 establecimientos de salud, 12 escuelas y 29 edificios públicos, y cortes de luz en Nazca y Puquio.",
      "También temblaron Filipinas (6,3), Japón (6,0), Nueva Zelanda (5,8), China, Fiyi, Taiwán, Papúa Nueva Guinea y El Salvador (5,5), Nepal, Afganistán y España (5,2), Pakistán y México (5,1), y Kirguistán y Egipto (5,0).",
      "¿Qué tiene que ver un terremoto con las relaciones internacionales? Cuando ocurre, moviliza a Estados, organismos internacionales y organizaciones privadas, genera cooperación, dependencia y competencia, y puede modificar relaciones de poder. Para el realismo, la ayuda humanitaria puede convertirse en una fuente de influencia, mientras el Estado afectado busca recuperarse sin caer en la dependencia. Para el liberalismo institucional, las organizaciones internacionales establecen reglas que hacen la cooperación más previsible y reducen los costos de actuar colectivamente.",
    ],
    fuente: "Servicio Geológico de Estados Unidos (USGS), INDECI (Perú) y UNGRD (Colombia)",
    autores: ["Lourdes Torres", "Iara Bornaz", "Santiago Provensale", "Joaquín Campoy"],
    datos: [
      { valor: "7,7", texto: "el más fuerte, en Indonesia (14/8)" },
      { valor: "331", texto: "muertos en Colombia, el más grave" },
      { valor: "18", texto: "países con sismos de magnitud 5 o más sobre tierra firme" },
    ],
  },
  {
    anio: 2026,
    mes: 9,
    titulo: "Bab el-Mandeb: una ruta marítima estratégica",
    bajada:
      "El estrecho de Bab el-Mandeb une el mar Rojo con el golfo de Adén, entre Yemen y el Cuerno de África.",
    region: "Medio Oriente",
    centro: [43, 15],
    zoom: 6,
    grupos: [
      { etiqueta: "Yemen", color: "#b5543a", paises: ["Yemen"] },
      { etiqueta: "Costa africana del estrecho", color: "#d9a441", paises: ["Eritrea", "Djibouti"] },
    ],
    puntos: [
      { nombre: "Bab el-Mandeb", coord: [43.4, 12.6], detalle: "Moca e isla Perim, tomadas el 9 y 10/9" },
      { nombre: "Moca", coord: [43.25, 13.32], menor: true },
      { nombre: "Saná", coord: [44.2, 15.4], detalle: "Bajo control hutí desde 2014" },
    ],
    texto: [
      "El estrecho de Bab el-Mandeb se localiza entre Yemen, Yibuti y Eritrea, conecta el golfo de Adén con el mar Rojo y es una vía de acceso hacia el canal de Suez. Por esta ruta circula cerca del 12% del petróleo mundial transportado por mar y, antes de la crisis del mar Rojo, alrededor del 8% del gas natural licuado. Con las interrupciones en el estrecho de Ormuz, el mar Rojo y Bab el-Mandeb ganaron todavía más relevancia para el comercio mundial.",
      "A comienzos de septiembre, los hutíes y las fuerzas del gobierno yemení intensificaron los combates en el oeste de Yemen, un país sumido en una guerra civil desde hace más de una década. El 9 de septiembre, los hutíes tomaron Moca, una ciudad portuaria estratégica sobre el mar Rojo, y al día siguiente avanzaron sobre la isla Perim, también conocida como Mayyun, que divide el estrecho en dos rutas marítimas. Con su control, reforzaron su capacidad de controlar el acceso al estrecho.",
      "Los hutíes, formalmente conocidos como Ansar Alá (“Partidarios de Dios”), surgieron en los años 90 como un movimiento insurgente zaidí en el norte de Yemen. En 2014 tomaron Saná y amplias zonas del norte del país, lo que desencadenó la guerra civil. Forman parte del llamado “Eje de la Resistencia”, la red de grupos armados respaldados por Irán junto a Hezbolá, Hamás y milicias en Irak, aunque mantienen una agenda propia.",
      "En 2015, una coalición liderada por Arabia Saudita intervino en Yemen para respaldar al gobierno, sin éxito. En el contexto de la guerra entre Estados Unidos e Israel contra Irán, Bab el-Mandeb cobró mayor importancia para Arabia Saudita como ruta de su petróleo; los hutíes atacaron territorio saudí y Riad respondió con bombardeos. Para Irán, una interrupción de la navegación profundizaría la presión sobre los mercados energéticos; para Estados Unidos, supone un nuevo frente en una región donde ya concentra sus capacidades militares.",
      "Una interrupción de Bab el-Mandeb no detendría necesariamente el comercio entre Asia, Medio Oriente y Europa: los buques podrían bordear África por el Cabo de Buena Esperanza. Pero ese desvío implica más distancia, tiempo, combustible, seguros y fletes, además de posibles congestiones portuarias, y esos costos podrían trasladarse a los precios, sobre todo en los sectores energético, marítimo y logístico.",
    ],
    fuente: "EIA, UNCTAD, BBC News Mundo y El Orden Mundial",
    autores: ["Lourdes Torres", "Iara Bornaz"],
    datos: [
      { valor: "12%", texto: "del petróleo que se transporta por mar" },
      { valor: "8%", texto: "del gas natural licuado (antes de la crisis del mar Rojo)" },
      { valor: "29 km", texto: "de ancho en su punto más angosto" },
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
    grupos: [
      { etiqueta: "Países con múltiples focos de protesta", color: "#b8352b", paises: ["France", "Belgium", "Italy", "Albania", "Greece", "Germany", "Spain", "Serbia"] },
    ],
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
    datos: [
      { valor: "8", texto: "países con protestas por la educación" },
      { valor: "4.000 M€", texto: "anunció Francia para reformar las secundarias" },
      { valor: "733 M€", texto: "de inversión educativa anunciada en Grecia" },
    ],
    texto: [
      "Durante octubre, Europa fue escenario de múltiples manifestaciones que pusieron de relieve tensiones económicas, sociales y políticas. Si bien los reclamos variaron según cada país, una preocupación atravesó buena parte de las movilizaciones: el financiamiento de la educación pública y las perspectivas de futuro de la juventud. No se trató de un movimiento coordinado a escala continental, sino de demandas con particularidades nacionales y puntos en común, reactivadas por el regreso a las aulas.",
      "En Francia, las protestas comenzaron a mediados de septiembre en un instituto a las afueras de París y se extendieron a otras ciudades. A los reclamos por cargos docentes vacantes, instalaciones deterioradas y aulas saturadas se sumaron el costo de vida, los sindicatos y los Chalecos Amarillos. A fines de octubre, el gobierno de Emmanuel Macron anunció un paquete de 4.000 millones de euros para reformar las secundarias y limitar a 28 los alumnos por aula, pero las asociaciones estudiantiles lo consideraron insuficiente.",
      "En Bélgica, Bruselas y Lieja concentraron las marchas contra los recortes en educación y el aumento de las tasas universitarias. En Italia, la ocupación de un instituto en Roma dio paso a protestas en Milán y Turín por la infraestructura educativa, la falta de inversión, los alquileres y los bajos salarios.",
      "En Albania, las manifestaciones en Tirana contra las matrículas universitarias y la corrupción derivaron en pedidos de renuncia del primer ministro Edi Rama y en ataques a los ministerios de Educación y del Interior. En Grecia, estudiantes y docentes se movilizaron contra los recortes y la falta de personal; el gobierno anunció inversiones por más de 733 millones de euros, que los manifestantes consideraron insuficientes.",
      "En Alemania, la iniciativa juvenil «Gen-Z regelt» convocó marchas en 23 ciudades el 31 de octubre por la educación y la protección climática. En España, la Comunidad de Madrid concentró una huelga indefinida de docentes de la educación pública iniciada el 14 de octubre.",
      "Serbia es un caso distinto: el movimiento estudiantil llevaba casi dos años de protestas contra el gobierno de Aleksandar Vučić, desde que el derrumbe de una marquesina ferroviaria mató a 16 personas en noviembre de 2024. En octubre de 2026, los estudiantes presentaron una lista propia y ganaron las elecciones del 25 de octubre, poniendo fin a 14 años de predominio del Partido Progresista Serbio.",
      "Estas movilizaciones no deben leerse como una única protesta europea. La guerra en Ucrania y la percepción de una amenaza rusa llevaron a los gobiernos a aumentar el gasto en defensa, mientras sus sociedades reclaman más recursos para educación, salud y vivienda. El desafío para Europa será conciliar sus compromisos internacionales con las demandas de bienestar de su población.",
    ],
    autores: ["Lourdes Torres", "Joaquín Campoy"],
  },
  {
    anio: 2026,
    mes: 11,
    titulo: "G20: Vice City",
    bajada:
      "En noviembre GTA VI llevó a millones a una Miami ficticia. En diciembre, la real recibe a las mayores economías del mundo.",
    region: "América del Norte",
    centro: [-20, 20],
    zoom: 1.3,
    marcador: [-80.35, 25.81],
    grupos: [
      { etiqueta: "Miembros del G20", color: "#b5543a", paises: ["United States of America", "Argentina", "Australia", "Brazil", "Canada", "China", "France", "Germany", "India", "Indonesia", "Italy", "Japan", "Mexico", "Russia", "Saudi Arabia", "South Korea", "Turkey", "United Kingdom"] },
      { etiqueta: "Invitada: Polonia", color: "#d9a441", paises: ["Poland"] },
      { etiqueta: "Excluida: Sudáfrica, miembro fundador", color: "#8a8f98", paises: ["South Africa"] },
    ],
    puntos: [
      { nombre: "Doral (Miami)", coord: [-80.35, 25.81], detalle: "Cumbre del G20, 14 y 15 de diciembre" },
      { nombre: "Cuba", coord: [-79.5, 21.6], detalle: "Fuera de la cumbre, en la agenda", posicion: "izquierda-abajo" },
    ],
    datos: [
      { valor: "85%", texto: "del PBI mundial suman los países del G20" },
      { valor: "2/3", texto: "de la población mundial" },
      { valor: "2009", texto: "fue el último G20 en Estados Unidos" },
    ],
    texto: [
      "En GTA VI, Leonida es Florida y Vice City es Miami. El juego salió el 19 de noviembre, y el 14 y 15 de diciembre la ciudad real recibe la cumbre del G20 en el resort de Trump en Doral.",
      "Doral, el anfitrión. Es el primer G20 en Estados Unidos desde 2009, y Trump cambia la agenda: menos clima y desigualdad, más desregulación, energía e inteligencia artificial. También arma la lista de invitados: Sudáfrica, miembro fundador, quedó afuera; Polonia, en cambio, está invitada.",
      "Port Miami, la competencia. El puerto resume la pelea con China: aranceles, semiconductores y minerales críticos. Estados Unidos busca depender menos de Pekín, y hasta sus aliados europeos cuestionan las restricciones. ¿Viene Xi Jinping? Todavía no está confirmado.",
      "¿Aterriza Putin? Trump lo invitó: sería su primer G20 presencial desde 2019. El Kremlin no confirmó y rechazó una reunión con Zelenski. Europa se resiste: en octubre, la objeción a Rusia hizo cancelar la foto grupal de cancilleres.",
      "Brickell, el aliado. Milei confirmó su viaje. Argentina llega con cartas propias —Vaca Muerta, litio, cobre y la discusión sobre la deuda—, y el desafío es acompañar a Trump sin perder a China, uno de sus principales socios comerciales.",
      "Little Havana, fuera del mapa. A 150 kilómetros de Doral, Cuba no está en la cumbre, pero sí en la agenda de Washington: nuevas sanciones el 5 de noviembre, ejercicios en Guantánamo el 15 y más de 800 balseros devueltos en lo que va del año. La Habana responde: “el futuro no se decidirá desde el norte”.",
      "Por dos días, Miami concentra a países que suman el 85% del PBI mundial y dos tercios de la población. ¿Quién sale ganando en Doral?",
    ],
    autores: ["Santiago Simons", "Cecile Fabian-Fränkel"],
  },
];
