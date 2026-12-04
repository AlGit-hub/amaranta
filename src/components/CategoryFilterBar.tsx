import { CATEGORIAS } from '../data/products';
import { ProductCategory } from '../types';

interface CategoryFilterBarProps {
  selectedCategory: ProductCategory;
  onSelectCategory: (category: ProductCategory) => void;
  totalResults: number;
  searchQuery: string;
}

export function CategoryFilterBar({
  selectedCategory,
  onSelectCategory,
  totalResults,
  searchQuery,
}: CategoryFilterBarProps) {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2">
        <div>
          <h2 className="font-display font-bold text-2xl sm:text-3xl tracking-tight text-[#1B2A4A]">
            Catálogo de productos
          </h2>
          <p className="mt-1 text-sm text-[#1B2A4A]/65">
            Elige la cantidad que necesitas y arma tu pedido para enviarlo por
            WhatsApp.
          </p>
        </div>

        <p
          className="text-sm text-[#1B2A4A]/65 tabular-nums whitespace-nowrap"
          aria-live="polite"
        >
          {totalResults}{' '}
          {totalResults === 1 ? 'producto disponible' : 'productos disponibles'}
          {searchQuery.trim() ? ` para "${searchQuery.trim()}"` : ''}
        </p>
      </div>

      <div
        role="group"
        aria-label="Filtrar productos por categoría"
        className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 -mx-4 px-4 sm:mx-0 sm:px-0 sm:flex-wrap"
      >
        {CATEGORIAS.map((category) => {
          const isActive = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              aria-pressed={isActive}
              onClick={() => onSelectCategory(category)}
              className={`min-h-[44px] px-4 py-2 rounded-xl text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B2A4A] ${
                isActive
                  ? 'bg-[#1B2A4A] text-white shadow-xs'
                  : 'bg-white text-[#1B2A4A]/80 border border-[#1B2A4A]/12 hover:border-[#1B2A4A]/35 hover:text-[#1B2A4A]'
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>
    </div>
  );
}
