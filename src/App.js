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

export function App() {
  const [isCartOpen, setIsCartOpen] = useState(false);

  const { sneakers, isLoading, error: sneakersError } = useSneakers();

  const {
    cartItems,
    total,
    loadError: cartLoadError,
    actionError,
    addToCart,
    removeFromCart,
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

  if (sneakersError || isLoading) {
    return (
      <>
        <ErrorToast key={errorToast.id} message={errorToast.message} />

        <div className={styles.statusScreen}>
          {sneakersError ? (
            <h2 className={styles.statusError}>{sneakersError}</h2>
          ) : (
            <h2>Loading</h2>
          )}
        </div>
      </>
    );
  }

  return (
    <>
      <ErrorToast key={errorToast.id} message={errorToast.message} />

      <div className={styles.wrapper}>
        {isCartOpen && (
          <Cart
            onCartClose={onCartClose}
            cartItems={cartItems}
            removeFromCart={removeFromCart}
            total={total}
          />
        )}

        <Header toggleCart={toggleCart} total={total} favoriteCount={favoriteIds.length} />

        <Routes>
          <Route
            path="/"
            element={
              <Home
                sneakers={sneakers}
                addToCart={addToCart}
                isFavorite={isFavorite}
                toggleFavorite={toggleFavorite}
              />
            }
          />

          <Route
            path="/favorites"
            element={
              <Favorites
                sneakers={sneakers}
                favoriteIds={favoriteIds}
                isLoading={isFavoritesLoading}
                addToCart={addToCart}
                isFavorite={isFavorite}
                toggleFavorite={toggleFavorite}
              />
            }
          />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </>
  );
}

export default App;
