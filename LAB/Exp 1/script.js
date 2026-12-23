// BusGo — Online Bus Booking (CSA1024 Lab Experiment 1)
// Front-end demo: search buses, select seats, enter passenger details, confirm booking.

const BUSES = [
  { id: 1, operator: "KSRTC Airavat", type: "Volvo AC Semi-Sleeper", depart: "06:00", arrive: "12:30", duration: "6h 30m", fare: 899, rating: 4.5, seatsLeft: 14 },
  { id: 2, operator: "TNSTC Express", type: "Non-AC Seater", depart: "07:15", arrive: "14:45", duration: "7h 30m", fare: 549, rating: 4.1, seatsLeft: 22 },
  { id: 3, operator: "SRS Travels", type: "AC Sleeper (2+1)", depart: "21:30", arrive: "04:15", duration: "6h 45m", fare: 1299, rating: 4.7, seatsLeft: 8 },
  { id: 4, operator: "Orange Travels", type: "Volvo AC Sleeper", depart: "22:45", arrive: "05:30", duration: "6h 45m", fare: 1399, rating: 4.6, seatsLeft: 11 },
  { id: 5, operator: "VRL Travels", type: "AC Semi-Sleeper", depart: "23:00", arrive: "05:45", duration: "6h 45m", fare: 999, rating: 4.4, seatsLeft: 17 },
];

const ROUTES = [
  { from: "Chennai", to: "Bengaluru", price: 549 },
  { from: "Chennai", to: "Coimbatore", price: 699 },
  { from: "Chennai", to: "Madurai", price: 649 },
  { from: "Bengaluru", to: "Hyderabad", price: 899 },
  { from: "Chennai", to: "Pondicherry", price: 299 },
  { from: "Coimbatore", to: "Bengaluru", price: 749 },
];

let selectedBus = null;
let selectedSeats = [];
let searchInfo = {};
const bookings = JSON.parse(localStorage.getItem("busgoBookings") || "[]");

// Default journey date = tomorrow
const dateInput = document.getElementById("journeyDate");
const tomorrow = new Date(Date.now() + 86400000);
dateInput.value = tomorrow.toISOString().slice(0, 10);
dateInput.min = new Date().toISOString().slice(0, 10);

// Popular routes
document.getElementById("routeGrid").innerHTML = ROUTES.map(r => `
  <div class="route-card" onclick="quickRoute('${r.from}','${r.to}')">
    <h3>${r.from} → ${r.to}</h3>
    <p>Daily buses · AC &amp; Non-AC · Sleeper &amp; Seater</p>
    <p class="price">Starting ₹${r.price}</p>
  </div>`).join("");

function quickRoute(from, to) {
  document.getElementById("fromCity").value = from;
  document.getElementById("toCity").value = to;
  document.getElementById("searchForm").requestSubmit();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

document.getElementById("swapBtn").addEventListener("click", () => {
  const f = document.getElementById("fromCity"), t = document.getElementById("toCity");
  [f.value, t.value] = [t.value, f.value];
});

document.getElementById("searchForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const from = document.getElementById("fromCity").value;
  const to = document.getElementById("toCity").value;
  if (from === to) { alert("From and To cities cannot be the same."); return; }
  searchInfo = {
    from, to,
    date: document.getElementById("journeyDate").value,
    passengers: document.getElementById("passengers").value,
  };
  renderResults();
});

function renderResults() {
  const niceDate = new Date(searchInfo.date + "T00:00:00")
    .toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short", year: "numeric" });
  document.getElementById("resultsTitle").textContent =
    `${searchInfo.from} → ${searchInfo.to} · ${niceDate} · ${BUSES.length} buses found`;
  document.getElementById("busList").innerHTML = BUSES.map(b => `
    <div class="bus-card">
      <div>
        <h3>${b.operator} <span class="rating">★ ${b.rating}</span></h3>
        <p class="bus-type">${b.type}</p>
      </div>
      <div class="bus-time"><strong>${b.depart}</strong><span>${searchInfo.from}</span></div>
      <div class="bus-duration">— ${b.duration} —</div>
      <div class="bus-time"><strong>${b.arrive}</strong><span>${searchInfo.to}</span></div>
      <div class="bus-fare">
        <div class="fare">₹${b.fare}</div>
        <div class="seats-left">${b.seatsLeft} seats left</div>
        <button class="btn btn-primary" onclick="openSeats(${b.id})">Select Seats</button>
      </div>
    </div>`).join("");
  const results = document.getElementById("results");
  results.classList.remove("hidden");
  results.scrollIntoView({ behavior: "smooth" });
}

