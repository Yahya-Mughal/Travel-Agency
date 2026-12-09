# Development Log — Travel Agency Website

## 1. Development Stages

* **Stage 1: Tour Dataset & Home Page (`data.js`, `index.html`, `style.css`)**
  * Created 9 original tour records across `Northern Areas of Pakistan`, `Inner City`, and `City to City` in `data.js`.
  * Built `style.css` and `index.html` with page navigation, the inline `onclick="alert(...)"` greeting, the JS availability notice, and embedded summary logic showing total tours, lowest fare (`PKR 1800.00`), and highest fare (`PKR 22000.00`).
* **Stage 2: Interactive Trip Planner, Quotation & Budget Check (`planner.html`, `planner.js`)**
  * Built dynamic tour cards with combined search and category filtering plus `Reset Filters`.
  * Implemented `addOrUpdateItem()` using a `while` loop to avoid duplicate rows and `Math.min(tour.capacity, 8)` for max quantity.
  * Added `calculateQuotation()` for $R = 6$ (11% discount for $\ge 3$ distinct tours, PKR 220 service charge, and 15% student discount rule), budget checking, and `confirm()` plan clearing.
* **Stage 3: Booking Request Form & Loop Practice (`registration.html`, `registration.js`, `loop-practice.js`)**
  * Created the accessible booking form with fieldsets, legends, radio buttons, checkboxes, and a live 200-character counter.
  * Added validation in `registration.js` (including past-date checking via `Date` and `reset` cleanup) and created `loop-practice.js` for the guarded `do...while` console demonstration.

---

## 2. Actual Bugs Encountered & Resolved

### Bug 1: Past Date Comparison Off by Timezone/Hours
* **Symptom**: Selecting today's date in `#pref-date` occasionally triggered `"Preferred departure date cannot be earlier than today."`
* **Cause**: Comparing a `new Date(year, month, day)` object directly against `new Date()` (which includes current hours, minutes, and seconds) made `chosen < now` true earlier in the day.
* **Correction**: Normalized both dates to local midnight (`new Date(now.getFullYear(), now.getMonth(), now.getDate())`) inside `isPastDate()`.
* **Test**: Tested today's date, yesterday's date, and a future date; today and future dates pass while past dates are rejected.

### Bug 2: Blank Budget Evaluated as Zero (`0`)
* **Symptom**: Leaving `#budget-input` empty and clicking `Check Budget` treated the blank input as `0` instead of invalid.
* **Cause**: `Number("")` evaluates to `0` in JavaScript.
* **Correction**: Checked `if (rawBudget === "")` before calling `Number(rawBudget)`.
* **Test**: Tested empty string `""`, `"0"`, and `"-50"`; empty and negative values show invalid status while `"0"` is accepted as numeric zero.

---

## 3. Design Decision Changed During Development

* **Initial Decision**: Allow the 15% student discount and the 11% multi-tour discount to add together.
* **Change Made**: Used `if (isStudent) { ... } else if (planItems.length >= 3) { ... }` so only one discount rule applies at a time.
* **Reason**: Keeping the branches mutually exclusive makes the quotation easier for users to read and much easier for me to trace and explain during the individual demonstration.