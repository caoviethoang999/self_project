# Vòng quay món ăn — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Web app (PWA) tiếng Việt: chọn nguyên liệu trong tủ lạnh + thời gian nấu, quay vòng quay, ra một món/đồ uống tự nấu được kèm thông tin hoặc công thức.

**Architecture:** SPA tĩnh, không backend. Dữ liệu món/nguyên liệu là file TypeScript có kiểu trong `src/data/`. Logic thuần (lọc, chọn ô vòng quay, lưu trữ, tìm kiếm) tách khỏi UI trong `src/logic/` và được test đơn vị. UI React đọc logic đó; trạng thái người dùng lưu localStorage.

**Tech Stack:** Vite, React 18, TypeScript (strict), Vitest + @testing-library/react + jsdom, vite-plugin-pwa, GitHub Actions → GitHub Pages.

**Spec:** `docs/superpowers/specs/2026-12-21-food-roulette-design.md`

## Global Constraints

- Mọi chữ hiển thị và dữ liệu bằng tiếng Việt; tên món giữ tên gốc khi phổ biến (Carbonara, Ramen, Tteokbokki).
- Không backend, không tài khoản, không ảnh món (dùng emoji/màu).
- Đồ luôn có sẵn (`staple: true`): muối, đường, tiêu, nước mắm, nước tương, dầu ăn, tỏi, hành tím, nước.
- Lọc nguyên liệu: tủ lạnh trống → không lọc; ngược lại món phải thiếu ≤ N nguyên liệu chính không-staple **và** dùng ≥ 1 nguyên liệu đã chọn. N ∈ {0,1,2}, mặc định 2.
- Lọc thời gian: ≤15 / ≤30 / ≤60 / bất kỳ. Lọc loại: Món ăn / Đồ uống / Tất cả.
- Vòng quay tối đa 12 ô, xác suất đều, quay ~3–4 giây, tôn trọng `prefers-reduced-motion`.
- Lịch sử lưu tối đa 20 lần quay.
- Công thức đầy đủ phải đúng; thịt gà/heo/bò xay, hải sản phải có hướng dẫn nấu chín (`safetyNote` hoặc trong bước).
- Mục tiêu dữ liệu **đợt đầu** (người dùng chọn giảm để tiết kiệm): ~100 món, ~20 món có `recipe`. Mục tiêu cuối của spec (200–300 món, 40–60 công thức) để đợt sau.
- GitHub Pages base path: `/self_project/`.

## Review Focus

1. **localStorage hỏng hoặc phiên bản cũ** (JSON lỗi, thiếu trường, id nguyên liệu đã bị xoá khỏi dữ liệu) → app mở bình thường với mặc định / bỏ id lạ, không trắng trang. Test ở Task 4.
2. **Tìm nguyên liệu không dấu** ("ga" phải ra "Gà", "hanh tay" ra "Hành tây") — người dùng điện thoại hay gõ không dấu. Test ở Task 4.
3. **Chỉ còn 1 hoặc 2 món phù hợp** → vòng quay vẫn vẽ và quay được, kết quả là đúng món đó. Test ở Task 3 và Task 5.
4. **Bấm "Quay" liên tục khi đang quay** → bỏ qua, không đổi kết quả giữa chừng. Test ở Task 5.
5. **Người dùng chọn cả nguyên liệu staple** (nếu UI để lộ) hoặc dữ liệu có món chỉ toàn staple → staple không bao giờ tính là thiếu và không tính là "dùng nguyên liệu đã chọn". Test ở Task 2.

---

## File Structure

```
index.html
vite.config.ts            # base, PWA, vitest config
src/
  main.tsx
  App.tsx                 # ghép các phần, giữ state
  App.css
  data/
    types.ts              # Ingredient, Dish, Recipe, ...
    ingredients.ts        # INGREDIENTS: Ingredient[]
    dishes/
      index.ts            # DISHES: Dish[] (gộp các file dưới)
      viet.ts
      a-khac.ts           # Trung, Nhật, Hàn, Thái, Á khác
      au.ts               # Ý, Pháp, Mỹ, Âu khác
      do-uong.ts
    data.test.ts          # kiểm tra toàn vẹn dữ liệu
  logic/
    filter.ts  filter.test.ts
    wheel.ts   wheel.test.ts
    storage.ts storage.test.ts
    search.ts  search.test.ts
  components/
    FridgePicker.tsx  Filters.tsx  Wheel.tsx  ResultCard.tsx  EmptyState.tsx  History.tsx
    App.test.tsx (ở src/)
.github/workflows/deploy.yml
public/icons/             # icon PWA 192/512
```

