import { Card } from '../../components/Card';

import styles from './Favorites.module.scss';

export function Favorites({
  sneakers,
  favoriteIds,
  isLoading,
  addToCart,
  isFavorite,
  toggleFavorite,
}) {
  const favoriteSneakers = sneakers.filter(item => favoriteIds.includes(item.id));

  return (
    <main className={styles.content}>
      <h1 className={styles.title}>Избранное</h1>

      {isLoading ? (
        <div className={styles.emptyState}>Загрузка избранного...</div>
      ) : favoriteSneakers.length > 0 ? (
        <div className={styles.cards}>
          {favoriteSneakers.map(item => (
            <Card
              key={item.id}
              title={item.title}
              price={item.price}
              imageUrl={item.imageUrl}
              id={item.id}
              addToCart={addToCart}
              isFavorite={isFavorite(item.id)}
              toggleFavorite={toggleFavorite}
            />
          ))}
        </div>
      ) : (
        <div className={styles.emptyState}>В избранном пока нет товаров</div>
      )}
    </main>
  );
}
