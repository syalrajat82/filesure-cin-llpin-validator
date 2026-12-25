
"use strict";

// ==========================================
// FILESURE - CIN & LLPIN VALIDATOR
// ==========================================

// Get HTML elements
const cinInput = document.getElementById("cinInput");
const checkBtn = document.getElementById("checkBtn");
const clearBtn = document.getElementById("clearBtn");
const results = document.getElementById("results");
const inputCount = document.getElementById("inputCount");

// Maximum entries allowed per check
const MAX_ENTRIES = 500;
const MAX_INPUT_LENGTH = 100000;

// ==========================================
// INDIAN STATE AND UT CODES
// ==========================================

const states = {
    AN: "Andaman and Nicobar Islands",
    AP: "Andhra Pradesh",
    AR: "Arunachal Pradesh",
    AS: "Assam",
    BR: "Bihar",
    CH: "Chandigarh",
    CG: "Chhattisgarh",
    DD: "Daman and Diu (legacy code)",
    DL: "Delhi",
    DN: "Dadra and Nagar Haveli (legacy code)",
    GA: "Goa",
    GJ: "Gujarat",
    HP: "Himachal Pradesh",
    HR: "Haryana",
    JH: "Jharkhand",
    JK: "Jammu and Kashmir",
    KA: "Karnataka",
    KL: "Kerala",
    LA: "Ladakh",
    LD: "Lakshadweep",
    MH: "Maharashtra",
    ML: "Meghalaya",
    MN: "Manipur",
    MP: "Madhya Pradesh",
    MZ: "Mizoram",
    NL: "Nagaland",
    OD: "Odisha",
    OR: "Odisha (legacy code)",
    PB: "Punjab",
    PY: "Puducherry",
    RJ: "Rajasthan",
    SK: "Sikkim",
    TN: "Tamil Nadu",
    TR: "Tripura",
    TS: "Telangana",
    UK: "Uttarakhand",
    UP: "Uttar Pradesh",
    WB: "West Bengal"
};

// ==========================================
// CIN OWNERSHIP CODES
// ==========================================

const companyTypes = {
    GOI: "Union Government Company",
    SGC: "State Government Company",
    PLC: "Public Limited Indian Non-Government Company",
    PTC: "Private Limited Indian Non-Government Company",
    FLC: "Public Limited Foreign Company",
    FTC: "Private Limited Foreign Company",
    ULL: "Unlimited Liability Public Company",
    ULT: "Unlimited Liability Private Company",
    GAP: "Guarantee and Association Public Company",
    GAT: "Guarantee and Association Private Company",
    NPL: "Section 25 / Not-for-Profit Company"
};

// ==========================================
// CIN VALIDATION
// ==========================================

function validateCIN(number) {

    // CIN must contain exactly 21 characters
    if (number.length !== 21) {
        return {
            valid: false,
            number,
            error: `CIN must contain exactly 21 characters. Found ${number.length}.`
        };
    }

    // First character: listing status
    if (number[0] !== "L" && number[0] !== "U") {
        return {
            valid: false,
            number,
            error: "CIN must start with L (Listed) or U (Unlisted)."
        };
    }

    // Characters 2-6: Industry code
    const industryCode = number.substring(1, 6);

    if (!/^\d{5}$/.test(industryCode)) {
        return {
            valid: false,
            number,
            error: "Characters 2-6 must contain a five-digit industry code."
        };
    }

    // Characters 7-8: State code
    const stateCode = number.substring(6, 8);

    if (!states[stateCode]) {
        return {
            valid: false,
            number,
            error: `Unknown state or union territory code: ${stateCode}.`
        };
    }

    // Characters 9-12: Incorporation year
    const year = number.substring(8, 12);
    const currentYear = new Date().getFullYear();

    if (!/^\d{4}$/.test(year)) {
        return {
            valid: false,
            number,
            error: "Characters 9-12 must contain a four-digit incorporation year."
        };
    }

    if (Number(year) < 1850 || Number(year) > currentYear) {
        return {
            valid: false,
            number,
            error: `Incorporation year must be between 1850 and ${currentYear}.`
        };
    }

    // Characters 13-15: Ownership code
    const companyCode = number.substring(12, 15);

    if (!companyTypes[companyCode]) {
        return {
            valid: false,
            number,
            error: `Unrecognized ownership code: ${companyCode}.`
        };
    }

    // Characters 16-21: ROC registration number
    const registrationNumber = number.substring(15, 21);

    if (!/^\d{6}$/.test(registrationNumber)) {
        return {
            valid: false,
            number,
            error: "Last six characters must contain the ROC registration number in digits."
        };
    }

    // Return decoded CIN information
    return {
        valid: true,
        entity: "Company",
        number,
        listing: number[0] === "L" ? "Listed" : "Unlisted",
        industryCode,
        state: states[stateCode],
        stateCode,
        year,
        companyCode,
        type: companyTypes[companyCode],
        registrationNumber
    };
}

// ==========================================
// LLPIN VALIDATION
// ==========================================

function validateLLPIN(number) {

    // Standard format: AAA1234 or AAA-1234
    const pattern = /^[A-Z]{3}-?\d{4}$/;

    if (!pattern.test(number)) {

        if (/^[A-Z]{1,3}-?\d{0,4}$/.test(number)) {
            return {
                valid: false,
                number,
                error: "LLPIN requires exactly three letters followed by four digits."
            };
        }

        return null;
    }

    return {
        valid: true,
        entity: "LLP",
        number,
        listing: "Not applicable",
        state: "Not encoded in LLPIN",
        year: "Not encoded in LLPIN",
        type: "Limited Liability Partnership"
    };
}

