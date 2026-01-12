import { useEffect, useState } from "react";
import axios from "axios";
import HistoryChart from "../components/HistoryChart";


export default function History() {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  const token = localStorage.getItem("token");

  const fetchHistory = async () => {
    try {
      const res = await axios.get("http://localhost:5001/api/history/my", {
        headers: { "x-auth-token": token },
      });

      setHistory(res.data);
      setLoading(false);
    } catch (err) {
      console.log(err);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHistory();
  }, []);

  if (loading) {
    return <p className="text-center mt-10">Loading history...</p>;
  }

  return (
    <div className="max-w-3xl mx-auto mt-8">
      <h1 className="text-3xl font-bold mb-6 text-center">Prediction History</h1>
      <HistoryChart history={history} />


      {history.length === 0 ? (
        <p className="text-center text-gray-600">No predictions saved yet.</p>
      ) : (
        history.map((item) => (
          <div
            key={item._id}
            className="p-4 mb-4 border rounded-lg bg-white shadow"
          >
            <div className="flex justify-between">
              <p className="text-lg font-semibold text-blue-700">
                {item.state} — {item.year}
              </p>
              <p className="text-sm text-gray-500">
                {new Date(item.createdAt).toLocaleString()}
              </p>
            </div>

            <p className="mt-2 text-gray-700">
              Predicted Victims:{" "}
              <span className="font-bold">{item.prediction}</span>
            </p>
          </div>
        ))
      )}
    </div>
  );
}
