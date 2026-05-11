import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../utils/api';

export default function Patients() {
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchPatients();
  }, []);

  const fetchPatients = async () => {
    try {
      setLoading(true);
      const response = await api.get('/patients');
      setPatients(response.data);
      setError('');
    } catch (err) {
      setError('Failed to fetch patients');
      console.error(err);
    } finally {
      setLoading(false);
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
          <h1 className="text-3xl font-bold text-gray-900">Patients</h1>
          <Link to="/patients/add" className="btn-primary">
            Add Patient
          </Link>
        </div>

        {error && (
          <div className="p-4 bg-red-100 text-red-700 rounded-lg mb-6">
            {error}
          </div>
        )}

        {patients.length === 0 ? (
          <div className="card text-center py-8 border border-gray-200">
            <p className="text-gray-600">No patients found</p>
            <Link to="/patients/add" className="btn-primary mt-4 inline-block">
              Add Patient
            </Link>
          </div>
        ) : (
          <div className="card border border-gray-200">
            <div className="table-container">
              <table className="table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Phone</th>
                    <th>Address</th>
                    <th>Gender</th>
                    <th>Registration Date</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {patients.map((patient) => (
                    <tr key={patient._id}>
                      <td className="font-medium">
                        {patient.patientName || `${patient.fName} ${patient.lName}`}
                      </td>
                      <td>{patient.telephone}</td>
                      <td>{patient.address}</td>
                      <td>{patient.gender}</td>
                      <td>
                        {new Date(patient.registrationDate).toLocaleDateString()}
                      </td>
                      <td>
                        <button className="text-primary-600 hover:text-primary-700 font-medium">
                          View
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
