import React, { useState, useEffect } from 'react';
import AppointmentCard from '../components/AppointmentCard';

function HomePage() {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch('http://localhost:5000/api/v1/appointments')
      .then(res => {
        if (!res.ok) throw new Error('Failed to fetch appointments');
        return res.json();
      })
      .then(data => {
        setAppointments(data);
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Loading appointments...</p>;
  if (error) return <p style={{ color: 'red' }}>Error: {error}</p>;

  return (
    <div>
      <h1>MedCare Plus - Home</h1>
      <h2>Appointments List</h2>
      {appointments.length === 0 ? (
        <p>No appointments found.</p>
      ) : (
        appointments.map(app => (
          <AppointmentCard
            key={app._id}
            patientName={app.patientName}
            doctorName={app.doctorName}
            date={app.date}
            timeSlot={app.timeSlot}
            status={app.status}
          />
        ))
      )}
    </div>
  );
}

export default HomePage;
