import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-gradient-to-br from-gray-100 to-indigo-50 text-gray-800">
      <div className="text-center">
        <h1 className="text-6xl font-bold text-indigo-500 mb-4 animate-pulse">404</h1>
        <p className="text-xl font-semibold mb-6">Oops! Page Not Found.</p>
        <p className="text-gray-600 mb-8">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <Link
          to="/"
          className="px-6 py-3 bg-indigo-500 text-white rounded-lg shadow-lg hover:bg-indigo-600 transition-all"
        >
          Back to Home
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
