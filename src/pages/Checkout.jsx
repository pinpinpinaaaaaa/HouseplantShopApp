import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { clearCart, selectCartItems, selectTotalAmount } from '../CartSlice';
import OrderSummary from '../components/OrderSummary';
import usePageTitle from '../utils/usePageTitle';
import './Checkout.css';

const FIELDS = ['name', 'email', 'address', 'payment'];
const PAYMENT_METHODS = ['Cash on delivery', 'Bank transfer', 'Card on delivery'];

const validators = {
  name: (value) => (value.length < 2 ? 'Enter your full name.' : ''),
  email: (value) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) ? '' : 'Enter an email like name@example.com.',
  address: (value) => (value.length < 10 ? 'Enter your full delivery address.' : ''),
  payment: (value) => (PAYMENT_METHODS.includes(value) ? '' : 'Choose a payment method.'),
};

// Example: PN-20260131-4F7K2
const createOrderNumber = () => {
  const now = new Date();
  const date = [now.getFullYear(), now.getMonth() + 1, now.getDate()]
    .map((part) => String(part).padStart(2, '0'))
    .join('');
  const code = Math.random().toString(36).slice(2, 7).toUpperCase().padEnd(5, '0');
  return `PN-${date}-${code}`;
};

// Label + control + error message. children gets the props the control needs.
function Field({ name, label, error, children }) {
  return (
    <div className="field">
      <label htmlFor={name}>{label}</label>
      {children({
        id: name,
        name,
        required: true,
        'aria-invalid': error ? true : undefined,
        'aria-describedby': error ? `${name}-error` : undefined,
      })}
      {error && (
        <p className="field-error" id={`${name}-error`}>
          {error}
        </p>
      )}
    </div>
  );
}

function Checkout() {
  usePageTitle('Checkout');
  const items = useSelector(selectCartItems);
  const total = useSelector(selectTotalAmount);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [errors, setErrors] = useState({});

  const handleSubmit = (e) => {
    e.preventDefault();
    const { elements } = e.currentTarget;
    const values = {};
    const newErrors = {};
    for (const field of FIELDS) {
      values[field] = elements[field].value.trim();
      const message = validators[field](values[field]);
      if (message) newErrors[field] = message;
    }
    setErrors(newErrors);

    const firstInvalid = FIELDS.find((field) => newErrors[field]);
    if (firstInvalid) {
      elements[firstInvalid].focus();
      return;
    }

    const order = {
      number: createOrderNumber(),
      name: values.name,
      payment: values.payment,
      items,
      total,
    };
    // replace: Back from the confirmation must not return to a finished checkout
    navigate('/order-confirmed', { replace: true, state: { order } });
    dispatch(clearCart());
  };

  // Clear a field's error as soon as the visitor edits it
  const handleChange = (e) => {
    const { name } = e.target;
    setErrors((current) => ({ ...current, [name]: undefined }));
  };

  if (items.length === 0) {
    return (
      <div className="page empty-state">
        <h1>Checkout</h1>
        <p>Your cart is empty.</p>
        <Link className="btn" to="/plants">
          Browse plants
        </Link>
      </div>
    );
  }

  return (
    <div className="page">
      <h1 className="page-title">Checkout</h1>
      <div className="checkout">
        <form className="panel" onSubmit={handleSubmit} onChange={handleChange} noValidate>
          <h2>Your details</h2>
          <Field name="name" label="Full name" error={errors.name}>
            {(props) => <input {...props} type="text" autoComplete="name" />}
          </Field>
          <Field name="email" label="Email" error={errors.email}>
            {(props) => <input {...props} type="email" autoComplete="email" />}
          </Field>
          <Field name="address" label="Delivery address" error={errors.address}>
            {(props) => <textarea {...props} rows={3} autoComplete="street-address" />}
          </Field>
          <Field name="payment" label="Payment method" error={errors.payment}>
            {(props) => (
              <select {...props} defaultValue="">
                <option value="" disabled>
                  Choose one
                </option>
                {PAYMENT_METHODS.map((method) => (
                  <option key={method}>{method}</option>
                ))}
              </select>
            )}
          </Field>
          <p className="checkout-note">
            This is a demo shop. No payment is taken, and your details never leave this browser.
          </p>
          <button type="submit" className="btn">
            Place order
          </button>
        </form>
        <section className="panel">
          <h2>Order summary</h2>
          <OrderSummary items={items} total={total} />
          <Link className="text-link" to="/cart">
            Edit cart
          </Link>
        </section>
      </div>
    </div>
  );
}

export default Checkout;
