document.addEventListener("DOMContentLoaded", () => {
  const doctors = JSON.parse(localStorage.getItem("doctors") || "[]");
  const grid = document.getElementById("doctorGrid");
  const select = document.getElementById("doctorSelect");

  function renderDoctors() {
    if (!grid) return;
    const search = (document.getElementById("doctorSearch")?.value || "").toLowerCase();
    const dep = document.getElementById("departmentFilter")?.value || "";
    const list = doctors.filter(d => (!dep || d.department === dep) && (!search || `${d.name} ${d.specialization} ${d.department}`.toLowerCase().includes(search)));
    grid.innerHTML = list.length ? list.map(d => `
      <article class="doctor-card">
        <div class="doctor-avatar">${d.name.replace("Dr. ","").split(" ").map(x=>x[0]).join("").slice(0,2)}</div>
        <span class="badge neutral">${escapeHTML(d.department)}</span>
        <h3>${escapeHTML(d.name)}</h3>
        <p><strong>Specialization:</strong> ${escapeHTML(d.specialization)}</p>
        <p><strong>Availability:</strong> ${escapeHTML(d.availability)}</p>
        <div class="doctor-meta"><span class="muted">Consultation</span><a class="btn btn-primary btn-sm" href="appointment.html?doctor=${encodeURIComponent(d.id)}">Book</a></div>
      </article>`).join("") : `<div class="empty full">No doctors found. Try another search.</div>`;
  }

  if (grid) {
    renderDoctors();
    document.getElementById("doctorSearch")?.addEventListener("input", renderDoctors);
    document.getElementById("departmentFilter")?.addEventListener("change", renderDoctors);
  }

  if (select) {
    select.innerHTML += doctors.map(d => `<option value="${d.id}">${escapeHTML(d.name)} — ${escapeHTML(d.department)}</option>`).join("");
    const params = new URLSearchParams(location.search);
    if (params.get("doctor")) select.value = params.get("doctor");
    const current = JSON.parse(localStorage.getItem("currentUser") || "null");
    if (current?.role === "patient") {
      document.getElementById("patientName").value = current.name;
      document.getElementById("patientEmail").value = current.email;
    }
    function syncDoctor() {
      const d = doctors.find(x => x.id === select.value);
      document.getElementById("department").value = d ? d.department : "";
    }
    select.addEventListener("change", syncDoctor);
    syncDoctor();

    const dateInput = document.getElementById("appointmentDate");
    const today = new Date();
    const localToday = new Date(today.getTime() - today.getTimezoneOffset()*60000).toISOString().split("T")[0];
    dateInput.min = localToday;

    document.getElementById("appointmentForm").addEventListener("submit", e => {
      e.preventDefault();
      const name = document.getElementById("patientName").value.trim();
      const email = document.getElementById("patientEmail").value.trim().toLowerCase();
      const doctor = doctors.find(d => d.id === select.value);
      const date = dateInput.value;
      const time = document.getElementById("appointmentTime").value;
      if (!name || !email || !doctor || !date || !time) return showMessage("message", "Please complete all required appointment fields.", "error");
      if (date < dateInput.min) return showMessage("message", "Please choose today or a future date.", "error");

      const appointments = getAppointments();
      const clash = appointments.some(a => a.doctorId === doctor.id && a.date === date && a.time === time && a.status !== "Cancelled");
      if (clash) return showMessage("message", "That doctor already has an appointment at this time. Please choose another slot.", "error");

      appointments.push({
        id:"A" + Date.now(), patientName:name, patientEmail:email, doctorId:doctor.id, doctorName:doctor.name,
        department:doctor.department, date, time, reason:document.getElementById("reason").value.trim(),
        status:"Pending", createdAt:new Date().toISOString().split("T")[0]
      });
      saveAppointments(appointments);
      showMessage("message", "Appointment booked successfully! Your status is Pending.", "success");
      e.target.reset(); syncDoctor();
      if (current?.role === "patient") {
        document.getElementById("patientName").value = current.name;
        document.getElementById("patientEmail").value = current.email;
      }
    });
  }
});
