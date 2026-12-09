import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Copy, MessageCircle } from 'lucide-react';
import { formatKsh } from '../utils/currency';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import usePageMeta from '../hooks/usePageMeta';

const LAST_ORDER_KEY = 'kitujaba.lastOrder.v1';

function readStoredOrder() {
  try {
    const raw = window.sessionStorage.getItem(LAST_ORDER_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export default function OrderConfirmation() {
  usePageMeta(
    'Demonstration order confirmed — Kitu Jaba',
    'A simulated Kitu Jaba concept order reference. No payment was taken and no order has been sent to the brand.',
  );

  const location = useLocation();
  const [order, setOrder] = useState(location.state?.order ?? null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!order) setOrder(readStoredOrder());
  }, [order]);

  if (!order) {
    return (
      <section className="wrap not-found">
        <p className="eyebrow">Order confirmation</p>
        <h1 className="display display-lg">No demonstration order to show</h1>
        <p className="lede">
          A confirmation appears here straight after the demonstration checkout is completed. Start
          an order to see how it reads.
        </p>
        <Link to="/shop" className="btn">
          Browse the concept range
        </Link>
      </section>
    );
  }

  const whatsappUrl = buildWhatsAppUrl(
    order.lines.map((line) => ({ name: line.name, quantity: line.quantity, price: line.price })),
    { note: `Reference ${order.reference}` },
  );

  const copyReference = async () => {
    try {
      await navigator.clipboard.writeText(order.reference);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section className="wrap confirmation">
      <span className="confirmation__mark" aria-hidden="true">
        <CheckCircle2 size={36} strokeWidth={2} />
      </span>

      <p className="eyebrow">Demonstration order</p>
      <h1 className="display display-lg">Your concept order is written up.</h1>

      <div className="concept-note" style={{ textAlign: 'left' }}>
        <MessageCircle className="concept-note__icon" size={16} strokeWidth={2.2} aria-hidden="true" />
        <span>
          <strong>Nothing has been ordered.</strong> This confirmation was generated locally by the
          demonstration checkout. No payment was taken, no M-Pesa prompt was shown, no card details
          were collected and no message has been sent to {order.customer.name.split(' ')[0]}.
        </span>
      </div>

      <button type="button" className="confirmation__ref" onClick={copyReference}>
        {order.reference}
        <Copy size={15} strokeWidth={2} aria-hidden="true" />
        <span className="visually-hidden">{copied ? 'Reference copied' : 'Copy reference'}</span>
      </button>
      {copied ? (
        <p className="micro" role="status">
          Reference copied to the clipboard.
        </p>
      ) : null}

      <div className="confirmation__list">
        {order.lines.map((line) => (
          <p className="summary-row" key={line.id}>
            <span>
              {line.name} × {line.quantity}
            </span>
            <span>{formatKsh(line.lineTotal)}</span>
          </p>
        ))}
        <p className="summary-row">
          <span>Subtotal</span>
          <span>{formatKsh(order.subtotal)}</span>
        </p>
        <p className="summary-row">
          <span>Demonstration delivery</span>
          <span>{formatKsh(order.deliveryFee)}</span>
        </p>
        <p className="summary-row summary-row--total">
          <span>Total</span>
          <span>{formatKsh(order.total)}</span>
        </p>
      </div>

      <p className="micro" style={{ maxWidth: '46ch' }}>
        Delivering to {order.customer.address}, {order.customer.town}, {order.customer.county}.
        Contact number on file: {order.customer.phone}.
      </p>

      <div className="product__actions" style={{ justifyContent: 'center' }}>
        <a
          className="btn btn--ghost"
          href={whatsappUrl}
          target="_blank"
          rel="noreferrer noopener"
        >
          <MessageCircle className="btn__icon" size={16} strokeWidth={2} aria-hidden="true" />
          Send this basket on WhatsApp
        </a>
        <Link to="/shop" className="btn btn--ghost">
          Keep browsing
          <ArrowRight className="btn__icon" size={16} strokeWidth={2} aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
