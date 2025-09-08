// import React from "react";
// import {
//   BarChart,
//   Bar,
//   XAxis,
//   YAxis,
//   CartesianGrid,
//   Tooltip,
//   ResponsiveContainer,
// } from "recharts";

// export default function HourBarChart({ data }) {
//   return (
//     <div className="p-4 rounded-2xl bg-white dark:bg-gray-900 shadow-md">
//       <h3 className="font-semibold mb-3">Commits by Hour</h3>
//       <ResponsiveContainer width="100%" height={250}>
//         <BarChart data={data}>
//           <CartesianGrid strokeDasharray="3 3" />
//           <XAxis dataKey="hour" />
//           <YAxis />
//           <Tooltip />
//           <Bar dataKey="count" fill="#82ca9d" />
//         </BarChart>
//       </ResponsiveContainer>
//     </div>
//   );
// }

// import {
//   BarChart,
//   Bar,
//   XAxis,
//   YAxis,
//   Tooltip,
//   ResponsiveContainer,
// } from "recharts";

// export default function HourBarChart({ data }) {
//   if (!data || data.length === 0 || data.every((d) => d.count === 0)) {
//     return (
//       <div className="text-center text-gray-500 dark:text-gray-400 p-6">
//         No commit activity available for this range.
//       </div>
//     );
//   }

//   return (
//     <div>
//       <h2 className="text-lg font-semibold mb-2">Commits by Hour</h2>
//       <ResponsiveContainer width="100%" height={250}>
//         <BarChart data={data}>
//           <XAxis dataKey="hour" />
//           <YAxis />
//           <Tooltip />
//           <Bar dataKey="count" fill="#3b82f6" />
//         </BarChart>
//       </ResponsiveContainer>
//     </div>
//   );
// }

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export default function HourBarChart({ data }) {
  if (!data || data.length === 0 || data.every((d) => d.commits === 0)) {
    return (
      <div className="text-center text-gray-500 dark:text-gray-400 p-6">
        No commit activity available for this range.
      </div>
    );
  }

  return (
    <div>
      <h2 className="text-lg font-semibold mb-2">Commits by Hour</h2>
      <ResponsiveContainer width="100%" height={250}>
        <BarChart data={data}>
          <XAxis dataKey="hour" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="commits" fill="#3b82f6" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
