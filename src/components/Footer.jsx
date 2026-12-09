import { Link } from 'react-router-dom';
import { Mail, MessageCircle, ArrowRight } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { buildContactUrl } from '../utils/whatsapp';
import { flavours } from '../data/flavours';

export default function Footer() {
  const year = new Date().getFullYear();
  // Use the first flavour's palette for the footer accent
  const footerFlavour = flavours[0];

  return (
    <footer className="site-footer" style={{ '--footer-bg': footerFlavour.background, '--footer-text': footerFlavour.text, '--footer-accent': footerFlavour.accent }}>
      <div className="wrap">
        <div className="site-footer__grid">
          <div className="site-footer__brand">
            <Link to="/" className="wordmark" style={{ color: 'var(--ivory-50)' }}>
              {siteConfig.brandName}
              <span className="wordmark__dot" aria-hidden="true" />
            </Link>
            <p className="micro micro--inverse" style={{ marginTop: '1rem', maxWidth: '34ch' }}>
              {siteConfig.conceptStatus}
            </p>
            <p className="micro micro--inverse" style={{ marginTop: '0.75rem' }}>
              {siteConfig.tagline}
            </p>
          </div>

          <div>
            <h2 className="site-footer__title">Shop</h2>
            <ul className="site-footer__links">
              <li>
                <Link to="/shop">All concept products</Link>
              </li>
              <li>
                <Link to="/shop?category=single">Concept singles</Link>
              </li>
              <li>
                <Link to="/shop?category=set">Concept sets</Link>
              </li>
              <li>
                <Link to="/cart">Your cart</Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="site-footer__title">Brand</h2>
            <ul className="site-footer__links">
              <li>
                <Link to="/our-story">Our story</Link>
              </li>
              <li>
                <Link to="/flavours">Flavour journey</Link>
              </li>
              <li>
                <Link to="/contact">Contact</Link>
              </li>
              <li>
                <Link to="/checkout">Checkout</Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="site-footer__title">Order desk</h2>
            <ul className="site-footer__links">
              <li>
                <a
                  href={buildContactUrl(
                    'Hello Kitu Jaba — I have a question about the concept storefront.',
                  )}
                  target="_blank"
                  rel="noreferrer noopener"
                >
                  <MessageCircle
                    size={15}
                    strokeWidth={2}
                    aria-hidden="true"
                    style={{ display: 'inline', verticalAlign: '-2px', marginRight: '0.4rem' }}
                  />
                  WhatsApp the concept desk
                </a>
              </li>
              <li>
                <a href={`mailto:${siteConfig.contact.email}`}>
                  <Mail
                    size={15}
                    strokeWidth={2}
                    aria-hidden="true"
                    style={{ display: 'inline', verticalAlign: '-2px', marginRight: '0.4rem' }}
                  />
                  {siteConfig.contact.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="site-footer__divider" aria-hidden="true" />

        <div className="site-footer__bottom">
          <div className="site-footer__credits">
            Photography supplied for concept. Stand-in image CC BY-SA 4.0.
          </div>
          <div className="site-footer__legal">
            <span>© {year} {siteConfig.brandName}. Concept storefront for brand review.</span>
            <Link to="/" className="site-footer__back-link" aria-label="Back to top">
              <ArrowRight size={14} strokeWidth={2} aria-hidden="true" />
              <span>Back to top</span>
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
