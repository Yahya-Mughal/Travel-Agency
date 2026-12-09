# Testing Evidence & Verification Report — Travel Agency

## 1. Functional Test Cases (14 Cases)

| Test # | Scenario / Input / Action | Expected Result | Actual Result | Pass/Fail |
| :--- | :--- | :--- | :--- | :--- |
| **1** | **Empty Plan**: Open `planner.html` with no tours added. | Distinct tours = `0`; Subtotal, Discount, Service Charge, and Final Total all show `PKR 0.00`. | All monetary fields showed `PKR 0.00` and distinct count was `0`. | **Pass** |
| **2** | **Add New Tour**: Add `TRV-107` (Lahore to Islamabad Express Shuttle, PKR 3500) with quantity `2`. | Tour appears in plan table (`PKR 7000.00`); Subtotal `PKR 7000.00`, Discount `PKR 0.00`, Service `PKR 220.00`, Total `PKR 7220.00`. | Plan table displayed 1 row; Final Total calculated as `PKR 7220.00`. | **Pass** |
| **3** | **Add Existing Tour Again**: Add `TRV-107` again with quantity `2`. | No duplicate row created; existing `TRV-107` quantity updates to `4` (`PKR 14000.00`). | Single `TRV-107` row updated to quantity `4` and cost `PKR 14000.00`. | **Pass** |
| **4** | **Quantity at Permitted Maximum**: Add `TRV-102` (capacity `6`, rule cap `8` $\rightarrow$ max `6`) with quantity `6`. | Accepted; tour added with quantity `6` (`6 × 22000 = PKR 132000.00`). | Accepted and added with quantity `6`. | **Pass** |
| **5** | **Quantity Above Maximum**: Try adding `2` more of `TRV-102` (already at `6`, max `6`) or `9` of `TRV-101` (max `8`). | Rejected via `try...catch`; error message displayed; plan quantity unchanged. | Error message displayed (`Limit exceeded...`); quantity stayed unchanged. | **Pass** |
| **6** | **Discount with 2 vs. 3 Distinct Tours**: Add 2 distinct tours (`TRV-104` qty 1, `TRV-106` qty 1), then add a 3rd (`TRV-107` qty 1). | At 2 tours: Discount is `PKR 0.00`. At 3 tours (subtotal `7700.00`): 11% discount (`PKR 847.00`) applies. | Discount was `PKR 0.00` for 2 tours and `PKR 847.00` once the 3rd tour was added. | **Pass** |
| **7** | **Remove Tour Below Discount Threshold**: Remove `TRV-107` from the 3-tour plan above. | Distinct count drops to `2`; discount resets to `PKR 0.00`; total updates to `4200 + 220 = PKR 4420.00`. | Row removed; discount reset to `PKR 0.00`; total updated to `PKR 4420.00`. | **Pass** |
| **8** | **Custom Rule (Student Discount)**: Check "Apply Student Discount (15% off subtotal)" on a non-empty plan (`Subtotal PKR 21700.00`). | Discount is 15% of subtotal (`PKR 3255.00`); Service Charge is `PKR 220.00`; Final Total is `PKR 18665.00`. | Discount displayed `PKR 3255.00` and Final Total displayed `PKR 18665.00`. | **Pass** |
| **9** | **Search with Mixed Case & Spaces**: Enter `"   hUnZa   "` in the search input. | Trims spaces and ignores case; shows `Hunza & Passu Valley Explorer`. | Only `Hunza & Passu Valley Explorer` displayed in catalogue. | **Pass** |
| **10** | **Combined Filter & No Matches**: Select `City to City` with search text `"Hunza"`, then click `Reset Filters`. | Shows helpful no-match message; `Reset Filters` restores all 9 tours. | No-match message shown; `Reset Filters` restored all 9 tours. | **Pass** |
| **11** | **Budget Equal to Final Total**: With Final Total `PKR 7220.00`, enter `7220` and click `Check Budget`. | Displays `"Exactly on budget! Remaining balance: PKR 0.00."` with `.budget-exact` class. | Exact message and `.budget-exact` styling appeared. | **Pass** |
| **12** | **Blank, Zero, and Negative Budgets**: Test `""` (blank), `0`, and `-100`. | Blank and `-100` show invalid message (`.budget-invalid`). `0` is accepted as a valid numeric budget. | Blank and `-100` marked invalid; `0` evaluated cleanly as a numeric budget. | **Pass** |
| **13** | **Clear Plan Confirmation**: Click `Clear Plan`, click `Cancel`, then click `Clear Plan` and click `OK`. | `Cancel` keeps selected tours; `OK` clears `selectedPlan` and resets totals to `PKR 0.00`. | `Cancel` preserved plan; `OK` cleared table and reset totals to `0.00`. | **Pass** |
| **14** | **Invalid & Valid Form Submission + Reset**: Submit `registration.html` with spaces-only name (`"   "`), age `70`, past date (`2024-05-01`), and no checkbox; then enter valid values, submit, and click `Reset Form`. | Invalid submit blocked without reload with inline errors; valid submit shows confirmation summary; `Reset Form` clears errors, summary, and counter (`0 / 200`). | Inline errors shown on invalid submit; summary shown on valid submit; `Reset Form` cleared all fields and messages. | **Pass** |

