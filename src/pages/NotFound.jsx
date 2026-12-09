import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import usePageMeta from '../hooks/usePageMeta';

export default function NotFound() {
  usePageMeta('Page not found — Kitu Jaba', 'That page is not part of the Kitu Jaba concept site.');

  return (
    <section className="wrap not-found">
      <p className="eyebrow">Error 404</p>
      <h1 className="display display-lg">That page is not on the shelf.</h1>
      <p className="lede">
        The link may be from an older version of the concept. Start again from the home page or the
        shop.
      </p>
      <div className="product__actions">
        <Link to="/" className="btn">
          Back to the home page
        </Link>
        <Link to="/shop" className="btn btn--ghost">
          Open the shop
          <ArrowRight className="btn__icon" size={16} strokeWidth={2} aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
