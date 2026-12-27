import RunCard from "./RunCard";

export default function RunList({ runs, onSelect }) {
  return (
    <ul className="run-list">
      {runs.map((run) => (
        <RunCard key={run.id} run={run} onSelect={onSelect} />
      ))}
    </ul>
  );
}