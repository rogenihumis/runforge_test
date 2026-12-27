// Mock-данные: 6 запусков, есть все 4 статуса.
// Специально есть запуски без durationSeconds, без result и с пустыми logs,
// чтобы интерфейс проверялся на отсутствующих данных.
export const mockRuns = [
  {
    
    id: "run-101",
    name: "Auth refactor",
    repository: "web-platform",
    branch: "feature/auth-refactor",
    status: "running",
    createdAt: "2026-10-29T09:15:00Z",
    logs: ["Cloning repository...", "Installing dependencies...", "Running migration step 2/5..."],
  },
  {
    id: "run-102",
    
    name: "Fix checkout tests",
    repository: "payments",
    branch: "fix/checkout-tests",
    status: "succeeded",
    createdAt: "2026-10-28T14:02:00Z",
    durationSeconds: 312,
    logs: ["Cloning repository...", "Running 42 tests...", "All tests passed."],
    result: "Fixed flaky timeout in checkout.spec.ts. 42/42 tests passed.",
  },
  {
    id: "run-103",
    name: "Update dependencies",
    repository: "api-service",
    branch: "chore/deps",
    status: "queued",
    createdAt: "2026-10-29T10:40:00Z",
    logs: [],
  },
  
  {
    id: "run-104",
    name: "Add rate limiter",
    repository: "api-service",
    branch: "feature/rate-limit",
    status: "failed",
    createdAt: "2026-10-27T18:30:00Z",
    durationSeconds: 87,
    logs: ["Cloning repository...", "Running lint...", "Error: unexpected token at limiter.ts:14"],
    result: "Run failed: lint error in limiter.ts.",
  },
  {
    id: "run-105",
    name: "Migrate to Vite",
    repository: "web-platform",
    branch: "feature/vite",
    status: "succeeded",
    createdAt: "2026-10-26T11:20:00Z",
    durationSeconds: 1280,
    logs: ["Cloning repository...", "Replacing webpack config...", "Build finished in 4.1s."],
  },
  {
    id: "run-106",
    name: "Generate API docs",
    repository: "docs-site",
    branch: "main",
    status: "running",
    createdAt: "2026-10-29T08:05:00Z",
    logs: ["Cloning repository...", "Parsing OpenAPI schema..."],
  },
];