---

## 2. Manual Quotation Calculations vs. Program Output

### Calculation A: Non-Student with 3 Distinct Tours (11% Discount Applies)
* **Selected Tours**:
  * `TRV-104` (Walled City & Badshahi Heritage Tour): $1 \times \text{PKR } 2400.00 = \text{PKR } 2400.00$
  * `TRV-106` (Margalla Ridge & Trail Walk): $2 \times \text{PKR } 1800.00 = \text{PKR } 3600.00$
  * `TRV-107` (Lahore to Islamabad Express Shuttle): $1 \times \text{PKR } 3500.00 = \text{PKR } 3500.00$
* **Manual Calculation**:
  1. $\text{Subtotal} = 2400 + 3600 + 3500 = \text{PKR } 9500.00$
  2. $\text{Discount (3 distinct tours} \ge 3 \rightarrow 11\%\text{)} = 9500 \times 0.11 = \text{PKR } 1045.00$
  3. $\text{Service Charge (non-empty plan, } 100 + 20 \times 6\text{)} = \text{PKR } 220.00$
  4. $\text{Final Total} = 9500.00 - 1045.00 + 220.00 = \text{PKR } 8675.00$
* **Program Output**: Subtotal `PKR 9500.00`, Discount `PKR 1045.00`, Service Charge `PKR 220.00`, Final Total `PKR 8675.00` (**Exact Match**).

### Calculation B: Student Booking with 2 Distinct Tours (15% Student Discount Applies)
* **Selected Tours**:
  * `TRV-101` (Hunza & Passu Valley Explorer): $1 \times \text{PKR } 18500.00 = \text{PKR } 18500.00$
  * `TRV-105` (Lahore Food Street Tasting Trail): $1 \times \text{PKR } 3200.00 = \text{PKR } 3200.00$
* **Manual Calculation**:
  1. $\text{Subtotal} = 18500 + 3200 = \text{PKR } 21700.00$
  2. $\text{Student Discount (15\%)} = 21700 \times 0.15 = \text{PKR } 3255.00$
  3. $\text{Service Charge} = \text{PKR } 220.00$
  4. $\text{Final Total} = 21700.00 - 3255.00 + 220.00 = \text{PKR } 18665.00$
* **Program Output**: Subtotal `PKR 21700.00`, Discount `PKR 3255.00`, Service Charge `PKR 220.00`, Final Total `PKR 18665.00` (**Exact Match**).

---

## 3. Cross-Browser, Responsive, Console & HTML Validation Checks

* **Browser Compatibility**: Tested in **Google Chrome** and **Microsoft Edge**. Both rendered the layout, date inputs, and JavaScript calculations identically with no discrepancies.
* **Narrow-Screen Usability**: Checked at `360px` width in DevTools; navigation wraps cleanly, tour cards stack into one column, and the plan table scrolls horizontally inside `.table-wrapper`.
* **Console Check**: Inspected browser console across all three HTML pages and `loop-practice.js`; zero uncaught runtime errors appeared.
* **W3C HTML Validation**: Validated `index.html`, `planner.html`, and `registration.html` via the W3C HTML Validator with zero structural errors. *(Include validation screenshots with submission.)*