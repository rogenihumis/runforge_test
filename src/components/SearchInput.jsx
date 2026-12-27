

export default function SearchInput({ value, onChange }) {
  return (
    <input
      type="search"
      className="search-input"
      placeholder="Поиск по названию или репозиторию"
      aria-label="Поиск запусков"
      value={value}
      onChange={(event) => onChange(event.target.value)}
    />
  );
}
