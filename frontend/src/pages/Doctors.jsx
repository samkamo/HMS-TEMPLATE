import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../utils/api';

export default function Doctors() {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchDoctors();
  }, []);

  const fetchDoctors = async () => {
    try {
      setLoading(true);
      const response = await api.get('/doctors');
      setDoctors(response.data);
      setError('');
    } catch (err) {
      console.error('Error fetching doctors:', err.response?.data || err.message);
      setError(err.response?.data?.message || 'Failed to fetch doctors');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this doctor?')) return;

    try {
      await api.delete(`/doctors/${id}`);
      setDoctors(doctors.filter((d) => d._id !== id));
    } catch (err) {
      setError('Failed to delete doctor');
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="text-gray-600">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white py-12">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Doctors</h1>
          <Link to="/doctors/add" className="btn-primary">
            Add Doctor
          </Link>
        </div>

        {error && (
          <div className="p-4 bg-red-100 text-red-700 rounded-lg mb-6">
            {error}
          </div>
        )}

        {doctors.length === 0 ? (
          <div className="card text-center py-8 border border-gray-200">
            <p className="text-gray-600">No doctors found</p>
            <Link to="/doctors/add" className="btn-primary mt-4 inline-block">
              Add Doctor
            </Link>
          </div>
        ) : (
          <div className="card border border-gray-200">
            <div className="table-container">
              <table className="table">
                <thead>
                  <tr>
                    <th>Doctor ID</th>
                    <th>Name</th>
                    <th>Specialization</th>
                    <th>Phone</th>
                    <th>Department</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {doctors.map((doctor) => (
                    <tr key={doctor._id}>
                      <td className="font-medium">{doctor.docId}</td>
                      <td>{`${doctor.fName} ${doctor.lName}`}</td>
                      <td>{doctor.specialization}</td>
                      <td>{doctor.telephone}</td>
                      <td>
                        {doctor.department?.name || 'N/A'}
                      </td>
                      <td className="flex gap-2">
                        <button className="text-primary-600 hover:text-primary-700 font-medium">
                          Edit
                        </button>
                        <button
                          onClick={() => handleDelete(doctor._id)}
                          className="text-red-600 hover:text-red-700 font-medium"
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
