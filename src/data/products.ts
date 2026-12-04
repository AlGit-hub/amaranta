import { Product, ProductCategory, StoreService } from '../types';

/**
 * Datos de contacto y configuración principal de la papelería.
 * Edita estos valores si cambias teléfono, horario o redes.
 */
export const STORE_CONFIG = {
  nombre: 'Papelería Los Útiles de Amaranta',
  nombreCorto: 'Los Útiles de Amaranta',
  direccion: 'Cl. 11 #15-26, Caicedonia, Valle del Cauca',
  ciudad: 'Caicedonia, Valle del Cauca, Colombia',
  horarioSemana: 'Lunes a sábado: 8:00 a.m. a 1:00 p.m. y 2:00 p.m. a 6:00 p.m.',
  whatsappNumero: '573122266798',
  whatsappDisplay: '312 226 6798',
  instagramHandle: '@papeleria_amaranta',
  instagramUrl: 'https://instagram.com/papeleria_amaranta',
  correo: 'amarantaamaranta92@gmail.com',
  logoPath:
    '/assets/aistudio/Screenshot_2026-12-01-16-59-42-80_1c337646f29875672b5a61192b9010f9_29157856.jpg',
  heroImagePath: '/src/assets/images/hero_papeleria_amaranta_1796162663698.jpg',
} as const;

export const CATEGORIAS: ProductCategory[] = [
  'Todos',
  'Útiles Escolares',
  'Oficina',
  'Arte y Cacharrería',
  'Servicios de Impresión',
];

/**
 * CATÁLOGO EDITABLE DE PRODUCTOS
 * Para agregar o modificar un producto, edita directamente los objetos de este arreglo.
 * El precio se escribe como número entero en pesos colombianos (COP), sin puntos ni signos.
 */
export const PRODUCTOS: Product[] = [
  {
    id: 'cuaderno-argollado-100',
    nombre: 'Cuaderno argollado 100 hojas',
    categoria: 'Útiles Escolares',
    precio: 14500,
    unidad: 'Unidad',
    detalle: 'Pasta dura laminada, argolla doble O y papel bond cuadriculado.',
    imagen: '/src/assets/images/producto_cuaderno_argollado_1796162664189.jpg',
  },
  {
    id: 'colores-norma-50',
    nombre: 'Caja de colores Norma x50',
    categoria: 'Arte y Cacharrería',
    precio: 48900,
    unidad: 'Caja x50',
    detalle: 'Punta gruesa resistente, mina suave y tonos vibrantes de larga duración.',
    imagen: '/src/assets/images/producto_colores_norma_1796162667347.jpg',
  },
  {
    id: 'calculadora-cientifica',
    nombre: 'Calculadora científica 240 funciones',
    categoria: 'Oficina',
    precio: 36000,
    unidad: 'Unidad',
    detalle: 'Pantalla de 2 líneas, cálculo estadístico, fracciones y tapa deslizante.',
    imagen: '/src/assets/images/producto_calculadora_cientifica_1796162666890.jpg',
  },
  {
    id: 'marcadores-pastel-6',
    nombre: 'Marcadores pastel x6',
    categoria: 'Arte y Cacharrería',
    precio: 22500,
    unidad: 'Estuche x6',
    detalle: 'Punta biselada para subrayar y lettering con tinta de secado rápido.',
    imagen: '/src/assets/images/producto_marcadores_pastel_1796162666615.jpg',
  },
  {
    id: 'morral-escolar',
    nombre: 'Morral escolar ergonómico',
    categoria: 'Útiles Escolares',
    precio: 89000,
    unidad: 'Unidad',
    detalle: 'Lona resistente al agua, espaldar acolchado y bolsillo lateral porta-termo.',
    imagen: '/src/assets/images/producto_morral_escolar_1796162668268.jpg',
  },
  {
    id: 'resma-papel-carta',
    nombre: 'Resma de papel carta',
    categoria: 'Oficina',
    precio: 24900,
    unidad: '500 hojas',
    detalle: 'Papel bond blanco de 75 g/m², corte preciso libre de atascos para láser e inyección.',
    artwork: 'resma-papel',
  },
  {
    id: 'kit-geometria',
    nombre: 'Kit de geometría completo',
    categoria: 'Útiles Escolares',
    precio: 12500,
    unidad: 'Set 5 piezas',
    detalle: 'Regla 30 cm, escuadras, transportador 180° y compás metálico en estuche.',
    artwork: 'kit-geometria',
  },
  {
    id: 'carpetas-archivo',
    nombre: 'Carpetas de archivo x6',
    categoria: 'Oficina',
    precio: 16800,
    unidad: 'Paquete x6',
    detalle: 'Cartulina resistente tamaño oficio con gancho legajador y pestaña rotulable.',
    artwork: 'carpetas-archivo',
  },
  {
    id: 'pack-impresion-laser',
    nombre: 'Paquete impresión láser color x10',
    categoria: 'Servicios de Impresión',
    precio: 12000,
    unidad: '10 hojas carta',
    detalle: 'Impresión a color en alta definición sobre papel bond de 75 g o 90 g.',
    artwork: 'impresion-laser',
  },
  {
    id: 'argollado-anillado-100',
    nombre: 'Argollado / Anillado hasta 100 hojas',
    categoria: 'Servicios de Impresión',
    precio: 8500,
    unidad: 'Trabajo',
    detalle: 'Incluye portada transparente, contraportada rígida y espiral reforzado.',
    artwork: 'argollado-anillado',
  },
];

