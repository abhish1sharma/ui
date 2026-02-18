export default function Filters({ filters, setFilters }) {
  return (
    <div className="flex gap-4 mb-6">
      <input
        type="text"
        placeholder="Search..."
        className="border p-2 rounded w-60"
        value={filters.search}
        onChange={(e) =>
          setFilters({ ...filters, search: e.target.value })
        }
      />

      <button
        className="bg-gray-200 px-4 py-2 rounded"
        onClick={() =>
          setFilters({ search: "", category: "" })
        }
      >
        Reset
      </button>
    </div>
  )
}
