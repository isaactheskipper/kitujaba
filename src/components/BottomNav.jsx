import { useCallback, useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Home, Leaf, Menu, ShoppingBag, User } from 'lucide-react';
import { useCart } from '../context/CartContext';

const NAV_LINKS = [
  { to: '/', label: 'Home', icon: Home },
  { to: '/shop', label: 'Shop', icon: Leaf },
  { to: '/cart', label: 'Cart', icon: ShoppingBag },
  { to: '/our-story', label: 'Our Story', icon: User },
];

const MOBILE_BREAKPOINT = 1023;
const COLLAPSE_THRESHOLD = 24;
const COLLAPSED_WIDTH = 60;   /* toggle icon only */
const EXPANDED_WIDTH = 300;   /* full compact pill */

export default function BottomNav() {
  const { count } = useCart();
  const location = useLocation();
  const [collapsed, setCollapsed] = useState(false);
  const lastScrollY = useRef(0);
  const ticking = useRef(false);

  const activeTo = useCallback(() => {
    const { pathname } = location;
    if (pathname === '/') return '/';
    for (const link of NAV_LINKS) {
      if (link.to !== '/' && pathname.startsWith(link.to)) return link.to;
    }
    return null;
  }, [location.pathname]);

  const toggle = useCallback(() => setCollapsed((prev) => !prev), []);

  const onScroll = useCallback(() => {
    if (ticking.current) return;
    ticking.current = true;
    requestAnimationFrame(() => {
      const y = window.scrollY;
      const delta = y - lastScrollY.current;
      const atTop = y <= 0;

      if (atTop) {
        setCollapsed(false);
      } else if (Math.abs(delta) > COLLAPSE_THRESHOLD) {
        if (delta > 0) {
          setCollapsed(true);
        } else {
          setCollapsed(false);
        }
      }

      lastScrollY.current = y > 0 ? y : 0;
      ticking.current = false;
    });
  }, []);

  useEffect(() => {
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [onScroll]);

  const isMobile = window.matchMedia(`(max-width: ${MOBILE_BREAKPOINT}px)`).matches;

  if (!isMobile) return null;

  const active = activeTo();

  return (
    <nav
      className={`bottom-nav${collapsed ? ' bottom-nav--collapsed' : ''}`}
      aria-label="Primary navigation"
    >
      <button
        type="button"
        className="bottom-nav__toggle"
        aria-label={collapsed ? 'Open navigation' : 'Close navigation'}
        aria-expanded={!collapsed}
        onClick={toggle}
      >
        <Menu size={20} strokeWidth={2} aria-hidden="true" />
      </button>

      <div className="bottom-nav__items">
        {NAV_LINKS.map((link) => {
          const Icon = link.icon;
          const isActive = active === link.to;
          return (
            <NavLink
              key={link.to}
              to={link.to}
              className={`bottom-nav__item${isActive ? ' bottom-nav__item--active' : ''}`}
              aria-current={isActive ? 'page' : undefined}
              onClick={() => setCollapsed(false)}
            >
              <span className="bottom-nav__icon">
                <Icon size={18} strokeWidth={2} aria-hidden="true" />
              </span>
              <span className="bottom-nav__label">{link.label}</span>
            </NavLink>
          );
        })}
        <button
          type="button"
          className="bottom-nav__cart"
          aria-label={`Cart, ${count} item${count === 1 ? '' : 's'}`}
          onClick={() => setCollapsed(false)}
        >
          <span className="bottom-nav__icon">
            <ShoppingBag size={18} strokeWidth={2} aria-hidden="true" />
          </span>
          {count > 0 ? (
            <span className="bottom-nav__badge">{count}</span>
          ) : null}
        </button>
      </div>
    </nav>
  );
}
