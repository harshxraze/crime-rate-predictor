// import React, { useState } from "react";
// import { predictCrime } from "../utils/api";

// // Dropdown list of States (same as your backend CSV)
// const states = [
//   "A & N Islands", "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar",
//   "Chandigarh", "Chhattisgarh", "Dadra & Nagar Haveli", "Daman & Diu", "Delhi",
//   "Goa", "Gujarat", "Haryana", "Himachal Pradesh", "Jammu & Kashmir",
//   "Jharkhand", "Karnataka", "Kerala", "Lakshadweep", "Madhya Pradesh",
//   "Maharashtra", "Manipur", "Meghalaya", "Mizoram", "Nagaland",
//   "Odisha", "Puducherry", "Punjab", "Rajasthan", "Sikkim",
//   "Tamil Nadu", "Telangana", "Tripura", "Uttar Pradesh", "Uttarakhand",
//   "West Bengal",
// ];

// const PredictForm = ({ onResult }) => {
//   // Local component states
//   const [stateName, setStateName] = useState("");
//   const [year, setYear] = useState("");
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");

//   // Submit handler
//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setError("");

//     // Validate year
//     const y = parseInt(year, 10);
//     if (!stateName || Number.isNaN(y) || y < 1900 || y > 2100) {
//       setError("Please enter a valid State and Year.");
//       return;
//     }

//     setLoading(true);

//     try {
//       // Call backend API
//       const data = await predictCrime(stateName, y);

//       // Send result to parent component (Home.jsx)
//       onResult && onResult(data);

//     } catch (err) {
//       setError(err.message);
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <form
//       onSubmit={handleSubmit}
//       className="bg-white shadow rounded-lg p-6 max-w-xl mx-auto mt-6"
//     >
//       <h2 className="text-2xl font-bold mb-4">Crime Prediction</h2>

//       <label className="block mb-2 font-medium">Select State</label>
//       <select
//         value={stateName}
//         onChange={(e) => setStateName(e.target.value)}
//         className="w-full p-3 border rounded mb-4"
//         required
//       >
//         <option value="">-- Select State --</option>
//         {states.map((s) => (
//           <option key={s} value={s}>{s}</option>
//         ))}
//       </select>

//       <label className="block mb-2 font-medium">Enter Year</label>
//       <input
//         type="number"
//         value={year}
//         onChange={(e) => setYear(e.target.value)}
//         placeholder="e.g. 2025"
//         className="w-full p-3 border rounded mb-4"
//         required
//       />

//       <button
//         type="submit"
//         disabled={loading}
//         className={`w-full p-3 text-white font-semibold rounded 
//           ${loading ? "bg-gray-400" : "bg-indigo-600 hover:bg-indigo-700"}`}
//       >
//         {loading ? "Predicting..." : "Predict"}
//       </button>

//       {error && <p className="text-red-600 mt-4">{error}</p>}
//     </form>
//   );
// };

// export default PredictForm;
