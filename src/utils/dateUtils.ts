import { format, parseISO, formatISO } from 'date-fns';
import { formatInTimeZone, toZonedTime, fromZonedTime } from 'date-fns-tz';

const IST_TIMEZONE = 'Asia/Kolkata';

/**
 * Format a UTC date string from API to IST for display
 * @param utcDateString - ISO 8601 UTC date string from API (e.g., "2025-12-12T12:28:00.000Z")
 * @param formatString - date-fns format string (default: 'PPp' = "Dec 12, 2025, 5:58 PM")
 * @returns Formatted date string in IST
 */
export const formatUTCtoIST = (
    utcDateString: string | null | undefined,
    formatString: string = 'PPp'
): string => {
    if (!utcDateString) return 'N/A';

    try {
        // Use formatInTimeZone to properly convert UTC to IST and format
        return formatInTimeZone(utcDateString, IST_TIMEZONE, formatString);
    } catch (error) {
        console.error('Error formatting date:', error);
        return 'Invalid date';
    }
};

/**
 * Format a UTC date string to just the date in IST
 * @param utcDateString - ISO 8601 UTC date string
 * @returns Formatted date string (e.g., "Dec 12, 2025")
 */
export const formatUTCDateOnly = (utcDateString: string | null | undefined): string => {
    return formatUTCtoIST(utcDateString, 'PP'); // "Dec 12, 2025"
};

/**
 * Format a UTC date string to date and time in IST
 * @param utcDateString - ISO 8601 UTC date string
 * @returns Formatted date-time string (e.g., "Dec 12, 2025, 5:58 PM")
 */
export const formatUTCDateTime = (utcDateString: string | null | undefined): string => {
    return formatUTCtoIST(utcDateString, 'PPp'); // "Dec 12, 2025, 5:58 PM"
};

/**
 * Convert IST datetime-local input to UTC ISO string for API
 * @param localDateTimeString - datetime-local value (e.g., "2025-12-12T17:58")
 * @returns ISO 8601 UTC string (e.g., "2025-12-12T12:28:00.000Z")
 */
export const convertISTtoUTC = (localDateTimeString: string): string => {
    if (!localDateTimeString) return '';

    try {
        // Parse the local datetime string as IST
        const localDate = new Date(localDateTimeString);

        // Convert from IST to UTC
        const utcDate = fromZonedTime(localDate, IST_TIMEZONE);

        // Return ISO string
        return formatISO(utcDate);
    } catch (error) {
        console.error('Error converting to UTC:', error);
        return '';
    }
};

/**
 * Convert UTC ISO string from API to datetime-local format for input
 * @param utcDateString - ISO 8601 UTC date string
 * @returns datetime-local format (e.g., "2025-12-12T17:58")
 */
export const convertUTCtoLocalInput = (utcDateString: string | null | undefined): string => {
    if (!utcDateString) return '';

    try {
        // Parse UTC date
        const utcDate = parseISO(utcDateString);

        // Convert to IST
        const istDate = toZonedTime(utcDate, IST_TIMEZONE);

        // Format for datetime-local input (YYYY-MM-DDTHH:mm)
        return format(istDate, "yyyy-MM-dd'T'HH:mm");
    } catch (error) {
        console.error('Error converting to local input:', error);
        return '';
    }
};

/**
 * Get current date-time in IST for datetime-local input default value
 * @returns datetime-local format string
 */
export const getCurrentISTForInput = (): string => {
    const now = new Date();
    const istNow = toZonedTime(now, IST_TIMEZONE);
    return format(istNow, "yyyy-MM-dd'T'HH:mm");
};
