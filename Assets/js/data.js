// Dữ liệu 6 bộ Suit Nam & Nữ VIP - VUONG ATELIER (Tiếng Việt 100%)
const SUIT_PRODUCTS = [
  {
    id: 1,
    code: "VA-M01",
    name: "Bộ Suit Nam Hai Hàng Khuy Xám Than Hoàng Gia",
    gender: "nam",
    category: "Suit Nam",
    style: "Hai hàng khuy",
    price: 18500000,
    oldPrice: 21000000,
    badge: "MAY ĐO VIP",
    material: "100% Len Merino Úc siêu mịn (Super 150s)",
    color: "Xám than chì",
    sizes: ["46", "48", "50", "52", "May đo riêng"],
    image: "Assets/img/SanPham_Nam/SP1_Nam/SP1_Nam.jpg",
    gallery: [
      "Assets/img/SanPham_Nam/SP1_Nam/ChiTiet1_SP1.webp",
      "Assets/img/SanPham_Nam/SP1_Nam/ChiTiet2_SP1.webp",
      "Assets/img/SanPham_Nam/SP1_Nam/ChiTiet3_SP1.webp",
      "Assets/img/SanPham_Nam/SP1_Nam/ChiTiet4_SP1.webp"
    ],
    shortDesc: "Phom dáng hai hàng khuy quyền lực, ve nhọn cổ điển, dựng canh tóc thủ công.",
    fullDesc: "Thiết kế may đo dành cho doanh nhân tại VUONG ATELIER. Chất liệu len Merino giữ phom sắc nét nhưng vẫn thoáng nhẹ suốt cả ngày.",
    specs: [
      "Cấu trúc: Dựng full canvas thủ công",
      "Ve áo: Ve nhọn bản 9.5cm",
      "Lót trong: Lụa Cupro Nhật Bản",
      "Bảo hành: Chỉnh sửa phom theo chính sách showroom"
    ]
  },
  {
    id: 2,
    code: "VA-M02",
    name: "Bộ Suit Nam Kẻ Sọc Mảnh Xanh Navy Công Sở",
    gender: "nam",
    category: "Suit Nam",
    style: "Một hàng khuy",
    price: 15900000,
    oldPrice: 17900000,
    badge: "BÁN CHẠY",
    material: "100% Len dệt kim se chặt cao cấp (Super 130s)",
    color: "Xanh navy kẻ sọc mảnh",
    sizes: ["46", "48", "50", "52", "54"],
    image: "Assets/img/SanPham_Nam/SP2_Nam/SP2_Nam.webp",
    gallery: [
      "Assets/img/SanPham_Nam/SP2_Nam/ChiTiet1_SP2.webp",
      "Assets/img/SanPham_Nam/SP2_Nam/ChiTiet2_SP2.webp",
      "Assets/img/SanPham_Nam/SP2_Nam/ChiTiet3_SP2.jpg",
      "Assets/img/SanPham_Nam/SP2_Nam/ChiTiet4_SP2.webp"
    ],
    shortDesc: "Họa tiết kẻ sọc mảnh chuẩn phong cách công sở, hạn chế nhăn khi di chuyển.",
    fullDesc: "Bộ suit kinh điển cho lịch họp và công tác. Sợi len se chặt giúp giữ đường ly gọn gàng.",
    specs: [
      "Cấu trúc: 2 khuy, xẻ tà đôi sau lưng",
      "Khả năng chống nhăn: 4.5/5",
      "Túi trong: Ngăn đựng bút và tài liệu",
      "Hỗ trợ hấp dưỡng định kỳ"
    ]
  },
  {
    id: 3,
    code: "VA-M03",
    name: "Bộ Tuxedo Nam Nhung Đen Ve Lụa Dạ Tiệc",
    gender: "nam",
    category: "Tuxedo Nam",
    style: "Lễ phục dạ tiệc",
    price: 24900000,
    oldPrice: 28000000,
    badge: "GIỚI HẠN",
    material: "Nhung lụa Ý phối viền lụa sa-tanh",
    color: "Đen tuyền",
    sizes: ["46", "48", "50", "52", "May đo riêng"],
    image: "Assets/img/SanPham_Nam/SP3_Nam/SP3_Nam.jpg",
    gallery: [
      "Assets/img/SanPham_Nam/SP3_Nam/ChiTiet1_SP3.jpg",
      "Assets/img/SanPham_Nam/SP3_Nam/ChiTiet2_SP3.jpg",
      "Assets/img/SanPham_Nam/SP3_Nam/ChiTiet3_SP3.jpg",
      "Assets/img/SanPham_Nam/SP3_Nam/ChiTiet4_SP3.jpg"
    ],
    shortDesc: "Lễ phục dạ tiệc với ve áo phối lụa sa-tanh sang trọng cho sự kiện lớn.",
    fullDesc: "Thiết kế chuẩn mực cho gala, lễ cưới và tiệc tối. Đường viền ve hoàn thiện chỉn chu.",
    specs: [
      "Ve áo: Lụa sa-tanh chống nhăn",
      "Quần: Dải sọc lụa bên hông",
      "Phụ kiện: Nơ lụa đồng bộ",
      "Thời gian may đo: 7 - 10 ngày"
    ]
  },
  {
    id: 4,
    code: "VA-W01",
    name: "Bộ Suit Nữ Blazer Trắng Ngà Thanh Lịch",
    gender: "nu",
    category: "Suit Nữ",
    style: "Blazer chiết eo",
    price: 16200000,
    oldPrice: 18500000,
    badge: "ĐẶC TRƯNG",
    material: "Len pha lụa tơ tằm (78% Len, 22% Lụa dâu tằm)",
    color: "Trắng ngà",
    sizes: ["XS", "S", "M", "L", "May đo riêng"],
    image: "Assets/img/SanPham_Nu/SP1_Nu/SP1_Nu.jpg",
    gallery: [
      "Assets/img/SanPham_Nu/SP1_Nu/ChiTiet1_SP1.webp",
      "Assets/img/SanPham_Nu/SP1_Nu/ChiTiet2_SP1.webp",
      "Assets/img/SanPham_Nu/SP1_Nu/ChiTiet3_SP1.webp",
      "Assets/img/SanPham_Nu/SP1_Nu/ChiTiet4_SP1.webp"
    ],
    shortDesc: "Bộ suit nữ thanh lịch, chiết eo tinh tế tôn đường nét quý phái.",
    fullDesc: "Pha trộn len mịn và lụa tơ tằm tạo độ rủ mềm mại, cầu vai định hình rõ nét.",
    specs: [
      "Cấu trúc: Dựng bán canvas nhẹ thoáng",
      "Quần: Ống suông cạp cao",
      "Khuy áo: Xà cừ tự nhiên",
      "Bảo hành: Chỉnh sửa số đo theo chính sách"
    ]
  },
  {
    id: 5,
    code: "VA-W02",
    name: "Bộ Suit Nữ Hai Hàng Khuy Đỏ Rượu Vang",
    gender: "nu",
    category: "Suit Nữ",
    style: "Hai hàng khuy",
    price: 17400000,
    oldPrice: 19800000,
    badge: "MỚI 2026",
    material: "Len Cashmere pha len nguyên chất",
    color: "Đỏ rượu vang",
    sizes: ["XS", "S", "M", "L", "May đo riêng"],
    image: "Assets/img/SanPham_Nu/SP2_Nu/SP2_Nu.jpg",
    gallery: [
      "Assets/img/SanPham_Nu/SP2_Nu/ChiTiet1_SP2.webp",
      "Assets/img/SanPham_Nu/SP2_Nu/ChiTiet2_SP2.webp",
      "Assets/img/SanPham_Nu/SP2_Nu/ChiTiet3_SP2.webp",
      "Assets/img/SanPham_Nu/SP2_Nu/ChiTiet4_SP2.webp"
    ],
    shortDesc: "Sắc đỏ rượu vang nổi bật cùng hàng khuy ánh kim đầy khí chất.",
    fullDesc: "Sự cân bằng giữa phom cổ điển và nét hiện đại cho nữ lãnh đạo.",
    specs: [
      "Khuy: Kim loại mạ tông vàng",
      "Phom áo: Dáng dài qua hông",
      "Lót trong: Lụa chống tĩnh điện",
      "Kèm túi bảo quản chống ẩm"
    ]
  },
  {
    id: 6,
    code: "VA-W03",
    name: "Bộ Suit Nữ Lụa Len Vàng Champagne Dạ Tiệc",
    gender: "nu",
    category: "Tuxedo Nữ",
    style: "Một hàng khuy",
    price: 19200000,
    oldPrice: 22000000,
    badge: "PHIÊN BẢN VIP",
    material: "Len nguyên chất pha lụa tơ tằm Ý (65% Len, 35% Lụa)",
    color: "Vàng champagne",
    sizes: ["XS", "S", "M", "L"],
    image: "Assets/img/SanPham_Nu/SP3_Nu/SP3_Nu.jpg",
    gallery: [
      "Assets/img/SanPham_Nu/SP3_Nu/ChiTiet1_SP3.webp",
      "Assets/img/SanPham_Nu/SP3_Nu/ChiTiet2_SP3.webp",
      "Assets/img/SanPham_Nu/SP3_Nu/ChiTiet3_SP3.webp",
      "Assets/img/SanPham_Nu/SP3_Nu/ChiTiet4_SP3.webp"
    ],
    shortDesc: "Ánh lụa champagne bắt sáng tinh tế cho tiệc gala và sự kiện.",
    fullDesc: "Bề mặt vải dệt ánh nhẹ tự nhiên từ lụa tơ tằm, giữ phom gọn gàng.",
    specs: [
      "Ve áo: Ve sam mềm mại",
      "Quần: Ống đứng xếp ly nhẹ",
      "Đường may: Khâu viền tinh xảo",
      "Hộp đựng VIP kèm móc gỗ"
    ]
  }
];

function formatVND(amount) {
  return amount.toLocaleString("vi-VN") + " ₫";
}