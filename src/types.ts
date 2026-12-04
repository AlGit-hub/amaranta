export type ProductCategory =
  | 'Todos'
  | 'Útiles Escolares'
  | 'Oficina'
  | 'Arte y Cacharrería'
  | 'Servicios de Impresión';

export type CatalogCategory = Exclude<ProductCategory, 'Todos'>;

export type ProductArtworkId =
  | 'resma-papel'
  | 'kit-geometria'
  | 'carpetas-archivo'
  | 'impresion-laser'
  | 'argollado-anillado';

export interface Product {
  id: string;
  nombre: string;
  categoria: CatalogCategory;
  precio: number; // En pesos colombianos (COP)
  unidad: string;
  detalle: string;
  imagen?: string;
  artwork?: ProductArtworkId;
}

export interface CartItem {
  product: Product;
  cantidad: number;
}

export interface StoreService {
  id: string;
  nombre: string;
  resumen: string;
  detalle: string;
  precioReferencia: string;
  mensajeWhatsapp: string;
}

export type DeliveryMode = 'envio' | 'tienda';

export interface OrderSummaryOptions {
  deliveryMode: DeliveryMode;
  customerName?: string;
  city?: string;
}
