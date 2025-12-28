import React, { useState } from 'react';

export default function AdminLogin() {
  const [creds, setCreds] = useState({ username: '', password: '' });
  const [error, setError] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(creds)
      });
      if (!res.ok) {
        const err = await res.json();
        setError(err.message || 'Login failed');
        return;
      }
      const data = await res.json();
      localStorage.setItem('admin_token', data.token);
      // redirect to orders page using full page navigation (no react-router)
      window.location.href = '/admin/orders';
    } catch (err) {
      setError('Network error');
    }
  };

  return (
    <div style={{ maxWidth: 420, margin: '40px auto', padding: 16, border: '1px solid #ddd', borderRadius: 6 }}>
      <h2>Admin Login</h2>
      <form onSubmit={submit}>
        <div style={{ marginBottom: 8 }}>
          <label>Username</label><br />
          <input
            value={creds.username}
            onChange={e => setCreds({ ...creds, username: e.target.value })}
            style={{ width: '100%', padding: 8 }}
            placeholder="admin"
          />
        </div>
        <div style={{ marginBottom: 8 }}>
          <label>Password</label><br />
          <input
            type="password"
            value={creds.password}
            onChange={e => setCreds({ ...creds, password: e.target.value })}
            style={{ width: '100%', padding: 8 }}
            placeholder="admin123"
          />
        </div>
        <button style={{ padding: '8px 12px' }}>Login</button>
      </form>
      {error && <p style={{ color: 'red', marginTop: 10 }}>{error}</p>}
    </div>
  );
}
