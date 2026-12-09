import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, ShoppingBag, Trash2, X } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { formatKsh } from '../utils/currency';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import QuantitySelector from './QuantitySelector';

export default function CartDrawer() {
  const {
    detailedLines,
    subtotal,
    deliveryFee,
    total,
    isDrawerOpen,
    closeDrawer,
    increment,
    decrement,
    removeItem,
    clearCart,
  } = useCart();

  const panelRef = useRef(null);
  const closeRef = useRef(null);

  useEffect(() => {
    if (!isDrawerOpen) return undefined;
    document.body.classList.add('is-locked');
    closeRef.current?.focus();

    const onKeyDown = (event) => {
      if (event.key === 'Escape') closeDrawer();
      if (event.key === 'Tab' && panelRef.current) {
        const focusable = panelRef.current.querySelectorAll(
          'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])',
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.classList.remove('is-locked');
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isDrawerOpen, closeDrawer]);

  const whatsappUrl = buildWhatsAppUrl(
    detailedLines.map((line) => ({
      name: line.name,
      quantity: line.quantity,
      price: line.price,
    })),
  );

  return (
    <AnimatePresence>
      {isDrawerOpen ? (
        <>
          <motion.button
            type="button"
            className="drawer-backdrop"
            aria-label="Close cart"
            onClick={closeDrawer}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
          />

          <motion.aside
            className="cart-drawer"
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label="Shopping cart"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 34 }}
          >
            <div className="cart-drawer__head">
              <h2 className="display display-sm">Your cart</h2>
              <button
                type="button"
                className="icon-btn"
                onClick={closeDrawer}
                aria-label="Close cart"
                ref={closeRef}
              >
                <X size={20} strokeWidth={2} aria-hidden="true" />
              </button>
            </div>

            <div className="cart-drawer__body">
              {detailedLines.length === 0 ? (
                <div className="empty-state">
                  <span className="empty-state__icon" aria-hidden="true">
                    <ShoppingBag size={26} strokeWidth={1.6} />
                  </span>
                  <h3 className="display display-sm">Your cart is empty</h3>
                  <p className="micro">
                    Nothing has been added yet. Browse the concept range to start an order.
                  </p>
                  <Link to="/shop" className="btn" onClick={closeDrawer}>
                    Browse the concept range
                  </Link>
                </div>
              ) : (
                detailedLines.map((line) => (
                  <div className="cart-line" key={line.id}>
                    <div className="cart-line__media">
                      <img src={line.image} alt={line.imageAlt} width={1080} height={1080} loading="lazy" />
                    </div>
                    <div>
                      <p className="cart-line__name">{line.name}</p>
                      <p className="cart-line__meta">
                        {line.ref} · {formatKsh(line.price)} each
                      </p>
                      <div className="cart-line__row">
                        <QuantitySelector
                          value={line.quantity}
                          onChange={(next) => {
                            if (next < 1) removeItem(line.id);
                            else if (next > line.quantity) increment(line.id);
                            else decrement(line.id);
                          }}
                          label={`Quantity for ${line.name}`}
                        />
                        <span className="cart-line__price">{formatKsh(line.lineTotal)}</span>
                      </div>
                      <button
                        type="button"
                        className="link-underline"
                        style={{ marginTop: '0.6rem', color: 'var(--ink-tertiary)' }}
                        onClick={() => removeItem(line.id)}
                      >
                        <Trash2 size={14} strokeWidth={2} aria-hidden="true" />
                        Remove
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            {detailedLines.length > 0 ? (
              <div className="cart-drawer__foot">
                <div className="summary-row">
                  <span>Subtotal</span>
                  <span>{formatKsh(subtotal)}</span>
                </div>
                <div className="summary-row">
                  <span>Demonstration delivery</span>
                  <span>{formatKsh(deliveryFee)}</span>
                </div>
                <div className="summary-row summary-row--total">
                  <span>Total</span>
                  <span>{formatKsh(total)}</span>
                </div>

                <Link to="/checkout" className="btn btn--primary btn--block" onClick={closeDrawer}>
                  Go to checkout
                  <ArrowRight className="btn__icon" size={16} strokeWidth={2} aria-hidden="true" />
                </Link>
                <a
                  className="btn btn--ghost btn--block"
                  href={whatsappUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                >
                  Send this order on WhatsApp
                </a>
                <button
                  type="button"
                  className="link-underline"
                  style={{ color: 'var(--ink-tertiary)', justifySelf: 'center' }}
                  onClick={clearCart}
                >
                  Clear cart
                </button>
              </div>
            ) : null}
          </motion.aside>
        </>
      ) : null}
    </AnimatePresence>
  );
}
