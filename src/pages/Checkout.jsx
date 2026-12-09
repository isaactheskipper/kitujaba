import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AlertTriangle, Lock, MessageCircle, ShieldCheck } from 'lucide-react';
import CheckoutForm from '../components/CheckoutForm';
import { useCart } from '../context/CartContext';
import { siteConfig } from '../data/siteConfig';
import { formatKsh } from '../utils/currency';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import usePageMeta from '../hooks/usePageMeta';

const LAST_ORDER_KEY = 'kitujaba.lastOrder.v1';

/** Accepts 07…, 01…, +2547…, 2547… and the same with spaces or dashes. */
export function isValidKenyanPhone(value) {
  const cleaned = value.replace(/[\s-]/g, '');
  return /^(\+?254|0)(7|1)\d{8}$/.test(cleaned);
}

function buildReference() {
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let suffix = '';
  for (let i = 0; i < 6; i += 1) {
    suffix += alphabet[Math.floor(Math.random() * alphabet.length)];
  }
  return `KJ-DEMO-${suffix}`;
}

export default function Checkout() {
  usePageMeta(
    'Checkout — Kitu Jaba concept',
    'A demonstration checkout for the Kitu Jaba concept store. Validate Kenyan delivery details and see a simulated order confirmation.',
  );

  const navigate = useNavigate();
  const { detailedLines, subtotal, deliveryFee, total, clearCart } = useCart();

  const [values, setValues] = useState({
    name: '',
    phone: '',
    address: '',
    town: '',
    county: '',
    instructions: '',
    payment: siteConfig.payments.methods[0].id,
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const onChange = (field, value) => {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => {
      if (!current[field]) return current;
      const next = { ...current };
      delete next[field];
      return next;
    });
  };

  const validate = () => {
    const next = {};
    if (values.name.trim().length < 2) next.name = 'Enter the name for the delivery.';
    if (!values.phone.trim()) next.phone = 'Enter a phone number we can confirm the order with.';
    else if (!isValidKenyanPhone(values.phone))
      next.phone = 'That does not look like a Kenyan number. Use 07xx xxx xxx or +254 7xx xxx xxx.';
    if (values.address.trim().length < 4)
      next.address = 'Enter the estate or street for the delivery.';
    if (values.town.trim().length < 2) next.town = 'Enter the town or estate area.';
    if (!values.county) next.county = 'Choose the county for the delivery.';
    return next;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      const firstField = document.querySelector('[aria-invalid="true"]');
      firstField?.focus();
      return;
    }

    setSubmitting(true);
    const order = {
      reference: buildReference(),
      customer: { ...values },
      lines: detailedLines.map((line) => ({
        id: line.id,
        name: line.name,
        quantity: line.quantity,
        price: line.price,
        lineTotal: line.lineTotal,
      })),
      subtotal,
      deliveryFee,
      total,
      createdAt: new Date().toISOString(),
    };

    try {
      window.sessionStorage.setItem(LAST_ORDER_KEY, JSON.stringify(order));
    } catch {
      /* storage unavailable — the confirmation still renders from route state */
    }

    clearCart();
    navigate('/order-confirmation', { state: { order } });
  };

  const whatsappUrl = buildWhatsAppUrl(
    detailedLines.map((line) => ({
      name: line.name,
      quantity: line.quantity,
      price: line.price,
    })),
    { note: values.town ? `Deliver to ${values.town}, ${values.county}` : '' },
  );

  if (detailedLines.length === 0) {
    return (
      <section className="wrap not-found">
        <p className="eyebrow">Checkout</p>
        <h1 className="display display-lg">There is nothing to check out</h1>
        <p className="lede">
          Add a concept product to the cart first and the demonstration checkout will pick it up.
        </p>
        <Link to="/shop" className="btn">
          Browse the concept range
        </Link>
      </section>
    );
  }

  return (
    <section className="wrap">
      <nav className="breadcrumbs" aria-label="Breadcrumb" style={{ paddingTop: '1.5rem' }}>
        <Link to="/">Home</Link>
        <span aria-hidden="true">/</span>
        <Link to="/cart">Cart</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">Checkout</span>
      </nav>

      <div className="checkout-layout">
        <form className="checkout-panel" onSubmit={handleSubmit} noValidate>
          <div className="concept-note">
            <AlertTriangle className="concept-note__icon" size={16} strokeWidth={2.2} aria-hidden="true" />
            <span>
              <strong>Demonstration checkout.</strong> No payment is taken, no M-Pesa prompt is
              shown, no card details are requested and no order is stored on a server. Submitting
              this form only produces a local demonstration reference.
            </span>
          </div>

          <CheckoutForm
            values={values}
            errors={errors}
            onChange={onChange}
            paymentMethods={siteConfig.payments.methods}
          />

          <div className="checkout-section">
            <button type="submit" className="btn btn--primary btn--block" disabled={submitting}>
              <Lock className="btn__icon" size={16} strokeWidth={2} aria-hidden="true" />
              {submitting ? 'Creating the demo order…' : 'Place the demonstration order'}
            </button>
            <a
              className="btn btn--ghost btn--block"
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer noopener"
            >
              <MessageCircle className="btn__icon" size={16} strokeWidth={2} aria-hidden="true" />
              Send this order on WhatsApp instead
            </a>
            <p className="micro" style={{ textAlign: 'center' }}>
              <ShieldCheck
                size={14}
                strokeWidth={2}
                aria-hidden="true"
                style={{ display: 'inline', verticalAlign: '-2px', marginRight: '0.3rem' }}
              />
              The WhatsApp destination is a demonstration and sends a request rather than an order.
            </p>
          </div>
        </form>

        <aside className="checkout-summary" aria-label="Order summary">
          <h2 className="checkout-summary__title">Order summary</h2>
          <div className="checkout-summary__lines">
            {detailedLines.map((line) => (
              <p className="checkout-summary__line" key={line.id}>
                <span>
                  {line.name} × {line.quantity}
                </span>
                <strong>{formatKsh(line.lineTotal)}</strong>
              </p>
            ))}
          </div>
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
          <p className="micro micro--inverse">
            Prices are demonstration figures in whole Kenyan shillings. Delivery coverage is not
            confirmed by the brand.
          </p>
        </aside>
      </div>
    </section>
  );
}
