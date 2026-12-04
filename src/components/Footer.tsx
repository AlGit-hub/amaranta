import { STORE_CONFIG } from '../data/products';
import { StoreLogo } from './StoreLogo';

export function Footer() {
  return (
    <footer
      id="contacto"
      className="scroll-mt-28 md:scroll-mt-20 bg-[#1B2A4A] text-[#FAF9F6] tracking-[0.01em]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12">
          {/* Identidad */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <StoreLogo size="lg" />
              <div>
                <p className="font-display font-bold text-lg sm:text-xl text-white leading-tight">
                  {STORE_CONFIG.nombre}
                </p>
                <p className="text-sm text-[#FAF9F6]/70 mt-0.5">
                  Envíos a toda Colombia
                </p>
              </div>
            </div>

            <p className="mt-4 text-sm text-[#FAF9F6]/75 leading-relaxed max-w-md">
              Tu papelería de confianza en Caicedonia, Valle del Cauca. Surtido
              escolar, artículos de oficina, arte, cacharrería y centro de
              impresión en un solo lugar.
            </p>
          </div>

          {/* Ubicación y Horario */}
          <div className="md:col-span-4 space-y-4">
            <div>
              <h2 className="font-display font-bold text-base text-[#F5B82E]">
                Dirección
              </h2>
              <p className="mt-1.5 text-sm text-[#FAF9F6]/85 leading-relaxed">
                {STORE_CONFIG.direccion}
              </p>
              <p className="text-sm text-[#FAF9F6]/70">Colombia</p>
            </div>

            <div>
              <h2 className="font-display font-bold text-base text-[#F5B82E]">
                Horario de atención
              </h2>
              <p className="mt-1.5 text-sm text-[#FAF9F6]/85 leading-relaxed">
                Lunes a sábado
              </p>
              <p className="text-sm text-[#FAF9F6]/85 leading-relaxed">
                8:00 a.m. a 1:00 p.m. y de 2:00 p.m. a 6:00 p.m.
              </p>
            </div>
          </div>

          {/* Contacto y Redes */}
          <div className="md:col-span-3 space-y-3">
            <h2 className="font-display font-bold text-base text-[#F5B82E]">
              Contacto directo
            </h2>
            <ul className="space-y-2.5 text-sm text-[#FAF9F6]/85">
              <li>
                <span className="block text-xs text-[#FAF9F6]/55">
                  WhatsApp pedidos
                </span>
                <a
                  href={`https://wa.me/${STORE_CONFIG.whatsappNumero}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-white hover:text-[#F5B82E] underline underline-offset-4 decoration-white/30 transition-colors"
                >
                  {STORE_CONFIG.whatsappDisplay}
                </a>
              </li>
              <li>
                <span className="block text-xs text-[#FAF9F6]/55">
                  Instagram
                </span>
                <a
                  href={STORE_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-white hover:text-[#F5B82E] underline underline-offset-4 decoration-white/30 transition-colors"
                >
                  {STORE_CONFIG.instagramHandle}
                </a>
              </li>
              <li>
                <span className="block text-xs text-[#FAF9F6]/55">
                  Correo electrónico
                </span>
                <a
                  href={`mailto:${STORE_CONFIG.correo}`}
                  className="font-semibold text-white hover:text-[#F5B82E] underline underline-offset-4 decoration-white/30 break-all transition-colors"
                >
                  {STORE_CONFIG.correo}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/12 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-xs text-[#FAF9F6]/60">
          <p>
            © {new Date().getFullYear()} {STORE_CONFIG.nombre}. Todos los
            derechos reservados.
          </p>
          <p>Caicedonia, Valle del Cauca · Envíos nacionales</p>
        </div>
      </div>
    </footer>
  );
}
