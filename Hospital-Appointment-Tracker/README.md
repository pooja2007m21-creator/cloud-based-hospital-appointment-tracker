# Hospital Appointment Tracking System

A beginner-friendly Web Technology mini project built with **HTML5, CSS3 and Vanilla JavaScript**.

## Features

- Responsive hospital home page
- Patient registration and login
- Sample doctor directory with search/filter
- Appointment booking with doctor/date/time selection
- Appointment status tracking: Pending, Confirmed, Completed, Cancelled
- Patient dashboard with appointment cancellation
- Doctor dashboard for appointment status management
- Admin dashboard for doctors, patients and appointment records
- Search and status filters
- Client-side form validation
- `localStorage` data persistence
- No backend or external libraries required

## Folder structure

```text
Hospital-Appointment-Tracker/
├── index.html
├── login.html
├── register.html
├── doctors.html
├── appointment.html
├── patient-dashboard.html
├── doctor-dashboard.html
├── admin-dashboard.html
├── css/
│   └── style.css
├── js/
│   ├── script.js
│   ├── auth.js
│   ├── appointment.js
│   └── dashboard.js
└── README.md
```

## How to run

1. Download/extract the project.
2. Open `index.html` in a modern browser.
3. No server, database or installation is required.
4. For the most reliable browser behavior, you may optionally use VS Code Live Server.

## Demo accounts

| Role | Email | Password |
|---|---|---|
| Patient | patient@example.com | patient123 |
| Doctor | doctor@example.com | doctor123 |
| Admin | admin@example.com | admin123 |

## Viva explanation

### 1. HTML5
Each page uses semantic HTML elements such as `header`, `nav`, `main`, `section`, `article`, `form`, `table` and `footer`.

### 2. CSS3
The stylesheet uses CSS Grid, Flexbox, media queries, CSS variables, responsive layouts, cards, badges and buttons.

### 3. Vanilla JavaScript
JavaScript handles:
- form validation
- login and registration
- doctor filtering
- appointment creation
- status changes
- cancellation
- dashboard rendering

### 4. localStorage
The browser stores:
- `users`
- `doctors`
- `appointments`
- `currentUser`

This makes the project work without a backend.

### Important academic note
All people, contact details and appointment records are fictional sample data. This project is intended for demonstration and learning only; it is not a real medical system.
