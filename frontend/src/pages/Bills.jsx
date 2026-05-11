import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../utils/api';

export default function Bills() {
  const [bills, setBills] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchBills();
  }, []);

  const fetchBills = async () => {
    try {
      setLoading(true);
      const response = await api.get('/bills');
      setBills(response.data);
      setError('');
    } catch (err) {
      setError('Failed to fetch bills');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this bill?')) return;

    try {
      await api.delete(`/bills/${id}`);
      setBills(bills.filter((b) => b._id !== id));
    } catch (err) {
      setError('Failed to delete bill');
    }
  };

  const handleMarkAsPaid = async (id) => {
    try {
      const response = await api.put(`/bills/${id}/mark-paid`);
      setBills(bills.map((b) => (b._id === id ? response.data : b)));
    } catch (err) {
      setError('Failed to update bill status');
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
          <h1 className="text-3xl font-bold text-gray-900">Bills</h1>
          <Link to="/bills/add" className="btn-primary">
            Generate Bill
          </Link>
        </div>

        {error && (
          <div className="p-4 bg-red-100 text-red-700 rounded-lg mb-6">
            {error}
          </div>
        )}

        {bills.length === 0 ? (
          <div className="card text-center py-8 border border-gray-200">
            <p className="text-gray-600">No bills found</p>
            <Link to="/bills/add" className="btn-primary mt-4 inline-block">
              Generate First Bill
            </Link>
          </div>
        ) : (
          <div className="card border border-gray-200">
            <div className="table-container">
              <table className="table">
                <thead>
                  <tr>
                    <th>Bill Number</th>
                    <th>Patient</th>
                    <th>Doctor</th>
                    <th>Consultation Fee</th>
                    <th>Lab Fee</th>
                    <th>Total Amount</th>
                    <th>Status</th>
                    <th>Date</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {bills.map((bill) => (
                    <tr key={bill._id}>
                      <td className="font-medium text-sm">{bill.billNumber}</td>
                      <td className="text-sm">
                        {bill.patient?.patientName || `${bill.patient?.fName} ${bill.patient?.lName}`}
                      </td>
                      <td className="text-sm">
                        {bill.doctor ? `Dr. ${bill.doctor.fName} ${bill.doctor.lName}` : 'N/A'}
                      </td>
                      <td className="text-sm">{bill.consultationFee}</td>
                      <td className="text-sm">{bill.laboratoryFee}</td>
                      <td className="text-sm font-bold text-blue-600">{bill.totalAmount}</td>
                      <td className="text-sm">
                        <span
                          className={`px-2 py-1 rounded text-xs font-semibold ${
                            bill.paymentStatus === 'Paid'
                              ? 'bg-green-100 text-green-800'
                              : bill.paymentStatus === 'Partial'
                              ? 'bg-yellow-100 text-yellow-800'
                              : 'bg-red-100 text-red-800'
                          }`}
                        >
                          {bill.paymentStatus}
                        </span>
                      </td>
                      <td className="text-sm">{new Date(bill.createdAt).toLocaleDateString()}</td>
                      <td className="text-sm space-y-1">
                        <Link to={`/bills/${bill._id}`} className="text-blue-600 hover:text-blue-700 font-medium text-xs block">
                          View
                        </Link>
                        {bill.paymentStatus !== 'Paid' && (
                          <button
                            onClick={() => handleMarkAsPaid(bill._id)}
                            className="text-green-600 hover:text-green-700 font-medium text-xs block"
                          >
                            Mark Paid
                          </button>
                        )}
                        <button
                          onClick={() => handleDelete(bill._id)}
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
