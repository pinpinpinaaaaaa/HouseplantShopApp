// 15 -> "$15", 12.5 -> "$12.50"
export const formatPrice = (amount) =>
  `$${Number.isInteger(amount) ? amount : amount.toFixed(2)}`;

// 15 -> "$15.00", for subtotals and totals
export const formatTotal = (amount) => `$${amount.toFixed(2)}`;
