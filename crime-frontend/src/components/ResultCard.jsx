// // src/components/ResultCard.jsx
// import React from "react";

// /**
//  * Displays prediction result returned by backend.
//  * Accepts `result` object or null.
//  */
// const ResultCard = ({ result }) => {
//   if (!result) return null; // nothing to show

//   // defensively read fields
//   const { State, Year, "Predicted Victims": predicted } = result;

//   return (
//     <div className="max-w-xl mx-auto mt-6 bg-white shadow-md p-6 rounded-lg">
//       <h3 className="text-lg font-semibold mb-2">Prediction</h3>
//       <p><strong>State:</strong> {State}</p>
//       <p><strong>Year:</strong> {Year}</p>
//       <p className="mt-4 text-2xl font-bold text-indigo-700">
//         {predicted} <span className="text-base font-medium">predicted victims</span>
//       </p>
//     </div>
//   );
// };

// export default ResultCard;
