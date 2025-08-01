// Types
import type {
  IProductFilters,
  IProductOrder,
  IProductSortBy,
} from "types/api/products";
import type { RoutePaths } from "./routes";

import { TOKEN_KEY } from "./constants";

export const noDataFound = (item: string) => {
  return `No ${item} to show`;
};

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

/**
 * Converts USD to INR and rounds up to nearest integer.
 * @param usdValue - Amount in US dollars
 * @param exchangeRate - Optional exchange rate, defaults to 70
 * @returns Rounded up amount in Indian Rupees
 */
export function convertUsdToInr(
  usdValue: number,
  exchangeRate: number = 70,
): string {
  const inrValue = usdValue * exchangeRate;
  return formatInr(Math.ceil(inrValue));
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
): string {
  // Calculate the original price in USD before discount
  const originalPriceUsd = actualPriceUsd / (1 - discountPercentage / 100);
  // Convert to INR and round up
  return convertUsdToInr(originalPriceUsd);
}

/**
 * Parses a sort option value (e.g., "price-asc") into an object containing sortBy and order.
 *
 * @param value - The sort option value in the format "field-order" (e.g., "price-asc").
 * @returns An object with sortBy (e.g., "price") and order ("asc" | "desc").
 * @throws Error if the order part is not "asc" or "desc".
 */
export function parseSortValue(value: string): {
  sortBy: IProductSortBy;
  order: IProductOrder;
} {
  const [sortBy, orderRaw] = value.split("-");
  const order: IProductOrder =
    orderRaw === "asc" || orderRaw === "desc" ? orderRaw : "asc";

  return {
    sortBy,
    order,
  };
}

/**
 * Generates URL search parameters for filtering products based on optional filters like limit, skip, order, and sortBy.
 *
 * @param props - An object containing optional pagination and sorting filters.
 * @returns URLSearchParams object ready to be appended to a URL.
 */
export const buildProductQueryParams = (props: IProductFilters) => {
  const { limit, skip, order, sortBy, search } = props;
  const params = new URLSearchParams();

  if (limit) params.append("limit", String(limit));
  if (skip) params.append("skip", String(skip));
  if (order) params.append("order", order);
  if (sortBy) params.append("sortBy", sortBy);
  if (search) params.append("q", search);

  return params;
};

/**
 * Replaces the `:id` parameter in a route path with the actual numeric ID.
 *
 * @param route - A route path string containing the `:id` placeholder (e.g., "/product/:id")
 * @param id - The numeric ID to replace `:id` with
 * @returns A new string path with the `:id` replaced by the given ID
 *
 * @example
 * getPathWithId("/product/:id", 42); // returns "/product/42"
 */
export const getPathWithId = (route: RoutePaths, id: number): string => {
  if (!route.includes(":id")) {
    console.error(
      `Warning: Route "${route}" does not contain ":id" placeholder.`,
    );
  }
  return route.replace(":id", String(id));
};

/**
 * Retrieves the authentication token from local storage.
 *
 * @function getAuthToken
 * @returns {string | null} The stored auth token if it exists, otherwise `null`.
 *
 * @example
 * const token = getAuthToken();
 * if (token) {
 *   // Use the token for authenticated requests
 * }
 */
export const getAuthToken = (): string | null => {
  const token = window.localStorage.getItem(TOKEN_KEY);
  return token;
};
