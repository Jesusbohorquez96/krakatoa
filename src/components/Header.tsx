import { Flame, Menu, ShoppingBag, X } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { useState } from 'react';

type HeaderProps = {
  cartCount: number;
  onCartClick: () => void;
};

export function Header({ cartCount, onCartClick }: HeaderProps) {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const homeUrl = `/${location.search}`;
  const menuUrl = `/menu${location.search}`;
  
  return (
    <header className="site-header">
      <Link to={homeUrl} className="brand" aria-label="Krakatoa inicio">
        <span className="brand-mark">
          <Flame size={24} strokeWidth={2.4} />
        </span>
        <span>
          <strong>KRAKATOA</strong>
          <small>PARRILLA</small>
        </span>
      </Link>
      
      <nav className="desktop-nav" aria-label="Navegación principal">
        <Link to={homeUrl} className={location.pathname === '/' ? 'active' : ''}>Inicio</Link>
        <Link to={menuUrl} className={location.pathname === '/menu' ? 'active' : ''}>Menú</Link>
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
        </div>
      )}
    </header>
  );
}
