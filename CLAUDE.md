# Sitio de Panorama Universal

Sitio en español rioplatense (voseo) de Panorama Universal. Producción: https://panorama-web-kappa.vercel.app

## Stack y deploy

- Next.js 16 (App Router, `params` es una Promise, páginas estáticas con `generateStaticParams`), React 19, Tailwind v4 (colores en `@theme`: `tierra`, `tierra-suave`, `crema`, `oro`, `oro-claro`), TypeScript. Fuentes Poppins y Lora.
- Repo `panoramauniversal/panorama-web`, rama `main`. Cada push a `main` se publica en Vercel.
- Vercel a veces no registra el push (sin estado en el commit). Si a los ~5 min no hay estado, hacer un commit vacío y volver a pushear. Verificar siempre el sitio publicado con `curl`.
- Antes de pushear: `npm run build`.

## Contenido y dónde se edita

- `app/content.ts`: textos de la portada, redes, links (`formularioVoluntariado`, `formularioEscribir` vacío hasta que haya formulario), menú.
- `app/equipo.ts`: áreas e integrantes (nombre, cargo, bio, foto, linkedin, instagram). Fotos en `public/equipo/`, cuadradas 600×600 y centradas en la cara.
- `content/notas/*.md`: una nota por archivo, con encabezado `titulo`, `fecha` (AAAA-MM-DD), `region` (obligatoria, una de: Argentina, América del Sur, Centroamérica y Caribe, América del Norte, Europa, Medio Oriente, África, Asia, Global; se usa en las tarjetas y en el filtro de /notas), `autores` (separados por `,`, ` y ` o ` e `), `colaboracion` (opcional), `resumen`. Cuerpo con `## subtítulos`, párrafos, `**negrita**`, `*cursiva*`.
- `app/voluntarios.ts`: voluntarios (nombre, área, foto/redes opcionales). Se ven en `/equipo/voluntariado/voluntarios`, solo enlazada desde el botón "Nuestros voluntarios" de Voluntariado.
- `app/notas/autores.ts`: redes de cada autor por nombre (`redesAutores`). La búsqueda ignora tildes.
- Páginas: portada (`app/page.tsx`: inicio, últimas notas, quiénes somos, por qué, qué hacemos, comunidad, sumate), `/notas`, `/notas/[slug]`, `/notas/autores`, `/notas/autores/[slug]`, `/equipo`, `/equipo/[slug]`, `/equipo/voluntariado`, `/equipo/voluntariado/voluntarios`. En `/notas`: cabecera, "Última nota" destacada arriba, botones para filtrar por región, la grilla del año elegido y los botones de año abajo de todo (`#2024` en la dirección; al cambiar de año se vuelve a "Todas").

## Decisiones ya tomadas

