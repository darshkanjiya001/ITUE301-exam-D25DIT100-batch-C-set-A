const mongoose = require('mongoose');

const patientSchema = new mongoose.Schema({
  name: { type: String, required: [true, 'Name is required'] },
  email: { type: String, required: [true, 'Email is required'], unique: true },
  phone: { type: String },
  bloodGroup: { 
    type: String, 
    enum: {
      values: ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'],
      message: 'Invalid blood group'
    }
  },
  age: { type: Number }
});

module.exports = mongoose.model('Patient', patientSchema);