function openSeats(busId) {
  selectedBus = BUSES.find(b => b.id === busId);
  selectedSeats = [];
  document.getElementById("seatTitle").textContent =
    `${selectedBus.operator} · ${searchInfo.from} → ${searchInfo.to}`;
  // Deterministic "booked" seats per bus so the demo looks realistic
  const booked = new Set();
  let seed = busId * 7;
  while (booked.size < 40 - selectedBus.seatsLeft) { seed = (seed * 13 + 5) % 40; booked.add(seed + 1); }
  let html = "";
  for (let row = 0; row < 10; row++) {
    for (let col = 0; col < 5; col++) {
      if (col === 2) { html += `<div class="seat aisle"></div>`; continue; }
      const seatNo = row * 4 + (col < 2 ? col + 1 : col);
      const isBooked = booked.has(seatNo);
      html += `<button type="button" class="seat ${isBooked ? "booked" : "available"}"
        ${isBooked ? "disabled" : `onclick="toggleSeat(this, ${seatNo})"`}>${seatNo}</button>`;
    }
  }
  document.getElementById("seatGrid").innerHTML = html;
  updateSeatBar();
  document.getElementById("seatModal").classList.remove("hidden");
}

function toggleSeat(el, seatNo) {
  if (selectedSeats.includes(seatNo)) {
    selectedSeats = selectedSeats.filter(s => s !== seatNo);
    el.classList.replace("selected", "available");
  } else {
    if (selectedSeats.length >= Number(searchInfo.passengers || 4)) {
      alert(`You can select up to ${searchInfo.passengers} seat(s). Increase passengers to select more.`);
      return;
    }
    selectedSeats.push(seatNo);
    el.classList.replace("available", "selected");
  }
  updateSeatBar();
}

function updateSeatBar() {
  const info = document.getElementById("selectedInfo");
  const fare = document.getElementById("fareInfo");
  const btn = document.getElementById("continueBtn");
  if (!selectedSeats.length) {
    info.textContent = "No seats selected"; fare.textContent = ""; btn.disabled = true;
  } else {
    info.textContent = `Seats: ${selectedSeats.sort((a, b) => a - b).join(", ")}`;
    fare.textContent = `Total fare: ₹${selectedSeats.length * selectedBus.fare}`;
    btn.disabled = false;
  }
}

function openPassenger() {
  closeModal("seatModal");
  document.getElementById("bookingSummary").innerHTML = summaryHtml();
  document.getElementById("passengerModal").classList.remove("hidden");
}

function summaryHtml(extra = "") {
  const niceDate = new Date(searchInfo.date + "T00:00:00")
    .toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short", year: "numeric" });
  return `
    <strong>${searchInfo.from} → ${searchInfo.to}</strong><br />
    ${selectedBus.operator} (${selectedBus.type})<br />
    ${niceDate} · Departs ${selectedBus.depart} · Arrives ${selectedBus.arrive}<br />
    Seats: ${selectedSeats.join(", ")} · <strong>Total: ₹${selectedSeats.length * selectedBus.fare}</strong>
    ${extra}`;
}

document.getElementById("passengerForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const ticketId = "BG" + Math.random().toString(36).slice(2, 8).toUpperCase();
  const booking = {
    ticketId, ...searchInfo, operator: selectedBus.operator,
    seats: [...selectedSeats], fare: selectedSeats.length * selectedBus.fare,
    name: document.getElementById("pName").value,
  };
  bookings.push(booking);
  localStorage.setItem("busgoBookings", JSON.stringify(bookings));
  closeModal("passengerModal");
  document.getElementById("confirmSummary").innerHTML = summaryHtml(
    `<br />Passenger: ${booking.name}<br />Ticket ID: <strong>${ticketId}</strong><br />
     E-ticket sent to ${document.getElementById("pEmail").value}`);
  document.getElementById("confirmModal").classList.remove("hidden");
});

function showBookings() {
  if (!bookings.length) { alert("No bookings yet. Search for a bus to book your first ticket!"); return; }
  alert(bookings.map(b =>
    `${b.ticketId}: ${b.from} → ${b.to} on ${b.date}, seats ${b.seats.join(", ")}, ₹${b.fare}`).join("\n"));
}

function closeModal(id) { document.getElementById(id).classList.add("hidden"); }
document.querySelectorAll(".modal").forEach(m =>
  m.addEventListener("click", (e) => { if (e.target === m) m.classList.add("hidden"); }));
