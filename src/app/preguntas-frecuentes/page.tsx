import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Preguntas frecuentes — compras, envíos y cambios",
  description:
    "Cómo comprar, cuánto cuesta el envío, formas de pago, cambios y dónde se hacen las prendas de Shaula Tulum.",
  alternates: { canonical: "/preguntas-frecuentes" },
  openGraph: { type: "website", url: "/preguntas-frecuentes", title: "Preguntas frecuentes · Shaula Tulum" },
};

const PREGUNTAS = [
  ["¿Cómo compro?", "Escríbenos por WhatsApp con el modelo y el color que te gustan. Te confirmamos disponibilidad y te enviamos los datos de pago."],
  ["¿Cuánto cuesta el envío dentro de México?", "Con 1 prenda, el envío cuesta $230 MXN. Con 2 prendas o más, el envío es gratis. Enviamos por FedEx o DHL y tarda de 2 a 7 días hábiles."],
  ["¿Envían a Estados Unidos?", "Sí. Con 4 prendas o más, el envío es gratis. Con menos, te cotizamos el envío por WhatsApp."],
  ["¿Qué formas de pago aceptan?", "Transferencia bancaria, tarjeta con link de pago y Wise para pagos desde el extranjero."],
  ["¿Aceptan cambios o devoluciones?", "No hacemos devoluciones de dinero. Si tu prenda llega con un defecto de confección, la cambiamos sin costo. Si quieres cambiar de color o modelo, puedes hacerlo dentro de los 7 días posteriores a recibirla, con la prenda sin uso, pagando el envío de ida y de vuelta."],
  ["¿Por qué algunas piezas no vuelven?", "Trabajamos en colecciones pequeñas y con stock limitado. Cuando una pieza se acaba, puede no volver."],
  ["¿Dónde se hacen las prendas?", "Shaula nació en Tulum en 2022. Nuestras prendas se elaboran de forma artesanal en Valladolid, Yucatán."],
];

export default function PreguntasFrecuentesPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
      <p className="eyebrow">Antes de escribir</p>
      <h1 className="display-md mt-1.5 text-[32px] text-tinta sm:text-[40px]">Preguntas frecuentes</h1>

      <div className="medida mt-8">
        {PREGUNTAS.map(([p, r]) => (
          <div key={p} className="border-t border-arena py-6">
            <h2 className="font-display text-[19px] text-tinta">{p}</h2>
            <p className="mt-2 text-[15px] leading-relaxed text-sombra">{r}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
