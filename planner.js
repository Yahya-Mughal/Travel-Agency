// Business rule constants for Roll Number ending in R = 6
const ROLL_LAST_DIGIT = 6;
const DISCOUNT_RATE = (5 + ROLL_LAST_DIGIT) / 100; // 0.11 (11%)
const STUDENT_DISCOUNT_RATE = 0.15;                 // 15% student discount rule
const SERVICE_CHARGE = 100 + 20 * ROLL_LAST_DIGIT;   // PKR 220
const MAX_RULE_QTY = 2 + ROLL_LAST_DIGIT;            // 8

let selectedPlan = [];

function getMaxAllowedQty(tour) {
    return Math.min(tour.capacity, MAX_RULE_QTY);
}

function showFeedback(message, isError) {
    const feedbackEl = document.getElementById("planner-feedback");
    feedbackEl.textContent = message;
    feedbackEl.style.color = isError ? "#b91c1c" : "#15803d";
}

function getFilteredTours() {
    const rawSearch = document.getElementById("search-input").value;
    const searchTerm = rawSearch.trim().toLowerCase();
    const chosenCategory = document.getElementById("category-filter").value;

    return tours.filter(function (item) {
        const matchesName = item.name.toLowerCase().includes(searchTerm);
        const matchesCategory = chosenCategory === "ALL" || item.category === chosenCategory;
        return matchesName && matchesCategory;
    });
}

function renderCatalogue() {
    const container = document.getElementById("catalogue-container");
    container.textContent = "";

    const filtered = getFilteredTours();

    if (filtered.length === 0) {
        const emptyMsg = document.createElement("p");
        emptyMsg.classList.add("no-results");
        emptyMsg.textContent = "No matching tours found. Try another search term or reset filters.";
        container.appendChild(emptyMsg);
        return;
    }

    for (let i = 0; i < filtered.length; i++) {
        const tour = filtered[i];
        const maxQty = getMaxAllowedQty(tour);

        const card = document.createElement("article");
        card.classList.add("activity-card");

        const title = document.createElement("h3");
        title.textContent = tour.name;

        const badge = document.createElement("span");
        badge.classList.add("category-badge");
        badge.textContent = tour.category;

        const desc = document.createElement("p");
        desc.textContent = tour.description;

        const meta = document.createElement("p");
        meta.classList.add("meta-info");
        meta.textContent =
            "Fare: PKR " + tour.price.toFixed(2) +
            " | Seats: " + tour.capacity +
            " | Max/Plan: " + maxQty;

        const controls = document.createElement("div");
        controls.classList.add("card-actions");

        const qtyInput = document.createElement("input");
        qtyInput.type = "number";
        qtyInput.min = "1";
        qtyInput.max = String(maxQty);
        qtyInput.value = "1";
        qtyInput.id = "qty-" + tour.id;
        qtyInput.setAttribute("aria-label", "Quantity for " + tour.name);

        const addBtn = document.createElement("button");
        addBtn.type = "button";
        addBtn.textContent = "Add to Plan";
        addBtn.addEventListener("click", function () {
            addOrUpdateItem(tour.id, qtyInput.value);
        });

        controls.appendChild(qtyInput);
        controls.appendChild(addBtn);

        card.appendChild(title);
        card.appendChild(badge);
        card.appendChild(desc);
        card.appendChild(meta);
        card.appendChild(controls);

        container.appendChild(card);
    }
}

