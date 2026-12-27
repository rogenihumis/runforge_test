export function filterRuns(runs, statusFilter, query) {
  const token = query.trim().toLowerCase();

  return runs.filter((run) => {
    const statusMatches = statusFilter === "all" || run.status === statusFilter;
    const searchMatches =
      run.name.toLowerCase().includes(token) ||
      run.repository.toLowerCase().includes(token);
    return statusMatches && searchMatches;
  });
  
}