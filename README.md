# Yearwood Preparatory School - SIMS

A **School Information Management System (SIMS)** built with **React + Vite**.  
This system provides role-based access for **Parents** and **Staff**, enabling secure login, dashboards, attendance tracking, reports, and settings management.

---

## 🚀 Features
- **Home Page**: Entry point with role selection (Parent Portal / Staff Login).
- **Parent Portal**:
  - Login with email + password
  - Access to child progress reports
  - Settings for parent account
- **Staff Portal**:
  - Login with email + password
  - Dashboard overview
  - Attendance management
  - Reports generation
  - Add child records
  - Settings for staff account
- **Role-based Navigation**: Separate navbars for parents and staff.

---

## 🛠️ Tech Stack
- **Frontend**: React + Vite
- **Routing**: React Router DOM
- **Styling**: Inline styles (can be extended with CSS/SCSS)
- **Deployment**: Vercel

---

## 📂 Project Structure
src/
├── assets/
│   └── images/
│       └── YP-logo.png
├── components/
│   ├── ParentNavbar.jsx
│   └── StaffNavbar.jsx
├── pages/
│   ├── YearwoodPrepHome.jsx
│   ├── ParentPortal/
│   │   ├── ParentLogin.jsx
│   │   ├── ParentHome.jsx
│   │   ├── ParentProgress.jsx
│   │   └── ParentSettings.jsx
│   └── StaffPortal/
│       ├── StaffLogin.jsx
│       ├── Dashboard.jsx
│       ├── Attendance.jsx
│       ├── Reports.jsx
│       ├── Settings.jsx
│       └── AddChild.jsx
└── routes/
└── AppRoutes.jsx


---

## ⚙️ Setup Instructions

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/sims.git
   cd sims
Install dependecies
npm install

Run Locally
npm run dev

Build for production
npm run build

Preview Build
npm run preview

** Deployment (Vercel)
Push your project to GitHub.

Connect repo to Vercel.

Framework preset: Vite

Build command: vite build

Output directory: dist

**Notes
Signup and Forgot Password routes are currently disabled for stability.

Parent and Staff login redirect to their respective portals.

Future updates will include authentication, database integration, and polished UI.


---
