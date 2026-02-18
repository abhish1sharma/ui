export default function DataTable({ data, search, setSearch }) {
  return (
    <div className="bg-white rounded-xl shadow p-4 sm:p-6 mt-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4">
        <h3 className="font-medium text-sm sm:text-base">Data Items</h3>

        <input
          className="border p-2 rounded w-full sm:w-64"
          placeholder="Search..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-[700px] w-full">
          <thead className="bg-gray-100">
            <tr className="text-center text-xs sm:text-sm">
              <th className="p-2 sm:p-3">ID</th>
              <th className="p-2 sm:p-3">Title</th>
              <th className="p-2 sm:p-3">Category</th>
              <th className="p-2 sm:p-3">Status</th>
              <th className="p-2 sm:p-3">Date</th>
              <th className="p-2 sm:p-3">Amount</th>
            </tr>
          </thead>

          <tbody>
            {data.map((item) => (
              <tr
                key={item.id}
                className="border-t text-xs sm:text-sm hover:bg-gray-50"
              >
                <td className="p-2 sm:p-3">{item.id}</td>
                <td className="p-2 sm:p-3 font-medium">{item.title}</td>
                <td className="p-2 sm:p-3">{item.category}</td>
                <td className="p-2 sm:p-3">{item.status}</td>
                <td className="p-2 sm:p-3">{item.date}</td>
                <td className="p-2 sm:p-3">₹{item.amount}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