function addOrUpdateItem(tourId, rawQty) {
    try {
        const qty = Number(rawQty);
        if (!Number.isInteger(qty) || qty <= 0) {
            throw new Error("Quantity must be a whole number greater than 0.");
        }

        let tour = null;
        for (let i = 0; i < tours.length; i++) {
            if (tours[i].id === tourId) {
                tour = tours[i];
                break;
            }
        }

        if (!tour) {
            throw new Error("Selected tour could not be found.");
        }

        const maxAllowed = getMaxAllowedQty(tour);

        // Required while loop: search selectedPlan for existing tour ID
        let index = 0;
        let existingIndex = -1;
        while (index < selectedPlan.length) {
            if (selectedPlan[index].id === tourId) {
                existingIndex = index;
                break;
            }
            index++;
        }

        if (existingIndex !== -1) {
            const updatedQty = selectedPlan[existingIndex].qty + qty;
            if (updatedQty > maxAllowed) {
                throw new Error(
                    "Limit exceeded for " + tour.name + ". Maximum allowed is " + maxAllowed + "."
                );
            }
            selectedPlan[existingIndex].qty = updatedQty;
            showFeedback("Updated " + tour.name + " quantity to " + updatedQty + ".", false);
        } else {
            if (qty > maxAllowed) {
                throw new Error(
                    "Cannot add " + qty + " spots. Maximum allowed for " + tour.name + " is " + maxAllowed + "."
                );
            }
            selectedPlan.push({
                id: tour.id,
                name: tour.name,
                price: tour.price,
                qty: qty,
                maxAllowed: maxAllowed
            });
            showFeedback("Added " + tour.name + " (" + qty + ") to your plan.", false);
        }

        updateAllPlanViews();
    } catch (err) {
        showFeedback(err.message, true);
    }
}

function changePlanQuantity(index, rawNewQty) {
    try {
        const newQty = Number(rawNewQty);
        const item = selectedPlan[index];
        if (!Number.isInteger(newQty) || newQty < 1 || newQty > item.maxAllowed) {
            throw new Error("Enter a quantity between 1 and " + item.maxAllowed + " for " + item.name + ".");
        }
        item.qty = newQty;
        showFeedback("Updated quantity for " + item.name + ".", false);
        updateAllPlanViews();
    } catch (err) {
        showFeedback(err.message, true);
        renderPlanTable();
    }
}

function removePlanItem(index) {
    const removed = selectedPlan.splice(index, 1);
    if (removed.length > 0) {
        showFeedback("Removed " + removed[0].name + " from your plan.", false);
    }
    updateAllPlanViews();
}

function calculateQuotation(planItems, isStudent) {
    if (planItems.length === 0) {
        return {
            distinctCount: 0,
            subtotal: 0,
            discount: 0,
            serviceCharge: 0,
            total: 0
        };
    }

    let subtotal = 0;
    for (let i = 0; i < planItems.length; i++) {
        subtotal += planItems[i].price * planItems[i].qty;
    }

    let discount = 0;
    if (isStudent) {
        discount = subtotal * STUDENT_DISCOUNT_RATE;
    } else if (planItems.length >= 3) {
        discount = subtotal * DISCOUNT_RATE;
    }

    const serviceCharge = SERVICE_CHARGE;
    const total = subtotal - discount + serviceCharge;

    return {
        distinctCount: planItems.length,
        subtotal: subtotal,
        discount: discount,
        serviceCharge: serviceCharge,
        total: total
    };
}

function renderPlanTable() {
    const tbody = document.getElementById("plan-body");
    const emptyMsg = document.getElementById("empty-plan-msg");
    tbody.textContent = "";

    if (selectedPlan.length === 0) {
        emptyMsg.style.display = "block";
    } else {
        emptyMsg.style.display = "none";
    }

    for (let i = 0; i < selectedPlan.length; i++) {
        const item = selectedPlan[i];
        const row = document.createElement("tr");

        const nameCell = document.createElement("td");
        nameCell.textContent = item.name;

        const priceCell = document.createElement("td");
        priceCell.textContent = "PKR " + item.price.toFixed(2);

        const qtyCell = document.createElement("td");
        const qtyInput = document.createElement("input");
        qtyInput.type = "number";
        qtyInput.min = "1";
        qtyInput.max = String(item.maxAllowed);
        qtyInput.value = String(item.qty);
        qtyInput.addEventListener("change", function () {
            changePlanQuantity(i, qtyInput.value);
        });
        qtyCell.appendChild(qtyInput);

        const costCell = document.createElement("td");
        costCell.textContent = "PKR " + (item.price * item.qty).toFixed(2);

        const actionCell = document.createElement("td");
        const removeBtn = document.createElement("button");
        removeBtn.type = "button";
        removeBtn.classList.add("btn-danger");
        removeBtn.textContent = "Remove";
        removeBtn.addEventListener("click", function () {
            removePlanItem(i);
        });
        actionCell.appendChild(removeBtn);

        row.appendChild(nameCell);
        row.appendChild(priceCell);
        row.appendChild(qtyCell);
        row.appendChild(costCell);
        row.appendChild(actionCell);

        tbody.appendChild(row);
    }
}

