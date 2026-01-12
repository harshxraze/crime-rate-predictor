import { useState } from "react";
import axios from "axios";

export default function Predict() {
  const [state, setState] = useState("");
  const [year, setYear] = useState("");
  const [prediction, setPrediction] = useState(null);
  const [error, setError] = useState("");

  const token = localStorage.getItem("token");

  const handlePredict = async (e) => {
    e.preventDefault();
    setError("");
    setPrediction(null);

    try {
      // 1️⃣ Send request to Flask ML backend
      const mlRes = await axios.post("http://127.0.0.1:5000/predict", {
        State: state,
        Year: Number(year),
      });

      const predictedValue = mlRes.data.prediction;
      setPrediction(predictedValue);

      // 2️⃣ Save result into MERN backend (History)
      await axios.post(
        "http://localhost:5001/api/history/save",
        {
          state,
          year: Number(year),
          prediction: predictedValue,
        },
        {
          headers: {
            "x-auth-token": token,
          },
        }
      );

    } catch (err) {
      console.log(err);
      setError("Something went wrong! Try again.");
    }
  };

  return (
    <div className="max-w-md mx-auto p-6 bg-white rounded-lg shadow mt-8">
      <h1 className="text-2xl font-bold mb-4 text-center">Crime Prediction</h1>

      {error && (
        <p className="bg-red-200 text-red-800 p-2 rounded mb-3 text-center">{error}</p>
      )}

      <form onSubmit={handlePredict}>
        <label className="block mb-2 font-semibold">State</label>
        <input
          type="text"
          className="w-full p-2 border rounded mb-4"
          value={state}
          onChange={(e) => setState(e.target.value)}
          required
        />

        <label className="block mb-2 font-semibold">Year</label>
        <input
          type="number"
          className="w-full p-2 border rounded mb-4"
          value={year}
          onChange={(e) => setYear(e.target.value)}
          required
        />

        <button className="w-full bg-blue-700 text-white p-2 rounded hover:bg-blue-800">
          Predict
        </button>
      </form>

      {prediction !== null && (
        <div className="mt-6 p-4 bg-green-100 border-l-4 border-green-600 rounded">
          <h2 className="text-xl font-bold text-green-700 mb-2">Prediction Result</h2>
          <p className="text-gray-700">
            Predicted number of victims: <span className="font-bold">{prediction}</span>
          </p>
        </div>
      )}
    </div>
  );
}
