import type { Metadata } from "next";
import { geoGraticule10, geoNaturalEarth1, geoPath } from "d3-geo";
import { feature } from "topojson-client";
import type { Topology, GeometryCollection } from "topojson-specification";
import mundo from "world-atlas/countries-110m.json";
import { existsSync } from "fs";
import path from "path";
import { CabeceraPagina, Footer, Header } from "../components";
import { getNotas } from "../notas/datos";
import { mapas } from "./datos";
import { MapaInteractivo, type MapaProyectado } from "./mundo";

export const metadata: Metadata = {
  title: "Mapas | Panorama Universal",
  description: "El mapa del mes de Panorama Universal: los temas que miramos, en un mapa del mundo por año.",
};

const ANCHO = 1000;
const ALTO = 520;

export default function MapasPage() {
  // El mapa del mundo se dibuja al compilar; al navegador solo llegan los trazos.
  const topo = mundo as unknown as Topology<{ countries: GeometryCollection }>;
  const paises = feature(topo, topo.objects.countries);
  const proyeccion = geoNaturalEarth1().fitExtent(
    [
      [4, 4],
      [ANCHO - 4, ALTO - 4],
    ],
    paises,
  );
  const trazo = geoPath(proyeccion).digits(1);
  const tierra = paises.features.map((f) => trazo(f) ?? "").join("");
  const reticula = trazo(geoGraticule10()) ?? "";
  const contorno = trazo({ type: "Sphere" }) ?? "";

  const notas = getNotas();
  const proyectados: MapaProyectado[] = mapas.map((m) => {
    const clave = `${m.anio}-${String(m.mes).padStart(2, "0")}`;
    const archivo = `/mapas/${clave}.webp`;
    return {
      ...m,
      imagen: m.imagen ?? (existsSync(path.join(process.cwd(), "public", archivo)) ? archivo : undefined),
      centroPx: proyeccion(m.centro) as [number, number],
      marcadorPx: proyeccion(m.marcador ?? m.centro) as [number, number],
      puntosPx: m.puntos.map((p) => ({ ...p, px: proyeccion(p.coord) as [number, number] })),
      notas: notas
        .filter((n) => n.fecha.startsWith(clave))
        .map((n) => ({ slug: n.slug, titulo: n.titulo })),
    };
  });

  return (
    <>
      <Header />
      <main>
        <CabeceraPagina
          etiqueta="Mapas"
          cursiva="El mundo"
          bajada="Cada mes elegimos un tema y lo contamos en un mapa. Acá están todos, ubicados en el mapa del mundo de cada año: tocá un punto o un mes para acercarte."
        >
          mes a mes
        </CabeceraPagina>

        <MapaInteractivo
          ancho={ANCHO}
          alto={ALTO}
          tierra={tierra}
          reticula={reticula}
          contorno={contorno}
          mapas={proyectados}
        />
      </main>
      <Footer />
    </>
  );
}