---

### Task 1: Khung dự án + kiểu dữ liệu + bộ dữ liệu khởi đầu (~30 món)

**Files:**
- Create: `package.json`, `vite.config.ts`, `tsconfig.json`, `index.html`, `src/main.tsx`, `src/App.tsx` (tạm hiển thị số món), `.gitignore`
- Create: `src/data/types.ts`, `src/data/ingredients.ts`, `src/data/dishes/{index,viet,a-khac,au,do-uong}.ts`
- Test: `src/data/data.test.ts`

**Interfaces:**
- Produces (`src/data/types.ts`):
  ```ts
  export type IngredientGroup = 'thit' | 'hai-san' | 'rau-cu' | 'trung-sua' | 'tinh-bot' | 'dau-hat' | 'trai-cay' | 'gia-vi' | 'khac';
  export interface Ingredient { id: string; name: string; group: IngredientGroup; staple?: boolean; aliases?: string[] }
  export type Cuisine = 'viet' | 'trung' | 'nhat' | 'han' | 'thai' | 'a-khac' | 'y' | 'phap' | 'my' | 'au-khac';
  export type DishKind = 'mon-chinh' | 'mon-phu' | 'canh-sup' | 'trang-mieng' | 'do-uong';
  export interface RecipeItem { ingredientId?: string; name: string; amount: string }
  export interface Recipe { servings: number; items: RecipeItem[]; steps: string[]; safetyNote?: string }
  export interface Dish {
    id: string; name: string; cuisine: Cuisine; kind: DishKind; emoji: string;
    description: string; ingredients: string[]; // id nguyên liệu chính
    minutes: number; difficulty: 1 | 2 | 3; recipe?: Recipe;
  }
  ```
- Produces: `INGREDIENTS: Ingredient[]` (`src/data/ingredients.ts`), `DISHES: Dish[]` (`src/data/dishes/index.ts`), `INGREDIENT_BY_ID: Map<string, Ingredient>` (`src/data/ingredients.ts`).

- [ ] **Step 1:** `npm create vite@latest . -- --template react-ts`, thêm `vitest @testing-library/react @testing-library/jest-dom @testing-library/user-event jsdom`. Trong `vite.config.ts`: `base: '/self_project/'`, `test: { environment: 'jsdom', setupFiles: ['src/test-setup.ts'] }`. Script `"test": "vitest run"`.
- [ ] **Step 2: Viết test toàn vẹn dữ liệu (failing)** trong `src/data/data.test.ts`:
  - `id món không trùng`; `id nguyên liệu không trùng`
  - `mọi id trong dish.ingredients và recipe.items[].ingredientId tồn tại trong INGREDIENTS`
  - `minutes > 0`, `difficulty ∈ {1,2,3}`, `emoji` và `description` không rỗng
  - `món có recipe: servings ≥ 1, items.length ≥ 1, steps.length ≥ 1`
  - `kind === 'do-uong'` ⇔ món nằm trong `do-uong.ts`
  - `đủ 9 staple`: các id `muoi, duong, tieu, nuoc-mam, nuoc-tuong, dau-an, toi, hanh-tim, nuoc` tồn tại và `staple === true`
  - `mỗi món có ít nhất 1 nguyên liệu chính không phải staple`
  - `ít nhất 30 món` (sẽ nâng ở Task 7–9)
- [ ] **Step 3:** Chạy `npm test` → FAIL (thiếu dữ liệu).
- [ ] **Step 4:** Viết `types.ts`, `ingredients.ts` (~80 nguyên liệu phổ biến, có `aliases` cho tên gọi khác, ví dụ "thịt heo"/"thịt lợn"), ~30 món trải đều 4 file, trong đó ~8 món có `recipe`.
- [ ] **Step 5:** `npm test` → PASS; `npm run build` thành công.
- [ ] **Step 6: Commit** `feat: scaffold app with typed seed data`

