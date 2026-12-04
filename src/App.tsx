import { useEffect, useMemo, useState } from 'react';
import { SearchX } from 'lucide-react';
import { PRODUCTOS } from './data/products';
import { CartItem, Product, ProductCategory } from './types';
import {
  addToCart,
  filterProducts,
  getCartCount,
  removeCartItem,
  updateCartItemQuantity,
} from './utils/catalog';
import { Navbar } from './components/Navbar';
import { HeroBanner } from './components/HeroBanner';
import { CategoryFilterBar } from './components/CategoryFilterBar';
import { ProductCard } from './components/ProductCard';
import { ServicesSection } from './components/ServicesSection';
import { CartDrawer } from './components/CartDrawer';
import { Footer } from './components/Footer';

const CART_STORAGE_KEY = 'amaranta_papeleria_cart_v1';

function loadStoredCart(): CartItem[] {
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as Array<{ id: string; cantidad: number }>;
    if (!Array.isArray(parsed)) return [];

    const byId = new Map(PRODUCTOS.map((p) => [p.id, p]));
    return parsed
      .map((entry) => {
        const product = byId.get(entry.id);
        const qty = Math.max(1, Math.min(99, Math.floor(Number(entry.cantidad) || 0)));
        if (!product || qty < 1) return null;
        return { product, cantidad: qty };
      })
      .filter((item): item is CartItem => item !== null);
  } catch {
    return [];
  }
}

export default function App() {
  const [selectedCategory, setSelectedCategory] =
    useState<ProductCategory>('Todos');
  const [searchQuery, setSearchQuery] = useState('');
  const [cartItems, setCartItems] = useState<CartItem[]>(() =>
    loadStoredCart()
  );
  const [isCartOpen, setIsCartOpen] = useState(false);

  useEffect(() => {
    try {
      const compact = cartItems.map((item) => ({
        id: item.product.id,
        cantidad: item.cantidad,
      }));
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(compact));
    } catch {
      // Ignora restricciones de almacenamiento privado del navegador
    }
  }, [cartItems]);

  const filteredProducts = useMemo(
    () => filterProducts(PRODUCTOS, selectedCategory, searchQuery),
    [selectedCategory, searchQuery]
  );

  const cartCount = useMemo(() => getCartCount(cartItems), [cartItems]);

  const cartQtyById = useMemo(() => {
    const map = new Map<string, number>();
    for (const item of cartItems) {
      map.set(item.product.id, item.cantidad);
    }
    return map;
  }, [cartItems]);

  const handleAddToCart = (product: Product, quantity: number) => {
    setCartItems((prev) => addToCart(prev, product, quantity));
  };

  const handleUpdateQuantity = (productId: string, delta: number) => {
    setCartItems((prev) => updateCartItemQuantity(prev, productId, delta));
  };

  const handleRemoveItem = (productId: string) => {
    setCartItems((prev) => removeCartItem(prev, productId));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const handleResetFilters = () => {
    setSelectedCategory('Todos');
    setSearchQuery('');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6] text-[#1B2A4A]">
      <Navbar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        cartCount={cartCount}
        onOpenCart={() => setIsCartOpen(true)}
      />

      <main className="flex-1">
        <HeroBanner />

        {/* Sección principal de catálogo */}
        <section
          id="catalogo"
          aria-label="Catálogo de productos"
          className="scroll-mt-28 md:scroll-mt-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16"
        >
          <CategoryFilterBar
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
            totalResults={filteredProducts.length}
            searchQuery={searchQuery}
          />

          {filteredProducts.length > 0 ? (
            <div
              data-testid="product-grid"
              className="mt-7 sm:mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7"
            >
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  inCartQuantity={cartQtyById.get(product.id) ?? 0}
                  onAddToCart={handleAddToCart}
                />
              ))}
            </div>
          ) : (
            <div
              data-testid="empty-search-state"
              className="mt-8 bg-white rounded-2xl border border-[#1B2A4A]/10 px-6 py-14 text-center max-w-lg mx-auto"
            >
              <div className="w-12 h-12 rounded-xl bg-[#F2EFE7] text-[#1B2A4A]/60 flex items-center justify-center mx-auto">
                <SearchX className="w-6 h-6" aria-hidden="true" />
              </div>
              <h3 className="mt-4 font-display font-bold text-lg text-[#1B2A4A]">
                No encontramos productos con esa búsqueda
              </h3>
              <p className="mt-1.5 text-sm text-[#1B2A4A]/65 leading-relaxed">
                Prueba con otro nombre o revisa todas las categorías disponibles
                en el catálogo.
              </p>
              <button
                type="button"
                onClick={handleResetFilters}
                className="mt-5 min-h-[44px] px-5 py-2.5 rounded-xl bg-[#1B2A4A] hover:bg-[#2C3E66] text-white font-semibold text-sm transition-colors cursor-pointer"
              >
                Ver todos los productos
              </button>
            </div>
          )}
        </section>

        <ServicesSection />
      </main>

      <Footer />

      <CartDrawer
        isOpen={isCartOpen}
        items={cartItems}
        onClose={() => setIsCartOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />
    </div>
  );
}
