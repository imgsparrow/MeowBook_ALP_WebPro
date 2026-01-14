const checkbox = document.getElementById("agreeCheckbox");
const continueBtn = document.getElementById("continueBtn");

checkbox.addEventListener("change", () => {
  continueBtn.disabled = !checkbox.checked;
});

continueBtn.addEventListener("click", () => {
  // Save agreement
  localStorage.setItem("agreedToTerms", "true");

  // Go to booking page
  window.location.href = "booking.html";
});
