// Redes de quienes escriben las notas, por nombre tal como figura en "autores".
// Instagram va sin @; LinkedIn, con el link completo.
// Para autores que no son del equipo se puede sumar `foto` (en public/equipo/, 600×600)
// y `bio` (se muestra en su página de autor).

export type Redes = { instagram?: string; linkedin?: string; foto?: string; bio?: string };

export const redesAutores: Record<string, Redes> = {
  "Adrián Tuninetti": { instagram: "adrian.tuninetti", linkedin: "https://www.linkedin.com/in/adri%C3%A1n-tuninetti-432209393/" },
  "Agostina Granero": { instagram: "agosgranero22", linkedin: "https://www.linkedin.com/in/agostinagranerovocos/" },
  "Agostina Granero Vocos": { instagram: "agosgranero22", linkedin: "https://www.linkedin.com/in/agostinagranerovocos/" },
  "Agustín Bazán": { instagram: "agu.bz" },
  "Agustín Dal Ri": { instagram: "dalriagus" },
  "Aldo López": { instagram: "aldojavierlopez2024" },
  "Aquiles Gonzalez Sviatschi": { instagram: "itsaquilesok", linkedin: "https://www.linkedin.com/in/aquiles-gonz%C3%A1lez-sviatschi-03720620b/" },
  "Alexis Sanchez": { instagram: "alesanchez320" },
  "Camila Turner": { instagram: "turnercamila" },
  "Candela Mascetti": { instagram: "candemascetti" },
  "Celeste Arambarri": { instagram: "celestearambarri" },
  "Daniela Araque": { instagram: "elacarolinaa", linkedin: "https://www.linkedin.com/in/danielaaraque/" },
  "Delfina Campos Bianchi": { instagram: "delfiicamposb" },
  "Elvira Zavalía": { instagram: "elvirazavalia" },
  "Eva Morales": { instagram: "evaa.moraales" },
  "Facundo Mosovich García": { instagram: "facu_mosovich" },
  "Felipe Barrientos": {
    instagram: "felipebar.rrii",
    linkedin: "https://www.linkedin.com/in/felipe-daniel-b-b549b4178/",
    foto: "/equipo/felipe-barrientos.jpg",
    bio: "Licenciado en Relaciones Internacionales (UCASAL) y analista político. Escribe sobre geopolítica, política económica y seguridad regional, e investiga paradiplomacia y cooperación internacional.",
  },
  "Florencia Castelli": { instagram: "flor_.castelli" },
  "Franco de Reyes": { instagram: "franndereyess" },
  "Gabriela Alfonzo": { instagram: "gaby_rrii", linkedin: "https://www.linkedin.com/in/gaby-alfonzo/" },
  "Gonzalo Bañez": { instagram: "gonzabanez" },
  "Guillermo Dellatorre": { instagram: "guillermodellatorre", linkedin: "https://www.linkedin.com/in/guillermoenriquedellatorre/" },
  "Ian Birnie": { instagram: "ian_birnie13", linkedin: "https://www.linkedin.com/in/ianbirnie/" },
  "Iara Sofía Santoro": { instagram: "iarusantoro", linkedin: "https://www.linkedin.com/in/iarasantoro" },
  "Ignacio Casco": { instagram: "igna_c" },
  "Ignacio Milman": { instagram: "nachomilman" },
  "Ivo Trošelj": { instagram: "_ivotroselj" },
  "Jerónimo Zarlenga": { instagram: "jero_zarlenga" },
  "Joaquín Campoy": { instagram: "joaco_campoy_" },
  "José Schleifer": { instagram: "josescheifler" },
  "Juan Francisco Cruz": { instagram: "juancruz.4" },
  "Juan Pablo Murray": { instagram: "murrayjuanpablo" },
  "Julián Arce": { instagram: "julian.aarce", linkedin: "https://www.linkedin.com/in/arcejulian2/" },
  "Justina Mattos": { instagram: "justimattoss" },
  "Katia Gavric": { instagram: "katiagavric" },
  "Kevin Bryan": { instagram: "skaybryan" },
  "Lara Milewicz": { instagram: "laraamile" },
  "Lautaro Badilla Gomez": { instagram: "lautarobadillagomez" },
  "Lourdes Torres": { instagram: "louu.torres" },
  "Luca Nava": { instagram: "lucaa.nava", linkedin: "https://www.linkedin.com/in/luca-nava-30aa08286/" },
  "Lucas Carone": {
    instagram: "lucascarone",
    foto: "/equipo/lucas-carone.jpg",
    bio: "Maestrando en Política y Economía Internacional en la Universidad de San Andrés. Licenciado en Ciencias Políticas y Licenciado en Relaciones Internacionales con medalla de oro por la Universidad Católica Argentina (UCA). Coordinador Académico del CARI. Junior Research Fellow (European Institute of Policy Research & Human Rights).",
  },
  "Lucas Sachetto": { instagram: "lucas01.exe" },
  "Lucia Brizuela": { instagram: "lubrizuela_" },
  "Luciana Navarro": { instagram: "luu.n_", linkedin: "https://www.linkedin.com/in/luciananavarrolkdn/" },
  "Lucía Castillo Jerez": { instagram: "pupicastilloo_", linkedin: "https://www.linkedin.com/in/lucia-castillo-jerez/" },
  "Lucía Cobían": { instagram: "lucia.cobian" },
  "Lucía Franco": { instagram: "lulu_franco" },
  "Maria Belén Bocassi": { instagram: "marubocassi" },
  "Mariano Ratto": { instagram: "marianortt" },
  "Martina Christensen": { instagram: "manichristensen" },
  "Martina Sgromo": { instagram: "martu_sgromo", linkedin: "https://www.linkedin.com/in/martina-sgromo-2261a623a/" },
  "Martina Yannone": { instagram: "martuyannone", linkedin: "https://ar.linkedin.com/in/martinayannone" },
  "María Eugenia Silva": { instagram: "eugee.silvaa", linkedin: "https://www.linkedin.com/in/maria-eugenia-silva-a50385276/" },
  "Matias Gonzalez": {
    instagram: "mati.gonzzalez",
    linkedin: "https://www.linkedin.com/in/matias-gonzalez-6b98a326a/",
    foto: "/equipo/matias-gonzalez.jpg",
    bio: "Licenciado en Ciencias Políticas y en Relaciones Internacionales (UCA). Miembro y Coordinador del Área de Redacción y Revista de CEDEMA.",
  },
  "Matias Leibovich": { instagram: "matiasleibovich", linkedin: "https://www.linkedin.com/in/matias-leibovich-4a6a5917b/" },
  "Matías Moretti": { instagram: "matimoretti1", linkedin: "https://www.linkedin.com/in/matias-moretti/" },
  "Maximiliano Buteler": { instagram: "maximilianobuteler", linkedin: "https://www.linkedin.com/in/maximiliano-buteler/" },
  "Melina Antebi": { instagram: "meliantebi" },
  "Milagros Larsen": { instagram: "milii_larsen" },
  "Milagros Portilla": { instagram: "milaporti", linkedin: "https://www.linkedin.com/in/milagros-portilla-4b19bb317/" },
  "Máximo Galliani": { instagram: "maxigalliani_" },
  "Máximo González Cabañas": { instagram: "maxigc__" },
  "Natalia Luers": { instagram: "nati.luers", linkedin: "https://www.linkedin.com/in/natalia-luers/" },
  "Octavio Sánchez Piedrabuena": { instagram: "martinn.snc", linkedin: "https://www.linkedin.com/in/octavio-mart%C3%ADn-sanchez-piedrabuena-965093361/" },
  "Ornella Ramírez": { instagram: "orneramirez", linkedin: "https://www.linkedin.com/in/ornella-ramirez-4370a4313" },
  "Pablo Azcurra Arndt": { instagram: "diewuste_wachst" },
  "Pedro Gil Rodríguez": { instagram: "pedrorodriguezg" },
  "Santiago Provensale": { instagram: "santiproven8", linkedin: "https://www.linkedin.com/in/santiagojavierprovensale/" },
  "Santiago Simons": { instagram: "santisimons", linkedin: "https://www.linkedin.com/in/santiago-simons/" },
  "Santiago Soratti": { instagram: "santiagosoratti" },
  "Sofía Burgos": { instagram: "sofia.p.burgos", linkedin: "https://www.linkedin.com/in/sofiapilarburgos/" },
  "Sofia Celiz": { instagram: "sofiaceliz__" },
  "Sofia Kasirer": { instagram: "sofikasirer" },
  "Sofia Selser": { instagram: "sofiselser" },
  "Sofía Fertitta": { instagram: "sofifertitta_", linkedin: "https://www.linkedin.com/in/sofia-belen-fertitta-650078249/" },
  "Sofía del Carril": { instagram: "sofia.delcarril" },
  "Stefano Boubeta": { instagram: "stefboubeta", linkedin: "https://www.linkedin.com/in/stefano-boubeta" },
  "Tomás Cot": { instagram: "tomascot_", linkedin: "https://www.linkedin.com/in/tomas-cot/" },
  "Tomás Gabriel Barrera": { instagram: "guajira.cosmica" },
  "Tomás Pereiro": { instagram: "tomas.pereiro" },
  "Tomás Vallica": { instagram: "tom.vallica", linkedin: "https://www.linkedin.com/in/tom%C3%A1s-vallica-75612531b/" },
  "Valentina Campagna": { instagram: "valentinacam__", linkedin: "https://www.linkedin.com/in/valecampagna/" },
  "Valentina Silva": { instagram: "valu.sillva" },
  "Valentino Dalla Valle": { instagram: "valendv" },
  "Williams Rodriguez": { instagram: "rodriguezwilliams" },
};
// Separa "Ana Pérez, Juan Gómez y Sofía Ruiz" en una lista de nombres.
export function separarAutores(autores: string) {
  return autores
    .split(/,\s*|\s+[ye]\s+(?=[A-ZÁÉÍÓÚ])/)
    .map((a) => a.trim())
    .filter(Boolean);
}

export function slugAutor(nombre: string) {
  return nombre
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

// Busca las redes por nombre, sin importar tildes ni mayúsculas.
export function redesDe(nombre: string): Redes | undefined {
  const slug = slugAutor(nombre);
  const clave = Object.keys(redesAutores).find((n) => slugAutor(n) === slug);
  return clave ? redesAutores[clave] : undefined;
}
