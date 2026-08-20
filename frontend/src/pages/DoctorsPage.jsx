import React, { useState, useEffect } from 'react';

function DoctorsPage() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchDoctors = async () => {
      try {
        const response = await fetch('http://localhost:5000/api/v1/doctors');
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const result = await response.json();
        setData(result);
        setLoading(false);
      } catch (err) {
        setError(err.message);
        setLoading(false);
      }
    };

    fetchDoctors();
  }, []);

  if (loading) return <p>Loading doctor information...</p>;
  if (error) return <p style={{ color: 'red' }}>Error loading doctors: {error}</p>;

  return (
    <div>
      <h1>Doctors List</h1>
      {data.map((doc) => (
        <div key={doc._id} className="card">
          <h3>Doctor Name: {doc.name}</h3>
          <p><strong>Specialisation:</strong> {doc.specialisation}</p>
          <p><strong>Availability:</strong> {doc.available ? 'Available' : 'Not Available'}</p>
        </div>
      ))}
    </div>
  );
}

export default DoctorsPage;
