import { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, useLocation, useNavigate } from 'react-router-dom';
import { type CartItem, type SavedOrder } from '@/types';
import { useCart } from '@/hooks/useCart';
import { useOrderForm } from '@/hooks/useOrderForm';
import { saveOrder } from '@/data/ordersData';

// Layout Components
import { Header } from '@/components/Header';
import { MobileCartBar } from '@/components/MobileCartBar';
import { SiteFooter } from '@/components/SiteFooter';
import { Toast, type ToastMessage } from '@/components/Toast';
import { FestivalModal } from '@/components/FestivalModal';

// Pages
import { Home } from '@/pages/Home';
import { Menu } from '@/pages/Menu';
import { Orders } from '@/pages/Orders';

// Feature Components (Micro-frontends)
import { CartPanel, NoteModal } from '@/features/Cart';
import { CheckoutPanel } from '@/features/Checkout';
import { SuccessPanel } from '@/features/Success';

import './index.css';

function isPolloFestActive(date = new Date()) {
  const start = new Date(2026, 10, 26, 0, 0, 0);
  const end = new Date(2026, 11, 7, 23, 59, 59, 999);

  return date >= start && date <= end;
}

function AppContent() {
  const navigate = useNavigate();
  const location = useLocation();
  
  // UI State
  const [savedOrder, setSavedOrder] = useState<SavedOrder | null>(null);
  const [noteItem, setNoteItem] = useState<CartItem | null>(null);
  const [toast, setToast] = useState<ToastMessage | null>(null);
  const [festivalModalOpen, setFestivalModalOpen] = useState(
    () => location.pathname === '/' && isPolloFestActive(),
  );
  const overlay = location.state?.overlay;
  const cartOpen = overlay === 'cart';
  const checkoutOpen = overlay === 'checkout';

  // Custom Hooks
  const { cart, cartCount, cartTotal, addToCart, updateQuantity, updateNote, clearCart } = useCart();
  const {
    orderType,
    tableNumber,
    customerName,
    setCustomerName,
    customerPhone,
    setCustomerPhone,
    address,
    setAddress,
    notes,
    setNotes,
    tableFromUrl,
  } = useOrderForm();

  useEffect(() => {
    if (!toast) return;

    const timeout = window.setTimeout(() => setToast(null), 3600);
    return () => window.clearTimeout(timeout);
  }, [toast]);

  useEffect(() => {
    if (location.pathname === '/' && isPolloFestActive()) {
      setFestivalModalOpen(true);
    }
  }, [location.pathname]);

  const openOverlay = (nextOverlay: 'cart' | 'checkout') => {
    const currentState =
      location.state && typeof location.state === 'object' ? location.state : {};

    navigate(`${location.pathname}${location.search}${location.hash}`, {
      state: { ...currentState, overlay: nextOverlay },
    });
  };

  // Handlers
  const handleOpenCart = () => {
    if (!cartOpen) openOverlay('cart');
  };

  const handleCloseCart = () => {
    if (cartOpen) navigate(-1);
  };

  const handleOpenCheckout = () => {
    if (cart.length === 0) return;
    openOverlay('checkout');
  };

  const handleCloseCheckout = () => {
    if (checkoutOpen) navigate(-1);
  };

  const handleExploreMenu = () => {
    navigate({ pathname: '/menu', search: location.search }, { replace: true });
  };

  const handleNavigateToMenu = () => {
    navigate({ pathname: '/menu', search: location.search });
  };

  const handleAddNote = (id: string) => {
    const item = cart.find(i => i.id === id);
    if (!item) return;

    setNoteItem(item);
  };

  const handleSaveNote = (note: string) => {
    if (!noteItem) return;

    const trimmedNote = note.trim();
    updateNote(noteItem.id, trimmedNote);
    setNoteItem(null);
    setToast({
      message: trimmedNote
        ? `Nota guardada para ${noteItem.name}.`
        : noteItem.note
          ? `Nota eliminada de ${noteItem.name}.`
          : 'No se agregó ninguna nota.',
    });
  };

  const handleCheckoutSuccess = (order: SavedOrder) => {
    setSavedOrder(order);
    // Volver a la pantalla desde la que se abrió el carrito, sin reabrirlo.
    navigate(-2);
  };

  const handleSendOrder = () => {
    if (!savedOrder) return;

    const result = saveOrder(savedOrder.order);
    if (!result.success) {
      setToast({ message: 'No pudimos guardar este pedido en el historial local.' });
    }

    clearCart();
    setSavedOrder(null);
  };

  return (
    <div className={cartCount > 0 ? 'app-shell has-cart' : 'app-shell'}>
      {/* Header */}
      <Header
        cartCount={cartCount}
        onCartClick={handleOpenCart}
        tableNumber={tableNumber}
      />

      {/* Main Content */}
      <main>
        <Routes>
          <Route
            path="/"
            element={
              <Home
                tableFromUrl={tableFromUrl}
                onNavigateToMenu={handleNavigateToMenu}
              />
            }
          />
          <Route path="/menu" element={<Menu cart={cart} onAddToCart={addToCart} />} />
          <Route path="/pedidos" element={<Orders />} />
        </Routes>
      </main>

      <SiteFooter />

      {/* Mobile Cart Bar */}
      <MobileCartBar
        cartCount={cartCount}
        cartTotal={cartTotal}
        onClick={handleOpenCart}
      />

      {/* Cart Panel */}
      <CartPanel
        cart={cart}
        cartTotal={cartTotal}
        isOpen={cartOpen}
        onClose={handleCloseCart}
        onUpdateQuantity={updateQuantity}
        onAddNote={handleAddNote}
        onCheckout={handleOpenCheckout}
        onExploreMenu={handleExploreMenu}
      />

      {/* Checkout Panel */}
      <CheckoutPanel
        isOpen={checkoutOpen}
        cart={cart}
        cartTotal={cartTotal}
        orderType={orderType}
        tableNumber={tableNumber}
        customerName={customerName}
        setCustomerName={setCustomerName}
        customerPhone={customerPhone}
        setCustomerPhone={setCustomerPhone}
        address={address}
        setAddress={setAddress}
        notes={notes}
        setNotes={setNotes}
        onClose={handleCloseCheckout}
        onSuccess={handleCheckoutSuccess}
      />

      {/* Success Panel */}
      <SuccessPanel
        savedOrder={savedOrder}
        onClose={() => setSavedOrder(null)}
        onSend={handleSendOrder}
      />

      <NoteModal
        item={noteItem}
        onClose={() => setNoteItem(null)}
        onSave={handleSaveNote}
      />
      <FestivalModal
        isOpen={location.pathname === '/' && festivalModalOpen}
        onClose={() => setFestivalModalOpen(false)}
      />
      <Toast toast={toast} onDismiss={() => setToast(null)} />
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

export default App;
