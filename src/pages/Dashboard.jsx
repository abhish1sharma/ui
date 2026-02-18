import { useEffect, useState } from "react";
import Header from "../components/Header";
import StatusDonut from "../components/StatusDonut";
import CategoryDonut from "../components/CategoryDonut";
import DayBarChart from "../components/DayBarChart";
import DataTable from "../components/DataTable";
import { items } from "../data/dummyData";
import ActiveFilters from "../components/ActiveFilters";

export default function Dashboard() {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [category, setCategory] = useState("");

  useEffect(() => {
    const saved = localStorage.getItem("filters");
    if (saved) {
      const f = JSON.parse(saved);
      setSearch(f.search);
      setStatus(f.status);
      setCategory(f.category);
    }
  }, []);

  const clearFilter = (type) => {
    if (type === "search") setSearch("");
    if (type === "status") setStatus("");
    if (type === "category") setCategory("");
  };

  useEffect(() => {
    localStorage.setItem(
      "filters",
      JSON.stringify({ search, status, category }),
    );
  }, [search, status, category]);

  const filtered = items
    .filter((i) => i.title.toLowerCase().includes(search.toLowerCase()))
    .filter((i) => (status ? i.status === status : true))
    .filter((i) => (category ? i.category === category : true));

  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <Header />

      <ActiveFilters
        search={search}
        status={status}
        category={category}
        clearFilter={clearFilter}
      />


      <div
        className="
      grid 
      grid-cols-1 
      md:grid-cols-2 
      xl:grid-cols-3 
      gap-6
    "
      >
        <StatusDonut data={items} setStatus={setStatus} />
        <CategoryDonut data={items} setCategory={setCategory} />
        <DayBarChart data={items} />
      </div>


      <div className="mt-6 overflow-x-auto">
        <DataTable data={filtered} search={search} setSearch={setSearch} />
      </div>
    </div>
  );
}
