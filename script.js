const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.textContent = isOpen ? "×" : "☰";
});

document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
    document.querySelectorAll(".nav-links a").forEach(item => item.classList.remove("active"));
    link.classList.add("active");
  });
});

// Department search
const departmentSearch = document.getElementById("departmentSearch");
const departmentCards = [...document.querySelectorAll(".department-card")];
const departmentCount = document.getElementById("departmentCount");
const emptyState = document.getElementById("emptyState");

departmentSearch.addEventListener("input", () => {
  const query = departmentSearch.value.trim().toLowerCase();
  let visible = 0;
  departmentCards.forEach(card => {
    const matches = card.dataset.name.toLowerCase().includes(query) || card.textContent.toLowerCase().includes(query);
    card.hidden = !matches;
    if (matches) visible++;
  });
  departmentCount.textContent = `${visible} department${visible === 1 ? "" : "s"}`;
  emptyState.hidden = visible !== 0;
});

// Student directory search
const studentSearch = document.getElementById("studentSearch");
const studentRows = [...document.querySelectorAll("#studentTable tr")];
const studentCount = document.getElementById("studentCount");

studentSearch.addEventListener("input", () => {
  const query = studentSearch.value.trim().toLowerCase();
  let visible = 0;
  studentRows.forEach(row => {
    const matches = row.textContent.toLowerCase().includes(query);
    row.hidden = !matches;
    if (matches) visible++;
  });
  studentCount.textContent = `Showing ${visible} sample record${visible === 1 ? "" : "s"}`;
});

// Event interest modal
const modal = document.getElementById("registerModal");
const modalEventName = document.getElementById("modalEventName");
const eventFeedback = document.getElementById("eventFeedback");

function closeModal() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

document.querySelectorAll(".register-btn").forEach(button => {
  button.addEventListener("click", () => {
    modalEventName.textContent = button.dataset.event;
    eventFeedback.textContent = "";
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    document.getElementById("eventName").focus();
  });
});

document.getElementById("modalClose").addEventListener("click", closeModal);
document.querySelectorAll("[data-close-modal]").forEach(item => item.addEventListener("click", closeModal));
document.addEventListener("keydown", event => {
  if (event.key === "Escape") closeModal();
});

document.getElementById("eventForm").addEventListener("submit", event => {
  event.preventDefault();
  const name = document.getElementById("eventName").value.trim();
  eventFeedback.textContent = `Thank you, ${name}! Your interest has been recorded in this demo.`;
  event.target.reset();
});

// Contact form demo
document.getElementById("contactForm").addEventListener("submit", event => {
  event.preventDefault();
  const name = document.getElementById("contactName").value.trim();
  document.getElementById("formFeedback").textContent = `Thank you, ${name}! Your enquiry is ready. Connect a backend to receive messages.`;
  event.target.reset();
});

document.getElementById("year").textContent = new Date().getFullYear();
