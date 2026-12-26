import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
    SUPPORTED_CURRENCIES,
    getCurrencyMeta,
    toMinorUnits,
    fromMinorUnits,
    formatMinorUnits,
} from "../src/utils/currency.js";

describe("Currency Metadata & Minor-Unit Conversion", () => {
    it("exports all 6 supported currencies including JPY and KRW", () => {
        const codes = SUPPORTED_CURRENCIES.map((c) => c.code);
        assert.deepEqual(codes, ["INR", "USD", "EUR", "GBP", "JPY", "KRW"]);
    });

    it("falls back to INR metadata for unknown currency codes", () => {
        const meta = getCurrencyMeta("UNKNOWN");
        assert.equal(meta.code, "INR");
        assert.equal(meta.decimals, 2);
    });

    it("converts 2-decimal currencies to and from integer minor units accurately", () => {
        assert.equal(toMinorUnits("450.50", "INR"), 45050);
        assert.equal(toMinorUnits(19.99, "USD"), 1999);
        assert.equal(fromMinorUnits(45050, "INR"), 450.5);
        assert.equal(fromMinorUnits(1999, "USD"), 19.99);
    });

    it("converts 0-decimal currencies (JPY, KRW) without multiplying by 100", () => {
        assert.equal(toMinorUnits("1200", "JPY"), 1200);
        assert.equal(toMinorUnits(15000, "KRW"), 15000);
        assert.equal(fromMinorUnits(1200, "JPY"), 1200);
        assert.equal(fromMinorUnits(15000, "KRW"), 15000);
    });

    it("returns 0 for negative or non-finite inputs", () => {
        assert.equal(toMinorUnits(-100, "INR"), 0);
        assert.equal(toMinorUnits("abc", "USD"), 0);
        assert.equal(toMinorUnits(NaN, "JPY"), 0);
    });

    it("formats 2-decimal and 0-decimal currencies with correct precision", () => {
        assert.equal(formatMinorUnits(45050, "INR"), "₹450.50");
        assert.equal(formatMinorUnits(1234, "USD"), "$12.34");

        // ja-JP ICU may emit halfwidth ¥ (U+00A5) or fullwidth ￥ (U+FFE5)
        const jpy = formatMinorUnits(1200, "JPY");
        assert.match(jpy, /^[¥￥]1,200$/);

        const krw = formatMinorUnits(15000, "KRW");
        assert.equal(krw, "₩15,000");
    });
});
