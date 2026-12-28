
export const getAvailableStock = (product) => {
  return Math.max(0, Number(product?.stock) || 0);
};

export const isOutOfStock = (product) => {
  return getAvailableStock(product) === 0;
};

export const canAddToCart = (product, requestedQuantity = 1) => {
  const stock = getAvailableStock(product);

  return (
    Number.isInteger(requestedQuantity) &&
    requestedQuantity > 0 &&
    requestedQuantity <= stock
  );
};