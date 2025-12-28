import React, { useState, useContext } from 'react';
import { CartContext } from '../context/CartContext';

export default function ProductCard({ product }) {
  const { addToCart } = useContext(CartContext);
  const [qty, setQty] = useState(1);

  return (
    <div style={{border:'1px solid #ddd', padding:12, borderRadius:8}}>
      <img src={product.image} alt={product.name} style={{width:'100%', height:120, objectFit:'cover'}} />
      <h4>{product.name}</h4>
      <p>{product.unit} • ₹{product.price}</p>
      <div style={{display:'flex', gap:8, alignItems:'center'}}>
        <button onClick={() => setQty(q => Math.max(1, q-1))}>-</button>
        <span>{qty}</span>
        <button onClick={() => setQty(q => q+1)}>+</button>
        <button onClick={() => { addToCart(product, qty); setQty(1); }}>Add</button>
      </div>
    </div>
  );
}
