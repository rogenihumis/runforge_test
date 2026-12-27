import { mockRuns } from "../data/mockRuns";

const DELAY_MS = 800;

// Чтобы проверить ошибку: откройте страницу с ?fail=1 в адресе.
// Первая попытка упадёт, повторная (кнопка «Повторить») пройдёт.
let hasFailedOnce = false;

export function fetchRuns() {
  const shouldFail =
    new URLSearchParams(window.location.search).has("fail") && !hasFailedOnce;

  
  
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (shouldFail) {
        hasFailedOnce = true;
        reject(new Error("Не удалось загрузить запуски"));
        return;
      }
      resolve(mockRuns);
    }, DELAY_MS);
  });
}