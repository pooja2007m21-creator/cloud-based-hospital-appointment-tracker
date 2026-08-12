document.addEventListener("DOMContentLoaded", () => {
  const current = JSON.parse(localStorage.getItem("currentUser") || "null");
  const page = location.pathname.split("/").pop();

  if (!current) {
    if (page !== "patient-dashboard.html" && page !== "doctor-dashboard.html" && page !== "admin-dashboard.html") return;
    window.location.href = "login.html";
    return;
  }

  const allowed = page === "admin-dashboard.html" ? "admin" : page === "doctor-dashboard.html" ? "doctor" : "patient";
  if (current.role !== allowed) {
    window.location.href = current.role === "admin" ? "admin-dashboard.html" : current.role === "doctor" ? "doctor-dashboard.html" : "patient-dashboard.html";
    return;
  }

  const doctors = JSON.parse(localStorage.getItem("doctors") || "[]");

  function filtered() {
    const q = (document.getElementById("appointmentSearch")?.value || "").toLowerCase();
    const status = document.getElementById("statusFilter")?.value || "";
    return getAppointments().filter(a => {
      const text = `${a.patientName} ${a.patientEmail} ${a.doctorName} ${a.department} ${a.date} ${a.time}`.toLowerCase();
      const scope = current.role === "patient" ? a.patientEmail.toLowerCase() === current.email.toLowerCase()
        : current.role === "doctor" ? a.doctorId === current.doctorId : true;
      return scope && (!q || text.includes(q)) && (!status || a.status === status);
    });
  }

  function updateStats() {
    const all = filtered();
    const set = (id, value) => { const el=document.getElementById(id); if(el) el.textContent=value; };
    set("totalCount", all.length);
    set("pendingCount", all.filter(a=>a.status==="Pending").length);
    set("confirmedCount", all.filter(a=>a.status==="Confirmed").length);
    set("completedCount", all.filter(a=>a.status==="Completed").length);
  }

  function render() {
    updateStats();
    const items = filtered();
    const tbody = document.getElementById("patientAppointments") || document.getElementById("doctorAppointments") || document.getElementById("adminAppointments");
    if (!tbody) return;
    if (!items.length) {
      tbody.innerHTML = `<tr><td colspan="6" class="empty">No matching appointments found.</td></tr>`;
      return;
    }
    if (page === "patient-dashboard.html") {
      tbody.innerHTML = items.map(a => `<tr>
        <td><strong>${escapeHTML(a.doctorName)}</strong></td><td>${escapeHTML(a.department)}</td><td>${formatDate(a.date)}</td><td>${escapeHTML(a.time)}</td>
        <td>${statusBadge(a.status)}</td><td>${a.status !== "Cancelled" && a.status !== "Completed" ? `<button class="btn btn-danger btn-sm cancel-btn" data-id="${a.id}">Cancel</button>` : "—"}</td>
      </tr>`).join("");
      document.getElementById("patientWelcome").textContent = current.name.split(" ")[0];
    } else if (page === "doctor-dashboard.html") {
      tbody.innerHTML = items.map(a => `<tr>
        <td><strong>${escapeHTML(a.patientName)}</strong><small class="muted">${escapeHTML(a.patientEmail)}</small></td><td>${escapeHTML(a.doctorName)}</td><td>${formatDate(a.date)}</td><td>${escapeHTML(a.time)}</td>
        <td>${statusBadge(a.status)}</td><td><select class="status-select status-update" data-id="${a.id}">${["Pending","Confirmed","Completed","Cancelled"].map(s=>`<option ${s===a.status?"selected":""}>${s}</option>`).join("")}</select></td>
      </tr>`).join("");
    } else {
      tbody.innerHTML = items.map(a => `<tr>
        <td><strong>${escapeHTML(a.patientName)}</strong></td><td>${escapeHTML(a.doctorName)}</td><td>${escapeHTML(a.department)}</td><td>${formatDate(a.date)}</td><td>${statusBadge(a.status)}</td>
        <td><select class="status-select status-update" data-id="${a.id}">${["Pending","Confirmed","Completed","Cancelled"].map(s=>`<option ${s===a.status?"selected":""}>${s}</option>`).join("")}</select></td>
      </tr>`).join("");
    }
  }

  document.addEventListener("click", e => {
    if (!e.target.classList.contains("cancel-btn")) return;
    const id = e.target.dataset.id;
    const items = getAppointments();
    const item = items.find(a => a.id === id);
    if (item && confirm("Cancel this appointment?")) {
      item.status = "Cancelled";
      saveAppointments(items);
      render();
    }
  });

  document.addEventListener("change", e => {
    if (!e.target.classList.contains("status-update")) return;
    const items = getAppointments();
    const item = items.find(a => a.id === e.target.dataset.id);
    if (item) {
      item.status = e.target.value;
      saveAppointments(items);
      render();
    }
  });

  document.getElementById("appointmentSearch")?.addEventListener("input", render);
  document.getElementById("statusFilter")?.addEventListener("change", render);

  if (page === "admin-dashboard.html") {
    document.getElementById("doctorCount").textContent = doctors.length;
    document.getElementById("patientCount").textContent = getUsers().filter(u=>u.role==="patient").length;
    document.getElementById("appointmentCount").textContent = getAppointments().length;
    document.getElementById("adminDoctors").innerHTML = doctors.map(d => `<div class="admin-list-item"><div><strong>${escapeHTML(d.name)}</strong><small>${escapeHTML(d.department)} • ${escapeHTML(d.specialization)}</small></div><span class="badge confirmed">Active</span></div>`).join("");
    const patients = getUsers().filter(u=>u.role==="patient");
    document.getElementById("adminPatients").innerHTML = patients.length ? patients.map(p => `<div class="admin-list-item"><div><strong>${escapeHTML(p.name)}</strong><small>${escapeHTML(p.email)}</small></div><span class="badge neutral">Patient</span></div>`).join("") : `<div class="empty">No patients registered yet.</div>`;
  }
  render();
});
