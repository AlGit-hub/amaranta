import { useEffect, useState } from 'react';
import { Check, Minus, Plus, ShoppingBag } from 'lucide-react';
import { Product } from '../types';
import { formatCOP } from '../utils/catalog';
import { ProductArtwork } from './ProductArtwork';

interface ProductCardProps {
  product: Product;
  inCartQuantity: number;
  onAddToCart: (product: Product, quantity: number) => void;
}

export function ProductCard({
  product,
  inCartQuantity,
  onAddToCart,
}: ProductCardProps) {
  const [quantity, setQuantity] = useState(1);
  const [justAdded, setJustAdded] = useState(false);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    if (!justAdded) return;
    const timer = window.setTimeout(() => setJustAdded(false), 1200);
    return () => window.clearTimeout(timer);
  }, [justAdded]);

  const handleDecrement = () => {
    setQuantity((prev) => Math.max(1, prev - 1));
  };

  const handleIncrement = () => {
    setQuantity((prev) => Math.min(99, prev + 1));
  };

  const handleAdd = () => {
    onAddToCart(product, quantity);
    setQuantity(1);
    setJustAdded(true);
  };

  return (
    <article
      data-testid={`product-card-${product.id}`}
      className="group bg-white rounded-2xl border border-[#1B2A4A]/10 overflow-hidden flex flex-col transition-all duration-150 hover:-translate-y-0.5 hover:shadow-md"
    >
      {/* Imagen o ilustración editorial uniforme 4:3 */}
      <div className="aspect-[4/3] w-full bg-[#F2EFE7] overflow-hidden border-b border-[#1B2A4A]/6">
        {product.imagen && !imgError ? (
          <img
            src={product.imagen}
            alt={product.nombre}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.03]"
          />
        ) : product.artwork ? (
          <ProductArtwork artwork={product.artwork} title={product.nombre} />
        ) : (
          <div className="w-full h-full flex items-center justify-center p-6 text-center text-sm font-medium text-[#1B2A4A]/60">
            {product.nombre}
          </div>
        )}
      </div>

      {/* Cuerpo de la tarjeta */}
      <div className="p-4 sm:p-5 flex flex-col flex-1">
        {/* Metadatos limpios sin cajas/píldoras */}
        <div className="flex items-center justify-between gap-2 text-xs text-[#5C4678] font-medium">
          <span className="truncate">{product.categoria}</span>
          <span className="text-[#1B2A4A]/50 shrink-0">{product.unidad}</span>
        </div>

        <h3 className="mt-1.5 font-display font-bold text-base sm:text-[17px] leading-snug text-[#1B2A4A]">
          {product.nombre}
        </h3>

        <p className="mt-1.5 text-sm leading-relaxed text-[#1B2A4A]/65 line-clamp-2">
          {product.detalle}
        </p>

        {/* Bloque inferior alineado: precio y selector de cantidad + CTA */}
        <div className="mt-auto pt-4">
          <div className="pt-3 border-t border-[#1B2A4A]/8 flex items-baseline justify-between gap-2">
            <p className="font-display font-bold text-xl text-[#1B2A4A] tabular-nums">
              {formatCOP(product.precio)}{' '}
              <span className="text-xs font-sans font-medium text-[#1B2A4A]/55">
                COP
              </span>
            </p>

            {inCartQuantity > 0 && (
              <span className="text-xs font-semibold text-[#128C4E] tabular-nums whitespace-nowrap">
                {inCartQuantity} en tu pedido
              </span>
            )}
          </div>

          <div className="mt-3.5 flex items-center gap-2.5">
            <div
              className="flex items-center rounded-xl border border-[#1B2A4A]/15 bg-[#FAF9F6] shrink-0"
              role="group"
              aria-label={`Cantidad para ${product.nombre}`}
            >
              <button
                type="button"
                onClick={handleDecrement}
                disabled={quantity <= 1}
                aria-label={`Disminuir cantidad de ${product.nombre}`}
                className="min-h-[44px] min-w-[38px] flex items-center justify-center text-[#1B2A4A] disabled:opacity-35 hover:bg-[#1B2A4A]/5 rounded-l-xl transition-colors cursor-pointer disabled:cursor-not-allowed"
              >
                <Minus className="w-4 h-4" aria-hidden="true" />
              </button>
              <span
                data-testid={`qty-${product.id}`}
                className="w-7 text-center text-sm font-bold text-[#1B2A4A] tabular-nums select-none"
              >
                {quantity}
              </span>
              <button
                type="button"
                onClick={handleIncrement}
                aria-label={`Aumentar cantidad de ${product.nombre}`}
                className="min-h-[44px] min-w-[38px] flex items-center justify-center text-[#1B2A4A] hover:bg-[#1B2A4A]/5 rounded-r-xl transition-colors cursor-pointer"
              >
                <Plus className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <button
              type="button"
              onClick={handleAdd}
              aria-label={`Agregar ${product.nombre} al pedido`}
              className={`min-h-[44px] min-w-0 flex-1 px-3.5 py-2.5 rounded-xl font-semibold text-sm flex items-center justify-center gap-1.5 whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B2A4A] ${
                justAdded
                  ? 'bg-[#128C4E] text-white'
                  : 'bg-[#C83E2E] hover:bg-[#AE3224] text-white'
              }`}
            >
              {justAdded ? (
                <>
                  <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Agregado</span>
                </>
              ) : (
                <>
                  <ShoppingBag className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Agregar al pedido</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