/**
 * SERVICIOS EN TIENDA (Caicedonia, Valle del Cauca)
 */
export const SERVICIOS_TIENDA: StoreService[] = [
  {
    id: 'fotocopias',
    nombre: 'Fotocopias B/N y Color',
    resumen: 'Copias nítidas en tamaño carta y oficio, al detal o por volumen.',
    detalle: 'Ideales para guías escolares, documentos de identidad y paquetes de estudio.',
    precioReferencia: 'Desde $200 / hoja',
    mensajeWhatsapp:
      'Hola Papelería Los Útiles de Amaranta, quisiera cotizar el servicio de Fotocopias B/N y Color.',
  },
  {
    id: 'impresion-laser',
    nombre: 'Impresión Láser',
    resumen: 'Envía tus archivos por WhatsApp o correo y recógelos listos en minutos.',
    detalle: 'Disponible en papel bond, opalina, propalcote y adhesivo brillante.',
    precioReferencia: 'Desde $500 / hoja',
    mensajeWhatsapp:
      'Hola Papelería Los Útiles de Amaranta, necesito cotizar una Impresión Láser.',
  },
  {
    id: 'escaner',
    nombre: 'Escáner',
    resumen: 'Digitalización en PDF o imagen nítida enviada a tu WhatsApp o correo.',
    detalle: 'Perfecto para hojas de vida, certificados, trámites y expedientes.',
    precioReferencia: 'Desde $1.000 / doc.',
    mensajeWhatsapp:
      'Hola Papelería Los Útiles de Amaranta, quisiera cotizar el servicio de Escáner de documentos.',
  },
  {
    id: 'laminacion',
    nombre: 'Laminación',
    resumen: 'Plastificado térmico en frío o caliente que protege tus documentos.',
    detalle: 'Tamaños carné, cédula, media carta, carta y oficio para material didáctico.',
    precioReferencia: 'Desde $2.500',
    mensajeWhatsapp:
      'Hola Papelería Los Útiles de Amaranta, deseo cotizar el servicio de Laminación.',
  },
  {
    id: 'argollado',
    nombre: 'Argollado / Anillado',
    resumen: 'Encuadernación resistente para informes, agendas, libros y cuadernos.',
    detalle: 'Incluye portada en acetato transparente y contraportada rígida en color.',
    precioReferencia: 'Desde $6.500',
    mensajeWhatsapp:
      'Hola Papelería Los Útiles de Amaranta, quisiera cotizar un servicio de Argollado / Anillado.',
  },
];
