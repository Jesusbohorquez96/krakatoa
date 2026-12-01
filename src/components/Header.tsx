import { Menu, ShoppingBag, X } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { useState } from 'react';

type HeaderProps = {
  cartCount: number;
  onCartClick: () => void;
  tableNumber: string;
};

export function Header({ cartCount, onCartClick, tableNumber }: HeaderProps) {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const homeUrl = `/${location.search}`;
  const menuUrl = `/menu${location.search}`;
  const ordersUrl = `/pedidos${location.search}`;
  
  return (
    <header className="site-header">
      <div className="brand-area">
        <Link to={homeUrl} className="brand" aria-label="Krakatoa inicio">
          <span className="brand-mark">
            <img src="/krakatoa-logo.png" alt="" />
          </span>
          <span>
            <strong>KRAKATOA</strong>
            <small>PARRILLA</small>
          </span>
        </Link>
        {tableNumber && (
          <span className="table-indicator" aria-label={`Mesa ${tableNumber} activa`}>
            M {tableNumber}
          </span>
        )}
      </div>
      
      <nav className="desktop-nav" aria-label="Navegación principal">
        <Link to={homeUrl} className={location.pathname === '/' ? 'active' : ''}>Inicio</Link>
        <Link to={menuUrl} className={location.pathname === '/menu' ? 'active' : ''}>Menú</Link>
        <Link to={ordersUrl} className={location.pathname === '/pedidos' ? 'active' : ''}>Pedidos</Link>
      </nav>

      <div className="header-actions">
        {cartCount > 0 && (
          <button
            className="header-cart"
            onClick={onCartClick}
            aria-label="Abrir carrito"
          >
            <ShoppingBag size={19} />
            <span>Mi pedido</span>
            <b>{cartCount}</b>
          </button>
        )}
        
        <button
          className="menu-toggle"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label={mobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {mobileMenuOpen && (
        <div className="mobile-menu">
          <Link 
            to={homeUrl} 
            className={location.pathname === '/' ? 'active' : ''}
            onClick={() => setMobileMenuOpen(false)}
          >
            Inicio
          </Link>
          <Link 
            to={menuUrl} 
            className={location.pathname === '/menu' ? 'active' : ''}
            onClick={() => setMobileMenuOpen(false)}
          >
            Menú
          </Link>
          <Link
            to={ordersUrl}
            className={location.pathname === '/pedidos' ? 'active' : ''}
            onClick={() => setMobileMenuOpen(false)}
          >
            Pedidos
          </Link>
        </div>
      )}
    </header>
  );
}
