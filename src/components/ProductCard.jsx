import { Link } from 'react-router-dom';
import { MessageCircle, Plus } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { getFlavour } from '../data/products';
import { formatKsh } from '../utils/currency';
import { buildSingleProductUrl } from '../utils/whatsapp';

export default function ProductCard({ product, index = 0 }) {
  const { addItem } = useCart();
  const flavour = getFlavour(product);
  // Use transparent PNG for single flavour products, fall back to product.image for bundles
  const displayImage = flavour?.transparent ?? product.image;
  const displayAlt = flavour?.transparentAlt ?? product.imageAlt;
  const displayWidth = flavour?.transparentWidth ?? 1080;
  const displayHeight = flavour?.transparentHeight ?? 1080;

  return (
    <article className="product-card">
      <Link
        to={`/product/${product.id}`}
        className={`product-card__media${flavour ? ' product-card__media--cutout' : ''}`}
        aria-label={`View ${product.name}`}
      >
        <img
          src={displayImage}
          alt={displayAlt}
          width={displayWidth}
          height={displayHeight}
          loading={index < 2 ? 'eager' : 'lazy'}
          decoding="async"
        />
      </Link>

      <div className="product-card__body">
        <p className="product-card__eyebrow">{product.badge}</p>
        <h3 className="product-card__name">
          <Link to={`/product/${product.id}`}>{product.name}</Link>
        </h3>
        <p className="product-card__meta">
          {product.ref} · {product.category === 'set' ? 'Concept set' : 'Concept single'}
        </p>
        <p className="product-card__price">
          {formatKsh(product.price)}
          {product.compareAt ? (
            <span className="product-card__compare">{formatKsh(product.compareAt)}</span>
          ) : null}
          <span className="product-card__meta">demo</span>
        </p>

        <div className="product-card__actions">
          <button
            type="button"
            className="btn btn--sm"
            onClick={() => addItem(product.id, 1)}
            aria-label={`Add ${product.name} to cart`}
          >
            <Plus className="btn__icon" size={15} strokeWidth={2.2} aria-hidden="true" />
            Add to cart
          </button>
          <a
            className="btn btn--ghost btn--sm"
            href={buildSingleProductUrl(product, 1)}
            target="_blank"
            rel="noreferrer noopener"
          >
            <MessageCircle className="btn__icon" size={15} strokeWidth={2} aria-hidden="true" />
            WhatsApp
          </a>
        </div>

        {flavour ? (
          <p className="product-card__note">
            Supplied photography · price and packaging are demonstration only
          </p>
        ) : null}
      </div>
    </article>
  );
}
