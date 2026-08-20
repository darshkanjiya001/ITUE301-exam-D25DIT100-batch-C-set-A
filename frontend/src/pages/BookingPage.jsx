import React, { useState } from 'react';

function BookingPage() {
  const [formData, setFormData] = useState({
    patientName: '',
    doctorName: '',
    date: '',
    timeSlot: ''
  });
  const [message, setMessage] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('http://localhost:5000/api/v1/appointments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      if (response.ok) {
        setMessage(`Success! Appointment booked for ${formData.patientName}`);
        setFormData({ patientName: '', doctorName: '', date: '', timeSlot: '' });
      } else {
        setMessage('Error saving appointment');
      }
    } catch (err) {
      setMessage('Failed to connect to server');
    }
  };

  return (
    <div>
      <h1>Book an Appointment</h1>
      {message && <p style={{ color: 'green', fontWeight: 'bold' }}>{message}</p>}
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Patient Name:</label>
          <input 
            type="text" 
            name="patientName" 
            value={formData.patientName} 
            onChange={handleChange} 
            required 
          />
        </div>
        <div className="form-group">
          <label>Doctor Name:</label>
          <input 
            type="text" 
            name="doctorName" 
            value={formData.doctorName} 
            onChange={handleChange} 
            required 
          />
        </div>
        <div className="form-group">
          <label>Date:</label>
          <input 
            type="date" 
            name="date" 
            value={formData.date} 
            onChange={handleChange} 
            required 
          />
        </div>
        <div className="form-group">
          <label>Time Slot:</label>
          <input 
            type="text" 
            name="timeSlot" 
            value={formData.timeSlot} 
            onChange={handleChange} 
            placeholder="e.g. 10:00 AM" 
            required 
          />
        </div>
        <button type="submit">Submit</button>
      </form>

      <div style={{ marginTop: '20px', padding: '10px', background: '#e9ecef' }}>
        <h3>Live Form Preview</h3>
        <p><strong>Patient Name Live Preview:</strong> {formData.patientName || 'None'}</p>
        <p><strong>Doctor Selected Live Preview:</strong> {formData.doctorName || 'None'}</p>
      </div>
    </div>
  );
}

export default BookingPage;
