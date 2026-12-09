import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowRight, Check, Info, MessageCircle, ShoppingBag } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import ProductCard from '../components/ProductCard';
import QuantitySelector from '../components/QuantitySelector';
import { useCart } from '../context/CartContext';
import { productById, relatedProducts, getFlavour } from '../data/products';
import { formatKsh } from '../utils/currency';
import { buildSingleProductUrl } from '../utils/whatsapp';
import usePageMeta from '../hooks/usePageMeta';

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = productById[id];
  const { addItem } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const flavour = getFlavour(product);
  // Use transparent PNG for single flavour products, fall back to product.image for bundles
  const displayImage = flavour?.transparent ?? product.image;
  const displayAlt = flavour?.transparentAlt ?? product.imageAlt;
  const displayWidth = flavour?.transparentWidth ?? 1080;
  const displayHeight = flavour?.transparentHeight ?? 1080;

  usePageMeta(
    product ? `${product.name} — Kitu Jaba concept` : 'Product not found — Kitu Jaba',
    product
      ? `${product.description} Demonstration price ${formatKsh(product.price)}.`
      : 'This concept product could not be found.',
  );

  if (!product) {
    return (
      <section className="not-found wrap">
        <p className="eyebrow">404</p>
        <h1 className="display display-lg">That concept product is not in the range</h1>
        <p className="lede">
          The catalogue is small and deliberately so. Head back to the shop to see everything that
          is in it.
        </p>
        <Link to="/shop" className="btn">
          Back to the shop
        </Link>
      </section>
    );
  }

  const related = relatedProducts(product, 3);

  const handleAdd = () => {
    addItem(product.id, quantity);
    setAdded(true);
  };

  return (
    <>
      <section className="wrap">
        <nav className="breadcrumbs" aria-label="Breadcrumb" style={{ paddingTop: '1.5rem' }}>
          <Link to="/">Home</Link>
          <span aria-hidden="true">/</span>
          <Link to="/shop">Shop</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{product.name}</span>
        </nav>

        <div className="product">
          <figure className={`product__media${flavour ? ' product__media--cutout' : ''}`}>
            <img
              src={displayImage}
              alt={displayAlt}
              width={displayWidth}
              height={displayHeight}
              fetchPriority="high"
              decoding="async"
            />
            <figcaption className="product__media-caption">
              Supplied campaign photograph · packaging and recipe not verified
            </figcaption>
          </figure>

          <div className="product__info">
            <div>
              <p className="eyebrow">{product.badge}</p>
              <h1 className="product__title" style={{ marginTop: '0.6rem' }}>
                {product.name}
              </h1>
              <p className="micro" style={{ marginTop: '0.5rem' }}>
                Reference {product.ref} · {product.category === 'set' ? 'Concept set' : 'Concept single'}
              </p>
            </div>

            <p className="product__price">
              {formatKsh(product.price)}
              {product.compareAt ? (
                <span className="product__compare">{formatKsh(product.compareAt)}</span>
              ) : null}
              <small>demonstration price</small>
            </p>

            <p className="product__desc">{product.description}</p>

            <div className="product__details">
              {product.details.map((detail) => (
                <p className="product__detail" key={detail}>
                  <Check size={16} strokeWidth={2.2} aria-hidden="true" />
                  {detail}
                </p>
              ))}
              <p className="product__detail">
                <Info size={16} strokeWidth={2.2} aria-hidden="true" />
                No ingredients, volume, certification or health claim is stated anywhere in this
                concept, because none has been verified.
              </p>
            </div>

            <div className="product__buy">
              <div className="product__buy-row">
                <QuantitySelector value={quantity} onChange={setQuantity} label="Quantity" />
                <button type="button" className="btn" onClick={handleAdd}>
                  <ShoppingBag className="btn__icon" size={16} strokeWidth={2} aria-hidden="true" />
                  Add {quantity} to cart
                </button>
              </div>

              <AnimatePresence>
                {added ? (
                  <motion.p
                    className="concept-note"
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    role="status"
                  >
                    <Check className="concept-note__icon" size={16} strokeWidth={2.2} aria-hidden="true" />
                    Added {quantity} × {product.name} to your cart.
                  </motion.p>
                ) : null}
              </AnimatePresence>

              <div className="product__actions">
                <a
                  className="btn btn--secondary"
                  href={buildSingleProductUrl(product, quantity)}
                  target="_blank"
                  rel="noreferrer noopener"
                >
                  <MessageCircle className="btn__icon" size={16} strokeWidth={2} aria-hidden="true" />
                  Order on WhatsApp
                </a>
                <button type="button" className="btn btn--ghost" onClick={() => navigate('/cart')}>
                  View cart
                  <ArrowRight className="btn__icon" size={16} strokeWidth={2} aria-hidden="true" />
                </button>
              </div>

              <p className="micro">
                The WhatsApp button opens a pre-written message. It uses a demonstration destination
                and does not place an order.
              </p>
            </div>
          </div>
        </div>
      </section>

      {related.length > 0 ? (
        <section className="related" aria-labelledby="related-heading">
          <div className="wrap">
            <div className="section-head">
              <h2 id="related-heading" className="display display-md section-head__title">
                Also in the concept range
              </h2>
              <Link to="/shop" className="link-underline">
                See every product
                <ArrowRight size={15} strokeWidth={2} aria-hidden="true" />
              </Link>
            </div>
            <div className="product-grid">
              {related.map((item, index) => (
                <ProductCard key={item.id} product={item} index={index + 2} />
              ))}
            </div>
          </div>
        </section>
      ) : null}
    </>
  );
}
