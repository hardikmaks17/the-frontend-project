/**
 * Converts a string to UPPER CASE.
 */
export function toUpperCase(input: string): string {
  return input.toUpperCase();
}

/**
 * Converts a string to lower case.
 */
export function toLowerCase(input: string): string {
  return input.toLowerCase();
}

/**
 * Converts a string to Title Case.
 */
export function toTitleCase(input: string): string {
  return input
    .toLowerCase()
    .split(/[\s\-_]+/) // split by space, dash, underscore
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

/**
 * Converts a string to camelCase.
 */
export function toCamelCase(input: string): string {
  const words = input.toLowerCase().split(/[\s\-_]+/); // split by space, dash, underscore

  return words
    .map((word, index) =>
      index === 0 ? word : word.charAt(0).toUpperCase() + word.slice(1),
    )
    .join("");
}

/**
 * Converts a string to snake_case.
 */
export function toSnakeCase(input: string): string {
  return input
    .toLowerCase()
    .split(/[\s\-_]+/)
    .join("_");
}

/**
 * Converts a string to kebab-case.
 */
export function toKebabCase(input: string): string {
  return input
    .toLowerCase()
    .split(/[\s\-_]+/)
    .join("-");
}
