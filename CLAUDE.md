# Sitio de Panorama Universal

Sitio en español rioplatense (voseo) de Panorama Universal. Producción: https://www.panoramauniversal.com.ar (panorama-web-kappa.vercel.app redirige ahí). El entorno de Claude "panorama-web" permite ese dominio para verificar con `curl`

## Stack y deploy

- Next.js 16 (App Router, `params` es una Promise, páginas estáticas con `generateStaticParams`), React 19, Tailwind v4 (colores en `@theme`: `tierra`, `tierra-suave`, `crema`, `oro`, `oro-claro`), TypeScript. Fuentes Poppins y Lora.
- Repo `panoramauniversal/panorama-web`, rama `main`. Cada push a `main` se publica en Vercel.
- Vercel a veces no registra el push (sin estado en el commit). Si a los ~5 min no hay estado, hacer un commit vacío y volver a pushear. Verificar siempre el sitio publicado con `curl`.
- Antes de pushear: `npm run build`.

## Contenido y dónde se edita

- `app/content.ts`: textos de la portada, redes, links (`formularioVoluntariado`, `formularioEscribir`, el formulario "¿Querés escribir en Panorama Universal?" del Drive), menú.
- `app/equipo.ts`: áreas e integrantes (nombre, cargo, bio, foto, linkedin, instagram). Fotos en `public/equipo/`, cuadradas 600×600 y centradas en la cara.
- `content/notas/*.md`: una nota por archivo, con encabezado `titulo`, `fecha` (AAAA-MM-DD), `region` (obligatoria, una de: Argentina, América del Sur, Centroamérica y Caribe, América del Norte, Europa, Medio Oriente, África, Asia, Global; se usa en las tarjetas y en el filtro de /notas), `autores` (separados por `,`, ` y ` o ` e `), `colaboracion` (opcional), `resumen`. Cuerpo con `## subtítulos`, párrafos, `**negrita**`, `*cursiva*`, enlaces `[texto](url)`, listas con `- ` e imágenes dentro del texto en un párrafo propio `![descripción](/notas/<slug>-algo.webp "epígrafe opcional")` (más anchas que el texto en pantallas grandes; se abren en grande al tocarlas). Lo que va después de `## Fuentes` se muestra en letra chica (las notas largas de la plantilla nueva "web + Instagram" se cargan completas, con su estructura y la lista de fuentes con enlaces; dic. 2026).
- `app/voluntarios.ts`: voluntarios (nombre, área, foto/redes opcionales). Se ven en `/equipo/voluntariado/voluntarios`, solo enlazada desde el botón "Nuestros voluntarios" de Voluntariado.
- `app/notas/autores.ts`: redes de cada autor por nombre (`redesAutores`). La búsqueda ignora tildes.
- `app/mapas/datos.ts`: mapas del mes (año, mes, título, bajada, región, centro y zoom del acercamiento, puntos, países pintados en `grupos` (nombres en inglés de world-atlas, ej. julio: derecha/izquierda),  cifras, autores, copy del posteo en `texto`, `fuente`). La placa va en `public/mapas/AAAA-MM.webp` (se toma sola). El mapa del mundo se dibuja al compilar (`app/mapas/geo.ts`, d3-geo + world-atlas 110m). Para sumar un mes: agregar la entrada y la placa. Fuentes: carpeta "MAPA DEL MES" del Drive, documento "INVESTIGACIONES PARA LOS REELS Y MAPAS" y los copys de Instagram que pasa el usuario. Contrastar las cifras con fuentes oficiales (ej. EIA/AIE para Ormuz: más de un cuarto del petróleo por mar, no 35%).
- Páginas: portada (`app/page.tsx`: inicio, últimas notas, mapa del mes, quiénes somos, por qué, comunidad, sumate), `/mapas` (mapa del mundo interactivo por año; `/mapas#2026-10` abre ese mes), `/notas`, `/notas/[slug]`, `/notas/autores`, `/notas/autores/[slug]`, `/equipo`, `/equipo/[slug]`, `/equipo/voluntariado`, `/equipo/voluntariado/voluntarios`. En `/notas`: cabecera, "Última nota" destacada arriba, botones para filtrar por región, la grilla del año elegido y los botones de año abajo de todo (`#2024` en la dirección; al cambiar de año se vuelve a "Todas").

