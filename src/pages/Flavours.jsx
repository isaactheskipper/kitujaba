import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import FlavorShowcase from '../components/FlavorShowcase';
import ProductCard from '../components/ProductCard';
import MotionReveal from '../components/MotionReveal';
import { flavours } from '../data/flavours';
import { productById } from '../data/products';
import usePageMeta from '../hooks/usePageMeta';

export default function Flavours() {
  usePageMeta(
    'Flavour journey — Kitu Jaba',
    'The three publicly identified Kitu Jaba flavours, shown side by side in their own colours with demonstration prices.',
  );

  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <nav className="breadcrumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Flavours</span>
          </nav>
          <p className="eyebrow">The flavour journey</p>
          <h1 className="display display-lg" style={{ maxWidth: '18ch', marginTop: '0.75rem' }}>
            Three flavours, three colours.
          </h1>
          <p className="lede" style={{ marginTop: '1rem' }}>
            Each flavour is shown in its own colour with the supplied bottle photograph. Nothing is
            skipped, nothing jumps.
          </p>
        </div>
      </section>

      <FlavorShowcase />

      <section className="section flavour-shop" aria-labelledby="flavour-shop-heading">
        <div className="wrap">
          <div className="section-head">
            <MotionReveal>
              <p className="eyebrow">Take one home</p>
              <h2 id="flavour-shop-heading" className="display display-lg section-head__title">
                The three bottles, ready to order.
              </h2>
            </MotionReveal>
            <MotionReveal delay={0.08}>
              <p className="section-head__aside">
                Every price below is a demonstration figure for the concept storefront.
              </p>
            </MotionReveal>
          </div>

          <div className="product-grid">
            {flavours.map((flavour, index) => (
              <ProductCard key={flavour.id} product={productById[flavour.productId]} index={index} />
            ))}
          </div>

          <div style={{ marginTop: '2rem' }}>
            <Link to="/shop" className="btn btn--ghost">
              See the whole concept range
              <ArrowRight className="btn__icon" size={16} strokeWidth={2} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
