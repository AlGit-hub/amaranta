import test from 'node:test';
import assert from 'node:assert/strict';
import { PRODUCTOS, SERVICIOS_TIENDA } from '../data/products';
import {
  addToCart,
  buildWhatsAppOrderMessage,
  buildWhatsAppOrderUrl,
  buildWhatsAppServiceQuoteUrl,
  filterProducts,
  formatCOP,
  getCartCount,
  getCartTotal,
  normalizeText,
  removeCartItem,
  updateCartItemQuantity,
} from './catalog';

test('formatCOP formats Colombian pesos cleanly with dot separators', () => {
  assert.equal(formatCOP(15000), '$15.000');
  assert.equal(formatCOP(48900), '$48.900');
  assert.equal(formatCOP(1250000), '$1.250.000');
  assert.equal(formatCOP(0), '$0');
  assert.equal(formatCOP(-500), '$0');
});

test('normalizeText strips Spanish accents and trims whitespace', () => {
  assert.equal(normalizeText('  Útiles Escolares  '), 'utiles escolares');
  assert.equal(normalizeText('Impresión Láser y Geometría'), 'impresion laser y geometria');
});

test('filterProducts filters by category and accent-insensitive query', () => {
  const all = filterProducts(PRODUCTOS, 'Todos', '');
  assert.equal(all.length, PRODUCTOS.length);
  assert.ok(all.length >= 8);

  const arte = filterProducts(PRODUCTOS, 'Arte y Cacharrería', '');
  assert.ok(arte.length >= 2);
  assert.ok(arte.every((p) => p.categoria === 'Arte y Cacharrería'));

  const byAccentFreeSearch = filterProducts(PRODUCTOS, 'Todos', 'geometria');
  assert.equal(byAccentFreeSearch.length, 1);
  assert.equal(byAccentFreeSearch[0].id, 'kit-geometria');

  const combined = filterProducts(PRODUCTOS, 'Oficina', 'calculadora');
  assert.equal(combined.length, 1);
  assert.equal(combined[0].id, 'calculadora-cientifica');

  const noMatch = filterProducts(PRODUCTOS, 'Oficina', 'morral');
  assert.equal(noMatch.length, 0);
});

test('cart reducers add, increment, decrement, remove, and total accurately', () => {
  const cuaderno = PRODUCTOS[0]; // $14.500
  const colores = PRODUCTOS[1]; // $48.900

  let cart = addToCart([], cuaderno, 2);
  assert.equal(getCartCount(cart), 2);
  assert.equal(getCartTotal(cart), 29000);

  cart = addToCart(cart, colores, 1);
  assert.equal(getCartCount(cart), 3);
  assert.equal(getCartTotal(cart), 77900);

  // Adding same product merges quantity
  cart = addToCart(cart, cuaderno, 1);
  assert.equal(getCartCount(cart), 4);
  assert.equal(getCartTotal(cart), 92400);

  // Decrementing colores to 0 removes it cleanly
  cart = updateCartItemQuantity(cart, colores.id, -1);
  assert.equal(cart.length, 1);
  assert.equal(getCartCount(cart), 3);
  assert.equal(getCartTotal(cart), 43500);

  cart = removeCartItem(cart, cuaderno.id);
  assert.equal(cart.length, 0);
  assert.equal(getCartTotal(cart), 0);
});

test('buildWhatsAppOrderUrl encodes itemized order and targets 573122266798', () => {
  const cuaderno = PRODUCTOS[0];
  const colores = PRODUCTOS[1];
  const cart = addToCart(addToCart([], cuaderno, 2), colores, 1);

  const message = buildWhatsAppOrderMessage(cart, {
    deliveryMode: 'envio',
    customerName: 'Camila',
    city: 'Cali',
  });

  assert.match(message, /2x Cuaderno argollado 100 hojas/);
  assert.match(message, /1x Caja de colores Norma x50/);
  assert.match(message, /\$77\.900 COP/);
  assert.match(message, /Envío nacional/);
  assert.match(message, /Camila/);
  assert.match(message, /Cali/);

  const url = buildWhatsAppOrderUrl(cart, { deliveryMode: 'tienda' });
  assert.ok(url.startsWith('https://wa.me/573122266798?text='));
  assert.ok(decodeURIComponent(url).includes('Recoger en tienda'));
});

test('buildWhatsAppServiceQuoteUrl targets store WhatsApp with service prompt', () => {
  const url = buildWhatsAppServiceQuoteUrl(SERVICIOS_TIENDA[0]);
  assert.ok(url.startsWith('https://wa.me/573122266798?text='));
  assert.ok(decodeURIComponent(url).includes('Fotocopias'));
});
