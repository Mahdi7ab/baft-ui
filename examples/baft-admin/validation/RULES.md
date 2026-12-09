# Iran validation desk: local rules

These checks are offline and accept Persian, Arabic-Indic and ASCII digits. They do not verify that an identifier was issued, is active, or belongs to anyone. Enter synthetic data only. No values are transmitted, persisted or echoed by this form.

| Field | Rule and authority |
| --- | --- |
| National ID | Structural demo rule only: exactly 10 digits; repeated-digit placeholders are rejected. No national-ID checksum or registry lookup. |
| Mobile / landline | Structural demo rules only: 10 national digits, starting with `9` for mobile (no area-code restriction for landline), with a dial prefix of `0`, `+98` or `0098`. Single horizontal spaces or hyphens between digit groups are accepted. See Iran's plan in the [ITU national numbering plans directory](https://www.itu.int/en/ITU-T/inr/Pages/nnp.aspx) for actual allocations, area codes, and exceptions; this demo does not check those or distinguish the service type of a number that matches the landline shape. |
| Postal code | Structural demo rule only: exactly 10 digits; does not check an address or a delivery point. |
| Card | 16 digits (demo rule); single horizontal spaces or hyphens between digit groups are accepted. Repeated-digit placeholders are rejected. Checksum is the alternating double-and-sum decimal check documented in H. P. Luhn's original [US patent 2,950,048](https://patents.google.com/patent/US2950048A/en). No issuer or BIN lookup. |
| IBAN (Sheba) | The demo expects `IR` followed by 24 digits, optionally grouped with single horizontal spaces; the prefix is case-insensitive. Check digits follow ISO 13616-1 (IBAN) and ISO/IEC 7064 MOD 97-10: move the first four characters to the end, convert letters to decimal (`A = 10`), and require remainder 1. This does not check the Iranian bank identifier or the underlying account. |
| Account | Structural host policy only: 6–20 digits by default. Supply `{minLength, maxLength}` as the optional third argument to `validateIran('account', raw, policy)` for another length policy. No generic Iranian account checksum is assumed. |

Amount uses Baft's exact, scale-zero IRR control (integer rials with no conversion). The calendar displays Jalali in either language and preserves the picker's civil `YYYY-MM-DD` model.

## Reactive Forms

`iranValidator(kind, {required, accountPolicy})` from `iran.validator.ts` is an Angular `ValidatorFn` that delegates nonblank strings to the pure rule. Blank is optional by default; `{required: true}` also rejects whitespace-only input with `{required: true}`. Nonblank failures report `{iranFormat: {kind}}`. Keep identifiers as strings so leading zeroes are preserved.

The desk demonstrates a required mobile number and an optional landline. The read-only account uses a native `readonly` input: it stays in form values and is still validated. The disabled example is disabled through `FormControl` and does not participate in validity or `form.value`; its value would be included in `getRawValue()`. Both examples are synthetic.