---

### Task 2: Logic lọc món

**Files:** Create `src/logic/filter.ts`, test `src/logic/filter.test.ts`

**Interfaces:**
- Consumes: `Dish`, `Ingredient` (Task 1)
- Produces:
  ```ts
  export type MaxMissing = 0 | 1 | 2;
  export type MaxMinutes = 15 | 30 | 60 | null;
  export type KindFilter = 'food' | 'drink' | 'all';
  export interface Filters { fridge: string[]; maxMissing: MaxMissing; maxMinutes: MaxMinutes; kind: KindFilter }
  export const DEFAULT_FILTERS: Filters; // { fridge: [], maxMissing: 2, maxMinutes: null, kind: 'all' }
  export interface Match { dish: Dish; have: string[]; missing: string[] } // id nguyên liệu không-staple
  export function filterDishes(dishes: Dish[], byId: Map<string, Ingredient>, f: Filters): Match[];
  ```

- [ ] **Step 1: Test (failing)** với dữ liệu giả nhỏ trong file test (không dùng DISHES thật):
  - `tủ lạnh trống → trả mọi món qua lọc thời gian/loại, missing = mọi nguyên liệu không-staple`
  - `fridge=[ga], maxMissing=2: món cần [ga, hanh-tay, ot] → có, missing=[hanh-tay, ot]`
  - `cùng món nhưng maxMissing=1 → bị loại`
  - `món thiếu 0 nhưng không dùng nguyên liệu nào trong fridge → bị loại khi fridge không rỗng`
  - `staple không bao giờ nằm trong missing hay have; fridge=[toi] chỉ chứa staple → coi như tủ lạnh trống` (Review Focus 5)
  - `maxMinutes=30 loại món 31 phút, giữ món 30 phút`
  - `kind 'drink' chỉ giữ do-uong; 'food' loại do-uong`
  - `id lạ trong fridge bị bỏ qua, không ném lỗi`
- [ ] **Step 2:** `npx vitest run src/logic/filter.test.ts` → FAIL.
- [ ] **Step 3:** Cài đặt `filterDishes`; giữ thứ tự của mảng đầu vào.
- [ ] **Step 4:** Chạy lại → PASS.
- [ ] **Step 5: Commit** `feat: dish filtering by fridge, time and kind`

---

### Task 3: Logic vòng quay

**Files:** Create `src/logic/wheel.ts`, test `src/logic/wheel.test.ts`

**Interfaces:**
- Produces:
  ```ts
  export const MAX_SLICES = 12;
  export type Rng = () => number; // [0,1)
  export function pickWheelSet<T>(items: T[], rng: Rng, max?: number): T[]; // ≤ max phần tử, không lặp, ngẫu nhiên
  export function spin(sliceCount: number, currentRotation: number, rng: Rng):
    { index: number; rotation: number }; // rotation tính bằng độ, tuyệt đối
  ```
  Quy ước: ô `i` chiếm góc `[i*360/n, (i+1)*360/n)` tính từ đỉnh theo chiều kim đồng hồ; kim chỉ ở đỉnh. `rotation` mới = `currentRotation` + ít nhất 5 vòng + phần đưa tâm ô `index` (có lệch ngẫu nhiên trong ±40% bề rộng ô) về dưới kim.

- [ ] **Step 1: Test (failing):**
  - `pickWheelSet 30 phần tử → 12 phần tử khác nhau, đều thuộc đầu vào`
  - `pickWheelSet 5 phần tử → đủ 5`; `0 phần tử → []`
  - `spin(n, r, rng): 0 ≤ index < n; rotation − r ≥ 5*360`
  - `ô dưới kim sau khi quay đúng là index`: với `normalized = ((360 - rotation % 360) % 360)`, `Math.floor(normalized / (360/n)) === index` — chạy với n ∈ {1,2,7,12} và 50 giá trị rng
  - `spin(1, …) → index 0` (Review Focus 3)
  - `phân bố đều`: 12 000 lần với `Math.random`, mỗi ô trong khoảng 800–1200
