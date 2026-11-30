// Dibuja el mapa del mundo y ubica los mapas del mes. Corre al compilar (servidor).
import { geoGraticule10, geoNaturalEarth1, geoPath } from "d3-geo";
import { feature } from "topojson-client";
import type { Topology, GeometryCollection } from "topojson-specification";
import mundo from "world-atlas/countries-110m.json";
import { existsSync } from "fs";
import path from "path";
import { getNotas } from "../notas/datos";
import { mapas } from "./datos";
import type { MapaProyectado } from "./mundo";

export const ANCHO = 1000;
export const ALTO = 520;

export function getMundo() {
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
      gruposPx: (m.grupos ?? []).map((g) => ({
        etiqueta: g.etiqueta,
        color: g.color,
        d: paises.features
          .filter((f) => g.paises.includes(String((f.properties as { name?: string } | null)?.name)))
          .map((f) => trazo(f) ?? "")
          .join(""),
      })),
      puntosPx: m.puntos.map((p) => ({ ...p, px: proyeccion(p.coord) as [number, number] })),
      notas: notas
        .filter((n) => n.fecha.startsWith(clave))
        .map((n) => ({ slug: n.slug, titulo: n.titulo })),
    };
  });

  return { tierra, reticula, contorno, mapas: proyectados };
}
