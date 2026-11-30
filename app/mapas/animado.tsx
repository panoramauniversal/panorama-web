"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { MESES } from "./datos";
import type { MapaProyectado } from "./mundo";

// Mapa del mundo de la portada: los puntos del año se encienden uno por uno.
export function MapaAnimado({
  ancho,
  alto,
  tierra,
  reticula,
  contorno,
  mapas,
}: {
  ancho: number;
  alto: number;
  tierra: string;
  reticula: string;
  contorno: string;
  mapas: MapaProyectado[];
}) {
  const [activo, setActivo] = useState(mapas.length - 1);
  const [encendidos, setEncendidos] = useState(mapas.length);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Arranca de cero y va sumando un punto por vez; después recorre los meses.
    setEncendidos(0);
    let paso = 0;
    const t = setInterval(() => {
      paso++;
      if (paso <= mapas.length) {
        setEncendidos(paso);
        setActivo(paso - 1);
      } else {
        setActivo((a) => (a + 1) % mapas.length);
      }
    }, 1600);
    return () => clearInterval(t);
  }, [mapas.length]);

  const m = mapas[activo];
  const anio = m.anio;
  const izquierda = m.marcadorPx[0] > ancho * 0.62;

  return (
    <div className="relative">
      <svg viewBox={`0 0 ${ancho} ${alto}`} className="block w-full" role="img" aria-label={`Mapas del mes de ${anio}`}>
        <path d={contorno} fill="#3a2418" />
        <path d={reticula} fill="none" stroke="var(--color-oro)" strokeOpacity={0.15} />
        <path d={tierra} fill="#5a3b28" stroke="#2b190f" strokeWidth={0.6} />

        {mapas.slice(0, encendidos).map((x, i) => (
          <Link key={x.mes} href={`/mapas#${x.anio}-${String(x.mes).padStart(2, "0")}`}>
            <g transform={`translate(${x.marcadorPx[0]} ${x.marcadorPx[1]})`} className="cursor-pointer">
              {i === activo && (
                <circle r={10} fill="none" stroke="var(--color-oro)" strokeWidth={2}>
                  <animate attributeName="r" from="8" to="30" dur="1.6s" repeatCount="indefinite" />
                  <animate attributeName="opacity" from="1" to="0" dur="1.6s" repeatCount="indefinite" />
                </circle>
              )}
              <circle r={i === activo ? 7 : 5} fill="var(--color-oro)" fillOpacity={i === activo ? 1 : 0.55} />
              <title>{`${MESES[x.mes - 1]}: ${x.titulo}`}</title>
            </g>
          </Link>
        ))}

        {encendidos > activo && (
          <g transform={`translate(${m.marcadorPx[0]} ${m.marcadorPx[1]})`} pointerEvents="none">
            <text
              x={izquierda ? -16 : 16}
              y={-14}
              textAnchor={izquierda ? "end" : "start"}
              fill="var(--color-oro)"
              fontSize={20}
              fontWeight={700}
              letterSpacing={1.5}
              className="uppercase"
            >
              {MESES[m.mes - 1]}
            </text>
            <text
              x={izquierda ? -16 : 16}
              y={10}
              textAnchor={izquierda ? "end" : "start"}
              fill="var(--color-crema)"
              fontSize={20}
              fontWeight={600}
            >
              {m.titulo.split(":")[0]}
            </text>
          </g>
        )}
      </svg>
    </div>
  );
}