- No mencionar que Panorama es una asociación civil ni incluir la "palabra del presidente".
- No hay sección de pilares (se eliminó).
- Notas: cada una lleva una imagen de portada (`imagen`, `credito`, `creditoUrl` en el encabezado; archivo en `public/notas/<slug>.webp`, 1200×675, ~100 KB). Solo imágenes de uso libre (Wikimedia Commons, dominio público, CC0, CC BY, CC BY-SA), nunca fotos de medios/agencias. No usar placas de Instagram, salvo que el equipo pase una pieza propia para usar de portada (ej. nota de Lula, recortada a ancho completo; sin crédito). Fotos propias que pase el equipo van sin crédito. Crédito: "Foto: Autor / Wikimedia Commons (licencia)" o "/ Flickr (licencia)", limpiando autores raros ("Own work", URLs, "from Ciudad"). No repetir la misma imagen en dos notas. Si el título nombra a una persona, esa persona tiene que aparecer en la foto (regla vigente desde la tanda de marzo–junio de 2026; las ya publicadas antes quedan como se eligieron). Las notas de Substack no se cargan.
- Resto del sitio (rediseño terminado en nov. 2026, publicado sección por sección con el ok del usuario): todas las páginas internas usan `CabeceraPagina` (cabecera oscura con líneas, círculo dorado, etiqueta sin números y título con la cursiva adelante). /notas con "*Última* nota", filtro por región y años abajo; nota individual con foto sobre el borde, primera letra destacada, subtítulos en cursiva y ficha "Escribió esta nota"; Autores con buscador y "Escribe sobre"; Equipo y áreas sin numeración; Voluntariado sin numeración en "Qué te ofrecemos" (los pasos de "Paso a paso" sí van numerados). El usuario no quiere cantidades en las etiquetas ni numeraciones decorativas.
- Portada (rediseño nov. 2026, mezcla del diseño original y el mockup del equipo): hero oscuro con líneas verticales y círculos dorados, etiquetas arriba, "Entendé el mundo / *que viene.*" grande (única excepción: cursiva al final), botones "Leer las notas" y "Conocenos" y el logo. Últimas notas en tarjetas redondeadas con foto, fecha corta y región. Resto de secciones con el estilo original (etiquetas con rayita, bloques redondeados, "Qué hacemos" oscuro con números en cursiva). Títulos de sección con las primeras palabras en cursiva serif dorada y el resto en negrita (componente `Titulo`, prop `cursiva`; `sobreOro` sobre fondo dorado). Footer con "Panorama / *Universal*" grande. Mantener todas las imágenes que ya tiene el sitio.
- Header y footer: logos (SVG de Simple Icons, `app/iconos.tsx`) de Instagram, TikTok y LinkedIn en vez de nombres.
- Áreas de equipo con más de 2 integrantes (Equipo Directivo): integrantes primero en 3 columnas a lo ancho, después "Qué hacemos".
- `<html data-scroll-behavior="smooth">` es necesario para que Next no deje la página a mitad de scroll al navegar.
- Bios de equipo y voluntarios: no repetir el cargo ni el área de Panorama (ya figuran en la tarjeta). Largo parecido entre todas.
- El autor de cada nota sale del cronograma. Si no figura, preguntar en vez de firmar como "Equipo Panorama Universal".

## Pendientes

- Imágenes de notas: todas las notas tienen portada (2024 completado en octubre 2026). Falta la revisión general con el equipo; el usuario pide cambios puntuales. Método para notas nuevas: buscar candidatas en Wikimedia Commons (el usuario prefiere Commons, no Openverse), armar hoja de contactos, elegir una, publicar. Scripts en `scripts/imagenes/` (copiarlos al scratchpad y correrlos con `python3 -I` desde ahí): `candidatas.py` (Wikimedia; limita mucho, 429, tarda), `ov_candidatas.py` (Openverse/Flickr, solo si se pide), `agregar.py` (archivo puntual de Commons), `aplicar.py carpeta repo slug=índice[:altura 0-1][:autor]`. Dominios habilitados: commons/upload/thumb.wikimedia.org, api.openverse.org, live.staticflickr.com. Si el título nombra a dos personas sin foto juntas, se puede componer mitad y mitad (ej. vicepresidentes Vance/Walz).
- Falta LinkedIn (solo pasaron el nombre, pedir link): Lourdes Torres, Cecile Fabian-Fränkel (voluntarias), Ivo Trošelj, Elvira Zavalía, Máximo Galliani (autores).

- Voluntarios: cargados Comunicación y Diseño, Académica, Lucia Sol Martin y Martina Ayelén Rein (Asuntos Institucionales y Proyectos). Faltan el resto de las secretarías. Si el nombre de firma de notas difiere, usar el campo `autor`.

- Vincular el botón "¿Querés escribir en Panorama?" cuando exista el formulario.
- Autores sin ninguna red: Nahuel Nores (confirmado en la planilla "Autores sin redes - Notas Panorama"). Kevin Bryan no tiene LinkedIn. Para cuentas institucionales (geograficahistoria1, internacionalizarse) se usa la personal del autor. Karina Herrera no figura en la planilla y sigue sin redes (preguntar).
- Notas para revisar por tener versión extensa o borradores en el documento: Motosierra en Vietnam, Caos en Nepal, Alianza China–Corea–Japón, Reunión OCS, Tercera Era Nuclear, Artemis II, Acuerdo Argentina–EEUU.
- Mapas mensuales ("Mapa de Enero…" en el cronograma, sin documento): todavía no están en el sitio; el equipo quiere sumarlos (próximo trabajo). Del resto de lo marcado "Publicado" y no subido (Substack/Politicly, Argentina vs Suiza) no interesa nada.
- Fuente de las notas: hoja "Cronograma y temáticas abordadas" en el Drive (cada fila enlaza al documento de la publicación).
