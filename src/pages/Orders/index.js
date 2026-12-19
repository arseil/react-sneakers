import { useNavigate } from 'react-router-dom';
import { Info } from '../../components/Info';
import { useOrders } from '../../hooks/useOrders';

import styles from './Orders.module.scss';

const priceFormatter = new Intl.NumberFormat('ru-RU', {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

const dateFormatter = new Intl.DateTimeFormat('ru-RU', {
  dateStyle: 'long',
  timeStyle: 'short',
});

const statusLabels = {
  created: 'Создан',
  completed: 'Доставлен',
  cancelled: 'Отменён',
};

const statusStyles = {
  created: styles.statusCreated,
  completed: styles.statusCompleted,
  cancelled: styles.statusCancelled,
};

const formatPrice = value => `${priceFormatter.format(Number(value))} $`;

export function Orders() {
  const { orders, isLoading, error } = useOrders();
  const navigate = useNavigate();

  const onBack = () => {
    navigate('/');
  };

  return (
    <main className={styles.content}>
      <div className={styles.header}>
        <h1 className={styles.title}>Мои заказы</h1>
        <span className={styles.count}>Заказов: {orders.length}</span>
      </div>

      {isLoading ? (
        <div className={styles.emptyState}>Загрузка заказов...</div>
      ) : error ? (
        <div className={styles.errorState}>{error}</div>
      ) : orders.length > 0 ? (
        <div className={styles.orders}>
          {orders.map(order => (
            <article key={order.id} className={styles.order}>
              <div className={styles.orderHeader}>
                <div>
                  <h2 className={styles.orderNumber}>Заказ №{order.id}</h2>

                  <time className={styles.orderDate} dateTime={order.created_at}>
                    {dateFormatter.format(new Date(order.created_at))}
                  </time>
                </div>

                <span className={`${styles.status} ${statusStyles[order.status] || ''}`}>
                  {statusLabels[order.status] || order.status}
                </span>
              </div>

              <div className={styles.orderItems}>
                {order.items.map((item, index) => (
                  <div key={`${order.id}-${item.productId}-${index}`} className={styles.orderItem}>
                    <img className={styles.itemImage} src={item.imageUrl} alt={item.title} />

                    <div className={styles.itemInfo}>
                      <h3 className={styles.itemTitle}>{item.title}</h3>

                      <span className={styles.itemPrice}>{formatPrice(item.price)}</span>
                    </div>
                  </div>
                ))}
              </div>

              <div className={styles.orderSummary}>
                <div className={styles.summaryRow}>
                  <span>Товары:</span>
                  <b>{formatPrice(order.subtotal)}</b>
                </div>

                <div className={styles.summaryRow}>
                  <span>Налог 5%:</span>
                  <b>{formatPrice(order.tax)}</b>
                </div>

                <div className={`${styles.summaryRow} ${styles.grandTotal}`}>
                  <span>Итого:</span>
                  <b>{formatPrice(order.total)}</b>
                </div>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <Info
          title={'Заказов пока нет'}
          description={'Оформите первый заказ, и он появится здесь.'}
          imageUrl={'img/smile_orders.png'}
          onBack={onBack}
        />
      )}
    </main>
  );
}
