"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { MESES, type MapaDelMes, type Punto } from "./datos";

export type MapaProyectado = MapaDelMes & {
  centroPx: [number, number];
  marcadorPx: [number, number];
  gruposPx: { etiqueta: string; color: string; d: string }[];
  puntosPx: (Punto & { px: [number, number] })[];
  notas: { slug: string; titulo: string }[];
};

type Vista = { x: number; y: number; w: number; h: number };

export function MapaInteractivo({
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
  const anios = [...new Set(mapas.map((m) => m.anio))].sort((a, b) => b - a);
  const [anio, setAnio] = useState(anios[0]);
  const delAnio = mapas.filter((m) => m.anio === anio).sort((a, b) => a.mes - b.mes);
  const [mes, setMes] = useState<number | null>(null);
  const [encima, setEncima] = useState<number | null>(null);
  const [ampliada, setAmpliada] = useState<string | null>(null);
  const elegido = delAnio.find((m) => m.mes === mes) ?? null;

  const mundo: Vista = { x: 0, y: 0, w: ancho, h: alto };
  const [vista, setVista] = useState<Vista>(mundo);
  const vistaRef = useRef(vista);
  vistaRef.current = vista;
  const anim = useRef<number | null>(null);

  // Mantiene la vista dentro del mapa.
  function ajustar(v: Vista): Vista {
    const w = Math.min(ancho, Math.max(ancho / 8, v.w));
    const h = (w * alto) / ancho;
    return {
      w,
      h,
      x: Math.min(ancho - w, Math.max(0, v.x)),
      y: Math.min(alto - h, Math.max(0, v.y)),
    };
  }

  function irA(destino: Vista) {
    if (anim.current) cancelAnimationFrame(anim.current);
    const desde = vistaRef.current;
    const hasta = ajustar(destino);
    const inicio = performance.now();
    const paso = (t: number) => {
      const p = Math.min(1, (t - inicio) / 700);
      const e = 1 - Math.pow(1 - p, 3);
      setVista({
        x: desde.x + (hasta.x - desde.x) * e,
        y: desde.y + (hasta.y - desde.y) * e,
        w: desde.w + (hasta.w - desde.w) * e,
        h: desde.h + (hasta.h - desde.h) * e,
      });
      if (p < 1) anim.current = requestAnimationFrame(paso);
    };
    anim.current = requestAnimationFrame(paso);
  }

  function enfocar(m: MapaProyectado | null) {
    setMes(m?.mes ?? null);
    if (!m) return irA(mundo);
    const w = ancho / m.zoom;
    const h = alto / m.zoom;
    irA({ x: m.centroPx[0] - w / 2, y: m.centroPx[1] - h / 2, w, h });
  }

  function zoom(factor: number) {
    const v = vistaRef.current;
    const w = v.w / factor;
    const h = v.h / factor;
    irA({ x: v.x + (v.w - w) / 2, y: v.y + (v.h - h) / 2, w, h });
  }

  // Arrastrar para mover el mapa.
  const svgRef = useRef<SVGSVGElement>(null);
  const arrastre = useRef<{ px: number; py: number; v: Vista } | null>(null);
  function bajar(e: React.PointerEvent) {
    if ((e.target as Element).closest("[data-punto]")) return;
    arrastre.current = { px: e.clientX, py: e.clientY, v: vistaRef.current };
    (e.currentTarget as Element).setPointerCapture(e.pointerId);
  }
  function mover(e: React.PointerEvent) {
    const a = arrastre.current;
    const svg = svgRef.current;
    if (!a || !svg) return;
    const escala = a.v.w / svg.clientWidth;
    setVista(
      ajustar({
        ...a.v,
        x: a.v.x - (e.clientX - a.px) * escala,
        y: a.v.y - (e.clientY - a.py) * escala,
      }),
    );
  }
  function soltar() {
    arrastre.current = null;
  }

  useEffect(() => () => {
    if (anim.current) cancelAnimationFrame(anim.current);
  }, []);

  // Si se entra con #2026-10 (por ejemplo, desde la portada), se abre ese mes.
  useEffect(() => {
    const abrir = () => {
      const c = window.location.hash.match(/^#(\d{4})-(\d{2})$/);
      if (!c) return;
      const m = mapas.find((x) => x.anio === Number(c[1]) && x.mes === Number(c[2]));
      if (!m) return;
      setAnio(m.anio);
      enfocar(m);
    };
    abrir();
    window.addEventListener("hashchange", abrir);
    return () => window.removeEventListener("hashchange", abrir);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!ampliada) return;
    const cerrar = (e: KeyboardEvent) => e.key === "Escape" && setAmpliada(null);
    window.addEventListener("keydown", cerrar);
    return () => window.removeEventListener("keydown", cerrar);
  }, [ampliada]);

  const k = ancho / vista.w; // cuánto está acercado
  const acercado = k > 1.05;

  return (
    <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 md:py-20">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <h2 className="text-3xl tracking-tight sm:text-4xl">
          <span className="font-serif font-medium italic text-oro">Mapas</span>{" "}
          <span className="font-bold">de {anio}</span>
        </h2>
        {anios.length > 1 && (
          <div className="flex gap-2">
            {anios.map((a) => (
              <button
                key={a}
                onClick={() => {
                  setAnio(a);
                  enfocar(null);
                }}
                className={`rounded-full px-4 py-1.5 text-sm font-semibold ${
                  a === anio ? "bg-tierra text-crema" : "border border-tierra/20 hover:border-oro"
                }`}
              >
                {a}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_22rem] lg:items-start">
        <div>
          {/* Línea de meses */}
          <div className="mb-4 grid grid-cols-6 gap-2 sm:grid-cols-12">
            {MESES.map((nombre, i) => {
              const m = delAnio.find((x) => x.mes === i + 1);
              const activo = elegido?.mes === i + 1;
              return (
                <button
                  key={nombre}
                  disabled={!m}
                  onClick={() => m && enfocar(activo ? null : m)}
                  className={`rounded-full py-2 text-xs font-semibold uppercase tracking-wider transition ${
                    activo
                      ? "bg-oro text-tierra"
                      : m
                        ? "border border-tierra/20 hover:border-oro hover:text-oro"
                        : "cursor-not-allowed text-tierra/25"
                  }`}
                >
                  {nombre.slice(0, 3)}
                </button>
              );
            })}
          </div>

        {/* Mapa */}
        <div className="relative overflow-hidden rounded-3xl bg-tierra p-3 sm:p-5">
          <div className="mb-3 flex items-center justify-between px-1 text-[0.6rem] font-semibold uppercase tracking-[0.22em] text-oro sm:text-[0.65rem]">
            <span>{elegido ? `${MESES[elegido.mes - 1]} ${anio} · ${elegido.region}` : "Dónde miramos este año"}</span>
            {acercado && (
              <button onClick={() => enfocar(null)} className="text-crema/80 hover:text-oro">
                ← Ver el mundo
              </button>
            )}
          </div>

          <svg
            ref={svgRef}
            viewBox={`${vista.x} ${vista.y} ${vista.w} ${vista.h}`}
            className="block w-full cursor-grab touch-none select-none active:cursor-grabbing"
            role="img"
            aria-label={`Mapa del mundo con los mapas del mes de ${anio}`}
            onPointerDown={bajar}
            onPointerMove={mover}
            onPointerUp={soltar}
            onPointerLeave={soltar}
          >
            <path d={contorno} fill="#3a2418" />
            <path d={reticula} fill="none" stroke="var(--color-oro)" strokeOpacity={0.18} vectorEffect="non-scaling-stroke" />
            <path
              d={tierra}
              fill="#5a3b28"
              stroke="#2b190f"
              strokeWidth={0.6}
              vectorEffect="non-scaling-stroke"
            />

            {/* Países pintados del mes elegido */}
            {elegido?.gruposPx.map((g) => (
              <path
                key={g.etiqueta}
                d={g.d}
                fill={g.color}
                fillOpacity={0.85}
                stroke="#2b190f"
                strokeWidth={0.6}
                vectorEffect="non-scaling-stroke"
              />
            ))}

            {/* Ruta del mes elegido */}
            {elegido?.ruta && (
              <polyline
                points={elegido.puntosPx.filter((p) => !p.menor).map((p) => p.px.join(",")).join(" ")}
                fill="none"
                stroke="var(--color-oro)"
                strokeWidth={1.5}
                strokeDasharray="5 4"
                vectorEffect="non-scaling-stroke"
              />
            )}

            {/* Detalle del mes elegido (los textos llevan un borde oscuro para leerse sobre los países pintados) */}
            {elegido?.puntosPx.map((p) => {
              const izq = p.posicion?.startsWith("izquierda") ?? false;
              const dy = p.posicion?.endsWith("arriba") ? (p.detalle ? -26 : -14) : p.posicion?.endsWith("abajo") ? 16 : 0;
              const x = izq ? (p.menor ? -7 : -15) : p.menor ? 7 : 15;
              const ancla = izq ? "end" : "start";
              const halo = { stroke: "#2b190f", strokeWidth: 3, paintOrder: "stroke" as const, strokeLinejoin: "round" as const };
              return p.menor ? (
                <g key={p.nombre} transform={`translate(${p.px[0]} ${p.px[1]}) scale(${1 / k})`}>
                  <circle r={3.5} fill="#2b190f" stroke="var(--color-oro)" strokeWidth={1.5} />
                  <text x={x} y={3.5 + dy} textAnchor={ancla} fill="var(--color-crema)" fontSize={10} {...halo}>
                    {p.nombre}
                  </text>
                </g>
              ) : (
                <g key={p.nombre} transform={`translate(${p.px[0]} ${p.px[1]}) scale(${1 / k})`}>
                  <circle r={5} fill="var(--color-oro)" stroke="#2b190f" strokeWidth={1.5} />
                  <circle r={11} fill="none" stroke="var(--color-oro)" strokeOpacity={0.7} />
                  <text x={x} y={4 + dy} textAnchor={ancla} fill="var(--color-crema)" fontSize={13} fontWeight={600} {...halo}>
                    {p.nombre}
                  </text>
                  {p.detalle && (
                    <text x={x} y={20 + dy} textAnchor={ancla} fill="var(--color-crema)" fontSize={11} {...halo}>
                      {p.detalle}
                    </text>
                  )}
                </g>
              );
            })}

            {/* Un punto por mes */}
            {!elegido &&
              delAnio.map((m) => (
                <g
                  key={m.mes}
                  data-punto
                  role="button"
                  tabIndex={0}
                  aria-label={`${MESES[m.mes - 1]}: ${m.titulo}`}
                  onClick={() => enfocar(m)}
                  onKeyDown={(e) => e.key === "Enter" && enfocar(m)}
                  onMouseEnter={() => setEncima(m.mes)}
                  onMouseLeave={() => setEncima(null)}
                  onFocus={() => setEncima(m.mes)}
                  onBlur={() => setEncima(null)}
                  transform={`translate(${m.marcadorPx[0]} ${m.marcadorPx[1]}) scale(${1 / k})`}
                  className="group cursor-pointer outline-none"
                >
                  <circle r={18} fill="var(--color-oro)" fillOpacity={0.15} className="animate-pulse" />
                  <circle r={11} fill="none" stroke="var(--color-oro)" strokeWidth={1.5} />
                  <circle r={5} fill="var(--color-oro)" />
                  <text x={15} y={5} fill="var(--color-crema)" fontSize={13} fontWeight={700} letterSpacing={1.2} className="uppercase">
                    {MESES[m.mes - 1].slice(0, 3)}
                  </text>
                </g>
              ))}

            {/* Tema del punto que se está señalando */}
            {!elegido &&
              delAnio
                .filter((m) => m.mes === encima)
                .map((m) => {
                  const ancho = m.titulo.length * 6.1 + 24;
                  const izquierda = m.marcadorPx[0] + ancho + 40 > vista.x + vista.w;
                  return (
                    <g
                      key="encima"
                      pointerEvents="none"
                      transform={`translate(${m.marcadorPx[0]} ${m.marcadorPx[1]}) scale(${1 / k})`}
                    >
                      <rect x={izquierda ? -ancho - 16 : 16} y={12} width={ancho} height={26} rx={13} fill="var(--color-oro)" />
                      <text x={izquierda ? -ancho - 4 : 28} y={29} fill="var(--color-tierra)" fontSize={12} fontWeight={600}>
                        {m.titulo}
                      </text>
                    </g>
                  );
                })}
          </svg>

          {elegido && elegido.gruposPx.length > 0 && (
            <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1 px-1 pr-16 text-xs text-crema/90">
              {elegido.gruposPx.map((g) => (
                <li key={g.etiqueta} className="flex items-center gap-2">
                  <span className="h-3 w-5 rounded-sm" style={{ background: g.color }} />
                  {g.etiqueta}
                </li>
              ))}
            </ul>
          )}


          <div className="absolute bottom-5 right-5 flex flex-col overflow-hidden rounded-full border border-crema/20 bg-tierra/90 text-crema sm:bottom-7 sm:right-7">
            <button onClick={() => zoom(1.6)} aria-label="Acercar" className="px-3 py-1.5 text-lg leading-none hover:text-oro">
              +
            </button>
            <button onClick={() => zoom(1 / 1.6)} aria-label="Alejar" className="border-t border-crema/20 px-3 py-1.5 text-lg leading-none hover:text-oro">
              −
            </button>
          </div>
        </div>

          {/* Texto completo del mapa elegido, debajo del mapa (en celular va después de la ficha) */}
          {elegido && <TextoDelMes m={elegido} className="mt-10 hidden lg:block" />}
        </div>

        {/* Ficha */}
        <aside className="rounded-3xl border border-tierra/10 bg-white p-6 sm:p-7">
          {elegido ? (
            <div>
              <p className="text-[0.65rem] font-semibold uppercase tracking-[0.22em] text-oro">
                Mapa del mes · {MESES[elegido.mes - 1]} {anio}
              </p>
              <h3 className="mt-3 font-serif text-2xl font-medium italic leading-snug">{elegido.titulo}</h3>
              <p className="mt-3 text-tierra-suave">{elegido.bajada}</p>

              {elegido.autores.length > 0 && (
              <p className="mt-4 text-sm">
                <span className="text-tierra-suave">{elegido.autores.length > 1 ? "Hicieron este mapa: " : "Hizo este mapa: "}</span>
                <span className="font-semibold">{elegido.autores.join(", ").replace(/, ([^,]*)$/, " y $1")}</span>
              </p>
              )}

              {elegido.datos.length > 0 && (
              <dl className="mt-6 space-y-3 border-t border-tierra/10 pt-5">
                {elegido.datos.map((d) => (
                  <div key={d.texto} className="grid grid-cols-[6.5rem_1fr] items-baseline gap-3">
                    <dt className="whitespace-nowrap font-serif text-2xl font-medium text-oro">{d.valor}</dt>
                    <dd className="text-sm">{d.texto}</dd>
                  </div>
                ))}
              </dl>
              )}

              {elegido.instagram && (
                <a href={elegido.instagram} target="_blank" rel="noopener noreferrer" className="mt-4 inline-block text-sm font-semibold text-oro hover:underline">
                  Ver el carrusel completo en Instagram →
                </a>
              )}

              {elegido.imagen ? (
                <button
                  onClick={() => setAmpliada(elegido.imagen!)}
                  className="group mt-6 block w-full overflow-hidden rounded-2xl border border-tierra/10 text-left"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={elegido.imagen}
                    alt={`Mapa del mes de ${MESES[elegido.mes - 1].toLowerCase()}: ${elegido.titulo}`}
                    className="w-full transition group-hover:opacity-90"
                  />
                  <span className="block bg-crema px-4 py-2 text-xs font-semibold text-tierra-suave group-hover:text-oro">
                    Ver el mapa completo ⤢
                  </span>
                </button>
              ) : (
                <div className="mt-6 flex aspect-[1080/566] items-center justify-center rounded-2xl border-2 border-dashed border-tierra/15 bg-crema p-4 text-center text-xs text-tierra-suave">
                  Falta la placa de este mes
                </div>
              )}

              {elegido.notas.length > 0 && (
                <div className="mt-6 border-t border-tierra/10 pt-5">
                  <p className="text-[0.65rem] font-semibold uppercase tracking-[0.22em] text-tierra-suave">
                    Notas de {MESES[elegido.mes - 1].toLowerCase()}
                  </p>
                  <ul className="mt-3 space-y-2">
                    {elegido.notas.slice(0, 4).map((n) => (
                      <li key={n.slug}>
                        <Link href={`/notas/${n.slug}`} className="text-sm font-semibold leading-snug hover:text-oro">
                          {n.titulo} →
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ) : (
            <div>
              <p className="text-[0.65rem] font-semibold uppercase tracking-[0.22em] text-oro">Mapa del mes</p>
              <h3 className="mt-3 font-serif text-2xl font-medium italic leading-snug">
                Elegí un mes para acercarte
              </h3>
              <ul className="mt-4 divide-y divide-tierra/10">
                {delAnio.map((m) => (
                  <li key={m.mes}>
                    <button onClick={() => enfocar(m)} className="group flex w-full items-baseline gap-3 py-2 text-left">
                      <span className="w-9 shrink-0 text-[0.65rem] font-semibold uppercase tracking-[0.15em] text-tierra-suave">
                        {MESES[m.mes - 1].slice(0, 3)}
                      </span>
                      <span className="text-sm font-semibold leading-snug group-hover:text-oro">{m.titulo.split(":")[0]}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </aside>
        {elegido && <TextoDelMes m={elegido} className="lg:hidden" />}
      </div>

      {/* Mapa ampliado */}
      {ampliada && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setAmpliada(null)}
          className="fixed inset-0 z-[60] flex cursor-zoom-out items-center justify-center bg-tierra/90 p-4"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={ampliada} alt="" className="max-h-full max-w-full rounded-xl shadow-2xl" />
          <button className="absolute right-5 top-5 rounded-full bg-crema px-4 py-2 text-sm font-semibold text-tierra">
            Cerrar ✕
          </button>
        </div>
      )}
    </section>
  );
}

function TextoDelMes({ m, className }: { m: MapaProyectado; className: string }) {
  return (
    <article className={className}>
      <h2 className="text-3xl tracking-tight sm:text-4xl">
        <span className="font-serif font-medium italic text-oro">El mapa</span>{" "}
        <span className="font-bold">de {MESES[m.mes - 1].toLowerCase()}</span>
      </h2>
      <div className="mt-5 space-y-4 text-lg leading-relaxed">
        {(m.texto ?? [m.bajada]).map((t) => (
          <p key={t.slice(0, 30)}>{t}</p>
        ))}
      </div>
      {m.fuente && <p className="mt-6 text-sm text-tierra-suave">Fuente: {m.fuente}.</p>}
    </article>
  );
}
