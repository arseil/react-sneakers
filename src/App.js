import { useState } from 'react';
import { Routes, Route, Navigate } from 'react-router';

import { Header } from './components/Header';
import { Cart } from './components/Cart';
import { Home } from './pages/Home';
import { Favorites } from './pages/Favorites';
import { ErrorToast } from './components/ErrorToast/ErrorToast';

import { useCart } from './hooks/useCart';
import { useSneakers } from './hooks/useSneakers';
import { useErrorToast } from './hooks/useErrorToast';
import { useFavorites } from './hooks/useFavorites';

import styles from './App.module.scss';
import { AppContext } from './contexts/AppContext';
import { Orders } from './pages/Orders';

export function App() {
  const [isCartOpen, setIsCartOpen] = useState(false);

  const { sneakers, isLoading, error: sneakersError } = useSneakers();

  const {
    cartItems,
    subtotal,
    tax,
    total,
    loadError: cartLoadError,
    actionError,
    isCheckingOut,
    addToCart,
    removeFromCart,
    checkout,
  } = useCart();

  const {
    favoriteIds,
    isLoading: isFavoritesLoading,
    isFavorite,
    toggleFavorite,
    loadError: favoritesLoadError,
    actionError: favoritesActionError,
  } = useFavorites();

  const errorToast = useErrorToast(
    actionError,
    cartLoadError,
    favoritesActionError,
    favoritesLoadError,
  );

  const toggleCart = () => {
    setIsCartOpen(prev => !prev);
  };

  const onCartClose = () => {
    setIsCartOpen(false);
  };

  if (sneakersError) {
    return (
      <>
        <ErrorToast key={errorToast.id} message={errorToast.message} />

        <div className={styles.statusScreen}>
          {sneakersError && <h2 className={styles.statusError}>{sneakersError}</h2>}
        </div>
      </>
    );
  }

  return (
    <AppContext value={{ sneakers, cartItems, favoriteIds, onCartClose, subtotal, tax, total }}>
      <ErrorToast key={errorToast.id} message={errorToast.message} />

      <div className={styles.wrapper}>
        {isCartOpen && (
          <Cart
            onCartClose={onCartClose}
            removeFromCart={removeFromCart}
            checkout={checkout}
            isCheckingOut={isCheckingOut}
          />
        )}

        <Header toggleCart={toggleCart} favoriteCount={favoriteIds.length} />

        <Routes>
          <Route
            path="/"
            element={
              <Home
                addToCart={addToCart}
                isFavorite={isFavorite}
                toggleFavorite={toggleFavorite}
                isLoading={isLoading}
              />
            }
          />

          <Route
            path="/favorites"
            element={
              <Favorites
                isLoading={isFavoritesLoading}
                addToCart={addToCart}
                isFavorite={isFavorite}
                toggleFavorite={toggleFavorite}
              />
            }
          />

          <Route path="/orders" element={<Orders />} />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </AppContext>
  );
}

export default App;
