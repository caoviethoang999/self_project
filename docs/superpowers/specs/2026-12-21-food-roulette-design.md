# Vòng quay món ăn — Thiết kế

## Mục đích

Người dùng không biết hôm nay nấu gì. Họ mở app, chọn nguyên liệu đang có trong tủ lạnh và thời gian nấu tối đa, rồi quay. App ra một món (hoặc đồ uống) mà họ **tự nấu được ngay**, kèm thông tin để vào bếp.

Thành công = quay ra món nấu được với đồ đang có (hoặc chỉ cần mua thêm 1–2 thứ), và có đủ thông tin để bắt đầu nấu không cần nghĩ thêm.

## Mục tiêu

- Kho dữ liệu ~200–300 món: món Á (Việt, Trung, Nhật, Hàn, Thái…), món Âu (Ý, Pháp, Mỹ…) và đồ uống.
- Mỗi món có: tên, ẩm thực, loại (món chính / món phụ / canh-súp / tráng miệng / đồ uống), nguyên liệu chính, mô tả ngắn, thời gian nấu (phút), độ khó, nút tìm công thức (YouTube, Google).
- ~40–60 món phổ biến có **công thức đầy đủ**: định lượng, các bước, khẩu phần.
- Lọc theo **nguyên liệu trong tủ lạnh** và **thời gian nấu**.
- Chạy tốt trên điện thoại, cài lên màn hình chính như app, dùng được khi không có mạng.

## Ngoài phạm vi

- Tài khoản, đăng nhập, server/backend.
- Dinh dưỡng, calo.
- Ảnh món ăn (tránh vấn đề bản quyền; dùng emoji/màu theo ẩm thực).
- Danh sách đi chợ, lên thực đơn tuần (có thể làm sau).
- Người dùng tự thêm món qua giao diện (thêm món = sửa file dữ liệu).

## Điều cần tránh (thất bại dù app chạy được)

- **Công thức sai** về định lượng, thời gian hay an toàn thực phẩm (ví dụ thịt gà/heo nấu chưa chín). Công thức đầy đủ phải được kiểm kỹ; thà ít món mà đúng.
- Bộ lọc quá chặt khiến vòng quay thường chỉ còn 0–2 món.
- Chọn nguyên liệu tủ lạnh phiền đến mức người dùng bỏ qua bước lọc.

## Các cách đã cân nhắc

1. **Web app React + TypeScript, cài như app (PWA), đăng trên GitHub Pages** — **đã chọn**. Dùng trong bếp trên điện thoại, nhớ tủ lạnh, dữ liệu dễ mở rộng, repo đã có GitHub.
2. Một file HTML duy nhất — nhanh nhưng khó mở rộng khi dữ liệu và tính năng lớn dần.
3. App di động thật (React Native/Flutter) — không thêm giá trị so với (1), phát hành phức tạp.

## Đã quyết định cùng người dùng

- App để **tự nấu** món quay ra.
- Dữ liệu kiểu **kết hợp**: mọi món có thông tin gọn + nút tìm công thức; ~40–60 món phổ biến có công thức đầy đủ.
- Lọc theo nguyên liệu tủ lạnh và thời gian nấu.
- Cách xây: (1) ở trên.

## Quyết định của Claude (người dùng có thể sửa)

- **Ngôn ngữ giao diện và dữ liệu: tiếng Việt.** Tên món giữ tên gốc khi phổ biến (Carbonara, Ramen, Tteokbokki) kèm mô tả tiếng Việt.
- **Công nghệ:** Vite + React + TypeScript, `vite-plugin-pwa`, test bằng Vitest, deploy GitHub Pages qua GitHub Actions.
- **Dữ liệu nằm trong repo** dưới dạng file TypeScript có kiểu (`src/data/`), không có backend:
  - `ingredients.ts`: danh mục nguyên liệu chuẩn hoá (id, tên tiếng Việt, nhóm: thịt, hải sản, rau củ, trứng-sữa, tinh bột, gia vị…, cờ `staple` cho đồ luôn có sẵn).
  - `dishes/*.ts`: món, tham chiếu nguyên liệu bằng id; `recipe` tuỳ chọn (khẩu phần, nguyên liệu kèm định lượng, các bước).
  - Test kiểm tra dữ liệu: mọi id nguyên liệu tồn tại, không trùng id món, thời gian > 0, món có công thức thì có bước.
- **Đồ luôn có sẵn** (không bắt người dùng chọn, không tính là thiếu): muối, đường, tiêu, nước mắm, nước tương, dầu ăn, tỏi, hành tím, nước. Danh sách nằm trong dữ liệu, sửa được.
- **Quy tắc lọc nguyên liệu:**
  - Tủ lạnh trống → không lọc theo nguyên liệu.
  - Có chọn nguyên liệu → món vào vòng quay nếu thiếu ≤ N nguyên liệu chính (không tính đồ có sẵn) **và** dùng ít nhất 1 nguyên liệu đã chọn. N mặc định 2, người dùng chỉnh 0/1/2.
  - Kết quả hiện "Cần mua thêm: …".
- **Lọc thời gian:** ≤15 / ≤30 / ≤60 phút / bất kỳ. Lọc thêm loại: Món ăn / Đồ uống / Tất cả.
- **Vòng quay:** tối đa 12 ô để đọc được tên. Nhiều món phù hợp hơn thì lấy ngẫu nhiên 12, có nút "Đổi bộ món". Xác suất đều. Có hiệu ứng quay ~3–4 giây, tôn trọng `prefers-reduced-motion`.
- **Không có món nào phù hợp:** hiện thông báo và gợi ý nới lọc (tăng N, tăng thời gian).
- **Thẻ kết quả:** tên, ẩm thực, thời gian, độ khó, nguyên liệu (đánh dấu cái có/thiếu), mô tả, công thức đầy đủ nếu có, nút "Tìm công thức trên YouTube/Google", nút "Quay lại".
- **Lưu trên máy (localStorage):** nguyên liệu tủ lạnh, các lựa chọn lọc, lịch sử ~20 lần quay gần nhất.
- **Chọn nguyên liệu:** ô tìm kiếm + chip theo nhóm, chạm để bật/tắt; nút "Xoá hết".

## Để người xây quyết định

- Cấu trúc component, cách vẽ vòng quay (SVG hay canvas), thư viện animation nếu cần.
- Phong cách giao diện cụ thể (màu, font), miễn dễ đọc trên điện thoại.
- Chia file dữ liệu theo ẩm thực hay theo loại.
- Thứ tự thêm món: nên làm bộ dữ liệu nhỏ (~30 món) để dựng app trước, rồi mở rộng lên đủ số lượng.
