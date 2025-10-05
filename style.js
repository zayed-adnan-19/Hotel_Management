// Smooth scroll
function scrollToBooking() {
  document.getElementById("booking").scrollIntoView({ behavior: "smooth" });
}

// Dark mode toggle
const modeToggle = document.getElementById("modeToggle");
modeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  modeToggle.textContent = document.body.classList.contains("dark") ? "☀️" : "🌙";
});

// Default room data
let rooms = JSON.parse(localStorage.getItem("rooms")) || [
  { name: "Deluxe Room", desc: "Sea view, modern design", price: 120, img: "https://i.ibb.co/q5Qk1Gf/room1.jpg" },
  { name: "Luxury Suite", desc: "Private balcony and Jacuzzi", price: 200, img: "https://i.ibb.co/QCRyRZ1/room2.jpg" },
  { name: "Standard Room", desc: "Budget-friendly and cozy", price: 80, img: "https://i.ibb.co/SrFtHcy/room3.jpg" }
];

// Display rooms
function displayRooms() {
  const roomContainer = document.getElementById("roomContainer");
  roomContainer.innerHTML = rooms.map(r => `
    <div class="room-card">
      <img src="${r.img}" alt="${r.name}">
      <h3>${r.name}</h3>
      <p>${r.desc}</p>
      <span>$${r.price} / Night</span>
    </div>
  `).join("");

  const adminRoomList = document.getElementById("adminRoomList");
  adminRoomList.innerHTML = rooms.map((r, i) => `
    <div class="admin-card">
      <h4>${r.name}</h4>
      <p>${r.desc}</p>
      <small>Price: $${r.price}</small><br>
      <button onclick="deleteRoom(${i})">Delete</button>
    </div>
  `).join("");
}

// Add room
document.getElementById("roomForm").addEventListener("submit", e => {
  e.preventDefault();
  const name = document.getElementById("roomName").value;
  const desc = document.getElementById("roomDesc").value;
  const price = document.getElementById("roomPrice").value;
  const img = document.getElementById("roomImg").value;

  rooms.push({ name, desc, price, img });
  localStorage.setItem("rooms", JSON.stringify(rooms));
  displayRooms();
  e.target.reset();
});

// Delete room
function deleteRoom(index) {
  if (confirm("Delete this room?")) {
    rooms.splice(index, 1);
    localStorage.setItem("rooms", JSON.stringify(rooms));
    displayRooms();

  }
}

// Booking
document.getElementById("bookingForm").addEventListener("submit", e => {
  e.preventDefault();
  alert("✅ Booking Confirmed! We'll contact you soon.");
  e.target.reset();
});

// Admin Login System
const loginSection = document.getElementById("loginSection");
const adminPanel = document.getElementById("adminPanel");
const loginBtn = document.getElementById("loginBtn");
const logoutBtn = document.getElementById("logoutBtn");

let isLoggedIn = JSON.parse(localStorage.getItem("isLoggedIn")) || false;

function checkLogin() {
  if (isLoggedIn) {
    loginSection.style.display = "none";
    adminPanel.classList.remove("hidden");
  } else {
    loginSection.style.display = "flex";
    adminPanel.classList.add("hidden");
  }
}

loginBtn.addEventListener("click", () => {
  const user = document.getElementById("adminUser").value;
  const pass = document.getElementById("adminPass").value;

  // simple static credentials
  if (user === "Zayan" && pass === "230120") {
    alert("✅ Login Successful!");
    isLoggedIn = true;
    localStorage.setItem("isLoggedIn", true);
    checkLogin();
  } else {
    alert("❌ Invalid username or password!");
  }
});

logoutBtn.addEventListener("click", () => {
  isLoggedIn = false;
  localStorage.setItem("isLoggedIn", false);
  checkLogin();
});

displayRooms();
checkLogin();

