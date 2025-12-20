/**
 * Format a date to ISO string without milliseconds for API payloads.
 */
export const formatDateToISO = (date: Date | string): string => {
  const value = typeof date === 'string' ? new Date(date) : date;
  return value.toISOString().split('.')[0] + 'Z';
};

/**
 * Parse a date string safely, falling back to the current date when invalid.
 */
export const parseDate = (value: string): Date => {
  const parsed = new Date(value);
  return isNaN(parsed.getTime()) ? new Date() : parsed;
};

