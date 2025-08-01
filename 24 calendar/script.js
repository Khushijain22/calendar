const monthNames = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"
];

let currentMonth = 8; // September (0-based index)
let currentYear = 2024;

const events = {
  "2024-09-08": [
    { title: "Gym", time: "8:00 AM - 10:00 AM", color: "#e74c3c" },
    { title: "Client Meeting", time: "10:00 AM - 12:00 PM", color: "#3498db" }
  ],
  "2024-10-15": [
    { title: "Doctor Appointment", time: "9:00 AM - 10:00 AM", color: "#27ae60" }
  ]
};

function renderCalendar() {
  const monthYear = document.getElementById("monthYear");
  const daysRow = document.getElementById("daysGrid");
  daysRow.innerHTML = "";

  const firstDay = new Date(currentYear, currentMonth, 1).getDay();
  const totalDays = new Date(currentYear, currentMonth + 1, 0).getDate();

  monthYear.textContent = `${monthNames[currentMonth]} ${currentYear}`;

  for (let i = 0; i < firstDay; i++) {
    const empty = document.createElement("div");
    empty.className = "empty";
    daysRow.appendChild(empty);
  }

  for (let d = 1; d <= totalDays; d++) {
    const dayBox = document.createElement("div");
    dayBox.className = "day";
    const dateKey = `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
    dayBox.innerHTML = `<span>${d}</span>`;

    if (events[dateKey]) {
      events[dateKey].forEach(ev => {
        const eventDiv = document.createElement("div");
        eventDiv.className = "calendar-event";
        eventDiv.style.background = ev.color;
        eventDiv.innerHTML = `<small>${ev.title}<br>${ev.time}</small>`;
        dayBox.appendChild(eventDiv);
      });
    }

    daysRow.appendChild(dayBox);
  }
}

document.getElementById("prevBtn").addEventListener("click", () => {
  if (currentMonth === 0) {
    currentMonth = 11;
    currentYear--;
  } else {
    currentMonth--;
  }
  renderCalendar();
});

document.getElementById("nextBtn").addEventListener("click", () => {
  if (currentMonth === 11) {
    currentMonth = 0;
    currentYear++;
  } else {
    currentMonth++;
  }
  renderCalendar();
});

window.onload = renderCalendar;
