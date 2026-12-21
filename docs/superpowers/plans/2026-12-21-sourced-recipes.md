# Công thức có nguồn — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Mọi món có ảnh (nhúng từ bài nguồn), nguyên liệu định lượng, các bước, link nguồn chính và 2–3 link tham khảo; bộ món đổi thành ~114 món thịnh hành.

**Architecture:** Mở rộng kiểu `Recipe`/`Dish` với `source`, `alternatives`, `image`. Thẻ kết quả hiển thị các trường mới. Dữ liệu được tra cứu thủ công từng món bằng WebSearch + script trích trang (`scripts/research/extract.py`), viết theo đợt. Test dữ liệu ban đầu chỉ kiểm tra trường mới *khi có*, task cuối chuyển sang *bắt buộc*.

**Tech Stack:** như cũ (Vite, React 18, TS, Vitest, vite-plugin-pwa) + Python 3 stdlib cho script tra cứu, Node cho `check-links`.

**Spec:** `docs/superpowers/specs/2026-12-21-sourced-recipes-design.md`

## Global Constraints

- Nội dung tiếng Việt. Link phải là trang đã mở đọc được — không bịa link.
- Định lượng theo nguồn chính; các bước viết lại bằng lời của Claude, không chép nguyên văn; ghi "Theo: <nguồn>".
- Ảnh: `og:image` của bài nguồn (hoặc bài tham khảo), **không tải vào repo**, ghi "Ảnh: <tên trang>" + link bài gốc.
- `alternatives`: 2–3 link, khác URL nguồn chính và khác nhau.
- Gia vị chung chung của nguồn (bột ngọt, hạt nêm) giữ lại, ghi "(tuỳ chọn)".
- Giữ kiểm tra an toàn: công thức có thịt gia cầm/heo/xay/hải sản phải có `safetyNote` hoặc bước chứa "chín" — mở rộng sang cả dòng không có `ingredientId` (khớp theo tên).
- Bỏ 11 món: goulash, quiche, ratatouille, sup-hanh-phap, khoai-tay-gratin, paella, salad-hy-lap, nasi-goreng, lassi-xoai, nuoc-ep-tao-ca-rot, milkshake-chuoi.
- Thêm 20 món: bánh tráng trộn, mì cay Hàn Quốc, kimbap, lẩu Thái, gà ủ muối, bánh flan, chè khúc bạch, bún đậu mắm tôm, bánh mì chảo, chả giò, bún riêu, hủ tiếu Nam Vang, cơm gà xối mỡ, mì trộn Indomie, sữa chua nếp cẩm, trà đào cam sả, bánh mì nướng muối ớt, gà nướng mật ong, xôi xéo, mì Ý sốt kem nấm.
- Mỗi đợt dữ liệu một commit; `npm test` xanh trước khi commit.

## Review Focus

1. **Ảnh không tải được** (CDN chặn, link chết, mất mạng lần đầu) → khối emoji thay thế, không ảnh vỡ. Test ở Task 2.
2. **Link nguồn mở trong tab mới an toàn** (`rel="noopener noreferrer"`, `target="_blank"`) và tên nguồn đọc được, không phải URL thô. Test ở Task 2.
3. **Món đổi id/bị xoá còn trong lịch sử hoặc localStorage** → bị bỏ qua khi tải (đã có trong `loadState`); thêm test với id món bị xoá. Test ở Task 1.
4. **Định lượng/bước không khớp nguồn** — không test tự động được; mỗi đợt tự rà 3 món ngẫu nhiên với trang nguồn, ghi vào ledger.
5. **Ảnh rất lớn làm chậm điện thoại** → `loading="lazy"`, `decoding="async"`, khung tỉ lệ 4:3 cố định để không nhảy bố cục. Test ở Task 2 (thuộc tính có mặt).

---

### Task 1: Kiểu dữ liệu mới, test dữ liệu, công cụ tra cứu

**Files:**
- Modify: `src/data/types.ts`, `src/data/data.test.ts`, `src/logic/storage.test.ts`, `package.json`
- Create: `scripts/research/extract.py`, `scripts/check-links.mjs`

**Interfaces:**
- Produces (`types.ts`):
  ```ts
  export interface SourceLink { name: string; url: string }
  export interface DishImage { url: string; credit: string; pageUrl: string }
  // Recipe thêm: source?: SourceLink; alternatives?: SourceLink[]
  // Dish thêm: image?: DishImage
  ```
- Produces: `python3 -I scripts/research/extract.py <url>` in ra: `TITLE`, `IMAGE` (og:image), rồi khối văn bản từ dòng đầu chứa "Nguyên liệu" (tối đa 70 dòng, bỏ dòng < 3 ký tự).
- Produces: `npm run check-links` → `node scripts/check-links.mjs` đọc mọi url (source, alternatives, image.url, image.pageUrl) từ build dữ liệu, HEAD/GET song song tối đa 8, in link lỗi, exit 1 nếu có lỗi.

- [ ] **Step 1: Test (failing)** trong `data.test.ts`:
  - `món có source: url https, name không rỗng`
  - `món có alternatives: 2–3 phần tử, url https, khác source.url và khác nhau`
  - `món có image: url https, credit và pageUrl không rỗng`
  - `kiểm tra an toàn khớp cả dòng không có ingredientId theo tên` — dùng dữ liệu giả trong test: recipe có item `{ name: 'Thịt gà', amount: '1' }` không có `ingredientId`, không safetyNote, không bước "chín" → hàm `needsDonenessNote(recipe)` trả `true` (xuất từ `src/data/safety.ts`).
  - `storage.test.ts`: `lịch sử chứa id món đã bị xoá (vd 'goulash') bị bỏ qua`.
