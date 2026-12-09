import { MessageCircle } from 'lucide-react';

/**
 * Opens WhatsApp with a pre-built message. The link always states that it is a
 * concept request — it never implies an order has been placed or received.
 */
export default function WhatsAppButton({
  url,
  label = 'Order on WhatsApp',
  variant = 'whatsapp',
  className = '',
  small = false,
}) {
  return (
    <a
      className={`btn btn--${variant}${small ? ' btn--sm' : ''}${className ? ` ${className}` : ''}`}
      href={url}
      target="_blank"
      rel="noreferrer noopener"
    >
      <MessageCircle className="btn__icon" size={small ? 15 : 17} strokeWidth={2} aria-hidden="true" />
      {label}
    </a>
  );
}