## Decisiones ya tomadas

- No mencionar que Panorama es una asociación civil ni incluir la "palabra del presidente".
- No hay sección de pilares (se eliminó).
- Notas: cada una lleva una imagen de portada (`imagen`, `credito`, `creditoUrl` en el encabezado; archivo en `public/notas/<slug>.webp`, 1200×675, ~100 KB). Solo imágenes de uso libre (Wikimedia Commons, dominio público, CC0, CC BY, CC BY-SA), nunca fotos de medios/agencias. No usar placas de Instagram, salvo que el equipo pase una pieza propia para usar de portada (ej. nota de Lula, recortada a ancho completo; sin crédito). Fotos propias que pase el equipo van sin crédito. Crédito: "Foto: Autor / Wikimedia Commons (licencia)" o "/ Flickr (licencia)", limpiando autores raros ("Own work", URLs, "from Ciudad"). No repetir la misma imagen en dos notas. Si el título nombra a una persona, esa persona tiene que aparecer en la foto (regla vigente desde la tanda de marzo–junio de 2026; las ya publicadas antes quedan como se eligieron). Las notas de Substack no se cargan.
- Resto del sitio (rediseño terminado en nov. 2026, publicado sección por sección con el ok del usuario): todas las páginas internas usan `CabeceraPagina` (cabecera oscura con líneas, círculo dorado, etiqueta sin números y título con la cursiva adelante). /notas con "*Última* nota", filtro por región y años abajo; nota individual con foto sobre el borde, primera letra destacada, subtítulos en cursiva y ficha "Escribió esta nota"; Autores con buscador y "Escribe sobre"; Equipo y áreas sin numeración; Voluntariado sin numeración en "Qué te ofrecemos" (los pasos de "Paso a paso" sí van numerados). El usuario no quiere cantidades en las etiquetas ni numeraciones decorativas.
- Portada (rediseño nov. 2026, mezcla del diseño original y el mockup del equipo): hero oscuro con líneas verticales y círculos dorados, etiquetas arriba, "Entendé el mundo / *que viene.*" grande (única excepción: cursiva al final), botones "Leer las notas" y "Conocenos" y el logo. Últimas notas en tarjetas redondeadas con foto, fecha corta y región. Resto de secciones con el estilo original (etiquetas con rayita, bloques redondeados, "Qué hacemos" oscuro con números en cursiva). Títulos de sección con las primeras palabras en cursiva serif dorada y el resto en negrita (componente `Titulo`, prop `cursiva`; `sobreOro` sobre fondo dorado). Footer con "Panorama / *Universal*" grande. Mantener todas las imágenes que ya tiene el sitio.
- Mapas (dic. 2026): la sección "Qué hacemos" de la portada se sacó; en su lugar va "Mapa del mes" (debajo de las últimas notas), con el mapa del mundo animado, el último mapa y el botón "Explorar los mapas". En el menú, "Mapas" reemplazó a "Qué hacemos". En /mapas cada mes tiene su placa (se amplía al tocarla), la ficha con "Hizo/Hicieron este mapa" y el copy completo abajo.
- Header y footer: logos (SVG de Simple Icons, `app/iconos.tsx`) de Instagram, TikTok y LinkedIn en vez de nombres.
- Áreas de equipo con más de 2 integrantes (Equipo Directivo): integrantes primero en 3 columnas a lo ancho, después "Qué hacemos".
- `<html data-scroll-behavior="smooth">` es necesario para que Next no deje la página a mitad de scroll al navegar.
- Bios de equipo y voluntarios: no repetir el cargo ni el área de Panorama (ya figuran en la tarjeta). Largo parecido entre todas.
- El autor de cada nota sale del cronograma. Si no figura, preguntar en vez de firmar como "Equipo Panorama Universal".

