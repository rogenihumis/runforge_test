export default function RunResult({ run }) {
  return (
    <section>
      <h3>Результат</h3>
      <p>{run.result || "Результата ещё нет"}</p>
    </section>
  );
}