# StuMarket · Chợ đồ học tập NTTU

StuMarket là website chợ đồ học tập dành cho cộng đồng NTTU. Giao diện được xây bằng React, TypeScript và Vite. Tài khoản, tin đăng, tin nhắn và các giao dịch hiện lưu cục bộ trong trình duyệt.

## Chạy website

1. Cài Node.js 22 trở lên.
2. Mở thư mục dự án trong terminal.
3. Chạy `npm install`, sau đó `npm run dev`.
4. Mở địa chỉ local do Vite hiển thị (thường là `http://localhost:5173`).

## Tính năng

- Tìm sản phẩm theo từ khóa và lọc theo danh mục.
- Xem chi tiết, lưu tin và quản lý danh sách đã lưu.
- Tạo tài khoản trên trình duyệt hiện tại, đăng tin, xóa tin của mình và đánh dấu đã bán.
- Tạo yêu cầu mua, mở cuộc trao đổi cục bộ và xác nhận đã nhận hàng.
- Hiển thị mã QR theo sản phẩm và giá. Mã hiện chưa gắn tài khoản ngân hàng, không khởi tạo chuyển khoản và không xử lý thanh toán.

## Dữ liệu và giới hạn

- Tài khoản, tin mới, ảnh đã nén, tin yêu thích, cuộc trò chuyện và đánh giá lưu trong `localStorage` của trình duyệt hiện tại. Dữ liệu không đồng bộ giữa thiết bị và không được gửi lên máy chủ.
- Mật khẩu được băm cục bộ trước khi lưu, nhưng đây không phải hệ thống xác thực an toàn. Không dùng mật khẩu đang sử dụng ở dịch vụ khác.
- Tin nhắn và phản hồi chỉ xuất hiện trên thiết bị này; người bán không nhận được thông báo.
- Tin sản phẩm ban đầu là dữ liệu khởi tạo. Hãy xác nhận giá, tình trạng và khả năng còn hàng trước khi giao dịch.
- Một số ảnh sản phẩm và mã QR được tải từ dịch vụ bên ngoài.
- Không dùng website hiện tại để gửi thông tin cá nhân nhạy cảm, hẹn giao dịch hoặc chuyển tiền thật.

## Xuất bản

Kho được cấu hình để xuất bản lên GitHub Pages tại `https://truongminh09718.github.io/NgocThi/`. Đặt **Settings → Pages → Build and deployment → Source** thành **GitHub Actions**. Workflow sẽ dựng và xuất bản website khi có cập nhật trên nhánh `main`.

Các tệp VNPAY Sandbox trong `supabase/` là phần tích hợp cũ, không được website hiện tại gọi. Luồng thanh toán thật, tài khoản dùng chung trên máy chủ, đồng bộ giữa thiết bị, chat giữa người dùng và đánh giá có kiểm chứng chưa được triển khai.
