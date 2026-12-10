// Convierte el Markdown simple de las notas: ## subtítulos, párrafos, **negrita**, *cursiva*,
// [enlaces](https://...), listas con "- " e imágenes en su propio párrafo con ![descripción](/notas/archivo.webp "epígrafe opcional"). Lo que va después de "## Fuentes" se muestra en letra chica.
import { Fragment } from "react";

function enLinea(texto: string) {
  return texto.split(/(\[[^\]]+\]\([^)\s]+\)|\*\*[^*]+\*\*|\*[^*]+\*)/g).map((parte, i) => {
    const enlace = parte.match(/^\[([^\]]+)\]\(([^)\s]+)\)$/);
    if (enlace)
      return (
        <a
          key={i}
          href={enlace[2]}
          target="_blank"
          rel="noopener noreferrer"
          className="break-words text-tierra underline decoration-oro underline-offset-2 hover:text-oro"
        >
          {enlace[1]}
        </a>
      );
    if (parte.startsWith("**")) return <strong key={i}>{parte.slice(2, -2)}</strong>;
    if (parte.startsWith("*")) return <em key={i}>{parte.slice(1, -1)}</em>;
    return <Fragment key={i}>{parte}</Fragment>;
  });
}

const esLista = (b: string) => b.split("\n").every((l) => l.trimStart().startsWith("- "));

export function TextoNota({ cuerpo }: { cuerpo: string }) {
  const bloques = cuerpo.split(/\n\s*\n/).filter((b) => b.trim());
  // La primera letra del primer párrafo va destacada, como en las revistas.
  const primerParrafo = bloques.findIndex((b) => !b.startsWith("## ") && !esLista(b) && !b.trim().startsWith("!["));
  const inicioFuentes = bloques.findIndex((b) => /^## (Fuentes|Referencias|Bibliografía)\s*$/i.test(b.trim()));
  return (
    <div className="space-y-5 text-lg leading-relaxed text-tierra-suave">
      {bloques.map((bloque, i) => {
        const fuentes = inicioFuentes >= 0 && i > inicioFuentes;
        if (bloque.startsWith("## "))
          return (
            <h2 key={i} className="pt-8 font-serif text-2xl font-medium italic text-oro sm:text-3xl">
              {enLinea(bloque.slice(3))}
            </h2>
          );
        const imagen = bloque.trim().match(/^!\[([^\]]*)\]\(([^)\s]+)(?:\s+"([^"]*)")?\)$/);
        if (imagen)
          return (
            <figure key={i} className="my-8 lg:-mx-32">
              <a href={imagen[2]} target="_blank" rel="noopener noreferrer" className="block">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={imagen[2]}
                  alt={imagen[1]}
                  loading="lazy"
                  className="w-full rounded-2xl border border-tierra/10 bg-white"
                />
              </a>
              {imagen[3] && <figcaption className="mt-2 text-center text-sm">{imagen[3]}</figcaption>}
            </figure>
          );
        if (esLista(bloque))
          return (
            <ul
              key={i}
              className={
                fuentes
                  ? "space-y-2 text-sm leading-relaxed"
                  : "list-disc space-y-2 pl-6 marker:text-oro"
              }
            >
              {bloque.split("\n").map((l, j) => (
                <li key={j}>{enLinea(l.trimStart().slice(2))}</li>
              ))}
            </ul>
          );
        return (
          <p
            key={i}
            className={
              fuentes
                ? "text-sm"
                : i === primerParrafo
                  ? "first-letter:float-left first-letter:mr-1 first-letter:mt-1 first-letter:font-serif first-letter:text-[3.75rem] first-letter:font-medium first-letter:leading-[0.75] first-letter:text-oro first-letter:text-tierra"
                  : undefined
            }
          >
            {enLinea(bloque)}
          </p>
        );
      })}
    </div>
  );
}
