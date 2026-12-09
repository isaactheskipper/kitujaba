import { Link } from 'react-router-dom';
import { ArrowRight, MessageCircle, ShoppingBag, Trash2 } from 'lucide-react';
import { useCart } from '../context/CartContext';
import QuantitySelector from '../components/QuantitySelector';
import { formatKsh } from '../utils/currency';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import { getFlavour } from '../data/products';
import usePageMeta from '../hooks/usePageMeta';

export default function Cart() {
  usePageMeta(
    'Your cart — Kitu Jaba concept',
    'Review the demonstration Kitu Jaba cart, adjust quantities and continue to the concept checkout.',
  );

  const {
    detailedLines,
    subtotal,
    deliveryFee,
    total,
    increment,
    decrement,
    removeItem,
    clearCart,
  } = useCart();

  const whatsappUrl = buildWhatsAppUrl(
    detailedLines.map((line) => ({
      name: line.name,
      quantity: line.quantity,
      price: line.price,
    })),
  );

  if (detailedLines.length === 0) {
    return (
      <section className="wrap not-found">
        <span className="empty-state__icon" aria-hidden="true">
          <ShoppingBag size={26} strokeWidth={1.6} />
        </span>
        <p className="eyebrow">Cart</p>
        <h1 className="display display-lg">Nothing in the cart yet</h1>
        <p className="lede">
          Add a concept bottle or a concept set and it will wait here — even after you refresh the
          page.
        </p>
        <Link to="/shop" className="btn">
          Browse the concept range
          <ArrowRight className="btn__icon" size={16} strokeWidth={2} aria-hidden="true" />
        </Link>
      </section>
    );
  }

  return (
    <section className="wrap">
      <nav className="breadcrumbs" aria-label="Breadcrumb" style={{ paddingTop: '1.5rem' }}>
        <Link to="/">Home</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">Cart</span>
      </nav>

      <div className="cart-layout">
        <div>
          <h1 className="display display-lg" style={{ marginBottom: '1.5rem' }}>
            Your cart
          </h1>

          <div className="cart-lines">
            {detailedLines.map((line) => {
              const flavour = getFlavour(line);
              const displayImage = flavour?.transparent ?? line.image;
              const displayAlt = flavour?.transparentAlt ?? line.imageAlt;
              const displayWidth = flavour?.transparentWidth ?? 1080;
              const displayHeight = flavour?.transparentHeight ?? 1080;
              return (
                <article className="cart-page-line" key={line.id}>
                  <div
                    className={`cart-page-line__media${flavour ? ' cart-page-line__media--cutout' : ''}`}
                  >
                    <img
                      src={displayImage}
                      alt={displayAlt}
                      width={displayWidth}
                      height={displayHeight}
                      loading="lazy"
                    />
                  </div>
                <div className="cart-page-line__body">
                  <h2 className="product-card__name">
                    <Link to={`/product/${line.id}`}>{line.name}</Link>
                  </h2>
                  <p className="cart-line__meta">
                    {line.ref} · {formatKsh(line.price)} each
                  </p>
                  <div className="cart-page-line__foot">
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
                    <button
                      type="button"
                      className="link-underline"
                      style={{ color: 'var(--ink-tertiary)' }}
                      onClick={() => removeItem(line.id)}
                    >
                      <Trash2 size={14} strokeWidth={2} aria-hidden="true" />
                      Remove
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
          </div>

          <button
            type="button"
            className="link-underline"
            style={{ marginTop: '1.25rem', color: 'var(--ink-tertiary)' }}
            onClick={clearCart}
          >
            <Trash2 size={14} strokeWidth={2} aria-hidden="true" />
            Clear the whole cart
          </button>
        </div>

        <aside className="cart-summary" aria-label="Order summary">
          <h2 className="cart-summary__title">Summary</h2>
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

          <Link to="/checkout" className="btn btn--primary btn--block" style={{ marginTop: '0.5rem' }}>
            Continue to checkout
            <ArrowRight className="btn__icon" size={16} strokeWidth={2} aria-hidden="true" />
          </Link>
          <a
            className="btn btn--ghost btn--block"
            href={whatsappUrl}
            target="_blank"
            rel="noreferrer noopener"
          >
            <MessageCircle className="btn__icon" size={16} strokeWidth={2} aria-hidden="true" />
            Send this order on WhatsApp
          </a>
          <p className="micro">
            The WhatsApp link is wired to a demonstration destination and sends a request — not an
            order.
          </p>
        </aside>
      </div>
    </section>
  );
}
