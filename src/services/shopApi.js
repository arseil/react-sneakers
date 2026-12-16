import { calculateOrderSummary } from '../utils/calculateOrderSummary';
import { supabase } from './supabaseClient';

export const getSneakers = async signal => {
  const { data, error } = await supabase
    .from('items')
    .select('*')
    .order('id', { ascending: true })
    .abortSignal(signal);

  if (error) {
    throw error;
  }

  return data;
};

export const getCart = async signal => {
  const { data, error } = await supabase
    .from('cart')
    .select('*')
    .order('id', { ascending: true })
    .abortSignal(signal);

  if (error) {
    throw error;
  }

  return data;
};

export const addCartItem = async product => {
  const cartItem = {
    title: product.title,
    price: Number(product.price),
    imageUrl: product.imageUrl,
    productId: product.id,
  };

  const { data, error } = await supabase.from('cart').insert(cartItem).select().single();

  if (error) {
    throw error;
  }

  return data;
};

export const removeCartItem = async id => {
  const { error } = await supabase.from('cart').delete().eq('id', id);

  if (error) {
    throw error;
  }
};

export const getFavorites = async signal => {
  const { data, error } = await supabase
    .from('favorites')
    .select('productId')
    .order('id', { ascending: true })
    .abortSignal(signal);

  if (error) {
    throw error;
  }

  return data.map(item => item.productId);
};

export const addFavorite = async productId => {
  const { error } = await supabase.from('favorites').upsert(
    { productId },
    {
      onConflict: 'productId',
      ignoreDuplicates: true,
    },
  );

  if (error) {
    throw error;
  }

  return productId;
};

export const removeFavorite = async productId => {
  const { error } = await supabase.from('favorites').delete().eq('productId', productId);

  if (error) {
    throw error;
  }
};

export const createOrder = async cartItems => {
  const items = cartItems.map(item => ({
    productId: item.productId,
    title: item.title,
    price: Number(item.price),
    imageUrl: item.imageUrl,
  }));

  const { subtotal, tax, total } = calculateOrderSummary(cartItems);

  const { data, error } = await supabase
    .from('orders')
    .insert({
      items,
      subtotal,
      tax,
      total,
    })
    .select('id')
    .single();

  if (error) {
    throw error;
  }

  return data.id;
};

export const clearCart = async () => {
  const { error } = await supabase.from('cart').delete().gt('id', 0);

  if (error) {
    throw error;
  }
};

export const getOrders = async signal => {
  const { data, error } = await supabase
    .from('orders')
    .select('id, items, subtotal, tax, total, status, created_at')
    .order('created_at', { ascending: false })
    .abortSignal(signal);

  if (error) {
    throw error;
  }

  return data;
};
