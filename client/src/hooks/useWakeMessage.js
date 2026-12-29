import { useState, useEffect } from "react";

const WAKE_MESSAGES = [
    "Opening your slate…",
    "Waking up the server…",
    "Warming up your ledger…",
    "Almost there…",
];

export function useWakeMessage(isActive, intervalMs = 5000) {
    const [index, setIndex] = useState(0);

    useEffect(() => {
        if (!isActive) return;

        const id = setInterval(() => {
            setIndex((prev) => Math.min(prev + 1,  WAKE_MESSAGES.length - 1));
        }, intervalMs);

        return () => {
            clearInterval(id);
            setIndex(0);
        };
    }, [isActive, intervalMs]);

    return isActive ? WAKE_MESSAGES[index] : WAKE_MESSAGES[0];
}
