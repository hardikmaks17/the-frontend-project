export const noDataFound = (item: string) => {
  return `No ${item} to show`;
};

/**
 * Converts USD to INR and rounds up to nearest integer.
 * @param usdValue - Amount in US dollars
 * @param exchangeRate - Optional exchange rate, defaults to 70
 * @returns Rounded up amount in Indian Rupees
 */
export function convertUsdToInr(
  usdValue: number,
  exchangeRate: number = 70,
): number {
  const inrValue = usdValue * exchangeRate;
  return Math.ceil(inrValue);
}

/**
 * Calculates original price in INR from discounted price and discount percentage.
 * @param actualPriceUsd - The discounted price in USD
 * @param discountPercentage - Discount percentage (e.g., 7.17 means 7.17%)
 * @returns Original price in INR (rounded up)
 */
export function getOriginalPriceInInr(
  actualPriceUsd: number,
  discountPercentage: number,
): number {
  // Calculate the original price in USD before discount
  const originalPriceUsd = actualPriceUsd / (1 - discountPercentage / 100);
  // Convert to INR and round up
  return convertUsdToInr(originalPriceUsd);
}

/**
 * Formats a number as Indian Rupees with commas (e.g., ₹1,23,456).
 * @param amount - Amount in INR
 * @returns Formatted price string
 */
export function formatInr(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}
