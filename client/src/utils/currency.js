export const SUPPORTED_CURRENCIES = [
    {
        code: "INR",
        symbol: "₹",
        decimals: 2,
        locale: "en-IN",
        label: "₹ — Indian Rupee (INR, stored in paise)",
    },
    {
        code: "USD",
        symbol: "$",
        decimals: 2,
        locale: "en-US",
        label: "$ — US Dollar (USD, stored in cents)",
    },
    {
        code: "EUR",
        symbol: "€",
        decimals: 2,
        locale: "en-US",
        label: "€ — Euro (EUR, stored in cents)",
    },
    {
        code: "GBP",
        symbol: "£",
        decimals: 2,
        locale: "en-GB",
        label: "£ — British Pound (GBP, stored in pence)",
    },
    {
        code: "JPY",
        symbol: "¥",
        decimals: 0,
        locale: "ja-JP",
        label: "¥ — Japanese Yen (JPY, zero-decimal)",
    },
    {
        code: "KRW",
        symbol: "₩",
        decimals: 0,
        locale: "ko-KR",
        label: "₩ — South Korean Won (KRW, zero-decimal)",
    },
];

const CURRENCY_MAP = new Map(SUPPORTED_CURRENCIES.map((c) => [c.code, c]));

export function getCurrencyMeta(currencyCode = "INR") {
    return CURRENCY_MAP.get(currencyCode) || SUPPORTED_CURRENCIES[0];
}

/**
 * Converts a user-typed major amount (e.g., "450.50" in INR or "1500" in JPY)
 * into safe integer minor units scaled by the currency's exponent.
 */
export function toMinorUnits(majorAmount, currencyCode = "INR") {
    const parsed = Number(majorAmount);
    if (!Number.isFinite(parsed) || parsed < 0) {
        return 0;
    }
    const { decimals } = getCurrencyMeta(currencyCode);
    const factor = 10 ** decimals;
    return Math.round(parsed * factor);
}

/**
 * Converts integer minor units back to a numeric major amount (for form inputs).
 */
export function fromMinorUnits(minorUnits = 0, currencyCode = "INR") {
    const safeMinor = Number.isFinite(minorUnits) ? minorUnits : 0;
    const { decimals } = getCurrencyMeta(currencyCode);
    return safeMinor / 10 ** decimals;
}

/**
 * Converts integer minor units back to a formatted display string
 * at the UI boundary (e.g., "₹450.50" for INR, "¥1,500" for JPY).
 */
export function formatMinorUnits(minorUnits = 0, currencyCode = "INR") {
    const { decimals, locale, code } = getCurrencyMeta(currencyCode);
    const majorAmount = fromMinorUnits(minorUnits, code);

    return new Intl.NumberFormat(locale, {
        style: "currency",
        currency: code,
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
    }).format(majorAmount);
}