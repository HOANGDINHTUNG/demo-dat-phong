# Biên bản nghiệm thu: làm việc cùng AI theo TDD

**Bài:** Demo đặt phòng, quy tắc "chỉ hủy được lịch chưa bắt đầu"
**Công cụ AI:** Claude Code
**Ngày:** 30/12/2026

## 1. Đầu bài

| # | Tiêu chí | Kết quả mong đợi |
|---|---|---|
| 1 | Hủy lịch chưa bắt đầu | 200, lịch thành "Đã hủy" |
| 2 | Hủy lịch đã qua | 409, lịch vẫn "Đã đặt" |
| 3 | Hủy lịch bắt đầu đúng lúc này | 409, lịch vẫn "Đã đặt" |

## 2. Diễn biến cuộc trò chuyện

| Lượt | Tui yêu cầu | AI làm | Tui quyết định |
|---|---|---|---|
| Mở đầu | Làm bài thực hành theo demo trên starter-kit, nộp link GitHub | Đọc code, chạy 2 test có sẵn, báo là không có file đề bài và hỏi lại | Chọn hướng spec → test → code, repo public |
| RED | Chỉ viết test, chưa sửa `src/` | Viết `tests/cancel.test.js`, mỗi tiêu chí một test | |
| GREEN | Viết code vừa đủ, không sửa test, test sai thì dừng lại | Thêm điều kiện trả 409, không sửa test | |
| REFACTOR | Tách "chưa bắt đầu" thành hàm, không đổi hành vi | Tách hàm `hasNotStarted` | |
| Nộp bài | Đồng ý commit và đẩy lên GitHub | Tạo 3 commit, push | Đồng ý |

**Ghi đúng thực tế:** tui dán cả 3 prompt RED, GREEN, REFACTOR trong một tin nhắn. AI chạy liền 3 bước, không dừng chờ tui duyệt giữa các bước. AI lưu bản chụp code sau mỗi bước, rồi dựng 3 commit từ các bản chụp đó sau khi tui đồng ý.

## 3. Bằng chứng từng bước

Chạy `npm test` trên từng commit:

| Bước | Commit | Pass | Fail | Ghi chú |
|---|---|---|---|---|
| RED | `44fdb8a` | 3 | 2 | Đỏ ở tiêu chí 2 và 3: nhận 200, mong đợi 409 |
| GREEN | `abf7b9d` | 5 | 0 | |
| REFACTOR | `197e8e3` | 5 | 0 | Chỉ đổi `src/app.js` |

Tiêu chí 1 xanh ngay từ bước RED vì code cũ cho hủy mọi lịch. Test này giữ để bảo đảm quy tắc mới không chặn nhầm.

## 4. Thử phá code để kiểm tra test

Test xanh chưa chắc là test tốt. Trên một bản sao, AI cố ý sửa sai code xem test có bắt được không:

| Lỗi cố ý cài | Test chuyển đỏ | Kết luận |
|---|---|---|
| Đổi `>` thành `>=` (cho hủy lịch bắt đầu đúng lúc này) | Tiêu chí 3 | Bắt được |
| Bỏ hẳn điều kiện chặn | Tiêu chí 2, 3 | Bắt được |
| Chặn mọi lần hủy | Tiêu chí 1 | Bắt được |

## 5. Những chỗ chưa được bao phủ

- **Hủy lại lịch đã hủy vẫn trả 200.** Đã thử: lần 1 ra 200, lần 2 cũng 200. Đề không nói nên chưa sửa.
- Chưa có test riêng cho lịch đang diễn ra (đã bắt đầu, chưa kết thúc).
- Vẫn đặt được lịch trong quá khứ. Ngoài phạm vi bài này.

## 6. Người nghiệm thu

Phần này tui tự kiểm và tự đánh dấu, không giao cho AI.

- [ ] Đã đọc 3 test, đúng với 3 tiêu chí
- [ ] Đã tự chạy `npm test`, kết quả pass 5/5
- [ ] Đã xem diff của commit GREEN và REFACTOR
- [ ] Giải thích được vì sao dùng `>` mà không dùng `>=`

**Kết luận:** ☐ Đạt ☐ Chưa đạt

**Người nghiệm thu:** ______________________
