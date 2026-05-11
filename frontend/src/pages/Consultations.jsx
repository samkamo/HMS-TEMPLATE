import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../utils/api';

export default function Consultations() {
  const [consultations, setConsultations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchConsultations();
  }, []);

  const fetchConsultations = async () => {
    try {
      setLoading(true);
      const response = await api.get('/consultations');
      setConsultations(response.data);
      setError('');
    } catch (err) {
      setError('Failed to fetch consultations');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this consultation?')) return;

    try {
      await api.delete(`/consultations/${id}`);
      setConsultations(consultations.filter((c) => c._id !== id));
    } catch (err) {
      setError('Failed to delete consultation');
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
          <h1 className="text-3xl font-bold text-gray-900">Consultations</h1>
          <Link to="/consultations/add" className="btn-primary">
            Record Consultation
          </Link>
        </div>

        {error && (
          <div className="p-4 bg-red-100 text-red-700 rounded-lg mb-6">
            {error}
          </div>
        )}

        {consultations.length === 0 ? (
          <div className="card text-center py-8 border border-gray-200">
            <p className="text-gray-600">No consultations found</p>
            <Link to="/consultations/add" className="btn-primary mt-4 inline-block">
              Record First Consultation
            </Link>
          </div>
        ) : (
          <div className="card border border-gray-200">
            <div className="table-container">
              <table className="table">
                <thead>
                  <tr>
                    <th>Date</th>
                    <th>Patient</th>
                    <th>Doctor</th>
                    <th>Fee</th>
                    <th>Diagnosis</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {consultations.map((consultation) => (
                    <tr key={consultation._id}>
                      <td className="text-sm">
                        {new Date(consultation.consultationDate).toLocaleDateString()}
                      </td>
                      <td className="text-sm">
                        {consultation.patient?.patientName || `${consultation.patient?.fName} ${consultation.patient?.lName}`}
                      </td>
                      <td className="text-sm">
                        Dr. {consultation.doctor?.fName} {consultation.doctor?.lName}
                      </td>
                      <td className="text-sm font-semibold text-blue-600">
                        {consultation.consultationFee}
                      </td>
                      <td className="text-sm truncate">{consultation.diagnosis || 'N/A'}</td>
                      <td className="text-sm">
                        <span className="px-2 py-1 rounded text-xs font-semibold bg-green-100 text-green-800">
                          {consultation.status}
                        </span>
                      </td>
                      <td className="text-sm space-y-1">
                        <Link to={`/consultations/${consultation._id}`} className="text-blue-600 hover:text-blue-700 font-medium text-xs block">
                          View
                        </Link>
                        <button
                          onClick={() => handleDelete(consultation._id)}
                          className="text-red-600 hover:text-red-700 font-medium text-xs"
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
