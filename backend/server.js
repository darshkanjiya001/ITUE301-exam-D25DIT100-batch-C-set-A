const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const Patient = require('./models/Patient');
const Doctor = require('./models/Doctor');
const Appointment = require('./models/Appointment');

const app = express();
app.use(cors());
app.use(express.json());

// Task 3: Custom requestLogger middleware: [METHOD] [PATH] [TIMESTAMP]
const requestLogger = (req, res, next) => {
  console.log(`[${req.method}] ${req.path} [${new Date().toISOString()}]`);
  next();
};
app.use(requestLogger);

// In-memory data for Task 3 & Task 4
const initialDoctors = [
  { _id: '1', name: 'Dr. Shubhash', specialisation: 'Cardiology', available: true },
  { _id: '2', name: 'Dr. Rajendra', specialisation: 'Neurology', available: false },
  { _id: '3', name: 'Dr. Pankaj', specialisation: 'Pediatrics', available: true }
];

let inMemoryAppointments = [
  { _id: '101', patientName: 'Darsh Kanjiya', doctorName: 'Dr. Shubhash', date: '2026-08-25', timeSlot: '10:00 AM', status: 'confirmed' }
];

// Task 5: Database Connection via .env
mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/medcare')
  .then(async () => {
    console.log('MongoDB Connected via .env');
    // Seed MongoDB so data appears in Mongo Compass immediately!
    try {
      const docCount = await Doctor.countDocuments();
      if (docCount === 0) {
        const doc1 = await Doctor.create({ name: 'Dr. Shubhash', email: 'shubhash@hospital.com', specialisation: 'Cardiology', available: true });
        const doc2 = await Doctor.create({ name: 'Dr. Rajendra', email: 'rajendra@hospital.com', specialisation: 'Neurology', available: false });
        const doc3 = await Doctor.create({ name: 'Dr. Pankaj', email: 'pankaj@hospital.com', specialisation: 'Pediatrics', available: true });

        const pat1 = await Patient.create({ name: 'Darsh Kanjiya', email: 'darsh@example.com', phone: '9876543210', bloodGroup: 'O+', age: 21 });

        await Appointment.create({
          patientId: pat1._id,
          doctorId: doc1._id,
          date: '2026-08-25',
          timeSlot: '10:00 AM',
          status: 'confirmed',
          reason: 'General Checkup'
        });
        console.log('Sample MongoDB data created in Compass!');
      }
    } catch (e) {
      console.log('Seed note:', e.message);
    }
  })
  .catch(err => console.error('MongoDB connection notice:', err.message));

// Task 3 Endpoints (/api/v1/...)
app.get('/api/v1/doctors', (req, res) => {
  res.status(200).json(initialDoctors);
});

app.get('/api/v1/appointments', (req, res) => {
  res.status(200).json(inMemoryAppointments);
});

app.post('/api/v1/appointments', async (req, res, next) => {
  try {
    const { patientName, doctorName, date, timeSlot } = req.body;
    
    // 1. Add to in-memory array for Task 3 frontend list
    const newApp = {
      _id: String(Date.now()),
      patientName,
      doctorName,
      date,
      timeSlot,
      status: 'pending'
    };
    inMemoryAppointments.push(newApp);

    // 2. Also save to MongoDB so it shows in MongoDB Compass for Task 5!
    let patient = await Patient.findOne({ name: patientName });
    if (!patient) {
      patient = await Patient.create({
        name: patientName,
        email: `${patientName.toLowerCase().replace(/\s+/g, '')}${Date.now()}@example.com`,
        phone: '9999999999',
        bloodGroup: 'O+',
        age: 22
      });
    }

    let doctor = await Doctor.findOne({ name: doctorName });
    if (!doctor) {
      doctor = await Doctor.create({
        name: doctorName,
        email: `${doctorName.toLowerCase().replace(/\s+/g, '')}@hospital.com`,
        specialisation: 'General Medicine',
        available: true
      });
    }

    await Appointment.create({
      patientId: patient._id,
      doctorId: doctor._id,
      date,
      timeSlot,
      status: 'pending',
      reason: 'Booked via Web Form'
    });

    res.status(201).json(newApp);
  } catch (err) {
    next(err);
  }
});

// Task 5: MongoDB Direct Operations & Validation Failure Demo Endpoint
app.post('/api/v1/db/patients', async (req, res, next) => {
  try {
    const patient = new Patient(req.body);
    await patient.save();
    res.status(201).json(patient);
  } catch (err) {
    next(err);
  }
});

// Task 3: Global Error Handling Middleware
app.use((err, req, res, next) => {
  console.error('Error encountered:', err.message);

  if (err.name === 'ValidationError') {
    return res.status(400).json({
      success: false,
      errorType: 'ValidationError',
      message: err.message
    });
  }

  res.status(500).json({
    success: false,
    errorType: 'ServerError',
    message: err.message || 'Internal Server Error'
  });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
