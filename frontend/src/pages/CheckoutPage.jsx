import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

const CheckoutPage = () => {
  const { cart, cartSubtotal, fetchCartAndWishlist } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [addresses, setAddresses] = useState([]);
  const [selectedAddressId, setSelectedAddressId] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('COD');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const [newAddress, setNewAddress] = useState({
    fullName: user?.name || '',
    phone: user?.phone || '',
    street: '',
    city: '',
    state: '',
    postalCode: '',
    country: 'India',
  });

  useEffect(() => {
    api
      .get('/addresses')
      .then((res) => {
        const list = res.data.addresses || [];
        setAddresses(list);
        if (list.length > 0) {
          setSelectedAddressId(list[0]._id);
        }
      })
      .catch(() => {});
  }, []);

  const shipping = cartSubtotal >= 2999 || cartSubtotal === 0 ? 0 : 149;
  const total = cartSubtotal + shipping;

  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      let shippingAddress;
      if (selectedAddressId && selectedAddressId !== 'new') {
        const found = addresses.find((a) => a._id === selectedAddressId);
        shippingAddress = {
          fullName: found.fullName,
          phone: found.phone,
          street: found.street,
          city: found.city,
          state: found.state,
          postalCode: found.postalCode,
          country: found.country,
        };
      } else {
        if (!newAddress.street || !newAddress.city || !newAddress.postalCode) {
          setError('Please complete all required shipping address fields.');
          setLoading(false);
          return;
        }
        shippingAddress = newAddress;
        await api.post('/addresses', { ...newAddress, isDefault: addresses.length === 0 });
      }

      const { data } = await api.post('/orders', {
        shippingAddress,
        paymentMethod,
      });

      const order = data.order;

      if (paymentMethod === 'COD') {
        await fetchCartAndWishlist();
        navigate('/orders');
        return;
      }

      // Razorpay Online Payment
      const rzpRes = await api.post('/payments/razorpay/order', {
        orderId: order._id,
      });

      const options = {
        key: rzpRes.data.keyId,
        amount: rzpRes.data.amount,
        currency: rzpRes.data.currency,
        name: 'AURA FASHION',
        description: `Order ${order.orderNumber}`,
        order_id: rzpRes.data.razorpayOrderId,
        handler: async (response) => {
          try {
            await api.post('/payments/razorpay/verify', {
              orderId: order._id,
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
            });
            await fetchCartAndWishlist();
            navigate('/orders');
          } catch (verifyErr) {
            setError(verifyErr.response?.data?.message || 'Payment verification failed');
          }
        },
        prefill: {
          name: shippingAddress.fullName,
          email: user?.email,
          contact: shippingAddress.phone,
        },
        theme: {
          color: '#121212',
        },
      };

      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (err) {
      setError(err.response?.data?.message || 'Checkout failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if ((cart.items || []).length === 0) {
    return (
      <div className="container section" style={{ textAlign: 'center' }}>
        <h1 className="section-title">Checkout</h1>
        <p style={{ color: 'var(--ink-muted)', marginTop: '12px' }}>
          Your shopping bag is empty. Add items before checking out.
        </p>
      </div>
    );
  }

  return (
    <div className="container section">
      <div className="section-header">
        <p className="section-eyebrow">Secure Checkout</p>
        <h1 className="section-title">Complete Your Order</h1>
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      <form onSubmit={handlePlaceOrder} className="grid-2" style={{ alignItems: 'start' }}>
        <div style={{ background: 'var(--bg-white)', padding: '28px', border: '1px solid var(--border-soft)' }}>
          <h2 className="font-serif" style={{ fontSize: '1.6rem', marginBottom: '16px' }}>
            Shipping Address
          </h2>

          {addresses.length > 0 && (
            <div className="form-group">
              <label className="form-label">Saved Addresses</label>
              <select
                value={selectedAddressId}
                onChange={(e) => setSelectedAddressId(e.target.value)}
                className="select"
              >
                {addresses.map((addr) => (
                  <option key={addr._id} value={addr._id}>
                    {addr.label}: {addr.street}, {addr.city} - {addr.postalCode}
                  </option>
                ))}
                <option value="new">+ Use a new address</option>
              </select>
            </div>
          )}

          {(addresses.length === 0 || selectedAddressId === 'new') && (
            <>
              <div className="form-group">
                <label className="form-label">Full Name</label>
                <input
                  type="text"
                  required
                  className="input"
                  value={newAddress.fullName}
                  onChange={(e) => setNewAddress({ ...newAddress, fullName: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label className="form-label">Phone</label>
                <input
                  type="text"
                  required
                  className="input"
                  value={newAddress.phone}
                  onChange={(e) => setNewAddress({ ...newAddress, phone: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label className="form-label">Street Address</label>
                <input
                  type="text"
                  required
                  className="input"
                  value={newAddress.street}
                  onChange={(e) => setNewAddress({ ...newAddress, street: e.target.value })}
                />
              </div>
              <div className="grid-2" style={{ gap: '12px' }}>
                <div className="form-group">
                  <label className="form-label">City</label>
                  <input
                    type="text"
                    required
                    className="input"
                    value={newAddress.city}
                    onChange={(e) => setNewAddress({ ...newAddress, city: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">State</label>
                  <input
                    type="text"
                    required
                    className="input"
                    value={newAddress.state}
                    onChange={(e) => setNewAddress({ ...newAddress, state: e.target.value })}
                  />
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">Postal Code</label>
                <input
                  type="text"
                  required
                  className="input"
                  value={newAddress.postalCode}
                  onChange={(e) => setNewAddress({ ...newAddress, postalCode: e.target.value })}
                />
              </div>
            </>
          )}

          <h2 className="font-serif" style={{ fontSize: '1.6rem', margin: '24px 0 14px' }}>
            Payment Method
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer' }}>
              <input
                type="radio"
                name="paymentMethod"
                value="COD"
                checked={paymentMethod === 'COD'}
                onChange={(e) => setPaymentMethod(e.target.value)}
              />
              <span>Cash on Delivery (COD)</span>
            </label>
            <label style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer' }}>
              <input
                type="radio"
                name="paymentMethod"
                value="RAZORPAY"
                checked={paymentMethod === 'RAZORPAY'}
                onChange={(e) => setPaymentMethod(e.target.value)}
              />
              <span>Online Payment (Razorpay Test Mode)</span>
            </label>
          </div>
        </div>

        <div style={{ background: 'var(--bg-beige)', padding: '28px', border: '1px solid var(--border-soft)' }}>
          <h2 className="font-serif" style={{ fontSize: '1.6rem', marginBottom: '16px' }}>
            Order Summary
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '18px' }}>
            {cart.items.map((item) => (
              <div key={item._id} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.92rem' }}>
                <span>
                  {item.product?.name} × {item.quantity}
                </span>
                <span>
                  ₹{((item.product?.discountPrice || item.product?.price || 0) * item.quantity).toLocaleString('en-IN')}
                </span>
              </div>
            ))}
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
            <span>Shipping</span>
            <span>{shipping === 0 ? 'Complimentary' : `₹${shipping}`}</span>
          </div>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              paddingTop: '12px',
              borderTop: '1px solid var(--border-soft)',
              fontWeight: 700,
              fontSize: '1.15rem',
              marginBottom: '22px',
            }}
          >
            <span>Total</span>
            <span>₹{total.toLocaleString('en-IN')}</span>
          </div>
          <button type="submit" disabled={loading} className="btn btn-primary" style={{ width: '100%' }}>
            {loading ? 'Processing...' : paymentMethod === 'COD' ? 'Place Order' : 'Pay with Razorpay'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default CheckoutPage;
