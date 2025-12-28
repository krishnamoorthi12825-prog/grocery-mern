import React, { createContext, useState } from 'react';

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [items, setItems] = useState([]); // {productId, name, qty, unitPrice}

  const addToCart = (product, qty=1) => {
    setItems(prev => {
      const found = prev.find(i => i.productId === product._id);
      if (found) {
        return prev.map(i => i.productId === product._id ? { ...i, qty: i.qty + qty } : i);
      } else {
        return [...prev, { productId: product._id, name: product.name, qty, unitPrice: product.price }];
      }
    });
  };

  const updateQty = (productId, qty) => {
    setItems(prev => prev.map(i => i.productId === productId ? { ...i, qty } : i).filter(i => i.qty > 0));
  };

  const clearCart = () => setItems([]);

  const total = items.reduce((s, i) => s + i.qty * i.unitPrice, 0);

  return (
    <CartContext.Provider value={{ items, addToCart, updateQty, clearCart, total }}>
      {children}
    </CartContext.Provider>
  );
};
