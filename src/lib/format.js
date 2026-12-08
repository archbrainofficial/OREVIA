export function formatNaira(value) {
  const n = Math.round(Number(value) || 0);
  return "₦" + n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

export const FREE_SHIPPING_FROM = 50000;
export const SHIPPING_FEE = 3000;