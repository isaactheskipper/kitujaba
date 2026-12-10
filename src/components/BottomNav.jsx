import { useCallback, useEffect, useRef, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Home, Leaf, Menu, ShoppingBag, User } from 'lucide-react';
import { useCart } from '../context/CartContext';

const NAV_LINKS = [
  { to: '/', label: 'Home', icon: Home, ariaLabel: 'Home' },
  { to: '/shop', label: 'Shop', icon: Leaf, ariaLabel: 'Shop' },
  { to: '/cart', label: 'Cart', icon: ShoppingBag, ariaLabel: 'Cart' },
  { to: '/our-story', label: 'Our Story', icon: User, ariaLabel: 'Our Story' },
];

const MOBILE_BREAKPOINT = 1023;
const COLLAPSE_THRESHOLD = 24;

export default function BottomNav() {
  const { count } = useCart();
  const { pathname } = useLocation();
  const [collapsed, setCollapsed] = useState(false);
  const [isMobile, setIsMobile] = useState(
    () => window.matchMedia(`(max-width: ${MOBILE_BREAKPOINT}px)`).matches
  );
  const lastScrollY = useRef(0);
  const ticking = useRef(false);

  const activeTo = useCallback(() => {
    if (pathname === '/') return '/';
    for (const link of NAV_LINKS) {
      if (link.to !== '/' && pathname.startsWith(link.to)) return link.to;
    }
    return null;
  }, [pathname]);

  useEffect(() => {
    const query = window.matchMedia(`(max-width: ${MOBILE_BREAKPOINT}px)`);
    const onChange = () => setIsMobile(query.matches);
    query.addEventListener('change', onChange);
    return () => query.removeEventListener('change', onChange);
  }, []);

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
        setCollapsed(delta > 0);
      }

      lastScrollY.current = Math.max(0, y);
      ticking.current = false;
    });
  }, []);

  useEffect(() => {
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [onScroll]);

  // Expanding the dock is a user action, so keep the scroll reference in sync
  // with where the page is right now. Without this the next tiny scroll can
  // immediately re-collapse it.
  const handleToggle = useCallback(() => {
    lastScrollY.current = Math.max(0, window.scrollY);
    setCollapsed(false);
  }, []);

  if (!isMobile) return null;

  const active = activeTo();

  return (
    <nav
      className={`bottom-nav${collapsed ? ' bottom-nav--collapsed' : ''}`}
      aria-label="Primary navigation"
    >
      <div className="bottom-nav__items" inert={collapsed} aria-hidden={collapsed}>
        {NAV_LINKS.map((link) => {
          const Icon = link.icon;
          const isActive = active === link.to;
          const isCart = link.to === '/cart';
          return (
            <NavLink
              key={link.to}
              to={link.to}
              className={`bottom-nav__item${isActive ? ' bottom-nav__item--active' : ''}`}
              aria-label={
                isCart ? `Cart, ${count} item${count === 1 ? '' : 's'}` : link.ariaLabel
              }
              aria-current={isActive ? 'page' : undefined}
            >
              <span className="bottom-nav__icon">
                <Icon size={21} strokeWidth={1.9} aria-hidden="true" />
              </span>
              {isCart && count > 0 ? (
                <span className="bottom-nav__badge" aria-hidden="true">
                  {count}
                </span>
              ) : null}
            </NavLink>
          );
        })}
      </div>

      <button
        type="button"
        className="bottom-nav__toggle"
        aria-label="Open navigation"
        inert={!collapsed}
        onClick={handleToggle}
      >
        <Menu size={22} strokeWidth={2} aria-hidden="true" />
      </button>
    </nav>
  );
}
