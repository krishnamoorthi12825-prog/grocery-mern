import React, { useEffect, useState } from 'react';

export default function AdminOrders() {
  const [orders, setOrders] = useState([]);
  const [err, setErr] = useState('');
  const token = localStorage.getItem('admin_token');

  useEffect(() => {
    if (!token) {
      window.location.href = '/admin/login';
      return;
    }
    const fetchOrders = async () => {
      try {
        const res = await fetch('/api/admin/orders', {
          headers: { Authorization: `Bearer ${token}` }
        });
        if (!res.ok) {
          if (res.status === 401 || res.status === 403) {
            localStorage.removeItem('admin_token');
            window.location.href = '/admin/login';
            return;
          }
          const e = await res.json();
          setErr(e.message || 'Failed to load');
          return;
        }
        const data = await res.json();
        setOrders(data);
      } catch (err) {
        setErr('Network error');
      }
    };
    fetchOrders();
  }, [token]);

  const logout = () => {
    localStorage.removeItem('admin_token');
    window.location.href = '/admin/login';
  };

  return (
    <div style={{ maxWidth: 980, margin: '20px auto', padding: 12 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2>Orders</h2>
        <div>
          <button onClick={logout}>Logout</button>
        </div>
      </div>

      {err && <p style={{ color: 'red' }}>{err}</p>}

      {orders.length === 0 ? <p>No orders</p> : (
        <div>
          {orders.map(o => (
            <div key={o._id} style={{ border: '1px solid #ddd', padding: 12, marginBottom: 12 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <div><strong>Order ID:</strong> {o._id}</div>
                <div><strong>Status:</strong> {o.status}</div>
              </div>

              <div style={{ marginTop: 8 }}>
                <strong>Customer:</strong> {o.customer?.name || '-'} • {o.customer?.phone || '-'}
                <div><small>{o.customer?.address}</small></div>
              </div>

              <div style={{ marginTop: 8 }}>
                <strong>Items:</strong>
                <ul>
                  {o.items?.map(it => (
                    <li key={it.productId || it.name}>
                      {it.name} — qty: {it.qty} • ₹{it.unitPrice} • subtotal ₹{it.qty * it.unitPrice}
                    </li>
                  ))}
                </ul>
              </div>

              <div><strong>Total:</strong> ₹{o.total}</div>
              <div><small>Placed: {new Date(o.createdAt).toLocaleString()}</small></div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
