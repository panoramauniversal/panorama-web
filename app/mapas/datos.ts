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
  imagen?: string; // placa del mes en public/mapas/
};

export const MESES = [
  "Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio",
  "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre",
];

export const mapas: MapaDelMes[] = [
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
    datos: [
      { valor: "13–17", texto: "casos confirmados vinculados al brote" },
      { valor: "3", texto: "fallecidos confirmados" },
      { valor: "+600", texto: "contactos monitoreados en unos 30 países" },
    ],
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
    datos: [
      { valor: "30%", texto: "de los contenedores del comercio marítimo mundial" },
      { valor: "12%", texto: "del petróleo" },
      { valor: "8%", texto: "del gas natural licuado" },
    ],
  },
];
