import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
} from "chart.js";
import { Line } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend
);

export default function HistoryChart({ history }) {
  if (!history || history.length === 0) {
    return <p className="text-center text-gray-600">Not enough data for chart.</p>;
  }

  // Sort by year
  const sortedHistory = [...history].sort((a, b) => a.year - b.year);

  const labels = sortedHistory.map((item) => item.year);
  const predictions = sortedHistory.map((item) => item.prediction);

  const data = {
    labels,
    datasets: [
      {
        label: "Predicted Victims",
        data: predictions,
        borderColor: "rgb(37, 99, 235)", // Tailwind blue-600
        backgroundColor: "rgba(37, 99, 235, 0.3)",
        tension: 0.4, // smooth line
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        display: true,
        position: "top",
      },
    },
  };

  return (
    <div className="bg-white p-4 rounded-lg shadow mt-6">
      <h2 className="text-xl font-bold mb-4 text-center">
        Prediction Trend Over Years
      </h2>
      <Line data={data} options={options} />
    </div>
  );
}
