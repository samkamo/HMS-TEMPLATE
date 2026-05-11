import { useState, useEffect } from 'react';
import api from '../utils/api';

export default function Reports() {
  const [report, setReport] = useState(null);
  const [filters, setFilters] = useState({
    start_date: '',
    end_date: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters({ ...filters, [name]: value });
  };

  const handleGenerateReport = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const params = new URLSearchParams();
      if (filters.start_date) params.append('start_date', filters.start_date);
      if (filters.end_date) params.append('end_date', filters.end_date);

      const response = await api.get(`/reports/payments?${params.toString()}`);
      setReport(response.data);
    } catch (err) {
      setError('Failed to generate report');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">Payment Reports</h1>

        <div className="bg-white rounded-lg p-8 mb-8 border border-gray-200">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Generate Report</h2>

          <form onSubmit={handleGenerateReport} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Start Date
                </label>
                <input
                  type="date"
                  name="start_date"
                  value={filters.start_date}
                  onChange={handleFilterChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  End Date
                </label>
                <input
                  type="date"
                  name="end_date"
                  value={filters.end_date}
                  onChange={handleFilterChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-medium disabled:opacity-50"
            >
              {loading ? 'Generating Report...' : 'Generate Report'}
            </button>
          </form>
        </div>

        {error && (
          <div className="p-4 bg-red-100 text-red-700 rounded-lg mb-6">
            {error}
          </div>
        )}

        {report && (
          <div className="bg-white rounded-lg p-8 border border-gray-200">
            <div className="mb-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-2">Summary</h2>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-blue-50 p-6 rounded-lg border border-blue-200">
                  <p className="text-gray-600 text-sm mb-1">Total Payments</p>
                  <p className="text-4xl font-bold text-blue-600">
                    {report.payments?.length || 0}
                  </p>
                </div>
                <div className="bg-green-50 p-6 rounded-lg border border-green-200">
                  <p className="text-gray-600 text-sm mb-1">Total Amount</p>
                  <p className="text-4xl font-bold text-green-600">
                    RWF {(report.totalAmount || 0).toLocaleString()}
                  </p>
                </div>
              </div>
            </div>

            {report.payments && report.payments.length > 0 ? (
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Payment Details</h3>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-blue-600 text-white">
                      <tr>
                        <th className="px-6 py-3 text-left text-sm font-medium">Student</th>
                        <th className="px-6 py-3 text-left text-sm font-medium">Amount (KES)</th>
                        <th className="px-6 py-3 text-left text-sm font-medium">Payment Date</th>
                        <th className="px-6 py-3 text-left text-sm font-medium">Class</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {report.payments.map((payment) => (
                        <tr key={payment._id} className="hover:bg-gray-50">
                          <td className="px-6 py-3 text-sm font-medium text-gray-900">
                            {payment.student_id?.full_name || 'Unknown'}
                          </td>
                          <td className="px-6 py-3 text-sm font-bold text-blue-600">
                            {payment.amount?.toLocaleString() || '0'}
                          </td>
                          <td className="px-6 py-3 text-sm text-gray-700">
                            {payment.payment_date ? new Date(payment.payment_date).toLocaleDateString() : 'N/A'}
                          </td>
                          <td className="px-6 py-3 text-sm text-gray-700">
                            {payment.student_id?.class || 'N/A'}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ) : (
              <div className="text-center py-8">
                <p className="text-gray-600">No payments found for the selected date range</p>
              </div>
            )}

            <div className="mt-8 flex gap-4">
              <button
                onClick={() => window.print()}
                className="flex-1 bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg font-medium"
              >
                🖨️ Print Report
              </button>
              <button
                onClick={() => setReport(null)}
                className="flex-1 bg-gray-400 hover:bg-gray-500 text-white px-6 py-2 rounded-lg font-medium"
              >
                Clear
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
