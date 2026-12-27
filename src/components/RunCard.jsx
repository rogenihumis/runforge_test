import StatusBadge from "./StatusBadge";
import { formatDate, formatDuration } from "../utils/formatters";

export default function RunCard({ run, onSelect }) {
  return (
    <li className="run-card">
      <button type="button" className="run-card__button" onClick={() => onSelect(run.id)}>
        <span className="run-card__top">
          <strong className="run-card__title">{run.name}</strong>
          <StatusBadge status={run.status} />
        </span>
        <span className="run-card__meta">
          {run.repository} / {run.branch}
        </span>
        <span className="run-card__footer">
          <span>{formatDate(run.createdAt)}</span>
          <span>{formatDuration(run.durationSeconds)}</span>
        </span>
      </button>
    </li>
  );
}
