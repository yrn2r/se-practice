function validateAppointment(startTime, duration) {
  if (typeof startTime !== "string" || !/^([01]\d|2[0-3]):[0-5]\d$/.test(startTime)) {
    return { status: "ERROR", message: "Enter a valid start time." };
  }

  if (typeof duration !== "string" || !/^\d+$/.test(duration) || !Number.isInteger(Number(duration)) || Number(duration) < 15 || Number(duration) > 120) {
    return { status: "INVALID", message: "Duration must be 15–120 whole minutes." };
  }

  const [hours, minutes] = startTime.split(":").map(Number);
  const start = hours * 60 + minutes;
  const end = start + Number(duration);

  if (start < 9 * 60 || start > 16 * 60 + 45) {
    return { status: "REJECTED", message: "Start time must be between 09:00 and 16:45." };
  }

  if (end > 17 * 60) {
    return { status: "REJECTED", message: "Appointment must end by 17:00." };
  }

  const endHours = String(Math.floor(end / 60)).padStart(2, "0");
  const endMinutes = String(end % 60).padStart(2, "0");

  return { status: "ACCEPTED", message: `Appointment accepted. End time: ${endHours}:${endMinutes}.` };
}



if (typeof module !== 'undefined') module.exports = { validateAppointment };

