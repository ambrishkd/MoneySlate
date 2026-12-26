import { useState } from 'react';
import { useUpdateSetup } from '../hooks/useAuth.js';
import { 
    SUPPORTED_CURRENCIES,
    getCurrencyMeta,
    toMinorUnits,
    fromMinorUnits,
} from '../utils/currency.js';

export function SetupModal({ isOpen, onClose, user }) {
    const currentPrefs = user?.preferences || {};

    const [currencyCode, setCurrencyCode] = useState(
        currentPrefs.currencyCode || 'INR'
    );
    const [timeFormat, setTimeFormat] = useState(
        currentPrefs.timeFormat || '24h'
    );
    const [targetMajor, setTargetMajor] = useState(
        currentPrefs.monthlyTargetMinor !== undefined
            ? fromMinorUnits(
                currentPrefs.monthlyTargetMinor,
                currentPrefs.currencyCode || 'INR'
            ) 
            : 45000
    );

    const selectedCurrency = getCurrencyMeta(currencyCode);

    const updateSetup = useUpdateSetup();

    if (!isOpen) return null;

    function handleSubmit(e) {
        e.preventDefault();
        
        updateSetup.mutate(
            {
                currencyCode: selectedCurrency.code,
                currencySymbol: selectedCurrency.symbol,
                timeFormat,
                monthlyTargetMinor: toMinorUnits(targetMajor, selectedCurrency.code),
            },
            { onSuccess: () => onClose() }
        );
    }

    return (
        <div className="fixed inset-0 bg-black/45 z-50 flex items-center justify-center p-4">
            <div className="w-full max-w-md bg-surface border border-line rounded-lg p-6 shadow-lg">
                <div className="flex items-center justify-between mb-3">
                    <h2 className="text-base font-semibold">
                        {user?.isOnboarded
                            ? 'Slate Preferences'
                            : 'Welcome to MoneySlate — Initial Setup'}
                    </h2>
                    {user?.isOnboarded && (
                        <button
                            type="button"
                            onClick={onClose}
                            className="px-2 py-0.5 text-xs border border-line rounded hover:bg-subtle cursor-pointer"
                        >
                            ✕
                        </button>
                    )}
                </div>

                <p className="text-xs text-muted mb-5 leading-relaxed">
                    Locks in your base currency symbol and clock format so all integer
                    minor-unit calculations stay consistent across your ledger.
                </p>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label htmlFor="setup-currency" className="block text-xs font-medium mb-1.5">
                            1. Base Currency Symbol
                        </label>
                        <select
                            id="setup-currency"
                            value={currencyCode}
                            onChange={(e) => setCurrencyCode(e.target.value)}
                            className="w-full px-3 py-2 text-xs font-mono tabular-nums border border-line rounded bg-canvas"
                        >
                            {SUPPORTED_CURRENCIES.map((c) => (
                                <option key={c.code} value={c.code}>
                                    {c.label}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div>
                        <label htmlFor="setup-clock" className="block text-xs font-medium mb-1.5">
                            2. Ledger Timestamp Display
                        </label>
                        <select
                            id="setup-clock"
                            value={timeFormat}
                            onChange={(e) => setTimeFormat(e.target.value)}
                            className="w-full px-3 py-2 text-xs font-mono tabular-nums border border-line rounded bg-canvas"
                        >
                            <option value="24h">24-hour tabular clock (e.g., 04 Dec · 14:30)</option>
                            <option value="12h">12-hour clock (e.g., 04 Dec · 02:30 PM)</option>
                        </select>
                    </div>

                    <div>
                        <label htmlFor="setup-target" className="block text-xs font-medium mb-1.5">
                            3. Monthly Outflow Soft Target
                        </label>
                        <input
                            id="setup-target"
                            type="number"
                            min="0"
                            step={selectedCurrency.decimals === 0 ? '1' : 'any'}
                            value={targetMajor}
                            onChange={(e) => setTargetMajor(e.target.value)}
                            className="w-full px-3 py-2 text-xs font-mono tabular-nums border border-line rounded bg-canvas"
                        />
                    </div>

                    <div className="flex justify-end gap-2 pt-2">
                        {user?.isOnboarded && (
                            <button
                                type="button"
                                onClick={onClose}
                                className="px-3.5 py-2 text-xs border border-line rounded bg-surface hover:bg-subtle cursor-pointer"
                            >
                                Cancel
                            </button>
                        )}
                        <button
                            type="submit"
                            disabled={updateSetup.isPending}
                            className="px-4 py-2 text-xs font-medium rounded bg-ink text-canvas hover:opacity-90 disabled:opacity-40 cursor-pointer"
                        >
                            {updateSetup.isPending ? 'Saving...' : 'Save Preferences'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}