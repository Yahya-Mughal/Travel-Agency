# Pre-Coding Design Note & DOM Tree — Travel Agency ($R = 6$)

## 1. Page Sketches (Wireframe Summary)
* **Page 1 (`index.html` — Home)**: Header + navigation links (`Home`, `Trip Planner`, `Booking Request`); welcome section with inline `alert()` button; 3-box summary strip (`Available Tours`, `Lowest Fare`, `Highest Fare`) populated by embedded JS from `data.js`; JavaScript requirement notice with contact details.
* **Page 2 (`planner.html` — Trip Planner)**: Header + navigation; search box, category dropdown, and `Reset Filters` button above a responsive card grid; `Your Selected Trip Plan` table with `Clear Plan` button, student discount checkbox, `Quotation Summary` box, and `Budget Checker`.
* **Page 3 (`registration.html` — Booking Request)**: Header + navigation; form grouped into `Traveller Details` and `Trip Preferences` fieldsets (name, email, age, departure date, category dropdown, travel style radios, add-on checkboxes, 200-char comments with live counter), `Submit` and `Reset` buttons, and a hidden confirmation summary box.

## 2. Record Structure (`data.js`)
Each item in `tours` is an object with:
* `id` (string, e.g., `"TRV-101"`)
* `name` (string)
* `category` (string: `"Northern Areas of Pakistan"`, `"Inner City"`, or `"City to City"`)
* `price` (number in PKR)
* `capacity` (number)
* `description` (string)

## 3. Pseudocode

### Adding or Updating a Tour (`addOrUpdateItem`)
```text
FUNCTION addOrUpdateItem(tourId, rawQty):
  TRY:
    qty = Number(rawQty)
    IF qty is not an integer OR qty <= 0:
      THROW error ("Quantity must be a positive whole number")
    FIND tour matching tourId in tours
    IF not found:
      THROW error ("Tour not found")
    maxAllowed = Math.min(tour.capacity, 8)
    Use WHILE loop to check if tourId already exists in selectedPlan
    IF found at existingIndex:
      newQty = selectedPlan[existingIndex].qty + qty
      IF newQty > maxAllowed:
        THROW error ("Exceeds maximum allowed quantity")
      selectedPlan[existingIndex].qty = newQty
    ELSE:
      IF qty > maxAllowed:
        THROW error ("Exceeds maximum allowed quantity")
      PUSH { id, name, price, qty, maxAllowed } to selectedPlan
    Update plan table and quotation display
  CATCH err:
    Display error message in UI
```

### Calculating Quotation (`calculateQuotation`)
```text
FUNCTION calculateQuotation(planItems, isStudent):
  IF planItems.length === 0:
    RETURN { distinctCount: 0, subtotal: 0, discount: 0, serviceCharge: 0, total: 0 }
  subtotal = 0
  FOR each item in planItems:
    subtotal = subtotal + (item.price * item.qty)
  IF isStudent is true:
    discount = subtotal * 0.15
  ELSE IF planItems.length >= 3:
    discount = subtotal * 0.11
  ELSE:
    discount = 0
  serviceCharge = 220
  total = subtotal - discount + serviceCharge
  RETURN { distinctCount: planItems.length, subtotal, discount, serviceCharge, total }
```

## 4. Custom Business Rule & Justification
* **Rule**: **Student Discount (15% off subtotal)** when the student checkbox is checked on a non-empty trip plan.
* **Justification**: University students frequently book inner-city or northern trips on tight budgets; a 15% student discount is realistic for a travel agency and provides a clear conditional branch to demonstrate.

## 5. Sample DOM Tree (`#quotation-box` on `planner.html`)
* **Parent**: `<section id="quotation-box">`
* **Children**: `<h3>`, `<p id="quote-distinct">`, `<p id="quote-subtotal">`, `<p id="quote-discount">`, `<p id="quote-service">`, `<p id="quote-total">`
* **Two Siblings**: `<p id="quote-subtotal">` and `<p id="quote-discount">`
* **Text Node**: `"Quotation Summary"` inside `<h3>`