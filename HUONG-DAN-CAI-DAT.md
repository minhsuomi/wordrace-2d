# Hướng Dẫn Cài Đặt & Sử Dụng WordRace 2D

## Cách 1 — Cài đặt chạy như ứng dụng trên máy Windows (Khuyến nghị)
1. Giải nén file **`WordRace-Windows-v1.zip`** ra một thư mục bất kỳ.
2. Nhấp đúp chạy file **`Cai-Dat-WordRace.bat`**.
   - Nếu Windows hiện cảnh báo *SmartScreen*, bấm **More info → Run anyway** (vì đây là file script nội bộ không có chữ ký số thương mại).
3. Chương trình sẽ tự động:
   - Sao chép toàn bộ game vào `%LOCALAPPDATA%\WordRace2D`.
   - Tạo biểu tượng **`WordRace 2D`** ngay ngoài **Desktop**.
4. Từ những lần sau, chỉ cần nhấp đúp biểu tượng **`WordRace 2D`** trên Desktop để mở game trong cửa sổ riêng gọn đẹp (không cần mạng Internet).

> **Gỡ cài đặt:** Vào thư mục `%LOCALAPPDATA%\WordRace2D` (hoặc thư mục vừa giải nén) và chạy file **`Go-Cai-Dat.bat`**.

## Cách 2 — Chạy nhanh không cần cài đặt
- Mở thư mục giải nén và nhấp đúp **`Chay-WordRace.bat`** (hoặc mở trực tiếp file **`index.html`** bằng Chrome / Edge / Firefox).

## Lưu ý về dữ liệu & quản trị
- Tài khoản người chơi, điểm **XP**, **Xu**, **Garage**, **Huy hiệu** và tiến độ đều được lưu tự động trên trình duyệt (`localStorage`). Bạn có thể **Sao lưu / Khôi phục `.json`** trong phần **Tài khoản**.
- Để mở **Studio** (sửa câu hỏi, nhập/xuất Excel `.xlsx`), bấm **`⋯ Khác → Studio`** và nhập mật khẩu: **`admin123`**.

## Cách 3 — Đưa lên GitHub Pages để chạy trực tiếp như trang web
1. Đăng nhập [GitHub](https://github.com) và tạo một repository mới (ví dụ: `wordrace-2d`, chế độ **Public**).
2. Mở terminal tại thư mục dự án và chạy:
   ```powershell
   git remote add origin https://github.com/<ten-tai-khoan>/<ten-repo>.git
   git push -u origin main
   ```
3. Trên GitHub, vào **Settings → Pages → Build and deployment → Source** và chọn **GitHub Actions**.
4. Đợi khoảng 30–60 giây, trang web sẽ chạy trực tiếp tại:
   `https://<ten-tai-khoan>.github.io/<ten-repo>/`
