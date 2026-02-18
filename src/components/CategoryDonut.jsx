import { PieChart, Pie, Cell, Tooltip } from "recharts"

const COLORS = ["#ec4899","#f59e0b","#06b6d4","#8b5cf6"]

export default function CategoryDonut({ data, setCategory }) {
  const cats = ["A","B","C","D"].map(c => ({
    name: c,
    value: data.filter(i => i.category === c).length
  }))

  return (
    <div className="bg-white rounded-xl shadow p-6">
      <h3 className="mb-4 font-medium">Category Distribution</h3>

      <PieChart width={250} height={250}>
        <Pie
          data={cats}
          dataKey="value"
          nameKey="name"
          outerRadius={90}
          onClick={(e)=>setCategory(e.name)}
        >
          {cats.map((_, i) => (
            <Cell key={i} fill={COLORS[i]} />
          ))}
        </Pie>
        <Tooltip />
      </PieChart>
    </div>
  )
}

