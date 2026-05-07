import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { useAuth } from './AuthContext';
import { getUserCart, updateUserCart, getUserWishlist, updateUserWishlist } from '../utils/localStorageHelpers';

const CartContext = createContext();

export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
  const { currentUser } = useAuth();
  const [cartItems, setCartItems] = useState([]);
  const [wishlist, setWishlist] = useState([]);

  // Load cart and wishlist when user changes
  useEffect(() => {
    if (currentUser) {
      setCartItems(getUserCart(currentUser.id));
      setWishlist(getUserWishlist(currentUser.id));
    } else {
      setCartItems([]);
      setWishlist([]);
    }
  }, [currentUser]);

  // Sync cart to local storage whenever it changes (if logged in)
  const syncCart = useCallback((newCart) => {
    setCartItems(newCart);
    if (currentUser) {
      updateUserCart(currentUser.id, newCart);
    }
  }, [currentUser]);

  // Sync wishlist to local storage whenever it changes (if logged in)
  const syncWishlist = useCallback((newWishlist) => {
    setWishlist(newWishlist);
    if (currentUser) {
      updateUserWishlist(currentUser.id, newWishlist);
    }
  }, [currentUser]);

  // --- Cart Actions ---
  const addToCart = (product, quantity = 1) => {
    const existingItem = cartItems.find(item => item.id === product.id);
    let newCart;
    if (existingItem) {
      newCart = cartItems.map(item => 
        item.id === product.id 
          ? { ...item, quantity: item.quantity + quantity }
          : item
      );
    } else {
      newCart = [...cartItems, { 
        id: product.id, 
        title: product.title, 
        price: product.price, 
        discount: product.discount,
        image: product.images[0],
        category: product.category,
        quantity 
      }];
    }
    syncCart(newCart);
  };

  const removeFromCart = (productId) => {
    const newCart = cartItems.filter(item => item.id !== productId);
    syncCart(newCart);
  };

  const updateQuantity = (productId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    const newCart = cartItems.map(item => 
      item.id === productId ? { ...item, quantity } : item
    );
    syncCart(newCart);
  };

  const clearCart = () => {
    syncCart([]);
  };

  // --- Wishlist Actions ---
  const toggleWishlist = (product) => {
    const isSaved = wishlist.find(id => id === product.id);
    let newWishlist;
    if (isSaved) {
      newWishlist = wishlist.filter(id => id !== product.id);
    } else {
      newWishlist = [...wishlist, product.id];
    }
    syncWishlist(newWishlist);
  };

  const isInWishlist = (productId) => {
    return wishlist.includes(productId);
  };

  // Derived state
  const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0);
  
  const cartSubtotal = cartItems.reduce((total, item) => {
    return total + (item.price * item.quantity);
  }, 0);

  const cartTotal = cartItems.reduce((total, item) => {
    const priceAfterDiscount = item.discount ? item.price * (1 - item.discount / 100) : item.price;
    return total + (priceAfterDiscount * item.quantity);
  }, 0);

  const cartDiscount = cartSubtotal - cartTotal;

  const value = {
    cartItems,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    cartCount,
    cartSubtotal,
    cartTotal,
    cartDiscount,
    wishlist,
    toggleWishlist,
    isInWishlist
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
};
