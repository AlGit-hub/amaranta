import { useState } from 'react';
import { ArrowDown } from 'lucide-react';
import { STORE_CONFIG } from '../data/products';

export function HeroBanner() {
  const [heroError, setHeroError] = useState(false);

  return (
    <section
      id="inicio"
      className="border-b border-[#1B2A4A]/8 bg-[#FAF9F6]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Columna de contenido */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-sm font-medium text-[#5C4678] mb-3">
              Caicedonia, Valle del Cauca · Envíos a toda Colombia
            </p>

            <h1 className="font-display font-extrabold text-[clamp(2rem,4vw,3.35rem)] leading-[1.08] tracking-tight text-[#1B2A4A] [text-wrap:balance]">
              Todo para el regreso a clases, tu oficina y tus proyectos
            </h1>

            <p className="mt-4 sm:mt-5 text-base sm:text-lg leading-relaxed text-[#1B2A4A]/75 max-w-xl">
              Útiles escolares, artículos de oficina, arte y cacharrería con
              calidad seleccionada, precios justos y despacho seguro a cualquier
              ciudad del país. Arma tu lista y envíala directo por WhatsApp.
            </p>

            <div className="mt-6 sm:mt-8 flex flex-wrap items-center gap-4 sm:gap-6">
              <a
                href="#catalogo"
                className="min-h-[48px] px-7 py-3 rounded-xl bg-[#C83E2E] hover:bg-[#AE3224] text-white font-semibold text-sm sm:text-base inline-flex items-center justify-center gap-2 shadow-sm transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B2A4A]"
              >
                <span>Ver catálogo</span>
                <ArrowDown className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>

              <a
                href="#servicios"
                className="min-h-[44px] inline-flex items-center text-sm sm:text-base font-semibold text-[#1B2A4A] hover:text-[#C83E2E] underline underline-offset-4 decoration-[#1B2A4A]/30 hover:decoration-[#C83E2E] transition-colors whitespace-nowrap shrink-0"
              >
                Servicios de impresión en tienda
              </a>
            </div>

            <div className="mt-7 pt-6 border-t border-[#1B2A4A]/10 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs sm:text-sm text-[#1B2A4A]/65">
              <span>Cl. 11 #15-26, Caicedonia</span>
              <span aria-hidden="true">·</span>
              <span>Atención directa al {STORE_CONFIG.whatsappDisplay}</span>
              <span aria-hidden="true">·</span>
              <span>Envíos nacionales</span>
            </div>
          </div>

          {/* Columna de fotografía editorial */}
          <div className="lg:col-span-6">
            <div className="w-full h-full min-h-[220px] sm:min-h-[320px] lg:min-h-[380px] aspect-[16/10] lg:aspect-auto rounded-2xl overflow-hidden bg-[#F2EFE7] border border-[#1B2A4A]/10">
              {!heroError ? (
                <img
                  src={STORE_CONFIG.heroImagePath}
                  alt="Mesa ordenada con cuadernos argollados, colores, marcadores pastel, calculadora científica y artículos de oficina de Papelería Los Útiles de Amaranta"
                  referrerPolicy="no-referrer"
                  onError={() => setHeroError(true)}
                  className="w-full h-full object-cover object-center"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center p-8 text-center text-[#1B2A4A]/70 font-display font-semibold">
                  Papelería Los Útiles de Amaranta · Caicedonia
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
