import { useContext } from 'react';
import { Card } from '../../components/Card';

import styles from './Favorites.module.scss';
import { AppContext } from '../../contexts/AppContext';
import { Info } from '../../components/Info';
import { useNavigate } from 'react-router-dom';

export function Favorites({ isLoading, addToCart, isFavorite, toggleFavorite }) {
  const { sneakers, favoriteIds } = useContext(AppContext);
  const favoriteSneakers = sneakers.filter(item => favoriteIds.includes(item.id));

  const navigate = useNavigate();

  const onBack = () => {
    navigate('/');
  };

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
        <Info
          title={'В избранном пока нет товаров'}
          description={'Вы не добавляли товары в избранное'}
          imageUrl={'img/smile_favorites.png'}
          onBack={onBack}
        />
      )}
    </main>
  );
}
