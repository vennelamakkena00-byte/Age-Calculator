document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("ageForm");
  const dobInput = document.getElementById("dob");
  const resultDiv = document.getElementById("result");
  const resetBtn = document.getElementById("resetBtn");

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const dobValue = dobInput.value;
    if (!dobValue) {
      resultDiv.textContent = "⚠️ Please enter your date of birth.";
      return;
    }

    const dob = new Date(dobValue);
    const now = new Date();

    if (dob > now) {
      resultDiv.textContent = "⚠️ Date of birth cannot be in the future.";
      return;
    }

    // Difference in milliseconds
    const diffMs = now - dob;

    // Convert to units
    const seconds = Math.floor(diffMs / 1000);
    const minutes = Math.floor(seconds / 60);
    const hours   = Math.floor(minutes / 60);
    const days    = Math.floor(hours / 24);
    const weeks   = Math.floor(days / 7);

    // Years/months/days (for readability)
    let years = now.getFullYear() - dob.getFullYear();
    let months = now.getMonth() - dob.getMonth();
    let dayDiff = now.getDate() - dob.getDate();

    if (dayDiff < 0) {
      months--;
      const prevMonth = new Date(now.getFullYear(), now.getMonth(), 0);
      dayDiff += prevMonth.getDate();
    }
    if (months < 0) {
      years--;
      months += 12;
    }

    resultDiv.innerHTML = `
      🎉 You are:<br>
      <strong>${years} years, ${months} months, ${dayDiff} days</strong><br><br>
      Or more precisely:<br>
      - ${weeks} weeks<br>
      - ${days} days<br>
      - ${hours} hours<br>
      - ${minutes} minutes<br>
      - ${seconds} seconds
    `;
  });

  resetBtn.addEventListener("click", () => {
    dobInput.value = "";
    resultDiv.textContent = "";
  });
});
