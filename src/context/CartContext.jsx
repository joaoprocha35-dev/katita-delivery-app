import React, { createContext, useContext, useState, useEffect } from 'react';

const CartContext = createContext();

export function CartProvider({ children }) {
  // Inicializa o estado lendo as informações persistidas ou começando vazio
  const [cartItems, setCartItems] = useState(() => {
    const savedCart = localStorage.getItem('katita_cart');
    return savedCart ? JSON.parse(savedCart) : [];
  });

  // Atualiza o localStorage em tempo real sempre que a sacola sofrer mutações
  useEffect(() => {
    localStorage.setItem('katita_cart', JSON.stringify(cartItems));
  }, [cartItems]);

  const addToCart = (product, addons = [], quantity = 1) => {
    setCartItems((prev) => {
      const addonsPrice = addons.reduce((sum, a) => sum + a.price, 0);
      const singleTotal = product.price + addonsPrice;
      const cartItemId = `${product.id}-${addons.map((a) => a.id).sort().join('-')}`;

      const existingIndex = prev.findIndex((item) => item.cartItemId === cartItemId);

      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex].quantity += quantity;
        return updated;
      }

      return [...prev, { ...product, addons, quantity, singleTotal, cartItemId }];
    });
  };

  const updateQuantity = (cartItemId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(cartItemId);
      return;
    }
    setCartItems((prev) =>
      prev.map((item) => (item.cartItemId === cartItemId ? { ...item, quantity } : item))
    );
  };

  const removeFromCart = (cartItemId) => {
    setCartItems((prev) => prev.filter((item) => item.cartItemId !== cartItemId));
  };

  const clearCart = () => {
    setCartItems([]);
    localStorage.removeItem('katita_cart');
  };

  // --- LÓGICA DE CONTAGEM ADICIONADA AQUI ---
  // Soma a quantidade total de todos os itens guardados na sacola
  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  
  const cartSubtotal = cartItems.reduce((sum, item) => sum + item.singleTotal * item.quantity, 0);

  return (
    // cartCount incluído no value para a barra de compras conseguir capturar o número
    <CartContext.Provider value={{ cartItems, cartCount, cartSubtotal, addToCart, updateQuantity, removeFromCart, clearCart }}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);