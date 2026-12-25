# VUONG ATELIER — Website Suit Nam & Nữ (Bootstrap 5 + Vue 3)

Bài tập lớn thiết kế website bán suit cao cấp **VUONG ATELIER** sử dụng HTML, CSS, JavaScript, Bootstrap 5 và Vue 3.

## Cách chạy

### Cách 1: Mở trực tiếp (nhanh nhất)

1. Tải toàn bộ thư mục dự án về máy (hoặc bấm **Code → Download ZIP** trên GitHub rồi giải nén).
2. Giữ nguyên cấu trúc thư mục, đặc biệt là thư mục `Assets`.
3. Mở file **`Home.html`** bằng Chrome, Edge hoặc Cốc Cốc.

> Cần có kết nối Internet khi chạy vì Bootstrap, Bootstrap Icons, Vue 3, Google Fonts và Google Maps được tải qua CDN.

### Cách 2: Chạy bằng local server (khuyến nghị khi dùng VS Code)

- Cài extension **Live Server**, chuột phải vào `Home.html` → **Open with Live Server**.
- Hoặc dùng Python:

```bash
python -m http.server 8000
```

Sau đó mở: `http://localhost:8000/Home.html`

## Tài khoản demo

- **Email:** `demo@vuongatelier.vn`
- **Mật khẩu:** `123456`

Có thể chuyển sang tab **Đăng ký** để tạo tài khoản mới. Tài khoản và giỏ hàng được lưu trong `localStorage` của trình duyệt.

## Các trang

| Trang | Chức năng |
|---|---|
| `Home.html` | Trang chủ: Carousel, Sidebar lọc sản phẩm, Card + Modal, Phân trang, Tab, Scrollspy, Google Maps |
| `Login.html` | Đăng nhập / Đăng ký tài khoản |
| `Detail_product.html` | Chi tiết sản phẩm: thư viện ảnh, chọn size, số lượng, Tab thông tin, sản phẩm liên quan |
| `Cart.html` | Giỏ hàng: cập nhật số lượng, xóa sản phẩm, tính tổng tiền, xác nhận đặt hàng |

## Chức năng chính

- **Grid System:** Container, Row, Column responsive trên Bootstrap 5.
- **Navbar 2 cấp cố định:** Dropdown nhiều cấp, hỗ trợ cả desktop (hover) và mobile (bấm để mở).
- **Carousel:** 3 slide giới thiệu bộ sưu tập trên trang chủ.
- **Sidebar:** Tìm kiếm theo tên/mã, lọc giới tính, danh mục, mức giá, đặt lại bộ lọc.
- **Card + Modal:** Danh sách 6 sản phẩm, nút “Xem chi tiết” mở Modal với thông tin, chọn size và thêm vào giỏ hàng.
- **Giỏ hàng Vue 3:** Thêm, tăng/giảm số lượng (1–20), xóa, xóa toàn bộ, tính tổng tiền, đặt hàng thành công.
- **Phân trang:** 6 sản phẩm chia 3 sản phẩm/trang (2 trang).
- **Tab:** Tab Chất liệu / Quy trình may đo / Đặc quyền VIP; tab thông tin sản phẩm; tab Đăng nhập / Đăng ký.
- **Scrollspy:** Tự động đánh dấu mục đang xem khi cuộn trang.
- **Google Maps:** Bản đồ showroom tại Việt Trì, Phú Thọ.
- **Responsive:** Hiển thị tốt trên máy tính, tablet và điện thoại.

## Cấu trúc thư mục

```text
LEO_Atelier_Suit/
├── Home.html
├── Login.html
├── Detail_product.html
├── Cart.html
├── README.md
└── Assets/
    ├── css/
    │   └── style.css
    ├── js/
    │   ├── data.js
    │   └── cart-store.js
    └── img/
        ├── Banner/
        ├── SanPham_Nam/
        └── SanPham_Nu/
```

## Công nghệ sử dụng

- HTML5, CSS3, JavaScript
- Bootstrap 5.3.3 & Bootstrap Icons 1.11.3
- Vue 3 (bản CDN toàn cục)
- Google Fonts (Be Vietnam Pro, Playfair Display)
- Google Maps Embed
