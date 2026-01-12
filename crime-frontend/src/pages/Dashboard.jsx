// 1. Import Link
import { Link } from "react-router-dom"; 

export default function Dashboard() {
  const userName = localStorage.getItem("userName") || "User";

  return (
    <div className="text-center mt-10">
      <h1 className="text-3xl font-bold mb-4">
        Welcome, <span className="text-blue-700">{userName}</span> 👋
      </h1>

      <p className="text-gray-600 mb-6">
        Choose an option to continue:
      </p>

      <div className="flex justify-center gap-6">
        {/* 2. Use Link instead of <a> */}
        <Link
          to="/predict"  // Use 'to', not 'href'
          className="bg-blue-600 text-white px-6 py-3 rounded-lg shadow hover:bg-blue-700 transition"
        >
          Make a Prediction
        </Link>

        <Link
          to="/history" // Use 'to', not 'href'
          className="bg-green-600 text-white px-6 py-3 rounded-lg shadow hover:bg-green-700 transition"
        >
          View History
        </Link>
      </div>
    </div>
  );
}