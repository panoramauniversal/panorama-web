import type { Metadata } from "next";
import { CabeceraPagina, Footer, Header } from "../components";
import { ALTO, ANCHO, getMundo } from "./geo";
import { MapaInteractivo } from "./mundo";

export const metadata: Metadata = {
  title: "Mapas | Panorama Universal",
  description: "El mapa del mes de Panorama Universal: los temas que miramos, en un mapa del mundo por año.",
};

export default function MapasPage() {
  const { tierra, reticula, contorno, mapas } = getMundo();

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
          mapas={mapas}
        />
      </main>
      <Footer />
    </>
  );
}
