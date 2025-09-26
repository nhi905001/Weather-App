Giới thiệu Dự án
Dự án Weather App là một ứng dụng web đơn giản, hiện đại, hiển thị thời tiết hiện tại và dự báo ngắn hạn (5 ngày tới) cho bất kỳ thành phố nào trên thế giới.

Ứng dụng được xây dựng trên nền tảng React hiện đại, sử dụng API công khai từ OpenWeatherMap, và đáp ứng các yêu cầu về khả năng hoạt động offline và lưu trữ cục bộ.

Các Yêu cầu Kỹ thuật Đã Hoàn Thành
Yêu cầu Kỹ thuật	Chi tiết Triển khai
Frontend Framework	Triển khai bằng React JS (sử dụng Vite).
Giao diện & Styling	Sử dụng HTML/CSS với cấu trúc component rõ ràng (JSX/CSS Modules).
Hỗ trợ Offline, Cache Assets	Sử dụng Service Workers (được Vite và thư viện PWA hỗ trợ) để cache các tài sản tĩnh (HTML, CSS, JS bundles), cho phép ứng dụng tải và chạy ngay cả khi mất kết nối mạng.
Lưu trữ Dữ liệu Cơ bản	Sử dụng Local Storage của trình duyệt để lưu trữ tên thành phố cuối cùng mà người dùng đã tìm kiếm, giúp tải lại dữ liệu khi ứng dụng khởi động.

Xuất sang Trang tính
Công nghệ Sử dụng
Frontend: React (Vite)

Styling: CSS

HTTP Client: axios

Date Formatting: date-fns

API: OpenWeatherMap API

Hướng dẫn Cài đặt và Chạy 🚀
1. Cài đặt Project
Clone Repository:

Bash

git clone [LINK_GITHUB_CỦA_BẠN]
cd weather-app-project
Cài đặt dependencies bằng Yarn:

Bash

yarn install
2. Thiết lập API Key (Bắt buộc)
Bạn cần một khóa API từ OpenWeatherMap để ứng dụng hoạt động:

Truy cập trang OpenWeatherMap API Keys và sao chép Khóa API của bạn.

Tạo một file có tên .env.local trong thư mục gốc của dự án.

Thêm Key của bạn vào file đó theo đúng chuẩn của Vite (bắt đầu bằng VITE_ và không có dấu ngoặc kép):

Bash

# Trong file .env.local
VITE_OPENWEATHER_API_KEY=YOUR_OPENWEATHER_API_KEY_HERE
(Thay YOUR_OPENWEATHER_API_KEY_HERE bằng Key thực tế của bạn.)

3. Chạy Ứng dụng
Dừng server nếu nó đang chạy và khởi động lại để tải biến môi trường:

Bash

yarn dev
Ứng dụng sẽ mở trên trình duyệt tại địa chỉ http://localhost:5173 (hoặc một cổng khác).

Hướng dẫn Kiểm tra Tính năng Offline
Để kiểm tra tính năng Hỗ trợ Offline (Service Worker), bạn cần xây dựng ứng dụng ở chế độ production:

Build ứng dụng:

Bash

yarn build
Cài đặt serve (công cụ phục vụ web tĩnh):

Bash

npm install -g serve
Phục vụ bản build:

Bash

serve -s dist
Mở trình duyệt tại địa chỉ được cung cấp (thường là http://localhost:3000). Sau khi tải trang, hãy tắt kết nối mạng của máy tính và tải lại trang (refresh). Ứng dụng sẽ vẫn hiển thị giao diện vì các assets đã được cache.