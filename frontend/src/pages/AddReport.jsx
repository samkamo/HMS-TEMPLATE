import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../utils/api';

export default function AddReport() {
  const [formData, setFormData] = useState({
    patient: '',
    doctor: '',
    consultation: '',
    bill: '',
    reportType: 'Laboratory',
    reportTitle: '',
    findings: '',
    recommendation: '',
    laboratoryFee: 0,
  });
  const [patients, setPatients] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [consultations, setConsultations] = useState([]);
  const [bills, setBills] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    fetchPatients();
    fetchDoctors();
    fetchBills();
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

  const fetchBills = async () => {
    try {
      const response = await api.get('/bills');
      setBills(response.data);
    } catch (err) {
      console.error('Error fetching bills:', err);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: name === 'laboratoryFee' ? parseFloat(value) || 0 : value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const submitData = { ...formData };
      if (!submitData.consultation) {
        delete submitData.consultation;
      }
      if (!submitData.doctor) {
        delete submitData.doctor;
      }
      if (!submitData.bill) {
        delete submitData.bill;
      }

      await api.post('/reports', submitData);
      navigate('/reports');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to add report');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white py-12">
      <div className="container mx-auto px-4 max-w-2xl">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Add Medical Report</h1>

        {error && (
          <div className="mb-6 p-4 bg-red-100 text-red-700 rounded-lg">
            {error}
          </div>
        )}

        <div className="card border border-gray-200">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-4">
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
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Report Type <span className="text-red-600">*</span>
                </label>
                <select
                  name="reportType"
                  value={formData.reportType}
                  onChange={handleChange}
                  className="input-field"
                  required
                >
                  <option value="Laboratory">Laboratory</option>
                  <option value="Imaging">Imaging</option>
                  <option value="Pathology">Pathology</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Assigned Bill
                </label>
                <select
                  name="bill"
                  value={formData.bill}
                  onChange={handleChange}
                  className="input-field"
                >
                  <option value="">Select Bill (Optional)</option>
                  {bills.map((b) => (
                    <option key={b._id} value={b._id}>
                      {b.billNumber} - {b.patient?.patientName || `${b.patient?.fName} ${b.patient?.lName}`} - ₪{b.totalAmount}
                    </option>
                  ))}
                </select>
              </div>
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
                      {new Date(c.consultationDate).toLocaleDateString()} - {c.diagnosis || 'No diagnosis'}
                    </option>
                  ))}
                </select>
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Report Title <span className="text-red-600">*</span>
              </label>
              <input
                type="text"
                name="reportTitle"
                value={formData.reportTitle}
                onChange={handleChange}
                className="input-field"
                placeholder="e.g., Blood Test Report"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Findings <span className="text-red-600">*</span>
              </label>
              <textarea
                name="findings"
                value={formData.findings}
                onChange={handleChange}
                className="input-field"
                rows="4"
                placeholder="Detailed findings from the report..."
                required
              ></textarea>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Recommendation
              </label>
              <textarea
                name="recommendation"
                value={formData.recommendation}
                onChange={handleChange}
                className="input-field"
                rows="3"
                placeholder="Clinical recommendations..."
              ></textarea>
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

            <div className="flex gap-4">
              <button
                type="submit"
                disabled={loading}
                className="btn-primary disabled:opacity-50"
              >
                {loading ? 'Adding...' : 'Add Report'}
              </button>
              <button
                type="button"
                onClick={() => navigate('/reports')}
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
