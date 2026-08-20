import React from 'react';

function AppointmentCard({ patientName, doctorName, date, timeSlot, status }) {
  const getStatusClass = (status) => {
    if (status === 'confirmed') return 'status-confirmed';
    if (status === 'pending') return 'status-pending';
    if (status === 'cancelled') return 'status-cancelled';
    return '';
  };

  return (
    <div className="card">
      <h3>Appointment Details</h3>
      <p><strong>Patient:</strong> {patientName}</p>
      <p><strong>Doctor:</strong> {doctorName}</p>
      <p><strong>Date:</strong> {date}</p>
      <p><strong>Time Slot:</strong> {timeSlot}</p>
      <p>
        <strong>Status:</strong>{' '}
        <span className={getStatusClass(status)}>{status}</span>
      </p>
    </div>
  );
}

export default AppointmentCard;
