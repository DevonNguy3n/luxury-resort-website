# Kiến trúc Website Resort Cao Cấp (Luxury Resort Architecture)

## 1. Tổng quan (Overview)
Website dành cho Resort cao cấp, tập trung vào trải nghiệm hình ảnh (video/image fullscreen), tốc độ tải trang nhanh và luồng đặt phòng (booking) mượt mà. Dự án sử dụng Next.js (App Router), Tailwind CSS và TypeScript.

## 2. Cấu trúc Thư mục (Directory Structure)

```text
/
├── app/
│   ├── layout.tsx                 # Root layout (chứa Navbar, Footer toàn cục)
│   ├── page.tsx                   # Landing Page
│   ├── rooms/
│   │   ├── page.tsx               # Danh sách phòng
│   │   └── [id]/page.tsx          # Chi tiết phòng (Dynamic Route)
│   ├── dining/
│   │   └── page.tsx               # Ẩm thực & Nhà hàng
│   ├── spa-wellness/
│   │   └── page.tsx               # Dịch vụ Spa & Sức khỏe
│   └── booking/
│       └── page.tsx               # Luồng đặt phòng
├── components/
│   ├── layouts/
│   │   ├── Navbar.tsx             # Header điều hướng (trong suốt, sticky)
│   │   └── Footer.tsx             # Chân trang (thông tin liên hệ, links)
│   ├── ui/
│   │   ├── Button.tsx             # Nút bấm dùng chung (Primary, Outline)
│   │   └── CardRoom.tsx           # Component thẻ hiển thị phòng
│   └── features/                  # Các component phức tạp (BookingForm, HeroVideo...)
├── lib/                           # Utility functions, API helpers
└── public/                        # Hình ảnh, video banner tĩnh
```

## 3. Quy ước Component (Shared Components)
- **Navbar**: Đổi màu nền khi cuộn trang (transparent -> solid). Chứa Logo, các menu chính và nút "Book Now" nổi bật.
- **Footer**: Hiển thị logo, địa chỉ, bản đồ, số điện thoại, email, social links và form đăng ký nhận newsletter.
- **Button**: Component đa năng hỗ trợ các variants: `primary` (màu vàng kim/đồng của resort), `secondary`, `outline`.
- **CardRoom**: Hiển thị ảnh thumbnail lớn, tên phòng, diện tích, sức chứa, giá tiền cơ bản và nút "View Details" hoặc "Book Now".

## 4. Phân tích Các Trang Chính (Pages Analysis)

### 4.1 Landing Page (`/`)
- **Hero Section**: Video background tràn màn hình, slogan ngắn gọn, form tìm kiếm/chọn ngày nhanh.
- **About/Intro**: Giới thiệu ngắn về triết lý và không gian của resort.
- **Featured Rooms**: Carousel hoặc Grid 3 cột hiển thị các hạng phòng tốt nhất.
- **Experiences**: Khu vực giới thiệu Ẩm thực, Spa, Hồ bơi...
- **Testimonials/Feedback**: Đánh giá từ khách hàng thực tế (TripAdvisor/Google review integration).

### 4.2 Danh sách Phòng (`/rooms`) & Chi tiết (`/rooms/[id]`)
- **Danh sách**: Layout dạng lưới (Grid) hiển thị thẻ `CardRoom`, có bộ lọc (View biển, Số người, Giá).
- **Chi tiết**: Gallery ảnh phòng, danh sách tiện ích (Amenities), mô tả chi tiết, chính sách hủy và nút "Book This Room".

### 4.3 Ẩm thực (`/dining`) & Spa (`/spa-wellness`)
- Thiết kế dạng bài viết (Editorial layout) đan xen ảnh lớn và text.
- Menu nhà hàng (PDF hoặc dạng list).
- Nút "Make a Reservation" để đặt bàn/đặt lịch Spa.

### 4.4 Trang Đặt Phòng (`/booking`)
- Luồng Checkout tối ưu: Chọn ngày -> Chọn phòng -> Nhập thông tin khách -> Xác nhận/Thanh toán.
- Thiết kế Minimal, loại bỏ các thành phần điều hướng không cần thiết để tăng tỉ lệ chuyển đổi (Conversion Rate).
