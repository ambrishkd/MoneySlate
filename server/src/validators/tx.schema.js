import { z } from "zod";

export const createTxSchema = z.object({
    type: z.enum(["expense", "income"]),
    amountMinor: z
        .number()
        .int("Amount must be in integer minor units (paise/cents)")
        .min(1, "Amount must be greater than zero"),
    title: z.string().trim().min(1, "Title is required").max(120),
    category: z
        .string()
        .trim()
        .toLowerCase()
        .regex(
            /^[a-z0-9_-]+$/,
            "Tag can only contain letters, numbers, - and _",
        )
        .max(32)
        .default("untagged"),
    occurredAt: z.coerce.date().optional(), // Defaults to Date.now() if omitted
});

export const updateTxSchema = z.object({
    type: z.enum(["expense", "income"]).optional(),
    amountMinor: z
        .number()
        .int("Amount must be in integer minor units (paise/cents/yen/won)")
        .min(1, "Amount must be greater than zero")
        .optional(),
    title: z
        .string()
        .trim()
        .min(1, "Title is required")
        .max(120)
        .optional(),
    category: z
        .string()
        .trim()
        .toLowerCase()
        .regex(
            /^[a-z0-9_-]+$/,
            "Tag can only contain letters, numbers, - and _",
        )
        .max(32)
        .optional(),
    occurredAt: z.coerce.date().optional(),
}).refine((data) => Object.keys(data).length > 0, {
    message: "At least one field is required to update a transaction",
});
