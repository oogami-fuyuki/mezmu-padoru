# Phòng thay đồ
Mở index.html để thử ngay. Đưa index.html, app.js và thư mục assets vào thư mục gốc repo GitHub. Trong Settings → Pages chọn Deploy from a branch → main → / (root) → Save.

## Thay ảnh từ Krita
Giữ cùng kích thước canvas, vị trí đầu, mắt và thân giữa các phiên bản. Mẫu dùng 1200 × 1500 px. Có thể đổi sang kích thước khác đồng loạt. Xuất từng lớp PNG nền trong suốt, giữ nguyên khoảng trống xung quanh, không crop theo nội dung. Ghi đè đúng tên trong assets.

- Ver 1 và Ver 2 dùng v1-hair1.png và v2-hair1.png. Với Ver 3, nút Túi đeo chéo chuyển giữa hai ảnh toàn thân v3.png (tắt) và v3-bag.png (bật), không chồng thêm bag.png.
- hair2.png là lớp tóc nền trong suốt dùng chung cho Ver 1 và Ver 2 khi chọn Kiểu 2. Lớp này nằm trên ảnh gốc, điện thoại và túi đeo chéo, dưới kính, mũ, túi quà và linh vật. Hai tệp v1-hair2.png và v2-hair2.png cũ không còn được dùng.
- hat-original.png, hat-character.png là mũ.
- gift-original.png, gift-character.png là túi quà.
- glasses.png là kính, pet.png là linh vật, bag.png là túi đeo chéo, phone.png là phần điện thoại lộ ra khỏi túi.

Các lớp phụ kiện luôn nằm trên ảnh toàn thân. Ẩn phần bị cơ thể che trước khi xuất. Thứ tự từ dưới lên nằm trong hàm layers ở app.js. Nếu dáng nhân vật thay đổi, có thể thay 'bag' trong hàm này bằng 'v'+s.version+'-bag' và dùng v1-bag.png, v2-bag.png tương ứng.

Bấm lại thẻ phụ kiện có viền để tháo. Ảnh thẻ tự lấy từ PNG trong assets. GitHub Pages cho phép tự cắt khoảng trống trong ảnh thẻ. Khi mở index.html qua file://, trình duyệt có thể giới hạn tính năng này và dùng vùng cắt mẫu trong fallback của app.js.
