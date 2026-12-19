const TAX_RATE = 0.05;

export const calculateOrderSummary = items => {
  const subtotalCents = items.reduce((sum, item) => sum + Math.round(Number(item.price) * 100), 0);

  const taxCents = Math.round(subtotalCents * TAX_RATE);
  const totalCents = subtotalCents + taxCents;

  return {
    subtotal: subtotalCents / 100,
    tax: taxCents / 100,
    total: totalCents / 100,
  };
};