- [ ] **Step 2:** `npx vitest run` → FAIL (thiếu `safety.ts`).
- [ ] **Step 3:** Thêm kiểu; tạo `src/data/safety.ts` với `MUST_COOK_IDS`, `MUST_COOK_WORDS = ['gà','heo','lợn','ba chỉ','sườn','thịt xay','thịt băm','tôm','mực','nghêu','cá','vịt','bacon','xông khói']` và `needsDonenessNote(recipe: Recipe): boolean`; test dữ liệu dùng hàm này. Viết `extract.py`, `check-links.mjs`, script `check-links`.
- [ ] **Step 4:** `npx vitest run` → PASS; `python3 -I scripts/research/extract.py https://www.dienmayxanh.com/vao-bep/cach-lam-canh-ga-kho-gung-mem-thom-dam-vi-cuc-da-cho-bua-com-16897` in ra TITLE, IMAGE và khối nguyên liệu.
- [ ] **Step 5: Commit** `feat: sourced recipe types, data checks and research tools`

---

### Task 2: Thẻ kết quả có ảnh, nguồn, tham khảo

**Files:** Modify `src/components/ResultCard.tsx`, `src/App.css`, `vite.config.ts`; Test `src/components/ResultCard.test.tsx`

**Interfaces:** Consumes `SourceLink`, `DishImage` (Task 1). Props `ResultCard` không đổi.

- [ ] **Step 1: Test (failing)** — render `ResultCard` với một `Match` giả:
  - `có image → <img> với alt = tên món, loading="lazy", decoding="async"; chú thích "Ảnh: <credit>" là link tới pageUrl`
  - `ảnh lỗi (fireEvent.error) → img biến mất, hiện khối emoji (data-testid="dish-fallback")`
  - `không có image → khối emoji`
  - `có source → "Theo: <name>" là link target=_blank rel="noopener noreferrer"`
  - `alternatives → mục "Tham khảo thêm" liệt kê từng name là link`
  - `không còn chữ "chưa có công thức"` khi món có recipe; món không có recipe (dữ liệu cũ trong lúc chuyển) vẫn hiện link tìm Google như cũ.
- [ ] **Step 2:** FAIL. **Step 3:** Cài đặt; khung ảnh `aspect-ratio: 4/3; object-fit: cover`. `vite.config.ts` thêm runtimeCaching: ảnh từ mọi origin (`request.destination === 'image'`), `CacheFirst`, cache `dish-images`, `maxEntries: 200`, `maxAgeSeconds: 30 ngày`, `cacheableResponse: { statuses: [0, 200] }`. **Step 4:** `npm test` PASS, `npm run build` OK.
- [ ] **Step 5: Commit** `feat: result card shows photo, source and references`

---

### Task 3–8: Dữ liệu theo đợt

Mỗi món, theo thứ tự:
1. `WebSearch` "cách làm <tên món>" (mode standard).
2. Chọn nguồn chính: trang tiếng Việt có bảng nguyên liệu kèm định lượng (ưu tiên Điện Máy Xanh/Bách Hóa Xanh Vào bếp, Cooky, VnExpress, Điện Máy Chợ Lớn). Chạy `extract.py` trên nó.
3. Chọn 2–3 trang khác từ kết quả tìm kiếm làm `alternatives` (khác URL; ưu tiên khác trang web nếu có).
4. Ghi `recipe` (khẩu phần, items theo nguồn, steps viết lại, `safetyNote` nếu cần), `source`, `alternatives`, `image` (`og:image`, `credit` = tên trang, `pageUrl` = bài nguồn); cập nhật `minutes`/`difficulty`/`ingredients` chính nếu nguồn khác; thêm nguyên liệu mới vào `ingredients.ts` nếu cần.
5. Sau đợt: `npm test` xanh, `npm run check-links` cho đợt, tự rà 3 món ngẫu nhiên với nguồn, commit.

| Task | Đợt | Món |
|------|-----|-----|
| 3 | Việt 1 | 15 món đầu của `viet.ts` |
| 4 | Việt 2 | 15 món còn lại của `viet.ts` |
| 5 | Á | 29 món `a-khac.ts`; xoá nasi-goreng |
| 6 | Âu | `au.ts`; xoá goulash, quiche, ratatouille, sup-hanh-phap, khoai-tay-gratin, paella, salad-hy-lap |
| 7 | Đồ uống | `do-uong.ts`; xoá lassi-xoai, nuoc-ep-tao-ca-rot, milkshake-chuoi |
| 8 | Món mới | 20 món mới vào đúng file theo ẩm thực/loại |

Commit mỗi task: `feat(data): sourced recipes — <đợt>`.

---

### Task 9: Bắt buộc đủ trường, kiểm tra link toàn bộ

**Files:** Modify `src/data/data.test.ts`, `src/components/ResultCard.tsx`

- [ ] **Step 1: Test (failing → do còn món thiếu, nếu có):** `mọi món có recipe, recipe.source, 2–3 alternatives và image`; `có ít nhất 110 món`.
- [ ] **Step 2:** `npx vitest run src/data` → PASS (đợt 3–8 đã đủ) — nếu FAIL, bổ sung món thiếu.
- [ ] **Step 3:** Bỏ nhánh "chưa có công thức" trong `ResultCard` và test tương ứng; `npm test` PASS.
- [ ] **Step 4:** `npm run check-links` → 0 link lỗi (link lỗi: thay bằng trang khác đã kiểm).
- [ ] **Step 5: Commit** `feat(data): every dish sourced`
