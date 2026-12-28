# Security Specification — ThinkSmart

## 1. Data Invariants
- Mọi bản ghi cá nhân (`users`, `quizAttempts`, `newsCheckAttempts`, `aiAnalyses`, `surveyResponses`) chỉ được ghi khi người dùng đã đăng nhập Google và xác thực email (`request.auth.token.email_verified == true`).
- `ownerId` / `userId` luôn khớp chính xác `request.auth.uid` khi tạo mới và bất biến khi cập nhật.
- `createdAt` luôn bằng `request.time` khi tạo mới và bất biến khi cập nhật; `updatedAt` luôn bằng `request.time`.
- Chỉ chủ sở hữu mới có quyền đọc/liệt kê/xóa kết quả luyện tập, lịch sử phân loại tin tức và lịch sử phân tích AI của chính mình.
- Phiếu khảo sát KHKT (`surveyResponses/{userId}`) khóa mã tài liệu theo `request.auth.uid` để mỗi học sinh gửi một phiếu duy nhất và có thể cập nhật phiếu của mình; chỉ quản trị viên nghiên cứu KHKT (`huybaong161011@gmail.com` đã xác thực email) mới có quyền liệt kê toàn bộ phiếu để tổng hợp báo cáo CSV.
- Không lưu PII nhạy cảm (email, số điện thoại, địa chỉ) trong các collection công khai.

## 2. The Dirty Dozen Payloads (Phải bị từ chối PERMISSION_DENIED)
1. Unauthenticated write to `/quizAttempts/a1`.
2. Spoofed `ownerId` pointing to another user UID in `/quizAttempts/a2`.
3. Shadow field injection (`isAdmin: true`) inside `/users/{uid}`.
4. Invalid ID path poisoning (150-char string with spaces/symbols) on `/quizAttempts/{badId}`.
5. Spoofed client timestamp (`createdAt` != `request.time`) on `/newsCheckAttempts/n1`.
6. Modifying immutable `ownerId` during update of `/users/{uid}`.
7. Unverified email trying to read all `/surveyResponses` pretending to be admin.
8. Oversized `suggestions` (> 600 chars) on `/surveyResponses/{uid}`.
9. Out-of-range `confidenceLevel` (e.g. `99`) on `/surveyResponses/{uid}`.
10. Cross-user `get` on `/aiAnalyses/{otherUserDoc}`.
11. Unbounded `list` query on `/quizAttempts` without `where('ownerId', '==', uid)`.
12. Deleting another user's `/quizAttempts/{otherUserDoc}`.

## 3. Red Team Audit Summary
- Identity Spoofing: Blocked via `isOwner(userId)` and `data.ownerId == request.auth.uid`.
- Email Spoofing: Blocked via `request.auth.token.email_verified == true` inside `isAdmin()`.
- Shadow Update: Blocked via `keys().hasAll(...) && keys().hasOnly(...)` on create and `affectedKeys().hasOnly(...)` on update.
- Value Poisoning: Blocked via `isValid[Entity](incoming())` wrapping every create/update block, with strict type/range/size checks.
- Query Scraping: Blocked via `resource.data.ownerId == request.auth.uid` on every `allow list` block.
