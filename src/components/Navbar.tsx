import { Search, ShoppingBag, X } from 'lucide-react';
import { STORE_CONFIG } from '../data/products';
import { StoreLogo } from './StoreLogo';

interface NavbarProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  cartCount: number;
  onOpenCart: () => void;
}

export function Navbar({
  searchQuery,
  onSearchChange,
  cartCount,
  onOpenCart,
}: NavbarProps) {
  return (
    <header className="sticky top-0 z-30 bg-[#FAF9F6]/95 backdrop-blur-md border-b border-[#1B2A4A]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Fila principal: 3 zonas equilibradas en escritorio, compacta en celular */}
        <div className="h-14 md:h-[72px] flex items-center justify-between gap-3 md:gap-8">
          {/* Zona 1: Marca */}
          <a
            href="#inicio"
            className="flex items-center gap-2.5 min-w-0 shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B2A4A] rounded-lg"
          >
            <StoreLogo size="sm" />
            <span className="font-display font-bold text-[15px] sm:text-base lg:text-lg tracking-tight text-[#1B2A4A] whitespace-nowrap truncate max-w-[200px] sm:max-w-none">
              <span className="sm:hidden">{STORE_CONFIG.nombreCorto}</span>
              <span className="hidden sm:inline">{STORE_CONFIG.nombre}</span>
            </span>
          </a>

          {/* Zona 2 (escritorio): Búsqueda en tiempo real + enlaces limpios */}
          <div className="hidden md:flex items-center gap-6 flex-1 justify-end max-w-2xl">
            <div className="relative flex-1 max-w-md">
              <label htmlFor="desktop-search" className="sr-only">
                Buscar productos en el catálogo
              </label>
              <Search
                className="w-4 h-4 text-[#1B2A4A]/50 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                id="desktop-search"
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Buscar cuadernos, colores, calculadora..."
                className="w-full h-11 pl-10 pr-10 rounded-xl bg-white border border-[#1B2A4A]/15 text-sm text-[#1B2A4A] placeholder:text-[#1B2A4A]/45 focus:outline-none focus:border-[#1B2A4A] focus:ring-2 focus:ring-[#1B2A4A]/15 transition-colors"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => onSearchChange('')}
                  aria-label="Limpiar búsqueda"
                  className="absolute right-1.5 top-1/2 -translate-y-1/2 h-8 w-8 rounded-lg flex items-center justify-center text-[#1B2A4A]/60 hover:text-[#1B2A4A] hover:bg-[#1B2A4A]/5 transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <nav
              aria-label="Navegación principal"
              className="hidden lg:flex items-center gap-6 text-sm font-medium text-[#1B2A4A]/75"
            >
              <a
                href="#catalogo"
                className="whitespace-nowrap shrink-0 hover:text-[#1B2A4A] hover:underline underline-offset-4 transition-colors"
              >
                Catálogo
              </a>
              <a
                href="#servicios"
                className="whitespace-nowrap shrink-0 hover:text-[#1B2A4A] hover:underline underline-offset-4 transition-colors"
              >
                Servicios
              </a>
              <a
                href="#contacto"
                className="whitespace-nowrap shrink-0 hover:text-[#1B2A4A] hover:underline underline-offset-4 transition-colors"
              >
                Contacto
              </a>
            </nav>
          </div>

          {/* Zona 3: Acción principal del carrito */}
          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`Abrir carrito de pedidos, ${cartCount} ${cartCount === 1 ? 'producto' : 'productos'}`}
            className="min-h-[44px] px-3.5 sm:px-4 rounded-xl bg-[#1B2A4A] hover:bg-[#2C3E66] text-white font-semibold text-sm flex items-center gap-2 whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C83E2E]"
          >
            <ShoppingBag className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Pedido</span>
            <span
              data-testid="cart-count"
              className="min-w-[22px] h-[22px] px-1.5 rounded-md bg-[#F5B82E] text-[#1B2A4A] text-xs font-bold tabular-nums flex items-center justify-center"
            >
              {cartCount}
            </span>
          </button>
        </div>

        {/* Fila compacta de búsqueda en móvil (altura total sticky <= 104px, < 13% viewport) */}
        <div className="md:hidden pb-2.5">
          <div className="relative">
            <label htmlFor="mobile-search" className="sr-only">
              Buscar productos en el catálogo
            </label>
            <Search
              className="w-4 h-4 text-[#1B2A4A]/50 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              id="mobile-search"
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Buscar cuadernos, colores, morral..."
              className="w-full h-10 pl-10 pr-10 rounded-xl bg-white border border-[#1B2A4A]/15 text-sm text-[#1B2A4A] placeholder:text-[#1B2A4A]/45 focus:outline-none focus:border-[#1B2A4A] focus:ring-2 focus:ring-[#1B2A4A]/15 transition-colors"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                aria-label="Limpiar búsqueda móvil"
                className="absolute right-1 top-1/2 -translate-y-1/2 h-8 w-8 rounded-lg flex items-center justify-center text-[#1B2A4A]/60 hover:text-[#1B2A4A] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
