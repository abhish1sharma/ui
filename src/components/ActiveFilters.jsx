export default function ActiveFilters({
  search,
  status,
  category,
  clearFilter
}) {
  if (!search && !status && !category) return null

  return (
    <div className="bg-white rounded-xl shadow p-4 mb-6 flex flex-wrap gap-2">
      <span className="text-sm font-medium text-gray-600 mr-2">
        Active Filters:
      </span>

      {status && (
        <FilterChip
          label={`Status: ${status}`}
          onRemove={() => clearFilter("status")}
        />
      )}

      {category && (
        <FilterChip
          label={`Category: ${category}`}
          onRemove={() => clearFilter("category")}
        />
      )}

      {search && (
        <FilterChip
          label={`Search: ${search}`}
          onRemove={() => clearFilter("search")}
        />
      )}
    </div>
  )
}

function FilterChip({ label, onRemove }) {
  return (
    <div className="flex items-center gap-2 bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-sm">
      {label}
      <button
        onClick={onRemove}
        className="font-bold hover:text-red-500"
      >
        ✕
      </button>
    </div>
  )
}