function renderQuotation() {
    const isStudent = document.querySelector("#student-checkbox").checked;
    const quote = calculateQuotation(selectedPlan, isStudent);

    document.getElementById("quote-distinct").textContent = String(quote.distinctCount);
    document.getElementById("quote-subtotal").textContent = "PKR " + quote.subtotal.toFixed(2);
    document.getElementById("quote-discount").textContent = "PKR " + quote.discount.toFixed(2);
    document.getElementById("quote-service").textContent = "PKR " + quote.serviceCharge.toFixed(2);
    document.getElementById("quote-total").textContent = "PKR " + quote.total.toFixed(2);

    if (document.getElementById("budget-input").value.trim() !== "") {
        checkBudget();
    }
}

function updateAllPlanViews() {
    renderPlanTable();
    renderQuotation();
}

function checkBudget() {
    const rawBudget = document.getElementById("budget-input").value.trim();
    const resultEl = document.getElementById("budget-result");
    resultEl.classList.remove("budget-ok", "budget-exact", "budget-over", "budget-invalid");

    if (rawBudget === "") {
        resultEl.textContent = "Invalid budget: please enter a numeric amount (0 or higher).";
        resultEl.classList.add("budget-invalid");
        return;
    }

    const budget = Number(rawBudget);
    if (Number.isNaN(budget) || budget < 0) {
        resultEl.textContent = "Invalid budget: negative or non-numeric values are not allowed.";
        resultEl.classList.add("budget-invalid");
        return;
    }

    const isStudent = document.getElementById("student-checkbox").checked;
    const currentTotal = calculateQuotation(selectedPlan, isStudent).total;
    const difference = budget - currentTotal;

    if (difference > 0) {
        resultEl.textContent = "Within budget! Remaining balance: PKR " + difference.toFixed(2) + ".";
        resultEl.classList.add("budget-ok");
    } else if (difference === 0) {
        resultEl.textContent = "Exactly on budget! Remaining balance: PKR 0.00.";
        resultEl.classList.add("budget-exact");
    } else {
        resultEl.textContent =
            "Over budget by PKR " + Math.abs(difference).toFixed(2) + ". Adjust your selected tours.";
        resultEl.classList.add("budget-over");
    }
}

document.addEventListener("DOMContentLoaded", function () {
    renderCatalogue();
    updateAllPlanViews();

    document.getElementById("search-input").addEventListener("input", renderCatalogue);
    document.getElementById("category-filter").addEventListener("change", renderCatalogue);

    document.getElementById("reset-filters-btn").addEventListener("click", function () {
        document.getElementById("search-input").value = "";
        document.getElementById("category-filter").value = "ALL";
        renderCatalogue();
        showFeedback("Filters reset to show all tours.", false);
    });

    document.getElementById("student-checkbox").addEventListener("change", renderQuotation);
    document.getElementById("check-budget-btn").addEventListener("click", checkBudget);

    document.getElementById("clear-plan-btn").addEventListener("click", function () {
        if (selectedPlan.length === 0) {
            showFeedback("Your trip plan is already empty.", false);
            return;
        }
        const confirmed = confirm("Are you sure you want to clear all selected tours?");
        if (confirmed) {
            selectedPlan = [];
            updateAllPlanViews();
            showFeedback("Trip plan cleared.", false);
        }
    });
});