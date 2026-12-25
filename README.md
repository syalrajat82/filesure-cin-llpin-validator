
# FileSure – CIN & LLPIN Validator

FileSure is a web-based tool designed to validate and decode Indian Corporate Identification Numbers (CIN) and Limited Liability Partnership Identification Numbers (LLPIN).

Users can enter multiple identification numbers at once and receive individual validation results with detailed information and error messages.

## Features

- Validate multiple CINs and LLPINs.
- Accept one identification number per line.
- Automatically identify CIN and LLPIN formats.
- Convert lowercase input to uppercase.
- Detect duplicate entries.
- Display detailed validation errors.
- Extract company listing status.
- Decode state and incorporation year.
- Identify company classification codes.
- Display validation summary.
- Responsive user interface.
- Securely escape user-provided HTML content.

## Technologies Used

- HTML5
- CSS3
- JavaScript

## CIN Format

A CIN contains 21 characters:

| Position | Description |
|---|---|
| 1 | Listing status (L/U) |
| 2–6 | Industry code |
| 7–8 | State code |
| 9–12 | Incorporation year |
| 13–15 | Company classification code |
| 16–21 | ROC registration number |

## LLPIN Format

An LLPIN contains three letters followed by four digits.

Example: `ABC1234` or `ABC-1234`

## How to Run Locally

1. Download or clone this repository.
2. Open the project folder in VS Code.
3. Open `index.html` in a browser.
4. Enter CINs or LLPINs, one per line.
5. Click the Check Numbers button.

## Validation Examples

**Example CIN:**
`L17110MH1973PLC019786`

**Example LLPIN:**
`ABC-1234`

## Important Limitation

FileSure performs structural format validation and decodes information contained in identification numbers.

It does not currently connect to the Ministry of Corporate Affairs (MCA) database to verify actual company registration or existence.

A correctly formatted number does not necessarily represent a registered company.

## Future Improvements

- Integration with official MCA data.
- More comprehensive validation rules.
- Export validation results.
- Improved reporting features.

## Project Status

Developed as a web-based CIN and LLPIN validation project.
