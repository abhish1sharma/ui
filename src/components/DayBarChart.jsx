import {
  BarChart,
  Bar,
  XAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";
import { useMemo, useState } from "react";

export default function DayBarChart({ data = [] }) {
  const [range, setRange] = useState("30d"); // "7d" | "30d" | "all"

  const filteredByRange = useMemo(() => {
    if (range === "all") return data;

    const days = range === "7d" ? 7 : 30;
    const cutoff = new Date();
    cutoff.setDate(cutoff.getDate() - days);

    return data.filter((item) => new Date(item.date) >= cutoff);
  }, [data, range]);

  const dayData = useMemo(() => {
    const grouped = {};

    filteredByRange.forEach((item) => {
      const day = new Date(item.date).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
      });

      grouped[day] = (grouped[day] || 0) + 1;
    });

    return Object.entries(grouped).map(([day, count]) => ({
      name: day,
      value: count,
    }));
  }, [filteredByRange]);

  return (
    <div className="bg-white rounded-xl shadow p-6 w-full h-[300px]">
      <div className="flex justify-between items-center mb-4">
        <h3 className="font-medium">Items by Day</h3>

        <div className="flex gap-2">
          {["7d", "30d", "all"].map((r) => (
            <button
              key={r}
              onClick={() => setRange(r)}
              className={`px-3 py-1 rounded-lg text-sm border
                ${
                  range === r
                    ? "bg-purple-500 text-white"
                    : "bg-gray-100 text-gray-600"
                }`}
            >
              {r === "all" ? "All" : r}
            </button>
          ))}
        </div>
      </div>

      <ResponsiveContainer width="100%" height="85%">
        <BarChart data={dayData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <Tooltip />
          <Bar dataKey="value" radius={[6, 6, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
