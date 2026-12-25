# FileSure – CIN and LLPIN Validation Summary

**Document type:** Sanitized technical summary

## CIN structure

A Corporate Identification Number (CIN) has 21 characters. The application interprets the fields as follows:

| Position | Meaning |
|---|---|
| 1 | Listing indicator (`L` or `U`) |
| 2–6 | Industry code |
| 7–8 | State or jurisdiction code |
| 9–12 | Incorporation year |
| 13–15 | Company classification code |
| 16–21 | ROC registration number |

The validator checks the length and expected character patterns, then decodes recognized fields using the application's mappings.

## LLPIN structure

The application accepts three alphabetic characters followed by four digits. It accepts the hyphenated presentation as well, for example `ABC-1234`.

The LLPIN format does not encode the state or incorporation year in the same way as a CIN, so the application reports those fields as not encoded.

## Input handling

- Multiple entries can be submitted together, one per line.
- Lowercase input is normalized to uppercase.
- Duplicate entries are identified.
- Invalid entries receive an explanatory message.
- User-provided text is escaped before being displayed in the page.

## Validation boundary

These checks are structural. They do not confirm that a number exists in MCA records or that an entity is currently registered.

---

*This is a sanitized project summary, not an original AI conversation transcript.*
