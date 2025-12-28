import React, { useContext, useState } from 'react';
import axios from 'axios';
import { CartContext } from '../context/CartContext';

export default function Cart() {
  const { items, updateQty, clearCart, total } = useContext(CartContext);
  const [customer, setCustomer] = useState({ name:'', phone:'', address:'' });
  const [status, setStatus] = useState(null);

  const placeOrder = async () => {
    if (!customer.name || !customer.phone) return alert('Enter name & phone');
    try {
      const payload = { customer, items, total };
      const res = await axios.post('/api/orders', payload);
      setStatus(`Order placed. ID: ${res.data._id}`);
      clearCart();
    } catch (err) {
      console.error(err);
      alert('Order failed');
    }
  };

  return (
    <div>
      <h3>Cart</h3>
      {items.length === 0 ? <p>Cart is empty</p> : (
        <div>
          {items.map(i => (
            <div key={i.productId} style={{display:'flex', gap:8, alignItems:'center'}}>
              <div style={{flex:1}}>{i.name}</div>
              <div>
                <button onClick={()=>updateQty(i.productId, i.qty-1)}>-</button>
                <span>{i.qty}</span>
                <button onClick={()=>updateQty(i.productId, i.qty+1)}>+</button>
              </div>
              <div>₹{i.qty * i.unitPrice}</div>
            </div>
          ))}
          <h4>Total ₹{total}</h4>

          <h4>Customer info</h4>
          <input placeholder="Name" value={customer.name} onChange={e=>setCustomer({...customer, name:e.target.value})} />
          <input placeholder="Phone" value={customer.phone} onChange={e=>setCustomer({...customer, phone:e.target.value})} />
          <input placeholder="Address" value={customer.address} onChange={e=>setCustomer({...customer, address:e.target.value})} />
          <button onClick={placeOrder}>Place Order</button>
        </div>
      )}
      {status && <p>{status}</p>}
    </div>
  );
}
