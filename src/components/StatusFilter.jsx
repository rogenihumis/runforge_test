
import { STATUS_LABELS } from "./StatusBadge";

const OPTIONS = ["all", "queued", "running", "succeeded", "failed"];

export default function StatusFilter({ value, onChange }) {
  return (
    <div className="status-filter" role="group" aria-label="Фильтр по статусу">
      {OPTIONS.map((option) => (
        <button
          key={option}
          type="button"
          className={option === value ? "filter-btn filter-btn--active" : "filter-btn"}
          aria-pressed={option === value}
          onClick={() => onChange(option)}
        >
          {option === "all" ? "All" : STATUS_LABELS[option]}
        </button>
      ))}
    </div>
  );
}
