const form = document.getElementById("appointment-form");
const result = document.getElementById("result");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const startTime = document.getElementById("start").value;
  const duration = document.getElementById("duration").value;
  const response = validateAppointment(startTime, duration);

  result.textContent = `${response.status}: ${response.message}`;
  result.className = response.status.toLowerCase();
});
