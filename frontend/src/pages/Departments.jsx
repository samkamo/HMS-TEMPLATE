import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../utils/api';

export default function Departments() {
  const [departments, setDepartments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchDepartments();
  }, []);

  const fetchDepartments = async () => {
    try {
      setLoading(true);
      const response = await api.get('/departments');
      setDepartments(response.data);
      setError('');
    } catch (err) {
      console.error('Error fetching departments:', err.response?.data || err.message);
      setError(err.response?.data?.message || 'Failed to fetch departments');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this department?')) return;

    try {
      await api.delete(`/departments/${id}`);
      setDepartments(departments.filter((d) => d._id !== id));
    } catch (err) {
      setError('Failed to delete department');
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
          <h1 className="text-3xl font-bold text-gray-900">Departments</h1>
          <Link to="/departments/add" className="btn-primary">
            Add Department
          </Link>
        </div>

        {error && (
          <div className="p-4 bg-red-100 text-red-700 rounded-lg mb-6">
            {error}
          </div>
        )}

        {departments.length === 0 ? (
          <div className="card text-center py-8 border border-gray-200">
            <p className="text-gray-600">No departments found</p>
            <Link to="/departments/add" className="btn-primary mt-4 inline-block">
              Add Department
            </Link>
          </div>
        ) : (
          <div className="card border border-gray-200">
            <div className="table-container">
              <table className="table">
                <thead>
                  <tr>
                    <th>Code</th>
                    <th>Name</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {departments.map((dept) => (
                    <tr key={dept._id}>
                      <td className="font-medium">{dept.departmentCode}</td>
                      <td>{dept.departmentName}</td>
                      <td className="flex gap-2">
                        <button className="text-blue-600 hover:text-blue-700 font-medium text-sm">
                          Edit
                        </button>
                        <button
                          onClick={() => handleDelete(dept._id)}
                          className="text-red-600 hover:text-red-700 font-medium text-sm"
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
