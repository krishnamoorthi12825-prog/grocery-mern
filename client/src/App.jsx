import React from 'react';
import ProductList from './components/ProductList';
import Cart from './components/Cart';

// Admin pages
import AdminLogin from './admin/AdminLogin';
import AdminOrders from './admin/AdminOrders';

// import at top
import AdminProducts from './admin/AdminProducts';




function App() {
  // Get current URL path
  const path = window.location.pathname;

  // ---- ADMIN ROUTES ----
  if (path === "/admin/login") {
    return <AdminLogin />;
  }

  if (path === "/admin/orders") {
    return <AdminOrders />;
  }

  // inside function App()
if (path === "/admin/products") {
  return <AdminProducts />;
}
  // ---- DEFAULT SHOP PAGE ----
  return (
    <div style={{ maxWidth: 1000, margin: '0 auto', padding: 20 }}>
      <header style={{ display: 'flex', justifyContent: 'space-between' }}>
        <h1>Grocery Store</h1>
        {/* Simple link to Admin Login */}
        <button onClick={() => window.location.href = "/admin/login"}>
          Admin Login
        </button>
      </header>

      <main style={{ display: 'flex', gap: 20 }}>
        <div style={{ flex: 3 }}><ProductList /></div>
        <aside style={{ flex: 1 }}><Cart /></aside>
      </main>
    </div>
  );
}

export default App;
