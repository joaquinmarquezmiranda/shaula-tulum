/* La franja con lo que tranquiliza antes de escribir: dónde se hace, cuánto
   cuesta el envío y cómo se atiende. Va en el inicio y en cada ficha. */
export default function FranjaConfianza({ className = "" }: { className?: string }) {
  return (
    <div className={`border-y border-arena bg-cal-hondo ${className}`}>
      <p className="mx-auto max-w-6xl px-5 py-4 text-center text-[13.5px] leading-relaxed text-sombra sm:px-8">
        Hecho a mano en Valladolid, Yucatán · Envío gratis en México desde 2 prendas · Atención por WhatsApp
      </p>
    </div>
  );
}
