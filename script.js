const $ = (sel) => document.querySelector(sel);

const form = $("#bookingForm");
const nameInput = $("#name");
const phoneInput = $("#phone");
const issueInput = $("#issue");

const nameError = $("#nameError");
const phoneError = $("#phoneError");
const issueError = $("#issueError");
const successMsg = $("#successMsg");

const navToggle = document.querySelector(".nav__toggle");
const navMenu = document.querySelector(".nav__menu");
const year = $("#year");

if (year) year.textContent = new Date().getFullYear();

// Mobile nav toggle
if (navToggle && navMenu) {
  navToggle.addEventListener("click", () => {
    const isOpen = navMenu.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  // Close menu on link click
  navMenu.addEventListener("click", (e) => {
    const a = e.target.closest("a");
    if (!a) return;
    navMenu.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
  });

  // Close on outside click
  document.addEventListener("click", (e) => {
    if (navMenu.classList.contains("is-open")) {
      const isInside = navMenu.contains(e.target) || navToggle.contains(e.target);
      if (!isInside) {
        navMenu.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
      }
    }
  });
}

function setError(elError, message) {
  elError.textContent = message || "";
}

function normalizePhone(raw) {
  // Keep digits only
  const digits = (raw || "").replace(/\D/g, "");
  // Accept: 10 digits, or 11 digits starting with 1
  if (digits.length === 11 && digits.startsWith("1")) return digits.slice(1);
  if (digits.length === 10) return digits;
  return null;
}

function formatPhone10(digits10) {
  // (AAA) BBB-CCCC
  const a = digits10.slice(0, 3);
  const b = digits10.slice(3, 6);
  const c = digits10.slice(6, 10);
  return `(${a}) ${b}-${c}`;
}

function validateName(value) {
  const v = (value || "").trim();
  if (v.length < 2) return "Please enter at least 2 characters.";
  // allow letters, spaces, apostrophe, hyphen
  const ok = /^[a-zA-Z\s'-]+$/.test(v);
  if (!ok) return "Name can contain letters, spaces, apostrophe or hyphen only.";
  return "";
}

function validatePhone(value) {
  const digits10 = normalizePhone(value);
  if (!digits10) return "Enter a valid US phone number (10 digits).";
  return "";
}

function validateIssue(value) {
  const v = (value || "").trim();
  if (v.length < 10) return "Please describe the issue (min 10 characters).";
  if (v.length > 600) return "Description is too long (max 600 characters).";
  return "";
}

function clearAll() {
  setError(nameError, "");
  setError(phoneError, "");
  setError(issueError, "");
  successMsg.textContent = "";
}

function validateAll() {
  const eName = validateName(nameInput.value);
  const ePhone = validatePhone(phoneInput.value);
  const eIssue = validateIssue(issueInput.value);

  setError(nameError, eName);
  setError(phoneError, ePhone);
  setError(issueError, eIssue);

  const firstInvalid = eName ? nameInput : ePhone ? phoneInput : eIssue ? issueInput : null;
  if (firstInvalid) firstInvalid.focus();

  return !eName && !ePhone && !eIssue;
}

// Inline validation
[nameInput, phoneInput, issueInput].forEach((el) => {
  el.addEventListener("blur", () => {
    if (el === nameInput) setError(nameError, validateName(el.value));
    if (el === phoneInput) setError(phoneError, validatePhone(el.value));
    if (el === issueInput) setError(issueError, validateIssue(el.value));
  });
});

phoneInput.addEventListener("input", () => {
  const digits10 = normalizePhone(phoneInput.value);
  if (digits10) phoneInput.value = formatPhone10(digits10);
});

form.addEventListener("submit", (e) => {
  e.preventDefault();
  clearAll();

  if (!validateAll()) return;

  // Demo submit (no backend)
  const digits10 = normalizePhone(phoneInput.value);
  const payload = {
    name: nameInput.value.trim(),
    phone: digits10 ? formatPhone10(digits10) : phoneInput.value.trim(),
    issue: issueInput.value.trim(),
    createdAt: new Date().toISOString(),
  };

  console.log("Booking request:", payload);

  successMsg.textContent =
    "✅ Request submitted! We’ll contact you shortly to confirm the appointment.";

  form.reset();
});