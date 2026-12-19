import { useContext, useState } from 'react';
import { Card } from '../../components/Card';
import styles from './Home.module.scss';
import { SkeletonLoader } from '../../components/SkeletonLoader';
import { AppContext } from '../../contexts/AppContext';
import { PromoSlider } from '../../components/PromoSlider';
import { promoSlides } from '../../components/PromoSlider/mockData';

export function Home({ addToCart, isFavorite, toggleFavorite }) {
  const { sneakers } = useContext(AppContext);
  const [searchValue, setSearchValue] = useState('');

  const filteredSneakers = sneakers.filter(item =>
    item.title.toLowerCase().includes(searchValue.toLowerCase()),
  );

  const onChangeSearchInput = event => {
    setSearchValue(event.target.value);
  };

  return (
    <main className={styles.content}>
      <PromoSlider slides={promoSlides} onAddToCart={addToCart} />

      <div className={styles.catalogHeader}>
        <h1 className={styles.catalogTitle}>
          {searchValue ? `Поиск по запросу: "${searchValue}"` : 'Все кроссовки'}
        </h1>

        <div
          className={`${styles.searchBlock} ${!filteredSneakers.length && styles.searchBlockHidden}`}
        >
          <img className={styles.searchIcon} src="/img/search.svg" alt="" width={18} height={18} />

          <input
            className={styles.searchInput}
            type="text"
            placeholder="Поиск..."
            onChange={onChangeSearchInput}
            value={searchValue}
          />

          {searchValue && (
            <button
              type="button"
              className={styles.clearSearchButton}
              onClick={() => setSearchValue('')}
              aria-label="Очистить поиск"
            >
              <img
                className={styles.clearSearchIcon}
                src="/img/btn-remove.svg"
                alt=""
                width={32}
                height={32}
              />
            </button>
          )}
        </div>
      </div>

      <div className={styles.cards}>
        {filteredSneakers.length > 0 ? (
          filteredSneakers.map(item => (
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
          ))
        ) : searchValue ? (
          <div className={styles.emptyState}>Ничего не найдено</div>
        ) : (
          [...Array(10)].map((_, index) => <SkeletonLoader key={index} />)
        )}
      </div>
    </main>
  );
}
