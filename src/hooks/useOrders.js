import { useEffect, useState } from 'react';
import { getOrders } from '../services/shopApi';

export function useOrders() {
  const [orders, setOrders] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const controller = new AbortController();

    const loadOrders = async () => {
      try {
        const data = await getOrders(controller.signal);

        setOrders(data);
      } catch (error) {
        if (controller.signal.aborted) return;

        console.error('Ошибка загрузки заказов:', error);
        setError('Не удалось загрузить заказы');
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    };

    loadOrders();

    return () => controller.abort();
  }, []);

  return {
    orders,
    isLoading,
    error,
  };
}
