// ==============================
// Dummy data (simulate database)
// ==============================
const catData = {
  totalCats: 6,
  availableCats: 4,
  notes: "Some cats resting after meal 💤",
  cats: [
    { name: "Unyil", image: "/assets/images/ucret.jpg" },
    { name: "Wijen", image: "/assets/images/wijen.jpg" },
    { name: "Bubu", image: "/assets/images/bubu.jpg" },
    { name: "Miki", image: "/assets/images/miki.png" },
  ]
};

const visitDateTime = document.getElementById("visitDateTime");
const message = document.getElementById("message");
const catAvailability = document.getElementById("catAvailability");

// ==============================
// Initialize Flatpickr
// ==============================
flatpickr(visitDateTime, {
  enableTime: true,
  dateFormat: "Y-m-d H:i",
  minuteIncrement: 30,
  minTime: "10:30",
  maxTime: "19:30",
  disable: [
    function (date) {
      const day = date.getDay();
      // Open Friday (5) → Tuesday (2)
      return !(day === 5 || day === 6 || day === 0 || day === 1 || day === 2);
    }
  ],
  minDate: "today",

  onChange: function (selectedDates) {
    if (!selectedDates.length) return;

    let catsHTML = `
      <p>Total Cats: ${catData.totalCats}</p>
      <p>Available for Interaction: ${catData.availableCats}</p>
      <p><em>${catData.notes}</em></p>
      <div class="cat-gallery">
    `;

    catData.cats.forEach(cat => {
      catsHTML += `
        <div class="cat-card">
          <img src="${cat.image}" alt="${cat.name}">
          <p>${cat.name}</p>
        </div>
      `;
    });

    catsHTML += '</div>';
    catAvailability.innerHTML = catsHTML;
  }
});

// ==============================
// Handle form submission
// ==============================
document.getElementById("bookingForm").addEventListener("submit", function (e) {
  e.preventDefault();

  // Validation
  if (!visitDateTime.value) {
    message.textContent = "Please select a valid date and time!";
    message.style.color = "red";
    return;
  }

  // Success message
  message.textContent = `Reservation made successfully for ${visitDateTime.value}!`;
  message.style.color = "green";

  // Clear form fields (except date)
  document.getElementById("guests").value = "";
  document.getElementById("name").value = "";
  document.getElementById("email").value = "";
  document.getElementById("phone").value = "";

  // Reset cat info
  catAvailability.innerHTML = `<p>Select date & time to see available cats 🐱</p>`;
});
