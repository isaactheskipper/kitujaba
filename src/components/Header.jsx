import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, ShoppingBag, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useCart } from '../context/CartContext';
import { conceptNotice, siteConfig } from '../data/siteConfig';

const NAV_LINKS = [
  { to: '/shop', label: 'Shop' },
  { to: '/flavours', label: 'Flavours' },
  { to: '/our-story', label: 'Our story' },
  { to: '/contact', label: 'Contact' },
];

export default function Header() {
  const { count, openDrawer } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.classList.toggle('is-locked', menuOpen);
    return () => document.body.classList.remove('is-locked');
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  return (
    <>
      <div className="notice-bar">
        <div className="wrap notice-bar__inner">
          <span className="notice-bar__dot" aria-hidden="true" />
          <span>
            <strong>{conceptNotice}</strong> · {siteConfig.availability.note}
          </span>
        </div>
      </div>

      <header
        className={`site-header${location.pathname === '/' ? ' site-header--home' : ''}`}
        data-menu-open={menuOpen ? 'true' : 'false'}
      >
        <div className="wrap site-header__inner">
          <Link to="/" className="wordmark" aria-label={`${siteConfig.brandName} home`}>
            {siteConfig.brandName}
            <span className="wordmark__dot" aria-hidden="true" />
          </Link>

          <nav
            className="site-nav"
            data-open={menuOpen ? 'true' : 'false'}
            aria-label="Primary"
            id="primary-navigation"
          >
            {NAV_LINKS.map((link) => (
              <NavLink key={link.to} to={link.to} className="site-nav__link">
                {link.label}
              </NavLink>
            ))}
            <NavLink to="/cart" className="site-nav__link">
              Cart
            </NavLink>
          </nav>

          <div className="header-actions">
            <button
              type="button"
              className="cart-trigger"
              onClick={openDrawer}
              aria-label={`Open cart, ${count} item${count === 1 ? '' : 's'}`}
            >
              <ShoppingBag size={18} strokeWidth={2} aria-hidden="true" />
              <span className="cart-trigger__label">Cart</span>
              <span className="cart-trigger__count" aria-hidden="true">
                {count}
              </span>
            </button>

            <button
              type="button"
              className="menu-toggle"
              onClick={() => setMenuOpen((open) => !open)}
              aria-expanded={menuOpen}
              aria-controls="primary-navigation"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            >
              {menuOpen ? (
                <X size={20} strokeWidth={2} aria-hidden="true" />
              ) : (
                <Menu size={20} strokeWidth={2} aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen ? (
          <motion.button
            type="button"
            aria-label="Close menu"
            className="drawer-backdrop"
            style={{ zIndex: 94 }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setMenuOpen(false)}
          />
        ) : null}
      </AnimatePresence>
    </>
  );
}
