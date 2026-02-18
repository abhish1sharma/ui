import { PieChart, Pie, Cell, Tooltip } from "recharts"

const COLORS = ["#8b5cf6", "#3b82f6", "#10b981", "#ef4444"]

export default function StatusDonut({ data, setStatus }) {
  const statusData = ["New","In Progress","Completed","Blocked"].map(s => ({
    name: s,
    value: data.filter(i => i.status === s).length
  }))

  return (
    <div className="bg-white rounded-xl shadow p-6">
      <h3 className="mb-4 font-medium">Status Distribution</h3>

      <PieChart width={250} height={250}>
        <Pie
          data={statusData}
          dataKey="value"
          nameKey="name"
          outerRadius={90}
          onClick={(e) => setStatus(e.name)}
        >
          {statusData.map((_, i) => (
            <Cell key={i} fill={COLORS[i]} />
          ))}
        </Pie>
        <Tooltip />
      </PieChart>
    </div>
  )
}
