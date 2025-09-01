# 📊 Finance Web (Front-End First)

Modern personal finance dashboard with **Next.js + React + Tailwind + shadcn/ui**.  
The project starts **front-end only**, using mocked data (Zustand + localStorage). Later, we will add a **Node/Next backend** with PostgreSQL, MongoDB, and Redis.  

---

## 🚀 Roadmap (Proposed)

### Phase 0 — Front-end Scaffold (current)
- [x] Create Next.js app with Tailwind, ESLint, TS  
- [x] Install shadcn/ui, base components, lucide icons  
- [x] Setup dark theme + Inter font  
- [ ] Create lib: `types.ts`, `mock-data.ts`, `store.ts`, `calc.ts`  
- [ ] Scaffolding routes: `/login`, `/dashboard`, `/settings/allocations`  
- [ ] Implement 3-column Dashboard:
  - Donut Chart (Expenses)  
  - Budget Summary Table  
  - Allocation Controls (percentages)  
- [ ] Expense Modal (add/edit expense)  
- [ ] Auth stub (login sets mock session)

### Phase 1 — UX & Polish
- [ ] Validation (Zod + react-hook-form)  
- [ ] Responsive layouts, empty states, tooltips  
- [ ] Toasts & error boundaries  

### Phase 2 — Backend Integration
- [ ] Setup Next.js API routes (or Fastify service)  
- [ ] PostgreSQL (core budgets & expenses)  
- [ ] MongoDB (analytics)  
- [ ] Redis (cache & sessions)  
- [ ] Auth (JWT or OAuth2 PKCE)  

### Phase 3 — Observability & Scale
- [ ] OpenTelemetry tracing (front + back)  
- [ ] Logging to Loki/Grafana  
- [ ] Metrics to Prometheus  
- [ ] CI/CD with lint, test, typecheck, Playwright E2E  

---

## 🗂️ Project Structure

```
finance-web/
├─ app/
│  ├─ (auth)/login/page.tsx
│  ├─ (dashboard)/dashboard/page.tsx
│  ├─ (settings)/allocations/page.tsx
│  ├─ globals.css
│  └─ layout.tsx
├─ components/
│  ├─ charts/Donut.tsx
│  ├─ expenses/ExpenseModal.tsx
│  ├─ summary/BudgetTable.tsx
│  ├─ targets/AllocationControls.tsx
│  ├─ header/AppHeader.tsx
│  ├─ auth/LoginForm.tsx
│  └─ ui/ (shadcn components: button, card, table, dialog, etc.)
├─ lib/
│  ├─ calc.ts
│  ├─ constants.ts
│  ├─ types.ts
│  ├─ mock-data.ts
│  └─ store.ts
├─ public/
│  └─ favicon.svg
├─ .eslintrc.cjs
├─ .prettierrc
├─ tsconfig.json
├─ next.config.mjs
├─ package.json
└─ tailwind.config.ts
```

---

## 🌐 Routes (current mock stage)

- `/login` → login form (mock session, no backend)  
- `/dashboard` → main dashboard, 3 columns:  
  - **Expenses** (donut chart)  
  - **Summary** (budget table + totals)  
  - **Targets** (allocation percentages, must sum 100%)  
- `/settings/allocations` → full allocations editor  

---

## 🏗️ Flow & Architecture

### Front-end flow (mock stage)
1. User logs in at `/login` → state `loggedIn=true` in store.  
2. Dashboard loads mocked allocations + expenses from Zustand/localStorage.  
3. Donut chart calculates totals & category slices from expenses.  
4. Budget table shows “Should Spend vs Spent vs Used%”.  
5. Add Expense → opens modal → validated by Zod → saved in store → chart & table auto-update.  
6. Allocations editor allows user to edit target percentages → validated to sum 100%.  

### Back-end flow (future stage)
- **Controllers/Services (Node/Next API)**  
  - `AuthController` → login/register, issue JWT  
  - `BudgetController` → CRUD budgets & allocations  
  - `ExpenseController` → CRUD expenses  
- **Flow**  
  - UI (React) → API Routes (`/api/expenses`, `/api/budget`, `/api/auth`)  
  - Service Layer (use cases / business logic)  
  - Repository Layer (Postgres, Mongo, Redis)  
- **Class pattern (DDD-inspired)**  
  - Entities: `Expense`, `Budget`, `Allocation`  
  - Services: `ExpenseService`, `BudgetService`  
  - Controllers: Next.js API handlers mapping to services  
  - Repositories: DB adapters (Prisma/TypeORM for Postgres; Mongoose for Mongo)  

---

## ⚡ How to Run (Front Only)

```bash
# 1. Create project
npm create next-app@latest finance-web -- --ts --eslint --tailwind
cd finance-web

# 2. Init shadcn/ui
npx shadcn@latest init
npx shadcn@latest add button card table dialog input label select progress separator tabs tooltip toast

# 3. Install dependencies
npm i recharts zustand react-hook-form zod date-fns lucide-react

# 4. Run dev server
npm run dev
```

- App runs at [http://localhost:3000](http://localhost:3000)  
- Login: any email (mock only)  
- Navigate to `/dashboard` to see 3-column finance board  
- Navigate to `/settings/allocations` to edit target percentages  

---

## 📝 Next Steps
- [ ] Implement `lib/types.ts`, `lib/mock-data.ts`, `lib/store.ts`, `lib/calc.ts`  
- [ ] Add Dashboard grid with `Donut`, `BudgetTable`, `AllocationControls`  
- [ ] Add `ExpenseModal` with form & validation  
- [ ] Polish UI (dark theme, responsive, tooltips, toasts)  
