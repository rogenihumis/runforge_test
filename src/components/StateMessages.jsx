export function LoadingState() {
  
  return <p role="status">Загрузка запусков...</p>;
}

export function ErrorState({ onRetry }) {
  return (
    <div role="alert">
      <p>Не удалось загрузить запуски. Проверьте соединение и попробуйте снова.</p>
      <button type="button" onClick={onRetry}>Повторить</button>
    </div>
  );
}


export function EmptyState({ onReset }) {
  return (
    <div>
      <p>Ничего не найдено. Измените поиск или фильтр.</p>
      <button type="button" onClick={onReset}>Сбросить поиск и фильтры</button>
    </div>
  );
}