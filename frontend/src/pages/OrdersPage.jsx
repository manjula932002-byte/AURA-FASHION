import { useEffect, useState } from 'react';
import api from '../services/api';

const OrdersPage = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadOrders = async () => {
    try {
      const { data } = await api.get('/orders/my');
      setOrders(data.orders || []);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadOrders();
  }, []);

  const handleCancel = async (id) => {
    await api.put(`/orders/${id}/cancel`);
    loadOrders();
  };

  return (
    <div className="container section">
      <div className="section-header">
        <p className="section-eyebrow">Your Purchases</p>
        <h1 className="section-title">Order History &amp; Tracking</h1>
      </div>

      {loading ? (
        <p style={{ textAlign: 'center' }}>Loading orders...</p>
      ) : orders.length === 0 ? (
        <p style={{ textAlign: 'center', color: 'var(--ink-muted)' }}>No orders placed yet.</p>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {orders.map((order) => (
            <div
              key={order._id}
              style={{
                background: 'var(--bg-white)',
                padding: '24px',
                border: '1px solid var(--border-soft)',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  flexWrap: 'wrap',
                  gap: '12px',
                  paddingBottom: '12px',
                  borderBottom: '1px solid var(--border-soft)',
                  marginBottom: '14px',
                }}
              >
                <div>
                  <strong>{order.orderNumber}</strong>
                  <p style={{ fontSize: '0.84rem', color: 'var(--ink-muted)' }}>
                    Placed on {new Date(order.createdAt).toLocaleDateString()} · Payment: {order.paymentMethod} ({order.paymentStatus})
                  </p>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <span className="badge badge-gold">{order.orderStatus}</span>
                  {!['shipped', 'delivered', 'cancelled'].includes(order.orderStatus) && (
                    <button onClick={() => handleCancel(order._id)} className="btn btn-outline btn-sm">
                      Cancel
                    </button>
                  )}
                </div>
              </div>

              {order.items.map((item, idx) => (
                <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.92rem', marginBottom: '6px' }}>
                  <span>
                    {item.name} ({item.size}, {item.colour}) × {item.quantity}
                  </span>
                  <span>₹{(item.price * item.quantity).toLocaleString('en-IN')}</span>
                </div>
              ))}

              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '12px', fontWeight: 700 }}>
                <span>Total Amount</span>
                <span>₹{order.totalAmount.toLocaleString('en-IN')}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default OrdersPage;
