import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Home() {
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-20">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-gray-900 mb-4">
            School Fee Management System
          </h1>
          <p className="text-xl text-gray-700 mb-8 max-w-2xl mx-auto">
            Efficiently manage student records, track fee payments, and generate comprehensive payment reports all in one platform.
          </p>

          {!user && (
            <div className="flex gap-4 justify-center">
              <Link to="/login" className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-medium text-lg">
                Login
              </Link>
              <Link to="/register" className="bg-white hover:bg-gray-100 text-blue-600 px-8 py-3 rounded-lg font-medium text-lg border-2 border-blue-600">
                Register
              </Link>
            </div>
          )}
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
          <div className="bg-white rounded-lg p-8 border border-gray-200">
            <h3 className="text-2xl font-bold text-gray-800 mb-2">Student Management</h3>
            <p className="text-gray-600">
              Register and manage student records with class information and parent contact details.
            </p>
          </div>

          <div className="bg-white rounded-lg p-8 border border-gray-200">
            <h3 className="text-2xl font-bold text-gray-800 mb-2">Payment Tracking</h3>
            <p className="text-gray-600">
              Record and track all fee payments with automatic date tracking and student linking.
            </p>
          </div>

          <div className="bg-white rounded-lg p-8 border border-gray-200">
            <h3 className="text-2xl font-bold text-gray-800 mb-2">Report Generation</h3>
            <p className="text-gray-600">
              Generate detailed payment reports filtered by date range with total amount calculations.
            </p>
          </div>

          <div className="bg-white rounded-lg p-8 border border-gray-200">
            <h3 className="text-2xl font-bold text-gray-800 mb-2">Secure Access</h3>
            <p className="text-gray-600">
              Role-based authentication with secure login and logout functionality.
            </p>
          </div>

          <div className="bg-white rounded-lg p-8 border border-gray-200">
            <h3 className="text-2xl font-bold text-gray-800 mb-2">Clean Interface</h3>
            <p className="text-gray-600">
              Intuitive and responsive design built with Tailwind CSS for seamless experience.
            </p>
          </div>

          <div className="bg-white rounded-lg p-8 border border-gray-200">
            <h3 className="text-2xl font-bold text-gray-800 mb-2">Fast & Reliable</h3>
            <p className="text-gray-600">
              Modern technology stack ensuring fast performance and reliable data management.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
