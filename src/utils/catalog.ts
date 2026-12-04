import {
  CartItem,
  OrderSummaryOptions,
  Product,
  ProductCategory,
  StoreService,
} from '../types';
import { STORE_CONFIG } from '../data/products';

/**
 * Formatea un monto entero a Pesos Colombianos (ej. 15000 -> "$15.000").
 */
export function formatCOP(amount: number): string {
  const safe = Math.max(0, Math.round(Number.isFinite(amount) ? amount : 0));
  const grouped = safe.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  return `$${grouped}`;
}

/**
 * Normaliza texto eliminando tildes y convirtiendo a minúsculas para búsquedas en español.
 */
export function normalizeText(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

/**
 * Filtra productos por categoría seleccionada y texto de búsqueda en tiempo real.
 */
export function filterProducts(
  products: readonly Product[],
  category: ProductCategory,
  query: string
): Product[] {
  const normalizedQuery = normalizeText(query);

  return products.filter((product) => {
    const matchesCategory =
      category === 'Todos' || product.categoria === category;

    if (!matchesCategory) {
      return false;
    }

    if (!normalizedQuery) {
      return true;
    }

    const haystack = normalizeText(
      `${product.nombre} ${product.categoria} ${product.detalle} ${product.unidad}`
    );

    return haystack.includes(normalizedQuery);
  });
}

/**
 * Agrega una cantidad válida de un producto al carrito de pedidos.
 */
export function addToCart(
  items: readonly CartItem[],
  product: Product,
  quantity: number
): CartItem[] {
  const qty = Math.max(1, Math.min(99, Math.floor(quantity)));
  const existingIndex = items.findIndex((item) => item.product.id === product.id);

  if (existingIndex === -1) {
    return [...items, { product, cantidad: qty }];
  }

  return items.map((item, idx) =>
    idx === existingIndex
      ? { ...item, cantidad: Math.min(99, item.cantidad + qty) }
      : item
  );
}

/**
 * Ajusta la cantidad de un ítem existente. Si llega a 0, lo elimina del carrito.
 */
export function updateCartItemQuantity(
  items: readonly CartItem[],
  productId: string,
  delta: number
): CartItem[] {
  return items.flatMap((item) => {
    if (item.product.id !== productId) {
      return [item];
    }
    const nextQty = item.cantidad + delta;
    if (nextQty <= 0) {
      return [];
    }
    return [{ ...item, cantidad: Math.min(99, nextQty) }];
  });
}

/**
 * Elimina un producto del carrito por ID.
 */
export function removeCartItem(
  items: readonly CartItem[],
  productId: string
): CartItem[] {
  return items.filter((item) => item.product.id !== productId);
}

/**
 * Calcula la cantidad total de unidades en el carrito.
 */
export function getCartCount(items: readonly CartItem[]): number {
  return items.reduce((sum, item) => sum + item.cantidad, 0);
}

/**
 * Calcula el total monetario del carrito en COP.
 */
export function getCartTotal(items: readonly CartItem[]): number {
  return items.reduce(
    (sum, item) => sum + item.product.precio * item.cantidad,
    0
  );
}

/**
 * Construye el texto del pedido para enviar por WhatsApp.
 */
export function buildWhatsAppOrderMessage(
  items: readonly CartItem[],
  options: OrderSummaryOptions = { deliveryMode: 'envio' }
): string {
  const lines: string[] = [
    `Hola ${STORE_CONFIG.nombre}, quiero realizar el siguiente pedido:`,
    '',
  ];

  for (const item of items) {
    const lineSubtotal = item.product.precio * item.cantidad;
    lines.push(
      `• ${item.cantidad}x ${item.product.nombre} (${formatCOP(item.product.precio)} c/u) = ${formatCOP(lineSubtotal)}`
    );
  }

  const total = getCartTotal(items);
  lines.push('');
  lines.push(`*Total estimado: ${formatCOP(total)} COP*`);

  const deliveryLabel =
    options.deliveryMode === 'tienda'
      ? 'Recoger en tienda (Cl. 11 #15-26, Caicedonia)'
      : 'Envío nacional';
  lines.push(`Entrega: ${deliveryLabel}`);

  const trimmedName = options.customerName?.trim();
  if (trimmedName) {
    lines.push(`Nombre: ${trimmedName}`);
  }

  const trimmedCity = options.city?.trim();
  if (trimmedCity && options.deliveryMode === 'envio') {
    lines.push(`Ciudad / Destino: ${trimmedCity}`);
  }

  lines.push('');
  lines.push('¿Me confirman disponibilidad y medios de pago?');

  return lines.join('\n');
}

/**
 * Genera el enlace https://wa.me con mensaje prellenado para el pedido del carrito.
 */
export function buildWhatsAppOrderUrl(
  items: readonly CartItem[],
  options: OrderSummaryOptions = { deliveryMode: 'envio' },
  phone: string = STORE_CONFIG.whatsappNumero
): string {
  const message = buildWhatsAppOrderMessage(items, options);
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}

/**
 * Genera el enlace https://wa.me para cotizar un servicio específico en tienda.
 */
export function buildWhatsAppServiceQuoteUrl(
  service: StoreService,
  phone: string = STORE_CONFIG.whatsappNumero
): string {
  return `https://wa.me/${phone}?text=${encodeURIComponent(service.mensajeWhatsapp)}`;
}
