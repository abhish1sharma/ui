import { PieChart, Pie, Cell, Tooltip } from "recharts"

export default function DonutChart({ data, onSelect }) {
  const categoryCount = Object.values(
    data.reduce((acc, item) => {
      acc[item.category] = acc[item.category]
        ? acc[item.category] + 1
        : 1
      return acc
    }, {})
  )

  const chartData = Object.keys(
    data.reduce((acc, item) => {
      acc[item.category] = acc[item.category]
        ? acc[item.category] + 1
        : 1
      return acc
    }, {})
  ).map((key) => ({
    name: key,
    value: data.filter((i) => i.category === key).length,
  }))

  return (
    <div className="bg-white p-4 rounded shadow w-fit">
      <PieChart width={300} height={300}>
        <Pie
          data={chartData}
          dataKey="value"
          nameKey="name"
          outerRadius={100}
          onClick={(e) => onSelect(e.name)}
        >
          {chartData.map((_, index) => (
            <Cell key={index} />
          ))}
        </Pie>
        <Tooltip />
      </PieChart>
    </div>
  )
}
