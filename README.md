# Horizon Trails Travel Agency — Interactive Trip Planner & Booking Portal

## Project Overview & Architecture

This web application is an interactive trip planner, budget checker, and booking request portal built for a travel agency. It demonstrates how **HTML**, **CSS**, **JavaScript**, and the **Document Object Model (DOM)** work together on the client side without requiring a backend server or database. Semantic HTML5 provides structure across three linked pages (`index.html`, `planner.html`, and `registration.html`), using accessible headings, tables, fieldsets, and labels. A shared stylesheet (`style.css`) provides a consistent, responsive layout using CSS Grid, Flexbox, and visual status classes. JavaScript handles filtering, plan building, fare quotations, budget checks, and form validation by reading inputs and updating DOM nodes via `getElementById()`, `querySelector()`, `createElement()`, `.textContent`, and `.classList`.

JavaScript is integrated using all three placement approaches specified in the assignment:
1. **Inline JavaScript**: Used once on `index.html` through an `onclick` attribute on the welcome button to trigger an `alert()` message.
2. **Embedded JavaScript**: Placed inside a `<script>` element at the end of `index.html` to compute and display the total tour count, lowest fare, and highest fare from `data.js`.
3. **External JavaScript**: Organized into `data.js` (shared array of nine tour objects), `planner.js` (search/filter, plan management, quotation calculation, and budget checking), `registration.js` (booking form validation and reset handling), and `loop-practice.js` (standalone `do...while` console demonstration).

## Data Structure & Core Functions

Tour records are stored in `data.js` inside a single `tours` array of objects, each containing `id`, `name`, `category`, `price`, `capacity`, and `description`. Selected items in `planner.js` are stored in a `selectedPlan` array of objects tracking `id`, `name`, `price`, `qty`, and `maxAllowed`.

Important functions include `getFilteredTours()`, `addOrUpdateItem()`, `calculateQuotation()`, `checkBudget()`, and `validateAndSubmit()`. For example, `calculateQuotation(planItems, isStudent)` takes the selected array and student flag as parameters, computes `subtotal` inside a local function variable so temporary totals do not leak globally, and returns an object with `distinctCount`, `subtotal`, `discount`, `serviceCharge`, and `total`.

## Numeric Conversion, Custom Business Rule & Limitation

Values read from `.value` start as strings, so converting with `Number()`—combined with an explicit blank check (`rawBudget === ""`) and `try...catch` error handling—prevents accidental string concatenation and separates blank input from a valid numeric `0`.

For roll number ending in `6`, the standard rules set an 11% discount for three or more distinct tours, a PKR 220 service charge once per non-empty plan, and a per-tour cap of $\min(\text{capacity}, 8)$. In addition, the application implements a custom **Student Discount** rule: checking the student option grants a 15% discount on the trip subtotal.

One limitation is that selected plan items remain in memory only, so refreshing `planner.html` or switching to `registration.html` resets the plan.

---

## Assistance Declaration

I wrote the initial design note, tour data, pseudocode, and manual calculations independently. During development, I used official documentation and AI assistance (Gemini) to organize the modular JavaScript functions, review edge cases such as blank versus zero budget inputs, and format documentation. I reviewed, tested, and verified every file so I can explain and modify the code during my demonstration.