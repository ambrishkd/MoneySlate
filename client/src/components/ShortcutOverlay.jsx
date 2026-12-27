import { useEffect } from 'react';

const SHORTCUTS = [
    { keys: ['/'], description: 'Focus the Quick-Entry Slate Bar' },
    { keys: ['↑', '↓'], description: 'Navigate #tag autocomplete suggestions' },
    { keys: ['Tab', '↵'], description: 'Accept highlighted #tag (or log entry)' },
    { keys: ['Esc'], description: 'Cancel inline edit, close drawer, or dismiss menu' },
    { keys: ['?'], description: 'Toggle this keyboard shortcut guide' },
];

export function ShortcutOverlay({ isOpen, onClose }) {
    useEffect(() => {
        if (!isOpen) return;
        function handleKeyDown(e) {
            if (e.key === 'Escape') onClose();
        }
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [isOpen, onClose]);

    if (!isOpen) return null;

    return (
        <div
            onClick={onClose}
            className="fixed inset-0 bg-black/45 z-50 flex items-center justify-center p-4 animate-slate-enter"
        >
            <div
                onClick={(e) => e.stopPropagation()}
                role="dialog"
                aria-modal="true"
                aria-label="Keyboard shortcuts"
                className="w-full max-w-md bg-surface border border-line rounded-lg p-6 shadow-lg"
            >
                <div className="flex items-center justify-between mb-4">
                    <div>
                        <span className="text-xs font-semibold uppercase tracking-wider text-muted">
                            Keyboard-First Ergonomics
                        </span>
                        <h2 className="text-base font-semibold">Keyboard Shortcuts</h2>
                    </div>
                    <button
                        type="button"
                        onClick={onClose}
                        aria-label="Close shortcuts guide"
                        className="px-2 py-0.5 text-xs border border-line rounded hover:bg-subtle cursor-pointer"
                    >
                        ✕
                    </button>
                </div>

                <ul className="divide-y divide-line">
                    {SHORTCUTS.map((item) => (
                        <li
                            key={item.description}
                            className="py-2.5 flex items-center justify-between gap-4 text-xs"
                        >
                            <span className="text-muted">{item.description}</span>
                            <div className="flex items-center gap-1 shrink-0">
                                {item.keys.map((k) => (
                                    <kbd
                                        key={k}
                                        className="font-mono tabular-nums px-1.5 py-0.5 border border-line rounded bg-subtle text-ink"
                                    >
                                        {k}
                                    </kbd>
                                ))}
                            </div>
                        </li>
                    ))}
                </ul>

                <p className="mt-4 pt-3 border-t border-line text-[11px] font-mono text-muted">
                    Press Esc anywhere to dismiss.
                </p>
            </div>
        </div>
    );
}