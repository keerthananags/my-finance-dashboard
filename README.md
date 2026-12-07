# My Finance – Personal Finance Dashboard (Keerthana N)

React 18 + TypeScript + Vite + Tailwind CSS 3 + Recharts + GSAP + React Toastify + Lucide. Frontend-only, data in LocalStorage.

## Run
    npm install
    npm run dev        # http://localhost:5173
    npm run build      # type-check + production build
    npm run preview

## First use
1. Open the app → "Set up my account" (name pre-filled; you choose email + password).
2. Add expenses with "+ Add New Expense". Starts empty; Settings → "Load demo preview" adds removable sample rows (ids start with `demo-`).
3. If you forget your local sign-in, choose "Create new credentials" on the sign-in page. This resets the account but keeps expense records.

## CRUD
All CRUD lives in `src/context/ExpenseContext.tsx` (map/filter, immutable). One form (`ExpenseForm`) handles Add and Edit; Delete uses `ConfirmDialog`.
Totals/chart/filters are derived from the expenses array in `utils/expenseCalculations.ts` (reduce), so every change updates the UI.

## LocalStorage keys
`myfinance:expenses`, `myfinance:owner`, `myfinance:session`, `myfinance:theme` (see `utils/storage.ts`). Not encrypted.

## Demo-auth limitations
Single owner, browser-only. Password is salted + SHA-256 hashed (Web Crypto), never plaintext, but anyone with access to the browser profile
can read or bypass it. This is NOT production security; real auth needs a server.
Use localhost or HTTPS for account setup and sign-in; browser password hashing is unavailable on insecure origins.
