import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Quiénes somos — moda lenta hecha a mano en Tulum",
  description:
    "Shaula Tulum nació en Tulum en 2022: ropa elegante y cómoda de algodón, hecha a mano en Valladolid, Yucatán. " +
    "Colores que se fusionan con el entorno, la esencia y el gusto de cada persona. Moda lenta para el calor del Caribe y de la ciudad.",
  alternates: { canonical: "/nosotros" },
  openGraph: { type: "article", url: "/nosotros", title: "Quiénes somos · Shaula Tulum" },
};

/* Lo que la marca defiende: cómo hace las cosas. */
const VALORES = [
  ["Algodón", "Trabajamos con algodón: respira, se siente bien sobre la piel y envejece con dignidad."],
  ["Hecho a mano", "La producción es artesanal: cada prenda pasa por las manos de alguien, y se nota en los detalles."],
  ["Moda lenta", "Proponemos comprar menos y mejor. Consumir de manera consciente es la forma de cuidar el medio ambiente de la contaminación que deja el fast fashion."],
  ["Piezas que no se repiten", "Colecciones pequeñas y stock limitado: cuando una pieza se acaba, puede no volver."],
];

export default function NosotrosPage() {
  return (
    <>
      <section className="relative isolate flex min-h-[52vh] items-end overflow-hidden border-b border-arena">
        <Image
          src="/media/camisas-percha-2.jpg"
          alt="Percha con camisas Shaula Tulum en sus distintos tonos, al sol"
          fill priority sizes="100vw"
          className="-z-10 object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-tinta/92 from-15% via-tinta/62 via-50% to-transparent" aria-hidden />
        <div className="mx-auto w-full max-w-6xl px-5 pb-12 pt-24 sm:px-8 sm:pb-16">
          <p className="eyebrow inline-flex items-center rounded-full bg-tinta/80 px-3.5 py-1.5 text-cal backdrop-blur-[2px]">Quiénes somos</p>
          <h1 className="display-xl mt-4 max-w-[16ch] text-[36px] font-medium leading-[1.04] text-cal sm:text-[56px]">
            Un estilo que busca resaltar tu esencia natural.
          </h1>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
        <div className="medida space-y-5 text-[16px] leading-relaxed text-tinta">
          <p>
            En Shaula creemos que la verdadera elegancia está en la comodidad de una
            prenda y en cómo nos hace sentir, más que en lo estético. Por eso no
            seguimos la corriente de la moda contemporánea, que limita y condiciona:
            buscamos lo contrario, que cada quien resalte su propia esencia.
          </p>
          <p>
            La marca nació en Tulum en 2022 con esa idea: vestir con ropa elegante y
            confortable a la vez. Las prendas se elaboran de forma artesanal en
            Valladolid, Yucatán.
          </p>
          <p>
            Son prendas de estilo atemporal y versátil, que acompañan a quien las
            lleva sin robarle protagonismo. De raíz masculina pero sin etiquetas,
            cualquiera puede hacerlas suyas. Son frescas para el calor y la humedad
            del Caribe mexicano, y también para el ritmo de las grandes ciudades. Los
            Colores que se fusionan con el entorno, la esencia y el gusto de cada persona.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
        <p className="eyebrow">Nuestros valores</p>
        <h2 className="display-md mt-1.5 max-w-[24ch] text-[27px] leading-tight text-tinta sm:text-[32px]">
          Cómo hacemos las cosas.
        </h2>
        <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {VALORES.map(([t, d]) => (
            <div key={t} className="border-t border-arena pt-4">
              <h3 className="font-display text-[18px] text-tinta">{t}</h3>
              <p className="mt-2 text-[14px] leading-relaxed text-sombra">{d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Dos fotos de taller: la pila doblada y el detalle del botón, que es
          donde se ve que hay mano y no máquina. */}
      <section className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-3 sm:grid-cols-2 sm:gap-4">
          {[
            { src: "/media/camisas-dobladas-4.jpg", alt: "Camisas dobladas en tonos verde, mostaza y rosa" },
            { src: "/media/pantalones-grupo-1.jpg", alt: "Pantalones de pinzas doblados, en negro, arena, terracota y olivo" },
          ].map((f) => (
            <div key={f.src} className="relative aspect-[5/4] overflow-hidden rounded-[3px] ring-1 ring-inset ring-black/[0.07]">
              <Image src={f.src} alt={f.alt} fill sizes="(max-width: 639px) 100vw, 50vw" className="object-cover" />
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
        <div>
          <Link
            href="/catalogo"
            className="inline-flex min-h-12 items-center rounded-full bg-madera px-7 text-[15px] text-cal transition-colors hover:bg-tinta"
          >
            Ver el catálogo
          </Link>
        </div>
      </section>
    </>
  );
}
