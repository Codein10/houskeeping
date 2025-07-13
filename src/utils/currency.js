export const formatCurrency = (value) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);
};

export const calculateDiscount = (originalPrice, currentPrice) => {
  return Math.round((1 - currentPrice / originalPrice) * 100);
};

export const formatPrice = (price) => {
  return `₹${price.toLocaleString('en-IN')}`;
};