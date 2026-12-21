# Công thức có nguồn, hình ảnh và bộ món thịnh hành — Thiết kế

Nối tiếp `2026-12-21-food-roulette-design.md` (app đã chạy tại https://caoviethoang999.github.io/self_project/).

## Mục đích

Người dùng thấy kết quả quay ra chưa đủ để nấu và chưa đủ tin: 84/105 món chỉ có mô tả + nút tìm Google/YouTube; 21 công thức có sẵn do Claude tự viết, không dẫn nguồn; không có ảnh. Người dùng muốn **mỗi món** có: hình ảnh, nguyên liệu cụ thể (định lượng), các bước làm, **nguồn công thức** (link) và **vài nguồn tương tự** để đối chiếu.

Ưu tiên của người dùng: **nội dung tiếng Việt** và **các món đang thịnh hành**.

## Mục tiêu

- Mọi món trong app đều có công thức đầy đủ dựa trên một nguồn tiếng Việt có thật, kèm link nguồn chính và 2–3 link tham khảo khác.
- Mọi món có ảnh từ bài công thức nguồn, ghi rõ nguồn ảnh; ảnh lỗi thì hiện ảnh minh hoạ thay thế.
- Bộ món ~110–120 món thịnh hành (danh sách bên dưới).

## Ngoài phạm vi

- Tăng số món lên hàng trăm/hàng nghìn.
- Kho công thức tiếng Anh hoặc dịch máy.
- Người dùng tự thêm/sửa công thức trong app.
- Các lỗi nhỏ còn hoãn từ lần trước (tên nhóm bộ lọc cho trình đọc màn hình, màu ô vòng quay…) — làm riêng.

## Điều cần tránh

- **Link bịa hoặc link chết.** Mọi link phải là trang Claude đã mở và đọc được; có script kiểm tra link.
- **Nguyên liệu/các bước không khớp nguồn.** Định lượng lấy theo nguồn chính; các bước viết lại nhưng không đổi ý.
- **Chép nguyên văn** văn bản của trang công thức. Các bước được viết lại bằng lời của Claude và ghi "Theo: <nguồn>". Ảnh chỉ nhúng từ trang nguồn, không sao chép vào repo.
- **Ảnh sai món.** Ảnh lấy từ chính bài công thức nguồn nên khớp món.
- Bỏ các kiểm tra an toàn thực phẩm đã có.

## Các cách đã cân nhắc

1. **Claude tự tra cứu từng món trong phiên này** — **đã chọn.** Chính xác, đúng tiếng Việt, cách viết đồng đều. Ước tính ~1–1,5 triệu token (đo thử: tìm kiếm ~2k + đọc trang nguồn ~1,5k token/món).
2. Như (1) nhưng chia nhiều trợ lý song song — nhanh hơn, tốn thêm 30–50% token, dễ lệch cách viết.
3. Chỉ lưu link + ảnh, không viết các bước — loại: quay lại đúng vấn đề người dùng nêu.
4. Kho công thức tiếng Anh dịch sang — loại: ngược ưu tiên tiếng Việt và món thịnh hành.

## Đã quyết định cùng người dùng

- Mọi món đều đủ thông tin (không để món "chưa có công thức").
- Tiếng Việt, món thịnh hành, ~110–120 món.
- Cách (1).

## Quyết định của Claude (người dùng có thể sửa)

### Dữ liệu

- Mỗi món **bắt buộc** có `recipe`, và recipe thêm:
  - `source: { name: string; url: string }` — nguồn chính, định lượng lấy theo đây.
  - `alternatives: { name: string; url: string }[]` — 2–3 link khác, mỗi link một trang khác với nguồn chính.
- Mỗi món có `image: { url: string; credit: string; pageUrl: string }` — **ảnh đại diện của chính bài công thức** (thẻ `og:image` của trang nguồn chính, hoặc trang tham khảo nếu nguồn chính không có ảnh).
  - **Người dùng chọn (cách C)** vì repo phi thương mại, dùng học tập. Claude đã nói rõ: phi thương mại không tự động cho phép dùng ảnh có bản quyền; rủi ro là chủ trang yêu cầu gỡ.
  - Giảm rủi ro: **không tải ảnh vào repo**; app hiển thị ảnh trực tiếp từ máy chủ của trang nguồn (đã thử: CDN của Điện Máy Xanh trả ảnh bình thường khi trang khác nhúng), ghi "Ảnh: <tên trang>" và link về bài gốc.
  - Service worker lưu ảnh đã xem vào bộ nhớ đệm trên máy người dùng (CacheFirst, tối đa ~200 ảnh) để xem lại khi mất mạng.
  - Ảnh lỗi/không tải được → hiện khối minh hoạ emoji trên nền men lam.
- Nguồn ưu tiên (tiếng Việt, có định lượng rõ): Điện Máy Xanh / Bách Hóa Xanh (mục Vào bếp), Cooky, VnExpress (mục Ẩm thực), Điện Máy Chợ Lớn, Cookpad VN. Nguồn chính nên là trang có bảng nguyên liệu kèm định lượng.
- Viết lại các bước: giữ đúng thứ tự, nhiệt độ, thời gian, lượng; câu chữ của Claude, ngắn gọn. Gia vị nguồn ghi chung chung (bột ngọt, hạt nêm) giữ lại và ghi "(tuỳ chọn)".
- Giữ `safetyNote` và kiểm tra an toàn hiện có; mở rộng kiểm tra sang **mọi** nguyên liệu trong công thức (kể cả dòng không gắn mã nguyên liệu).

### Kiểm tra

- Unit test dữ liệu: mọi món có recipe, source là https, 2–3 alternatives khác URL nguồn chính và khác nhau, mọi món có image với url https, credit và pageUrl.
- Script `npm run check-links` (không chạy trong CI vì phụ thuộc mạng): gọi từng link nguồn/tham khảo/ảnh, báo link không trả về 2xx/3xx.

### Giao diện (thẻ kết quả)

```
┌───────────────────────────────┐
│ [ảnh món, tỉ lệ 4:3]          │
│ Ảnh: Điện Máy Xanh            │  ← link bài gốc
│ Gà kho gừng                   │
│ Việt Nam  45 phút  Vừa        │
│ Cần mua thêm: Gừng            │
│ Nguyên liệu (3 người)         │
│  Ức gà ............ 400 g     │
│ Cách làm  1. … 2. …           │
│ Lưu ý an toàn …               │
│ Theo: Điện Máy Xanh  [mở]     │
│ Tham khảo thêm: Cooky, …      │
│ [Xem video YouTube] [Quay món khác] │
└───────────────────────────────┘
```

- Bỏ nhánh "Món này chưa có công thức". Giữ nút tìm video YouTube (hữu ích để xem thao tác).

### Bộ món (~114)

Bỏ 11 món ít người nấu: Goulash, Quiche Lorraine, Ratatouille, Súp hành Pháp, Khoai tây gratin, Paella, Salad Hy Lạp, Nasi Goreng, Lassi xoài, Nước ép táo cà rốt, Milkshake chuối.

Thêm 20 món thịnh hành: Bánh tráng trộn, Mì cay Hàn Quốc, Kimbap, Lẩu Thái, Gà ủ muối, Bánh flan, Chè khúc bạch, Bún đậu mắm tôm, Bánh mì chảo, Chả giò, Bún riêu, Hủ tiếu Nam Vang, Cơm gà xối mỡ, Mì trộn Indomie, Sữa chua nếp cẩm, Trà đào cam sả, Bánh mì nướng muối ớt, Gà nướng mật ong, Xôi xéo, Mì Ý sốt kem nấm.

94 món còn lại giữ nguyên tên; mô tả, thời gian, độ khó, nguyên liệu chính được cập nhật theo nguồn chính nếu khác.

### Cách làm

- Theo đợt ~20 món (Việt → Á → Âu → đồ uống/tráng miệng → món mới), mỗi đợt một commit, kiểm tra dữ liệu xanh mới commit. Dừng giữa chừng không mất phần đã xong.
- Món chưa xử lý vẫn chạy được trong app trong lúc làm (các trường mới tạm tuỳ chọn); khi xong hết, test chuyển sang bắt buộc.

## Để người xây quyết định

- Cách trích phần nguyên liệu/các bước từ trang nguồn (script trích văn bản, đọc trang).
- Chọn nguồn chính giữa các trang khi nhiều trang cùng tốt.
- Chi tiết trình bày ảnh và chú thích ảnh, miễn đọc rõ trên điện thoại.

## Quyết định về ảnh

Đã cân nhắc: (A) chỉ ảnh Wikimedia Commons giấy phép tự do — ước tính chỉ 1/2–2/3 số món có ảnh đúng; (B) A + ảnh AI qua vidIQ (tốn credit, không phải ảnh thật); (C) ảnh của trang công thức — **người dùng chọn C**.
