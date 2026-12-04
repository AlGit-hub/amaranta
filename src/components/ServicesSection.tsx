import { ArrowUpRight, MessageCircle } from 'lucide-react';
import { SERVICIOS_TIENDA, STORE_CONFIG } from '../data/products';
import { buildWhatsAppServiceQuoteUrl } from '../utils/catalog';

export function ServicesSection() {
  return (
    <section
      id="servicios"
      aria-labelledby="servicios-heading"
      className="scroll-mt-28 md:scroll-mt-20 bg-[#F2EFE7]/80 border-y border-[#1B2A4A]/10 py-14 sm:py-16 lg:py-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[#5C4678]">
            Atención inmediata en {STORE_CONFIG.direccion}
          </p>
          <h2
            id="servicios-heading"
            className="mt-2 font-display font-bold text-2xl sm:text-3xl lg:text-4xl tracking-tight text-[#1B2A4A] [text-wrap:balance]"
          >
            Servicios en tienda para tus tareas, documentos y oficina
          </h2>
          <p className="mt-3 text-base text-[#1B2A4A]/70 leading-relaxed">
            Envíanos tus archivos por WhatsApp antes de llegar y los tendremos
            listos para recoger en nuestra sede en Caicedonia.
          </p>
        </div>

        <div className="mt-8 sm:mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {SERVICIOS_TIENDA.map((service, index) => {
            const whatsappUrl = buildWhatsAppServiceQuoteUrl(service);
            const editorialNum = String(index + 1).padStart(2, '0');

            return (
              <article
                key={service.id}
                className="bg-white rounded-2xl border border-[#1B2A4A]/10 p-5 sm:p-6 flex flex-col justify-between transition-all duration-150 hover:-translate-y-0.5 hover:shadow-md"
              >
                <div>
                  <div className="flex items-baseline justify-between gap-3">
                    <span className="font-display font-bold text-sm text-[#C83E2E] tabular-nums">
                      {editorialNum}.
                    </span>
                    <span className="text-xs font-semibold text-[#1B2A4A]/65 tabular-nums whitespace-nowrap">
                      {service.precioReferencia}
                    </span>
                  </div>

                  <h3 className="mt-2 font-display font-bold text-xl text-[#1B2A4A]">
                    {service.nombre}
                  </h3>

                  <p className="mt-2 text-sm font-medium text-[#1B2A4A]/85 leading-relaxed">
                    {service.resumen}
                  </p>
                  <p className="mt-1.5 text-sm text-[#1B2A4A]/65 leading-relaxed">
                    {service.detalle}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-[#1B2A4A]/8">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Cotizar ${service.nombre} por WhatsApp`}
                    className="min-h-[44px] w-full px-4 py-2.5 rounded-xl bg-[#FAF9F6] hover:bg-[#128C4E] text-[#1B2A4A] hover:text-white border border-[#1B2A4A]/15 hover:border-[#128C4E] font-semibold text-sm inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#128C4E]"
                  >
                    <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Cotizar por WhatsApp</span>
                    <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
