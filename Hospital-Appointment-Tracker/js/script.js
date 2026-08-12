// Common helpers and navigation for the mini project.
document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.querySelector(".nav-toggle");
  const menu = document.querySelector(".nav-menu");
  if (toggle && menu) toggle.addEventListener("click", () => menu.classList.toggle("open"));

  const logout = document.getElementById("logoutLink");
  if (logout) logout.addEventListener("click", (e) => {
    e.preventDefault();
    localStorage.removeItem("currentUser");
    window.location.href = "index.html";
  });
});

function getUsers() {
  return JSON.parse(localStorage.getItem("users") || "[]");
}
function saveUsers(users) {
  localStorage.setItem("users", JSON.stringify(users));
}
function getAppointments() {
  return JSON.parse(localStorage.getItem("appointments") || "[]");
}
function saveAppointments(items) {
  localStorage.setItem("appointments", JSON.stringify(items));
}
function showMessage(id, text, type = "info") {
  const el = document.getElementById(id);
  if (el) el.innerHTML = `<div class="alert ${type}">${text}</div>`;
}
function escapeHTML(value = "") {
  return String(value).replace(/[&<>"']/g, ch => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#039;" }[ch]));
}
function formatDate(value) {
  if (!value) return "-";
  const d = new Date(value + "T00:00:00");
  return d.toLocaleDateString("en-IN", { day:"2-digit", month:"short", year:"numeric" });
}
function statusBadge(status) {
  return `<span class="badge ${String(status).toLowerCase()}">${escapeHTML(status)}</span>`;
}
function seedData() {
  const doctors = [
    {id:"D001",name:"Dr. Ananya Rao",department:"Cardiology",specialization:"Interventional Cardiology",availability:"Mon, Wed, Fri"},
    {id:"D002",name:"Dr. Vikram Shah",department:"General Medicine",specialization:"Internal Medicine",availability:"Mon - Sat"},
    {id:"D003",name:"Dr. Meera Iyer",department:"Neurology",specialization:"Clinical Neurology",availability:"Tue, Thu, Sat"},
    {id:"D004",name:"Dr. Rohan Menon",department:"Pediatrics",specialization:"Child Health",availability:"Mon, Wed, Sat"},
    {id:"D005",name:"Dr. Kavya Nair",department:"Dermatology",specialization:"Dermatology & Cosmetology",availability:"Tue - Fri"},
    {id:"D006",name:"Dr. Arjun Kapoor",department:"Orthopedics",specialization:"Sports & Joint Care",availability:"Mon, Thu, Fri"}
  ];
  if (!localStorage.getItem("doctors")) localStorage.setItem("doctors", JSON.stringify(doctors));

  if (!localStorage.getItem("users")) {
    saveUsers([
      {id:"U001",name:"Aarav Kumar",email:"patient@example.com",phone:"9876543210",password:"patient123",role:"patient"},
      {id:"U002",name:"Dr. Vikram Shah",email:"doctor@example.com",phone:"9000012345",password:"doctor123",role:"doctor",doctorId:"D002"},
      {id:"U003",name:"System Admin",email:"admin@example.com",phone:"9000099999",password:"admin123",role:"admin"}
    ]);
  }
  if (!localStorage.getItem("appointments")) {
    saveAppointments([
      {id:"A1001",patientName:"Aarav Kumar",patientEmail:"patient@example.com",doctorId:"D002",doctorName:"Dr. Vikram Shah",department:"General Medicine",date:"2026-08-15",time:"10:00 AM",reason:"Routine consultation",status:"Confirmed",createdAt:"2026-08-10"}
    ]);
  }
}
seedData();
