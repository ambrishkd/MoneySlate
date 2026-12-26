import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
    parseQuickEntry,
    getActiveHashtagQuery,
} from "../src/utils/parseQuickEntry.js";

describe("parseQuickEntry — Amounts, Currencies & Tags", () => {
    it("parses an INR expense with sign, decimals, title, tag, date, and 24h time", () => {
        const res = parseQuickEntry(
            "-450.50 Blue Tokai Coffee #dining @2026-12-04 14:30",
            { currencyCode: "INR" },
        );

        assert.equal(res.isValid, true);
        assert.equal(res.type, "expense");
        assert.equal(res.amountMinor, 45050);
        assert.equal(res.title, "Blue Tokai Coffee");
        assert.equal(res.category, "dining");
        assert.equal(res.previewDateStr, "2026-12-04");
        assert.equal(res.previewTimeStr, "14:30");
    });

    it("parses an income entry with + prefix and 12h meridiem time", () => {
        const res = parseQuickEntry(
            "+85000 Monthly Salary #salary @2026-12-01 9:15pm",
            { currencyCode: "INR" },
        );

        assert.equal(res.isValid, true);
        assert.equal(res.type, "income");
        assert.equal(res.amountMinor, 8500000);
        assert.equal(res.title, "Monthly Salary");
        assert.equal(res.category, "salary");
        assert.equal(res.previewTimeStr, "21:15");
    });

    it("scales zero-decimal currencies (JPY, KRW) by 1x instead of 100x", () => {
        const jpy = parseQuickEntry("-1200 Ramen #dining", {
            currencyCode: "JPY",
        });
        const krw = parseQuickEntry("-15000 Bibimbap #dining", {
            currencyCode: "KRW",
        });

        assert.equal(jpy.isValid, true);
        assert.equal(jpy.amountMinor, 1200);
        assert.equal(krw.isValid, true);
        assert.equal(krw.amountMinor, 15000);
    });

    it("uses fallback defaults when sign, category, or title are omitted", () => {
        const res = parseQuickEntry("250", {
            type: "income",
            category: "freelance",
            time: "08:05",
            currencyCode: "USD",
        });

        assert.equal(res.isValid, true);
        assert.equal(res.type, "income");
        assert.equal(res.amountMinor, 25000);
        assert.equal(res.title, "Inflow Entry");
        assert.equal(res.category, "freelance");
        assert.equal(res.previewTimeStr, "08:05");
    });

    it("marks empty or amount-less input as invalid", () => {
        assert.equal(parseQuickEntry("").isValid, false);
        assert.equal(parseQuickEntry("Just a note #dining").isValid, false);
    });
});

describe("getActiveHashtagQuery — Autocomplete Detection", () => {
    it("extracts active trailing #tag query", () => {
        assert.equal(getActiveHashtagQuery("-450 Coffee #din"), "din");
        assert.equal(getActiveHashtagQuery("#"), "");
        assert.equal(getActiveHashtagQuery("-450 Coffee #dining "), null);
        assert.equal(getActiveHashtagQuery("-450 Coffee"), null);
    });
});
