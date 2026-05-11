import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';

export default function Dashboard() {
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900">
            Welcome, {user?.name || user?.email}
          </h1>
          <p className="text-gray-600 mt-2">School Fee Management System</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Link
            to="/students"
            className="bg-white rounded-lg p-6 cursor-pointer border border-gray-200"
          >
            <h3 className="text-lg font-bold text-gray-800">Students</h3>
            <p className="text-gray-600 text-sm mt-1">Manage student records</p>
          </Link>

          <Link
            to="/payments"
            className="bg-white rounded-lg p-6 cursor-pointer border border-gray-200"
          >
            <h3 className="text-lg font-bold text-gray-800">Payments</h3>
            <p className="text-gray-600 text-sm mt-1">Track fee payments</p>
          </Link>

          <Link
            to="/reports"
            className="bg-white rounded-lg p-6 cursor-pointer border border-gray-200"
          >
            <h3 className="text-lg font-bold text-gray-800">Reports</h3>
            <p className="text-gray-600 text-sm mt-1">Generate reports</p>
          </Link>

          <Link
            to="/students/add"
            className="bg-white rounded-lg p-6 cursor-pointer border border-gray-200"
          >
            <h3 className="text-lg font-bold text-gray-800">Add Student</h3>
            <p className="text-gray-600 text-sm mt-1">Register new student</p>
          </Link>

          <Link
            to="/payments/add"
            className="bg-white rounded-lg p-6 cursor-pointer border border-gray-200"
          >
            <h3 className="text-lg font-bold text-gray-800">Record Payment</h3>
            <p className="text-gray-600 text-sm mt-1">Log new payment</p>
          </Link>
        </div>
      </div>
    </div>
  );
}