- [ ] **Step 2:** Chạy → FAIL. **Step 3:** Cài đặt (Fisher–Yates cho `pickWheelSet`). **Step 4:** Chạy → PASS.
- [ ] **Step 5: Commit** `feat: wheel slice selection and spin math`

---

### Task 4: Lưu trữ và tìm kiếm không dấu

**Files:** Create `src/logic/storage.ts`, `src/logic/search.ts` + test tương ứng

**Interfaces:**
- Consumes: `Filters`, `DEFAULT_FILTERS` (Task 2), `Ingredient` (Task 1)
- Produces:
  ```ts
  // storage.ts
  export const STORAGE_KEY = 'food-roulette:v1';
  export const HISTORY_LIMIT = 20;
  export interface HistoryEntry { dishId: string; at: number }
  export interface SavedState { filters: Filters; history: HistoryEntry[] }
  export function loadState(storage: Storage, validIngredientIds: Set<string>, validDishIds: Set<string>): SavedState;
  export function saveState(storage: Storage, s: SavedState): void;
  export function addHistory(history: HistoryEntry[], dishId: string, at: number): HistoryEntry[]; // mới nhất đầu, cắt 20
  // search.ts
  export function normalizeVi(s: string): string; // bỏ dấu, đ→d, chữ thường, gộp khoảng trắng
  export function searchIngredients(list: Ingredient[], query: string): Ingredient[]; // khớp name hoặc aliases, query rỗng → cả list
  ```

- [ ] **Step 1: Test (failing):**
  - `không có dữ liệu → DEFAULT_FILTERS, history []`
  - `JSON hỏng / không phải object / maxMissing = 5 / kind = 'x' → giá trị mặc định cho trường hỏng, không ném lỗi` (Review Focus 1)
  - `id nguyên liệu và id món không còn tồn tại bị lọc bỏ`
  - `saveState rồi loadState trả lại đúng`; `saveState khi storage.setItem ném lỗi (quota/private mode) → không ném`
  - `addHistory giữ tối đa 20, mới nhất ở đầu`
  - `normalizeVi('Gà Đồi  Nướng') === 'ga doi nuong'`
  - `searchIngredients('ga') có Gà; 'hanh tay' có Hành tây; 'lon' khớp alias 'thịt lợn'` (Review Focus 2)
- [ ] **Step 2:** FAIL. **Step 3:** Cài đặt (`normalize('NFD')` + bỏ dấu kết hợp, xử lý `đ/Đ` riêng). **Step 4:** PASS.
- [ ] **Step 5: Commit** `feat: persisted state and accent-insensitive search`

---

### Task 5: Giao diện

**Files:**
- Create: `src/components/{FridgePicker,Filters,Wheel,ResultCard,EmptyState,History}.tsx`, `src/App.css`
- Modify: `src/App.tsx`
- Test: `src/App.test.tsx`

**Interfaces:**
- Consumes: mọi thứ từ Task 1–4.
- Props (chốt để các component ghép được):
  - `FridgePicker({ ingredients: Ingredient[]; selected: string[]; onChange(ids: string[]): void })` — ô tìm kiếm + chip theo nhóm, ẩn staple, nút "Xoá hết".
  - `Filters({ value: Filters; onChange(f: Filters): void })` — thời gian (15/30/60/Bất kỳ), loại (Món ăn/Đồ uống/Tất cả), "Cho phép thiếu" 0/1/2.
  - `Wheel({ labels: {emoji: string; name: string}[]; rotation: number; spinning: boolean; onSpinEnd(): void })` — SVG; transition 3.5s, `prefers-reduced-motion` → 0s.
  - `ResultCard({ match: Match; byId: Map<string, Ingredient>; onRespin(): void })` — tên, ẩm thực, thời gian, độ khó, nguyên liệu có/thiếu, "Cần mua thêm: …", mô tả, công thức nếu có, link YouTube `https://www.youtube.com/results?search_query=` + `encodeURIComponent('cách làm ' + name)` và Google `https://www.google.com/search?q=` tương tự.
  - `EmptyState({ filters: Filters; onRelax(f: Filters): void })` — "Không có món nào hợp…", nút nới lọc (tăng maxMissing lên 2, rồi maxMinutes → null).
  - `History({ entries: HistoryEntry[]; dishes: Map<string, Dish> })`.
