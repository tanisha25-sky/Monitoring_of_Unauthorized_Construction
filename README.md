# AI-Based Unauthorized Construction Monitoring System for MCD

Full-stack **MERN** application (MongoDB, Express, React, Node) for monitoring unauthorized construction via drone surveys, with simulated AI detection, role-based access, interactive maps, and PDF reports.

## Tech Stack

**Frontend:** React 18 (Vite), Tailwind CSS, React Router, Axios, Chart.js, react-leaflet, jsPDF
**Backend:** Node.js, Express, MongoDB + Mongoose, JWT, Multer, bcryptjs
**Roles:** Admin, Survey Officer, Field Inspector

## Folder Structure

```
mcd-monitoring/
├── server/
│   ├── config/db.js
│   ├── middleware/{auth.js,roles.js,upload.js}
│   ├── models/{User.js,DroneSurvey.js,DetectionReport.js,Location.js,Alert.js}
│   ├── routes/{auth.js,users.js,surveys.js,reports.js,alerts.js,locations.js}
│   ├── controllers/...
│   ├── uploads/                # multer destination (gitignored)
│   ├── seed.js                 # dummy data
│   ├── server.js
│   ├── .env.example
│   └── package.json
└── client/
    ├── src/
    │   ├── components/         # Navbar, Sidebar, Charts, MapView, ThemeToggle
    │   ├── context/            # AuthContext, ThemeContext
    │   ├── pages/              # Landing, Login, Dashboard, Upload, LiveMonitor,
    │   │                       # Detections, Reports, AreaMap, Admin
    │   ├── utils/api.js
    │   └── App.jsx
    ├── index.html
    ├── tailwind.config.js
    ├── postcss.config.js
    ├── vite.config.js
    └── package.json
```

## Setup

### 1. Backend

```bash
cd server
cp .env.example .env          # fill MONGO_URI + JWT_SECRET
npm install
npm run seed                  # optional: insert dummy users + data
npm run dev                   # http://localhost:5000
```

### 2. Frontend

```bash
cd client
npm install
npm run dev                   # http://localhost:5173
```

### Demo accounts (after `npm run seed`)

| Role            | Email                   | Password   |
|-----------------|-------------------------|------------|
| Admin           | admin@mcd.gov.in        | admin123   |
| Survey Officer  | officer@mcd.gov.in      | officer123 |
| Field Inspector | inspector@mcd.gov.in    | inspect123 |

## API Overview

| Method | Endpoint                  | Access                  |
|--------|---------------------------|-------------------------|
| POST   | /api/auth/register        | Public                  |
| POST   | /api/auth/login           | Public                  |
| GET    | /api/auth/me              | Authenticated           |
| GET    | /api/users                | Admin                   |
| POST   | /api/surveys              | Officer/Admin (upload)  |
| GET    | /api/surveys              | Authenticated           |
| POST   | /api/reports              | Inspector/Admin         |
| GET    | /api/reports              | Authenticated           |
| GET    | /api/alerts               | Authenticated           |
| GET    | /api/locations            | Authenticated           |

## Deployment

- **Frontend → Vercel:** `cd client && vercel`. Set `VITE_API_URL` env to your backend URL.
- **Backend → Render / Railway:** New Web Service → root `server/` → build `npm install` → start `npm start`. Set `MONGO_URI`, `JWT_SECRET`, `CLIENT_ORIGIN`, `PORT`.

## AI Detection (Simulated)

`POST /api/surveys` accepts a current + previous drone image. The backend computes a mock similarity score and, if below threshold, creates a `DetectionReport` + `Alert` automatically with random risk level (low/medium/high). Replace `controllers/aiDetect.js` with a real model later.

## License

MIT
