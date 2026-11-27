// Kiểm tra biểu mẫu đặt phòng minh họa
const form = document.getElementById('form-dat-phong');
const thongBao = document.getElementById('thong-bao');

form.addEventListener('submit', function (event) {
  event.preventDefault(); // Không tải lại trang

  const hoTen = document.getElementById('ho-ten').value.trim();
  const ngayDen = document.getElementById('ngay-den').value;
  const ngayDi = document.getElementById('ngay-di').value;

  if (ngayDi <= ngayDen) {
    thongBao.textContent = 'Ngày trả phòng phải sau ngày nhận phòng.';
    return;
  }

  thongBao.textContent = 'Cảm ơn ' + hoTen + '! Thông tin hợp lệ. Đây chỉ là biểu mẫu minh họa; vui lòng gọi 0356832502 để đặt phòng thực tế.';
});
