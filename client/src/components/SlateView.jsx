import { useState, useEffect } from 'react';
import { QuickEntryBar } from './QuickEntryBar.jsx';
import { useTransactions, useUpdateTransaction, useDeleteTransaction } from '../hooks/useTransactions.js';
import { formatMinorUnits, fromMinorUnits, toMinorUnits, getCurrencyMeta } from '../utils/currency.js';

function toLocalDateTimeInput(isoString) {
    const d = new Date(isoString);
    const pad = (n) => String(n).padStart(2, '0');
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

export function SlateView({ user }) {
    const [search, setSearch] = useState('');
    const [category, setCategory] = useState('all');

    const currencyCode = user?.preferences?.currencyCode || 'INR';
    const timeFormat = user?.preferences?.timeFormat || '24h';
    const userTags = user?.tags || [];

    const { data, isLoading } = useTransactions({ search, category });
    const deleteTx = useDeleteTransaction();

    const updateTx = useUpdateTransaction();
    const [editingId, setEditingId] = useState(null);
    const [editDraft, setEditDraft] = useState(null);

    const currencyMeta = getCurrencyMeta(currencyCode);

    function startEdit(tx) {
        setEditingId(tx._id);
        setEditDraft({
            type: tx.type,
            amountMajor: String(fromMinorUnits(tx.amountMinor, currencyCode)),
            title: tx.title,
            category: tx.category,
            occurredAtLocal: toLocalDateTimeInput(tx.occurredAt),
        });
    }

    function cancelEdit() {
        setEditingId(null);
        setEditDraft(null);
    }

    function handleSaveEdit(e) {
        e.preventDefault();
        if (!editingId || !editDraft) return;

        const amountMinor = toMinorUnits(editDraft.amountMajor, currencyCode);
        const cleanTitle = editDraft.title.trim();
        const cleanCategory = editDraft.category
            .trim()
            .toLowerCase()
            .replace(/^#/, '')
            .replace(/[^a-z0-9_-]/g, '');

        if (amountMinor < 1 || !cleanTitle) return;

        updateTx.mutate(
            {
                id: editingId,
                updates: {
                    type: editDraft.type,
                    amountMinor,
                    title: cleanTitle,
                    category: cleanCategory || 'untagged',
                    occurredAt: new Date(editDraft.occurredAtLocal).toISOString(),
                },
            },
            { onSuccess: () => cancelEdit() }
        );
    }

    useEffect(() => {
        if (!editingId) return;
        function onKeyDown(e) {
            if (e.key === 'Escape') cancelEdit();
        }
        window.addEventListener('keydown', onKeyDown);
        return () => window.removeEventListener('keydown', onKeyDown);
    }, [editingId]);

    const transactions = data?.transactions || [];

    let inflowMinor = 0;
    let outflowMinor = 0;
    for (const tx of transactions) {
        if (tx.type === 'income') inflowMinor += tx.amountMinor;
        else outflowMinor += tx.amountMinor;
    }
    const netMinor = inflowMinor - outflowMinor;
    const saveRate = inflowMinor > 0 ? Math.round((netMinor / inflowMinor) * 100) : 0;

    function formatRowDateTime(isoString, compact = false) {
        const d = new Date(isoString);
        const datePart = d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short' });
        const timePart = d.toLocaleTimeString('en-US', {
            hour: '2-digit',
            minute: '2-digit',
            hour12: timeFormat === '12h',
        });
        return compact ? `${datePart}·${timePart}` : `${datePart} · ${timePart}`;
    }

    return (
        <main>
            <QuickEntryBar userTags={userTags} currencyCode={currencyCode} />

            <section className="grid grid-cols-1 sm:grid-cols-3 border border-line rounded-md bg-surface mb-7 divide-y sm:divide-y-0 sm:divide-x divide-line">
                <div className="p-4">
                    <div className="text-xs font-semibold uppercase tracking-wider text-muted mb-1">
                        Inflow
                    </div>
                    <div className="text-xl font-semibold font-mono tabular-nums">
                        {formatMinorUnits(inflowMinor, currencyCode)}
                    </div>
                </div>

                <div className="p-4">
                    <div className="text-xs font-semibold uppercase tracking-wider text-muted mb-1">
                        Outflow
                    </div>
                    <div className="text-xl font-semibold font-mono tabular-nums">
                        {formatMinorUnits(outflowMinor, currencyCode)}
                    </div>
                </div>

                <div className="p-4">
                    <div className="text-xs font-semibold uppercase tracking-wider text-muted mb-1">
                        Net Slate
                    </div>
                    <div className="flex items-baseline gap-2">
                        <span
                            className={`text-xl font-semibold font-mono tabular-nums ${netMinor > 0 ? 'text-positive' : netMinor < 0 ? 'text-negative' : ''
                                }`}
                        >
                            {netMinor >= 0 ? '+' : '-'}
                            {formatMinorUnits(Math.abs(netMinor), currencyCode)}
                        </span>
                        <span className="text-xs font-mono tabular-nums text-muted">
                            ({saveRate}%)
                        </span>
                    </div>
                </div>
            </section>

            <section>
                <div className="flex flex-wrap items-center justify-between gap-3 mb-2.5">
                    <span className="text-xs font-semibold uppercase tracking-wider text-muted">
                        Transactions (<span className="font-mono tabular-nums">{transactions.length}</span>)
                    </span>

                    <div className="flex items-center gap-2 w-full sm:w-auto">
                        <input
                            type="search"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="Search title..."
                            className="flex-1 sm:flex-none min-w-0 px-2.5 py-1.5 text-xs border border-line rounded bg-surface"
                        />
                        <select
                            value={category}
                            onChange={(e) => setCategory(e.target.value)}
                            className="px-2.5 py-1.5 text-xs border border-line rounded bg-surface font-mono tabular-nums shrink-0"
                        >
                            <option value="all">All Categories</option>
                            {userTags.map((t) => (
                                <option key={t.slug} value={t.slug}>
                                    #{t.slug}
                                </option>
                            ))}
                        </select>
                    </div>
                </div>

                <div className="border border-line rounded-md bg-surface overflow-x-auto">
                    {isLoading ? (
                        <div className="p-8 text-center text-xs text-muted font-mono tabular-nums">
                            Loading slate...
                        </div>
                    ) : transactions.length === 0 ? (
                        <div className="p-9 text-center text-xs text-muted">
                            No transactions found. Press{' '}
                            <kbd className="font-mono tabular-nums px-1 border border-line rounded">/</kbd> above to log your first entry.
                        </div>
                    ) : (
                        <>
                            {/* Mobile Compact Ledger List (Zero Horizontal Scroll) */}
                            <ul className="sm:hidden divide-y divide-line">
                                {transactions.map((tx) => (
                                    <li
                                        key={tx._id}
                                        className={`px-3.5 py-3 hover:bg-subtle ${tx.isOptimistic ? 'opacity-70' : ''}`}
                                    >
                                        {editingId === tx._id && editDraft ? (
                                            <form
                                                onSubmit={handleSaveEdit}
                                                className="space-y-2"
                                            >
                                                <input
                                                    type="text"
                                                    required
                                                    autoFocus
                                                    value={editDraft.title}
                                                    onChange={(e) =>
                                                        setEditDraft({ ...editDraft, title: e.target.value })
                                                    }
                                                    placeholder="Description"
                                                    className="w-full px-2.5 py-1.5 text-xs border border-line rounded bg-canvas"
                                                />
                                                <div className="grid grid-cols-3 gap-1.5">
                                                    <select
                                                        value={editDraft.type}
                                                        onChange={(e) =>
                                                            setEditDraft({ ...editDraft, type: e.target.value })
                                                        }
                                                        className="px-2 py-1.5 text-xs border border-line rounded bg-canvas"
                                                    >
                                                        <option value="expense">- Expense</option>
                                                        <option value="income">+ Inflow</option>
                                                    </select>
                                                    <input
                                                        type="number"
                                                        required
                                                        min="0"
                                                        step={currencyMeta.decimals === 0 ? '1' : 'any'}
                                                        value={editDraft.amountMajor}
                                                        onChange={(e) =>
                                                            setEditDraft({ ...editDraft, amountMajor: e.target.value })
                                                        }
                                                        className="px-2 py-1.5 text-xs font-mono tabular-nums border border-line rounded bg-canvas"
                                                    />
                                                    <input
                                                        type="text"
                                                        value={editDraft.category}
                                                        onChange={(e) =>
                                                            setEditDraft({ ...editDraft, category: e.target.value })
                                                        }
                                                        placeholder="tag"
                                                        className="px-2 py-1.5 text-xs font-mono border border-line rounded bg-canvas"
                                                    />
                                                </div>
                                                <div className="flex items-center justify-between gap-2">
                                                    <input
                                                        type="datetime-local"
                                                        value={editDraft.occurredAtLocal}
                                                        onChange={(e) =>
                                                            setEditDraft({
                                                                ...editDraft,
                                                                occurredAtLocal: e.target.value,
                                                            })
                                                        }
                                                        className="flex-1 min-w-0 px-2 py-1 text-[11px] font-mono border border-line rounded bg-canvas"
                                                    />
                                                    <div className="flex items-center gap-1.5 shrink-0">
                                                        <button
                                                            type="button"
                                                            onClick={cancelEdit}
                                                            className="px-2 py-1 text-xs border border-line rounded bg-surface cursor-pointer"
                                                        >
                                                            Cancel
                                                        </button>
                                                        <button
                                                            type="submit"
                                                            disabled={updateTx.isPending}
                                                            className="px-2.5 py-1 text-xs font-medium rounded bg-ink text-canvas cursor-pointer"
                                                        >
                                                            Save
                                                        </button>
                                                    </div>
                                                </div>
                                            </form>
                                        ) : (
                                            <div className="flex items-center justify-between gap-3">
                                                <div className="min-w-0">
                                                    <div className="text-sm font-medium truncate">
                                                        {tx.title}
                                                    </div>
                                                    <div className="flex items-center gap-1.5 mt-1 min-w-0">
                                                        <span className="font-mono tabular-nums text-[11px] tracking-tight text-muted shrink-0">
                                                            {formatRowDateTime(tx.occurredAt, true)}
                                                        </span>
                                                        <span className="font-mono tabular-nums text-[10px] leading-tight px-1.5 py-0.5 rounded border border-line bg-subtle truncate">
                                                            #{tx.category}
                                                        </span>
                                                    </div>
                                                </div>

                                                <div className="flex items-center gap-1 shrink-0">
                                                    <span
                                                        className={`font-mono tabular-nums text-sm font-medium ${tx.type === 'income' ? 'text-positive' : ''
                                                            }`}
                                                    >
                                                        {tx.type === 'income' ? '+' : '-'}
                                                        {formatMinorUnits(tx.amountMinor, currencyCode)}
                                                    </span>
                                                    {!tx.isOptimistic && (
                                                        <button
                                                            type="button"
                                                            onClick={() => startEdit(tx)}
                                                            className="text-xs text-muted hover:text-ink p-1 cursor-pointer"
                                                            title="Edit entry"
                                                            aria-label="Edit entry"
                                                        >
                                                            ✎
                                                        </button>
                                                    )}
                                                    <button
                                                        type="button"
                                                        onClick={() => deleteTx.mutate(tx._id)}
                                                        className="text-xs text-muted hover:text-negative p-1 cursor-pointer"
                                                        title="Delete entry"
                                                        aria-label="Delete entry"
                                                    >
                                                        ✕
                                                    </button>
                                                </div>
                                            </div>
                                        )}
                                    </li>
                                ))}
                            </ul>

                            {/* Desktop 5-Column Ledger Table */}
                            <table className="hidden sm:table w-full text-left border-collapse">
                                <thead>
                                    <tr className="border-b border-line bg-subtle text-xs font-semibold uppercase tracking-wider text-muted">
                                        <th className="py-2.5 px-3.5 w-40">Date &amp; Time</th>
                                        <th className="py-2.5 px-3.5">Description</th>
                                        <th className="py-2.5 px-3.5 w-32">Category</th>
                                        <th className="py-2.5 px-3.5 w-36 text-right">Amount</th>
                                        <th className="py-2.5 px-3.5 w-20"></th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-line text-sm">
                                    {transactions.map((tx) =>
                                        editingId === tx._id && editDraft ? (
                                            <tr key={tx._id} className="bg-subtle/60">
                                                <td colSpan={5} className="p-2.5">
                                                    <form
                                                        onSubmit={handleSaveEdit}
                                                        className="flex flex-wrap items-center gap-2"
                                                    >
                                                        <input
                                                            type="datetime-local"
                                                            value={editDraft.occurredAtLocal}
                                                            onChange={(e) =>
                                                                setEditDraft({
                                                                    ...editDraft,
                                                                    occurredAtLocal: e.target.value,
                                                                })
                                                            }
                                                            className="px-2 py-1 text-xs font-mono border border-line rounded bg-canvas"
                                                        />
                                                        <input
                                                            type="text"
                                                            required
                                                            autoFocus
                                                            value={editDraft.title}
                                                            onChange={(e) =>
                                                                setEditDraft({ ...editDraft, title: e.target.value })
                                                            }
                                                            className="flex-1 min-w-36 px-2.5 py-1 text-xs border border-line rounded bg-canvas"
                                                        />
                                                        <input
                                                            type="text"
                                                            value={editDraft.category}
                                                            onChange={(e) =>
                                                                setEditDraft({ ...editDraft, category: e.target.value })
                                                            }
                                                            className="w-28 px-2 py-1 text-xs font-mono border border-line rounded bg-canvas"
                                                        />
                                                        <select
                                                            value={editDraft.type}
                                                            onChange={(e) =>
                                                                setEditDraft({ ...editDraft, type: e.target.value })
                                                            }
                                                            className="px-2 py-1 text-xs border border-line rounded bg-canvas"
                                                        >
                                                            <option value="expense">- Exp</option>
                                                            <option value="income">+ Inc</option>
                                                        </select>
                                                        <input
                                                            type="number"
                                                            required
                                                            min="0"
                                                            step={currencyMeta.decimals === 0 ? '1' : 'any'}
                                                            value={editDraft.amountMajor}
                                                            onChange={(e) =>
                                                                setEditDraft({
                                                                    ...editDraft,
                                                                    amountMajor: e.target.value,
                                                                })
                                                            }
                                                            className="w-24 px-2 py-1 text-xs font-mono tabular-nums text-right border border-line rounded bg-canvas"
                                                        />
                                                        <div className="flex items-center gap-1">
                                                            <button
                                                                type="submit"
                                                                disabled={updateTx.isPending}
                                                                className="px-2.5 py-1 text-xs font-medium rounded bg-ink text-canvas cursor-pointer"
                                                            >
                                                                Save
                                                            </button>
                                                            <button
                                                                type="button"
                                                                onClick={cancelEdit}
                                                                className="px-2 py-1 text-xs border border-line rounded bg-surface cursor-pointer"
                                                            >
                                                                Esc
                                                            </button>
                                                        </div>
                                                    </form>
                                                </td>
                                            </tr>
                                        ) : (
                                            <tr
                                                key={tx._id}
                                                className={`hover:bg-subtle ${tx.isOptimistic ? 'opacity-70' : ''}`}
                                            >
                                                <td className="py-2.5 px-3.5 font-mono tabular-nums text-xs text-muted">
                                                    {formatRowDateTime(tx.occurredAt)}
                                                </td>
                                                <td className="py-2.5 px-3.5 font-medium">{tx.title}</td>
                                                <td className="py-2.5 px-3.5">
                                                    <span className="font-mono tabular-nums text-xs px-2 py-0.5 rounded border border-line bg-subtle">
                                                        #{tx.category}
                                                    </span>
                                                </td>
                                                <td
                                                    className={`py-2.5 px-3.5 font-mono tabular-nums text-right font-medium ${tx.type === 'income' ? 'text-positive' : ''
                                                        }`}
                                                >
                                                    {tx.type === 'income' ? '+' : '-'}
                                                    {formatMinorUnits(tx.amountMinor, currencyCode)}
                                                </td>
                                                <td className="py-2.5 px-3.5 text-right whitespace-nowrap">
                                                    {!tx.isOptimistic && (
                                                        <button
                                                            type="button"
                                                            onClick={() => startEdit(tx)}
                                                            className="text-xs text-muted hover:text-ink px-1.5 py-0.5 cursor-pointer"
                                                            title="Edit entry"
                                                            aria-label="Edit entry"
                                                        >
                                                            ✎
                                                        </button>
                                                    )}
                                                    <button
                                                        type="button"
                                                        onClick={() => deleteTx.mutate(tx._id)}
                                                        className="text-xs text-muted hover:text-negative px-1.5 py-0.5 cursor-pointer"
                                                        title="Delete entry"
                                                        aria-label="Delete entry"
                                                    >
                                                        ✕
                                                    </button>
                                                </td>
                                            </tr>
                                        )
                                    )}
                                </tbody>
                            </table>
                        </>
                    )}
                </div>
            </section>
        </main>
    );
}