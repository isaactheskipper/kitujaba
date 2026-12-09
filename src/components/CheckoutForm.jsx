import { AlertCircle } from 'lucide-react';
import COUNTIES from '../data/counties';

function FieldError({ id, message }) {
  if (!message) return null;
  return (
    <p className="field__error" id={id} role="alert">
      <AlertCircle size={14} strokeWidth={2.2} aria-hidden="true" />
      {message}
    </p>
  );
}

/**
 * Checkout form fields.
 *
 * Validation lives in the page; this component only renders the state it is
 * given so the error copy always sits directly under the field it belongs to.
 */
export default function CheckoutForm({ values, errors, onChange, paymentMethods }) {
  return (
    <div className="checkout-section">
      <h3 className="checkout-section__title">Delivery details</h3>

      <div className="form-grid">
        <div className="field">
          <label className="field__label" htmlFor="checkout-name">
            Full name
          </label>
          <input
            id="checkout-name"
            className="field__control"
            type="text"
            name="name"
            autoComplete="name"
            value={values.name}
            onChange={(event) => onChange('name', event.target.value)}
            aria-invalid={errors.name ? 'true' : 'false'}
            aria-describedby={errors.name ? 'checkout-name-error' : undefined}
          />
          <FieldError id="checkout-name-error" message={errors.name} />
        </div>

        <div className="field">
          <label className="field__label" htmlFor="checkout-phone">
            Phone number
          </label>
          <input
            id="checkout-phone"
            className="field__control"
            type="tel"
            name="phone"
            autoComplete="tel"
            inputMode="tel"
            placeholder="07xx xxx xxx"
            value={values.phone}
            onChange={(event) => onChange('phone', event.target.value)}
            aria-invalid={errors.phone ? 'true' : 'false'}
            aria-describedby={
              errors.phone ? 'checkout-phone-error checkout-phone-hint' : 'checkout-phone-hint'
            }
          />
          <p className="field__hint" id="checkout-phone-hint">
            Kenyan format: 07xx xxx xxx or +254 7xx xxx xxx.
          </p>
          <FieldError id="checkout-phone-error" message={errors.phone} />
        </div>

        <div className="field form-grid__full">
          <label className="field__label" htmlFor="checkout-address">
            Delivery address
          </label>
          <input
            id="checkout-address"
            className="field__control"
            type="text"
            name="address"
            autoComplete="street-address"
            placeholder="Estate or street name"
            value={values.address}
            onChange={(event) => onChange('address', event.target.value)}
            aria-invalid={errors.address ? 'true' : 'false'}
            aria-describedby={errors.address ? 'checkout-address-error' : undefined}
          />
          <FieldError id="checkout-address-error" message={errors.address} />
        </div>

        <div className="field">
          <label className="field__label" htmlFor="checkout-town">
            Town or estate
          </label>
          <input
            id="checkout-town"
            className="field__control"
            type="text"
            name="town"
            autoComplete="address-level2"
            value={values.town}
            onChange={(event) => onChange('town', event.target.value)}
            aria-invalid={errors.town ? 'true' : 'false'}
            aria-describedby={errors.town ? 'checkout-town-error' : undefined}
          />
          <FieldError id="checkout-town-error" message={errors.town} />
        </div>

        <div className="field">
          <label className="field__label" htmlFor="checkout-county">
            County
          </label>
          <select
            id="checkout-county"
            className="field__control"
            name="county"
            value={values.county}
            onChange={(event) => onChange('county', event.target.value)}
            aria-invalid={errors.county ? 'true' : 'false'}
            aria-describedby={errors.county ? 'checkout-county-error' : undefined}
          >
            <option value="">Select a county</option>
            {COUNTIES.map((county) => (
              <option key={county} value={county}>
                {county}
              </option>
            ))}
          </select>
          <FieldError id="checkout-county-error" message={errors.county} />
        </div>

        <div className="field form-grid__full">
          <label className="field__label" htmlFor="checkout-instructions">
            Delivery instructions <span style={{ fontWeight: 400 }}>(optional)</span>
          </label>
          <textarea
            id="checkout-instructions"
            className="field__control"
            name="instructions"
            placeholder="Gate colour, landmark, best time to deliver"
            value={values.instructions}
            onChange={(event) => onChange('instructions', event.target.value)}
          />
        </div>
      </div>

      <h3 className="checkout-section__title" style={{ marginTop: '0.5rem' }}>
        Payment method
      </h3>
      <div className="form-grid" role="radiogroup" aria-label="Payment method">
        {paymentMethods.map((method) => (
          <label
            className="choice"
            key={method.id}
            style={{ gridColumn: method.id === 'whatsapp' ? '1 / -1' : undefined }}
          >
            <input
              type="radio"
              name="payment"
              value={method.id}
              checked={values.payment === method.id}
              onChange={(event) => onChange('payment', event.target.value)}
            />
            <span>
              <span className="choice__title">{method.label}</span>
              <span className="choice__note" style={{ display: 'block' }}>
                No payment credentials are requested or stored in this demonstration.
              </span>
            </span>
          </label>
        ))}
      </div>
    </div>
  );
}
