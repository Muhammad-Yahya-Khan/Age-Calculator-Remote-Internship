const birthDateInput = document.getElementById("birthDate");
const calculateButton = document.getElementById("btn-calculate");
const resultsSection = document.getElementById("resultsSection");
const errorMessage = document.getElementById("errorMessage");

function calculateAge() {
    const birthdayString = birthDateInput.value;

    // Validation
    if (!birthdayString) {
        showError("Please select your date of birth");
        return;
    }

    let birthDate = new Date(birthdayString);
    const today = new Date();

    // Check if date is in the future
    if (birthDate > today) {
        showError("Birth date cannot be in the future");
        return;
    }

    // Calculate years
    let years = today.getFullYear() - birthDate.getFullYear();
    const monthDifference = today.getMonth() - birthDate.getMonth();

    if (
        monthDifference < 0 ||
        (monthDifference === 0 && today.getDate() < birthDate.getDate())
    ) {
        years--;
    }

    // Calculate months
    let months = monthDifference;
    if (months < 0) {
        months = 12 + months;
    }
    if (today.getDate() < birthDate.getDate()) {
        months--;
    }

    // Calculate days
    let days = today.getDate() - birthDate.getDate();
    if (days < 0) {
        const prevMonth = new Date(today.getFullYear(), today.getMonth(), 0);
        days = prevMonth.getDate() + days;
    }

    // Update UI
    document.getElementById("years").textContent = years;
    document.getElementById("months").textContent = months;
    document.getElementById("days").textContent = days;

    // Show results and hide error
    resultsSection.classList.remove("hidden");
    errorMessage.classList.add("hidden");
}

calculateButton.addEventListener("click", calculateAge);

birthDateInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
        calculateAge();
    }
});

function showError(message) {
    errorMessage.textContent = message;
    errorMessage.classList.remove("hidden");
    resultsSection.classList.add("hidden");
}
