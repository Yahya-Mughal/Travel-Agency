function clearValidationMessages() {
    const errorIds = [
        "err-name",
        "err-email",
        "err-age",
        "err-date",
        "err-category",
        "err-style",
        "err-addons",
        "err-comments"
    ];
    for (let i = 0; i < errorIds.length; i++) {
        document.getElementById(errorIds[i]).textContent = "";
    }
}

function isPastDate(dateString) {
    const parts = dateString.split("-");
    const chosen = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    return chosen < today;
}

function updateCharCounter() {
    const commentsEl = document.getElementById("comments");
    const counterEl = document.getElementById("char-count");
    counterEl.textContent = commentsEl.value.length + " / 200 characters";
}

function validateAndSubmit(event) {
    event.preventDefault();
    clearValidationMessages();

    const summaryBox = document.getElementById("submission-summary");
    summaryBox.classList.add("hidden");
    summaryBox.textContent = "";

    let isValid = true;

    const fullName = document.getElementById("full-name").value.trim();
    if (fullName === "") {
        document.getElementById("err-name").textContent = "Full name is required and cannot be spaces only.";
        isValid = false;
    }

    const email = document.getElementById("email").value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (email === "" || !emailPattern.test(email)) {
        document.getElementById("err-email").textContent = "Please enter a valid email address.";
        isValid = false;
    }

    const rawAge = document.getElementById("age").value.trim();
    const age = Number(rawAge);
    if (rawAge === "" || Number.isNaN(age) || age < 16 || age > 65) {
        document.getElementById("err-age").textContent = "Age must be between 16 and 65 inclusive.";
        isValid = false;
    }

    const prefDate = document.getElementById("pref-date").value;
    if (prefDate === "") {
        document.getElementById("err-date").textContent = "Please select a preferred departure date.";
        isValid = false;
    } else if (isPastDate(prefDate)) {
        document.getElementById("err-date").textContent = "Preferred departure date cannot be earlier than today.";
        isValid = false;
    }

    const category = document.getElementById("trip-category").value;
    if (category === "") {
        document.getElementById("err-category").textContent = "Please select a trip category.";
        isValid = false;
    }

    const selectedStyle = document.querySelector('input[name="travelStyle"]:checked');
    if (!selectedStyle) {
        document.getElementById("err-style").textContent = "Please choose a travel style.";
        isValid = false;
    }

    const checkedAddons = document.querySelectorAll('input[name="addons"]:checked');
    const chosenAddons = [];
    for (let i = 0; i < checkedAddons.length; i++) {
        chosenAddons.push(checkedAddons[i].value);
    }
    if (chosenAddons.length === 0) {
        document.getElementById("err-addons").textContent = "Select at least one add-on preference.";
        isValid = false;
    }

    const comments = document.getElementById("comments").value.trim();
    if (comments.length > 200) {
        document.getElementById("err-comments").textContent = "Comments cannot exceed 200 characters.";
        isValid = false;
    }

    if (!isValid) {
        return;
    }

    const heading = document.createElement("h3");
    heading.textContent = "Booking Request Confirmed";

    const details = document.createElement("p");
    details.textContent =
        "Thank you, " + fullName + " (" + email + ", Age " + age + "). " +
        "Your " + selectedStyle.value + " request for " + category +
        " on " + prefDate + " has been recorded. Add-ons: " + chosenAddons.join(", ") + ".";

    summaryBox.appendChild(heading);
    summaryBox.appendChild(details);
    summaryBox.classList.remove("hidden");
}

document.addEventListener("DOMContentLoaded", function () {
    const form = document.getElementById("booking-form");
    const commentsEl = document.getElementById("comments");

    commentsEl.addEventListener("input", updateCharCounter);
    form.addEventListener("submit", validateAndSubmit);

    form.addEventListener("reset", function () {
        clearValidationMessages();
        const summaryBox = document.getElementById("submission-summary");
        summaryBox.classList.add("hidden");
        summaryBox.textContent = "";
        setTimeout(updateCharCounter, 0);
    });
});