// ==========================================
// MAIN VALIDATION FUNCTION
// ==========================================

function validateNumber(value) {

    const number = value.trim().toUpperCase();

    if (!number) {
        return {
            valid: false,
            number: "",
            error: "Please enter a CIN or LLPIN."
        };
    }

    // Identify valid LLPIN or partial LLPIN
    const llpResult = validateLLPIN(number);

    if (llpResult !== null) {
        return llpResult;
    }

    // Identify CIN candidates
    if (/^[LU]/.test(number)) {
        return validateCIN(number);
    }

    // Identify malformed LLPIN-like entries
    if (/^[A-Z]{3,4}/.test(number)) {
        return {
            valid: false,
            number,
            error: "Invalid LLPIN format. Expected exactly three letters followed by four digits."
        };
    }

    // Identify 21-character entries that do not start with L or U
    if (number.length === 21) {
        return {
            valid: false,
            number,
            error: "CIN must start with L (Listed) or U (Unlisted)."
        };
    }

    return {
        valid: false,
        number,
        error: "Unrecognized format. Enter a 21-character CIN or a 7-character LLPIN."
    };
}

// ==========================================
// HTML SECURITY
// ==========================================

function escapeHTML(value) {

    return String(value).replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[character]);

}

// ==========================================
// DISPLAY RESULTS
// ==========================================

function displayResult(item, index, isDuplicate = false) {

    if (!item.valid) {

        return `
            <div class="result-card invalid">
                <h3>✕ Invalid Number</h3>

                <p><strong>Entry ${index + 1}:</strong>
                ${escapeHTML(item.number || "Empty entry")}</p>

                <p><strong>Reason:</strong>
                ${escapeHTML(item.error)}</p>
            </div>
        `;
    }

    return `
        <div class="result-card valid">

            <h3>✓ Valid ${escapeHTML(item.entity)}</h3>

            <p><strong>Number:</strong>
            ${escapeHTML(item.number)}</p>

            <p><strong>Listing:</strong>
            ${escapeHTML(item.listing)}</p>

            <p><strong>State:</strong>
            ${escapeHTML(item.state)}</p>

            <p><strong>Year:</strong>
            ${escapeHTML(item.year)}</p>

            <p><strong>Type:</strong>
            ${escapeHTML(item.type)}</p>

            ${item.industryCode ? `
                <p><strong>Industry Code:</strong>
                ${escapeHTML(item.industryCode)}</p>
            ` : ""}

            ${item.registrationNumber ? `
                <p><strong>ROC Registration Number:</strong>
                ${escapeHTML(item.registrationNumber)}</p>
            ` : ""}

            ${isDuplicate ? `
                <p><strong>Note:</strong> Duplicate entry.</p>
            ` : ""}

            <p class="verification-note">
                Format validated only. MCA registration not verified.
            </p>

        </div>
    `;
}

// ==========================================
// UPDATE INPUT COUNTER
// ==========================================

function updateInputCount() {

    const entries = cinInput.value
        .split(/\r?\n/)
        .filter(item => item.trim() !== "");

    inputCount.textContent =
        `${entries.length} ${entries.length === 1 ? "entry" : "entries"}`;
}

cinInput.addEventListener("input", updateInputCount);

// ==========================================
// CHECK BUTTON
// ==========================================

checkBtn.addEventListener("click", () => {

    results.innerHTML = "";

    const rawInput = cinInput.value;

    // Empty input
    if (!rawInput.trim()) {

        results.innerHTML = `
            <p class="error-message">
                Please enter at least one CIN or LLPIN.
            </p>
        `;

        return;
    }

    // Prevent extremely large input
    if (rawInput.length > MAX_INPUT_LENGTH) {

        results.innerHTML = `
            <p class="error-message">
                Input is too large. Please reduce the input size.
            </p>
        `;

        return;
    }

    // Split entries by line
    const entries = rawInput
        .split(/\r?\n/)
        .map(item => item.trim())
        .filter(item => item !== "");

    // Maximum entries check
    if (entries.length > MAX_ENTRIES) {

        results.innerHTML = `
            <p class="error-message">
                Maximum ${MAX_ENTRIES} entries allowed per check.
                You entered ${entries.length}.
            </p>
        `;

        return;
    }

    const seen = new Set();

    let validCount = 0;
    let invalidCount = 0;
    let duplicateCount = 0;

    const resultHTML = entries.map((entry, index) => {

        const normalized = entry.toUpperCase();

        const isDuplicate = seen.has(normalized);

        seen.add(normalized);

        const result = validateNumber(entry);

        if (result.valid) {
            validCount++;
        } else {
            invalidCount++;
        }

        if (isDuplicate) {
            duplicateCount++;
        }

        return displayResult(result, index, isDuplicate);

    }).join("");

    // Summary
    results.innerHTML = `
        <div class="result-summary">

            <h2>Validation Summary</h2>

            <p>Total entries: <strong>${entries.length}</strong></p>

            <p>Valid formats: <strong>${validCount}</strong></p>

            <p>Invalid formats: <strong>${invalidCount}</strong></p>

            <p>Duplicates: <strong>${duplicateCount}</strong></p>

        </div>

        ${resultHTML}
    `;

});

// ==========================================
// CLEAR BUTTON
// ==========================================

clearBtn.addEventListener("click", () => {

    cinInput.value = "";

    results.innerHTML = "";

    updateInputCount();

    cinInput.focus();

});

// ==========================================
// INITIALIZE
// ==========================================

updateInputCount();
