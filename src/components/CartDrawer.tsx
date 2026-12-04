import { useEffect, useState } from 'react';
import {
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import { CartItem, DeliveryMode } from '../types';
import {
  buildWhatsAppOrderUrl,
  formatCOP,
  getCartCount,
  getCartTotal,
} from '../utils/catalog';
import { ProductArtwork } from './ProductArtwork';

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQuantity: (productId: string, delta: number) => void;
  onRemoveItem: (productId: string) => void;
  onClearCart: () => void;
}

export function CartDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [deliveryMode, setDeliveryMode] = useState<DeliveryMode>('envio');
  const [customerName, setCustomerName] = useState('');
  const [city, setCity] = useState('');

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) {
    return null;
  }

  const totalItems = getCartCount(items);
  const totalCOP = getCartTotal(items);
  const whatsappUrl = buildWhatsAppOrderUrl(items, {
    deliveryMode,
    customerName,
    city,
  });

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cart-drawer-title"
    >
      {/* Fondo oscuro traslúcido */}
      <button
        type="button"
        aria-label="Cerrar panel del carrito"
        onClick={onClose}
        className="fixed inset-0 bg-[#1B2A4A]/50 backdrop-blur-xs cursor-pointer"
      />

      {/* Panel deslizable */}
      <div className="relative z-10 w-full max-w-md bg-[#FAF9F6] h-full shadow-2xl flex flex-col border-l border-[#1B2A4A]/10">
        {/* Cabecera */}
        <div className="px-5 py-4 bg-white border-b border-[#1B2A4A]/10 flex items-center justify-between gap-3">
          <div>
            <h2
              id="cart-drawer-title"
              className="font-display font-bold text-xl text-[#1B2A4A]"
            >
              Tu pedido
            </h2>
            <p className="text-xs text-[#1B2A4A]/65 tabular-nums">
              {totalItems === 0
                ? 'Aún no has agregado artículos'
                : `${totalItems} ${totalItems === 1 ? 'unidad seleccionada' : 'unidades seleccionadas'}`}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar carrito de pedidos"
            className="min-h-[44px] min-w-[44px] rounded-xl flex items-center justify-center text-[#1B2A4A]/70 hover:text-[#1B2A4A] hover:bg-[#1B2A4A]/6 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Contenido */}
        {items.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center text-center px-8 py-12">
            <div className="w-14 h-14 rounded-2xl bg-[#F2EFE7] border border-[#1B2A4A]/10 flex items-center justify-center text-[#1B2A4A]/60">
              <ShoppingBag className="w-6 h-6" aria-hidden="true" />
            </div>
            <h3 className="mt-4 font-display font-bold text-lg text-[#1B2A4A]">
              Tu pedido está vacío
            </h3>
            <p className="mt-1.5 text-sm text-[#1B2A4A]/65 max-w-xs leading-relaxed">
              Agrega útiles escolares, artículos de oficina o arte desde el
              catálogo y te ayudaremos por WhatsApp.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-6 min-h-[44px] px-6 py-2.5 rounded-xl bg-[#1B2A4A] hover:bg-[#2C3E66] text-white font-semibold text-sm transition-colors cursor-pointer"
            >
              Explorar catálogo
            </button>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4">
              {/* Lista de productos */}
              <ul className="divide-y divide-[#1B2A4A]/10 bg-white rounded-2xl border border-[#1B2A4A]/10 px-4">
                {items.map(({ product, cantidad }) => (
                  <li key={product.id} className="py-4 flex gap-3.5">
                    <div className="w-16 h-16 rounded-xl overflow-hidden bg-[#F2EFE7] border border-[#1B2A4A]/8 shrink-0">
                      {product.imagen ? (
                        <img
                          src={product.imagen}
                          alt={product.nombre}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover"
                        />
                      ) : product.artwork ? (
                        <ProductArtwork
                          artwork={product.artwork}
                          title={product.nombre}
                        />
                      ) : null}
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="font-semibold text-sm text-[#1B2A4A] leading-snug">
                          {product.nombre}
                        </h3>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(product.id)}
                          aria-label={`Eliminar ${product.nombre} del pedido`}
                          className="min-h-[36px] min-w-[36px] -mr-2 -mt-1.5 rounded-lg flex items-center justify-center text-[#1B2A4A]/45 hover:text-[#C83E2E] hover:bg-[#C83E2E]/8 transition-colors cursor-pointer shrink-0"
                        >
                          <Trash2 className="w-4 h-4" aria-hidden="true" />
                        </button>
                      </div>

                      <p className="text-xs text-[#1B2A4A]/60 tabular-nums mt-0.5">
                        {formatCOP(product.precio)} c/u
                      </p>

                      <div className="mt-2.5 flex items-center justify-between gap-2">
                        <div className="inline-flex items-center rounded-lg border border-[#1B2A4A]/15 bg-[#FAF9F6]">
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(product.id, -1)}
                            aria-label={`Restar una unidad de ${product.nombre}`}
                            className="min-h-[36px] min-w-[36px] flex items-center justify-center text-[#1B2A4A] hover:bg-[#1B2A4A]/6 rounded-l-lg transition-colors cursor-pointer"
                          >
                            <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
                          <span
                            data-testid={`cart-qty-${product.id}`}
                            className="w-8 text-center text-sm font-bold text-[#1B2A4A] tabular-nums"
                          >
                            {cantidad}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(product.id, 1)}
                            aria-label={`Sumar una unidad de ${product.nombre}`}
                            className="min-h-[36px] min-w-[36px] flex items-center justify-center text-[#1B2A4A] hover:bg-[#1B2A4A]/6 rounded-r-lg transition-colors cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
                        </div>

                        <p className="font-display font-bold text-sm text-[#1B2A4A] tabular-nums">
                          {formatCOP(product.precio * cantidad)}
                        </p>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>

              {/* Preferencia de entrega (opcional para agilizar el mensaje) */}
              <div className="bg-white rounded-2xl border border-[#1B2A4A]/10 p-4 space-y-3">
                <p className="text-xs font-semibold text-[#1B2A4A]/75">
                  Modalidad de entrega
                </p>
                <div
                  role="group"
                  aria-label="Seleccionar modalidad de entrega"
                  className="grid grid-cols-2 gap-1.5 p-1 rounded-xl bg-[#F2EFE7]"
                >
                  <button
                    type="button"
                    aria-pressed={deliveryMode === 'envio'}
                    onClick={() => setDeliveryMode('envio')}
                    className={`min-h-[40px] px-3 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                      deliveryMode === 'envio'
                        ? 'bg-white text-[#1B2A4A] shadow-xs'
                        : 'text-[#1B2A4A]/70 hover:text-[#1B2A4A]'
                    }`}
                  >
                    Envío nacional
                  </button>
                  <button
                    type="button"
                    aria-pressed={deliveryMode === 'tienda'}
                    onClick={() => setDeliveryMode('tienda')}
                    className={`min-h-[40px] px-3 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                      deliveryMode === 'tienda'
                        ? 'bg-white text-[#1B2A4A] shadow-xs'
                        : 'text-[#1B2A4A]/70 hover:text-[#1B2A4A]'
                    }`}
                  >
                    Recoger en tienda
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                  <div>
                    <label
                      htmlFor="cart-customer-name"
                      className="block text-xs font-medium text-[#1B2A4A]/70 mb-1"
                    >
                      Tu nombre (opcional)
                    </label>
                    <input
                      id="cart-customer-name"
                      type="text"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Ej. Laura Gómez"
                      className="w-full h-10 px-3 rounded-lg bg-[#FAF9F6] border border-[#1B2A4A]/15 text-sm text-[#1B2A4A] placeholder:text-[#1B2A4A]/40 focus:outline-none focus:border-[#1B2A4A]"
                    />
                  </div>

                  {deliveryMode === 'envio' && (
                    <div>
                      <label
                        htmlFor="cart-customer-city"
                        className="block text-xs font-medium text-[#1B2A4A]/70 mb-1"
                      >
                        Ciudad destino (opcional)
                      </label>
                      <input
                        id="cart-customer-city"
                        type="text"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        placeholder="Ej. Cali, Armenia..."
                        className="w-full h-10 px-3 rounded-lg bg-[#FAF9F6] border border-[#1B2A4A]/15 text-sm text-[#1B2A4A] placeholder:text-[#1B2A4A]/40 focus:outline-none focus:border-[#1B2A4A]"
                      />
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Pie del carrito con total y botón de WhatsApp */}
            <div className="p-5 bg-white border-t border-[#1B2A4A]/10 space-y-3.5">
              <div className="flex items-baseline justify-between gap-4">
                <span className="text-sm font-medium text-[#1B2A4A]/75">
                  Total estimado
                </span>
                <span
                  data-testid="cart-total"
                  className="font-display font-extrabold text-2xl text-[#1B2A4A] tabular-nums"
                >
                  {formatCOP(totalCOP)}{' '}
                  <span className="text-xs font-sans font-semibold text-[#1B2A4A]/55">
                    COP
                  </span>
                </span>
              </div>

              <a
                data-testid="whatsapp-order-link"
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[48px] w-full px-5 py-3 rounded-xl bg-[#128C4E] hover:bg-[#0E723F] text-white font-semibold text-sm sm:text-base flex items-center justify-center gap-2 shadow-sm transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B2A4A]"
              >
                <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
                <span>Enviar pedido por WhatsApp</span>
              </a>

              <div className="flex items-center justify-between text-xs text-[#1B2A4A]/60 pt-0.5">
                <span>WhatsApp: 312 226 6798</span>
                <button
                  type="button"
                  onClick={onClearCart}
                  className="font-semibold text-[#1B2A4A]/70 hover:text-[#C83E2E] underline underline-offset-2 cursor-pointer"
                >
                  Vaciar pedido
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
