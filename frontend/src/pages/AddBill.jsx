import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../utils/api';

export default function AddBill() {
  const [formData, setFormData] = useState({
    patient: '',
    doctor: '',
    consultation: '',
    consultationFee: 0,
    laboratoryFee: 0,
    description: '',
  });
  const [patients, setPatients] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [consultations, setConsultations] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    fetchPatients();
    fetchDoctors();
  }, []);

  useEffect(() => {
    if (formData.patient) {
      fetchPatientConsultations(formData.patient);
    }
  }, [formData.patient]);

  const fetchPatients = async () => {
    try {
      const response = await api.get('/patients');
      setPatients(response.data);
    } catch (err) {
      console.error('Error fetching patients:', err);
    }
  };

  const fetchDoctors = async () => {
    try {
      const response = await api.get('/doctors');
      setDoctors(response.data);
    } catch (err) {
      console.error('Error fetching doctors:', err);
    }
  };

  const fetchPatientConsultations = async (patientId) => {
    try {
      const response = await api.get(`/consultations/patient/${patientId}`);
      setConsultations(response.data);
    } catch (err) {
      console.error('Error fetching consultations:', err);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: name === 'consultationFee' || name === 'laboratoryFee' ? parseFloat(value) || 0 : value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const submitData = {
        ...formData,
        totalAmount: formData.consultationFee + formData.laboratoryFee,
      };
      
      // Remove empty consultation field
      if (!submitData.consultation) {
        delete submitData.consultation;
      }

      await api.post('/bills', submitData);
      navigate('/bills');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to add bill');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white py-12">
      <div className="container mx-auto px-4 max-w-2xl">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Generate Bill</h1>

        {error && (
          <div className="mb-6 p-4 bg-red-100 text-red-700 rounded-lg">
            {error}
          </div>
        )}

        <div className="card border border-gray-200">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Patient <span className="text-red-600">*</span>
              </label>
              <select
                name="patient"
                value={formData.patient}
                onChange={handleChange}
                className="input-field"
                required
              >
                <option value="">Select Patient</option>
                {patients.map((p) => (
                  <option key={p._id} value={p._id}>
                    {p.patientName || `${p.fName} ${p.lName}`}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Doctor <span className="text-red-600">*</span>
              </label>
              <select
                name="doctor"
                value={formData.doctor}
                onChange={handleChange}
                className="input-field"
                required
              >
                <option value="">Select Doctor</option>
                {doctors.map((d) => (
                  <option key={d._id} value={d._id}>
                    Dr. {d.fName} {d.lName} ({d.specialization})
                  </option>
                ))}
              </select>
            </div>

            {consultations.length > 0 && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Related Consultation
                </label>
                <select
                  name="consultation"
                  value={formData.consultation}
                  onChange={handleChange}
                  className="input-field"
                >
                  <option value="">Select Consultation</option>
                  {consultations.map((c) => (
                    <option key={c._id} value={c._id}>
                      {new Date(c.consultationDate).toLocaleDateString()} - Fee: {c.consultationFee}
                    </option>
                  ))}
                </select>
              </div>
            )}

            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Consultation Fee
                </label>
                <input
                  type="number"
                  name="consultationFee"
                  value={formData.consultationFee}
                  onChange={handleChange}
                  className="input-field"
                  step="0.01"
                  min="0"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Laboratory Fee
                </label>
                <input
                  type="number"
                  name="laboratoryFee"
                  value={formData.laboratoryFee}
                  onChange={handleChange}
                  className="input-field"
                  step="0.01"
                  min="0"
                />
              </div>
            </div>

            <div className="bg-blue-50 p-4 rounded border border-blue-200">
              <p className="text-sm font-medium text-gray-700">
                Total Amount: <span className="text-lg font-bold text-blue-600">
                  {(formData.consultationFee + formData.laboratoryFee).toFixed(2)}
                </span>
              </p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Description
              </label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                className="input-field"
                rows="4"
                placeholder="Enter additional details..."
              ></textarea>
            </div>

            <div className="flex gap-4">
              <button
                type="submit"
                disabled={loading}
                className="btn-primary disabled:opacity-50"
              >
                {loading ? 'Generating...' : 'Generate Bill'}
              </button>
              <button
                type="button"
                onClick={() => navigate('/bills')}
                className="btn-secondary"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
