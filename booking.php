<form action="process_booking.php" method="POST">
  <input type="datetime-local" name="visitDateTime" required>
  <input type="number" name="guests" min="1" max="4" required>
  <input type="text" name="name" required>
  <input type="email" name="email" required>
  <input type="tel" name="phone" required>

  <button type="submit">Reserve Now</button>
</form>