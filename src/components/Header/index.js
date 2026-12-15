import { Link } from 'react-router-dom';
import styles from './Header.module.scss';
import { useContext } from 'react';
import { AppContext } from '../../contexts/AppContext';

export function Header({ toggleCart }) {
  const { subtotal } = useContext(AppContext);

  return (
    <header className={styles.header}>
      <Link to="/">
        <div className={styles.brand}>
          <img className={styles.logo} src="/img/logo.png" alt="logo" width={40} height={40} />

          <div className={styles.brandInfo}>
            <h3 className={styles.brandTitle}>React Sneakers</h3>
            <p className={styles.brandDescription}>Магазин лучших кросовок</p>
          </div>
        </div>
      </Link>

      <div className={styles.actions}>
        <button type="button" className={styles.cartButton} onClick={toggleCart}>
          <img className={styles.cartIcon} src="/img/cart.svg" alt="" width={18} height={18} />

          <span>{subtotal || '0.00'} руб.</span>
        </button>
        <Link to="/favorites">
          <img
            className={styles.userIcon}
            src="/img/favorites.svg"
            alt="user"
            width={18}
            height={18}
          />
        </Link>
        <Link to="/profile">
          <img className={styles.userIcon} src="/img/user.svg" alt="user" width={18} height={18} />
        </Link>
      </div>
    </header>
  );
}
