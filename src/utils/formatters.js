
export function formatDate(isoString) {
  const date = new Date(isoString);
  const options = {
    year: "numeric",
    month: "numeric",
    day: "numeric",
    hour: "numeric",
    minute: "numeric",
    second: "numeric",
    hour12: false,
  };
  if (Number.isNaN(date.getTime())) return "—";
  return new Intl.DateTimeFormat("ru-RU", options).format(date);
}

export function formatDuration(seconds) {
  if(seconds === undefined) return '-';
  let minuts = Math.floor(seconds / 60);
  let secondsOst = seconds % 60;
  return String(minuts + "m " + secondsOst + "s");
  
}
