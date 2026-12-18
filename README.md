# NIKEN — Premium Minimalist Website Demo

## Cấu trúc
- `index.html` — Trang chủ
- `about.html` — Giới thiệu
- `products.html` — Sản phẩm & dịch vụ
- `returns.html` — Chính sách đổi trả
- `privacy.html` — Chính sách bảo mật
- `css/style.css` — Giao diện responsive
- `js/main.js` — Menu, danh mục sản phẩm mẫu và giỏ hàng demo

## Chạy thử
Mở `index.html` bằng trình duyệt. Có thể dùng VS Code Live Server để chạy local.

## Cần thay thế trước khi công khai
1. Thay hình nền minh họa bằng ảnh sản phẩm/chiến dịch có bản quyền hoặc do bạn sở hữu.
2. Cập nhật email, số điện thoại, địa chỉ và kênh hỗ trợ thật.
3. Cập nhật tên, SKU, giá, mô tả, tồn kho và hình ảnh theo sản phẩm thật.
4. Hoàn thiện điều kiện đổi trả và chính sách bảo mật theo hoạt động thực tế, rà soát pháp lý.
5. Tích hợp giỏ hàng, tồn kho, đặt hàng, thanh toán và vận chuyển với Haravan hoặc backend thương mại điện tử phù hợp.

## Lưu ý quan trọng
Đây là giao diện HTML/CSS/JavaScript độc lập. Giỏ hàng hiện chỉ lưu tạm bằng `localStorage` trên trình duyệt và không gửi đơn hàng. Đây chưa phải website có thể nhận thanh toán/đơn hàng thực tế.

Để đưa vào Haravan, cần chuyển đổi phần giao diện thành cấu trúc theme Haravan (Liquid, layout, templates, sections, snippets, assets) hoặc nhúng từng phần theo khả năng theme. Không thể chỉ tải các file HTML này lên và mặc định chúng trở thành 5 trang Haravan hoạt động đầy đủ.