- App: giữ `filters`, `history`, `wheelSet` (từ `pickWheelSet(filterDishes(...))`, tính lại khi filters đổi hoặc bấm "Đổi bộ món"), `rotation`, `spinning`, `result`. Lưu qua `saveState` mỗi khi filters/history đổi.

- [ ] **Step 1: Test (failing)** trong `App.test.tsx` (mock `Math.random`, dùng `vi.useFakeTimers` hoặc gọi `transitionend`):
  - `mở app lần đầu → thấy nút "Quay" và vòng quay có ≤ 12 ô`
  - `chọn nguyên liệu + lọc chỉ còn 1 món → quay → ResultCard hiện đúng món đó` (Review Focus 3)
  - `bấm "Quay" hai lần liên tiếp khi đang quay → chỉ một kết quả, rotation chỉ đổi một lần` (Review Focus 4)
  - `lọc không còn món nào → EmptyState; bấm nới lọc → vòng quay xuất hiện lại`
  - `ResultCard hiện "Cần mua thêm" với đúng tên nguyên liệu thiếu`
  - `reload (render lại với cùng localStorage) → nguyên liệu tủ lạnh vẫn được chọn`
- [ ] **Step 2:** FAIL. **Step 3:** Cài đặt component + CSS mobile-first (vùng chạm ≥ 44px, vòng quay co theo chiều rộng màn hình). **Step 4:** `npm test` PASS.
- [ ] **Step 5:** `npm run dev`, kiểm tra tay ở viewport 375px: chọn tủ lạnh, quay, đọc kết quả, mở link công thức.
- [ ] **Step 6: Commit** `feat: roulette UI`

---

### Task 6: PWA và deploy GitHub Pages

**Files:** Modify `vite.config.ts`; create `public/icons/icon-192.png`, `public/icons/icon-512.png`, `.github/workflows/deploy.yml`

- [ ] **Step 1:** Thêm `vite-plugin-pwa` (`registerType: 'autoUpdate'`, manifest: name "Vòng quay món ăn", short_name "Ăn gì?", lang "vi", `display: 'standalone'`, `start_url`/`scope` = `/self_project/`, icon 192/512).
- [ ] **Step 2:** Workflow: trên push vào `main` → `npm ci`, `npm test`, `npm run build`, `actions/upload-pages-artifact` (dist), `actions/deploy-pages`.
- [ ] **Step 3: Kiểm tra:** `npm run build && npx vite preview` → DevTools Application có manifest và service worker; tắt mạng, tải lại vẫn chạy.
- [ ] **Step 4: Commit** `chore: PWA and GitHub Pages deploy`. (Bật Pages nguồn "GitHub Actions" trong Settings là việc người dùng tự làm; push chỉ khi người dùng đồng ý.)

---

### Task 7–9: Mở rộng dữ liệu

Mỗi task chỉ sửa một file dữ liệu (+ thêm nguyên liệu vào `ingredients.ts` nếu cần), gate là `src/data/data.test.ts` xanh. Mỗi task: viết món → `npm test` → tự rà công thức (định lượng hợp lý, thời gian khớp `minutes`, có bước nấu chín cho thịt/hải sản) → commit.

| Task | File | Số món mục tiêu | Có `recipe` |
|------|------|-----------------|-------------|
| 7 | `viet.ts` + `a-khac.ts` | 55–60 | 11–12 |
| 8 | `au.ts` | 25–28 | 5–6 |
| 9 | `do-uong.ts` | 15–18 | 3–4 |

- [ ] **Task 9 cuối:** nâng ngưỡng trong `data.test.ts` thành `≥ 100 món` và `≥ 20 món có recipe`; thêm test `mỗi recipe của món có thịt gà/heo/bò xay/hải sản có safetyNote hoặc một bước chứa "chín"`. Chạy `npm test` → PASS. Commit `feat: full dataset`.
