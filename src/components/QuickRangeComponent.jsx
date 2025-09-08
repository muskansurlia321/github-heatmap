import React from "react";
import dayjs from "dayjs";

const dateRanges = [
  {
    label: "Last 7 Days",
    key: "7d",
    range: () => [dayjs().subtract(7, "day"), dayjs()],
  },
  {
    label: "Last 30 Days",
    key: "30d",
    range: () => [dayjs().subtract(30, "day"), dayjs()],
  },
  {
    label: "This Year",
    key: "ytd",
    range: () => [dayjs().startOf("year"), dayjs()],
  },
  {
    label: "Last 1 Year",
    key: "1y",
    range: () => [dayjs().subtract(1, "year"), dayjs()],
  },
];

export default function QuickRanges({ activeRange, setRange }) {
  return (
    <div className="mb-4 flex gap-3">
      {dateRanges.map((range) => (
        <button
          key={range.key}
          onClick={() => {
            const [from, to] = range.range();
            setRange(
              from.format("YYYY-MM-DD"),
              to.format("YYYY-MM-DD"),
              range.key
            );
          }}
          className={`px-4 py-2 rounded-full ${
            activeRange === range.key ? "bg-black text-white" : "bg-gray-200"
          }`}
        >
          {range.label}
        </button>
      ))}
    </div>
  );
}
