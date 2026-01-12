// src/utils/api.js

/**
 * Base API URL
 * If VITE_API_URL exists → use it (for deployment)
 * Else → fallback to local Flask server
 */
const API_BASE =
  import.meta.env.VITE_API_URL || "http://127.0.0.1:5000";

/**
 * Sends a POST request to /predict endpoint
 * @param {string} stateName - Selected State
 * @param {number} year - Selected Year
 * @returns {Promise<object>} Backend JSON response
 */
export async function predictCrime(stateName, year) {
  const payload = { State: stateName, Year: year };

  const res = await fetch(`${API_BASE}/predict`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.error || "Server error");
  }

  return data;
}
