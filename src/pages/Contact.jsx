import { Link } from 'react-router-dom';
import { Mail, MapPin, MessageCircle, PhoneCall, Store } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { buildContactUrl } from '../utils/whatsapp';
import usePageMeta from '../hooks/usePageMeta';

export default function Contact() {
  usePageMeta(
    'Contact — Kitu Jaba concept',
    'Contact the Kitu Jaba concept desk by WhatsApp or email. Business details are placeholders until the brand supplies verified information.',
  );

  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <nav className="breadcrumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Contact</span>
          </nav>
          <p className="eyebrow">The order desk</p>
          <h1 className="display display-lg" style={{ maxWidth: '18ch', marginTop: '0.75rem' }}>
            Talk to the people who would answer.
          </h1>
          <p className="lede" style={{ marginTop: '1rem' }}>
            Every detail on this page is a demonstration. The brand has not published a phone number,
            an address or opening hours, so the page shows what is missing instead of inventing it.
          </p>
        </div>
      </section>

      <section className="wrap contact-layout">
        <div style={{ display: 'grid', gap: 'var(--space-md)' }}>
          <div className="contact-card">
            <span className="contact-card__label">
              <MessageCircle
                size={14}
                strokeWidth={2}
                aria-hidden="true"
                style={{ display: 'inline', verticalAlign: '-2px', marginRight: '0.35rem' }}
              />
              WhatsApp
            </span>
            <p className="contact-card__value">Order desk (demonstration number)</p>
            <p className="micro">
              The WhatsApp destination in this concept is a demonstration number that has not been assigned
              to a business. Replace it in <code>src/data/siteConfig.js</code> before launch.
            </p>
            <a
              className="btn btn--ghost"
              href={buildContactUrl(
                'Hello Kitu Jaba — I have a question about the concept storefront.',
              )}
              target="_blank"
              rel="noreferrer noopener"
            >
              <MessageCircle className="btn__icon" size={16} strokeWidth={2} aria-hidden="true" />
              Open WhatsApp
            </a>
          </div>

          <div className="contact-card">
            <span className="contact-card__label">
              <Mail
                size={14}
                strokeWidth={2}
                aria-hidden="true"
                style={{ display: 'inline', verticalAlign: '-2px', marginRight: '0.35rem' }}
              />
              Email
            </span>
            <p className="contact-card__value">{siteConfig.contact.email}</p>
            <p className="micro">
              A reserved <code>.example</code> domain, used here so the concept never sends mail to
              a real inbox.
            </p>
            <a className="btn btn--ghost" href={`mailto:${siteConfig.contact.email}`}>
              <Mail className="btn__icon" size={16} strokeWidth={2} aria-hidden="true" />
              Write an email
            </a>
          </div>
        </div>

        <div style={{ display: 'grid', gap: 'var(--space-md)' }}>
          <div className="contact-card contact-card--empty">
            <span className="contact-card__label">
              <PhoneCall
                size={14}
                strokeWidth={2}
                aria-hidden="true"
                style={{ display: 'inline', verticalAlign: '-2px', marginRight: '0.35rem' }}
              />
              Phone line
            </span>
            <p className="contact-card__value">Not published yet</p>
            <p className="micro">
              No verified business phone number is available for this proposal.
            </p>
          </div>

          <div className="contact-card contact-card--empty">
            <span className="contact-card__label">
              <MapPin
                size={14}
                strokeWidth={2}
                aria-hidden="true"
                style={{ display: 'inline', verticalAlign: '-2px', marginRight: '0.35rem' }}
              />
              Where to find us
            </span>
            <p className="contact-card__value">Not published yet</p>
            <p className="micro">
              No business address or shop location has been verified, so none is shown here.
            </p>
          </div>

          <div className="contact-card contact-card--empty">
            <span className="contact-card__label">
              <Store
                size={14}
                strokeWidth={2}
                aria-hidden="true"
                style={{ display: 'inline', verticalAlign: '-2px', marginRight: '0.35rem' }}
              />
              Opening hours
            </span>
            <p className="contact-card__value">Not published yet</p>
            <p className="micro">
              The brand has not confirmed trading hours or delivery coverage.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
