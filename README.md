# MediFlow — Doctor Appointment Booking Platform

MediFlow is a full-stack healthcare platform that simplifies medical appointment scheduling. Patients can browse doctors by speciality, book appointments, and manage their profiles. Doctors and admins have dedicated panels to manage appointments and data.

## Live Links

- **Frontend (Patient):** [https://medi-flow-bice.vercel.app/](https://medi-flow-bice.vercel.app/)
- **Admin Panel:** [https://medi-flow-backende-ifq4.vercel.app/](https://medi-flow-backende-ifq4.vercel.app/)
- **Backend API:** [https://mediflow-xo0k.onrender.com](https://mediflow-xo0k.onrender.com)

---

## Features

### Patient
- Register / Login with JWT auth
- Browse doctors by speciality
- Book, view, and cancel appointments
- Edit profile with photo upload (Cloudinary)

### Admin
- Secure admin login
- Dashboard with stats (doctors, appointments, patients)
- Add new doctors with image upload
- View and cancel all appointments
- Manage doctors list and availability

### Doctor
- Doctor login
- Dashboard with earnings, appointments, patient count
- View and manage own appointments (complete / cancel)
- Edit profile (fees, address, availability)

---

## Tech Stack

| Layer | Tech |
|---|---|
| Frontend | React 19, Vite, Tailwind CSS, Framer Motion |
| Admin Panel | React 19, Vite, Tailwind CSS, Recharts |
| Backend | Node.js, Express 5, MongoDB, Mongoose |
| Auth | JWT, bcrypt |
| File Upload | Multer, Cloudinary |
| Database | MongoDB Atlas |

---

## Project Structure

```
MedFlow/
├── frontend/       # Patient-facing React app (port 5174)
├── admin/          # Admin & Doctor panel React app (port 5173)
└── backend/        # Express REST API (port 4000)
```

---

## Getting Started

### Prerequisites
- Node.js 18+
- MongoDB Atlas account
- Cloudinary account

### 1. Clone the repo
```bash
git clone https://github.com/shreya-2111/MediFlow.git
cd MediFlow
```

### 2. Backend setup
```bash
cd backend
npm install
```

Create `backend/.env`:
```env
PORT=4000
MONGODB_URI=your_mongodb_atlas_uri
JWT_SECRET=your_jwt_secret
CLOUDINARY_NAME=your_cloudinary_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_SECRET_KEY=your_cloudinary_secret
ADMIN_EMAIL=admin@medflow.com
ADMIN_PASSWORD=admin123
```

```bash
npm run dev
```

### 3. Frontend setup
```bash
cd frontend
npm install
```

Create `frontend/.env`:
```env
VITE_BACKEND_URL=http://localhost:4000
```

```bash
npm run dev
```

### 4. Admin panel setup
```bash
cd admin
npm install
```

Create `admin/.env`:
```env
VITE_BACKEND_URL=http://localhost:4000
```

```bash
npm run dev
```

---

## API Overview

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/user/register` | Register patient |
| POST | `/api/user/login` | Login patient |
| GET | `/api/user/get-profile` | Get patient profile |
| POST | `/api/user/update-profile` | Update patient profile |
| POST | `/api/user/book-appointment` | Book appointment |
| GET | `/api/user/appointments` | List patient appointments |
| POST | `/api/admin/login` | Admin login |
| GET | `/api/admin/dashboard` | Admin dashboard stats |
| POST | `/api/admin/add-doctor` | Add doctor |
| GET | `/api/admin/all-doctors` | List all doctors |
| POST | `/api/doctor/login` | Doctor login |
| GET | `/api/doctor/dashboard` | Doctor dashboard |
| GET | `/api/doctor/appointments` | Doctor appointments |
| POST | `/api/doctor/update-profile` | Update doctor profile |

---

## Contact

Built by [Shreya](https://github.com/shreya-2111) — Ahmedabad, Gujarat