## Pendientes (actualizado 30/11/2026)

- **Mapas mensuales**: enero–noviembre completos (noviembre: PDF del carrusel que pasó el usuario; placa = primera slide). (mayo–octubre armados con los PDF de los carruseles del Drive y el documento de investigaciones). Diciembre ("El mundo en 2027") todavía no está definido. Del resto de lo marcado "Publicado" y no subido (Substack/Politicly, Argentina vs Suiza) no interesa nada.
- **Notas que vienen** (cronograma, hoja 2026): Elecciones en España de Santiago Simons (29/11, figura "Publicado" pero sin documento enlazado: preguntar), África de Lautaro Badilla Gomez con Repensar la Argentina y CEDEMA (21/12), Simpsons y Recap 2026 con Prisma. Subir solo las que estén en "Publicado".
- **Redes de autores**: falta LinkedIn (solo pasaron el nombre) de Lourdes Torres, Cecile Fabian-Fränkel, Ivo Trošelj, Elvira Zavalía y Máximo Galliani. Sin ninguna red: Nahuel Nores (confirmado) y Luisina Raimondi (preguntar). Karina Herrera no figura en la planilla (preguntar). Kevin Bryan no tiene LinkedIn. Para cuentas institucionales se usa la personal del autor.
- **Voluntarios**: cargados Comunicación y Diseño, Académica, Lucia Sol Martin y Martina Ayelén Rein; faltan las demás secretarías. Si el nombre de firma difiere, usar el campo `autor`.
- **Revisión con el equipo**: fotos de portada de las notas y regiones asignadas a las 147 notas viejas (asignadas por tema en nov. 2026).
- **Notas con versión extensa o borradores en el documento**: Motosierra en Vietnam, Caos en Nepal, Alianza China–Corea–Japón, Reunión OCS, Tercera Era Nuclear, Artemis II, Acuerdo Argentina–EEUU.
- **Next.js**: cada compilación avisa de una vulnerabilidad y pide actualizar; la primera vez corta la compilación ("SecurityFatalError") y al repetir `npm run build` pasa. No se actualizó; preguntar antes de hacerlo.
- **Ramas viejas** de mockups (`mockup-*`) ya publicadas: se pueden borrar si el usuario quiere.

## Cómo se trabaja

- Notas nuevas: leer la fila del cronograma ("Cronograma y temáticas abordadas" en el Drive; cada fila enlaza al documento), tomar el texto del documento (sin comentarios internos ni observaciones del editor; con la plantilla nueva "web + Instagram" se respeta el formato del documento y se incluyen las fuentes; en las viejas, sin bibliografía), autor y colaboración del cronograma, región según el tema, foto de Commons (método abajo). Si el primer párrafo repite el resumen, no repetirlo.
- Fotos de notas: buscar candidatas en Wikimedia Commons (el usuario prefiere Commons, no Openverse), armar hoja de contactos, elegir una, publicar. Scripts en `scripts/imagenes/` (copiarlos al scratchpad y correrlos con `python3 -I`): `candidatas.py` (Wikimedia; limita, 429, tarda), `ov_candidatas.py` (Openverse/Flickr, solo si se pide), `agregar.py` (archivo puntual), `aplicar.py carpeta repo slug=índice[:altura 0-1][:autor]` (la clave del cand.json tiene que ser el slug). Si el título nombra a dos personas sin foto juntas, se puede componer mitad y mitad.
- Fotos de equipo: cuadradas 600×600, con zoom parecido al de Stefano y Karina (cara y hombros llenando el cuadro).
- Cambios de diseño: armar mockup en una rama aparte, mandar capturas, publicar recién con el ok, de a una sección.
