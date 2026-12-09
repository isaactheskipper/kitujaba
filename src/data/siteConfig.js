/**
 * Kitu Jaba — central site configuration.
 *
 * EVERYTHING in this file is demonstration data for a speculative concept.
 * Swap the values below for verified brand information before any launch.
 * Nothing here describes a real product, price, contact detail or claim.
 */

export const siteConfig = {
  brandName: 'Kitu Jaba',
  brandDescriptor: 'Kenyan botanical beverages',
  tagline: 'Bottled botanicals, proposed for the Kenyan table.',
  conceptStatus:
    'Website concept — demonstration catalogue, demonstration prices, no live payments.',
  currency: {
    code: 'KES',
    symbol: 'KSh',
    locale: 'en-KE',
  },
  delivery: {
    /** Demonstration fee in whole Kenyan shillings. */
    fee: 250,
    feeLabel: 'Demonstration delivery fee',
  },
  contact: {
    /**
     * Placeholder WhatsApp destination. It is deliberately an unassigned-style
     * number and must be replaced with a verified business line before launch.
     */
    whatsappNumber: '254000000000',
    whatsappIsPlaceholder: true,
    email: 'hello@kitujaba.example',
    emailIsPlaceholder: true,
    address: null,
    addressIsPlaceholder: true,
    hours: null,
  },
  payments: {
    /**
     * Demo-only. No provider is connected and no credentials are collected.
     * A verified integration (for example M-Pesa Daraja) would be wired here.
     */
    provider: 'none',
    methods: [
      { id: 'm-pesa', label: 'M-Pesa (demo — integration not connected)' },
      { id: 'card', label: 'Card on delivery (demo — no card details collected)' },
      { id: 'whatsapp', label: 'Confirm on WhatsApp (demo)' },
    ],
  },
  availability: {
    status: 'concept',
    note: 'Demonstration catalogue. Nothing is currently for sale.',
  },
  social: [],
};

/** Short label used on the concept notice bar. */
export const conceptNotice = 'Concept store';
