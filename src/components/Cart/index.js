import { CartItem } from './CartItem';
import cartStyles from './Cart.module.scss';
import { useContext, useState } from 'react';
import { AppContext } from '../../contexts/AppContext';
import { Info } from '../Info';

export function Cart({ removeFromCart, checkout, isCheckingOut, isCartOpen }) {
  const { cartItems, onCartClose, subtotal, tax, total } = useContext(AppContext);
  const [isOrderSuccess, setIsOrderSuccess] = useState(false);
  const [orderId, setOrderId] = useState(null);

  const closeCart = () => {
    setIsOrderSuccess(false);
    setOrderId(null);
    onCartClose();
  };

  const onCheckout = async () => {
    const id = await checkout();

    if (id == null) return;

    setOrderId(id);
    setIsOrderSuccess(true);
  };

  return (
    <div
      className={`${cartStyles.overlay} ${!isCartOpen && cartStyles.overlayHidden}`}
      onClick={closeCart}
    >
      <div className={cartStyles.cart} onClick={e => e.stopPropagation()}>
        <div className={cartStyles.cartHeader}>
          <h2 className={cartStyles.cartTitle}>Корзина</h2>

          <button
            type="button"
            className={cartStyles.closeButton}
            onClick={closeCart}
            aria-label="Закрыть корзину"
          >
            <img src="/img/btn-remove.svg" alt="" width={32} height={32} />
          </button>
        </div>

        {isOrderSuccess ? (
          <Info
            title={'Заказ оформлен!'}
            description={`Ваш заказ #${orderId} скоро будет передан курьерской доставке`}
            imageUrl={'img/complite-order.svg'}
            type={'COMPLITE_ORDER'}
            onBack={closeCart}
          />
        ) : cartItems.length > 0 ? (
          <>
            <div className={cartStyles.cartItems}>
              {cartItems.map(item => (
                <CartItem
                  key={item.id}
                  title={item.title}
                  price={item.price}
                  imageUrl={item.imageUrl}
                  id={item.id}
                  removeFromCart={removeFromCart}
                />
              ))}
            </div>

            <div className={cartStyles.cartFooter}>
              <ul className={cartStyles.cartSummaryList}>
                <li className={cartStyles.cartSummaryRow}>
                  <span>Товары:</span>
                  <div className={cartStyles.cartSummaryDivider}></div>
                  <b>{subtotal} $</b>
                </li>

                <li className={cartStyles.cartSummaryRow}>
                  <span>Налог 5%:</span>
                  <div className={cartStyles.cartSummaryDivider}></div>
                  <b>{tax} $</b>
                </li>

                <li className={cartStyles.cartSummaryRow}>
                  <span>Итого:</span>
                  <div className={cartStyles.cartSummaryDivider}></div>
                  <b>{total} $</b>
                </li>
              </ul>

              <button
                type="button"
                className={`${cartStyles.button} ${cartStyles.checkoutButton}`}
                onClick={onCheckout}
                disabled={isCheckingOut}
                aria-busy={isCheckingOut}
              >
                <span>{isCheckingOut ? 'Оформляем заказ...' : 'Оформить заказ'}</span>

                {!isCheckingOut && (
                  <img src="/img/arrow.svg" alt="arrow" className={cartStyles.checkoutArrow} />
                )}
              </button>
            </div>
          </>
        ) : (
          <Info
            title={'Корзина пустая'}
            description={'Добавьте хотя бы одну пару кроссовок, чтобы сделать заказ.'}
            imageUrl={'img/empty-cart.svg'}
            onBack={closeCart}
          />
        )}
      </div>
    </div>
  );
}
