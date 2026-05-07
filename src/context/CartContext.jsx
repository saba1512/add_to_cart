import { createContext, useState, useContext, useEffect } from 'react';

const CartContext = createContext();

// 1. ფუნქცია, რომელიც კითხულობს შენახულ მონაცემებს LocalStorage-დან
const getInitialCart = () => {
  const savedCart = localStorage.getItem("my_cart");
  return savedCart ? JSON.parse(savedCart) : [];
};

export const CartProvider = ({ children }) => {
  // საწყის მნიშვნელობად ვატანთ getInitialCart ფუნქციას
  const [cart, setCart] = useState(getInitialCart);
  const [isCartOpen, setIsCartOpen] = useState(false);

  // 2. useEffect, რომელიც ყოველ ცვლილებაზე ინახავს კალათას LocalStorage-ში
  useEffect(() => {
    localStorage.setItem("my_cart", JSON.stringify(cart));
  }, [cart]);

  const toggleCart = () => setIsCartOpen(!isCartOpen);

  const addToCart = (product) => {
    setCart((prevCart) => [...prevCart, { ...product, cartId: Date.now() }]);
  };

  const removeFromCart = (cartId) => {
    setCart((prevCart) => prevCart.filter(item => item.cartId !== cartId));
  };

  const cartTotal = cart.reduce((total, item) => total + item.price, 0);

  return (
    <CartContext.Provider value={{ 
      cart, 
      isCartOpen, 
      toggleCart, 
      addToCart, 
      removeFromCart, 
      cartTotal 
    }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);