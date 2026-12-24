import Image from "next/image";
import Link from "next/link";
import { Icono as IconoWhatsApp } from "@/components/BotonWhatsApp";
import FranjaConfianza from "@/components/FranjaConfianza";
import PrendaCard from "@/components/PrendaCard";
import { getProductos } from "@/lib/catalogo";
import { SITIO, enlaceWhatsApp, hayWhatsApp } from "@/lib/sitio";

export default async function Home() {
  const productos = await getProductos();

  return (
    <>
      {/* ══ Hero ══
          El perchero con todos los tonos juntos: es la foto que cuenta el
          negocio entero — una prenda, muchos colores. */}
      {/* svh y no vh: en el teléfono, vh cuenta la barra del navegador como
          si no existiera y el hero queda cortado hasta que se scrollea. */}
      <section className="relative isolate flex min-h-[80svh] items-end overflow-hidden border-b border-arena sm:min-h-[86svh]">
        <Image
          src="/media/camisas-percha-1.jpg"
          alt="Camisas Shaula Tulum colgadas al sol, en todos sus colores"
          fill
          priority
          sizes="100vw"
          className="-z-10 object-cover object-center"
        />
        {/* Doble velo: uno de abajo hacia arriba para que el texto se lea, otro
            desde la izquierda para sostener la columna en desktop.

            El velo llega hasta la mitad de la foto y ahí se corta: así el
            bloque de texto entero se apoya sobre una base pareja, en vez de
            que cada renglón pelee con la ropa que tenga detrás. Es la
            alternativa a ponerle sombra al texto, que sobre versalitas se
            ve como una mancha. */}
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-tinta/92 from-15% via-tinta/62 via-50% to-transparent" aria-hidden />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-tinta/55 via-tinta/15 to-transparent" aria-hidden />

        <div className="mx-auto w-full max-w-6xl px-5 pb-14 pt-28 sm:px-8 sm:pb-20">
          {/* Sombra en la volanta: en versalitas y sobre ropa clara, el velo del
              hero no alcanza. La sombra la despega de la foto sin tener que
              oscurecer la imagen entera. */}
          {/* Chapita y no texto suelto: en versalitas claras sobre ropa clara
              no hay velo que alcance, y ponerle sombra al texto se ve como una
              mancha. Un fondo propio se lee sobre cualquier foto y parece una
              decisión, que es lo que es. */}
          <p className="eyebrow inline-flex items-center rounded-full bg-tinta/80 px-3.5 py-1.5 text-cal backdrop-blur-[2px]">
            Tulum · Quintana Roo
          </p>
          <h1 className="display-xl mt-4 max-w-[18ch] text-[36px] font-medium leading-[1.04] text-cal sm:text-[58px]">
            La elegancia radica en la comodidad con la que vistes una prenda.
          </h1>
          <p className="mt-5 max-w-[34rem] text-[16px] leading-relaxed text-cal/95 sm:text-[18px]">
            Nacida en Tulum en 2022. Prendas elaboradas de forma artesanal en
            Valladolid, Yucatán. Estilo elegante y atemporal.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3 sm:gap-4">
            <Link
              href="/catalogo"
              className="flex min-h-12 items-center rounded-full bg-cal px-7 text-[15px] font-medium text-tinta transition-colors hover:bg-arena"
            >
              Ver catálogo
            </Link>
          </div>
          {/* Contacto directo, chico: está a mano sin competir con el
              botón del catálogo. */}
          <div className="mt-5 flex flex-wrap items-center gap-2.5 text-[14px] font-medium text-cal">
            {hayWhatsApp && (
              <a
                href={enlaceWhatsApp("Hola, les escribo desde la página de Shaula Tulum.")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 rounded-full border border-cal/35 bg-tinta/55 px-4 backdrop-blur-[2px] transition-colors hover:bg-tinta/80"
              >
                <IconoWhatsApp className="h-[18px] w-[18px]" />
                WhatsApp
              </a>
            )}
            <a
              href={SITIO.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-cal/35 bg-tinta/55 px-4 backdrop-blur-[2px] transition-colors hover:bg-tinta/80"
            >
              <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden focusable="false">
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
              </svg>
              @shaula_tulum
            </a>
          </div>
        </div>
      </section>

      <FranjaConfianza />

      {/* ══ Las prendas ══ */}
      <section className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
        <h2 className="display-md max-w-[20ch] text-[28px] font-medium leading-tight text-tinta sm:text-[38px]">
          Sets, camisas y pantalones.
        </h2>

        <div className="mt-9 grid gap-x-6 gap-y-10 sm:grid-cols-2">
          {productos.map((p, i) => <PrendaCard key={p.id} p={p} prioridad={i === 0} />)}
        </div>
      </section>
    </>
  );
}
