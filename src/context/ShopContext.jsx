import { createContext, useContext, useMemo, useRef, useState } from 'react';
import useLocalStorage from '../hooks/useLocalStorage';

const ShopContext = createContext(null);

export function ShopProvider({ children }) {
  const [cart, setCart] = useLocalStorage('kriscel-cookies-cart', []);
  const [favorites, setFavorites] = useLocalStorage('kriscel-cookies-favorites', []);
  const [savedBox, setSavedBox] = useLocalStorage('kriscel-cookies-gift-box', null);
  const [contacts, setContacts] = useLocalStorage('kriscel-cookies-contacts', []);
  const [themeChoice, setThemeChoice] = useLocalStorage('kriscel-cookies-theme-choice', 'Chocolate');
  const toastIdRef = useRef(0);
  const [toasts, setToasts] = useState([]);

  const pushToast = (message, tone = 'default') => {
    const id = ++toastIdRef.current;
    const toast = { id, message, tone, createdAt: Date.now() };
    setToasts((current) => [toast, ...current].slice(0, 4));
    window.setTimeout(() => {
      setToasts((current) => current.filter((item) => item.id !== id));
    }, 2800);
  };

  const addToCart = (product) => {
    setCart((current) => {
      const existing = current.find((item) => item.id === product.id);
      if (existing) {
        pushToast(`${product.name} quantity updated in cart.`, 'success');
        return current.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item,
        );
      }
      pushToast(`${product.name} added to cart.`, 'success');
      return [...current, { ...product, quantity: 1 }];
    });
  };

  const updateCartItem = (id, quantity) => {
    setCart((current) =>
      quantity <= 0 ? current.filter((item) => item.id !== id) : current.map((item) => (item.id === id ? { ...item, quantity } : item)),
    );
  };

  const removeFromCart = (id) => setCart((current) => current.filter((item) => item.id !== id));

  const toggleFavorite = (product) => {
    setFavorites((current) => {
      const exists = current.some((item) => item.id === product.id);
      pushToast(
        exists ? `${product.name} removed from favorites.` : `${product.name} saved to favorites.`,
        exists ? 'default' : 'success',
      );
      return exists ? current.filter((item) => item.id !== product.id) : [...current, product];
    });
  };

  const value = useMemo(
    () => ({
      cart,
      setCart,
      favorites,
      setFavorites,
      savedBox,
      setSavedBox,
      contacts,
      setContacts,
      themeChoice,
      setThemeChoice,
      toasts,
      setToasts,
      pushToast,
      addToCart,
      updateCartItem,
      removeFromCart,
      toggleFavorite,
    }),
    [cart, favorites, savedBox, contacts, themeChoice, toasts],
  );

  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>;
}

export const useShop = () => useContext(ShopContext);
