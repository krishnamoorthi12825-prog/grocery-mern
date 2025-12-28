// client/src/admin/AdminProducts.jsx
import React, { useEffect, useState } from 'react';

export default function AdminProducts() {
  const [products, setProducts] = useState([]);
  const [err, setErr] = useState('');
  const [form, setForm] = useState({ name:'', image:'', unit:'pc', price:0, inStock:true });
  const [editingId, setEditingId] = useState(null);
  const token = localStorage.getItem('admin_token');

  useEffect(() => {
    if (!token) { window.location.href = '/admin/login'; return; }
    fetchProducts();
    // eslint-disable-next-line
  }, []);

  const fetchProducts = async () => {
    try {
      const res = await fetch('/api/admin/products', { headers: { Authorization: `Bearer ${token}` }});
      if (!res.ok) {
        if (res.status === 401 || res.status === 403) {
          localStorage.removeItem('admin_token'); window.location.href = '/admin/login'; return;
        }
        const e = await res.json(); setErr(e.message || 'Failed to load'); return;
      }
      const data = await res.json();
      setProducts(data);
    } catch (err) {
      setErr('Network error');
    }
  };

  const startEdit = (p) => {
    setEditingId(p._id);
    setForm({ name:p.name, image:p.image||'', unit:p.unit||'pc', price:p.price||0, inStock: !!p.inStock });
  };

  const cancelEdit = () => { setEditingId(null); setForm({ name:'', image:'', unit:'pc', price:0, inStock:true }); };

  const submit = async (e) => {
    e.preventDefault();
    setErr('');
    try {
      const url = editingId ? `/api/admin/products/${editingId}` : '/api/admin/products';
      const method = editingId ? 'PUT' : 'POST';
      const res = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(form)
      });
      if (!res.ok) {
        const errBody = await res.json(); setErr(errBody.message || 'Failed'); return;
      }
      await fetchProducts();
      cancelEdit();
    } catch (err) {
      setErr('Network error');
    }
  };

  const remove = async (id) => {
    if (!confirm('Delete this product?')) return;
    try {
      const res = await fetch(`/api/admin/products/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` }
      });
      if (!res.ok) {
        const e = await res.json(); setErr(e.message || 'Delete failed'); return;
      }
      await fetchProducts();
    } catch (err) {
      setErr('Network error');
    }
  };

  return (
    <div style={{ maxWidth: 980, margin: '20px auto', padding:12 }}>
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center' }}>
        <h2>Manage Products</h2>
        <div>
          <button onClick={() => { localStorage.removeItem('admin_token'); window.location.href='/admin/login'; }}>Logout</button>
        </div>
      </div>

      {err && <p style={{ color:'red' }}>{err}</p>}

      <div style={{ display:'flex', gap:20 }}>
        <div style={{ flex:2 }}>
          <h3>Products</h3>
          {products.length === 0 ? <p>No products</p> : (
            <div>
              {products.map(p => (
                <div key={p._id} style={{ border:'1px solid #ddd', padding:10, marginBottom:8, display:'flex', gap:12 }}>
                  <div style={{ width:120 }}>
                    <img src={p.image || '/images/placeholder.png'} alt={p.name} style={{ width:'100%', height:80, objectFit:'cover' }} />
                  </div>
                  <div style={{ flex:1 }}>
                    <div style={{ display:'flex', justifyContent:'space-between' }}>
                      <strong>{p.name}</strong>
                      <div>
                        <button onClick={() => startEdit(p)}>Edit</button>
                        <button onClick={() => remove(p._id)} style={{ marginLeft:8 }}>Delete</button>
                      </div>
                    </div>
                    <div>{p.unit} • ₹{p.price} • {p.inStock ? 'In stock' : 'Out of stock'}</div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <aside style={{ flex:1, border:'1px solid #eee', padding:12, borderRadius:6 }}>
          <h3>{editingId ? 'Edit product' : 'Create product'}</h3>
          <form onSubmit={submit}>
            <div style={{ marginBottom:8 }}>
              <label>Name</label><br />
              <input required value={form.name} onChange={e=>setForm({...form, name:e.target.value})} style={{ width:'100%' }} />
            </div>
            <div style={{ marginBottom:8 }}>
              <label>Image URL or path (e.g. /images/banana.jpg)</label><br />
              <input value={form.image} onChange={e=>setForm({...form, image:e.target.value})} style={{ width:'100%' }} />
            </div>
            <div style={{ marginBottom:8 }}>
              <label>Unit</label><br />
              <input value={form.unit} onChange={e=>setForm({...form, unit:e.target.value})} style={{ width:'100%' }} />
            </div>
            <div style={{ marginBottom:8 }}>
              <label>Price</label><br />
              <input type="number" value={form.price} onChange={e=>setForm({...form, price:Number(e.target.value)})} style={{ width:'100%' }} />
            </div>
            <div style={{ marginBottom:8 }}>
              <label>
                <input type="checkbox" checked={form.inStock} onChange={e=>setForm({...form, inStock:e.target.checked})} />
                {' '}In stock
              </label>
            </div>
            <div style={{ display:'flex', gap:8 }}>
              <button type="submit">{editingId ? 'Save' : 'Create'}</button>
              {editingId && <button type="button" onClick={cancelEdit}>Cancel</button>}
            </div>
          </form>
        </aside>
      </div>
    </div>
  );
}
