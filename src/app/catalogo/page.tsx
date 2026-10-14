import type { Metadata } from "next";
import CatalogoCliente from "@/components/CatalogoCliente";
import { CATEGORIAS, type Categoria } from "@/data/productos";
import { getProductos } from "@/lib/catalogo";

export const metadata: Metadata = {
  title: "Catálogo — camisas y pantalones de algodón",
  description:
    "Camisas y pantalones de algodón, hechos a mano en Valladolid, Yucatán. " +
    "Envíos a todo México.",
  alternates: { canonical: "/catalogo" },
  openGraph: {
    type: "website",
    url: "/catalogo",
    title: "Catálogo · Shaula Tulum",
    description: "Camisas y pantalones de algodón, hechos a mano en Valladolid, Yucatán.",
  },
};

export default async function CatalogoPage({
  searchParams,
}: {
  searchParams: Promise<{ categoria?: string }>;
}) {
  const [{ categoria }, productos] = await Promise.all([searchParams, getProductos()]);
  const valida = CATEGORIAS.some((c) => c.slug === categoria);

  return (
    <div className="px-5 sm:px-8">
      <div className="mx-auto max-w-6xl pb-2 pt-12">
        <h1 className="display-md text-[32px] text-tinta sm:text-[40px]">Catálogo</h1>
      </div>

      <CatalogoCliente
        productos={productos}
        categoriaInicial={valida ? (categoria as Categoria) : "todas"}
      />
    </div>
  );
}
