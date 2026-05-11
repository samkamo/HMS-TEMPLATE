import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../utils/api';

export default function Students() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    try {
      setLoading(true);
      const response = await api.get('/students');
      setStudents(response.data);
      setError('');
    } catch (err) {
      setError('Failed to fetch students');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this student?')) return;
    try {
      await api.delete(`/students/${id}`);
      setStudents(students.filter((s) => s._id !== id));
    } catch (err) {
      setError('Failed to delete student');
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
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900">Students</h1>
          <Link to="/students/add" className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-medium">
            + Add Student
          </Link>
        </div>

        {error && (
          <div className="p-4 bg-red-100 text-red-700 rounded-lg mb-6">
            {error}
          </div>
        )}

        {students.length === 0 ? (
          <div className="bg-white rounded-lg shadow-md p-12 text-center">
            <p className="text-gray-600 mb-4">No students found</p>
            <Link to="/students/add" className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-medium inline-block">
              Add First Student
            </Link>
          </div>
        ) : (
          <div className="grid gap-6">
            {students.map((student) => (
              <div key={student._id} className="bg-white rounded-lg p-6 border border-gray-200">
                <div className="grid md:grid-cols-4 gap-4 mb-4">
                  <div>
                    <p className="text-gray-600 text-sm">Full Name</p>
                    <p className="font-bold text-lg">{student.full_name}</p>
                  </div>
                  <div>
                    <p className="text-gray-600 text-sm">Class</p>
                    <p className="font-bold text-lg">{student.class}</p>
                  </div>
                  <div>
                    <p className="text-gray-600 text-sm">Parent Phone</p>
                    <p className="font-bold text-lg">{student.parent_phone}</p>
                  </div>
                  <div>
                    <p className="text-gray-600 text-sm">Registered</p>
                    <p className="font-bold text-lg">{new Date(student.createdAt).toLocaleDateString()}</p>
                  </div>
                </div>
                <div className="flex gap-3 justify-end">
                  <button
                    onClick={() => handleDelete(student._id)}
                    className="text-red-600 hover:text-red-700 font-medium text-sm px-4 py-2 bg-red-50 rounded"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
