# Hospital Appointment System (MedCare Plus)

## Overview
Full-stack web application built with React, Express.js, and MongoDB for MedCare Plus Hospital.

## Repository Structure
```text
itue301-exam-[roll-number]-[batch]/
│
├── frontend/
│   ├── src/
│   └── package.json
│
├── backend/
│   ├── models/
│   ├── server.js
│   └── package.json
│
├── .env.example
├── .gitignore
└── README.md
```

## Setup & Run Instructions

### 1. MongoDB Setup
Make sure MongoDB is installed and running locally on port `27017` (or provide a remote connection string in `.env`).

### 2. Environment Variables
Create a `.env` file in the `backend/` directory based on `.env.example`:
```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/medcare
```

### 3. Backend Setup
```bash
cd backend
npm install
node server.js
```
*(Server runs on http://localhost:5000)*

### 4. Frontend Setup
```bash
cd frontend
npm install
npm run dev
```
*(App runs on http://localhost:5173)*

## PDF Report Screenshots Required
1. **React Application**: Screenshot of the app running at `http://localhost:5173/doctors`.
2. **REST API**: Screenshot of Postman/Thunder Client hitting `GET http://localhost:5000/api/v1/doctors`.
3. **MongoDB**: Screenshot of MongoDB Compass showing the `medcare` database and collection schemas.
