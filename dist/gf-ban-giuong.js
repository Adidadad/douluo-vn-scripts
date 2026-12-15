// DL-VN-REMOTE gf-ban-giuong.js 2.3.7
// Sử dụng kênh đăng ký máy chủ của DLExt 3.5.1, tránh tải mạng bản phụ thuộc thứ hai làm nghẽn bảng trạng thái.
const registerMvuSchema = typeof window.registerMvuSchema === 'function' ? window.registerMvuSchema.bind(window) : undefined;
const W = (() => { try { return window.parent && window.parent !== window && window.parent.document ? window.parent : window; } catch { return window; } })();
function registerDLExt(type, def) {
  const payload = { type, def, scriptWin: window, registerMvuSchema };
  if (W.DLExt && typeof W.DLExt.register === 'function') return W.DLExt.register(payload);
  (W.__DL_EXT_QUEUE__ || (W.__DL_EXT_QUEUE__ = [])).push(payload);
}
// 01 Thức hải và trưởng thành theo giai đoạn
const eye = 'M1 12Q12 -4 23 12Q12 28 1 12ZM4 12Q12 22 20 12Q12 2 4 12ZM16 12A4 4 0 1 1 8 12A4 4 0 1 1 16 12ZM12 10.5A1 1 0 1 0 10 10.5A1 1 0 1 0 12 10.5Z';
const tabNames = ['Thức hải', 'Nhân vật', 'Tư giao', 'Bể thưởng'];
const seal = '<svg class="eyeMark" viewBox="0 0 192 112" aria-hidden="true"><g fill="none" stroke="#ebc491" stroke-width="2"><path d="M12 56 Q96 -20 180 56 Q96 132 12 56Z" fill="#201427"/><path d="M43 24 Q96 -8 149 24 M43 88 Q96 120 149 88" opacity=".5"/><circle cx="96" cy="56" r="29" fill="#76456b"/><circle cx="96" cy="56" r="21" stroke="#deacd1"/><circle cx="96" cy="56" r="14" fill="#140f25"/><circle cx="88" cy="46" r="5" fill="#fff5db" stroke="none"/><path d="M96 1V12M96 100V111M1 56H12M180 56H191"/></g></svg>';
const ranks = [
  [0, 'Nhận Chủ', 'Đệ Nhị Thức Hải, Soi Nhân Quả, Ôn Dưỡng, Chỉ Định Yêu Ước, Bể Thảo Dược và Đạo Cụ'],
  [2, 'Lạc Ấn', 'Lưu Ấn, Hủy Ấn, Truyền Âm Từ Xa, Ngẫu Nhiên Lật Bài'],
  [5, 'Đồng Bộ', 'Thính Giác, Thị Giác, Xúc Giác, Đóng Vai Thân Phận, Bể Hồn Linh và Truyền Thừa'],
  [9, 'Can Thiệp', 'Khiên Dẫn Nhân Quả, Cửu Thải Điều Hòa, Đẳng Lượng Đại Hoán, Trò Chơi Hoàng Đế, Bể Hồn Cốt'],
  [14, 'Giao Dung', 'Khí Vận Giao Dung, Hồi Quỹ, Quy Nguyên, Ái Lữ Tháp'],
  [20, 'Thăng Hoa', 'Mạng Lưới Nhân Quả, Dự Báo Vận Mệnh'],
  [28, 'Vĩnh Hằng', 'Quỹ Đạo Vận Mệnh, Cảm Ứng Xuyên Vị Diện'],
];
const need = {
  'Lưu ấn': 1,
  'Truyền âm': 1,
  'Thính giác': 2,
  'Thị giác': 2,
  'Xúc giác': 2,
  'Khiên dẫn': 3,
  'Cửu thải điều hòa': 3,
  'Đẳng lượng đại hoán': 3,
  'Khí vận giao dung': 4,
  'Hồi quỹ': 4,
  'Quy nguyên': 4,
  'Mạng lưới nhân quả': 5,
  'Dự báo vận mệnh': 5,
  'Quỹ đạo vận mệnh': 6,
  'Cảm ứng xuyên giới': 6,
};
const rank = (g) => ranks.filter((v) => v[0] <= g['Tu tập']).length - 1;
// Hợp nhất bản lưu cũ, nhân vật hiện tại và danh sách đã kết toán theo mã số ổn định. Tổng lượt và số lượt đã dùng tách biệt.
const archiveIds = (g, prev) => {
  const ids = new Set();
  for (const x of [prev, g]) {
    if (!x) continue;
    for (const id of x['Chứng từ lập hồ sơ'] || []) if (/^f[1-9]\d*$/.test(id)) ids.add(id);
    for (const [id, row] of Object.entries(x['Nhân quả võng'] || {}))
      if (/^f[1-9]\d*$/.test(id) && String(row?.['Họ tên'] || '').trim()) ids.add(id);
  }
  return [...ids];
};
const pendingCount = (g) => (g['Chờ nhập sổ'] || []).filter((x) => x && (!x['Trạng thái'] || x['Trạng thái'] === 'Chờ nhập sổ')).length;
const towerPassed = (g) =>
  !!g['Thí luyện'] &&
  g['Thứ tự'] > 0 &&
  g['Thứ tự'] === g['Đã diễn'] &&
  g['Nghiệm thu'] === g['Thứ tự'] &&
  (!g['Kết quả yêu ước'] || g['Kết quả yêu ước'] === 'Hoàn thành') &&
  validTower(g).includes(g['Thí luyện']) &&
  (!g['Yêu ước']?.['Mã số'] ||
    (g['Yêu ước']['Mã số'] === g['Thứ tự'] && g['Yêu ước']['Loại'] === 'Ái Lữ Tháp' && g['Yêu ước']['Danh sách'][0] === g['Thí luyện']));
const count = (g) => rank(g) + 10 + archiveIds(g).length + credits(g) + Math.floor(Math.max(0, g['Tu tập'] - 28) / 4);
// 02 Mục thưởng lần lượt là hạng mục, tên gọi, phẩm cấp, điểm rơi và mô tả đối chiếu
const prizes = [
  [
    "Thảo dược",
    "Thiên Niên Nhân Sâm",
    "Vàng",
    "Hành trang",
    "Hiệu quả: Có thể dùng làm dược dẫn bổ sung thể lực."
  ],
  [
    "Thảo dược",
    "Tử Linh Chi",
    "Vàng",
    "Hành trang",
    "Hiệu quả: Có thể dùng làm dược liệu điều dưỡng sau khi minh tưởng."
  ],
  [
    "Thảo dược",
    "Tuyết Tằm",
    "Vàng",
    "Hành trang",
    "Hiệu quả: Thích hợp phối chế cùng dược liệu thuộc tính hàn."
  ],
  [
    "Thảo dược",
    "Chu Sa Liên",
    "Vàng",
    "Hành trang",
    "Hiệu quả: Mẫu vật giám định dược liệu hệ Hỏa."
  ],
  [
    "Thảo dược",
    "Cửu Phẩm Long Chi",
    "Vàng",
    "Hành trang",
    "Hiệu quả: Dược liệu hồi phục dành cho Hồn thú loại Long."
  ],
  [
    "Thảo dược",
    "Long Huyết Thảo",
    "Vàng",
    "Hành trang",
    "Hiệu quả: Có thể dùng làm phụ liệu tu luyện huyết mạch."
  ],
  [
    "Thảo dược",
    "Thủy Tinh Huyết Long Sâm",
    "Vàng",
    "Hành trang",
    "Hiệu quả: Sau khi luyện hóa giúp bồi bổ bản nguyên sinh mệnh, tăng tốc độ hồi phục thể lực."
  ],
  [
    "Thảo dược",
    "Phỉ Thúy Thiên Nga Vũ",
    "Vàng",
    "Hành trang",
    "Hiệu quả: Có thể dệt vào hộ cụ hồi phục, tăng cường độ thân hòa thuộc tính sinh mệnh."
  ],
  [
    "Thảo dược",
    "Lam Ngân Thảo Lộ",
    "Vàng",
    "Hành trang",
    "Hiệu quả: Điều chế cao dược hệ thực vật, nâng cao độ thân hòa với Võ Hồn thực vật."
  ],
  [
    "Thảo dược",
    "Kình Giao",
    "Vàng",
    "Hành trang",
    "Hiệu quả: Sau khi luyện hóa giúp tăng độ dẻo dai của thể phách, hỗ trợ chịu đựng xung kích Hồn lực mạnh hơn."
  ],
  [
    "Thảo dược",
    "Thâm Hải Trầm Ngân Tủy",
    "Vàng",
    "Hành trang",
    "Hiệu quả: Vật liệu chế tạo Hồn Đạo Khí thuộc tính hải dương."
  ],
  [
    "Thảo dược",
    "Vạn Niên Hàn Tủy",
    "Vàng",
    "Hành trang",
    "Hiệu quả: Vật liệu tu luyện thuộc tính băng, phong tồn để giao nộp."
  ],
  [
    "Thảo dược",
    "Mảnh Vụn Sinh Linh Chi Kim",
    "Vàng",
    "Hành trang",
    "Hiệu quả: Ôn dưỡng khí vật thuộc tính sinh mệnh bị tổn hại."
  ],
  [
    "Thảo dược",
    "Nguyệt Lộ Thảo",
    "Vàng",
    "Hành trang",
    "Hiệu quả: Có thể dùng làm vật liệu ngưng tụ sương mai, dùng để luyện hóa hoặc chế tác."
  ],
  [
    "Thảo dược",
    "Thanh Mộc Đằng",
    "Vàng",
    "Hành trang",
    "Hiệu quả: Có thể dùng làm vật liệu sợi thô, dùng để luyện hóa hoặc chế tác."
  ],
  [
    "Thảo dược",
    "Sa Táo",
    "Vàng",
    "Hành trang",
    "Hiệu quả: Có thể dùng làm vật liệu lương khô đi đường, dùng để luyện hóa hoặc chế tác."
  ],
  [
    "Thảo dược",
    "Xích Miên Quả",
    "Vàng",
    "Hành trang",
    "Hiệu quả: Có thể dùng làm vật liệu giữ ấm, dùng để luyện hóa hoặc chế tác."
  ],
  [
    "Thảo dược",
    "Bạch Sương Diệp",
    "Vàng",
    "Hành trang",
    "Hiệu quả: Có thể dùng làm vật liệu trữ lạnh, dùng để luyện hóa hoặc chế tác."
  ],
  [
    "Thảo dược",
    "Thủy Tâm Liên",
    "Vàng",
    "Hành trang",
    "Hiệu quả: Có thể dùng làm vật liệu dược dẫn hệ Thủy, dùng để luyện hóa hoặc chế tác."
  ],
  [
    "Thảo dược",
    "Bích Ngọc Đài",
    "Vàng",
    "Hành trang",
    "Hiệu quả: Có thể dùng làm vật liệu giữ ẩm, dùng để luyện hóa hoặc chế tác."
  ],
  [
    "Thảo dược",
    "Tùng Văn Chi",
    "Vàng",
    "Hành trang",
    "Hiệu quả: Có thể dùng làm vật liệu phong tồn, dùng để luyện hóa hoặc chế tác."
  ],
  [
    "Thảo dược",
    "Lan Hương Tử",
    "Vàng",
    "Hành trang",
    "Hiệu quả: Có thể dùng làm vật liệu điều hương, dùng để luyện hóa hoặc chế tác."
  ],
  [
    "Thảo dược",
    "Dạ Quang Cô",
    "Vàng",
    "Hành trang",
    "Hiệu quả: Có thể dùng làm vật liệu phát sáng nhẹ, dùng để luyện hóa hoặc chế tác."
  ],
  [
    "Thảo dược",
    "Vân Nhung Hoa",
    "Vàng",
    "Hành trang",
    "Hiệu quả: Có thể dùng làm vật liệu nhồi lót, dùng để luyện hóa hoặc chế tác."
  ],
  [
    "Thảo dược",
    "Tử Đằng Bì",
    "Vàng",
    "Hành trang",
    "Hiệu quả: Có thể dùng làm vật liệu buộc trói, dùng để luyện hóa hoặc chế tác."
  ],
  [
    "Thảo dược",
    "Ngân Mạch Diệp",
    "Vàng",
    "Hành trang",
    "Hiệu quả: Có thể dùng làm vật liệu phân biệt nhiệt độ, dùng để luyện hóa hoặc chế tác."
  ],
  [
    "Thảo dược",
    "Mật Hương Quả",
    "Vàng",
    "Hành trang",
    "Hiệu quả: Có thể dùng làm vật liệu tạo vị ngọt, dùng để luyện hóa hoặc chế tác."
  ],
  [
    "Thảo dược",
    "Lục Tinh Nha",
    "Vàng",
    "Hành trang",
    "Hiệu quả: Có thể dùng làm vật liệu ươm mầm, dùng để luyện hóa hoặc chế tác."
  ],
  [
    "Thảo dược",
    "Nham Phùng Sâm",
    "Vàng",
    "Hành trang",
    "Hiệu quả: Có thể dùng làm vật liệu dược dẫn hệ Thổ, dùng để luyện hóa hoặc chế tác."
  ],
  [
    "Thảo dược",
    "Phong Linh Giáp",
    "Vàng",
    "Hành trang",
    "Hiệu quả: Có thể dùng làm vật liệu dò gió, dùng để luyện hóa hoặc chế tác."
  ],
  [
    "Thảo dược",
    "Hải Tảo Giao",
    "Vàng",
    "Hành trang",
    "Hiệu quả: Có thể dùng làm vật liệu bịt kín dưới nước, dùng để luyện hóa hoặc chế tác."
  ],
  [
    "Thảo dược",
    "Ngọc Cốt Trúc",
    "Vàng",
    "Hành trang",
    "Hiệu quả: Có thể dùng làm vật liệu hồn tài hệ trúc, dùng để luyện hóa hoặc chế tác."
  ],
  [
    "Thảo dược",
    "Hỏa Nhung Hoa",
    "Vàng",
    "Hành trang",
    "Hiệu quả: Có thể dùng làm vật liệu thân hòa hệ Hỏa, dùng để luyện hóa hoặc chế tác."
  ],
  [
    "Thảo dược",
    "Hàn Hương Mai",
    "Vàng",
    "Hành trang",
    "Hiệu quả: Có thể dùng làm vật liệu điều hương ở nhiệt độ thấp, dùng để luyện hóa hoặc chế tác."
  ],
  [
    "Thảo dược",
    "Kim Tuyến Cúc",
    "Vàng",
    "Hành trang",
    "Hiệu quả: Có thể dùng làm vật liệu dẫn tài hệ Kim, dùng để luyện hóa hoặc chế tác."
  ],
  [
    "Thảo dược",
    "Huỳnh Quang Tảo",
    "Vàng",
    "Hành trang",
    "Hiệu quả: Có thể dùng làm vật liệu chiếu sáng dưới nước, dùng để luyện hóa hoặc chế tác."
  ],
  [
    "Thảo dược",
    "Huyễn Mộng Lan",
    "Vàng",
    "Hành trang",
    "Hiệu quả: Có thể dùng làm vật liệu ghi chép mộng cảnh, dùng để luyện hóa hoặc chế tác."
  ],
  [
    "Thảo dược",
    "Thần Sa Quả",
    "Vàng",
    "Hành trang",
    "Hiệu quả: Có thể dùng làm vật liệu hiện sắc màu, dùng để luyện hóa hoặc chế tác."
  ],
  [
    "Thảo dược",
    "Lam Tinh Đằng",
    "Vàng",
    "Hành trang",
    "Hiệu quả: Có thể dùng làm vật liệu dẫn dắt hệ Thủy, dùng để luyện hóa hoặc chế tác."
  ],
  [
    "Thảo dược",
    "Long Tu Hoa",
    "Vàng",
    "Hành trang",
    "Hiệu quả: Có thể dùng làm vật liệu thân hòa loài Long, dùng để luyện hóa hoặc chế tác."
  ],
  [
    "Thảo dược",
    "Huyền Thổ Căn",
    "Tím",
    "Hành trang",
    "Hiệu quả: Có thể dùng làm vật liệu cảm tri địa mạch, dùng để luyện hóa hoặc chế tác."
  ],
  [
    "Thảo dược",
    "Ảnh Diệp Thảo",
    "Tím",
    "Hành trang",
    "Hiệu quả: Có thể dùng làm vật liệu gieo trồng nơi thiếu sáng, dùng để luyện hóa hoặc chế tác."
  ],
  [
    "Thảo dược",
    "Linh Viên Đào",
    "Tím",
    "Hành trang",
    "Hiệu quả: Có thể dùng làm vật liệu khẩu phần cho Hồn thú, dùng để luyện hóa hoặc chế tác."
  ],
  [
    "Thảo dược",
    "Thiên Ti Kiển",
    "Tím",
    "Hành trang",
    "Hiệu quả: Có thể dùng làm vật liệu dệt tơ mịn, dùng để luyện hóa hoặc chế tác."
  ],
  [
    "Thảo dược",
    "Tử Điện Tùng Châm",
    "Tím",
    "Hành trang",
    "Hiệu quả: Có thể dùng làm vật liệu cảm tri hệ Lôi, dùng để luyện hóa hoặc chế tác."
  ],
  [
    "Thảo dược",
    "Dạ Vũ Thạch Liên",
    "Tím",
    "Hành trang",
    "Hiệu quả: Có thể dùng làm vật liệu thu thập nước mưa, dùng để luyện hóa hoặc chế tác."
  ],
  [
    "Thảo dược",
    "Vân Mẫu Hoa",
    "Tím",
    "Hành trang",
    "Hiệu quả: Có thể dùng làm vật liệu khúc xạ ánh sáng, dùng để luyện hóa hoặc chế tác."
  ],
  [
    "Thảo dược",
    "Tiểu Diệp Linh Trà",
    "Tím",
    "Hành trang",
    "Hiệu quả: Có thể dùng làm vật liệu cho trà hội minh tưởng, dùng để luyện hóa hoặc chế tác."
  ],
  [
    "Thảo dược",
    "Mê Điệt Tinh Nhụy",
    "Tím",
    "Hành trang",
    "Hiệu quả: Có thể dùng làm vật liệu lưu hương, dùng để luyện hóa hoặc chế tác."
  ],
  [
    "Thảo dược",
    "Vạn Niên Sâm Vương Tu",
    "Tím",
    "Hành trang",
    "Hiệu quả: Có thể dùng làm vật liệu bồi bổ căn cơ, dùng để luyện hóa hoặc chế tác."
  ],
  [
    "Thảo dược",
    "Băng Tinh Tủy",
    "Tím",
    "Hành trang",
    "Hiệu quả: Có thể dùng làm vật liệu bảo quản ở nhiệt độ thấp, dùng để luyện hóa hoặc chế tác."
  ],
  [
    "Thảo dược",
    "Viêm Dương Thạch Nhũ",
    "Tím",
    "Hành trang",
    "Hiệu quả: Có thể dùng làm vật liệu điều hòa nguồn lửa, dùng để luyện hóa hoặc chế tác."
  ],
  [
    "Thảo dược",
    "Ngân Nguyệt Lang Hào",
    "Tím",
    "Hành trang",
    "Hiệu quả: Có thể dùng làm vật liệu viết minh văn, dùng để luyện hóa hoặc chế tác."
  ],
  [
    "Thảo dược",
    "Kim Cương Đằng Tâm",
    "Tím",
    "Hành trang",
    "Hiệu quả: Có thể dùng làm vật liệu cường hóa độ dẻo dai, dùng để luyện hóa hoặc chế tác."
  ],
  [
    "Thảo dược",
    "Hắc Ngọc Linh Chi",
    "Tím",
    "Hành trang",
    "Hiệu quả: Có thể dùng làm vật liệu điều hòa thuộc tính Ám, dùng để luyện hóa hoặc chế tác."
  ],
  [
    "Thảo dược",
    "Phỉ Thúy Ngọc Lộ",
    "Tím",
    "Hành trang",
    "Hiệu quả: Có thể dùng làm vật liệu bồi bổ sinh cơ, dùng để luyện hóa hoặc chế tác."
  ],
  [
    "Thảo dược",
    "Tinh Thần Sa",
    "Tím",
    "Hành trang",
    "Hiệu quả: Có thể dùng làm vật liệu định vị tinh đồ, dùng để luyện hóa hoặc chế tác."
  ],
  [
    "Thảo dược",
    "Trầm Hương Mộc Tâm",
    "Tím",
    "Hành trang",
    "Hiệu quả: Có thể dùng làm vật liệu hương liệu an thần, dùng để luyện hóa hoặc chế tác."
  ],
  [
    "Thảo dược",
    "Lôi Minh Đằng Tủy",
    "Tím",
    "Hành trang",
    "Hiệu quả: Có thể dùng làm vật liệu tích trữ năng lượng hệ Lôi, dùng để luyện hóa hoặc chế tác."
  ],
  [
    "Thảo dược",
    "Hàn Ngọc Liên Bồng",
    "Tím",
    "Hành trang",
    "Hiệu quả: Có thể dùng làm vật liệu bồi dưỡng hệ Băng, dùng để luyện hóa hoặc chế tác."
  ],
  [
    "Thảo dược",
    "Thanh Long Lân Quả",
    "Tím",
    "Hành trang",
    "Hiệu quả: Có thể dùng làm vật liệu ôn dưỡng long mạch, dùng để luyện hóa hoặc chế tác."
  ],
  [
    "Thảo dược",
    "U Lam Thủy Tủy",
    "Tím",
    "Hành trang",
    "Hiệu quả: Có thể dùng làm vật liệu mô phỏng biển sâu, dùng để luyện hóa hoặc chế tác."
  ],
  [
    "Thảo dược",
    "Quang Minh Quỳ Tử",
    "Tím",
    "Hành trang",
    "Hiệu quả: Có thể dùng làm vật liệu tích tụ nhật quang, dùng để luyện hóa hoặc chế tác."
  ],
  [
    "Thảo dược",
    "Huyền Thủy Bạng Châu",
    "Tím",
    "Hành trang",
    "Hiệu quả: Có thể dùng làm vật liệu cảm ứng thủy triều, dùng để luyện hóa hoặc chế tác."
  ],
  [
    "Thảo dược",
    "Địa Mạch Linh Tuyền",
    "Tím",
    "Hành trang",
    "Hiệu quả: Có thể dùng làm vật liệu ôn dưỡng hệ Thổ, dùng để luyện hóa hoặc chế tác."
  ],
  [
    "Thảo dược",
    "Thúy Vũ Trúc Thực",
    "Tím",
    "Hành trang",
    "Hiệu quả: Có thể dùng làm vật liệu bồi dưỡng Hồn thú phi hành, dùng để luyện hóa hoặc chế tác."
  ],
  [
    "Thảo dược",
    "Linh Mâu Thu Lộ",
    "Tím",
    "Hành trang",
    "Hiệu quả: Có thể dùng làm vật liệu minh tưởng thị giác, dùng để luyện hóa hoặc chế tác."
  ],
  [
    "Thảo dược",
    "Thập Vạn Niên Cổ Thụ Chi",
    "Tím",
    "Hành trang",
    "Hiệu quả: Có thể dùng làm vật liệu lưu giữ khí tức cổ thụ, dùng để luyện hóa hoặc chế tác."
  ],
  [
    "Thảo dược",
    "Sinh Mệnh Chi Hồ Hồ Thủy",
    "Tím",
    "Hành trang",
    "Hiệu quả: Có thể dùng làm vật liệu ôn dưỡng khí tức sinh mệnh, dùng để luyện hóa hoặc chế tác."
  ],
  [
    "Thảo dược",
    "Long Cốc Linh Thổ",
    "Tím",
    "Hành trang",
    "Hiệu quả: Có thể dùng làm vật liệu bồi dưỡng thực vật loại Long, dùng để luyện hóa hoặc chế tác."
  ],
  [
    "Thảo dược",
    "Băng Hỏa Tuyền Tinh",
    "Tím",
    "Hành trang",
    "Hiệu quả: Có thể dùng làm vật liệu cân bằng hàn nhiệt, dùng để luyện hóa hoặc chế tác."
  ],
  [
    "Thảo dược",
    "Lôi Trì Tinh Hạch",
    "Tím",
    "Hành trang",
    "Hiệu quả: Có thể dùng làm vật liệu mô phỏng môi trường hệ Lôi, dùng để luyện hóa hoặc chế tác."
  ],
  [
    "Thảo dược",
    "Lạc Nhật Kim Nhụy",
    "Tím",
    "Hành trang",
    "Hiệu quả: Có thể dùng làm vật liệu tích lũy quang năng hoàng hôn, dùng để luyện hóa hoặc chế tác."
  ],
  [
    "Thảo dược",
    "Tinh La Nguyệt Quế",
    "Tím",
    "Hành trang",
    "Hiệu quả: Có thể dùng làm vật liệu tích trữ tinh quang, dùng để luyện hóa hoặc chế tác."
  ],
  [
    "Thảo dược",
    "Nhân Ngư Lệ Châu",
    "Đỏ",
    "Hành trang",
    "Hiệu quả: Có thể dùng làm vật liệu ghi nhớ sóng âm, dùng để luyện hóa hoặc chế tác."
  ],
  [
    "Thảo dược",
    "Sương Tuyết Long Diên",
    "Đỏ",
    "Hành trang",
    "Hiệu quả: Có thể dùng làm vật liệu điều hòa cực hàn, dùng để luyện hóa hoặc chế tác."
  ],
  [
    "Thảo dược",
    "Hoàng Kim Thụ Diệp",
    "Đỏ",
    "Hành trang",
    "Hiệu quả: Có thể dùng làm vật liệu truyền dẫn sinh cơ quang minh, dùng để luyện hóa hoặc chế tác."
  ],
  [
    "Thảo dược",
    "Chu Tước Linh",
    "Đỏ",
    "Hành trang",
    "Hiệu quả: Có thể dùng làm vật liệu cách ly nhiệt độ cao, dùng để luyện hóa hoặc chế tác."
  ],
  [
    "Thảo dược",
    "Huyền Vũ Xác Thoái",
    "Đỏ",
    "Hành trang",
    "Hiệu quả: Có thể dùng làm vật liệu hộ cụ vững chắc, dùng để luyện hóa hoặc chế tác."
  ],
  [
    "Thảo dược",
    "Vân Hải Linh Tủy",
    "Đỏ",
    "Hành trang",
    "Hiệu quả: Có thể dùng làm vật liệu hiệu chuẩn lực nổi, dùng để luyện hóa hoặc chế tác."
  ],
  [
    "Thảo dược",
    "Ngân Long Lan",
    "Đỏ",
    "Hành trang",
    "Hiệu quả: Có thể dùng làm vật liệu điều phối đa nguyên tố, dùng để luyện hóa hoặc chế tác."
  ],
  [
    "Thảo dược",
    "Ám Dạ Liên Tử",
    "Đỏ",
    "Hành trang",
    "Hiệu quả: Có thể dùng làm vật liệu tĩnh tâm tinh thần ban đêm, dùng để luyện hóa hoặc chế tác."
  ],
  [
    "Thảo dược",
    "Đế Hoàng Phong Tương",
    "Đỏ",
    "Hành trang",
    "Hiệu quả: Có thể dùng làm vật liệu hồi phục cho Hồn thú, dùng để luyện hóa hoặc chế tác."
  ],
  [
    "Thảo dược",
    "Cổ Long Di Thoái",
    "Đỏ",
    "Hành trang",
    "Hiệu quả: Có thể dùng làm vật liệu giám định long uy, dùng để luyện hóa hoặc chế tác."
  ],
  [
    "Thảo dược",
    "Nguyệt Hoa Thần Lộ",
    "Đỏ",
    "Hành trang",
    "Hiệu quả: Có thể dùng làm vật liệu nhuần dưỡng tinh thần, dùng để luyện hóa hoặc chế tác."
  ],
  [
    "Thảo dược",
    "Cực Bắc Băng Tinh",
    "Đỏ",
    "Hành trang",
    "Hiệu quả: Có thể dùng làm vật liệu thích ứng Cực Trí Chi Băng, dùng để luyện hóa hoặc chế tác."
  ],
  [
    "Thảo dược",
    "Địa Tâm Diễm Tinh",
    "Đỏ",
    "Hành trang",
    "Hiệu quả: Có thể dùng làm vật liệu thích ứng Cực Trí Chi Hỏa, dùng để luyện hóa hoặc chế tác."
  ],
  [
    "Thảo dược",
    "Không Linh Ngọc Tủy",
    "Đỏ",
    "Hành trang",
    "Hiệu quả: Có thể dùng làm vật liệu trữ vật không gian, dùng để luyện hóa hoặc chế tác."
  ],
  [
    "Thảo dược",
    "Tinh Hải Ngân Sa",
    "Đỏ",
    "Hành trang",
    "Hiệu quả: Có thể dùng làm vật liệu định vị tinh đồ vị diện, dùng để luyện hóa hoặc chế tác."
  ],
  [
    "Thảo dược",
    "Càn Khôn Ngọc Quả",
    "Đỏ",
    "Hành trang",
    "Hiệu quả: Có thể dùng làm vật liệu cân bằng bản nguyên song hệ, dùng để luyện hóa hoặc chế tác."
  ],
  [
    "Thảo dược",
    "Hoàng Kim Cổ Thụ Tâm Tiết",
    "Đỏ",
    "Hành trang",
    "Hiệu quả: Có thể dùng làm vật liệu tích trữ sinh cơ quần thể, dùng để luyện hóa hoặc chế tác."
  ],
  [
    "Thảo dược",
    "Long Thần Thảo Tử",
    "Đỏ",
    "Hành trang",
    "Hiệu quả: Có thể dùng làm vật liệu bồi dưỡng dược viên hệ Long bậc cao, dùng để luyện hóa hoặc chế tác."
  ],
  [
    "Thảo dược",
    "Thiên Kiếp Lôi Tủy",
    "Đỏ",
    "Hành trang",
    "Hiệu quả: Có thể dùng làm vật liệu nghiên cứu dư âm lôi kiếp, dùng để luyện hóa hoặc chế tác."
  ],
  [
    "Thảo dược",
    "Thâm Uyên Tử Tinh",
    "Đỏ",
    "Hành trang",
    "Hiệu quả: Có thể dùng làm vật liệu cách ly năng lượng dị giới, dùng để luyện hóa hoặc chế tác."
  ],
  [
    "Thảo dược",
    "Thái Dương Chân Tủy",
    "Đỏ",
    "Hành trang",
    "Hiệu quả: Có thể dùng làm vật liệu chuyển hóa quang nhiệt, dùng để luyện hóa hoặc chế tác."
  ],
  [
    "Thảo dược",
    "Hải Thần Đảo Linh Tuyền",
    "Đỏ",
    "Hành trang",
    "Hiệu quả: Có thể dùng làm vật liệu ôn dưỡng bản nguyên hải dương, dùng để luyện hóa hoặc chế tác."
  ],
  [
    "Thảo dược",
    "Vĩnh Đống Hoa Phấn",
    "Đỏ",
    "Hành trang",
    "Hiệu quả: Có thể dùng làm vật liệu bảo quản tĩnh trạng, dùng để luyện hóa hoặc chế tác."
  ],
  [
    "Thảo dược",
    "Hỗn Độn Nguyên Tích",
    "Đỏ",
    "Hành trang",
    "Hiệu quả: Có thể dùng làm vật liệu phóng thích chậm năng lượng hỗn độn, dùng để luyện hóa hoặc chế tác."
  ],
  [
    "Thảo dược",
    "Sáng Sinh Chi Lộ",
    "Đỏ",
    "Hành trang",
    "Hiệu quả: Có thể dùng làm vật liệu phục hồi linh thực trân quý bị héo tàn, dùng để luyện hóa hoặc chế tác."
  ],
  [
    "Thảo dược",
    "Sinh Mệnh Cổ Thụ Quả Hạch",
    "Đỏ",
    "Hành trang",
    "Hiệu quả: Có thể dùng làm vật liệu bồi dưỡng vườn ươm thuộc tính sinh mệnh, dùng để luyện hóa hoặc chế tác."
  ],
  [
    "Thảo dược",
    "Vị Diện Nguyên Tinh",
    "Đỏ",
    "Hành trang",
    "Hiệu quả: Có thể dùng làm vật liệu ổn định năng lượng vị diện cục bộ, dùng để luyện hóa hoặc chế tác."
  ],
  [
    "Thảo dược",
    "Cửu Thải Long Tủy",
    "Đỏ",
    "Hành trang",
    "Hiệu quả: Có thể dùng làm vật liệu điều hòa khí tức cửu hệ, dùng để luyện hóa hoặc chế tác."
  ],
  [
    "Thảo dược",
    "Bát Biện Tiên Lan",
    "Kim",
    "Hành trang",
    "Hiệu quả: [Tiên thảo] Ôn hòa bồi bổ căn cơ. Cần luyện hóa riêng."
  ],
  [
    "Thảo dược",
    "Cửu Phẩm Tử Chi",
    "Kim",
    "Hành trang",
    "Hiệu quả: [Tiên thảo] Bồi bổ căn cơ, cải thiện thể chất yếu nhược. Cần luyện hóa riêng."
  ],
  [
    "Thảo dược",
    "Hỗn Nguyên Tiên Thảo",
    "Kim",
    "Hành trang",
    "Hiệu quả: [Tiên thảo] Hỗ trợ điều hòa Hồn lực hỗn tạp. Cần luyện hóa riêng."
  ],
  [
    "Thảo dược",
    "Địa Long Kim Qua",
    "Kim",
    "Hành trang",
    "Hiệu quả: [Tiên thảo] Bồi bổ thuộc tính Thổ và huyết mạch loài Long. Cần luyện hóa riêng."
  ],
  [
    "Thảo dược",
    "Tinh La Linh Châu",
    "Kim",
    "Hành trang",
    "Hiệu quả: [Tiên thảo] Hỗ trợ ngưng tụ Tinh Thần Lực. Cần luyện hóa riêng."
  ],
  [
    "Thảo dược",
    "Mặc Ngọc Thần Trúc",
    "Kim",
    "Hành trang",
    "Hiệu quả: [Tiên thảo] Hỗ trợ tu luyện độ dẻo dai kinh mạch. Cần luyện hóa riêng."
  ],
  [
    "Thảo dược",
    "Tuyết Sắc Thiên Nga Vẫn",
    "Kim",
    "Hành trang",
    "Hiệu quả: [Tiên thảo] Khuếch đại phản ứng dược tính của linh tài, hỗ trợ phân biệt dược tính. Cần luyện hóa riêng."
  ],
  [
    "Thảo dược",
    "Thu Thủy Ngưng Châu Thảo",
    "Kim",
    "Hành trang",
    "Hiệu quả: [Tiên thảo] Bồi bổ thị lực. Cần luyện hóa riêng."
  ],
  [
    "Thảo dược",
    "Cửu Diệp Phong Lan",
    "Kim",
    "Hành trang",
    "Hiệu quả: [Tiên thảo] Nâng cao độ thân hòa nguyên tố Phong. Cần luyện hóa riêng."
  ],
  [
    "Thảo dược",
    "Kỳ Nhung Thông Thiên Cúc",
    "Kim",
    "Hành trang",
    "Hiệu quả: [Tiên thảo] Nâng cao thể phách theo thể chất. Cần luyện hóa riêng."
  ],
  [
    "Thảo dược",
    "Vọng Xuyên Thu Thủy Lộ",
    "Kim",
    "Hành trang",
    "Hiệu quả: [Tiên thảo] Nâng cao thị lực và khả năng cảm tri các dao động tinh thần vi tế. Cần luyện hóa riêng."
  ],
  [
    "Thảo dược",
    "Thủy Tiên Ngọc Cơ Cốt",
    "Kim",
    "Hành trang",
    "Hiệu quả: [Tiên thảo] Điều hòa khí huyết, tăng tính mềm dẻo của kinh mạch. Cần luyện hóa riêng."
  ],
  [
    "Thảo dược",
    "Kê Quan Phượng Hoàng Quỳ",
    "Kim",
    "Hành trang",
    "Hiệu quả: [Tiên thảo] Hỗ trợ tinh luyện bản nguyên thuộc tính Hỏa. Cần luyện hóa riêng."
  ],
  [
    "Thảo dược",
    "Vạn Niên Thanh Ngọc Liên",
    "Kim",
    "Hành trang",
    "Hiệu quả: [Tiên thảo] Tôi luyện bản nguyên hệ Thủy. Cần luyện hóa riêng."
  ],
  [
    "Thảo dược",
    "Tinh Quang Nguyệt Quế Hoa",
    "Kim",
    "Hành trang",
    "Hiệu quả: [Tiên thảo] Ôn dưỡng cảm tri tinh thần. Cần luyện hóa riêng."
  ],
  [
    "Thảo dược",
    "Tử Hà Vân Chi",
    "Kim",
    "Hành trang",
    "Hiệu quả: [Tiên thảo] Ổn định khí huyết. Cần luyện hóa riêng."
  ],
  [
    "Thảo dược",
    "Bát Giác Huyền Băng Thảo",
    "Kim",
    "Hành trang",
    "Hiệu quả: [Tiên thảo] Tăng cường khả năng kháng hàn, cần phù hợp với thể chất. Cần luyện hóa riêng."
  ],
  [
    "Thảo dược",
    "Liệt Hỏa Hạnh Kiều Sơ",
    "Kim",
    "Hành trang",
    "Hiệu quả: [Tiên thảo] Tăng cường khả năng kháng nhiệt, cần phù hợp với thể chất. Cần luyện hóa riêng."
  ],
  [
    "Thảo dược",
    "U Hương Khỉ La Tiên Phẩm",
    "Kim",
    "Hành trang",
    "Hiệu quả: [Tiên thảo] Cách ly sự xâm nhiễu của độc khí xung quanh, không thể hóa giải trạng thái đã trúng độc. Cần luyện hóa riêng."
  ],
  [
    "Thảo dược",
    "Khỉ La Uất Kim Hương",
    "Kim",
    "Hành trang",
    "Hiệu quả: [Tiên thảo] Hỗ trợ tu luyện Võ Hồn loại bảo thạch. Cần luyện hóa riêng."
  ],
  [
    "Thảo dược",
    "Long Huyết Kim Liên",
    "Kim",
    "Hành trang",
    "Hiệu quả: [Tiên Thảo] Điều hòa bản nguyên long tộc. Luyện hóa riêng."
  ],
  [
    "Thảo dược",
    "Âm Dương Song Sinh Liên",
    "Kim",
    "Hành trang",
    "Hiệu quả: [Tiên Thảo] Điều phối hồn lực song thuộc tính. Luyện hóa riêng."
  ],
  [
    "Thảo dược",
    "Tương Tư Đoạn Trường Hồng",
    "Kim",
    "Hành trang",
    "Hiệu quả: [Tiên Thảo] Sau khi nhận chủ thành công sẽ tư dưỡng bản nguyên sinh mệnh, khi chưa nhận chủ giữ nguyên trạng thái ban đầu. Luyện hóa riêng."
  ],
  [
    "Thảo dược",
    "Cửu Thải Tiên Linh Chi",
    "Kim",
    "Hành trang",
    "Hiệu quả: [Tiên Thảo] Điều hòa năng lượng đa hệ. Luyện hóa riêng."
  ],
  [
    "Thảo dược",
    "Tạo Hóa Trường Sinh Quả",
    "Kim",
    "Hành trang",
    "Hiệu quả: [Tiên Thảo] Tư dưỡng bản nguyên sinh mệnh bị tổn thương. Luyện hóa riêng."
  ],
  [
    "Thảo dược",
    "Thời Quang Hổ Phách",
    "Thải",
    "Hành trang",
    "Hiệu quả: Có thể dùng làm vật liệu phong tồn một đoạn thời tức tự nhiên, dùng để luyện hóa hoặc chế tác."
  ],
  [
    "Thảo dược",
    "Vận Mệnh Tinh Sa",
    "Thải",
    "Hành trang",
    "Hiệu quả: Có thể dùng làm vật liệu ghi lại thăng trầm khí vận, dùng để luyện hóa hoặc chế tác."
  ],
  [
    "Thảo dược",
    "Vĩnh Hằng Băng Liên Tâm",
    "Thải",
    "Hành trang",
    "Hiệu quả: Có thể dùng làm vật liệu bảo tồn bản nguyên dễ tiêu tán, dùng để luyện hóa hoặc chế tác."
  ],
  [
    "Thảo dược",
    "Luân Hồi U Lan Tử",
    "Thải",
    "Hành trang",
    "Hiệu quả: Có thể dùng làm vật liệu nghiên cứu khí tức luân hồi, dùng để luyện hóa hoặc chế tác."
  ],
  [
    "Thảo dược",
    "Thần Giới Tiên Linh Chi Khí",
    "Thải",
    "Hành trang",
    "Hiệu quả: Có thể dùng làm vật liệu phụ trợ tu luyện cao giai, dùng để luyện hóa hoặc chế tác."
  ],
  [
    "Đạo cụ",
    "Đai Lưng Trữ Vật",
    "Vàng",
    "Hành trang",
    "Hiệu quả: [Hồn Đạo Khí] Thu nạp vật phẩm phi sinh mệnh."
  ],
  [
    "Đạo cụ",
    "Như Ý Bách Bảo Nang",
    "Vàng",
    "Hành trang",
    "Hiệu quả: [Hồn Đạo Khí] Tạm thời thu giữ sinh vật sống có thể chứa đựng."
  ],
  [
    "Đạo cụ",
    "Hộp Thuốc Hằng Ôn",
    "Vàng",
    "Hành trang",
    "Hiệu quả: [Hồn Đạo Khí] Duy trì nhiệt độ bảo quản tiên thảo."
  ],
  [
    "Đạo cụ",
    "Hộp Phong Kín Hồn Hoàn",
    "Vàng",
    "Hành trang",
    "Hiệu quả: [Hồn Đạo Khí] Bảo quản vật mang hồn hoàn chưa dung hợp."
  ],
  [
    "Đạo cụ",
    "Giá Đỡ Hồn Cốt",
    "Vàng",
    "Hành trang",
    "Hiệu quả: [Hồn Đạo Khí] Phân loại theo bộ vị để cất giữ hồn cốt chưa hấp thụ."
  ],
  [
    "Đạo cụ",
    "Đèn Ôn Dưỡng Hồn Linh",
    "Vàng",
    "Hành trang",
    "Hiệu quả: [Hồn Đạo Khí] Duy trì môi trường thoải mái cho hồn linh đang ngủ đông."
  ],
  [
    "Đạo cụ",
    "Hồn Đạo Khí Ghi Âm",
    "Vàng",
    "Hành trang",
    "Hiệu quả: [Hồn Đạo Khí] Ghi lại một đoạn âm thanh khi được cho phép."
  ],
  [
    "Đạo cụ",
    "Lưu Ảnh Tinh Thạch",
    "Vàng",
    "Hành trang",
    "Hiệu quả: [Hồn Đạo Khí] Lưu giữ một khung hình do hai bên cùng chọn."
  ],
  [
    "Đạo cụ",
    "Viễn Tín Song Hoàn",
    "Vàng",
    "Hành trang",
    "Hiệu quả: [Hồn Đạo Khí] Hai người trao đổi tin nhắn ngắn."
  ],
  [
    "Đạo cụ",
    "Màn Chắn Cách Âm",
    "Vàng",
    "Hành trang",
    "Hiệu quả: [Hồn Đạo Khí] Giảm tiếng ồn trong phòng truyền ra ngoài."
  ],
  [
    "Đạo cụ",
    "Hồn Đăng Chiếu Sáng",
    "Vàng",
    "Hành trang",
    "Hiệu quả: [Hồn Đạo Khí] Điều chỉnh độ sáng theo lượng hồn lực truyền vào."
  ],
  [
    "Đạo cụ",
    "Bếp Đun Di Động",
    "Vàng",
    "Hành trang",
    "Hiệu quả: [Hồn Đạo Khí] Hâm nóng thức ăn nơi dã ngoại."
  ],
  [
    "Đạo cụ",
    "Máy Thu Nước Ngọt",
    "Vàng",
    "Hành trang",
    "Hiệu quả: [Hồn Đạo Khí] Ngưng tụ hơi nước trong không khí."
  ],
  [
    "Đạo cụ",
    "Lều Trại Gấp Gọn",
    "Vàng",
    "Hành trang",
    "Hiệu quả: [Hồn Đạo Khí] Cung cấp không gian nghỉ ngơi tạm thời."
  ],
  [
    "Đạo cụ",
    "Đệm Ngồi Phù Không",
    "Vàng",
    "Hành trang",
    "Hiệu quả: [Hồn Đạo Khí] Lơ lửng trong thời gian ngắn để vượt qua vùng nước nông."
  ],
  [
    "Đạo cụ",
    "Châu Hô Hấp Dưới Nước",
    "Vàng",
    "Hành trang",
    "Hiệu quả: [Hồn Đạo Khí] Hoạt động dưới nước trong thời gian ngắn."
  ],
  [
    "Đạo cụ",
    "Kính Nhìn Đêm",
    "Vàng",
    "Hành trang",
    "Hiệu quả: [Hồn Đạo Khí] Cải thiện tầm nhìn trong điều kiện thiếu sáng."
  ],
  [
    "Đạo cụ",
    "Khuyên Tai Phiên Dịch",
    "Vàng",
    "Hành trang",
    "Hiệu quả: [Hồn Đạo Khí] Hỗ trợ hiểu các từ vựng dị tộc đã được thu nạp."
  ],
  [
    "Đạo cụ",
    "Máy Đo Hồn Lực",
    "Vàng",
    "Hành trang",
    "Hiệu quả: [Hồn Đạo Khí] Ghi lại dao động hồn lực của bản thân trước và sau khi rèn luyện."
  ],
  [
    "Đạo cụ",
    "Máy Đo Sóng Tinh Thần",
    "Vàng",
    "Hành trang",
    "Hiệu quả: [Hồn Đạo Khí] Hiển thị biến đổi mức độ tập trung của bản thân khi minh tưởng."
  ],
  [
    "Đạo cụ",
    "Bàn Tập Luyện Nghĩ Thái",
    "Vàng",
    "Hành trang",
    "Hiệu quả: [Hồn Đạo Khí] Mô phỏng môi trường tu luyện đơn thuộc tính."
  ],
  [
    "Đạo cụ",
    "Đồng Hồ Hồn Đạo",
    "Vàng",
    "Hành trang",
    "Hiệu quả: [Hồn Đạo Khí] Đối chiếu tốc độ trôi thời gian giữa hai nơi."
  ],
  [
    "Đạo cụ",
    "Máy Ghi Khí Hậu",
    "Vàng",
    "Hành trang",
    "Hiệu quả: [Hồn Đạo Khí] Ghi lại nhiệt độ và độ ẩm nơi dã ngoại."
  ],
  [
    "Đạo cụ",
    "Bảng Vẽ Bản Đồ Tự Động",
    "Vàng",
    "Hành trang",
    "Hiệu quả: [Hồn Đạo Khí] Vẽ lại những con đường đã đi qua."
  ],
  [
    "Đạo cụ",
    "Ấm Nước Tự Đun",
    "Vàng",
    "Hành trang",
    "Hiệu quả: [Hồn Đạo Khí] Đun nóng nước uống. Hồn đạo khí sinh hoạt, tiêu hao theo quy tắc ván này."
  ],
  [
    "Đạo cụ",
    "Cốc Giữ Lạnh",
    "Vàng",
    "Hành trang",
    "Hiệu quả: [Hồn Đạo Khí] Giữ đồ uống mát lạnh. Hồn đạo khí sinh hoạt, tiêu hao theo quy tắc ván này."
  ],
  [
    "Đạo cụ",
    "Giá Sấy Quần Áo Mini",
    "Vàng",
    "Hành trang",
    "Hiệu quả: [Hồn Đạo Khí] Sấy khô quần áo du hành. Hồn đạo khí sinh hoạt, tiêu hao theo quy tắc ván này."
  ],
  [
    "Đạo cụ",
    "Bàn Làm Việc Thu Gọn",
    "Vàng",
    "Hành trang",
    "Hiệu quả: [Hồn Đạo Khí] Mở nhanh bàn làm việc. Hồn đạo khí sinh hoạt, tiêu hao theo quy tắc ván này."
  ],
  [
    "Đạo cụ",
    "Bút Ánh Sáng",
    "Vàng",
    "Hành trang",
    "Hiệu quả: [Hồn Đạo Khí] Viết chữ giữa không trung trong thời gian ngắn. Hồn đạo khí sinh hoạt, tiêu hao theo quy tắc ván này."
  ],
  [
    "Đạo cụ",
    "Khuy Tìm Đồ",
    "Vàng",
    "Hành trang",
    "Hiệu quả: [Hồn Đạo Khí] Tìm kiếm vật phẩm ghép đôi. Hồn đạo khí sinh hoạt, tiêu hao theo quy tắc ván này."
  ],
  [
    "Đạo cụ",
    "Gương Chiết Quang",
    "Vàng",
    "Hành trang",
    "Hiệu quả: [Hồn Đạo Khí] Điều chỉnh ánh sáng trong phòng. Hồn đạo khí sinh hoạt, tiêu hao theo quy tắc ván này."
  ],
  [
    "Đạo cụ",
    "Kính Viễn Vọng",
    "Vàng",
    "Hành trang",
    "Hiệu quả: [Hồn Đạo Khí] Quan sát cảnh vật từ xa. Hồn đạo khí sinh hoạt, tiêu hao theo quy tắc ván này."
  ],
  [
    "Đạo cụ",
    "Đồng Hồ Bóng Nắng",
    "Vàng",
    "Hành trang",
    "Hiệu quả: [Hồn Đạo Khí] Ghi lại thời lượng chiếu nắng. Hồn đạo khí sinh hoạt, tiêu hao theo quy tắc ván này."
  ],
  [
    "Đạo cụ",
    "Đèn Phao Tiêu",
    "Vàng",
    "Hành trang",
    "Hiệu quả: [Hồn Đạo Khí] Định vị trên mặt nước vào ban đêm. Hồn đạo khí sinh hoạt, tiêu hao theo quy tắc ván này."
  ],
  [
    "Đạo cụ",
    "La Bàn Chỉ Bắc",
    "Vàng",
    "Hành trang",
    "Hiệu quả: [Hồn Đạo Khí] Phân biệt phương hướng nơi dã ngoại. Hồn đạo khí sinh hoạt, tiêu hao theo quy tắc ván này."
  ],
  [
    "Đạo cụ",
    "Bàn Chải Khử Bụi",
    "Vàng",
    "Hành trang",
    "Hiệu quả: [Hồn Đạo Khí] Làm sạch quần áo. Hồn đạo khí sinh hoạt, tiêu hao theo quy tắc ván này."
  ],
  [
    "Đạo cụ",
    "Ống Khuếch Âm",
    "Vàng",
    "Hành trang",
    "Hiệu quả: [Hồn Đạo Khí] Khuếch đại âm thanh giảng bài. Hồn đạo khí sinh hoạt, tiêu hao theo quy tắc ván này."
  ],
  [
    "Đạo cụ",
    "Khóa Giày Đếm Bước",
    "Vàng",
    "Hành trang",
    "Hiệu quả: [Hồn Đạo Khí] Thống kê hành trình. Hồn đạo khí sinh hoạt, tiêu hao theo quy tắc ván này."
  ],
  [
    "Đạo cụ",
    "Bảng Ghi Sổ Sách",
    "Vàng",
    "Hành trang",
    "Hiệu quả: [Hồn Đạo Khí] Tự động tổng hợp chi tiêu hằng ngày. Hồn đạo khí sinh hoạt, tiêu hao theo quy tắc ván này."
  ],
  [
    "Đạo cụ",
    "Bịt Mắt Lụa Tơ Tằm",
    "Vàng",
    "Hành trang",
    "Hiệu quả: [Đồ Dùng Tình Thú] Khi bịt mắt trêu ghẹo nhau, để nụ hôn và lời thì thầm bên tai trở thành manh mối giải đố."
  ],
  [
    "Đạo cụ",
    "Trang Phục Tình Thú Đôi",
    "Vàng",
    "Hành trang",
    "Hiệu quả: [Đồ Dùng Tình Thú] Bộ đồ ngủ bán trong suốt đồng bộ, giúp hai người hoán đổi vai trò chủ đạo thường ngày."
  ],
  [
    "Đạo cụ",
    "Quạt Lông Vũ Trêu Ghẹo",
    "Vàng",
    "Hành trang",
    "Hiệu quả: [Đồ Dùng Tình Thú] Dùng đầu lông vũ khẽ lướt qua vai gáy, chơi một trò không được phép bật cười thành tiếng."
  ],
  [
    "Đạo cụ",
    "Dầu Mát-xa Đôi",
    "Vàng",
    "Hành trang",
    "Hiệu quả: [Đồ Dùng Tình Thú] Để đầu ngón tay lưu lại hương hoa ấm áp trên vai lưng, kéo dài khoảnh khắc âu yếm thân mật."
  ],
  [
    "Đạo cụ",
    "Xúc Xắc Tình Thú",
    "Vàng",
    "Hành trang",
    "Hiệu quả: [Đồ Dùng Tình Thú] Một viên tung ra vị trí hôn, một viên tung ra cách hôn, cả hai bên đều có thể tung lại."
  ],
  [
    "Đạo cụ",
    "Dây Treo Tất Ren",
    "Vàng",
    "Hành trang",
    "Hiệu quả: [Đồ Dùng Tình Thú] Biến việc cài dây treo tất thành nghi thức trêu ghẹo đầy quyến rũ khi thay đồ."
  ],
  [
    "Đạo cụ",
    "Váy Ngủ Voan Mỏng Xuyên Thấu",
    "Vàng",
    "Hành trang",
    "Hiệu quả: [Đồ Dùng Tình Thú] Ngược sáng liền hiện rõ đường cong cơ thể, khi xoay người vạt váy khẽ ôm sát làn da."
  ],
  [
    "Đạo cụ",
    "Đồ Ngủ Lụa Hở Lưng",
    "Vàng",
    "Hành trang",
    "Hiệu quả: [Đồ Dùng Tình Thú] Phía sau lưng chỉ thắt một nút rút, để dành cho bạn lữ tự tay tháo mở."
  ],
  [
    "Đạo cụ",
    "Dây Chuyền Ngực Ngọc Trai",
    "Vàng",
    "Hành trang",
    "Hiệu quả: [Đồ Dùng Tình Thú] Nhấp nhô theo nhịp thở, lưu lại cảm giác mát lạnh trên xương quai xanh và trước ngực."
  ],
  [
    "Đạo cụ",
    "Son Bóng Lưu Dấu Hôn",
    "Vàng",
    "Hành trang",
    "Hiệu quả: [Đồ Dùng Tình Thú] Để lại dấu hôn đỏ thẫm trong chốc lát, thích hợp chơi trò tìm dấu hôn."
  ],
  [
    "Đạo cụ",
    "Sáp Thơm Xương Quai Xanh",
    "Vàng",
    "Hành trang",
    "Hiệu quả: [Đồ Dùng Tình Thú] Chỉ khi ghé sát hôn nhẹ mới ngửi thấy hương thơm ngọt dịu thoang thoảng."
  ],
  [
    "Đạo cụ",
    "Kẹo Hôn Vị Đào Ngọt",
    "Vàng",
    "Hành trang",
    "Hiệu quả: [Đồ Dùng Tình Thú] Khi trao nhau một nụ hôn, hai hương trái cây sẽ hòa quyện thành vị thứ ba."
  ],
  [
    "Đạo cụ",
    "Tinh Chất Hôn Bạc Hà",
    "Vàng",
    "Hành trang",
    "Hiệu quả: [Đồ Dùng Tình Thú] Mang lại cảm giác thanh mát thoáng qua khi hôn nhau."
  ],
  [
    "Đạo cụ",
    "Miếng Dán Ngực Hoa Hồng Tình Thú",
    "Vàng",
    "Hành trang",
    "Hiệu quả: [Đồ Dùng Tình Thú] Trang trí hình cánh hoa kết hợp cùng nội y bán trong suốt."
  ],
  [
    "Đạo cụ",
    "Vòng Cổ Nhung Mềm",
    "Vàng",
    "Hành trang",
    "Hiệu quả: [Đồ Dùng Tình Thú] Dùng trang sức cổ có thể tháo gỡ tùy lúc để ước định vai diễn đêm nay."
  ],
  [
    "Đạo cụ",
    "Nội Y Liền Thân Khoét Lỗ",
    "Vàng",
    "Hành trang",
    "Hiệu quả: [Đồ Dùng Tình Thú] Dùng dây lụa đan chéo tôn lên đường eo, thích hợp thay trang phục riêng tư."
  ],
  [
    "Đạo cụ",
    "Váy Xẻ Tà Dạ Điệp",
    "Vàng",
    "Hành trang",
    "Hiệu quả: [Đồ Dùng Tình Thú] Khi bước đi sẽ lộ ra hoa văn thêu hình bướm bên đùi."
  ],
  [
    "Đạo cụ",
    "Áo Corset Dây Lụa",
    "Vàng",
    "Hành trang",
    "Hiệu quả: [Đồ Dùng Tình Thú] Các dải ruy-băng lụa mềm phía vạt trước có thể tháo mở từng sợi một."
  ],
  [
    "Đạo cụ",
    "Phụ Kiện Tai Đuôi Mèo Tình Thú",
    "Vàng",
    "Hành trang",
    "Hiệu quả: [Đồ Dùng Tình Thú] Kết hợp cùng trang phục ôm sát, nhập vai chú mèo đêm làm nũng."
  ],
  [
    "Đạo cụ",
    "Mạng Che Mặt Hồ Ly",
    "Vàng",
    "Hành trang",
    "Hiệu quả: [Đồ Dùng Tình Thú] Chỉ để lộ đường môi, ước định trước khi vén mạng chỉ được trả lời bằng nụ hôn."
  ],
  [
    "Đạo cụ",
    "Vòng Đùi Ren Đỏ Thẫm",
    "Vàng",
    "Hành trang",
    "Hiệu quả: [Đồ Dùng Tình Thú] Giấu dưới tà váy một lời mời chỉ dành riêng cho người thương."
  ],
  [
    "Đạo cụ",
    "Giấy In Dấu Hôn",
    "Vàng",
    "Hành trang",
    "Hiệu quả: [Đồ Dùng Tình Thú] Hai người lần lượt để lại dấu môi, đoán xem nụ hôn nào đến từ đâu."
  ],
  [
    "Đạo cụ",
    "Thẻ Thì Thầm Tình Ái",
    "Vàng",
    "Hành trang",
    "Hiệu quả: [Đồ Dùng Tình Thú] Lần lượt nói ra một cử chỉ thân mật mong muốn bạn lữ chủ động thực hiện."
  ],
  [
    "Đạo cụ",
    "Thẻ Gợi Tình Đầu Giường",
    "Vàng",
    "Hành trang",
    "Hiệu quả: [Đồ Dùng Tình Thú] Rút thẻ chọn màn dạo đầu chốn khuê phòng như cắn vành tai, ôm ấp hoặc hôn sâu."
  ],
  [
    "Đạo cụ",
    "Bài Cởi Cúc Tình Thú",
    "Vàng",
    "Hành trang",
    "Hiệu quả: [Đồ Dùng Tình Thú] Trả lời đúng một câu có thể mời đối phương cởi một chiếc cúc áo."
  ],
  [
    "Đạo cụ",
    "Vòng Quay Thử Thách Tình Nhân",
    "Vàng",
    "Hành trang",
    "Hiệu quả: [Đồ Dùng Tình Thú] Quay ra thử thách thân mật do hai bên viết sẵn từ trước."
  ],
  [
    "Đạo cụ",
    "Đồng Hồ Đếm Ngược Nụ Hôn",
    "Vàng",
    "Hành trang",
    "Hiệu quả: [Đồ Dùng Tình Thú] Ước định một khoảng thời gian chờ đợi chỉ được lại gần chứ không được hôn."
  ],
  [
    "Đạo cụ",
    "Chuông Nhỏ Thì Thầm",
    "Vàng",
    "Hành trang",
    "Hiệu quả: [Đồ Dùng Tình Thú] Đeo trước ngực, theo nhịp ôm hôn phát ra tiếng chuông khe khẽ."
  ],
  [
    "Đạo cụ",
    "Găng Tay Móng Mèo Tình Thú",
    "Vàng",
    "Hành trang",
    "Hiệu quả: [Đồ Dùng Tình Thú] Cảm giác đệm mềm thích hợp cho trò chơi bịt mắt vuốt ve."
  ],
  [
    "Đạo cụ",
    "Dây Cổ Tay Lụa Tơ",
    "Vàng",
    "Hành trang",
    "Hiệu quả: [Đồ Dùng Tình Thú] Dùng dải lụa mềm có thể tự nới lỏng điểm xuyết đôi cổ tay, phối hợp nhập vai chủ tớ."
  ],
  [
    "Đạo cụ",
    "Tạp Dề Nửa Thân Viền Ren",
    "Vàng",
    "Hành trang",
    "Hiệu quả: [Đồ Dùng Tình Thú] Phía sau chỉ để dây buộc, dùng cho màn nhập vai trang phục riêng tư."
  ],
  [
    "Đạo cụ",
    "Sô-cô-la Mật Hôn",
    "Vàng",
    "Hành trang",
    "Hiệu quả: [Đồ Dùng Tình Thú] Từ từ tan chảy dưới thân nhiệt, làm đạo cụ trêu ghẹo ngọt ngào giữa tình nhân."
  ],
  [
    "Đạo cụ",
    "Bút Màu Vẽ Đường Hôn",
    "Vàng",
    "Hành trang",
    "Hiệu quả: [Đồ Dùng Tình Thú] Vẽ lên làn da một lộ trình hôn có thể lau rửa sạch."
  ],
  [
    "Đạo cụ",
    "Chổi Nhung Thiên Nga Vuốt Ve",
    "Vàng",
    "Hành trang",
    "Hiệu quả: [Đồ Dùng Tình Thú] Dùng lớp lông nhung mịn tạo cảm giác nhột nhẹ trên cánh tay và mạn sườn."
  ],
  [
    "Đạo cụ",
    "Con Lăn Mát-xa Băng Ngọc",
    "Vàng",
    "Hành trang",
    "Hiệu quả: [Đồ Dùng Tình Thú] Khiến cái vuốt ve nơi vai gáy mang theo cảm giác mát lạnh dịu nhẹ."
  ],
  [
    "Đạo cụ",
    "Đá Lòng Bàn Tay Noãn Ngọc",
    "Vàng",
    "Hành trang",
    "Hiệu quả: [Đồ Dùng Tình Thú] Chậm rãi tỏa ra hơi ấm, luân phiên cùng cảm giác mát lạnh để khẽ vuốt ve làn da."
  ],
  [
    "Đạo cụ",
    "Phụ Kiện Ngực Lông Tơ",
    "Vàng",
    "Hành trang",
    "Hiệu quả: [Đồ Dùng Tình Thú] Quét nhẹ qua làn da theo nhịp thở, kết hợp cùng đồ ngủ trễ vai."
  ],
  [
    "Đạo cụ",
    "Dây Xích Eo Mảnh",
    "Vàng",
    "Hành trang",
    "Hiệu quả: [Đồ Dùng Tình Thú] Trượt sát theo vòng eo hông, vang lên tiếng leng keng khẽ khàng khi khiêu vũ áp sát."
  ],
  [
    "Đạo cụ",
    "Bồn Tắm Di Động",
    "Tím",
    "Hành trang",
    "Hiệu quả: [Hồn Đạo Khí] Tắm rửa khi đi đường ngắn. Hồn đạo khí sinh hoạt, tiêu hao theo quy tắc ván này."
  ],
  [
    "Đạo cụ",
    "Hộp Ươm Mầm Hằng Ẩm",
    "Tím",
    "Hành trang",
    "Hiệu quả: [Hồn Đạo Khí] Bảo vệ cây non. Hồn đạo khí sinh hoạt, tiêu hao theo quy tắc ván này."
  ],
  [
    "Đạo cụ",
    "Tủ Thuốc Mang Theo",
    "Tím",
    "Hành trang",
    "Hiệu quả: [Hồn Đạo Khí] Phân loại và ghi chép dược liệu. Hồn đạo khí sinh hoạt, tiêu hao theo quy tắc ván này."
  ],
  [
    "Đạo cụ",
    "Phù Kiều Châu",
    "Tím",
    "Hành trang",
    "Hiệu quả: [Hồn Đạo Khí] Vượt qua mương rãnh nước nông. Hồn đạo khí sinh hoạt, tiêu hao theo quy tắc ván này."
  ],
  [
    "Đạo cụ",
    "Suối Tắm Di Động",
    "Tím",
    "Hành trang",
    "Hiệu quả: [Hồn Đạo Khí] Mô phỏng suối nước nóng. Hồn đạo khí sinh hoạt, tiêu hao theo quy tắc ván này."
  ],
  [
    "Đạo cụ",
    "Ba Lô Cánh Buồm",
    "Tím",
    "Hành trang",
    "Hiệu quả: [Hồn Đạo Khí] Mượn sức gió đỡ tốn sức. Hồn đạo khí sinh hoạt, tiêu hao theo quy tắc ván này."
  ],
  [
    "Đạo cụ",
    "Đèn Hiệu Sương Mù",
    "Tím",
    "Hành trang",
    "Hiệu quả: [Hồn Đạo Khí] Giúp đồng đội hội hợp. Hồn đạo khí sinh hoạt, tiêu hao theo quy tắc ván này."
  ],
  [
    "Đạo cụ",
    "Bảng Chép Lời Mang Theo",
    "Tím",
    "Hành trang",
    "Hiệu quả: [Hồn Đạo Khí] Chuyển lời nói miệng thành văn tự. Hồn đạo khí sinh hoạt, tiêu hao theo quy tắc ván này."
  ],
  [
    "Đạo cụ",
    "Máy Chiếu Màn Tinh Thể",
    "Tím",
    "Hành trang",
    "Hiệu quả: [Hồn Đạo Khí] Phóng đại hình ảnh lưu giữ. Hồn đạo khí sinh hoạt, tiêu hao theo quy tắc ván này."
  ],
  [
    "Đạo cụ",
    "Dây Truyền Tin Dưới Nước",
    "Tím",
    "Hành trang",
    "Hiệu quả: [Hồn Đạo Khí] Đàm thoại dưới nước cự ly gần. Hồn đạo khí sinh hoạt, tiêu hao theo quy tắc ván này."
  ],
  [
    "Đạo cụ",
    "Hộp Phổ Nhạc Tự Động",
    "Tím",
    "Hành trang",
    "Hiệu quả: [Hồn Đạo Khí] Ghi lại giai điệu ngân nga. Hồn đạo khí sinh hoạt, tiêu hao theo quy tắc ván này."
  ],
  [
    "Đạo cụ",
    "Gối Đếm Giờ Tỉnh Giấc",
    "Tím",
    "Hành trang",
    "Hiệu quả: [Hồn Đạo Khí] Ghi lại thời gian nghỉ ngơi. Hồn đạo khí sinh hoạt, tiêu hao theo quy tắc ván này."
  ],
  [
    "Đạo cụ",
    "Xe Ngựa Gấp Gọn",
    "Tím",
    "Hành trang",
    "Hiệu quả: [Hồn Đạo Khí] Thu nhỏ thể tích khi dừng đỗ. Hồn đạo khí sinh hoạt, tiêu hao theo quy tắc ván này."
  ],
  [
    "Đạo cụ",
    "Lư Hương Hằng Hương",
    "Tím",
    "Hành trang",
    "Hiệu quả: [Hồn Đạo Khí] Duy trì hương thơm trong phòng. Hồn đạo khí sinh hoạt, tiêu hao theo quy tắc ván này."
  ],
  [
    "Đạo cụ",
    "Hộp Cơm Hai Tầng",
    "Tím",
    "Hành trang",
    "Hiệu quả: [Hồn Đạo Khí] Ngăn cách nóng lạnh giữ độ tươi ngon. Hồn đạo khí sinh hoạt, tiêu hao theo quy tắc ván này."
  ],
  [
    "Đạo cụ",
    "Thước Đo Tuổi Linh Thực",
    "Tím",
    "Hành trang",
    "Hiệu quả: [Hồn Đạo Khí] Đo đạc chu kỳ sinh trưởng. Hồn đạo khí sinh hoạt, tiêu hao theo quy tắc ván này."
  ],
  [
    "Đạo cụ",
    "Sổ Âm Thanh Hồn Thú",
    "Tím",
    "Hành trang",
    "Hiệu quả: [Hồn Đạo Khí] Lưu trữ mẫu tiếng gầm của hồn thú. Hồn đạo khí sinh hoạt, tiêu hao theo quy tắc ván này."
  ],
  [
    "Đạo cụ",
    "Tủ Quần Áo Không Gian",
    "Tím",
    "Hành trang",
    "Hiệu quả: [Hồn Đạo Khí] Chứa đựng nhiều bộ trang phục. Hồn đạo khí sinh hoạt, tiêu hao theo quy tắc ván này."
  ],
  [
    "Đạo cụ",
    "Sa Bàn Toàn Ảnh",
    "Tím",
    "Hành trang",
    "Hiệu quả: [Hồn Đạo Khí] Tái hiện địa hình đã thám hiểm. Hồn đạo khí sinh hoạt, tiêu hao theo quy tắc ván này."
  ],
  [
    "Đạo cụ",
    "Máy Chỉnh Âm Cộng Hưởng",
    "Tím",
    "Hành trang",
    "Hiệu quả: [Hồn Đạo Khí] Đối chiếu tần số của hai luồng hồn lực. Hồn đạo khí sinh hoạt, tiêu hao theo quy tắc ván này."
  ],
  [
    "Đạo cụ",
    "Hồ Biển Nghĩ Thái",
    "Tím",
    "Hành trang",
    "Hiệu quả: [Hồn Đạo Khí] Mô phỏng môi trường biển sâu. Hồn đạo khí sinh hoạt, tiêu hao theo quy tắc ván này."
  ],
  [
    "Đạo cụ",
    "Máy Lưu Mẫu Khí Tức",
    "Tím",
    "Hành trang",
    "Hiệu quả: [Hồn Đạo Khí] Ghi lại khí tức Võ Hồn của bản thân. Hồn đạo khí sinh hoạt, tiêu hao theo quy tắc ván này."
  ],
  [
    "Đạo cụ",
    "Bảng Vẽ Tâm Tư",
    "Tím",
    "Hành trang",
    "Hiệu quả: [Hồn Đạo Khí] Phóng chiếu hình ảnh do người dùng tự nguyện cung cấp. Hồn đạo khí sinh hoạt, tiêu hao theo quy tắc ván này."
  ],
  [
    "Đạo cụ",
    "Sân Khấu Màn Ánh Sáng",
    "Tím",
    "Hành trang",
    "Hiệu quả: [Hồn Đạo Khí] Dựng lên rạp hát huyễn cảnh. Hồn đạo khí sinh hoạt, tiêu hao theo quy tắc ván này."
  ],
  [
    "Đạo cụ",
    "Hộp Chụp Ảnh Biển Sâu",
    "Tím",
    "Hành trang",
    "Hiệu quả: [Hồn Đạo Khí] Lưu ảnh dưới vùng nước sâu. Hồn đạo khí sinh hoạt, tiêu hao theo quy tắc ván này."
  ],
  [
    "Đạo cụ",
    "Ủng Đi Tuyết",
    "Tím",
    "Hành trang",
    "Hiệu quả: [Hồn Đạo Khí] Giúp bước đi vững vàng trên tuyết dày. Hồn đạo khí sinh hoạt, tiêu hao theo quy tắc ván này."
  ],
  [
    "Đạo cụ",
    "Xe Phù Không Đường Ngắn",
    "Tím",
    "Hành trang",
    "Hiệu quả: [Hồn Đạo Khí] Chở hai người du hành ở tầm thấp. Hồn đạo khí sinh hoạt, tiêu hao theo quy tắc ván này."
  ],
  [
    "Đạo cụ",
    "Đài Quan Sát Bầu Trời Đêm",
    "Tím",
    "Hành trang",
    "Hiệu quả: [Hồn Đạo Khí] Ghi lại quỹ đạo tinh tú. Hồn đạo khí sinh hoạt, tiêu hao theo quy tắc ván này."
  ],
  [
    "Đạo cụ",
    "Khu Vườn Tự Động",
    "Tím",
    "Hành trang",
    "Hiệu quả: [Hồn Đạo Khí] Tưới tiêu theo nhu cầu của linh thực. Hồn đạo khí sinh hoạt, tiêu hao theo quy tắc ván này."
  ],
  [
    "Đạo cụ",
    "Đá Nhắn Lời Hai Chiều",
    "Tím",
    "Hành trang",
    "Hiệu quả: [Hồn Đạo Khí] Truyền đạt âm thanh không đồng bộ. Hồn đạo khí sinh hoạt, tiêu hao theo quy tắc ván này."
  ],
  [
    "Đạo cụ",
    "Khoang Nghỉ Ngơi Tổ Hợp",
    "Tím",
    "Hành trang",
    "Hiệu quả: [Hồn Đạo Khí] Cung cấp không gian nghỉ ngơi yên tĩnh. Hồn đạo khí sinh hoạt, tiêu hao theo quy tắc ván này."
  ],
  [
    "Đạo cụ",
    "Nhà Kính Tụ Quang",
    "Tím",
    "Hành trang",
    "Hiệu quả: [Hồn Đạo Khí] Ươm trồng dược liệu ưa sáng. Hồn đạo khí sinh hoạt, tiêu hao theo quy tắc ván này."
  ],
  [
    "Đạo cụ",
    "Quả Cầu Từ Điển Đa Ngữ",
    "Tím",
    "Hành trang",
    "Hiệu quả: [Hồn Đạo Khí] Đối chiếu văn tự nhiều vùng đất. Hồn đạo khí sinh hoạt, tiêu hao theo quy tắc ván này."
  ],
  [
    "Đạo cụ",
    "Gương Phát Lại Hồn Kỹ",
    "Tím",
    "Hành trang",
    "Hiệu quả: [Hồn Đạo Khí] Chiếu chậm quá trình thi triển hồn kỹ của bản thân. Hồn đạo khí sinh hoạt, tiêu hao theo quy tắc ván này."
  ],
  [
    "Đạo cụ",
    "Khuy Áo Choàng Tắm Tình Nhân",
    "Tím",
    "Hành trang",
    "Hiệu quả: [Đồ Dùng Tình Thú] Khi hai người áp sát nhau sẽ bung nở một đóa hoa lụa, để lộ lớp ren bên trong."
  ],
  [
    "Đạo cụ",
    "Gương Tình Thú Ánh Dịu",
    "Tím",
    "Hành trang",
    "Hiệu quả: [Đồ tình thú] Khiến đôi lứa nhìn thấy bóng hình hai người ôm hôn nhau trong gương."
  ],
  [
    "Đạo cụ",
    "Quạt Tình Thú Hai Mặt",
    "Tím",
    "Hành trang",
    "Hiệu quả: [Đồ tình thú] Một mặt in nụ hôn khao khát, mặt kia in lời tình tự muốn nói."
  ],
  [
    "Đạo cụ",
    "Thẻ Vai Diễn Giường Chiếu",
    "Tím",
    "Hành trang",
    "Hiệu quả: [Đồ tình thú] Rút lấy danh xưng trêu ghẹo chỉ có hiệu lực trong đêm nay."
  ],
  [
    "Đạo cụ",
    "Tất Cao Cổ Tình Thú Trơn Màu",
    "Tím",
    "Hành trang",
    "Hiệu quả: [Đồ tình thú] Viền tất có một dòng ám ngữ mời hôn phải lại gần mới nhìn rõ."
  ],
  [
    "Đạo cụ",
    "Nội Y Nửa Ngực Sa Đen",
    "Tím",
    "Hành trang",
    "Hiệu quả: [Đồ tình thú] Dùng sa mỏng và chỉ vàng tạo nên nét che chắn nửa kín nửa hở."
  ],
  [
    "Đạo cụ",
    "Quần Lọt Khe Đỏ Thẫm",
    "Tím",
    "Hành trang",
    "Hiệu quả: [Đồ tình thú] Nơ bướm tháo rời bên hông dùng cho màn thay trang phục riêng tư."
  ],
  [
    "Đạo cụ",
    "Quần Lót Nam Tình Thú Khoét Hoa",
    "Tím",
    "Hành trang",
    "Hiệu quả: [Đồ tình thú] Khóa cài bên hông phối hợp cùng trò chơi thay trang phục giữa bạn lữ."
  ],
  [
    "Đạo cụ",
    "Áo Choàng Ngủ Nam Sa Mỏng",
    "Tím",
    "Hành trang",
    "Hiệu quả: [Đồ tình thú] Thiết kế cổ trễ và vạt mở thích hợp để kề sát cùng khiêu vũ."
  ],
  [
    "Đạo cụ",
    "Mặt Nạ Ngủ Ren",
    "Tím",
    "Hành trang",
    "Hiệu quả: [Đồ tình thú] Che khuất tầm nhìn, dùng xúc cảm bên môi đoán mùi hương bạn lữ đã chọn."
  ],
  [
    "Đạo cụ",
    "Bao Ngón Tay Tình Thú",
    "Tím",
    "Hành trang",
    "Hiệu quả: [Đồ tình thú] Đường vân mềm mại gia tăng xúc cảm khác biệt khi vuốt ve thân mật."
  ],
  [
    "Đạo cụ",
    "Khuyên Môi Thì Thầm",
    "Tím",
    "Hành trang",
    "Hiệu quả: [Đồ tình thú] Trang sức không cần xỏ lỗ, khi nói chuyện ở cự ly gần sẽ ánh lên tia sáng đỏ thẫm dịu nhẹ."
  ],
  [
    "Đạo cụ",
    "Nhẫn Rung Đầu Ngón Tay",
    "Tím",
    "Hành trang",
    "Hiệu quả: [Đồ tình thú] Đầu ngón tay mang độ rung dịu nhẹ có thể điều chỉnh, dùng để âu yếm bên ngoài."
  ],
  [
    "Đạo cụ",
    "Máy Mát-xa Hoa Hồng",
    "Tím",
    "Hành trang",
    "Hiệu quả: [Đồ tình thú] Cánh hoa mềm mại mang lại cảm giác rung dày đặc và có nhịp điệu."
  ],
  [
    "Đạo cụ",
    "Máy Rung Tình Thú Lòng Bàn Tay",
    "Tím",
    "Hành trang",
    "Hiệu quả: [Đồ tình thú] Mặt rộng rung êm ái, nhịp điệu do người cầm tùy ý điều chỉnh."
  ],
  [
    "Đạo cụ",
    "Trứng Rung Điều Khiển Từ Xa Cho Bạn Lữ",
    "Tím",
    "Hành trang",
    "Hiệu quả: [Đồ tình thú] Người đeo có thể giao nhịp điệu cho bạn lữ, lúc nào cũng có thể thu hồi quyền kiểm soát."
  ],
  [
    "Đạo cụ",
    "Máy Rung Ngoài Cánh Bướm",
    "Tím",
    "Hành trang",
    "Hiệu quả: [Đồ tình thú] Đôi cánh áp nhẹ luân phiên nhịp rung, mang lại xúc cảm trái phải khác biệt."
  ],
  [
    "Đạo cụ",
    "Vòng Rung Tình Nhân",
    "Tím",
    "Hành trang",
    "Hiệu quả: [Đồ tình thú] Khi ôm ấp thân mật, cả hai cùng cảm nhận xung nhịp rung động."
  ],
  [
    "Đạo cụ",
    "Gậy Tình Thú Silicon Mềm",
    "Tím",
    "Hành trang",
    "Hiệu quả: [Đồ tình thú] Dùng đường cong mềm mại và nhiều cấp độ nhịp rung mang lại kích thích riêng tư."
  ],
  [
    "Đạo cụ",
    "Gậy Mát-xa Tình Thú Hai Đầu",
    "Tím",
    "Hành trang",
    "Hiệu quả: [Đồ tình thú] Hai đầu điều khiển độc lập, để bạn lữ cùng lúc sử dụng."
  ],
  [
    "Đạo cụ",
    "Đồ Tự Thỏa Mãn Mô Phỏng",
    "Tím",
    "Hành trang",
    "Hiệu quả: [Đồ tình thú] Lớp lót mềm có nhiều đoạn vân nổi, mang lại trải nghiệm riêng tư khi ở một mình."
  ],
  [
    "Đạo cụ",
    "Cốc Tự Sướng Cảm Ứng Nhiệt",
    "Tím",
    "Hành trang",
    "Hiệu quả: [Đồ tình thú] Lõi trong mềm mại duy trì xúc cảm ấm áp."
  ],
  [
    "Đạo cụ",
    "Máy Hút Xung Nhịp",
    "Tím",
    "Hành trang",
    "Hiệu quả: [Đồ tình thú] Tạo kích thích bên ngoài khác biệt với độ rung bằng luồng khí ngắt quãng."
  ],
  [
    "Đạo cụ",
    "Máy Mát-xa Hình Lưỡi Tình Thú",
    "Tím",
    "Hành trang",
    "Hiệu quả: [Đồ tình thú] Phiến lưỡi mềm dẻo mang lại xúc cảm quét lướt dịu dàng."
  ],
  [
    "Đạo cụ",
    "Máy Mát-xa Áp Thân Không Dây",
    "Tím",
    "Hành trang",
    "Hiệu quả: [Đồ tình thú] Đeo sát người với độ rung khẽ khàng, phối hợp cùng buổi hẹn hò riêng tư."
  ],
  [
    "Đạo cụ",
    "Dung Dịch Bôi Trơn Cảm Nhiệt",
    "Tím",
    "Hành trang",
    "Hiệu quả: [Đồ tình thú] Khi tiếp xúc thân mật sẽ mang lại cảm giác ấm nóng tăng dần."
  ],
  [
    "Đạo cụ",
    "Dung Dịch Bôi Trơn Mát Lạnh",
    "Tím",
    "Hành trang",
    "Hiệu quả: [Đồ tình thú] Khi âu yếm riêng tư sẽ mang lại xúc cảm hơi mát lạnh."
  ],
  [
    "Đạo cụ",
    "Gel Bôi Trơn Mượt Mà",
    "Tím",
    "Hành trang",
    "Hiệu quả: [Đồ tình thú] Cung cấp xúc cảm trơn mượt liên tục cho những lần tiếp xúc thân mật."
  ],
  [
    "Đạo cụ",
    "Phất Trần Lông Mềm Tình Thú",
    "Tím",
    "Hành trang",
    "Hiệu quả: [Đồ tình thú] Dùng mặt nhung mềm và tiếng động nhẹ gia tăng cảm giác nghi thức cho trò chơi chủ tớ."
  ],
  [
    "Đạo cụ",
    "Còng Tay Nhung Tình Thú",
    "Tím",
    "Hành trang",
    "Hiệu quả: [Đồ tình thú] Vòng cổ tay trang trí có thể tự tháo mở, dùng cho màn nhập vai của đôi lứa."
  ],
  [
    "Đạo cụ",
    "Trang Phục Đuôi Thỏ Tình Thú",
    "Tím",
    "Hành trang",
    "Hiệu quả: [Đồ tình thú] Đồ liền thân ôm sát phối cùng phụ kiện đuôi tháo rời, đóng vai người hầu yến tiệc đêm."
  ],
  [
    "Đạo cụ",
    "Áo Ngực Dây Lụa Tình Thú",
    "Tím",
    "Hành trang",
    "Hiệu quả: [Đồ tình thú] Bạn lữ có thể chọn cách thắt khác nhau để thay đổi hoa văn hở da trước ngực."
  ],
  [
    "Đạo cụ",
    "Trang Phục Hầu Gái Nửa Trong Suốt",
    "Tím",
    "Hành trang",
    "Hiệu quả: [Đồ tình thú] Phối hợp màn nhập vai phòng ngủ với việc hầu hạ kề sát và thì thầm bên tai."
  ],
  [
    "Đạo cụ",
    "Áo Ghi-lê Thị Tòng Tình Thú",
    "Tím",
    "Hành trang",
    "Hiệu quả: [Đồ tình thú] Đóng vai thị tòng riêng tư bằng áo ghi-lê không tay ôm sát và nơ cổ."
  ],
  [
    "Đạo cụ",
    "Áo Sa Vũ Cơ Dạ Yến",
    "Tím",
    "Hành trang",
    "Hiệu quả: [Đồ tình thú] Khi khiêu vũ kề sát, từng lớp sa mỏng bung mở theo nhịp xoay người."
  ],
  [
    "Đạo cụ",
    "Bộ Trang Phục Mị Ma Tình Thú",
    "Tím",
    "Hành trang",
    "Hiệu quả: [Đồ tình thú] Sừng mềm, phụ kiện đuôi và nội y khoét lỗ hợp thành bộ đồ nhập vai huyễn tưởng."
  ],
  [
    "Đạo cụ",
    "Khoang Cộng Hưởng Đôi",
    "Đỏ",
    "Hành trang",
    "Hiệu quả: [Hồn Đạo Khí] Quan sát sai lệch khi hiệp đồng tu luyện. Hồn Đạo Khí sinh hoạt, tiêu hao theo quy tắc ván hiện tại."
  ],
  [
    "Đạo cụ",
    "Phòng Tu Luyện Phụ Trọng",
    "Đỏ",
    "Hành trang",
    "Hiệu quả: [Hồn Đạo Khí] Điều chỉnh trọng lượng tập luyện. Hồn Đạo Khí sinh hoạt, tiêu hao theo quy tắc ván hiện tại."
  ],
  [
    "Đạo cụ",
    "Máy Khớp Nối Hồn Cốt",
    "Đỏ",
    "Hành trang",
    "Hiệu quả: [Hồn Đạo Khí] So sánh độ tương thích vị trí. Hồn Đạo Khí sinh hoạt, tiêu hao theo quy tắc ván hiện tại."
  ],
  [
    "Đạo cụ",
    "Khoang Tĩnh Dưỡng Hồn Linh",
    "Đỏ",
    "Hành trang",
    "Hiệu quả: [Hồn Đạo Khí] Ổn định Hồn linh đang ngủ say. Hồn Đạo Khí sinh hoạt, tiêu hao theo quy tắc ván hiện tại."
  ],
  [
    "Đạo cụ",
    "Máy Đo Niên Luân Hồn Hoàn",
    "Đỏ",
    "Hành trang",
    "Hiệu quả: [Hồn Đạo Khí] Đọc khoảng niên hạn. Hồn Đạo Khí sinh hoạt, tiêu hao theo quy tắc ván hiện tại."
  ],
  [
    "Đạo cụ",
    "Trạm Quan Trắc Cực Địa",
    "Đỏ",
    "Hành trang",
    "Hiệu quả: [Hồn Đạo Khí] Duy trì môi trường khảo sát cực hàn. Hồn Đạo Khí sinh hoạt, tiêu hao theo quy tắc ván hiện tại."
  ],
  [
    "Đạo cụ",
    "Hành Cung Đáy Biển",
    "Đỏ",
    "Hành trang",
    "Hiệu quả: [Hồn Đạo Khí] Chứa tiểu đội nghỉ ngơi dưới nước. Hồn Đạo Khí sinh hoạt, tiêu hao theo quy tắc ván hiện tại."
  ],
  [
    "Đạo cụ",
    "Hộp Sinh Thái Tinh Đấu",
    "Đỏ",
    "Hành trang",
    "Hiệu quả: [Hồn Đạo Khí] Mô phỏng ngày đêm trong rừng rậm. Hồn Đạo Khí sinh hoạt, tiêu hao theo quy tắc ván hiện tại."
  ],
  [
    "Đạo cụ",
    "Bàn Ghép Hình Ký Ức",
    "Đỏ",
    "Hành trang",
    "Hiệu quả: [Hồn Đạo Khí] Phục nguyên các mảnh ký ức tự nguyện chia sẻ. Hồn Đạo Khí sinh hoạt, tiêu hao theo quy tắc ván hiện tại."
  ],
  [
    "Đạo cụ",
    "Gương Hội Nghị Từ Xa",
    "Đỏ",
    "Hành trang",
    "Hiệu quả: [Hồn Đạo Khí] Truyền tin đa phương. Hồn Đạo Khí sinh hoạt, tiêu hao theo quy tắc ván hiện tại."
  ],
  [
    "Đạo cụ",
    "Xe Hồn Đạo Phi Hành",
    "Đỏ",
    "Hành trang",
    "Hiệu quả: [Hồn Đạo Khí] Di chuyển liên thành. Hồn Đạo Khí sinh hoạt, tiêu hao theo quy tắc ván hiện tại."
  ],
  [
    "Đạo cụ",
    "Khoang Thư Giãn Tinh Thần",
    "Đỏ",
    "Hành trang",
    "Hiệu quả: [Hồn Đạo Khí] Xoa dịu mệt mỏi sau huấn luyện. Hồn Đạo Khí sinh hoạt, tiêu hao theo quy tắc ván hiện tại."
  ],
  [
    "Đạo cụ",
    "Nhà Hát Bốn Mùa",
    "Đỏ",
    "Hành trang",
    "Hiệu quả: [Hồn Đạo Khí] Chuyển đổi bối cảnh bốn mùa. Hồn Đạo Khí sinh hoạt, tiêu hao theo quy tắc ván hiện tại."
  ],
  [
    "Đạo cụ",
    "Dịch Trạm Không Gian",
    "Đỏ",
    "Hành trang",
    "Hiệu quả: [Hồn Đạo Khí] Kết nối hai điểm neo tầm ngắn sẵn có. Hồn Đạo Khí sinh hoạt, tiêu hao theo quy tắc ván hiện tại."
  ],
  [
    "Đạo cụ",
    "Đài Quan Tinh Vị Diện",
    "Đỏ",
    "Hành trang",
    "Hiệu quả: [Hồn Đạo Khí] Ghi chép phương vị vị diện. Hồn Đạo Khí sinh hoạt, tiêu hao theo quy tắc ván hiện tại."
  ],
  [
    "Đạo cụ",
    "La Bàn Dẫn Đường Tinh Hạm",
    "Đỏ",
    "Hành trang",
    "Hiệu quả: [Hồn Đạo Khí] Đánh dấu tinh lộ đã biết. Hồn Đạo Khí sinh hoạt, tiêu hao theo quy tắc ván hiện tại."
  ],
  [
    "Đạo cụ",
    "Tháp Trữ Vật Đa Tầng",
    "Đỏ",
    "Hành trang",
    "Hiệu quả: [Hồn Đạo Khí] Phân loại cất giữ linh tài độc lập. Hồn Đạo Khí sinh hoạt, tiêu hao theo quy tắc ván hiện tại."
  ],
  [
    "Đạo cụ",
    "Khoang Tuần Hoàn Sinh Mệnh",
    "Đỏ",
    "Hành trang",
    "Hiệu quả: [Hồn Đạo Khí] Duy trì hệ sinh thái viễn dương. Hồn Đạo Khí sinh hoạt, tiêu hao theo quy tắc ván hiện tại."
  ],
  [
    "Đạo cụ",
    "Đồng Hồ Song Tinh",
    "Đỏ",
    "Hành trang",
    "Hiệu quả: [Hồn Đạo Khí] Đối chiếu lịch pháp song tinh. Hồn Đạo Khí sinh hoạt, tiêu hao theo quy tắc ván hiện tại."
  ],
  [
    "Đạo cụ",
    "Vòng Mô Phỏng Lĩnh Vực",
    "Đỏ",
    "Hành trang",
    "Hiệu quả: [Hồn Đạo Khí] Chiếu rìa lĩnh vực đã ghi nhận. Hồn Đạo Khí sinh hoạt, tiêu hao theo quy tắc ván hiện tại."
  ],
  [
    "Đạo cụ",
    "Đĩa Cân Bằng Hồn Hạch",
    "Đỏ",
    "Hành trang",
    "Hiệu quả: [Hồn Đạo Khí] Quan sát pha vị đa hạch. Hồn Đạo Khí sinh hoạt, tiêu hao theo quy tắc ván hiện tại."
  ],
  [
    "Đạo cụ",
    "Đài Lưu Thanh Thần Thức",
    "Đỏ",
    "Hành trang",
    "Hiệu quả: [Hồn Đạo Khí] Ghi lại đoạn thần thức của bản thân. Hồn Đạo Khí sinh hoạt, tiêu hao theo quy tắc ván hiện tại."
  ],
  [
    "Đạo cụ",
    "Tủ Trưng Bày Vĩnh Đông",
    "Đỏ",
    "Hành trang",
    "Hiệu quả: [Hồn Đạo Khí] Bảo quản trân tài cực hàn. Hồn Đạo Khí sinh hoạt, tiêu hao theo quy tắc ván hiện tại."
  ],
  [
    "Đạo cụ",
    "Công Xưởng Vạn Tượng",
    "Đỏ",
    "Hành trang",
    "Hiệu quả: [Hồn Đạo Khí] Mô phỏng thiết kế nhiều loại khí cụ sinh hoạt. Hồn Đạo Khí sinh hoạt, tiêu hao theo quy tắc ván hiện tại."
  ],
  [
    "Đạo cụ",
    "Phù Đảo Thiên Khung",
    "Đỏ",
    "Hành trang",
    "Hiệu quả: [Hồn Đạo Khí] Nâng đỡ hoa viên trên không cỡ nhỏ. Hồn Đạo Khí sinh hoạt, tiêu hao theo quy tắc ván hiện tại."
  ],
  [
    "Đạo cụ",
    "Bưu Cục Vị Diện",
    "Đỏ",
    "Hành trang",
    "Hiệu quả: [Hồn Đạo Khí] Gửi tín vật dọc theo thông đạo đã mở. Hồn Đạo Khí sinh hoạt, tiêu hao theo quy tắc ván hiện tại."
  ],
  [
    "Đạo cụ",
    "Giới Sinh Thái Vi Mô",
    "Đỏ",
    "Hành trang",
    "Hiệu quả: [Hồn Đạo Khí] Duy trì quần thể thực vật độc lập. Hồn Đạo Khí sinh hoạt, tiêu hao theo quy tắc ván hiện tại."
  ],
  [
    "Đạo cụ",
    "Quán Lưu Trữ Thời Gian",
    "Đỏ",
    "Hành trang",
    "Hiệu quả: [Hồn Đạo Khí] Truy xuất lưu ảnh lịch sử của bản thân. Hồn Đạo Khí sinh hoạt, tiêu hao theo quy tắc ván hiện tại."
  ],
  [
    "Đạo cụ",
    "Đầu Mối Truyền Tin Thần Giới",
    "Đỏ",
    "Hành trang",
    "Hiệu quả: [Hồn Đạo Khí] Truyền tin từ xa giữa các nút được cấp phép. Hồn Đạo Khí sinh hoạt, tiêu hao theo quy tắc ván hiện tại."
  ],
  [
    "Đạo cụ",
    "Đài Diễn Toán Cửu Thải",
    "Đỏ",
    "Hành trang",
    "Hiệu quả: [Hồn Đạo Khí] Suy diễn độ tương thích Hồn lực đa hệ. Hồn Đạo Khí sinh hoạt, tiêu hao theo quy tắc ván hiện tại."
  ],
  [
    "Đạo cụ",
    "Khoang Lữ Cư Tinh Hải",
    "Đỏ",
    "Hành trang",
    "Hiệu quả: [Hồn Đạo Khí] Mô phỏng môi trường du hành xuyên tinh cầu. Hồn Đạo Khí sinh hoạt, tiêu hao theo quy tắc ván hiện tại."
  ],
  [
    "Đạo cụ",
    "Máy Quan Trắc Nhân Quả",
    "Đỏ",
    "Hành trang",
    "Hiệu quả: [Hồn Đạo Khí] Đặt song song đối chiếu ghi chép Nhân Quả sẵn có. Hồn Đạo Khí sinh hoạt, tiêu hao theo quy tắc ván hiện tại."
  ],
  [
    "Đạo cụ",
    "Cửa Sổ Cộng Cảnh Vạn Dặm",
    "Đỏ",
    "Hành trang",
    "Hiệu quả: [Hồn Đạo Khí] Đồng bộ phong cảnh nơi xa cho người đồng ý. Hồn Đạo Khí sinh hoạt, tiêu hao theo quy tắc ván hiện tại."
  ],
  [
    "Đạo cụ",
    "Lễ Phục Mặt Nạ Tình Thú",
    "Đỏ",
    "Hành trang",
    "Hiệu quả: [Đồ tình thú] Sau khi vén mặt nạ, lớp váy ngoài có thể tháo thành váy ngắn ôm sát."
  ],
  [
    "Đạo cụ",
    "Trâm Cài Ngực Hương Thơm Tình Thú",
    "Đỏ",
    "Hành trang",
    "Hiệu quả: [Đồ tình thú] Khi ôm nhau, hương thơm tỏa ra từ trước ngực, tách ra rồi liền nhanh chóng nhạt đi."
  ],
  [
    "Đạo cụ",
    "Vòng Tay Cảm Rung Đôi",
    "Đỏ",
    "Hành trang",
    "Hiệu quả: [Đồ tình thú] Truyền nhịp điệu vuốt ve mà hai bên tự nguyện chia sẻ sang đầu bên kia."
  ],
  [
    "Đạo cụ",
    "Vòng Cổ Nhịp Tim Tình Thú",
    "Đỏ",
    "Hành trang",
    "Hiệu quả: [Đồ tình thú] Khi hôn nhau sẽ biến nhịp tim của bản thân thành những rung động khẽ."
  ],
  [
    "Đạo cụ",
    "Nhẫn Truyền Hôn",
    "Đỏ",
    "Hành trang",
    "Hiệu quả: [Đồ tình thú] Chuyển hóa nụ hôn lên mặt nhẫn thành xúc cảm ấm áp trên chiếc nhẫn cặp đôi."
  ],
  [
    "Đạo cụ",
    "Đồ Chơi Tình Thú Cảm Ứng Âm Thanh",
    "Đỏ",
    "Hành trang",
    "Hiệu quả: [Đồ tình thú] Chỉ phản hồi mật khẩu đã giao ước trước để chuyển đổi nhịp rung."
  ],
  [
    "Đạo cụ",
    "Nệm Giường Nhịp Phách Tình Thú",
    "Đỏ",
    "Hành trang",
    "Hiệu quả: [Đồ tình thú] Biến âm trầm của bản vũ khúc do hai bên chọn thành độ rung nhẹ nhàng."
  ],
  [
    "Đạo cụ",
    "Mặt Nạ Tình Dục",
    "Đỏ",
    "Hành trang",
    "Hiệu quả: [Đồ tình thú] Theo lựa chọn của người đeo, hóa vị trí muốn hôn thành hoa văn trên mặt nạ."
  ],
  [
    "Đạo cụ",
    "Ngọc Bội Uyên Ương Tình Thú",
    "Đỏ",
    "Hành trang",
    "Hiệu quả: [Đồ tình thú] Khi áp khít vào nhau sẽ sáng ngẫu nhiên một điều ước thân mật từng giao ước giữa hai người."
  ],
  [
    "Đạo cụ",
    "Nội Y Cảm Ứng Nhiệt Đôi",
    "Đỏ",
    "Hành trang",
    "Hiệu quả: [Đồ tình thú] Sau khi hai bên chủ động kích hoạt, hoa văn nơi kề sát đổi màu theo thân nhiệt."
  ],
  [
    "Đạo cụ",
    "Bộ Đồ Ren Huyễn Sắc",
    "Đỏ",
    "Hành trang",
    "Hiệu quả: [Đồ tình thú] Người mặc tùy ý thay đổi độ trong suốt và màu sắc của lớp sa mỏng."
  ],
  [
    "Đạo cụ",
    "Y Phục Cánh Hoa Hôn Chạm",
    "Đỏ",
    "Hành trang",
    "Hiệu quả: [Đồ tình thú] Mỗi nụ hôn đã giao ước sẽ khiến lớp ngoài huyễn hóa một cánh hoa rơi xuống."
  ],
  [
    "Đạo cụ",
    "Huyễn Sa Đêm Tối",
    "Đỏ",
    "Hành trang",
    "Hiệu quả: [Đồ tình thú] Giữa làn da và sa mỏng luân phiên hiện lên những lời tình tự do người yêu viết ra."
  ],
  [
    "Đạo cụ",
    "Hương Lộ Hồi Hôn",
    "Đỏ",
    "Hành trang",
    "Hiệu quả: [Đồ tình thú] Tầng hương ở các vị trí khác nhau giúp bạn lữ lần theo nụ hôn tìm dấu hương trước đó."
  ],
  [
    "Đạo cụ",
    "Găng Tay Hoán Đổi Xúc Cảm",
    "Đỏ",
    "Hành trang",
    "Hiệu quả: [Đồ tình thú] Sau khi hai bên kích hoạt, cùng chia sẻ một lần xúc giác vuốt nhẹ mu bàn tay."
  ],
  [
    "Đạo cụ",
    "Gương Tình Thú Tâm Tư",
    "Đỏ",
    "Hành trang",
    "Hiệu quả: [Đồ tình thú] Hóa tâm trạng ái muội do hai bên tự chọn thành đường nét ôm ấp trong gương."
  ],
  [
    "Đạo cụ",
    "Châu Thì Thầm Tình Nhân",
    "Đỏ",
    "Hành trang",
    "Hiệu quả: [Đồ tình thú] Truyền đi một đoạn lời tình tự bên tai chỉ dành cho đối phương nghe, nghe xong liền tan biến."
  ],
  [
    "Đạo cụ",
    "Hộp Thanh Vân Triền Miên",
    "Đỏ",
    "Hành trang",
    "Hiệu quả: [Đồ tình thú] Kích hoạt nhịp rung thiết lập sẵn bằng lời thì thầm riêng tư do hai người cùng ghi âm."
  ],
  [
    "Đạo cụ",
    "Bịt Mắt Mộng Điệp Tình Thú",
    "Đỏ",
    "Hành trang",
    "Hiệu quả: [Đồ tình thú] Khi nhắm mắt sẽ hiện ra huyễn cảnh hôn nhau do hai bên lựa chọn."
  ],
  [
    "Đạo cụ",
    "Vòng Hoa Hôn Đỏ Thẫm",
    "Đỏ",
    "Hành trang",
    "Hiệu quả: [Đồ tình thú] Mỗi lần ôm hôn sẽ thắp sáng một cánh hoa, khi hoa nở rộ sẽ hoán đổi quyền chủ động."
  ],
  [
    "Đạo cụ",
    "Máy Mát-xa Đôi Thủy Triều",
    "Đỏ",
    "Hành trang",
    "Hiệu quả: [Đồ tình thú] Độ rung ở hai đầu luân phiên như thủy triều, hai bên có thể tạm dừng riêng biệt."
  ],
  [
    "Đạo cụ",
    "Gậy Tình Thú Cộng Hưởng",
    "Đỏ",
    "Hành trang",
    "Hiệu quả: [Đồ tình thú] Thay đổi nhịp rung theo nhịp tim do hai bên cùng lựa chọn."
  ],
  [
    "Đạo cụ",
    "Chuông Linh Tê Tình Thú",
    "Đỏ",
    "Hành trang",
    "Hiệu quả: [Đồ tình thú] Chỉ khi hai người cùng ra hiệu mới vang lên, dẫn ra một thử thách thân mật."
  ],
  [
    "Đạo cụ",
    "Ống Xúc Xắc Tình Dục Hai Mặt",
    "Đỏ",
    "Hành trang",
    "Hiệu quả: [Đồ tình thú] Cùng lúc rút ra một thân phận ái muội và một câu thoại trêu ghẹo."
  ],
  [
    "Đạo cụ",
    "Gương Thay Đồ Huyễn Ảnh",
    "Đỏ",
    "Hành trang",
    "Hiệu quả: [Đồ tình thú] Cho phép bạn lữ xem trước hiệu quả ôm sát của nhiều bộ nội y tình thú."
  ],
  [
    "Đạo cụ",
    "Sách Lật Thẻ Dạ Yến",
    "Đỏ",
    "Hành trang",
    "Hiệu quả: [Đồ tình thú] Chỉ ghi chép những trò chơi giường chiếu được cả hai cùng chấp thuận, lật ngẫu nhiên một trang."
  ],
  [
    "Đạo cụ",
    "Rèm Hôn Hồng Tiêu",
    "Đỏ",
    "Hành trang",
    "Hiệu quả: [Đồ tình thú] Lưu lại dấu hôn qua lớp sa mỏng, sau khi vén rèm sẽ do người còn lại đáp lễ."
  ],
  [
    "Đạo cụ",
    "Đá Mộng Hôn Song Sinh",
    "Đỏ",
    "Hành trang",
    "Hiệu quả: [Đồ tình thú] Khiến hai bên cùng ôn lại nụ hôn đầu đã giao ước trong cùng một huyễn cảnh ngắn ngủi."
  ],
  [
    "Đạo cụ",
    "Miếng Dán Vân Tinh Ngân Tình Thú",
    "Đỏ",
    "Hành trang",
    "Hiệu quả: [Đồ tình thú] Nụ hôn kích hoạt một đường tinh văn ngắn ngủi sáng dần dọc theo làn da."
  ],
  [
    "Đạo cụ",
    "Kịch Bản Tình Dục Phi Nguyệt",
    "Đỏ",
    "Hành trang",
    "Hiệu quả: [Đồ tình thú] Biên soạn vai diễn và sở thích do hai bên chọn thành một màn kịch riêng tư."
  ],
  [
    "Đạo cụ",
    "Ngọc Lưỡng Nghi Tình Hỏa",
    "Đỏ",
    "Hành trang",
    "Hiệu quả: [Đồ tình thú] Đôi lứa lần lượt kiểm soát hai loại xúc cảm ấm và mát, thay phiên hoán đổi."
  ],
  [
    "Đạo cụ",
    "Sân Khấu Riêng Trong Gương",
    "Đỏ",
    "Hành trang",
    "Hiệu quả: [Đồ tình thú] Mặt gương chỉ hiện lên dáng múa kề sát mà hai người tự nguyện phô bày."
  ],
  [
    "Đạo cụ",
    "Khăn Choàng Sa Dạ Lộ Tình Thú",
    "Đỏ",
    "Hành trang",
    "Hiệu quả: [Đồ tình thú] Khi ôm hôn, ánh huyễn quang lớp ngoài tan đi, để lộ đường vân ren mặc bên trong."
  ],
  [
    "Đạo cụ",
    "Bộ Hộp Riêng Tư Huyễn Điệp",
    "Đỏ",
    "Hành trang",
    "Hiệu quả: [Đồ tình thú] Kết hợp ba loại xúc cảm rung, quét nhẹ và ấm nóng có thể điều khiển độc lập."
  ],
  [
    "Đạo cụ",
    "Hãn Hải Càn Khôn Tráo",
    "Kim",
    "Hành trang",
    "Hiệu quả: [Thần Khí] Triển khai Hãn Hải Hộ Thân Tráo, ẩn giấu thân hình và khí tức trong phạm vi. Là cùng một món với Hải Thần Chi Tâm."
  ],
  [
    "Đạo cụ",
    "Thiên Sứ Thánh Kiếm",
    "Kim",
    "Hành trang",
    "Hiệu quả: [Thần Khí] Ngưng tụ Thái Dương Chân Hỏa, thanh tẩy tà khí phủ trên kết giới."
  ],
  [
    "Đạo cụ",
    "Thiên Sứ Thánh Khải",
    "Kim",
    "Hành trang",
    "Hiệu quả: [Thần Khí] Dùng sáu cánh đón nhận nhật quang, san sẻ tiêu hao khi phi hành và duy trì thánh quang hộ thể."
  ],
  [
    "Đạo cụ",
    "La Sát Ma Liêm",
    "Kim",
    "Hành trang",
    "Hiệu quả: [Thần Khí] Ngưng tụ oán niệm xung quanh thành La Sát Ma Khí, ăn mòn bình chướng thần thánh."
  ],
  [
    "Đạo cụ",
    "Sinh Linh Thủ Vọng Chi Nhận",
    "Kim",
    "Hành trang",
    "Hiệu quả: [Thần Khí] Dùng Sinh Linh Chi Kim tẩm bổ Thức Hải, chậm rãi phục hồi thương thế. Hình thái tiến hóa là Sinh Linh Chi Kiếm."
  ],
  [
    "Đạo cụ",
    "Hoàng Kim Long Thương",
    "Kim",
    "Hành trang",
    "Hiệu quả: [Thần Khí] Hấp thu năng lượng sinh mệnh tản mát, bổ sung khí huyết bản thân, cường hóa Hồn kỹ hệ lực lượng."
  ],
  [
    "Đạo cụ",
    "Bạch Ngân Long Thương",
    "Kim",
    "Hành trang",
    "Hiệu quả: [Thần Khí] Hội tụ nguyên tố xung quanh, giảm bớt gánh nặng tinh thần khi cùng lúc khống chế nhiều loại nguyên tố."
  ],
  [
    "Đạo cụ",
    "Trảm Long",
    "Kim",
    "Hành trang",
    "Hiệu quả: [Thần Khí] Còn gọi là Long Tộc Pháp Đao, hiển hóa ấn ký thệ ước trên thân Long Hồn, áp chế Long Uy mất kiểm soát."
  ],
  [
    "Đạo cụ",
    "Trạm Lam Băng Phong Thần Kiếm",
    "Kim",
    "Hành trang",
    "Hiệu quả: [Thần Khí] Ngưng tụ hơi nước thành lĩnh vực Băng Phong, làm chậm hành động trong lĩnh vực."
  ],
  [
    "Đạo cụ",
    "Thiên Thần Chi Nhãn",
    "Kim",
    "Hành trang",
    "Hiệu quả: [Thần Khí] Khuếch đại phạm vi dò xét tinh thần, hiển lộ dòng chảy Hồn lực ẩn giấu sau huyễn tượng."
  ],
  [
    "Đạo cụ",
    "Hủy Diệt Thần Long Giáp",
    "Kim",
    "Hành trang",
    "Hiệu quả: [Thần Khí] Ngăn cách khí tức hủy diệt bên ngoài chiến giáp, giảm nhẹ sự ăn mòn của năng lượng đồng thuộc tính lên long thân."
  ],
  [
    "Đạo cụ",
    "Băng Hỏa Thần Bài",
    "Kim",
    "Hành trang",
    "Hiệu quả: [Thần Khí] Tích trữ riêng biệt lực lượng Băng và Hỏa, khi luân phiên phóng thích có thể hóa giải sự mất cân bằng hàn nhiệt trong cơ thể."
  ],
  [
    "Đạo cụ",
    "Quang Diệm Long Thương",
    "Kim",
    "Hành trang",
    "Hiệu quả: [Thần Khí] Đan xen Quang và Hỏa thành quang diễm hình rồng, giúp lĩnh vực thuộc tính Hỏa chiếu phá bóng tối."
  ],
  [
    "Đạo cụ",
    "Phong Thần Chi Thủ",
    "Kim",
    "Hành trang",
    "Hiệu quả: [Thần Khí] Tăng cường phong duệ chi khí dẫn dắt bởi hai tay, giúp Hồn lực bám trên đó trở nên ngưng luyện hơn."
  ],
  [
    "Đạo cụ",
    "Điên Đảo Càn Khôn Tráo",
    "Kim",
    "Hành trang",
    "Hiệu quả: [Thần Khí] Mượn năng lượng sinh mệnh đảo ngược khí cơ bất lợi khi độ kiếp, phần tiêu hao do người sở hữu gánh chịu."
  ],
  [
    "Đạo cụ",
    "Thiên Phần Thần Xử",
    "Kim",
    "Hành trang",
    "Hiệu quả: [Thần Khí] Hội tụ Thiên Hỏa, xua tan mảng lớn khí âm hàn, liên tục thôi động sẽ tiêu hao lượng lớn Thần lực."
  ],
  [
    "Đạo cụ",
    "Thiên Cơ Linh",
    "Kim",
    "Hành trang",
    "Hiệu quả: [Thần Khí] Cảm tri nút không gian, ổn định phép dịch chuyển không gian của nhất mạch Khổng Tước và cảm ứng biến hóa thiên cơ."
  ],
  [
    "Đạo cụ",
    "Thời Không Chi Tháp",
    "Kim",
    "Hành trang",
    "Hiệu quả: [Thần Khí] Dùng đạo tiêu thời không neo giữ một mảnh không gian nhỏ, tạm thời làm chậm dòng chảy thời gian bên trong."
  ],
  [
    "Đạo cụ",
    "Huyền Vũ Thuẫn",
    "Kim",
    "Hành trang",
    "Hiệu quả: [Thần Khí] Song thuộc tính Thủy Thổ chồng thành hộ tráo Huyền Vũ, tầng Thủy triệt tiêu lực, tầng Thổ củng cố nơi đặt chân."
  ],
  [
    "Đạo cụ",
    "Băng Phong Vương Tọa",
    "Kim",
    "Hành trang",
    "Hiệu quả: [Thần Khí] Gom tụ nguyên tố Băng, giúp người tu luyện thuộc tính Băng duy trì lĩnh vực và bảo tồn bản nguyên hệ Băng."
  ],
  [
    "Đạo cụ",
    "Thần Thánh Long Thương",
    "Kim",
    "Hành trang",
    "Hiệu quả: [Thần Khí] Lột xác từ Quang Minh Long Thương, khiến quang minh và sinh mệnh dung hòa, thanh tẩy ô nhiễm và tư dưỡng đồng bạn."
  ],
  [
    "Đạo cụ",
    "La Sát Thần Trang",
    "Kim",
    "Hành trang",
    "Hiệu quả: [Thần Khí] Thu liễm La Sát thần lực tràn ra ngoài vào trong thần trang, giảm bớt oán khí phản phệ."
  ],
  [
    "Đạo cụ",
    "Tu La Thần Trang",
    "Kim",
    "Hành trang",
    "Hiệu quả: [Thần Khí] Tiếp nhận Tu La thần lực, khi duy trì Sát Thần Lĩnh Vực giúp giảm bớt xung kích của sát ý lên tâm thần."
  ],
  [
    "Đạo cụ",
    "Hải Thần Tam Xoa Kích",
    "Thải",
    "Hành trang",
    "Hiệu quả: [Siêu Thần Khí] Còn gọi là Hoàng Kim Tam Xoa Kích. Điều động lực lượng hải vực, dùng Vô Định Phong Ba tạm thời giam cầm mục tiêu."
  ],
  [
    "Đạo cụ",
    "Tu La Thần Kiếm",
    "Thải",
    "Hành trang",
    "Hiệu quả: [Siêu Thần Khí] Còn gọi là Tu La Kiếm, Tu La Ma Kiếm, Tu La Huyết Kiếm. Dẫn động Tu La Thẩm Phán, chém đứt trói buộc do tà niệm hình thành."
  ],
  [
    "Đạo cụ",
    "Thiện Lương Chi Tâm",
    "Thải",
    "Hành trang",
    "Hiệu quả: [Siêu Thần Khí] Đánh thức thiện ý bị tà niệm che lấp, giúp đồng bạn khôi phục thanh minh giữa sự xâm thực tinh thần."
  ],
  [
    "Đạo cụ",
    "Thẩm Phán Thiên Bình",
    "Thải",
    "Hành trang",
    "Hiệu quả: [Siêu Thần Khí] Cân đo thần lực của hai phe đối lập, tạm thời áp chế gia tăng ngoại lai phá vỡ cân bằng."
  ],
  [
    "Đạo cụ",
    "Sinh Mệnh Cổ Thụ",
    "Thải",
    "Hành trang",
    "Hiệu quả: [Siêu Thần Khí] Triển khai Sinh Mệnh Lĩnh Vực, liên tục bổ sung sinh mệnh bản nguyên đã tiêu hao cho đồng bạn trong phạm vi."
  ],
  [
    "Đạo cụ",
    "Hủy Diệt Quyền Trượng",
    "Thải",
    "Hành trang",
    "Hiệu quả: [Siêu Thần Khí] Dẫn động Hủy Diệt bản nguyên, khiến kết giới năng lượng dị chất đang liên tục tái sinh từng tầng tan rã."
  ],
  [
    "Đạo cụ",
    "Thiên Thánh Liệt Uyên Kích",
    "Thải",
    "Hành trang",
    "Hiệu quả: [Siêu Thần Khí] Dùng Thâm Uyên chi lực xuyên thủng phòng ngự năng lượng, mở ra vết nứt tạm thời trên bích lũy không gian."
  ],
  [
    "Đạo cụ",
    "Hải Thần Thần Trang",
    "Thải",
    "Hành trang",
    "Hiệu quả: [Siêu Thần Khí] Dùng Hải Thần Bát Dực sau khi tiến giai triển khai thần trang hoàn chỉnh, gia tăng khả năng phi hành, phòng hộ và hấp thu năng lượng trong thủy vực."
  ],
  [
    "Đạo cụ",
    "Long Thần Chi Tâm",
    "Thải",
    "Hành trang",
    "Hiệu quả: [Siêu Thần Khí] Còn gọi là Long Thần Hạch Tâm. Điều hòa bản nguyên hai hệ Long tộc Kim Ngân, làm dịu xung khắc huyết mạch."
  ],
  [
    "Đạo cụ",
    "Thăng Long Trụ",
    "Thải",
    "Hành trang",
    "Hiệu quả: [Siêu Thần Khí] Định trụ Long Hồn, ổn định tâm thần Long tộc, đồng thời dùng Long lực cộng hưởng hiển lộ tiềm năng huyết mạch."
  ],
  [
    "Đạo cụ",
    "Long Thần Thương",
    "Thải",
    "Hành trang",
    "Hiệu quả: [Siêu Thần Khí] Ngưng tụ Cửu Thải Long Lực sau khi Hoàng Kim Long Thương và Thăng Long Trụ dung hợp, khiến hai loại lực lượng Sáng Sinh và Phá Diệt luân chuyển vận hành."
  ],
  [
    "Đạo cụ",
    "Thâm Hồng Nguyệt Nhận",
    "Thải",
    "Hành trang",
    "Hiệu quả: [Siêu Thần Khí] Ngưng tụ lực thôn phệ của Thâm Hồng Chi Vực thành nguyệt ảnh hình vòng cung, chặt đứt dòng năng lượng hồi lưu của lĩnh vực địch."
  ],
  [
    "Đạo cụ",
    "Thâm Hồng Quyền Trượng",
    "Thải",
    "Hành trang",
    "Hiệu quả: [Siêu Thần Khí] Điều phối năng lượng Thâm Hồng, phân phối lại lực lượng đã hấp thu trong lĩnh vực."
  ],
  [
    "Hồn linh",
    "Phong Linh Lộc · Hồn Linh",
    "Vàng",
    "Năng lực thiên phú",
    "Hiệu quả: Nhận biết hướng gió sơn cốc. Hấp thu tất thành, cả hai chế độ ý chí đều giữ lại năng lực."
  ],
  [
    "Hồn linh",
    "Thủy Tiễn Ngư · Hồn Linh",
    "Vàng",
    "Năng lực thiên phú",
    "Hiệu quả: Tìm kiếm cửa thoát dòng chảy ngược. Hấp thu tất thành, cả hai chế độ ý chí đều giữ lại năng lực."
  ],
  [
    "Hồn linh",
    "Hồng Vĩ Tước · Hồn Linh",
    "Vàng",
    "Năng lực thiên phú",
    "Hiệu quả: Ghi nhớ địa tiêu dọc đường. Hấp thu tất thành, cả hai chế độ ý chí đều giữ lại năng lực."
  ],
  [
    "Hồn linh",
    "Thanh Miên Dương · Hồn Linh",
    "Vàng",
    "Năng lực thiên phú",
    "Hiệu quả: Duy trì nhiệt độ doanh địa. Hấp thu tất thành, cả hai chế độ ý chí đều giữ lại năng lực."
  ],
  [
    "Hồn linh",
    "Sa Giáp Tích · Hồn Linh",
    "Vàng",
    "Năng lực thiên phú",
    "Hiệu quả: Tìm kiếm nguồn nước dưới cát. Hấp thu tất thành, cả hai chế độ ý chí đều giữ lại năng lực."
  ],
  [
    "Hồn linh",
    "Bạch Ngọc Bạng · Hồn Linh",
    "Vàng",
    "Năng lực thiên phú",
    "Hiệu quả: Thanh lọc một vùng nước đục nhỏ. Hấp thu tất thành, cả hai chế độ ý chí đều giữ lại năng lực."
  ],
  [
    "Hồn linh",
    "Khiêu Nham Linh Dương · Hồn Linh",
    "Vàng",
    "Năng lực thiên phú",
    "Hiệu quả: Phán đoán điểm đáp trên vách núi. Hấp thu tất thành, cả hai chế độ ý chí đều giữ lại năng lực."
  ],
  [
    "Hồn linh",
    "Trường Nhĩ Hồ · Hồn Linh",
    "Vàng",
    "Năng lực thiên phú",
    "Hiệu quả: Phân biệt số người qua tiếng bước chân. Hấp thu tất thành, cả hai chế độ ý chí đều giữ lại năng lực."
  ],
  [
    "Hồn linh",
    "Bàn Căn Dung · Hồn Linh",
    "Vàng",
    "Năng lực thiên phú",
    "Hiệu quả: Tìm kiếm rễ cây dưới lòng đất. Hấp thu tất thành, cả hai chế độ ý chí đều giữ lại năng lực."
  ],
  [
    "Hồn linh",
    "Vân Ban Điệp · Hồn Linh",
    "Vàng",
    "Năng lực thiên phú",
    "Hiệu quả: Phân biệt độ ẩm không khí. Hấp thu tất thành, cả hai chế độ ý chí đều giữ lại năng lực."
  ],
  [
    "Hồn linh",
    "Dạ Đăng Huỳnh · Hồn Linh",
    "Vàng",
    "Năng lực thiên phú",
    "Hiệu quả: Truy tung đồng đội vào ban đêm. Hấp thu tất thành, cả hai chế độ ý chí đều giữ lại năng lực."
  ],
  [
    "Hồn linh",
    "Ngân Tuyến Chu · Hồn Linh",
    "Vàng",
    "Năng lực thiên phú",
    "Hiệu quả: Đan dệt lưới dây ứng cấp. Hấp thu tất thành, cả hai chế độ ý chí đều giữ lại năng lực."
  ],
  [
    "Hồn linh",
    "Hàn Tuyền Oa · Hồn Linh",
    "Vàng",
    "Năng lực thiên phú",
    "Hiệu quả: Tìm kiếm suối lạnh giữa núi. Hấp thu tất thành, cả hai chế độ ý chí đều giữ lại năng lực."
  ],
  [
    "Hồn linh",
    "Mật Lộ Phong · Hồn Linh",
    "Vàng",
    "Năng lực thiên phú",
    "Hiệu quả: Phân biệt mùa hoa nở. Hấp thu tất thành, cả hai chế độ ý chí đều giữ lại năng lực."
  ],
  [
    "Hồn linh",
    "Thanh Vũ Nhạn · Hồn Linh",
    "Vàng",
    "Năng lực thiên phú",
    "Hiệu quả: Dự báo sự dịch chuyển của các mùa. Hấp thu tất thành, cả hai chế độ ý chí đều giữ lại năng lực."
  ],
  [
    "Hồn linh",
    "Kim Bối Lý · Hồn Linh",
    "Vàng",
    "Năng lực thiên phú",
    "Hiệu quả: Phân biệt độ nông sâu của lòng sông. Hấp thu tất thành, cả hai chế độ ý chí đều giữ lại năng lực."
  ],
  [
    "Hồn linh",
    "Khế Hợp Hồn Linh",
    "Vàng",
    "Năng lực thiên phú",
    "Hiệu quả: Bù đắp điểm mù cảm tri cho túc chủ, đồng thời điều chỉnh phương thức cảm ứng theo thuộc tính Võ Hồn. Hấp thu tất thành, cả hai chế độ ý chí đều giữ lại năng lực."
  ],
  [
    "Hồn linh",
    "Lam Ngân Thảo · Hồn Linh",
    "Vàng",
    "Năng lực thiên phú",
    "Hiệu quả: Ghi nhớ khí tức của thực vật dọc đường. Hấp thu tất thành, cả hai chế độ ý chí đều giữ lại năng lực."
  ],
  [
    "Hồn linh",
    "Băng Tằm · Hồn Linh",
    "Vàng",
    "Năng lực thiên phú",
    "Hiệu quả: Hỗ trợ sắp xếp mảnh vỡ mộng cảnh, không kế thừa ký ức cá thể. Hấp thu tất thành, cả hai chế độ ý chí đều giữ lại năng lực."
  ],
  [
    "Hồn linh",
    "Băng Bích Hạt · Hồn Linh",
    "Vàng",
    "Năng lực thiên phú",
    "Hiệu quả: Trông nom việc tu luyện thuộc tính băng hàn. Hấp thu tất thành, cả hai chế độ ý chí đều giữ lại năng lực."
  ],
  [
    "Hồn linh",
    "Bát Giác Huyền Băng Thảo · Hồn Linh",
    "Vàng",
    "Năng lực thiên phú",
    "Hiệu quả: Duy trì vườn dược thảo nhiệt độ thấp. Hấp thu tất thành, cả hai chế độ ý chí đều giữ lại năng lực."
  ],
  [
    "Hồn linh",
    "Liệt Hỏa Hạnh Kiều Sơ · Hồn Linh",
    "Vàng",
    "Năng lực thiên phú",
    "Hiệu quả: Điều tiết hỏa hầu luyện dược. Hấp thu tất thành, cả hai chế độ ý chí đều giữ lại năng lực."
  ],
  [
    "Hồn linh",
    "U Hương Khỉ La · Hồn Linh",
    "Vàng",
    "Năng lực thiên phú",
    "Hiệu quả: Dẫn đường né tránh thực vật có độc. Hấp thu tất thành, cả hai chế độ ý chí đều giữ lại năng lực."
  ],
  [
    "Hồn linh",
    "Địa Long Kim Qua · Hồn Linh",
    "Vàng",
    "Năng lực thiên phú",
    "Hiệu quả: Cảm tri thủy mạch dưới lòng đất. Hấp thu tất thành, cả hai chế độ ý chí đều giữ lại năng lực."
  ],
  [
    "Hồn linh",
    "Bích Vũ Tước · Hồn Linh",
    "Vàng",
    "Năng lực thiên phú",
    "Hiệu quả: Quan sát dấu hiệu sinh mệnh lực suy yếu. Hấp thu tất thành, cả hai chế độ ý chí đều giữ lại năng lực."
  ],
  [
    "Hồn linh",
    "Nhu Cốt Thỏ · Hồn Linh",
    "Vàng",
    "Năng lực thiên phú",
    "Hiệu quả: Thám sát thông đạo chật hẹp. Hấp thu tất thành, cả hai chế độ ý chí đều giữ lại năng lực."
  ],
  [
    "Hồn linh",
    "U Minh Linh Miêu · Hồn Linh",
    "Vàng",
    "Năng lực thiên phú",
    "Hiệu quả: Tìm đường vào ban đêm. Hấp thu tất thành, cả hai chế độ ý chí đều giữ lại năng lực."
  ],
  [
    "Hồn linh",
    "Thiểm Điện Chuẩn · Hồn Linh",
    "Vàng",
    "Năng lực thiên phú",
    "Hiệu quả: Truyền phương hướng từ trên không về. Hấp thu tất thành, cả hai chế độ ý chí đều giữ lại năng lực."
  ],
  [
    "Hồn linh",
    "Phong Linh Điểu · Hồn Linh",
    "Vàng",
    "Năng lực thiên phú",
    "Hiệu quả: Học khẩu âm của các vùng miền khác nhau. Hấp thu tất thành, cả hai chế độ ý chí đều giữ lại năng lực."
  ],
  [
    "Hồn linh",
    "Tầm Bảo Thử · Hồn Linh",
    "Vàng",
    "Năng lực thiên phú",
    "Hiệu quả: Tìm kiếm đồ vật nhỏ bị đánh rơi. Hấp thu tất thành, cả hai chế độ ý chí đều giữ lại năng lực."
  ],
  [
    "Hồn linh",
    "Kính Ảnh Thú · Hồn Linh",
    "Vàng",
    "Năng lực thiên phú",
    "Hiệu quả: Bồi luyện động tác thân pháp. Hấp thu tất thành, cả hai chế độ ý chí đều giữ lại năng lực."
  ],
  [
    "Hồn linh",
    "Mộng Yểm Thú · Hồn Linh",
    "Vàng",
    "Năng lực thiên phú",
    "Hiệu quả: Phân biệt cảnh tượng lặp đi lặp lại trong mộng cảnh. Hấp thu tất thành, cả hai chế độ ý chí đều giữ lại năng lực."
  ],
  [
    "Hồn linh",
    "Ngân Anh Thú · Hồn Linh",
    "Vàng",
    "Năng lực thiên phú",
    "Hiệu quả: Hỗ trợ ghi nhớ trình tự thi triển Hồn Kỹ. Hấp thu tất thành, cả hai chế độ ý chí đều giữ lại năng lực."
  ],
  [
    "Hồn linh",
    "Độc Giác Thú · Hồn Linh",
    "Vàng",
    "Năng lực thiên phú",
    "Hiệu quả: An ủi Hồn Thú bị kinh động. Hấp thu tất thành, cả hai chế độ ý chí đều giữ lại năng lực."
  ],
  [
    "Hồn linh",
    "Thủy Tinh Mao Trùng · Hồn Linh",
    "Vàng",
    "Năng lực thiên phú",
    "Hiệu quả: Cảm ứng năng lượng thuộc tính quang trong khoáng thạch. Hấp thu tất thành, cả hai chế độ ý chí đều giữ lại năng lực."
  ],
  [
    "Hồn linh",
    "Tử Tinh Phong · Hồn Linh",
    "Vàng",
    "Năng lực thiên phú",
    "Hiệu quả: Thụ phấn và thu thập mật hoa. Hấp thu tất thành, cả hai chế độ ý chí đều giữ lại năng lực."
  ],
  [
    "Hồn linh",
    "Địa Huyệt Ma Chu · Hồn Linh",
    "Vàng",
    "Năng lực thiên phú",
    "Hiệu quả: Thám sát ngã rẽ dưới lòng đất. Hấp thu tất thành, cả hai chế độ ý chí đều giữ lại năng lực."
  ],
  [
    "Hồn linh",
    "Bạch Hạc · Hồn Linh",
    "Vàng",
    "Năng lực thiên phú",
    "Hiệu quả: Tìm kiếm vùng đất cao thích hợp để nghỉ ngơi. Hấp thu tất thành, cả hai chế độ ý chí đều giữ lại năng lực."
  ],
  [
    "Hồn linh",
    "Lôi Minh Thú · Hồn Linh",
    "Vàng",
    "Năng lực thiên phú",
    "Hiệu quả: Nhắc nhở biến hóa thời tiết sấm sét mưa bão. Hấp thu tất thành, cả hai chế độ ý chí đều giữ lại năng lực."
  ],
  [
    "Hồn linh",
    "Tật Phong Ma Lang · Hồn Linh",
    "Vàng",
    "Năng lực thiên phú",
    "Hiệu quả: Dẫn đội băng qua rừng rậm. Hấp thu tất thành, cả hai chế độ ý chí đều giữ lại năng lực."
  ],
  [
    "Hồn linh",
    "Hỏa Vân Báo · Hồn Linh",
    "Vàng",
    "Năng lực thiên phú",
    "Hiệu quả: Tìm kiếm điểm tụ nguyên tố hỏa. Hấp thu tất thành, cả hai chế độ ý chí đều giữ lại năng lực."
  ],
  [
    "Hồn linh",
    "Thiết Giáp Tê Ngưu · Hồn Linh",
    "Vàng",
    "Năng lực thiên phú",
    "Hiệu quả: Đánh giá sức chịu tải của mặt đất. Hấp thu tất thành, cả hai chế độ ý chí đều giữ lại năng lực."
  ],
  [
    "Hồn linh",
    "Lôi Văn Hổ · Hồn Linh",
    "Vàng",
    "Năng lực thiên phú",
    "Hiệu quả: Dự phán khu vực sét đánh. Hấp thu tất thành, cả hai chế độ ý chí đều giữ lại năng lực."
  ],
  [
    "Hồn linh",
    "Băng Nguyên Tuyết Lang · Hồn Linh",
    "Vàng",
    "Năng lực thiên phú",
    "Hiệu quả: Truy tung mùi hương trong tuyết. Hấp thu tất thành, cả hai chế độ ý chí đều giữ lại năng lực."
  ],
  [
    "Hồn linh",
    "Thất Thải Mi Lộc · Hồn Linh",
    "Tím",
    "Năng lực thiên phú",
    "Hiệu quả: Chỉ dẫn đội ngũ thoát khỏi sương mù. Hấp thu tất thành, cả hai chế độ ý chí đều giữ lại năng lực."
  ],
  [
    "Hồn linh",
    "Thiên Quân Nghĩ · Hồn Linh",
    "Tím",
    "Năng lực thiên phú",
    "Hiệu quả: Quy hoạch việc vận chuyển nhiều người. Hấp thu tất thành, cả hai chế độ ý chí đều giữ lại năng lực."
  ],
  [
    "Hồn linh",
    "Hỏa Diễm Điểu · Hồn Linh",
    "Tím",
    "Năng lực thiên phú",
    "Hiệu quả: Duy trì mồi lửa. Hấp thu tất thành, cả hai chế độ ý chí đều giữ lại năng lực."
  ],
  [
    "Hồn linh",
    "Kim Ti Ma Viên · Hồn Linh",
    "Tím",
    "Năng lực thiên phú",
    "Hiệu quả: Tìm ra lối tắt trên tán cây. Hấp thu tất thành, cả hai chế độ ý chí đều giữ lại năng lực."
  ],
  [
    "Hồn linh",
    "Nhân Ngư · Hồn Linh",
    "Tím",
    "Năng lực thiên phú",
    "Hiệu quả: Phiên dịch ca dao Thủy tộc. Hấp thu tất thành, cả hai chế độ ý chí đều giữ lại năng lực."
  ],
  [
    "Hồn linh",
    "U Hương Hoa Yêu · Hồn Linh",
    "Tím",
    "Năng lực thiên phú",
    "Hiệu quả: Phân biệt hương khí hỗn hợp. Hấp thu tất thành, cả hai chế độ ý chí đều giữ lại năng lực."
  ],
  [
    "Hồn linh",
    "Cự Nham Quy · Hồn Linh",
    "Tím",
    "Năng lực thiên phú",
    "Hiệu quả: Chống đỡ nơi đặt chân tạm thời. Hấp thu tất thành, cả hai chế độ ý chí đều giữ lại năng lực."
  ],
  [
    "Hồn linh",
    "Lưu Quang Thủy Mẫu · Hồn Linh",
    "Tím",
    "Năng lực thiên phú",
    "Hiệu quả: Quan sát dòng chảy ngầm dưới biển sâu. Hấp thu tất thành, cả hai chế độ ý chí đều giữ lại năng lực."
  ],
  [
    "Hồn linh",
    "Song Đầu Lang · Hồn Linh",
    "Tím",
    "Năng lực thiên phú",
    "Hiệu quả: Đồng thời truy tung hai luồng khí tức. Hấp thu tất thành, cả hai chế độ ý chí đều giữ lại năng lực."
  ],
  [
    "Hồn linh",
    "Bạch Vũ Khổng Tước · Hồn Linh",
    "Tím",
    "Năng lực thiên phú",
    "Hiệu quả: Nhận biết sắc thái ngụy trang. Hấp thu tất thành, cả hai chế độ ý chí đều giữ lại năng lực."
  ],
  [
    "Hồn linh",
    "Phong Ảnh Ưng · Hồn Linh",
    "Tím",
    "Năng lực thiên phú",
    "Hiệu quả: Đánh dấu tuyến đường phi hành. Hấp thu tất thành, cả hai chế độ ý chí đều giữ lại năng lực."
  ],
  [
    "Hồn linh",
    "Hoàng Kim Đại Mạo · Hồn Linh",
    "Tím",
    "Năng lực thiên phú",
    "Hiệu quả: Trông nom đồng bạn đang nghỉ ngơi. Hấp thu tất thành, cả hai chế độ ý chí đều giữ lại năng lực."
  ],
  [
    "Hồn linh",
    "Ma Hồn Đại Bạch Sa · Hồn Linh",
    "Tím",
    "Năng lực thiên phú",
    "Hiệu quả: Quy hoạch hải tuyến gần bờ. Hấp thu tất thành, cả hai chế độ ý chí đều giữ lại năng lực."
  ],
  [
    "Hồn linh",
    "Hải Công Chúa Đồng Tộc · Hồn Linh",
    "Tím",
    "Năng lực thiên phú",
    "Hiệu quả: Hỗ trợ các tộc quần khác nhau giao lưu. Hấp thu tất thành, cả hai chế độ ý chí đều giữ lại năng lực."
  ],
  [
    "Hồn linh",
    "Ám Ma Tà Thần Hổ · Hồn Linh",
    "Tím",
    "Năng lực thiên phú",
    "Hiệu quả: Nhận biết sai lệch thời không. Hấp thu tất thành, cả hai chế độ ý chí đều giữ lại năng lực."
  ],
  [
    "Hồn linh",
    "Hắc Văn Quỷ Hổ · Hồn Linh",
    "Tím",
    "Năng lực thiên phú",
    "Hiệu quả: Nhiễu loạn tàn ảnh truy tung. Hấp thu tất thành, cả hai chế độ ý chí đều giữ lại năng lực."
  ],
  [
    "Hồn linh",
    "Lân Giáp Thú · Hồn Linh",
    "Tím",
    "Năng lực thiên phú",
    "Hiệu quả: Chỉ ra chỗ vảy giáp bị hư tổn. Hấp thu tất thành, cả hai chế độ ý chí đều giữ lại năng lực."
  ],
  [
    "Hồn linh",
    "Đại Địa Chi Vương · Hồn Linh",
    "Tím",
    "Năng lực thiên phú",
    "Hiệu quả: Phát giác khoang trống trong địa tầng. Hấp thu tất thành, cả hai chế độ ý chí đều giữ lại năng lực."
  ],
  [
    "Hồn linh",
    "Phấn Hồng Nữ Lang · Hồn Linh",
    "Tím",
    "Năng lực thiên phú",
    "Hiệu quả: Cảnh báo cộng hưởng cảm xúc. Hấp thu tất thành, cả hai chế độ ý chí đều giữ lại năng lực."
  ],
  [
    "Hồn linh",
    "Thị Huyết Cuồng Hóa Chi Ma Hùng · Hồn Linh",
    "Tím",
    "Năng lực thiên phú",
    "Hiệu quả: Giám sát sự thấu chi thể lực. Hấp thu tất thành, cả hai chế độ ý chí đều giữ lại năng lực."
  ],
  [
    "Hồn linh",
    "Vạn Niên Yêu Nhãn Ma Thụ · Hồn Linh",
    "Tím",
    "Năng lực thiên phú",
    "Hiệu quả: Mượn quần thể cây cối để truyền tin. Hấp thu tất thành, cả hai chế độ ý chí đều giữ lại năng lực."
  ],
  [
    "Hồn linh",
    "Tử Dực Chu Hoàng · Hồn Linh",
    "Tím",
    "Năng lực thiên phú",
    "Hiệu quả: Trinh sát hẻm núi hiểm trở. Hấp thu tất thành, cả hai chế độ ý chí đều giữ lại năng lực."
  ],
  [
    "Hồn linh",
    "Kim Ngạc · Hồn Linh",
    "Tím",
    "Năng lực thiên phú",
    "Hiệu quả: Tiếp sức hộ tống cả đường thủy lẫn đường bộ. Hấp thu tất thành, cả hai chế độ ý chí đều giữ lại năng lực."
  ],
  [
    "Hồn linh",
    "Hải Ma Quỷ Ngư · Hồn Linh",
    "Tím",
    "Năng lực thiên phú",
    "Hiệu quả: Phác họa đường nét đáy biển. Hấp thu tất thành, cả hai chế độ ý chí đều giữ lại năng lực."
  ],
  [
    "Hồn linh",
    "Ám Ảnh Ma Báo · Hồn Linh",
    "Tím",
    "Năng lực thiên phú",
    "Hiệu quả: Tái hiện chuyển động của bóng tối. Hấp thu tất thành, cả hai chế độ ý chí đều giữ lại năng lực."
  ],
  [
    "Hồn linh",
    "Long Tu Đằng · Hồn Linh",
    "Tím",
    "Năng lực thiên phú",
    "Hiệu quả: Cố định điểm tựa để leo trèo. Hấp thu tất thành, cả hai chế độ ý chí đều giữ lại năng lực."
  ],
  [
    "Hồn linh",
    "Kim Đại Mạo · Hồn Linh",
    "Tím",
    "Năng lực thiên phú",
    "Hiệu quả: Điều phối phòng hộ cho nhiều người. Hấp thu tất thành, cả hai chế độ ý chí đều giữ lại năng lực."
  ],
  [
    "Hồn linh",
    "Ngân Nguyệt Lang · Hồn Linh",
    "Tím",
    "Năng lực thiên phú",
    "Hiệu quả: Cảm tri nồng độ nguyên tố. Hấp thu tất thành, cả hai chế độ ý chí đều giữ lại năng lực."
  ],
  [
    "Hồn linh",
    "Ma Tích Long · Hồn Linh",
    "Tím",
    "Năng lực thiên phú",
    "Hiệu quả: Nhận biết cửa ra của hang động. Hấp thu tất thành, cả hai chế độ ý chí đều giữ lại năng lực."
  ],
  [
    "Hồn linh",
    "Cực Bắc Băng Hùng · Hồn Linh",
    "Tím",
    "Năng lực thiên phú",
    "Hiệu quả: Quy hoạch doanh địa cực hàn. Hấp thu tất thành, cả hai chế độ ý chí đều giữ lại năng lực."
  ],
  [
    "Hồn linh",
    "Tuyết Nữ Đồng Tộc · Hồn Linh",
    "Tím",
    "Năng lực thiên phú",
    "Hiệu quả: Nhận biết điềm báo bão tuyết. Hấp thu tất thành, cả hai chế độ ý chí đều giữ lại năng lực."
  ],
  [
    "Hồn linh",
    "Phỉ Thúy Thiên Nga · Hồn Linh",
    "Tím",
    "Năng lực thiên phú",
    "Hiệu quả: Hỗ trợ người bị thương điều dưỡng. Hấp thu tất thành, cả hai chế độ ý chí đều giữ lại năng lực."
  ],
  [
    "Hồn linh",
    "Tam Nhãn Kim Nghê Đồng Tộc · Hồn Linh",
    "Đỏ",
    "Năng lực thiên phú",
    "Hiệu quả: Cảm nhận biến hóa cơ duyên, không sao chép mệnh cách duy nhất. Hấp thu tất thành, cả hai chế độ ý chí đều giữ lại năng lực."
  ],
  [
    "Hồn linh",
    "Thiên Thanh Ngưu Mãng Đồng Tộc · Hồn Linh",
    "Đỏ",
    "Năng lực thiên phú",
    "Hiệu quả: Phân biệt độ nông sâu của nước hồ. Hấp thu tất thành, cả hai chế độ ý chí đều giữ lại năng lực."
  ],
  [
    "Hồn linh",
    "Ám Kim Khủng Trảo Hùng Đồng Tộc · Hồn Linh",
    "Đỏ",
    "Năng lực thiên phú",
    "Hiệu quả: Đánh giá trọng lượng của vật thể cỡ lớn. Hấp thu tất thành, cả hai chế độ ý chí đều giữ lại năng lực."
  ],
  [
    "Hồn linh",
    "Thập Vạn Niên Lam Ngân Hoàng · Hồn Linh",
    "Đỏ",
    "Năng lực thiên phú",
    "Hiệu quả: Thiết lập mạng lưới sinh mệnh của rừng rậm. Hấp thu tất thành, cả hai chế độ ý chí đều giữ lại năng lực."
  ],
  [
    "Hồn linh",
    "Thập Vạn Niên Nhu Cốt Thỏ · Hồn Linh",
    "Đỏ",
    "Năng lực thiên phú",
    "Hiệu quả: Tiếp ứng đồng bạn đang gặp nguy hiểm tính mạng. Hấp thu tất thành, cả hai chế độ ý chí đều giữ lại năng lực."
  ],
  [
    "Hồn linh",
    "Thập Vạn Niên Thái Thản Cự Viên · Hồn Linh",
    "Đỏ",
    "Năng lực thiên phú",
    "Hiệu quả: Ổn định khu vực trọng lực dị thường. Hấp thu tất thành, cả hai chế độ ý chí đều giữ lại năng lực."
  ],
  [
    "Hồn linh",
    "Thập Vạn Niên Thiên Thanh Ngưu Mãng · Hồn Linh",
    "Đỏ",
    "Năng lực thiên phú",
    "Hiệu quả: Dẫn dắt thủy mạch lôi vũ. Hấp thu tất thành, cả hai chế độ ý chí đều giữ lại năng lực."
  ],
  [
    "Hồn linh",
    "Thập Vạn Niên Tà Ma Hổ Kình Vương · Hồn Linh",
    "Đỏ",
    "Năng lực thiên phú",
    "Hiệu quả: Trinh tri biến hóa của thủy vực cỡ lớn. Hấp thu tất thành, cả hai chế độ ý chí đều giữ lại năng lực."
  ],
  [
    "Hồn linh",
    "Thập Vạn Niên Ma Hồn Đại Bạch Sa Vương · Hồn Linh",
    "Đỏ",
    "Năng lực thiên phú",
    "Hiệu quả: Điều phối tuần tra viễn dương. Hấp thu tất thành, cả hai chế độ ý chí đều giữ lại năng lực."
  ],
  [
    "Hồn linh",
    "Xích Diễm Kinh Cức · Hồn Linh",
    "Đỏ",
    "Năng lực thiên phú",
    "Hiệu quả: Thiết lập doanh địa chịu nhiệt. Hấp thu tất thành, cả hai chế độ ý chí đều giữ lại năng lực."
  ],
  [
    "Hồn linh",
    "Kim Cương Phí Phí · Hồn Linh",
    "Đỏ",
    "Năng lực thiên phú",
    "Hiệu quả: Chống đỡ không gian sụp đổ. Hấp thu tất thành, cả hai chế độ ý chí đều giữ lại năng lực."
  ],
  [
    "Hồn linh",
    "Huyễn Cảnh Trí Tuệ Đầu Kình · Hồn Linh",
    "Đỏ",
    "Năng lực thiên phú",
    "Hiệu quả: Phân biệt mộng cảnh của nhiều người. Hấp thu tất thành, cả hai chế độ ý chí đều giữ lại năng lực."
  ],
  [
    "Hồn linh",
    "Lôi Minh Diêm Ngục Đằng · Hồn Linh",
    "Đỏ",
    "Năng lực thiên phú",
    "Hiệu quả: Hội tụ hoàn cảnh tu luyện hệ lôi. Hấp thu tất thành, cả hai chế độ ý chí đều giữ lại năng lực."
  ],
  [
    "Hồn linh",
    "Bát Giác Huyền Băng Thảo Chân Thân · Hồn Linh",
    "Đỏ",
    "Năng lực thiên phú",
    "Hiệu quả: Hỗ trợ khôi phục Hồn Lực cực băng. Hấp thu tất thành, cả hai chế độ ý chí đều giữ lại năng lực."
  ],
  [
    "Hồn linh",
    "Liệt Hỏa Hạnh Kiều Sơ Chân Thân · Hồn Linh",
    "Đỏ",
    "Năng lực thiên phú",
    "Hiệu quả: Điều tiết cường độ tu luyện hệ hỏa. Hấp thu tất thành, cả hai chế độ ý chí đều giữ lại năng lực."
  ],
  [
    "Hồn linh",
    "Khỉ La Uất Kim Hương Chân Thân · Hồn Linh",
    "Đỏ",
    "Năng lực thiên phú",
    "Hiệu quả: Nâng cao sự điều hòa Hồn Lực của đội ngũ. Hấp thu tất thành, cả hai chế độ ý chí đều giữ lại năng lực."
  ],
  [
    "Hồn linh",
    "Tinh Quan Độc Giác Thú · Hồn Linh",
    "Đỏ",
    "Năng lực thiên phú",
    "Hiệu quả: Kết nối tinh quang định vị đồng đội. Hấp thu tất thành, cả hai chế độ ý chí đều giữ lại năng lực."
  ],
  [
    "Hồn linh",
    "Thiên Long Mã · Hồn Linh",
    "Đỏ",
    "Năng lực thiên phú",
    "Hiệu quả: Dẫn đường bôn tập trên không trung. Hấp thu tất thành, cả hai chế độ ý chí đều giữ lại năng lực."
  ],
  [
    "Hồn linh",
    "Bích Lân Xà Hoàng · Hồn Linh",
    "Đỏ",
    "Năng lực thiên phú",
    "Hiệu quả: Phân biệt hướng chảy của độc vụ. Hấp thu tất thành, cả hai chế độ ý chí đều giữ lại năng lực."
  ],
  [
    "Hồn linh",
    "Hùng Quân · Hồn Linh",
    "Đỏ",
    "Năng lực thiên phú",
    "Hiệu quả: Hỗ trợ khống chế lực lượng cực hạn. Hấp thu tất thành, cả hai chế độ ý chí đều giữ lại năng lực."
  ],
  [
    "Hồn linh",
    "Bích Cơ · Hồn Linh",
    "Đỏ",
    "Năng lực thiên phú",
    "Hiệu quả: Duy trì Sinh Mệnh Lĩnh Vực. Hấp thu tất thành, cả hai chế độ ý chí đều giữ lại năng lực."
  ],
  [
    "Hồn linh",
    "Vạn Yêu Vương · Hồn Linh",
    "Đỏ",
    "Năng lực thiên phú",
    "Hiệu quả: Đánh thức ký ức tàn lưu của cổ thụ. Hấp thu tất thành, cả hai chế độ ý chí đều giữ lại năng lực."
  ],
  [
    "Hồn linh",
    "Xích Vương · Hồn Linh",
    "Kim",
    "Năng lực thiên phú",
    "Hiệu quả: Chia sẻ cảnh giới cho ba vị đồng bạn. Hấp thu tất thành, cả hai chế độ ý chí đều giữ lại năng lực."
  ],
  [
    "Hồn linh",
    "Tử Cơ · Hồn Linh",
    "Kim",
    "Năng lực thiên phú",
    "Hiệu quả: Dẫn dắt thủy mạch Thâm Uyên. Hấp thu tất thành, cả hai chế độ ý chí đều giữ lại năng lực."
  ],
  [
    "Hồn linh",
    "Yêu Linh · Hồn Linh",
    "Kim",
    "Năng lực thiên phú",
    "Hiệu quả: Cảm ứng dư âm tinh thần du ly. Hấp thu tất thành, cả hai chế độ ý chí đều giữ lại năng lực."
  ],
  [
    "Hồn linh",
    "Băng Hùng Vương Tiểu Bạch · Hồn Linh",
    "Kim",
    "Năng lực thiên phú",
    "Hiệu quả: Điều phối tu luyện hiệp đồng hệ băng. Hấp thu tất thành, cả hai chế độ ý chí đều giữ lại năng lực."
  ],
  [
    "Hồn linh",
    "Hải Công Chúa Chi Vương · Hồn Linh",
    "Kim",
    "Năng lực thiên phú",
    "Hiệu quả: Ổn định dao động tinh thần tập thể. Hấp thu tất thành, cả hai chế độ ý chí đều giữ lại năng lực."
  ],
  [
    "Hồn linh",
    "Băng Đế · Băng Bích Đế Hoàng Hạt · Hồn Linh",
    "Kim",
    "Năng lực thiên phú",
    "Hiệu quả: Dùng Cực Trí Chi Băng ngưng tụ băng giáp hộ thể, giảm bớt tiêu hao Hồn Lực trong môi trường cực hàn. Hấp thu tất thành, cả hai chế độ ý chí đều giữ lại năng lực."
  ],
  [
    "Hồn linh",
    "Tuyết Đế · Băng Thiên Tuyết Nữ · Hồn Linh",
    "Kim",
    "Năng lực thiên phú",
    "Hiệu quả: Triển khai lĩnh vực cảm tri băng tuyết, mượn gió tuyết định vị đồng bạn và duy trì cộng hưởng hệ băng. Hấp thu tất thành, cả hai chế độ ý chí đều giữ lại năng lực."
  ],
  [
    "Hồn linh",
    "Ám Kim Tam Đầu Biên Bức Vương · Hồn Linh",
    "Kim",
    "Năng lực thiên phú",
    "Hiệu quả: Xây dựng bản đồ trường âm thanh trong hang động. Hấp thu tất thành, cả hai chế độ ý chí đều giữ lại năng lực."
  ],
  [
    "Hồn linh",
    "Hoàng Kim Long · Hồn Linh",
    "Kim",
    "Năng lực thiên phú",
    "Hiệu quả: Điều tiết cộng hưởng huyết mạch loài rồng. Hấp thụ tất thành, cả hai chế độ ý chí đều giữ lại năng lực."
  ],
  [
    "Hồn linh",
    "Ngân Long · Hồn Linh",
    "Kim",
    "Năng lực thiên phú",
    "Hiệu quả: Điều độ đa hệ nguyên tố. Hấp thụ tất thành, cả hai chế độ ý chí đều giữ lại năng lực."
  ],
  [
    "Hồn linh",
    "Thời Gian Chi Long · Hồn Linh",
    "Kim",
    "Năng lực thiên phú",
    "Hiệu quả: Tái hiện lại một nhánh thời gian đã phát sinh. Hấp thụ tất thành, cả hai chế độ ý chí đều giữ lại năng lực."
  ],
  [
    "Hồn linh",
    "Không Gian Chi Long · Hồn Linh",
    "Kim",
    "Năng lực thiên phú",
    "Hiệu quả: Duy trì tọa độ vị diện đã biết. Hấp thụ tất thành, cả hai chế độ ý chí đều giữ lại năng lực."
  ],
  [
    "Hồn linh",
    "Cửu Thải Thần Lộc · Hồn Linh",
    "Kim",
    "Năng lực thiên phú",
    "Hiệu quả: Điều phối hiệu ứng tăng ích các thuộc tính khác nhau của đội ngũ. Hấp thụ tất thành, cả hai chế độ ý chí đều giữ lại năng lực."
  ],
  [
    "Hồn linh",
    "Tinh Hải Cự Côn · Hồn Linh",
    "Kim",
    "Năng lực thiên phú",
    "Hiệu quả: Chỉ dẫn thông đạo xuyên giới hiện có. Hấp thụ tất thành, cả hai chế độ ý chí đều giữ lại năng lực."
  ],
  [
    "Hồn linh",
    "Tà Nhãn Bạo Quân Chúa Tể · Hồn Linh",
    "Thải",
    "Năng lực thiên phú",
    "Hiệu quả: Phân biệt độ lệch thời gian của huyễn tượng tinh thần, nhận diện các mảnh ký ức giả tạo áp đặt lên cảm tri. Hấp thụ tất thành, cả hai chế độ ý chí đều giữ lại năng lực."
  ],
  [
    "Hồn linh",
    "Thiên Mộng Băng Tằm · Hồn Linh",
    "Thải",
    "Năng lực thiên phú",
    "Hiệu quả: Đồng thời duy trì nhiều luồng dò xét tinh thần, chia sẻ một bức bản đồ cảm tri thời gian thực cho đồng bạn. Hấp thụ tất thành, cả hai chế độ ý chí đều giữ lại năng lực."
  ],
  [
    "Hồn linh",
    "Thâm Hải Ma Kình Vương · Hồn Linh",
    "Thải",
    "Năng lực thiên phú",
    "Hiệu quả: Dẫn dắt thủy triều hồn lực hải vực, tích trữ và từ từ bổ sung lại hồn lực đã tiêu hao. Hấp thụ tất thành, cả hai chế độ ý chí đều giữ lại năng lực."
  ],
  [
    "Hồn linh",
    "Thú Thần Đế Thiên · Hồn Linh",
    "Thải",
    "Năng lực thiên phú",
    "Hiệu quả: Cảm tri khe nứt không gian, ổn định ngắn hạn hình chiếu xuyên vị diện hiện có. Hấp thụ tất thành, cả hai chế độ ý chí đều giữ lại năng lực."
  ],
  [
    "Hồn linh",
    "Tam Nhãn Kim Nghê · Đế Hoàng Thụy Thú · Hồn Linh",
    "Thải",
    "Năng lực thiên phú",
    "Hiệu quả: Dự cảm nơi khí vận trọng đại giao hội. Hấp thụ tất thành, cả hai chế độ ý chí đều giữ lại năng lực."
  ],
  [
    "Hồn linh",
    "Băng Thiên Tuyết Nữ và Băng Bích Đế Hoàng Hạt · Hồn Linh",
    "Thải",
    "Năng lực thiên phú",
    "Hiệu quả: Điều phối song bản nguyên Cực Hàn. Hấp thụ tất thành, cả hai chế độ ý chí đều giữ lại năng lực."
  ],
  [
    "Hồn linh",
    "Long Thần Huyết Mạch Tàn Hưởng · Hồn Linh",
    "Thải",
    "Năng lực thiên phú",
    "Hiệu quả: Điều phối các bản nguyên loài rồng xung đột, giúp nhiều loại nguyên tố cùng tồn tại trong thời gian ngắn. Hấp thụ tất thành, cả hai chế độ ý chí đều giữ lại năng lực."
  ],
  [
    "Hồn cốt",
    "Phong Linh Lộc · Hữu Thối Cốt",
    "Vàng",
    "Hồn cốt",
    "Hiệu quả: Thuận phong gia tốc, đồng thời nhận được Tức Thời Gia Tốc. Chỉ có thể dung hợp vào vị trí trống tương ứng, nếu không sẽ phong tồn."
  ],
  [
    "Hồn cốt",
    "Thủy Tiễn Ngư · Tả Thối Cốt",
    "Vàng",
    "Hồn cốt",
    "Hiệu quả: Lướt đoạn ngắn dưới nước, đồng thời nhận được Di Động Cân Bằng. Chỉ có thể dung hợp vào vị trí trống tương ứng, nếu không sẽ phong tồn."
  ],
  [
    "Hồn cốt",
    "Hồng Vĩ Tước · Ngoại Phụ Hồn Cốt",
    "Vàng",
    "Hồn cốt",
    "Hiệu quả: Vũ quang đánh dấu đường đi, đồng thời nhận được Ngoại Phụ Hình Thái. Chỉ có thể dung hợp vào vị trí trống tương ứng, nếu không sẽ phong tồn."
  ],
  [
    "Hồn cốt",
    "Thanh Miên Dương · Tả Thối Cốt",
    "Vàng",
    "Hồn cốt",
    "Hiệu quả: Nhung mao giảm chấn, đồng thời nhận được Di Động Cân Bằng. Chỉ có thể dung hợp vào vị trí trống tương ứng, nếu không sẽ phong tồn."
  ],
  [
    "Hồn cốt",
    "Sa Giáp Tích · Hữu Thối Cốt",
    "Vàng",
    "Hồn cốt",
    "Hiệu quả: Ẩn bước trên cát, đồng thời nhận được Tức Thời Gia Tốc. Chỉ có thể dung hợp vào vị trí trống tương ứng, nếu không sẽ phong tồn."
  ],
  [
    "Hồn cốt",
    "Bạch Ngọc Bạng · Ngoại Phụ Hồn Cốt",
    "Vàng",
    "Hồn cốt",
    "Hiệu quả: Châu quang hộ mục, đồng thời nhận được Ngoại Phụ Hình Thái. Chỉ có thể dung hợp vào vị trí trống tương ứng, nếu không sẽ phong tồn."
  ],
  [
    "Hồn cốt",
    "Khiêu Nham Linh Dương · Đầu Cốt",
    "Vàng",
    "Hồn cốt",
    "Hiệu quả: Liên tục đạp đá, đồng thời nhận được Tinh Thần Dự Phán. Chỉ có thể dung hợp vào vị trí trống tương ứng, nếu không sẽ phong tồn."
  ],
  [
    "Hồn cốt",
    "Trường Nhĩ Hồ · Khu Cán Cốt",
    "Vàng",
    "Hồn cốt",
    "Hiệu quả: Nghe vang từ xa, đồng thời nhận được Thể Phách Cường Hóa. Chỉ có thể dung hợp vào vị trí trống tương ứng, nếu không sẽ phong tồn."
  ],
  [
    "Hồn cốt",
    "Bàn Căn Dung · Tả Tí Cốt",
    "Vàng",
    "Hồn cốt",
    "Hiệu quả: Rễ cây giữ đất, đồng thời nhận được Tinh Tế Khống Chế. Chỉ có thể dung hợp vào vị trí trống tương ứng, nếu không sẽ phong tồn."
  ],
  [
    "Hồn cốt",
    "Vân Ban Điệp · Hữu Tí Cốt",
    "Vàng",
    "Hồn cốt",
    "Hiệu quả: Chiết quang che bóng, đồng thời nhận được Lực Lượng Tăng Phúc. Chỉ có thể dung hợp vào vị trí trống tương ứng, nếu không sẽ phong tồn."
  ],
  [
    "Hồn cốt",
    "Dạ Đăng Huỳnh · Tả Thối Cốt",
    "Vàng",
    "Hồn cốt",
    "Hiệu quả: Quần quang chỉ lối, đồng thời nhận được Di Động Cân Bằng. Chỉ có thể dung hợp vào vị trí trống tương ứng, nếu không sẽ phong tồn."
  ],
  [
    "Hồn cốt",
    "Ngân Tuyến Chu · Hữu Thối Cốt",
    "Vàng",
    "Hồn cốt",
    "Hiệu quả: Tơ nhện truyền chấn động, đồng thời nhận được Tức Thời Gia Tốc. Chỉ có thể dung hợp vào vị trí trống tương ứng, nếu không sẽ phong tồn."
  ],
  [
    "Hồn cốt",
    "Hàn Tuyền Oa · Ngoại Phụ Hồn Cốt",
    "Vàng",
    "Hồn cốt",
    "Hiệu quả: Hô hấp trong nước băng, đồng thời nhận được Ngoại Phụ Hình Thái. Chỉ có thể dung hợp vào vị trí trống tương ứng, nếu không sẽ phong tồn."
  ],
  [
    "Hồn cốt",
    "Mật Lộ Phong · Đầu Cốt",
    "Vàng",
    "Hồn cốt",
    "Hiệu quả: Hồi phục một lượng nhỏ thể năng, đồng thời nhận được Tinh Thần Dự Phán. Chỉ có thể dung hợp vào vị trí trống tương ứng, nếu không sẽ phong tồn."
  ],
  [
    "Hồn cốt",
    "Thanh Vũ Nhạn · Khu Cán Cốt",
    "Vàng",
    "Hồn cốt",
    "Hiệu quả: Xếp trận tiết kiệm sức, đồng thời nhận được Thể Phách Cường Hóa. Chỉ có thể dung hợp vào vị trí trống tương ứng, nếu không sẽ phong tồn."
  ],
  [
    "Hồn cốt",
    "Kim Bối Lý · Tả Thối Cốt",
    "Vàng",
    "Hồn cốt",
    "Hiệu quả: Vượt sóng vượt chướng ngại, đồng thời nhận được Di Động Cân Bằng. Chỉ có thể dung hợp vào vị trí trống tương ứng, nếu không sẽ phong tồn."
  ],
  [
    "Hồn cốt",
    "Tật Phong Ma Lang · Tả Thối Cốt",
    "Vàng",
    "Hồn cốt",
    "Hiệu quả: Phong ảnh liên bộ, đồng thời nhận được Di Động Cân Bằng. Chỉ có thể dung hợp vào vị trí trống tương ứng, nếu không sẽ phong tồn."
  ],
  [
    "Hồn cốt",
    "Hỏa Vân Báo · Hữu Thối Cốt",
    "Vàng",
    "Hồn cốt",
    "Hiệu quả: Bộc phát xung kích, đồng thời nhận được Tức Thời Gia Tốc. Chỉ có thể dung hợp vào vị trí trống tương ứng, nếu không sẽ phong tồn."
  ],
  [
    "Hồn cốt",
    "Thiết Giáp Tê Ngưu · Ngoại Phụ Hồn Cốt",
    "Vàng",
    "Hồn cốt",
    "Hiệu quả: Thiết giáp hộ thân, đồng thời nhận được Ngoại Phụ Hình Thái. Chỉ có thể dung hợp vào vị trí trống tương ứng, nếu không sẽ phong tồn."
  ],
  [
    "Hồn cốt",
    "Lôi Văn Hổ · Hữu Thối Cốt",
    "Vàng",
    "Hồn cốt",
    "Hiệu quả: Lôi quang tật hành, đồng thời nhận được Tức Thời Gia Tốc. Chỉ có thể dung hợp vào vị trí trống tương ứng, nếu không sẽ phong tồn."
  ],
  [
    "Hồn cốt",
    "Băng Nguyên Tuyết Lang · Khu Cán Cốt",
    "Vàng",
    "Hồn cốt",
    "Hiệu quả: Lướt trên mặt băng, đồng thời nhận được Thể Phách Cường Hóa. Chỉ có thể dung hợp vào vị trí trống tương ứng, nếu không sẽ phong tồn."
  ],
  [
    "Hồn cốt",
    "Thất Thải Mi Lộc · Tả Tí Cốt",
    "Vàng",
    "Hồn cốt",
    "Hiệu quả: Khúc xạ sương mù bảy màu, đồng thời nhận được Tinh Tế Khống Chế. Chỉ có thể dung hợp vào vị trí trống tương ứng, nếu không sẽ phong tồn."
  ],
  [
    "Hồn cốt",
    "Thiên Quân Nghĩ · Hữu Tí Cốt",
    "Vàng",
    "Hồn cốt",
    "Hiệu quả: Tăng gấp bội sức mang vác, đồng thời nhận được Lực Lượng Tăng Phúc. Chỉ có thể dung hợp vào vị trí trống tương ứng, nếu không sẽ phong tồn."
  ],
  [
    "Hồn cốt",
    "Hỏa Diễm Điểu · Tả Thối Cốt",
    "Vàng",
    "Hồn cốt",
    "Hiệu quả: Luồng khí nóng nâng lên không trung, đồng thời nhận được Di Động Cân Bằng. Chỉ có thể dung hợp vào vị trí trống tương ứng, nếu không sẽ phong tồn."
  ],
  [
    "Hồn cốt",
    "Kim Ti Ma Viên · Tả Thối Cốt",
    "Vàng",
    "Hồn cốt",
    "Hiệu quả: Chuyển hướng trên không, đồng thời nhận được Di Động Cân Bằng. Chỉ có thể dung hợp vào vị trí trống tương ứng, nếu không sẽ phong tồn."
  ],
  [
    "Hồn cốt",
    "Nhân Ngư · Ngoại Phụ Hồn Cốt",
    "Vàng",
    "Hồn cốt",
    "Hiệu quả: Tiếng hát an thần, đồng thời nhận được Ngoại Phụ Hình Thái. Chỉ có thể dung hợp vào vị trí trống tương ứng, nếu không sẽ phong tồn."
  ],
  [
    "Hồn cốt",
    "U Hương Hoa Yêu · Đầu Cốt",
    "Vàng",
    "Hồn cốt",
    "Hiệu quả: Hoa vụ tịnh tâm, đồng thời nhận được Tinh Thần Dự Phán. Chỉ có thể dung hợp vào vị trí trống tương ứng, nếu không sẽ phong tồn."
  ],
  [
    "Hồn cốt",
    "Cự Nham Quy · Khu Cán Cốt",
    "Vàng",
    "Hồn cốt",
    "Hiệu quả: Bình chướng tầng nham, đồng thời nhận được Thể Phách Cường Hóa. Chỉ có thể dung hợp vào vị trí trống tương ứng, nếu không sẽ phong tồn."
  ],
  [
    "Hồn cốt",
    "Lưu Quang Thủy Mẫu · Tả Tí Cốt",
    "Vàng",
    "Hồn cốt",
    "Hiệu quả: Xung ánh sáng chiếu sáng, đồng thời nhận được Tinh Tế Khống Chế. Chỉ có thể dung hợp vào vị trí trống tương ứng, nếu không sẽ phong tồn."
  ],
  [
    "Hồn cốt",
    "Song Đầu Lang · Hữu Tí Cốt",
    "Vàng",
    "Hồn cốt",
    "Hiệu quả: Cảnh giác hai hướng, đồng thời nhận được Lực Lượng Tăng Phúc. Chỉ có thể dung hợp vào vị trí trống tương ứng, nếu không sẽ phong tồn."
  ],
  [
    "Hồn cốt",
    "Bạch Vũ Khổng Tước · Tả Thối Cốt",
    "Vàng",
    "Hồn cốt",
    "Hiệu quả: Bình phong sắc màu tản sáng, đồng thời nhận được Di Động Cân Bằng. Chỉ có thể dung hợp vào vị trí trống tương ứng, nếu không sẽ phong tồn."
  ],
  [
    "Hồn cốt",
    "Phong Ảnh Ưng · Đầu Cốt",
    "Vàng",
    "Hồn cốt",
    "Hiệu quả: Tầm nhìn bao quát từ trên cao, đồng thời nhận được Tinh Thần Dự Phán. Chỉ có thể dung hợp vào vị trí trống tương ứng, nếu không sẽ phong tồn."
  ],
  [
    "Hồn cốt",
    "Hồn Cốt Thích Ứng",
    "Vàng",
    "Hồn cốt",
    "Hiệu quả: Thích ứng ngẫu nhiên vào vị trí trống, tăng hiệu suất truyền dẫn hồn lực tại bộ vị đó. Khi không có vị trí trống thì phong tồn."
  ],
  [
    "Hồn cốt",
    "Băng Tằm Đầu Cốt",
    "Vàng",
    "Hồn cốt",
    "Hiệu quả: Nâng cao sự tập trung ở nhiệt độ thấp. Giới hạn vị trí trống tương ứng, không thể dung hợp thì phong tồn."
  ],
  [
    "Hồn cốt",
    "Ưng Chuẩn Đầu Cốt",
    "Vàng",
    "Hồn cốt",
    "Hiệu quả: Hỗ trợ tu luyện thị lực, không trực tiếp truyền thụ công pháp. Giới hạn vị trí trống tương ứng, không thể dung hợp thì phong tồn."
  ],
  [
    "Hồn cốt",
    "Ngân Anh Thú Đầu Cốt",
    "Vàng",
    "Hồn cốt",
    "Hiệu quả: Tái hiện lại nhịp điệu động tác đã từng thấy. Giới hạn vị trí trống tương ứng, không thể dung hợp thì phong tồn."
  ],
  [
    "Hồn cốt",
    "Tà Nhãn Đầu Cốt",
    "Vàng",
    "Hồn cốt",
    "Hiệu quả: Mở rộng cảm tri hai bên. Giới hạn vị trí trống tương ứng, không thể dung hợp thì phong tồn."
  ],
  [
    "Hồn cốt",
    "Huyễn Hồ Đầu Cốt",
    "Vàng",
    "Hồn cốt",
    "Hiệu quả: Nhận biết chi tiết lặp lại trong huyễn cảnh. Giới hạn vị trí trống tương ứng, không thể dung hợp thì phong tồn."
  ],
  [
    "Hồn cốt",
    "Băng Bích Hạt Khu Cán Cốt",
    "Vàng",
    "Hồn cốt",
    "Hiệu quả: Giảm nhiễu loạn của hàn ý đối với nội tạng. Giới hạn vị trí trống tương ứng, không thể dung hợp thì phong tồn."
  ],
  [
    "Hồn cốt",
    "Hoàng Kim Đại Mạo Khu Cán Cốt",
    "Vàng",
    "Hồn cốt",
    "Hiệu quả: Phân tán xung kích chính diện. Giới hạn vị trí trống tương ứng, không thể dung hợp thì phong tồn."
  ],
  [
    "Hồn cốt",
    "Nhu Cốt Thỏ Tả Tí Cốt",
    "Vàng",
    "Hồn cốt",
    "Hiệu quả: Nâng cao độ linh hoạt khớp tay trái. Giới hạn vị trí trống tương ứng, không thể dung hợp thì phong tồn."
  ],
  [
    "Hồn cốt",
    "Quỷ Đằng Tả Tí Cốt",
    "Vàng",
    "Hồn cốt",
    "Hiệu quả: Tăng cường lực bám nắm khi leo trèo. Giới hạn vị trí trống tương ứng, không thể dung hợp thì phong tồn."
  ],
  [
    "Hồn cốt",
    "Bạch Hạc Tả Tí Cốt",
    "Vàng",
    "Hồn cốt",
    "Hiệu quả: Nâng cao thăng bằng trên không. Giới hạn vị trí trống tương ứng, không thể dung hợp thì phong tồn."
  ],
  [
    "Hồn cốt",
    "Thủy Mẫu Tả Tí Cốt",
    "Vàng",
    "Hồn cốt",
    "Hiệu quả: Mượn tiếp xúc để cảm tri dòng nước. Giới hạn vị trí trống tương ứng, không thể dung hợp thì phong tồn."
  ],
  [
    "Hồn cốt",
    "Kim Cương Hùng Hữu Tí Cốt",
    "Vàng",
    "Hồn cốt",
    "Hiệu quả: Tăng cường khả năng nâng vật nặng của tay phải. Giới hạn vị trí trống tương ứng, không thể dung hợp thì phong tồn."
  ],
  [
    "Hồn cốt",
    "Tinh Linh Hữu Tí Cốt",
    "Vàng",
    "Hồn cốt",
    "Hiệu quả: Nâng cao độ ổn định khi điêu khắc tinh tế. Giới hạn vị trí trống tương ứng, không thể dung hợp thì phong tồn."
  ],
  [
    "Hồn cốt",
    "Lam Ngân Hữu Tí Cốt",
    "Tím",
    "Hồn cốt",
    "Hiệu quả: Cảm nhận sự phân bố rễ thực vật. Giới hạn vị trí trống tương ứng, không thể dung hợp thì phong tồn."
  ],
  [
    "Hồn cốt",
    "Địa Long Hữu Tí Cốt",
    "Tím",
    "Hồn cốt",
    "Hiệu quả: Cảm nhận kết cấu đất đá tại nơi tiếp xúc. Giới hạn vị trí trống tương ứng, không thể dung hợp thì phong tồn."
  ],
  [
    "Hồn cốt",
    "Truy Phong Lang Tả Thối Cốt",
    "Tím",
    "Hồn cốt",
    "Hiệu quả: Nâng cao sức bền khi đi bộ đường dài. Giới hạn vị trí trống tương ứng, không thể dung hợp thì phong tồn."
  ],
  [
    "Hồn cốt",
    "U Minh Linh Miêu Tả Thối Cốt",
    "Tím",
    "Hồn cốt",
    "Hiệu quả: Tiếp đất nhẹ nhàng. Giới hạn vị trí trống tương ứng, không thể dung hợp thì phong tồn."
  ],
  [
    "Hồn cốt",
    "Thiểm Điện Thỏ Tả Thối Cốt",
    "Tím",
    "Hồn cốt",
    "Hiệu quả: Rút ngắn độ khựng khi đổi hướng. Giới hạn vị trí trống tương ứng, không thể dung hợp thì phong tồn."
  ],
  [
    "Hồn cốt",
    "Nham Dương Tả Thối Cốt",
    "Tím",
    "Hồn cốt",
    "Hiệu quả: Thích ứng mặt đất dốc đứng. Giới hạn vị trí trống tương ứng, không thể dung hợp thì phong tồn."
  ],
  [
    "Hồn cốt",
    "Phượng Vĩ Kê Quan Xà Hữu Thối Cốt",
    "Tím",
    "Hồn cốt",
    "Hiệu quả: Thuận phong gia tốc. Giới hạn vị trí trống tương ứng, không thể dung hợp thì phong tồn."
  ],
  [
    "Hồn cốt",
    "Ma Hồn Đại Bạch Sa Hữu Thối Cốt",
    "Tím",
    "Hồn cốt",
    "Hiệu quả: Tăng cường lực đẩy dưới nước. Giới hạn vị trí trống tương ứng, không thể dung hợp thì phong tồn."
  ],
  [
    "Hồn cốt",
    "Tuyết Báo Hữu Thối Cốt",
    "Tím",
    "Hồn cốt",
    "Hiệu quả: Chống trượt ngã trên mặt băng. Giới hạn vị trí trống tương ứng, không thể dung hợp thì phong tồn."
  ],
  [
    "Hồn cốt",
    "Đại Địa Chi Vương Hữu Thối Cốt",
    "Tím",
    "Hồn cốt",
    "Hiệu quả: Ổn định tư thế đứng. Giới hạn vị trí trống tương ứng, không thể dung hợp thì phong tồn."
  ],
  [
    "Hồn cốt",
    "Ngoại Phụ Hồn Cốt · Điệp Dực",
    "Tím",
    "Hồn cốt",
    "Hiệu quả: Lướt bay tầm thấp. Giới hạn vị trí trống tương ứng, không thể dung hợp thì phong tồn."
  ],
  [
    "Hồn cốt",
    "Ngoại Phụ Hồn Cốt · Chu Túc",
    "Tím",
    "Hồn cốt",
    "Hiệu quả: Hỗ trợ bám víu đa điểm. Giới hạn vị trí trống tương ứng, không thể dung hợp thì phong tồn."
  ],
  [
    "Hồn cốt",
    "Ngoại Phụ Hồn Cốt · Ngư Tai",
    "Tím",
    "Hồn cốt",
    "Hiệu quả: Kéo dài thời gian lặn dưới nước. Giới hạn vị trí trống tương ứng, không thể dung hợp thì phong tồn."
  ],
  [
    "Hồn cốt",
    "Ngoại Phụ Hồn Cốt · Linh Tê Giác",
    "Tím",
    "Hồn cốt",
    "Hiệu quả: Cảm ứng đồng bạn lại gần. Giới hạn vị trí trống tương ứng, không thể dung hợp thì phong tồn."
  ],
  [
    "Hồn cốt",
    "Ngoại Phụ Hồn Cốt · Hồ Vĩ",
    "Tím",
    "Hồn cốt",
    "Hiệu quả: Hỗ trợ giữ trọng tâm khi ngoặt gấp. Giới hạn vị trí trống tương ứng, không thể dung hợp thì phong tồn."
  ],
  [
    "Hồn cốt",
    "Ngoại Phụ Hồn Cốt · Long Lân",
    "Tím",
    "Hồn cốt",
    "Hiệu quả: Bao phủ cục bộ vảy hộ thể. Giới hạn vị trí trống tương ứng, không thể dung hợp thì phong tồn."
  ],
  [
    "Hồn cốt",
    "Ám Ma Tà Thần Hổ · Đầu Cốt",
    "Tím",
    "Hồn cốt",
    "Hiệu quả: Tà Thần Thời Không Tàn Ảnh, đồng thời nhận được Tinh Thần Dự Phán. Chỉ có thể dung hợp vào vị trí trống tương ứng, nếu không sẽ phong tồn."
  ],
  [
    "Hồn cốt",
    "Hắc Văn Quỷ Hổ · Khu Cán Cốt",
    "Tím",
    "Hồn cốt",
    "Hiệu quả: Ảnh Phân Thân, đồng thời nhận được Thể Phách Cường Hóa. Chỉ có thể dung hợp vào vị trí trống tương ứng, nếu không sẽ phong tồn."
  ],
  [
    "Hồn cốt",
    "Lân Giáp Thú · Tả Tí Cốt",
    "Tím",
    "Hồn cốt",
    "Hiệu quả: Phân tầng tá lực, đồng thời nhận được Tinh Tế Khống Chế. Chỉ có thể dung hợp vào vị trí trống tương ứng, nếu không sẽ phong tồn."
  ],
  [
    "Hồn cốt",
    "Đại Địa Chi Vương · Hữu Tí Cốt",
    "Tím",
    "Hồn cốt",
    "Hiệu quả: Đại địa chấn cảm, đồng thời nhận được Lực Lượng Tăng Phúc. Chỉ có thể dung hợp vào vị trí trống tương ứng, nếu không sẽ phong tồn."
  ],
  [
    "Hồn cốt",
    "Phấn Hồng Nữ Lang · Tả Thối Cốt",
    "Tím",
    "Hồn cốt",
    "Hiệu quả: Bình chướng tâm tự, đồng thời nhận được Di Động Cân Bằng. Chỉ có thể dung hợp vào vị trí trống tương ứng, nếu không sẽ phong tồn."
  ],
  [
    "Hồn cốt",
    "Thị Huyết Cuồng Hóa Chi Ma Hùng · Hữu Thối Cốt",
    "Tím",
    "Hồn cốt",
    "Hiệu quả: Bộc phát sức bền, đồng thời nhận được Tức Thời Gia Tốc. Chỉ có thể dung hợp vào vị trí trống tương ứng, nếu không sẽ phong tồn."
  ],
  [
    "Hồn cốt",
    "Vạn Năm Yêu Nhãn Ma Thụ · Đầu Cốt",
    "Tím",
    "Hồn cốt",
    "Hiệu quả: Cảm tri Thụ Giới, đồng thời nhận được Tinh Thần Dự Phán. Chỉ có thể dung hợp vào vị trí trống tương ứng, nếu không sẽ phong tồn."
  ],
  [
    "Hồn cốt",
    "Tử Dực Chu Hoàng · Ngoại Phụ Hồn Cốt",
    "Tím",
    "Hồn cốt",
    "Hiệu quả: Tử Dực Hoạt Không, đồng thời nhận được Ngoại Phụ Hình Thái. Chỉ có thể dung hợp vào vị trí trống tương ứng, nếu không sẽ phong tồn."
  ],
  [
    "Hồn cốt",
    "Kim Ngạc · Ngoại Phụ Hồn Cốt",
    "Tím",
    "Hồn cốt",
    "Hiệu quả: Lân quang hộ thể, đồng thời nhận được Ngoại Phụ Hình Thái. Chỉ có thể dung hợp vào vị trí trống tương ứng, nếu không sẽ phong tồn."
  ],
  [
    "Hồn cốt",
    "Hải Ma Quỷ Ngư · Tả Tí Cốt",
    "Tím",
    "Hồn cốt",
    "Hiệu quả: Tiềm uyên nặc tức, đồng thời nhận được Tinh Tế Khống Chế. Chỉ có thể dung hợp vào vị trí trống tương ứng, nếu không sẽ phong tồn."
  ],
  [
    "Hồn cốt",
    "Ám Ảnh Ma Báo · Hữu Tí Cốt",
    "Tím",
    "Hồn cốt",
    "Hiệu quả: Dạ ảnh chiết phản, đồng thời nhận được Lực Lượng Tăng Phúc. Chỉ có thể dung hợp vào vị trí trống tương ứng, nếu không sẽ phong tồn."
  ],
  [
    "Hồn cốt",
    "Long Tu Đằng · Tả Thối Cốt",
    "Tím",
    "Hồn cốt",
    "Hiệu quả: Bắc cầu dây leo, đồng thời nhận được Di Động Cân Bằng. Chỉ có thể dung hợp vào vị trí trống tương ứng, nếu không sẽ phong tồn."
  ],
  [
    "Hồn cốt",
    "Kim Đại Mạo · Hữu Thối Cốt",
    "Tím",
    "Hồn cốt",
    "Hiệu quả: Hộ thuẫn cộng hưởng, đồng thời nhận được Tức Thời Gia Tốc. Chỉ có thể dung hợp vào vị trí trống tương ứng, nếu không sẽ phong tồn."
  ],
  [
    "Hồn cốt",
    "Ngân Nguyệt Lang · Ngoại Phụ Hồn Cốt",
    "Tím",
    "Hồn cốt",
    "Hiệu quả: Chuyển đổi nguyên tố, đồng thời nhận được Ngoại Phụ Hình Thái. Chỉ có thể dung hợp vào vị trí trống tương ứng, nếu không sẽ phong tồn."
  ],
  [
    "Hồn cốt",
    "Ma Tích Long · Đầu Cốt",
    "Tím",
    "Hồn cốt",
    "Hiệu quả: Hấp phụ vách đá, đồng thời nhận được Tinh Thần Dự Phán. Chỉ có thể dung hợp vào vị trí trống tương ứng, nếu không sẽ phong tồn."
  ],
  [
    "Hồn cốt",
    "Cực Bắc Băng Hùng · Khu Cán Cốt",
    "Tím",
    "Hồn cốt",
    "Hiệu quả: Chịu lạnh nơi băng nguyên, đồng thời nhận được Thể Phách Cường Hóa. Chỉ có thể dung hợp vào vị trí trống tương ứng, nếu không sẽ phong tồn."
  ],
  [
    "Hồn cốt",
    "Thiên Thanh Ngưu Mãng Khu Cán Cốt",
    "Tím",
    "Hồn cốt",
    "Hiệu quả: Ổn định tư thế trong nước. Giới hạn vị trí trống tương ứng, không thể dung hợp thì phong tồn."
  ],
  [
    "Hồn cốt",
    "Thái Thản Cự Viên Khu Cán Cốt",
    "Tím",
    "Hồn cốt",
    "Hiệu quả: Nâng cao sức gánh vác của sống lưng. Giới hạn vị trí trống tương ứng, không thể dung hợp thì phong tồn."
  ],
  [
    "Hồn cốt",
    "Phỉ Thúy Thiên Nga Khu Cán Cốt",
    "Đỏ",
    "Hồn cốt",
    "Hiệu quả: Hỗ trợ hồi phục thể năng khi nghỉ ngơi. Giới hạn vị trí trống tương ứng, không thể dung hợp thì phong tồn."
  ],
  [
    "Hồn cốt",
    "Thập Vạn Niên Lam Ngân Hoàng · Hữu Tí Cốt",
    "Đỏ",
    "Hồn cốt",
    "Hiệu quả: Sơ hình Lam Ngân Lĩnh Vực, đồng thời nhận được Lực Lượng Tăng Phúc. Chỉ có thể dung hợp vào vị trí trống tương ứng, nếu không sẽ phong tồn."
  ],
  [
    "Hồn cốt",
    "Thập Vạn Niên Nhu Cốt Thỏ · Tả Thối Cốt",
    "Đỏ",
    "Hồn cốt",
    "Hiệu quả: Vô Địch Kim Thân ngắn hạn, đồng thời nhận được Di Động Cân Bằng. Chỉ có thể dung hợp vào vị trí trống tương ứng, nếu không sẽ phong tồn."
  ],
  [
    "Hồn cốt",
    "Thập Vạn Niên Thái Thản Cự Viên · Hữu Thối Cốt",
    "Đỏ",
    "Hồn cốt",
    "Hiệu quả: Khống chế trọng lực, đồng thời nhận được Tức Thời Gia Tốc. Chỉ có thể dung hợp vào vị trí trống tương ứng, nếu không sẽ phong tồn."
  ],
  [
    "Hồn cốt",
    "Thập Vạn Niên Thiên Thanh Ngưu Mãng · Ngoại Phụ Hồn Cốt",
    "Đỏ",
    "Hồn cốt",
    "Hiệu quả: Trì Hoãn Lĩnh Vực, đồng thời nhận được Ngoại Phụ Hình Thái. Chỉ có thể dung hợp vào vị trí trống tương ứng, nếu không sẽ phong tồn."
  ],
  [
    "Hồn cốt",
    "Thập Vạn Niên Tà Ma Hổ Kình Vương · Đầu Cốt",
    "Đỏ",
    "Hồn cốt",
    "Hiệu quả: Hải Triều Chấn Đãng, đồng thời nhận được Tinh Thần Dự Phán. Chỉ có thể dung hợp vào vị trí trống tương ứng, nếu không sẽ phong tồn."
  ],
  [
    "Hồn cốt",
    "Thập Vạn Niên Ma Hồn Đại Bạch Sa Vương · Khu Cán Cốt",
    "Đỏ",
    "Hồn cốt",
    "Hiệu quả: Hải Vực Tật Trì, đồng thời nhận được Thể Phách Cường Hóa. Chỉ có thể dung hợp vào vị trí trống tương ứng, nếu không sẽ phong tồn."
  ],
  [
    "Hồn cốt",
    "Xích Diễm Kinh Cức · Tả Tí Cốt",
    "Đỏ",
    "Hồn cốt",
    "Hiệu quả: Hỏa Diễm Đằng Giới, đồng thời nhận được Tinh Tế Khống Chế. Chỉ có thể dung hợp vào vị trí trống tương ứng, nếu không sẽ phong tồn."
  ],
  [
    "Hồn cốt",
    "Kim Cương Phất Phất · Hữu Tí Cốt",
    "Đỏ",
    "Hồn cốt",
    "Hiệu quả: Cự Lực Tăng Phúc, đồng thời nhận được Lực Lượng Tăng Phúc. Chỉ có thể dung hợp vào vị trí trống tương ứng, nếu không sẽ phong tồn."
  ],
  [
    "Hồn cốt",
    "Huyễn Cảnh Trí Tuệ Đầu Kình · Tả Thối Cốt",
    "Đỏ",
    "Hồn cốt",
    "Hiệu quả: Mộng Cảnh Cộng Hưởng, đồng thời nhận được Di Động Cân Bằng. Chỉ có thể dung hợp vào vị trí trống tương ứng, nếu không sẽ phong tồn."
  ],
  [
    "Hồn cốt",
    "Lôi Minh Diêm Ngục Đằng · Hữu Thối Cốt",
    "Đỏ",
    "Hồn cốt",
    "Hiệu quả: Lôi Trì Lĩnh Vực, đồng thời nhận được Tức Thời Gia Tốc. Chỉ có thể dung hợp vào vị trí trống tương ứng, nếu không sẽ phong tồn."
  ],
  [
    "Hồn cốt",
    "Bát Giác Huyền Băng Thảo Chân Thân · Ngoại Phụ Hồn Cốt",
    "Đỏ",
    "Hồn cốt",
    "Hiệu quả: Cực Hàn Ngưng Lộ, đồng thời nhận được Ngoại Phụ Hình Thái. Chỉ có thể dung hợp vào vị trí trống tương ứng, nếu không sẽ phong tồn."
  ],
  [
    "Hồn cốt",
    "Liệt Hỏa Hạnh Kiều Sơ Chân Thân · Đầu Cốt",
    "Đỏ",
    "Hồn cốt",
    "Hiệu quả: Cực Nhiệt Hoa Vực, đồng thời nhận được Tinh Thần Dự Phán. Chỉ có thể dung hợp vào vị trí trống tương ứng, nếu không sẽ phong tồn."
  ],
  [
    "Hồn cốt",
    "Khỉ La Úc Kim Hương Chân Thân · Khu Cán Cốt",
    "Đỏ",
    "Hồn cốt",
    "Hiệu quả: Tiên Hương Tăng Phúc, đồng thời nhận được Thể Phách Cường Hóa. Chỉ có thể dung hợp vào vị trí trống tương ứng, nếu không sẽ phong tồn."
  ],
  [
    "Hồn cốt",
    "Tinh Quan Độc Giác Thú · Tả Tí Cốt",
    "Đỏ",
    "Hồn cốt",
    "Hiệu quả: Tinh Huy Thủ Vọng, đồng thời nhận được Tinh Tế Khống Chế. Chỉ có thể dung hợp vào vị trí trống tương ứng, nếu không sẽ phong tồn."
  ],
  [
    "Hồn cốt",
    "Thiên Long Mã · Tả Thối Cốt",
    "Đỏ",
    "Hồn cốt",
    "Hiệu quả: Phong Lôi Viễn Dược, đồng thời nhận được Di Động Cân Bằng. Chỉ có thể dung hợp vào vị trí trống tương ứng, nếu không sẽ phong tồn."
  ],
  [
    "Hồn cốt",
    "Bích Lân Xà Hoàng · Ngoại Phụ Hồn Cốt",
    "Đỏ",
    "Hồn cốt",
    "Hiệu quả: Bích Lân Kết Giới, đồng thời nhận được Ngoại Phụ Hình Thái. Chỉ có thể dung hợp vào vị trí trống tương ứng, nếu không sẽ phong tồn."
  ],
  [
    "Hồn cốt",
    "Ngoại Phụ Hồn Cốt",
    "Đỏ",
    "Hồn cốt",
    "Hiệu quả: Hình thành hộ giáp ngoại phụ biến hóa theo Võ Hồn, giảm chấn xung kích. Nếu đã bị chiếm dụng thì phong tồn."
  ],
  [
    "Hồn cốt",
    "Hùng Quân · Ngoại Phụ Hồn Cốt",
    "Đỏ",
    "Hồn cốt",
    "Hiệu quả: Ám Kim Cự Linh Hộ Thể, đồng thời nhận được Ngoại Phụ Hình Thái. Chỉ có thể dung hợp vào vị trí trống tương ứng, nếu không sẽ phong tồn."
  ],
  [
    "Hồn cốt",
    "Bích Cơ · Đầu Cốt",
    "Đỏ",
    "Hồn cốt",
    "Hiệu quả: Thúy Quang Quần Thể Hồi Phục, đồng thời nhận được Tinh Thần Dự Phán. Chỉ có thể dung hợp vào vị trí trống tương ứng, nếu không sẽ phong tồn."
  ],
  [
    "Hồn cốt",
    "Vạn Yêu Vương · Khu Cán Cốt",
    "Đỏ",
    "Hồn cốt",
    "Hiệu quả: Vạn Mộc Thị Giới, đồng thời nhận được Thể Phách Cường Hóa. Chỉ có thể dung hợp vào vị trí trống tương ứng, nếu không sẽ phong tồn."
  ],
  [
    "Hồn cốt",
    "Xích Vương · Tả Tí Cốt",
    "Đỏ",
    "Hồn cốt",
    "Hiệu quả: Tam Thủ Liên Cảm, đồng thời nhận được Tinh Tế Khống Chế. Chỉ có thể dung hợp vào vị trí trống tương ứng, nếu không sẽ phong tồn."
  ],
  [
    "Hồn cốt",
    "Tử Cơ · Hữu Tí Cốt",
    "Kim",
    "Hồn cốt",
    "Hiệu quả: Địa Ngục Ma Long Thủy Vực, đồng thời nhận được Lực Lượng Tăng Phúc. Chỉ có thể dung hợp vào vị trí trống tương ứng, nếu không sẽ phong tồn."
  ],
  [
    "Hồn cốt",
    "Yêu Linh · Tả Thối Cốt",
    "Kim",
    "Hồn cốt",
    "Hiệu quả: U Minh Xuyên Hành, đồng thời nhận được Di Động Cân Bằng. Chỉ có thể dung hợp vào vị trí trống tương ứng, nếu không sẽ phong tồn."
  ],
  [
    "Hồn cốt",
    "Băng Hùng Vương Tiểu Bạch · Hữu Thối Cốt",
    "Kim",
    "Hồn cốt",
    "Hiệu quả: Bạo Tuyết Vương Vực, đồng thời nhận được Tức Thời Gia Tốc. Chỉ có thể dung hợp vào vị trí trống tương ứng, nếu không sẽ phong tồn."
  ],
  [
    "Hồn cốt",
    "Hải Công Chúa Chi Vương · Ngoại Phụ Hồn Cốt",
    "Kim",
    "Hồn cốt",
    "Hiệu quả: Hải Chi Vãn Ca, đồng thời nhận được Ngoại Phụ Hình Thái. Chỉ có thể dung hợp vào vị trí trống tương ứng, nếu không sẽ phong tồn."
  ],
  [
    "Hồn cốt",
    "Băng Đế · Băng Bích Đế Hoàng Hạt · Đầu Cốt",
    "Kim",
    "Hồn cốt",
    "Hiệu quả: Băng Hoàng Hộ Thể, đồng thời nhận được Tinh Thần Dự Phán. Chỉ có thể dung hợp vào vị trí trống tương ứng, nếu không sẽ phong tồn."
  ],
  [
    "Hồn cốt",
    "Tuyết Đế · Băng Thiên Tuyết Nữ · Khu Cán Cốt",
    "Kim",
    "Hồn cốt",
    "Hiệu quả: Đế Hàn Thiên · Tuyết Vũ Diệu Dương, đồng thời nhận được Thể Phách Cường Hóa. Chỉ có thể dung hợp vào vị trí trống tương ứng, nếu không sẽ phong tồn."
  ],
  [
    "Hồn cốt",
    "Ám Kim Tam Đầu Biên Bức Vương · Tả Tí Cốt",
    "Kim",
    "Hồn cốt",
    "Hiệu quả: Tam Trọng Hồi Thanh, đồng thời nhận được Tinh Tế Khống Chế. Chỉ có thể dung hợp vào vị trí trống tương ứng, nếu không sẽ phong tồn."
  ],
  [
    "Hồn cốt",
    "Hoàng Kim Long · Hữu Tí Cốt",
    "Kim",
    "Hồn cốt",
    "Hiệu quả: Kim Long Uy Áp, đồng thời nhận được tăng cường sức mạnh. Chỉ có thể dung hợp khi vị trí tương ứng còn trống, nếu không sẽ phong tồn."
  ],
  [
    "Hồn cốt",
    "Ngân Long · Tả Thối Cốt",
    "Kim",
    "Hồn cốt",
    "Hiệu quả: Điều Hòa Nguyên Tố, đồng thời nhận được thăng bằng di chuyển. Chỉ có thể dung hợp khi vị trí tương ứng còn trống, nếu không sẽ phong tồn."
  ],
  [
    "Hồn cốt",
    "Tà Nhãn Bạo Quân Chúa Tể · Đầu Cốt",
    "Kim",
    "Hồn cốt",
    "Hiệu quả: Thời Không Chi Quang, đồng thời nhận được dự phán tinh thần. Chỉ có thể dung hợp khi vị trí tương ứng còn trống, nếu không sẽ phong tồn."
  ],
  [
    "Hồn cốt",
    "Thiên Mộng Băng Tàm · Đầu Cốt",
    "Kim",
    "Hồn cốt",
    "Hiệu quả: Tinh Thần Thăm Dò Cộng Hưởng Bách Vạn Niên, đồng thời nhận được dự phán tinh thần. Chỉ có thể dung hợp khi vị trí tương ứng còn trống, nếu không sẽ phong tồn."
  ],
  [
    "Hồn cốt",
    "Thâm Hải Ma Kình Vương · Khu Cán Cốt",
    "Kim",
    "Hồn cốt",
    "Hiệu quả: Thâm Hải Thôn Nạp, đồng thời nhận được cường hóa thể phách. Chỉ có thể dung hợp khi vị trí tương ứng còn trống, nếu không sẽ phong tồn."
  ],
  [
    "Hồn cốt",
    "Thú Thần Đế Thiên · Tả Tí Cốt",
    "Kim",
    "Hồn cốt",
    "Hiệu quả: Hắc Long Không Gian Chưởng Khống, đồng thời nhận được khống chế tinh tế. Chỉ có thể dung hợp khi vị trí tương ứng còn trống, nếu không sẽ phong tồn."
  ],
  [
    "Hồn cốt",
    "Tam Nhãn Kim Nghê · Đế Hoàng Thụy Thú · Đầu Cốt",
    "Kim",
    "Hồn cốt",
    "Hiệu quả: Vận Mệnh Ngưng Thị, đồng thời nhận được dự phán tinh thần. Chỉ có thể dung hợp khi vị trí tương ứng còn trống, nếu không sẽ phong tồn."
  ],
  [
    "Hồn cốt",
    "Băng Thiên Tuyết Nữ và Băng Bích Đế Hoàng Hạt · Tả Thối Cốt",
    "Thải",
    "Hồn cốt",
    "Hiệu quả: Song Băng Lĩnh Vực Cộng Minh, đồng thời nhận được thăng bằng di chuyển. Chỉ có thể dung hợp khi vị trí tương ứng còn trống, nếu không sẽ phong tồn."
  ],
  [
    "Hồn cốt",
    "Long Thần Huyết Mạch Tàn Hưởng · Hữu Thối Cốt",
    "Thải",
    "Hồn cốt",
    "Hiệu quả: Cửu Thải Nguyên Tố Quy Nhất, đồng thời nhận được gia tốc thuấn phát. Chỉ có thể dung hợp khi vị trí tương ứng còn trống, nếu không sẽ phong tồn."
  ],
  [
    "Hồn cốt",
    "Thời Gian Chi Long · Đầu Cốt",
    "Thải",
    "Hồn cốt",
    "Hiệu quả: Thời Lưu Cảm Tri, đồng thời nhận được dự phán tinh thần. Chỉ có thể dung hợp khi vị trí tương ứng còn trống, nếu không sẽ phong tồn."
  ],
  [
    "Hồn cốt",
    "Không Gian Chi Long · Đầu Cốt",
    "Thải",
    "Hồn cốt",
    "Hiệu quả: Không Gian Miêu Định, đồng thời nhận được dự phán tinh thần. Chỉ có thể dung hợp khi vị trí tương ứng còn trống, nếu không sẽ phong tồn."
  ],
  [
    "Hồn cốt",
    "Cửu Thải Thần Lộc · Khu Cán Cốt",
    "Thải",
    "Hồn cốt",
    "Hiệu quả: Cửu Sắc Tăng Phúc Lĩnh Vực, đồng thời nhận được cường hóa thể phách. Chỉ có thể dung hợp khi vị trí tương ứng còn trống, nếu không sẽ phong tồn."
  ],
  [
    "Hồn cốt",
    "Tinh Hải Cự Côn · Hữu Thối Cốt",
    "Thải",
    "Hồn cốt",
    "Hiệu quả: Tinh Hải Thiên Dược, đồng thời nhận được gia tốc thuấn phát. Chỉ có thể dung hợp khi vị trí tương ứng còn trống, nếu không sẽ phong tồn."
  ],
  [
    "Truyền thừa",
    "Bách Thảo Biện Diệp",
    "Vàng",
    "Hành trang",
    "Hiệu quả: So sánh đặc trưng gân lá, nhận được tư liệu truyền thừa. Có hiệu lực sau khi nghiên cứu."
  ],
  [
    "Truyền thừa",
    "Hồn Sư Lễ Nghi",
    "Vàng",
    "Hành trang",
    "Hiệu quả: Nhận biết huy hiệu học viện, nhận được tư liệu truyền thừa. Có hiệu lực sau khi nghiên cứu."
  ],
  [
    "Truyền thừa",
    "Tinh Dã Lộ Doanh",
    "Vàng",
    "Hành trang",
    "Hiệu quả: Chọn lựa nơi cắm trại an toàn, nhận được tư liệu truyền thừa. Có hiệu lực sau khi nghiên cứu."
  ],
  [
    "Truyền thừa",
    "Thể Năng Nhật Khóa",
    "Vàng",
    "Hành trang",
    "Hiệu quả: Lập kế hoạch rèn luyện sức bền, nhận được tư liệu truyền thừa. Có hiệu lực sau khi nghiên cứu."
  ],
  [
    "Truyền thừa",
    "Tĩnh Tâm Hô Hấp",
    "Vàng",
    "Hành trang",
    "Hiệu quả: Luyện tập bình ổn cảm xúc, nhận được tư liệu truyền thừa. Có hiệu lực sau khi nghiên cứu."
  ],
  [
    "Truyền thừa",
    "Lâm Gian Trắc Hội",
    "Vàng",
    "Hành trang",
    "Hiệu quả: Vẽ sơ đồ lộ trình giản lược, nhận được tư liệu truyền thừa. Có hiệu lực sau khi nghiên cứu."
  ],
  [
    "Truyền thừa",
    "Cơ Sở Thư Pháp",
    "Vàng",
    "Hành trang",
    "Hiệu quả: Mô phỏng minh văn thần điện, nhận được tư liệu truyền thừa. Có hiệu lực sau khi nghiên cứu."
  ],
  [
    "Truyền thừa",
    "Thú Ngữ Khải Mông",
    "Vàng",
    "Hành trang",
    "Hiệu quả: Phân biệt tiếng kêu thú thường, nhận được tư liệu truyền thừa. Có hiệu lực sau khi nghiên cứu."
  ],
  [
    "Truyền thừa",
    "Nhan Sắc Ký Ức",
    "Vàng",
    "Hành trang",
    "Hiệu quả: Ghi nhớ sắc trạch Võ Hồn, nhận được tư liệu truyền thừa. Có hiệu lực sau khi nghiên cứu."
  ],
  [
    "Truyền thừa",
    "Triều Tịch Nhập Môn",
    "Vàng",
    "Hành trang",
    "Hiệu quả: Phán đoán biến hóa mực thủy triều, nhận được tư liệu truyền thừa. Có hiệu lực sau khi nghiên cứu."
  ],
  [
    "Truyền thừa",
    "Hồn Sư Bút Ký Pháp",
    "Vàng",
    "Hành trang",
    "Hiệu quả: Ghi chép quá trình tu tập hằng ngày, nhận được tư liệu truyền thừa. Có hiệu lực sau khi nghiên cứu."
  ],
  [
    "Truyền thừa",
    "Ẩm Thực Điều Phối",
    "Vàng",
    "Hành trang",
    "Hiệu quả: Sắp xếp thực đơn rèn luyện, nhận được tư liệu truyền thừa. Có hiệu lực sau khi nghiên cứu."
  ],
  [
    "Truyền thừa",
    "Sơ Cấp Viên Nghệ",
    "Vàng",
    "Hành trang",
    "Hiệu quả: Cấy ghép linh miêu thông thường, nhận được tư liệu truyền thừa. Có hiệu lực sau khi nghiên cứu."
  ],
  [
    "Truyền thừa",
    "Tập Thị Định Giá",
    "Vàng",
    "Hành trang",
    "Hiệu quả: So sánh giá trị linh tài, nhận được tư liệu truyền thừa. Có hiệu lực sau khi nghiên cứu."
  ],
  [
    "Truyền thừa",
    "Lữ Hành Lịch Pháp",
    "Vàng",
    "Hành trang",
    "Hiệu quả: Quy đổi ngày tháng địa phương, nhận được tư liệu truyền thừa. Có hiệu lực sau khi nghiên cứu."
  ],
  [
    "Truyền thừa",
    "Hồn Hoàn Biện Niên Đồ Lục",
    "Vàng",
    "Hành trang",
    "Hiệu quả: Ước lượng niên hạn Hồn hoàn dựa theo dấu hiệu. Có hiệu lực sau khi nghiên cứu."
  ],
  [
    "Truyền thừa",
    "Hồn Cốt Giám Biệt Thủ Ký",
    "Vàng",
    "Hành trang",
    "Hiệu quả: Nhận biết bộ vị thích hợp của Hồn cốt. Có hiệu lực sau khi nghiên cứu."
  ],
  [
    "Truyền thừa",
    "Hồn Linh Khế Ước Phạm Bản",
    "Vàng",
    "Hành trang",
    "Hiệu quả: Đối chiếu điều kiện song phương của khế ước bình đẳng. Có hiệu lực sau khi nghiên cứu."
  ],
  [
    "Truyền thừa",
    "Tiên Thảo Đồ Giám",
    "Vàng",
    "Hành trang",
    "Hiệu quả: Nhận biết dấu hiệu tiên thảo thành thục. Có hiệu lực sau khi nghiên cứu."
  ],
  [
    "Truyền thừa",
    "Dược Tính Tương Xung Biểu",
    "Vàng",
    "Hành trang",
    "Hiệu quả: Tra cứu các linh tài không nên phối trộn cùng nhau. Có hiệu lực sau khi nghiên cứu."
  ],
  [
    "Truyền thừa",
    "Hồn Thú Thiên Tỷ Đồ",
    "Vàng",
    "Hành trang",
    "Hiệu quả: Truy vết tuyến đường di cư theo mùa của Hồn thú. Có hiệu lực sau khi nghiên cứu."
  ],
  [
    "Truyền thừa",
    "Đoán Tạo Nhập Môn Thủ Trát",
    "Vàng",
    "Hành trang",
    "Hiệu quả: Học cách nhận biết phẩm chất kim loại. Có hiệu lực sau khi nghiên cứu."
  ],
  [
    "Truyền thừa",
    "Hồn Đạo Hạch Tâm Hội Đồ Khóa",
    "Vàng",
    "Hành trang",
    "Hiệu quả: Luyện tập bản vẽ đồ mẫu của Hồn đạo khí sinh hoạt. Có hiệu lực sau khi nghiên cứu."
  ],
  [
    "Truyền thừa",
    "Bảo Thạch Giám Định Khóa Trình",
    "Vàng",
    "Hành trang",
    "Hiệu quả: Nhận biết thuộc tính tinh thạch. Có hiệu lực sau khi nghiên cứu."
  ],
  [
    "Truyền thừa",
    "Cổ Thần Văn Nhập Môn",
    "Vàng",
    "Hành trang",
    "Hiệu quả: Nhận biết các ký tự thường gặp trên di tích. Có hiệu lực sau khi nghiên cứu."
  ],
  [
    "Truyền thừa",
    "Thần Giới Lễ Nghi Sách",
    "Vàng",
    "Hành trang",
    "Hiệu quả: Học cách vấn an của các thần hệ khác nhau. Có hiệu lực sau khi nghiên cứu."
  ],
  [
    "Truyền thừa",
    "Vị Diện Thông Sử",
    "Vàng",
    "Hành trang",
    "Hiệu quả: Đối chiếu kỷ nguyên của các thế giới khác nhau. Có hiệu lực sau khi nghiên cứu."
  ],
  [
    "Truyền thừa",
    "Thần Thức Truyền Tấn Tâm Đắc",
    "Vàng",
    "Hành trang",
    "Hiệu quả: Nhận biết sự sai lệch của tin tức truyền từ xa. Có hiệu lực sau khi nghiên cứu."
  ],
  [
    "Truyền thừa",
    "Nhân Quả Quan Sát Bút Ký",
    "Vàng",
    "Hành trang",
    "Hiệu quả: Phân biệt sự kiện ngẫu nhiên và lực dẫn dắt của vận mệnh. Có hiệu lực sau khi nghiên cứu."
  ],
  [
    "Truyền thừa",
    "Cảm Quan Đồng Bộ Ký Lục Pháp",
    "Vàng",
    "Hành trang",
    "Hiệu quả: Phân tách trải nghiệm riêng biệt của hai người. Có hiệu lực sau khi nghiên cứu."
  ],
  [
    "Truyền thừa",
    "Ký Ức Chỉnh Lý Pháp",
    "Vàng",
    "Hành trang",
    "Hiệu quả: Sắp xếp nhiều đoạn hồi ức chồng chéo. Có hiệu lực sau khi nghiên cứu."
  ],
  [
    "Truyền thừa",
    "Cảm Xúc Biện Sắc Phổ",
    "Vàng",
    "Hành trang",
    "Hiệu quả: Phân biệt dao động gần giống nhau của chín sắc thái cảm xúc. Có hiệu lực sau khi nghiên cứu."
  ],
  [
    "Truyền thừa",
    "Khí Vận Quan Trắc Bộ",
    "Vàng",
    "Hành trang",
    "Hiệu quả: Đối chiếu biến đổi vận thế trước và sau khi giao hòa. Có hiệu lực sau khi nghiên cứu."
  ],
  [
    "Truyền thừa",
    "Dược Phố Luân Canh",
    "Vàng",
    "Hành trang",
    "Hiệu quả: Giảm bớt hao tổn linh thổ, nhận được tư liệu truyền thừa. Có hiệu lực sau khi nghiên cứu."
  ],
  [
    "Truyền thừa",
    "Tinh Tượng Đạo Hàng",
    "Vàng",
    "Hành trang",
    "Hiệu quả: Dùng chòm sao để xác định phương hướng, nhận được tư liệu truyền thừa. Có hiệu lực sau khi nghiên cứu."
  ],
  [
    "Truyền thừa",
    "Nguyên Tố Cộng Minh Khóa",
    "Vàng",
    "Hành trang",
    "Hiệu quả: Đo lường độ thân hòa thuộc tính cơ bản, nhận được tư liệu truyền thừa. Có hiệu lực sau khi nghiên cứu."
  ],
  [
    "Truyền thừa",
    "Vũ Bộ Hợp Luyện",
    "Vàng",
    "Hành trang",
    "Hiệu quả: Phối hợp nhịp nhàng động tác của hai người, nhận được tư liệu truyền thừa. Có hiệu lực sau khi nghiên cứu."
  ],
  [
    "Truyền thừa",
    "Kịch Trường Giả Diện Thuật",
    "Vàng",
    "Hành trang",
    "Hiệu quả: Xây dựng vai diễn sân khấu hư cấu, nhận được tư liệu truyền thừa. Có hiệu lực sau khi nghiên cứu."
  ],
  [
    "Truyền thừa",
    "Ảo Âm Học",
    "Vàng",
    "Hành trang",
    "Hiệu quả: Nhận biết tiếng vang trong không gian, nhận được tư liệu truyền thừa. Có hiệu lực sau khi nghiên cứu."
  ],
  [
    "Truyền thừa",
    "Hải Thú Đồ Phổ",
    "Vàng",
    "Hành trang",
    "Hiệu quả: Phân biệt các tộc quần Hải thú, nhận được tư liệu truyền thừa. Có hiệu lực sau khi nghiên cứu."
  ],
  [
    "Truyền thừa",
    "Linh Thực Thụ Phấn",
    "Vàng",
    "Hành trang",
    "Hiệu quả: Bồi dưỡng các loài hoa quý hiếm, nhận được tư liệu truyền thừa. Có hiệu lực sau khi nghiên cứu."
  ],
  [
    "Truyền thừa",
    "Hồn Thú Lễ Tục",
    "Tím",
    "Hành trang",
    "Hiệu quả: Thấu hiểu ranh giới lãnh địa, nhận được tư liệu truyền thừa. Có hiệu lực sau khi nghiên cứu."
  ],
  [
    "Truyền thừa",
    "Cổ Tệ Biện Niên",
    "Tím",
    "Hành trang",
    "Hiệu quả: Suy đoán niên đại của di tích, nhận được tư liệu truyền thừa. Có hiệu lực sau khi nghiên cứu."
  ],
  [
    "Truyền thừa",
    "Hồn Sư Đàm Phán",
    "Tím",
    "Hành trang",
    "Hiệu quả: Điều phối phân công hợp tác, nhận được tư liệu truyền thừa. Có hiệu lực sau khi nghiên cứu."
  ],
  [
    "Truyền thừa",
    "Tinh Thạch Thiết Diện Học",
    "Tím",
    "Hành trang",
    "Hiệu quả: Nâng cao tỷ lệ khúc xạ ánh sáng, nhận được tư liệu truyền thừa. Có hiệu lực sau khi nghiên cứu."
  ],
  [
    "Truyền thừa",
    "Phát Thanh Huấn Luyện",
    "Tím",
    "Hành trang",
    "Hiệu quả: Kéo dài độ ổn định khi ngâm xướng, nhận được tư liệu truyền thừa. Có hiệu lực sau khi nghiên cứu."
  ],
  [
    "Truyền thừa",
    "Triều Âm Bí Phổ",
    "Tím",
    "Hành trang",
    "Hiệu quả: Phục dựng giai điệu vùng biển, nhận được tư liệu truyền thừa. Có hiệu lực sau khi nghiên cứu."
  ],
  [
    "Truyền thừa",
    "Viễn Hành Trù Bị",
    "Tím",
    "Hành trang",
    "Hiệu quả: Ước tính vật tư tiếp tế cho đội ngũ, nhận được tư liệu truyền thừa. Có hiệu lực sau khi nghiên cứu."
  ],
  [
    "Truyền thừa",
    "Võ Hồn Phân Loại Học",
    "Tím",
    "Hành trang",
    "Hiệu quả: Phân tích phương hướng biến dị của Võ Hồn, nhận được tư liệu truyền thừa. Có hiệu lực sau khi nghiên cứu."
  ],
  [
    "Truyền thừa",
    "Linh Mâu Quan Chiếu",
    "Tím",
    "Hành trang",
    "Hiệu quả: Phân biệt gợn sóng tinh thần, nhận được tư liệu truyền thừa. Có hiệu lực sau khi nghiên cứu."
  ],
  [
    "Truyền thừa",
    "Thất Tình Minh Tưởng Pháp",
    "Tím",
    "Hành trang",
    "Hiệu quả: Nhận diện sự đan xen của cảm xúc, nhận được tư liệu truyền thừa. Có hiệu lực sau khi nghiên cứu."
  ],
  [
    "Truyền thừa",
    "Hồn Đạo Trận Liệt Sử",
    "Tím",
    "Hành trang",
    "Hiệu quả: Giải mã các thiết bị sinh hoạt cổ đại, nhận được tư liệu truyền thừa. Có hiệu lực sau khi nghiên cứu."
  ],
  [
    "Truyền thừa",
    "Không Gian Chiết Điệp Luận",
    "Tím",
    "Hành trang",
    "Hiệu quả: Hiểu rõ kết cấu không gian trữ vật, nhận được tư liệu truyền thừa. Có hiệu lực sau khi nghiên cứu."
  ],
  [
    "Truyền thừa",
    "Long Ngữ Sơ Dịch",
    "Tím",
    "Hành trang",
    "Hiệu quả: Phục nguyên địa danh Long tộc, nhận được tư liệu truyền thừa. Có hiệu lực sau khi nghiên cứu."
  ],
  [
    "Truyền thừa",
    "Tinh Thần Cộng Hưởng Khóa",
    "Tím",
    "Hành trang",
    "Hiệu quả: Học tín hiệu chấm dứt cộng cảm, nhận được tư liệu truyền thừa. Có hiệu lực sau khi nghiên cứu."
  ],
  [
    "Truyền thừa",
    "Khí Huyết Cộng Chấn Học",
    "Tím",
    "Hành trang",
    "Hiệu quả: Đánh giá tiết tấu khí huyết, nhận được tư liệu truyền thừa. Có hiệu lực sau khi nghiên cứu."
  ],
  [
    "Truyền thừa",
    "Hồn Linh Cộng Tu Phổ",
    "Tím",
    "Hành trang",
    "Hiệu quả: Sắp xếp tu tập cho đôi bên khế ước, nhận được tư liệu truyền thừa. Có hiệu lực sau khi nghiên cứu."
  ],
  [
    "Truyền thừa",
    "Thức Hải Hội Quyển",
    "Tím",
    "Hành trang",
    "Hiệu quả: Đánh dấu kết cấu thế giới tinh thần, nhận được tư liệu truyền thừa. Có hiệu lực sau khi nghiên cứu."
  ],
  [
    "Truyền thừa",
    "Ảo Cảnh Biện Tích",
    "Tím",
    "Hành trang",
    "Hiệu quả: Nhận diện các điểm lặp lại trong mộng cảnh, nhận được tư liệu truyền thừa. Có hiệu lực sau khi nghiên cứu."
  ],
  [
    "Truyền thừa",
    "Cổ Thụ Niên Luân Học",
    "Tím",
    "Hành trang",
    "Hiệu quả: Phân biệt biến thiên môi trường tự nhiên, nhận được tư liệu truyền thừa. Có hiệu lực sau khi nghiên cứu."
  ],
  [
    "Truyền thừa",
    "Tinh Đấu Sinh Thái Chí",
    "Tím",
    "Hành trang",
    "Hiệu quả: Thấu hiểu sự cộng sinh giữa các tộc quần, nhận được tư liệu truyền thừa. Có hiệu lực sau khi nghiên cứu."
  ],
  [
    "Truyền thừa",
    "Hải Vực Hàng Lộ Chí",
    "Tím",
    "Hành trang",
    "Hiệu quả: Định vị điểm giao hội của hải lưu, nhận được tư liệu truyền thừa. Có hiệu lực sau khi nghiên cứu."
  ],
  [
    "Truyền thừa",
    "Hồn Cốt Tổ Hợp Học",
    "Tím",
    "Hành trang",
    "Hiệu quả: Đánh giá sự hô ứng giữa các vị trí Hồn cốt, nhận được tư liệu truyền thừa. Có hiệu lực sau khi nghiên cứu."
  ],
  [
    "Truyền thừa",
    "Thần Hồn Lạc Ấn Biện Tích",
    "Tím",
    "Hành trang",
    "Hiệu quả: Phân biệt lạc ấn Thần vị và ấn ký Nhân Quả cá nhân. Có hiệu lực sau khi nghiên cứu."
  ],
  [
    "Truyền thừa",
    "Lĩnh Vực Điệp Hợp Luận",
    "Tím",
    "Hành trang",
    "Hiệu quả: Phán đoán tính tương dung giữa hai lĩnh vực, nhận được tư liệu truyền thừa. Có hiệu lực sau khi nghiên cứu."
  ],
  [
    "Truyền thừa",
    "Võ Hồn Dung Hợp Lý Luận",
    "Tím",
    "Hành trang",
    "Hiệu quả: So sánh điều kiện dung hợp, nhận được tư liệu truyền thừa. Có hiệu lực sau khi nghiên cứu."
  ],
  [
    "Truyền thừa",
    "Hồn Hạch Toàn Chuyển Luận",
    "Tím",
    "Hành trang",
    "Hiệu quả: Ước tính độ ổn định khi xoay chuyển, nhận được tư liệu truyền thừa. Có hiệu lực sau khi nghiên cứu."
  ],
  [
    "Truyền thừa",
    "Thập Vạn Niên Hồn Thú Sử",
    "Tím",
    "Hành trang",
    "Hiệu quả: Nhận diện lai lịch các tộc quần cao giai, nhận được tư liệu truyền thừa. Có hiệu lực sau khi nghiên cứu."
  ],
  [
    "Truyền thừa",
    "Băng Hỏa Lưỡng Nghi Đồ Phổ",
    "Tím",
    "Hành trang",
    "Hiệu quả: Nghiên cứu địa mạo đặc thù, nhận được tư liệu truyền thừa. Có hiệu lực sau khi nghiên cứu."
  ],
  [
    "Truyền thừa",
    "Long Cốc Tàn Quyển",
    "Tím",
    "Hành trang",
    "Hiệu quả: Phục dựng lịch sử di cư của Long tộc, nhận được tư liệu truyền thừa. Có hiệu lực sau khi nghiên cứu."
  ],
  [
    "Truyền thừa",
    "Tinh La Cung Đình Bí Điển",
    "Tím",
    "Hành trang",
    "Hiệu quả: Nhận biết điển lễ và lễ chế, nhận được tư liệu truyền thừa. Có hiệu lực sau khi nghiên cứu."
  ],
  [
    "Truyền thừa",
    "Thất Bảo Giám Tàng Lục",
    "Tím",
    "Hành trang",
    "Hiệu quả: Giám định bảo vật phụ trợ, nhận được tư liệu truyền thừa. Có hiệu lực sau khi nghiên cứu."
  ],
  [
    "Truyền thừa",
    "Thiên Đấu Học Viện Giảng Nghĩa",
    "Đỏ",
    "Hành trang",
    "Hiệu quả: Hoạch định giáo trình cao giai, nhận được tư liệu truyền thừa. Có hiệu lực sau khi nghiên cứu."
  ],
  [
    "Truyền thừa",
    "Cực Bắc Khảo Sát Lục",
    "Đỏ",
    "Hành trang",
    "Hiệu quả: Phân tích sinh thái băng nguyên, nhận được tư liệu truyền thừa. Có hiệu lực sau khi nghiên cứu."
  ],
  [
    "Truyền thừa",
    "Càn Khôn Vấn Tình Ký Lục",
    "Đỏ",
    "Hành trang",
    "Hiệu quả: Phân tích khảo nghiệm tâm cảnh, nhận được tư liệu truyền thừa. Có hiệu lực sau khi nghiên cứu."
  ],
  [
    "Truyền thừa",
    "Thiên Sứ Truyền Thừa Sử",
    "Đỏ",
    "Hành trang",
    "Hiệu quả: Tìm hiểu bối cảnh thần chức Quang Minh, nhận được tư liệu truyền thừa. Có hiệu lực sau khi nghiên cứu."
  ],
  [
    "Truyền thừa",
    "Hải Thần Đảo Triều Tịch Khóa",
    "Đỏ",
    "Hành trang",
    "Hiệu quả: Học cách tu luyện theo thủy triều biển, nhận được tư liệu truyền thừa. Có hiệu lực sau khi nghiên cứu."
  ],
  [
    "Truyền thừa",
    "Sinh Mệnh Pháp Tắc Trát Ký",
    "Đỏ",
    "Hành trang",
    "Hiệu quả: Giải tích dao động sinh mệnh, nhận được tư liệu truyền thừa. Có hiệu lực sau khi nghiên cứu."
  ],
  [
    "Truyền thừa",
    "Tà Niệm Biện Thức Pháp",
    "Đỏ",
    "Hành trang",
    "Hiệu quả: Truy tra nguồn gốc cảm xúc tiêu cực, nhận được tư liệu truyền thừa. Có hiệu lực sau khi nghiên cứu."
  ],
  [
    "Truyền thừa",
    "Song Tinh Khí Vận Thủ Ký",
    "Đỏ",
    "Hành trang",
    "Hiệu quả: Suy diễn độ lệch thời gian hồi đáp của vị diện. Có hiệu lực sau khi nghiên cứu."
  ],
  [
    "Truyền thừa",
    "Cực Bắc Hồn Linh Khế Ước Lục",
    "Đỏ",
    "Hành trang",
    "Hiệu quả: Nghiên cứu phương thức dung hòa giữa Hồn linh Cực Hàn và túc chủ. Có hiệu lực sau khi nghiên cứu."
  ],
  [
    "Truyền thừa",
    "Thần Thức Phân Thân Luận",
    "Đỏ",
    "Hành trang",
    "Hiệu quả: Thấu hiểu ranh giới phóng chiếu tinh thần, nhận được tư liệu truyền thừa. Có hiệu lực sau khi nghiên cứu."
  ],
  [
    "Truyền thừa",
    "Thần Vị Truyền Thừa Thông Luận",
    "Đỏ",
    "Hành trang",
    "Hiệu quả: Phân biệt giữa khảo hạch và Thần vị, nhận được tư liệu truyền thừa. Có hiệu lực sau khi nghiên cứu."
  ],
  [
    "Truyền thừa",
    "Không Gian Tiết Điểm Đồ Phổ",
    "Đỏ",
    "Hành trang",
    "Hiệu quả: Phán đoán điểm kết nối vị diện, nhận được tư liệu truyền thừa. Có hiệu lực sau khi nghiên cứu."
  ],
  [
    "Truyền thừa",
    "Tín Ngưỡng Chi Lực Nghiên Cứu",
    "Đỏ",
    "Hành trang",
    "Hiệu quả: Quan sát dòng chảy nguyện lực, nhận được tư liệu truyền thừa. Có hiệu lực sau khi nghiên cứu."
  ],
  [
    "Truyền thừa",
    "Thần Giới Trung Xu Sử",
    "Đỏ",
    "Hành trang",
    "Hiệu quả: Tìm hiểu quá trình diễn biến của Trung Xu, nhận được tư liệu truyền thừa. Có hiệu lực sau khi nghiên cứu."
  ],
  [
    "Truyền thừa",
    "Cực Trí Nguyên Tố Luận",
    "Đỏ",
    "Hành trang",
    "Hiệu quả: Phân biệt nguồn gốc thuộc tính Cực Trí, nhận được tư liệu truyền thừa. Có hiệu lực sau khi nghiên cứu."
  ],
  [
    "Truyền thừa",
    "Thần Hồn Dung Hợp Bút Ký",
    "Đỏ",
    "Hành trang",
    "Hiệu quả: Phân biệt bản ngã và ký ức, nhận được tư liệu truyền thừa. Có hiệu lực sau khi nghiên cứu."
  ],
  [
    "Truyền thừa",
    "Thời Gian Trường Hà Quan Trắc",
    "Đỏ",
    "Hành trang",
    "Hiệu quả: Đánh dấu mốc thời gian trong ký ức, nhận được tư liệu truyền thừa. Có hiệu lực sau khi nghiên cứu."
  ],
  [
    "Truyền thừa",
    "Long Tộc Cửu Hệ Truyền Thừa",
    "Đỏ",
    "Hành trang",
    "Hiệu quả: Nhận biết chín hệ Long mạch, nhận được tư liệu truyền thừa. Có hiệu lực sau khi nghiên cứu."
  ],
  [
    "Truyền thừa",
    "Cảm Xúc Thần Chức Tàn Thiên",
    "Đỏ",
    "Hành trang",
    "Hiệu quả: Truy tìm nguồn gốc thần chức, nhận được tư liệu truyền thừa. Có hiệu lực sau khi nghiên cứu."
  ],
  [
    "Truyền thừa",
    "Vận Mệnh Lạc Ấn Học",
    "Đỏ",
    "Hành trang",
    "Hiệu quả: Nhận biết dư âm của ấn ký, nhận được tư liệu truyền thừa. Có hiệu lực sau khi nghiên cứu."
  ],
  [
    "Truyền thừa",
    "Nhân Quả Song Hướng Luận",
    "Kim",
    "Hành trang",
    "Hiệu quả: Phân tách giữa Nhân và Quả, nhận được tư liệu truyền thừa. Có hiệu lực sau khi nghiên cứu."
  ],
  [
    "Truyền thừa",
    "Luân Hồi Pháp Tắc Thủ Ký",
    "Kim",
    "Hành trang",
    "Hiệu quả: Phân tích mối liên hệ tiền kiếp kim sinh, nhận được tư liệu truyền thừa. Có hiệu lực sau khi nghiên cứu."
  ],
  [
    "Truyền thừa",
    "Hung Thú Độ Kiếp Quan Trắc Quyển",
    "Kim",
    "Hành trang",
    "Hiệu quả: Nhận biết biến đổi bản nguyên của Hồn thú niên hạn cao. Có hiệu lực sau khi nghiên cứu."
  ],
  [
    "Truyền thừa",
    "Hỗn Độn Sơ Giải",
    "Kim",
    "Hành trang",
    "Hiệu quả: Thấu hiểu đặc tính phục hồi của Hỗn Độn lực, nhận được tư liệu truyền thừa. Có hiệu lực sau khi nghiên cứu."
  ],
  [
    "Truyền thừa",
    "Vạn Giới Kỷ Niên",
    "Kim",
    "Hành trang",
    "Hiệu quả: Đối chiếu dòng thời gian đa vị diện, nhận được tư liệu truyền thừa. Có hiệu lực sau khi nghiên cứu."
  ],
  [
    "Truyền thừa",
    "Vĩnh Hằng Vận Mệnh Tàn Quyển",
    "Kim",
    "Hành trang",
    "Hiệu quả: Nhận diện biến số nằm ngoài quỹ đạo, nhận được tư liệu truyền thừa. Có hiệu lực sau khi nghiên cứu."
  ],
  [
    "Truyền thừa",
    "Sáng Sinh Diễn Hóa Luận",
    "Kim",
    "Hành trang",
    "Hiệu quả: Suy diễn lộ trình diễn hóa của không gian sơ sinh, nhận được tư liệu truyền thừa. Có hiệu lực sau khi nghiên cứu."
  ],
  [
    "Truyền thừa",
    "Thần Vương Nghị Sự Lục",
    "Kim",
    "Hành trang",
    "Hiệu quả: Thấu hiểu quy tắc hiệp tác giữa các thần hệ, nhận được tư liệu truyền thừa. Có hiệu lực sau khi nghiên cứu."
  ],
  [
    "Truyền thừa",
    "Vũ Trụ Bích Lũy Đồ",
    "Kim",
    "Hành trang",
    "Hiệu quả: Nhận diện ranh giới duy độ, nhận được tư liệu truyền thừa. Có hiệu lực sau khi nghiên cứu."
  ],
  [
    "Truyền thừa",
    "Sinh Mệnh Khởi Nguyên Thiên",
    "Kim",
    "Hành trang",
    "Hiệu quả: Truy nguyên bản nguyên sinh mệnh của vị diện, nhận được tư liệu truyền thừa. Có hiệu lực sau khi nghiên cứu."
  ],
  [
    "Truyền thừa",
    "Nhân Quả Thành Võng Thiên",
    "Thải",
    "Hành trang",
    "Hiệu quả: So sánh sự liên động của ấn ký quần thể, nhận được tư liệu truyền thừa. Có hiệu lực sau khi nghiên cứu."
  ],
  [
    "Truyền thừa",
    "Thức Hải Vị Diện Hóa Tổng Cương",
    "Thải",
    "Hành trang",
    "Hiệu quả: Suy diễn điều kiện trưởng thành của nội thế giới, nhận được tư liệu truyền thừa. Có hiệu lực sau khi nghiên cứu."
  ],
  [
    "Truyền thừa",
    "Đại Thần Quyển Quan Trắc Chí",
    "Thải",
    "Hành trang",
    "Hiệu quả: So sánh biến đổi trước và sau khi đa Thần giới dung hợp, nhận được tư liệu truyền thừa. Có hiệu lực sau khi nghiên cứu."
  ],
  [
    "Truyền thừa",
    "Bách Vạn Niên Tinh Thần Cộng Hưởng Bí Quyển",
    "Thải",
    "Hành trang",
    "Hiệu quả: Nghiên tập đa tầng cảm tri và phân vùng ký ức. Có hiệu lực sau khi nghiên cứu."
  ]
];
const minRank = { 'Thảo dược': 0, 'Đạo cụ': 0, 'Hồn linh': 2, 'Hồn cốt': 3, 'Truyền thừa': 2 };
const title = (g) => 'Siêu Thần Khí · Vĩnh Hằng Chi Nhãn ｜ ' + ranks[rank(g)][1] + ' · ' + g['Tu tập'] + ' lần';
const next = (g) => ranks[rank(g) + 1]?.[0] ?? 28 + 4 * (1 + Math.floor(Math.max(0, g['Tu tập'] - 28) / 4));
const modes = {
  'Tương phùng': 'Khiến hành trình vốn có xuất hiện giao điểm, ưu tiên thuận đường, đồng hành hoặc cùng lúc nhận được tin tức.',
  'Hồi hưởng': 'Khiến kỷ vật cũ, câu chuyện xưa hoặc thói quen liên quan đến nhau xuất hiện trở lại.',
  'Tế ngộ': 'Tạo cho nữ nhân vật liên quan một cơ hội có thể chủ động đón nhận hoặc từ bỏ.',
  'Bình tức': 'Làm dịu nhiễu động nhân quả, chỉ giữ lại cảm ứng bị động của ấn ký hắc bạch.',
};
const arts = {
  'Quy nguyên': [0, 0, 'Tiêu hao 1 phần Dư vận của nhân vật hiện tại, hồi phục cho bản thân tối đa 2 điểm Mệnh lực.'],
  'Truyền âm': [1, 0, 'Thông qua hình chiếu Đệ Nhị Thức Hải truyền một câu tới người đã lưu ấn, không đọc trộm suy nghĩ riêng tư.'],
  'Đẳng lượng đại hoán': [
    4,
    2,
    'Hoán đổi thứ tự thực hiện giữa hai tế ngộ sẵn có ngang giá, đưa ra cái giá thực tế. Cấm tăng lợi ích từ hư không hoặc sửa đổi ý nguyện.',
  ],
  'Mạng lưới nhân quả': [3, 1, 'Truy tìm một sợi dây liên hệ có thật giữa những người đã lưu ấn, phân biệt nguồn gốc nhân quả chung.'],
  'Dự báo vận mệnh': [3, 1, 'Hiển lộ một tương lai khả dĩ và điều kiện kích hoạt, không bảo đảm chắc chắn thành sự thật.'],
  'Quỹ đạo vận mệnh': [4, 2, 'Hiển thị hai nhánh quỹ đạo có thể mở ra từ lựa chọn hiện tại, chỉ rõ phân kỳ và cái giá.'],
  'Cảm ứng xuyên giới': [4, 1, 'Lần theo lạc ấn sẵn có cảm nhận khoảng cách và trạng thái ở đầu bên kia, không truyền tống, không xuyên qua phong tỏa vị diện.'],
  'Soi nhân quả': [1, 0, 'Truy ngược một đoạn nhân quả sẵn có, phân biệt lựa chọn của người trong cuộc và tác động từ bên ngoài.'],
  'Lưu ấn': [1, 1, 'Để lại lạc ấn hắc bạch trên nhân quả đã thiết lập, cho phép về sau lần theo dư ba.'],
  'Khiên dẫn': [2, 1, 'Khiến mục tiêu chung vốn đã tồn tại sớm xuất hiện giao điểm hơn, vẫn giữ khả năng từ chối và lỡ hẹn.'],
  'Cửu thải điều hòa': [2, -1, 'Nhận diện và xoa dịu cảm xúc bất thường, từng bước làm suy yếu ác niệm ngoại lai, không viết lại ký ức.'],
  'Thính giác': [1, 1, 'Chia sẻ thoáng qua một đoạn âm thanh, không thể đọc tâm.'],
  'Thị giác': [2, 1, 'Mượn tạm tầm nhìn lúc này, vật che khuất và điểm mù vẫn tồn tại.'],
  'Xúc giác': [2, 2, 'Chỉ chia sẻ xúc cảm đã ước hẹn giữa đôi bên, bất cứ lúc nào cũng có thể ngắt quãng.'],
  'Khí vận giao dung': [2, 2, 'Chuyển hóa một lần tế ngộ chung thành dự trữ sức mạnh vận mệnh, không thể đoạt không khí vận chân thật.'],
  'Hồi quỹ': [1, -1, 'Trả một phần dự trữ về cho chủ cũ, trao cho nàng một cơ hội hồi phục, không sửa trực tiếp khí vận trên bảng.'],
  'Hủy ấn': [0, 0, 'Thu hồi lạc ấn chủ động và đồng bộ, quy tắc bị động toàn vực vẫn còn hiệu lực.'],
};
const senses = ['Thính giác', 'Thị giác', 'Xúc giác'];
// 03 Tư giao và hoạt động
const cleanRole = (x, n) => typeof x === 'string' ? x.replace(/[\r\n\t]+/g, ' ').trim().slice(0, n) : '';
const activeInvite = (g) => !!g['Yêu ước']?.['Mã số'] && g['Yêu ước']['Mã số'] === g['Thứ tự'];
const busyEvent = (g) => g['Thứ tự'] > g['Đã diễn'] || activeInvite(g);
const canClose = (g) =>
  ['Hoàn thành', 'Từ chối', 'Đổi lịch', 'Dừng giữa chừng'].includes(g['Kết quả yêu ước']) &&
  !(g['Thí luyện'] && g['Kết quả yêu ước'] === 'Hoàn thành' && !towerPassed(g));
const stageNote = (g) =>
  ['Đã nhận lời', 'Chưa hoàn thành'].includes(g['Kết quả yêu ước'])
    ? 'Đang diễn ra · Tiếp tục cảnh cũ, chớ phát lại yêu ước trùng lặp'
    : 'Chờ hồi âm';
const commands = [
  'Một người bịt mắt, người kia ghé sát tai nói ra nụ hôn khao khát nhất đêm nay',
  'Hai người tự chọn một nơi trên cơ thể muốn được hôn, trao đổi đáp án rồi mới quyết định có thực hiện hay không',
  'Mượn một điệu nhảy chậm áp sát thân thể, khẽ gọi biệt danh riêng ngày thường chẳng dám thốt nên lời',
  'Một người chọn một dải lụa, người kia buộc giùm lên vị trí muốn lưu làm kỷ niệm',
  'Trao đổi một món trang sức tùy thân, hẹn xem đêm nay ai sẽ tự tay gỡ trả lại',
  'Cùng chọn một món đồ tình thú trong hành trang, bàn xem đêm nay muốn chơi thế nào',
  'Hôn nhau qua một lớp sa mỏng, ai lùi lại trước thì người đó chọn khúc nhạc kế tiếp',
  'Mỗi người viết xuống một ảo tưởng thầm kín, chỉ khi cả hai gật đầu mới mở ra đọc thành tiếng',
  'Dùng xưng hô của tình nhân diễn lại khoảnh khắc sơ ngộ, dừng lại ngay trước nụ hôn đầu tiên',
  'Hai người đổi quyền chủ động, để người thường ngày hay thẹn thùng quyết định bước tiếp theo',
  'Ngồi trong tầm tay vừa chạm tới nhau, mỗi người nói một cử chỉ khiến tim mình đập loạn',
  'Một người cúi sát bên tai nói một câu tình tự, người kia chỉ được đáp lại bằng một hành động',
];
const realms = [
  'Noãn Các Sa Đỏ｜Tháp linh giăng lớp sa mỏng ngăn đôi người, để cả hai nhận ra nhau từ nhịp thở và tiếng tim đập trước tiên',
  'Đêm Xuân Trong Gương｜Mặt gương soi chiếu buổi hẹn mỗi người hằng mong, cả hai chọn lấy một màn cùng bước vào',
  'Suối Nước Nóng Song Nguyệt｜Hai luồng Hồn lực quấn quýt trong làn nước ấm, dần đồng điệu theo làn da chạm khẽ và nhịp thở nhấp nhô',
  'Vũ Hội Vô Danh｜Đeo mặt nạ lên, lấy thân phận kẻ xa lạ quyến rũ nhau thêm lần nữa, cuối vũ khúc mới quyết định có tháo mặt nạ hay không',
  'Mộng Lang Cửu Thải｜Một cánh cửa thông về tiếc nuối ngày cũ, cánh cửa kia mở lối tới khát khao chưa từng ngỏ lời',
  'Tẩm Điện Dưới Trăng｜Khởi mở huyễn cảnh bằng việc trao đổi biệt danh riêng, để những âu yếm thân thuộc nhất trở thành cơ duyên Hồn lực hồi lưu',
  'Thủy Tạ Triền Hương｜Cảm xúc hóa thành bóng hoa trên mặt nước, mỗi lần chủ động xích lại gần đều khiến hai bóng hoa lồng vào nhau',
  'Màn Trướng Sao Rơi｜Ánh sao chín sắc dâng trào theo tình dục, cả hai tự chọn thời khắc đưa luồng Hồn lực giao hòa quy về kinh mạch',
];
const legacyWarm = (g) =>
  g['Chờ tu tập'] && g['Thứ tự'] > g['Đã diễn'] && g['Sự kiện'] === 'Ôn dưỡng Vĩnh Hằng Chi Nhãn tại Đệ Nhị Thức Hải, quan sát biến hóa của dòng sáng đen trắng.'
    ? { 'Đã diễn': g['Thứ tự'], 'Chờ tu tập': false, 'Tu tập': g['Tu tập'] + 1, 'Sự kiện': '' }
    : {};
const validTower = (g) => targets(g).filter((k) => String(g['Nhân quả võng'][k]?.['Họ tên'] || '').trim());
const towerTitle = (n) => (n >= 10 ? 'Lưu danh trên bảng' : 'Còn thiếu ' + (10 - n) + ' lần để lưu danh');
const pick = (l) => l[Math.floor(Math.random() * l.length)];
const circle = (g) => targets(g).filter((k) => g['Nhân quả võng'][k]['Vào vòng']);
const relationActs = ['Chỉ định yêu ước', 'Lật bài', 'Đóng vai', 'Trò chơi hoàng đế', 'Đăng tháp'];
const socialNames = ['Chỉ định yêu ước', 'Ngẫu nhiên lật bài', 'Đóng vai thân phận', 'Trò chơi hoàng đế', 'Ái Lữ Tháp'];
const socialRanks = [0, 1, 2, 3, 4];
const emptyInvite = () => ({ 'Mã số': 0, 'Loại': '', 'Danh sách': [], 'Lượt bàn': 0, 'Lệnh bài': '', 'Thân phận của ta': '', 'Thân phận bạn đồng hành': '', 'Mở màn': '' });
function settleInvite(g) {
  const m = g['Yêu ước'];
  if (!activeInvite(g) || g['Đã diễn'] !== g['Thứ tự'] || !canClose(g)) return;
  const result = towerPassed(g) ? 'Hoàn thành' : g['Thí luyện'] && g['Kết quả yêu ước'] === 'Hoàn thành' ? 'Chưa hoàn thành' : g['Kết quả yêu ước'] || 'Đã hồi âm';
  if (m['Loại'] === 'Trò chơi hoàng đế' && result === 'Hoàn thành' && !g['Dừng ván']) {
    g['Cùng bàn'] = m['Danh sách'].slice().sort().join(',');
    g['Ván bài'] = m['Lượt bàn'];
    g['Lệnh trước'] = m['Lượt bàn'] === 1 ? m['Lệnh bài'] : '';
  }
  if (result === 'Hoàn thành' && m['Loại'] !== 'Ái Lữ Tháp' && !g['Thí luyện']) g['Lượt tặng tư giao'] = (g['Lượt tặng tư giao'] || 0) + 1;
  g['Sổ tư giao'] = { ...(g['Sổ tư giao'] || {}) };
  for (const k of m['Danh sách']) {
    const old = g['Sổ tư giao'][k] || { 'Khởi xướng': 0, 'Hoàn thành': 0, 'Ghi chép': [] };
    const memo = g['Nhân quả võng'][k]?.['Kỷ niệm'];
    const line =
      '#' +
      m['Mã số'] +
      ' · ' +
      m['Loại'] +
      (m['Thân phận của ta'] ? ' (' + m['Thân phận của ta'] + ' / ' + m['Thân phận bạn đồng hành'] + ')' : '') +
      ' · ' +
      result +
      (result === 'Hoàn thành' && memo ? ' | ' + memo : '');
    g['Sổ tư giao'][k] = {
      'Khởi xướng': old['Khởi xướng'] + 1,
      'Hoàn thành': old['Hoàn thành'] + Number(result === 'Hoàn thành'),
      'Ghi chép': [line, ...old['Ghi chép']].slice(0, 20),
    };
  }
  g['Nhật ký'] = ['#' + m['Mã số'] + ' ' + m['Loại'] + ' · ' + result, ...g['Nhật ký']].slice(0, 40);
  g['Yêu ước'] = emptyInvite();
  g['Kết quả yêu ước'] = '';
}
let category = 'Đạo cụ',
  query = '',
  pg = 0;
const drawPools = new Map(
  Object.keys(minRank).map((k) => [k, prizes.filter((x) => x[0] === k)])
);
const standardRates = [[6500, 2500, 850, 140, 10], [5500, 2950, 1250, 270, 30], [4600, 3100, 1700, 520, 80], [3650, 3150, 2250, 800, 150], [2800, 3000, 2700, 1200, 300], [1900, 2800, 3000, 1750, 550], [1100, 2400, 3200, 2400, 900]];
const grades = ['Vàng', 'Tím', 'Đỏ', 'Kim', 'Thải'];
const tierLists = new Map(
  Array.from(drawPools, ([k, rows]) => [k, grades.map((t) => rows.filter((x) => x[2] === t))])
);
const odds = () => standardRates;
const pct = (bp) => +(bp / 100).toFixed(4) + '%';
const badge = (t) => '<span class="quality grade' + grades.indexOf(t) + '">' + t + '</span>';
function rollPrize(kind, level) {
  const ticket = Math.floor(Math.random() * 10000);
  let limit = 0;
  const index = odds(kind)[level].findIndex((weight) => (limit += weight) > ticket);
  const list = tierLists.get(kind)?.[index];
  return list?.length ? pick(list) : null;
}
let shownGrade = '', bookOpen = false;
const credits = (g) => (g['Thành tích tháp'] || 0) + (g['Lượt tặng tư giao'] || 0) + Math.floor(g['Tu tập'] / 2);

const fresh = (d) => ({
  'Yêu ước': emptyInvite(),
  'Kết quả yêu ước': '',
  'Sổ tư giao': {},
  'Dừng ván': false,
  'Cùng bàn': '',
  'Chứng từ lập hồ sơ': [],
  'Thành tích tháp': 0,
  'Lượt tặng tư giao': 0,
  'Thí luyện': '',
  'Nghiệm thu': 0,
  'Ván bài': 0,
  'Lệnh trước': '',
  'Bản thể': 'Siêu Thần Khí · Vĩnh Hằng Chi Nhãn',
  'Tu tập': 0,
  'Chờ tu tập': false,
  'Đã rút': 0,
  'Hàng chờ đề cử': [],
  'Số lượt rút hiện tại': 0,
  'Hồn khế': {},
  'Thưởng chờ chọn': '',
  'Lịch sử rút thưởng': [],
  'Ngày': String(d || ''),
  'Mệnh lực': 8,
  'Triều nhiệt': 0,
  'Trường vực': 'Tương phùng',
  'Tiêu điểm': '',
  'Nhân quả võng': {},
  'Thứ tự': 0,
  'Đã diễn': 0,
  'Sự kiện': '',
  'Nhật ký': [],
});
// Bản xem trước khai cuộc và các tầng cũ của 3.5.1 có thể chỉ có Loại hình. Bổ sung trường cần hiển thị, không sửa trực tiếp tầng gốc.
function normalized(src, day) {
  const obj = (x) => x && typeof x === 'object' && !Array.isArray(x);
  const base = fresh(day), g = { ...base, ...(obj(src) ? src : {}) };
  for (const [k, v] of Object.entries(base)) {
    if (typeof v === 'number') g[k] = Number.isSafeInteger(Number(g[k])) && Number(g[k]) >= 0 && g[k] != null ? Number(g[k]) : v;
    else if (Array.isArray(v) ? !Array.isArray(g[k]) : obj(v) ? !obj(g[k]) : typeof g[k] !== typeof v) g[k] = v;
  }
  g['Yêu ước'] = { ...emptyInvite(), ...g['Yêu ước'] };
  if (!Array.isArray(g['Yêu ước']['Danh sách'])) g['Yêu ước']['Danh sách'] = [];
  g['Nhân quả võng'] = Object.fromEntries(
    Object.entries(g['Nhân quả võng'])
      .filter(([, r]) => obj(r))
      .map(([id, r]) => [
        id,
        {
          'Họ tên': '',
          'Thân phận': '',
          'Gần đây': '',
          'Ấn ký': false,
          'Dư vận': 0,
          'Tầng tháp': 0,
          'Vào vòng': false,
          ...r,
          'Cho phép': typeof r['Cho phép'] === 'string' ? r['Cho phép'] : '',
        },
      ])
  );
  for (const k of ['Nhiệm vụ', 'Chờ nhập sổ', 'Nhật ký nhập sổ']) if (!Array.isArray(g[k])) g[k] = [];
  return Object.assign(g, legacyWarm(g));
}
const targets = (g) => Object.keys(g['Nhân quả võng']).filter((x) => /^f[1-9]\d*$/.test(x));
const get = (g) => (targets(g).includes(g['Tiêu điểm']) ? g['Nhân quả võng'][g['Tiêu điểm']] : null);
let viewing = 0,
  working = false,
  filter = '',
  offset = 0;
// 04 Đăng ký mở rộng thẻ chính, lưu trữ và kết toán từng lượt
const def = {
  id: 'Bạn Giường Vĩnh Hằng',
  key: 'evereye',
  'Biển': 'Vĩnh Hằng Chi Nhãn',
  'Thẻ tab': 'Vĩnh Hằng',
  'Tên mặc định': 'Vĩnh Hằng Chi Nhãn',
  'Xưng hô mặc định': 'Chấp Chưởng Giả',
  'Khí vận tri tình': false,
  'Màu': ['#f6c6d4', '#161222'],
  'Lời đề': 'Một ánh nhìn thấu vạn tượng, một ý niệm động nhân quả.',
  'Giải thích': 'Mở đầu nhận Siêu Thần Khí Vĩnh Hằng Chi Nhãn, Đệ Nhị Thức Hải đồng thời khai mở. Ôn dưỡng thần khí hoặc thi triển quyền năng để từng bước nắm giữ đồng bộ giác quan, can thiệp nhân quả và giao dung khí vận; bể thưởng riêng 729 kỳ trân (mọi nữ nhân vật đều nằm trong phạm vi cảm ứng). [Mod cộng đồng của tác giả Tô · mã rmx323azd3 · thiên hướng hậu cung/thân mật 18+ tùy chọn]',
  'Khối ban đầu': (_a, _b, d) => fresh(d),
  schema: (z, K) =>
    z.object({
      'Yêu ước': z
        .object({
          'Mã số': z.number(),
          'Loại': z.string(),
          'Danh sách': z.array(z.string()),
          'Lượt bàn': z.number(),
          'Lệnh bài': z.string(),
          'Thân phận của ta': z.string().catch(''),
          'Thân phận bạn đồng hành': z.string().catch(''),
          'Mở màn': z.string().catch(''),
        })
        .catch(emptyInvite),
      'Kết quả yêu ước': z.enum(['', 'Hoàn thành', 'Từ chối', 'Đổi lịch', 'Dừng giữa chừng', 'Đã nhận lời', 'Chưa hoàn thành']).catch(''),
      'Sổ tư giao': z
        .record(z.string(), z.object({ 'Khởi xướng': z.number(), 'Hoàn thành': z.number(), 'Ghi chép': z.array(z.string()) }))
        .catch({}),
      'Dừng ván': K.bool(false),
      'Cùng bàn': z.string().catch(''),
      'Chứng từ lập hồ sơ': z.array(z.string()).catch([]),
      'Thành tích tháp': z.number().int().nonnegative().catch(0),
      'Lượt tặng tư giao': z.number().int().nonnegative().catch(0),
      'Thí luyện': z.string().catch(''),
      'Nghiệm thu': K.int(0, 0, 999999),
      'Ván bài': K.int(0, 0, 3),
      'Lệnh trước': K.str('', 160),
      'Bản thể': K.pick(['Siêu Thần Khí · Vĩnh Hằng Chi Nhãn'], 'Siêu Thần Khí · Vĩnh Hằng Chi Nhãn'),
      'Tu tập': K.int(0, 0, 999999),
      'Chờ tu tập': K.bool(false),
      'Đã rút': K.int(0, 0, 999999),
      'Hàng chờ đề cử': z.array(z.object({ 'Số': z.number(), 'Tên': z.string() })).catch([]),
      'Số lượt rút hiện tại': K.int(0, 0, 999999),
      'Hồn khế': z
        .record(
          z.string(),
          z.object({ 'Tên gọi': K.str('', 120), 'Chế độ': K.str('', 30), 'Phẩm cấp': K.str('', 10), 'Hiệu quả': K.str('', 400) })
        )
        .catch({}),
      'Thưởng chờ chọn': K.str('', 120),
      'Lịch sử rút thưởng': K.strList(30, 160),
      'Ngày': K.str('', 64),
      'Mệnh lực': K.int(8, 0, 8),
      'Triều nhiệt': K.int(0, 0, 6),
      'Trường vực': K.pick(Object.keys(modes), 'Tương phùng'),
      'Tiêu điểm': z.string().catch(''),
      'Nhân quả võng': z
        .record(
          z.string(),
          z.object({
            'Họ tên': K.str('', 60),
            'Thân phận': K.str('', 100),
            'Gần đây': K.str('', 200),
            'Vào vòng': K.bool(false),
            'Biệt danh riêng': K.str('', 48),
            'Tư giao': K.str('', 80),
            'Giao ước': K.str('', 120),
            'Kỷ niệm': K.str('', 200),
            'Tầng tháp': z.number().int().nonnegative().catch(0),
            'Đánh giá tháp': K.str('', 160),
            'Cho phép': K.str('', 160),
            'Ấn ký': K.bool(false),
            'Dư vận': K.int(0, 0, 8),
          })
        )
        .catch({}),
      'Thứ tự': K.int(0, 0, 999999),
      'Đã diễn': K.int(0, 0, 999999),
      'Sự kiện': z.string().catch(''),
      'Nhật ký': K.strList(40, 400),
    }),
  remind: (raw) =>
    ((g) =>
      (
        title(g) +
        ' Rút ' +
        (count(g) - g['Đã rút']) +
        (g['Thưởng chờ chọn'] ? ' (Chờ chọn chưa nhập sổ, nhận xong mới kết toán)' : '') +
        ' Chờ sổ ' +
        pendingCount(g) +
        ' Toàn nữ thường trú·' +
        g['Trường vực'] +
        '｜Mệnh ' +
        g['Mệnh lực'] +
        ' Nhiệt ' +
        g['Triều nhiệt'] +
        '｜' +
        (busyEvent(g)
          ? stageNote(g) + ' #' + g['Thứ tự'] + ' ' + g['Sự kiện']
          : 'Tự nhiên hiển lộ theo diễn biến, ghi nhận giao điểm mới, chớ lặp lại')
      ).slice(0, 280))(normalized(raw)),
  onUpdated(g, s, beforeStat) {
    const filled = normalized(g, s?.['Thời không']?.['Ngày giới ngoại']);
    for (const key of Object.keys(fresh(''))) g[key] = filled[key];
    const prev = beforeStat?.['Bàn tay vàng'];
    g['Chứng từ lập hồ sơ'] = archiveIds(g, prev?.['Loại hình'] === def.id ? prev : null);
    if (activeInvite(g) && g['Đã diễn'] >= g['Thứ tự'] && !canClose(g)) {
      g['Đã diễn'] = g['Thứ tự'] - 1;
      if (g['Kết quả yêu ước'] === 'Hoàn thành') g['Kết quả yêu ước'] = 'Chưa hoàn thành';
      g['Nghiệm thu'] = 0;
    }
    const pass = towerPassed(g);
    settleInvite(g);
    if (g['Dừng ván']) {
      g['Ván bài'] = 0;
      g['Cùng bàn'] = '';
      g['Lệnh trước'] = '';
      g['Dừng ván'] = false;
    }
    if (g['Thí luyện'] && g['Thứ tự'] === g['Đã diễn']) {
      const v = g['Nhân quả võng'][g['Thí luyện']];
      if (pass && v) {
        v['Tầng tháp'] = (v['Tầng tháp'] || 0) + 1;
        g['Thành tích tháp'] = (g['Thành tích tháp'] || 0) + 1;
      }
      g['Thí luyện'] = '';
      g['Nghiệm thu'] = 0;
    }

    if (g['Chờ tu tập'] && g['Thứ tự'] === g['Đã diễn']) {
      g['Chờ tu tập'] = false;
      g['Tu tập'] = Math.min(999999, g['Tu tập'] + 1);
    }
    const d = String(s?.['Thời không']?.['Ngày giới ngoại'] || '');
    if (d && d !== g['Ngày']) {
      g['Cùng bàn'] = '';
      g['Lệnh trước'] = '';
      g['Ván bài'] = 0;
      g['Ngày'] = d;
      g['Mệnh lực'] = 8;
      g['Triều nhiệt'] = Math.max(0, g['Triều nhiệt'] - 2);
      for (const r of Object.values(g['Nhân quả võng'])) r['Cho phép'] = '';
    }
    if (!get(g)) g['Tiêu điểm'] = targets(g)[0] || '';
  },
  // 05 Chỉ ghi vào tầng mới nhất thông qua trợ thủ do thẻ chính cung cấp
  async act(a, p, h) {
    const no = (why) => ({ ok: false, why });
    if (working) return no('Vui lòng đợi giây lát');
    working = true;
    try {
      const g = normalized(h.gfData, h.stat?.['Thời không']?.['Ngày giới ngoại']),
        migrate = Object.fromEntries(Object.keys(fresh('')).filter((k) => h.gfData?.[k] == null).map((k) => [k, g[k]])),
        prior = legacyWarm(h.gfData),
        i = p.i,
        r = get(g),
        set = (o) => {
          h.updateGf({ ...migrate, ...prior, ...o, 'Chứng từ lập hồ sơ': archiveIds(g) });
          return { ok: true };
        };
      if (p.n !== g['Thứ tự']) return no('Vui lòng làm mới về tầng mới nhất');
      if ((need[a] || 0) > rank(g)) return no('Chưa mở khóa: ' + ranks[need[a]][1]);
      // Đồ giám chỉ dùng để lọc xem. Rút phẩm cấp theo giai đoạn, rồi rút từ bể đầy đủ cùng hạng mục và cùng phẩm cấp.
      const ticket = g['Thưởng chờ chọn'] ? (g['Số lượt rút hiện tại'] || g['Đã rút']) : 0,
        stack = g['Hàng chờ đề cử'] || [];
      if (a === 'Quay thưởng') {
        if (g['Thưởng chờ chọn'] && (p.ticket !== ticket || !ticket)) return no('Đề cử đã cập nhật, vui lòng làm mới');
        if (p.claim !== g['Đã rút'] || g['Đã rút'] >= count(g)) return no('Không đủ lượt hoặc trang đã cập nhật');
        if (typeof i !== 'string' || !Object.hasOwn(minRank, i) || rank(g) < minRank[i]) return no('Vui lòng chọn hạng mục đã mở khóa');
        const prize = rollPrize(i, rank(g));
        if (!prize) return no('Bể thưởng bất thường, chưa trừ lượt');
        const [kind, name, tier] = prize,
          serial = g['Đã rút'] + 1;
        const line = 'Lượt ' + serial + ' · ' + kind + ' ｜ ' + name + ' · Phẩm ' + tier;
        return set({
          'Đã rút': serial,
          'Số lượt rút hiện tại': serial,
          'Hàng chờ đề cử': ticket ? [...stack, { 'Số': ticket, 'Tên': g['Thưởng chờ chọn'] }] : stack,
          'Thưởng chờ chọn': name,
          'Lịch sử rút thưởng': [line, ...(g['Lịch sử rút thưởng'] || [])].slice(0, 30),
          'Nhật ký': [line + ', chờ xử lý', ...g['Nhật ký']].slice(0, 40),
        });
      }
      if (a === 'Nhận lấy' || a === 'Bỏ đi' || a === 'Giữ lại ý chí' || a === 'Chỉ giữ sức mạnh') {
        if (p.ticket != null && p.ticket !== ticket) return no('Đề cử đã cập nhật, vui lòng làm mới');
        if (!g['Thưởng chờ chọn'] || p.claim !== g['Đã rút'] || i !== g['Thưởng chờ chọn']) return no('Phần thưởng này đã được xử lý hoặc trang đã quá hạn');
        const row = prizes.find((x) => x[1] === i);
        const prev = stack[stack.length - 1],
          resume = { 'Số lượt rút hiện tại': prev?.['Số'] || 0, 'Thưởng chờ chọn': prev?.['Tên'] || '', 'Hàng chờ đề cử': stack.slice(0, -1) };
        if (a === 'Giữ lại ý chí' || a === 'Chỉ giữ sức mạnh') {
          if (!row || row[0] !== 'Hồn linh') return no('Chỉ Hồn linh mới có thể chọn cách hấp thu');
          const key = 's' + ticket,
            entry = { 'Tên gọi': i, 'Chế độ': a, 'Phẩm cấp': row[2], 'Hiệu quả': row[4] };
          if (g['Hồn khế']?.[key]) return no('Hồn linh này đã hấp thu rồi');
          const line = 'Lượt ' + ticket + ' · ' + i + '｜' + a + ' · Đã hấp thu';
          return set({
            'Hồn khế': { ...(g['Hồn khế'] || {}), [key]: entry },
            ...resume,
            'Lịch sử rút thưởng': [line, ...g['Lịch sử rút thưởng']].slice(0, 30),
            'Nhật ký': [line, ...g['Nhật ký']].slice(0, 40),
          });
        }
        if (a === 'Nhận lấy') {
          if (row?.[0] === 'Hồn linh') return no('Vui lòng chọn Giữ lại ý chí hoặc Chỉ giữ sức mạnh');
          if (!row) return no('Không thể khớp vật phẩm này, đã giữ lại');
          if (pendingCount(g) >= 12) return no('Vui lòng nghiệm thu phần thưởng hiện có trước, lượt rút này được giữ lại');
          const [kind, name, tier, drop, desc] = row;
          const item = await h.addPendingReward({
            'Tên gọi': name,
            'Phẩm cấp': tier,
            'Nguồn gốc': 'Quay thưởng',
            'Xuất xứ': 'Vĩnh Hằng Chi Nhãn · ' + kind + ' · ' + ticket,
            'Giải thích': '【Phẩm ' + tier + '】' + desc,
            'Điểm rơi': drop,
          });
          if (!item || item.ok === false) return no('Nhập sổ thất bại, phần thưởng này vẫn được giữ lại');
        }
        const result = a + ' · Lượt ' + ticket + ' · ' + i;
        return set({
          ...resume,
          'Lịch sử rút thưởng': [result, ...g['Lịch sử rút thưởng']].slice(0, 30),
          'Nhật ký': [result, ...g['Nhật ký']].slice(0, 40),
        });
      }
      if (a === 'Ôn dưỡng') {
        if (p.practice != null && p.practice !== g['Tu tập']) return no('Đã ôn dưỡng, vui lòng làm mới');
        if (g['Mệnh lực'] < 1) return no('Mệnh lực đã cạn');
        if (g['Tu tập'] >= 999999) return no('Tu tập đã đạt giới hạn');
        const up = { 'Mệnh lực': g['Mệnh lực'] - 1, 'Tu tập': g['Tu tập'] + 1 };
        const bonus = count({ ...g, ...up }) - count(g);
        return set({ ...up, 'Nhật ký': ['Ôn dưỡng · Tu tập +1' + (bonus ? ' · Lượt rút +' + bonus : ''), ...g['Nhật ký']].slice(0, 40) });
      }
      if (a === 'Dừng yêu ước') {
        if (!activeInvite(g) || i !== g['Yêu ước']['Mã số']) return no('Yêu ước hiện tại đã cập nhật');
        const stop = { ...g, 'Kết quả yêu ước': 'Dừng giữa chừng', 'Đã diễn': g['Thứ tự'], 'Nghiệm thu': 0 };
        settleInvite(stop);
        return set({
          'Đã diễn': g['Thứ tự'],
          'Yêu ước': stop['Yêu ước'],
          'Kết quả yêu ước': '',
          'Sự kiện': '',
          'Thí luyện': '',
          'Nghiệm thu': 0,
          'Sổ tư giao': stop['Sổ tư giao'],
          'Nhật ký': stop['Nhật ký'],
          ...(g['Yêu ước']['Loại'] === 'Trò chơi hoàng đế' ? { 'Cùng bàn': '', 'Ván bài': 0, 'Lệnh trước': '' } : {}),
        });
      }
      if (busyEvent(g) && ['Tiêu điểm', 'Toàn vực'].includes(a)) return no('Hãy kết toán sự kiện hiện tại trước');
      if (a === 'Tiêu điểm') return targets(g).includes(i) ? set({ 'Tiêu điểm': i }) : no('Ghi chép không tồn tại');
      if (a === 'Toàn vực' && Object.hasOwn(modes, i)) return set({ 'Trường vực': i });
      if (
        busyEvent(g) &&
        !(
          a === 'Hủy ấn' &&
          !activeInvite(g) &&
          g['Sự kiện'].startsWith(g['Tiêu điểm'] + ' ') &&
          senses.some((v) => g['Sự kiện'].includes('｜' + v + ' ·'))
        )
      )
        return no('Vui lòng đẩy tiến một lượt hội thoại, kết toán động tác hiện tại trước');
      let cost = 0,
        heat = 0,
        t = '',
        o = {};
      if (relationActs.includes(a)) {
        const ix = relationActs.indexOf(a),
          stage = socialRanks[ix],
          kind = socialNames[ix];
        if (rank(g) < stage) return no('Cần đạt ' + ranks[stage][1]);
        const all = a === 'Đăng tháp' ? validTower(g) : circle(g),
          valid = new Set(all);
        if (!all.length) return no('Danh sách tư giao tạm thời chưa có thành viên');
        const ids = a === 'Lật bài' ? [pick(all)] : a === 'Trò chơi hoàng đế' ? (Array.isArray(i) ? [...new Set(i)] : []) : [i || g['Tiêu điểm']];
        if (a === 'Trò chơi hoàng đế' && ids.length < 2) return no('Chọn ít nhất hai người');
        if (ids.some((k) => !valid.has(k))) return no('Danh sách đã thay đổi, vui lòng chọn lại');
        const k = ids[0],
          rTarget = g['Nhân quả võng'][k],
          tag = (id) => g['Nhân quả võng'][id]['Họ tên'] + '(' + id + ')';
        const m = { ...emptyInvite(), 'Mã số': g['Thứ tự'] + 1, 'Loại': kind, 'Danh sách': ids };
        let text = pick([
          'Mời nàng cùng trải qua một đêm, để nàng chọn địa điểm hẹn riêng và cách xưng hô.',
          'Trao đi một tấm thiếp đêm chỉ viết mật ngữ của hai người, đợi nàng hồi âm.',
          'Nhờ nàng dành một khoảng thời gian riêng tư, hỏi nàng đêm nay muốn gần gũi thế nào.',
        ]),
          trial = '';
        if (a === 'Đóng vai') {
          m['Thân phận của ta'] = cleanRole(p.mine, 60);
          m['Thân phận bạn đồng hành'] = cleanRole(p.theirs, 60);
          m['Mở màn'] = cleanRole(p.scene, 160);
          if (!i || !m['Thân phận của ta'] || !m['Thân phận bạn đồng hành']) return no('Vui lòng chọn bạn đồng hành và điền đầy đủ thân phận đôi bên');
          text =
            'Ký chủ đóng vai «' +
            m['Thân phận của ta'] +
            '», ' +
            tag(k) +
            ' đóng vai «' +
            m['Thân phận bạn đồng hành'] +
            '». ' +
            (m['Mở màn'] ? 'Mở màn «' + m['Mở màn'] + '». ' : '') +
            'Nhập vai theo phân công này, thân phận không được hoán đổi.';
        }
        if (a === 'Đăng tháp') {
          const n = rTarget['Tầng tháp'] || 0;
          trial = k;
          text =
            'Lần đồng tu thứ ' +
            (n + 1) +
            ' · ' +
            pick(realms) +
            '. Hãy đợi nàng đáp lời, đôi bên tình nguyện mới bước vào huyễn cảnh. Hoàn thành xong ghi lại thu hoạch tu luyện và đánh giá tháp.' +
            (n === 9 ? ' Lần này viên mãn sẽ có thể lưu danh trên bảng tháp.' : '');
        }
        if (a === 'Trò chơi hoàng đế') {
          const seats = ['Ký chủ', ...ids.map(tag)],
            take = () => seats.splice(Math.floor(Math.random() * seats.length), 1)[0];
          m['Lượt bàn'] = g['Cùng bàn'] === ids.slice().sort().join(',') ? ((g['Ván bài'] || 0) % 3) + 1 : 1;
          m['Lệnh bài'] = pick(commands);
          text =
            'Rút trước ván ' +
            m['Lượt bàn'] +
            '｜' +
            take() +
            ' chấp lệnh, ' +
            take() +
            ' và ' +
            take() +
            ' tiếp lệnh. ' +
            m['Lệnh bài'] +
            (m['Lượt bàn'] === 2 && g['Lệnh trước'] ? '. Có thể bàn bạc chồng thêm lệnh trước: ' + g['Lệnh trước'] : '') +
            '. Cả bàn đồng ý và có mặt mới khai cuộc.';
        }
        const event = kind + '｜Mời ' + ids.map(tag).join(', ') + '. ' + text + ' Vui lòng diễn cảnh đáp lời trước, có thể từ chối hoặc dời lịch.';
        return set({
          'Yêu ước': m,
          'Kết quả yêu ước': '',
          'Thí luyện': trial,
          'Nghiệm thu': 0,
          'Tiêu điểm': k,
          'Thứ tự': m['Mã số'],
          'Chờ tu tập': false,
          'Sự kiện': event,
          'Nhật ký': ['#' + m['Mã số'] + ' Khởi xướng ' + kind + ' · ' + ids.length + ' người · ' + tag(k), ...g['Nhật ký']].slice(0, 40),
        });
      }
      if (a === 'Tĩnh tức') {
        if (!g['Triều nhiệt']) return no('Tâm cảnh đang bình ổn');
        heat = -3;
        t = 'Tĩnh tức, phân biệt rõ cảm xúc của bản thân và dư ba từ bên ngoài.';
      } else if (a === 'Quy nguyên') {
        if (!r || p.id !== g['Tiêu điểm'] || !r['Dư vận'] || g['Mệnh lực'] === 8)
          return no('Cần đối tượng hiện tại có Dư vận và Mệnh lực chưa đầy');
        o['Mệnh lực'] = Math.min(8, g['Mệnh lực'] + 2);
        o['Nhân quả võng'] = { ...g['Nhân quả võng'], [g['Tiêu điểm']]: { ...r, 'Dư vận': r['Dư vận'] - 1, 'Cho phép': '' } };
        t = 'Dùng Dư vận giao dung của ' + r['Họ tên'] + ' để hồi phục Mệnh lực, không khấu trừ khí vận của đối phương.';
      } else if (Object.hasOwn(arts, a)) {
        if (!r || p.id !== g['Tiêu điểm']) return no('Vui lòng chọn nhân vật của lượt này tại trang Nhân vật trước');
        const x = { ...r, 'Cho phép': '' },
          allowed = r['Cho phép'].split(/[\u3001,;\/|]+/).map((v) => v.trim()).filter(Boolean);
        if (a === 'Mạng lưới nhân quả' && targets(g).filter((k) => g['Nhân quả võng'][k]['Ấn ký']).length < 2)
          return no('Cần ít nhất hai người đã lưu ấn');
        if (a === 'Lưu ấn' && r['Ấn ký']) return no('Đã có lạc ấn');
        if (!['Soi nhân quả', 'Lưu ấn', 'Cửu thải điều hòa', 'Khiên dẫn', 'Hồi quỹ'].includes(a) && !r['Ấn ký'])
          return no('Chưa lưu ấn');
        if ([...senses, 'Khí vận giao dung'].includes(a) && !allowed.includes(a))
          return no('Cần đôi bên xác nhận hạng mục này ngay trong cảnh hiện tại');
        if (a === 'Hủy ấn') x['Ấn ký'] = false;
        if (a === 'Lưu ấn') x['Ấn ký'] = true;
        if (a === 'Khí vận giao dung') {
          if (x['Dư vận'] >= 8) return no('Dư vận đã đầy');
          x['Dư vận']++;
        }
        if (a === 'Hồi quỹ') {
          if (!x['Dư vận']) return no('Chưa có Dư vận');
          x['Dư vận']--;
        }
        [cost, heat] = arts[a];
        t = g['Tiêu điểm'] + ' ' + r['Họ tên'] + '｜' + a + ' · ' + arts[a][2];
        o['Nhân quả võng'] = { ...g['Nhân quả võng'], [g['Tiêu điểm']]: x };
      } else return no('Thao tác không xác định');
      if (cost > g['Mệnh lực']) return no('Mệnh lực không đủ, hãy Quy nguyên hoặc đợi đổi ngày giới ngoại');
      if (g['Triều nhiệt'] + heat > 6) return no('Triều nhiệt vượt giới hạn, hãy Tĩnh tức trước');
      return set({
        'Thí luyện': '',
        'Nghiệm thu': 0,
        'Chờ tu tập': cost > 0,
        'Mệnh lực': g['Mệnh lực'] - cost,
        ...o,
        'Triều nhiệt': Math.max(0, g['Triều nhiệt'] + heat),
        'Thứ tự': g['Thứ tự'] + 1,
        'Sự kiện': t,
        'Nhật ký': ['#' + (g['Thứ tự'] + 1) + ' ' + g['Ngày'] + ' · ' + t, ...g['Nhật ký']].slice(0, 40),
      });
    } finally {
      working = false;
    }
  },
  // 06 Trang thanh trạng thái và tương tác
  page({ shared: S, act, INFO = def, disabledReason, syncBar, D }) {
    const wrap = (key, ...args) => {
      try { return typeof S[key] === 'function' ? S[key](...args) || '' : ''; }
      catch (err) { console.warn('[Vĩnh Hằng Chi Nhãn] ' + key, err); return ''; }
    };
    const base = '#dl-root .jp[data-sys="evereye"] ';
    const css =
      `
.ee{--gold:#f4d7ac;--rose:#ffb8d0;--fog:#bcb7d5;overflow:hidden;isolation:isolate;border:1px solid #66516a;border-radius:20px;background:radial-gradient(ellipse at 80% 6%,#49243e,transparent 42%),linear-gradient(155deg,#191931,#100f1e 64%);font:14px/1.7 var(--dl-sans, "Be Vietnam Pro", "Open Sans", system-ui, sans-serif);color:#faf3ed;padding:clamp(12px,3%,26px);overflow-wrap:anywhere}
.ee *{box-sizing:border-box}
.ee .quality{display:inline-block;border-radius:6px;padding:1px 6px;background:#282038;font-weight:600}
.ee .grade0{color:#ffe992}
.ee .grade1{color:#ddaaff}

.ee .rates{display:grid;grid-template-columns:repeat(3,1fr);gap:5px}
.ee .rates div{text-align:center;background:#100d1e;border-radius:9px;padding:6px}
.ee .vault{display:flex;align-items:center;justify-content:space-between;gap:8px}
.ee .stars{width:42%;max-width:220px;filter:drop-shadow(0 0 13px #f794b873)}
.ee h2{font:600 clamp(23px,4vw,35px)/1.4 var(--dl-serif, "Noto Serif", Georgia, serif);color:#fff0df;letter-spacing:.08em;margin:7px 0}
.ee h3{color:var(--gold);font:600 19px/1.5 var(--dl-serif, "Noto Serif", Georgia, serif);margin:8px 0}
.ee small{font-size:12px;color:var(--fog);display:block;letter-spacing:.04em}
.ee .eyebrow{color:var(--gold);letter-spacing:.2em;font:11px Georgia}
.ee .grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,175px),1fr));gap:10px}
.ee .slab{border:1px solid #ffffff21;background:#ffffff06;border-radius:13px;padding:14px;margin:6px 0}
.ee .metrics{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin-bottom:16px}
.ee strong{color:var(--gold);font:24px Georgia}
.ee .track{display:block;height:4px;background:#ffffff19;margin:7px 0;border-radius:5px}
.ee .track i{display:block;height:100%;border-radius:5px;background:linear-gradient(90deg,#ad9fea,#ffb4ba)}
.ee button{border:1px solid #b889a666;color:#ffe6e7;background:#432e47;border-radius:9px;padding:8px 13px;font:inherit;cursor:pointer;margin:5px 5px 0 0;min-height:39px}
.ee button:is(:hover,:focus-visible),.ee button.active{background:#f4ccca;color:#281827}
.ee button:disabled{opacity:.42;cursor:default}
.ee nav{display:grid;grid-template-columns:repeat(5,1fr);gap:2px;border-block:1px solid #eed4bf33;padding:6px 0;margin:12px 0}
.ee nav button{margin:0;border:none;background:transparent;padding:6px 0;font-size:13px}
.ee .memo{border-inline-start:2px solid #eea7bc;background:#3e293d80;padding:9px 13px;color:#f8d6de;font-size:13px}
.ee .line{padding:9px 0;border-bottom:1px solid #ffffff1c}
.ee details{margin-top:12px}
.ee summary{cursor:pointer;color:var(--gold)}
.ee{--gold:#ffd6aa;--fog:#d4abb8;border-color:#8e475c;background:radial-gradient(ellipse at 90% 0%,#79133773,transparent 56%),linear-gradient(150deg,#2b0b1b,#130911 60%);box-shadow:inset 0 0 40px #12040e66;color:#fff0e6;padding:clamp(12px,3%,22px)}
.ee .velvet{display:flex;align-items:center;justify-content:space-between;min-height:120px;margin:-12px 0 0;background:repeating-linear-gradient(130deg,transparent 0 9px,#e788a007 10px 11px)}
.ee .eyeMark{width:34%;max-width:166px;height:auto;flex-shrink:0;pointer-events:none}
.ee .verse{font:italic 14px/1.7 var(--dl-serif, "Noto Serif", Georgia, serif);color:#ffbac7}
.ee .eyebrow{font-size:10px;letter-spacing:.09em}
.ee h2{font-family:var(--dl-serif, "Noto Serif", Georgia, serif);font-size:clamp(22px,5vw,36px);letter-spacing:.06em;color:#fff0df}
.ee .metrics{gap:1px;font-size:12px;color:#d9a1ae;border-block:1px solid #ac576659;margin:6px 0;background:#220a15ad}
.ee .metrics div{padding:10px 0;text-align:center}
.ee strong{font-size:18px;margin-left:3px}
.ee nav{grid-template-columns:repeat(4,1fr);border:0;margin:5px 0;gap:3px}
.ee nav button{font-size:15px;color:#f1c8c8;border-radius:8px}
.ee button{border-color:#b8677c73;background:#53152b;color:#ffdfd5;line-height:1.4}
.ee button.active,.ee button:not(:disabled):hover{background:linear-gradient(135deg,#ffc29b,#f789a4);color:#350917}
.ee button:disabled{color:#dfb6c0;opacity:.8;background:#341622}
.ee .slab{background:linear-gradient(135deg,#5a193158,#33152344);border:1px solid #eb9b9b40;border-radius:14px;padding:13px 15px}
.ee .slab h3{margin:2px 0 5px;font-size:17px}
.ee .slab small{margin:5px 0}
.ee .slab button:first-child:not(:disabled){background:linear-gradient(120deg,#ba214a,#811333);color:#fff2de;border-color:#f2979399}
.ee .quick{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:5px;margin-top:9px}
.ee .quick button{margin:0;padding:6px 2px;font-size:13px}
.ee .pools{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:4px;margin:10px 0}
.ee .pools button{margin:0;padding:7px 2px;font-size:13px}
.ee .memo{border-left-color:#fc7b97;background:#6e223b66;margin-bottom:9px}
.ee .track i{background:linear-gradient(90deg,#9c123f,#ff94ab,#fed6a4)}
.ee details{border-top:1px solid #bf6d8055;padding:10px 1px;margin:5px 0}
.ee summary{color:#ffd2c4;line-height:1.8}
.ee details[open]>summary{margin-bottom:8px}
.ee .roleform label{display:block;margin:10px 0;font-size:13px;color:#edc8a3}
.ee .roleform :is(input,select,textarea){box-sizing:border-box;display:block;width:100%;font:inherit;font-size:15px;padding:10px;margin:4px 0;background:#190914;color:#ffe8dc;border:1px solid #975065;border-radius:8px}
.ee .roleform button{width:100%;margin:4px 0}.ee .roleform [data-role-error]{color:#ffbf93}
.ee input{width:66%;border-radius:8px;padding:10px;background:#190914;color:#ffe8dc;border:1px solid #975065}
.ee .line b{color:#ffadbf}
.ee .rates div{background:#210c17}
.ee .err{background:#34101a;color:#ffceaf;position:sticky;top:0;z-index:2}
.ee .err:not(:empty){padding:9px}
.ee{--gold:#ffdfb8;--fog:#debcc7;background:radial-gradient(ellipse at 90% 0%,#7415308c,transparent 47%),linear-gradient(166deg,#310e1b,#1b0a14 50%,#110810);border:1px solid #9b5067;border-radius:22px;padding:clamp(12px,3.6%,25px);box-shadow:inset 0 1px #ffdca733,0 12px 28px #13060b33}
.ee .velvet{background:radial-gradient(ellipse at 72% 50%,#c5284e29,transparent 68%);margin:0;min-height:108px}
.ee .metrics{padding:3px 0;border-radius:10px;background:#14080e77;border:1px solid #9e525940}
.ee .metrics div+div{border-left:1px solid #a967652e}
.ee .metrics strong{font:normal 18px Georgia,serif}
.ee nav{gap:4px;background:#180810b0;border-radius:13px;padding:4px;margin:12px 0}
.ee nav button.active{background:linear-gradient(160deg,#faac9b,#e78091);box-shadow:inset 0 1px #ffe8c9}
.ee .grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,190px),1fr));gap:10px}
.ee .grid .slab{margin:0;display:flex;flex-direction:column;justify-content:space-between}
.ee .slab,.ee .drawbox,.ee .reveal{border-radius:16px;padding:15px;background:linear-gradient(135deg,#60203666,#2f112069);border:1px solid #d8988042;margin:9px 0}
.ee .slab h3{font-size:17px;line-height:1.45}
.ee .memo{background:#47132896;border-left:2px solid #eb8f94;border-radius:0 9px 9px 0}
.ee .pools{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:5px}
.ee .pools button{background:#ffffff05;border:1px solid #f3b2a526;color:#ffded3;padding:9px 1px;font-size:13px;display:flex;flex-direction:column;align-items:center;gap:5px;margin:0}
.ee .pools svg{width:21px;height:21px;stroke:currentColor;fill:none;stroke-linejoin:round;stroke-linecap:round;stroke-width:1.45}
.ee .pools button.active{background:#692138;color:#ffe3be;border-color:#df9379}
.ee .pair{display:flex;align-items:center;justify-content:space-between;color:#e7b2b4;font-size:12px;margin-bottom:6px}
.ee .pair h3{margin:0;font-size:21px;display:flex;align-items:center;gap:10px}
.ee .pair small{font:12px var(--dl-sans, "Be Vietnam Pro", "Open Sans", system-ui, sans-serif)}
.ee .swatches{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));text-align:center;margin:14px 0;gap:3px}
.ee .swatch b{display:block;color:#fff2dd;font:14px Georgia,serif;margin:4px 0}
.ee .quality{font-size:12px;padding:1px 4px;border:1px solid currentColor;background:#180b1577}
.ee .grade2{color:#ff7a8a}
.ee .grade3{color:#ffb434}
.ee .grade4{background:linear-gradient(110deg,#ff98bc,#c8bbff,#95f4eb);color:#310c22}
.ee .drawbox>button{width:100%;touch-action:manipulation;min-height:48px;margin:10px 0;color:#3b0c1c;background:linear-gradient(110deg,#ffc3ac,#eb8297);font-weight:700;letter-spacing:.05em;padding:12px}
.ee .reveal{text-align:center;background:radial-gradient(ellipse at top,#83203a88,transparent 78%),#220e17;border-color:#cc8568}
.ee .reveal h3{font-size:21px}
.ee .reveal p{font-size:14px;color:#ffe6d6}
.ee summary{display:block;list-style:none;cursor:pointer;color:#f8c9b9;padding:5px 2px;letter-spacing:.04em}
.ee summary::after{content:'＋';float:right;color:#dc967a}
.ee details[open]>summary::after{content:'−'}
.ee details{padding:7px 0}
.ee button{transition:background .16s,border-color .16s}
.ee .line{font-size:13px}
.ee .strip{display:flex;gap:4px;flex-wrap:wrap}
`
        .trim()
        .split('\n')
        .map((x) => base + x)
        .join('\n') +
      '[data-dlp-theme] .sx[data-sys="evereye"]{background:linear-gradient(135deg,#290b18,#61112d);border:1px solid #bd869c;color:#ffe0d5;box-shadow:inset 4px 0 #eabd99}[data-dlp-surface="light"] .sx[data-sys="evereye"]{background:#fff5f2;color:#572540}';
    return {
      css,
      bar: {
        tab: INFO['Thẻ tab'],
        iconPath: eye,
        dock(s, k) {
          return S.dockMark(
            'evereye',
            '<path d="' + eye + '" fill="currentColor" stroke="none"/>',
            S.esc(s?.['Bàn tay vàng']?.['Mệnh lực'] == null ? 'Vĩnh Hằng' : 'Mệnh ' + s['Bàn tay vàng']['Mệnh lực']),
            'hot',
            'Vĩnh Hằng Chi Nhãn',
            k,
            INFO['Thẻ tab']
          );
        },
        page(stat, kit) {
          const g = normalized(stat?.['Bàn tay vàng'], stat?.['Thời không']?.['Ngày giới ngoại']),
            e = (x) => S.esc(String(x ?? '')),
            locked =
              !stat?.['Bàn tay vàng']?.['Loại hình'] || stat['Bàn tay vàng']['Loại hình'] !== def.id
                ? 'Tầng hiện tại chưa tải Vĩnh Hằng Chi Nhãn. Vui lòng chọn «Bạn Giường Vĩnh Hằng» khi khai cuộc, hoàn tất khai cuộc rồi xem tầng AI mới nhất.'
                : disabledReason(kit),
            pending = busyEvent(g);
          const mark = '<svg viewBox="0 0 24 24"><path fill="currentColor" d="' + eye + '"/></svg>';
          const root = S.frag(
            '<div class="jp" data-sys="evereye">' +
              (wrap('lockBanner', locked) || (locked ? '<p>' + e(locked) + '</p>' : '')) +
              wrap(
                'head',
                g,
                {
                  mark,
                  stats: [
                    { k: 'Trường', v: g['Trường vực'], label: 'Toàn vực' },
                    {
                      k: 'Ấn',
                      v: targets(g).filter((x) => g['Nhân quả võng'][x]['Ấn ký']).length,
                      label: 'Lạc ấn',
                    },
                  ],
                },
                kit
              ) +
              '<div class="ee"></div>' +
              wrap('tasks', g, stat, kit) +
              wrap('ledger', g) +
              wrap('caveat') +
              '</div>'
          );
          wrap('bindToneEditor', root, g, kit);
          const keys = targets(g),
            r = get(g),
            box = root.querySelector('.ee');
          let socialFocus = '', socialQuery = '', socialOffset = 0;
          const drafts = new Map();
          const guests = new Set();
          function draw() {
            let roleId = '';
            const actions = [],
              snapshot = {
                practice: g['Tu tập'],
                n: g['Thứ tự'],
                id: g['Tiêu điểm'],
                claim: g['Đã rút'],
                ticket: g['Thưởng chờ chọn'] ? (g['Số lượt rút hiện tại'] || g['Đã rút']) : 0,
              },
              btn = (label, a, i, off = false) => {
                const b = actions.push([a, i]) - 1;
                return (
                  '<button type="button" data-idx="' +
                  b +
                  '" class="' +
                  ((a === 'Phẩm cấp' && i === shownGrade) ||
                  (a === 'Nhóm' && i === category) ||
                  (a === 'Trang' && i === viewing) ||
                  (a === 'Tiêu điểm' && i === g['Tiêu điểm']) ||
                  (a === 'Toàn vực' && i === g['Trường vực'])
                    ? 'active'
                    : '') +
                  '" ' +
                  (off ||
                  (!['Tìm tư giao', 'Trang tư giao', 'Chọn bạn đồng hành', 'Chọn thành viên', 'Chọn tất cả', 'Bỏ chọn hết', 'Trang', 'Tìm kiếm', 'Chuyển trang', 'Tìm thưởng', 'Trang thưởng', 'Nhóm', 'Phẩm cấp'].includes(a) &&
                    (locked || (pending && !['Ôn dưỡng', 'Hủy ấn', 'Dừng yêu ước', 'Quay thưởng', 'Nhận lấy', 'Bỏ đi', 'Chỉ giữ sức mạnh', 'Giữ lại ý chí'].includes(a))))
                    ? 'disabled'
                    : '') +
                  '>' +
                  e(label) +
                  '</button>'
                );
              };
            const card = (h, t, b = '') => '<div class="slab"><h3>' + e(h) + '</h3>' + e(t) + '<div>' + b + '</div></div>',
              grid = (t) => '<div class="grid">' + (Array.isArray(t) ? t.join('') : t) + '</div>',
              muted = (t) => '<small>' + e(t) + '</small>';
            const fold = (label, body, open = false) => '<details' + (open ? ' open' : '') + '><summary>' + e(label) + '</summary>' + body + '</details>';
            const line = (headTxt, txt) => '<div class="line"><b>' + e(headTxt) + '</b>　' + e(txt) + '</div>';
            const level = rank(g),
              left = Math.max(0, count(g) - g['Đã rút']),
              history = g['Lịch sử rút thưởng'] || [],
              hot = g['Triều nhiệt'];
            const artWhy = (a) => {
              if (level < (need[a] || 0)) return 'Tu tập tới ' + ranks[need[a]][0] + ' lần để mở khóa';
              if (!r) return 'Hãy kết giao một nữ nhân vật trong cốt truyện trước';
              if (a === 'Lưu ấn' && r['Ấn ký']) return 'Đã có lạc ấn';
              if (!['Soi nhân quả', 'Lưu ấn', 'Cửu thải điều hòa', 'Khiên dẫn', 'Hồi quỹ', 'Quy nguyên'].includes(a) && !r['Ấn ký']) return 'Cần lưu ấn trước';
              if (a === 'Mạng lưới nhân quả' && keys.filter((k) => g['Nhân quả võng'][k]['Ấn ký']).length < 2) return 'Cần hai người đã lưu ấn';
              const perms = r['Cho phép'].split(/[\u3001,;\/|]+/).map((v) => v.trim()).filter(Boolean);
              if ([...senses, 'Khí vận giao dung'].includes(a) && !perms.includes(a)) return 'Xác nhận hạng mục ' + a + ' này trong hội thoại';
              if (a === 'Khí vận giao dung' && r['Dư vận'] >= 8) return 'Dư vận đã đầy, hãy Hồi quỹ hoặc Quy nguyên trước';
              if (['Hồi quỹ', 'Quy nguyên'].includes(a) && !r['Dư vận']) return 'Dùng Khí vận giao dung tích lũy Dư vận trước';
              if (a === 'Quy nguyên' && g['Mệnh lực'] >= 8) return 'Mệnh lực đã đầy';
              if (g['Mệnh lực'] < arts[a][0]) return 'Mệnh lực không đủ, đợi qua ngày để hồi phục';
              if (hot + arts[a][1] > 6) return 'Triều nhiệt quá cao, về Thức hải Tĩnh tức';
              return '';
            };
            const skill = (a) => {
              const [cost, hDelta, desc] = arts[a],
                why = artWhy(a);
              return card(
                a,
                desc,
                muted((cost ? 'Mệnh lực −' + cost : 'Không tốn Mệnh lực') + (hDelta ? '　Triều nhiệt ' + (hDelta > 0 ? '+' : '') + hDelta : '')) + btn(why || a, a, 0, !!why)
              );
            };
            const bio = r
              ? card(
                  r['Họ tên'] + (r['Ấn ký'] ? '　◆ Đã lưu ấn' : ''),
                  [r['Thân phận'], r['Gần đây']].filter(Boolean).join(' · '),
                  muted('Dư vận ' + r['Dư vận'] + '/8　Lần này đồng ý tham dự: ' + (r['Cho phép'] || 'Chưa ước hẹn'))
                )
              : card('Chưa có liên hệ', 'Hãy làm quen với nữ nhân vật của lượt này trong hội thoại trước. Sau khi cốt truyện cập nhật, tên nàng sẽ hiện ở đây.');
            const selectPerson = () => {
              const list = keys.filter((k) => [k, g['Nhân quả võng'][k]['Họ tên'], g['Nhân quả võng'][k]['Thân phận']].join(' ').toLowerCase().includes(filter.toLowerCase()));
              if (offset >= list.length) offset = 0;
              return (
                muted(
                  'Thưởng tích lũy lập hồ sơ +' +
                    archiveIds(g).length +
                    ' lượt · Hồ sơ hiện tại ' +
                    keys.length +
                    ' người · Đã lưu ấn ' +
                    keys.filter((k) => g['Nhân quả võng'][k]['Ấn ký']).length +
                    ' người · Đã vào vòng ' +
                    keys.filter((k) => g['Nhân quả võng'][k]['Vào vòng']).length +
                    ' người · Không giới hạn số người'
                ) +
                muted('Khớp ' + list.length + ' người · Mỗi trang 8 người · Trang ' + (1 + offset / 8) + ' / ' + Math.max(1, Math.ceil(list.length / 8))) +
                (keys.length > 8 || filter ? '<input type="search" placeholder="Mã số, họ tên hoặc thân phận" aria-label="Tìm kiếm nhân vật">' + btn('Tìm kiếm', 'Tìm kiếm') : '') +
                '<div class="strip">' +
                list.slice(offset, offset + 8).map((k) => btn(g['Nhân quả võng'][k]['Họ tên'] || k, 'Tiêu điểm', k)).join('') +
                '</div>' +
                (list.length > 8 ? btn('Trang trước', 'Chuyển trang', -8, !offset) + btn('Trang sau', 'Chuyển trang', 8, offset + 8 >= list.length) : '') +
                bio
              );
            };
            const group = (label, names) => fold(label, grid(names.map(skill).join('')));
            const handbook = [
              [
                'Lần đầu chơi, xem 3 bước này trước',
                [
                  ['Khai cuộc', 'Vĩnh Hằng Chi Nhãn đã nhận chủ. Mở «Bể thưởng», chọn Thảo dược hoặc Đạo cụ, bấm «Quay một lần». Cũng có thể vào «Thức hải» ôn dưỡng hai lần để mở khóa Lạc Ấn.'],
                  ['Gặp gỡ nhân vật', 'Làm quen bình thường với một nữ nhân vật trong chính văn. Sau khi biến số lượt này cập nhật, vào «Nhân vật» chọn tên nàng rồi bấm «Soi nhân quả». Khi thấy chờ hồi âm thì gửi «Tiếp tục», sẽ biết giữa đôi bên có nhân duyên gì.'],
                  ['Khởi xướng yêu ước', 'Xác nhận đôi bên nguyện ý giữ mối tư giao một lần trong chính văn. Sau khi danh sách hiện tên nàng, vào «Tư giao» chọn nàng, bấm «Chỉ định yêu ước». Tin nhắn kế tiếp chỉ gửi «Tiếp tục» cũng được. Nàng có thể đến hẹn, cũng có thể hẹn giờ khác.'],
                ],
              ],
              [
                'Khi nào cần gửi tin nhắn',
                [
                  ['Có hiệu lực ngay', 'Ôn dưỡng, đổi tiêu điểm, chuyển trường vực, quay thưởng, tạm giữ, bỏ đi, hấp thu Hồn linh đều thao tác trực tiếp được. Ôn dưỡng tốn 1 Mệnh lực, có thể bấm liên tiếp. Khi có sự kiện khác đang chờ hồi âm, ôn dưỡng cũng không ghi đè lên nó.'],
                  ['Chờ chính văn', 'Sau khi thi triển quyền năng nhân vật, Tĩnh tức, Quy nguyên hoặc khởi xướng hoạt động, hãy gửi một tin nhắn bình thường hoặc «Tiếp tục». Lấy sự kiện hiển thị trên bảng làm chuẩn, không cần viết lại chỉ lệnh. Đã nhận lời hoặc Chưa hoàn thành vẫn tính là đang diễn ra. Trước khi kết thúc không thể đổi đối tượng hoặc mở sự kiện khác. Trang Tư giao có thể dừng yêu ước hiện tại, dừng sẽ không tặng lượt rút.'],
                  ['Giao nhận vật phẩm', 'Sau khi nhận phần thưởng thường vẫn có thể rút tiếp. Lượt hội thoại kế tiếp AI sẽ xử lý Chờ nhập sổ, xác nhận thay đổi ở hành trang hoặc trang bị rồi hãy dùng. Vật phẩm chưa kịp giao trong lúc chiến đấu sẽ tiếp tục được giữ lại.'],
                ],
              ],
              [
                'Nhân vật và lạc ấn',
                [
                  ['Tìm người', 'Cảm ứng toàn vực bao phủ toàn bộ nữ nhân vật. Trang Nhân vật chỉ hiển thị người đã lập hồ sơ, mỗi trang 8 người. Tìm theo mã số, họ tên hoặc thân phận để định vị. Tương phùng thúc đẩy giao điểm, Hồi hưởng gợi lại chuyện cũ, Tế ngộ mang tới cơ hội, Bình tức thu liễm khiên dẫn.'],
                  ['Kết nối liên hệ', 'Chọn người trước. Soi nhân quả xem mối liên hệ sẵn có, Lưu ấn mở truyền âm và mượn giác quan. Lưu ấn không đồng nghĩa với vào vòng, Hủy ấn không xóa quan hệ và ký ức. Mạng lưới nhân quả cần cả đối tượng hiện tại lẫn một người khác đều đã lưu ấn.'],
                  ['Mượn giác quan & giao dung', 'Hãy ước hẹn phạm vi lần này với nàng trong chính văn trước, ví dụ: “Cho ta nghe một lát tiếng sóng biển mà nàng đang nghe, được không?” Đợi nàng đồng ý rõ ràng và cập nhật Cho phép rồi mới bấm Thính giác. Thị giác, Xúc giác, Khí vận giao dung xác nhận riêng từng mục, qua ngày hoặc sau khi dùng phải ước hẹn lại.'],
                  ['Hồi phục', 'Giới hạn Mệnh lực là 8, qua ngày giới ngoại hồi đầy. Triều nhiệt tối đa 6, Tĩnh tức giảm 3, qua ngày giảm 2. Khí vận giao dung lưu 1 phần Dư vận dưới tên đối phương, tối đa 8 phần. Hồi quỹ trao cơ hội hồi phục cho nàng, Quy nguyên hồi cho bản thân tối đa 2 Mệnh lực, cả hai đều tiêu hao 1 phần.'],
                ],
              ],
              [
                'Tư giao và Ái Lữ Tháp',
                [
                  ['Danh sách tư giao', 'Trong chính văn đôi bên xác nhận quan hệ riêng tư, xưng hô và ranh giới. Chỉ cần thiết lập một lần, về sau có thể bấm hoạt động trực tiếp. Rời vòng vẫn giữ lại ghi chép cũ. Chọn tên dùng cho bạn đồng hành đơn, đánh dấu tích chỉ dùng cho Trò chơi hoàng đế.'],
                  ['Chỉ định và ngẫu nhiên', 'Chỉ định yêu ước tìm bạn đồng hành hiện tại. Ngẫu nhiên lật bài rút một người từ toàn bộ danh sách, không chịu ảnh hưởng bởi tích chọn, tìm kiếm hay phân trang. Đóng vai thân phận có thể chọn thẳng bạn đồng hành, tự điền thân phận của ngươi, thân phận của nàng và bối cảnh mở màn tùy chọn. Bấm «Mời theo thiết lập» rồi đợi nàng đáp lời mới nhập vai.'],
                  ['Trò chơi hoàng đế', 'Đánh dấu ít nhất hai người, ký chủ tự động tham gia. Hệ thống rút trước một người chấp lệnh, hai người tiếp lệnh và lệnh bài. Cả bàn đồng ý và có mặt mới bắt đầu. Ván thứ hai cùng bàn có thể thương lượng chồng lệnh trước, ván thứ ba độc lập. Đổi bàn, qua ngày hoặc tan cuộc sẽ bắt đầu lại.'],
                  ['Mời ngoài tháp', 'Sau 14 lần tu tập, người trong vòng có thể trực tiếp mời đăng tháp. Người ngoài vòng hãy chọn nàng ở trang «Nhân vật» trước, rồi qua «Tư giao» tìm «Mời ngoài tháp». Tháp linh dệt nên huyễn cảnh, sau khi đôi bên hoàn thành đồng tu sẽ lưu lại đánh giá tháp và thu hoạch tu luyện. Mười lần lưu danh, về sau vẫn có thể tiếp tục.'],
                  ['Xem kết quả', 'Sau khi khởi xướng có thể nói thêm một câu muốn nhắn. Chỉ hoạt động Hoàn thành mới tặng lượt rút, Trò chơi hoàng đế tính cả ván một lần, Đăng tháp chỉ tính Thành tích tháp. Từ chối, đổi lịch, mới nhận lời hoặc dừng giữa chừng đều không tặng lượt. Sổ tư giao lưu tối đa 20 lần hồi âm gần nhất theo từng người.'],
                ],
              ],
              [
                'Bể thưởng và hành trang',
                [
                  ['Cách rút', 'Chọn hạng mục trước, rồi rút phẩm cấp theo giai đoạn, cuối cùng rút ngẫu nhiên đồng xác suất một món trong các phần thưởng cùng màu. Đồ giám dùng để tra hiệu quả, bộ lọc không làm thay đổi xác suất. Rút thêm lần nữa sẽ tạm giữ đề cử hiện tại, xử lý xong món mới nhất sẽ tự động quay về món trước đó.'],
                  ['Nhận thưởng', 'Vật phẩm thường chọn Nhận lấy, Hồn linh chọn Giữ lại ý chí hoặc Chỉ giữ sức mạnh, cả hai đều hấp thu thành công. Bỏ đi cần xác nhận lại một lần, không hoàn lượt rút. Đề cử không lấy sẽ không trừ vật phẩm trùng tên đang sở hữu.'],
                  ['Sử dụng', 'Luyện hóa thảo dược, lấy dùng đạo cụ, nghiền ngẫm truyền thừa đều thực hiện trong chính văn. Khi vị trí Hồn cốt đã có sẵn thì tạm phong tồn. Hồn linh sau khi hấp thu xem tại mục Hồn khế ở «Thức hải». Giữ lại ý chí có thể giao tiếp, Chỉ giữ sức mạnh không có ý thức độc lập.'],
                  ['Số lượt rút', 'Nhận chủ tặng 10 lượt; mỗi mã nhân vật hợp lệ lập hồ sơ lần đầu cộng 1 lượt. Mỗi lần thăng giai, mỗi 2 lần tu tập, mỗi buổi tư giao hoàn thành hoặc mỗi lần đồng tu trong tháp tặng 1 lượt. Sau khi đạt mãn giai, cứ mỗi 4 lần tu tập tặng thêm 1 lượt. Số lượt đã dùng sẽ trừ vào tổng số.'],
                ],
              ],
              [
                'Gặp sự cố hãy xem ở đây trước',
                [
                  ['Không thấy nhân vật', 'Hãy xóa trống ô tìm kiếm trước. Nếu chính văn đã quen biết mà hồ sơ vẫn trống, có thể nhắn: “Đối chiếu các nữ nhân vật đã quen biết trong lượt này, bổ sung đầy đủ Nhân quả võng theo đúng họ tên và thân phận thực tế, giữ nguyên mã số sẵn có.” Không cần tự điền biến số.'],
                  ['Không có hoạt động', 'Kiểm tra giai đoạn, danh sách và nhắc nhở chờ hồi âm. Đăng tháp ngoài vòng cần chọn nhân vật trước. Đổi bạn đồng hành sẽ không chuyển lời mời đã phát sang cho người khác.'],
                  ['Không nhận được thưởng', 'Khi Chờ nhập sổ đã đủ 12 món thì hãy đẩy tiến hội thoại trước, đề cử vẫn được giữ nguyên. Nếu chỉ thấy nút ở tin nhắn lịch sử, vui lòng quay về tầng mới nhất có thể thao tác. Chuyển trang hoặc làm mới lặp lại sẽ không phát thưởng lại.'],
                ],
              ],
            ];
            const guide = fold(
              'Cẩm nang lối chơi · Từ Nhận Chủ đến Yêu Ước đầu tiên',
              handbook.map(([h, items], idx) => fold(h, items.map(([k, txt]) => line(k, txt)).join(''), idx === 0)).join(''),
              !g['Tu tập'] && !g['Đã rút']
            );
            let page = '';
            if (viewing === 0) {
              const nx = next(g),
                start = ranks[level][0],
                percent = 100 * (g['Tu tập'] - (level === 6 ? nx - 4 : start)) / (level === 6 ? 4 : nx - start);
              page =
                card(
                  'Đệ Nhị Thức Hải　·　' + ranks[level][1],
                  level < 6 ? 'Tu tập thêm ' + (nx - g['Tu tập']) + ' lần để mở «' + ranks[level + 1][1] + '»' : 'Tu tập thêm ' + (nx - g['Tu tập']) + ' lần để nhận thưởng thêm mãn giai',
                  '<span class="track"><i style="width:' + e(percent) + '%"></i></span>' +
                    muted('Đã tu tập ' + g['Tu tập'] + ' lần · ' + (g['Mệnh lực'] ? 'Ôn dưỡng có hiệu lực ngay, không tốn lượt hội thoại.' : 'Mệnh lực đã cạn, đợi qua ngày giới ngoại hoặc dùng Dư vận Quy nguyên.')) +
                    '<div class="quick">' +
                    btn('Ôn dưỡng · 1 Mệnh lực', 'Ôn dưỡng', 0, !g['Mệnh lực']) +
                    btn('Tĩnh tức · Giảm 3 Nhiệt', 'Tĩnh tức', 0, !hot) +
                    btn(g['Thưởng chờ chọn'] ? 'Xử lý thưởng' : 'Quay thưởng · ' + left, 'Trang', 3) +
                    '</div>'
                ) +
                guide +
                fold(
                  'Dùng Mệnh lực, Triều nhiệt và Dư vận thế nào?',
                  line('Mệnh lực', 'Tiêu hao khi thi triển năng lực, qua ngày giới ngoại hồi đầy 8 điểm.') +
                    line('Triều nhiệt', 'Dư ba cảm xúc sau khi dùng quyền năng. Khi chạm 6 điểm sẽ tạm ngưng năng lực làm tăng nhiệt, Tĩnh tức giảm 3 điểm, qua ngày giảm 2 điểm.') +
                    line('Dư vận', 'Sau khi giao dung sẽ lưu dưới tên nhân vật tương ứng, có thể hồi quỹ cho nàng, hoặc tiêu 1 phần hồi phục cho bản thân tối đa 2 điểm Mệnh lực.')
                ) +
                fold(
                  'Ảnh hưởng toàn vực · ' + g['Trường vực'],
                  muted('Toàn bộ nữ nhân vật đều nằm trong phạm vi cảm ứng, chế độ hiện tại chỉ ảnh hưởng đến giao điểm phát sinh tự nhiên. Chuyển đổi miễn phí.') +
                    Object.keys(modes).map((a) => '<div class="line">' + btn(a, 'Toàn vực', a) + e(modes[a]) + '</div>').join('')
                ) +
                fold('Bảy tầng trưởng thành & mở khóa', ranks.map(([n, rName, desc], j) => line((level >= j ? '◆ ' : '◇ ') + rName + ' · ' + n + ' lần', desc)).join('')) +
                fold(
                  'Hồn khế · Đã hấp thu ' + Object.keys(g['Hồn khế'] || {}).length + ' vị',
                  Object.values(g['Hồn khế'] || {}).reverse().map((x) => line(x['Tên gọi'] + ' · ' + x['Chế độ'], x['Hiệu quả'])).join('') ||
                    muted('Sau khi rút trúng Hồn linh ở trang Bể thưởng, chọn cách hấp thu sẽ ghi chép vĩnh viễn tại đây.')
                ) +
                fold('Hành động gần đây', g['Nhật ký'].map(muted).join('') || muted('Chưa có ghi chép nào.'));
            }
            if (viewing === 1) {
              page =
                selectPerson() +
                (r ? grid([skill('Soi nhân quả'), skill(r['Ấn ký'] ? 'Truyền âm' : 'Lưu ấn')].join('')) : '') +
                group('Đồng bộ giác quan · Mượn góc nhìn của nàng trong thoáng chốc', ['Thính giác', 'Thị giác', 'Xúc giác']) +
                group('Can thiệp nhân quả · Điều tiết tế ngộ và cảm xúc', ['Khiên dẫn', 'Cửu thải điều hòa', 'Đẳng lượng đại hoán']) +
                group('Khí vận · Giao dung, hồi quỹ và hồi phục', ['Khí vận giao dung', 'Hồi quỹ', 'Quy nguyên']) +
                group('Vận mệnh · Truy ngược liên hệ và dự kiến tương lai', ['Mạng lưới nhân quả', 'Dự báo vận mệnh', 'Quỹ đạo vận mệnh', 'Cảm ứng xuyên giới']) +
                (r?.['Ấn ký'] ? fold('Giải trừ liên hệ', skill('Hủy ấn')) : '') +
                fold(
                  'Lạc ấn và cho phép',
                  line('Lưu ấn', 'Để lại hình chiếu của nàng trong Đệ Nhị Thức Hải, mở khóa Truyền âm và các năng lực khác. Ấn ký không làm thay đổi ý nguyện của nàng.') +
                    line('Cho phép', 'Mượn giác quan và giao dung cần ước hẹn ngay tại chỗ. Ví dụ: “Lần này, chỉ cho ta nghe tiếng mưa mà nàng đang nghe, được không?” Nhận được hồi âm đồng ý rồi mới dùng.')
                );
            }
            if (viewing === 2 && pending) {
              page = activeInvite(g)
                ? card(
                    'Yêu ước hiện tại · ' + g['Yêu ước']['Loại'] + ' #' + g['Thứ tự'],
                    stageNote(g),
                    muted('Trước khi lượt này kết thúc không thể đổi bạn đồng hành hoặc mở một buổi khác.') + btn('Dừng lượt này', 'Dừng yêu ước', g['Thứ tự'])
                  )
                : card('Sự kiện đang diễn ra', 'Vui lòng hồi âm sự kiện phía trên trước, rồi mới chọn hoạt động tư giao.');
            } else if (viewing === 2) {
              const all = circle(g),
                id = all.includes(socialFocus) ? socialFocus : all.includes(g['Tiêu điểm']) ? g['Tiêu điểm'] : all[0],
                person = g['Nhân quả võng'][id];
              roleId = id;
              const name = (k) => g['Nhân quả võng'][k]['Họ tên'] + ' · ' + k;
              const roleForm = () =>
                level < 2
                  ? muted('Tu tập 5 lần mở khóa')
                  : '<div class="roleform"><label>Bạn đồng hành đóng vai<select data-partner>' +
                    all.map((k) => '<option value="' + k + '" ' + (k === id ? 'selected' : '') + '>' + e(name(k)) + '</option>').join('') +
                    '</select></label>' +
                    '<label>Thân phận của ta<input type="text" data-rolefield="mine" maxlength="60" placeholder="Ví dụ: Lữ khách ẩn danh tính"></label>' +
                    '<label>Thân phận bạn đồng hành<input type="text" data-rolefield="theirs" maxlength="60" placeholder="Ví dụ: Bà chủ quán trọ nhận ra ta"></label>' +
                    '<label>Tình huống mở màn (tùy chọn)<textarea data-rolefield="scene" maxlength="160" rows="3" placeholder="Đêm mưa đóng cửa tiệm, nàng đặt chiếc chìa khóa cuối cùng lên quầy."></textarea></label>' +
                    '<small data-role-error role="status"></small>' +
                    btn('Mời theo thiết lập', 'Đóng vai', id) +
                    '</div>';
              const list = all.filter((k) => [name(k), g['Nhân quả võng'][k]['Thân phận'], g['Nhân quả võng'][k]['Biệt danh riêng']].join(' ').toLowerCase().includes(socialQuery.toLowerCase()));
              if (socialOffset >= list.length) socialOffset = 0;
              const slice = list.slice(socialOffset, socialOffset + 8),
                ids = all.filter((k) => guests.has(k));
              const record = (k) => {
                const x = g['Nhân quả võng'][k],
                  b = g['Sổ tư giao']?.[k];
                return fold(
                  name(k) + ' · Khởi xướng ' + (b?.['Khởi xướng'] || 0) + ' lần · Hoàn thành ' + (b?.['Hoàn thành'] || 0) + ' lần',
                  line('Quan hệ', x['Tư giao'] || 'Chờ bổ sung') +
                    line('Biệt danh riêng', x['Biệt danh riêng'] || 'Dùng xưng hô thường ngày') +
                    line('Giao ước', x['Giao ước'] || 'Chưa ước hẹn') +
                    line('Kỷ niệm', x['Kỷ niệm'] || 'Chưa có') +
                    line('Đánh giá tháp', x['Đánh giá tháp'] || 'Chưa có') +
                    (b?.['Ghi chép'] || []).map(muted).join('')
                );
              };
              const run = (j, label, arg) => {
                const min = socialRanks[j],
                  why = level < min ? 'Tu tập ' + ranks[min][0] + ' lần mở khóa' : j === 3 && ids.length < 2 ? 'Chọn thêm ' + (2 - ids.length) + ' người nữa' : '';
                return btn(why || label, relationActs[j], arg, !!why);
              };
              const top = keys.filter((k) => g['Nhân quả võng'][k]['Tầng tháp'] >= 10).sort((a, b) => g['Nhân quả võng'][b]['Tầng tháp'] - g['Nhân quả võng'][a]['Tầng tháp']);
              page =
                muted('Chọn tên để dùng cho hoạt động đơn, đánh dấu tích để dùng cho trò chơi nhiều người. Bấm hoạt động là phát lời mời ngay, không cần hỏi trước trong chính văn.') +
                (pending && g['Yêu ước']?.['Mã số'] ? card('Đã gửi · ' + g['Yêu ước']['Loại'], 'Tin nhắn kế tiếp có thể chỉ gửi «Tiếp tục». Đợi đối phương hồi âm rồi hãy sắp xếp lượt sau.') : '') +
                (all.length
                  ? '<section class="slab"><h3>Danh sách tư giao　' +
                    all.length +
                    ' người</h3>' +
                    (all.length > 8 || socialQuery ? '<input type="search" placeholder="Họ tên, biệt danh riêng, thân phận hoặc mã số">' + btn('Tìm kiếm', 'Tìm tư giao') : '') +
                    slice
                      .map(
                        (k) =>
                          '<div class="pair">' +
                          btn((k === id ? '◆ ' : '') + name(k), 'Chọn bạn đồng hành', k) +
                          btn(guests.has(k) ? '☑ Đã chọn' : '☐ Chọn', 'Chọn thành viên', k).replace('<button ', '<button role="checkbox" aria-checked="' + guests.has(k) + '" ') +
                          '</div>'
                      )
                      .join('') +
                    (list.length > 8 ? btn('Trang trước', 'Trang tư giao', -8, !socialOffset) + btn('Trang sau', 'Trang tư giao', 8, socialOffset + 8 >= list.length) : '') +
                    (!slice.length ? muted('Không tìm thấy kết quả phù hợp, hãy xóa từ khóa rồi thử lại.') : '') +
                    '</section>' +
                    card(
                      'Bạn đồng hành hiện tại · ' + name(id),
                      person['Tư giao'] || 'Người đồng hành trong vòng',
                      muted(person['Giao ước'] || 'Gặp mặt rồi bàn chi tiết thêm.') +
                        run(0, 'Chỉ định yêu ước', id) +
                        run(1, 'Ngẫu nhiên lật bài', 0) +
                        muted('Lật bài sẽ mời ngẫu nhiên một người trong toàn bộ ' + all.length + ' người, không chịu ảnh hưởng bởi bộ lọc tìm kiếm.')
                    ) +
                    card('Đóng vai thân phận', 'Chọn bạn đồng hành, viết xuống thân phận mỗi người sẽ đóng vai.', roleForm()) +
                    grid([
                      card(
                        'Ái Lữ Tháp · ' + (person['Tầng tháp'] || 0) + ' lần đồng tu',
                        towerTitle(person['Tầng tháp'] || 0),
                        muted(person['Đánh giá tháp'] || 'Tháp linh sẽ dệt nên một màn huyễn cảnh dựa theo tâm ý của hai người.') + run(4, 'Mời đăng tháp', id)
                      ),
                    ]) +
                    card(
                      'Trò chơi hoàng đế · Đã chọn ' + ids.length + ' người',
                      ids.map(name).join(', ') || 'Hãy đánh dấu ít nhất hai thành viên ở phía trên.',
                      btn('Chọn tất cả', 'Chọn tất cả') +
                        btn('Xóa chọn', 'Bỏ chọn hết') +
                        run(3, 'Phân vai và mời', ids) +
                        muted('Từ ngươi và các thành viên đã chọn, rút ra một người chấp lệnh và hai người tiếp lệnh.')
                    )
                  : card('Danh sách tư giao tạm thời chưa có thành viên', 'Sau khi đôi bên xác nhận tư giao, danh sách sẽ ghi lại xưng hô của nhau.')) +
                (r && !r['Vào vòng'] && String(r['Họ tên'] || '').trim() ? card('Mời ngoài tháp · ' + r['Họ tên'], towerTitle(r['Tầng tháp'] || 0), run(4, 'Mời đăng tháp', g['Tiêu điểm'])) : '') +
                fold(
                  'Ái Lữ Tháp · Tích lũy đồng tu ' + g['Thành tích tháp'] + ' lần',
                  muted('Chọn người quen chưa vào vòng tại trang Nhân vật cũng có thể mời riêng nàng đăng tháp. Mười lần lưu danh, sau đó vẫn có thể đồng tu.') +
                    (top.map((k) => line(name(k), g['Nhân quả võng'][k]['Tầng tháp'] + ' lần · ' + (g['Nhân quả võng'][k]['Đánh giá tháp'] || 'Đã lưu danh'))).join('') ||
                      muted('Bảng tháp chưa có người đề danh.'))
                ) +
                '<h3>Ghi chép tư giao</h3>' +
                muted('Lưu 20 lần hồi âm gần nhất theo từng người, tổng số lần tiếp tục được cập nhật.') +
                (id ? record(id) : '') +
                fold(
                  'Thành viên khác và ghi chép cũ',
                  keys.filter((k) => k !== id && (g['Sổ tư giao']?.[k] || g['Nhân quả võng'][k]['Vào vòng'] || g['Nhân quả võng'][k]['Kỷ niệm'])).map(record).join('') ||
                    muted('Chưa có ghi chép nào')
                );
            }
            if (viewing === 3) {
              const intros = {
                'Thảo dược': 'Hộp ngọc khẽ hé, thoạt tiên thoảng một làn hương thanh đắng, kế đến mới là vị ngọt mật hoa. Linh dược tầm thường có thể ôn dưỡng kinh mạch, tiên thảo hiếm có biết đâu giúp Võ Hồn lột xác. Hãy xem nhánh này hợp giữ lại cho ai nhất.',
                'Đạo cụ': 'Sau tấm màn nhung cất giấu một mật khố. Dưới đáy hộp có thể đang nằm yên một chiếc nhẫn Hồn Đạo, cũng có thể là một đôi vòng đùi điểm chuông bạc. Nếu thần văn bừng sáng, ắt có khí linh cổ xưa đang chờ ngươi nhận chủ.',
                'Hồn linh': 'Nơi sâu thẳm thức hải vọng lên một tiếng đáp lời. Ngươi có thể giữ lại thanh âm này để nó đồng hành tu luyện cùng ngươi, cũng có thể chỉ dung nhập thiên phú của nó vào Võ Hồn.',
                'Hồn cốt': 'Trong văn cốt vẫn còn lưu lại hơi thở cuối cùng của Hồn thú. Bản lĩnh săn mồi, bay lượn hay hộ thân thuở trước của nó, có lẽ sẽ hóa thành Hồn kỹ tiếp theo của ngươi.',
                'Truyền thừa': 'Một trang tàn quyển, một đạo thần niệm, hoặc nét bút cuối cùng của bậc tiền bối lưu lại trước bình cảnh. Lần theo quỹ đạo Hồn lực bên trong, thử bước tiếp con đường còn dang dở ấy.',
              };
              const selected = drawPools.get(category),
                rows = tierLists.get(category),
                rate = odds(category)[level],
                lock = level < minRank[category];
              const current = prizes.find((x) => x[1] === g['Thưởng chờ chọn']),
                isSpirit = current?.[0] === 'Hồn linh';
              const results = selected.filter((x) => (!shownGrade || shownGrade === x[2]) && x.join(' ').toLowerCase().includes(query.toLowerCase()));
              if (pg >= results.length) pg = 0;
              const colorStrip = grades.map((t, j) => '<div class="swatch">' + badge(t) + '<b>' + pct(rate[j]) + '</b></div>').join('');
              const icons = [
                'M12 21V10M12 15Q1 15 3 4Q12 4 12 15M12 11Q12 2 21 3Q21 12 12 11',
                'M3 8L12 3L21 8V19H3ZM3 11H21M12 4V19M10 13H14',
                'M12 2Q20 9 17 13L21 10Q24 21 12 22Q1 21 4 11L7 15Q5 8 12 2ZM12 12Q5 20 12 21Q18 20 12 12',
                'M12 2L21 7L18 17L12 22L6 17L3 7ZM3 7L12 11L21 7M12 11V22',
                'M12 6Q7 2 2 4V18Q7 16 12 20Q17 16 22 18V4Q17 2 12 6V20',
              ];
              const stops = Array.from(drawPools, ([k], j) =>
                btn(k, 'Nhóm', k).replace('>' + e(k) + '</button>', '><svg aria-hidden="true" viewBox="0 0 24 24"><path d="' + icons[j] + '"/></svg>' + e(k) + '</button>')
              ).join('');
              if (g['Thưởng chờ chọn']) {
                page =
                  '<div class="reveal"><div class="eyebrow">Lượt thứ ' +
                  e(snapshot.ticket) +
                  '　·　Chờ xử lý ' +
                  (1 + (g['Hàng chờ đề cử'] || []).length) +
                  ' món　·　' +
                  (current ? e(current[0]) : 'Phần thưởng bản cũ') +
                  '</div><h3>' +
                  e(g['Thưởng chờ chọn']) +
                  '</h3>' +
                  (current ? badge(current[2]) : '') +
                  '<p>' +
                  e(current?.[4] || 'Phần thưởng này đã rút khỏi bể. Nếu muốn giữ lại, vui lòng nhận ở bản cũ trước.') +
                  '</p>' +
                  (isSpirit
                    ? grid([
                        card('Giữ lại ý chí', 'Hồn linh có tính cách, ký ức và giọng nói, có thể chủ động trò chuyện.', btn('Giữ lại ý chí hấp thu', 'Giữ lại ý chí', g['Thưởng chờ chọn'])),
                        card('Chỉ giữ sức mạnh', 'Dung nhập năng lực vào bản thân, không xuất hiện ý thức độc lập hay đối thoại.', btn('Chỉ hấp thu sức mạnh', 'Chỉ giữ sức mạnh', g['Thưởng chờ chọn'])),
                      ])
                    : btn('Nhận lấy', 'Nhận lấy', g['Thưởng chờ chọn'], !current)) +
                  btn('Bỏ đi', 'Bỏ đi', g['Thưởng chờ chọn']) +
                  muted(
                    isSpirit
                      ? 'Chắc chắn thành công · Sau khi chọn sẽ ghi ngay vào Hồn khế thức hải, không thể chọn lại.'
                      : 'Sau khi nhận lấy sẽ nhập sổ ở lượt kế tiếp. Bỏ đi cần xác nhận lại, không hoàn lượt rút.'
                  ) +
                  '</div>';
                if (pendingCount(g) >= 12 && !isSpirit)
                  page += muted('Chờ nhập sổ đã đầy. Có thể rút tiếp, phần thưởng đã rút vẫn được giữ lại. Chờ hội thoại kết toán xong rồi nhận.');
                page += muted('Rút tiếp sẽ tạm giữ phần thưởng hiện tại, xử lý xong món mới nhất sẽ tự động quay về món trước đó.');
              }
              page +=
                '<div class="pools">' +
                stops +
                '</div><section class="drawbox"><div class="pair"><h3>' +
                e(category) +
                '<small>' +
                selected.length +
                ' món</small></h3>' +
                e(ranks[level][1]) +
                '</div><div>' +
                e(intros[category]) +
                '</div><div class="swatches">' +
                colorStrip +
                '</div>' +
                (locked
                  ? muted('Tạm thời không thể quay thưởng · ' + e(String(locked)))
                  : lock
                    ? muted(category + ' chưa mở, đạt ' + ranks[minRank[category]][0] + ' lần tu tập để mở khóa.') + btn('Chuyển sang bể Đạo cụ', 'Nhóm', 'Đạo cụ')
                    : !left
                      ? muted('Đã hết lượt rút. Tu tập thêm ' + Math.min(next(g) - g['Tu tập'], 2 - (g['Tu tập'] % 2)) + ' lần sẽ nhận lượt kế tiếp.') + btn('Tới Thức hải ôn dưỡng', 'Trang', 0)
                      : btn((g['Thưởng chờ chọn'] ? 'Rút thêm lần nữa' : 'Rút một lần') + '　·　' + category + '　Còn ' + left + ' lượt', 'Quay thưởng', category)) +
                '</section>';
              page =
                muted(
                  'Nhận chủ +10 · Lập hồ sơ +' +
                    archiveIds(g).length +
                    ' · Thăng giai +' +
                    level +
                    ' · Tu tập +' +
                    (Math.floor(g['Tu tập'] / 2) + Math.floor(Math.max(0, g['Tu tập'] - 28) / 4)) +
                    ' · Ái Lữ Tháp +' +
                    (g['Thành tích tháp'] || 0) +
                    ' · Tư giao +' +
                    (g['Lượt tặng tư giao'] || 0) +
                    ' · Đã dùng ' +
                    g['Đã rút'] +
                    ' · Còn lại ' +
                    left
                ) + page;
              page +=
                fold(
                  'Quy tắc bể thưởng & xác suất theo giai đoạn',
                  line(
                    'Cách nhận lượt rút',
                    'Nhận chủ tặng mười lượt, mỗi mã nhân vật hợp lệ lập hồ sơ lần đầu cộng một lượt. Mỗi lần thăng giai, mỗi hai lần tu tập, mỗi buổi tư giao hoàn thành hoặc mỗi lần đồng tu trong tháp tặng một lượt. Sau khi mãn giai, mỗi bốn lần tu tập tặng thêm một lượt.'
                  ) +
                    line(
                      'Cách rút thưởng',
                      'Rút phẩm cấp trước, sau đó rút ngẫu nhiên đồng xác suất một món trong cùng phẩm cấp. Tìm kiếm và lọc không làm thay đổi xác suất. Rút trúng sẽ trừ một lượt ngay, có thể trùng lặp.'
                    ) +
                    odds(category)
                      .map((l, j) => muted(ranks[j][1] + (j < minRank[category] ? ' (Chưa mở)' : '') + '　' + l.map((n, b) => grades[b] + ' ' + pct(n)).join(' · ')))
                      .join('')
                ) +
                '<details class="catalog" ' +
                (bookOpen ? 'open' : '') +
                '><summary>Đồ giám ' +
                e(category) +
                ' · ' +
                selected.length +
                ' món</summary>' +
                btn('Tất cả', 'Phẩm cấp', '') +
                grades.map((t, j) => btn(t + ' ' + rows[j].length, 'Phẩm cấp', t)).join('') +
                '<div><input type="search" placeholder="Tên gọi, hiệu quả hoặc tiểu loại" aria-label="Tìm kiếm vật phẩm">' +
                btn('Tìm kiếm', 'Tìm thưởng') +
                '</div>' +
                muted('Khớp ' + results.length + ' món · Trang ' + (1 + pg / 8) + ' / ' + Math.max(1, Math.ceil(results.length / 8))) +
                btn('Trang trước', 'Trang thưởng', -8, pg === 0) +
                btn('Trang sau', 'Trang thưởng', 8, pg + 8 >= results.length) +
                grid(
                  results.slice(pg, pg + 8).map(([k, n, t, d, v]) => {
                    const j = grades.indexOf(t);
                    return card(n, v, badge(t) + ' ' + e(k === 'Hồn linh' ? 'Tất định hấp thu' : d) + ' · ' + (lock ? 'Chưa mở' : pct(rate[j] / rows[j].length)));
                  })
                ) +
                '</details>' +
                fold('Lịch sử rút thưởng gần đây', history.map(muted).join('') || muted('Chưa từng rút thưởng.'));
            }
            const advice =
              pending && g['Yêu ước']?.['Mã số']
                ? stageNote(g) + ' · ' + g['Sự kiện']
                : pending
                  ? 'Chờ hồi âm · ' + g['Sự kiện'] + '　Quay lại khung hội thoại gửi một tin nhắn để hoàn tất hành động này.'
                  : g['Thưởng chờ chọn']
                    ? 'Đang có phần thưởng chờ xử lý, có thể rút tiếp tại Bể thưởng.'
                    : pendingCount(g)
                      ? 'Phần thưởng đang chờ nhập sổ, sẽ giao nhận vào lượt hội thoại kế tiếp.'
                      : hot >= 5
                        ? 'Triều nhiệt sắp đầy, Tĩnh tức có thể giảm 3 điểm.'
                        : g['Tu tập'] === 0 && viewing !== 3
                          ? 'Mới nhận chủ, có thể sang thẳng Bể thưởng rút một lần hoặc ôn dưỡng trước.'
                          : '';

            box.innerHTML =
              '<section class="velvet"><div><span class="eyebrow">ÉTERNELLE　✧　' +
              e(ranks[level][1]) +
              '</span><h2>Vĩnh Hằng Chi Nhãn</h2><span class="verse">' +
              e(
                hot >= 5
                  ? 'Nụ hôn còn chưa kịp rơi xuống, nhịp tim đã loạn mất một nhịp.'
                  : hot >= 3
                    ? 'Hơi thở của nàng, đang dừng ngay bên môi ngươi.'
                    : 'Đêm rất sâu rồi, nụ hôn có thể chậm lại một chút.'
              ) +
              '</span></div>' +
              seal +
              '</section>' +
              '<div class="metrics">' +
              [['Mệnh lực', g['Mệnh lực'] + '/8'], ['Triều nhiệt', hot + '/6'], ['Có thể rút', left + ' lượt']]
                .map(([k, n]) => '<div>' + e(k) + ' <strong>' + e(n) + '</strong></div>')
                .join('') +
              '</div><nav>' +
              tabNames.map((x, i) => btn(x, 'Trang', i)).join('') +
              '</nav>' +
              (advice && !(viewing === 3 && g['Thưởng chờ chọn'] && !pending) ? '<div class="memo">' + e(advice) + '</div>' : '') +
              '<div class="err" role="status"></div>' +
              page +
              (viewing !== 0
                ? fold(
                    'Cẩm nang lối chơi · Trợ giúp trang hiện tại',
                    handbook.filter((_, i) => [0, 1, viewing + 1, 5].includes(i)).map(([h, items]) => fold(h, items.map(([k, txt]) => line(k, txt)).join(''))).join('')
                  )
                : '');
            const catalog = box.querySelector('.catalog');
            if (catalog) catalog.ontoggle = () => { if (box.contains(catalog)) bookOpen = catalog.open; };
            const input = box.querySelector('input[type="search"]');
            const partner = box.querySelector('[data-partner]');
            const fields = Array.from(box.querySelectorAll('[data-rolefield]')).filter((el) => el.dataset?.rolefield);
            const readRoles = () => Object.fromEntries(fields.map((el) => [el.dataset.rolefield, el.value.trim()]));
            if (partner) {
              partner.onchange = () => {
                socialFocus = partner.value;
                draw();
                box.querySelector('[data-partner]')?.focus?.({ preventScroll: true });
              };
              for (const el of fields) {
                el.value = drafts.get(roleId)?.[el.dataset.rolefield] || '';
                el.oninput = () => drafts.set(roleId, readRoles());
              }
            }
            if (input) {
              input.value = viewing === 3 ? query : viewing === 2 ? socialQuery : filter;
              input.onkeydown = (ev) => {
                if (ev.key === 'Enter') {
                  ev.preventDefault();
                  if (viewing === 2) { socialQuery = input.value.trim(); socialOffset = 0; draw(); return; }
                  if (viewing === 3) {
                    bookOpen = true;
                    query = input.value.trim();
                    pg = 0;
                  } else {
                    filter = input.value.trim();
                    offset = 0;
                  }
                  draw();
                }
              };
            }
            box.querySelectorAll('[data-idx]').forEach(
              (b) =>
                (b.onclick = async () => {
                  const [a, i] = actions[Number(b.dataset.idx)];
                  if (a === 'Chọn bạn đồng hành') { socialFocus = i; draw(); return; }
                  if (a === 'Chọn thành viên') { if (guests.has(i)) guests.delete(i); else guests.add(i); draw(); return; }
                  if (a === 'Chọn tất cả') { circle(g).forEach((k) => guests.add(k)); draw(); return; }
                  if (a === 'Bỏ chọn hết') { guests.clear(); draw(); return; }
                  if (a === 'Tìm tư giao') { socialQuery = input.value.trim(); socialOffset = 0; draw(); return; }
                  if (a === 'Trang tư giao') { socialOffset += i; draw(); return; }
                  if (a === 'Trang') {
                    bookOpen = false;
                    viewing = i;
                    draw();
                    if (i === 3) box.querySelector('.drawbox,.reveal')?.scrollIntoView?.({ block: 'nearest' });
                    else box.querySelector('nav')?.scrollIntoView?.({ block: 'nearest' });
                    return;
                  }
                  if (a === 'Phẩm cấp') { bookOpen = true; shownGrade = i; pg = 0; draw(); return; }
                  if (a === 'Nhóm') {
                    shownGrade = '';
                    category = i;
                    bookOpen = false;
                    query = '';
                    pg = 0;
                    draw();
                    return;
                  }
                  if (a === 'Tìm thưởng') {
                    bookOpen = true;
                    query = input.value.trim();
                    pg = 0;
                    draw();
                    return;
                  }
                  if (a === 'Trang thưởng') {
                    bookOpen = true;
                    pg += i;
                    draw();
                    return;
                  }
                  if (a === 'Tìm kiếm') {
                    filter = input.value.trim();
                    offset = 0;
                    draw();
                    return;
                  }
                  if (a === 'Chuyển trang') {
                    offset += i;
                    draw();
                    return;
                  }
                  const reason = disabledReason(kit);
                  if (reason) { box.querySelector('.err').textContent = String(reason); return; }
                  if (a === 'Dừng yêu ước' && b.textContent === 'Dừng lượt này') { b.textContent = 'Xác nhận dừng (không tặng lượt)'; return; }
                  if (a === 'Bỏ đi' && b.textContent === 'Bỏ đi') { b.textContent = 'Xác nhận bỏ (không hoàn lượt)'; return; }
                  if (a === 'Hủy ấn' && b.textContent === 'Hủy ấn') {
                    b.textContent = 'Xác nhận hủy ấn';
                    return;
                  }
                  b.disabled = true;
                  try {
                    const extra = a === 'Đóng vai' ? readRoles() : {};
                    if (a === 'Đóng vai' && (!extra.mine || !extra.theirs)) {
                      const msg = box.querySelector('[data-role-error]');
                      if (msg) msg.textContent = 'Vui lòng điền đầy đủ thân phận của cả hai trước khi mời.';
                      fields.find((el) => !el.value.trim())?.focus();
                      b.disabled = false;
                      return;
                    }
                    const res = await act(a, { i, ...snapshot, ...extra });
                    if (res?.ok === false) {
                      box.querySelector('.err').textContent = res.why;
                      b.disabled = false;
                    } else {
                      await syncBar();
                      if (box.contains?.(b)) b.disabled = false;
                    }
                  } catch (err) {
                    box.querySelector('.err').textContent = 'Vui lòng đối chiếu tầng mới nhất. ' + String(err);
                    b.disabled = false;
                  }
                })
            );
          }
          try { draw(); } catch (err) {
            console.error('[Vĩnh Hằng Chi Nhãn] Lỗi hiển thị', err);
            box.textContent = 'Vĩnh Hằng Chi Nhãn 9.9 · Không thể hiển thị tầng này, vui lòng chuyển về tầng AI mới nhất. Chi tiết: ' + String(err?.message || err);
          }
          return root;
        },
      },
    };
  },
};
registerDLExt('gf', def);
// DL-VN-REMOTE-END
