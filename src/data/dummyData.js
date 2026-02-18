function getRandomDateWithinDays(daysAgo) {
  const date = new Date()
  date.setDate(date.getDate() - Math.floor(Math.random() * daysAgo))
  return date.toISOString().split("T")[0]
}

export const items = Array.from({ length: 40 }, (_, i) => {
  const categories = ["A", "B", "C", "D"]
  const statuses = ["New", "In Progress", "Completed", "Blocked"]
  const titles = [
    "Fix chart issue",
    "Deploy API",
    "Improve performance",
    "Add filters",
    "Fix login bug",
    "Optimize queries",
    "Refactor code",
    "Update UI",
    "Setup CI/CD",
    "Add tests"
  ]

  return {
    id: `ITEM-${String(i + 1).padStart(4, "0")}`,
    title: titles[i % titles.length],
    category: categories[i % categories.length],
    status: statuses[i % statuses.length],
    date: getRandomDateWithinDays(45), // within last 45 days
    amount: Math.floor(Math.random() * 90000) + 10000,
  }
})
