import { useEffect, useState } from "react";
import { fetchRuns } from "../services/runsService";
import { filterRuns } from "../utils/filterRuns";
import StatusFilter from "./StatusFilter";
import SearchInput from "./SearchInput";
import RunList from "./RunList";
import RunDetails from "./RunDetails";
import { LoadingState, ErrorState, EmptyState } from "./StateMessages";


export default function RunsPage() {
  const [runs, setRuns] = useState([]);
  const [loadState, setLoadState] = useState("loading"); // "loading" | "success" | "error"
  const [statusFilter, setStatusFilter] = useState("all");
  const [query, setQuery] = useState("");
  const [selectedRunId, setSelectedRunId] = useState(null);

  
  
  async function loadRuns() {
    setLoadState("loading");
    try {
      const data = await fetchRuns();
      setRuns(data);
      setLoadState("success");
    } catch {
      setLoadState("error");
    }
  }

  useEffect(() => {
    loadRuns();
  }, []);

  function resetFilters() {
    setStatusFilter("all");
    setQuery("");
  }

  
  const visibleRuns = filterRuns(runs, statusFilter, query);
  const selectedRun = runs.find((run) => run.id === selectedRunId) ?? null;

  return (
    <main className="runs-page">
      <h1>Runs</h1>

      <div className="toolbar">
        <SearchInput value={query} onChange={setQuery} />
        <StatusFilter value={statusFilter} onChange={setStatusFilter} />
      </div>

      {loadState === "loading" && <LoadingState />} 
      {loadState === "error" && <ErrorState onRetry={loadRuns} />}
      {loadState === "success" && visibleRuns.length === 0 && (
        <EmptyState onReset={resetFilters} />
      )}
      {loadState === "success" && visibleRuns.length > 0 && (
        <RunList runs={visibleRuns} onSelect={setSelectedRunId} />
      )}

      {selectedRun && (
        <RunDetails run={selectedRun} onClose={() => setSelectedRunId(null)} />
      )}
    </main>
  );
}