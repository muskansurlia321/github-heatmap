// import React from "react";
// import CalendarHeatmap from "react-calendar-heatmap";
// import "react-calendar-heatmap/dist/styles.css";
// import dayjs from "dayjs";

// export default function Heatmap({ data, from, to }) {
//   const startDate = dayjs(from).startOf("year");
//   const endDate = dayjs(to).endOf("year");

//   return (
//     <div className="w-full flex flex-col items-center">
//       {/* Heatmap */}
//       <CalendarHeatmap
//         startDate={startDate.toDate()}
//         endDate={endDate.toDate()}
//         values={data.map((d) => ({
//           date: d.date,
//           count: d.contributionCount,
//         }))}
//         classForValue={(value) => {
//           if (!value || value.count === 0) return "color-empty";
//           if (value.count < 3) return "color-scale-1";
//           if (value.count < 6) return "color-scale-2";
//           if (value.count < 10) return "color-scale-3";
//           return "color-scale-4";
//         }}
//         showWeekdayLabels={true} // only shows Mon, Wed, Fri by default
//       />

//       {/* Legend */}
//       <div className="flex items-center justify-between mt-2 text-xs text-gray-500">
//         <span>Less</span>
//         <div className="flex gap-1">
//           <div className="w-3 h-3 bg-gray-200"></div>
//           <div className="w-3 h-3 bg-green-200"></div>
//           <div className="w-3 h-3 bg-green-400"></div>
//           <div className="w-3 h-3 bg-green-600"></div>
//           <div className="w-3 h-3 bg-green-800"></div>
//         </div>
//         <span>More</span>
//       </div>
//     </div>
//   );
// }

import React from "react";
import CalendarHeatmap from "react-calendar-heatmap";
import "react-calendar-heatmap/dist/styles.css";
import dayjs from "dayjs";

export default function Heatmap({ data, from, to }) {
  // Use actual selected range instead of whole year
  const startDate = dayjs(from).toDate();
  const endDate = dayjs(to).toDate();

  // Filter data within selected range
  const filteredData = data.filter((d) => {
    const date = dayjs(d.date);
    return (
      date.isAfter(dayjs(from).subtract(1, "day")) &&
      date.isBefore(dayjs(to).add(1, "day"))
    );
  });

  return (
    <div className="w-full flex flex-col items-center">
      {/* Heatmap */}
      <CalendarHeatmap
        startDate={startDate}
        endDate={endDate}
        values={filteredData.map((d) => ({
          date: d.date,
          count: d.count || d.contributionCount, // support both formats
        }))}
        classForValue={(value) => {
          if (!value || value.count === 0) return "color-empty";
          if (value.count < 3) return "color-scale-1";
          if (value.count < 6) return "color-scale-2";
          if (value.count < 10) return "color-scale-3";
          return "color-scale-4";
        }}
        showWeekdayLabels={true}
      />

      {/* Legend */}
      <div className="flex items-center justify-between mt-2 text-xs text-gray-500">
        <span>Less</span>
        <div className="flex gap-1">
          <div className="w-3 h-3 bg-gray-200"></div>
          <div className="w-3 h-3 bg-green-200"></div>
          <div className="w-3 h-3 bg-green-400"></div>
          <div className="w-3 h-3 bg-green-600"></div>
          <div className="w-3 h-3 bg-green-800"></div>
        </div>
        <span>More</span>
      </div>
    </div>
  );
}
