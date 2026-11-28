# Network Dashboard

A simple full-stack web application to monitor network devices. This project demonstrates:

- Node.js + Express.js backend
- MongoDB + Mongoose for data storage
- RESTful API (CRUD operations)
- Frontend with HTML, CSS, JavaScript (Fetch API)
- Automatic device status checking using `ping`
- Environment variables with `.env`
- Modern and responsive dashboard UI

---

## Features

- Add new devices (Name + IP address)
- Edit device information inline
- Delete devices with confirmation
- Automatic status check (online/offline)
- Responsive and modern dashboard UI
- Real-time updates every 30 seconds

---

## Project Structure

network-dashboard/
│
├── backend/
│ ├── server.js
│ ├── .env
│ ├── package.json
│ ├── config/
│ │ └── db.js
│ ├── controllers/
│ │ └── deviceController.js
│ ├── models/
│ │ └── Device.js
│ ├── routes/
│ │ └── deviceRoutes.js
│ └── utils/
│ └── validateIP.js
│
├── frontend/
│ ├── index.html
│ ├── style.css
│ └── script.js
│
└── README.md

## Setup (local)
1. Install Node.js (v16+ recommended).
2. Clone or extract project.
3. Run `npm install` to install dependencies.
4. Copy `.env.example` to `.env` and set `MONGO_URI` and optionally `PORT`.
5. Start the server:
   - Development: `npm run dev` (requires nodemon)
   - Production: `npm start`
6. Open browser at `http://localhost:3000`

## .env (example)
```
PORT=3000
MONGO_URI=mongodb+srv://<username>:<password>@cluster0.example.mongodb.net/NetworkDB?retryWrites=true&w=majority
APP_NAME=NetworkMonitor
```

## Notes for students / teachers
- Do NOT commit your `.env` file to GitHub.
- This project is intentionally simple for pedagogy.
- Extensions: add authentication, pinging devices, history of status changes, charts (Chart.js).
"# NetDashboard2026" 
