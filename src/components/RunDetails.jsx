import StatusBadge from "./StatusBadge";
import { formatDate, formatDuration } from "../utils/formatters";
import LogsList from "./LogsList";
import ResultList from "./ResultBlock";

export default function RunDetails({ run, onClose }) {
  // TODO: drawer / модалка / отдельный экран, на выбор.
  // Нужно: понятная кнопка «Закрыть» (и желательно Esc),
  // данные запуска, логи (что если logs пустой?), result (что если его нет?).
  return (
    <aside className="run-details" aria-label="Детали запуска">
      <button type="button" onClick={onClose}>Закрыть</button>
      <h2>{run.name}</h2>  
      <StatusBadge status={run.status} />
      <p>{run.repository} / {run.branch}</p>
      <p>{formatDate(run.createdAt)} · {formatDuration(run.durationSeconds)}</p>
      <div>
         <LogsList run={run}></LogsList>
      </div>
      <ResultList run={run}></ResultList>
      
      
      {/* TODO: result */}
    </aside>
  );
}




