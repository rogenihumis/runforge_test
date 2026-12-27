export default function LogsList({ run }) {
  return (
    <section>
      {run.logs.length === 0
        ? "Логов нет"
        : run.logs.map((line, index) => <pre key={index}>{line}</pre>)}
    </section>
  );
}