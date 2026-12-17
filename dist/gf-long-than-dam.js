// DL-VN-REMOTE gf-long-than-dam.js 2.3.18
const registerMvuSchema = typeof window.registerMvuSchema === 'function' ? window.registerMvuSchema.bind(window) : undefined;

const W = (() => { try { return window.parent && window.parent !== window && window.parent.document ? window.parent : window; } catch { return window; } })();
function registerDLExt(type, def) {
  const payload = { type, def, scriptWin: window, registerMvuSchema };
  if (W.DLExt && typeof W.DLExt.register === 'function') return W.DLExt.register(payload);
  (W.__DL_EXT_QUEUE__ || (W.__DL_EXT_QUEUE__ = [])).push(payload);
}

// ── Bàn tay vàng Huyết Mạch Long Thần Dâm (Kho thưởng 6 phẩm cấp phong phú · Tương tác nhận thưởng & rút thăm thuần túy · Từ ngữ chuẩn mực tự nhiên · Tinh bàn không khung chọn · Danh lục ảnh đại diện hai cột) ──
const ICON_PATH = 'M12 2.4l2.35 5.35 5.85.75-4.3 4.05 1.1 5.8L12 15.55 6.99 18.35l1.1-5.8-4.3-4.05 5.85-.75L12 2.4zM12 8.5a3.1 3.1 0 1 0 0 6.2 3.1 3.1 0 0 0 0-6.2z';
const STATUSBAR_STORE_KEY = 'dl-statusbar:v1';

const SILENT_BLOODLINE_TONES = [
  {
    'Tên gọi': 'Long Thần Huyết Mạch (Không tiếng hệ thống)',
    'Thiết lập': 'Long Thần Huyết Mạch (Không tiếng hệ thống)',
    'Tự xưng': 'Long Thần Huyết Mạch',
    'Xưng hô': 'Ký chủ',
    'Mô tả': 'Thiên phú huyết mạch bản thân bắt nguồn từ Long Thần sơ đại, không đặt bộ phận phục vụ hệ thống máy móc, chính văn không xuất hiện âm báo "Đinh".',
  },
];

const TIER_RANK = Object.freeze(['Trắng', 'Vàng', 'Tím', 'Đỏ', 'Kim', 'Thải']);
const TIER_COLOR = Object.freeze({
  'Trắng': '#F4F1EA',
  'Vàng': '#F2D46B',
  'Tím': '#C3A2F2',
  'Đỏ': '#F0565E',
  'Kim': '#F6D877',
  'Thải': '#FFE45C',
});

// Bảng xác suất sáu phẩm cấp cơ bản (tổng 100%; sau 35 lần rút chưa ra Thải mỗi lần rút tỷ lệ Thải tăng thêm +1%)
const LSY_BASE_ODDS = Object.freeze([
  ['Trắng', 22],
  ['Vàng', 30],
  ['Tím', 26],
  ['Đỏ', 13.5],
  ['Kim', 6.5],
  ['Thải', 2.0],
]);

const PREF_MODES = Object.freeze(['Cân bằng', 'Tu vi Hồn hoàn', 'Huyết mạch Hồn cốt', 'Kỳ trân Công pháp']);
const PREF_TO_GROUP = Object.freeze({
  'Cân bằng': null,
  'Tu vi Hồn hoàn': 'cult',
  'Huyết mạch Hồn cốt': 'blood',
  'Kỳ trân Công pháp': 'treasure',
});

// Bảng quy đổi dung luyện vật phẩm thừa chờ nhập sổ (mỗi đủ 100 điểm linh túy dung luyện lập tức quy đổi +1 lượt rút, giữ lại phần dư; kỳ vọng phân giải toàn bộ khoảng 0.67~0.74 < 1, triệt tiêu cày vé vô hạn)
const SMELT_POINTS = Object.freeze({
  'Trắng': 25,
  'Vàng': 40,
  'Tím': 65,
  'Đỏ': 100,
  'Kim': 200,
  'Thải': 300,
});
const WALLET_TIER_VAL = Object.freeze({
  'Trắng': 100,
  'Vàng': 500,
  'Tím': 2500,
  'Đỏ': 12000,
  'Kim': 60000,
  'Thải': 300000,
});

// ── Mười tám series × Sáu phẩm cấp kho thưởng đối xứng chuẩn chỉnh (3 nhóm thiên hướng × 6 series × 6 phẩm cấp = 108 mục, toàn bộ theo cấu trúc "Tên Series·Chuyên Danh") ──
// Thiên hướng đối xứng: cult=Tu vi Hồn hoàn(6 hệ 36 mục) | blood=Huyết mạch Hồn cốt(6 hệ 36 mục) | treasure=Kỳ trân Công pháp(6 hệ 36 mục); mỗi phẩm cấp đúng 18 mục
const LSY_REWARD_POOL = Object.freeze([
  // ══════════════════ Nhóm thứ nhất: Tu vi Hồn hoàn (cult · 6 series × 6 phẩm cấp = 36 mục) ══════════════════
  // [Series 01 · Phá Cảnh Long Đan] Phá quan tăng thẳng cấp bậc Hồn lực (đủ 6 cấp)
  { 'Tên gọi': 'Phá Cảnh Long Đan·Ôn Mạch Cố Nguyên', 'Phẩm cấp': 'Trắng', 'Nhóm': 'cult', 'Điểm rơi': 'Cấp bậc Hồn lực', 'Bậc sức mạnh': [1, 2, 3, 4, 5], 'Giải thích': 'Làm vững nền tảng Hồn lực hiện tại, tăng tốc tiến độ thăng cấp (từ cấp 100 trở lên giúp ổn định trạng thái Thần lực).' },
  { 'Tên gọi': 'Phá Cảnh Long Đan·Quán Thông Bách Hài', 'Phẩm cấp': 'Vàng', 'Nhóm': 'cult', 'Điểm rơi': 'Cấp bậc Hồn lực', 'Bậc sức mạnh': [1, 2, 3, 4, 5], 'Giải thích': 'Khi chưa kẹt bình cảnh Hồn hoàn, lập tức tăng thẳng 1 cấp Hồn lực.' },
  { 'Tên gọi': 'Phá Cảnh Long Đan·Thuần Dương Tẩy Tủy', 'Phẩm cấp': 'Tím', 'Nhóm': 'cult', 'Điểm rơi': 'Cấp bậc Hồn lực', 'Bậc sức mạnh': [1, 2, 3, 4, 5], 'Giải thích': 'Khi chưa kẹt bình cảnh Hồn hoàn, tăng thẳng 1~2 cấp Hồn lực.' },
  { 'Tên gọi': 'Phá Cảnh Long Đan·Xích Hoàng Phá Chướng', 'Phẩm cấp': 'Đỏ', 'Nhóm': 'cult', 'Điểm rơi': 'Cấp bậc Hồn lực', 'Bậc sức mạnh': [1, 2, 3, 4, 5], 'Giải thích': 'Rút trúng cộng ngay 12% nguyên túy huyết mạch; khi chưa kẹt Hồn hoàn tăng 2 cấp Hồn lực, nồng độ long mạch hiện tại +4.' },
  { 'Tên gọi': 'Phá Cảnh Long Đan·Thần Nguyên Đề Hồ', 'Phẩm cấp': 'Kim', 'Nhóm': 'cult', 'Điểm rơi': 'Cấp bậc Hồn lực', 'Bậc sức mạnh': [1, 2, 3, 4, 5], 'Giải thích': 'Rút trúng cộng ngay 20% nguyên túy huyết mạch; khi chưa kẹt Hồn hoàn tăng 2~3 cấp, nồng độ long mạch hiện tại +5.' },
  { 'Tên gọi': 'Phá Cảnh Long Đan·Cửu Thải Đăng Thần', 'Phẩm cấp': 'Thải', 'Nhóm': 'cult', 'Điểm rơi': 'Cấp bậc Hồn lực', 'Bậc sức mạnh': [1, 2, 3, 4, 5], 'Giải thích': 'Cộng ngay 30% nguyên túy; khi chưa kẹt hoàn tăng 3 cấp (từ cấp 100 tăng 1 cấp), long mạch hiện tại +5, thức tỉnh +1.' },

  // [Series 02 · Tôi Hoàn Long Tủy] Bù đắp chỗ khuyết và đồng loạt tăng niên hạn toàn bộ Hồn hoàn của mọi Võ Hồn (đủ 6 cấp, xóa bỏ tình trạng hoàn Vàng Tím thấp cấp so le)
  { 'Tên gọi': 'Tôi Hoàn Long Tủy·Bách Niên Linh Hoa', 'Phẩm cấp': 'Trắng', 'Nhóm': 'cult', 'Điểm rơi': 'Hồn hoàn', 'Bậc sức mạnh': [1, 2, 3, 4, 5], 'Giải thích': 'Ưu tiên tăng +600 năm cho Hồn hoàn có niên hạn thấp nhất hiện tại, toàn bộ các Hồn hoàn còn lại mỗi hoàn +200 năm.' },
  { 'Tên gọi': 'Tôi Hoàn Long Tủy·Thiên Niên Long Huyết', 'Phẩm cấp': 'Vàng', 'Nhóm': 'cult', 'Điểm rơi': 'Hồn hoàn', 'Bậc sức mạnh': [1, 2, 3, 4, 5], 'Giải thích': 'Ưu tiên nâng Hồn hoàn thấp nhất chưa đạt nghìn năm lên hoàn Tím nghìn năm, các Hồn hoàn còn lại mỗi hoàn +400 năm.' },
  { 'Tên gọi': 'Tôi Hoàn Long Tủy·Ngũ Thiên Thăng Linh', 'Phẩm cấp': 'Tím', 'Nhóm': 'cult', 'Điểm rơi': 'Hồn hoàn', 'Bậc sức mạnh': [1, 2, 3, 4, 5], 'Giải thích': 'Ưu tiên tăng +6000 năm cho Hồn hoàn có niên hạn thấp nhất hiện tại, toàn bộ Hồn hoàn trên thân đồng loạt +1000 năm.' },
  { 'Tên gọi': 'Tôi Hoàn Long Tủy·Vạn Niên Huyền Hắc', 'Phẩm cấp': 'Đỏ', 'Nhóm': 'cult', 'Điểm rơi': 'Hồn hoàn', 'Bậc sức mạnh': [1, 2, 3, 4, 5], 'Giải thích': 'Ưu tiên nâng thẳng Hồn hoàn thấp nhất chưa đạt vạn năm lên hoàn Đen vạn năm (nếu đều đã đạt vạn năm thì toàn bộ các hoàn mỗi hoàn +1 vạn năm).' },
  { 'Tên gọi': 'Tôi Hoàn Long Tủy·Thập Vạn Tinh Hồng', 'Phẩm cấp': 'Kim', 'Nhóm': 'cult', 'Điểm rơi': 'Hồn hoàn', 'Bậc sức mạnh': [2, 3, 4, 5], 'Giải thích': 'Ưu tiên nâng thẳng Hồn hoàn thấp nhất chưa đạt mười vạn năm lên hoàn Đỏ mười vạn năm (nếu đều đã đạt thì toàn bộ các hoàn mỗi hoàn +3 vạn năm).' },
  { 'Tên gọi': 'Tôi Hoàn Long Tủy·Hung Thú Cam Kim', 'Phẩm cấp': 'Thải', 'Nhóm': 'cult', 'Điểm rơi': 'Hồn hoàn', 'Bậc sức mạnh': [2, 3, 4, 5], 'Giải thích': 'Ưu tiên nâng Hồn hoàn thấp nhất lên hoàn Cam Kim hai mươi vạn năm, toàn bộ Hồn hoàn còn lại đồng loạt +5 vạn năm.' },

  // [Series 03 · Huyết Mạch Thần Hoàn] Luân phiên phụ ma toàn bộ Hồn hoàn và hoàn triệu năm Thần ban (đủ 6 cấp, không khóa chết vào một Hồn hoàn đơn lẻ)
  { 'Tên gọi': 'Huyết Mạch Thần Hoàn·Khí Huyết Dẫn Tử', 'Phẩm cấp': 'Trắng', 'Nhóm': 'cult', 'Điểm rơi': 'Hồn hoàn', 'Bậc sức mạnh': [1, 2, 3, 4, 5], 'Giải thích': 'Giảm tiêu hao Hồn lực khi thi triển toàn bộ Hồn kỹ, nâng cao tổng thể độ ăn khớp giữa bản thân và các Hồn hoàn.' },
  { 'Tên gọi': 'Huyết Mạch Thần Hoàn·Kim Văn Sơ Ngưng', 'Phẩm cấp': 'Vàng', 'Nhóm': 'cult', 'Điểm rơi': 'Hồn hoàn', 'Bậc sức mạnh': [1, 2, 3, 4, 5], 'Giải thích': 'Luân phiên phụ ma sát thương chấn động Khí huyết cho kỹ năng Hồn hoàn chưa phụ ma (nếu đã đủ thì toàn bộ các hoàn +1500 năm).' },
  { 'Tên gọi': 'Huyết Mạch Thần Hoàn·Ngân Văn Phụ Ma', 'Phẩm cấp': 'Tím', 'Nhóm': 'cult', 'Điểm rơi': 'Hồn hoàn', 'Bậc sức mạnh': [1, 2, 3, 4, 5], 'Giải thích': 'Phụ gia hiệu ứng xuyên thấu nguyên tố cho toàn bộ Hồn kỹ công kích, đồng thời tăng niên hạn toàn bộ Hồn hoàn trên thân thêm +2000 năm.' },
  { 'Tên gọi': 'Huyết Mạch Thần Hoàn·Thất Thải Ngưng Hoàn', 'Phẩm cấp': 'Đỏ', 'Nhóm': 'cult', 'Điểm rơi': 'Hồn hoàn', 'Bậc sức mạnh': [1, 2, 3, 4, 5], 'Giải thích': 'Ngưng tụ hoặc cường hóa một viên hoàn huyết mạch Long Thần vận hành bằng Khí huyết, không chiếm ô Hồn hoàn thông thường.' },
  { 'Tên gọi': 'Huyết Mạch Thần Hoàn·Thần Tứ Kim Hoàn', 'Phẩm cấp': 'Kim', 'Nhóm': 'cult', 'Điểm rơi': 'Hồn hoàn', 'Bậc sức mạnh': [1, 2, 3, 4, 5], 'Giải thích': 'Sinh ra một viên Hồn hoàn Thần ban có niên hạn cao nhất theo giới hạn chịu đựng của cơ thể (nếu không thiếu hoàn thì nâng niên hạn hoàn thấp nhất).' },
  { 'Tên gọi': 'Huyết Mạch Thần Hoàn·Bách Vạn Long Hoàng', 'Phẩm cấp': 'Thải', 'Nhóm': 'cult', 'Điểm rơi': 'Hồn hoàn', 'Bậc sức mạnh': [3, 4, 5], 'Giải thích': 'Nâng một viên Hồn hoàn chưa đạt triệu năm lên hoàn Xán Kim triệu năm (có thể nâng dần từng hoàn cho tới trọn bộ hoàn Kim).' },

  // [Series 04 · Đoán Hồn Thần Tinh] Bước nhảy sáu cảnh giới Biển Tinh Thần (đủ 6 cấp)
  { 'Tên gọi': 'Đoán Hồn Thần Tinh·Linh Thông Thanh Tâm', 'Phẩm cấp': 'Trắng', 'Nhóm': 'cult', 'Điểm rơi': 'Tinh thần lực', 'Bậc sức mạnh': [1, 2, 3, 4, 5], 'Giải thích': 'Xoa dịu mệt mỏi tinh thần, tăng nhẹ điểm Tinh thần lực và nâng cao độ tập trung khi tu luyện.' },
  { 'Tên gọi': 'Đoán Hồn Thần Tinh·Linh Hải Trừng Minh', 'Phẩm cấp': 'Vàng', 'Nhóm': 'cult', 'Điểm rơi': 'Tinh thần lực', 'Bậc sức mạnh': [1, 2, 3, 4, 5], 'Giải thích': 'Mở rộng dung lượng biển tinh thần, tăng rõ rệt điểm Tinh thần lực và phạm vi cảm nhận môi trường xung quanh.' },
  { 'Tên gọi': 'Đoán Hồn Thần Tinh·Linh Uyên Ngưng Tủy', 'Phẩm cấp': 'Tím', 'Nhóm': 'cult', 'Điểm rơi': 'Tinh thần lực', 'Bậc sức mạnh': [1, 2, 3, 4, 5], 'Giải thích': 'Tăng mạnh điểm Tinh thần lực, đồng thời giảm tiêu hao khi sử dụng kỹ năng hệ tinh thần.' },
  { 'Tên gọi': 'Đoán Hồn Thần Tinh·Linh Vực Động Vi', 'Phẩm cấp': 'Đỏ', 'Nhóm': 'cult', 'Điểm rơi': 'Tinh thần lực', 'Bậc sức mạnh': [2, 3, 4, 5], 'Giải thích': 'Thúc đẩy Tinh thần lực đột phá lên Linh Vực Cảnh, tăng cường sức phòng ngự trước ảo thuật và xung kích tinh thần.' },
  { 'Tên gọi': 'Đoán Hồn Thần Tinh·Thần Nguyên Vô Hà', 'Phẩm cấp': 'Kim', 'Nhóm': 'cult', 'Điểm rơi': 'Tinh thần lực', 'Bậc sức mạnh': [2, 3, 4, 5], 'Giải thích': 'Tăng vọt lượng lớn điểm Tinh thần lực và miễn nhiễm phần lớn kỹ năng khống chế tinh thần.' },
  { 'Tên gọi': 'Đoán Hồn Thần Tinh·Long Thần Thức Hải', 'Phẩm cấp': 'Thải', 'Nhóm': 'cult', 'Điểm rơi': 'Tinh thần lực', 'Bậc sức mạnh': [2, 3, 4, 5], 'Giải thích': 'Nâng cấp toàn diện đẳng cấp biển tinh thần và giới hạn sinh mệnh lực, cường độ tinh thần đạt mức đỉnh cao cùng bậc.' },

  // [Series 05 · Ngưng Hạch Nguyên Tinh] Hệ thống tiến cấp ba Hồn hạch Đan điền · Lồng ngực · Mi tâm (đủ 6 cấp, thăng giai cân bằng đa hạch)
  { 'Tên gọi': 'Ngưng Hạch Nguyên Tinh·Đan Điền Ôn Toàn', 'Phẩm cấp': 'Trắng', 'Nhóm': 'cult', 'Điểm rơi': 'Khác', 'Bậc sức mạnh': [1, 2, 3, 4, 5], 'Giải thích': 'Ôn dưỡng vòng xoáy Hồn lực nơi đan điền, tăng tốc độ tự hồi phục Hồn lực khi minh tưởng thường ngày và trong chiến đấu.' },
  { 'Tên gọi': 'Ngưng Hạch Nguyên Tinh·Khí Huyết Lô Tâm', 'Phẩm cấp': 'Vàng', 'Nhóm': 'cult', 'Điểm rơi': 'Khác', 'Bậc sức mạnh': [1, 2, 3, 4, 5], 'Giải thích': 'Ôn dưỡng vòng xoáy huyết khí nơi lồng ngực, tăng tốc độ tự hồi phục thể lực và Khí huyết khi chiến đấu kéo dài.' },
  { 'Tên gọi': 'Ngưng Hạch Nguyên Tinh·Âm Dương Qua Lưu', 'Phẩm cấp': 'Tím', 'Nhóm': 'cult', 'Điểm rơi': 'Khác', 'Bậc sức mạnh': [1, 2, 3, 4, 5], 'Giải thích': 'Đả thông tuần hoàn ba vị trí hạch tâm đan điền, lồng ngực và mi tâm, giảm mạnh độ khó khi ngưng kết đa Hồn hạch về sau.' },
  { 'Tên gọi': 'Ngưng Hạch Nguyên Tinh·Kim Long Huyết Hạch', 'Phẩm cấp': 'Đỏ', 'Nhóm': 'cult', 'Điểm rơi': 'Khác', 'Bậc sức mạnh': [2, 3, 4, 5], 'Giải thích': 'Thúc đẩy ngưng thành Hồn hạch thứ nhất theo thứ tự (nếu đã ngưng thành thì củng cố nâng cấp hiệu suất hồi khí của toàn bộ Hồn hạch hiện có).' },
  { 'Tên gọi': 'Ngưng Hạch Nguyên Tinh·Song Toàn Long Hạch', 'Phẩm cấp': 'Kim', 'Nhóm': 'cult', 'Điểm rơi': 'Khác', 'Bậc sức mạnh': [3, 4, 5], 'Giải thích': 'Ngưng kết Song Hồn Hạch âm dương bổ trợ (nếu đã có hai hạch thì thúc đẩy Hồn hạch tinh thần thứ ba nơi mi tâm đạt cộng hưởng tam hạch).' },
  { 'Tên gọi': 'Ngưng Hạch Nguyên Tinh·Cửu Thải Thần Hạch', 'Phẩm cấp': 'Thải', 'Nhóm': 'cult', 'Điểm rơi': 'Khác', 'Bậc sức mạnh': [3, 4, 5], 'Giải thích': 'Thăng hoa đồng bộ toàn bộ Hồn hạch trong cơ thể thành Thần hạch Long Thần chín màu, tăng mạnh sức bền và tổng uy lực kỹ năng.' },

  // [Series 06 · Ngộ Đạo Long Chương] Thần mâu thấu hiểu và lĩnh ngộ pháp tắc (đủ 6 cấp)
  { 'Tên gọi': 'Ngộ Đạo Long Chương·Bách Chiến Linh Giác', 'Phẩm cấp': 'Trắng', 'Nhóm': 'cult', 'Điểm rơi': 'Tinh thần lực', 'Bậc sức mạnh': [1, 2, 3, 4, 5], 'Giải thích': 'Tăng nhẹ điểm Tinh thần lực, đẩy nhanh tốc độ phản xạ ứng biến khi cận chiến giao đấu.' },
  { 'Tên gọi': 'Ngộ Đạo Long Chương·Tử Cực Quan Vi', 'Phẩm cấp': 'Vàng', 'Nhóm': 'cult', 'Điểm rơi': 'Tinh thần lực', 'Bậc sức mạnh': [1, 2, 3, 4, 5], 'Giải thích': 'Cường hóa thị lực động và Tinh thần lực, dễ dàng nhìn rõ quỹ đạo di chuyển tốc độ cao và ám khí của đối thủ.' },
  { 'Tên gọi': 'Ngộ Đạo Long Chương·Nguyên Tố Thông Minh', 'Phẩm cấp': 'Tím', 'Nhóm': 'cult', 'Điểm rơi': 'Tinh thần lực', 'Bậc sức mạnh': [1, 2, 3, 4, 5], 'Giải thích': 'Đào sâu lý giải đặc tính các loại nguyên tố, nâng cao độ chính xác khi tung Hồn kỹ và sự mượt mà khi liên chiêu.' },
  { 'Tên gọi': 'Ngộ Đạo Long Chương·Vọng Xuyên Thu Thủy', 'Phẩm cấp': 'Đỏ', 'Nhóm': 'cult', 'Điểm rơi': 'Tinh thần lực', 'Bậc sức mạnh': [1, 2, 3, 4, 5], 'Giải thích': 'Tăng mạnh Tinh thần lực và nhãn lực, có thể nhìn thấu ngụy trang ảo tượng và tìm ra sơ hở chiêu thức của đối thủ.' },
  { 'Tên gọi': 'Ngộ Đạo Long Chương·Pháp Tắc Sơ Ấn', 'Phẩm cấp': 'Kim', 'Nhóm': 'cult', 'Điểm rơi': 'Tinh thần lực', 'Bậc sức mạnh': [2, 3, 4, 5], 'Giải thích': 'Sớm nắm giữ kỹ xảo vận dụng không gian và nguyên tố cao giai, tăng cường uy áp tinh thần và năng lực khống chế chiến trường.' },
  { 'Tên gọi': 'Ngộ Đạo Long Chương·Thời Không Bản Nguyên', 'Phẩm cấp': 'Thải', 'Nhóm': 'cult', 'Điểm rơi': 'Tinh thần lực', 'Bậc sức mạnh': [3, 4, 5], 'Giải thích': 'Nắm giữ sâu sắc quy luật không gian và thời gian, mở rộng vượt bậc phạm vi dò xét tinh thần và năng lực dự đoán chiến đấu.' },

  // ══════════════════ Nhóm thứ hai: Huyết mạch Hồn cốt (blood · 6 series × 6 phẩm cấp = 36 mục) ══════════════════
  // [Series 07 · Long Mạch Nguyên Huyết] Tăng tốc nguyên túy phản tổ long mạch và tinh lọc huyết mạch (đủ 6 cấp, rút trúng tăng ngay thanh nguyên túy thúc đẩy phá bậc)
  { 'Tên gọi': 'Long Mạch Nguyên Huyết·Phàm Lân Sơ Tỉnh', 'Phẩm cấp': 'Trắng', 'Nhóm': 'blood', 'Điểm rơi': 'Võ Hồn', 'Bậc sức mạnh': [1, 2, 3, 4, 5], 'Giải thích': 'Rút trúng cộng ngay 10% nguyên túy huyết mạch, sau khi hấp thu trong chính văn nồng độ huyết mạch Long tộc hiện tại +3.' },
  { 'Tên gọi': 'Long Mạch Nguyên Huyết·Chân Long Đề Thuần', 'Phẩm cấp': 'Vàng', 'Nhóm': 'blood', 'Điểm rơi': 'Võ Hồn', 'Bậc sức mạnh': [1, 2, 3, 4, 5], 'Giải thích': 'Rút trúng cộng ngay 16% nguyên túy huyết mạch, sau khi hấp thu trong chính văn nồng độ huyết mạch Long tộc hiện tại +4.' },
  { 'Tên gọi': 'Long Mạch Nguyên Huyết·Cổ Long Tinh Huyết', 'Phẩm cấp': 'Tím', 'Nhóm': 'blood', 'Điểm rơi': 'Võ Hồn', 'Bậc sức mạnh': [1, 2, 3, 4, 5], 'Giải thích': 'Rút trúng cộng ngay 24% nguyên túy huyết mạch, sau khi hấp thu nồng độ huyết mạch Long tộc hiện tại +5 và cường tráng Khí huyết.' },
  { 'Tên gọi': 'Long Mạch Nguyên Huyết·Song Vương Nguyên Tủy', 'Phẩm cấp': 'Đỏ', 'Nhóm': 'blood', 'Điểm rơi': 'Võ Hồn', 'Bậc sức mạnh': [1, 2, 3, 4, 5], 'Giải thích': 'Rút trúng cộng ngay 35% nguyên túy huyết mạch, sau khi hấp thu nồng độ long mạch hiện tại +5 và cường hóa nguyên tố cùng Khí huyết.' },
  { 'Tên gọi': 'Long Mạch Nguyên Huyết·Tổ Long Thánh Huyết', 'Phẩm cấp': 'Kim', 'Nhóm': 'blood', 'Điểm rơi': 'Võ Hồn', 'Bậc sức mạnh': [1, 2, 3, 4, 5], 'Giải thích': 'Rút trúng cộng ngay 50% nguyên túy huyết mạch, sau khi hấp thu nồng độ long mạch hiện tại +5 và tăng 1 tầng độ thức tỉnh.' },
  { 'Tên gọi': 'Long Mạch Nguyên Huyết·Cửu Thải Thủy Nguyên', 'Phẩm cấp': 'Thải', 'Nhóm': 'blood', 'Điểm rơi': 'Võ Hồn', 'Bậc sức mạnh': [1, 2, 3, 4, 5], 'Giải thích': 'Rút trúng cộng ngay 75% nguyên túy huyết mạch, sau khi hấp thu nồng độ long mạch hiện tại +5, tầng thức tỉnh +1 và cường hóa long uy.' },

  // [Series 08 · Võ Hồn Thuế Biến] Quét phẩm chất toàn bộ Võ Hồn và tiến hóa ngang bằng phó Võ Hồn yếu nhất (đủ 6 cấp, kiêm cả Song sinh / Tam sinh Võ Hồn)
  { 'Tên gọi': 'Võ Hồn Thuế Biến·Ôn Dưỡng Linh Lộ', 'Phẩm cấp': 'Trắng', 'Nhóm': 'blood', 'Điểm rơi': 'Võ Hồn', 'Bậc sức mạnh': [1, 2, 3, 4, 5], 'Giải thích': 'Bảo dưỡng đồng bộ toàn bộ Võ Hồn bản thân, giúp việc chuyển đổi, triệu hồi và duy trì Võ Hồn nhẹ nhàng thuận tay hơn.' },
  { 'Tên gọi': 'Võ Hồn Thuế Biến·Cố Bản Nguyên Dịch', 'Phẩm cấp': 'Vàng', 'Nhóm': 'blood', 'Điểm rơi': 'Võ Hồn', 'Bậc sức mạnh': [1, 2, 3, 4, 5], 'Giải thích': 'Sửa chữa khuyết điểm nhỏ bẩm sinh của toàn bộ Võ Hồn bản thân, đồng bộ nâng cao cộng hưởng công thủ cơ bản của từng Võ Hồn.' },
  { 'Tên gọi': 'Võ Hồn Thuế Biến·Tẩy Lễ Quỳnh Tương', 'Phẩm cấp': 'Tím', 'Nhóm': 'blood', 'Điểm rơi': 'Võ Hồn', 'Bậc sức mạnh': [1, 2, 3, 4, 5], 'Giải thích': 'Cường hóa chuyên sâu kết cấu toàn bộ Võ Hồn bản thân, đồng bộ nâng cao uy lực Võ Hồn Chân Thân và kỹ năng cốt lõi.' },
  { 'Tên gọi': 'Võ Hồn Thuế Biến·Đỉnh Cấp Khế Ấn', 'Phẩm cấp': 'Đỏ', 'Nhóm': 'blood', 'Điểm rơi': 'Võ Hồn', 'Bậc sức mạnh': [1, 2, 3, 4], 'Giải thích': 'Ưu tiên nâng Võ Hồn có phẩm chất thấp nhất chưa đạt Đỉnh cấp lên Đỉnh cấp (nếu đều đã đạt thì cường hóa uy lực toàn bộ Võ Hồn).' },
  { 'Tên gọi': 'Võ Hồn Thuế Biến·Thần Cấp Nguyên Chủng', 'Phẩm cấp': 'Kim', 'Nhóm': 'blood', 'Điểm rơi': 'Võ Hồn', 'Bậc sức mạnh': [1, 2, 3, 4, 5], 'Giải thích': 'Ưu tiên nâng Võ Hồn có phẩm chất thấp nhất chưa đạt Thần cấp lên Thần cấp (nếu đều đã đạt thì cường hóa bản nguyên toàn bộ Võ Hồn).' },
  { 'Tên gọi': 'Võ Hồn Thuế Biến·Siêu Thần Tạo Hóa', 'Phẩm cấp': 'Thải', 'Nhóm': 'blood', 'Điểm rơi': 'Võ Hồn', 'Bậc sức mạnh': [1, 2, 3, 4, 5], 'Giải thích': 'Cộng ngay 25% nguyên túy; ưu tiên tiến hóa Võ Hồn chưa đạt Siêu Thần cấp lên Siêu Thần cấp, long mạch hiện tại +5.' },

  // [Series 09 · Chân Long Hồn Cốt] Bảy đại bộ vị (Đầu / Thân mình / Tứ chi / Ngoại phụ) bù khuyết thông minh và kéo bằng điểm yếu nhất (đủ 6 cấp, vĩnh biệt chênh lệch so le)
  { 'Tên gọi': 'Chân Long Hồn Cốt·Bách Mạch Ôn Cốt', 'Phẩm cấp': 'Trắng', 'Nhóm': 'blood', 'Điểm rơi': 'Hồn cốt', 'Bậc sức mạnh': [1, 2, 3, 4, 5], 'Giải thích': 'Khi chưa có Hồn cốt sẽ ngưng tụ khối long cốt nghìn năm đầu tiên; nếu đã có thì toàn bộ Hồn cốt đang trang bị mỗi khối +1000 năm.' },
  { 'Tên gọi': 'Chân Long Hồn Cốt·Linh Tủy Tôi Cốt', 'Phẩm cấp': 'Vàng', 'Nhóm': 'blood', 'Điểm rơi': 'Hồn cốt', 'Bậc sức mạnh': [1, 2, 3, 4, 5], 'Giải thích': 'Khi chưa có Hồn cốt sẽ ngưng tụ khối long cốt ba nghìn năm đầu tiên; nếu đã có thì toàn bộ Hồn cốt đang trang bị mỗi khối +3000 năm.' },
  { 'Tên gọi': 'Chân Long Hồn Cốt·Vạn Niên Huyền Cốt', 'Phẩm cấp': 'Tím', 'Nhóm': 'blood', 'Điểm rơi': 'Hồn cốt', 'Bậc sức mạnh': [1, 2, 3, 4, 5], 'Giải thích': 'Ưu tiên bổ sung vị trí còn trống bằng long cốt vạn năm; nếu bảy vị trí đã đủ thì nâng thẳng khối Hồn cốt thấp nhất lên vạn năm.' },
  { 'Tên gọi': 'Chân Long Hồn Cốt·Long Vương Nguyên Cốt', 'Phẩm cấp': 'Đỏ', 'Nhóm': 'blood', 'Điểm rơi': 'Hồn cốt', 'Bậc sức mạnh': [2, 3, 4, 5], 'Giải thích': 'Ưu tiên bổ sung vị trí còn trống bằng long cốt năm vạn năm; nếu đã đủ thì nâng khối thấp nhất lên năm vạn năm hoặc toàn bộ +1.5 vạn năm.' },
  { 'Tên gọi': 'Chân Long Hồn Cốt·Thập Vạn Thần Cốt', 'Phẩm cấp': 'Kim', 'Nhóm': 'blood', 'Điểm rơi': 'Hồn cốt', 'Bậc sức mạnh': [2, 3, 4, 5], 'Giải thích': 'Ưu tiên bổ sung vị trí còn trống bằng long cốt mười vạn năm; nếu đã đủ thì nâng thẳng khối thấp nhất lên mười vạn năm hoặc toàn bộ +3 vạn năm.' },
  { 'Tên gọi': 'Chân Long Hồn Cốt·Cửu Thải Thần Trang', 'Phẩm cấp': 'Thải', 'Nhóm': 'blood', 'Điểm rơi': 'Hồn cốt', 'Bậc sức mạnh': [1, 2, 3, 4, 5], 'Giải thích': 'Ưu tiên ngưng tụ Ngoại phụ Hồn cốt hoặc cốt chính hai mươi vạn năm; nếu đã đủ thì nâng khối thấp nhất lên hai mươi vạn năm và toàn bộ +5 vạn năm.' },

  // [Series 10 · Long Vương Bí Ấn] Ấn ký thiên phú truyền thừa chín đại Long Vương (đủ 6 cấp)
  { 'Tên gọi': 'Long Vương Bí Ấn·Bách Thú Uy Nhiếp', 'Phẩm cấp': 'Trắng', 'Nhóm': 'blood', 'Điểm rơi': 'Năng lực thiên phú', 'Bậc sức mạnh': [1, 2, 3, 4, 5], 'Giải thích': 'Mang sẵn khí tức Long tộc thuần chính, khi đối mặt Hồn thú thường và đối thủ Thú Võ Hồn có thể làm suy yếu khí thế của chúng.' },
  { 'Tên gọi': 'Long Vương Bí Ấn·Kim Long Hộ Lân', 'Phẩm cấp': 'Vàng', 'Nhóm': 'blood', 'Điểm rơi': 'Năng lực thiên phú', 'Bậc sức mạnh': [1, 2, 3, 4, 5], 'Giải thích': 'Khi chịu đòn, bề mặt cơ thể tự động sinh ra một lớp hộ thuẫn vảy rồng, tăng sức phòng ngự vật lý và nguyên tố.' },
  { 'Tên gọi': 'Long Vương Bí Ấn·Ngân Long Thân Hòa', 'Phẩm cấp': 'Tím', 'Nhóm': 'blood', 'Điểm rơi': 'Năng lực thiên phú', 'Bậc sức mạnh': [1, 2, 3, 4, 5], 'Giải thích': 'Nhận được độ thân hòa toàn nguyên tố Thủy Hỏa Thổ Phong Quang Minh Hắc Ám, tăng sát thương và kháng tính kỹ năng nguyên tố.' },
  { 'Tên gọi': 'Long Vương Bí Ấn·Thời Không Long Mâu', 'Phẩm cấp': 'Đỏ', 'Nhóm': 'blood', 'Điểm rơi': 'Năng lực thiên phú', 'Bậc sức mạnh': [2, 3, 4, 5], 'Giải thích': 'Nhận thiên phú cảm nhận không gian, sớm phát hiện dao động không gian và nâng cao tỷ lệ né tránh cự ly ngắn.' },
  { 'Tên gọi': 'Long Vương Bí Ấn·Quang Ám Thánh Tài', 'Phẩm cấp': 'Kim', 'Nhóm': 'blood', 'Điểm rơi': 'Năng lực thiên phú', 'Bậc sức mạnh': [2, 3, 4, 5], 'Giải thích': 'Đồng thời nhận hai thiên phú thuộc tính Quang Minh thanh tẩy và Hắc Ám ăn mòn, có thể chuyển đổi tùy chiến cuộc.' },
  { 'Tên gọi': 'Long Vương Bí Ấn·Phá Diệt Sáng Sinh', 'Phẩm cấp': 'Thải', 'Nhóm': 'blood', 'Điểm rơi': 'Năng lực thiên phú', 'Bậc sức mạnh': [3, 4, 5], 'Giải thích': 'Đồng thời nhận hai thiên phú bị động là Phá hoại cao giai và Hồi phục sinh mệnh cao giai, kiêm toàn đầu ra lẫn tự lành.' },

  // [Series 11 · Long Khu Tôi Thể] Tiến hóa nhục thân long khu bị động vĩnh viễn (đủ 6 cấp, điểm rơi đổi thành Năng lực thiên phú vĩnh viễn tránh hết hạn tạm thời và bị ghi đè)
  { 'Tên gọi': 'Long Khu Tôi Thể·Dịch Cân Hoạt Lạc', 'Phẩm cấp': 'Trắng', 'Nhóm': 'blood', 'Điểm rơi': 'Năng lực thiên phú', 'Bậc sức mạnh': [1, 2, 3, 4, 5], 'Giải thích': 'Cường hóa vĩnh viễn độ dẻo dai và sức bền cơ bắp toàn thân, giảm tiêu hao thể lực khi cận chiến.' },
  { 'Tên gọi': 'Long Khu Tôi Thể·Đoán Cốt Như Cương', 'Phẩm cấp': 'Vàng', 'Nhóm': 'blood', 'Điểm rơi': 'Năng lực thiên phú', 'Bậc sức mạnh': [1, 2, 3, 4, 5], 'Giải thích': 'Cường hóa vĩnh viễn độ cứng xương cốt toàn thân, nâng giới hạn sức mạnh thuần túy và khả năng chịu đòn trực diện.' },
  { 'Tên gọi': 'Long Khu Tôi Thể·Hàn Thử Tị Dịch', 'Phẩm cấp': 'Tím', 'Nhóm': 'blood', 'Điểm rơi': 'Năng lực thiên phú', 'Bậc sức mạnh': [1, 2, 3, 4, 5], 'Giải thích': 'Tăng vĩnh viễn sức đề kháng bị động của nhục thân trước băng giá cực hàn và hỏa diễm cực nhiệt.' },
  { 'Tên gọi': 'Long Khu Tôi Thể·Băng Hỏa Long Khu', 'Phẩm cấp': 'Đỏ', 'Nhóm': 'blood', 'Điểm rơi': 'Năng lực thiên phú', 'Bậc sức mạnh': [1, 2, 3, 4, 5], 'Giải thích': 'Nâng vĩnh viễn đẳng cấp phòng ngự nhục thân, đồng thời nhận tỷ lệ giảm sát thương bị động cao với hệ Thủy và hệ Hỏa.' },
  { 'Tên gọi': 'Long Khu Tôi Thể·Kim Cương Long Thể', 'Phẩm cấp': 'Kim', 'Nhóm': 'blood', 'Điểm rơi': 'Năng lực thiên phú', 'Bậc sức mạnh': [2, 3, 4, 5], 'Giải thích': 'Đúc thành thân rồng cường hãn cấp Hung thú mười vạn năm, tăng vĩnh viễn lượng lớn giới hạn Khí huyết và bộc phát cận chiến.' },
  { 'Tên gọi': 'Long Khu Tôi Thể·Bất Diệt Thần Khu', 'Phẩm cấp': 'Thải', 'Nhóm': 'blood', 'Điểm rơi': 'Năng lực thiên phú', 'Bậc sức mạnh': [2, 3, 4, 5], 'Giải thích': 'Tu thành thể chất Long Thần bất diệt chín màu, trọng thương có thể tự lành cực nhanh, đồng thời giảm miễn sát thương toàn hệ vĩnh viễn.' },

  // [Series 12 · Bạn Sinh Long Linh] Chúc phúc bản nguyên Thụy thú Hung thú (đủ 6 cấp, dùng chung mọi giai đoạn bổ sung kho thưởng cao giai đầu game)
  { 'Tên gọi': 'Bạn Sinh Long Linh·Tầm Bảo Linh Tị', 'Phẩm cấp': 'Trắng', 'Nhóm': 'blood', 'Điểm rơi': 'Năng lực thiên phú', 'Bậc sức mạnh': [1, 2, 3, 4, 5], 'Giải thích': 'Nâng cao năng lực cảm ứng đối với linh thảo hiếm và khoáng sản bảo vật, ra ngoài thám hiểm dễ tìm thấy bảo vật hơn.' },
  { 'Tên gọi': 'Bạn Sinh Long Linh·Thúy Ma Linh Ảnh', 'Phẩm cấp': 'Vàng', 'Nhóm': 'blood', 'Điểm rơi': 'Năng lực thiên phú', 'Bậc sức mạnh': [1, 2, 3, 4, 5], 'Giải thích': 'Khi tấn công cận thân phụ gia thêm sát thương xuyên giáp đâm thủng, dễ dàng đánh vỡ phòng ngự đối thủ hơn.' },
  { 'Tên gọi': 'Bạn Sinh Long Linh·Băng Thiên Tuyết Hồn', 'Phẩm cấp': 'Tím', 'Nhóm': 'blood', 'Điểm rơi': 'Năng lực thiên phú', 'Bậc sức mạnh': [1, 2, 3, 4, 5], 'Giải thích': 'Khi đòn đánh trúng mục tiêu kèm hiệu ứng băng sương làm chậm, giảm tốc độ di chuyển và vận chuyển Hồn lực của đối thủ.' },
  { 'Tên gọi': 'Bạn Sinh Long Linh·Đế Hoàng Thụy Khí', 'Phẩm cấp': 'Đỏ', 'Nhóm': 'blood', 'Điểm rơi': 'Năng lực thiên phú', 'Bậc sức mạnh': [1, 2, 3, 4, 5], 'Giải thích': 'Nhận gia trì khí vận Thụy thú, tăng xác suất đột phá tu luyện và tăng thiện cảm của Hồn thú dành cho ngươi.' },
  { 'Tên gọi': 'Bạn Sinh Long Linh·Tà Nhãn Bạo Quân', 'Phẩm cấp': 'Kim', 'Nhóm': 'blood', 'Điểm rơi': 'Năng lực thiên phú', 'Bậc sức mạnh': [1, 2, 3, 4, 5], 'Giải thích': 'Nhận một thủ đoạn công kích tia tinh thần cường lực, thời khắc then chốt có thể gây thương thế nặng cho cường địch.' },
  { 'Tên gọi': 'Bạn Sinh Long Linh·Thâm Hải Ma Kình', 'Phẩm cấp': 'Thải', 'Nhóm': 'blood', 'Điểm rơi': 'Năng lực thiên phú', 'Bậc sức mạnh': [1, 2, 3, 4, 5], 'Giải thích': 'Tăng vọt sức mạnh thuần túy cơ thể, đồng thời cường hóa rõ rệt uy lực kỹ năng thuộc tính Thủy và Lôi.' },

  // ══════════════════ Nhóm thứ ba: Kỳ trân Công pháp (treasure · 6 series × 6 phẩm cấp = 36 mục) ══════════════════
  // [Series 13 · Hợp Hoan Kỳ Trân] Trợ hứng tình thú song tu và xúc tác cung văn (đủ 6 cấp, hỗ trợ một chạm đưa thẳng vào Hành trang)
  { 'Tên gọi': 'Hợp Hoan Kỳ Trân·Noãn Ngọc Lan Cao', 'Phẩm cấp': 'Trắng', 'Nhóm': 'treasure', 'Điểm rơi': 'Hành trang', 'Hạng mục': 'Kỳ trân', 'Bậc sức mạnh': [1, 2, 3, 4, 5], 'Giải thích': 'Cao dưỡng da trợ hứng song tu, cùng nữ bạn đồng hành tắm chung thoa lên giúp mịn da, dịu căng thẳng và tăng thiện cảm.' },
  { 'Tên gọi': 'Hợp Hoan Kỳ Trân·Long Văn Linh Nhưỡng', 'Phẩm cấp': 'Vàng', 'Nhóm': 'treasure', 'Điểm rơi': 'Hành trang', 'Hạng mục': 'Đan dược', 'Bậc sức mạnh': [1, 2, 3, 4, 5], 'Giải thích': 'Rượu trái cây trợ hứng song tu, cùng nữ bạn đồng hành uống vào dễ nhập cuộc hơn và đẩy nhanh tích lũy dương nguyên song tu.' },
  { 'Tên gọi': 'Hợp Hoan Kỳ Trân·Túy Tiên Nhuyễn Hương', 'Phẩm cấp': 'Tím', 'Nhóm': 'treasure', 'Điểm rơi': 'Hành trang', 'Hạng mục': 'Kỳ trân', 'Bậc sức mạnh': [1, 2, 3, 4, 5], 'Giải thích': 'Hương xông phòng ngủ trợ hứng, đốt lên khiến thân thể nữ bạn đồng hành mềm nhũn động tình, dễ buông bỏ dè dặt phòng bị.' },
  { 'Tên gọi': 'Hợp Hoan Kỳ Trân·Phượng Tủy Xuân Lộ', 'Phẩm cấp': 'Đỏ', 'Nhóm': 'treasure', 'Điểm rơi': 'Hành trang', 'Hạng mục': 'Kỳ trân', 'Bậc sức mạnh': [1, 2, 3, 4, 5], 'Giải thích': 'Linh dịch phụ trợ song tu, dùng khi giao hợp thân mật giúp tăng thêm tiến độ long văn tử cung ngay trong lượt đó.' },
  { 'Tên gọi': 'Hợp Hoan Kỳ Trân·Long Diên Hợp Hoan', 'Phẩm cấp': 'Kim', 'Nhóm': 'treasure', 'Điểm rơi': 'Hành trang', 'Hạng mục': 'Tiên phẩm', 'Bậc sức mạnh': [1, 2, 3, 4, 5], 'Giải thích': 'Chất xúc tác song tu cao cấp, sau khi sử dụng nâng rõ rệt hiệu quả phản bổ tu vi và nặn thể của lần song tu đó.' },
  { 'Tên gọi': 'Hợp Hoan Kỳ Trân·Cửu Thải Đồng Tâm', 'Phẩm cấp': 'Thải', 'Nhóm': 'treasure', 'Điểm rơi': 'Hành trang', 'Hạng mục': 'Tiên phẩm', 'Bậc sức mạnh': [1, 2, 3, 4, 5], 'Giải thích': 'Bổ phẩm song tu đỉnh cấp, cả hai cùng sử dụng giúp tăng vọt thu hoạch tu vi và huyết mạch của lần song tu đó.' },

  // [Series 14 · Hồng Nhan Tín Vật] Trang phục phụ kiện định tình chí bảo tặng nữ bạn đồng hành (đủ 6 cấp, hỗ trợ một chạm đưa thẳng vào Hành trang)
  { 'Tên gọi': 'Hồng Nhan Tín Vật·Ôn Ngọc Phát Trâm', 'Phẩm cấp': 'Trắng', 'Nhóm': 'treasure', 'Điểm rơi': 'Hành trang', 'Hạng mục': 'Kỳ trân', 'Bậc sức mạnh': [1, 2, 3, 4, 5], 'Giải thích': 'Trâm ngọc ôn nhuận khắc hoa văn rồng tinh xảo, tặng nữ bạn đồng hành cài lên giúp tăng độ thiện cảm và thân mật.' },
  { 'Tên gọi': 'Hồng Nhan Tín Vật·Giao Tiêu Nhuyễn Thường', 'Phẩm cấp': 'Vàng', 'Nhóm': 'treasure', 'Điểm rơi': 'Hành trang', 'Hạng mục': 'Kỳ trân', 'Bậc sức mạnh': [1, 2, 3, 4, 5], 'Giải thích': 'Nội y tơ lụa mỏng nhẹ nửa trong suốt mặc sát thân, tặng nữ bạn đồng hành mặc vào càng tôn dáng vẻ quyến rũ và tình thú.' },
  { 'Tên gọi': 'Hồng Nhan Tín Vật·Long Lân Hương Nang', 'Phẩm cấp': 'Tím', 'Nhóm': 'treasure', 'Điểm rơi': 'Hành trang', 'Hạng mục': 'Khí vật', 'Bậc sức mạnh': [1, 2, 3, 4, 5], 'Giải thích': 'Túi thơm mang theo người thấm đẫm hơi thở nhân vật chính, tặng nữ bạn đồng hành đeo vào khiến nàng ngày thường dễ nhớ nhung ngươi hơn.' },
  { 'Tên gọi': 'Hồng Nhan Tín Vật·Băng Tàm Nghê Thường', 'Phẩm cấp': 'Đỏ', 'Nhóm': 'treasure', 'Điểm rơi': 'Hành trang', 'Hạng mục': 'Khí vật', 'Bậc sức mạnh': [1, 2, 3, 4, 5], 'Giải thích': 'Váy dài tuyệt mỹ dệt từ tơ tằm băng, tặng nữ bạn đồng hành mặc vào vừa đẹp đẽ vừa đỡ được đòn công kích cấp vạn năm.' },
  { 'Tên gọi': 'Hồng Nhan Tín Vật·Nghịch Lân Phượng Thoa', 'Phẩm cấp': 'Kim', 'Nhóm': 'treasure', 'Điểm rơi': 'Hành trang', 'Hạng mục': 'Thần khí', 'Bậc sức mạnh': [1, 2, 3, 4, 5], 'Giải thích': 'Trâm cài tinh xảo chế tác từ vảy ngược chân long, tặng nữ bạn đồng hành đeo lên có thể gánh thay nàng một đòn chí mạng.' },
  { 'Tên gọi': 'Hồng Nhan Tín Vật·Long Hậu Thần Miện', 'Phẩm cấp': 'Thải', 'Nhóm': 'treasure', 'Điểm rơi': 'Hành trang', 'Hạng mục': 'Thần khí', 'Bậc sức mạnh': [1, 2, 3, 4, 5], 'Giải thích': 'Vương miện Long Hậu chín màu lộng lẫy, tặng bạn lữ cốt lõi đội lên giúp tăng vọt khí vận và khả năng phòng hộ cho nàng.' },

  // [Series 15 · Thiên Tài Tiên Phẩm] Thánh dược trị thương và tiên thảo Băng Hỏa Lưỡng Nghi (đủ 6 cấp, hỗ trợ một chạm đưa thẳng vào Hành trang)
  { 'Tên gọi': 'Thiên Tài Tiên Phẩm·Bách Thảo Hồi Nguyên', 'Phẩm cấp': 'Trắng', 'Nhóm': 'treasure', 'Điểm rơi': 'Hành trang', 'Hạng mục': 'Đan dược', 'Bậc sức mạnh': [1, 2, 3, 4, 5], 'Giải thích': 'Đan dược trị thương hồi phục thông dụng, uống vào nhanh chóng khôi phục Khí huyết tổn hao và Hồn lực tiêu hao.' },
  { 'Tên gọi': 'Thiên Tài Tiên Phẩm·Cửu Chuyển Cố Bản', 'Phẩm cấp': 'Vàng', 'Nhóm': 'treasure', 'Điểm rơi': 'Hành trang', 'Hạng mục': 'Đan dược', 'Bậc sức mạnh': [1, 2, 3, 4, 5], 'Giải thích': 'Đan dược trị thương cao cấp, chữa lành nhanh nội thương ám tật và khôi phục Khí huyết cùng Tinh thần lực về mức tối đa.' },
  { 'Tên gọi': 'Thiên Tài Tiên Phẩm·Bát Giác Huyền Băng', 'Phẩm cấp': 'Tím', 'Nhóm': 'treasure', 'Điểm rơi': 'Hành trang', 'Hạng mục': 'Tiên phẩm', 'Bậc sức mạnh': [1, 2, 3, 4, 5], 'Giải thích': 'Linh thảo quý hiếm thuộc tính hàn, uống vào giúp thanh tẩy tạp chất trong cơ thể và cường hóa Hồn lực thuộc tính Băng, Thủy.' },
  { 'Tên gọi': 'Thiên Tài Tiên Phẩm·Sinh Linh Quỳnh Tương', 'Phẩm cấp': 'Đỏ', 'Nhóm': 'treasure', 'Điểm rơi': 'Hành trang', 'Hạng mục': 'Tiên phẩm', 'Bậc sức mạnh': [1, 2, 3, 4, 5], 'Giải thích': 'Linh dịch sinh mệnh nồng độ cao, có thể chữa lành Võ Hồn tổn thương hoặc chữa khỏi trọng thương ám tật hiểm nghèo trên người bạn lữ.' },
  { 'Tên gọi': 'Thiên Tài Tiên Phẩm·Khởi La Uất Kim', 'Phẩm cấp': 'Kim', 'Nhóm': 'treasure', 'Điểm rơi': 'Hành trang', 'Hạng mục': 'Tiên phẩm', 'Bậc sức mạnh': [1, 2, 3, 4, 5], 'Giải thích': 'Tiên thảo tiến hóa quý hiếm, tự dùng hay tặng bạn lữ đều giúp cải thiện thể chất và thúc đẩy Võ Hồn tiến hóa.' },
  { 'Tên gọi': 'Thiên Tài Tiên Phẩm·Tương Tư Đoạn Trường', 'Phẩm cấp': 'Thải', 'Nhóm': 'treasure', 'Điểm rơi': 'Hành trang', 'Hạng mục': 'Tiên phẩm', 'Bậc sức mạnh': [1, 2, 3, 4, 5], 'Giải thích': 'Tiên thảo cứu mạng đỉnh cấp, tự dùng hoặc tặng bạn lữ chí ái đều chữa khỏi trọng thương hấp hối và cường hóa Võ Hồn.' },

  // [Series 16 · Long Tộc Bí Truyền] Thân pháp luyện thể và chiến kỹ tâm pháp (đủ 6 cấp, chưa học thì lĩnh hội, đã học tự động thăng tầng tới viên mãn)
  { 'Tên gọi': 'Long Tộc Bí Truyền·Du Long Thân Pháp', 'Phẩm cấp': 'Trắng', 'Nhóm': 'treasure', 'Điểm rơi': 'Công pháp', 'Bậc sức mạnh': [1, 2, 3, 4, 5], 'Giải thích': 'Bộ pháp né tránh và truy kích cận chiến (chưa học thì lĩnh hội, đã học thì nâng cấp cảnh giới thành thục).' },
  { 'Tên gọi': 'Long Tộc Bí Truyền·Chân Long Kình Khí', 'Phẩm cấp': 'Vàng', 'Nhóm': 'treasure', 'Điểm rơi': 'Công pháp', 'Bậc sức mạnh': [1, 2, 3, 4, 5], 'Giải thích': 'Kỹ xảo phát lực hợp lưu giữa Khí huyết và Hồn lực (chưa học thì lĩnh hội, đã học thì tiến thêm một tầng uy lực).' },
  { 'Tên gọi': 'Long Tộc Bí Truyền·Kim Long Bá Thể', 'Phẩm cấp': 'Tím', 'Nhóm': 'treasure', 'Điểm rơi': 'Công pháp', 'Bậc sức mạnh': [1, 2, 3, 4, 5], 'Giải thích': 'Công pháp luyện thể tăng Khí huyết và sức mạnh (đã học thì thăng tầng và nâng cao hiệu suất hồi khí hằng ngày).' },
  { 'Tên gọi': 'Long Tộc Bí Truyền·Phá Tà Long Trảo', 'Phẩm cấp': 'Đỏ', 'Nhóm': 'treasure', 'Điểm rơi': 'Công pháp', 'Bậc sức mạnh': [1, 2, 3, 4, 5], 'Giải thích': 'Bí kỹ Long Trảo sát thương cao chuyên phá giáp vỡ thuẫn (chưa học thì lĩnh hội, đã học thì tấn thăng Đại Thành Viên Mãn).' },
  { 'Tên gọi': 'Long Tộc Bí Truyền·Cửu Diệu Long Hoàng', 'Phẩm cấp': 'Kim', 'Nhóm': 'treasure', 'Điểm rơi': 'Công pháp', 'Bậc sức mạnh': [2, 3, 4, 5], 'Giải thích': 'Sát chiêu bộc phát vượt cấp dung hợp nguyên tố và Khí huyết (đã học thì tiếp tục thăng tầng nâng cao hệ số bội suất).' },
  { 'Tên gọi': 'Long Tộc Bí Truyền·Long Thần Thổ Nạp', 'Phẩm cấp': 'Thải', 'Nhóm': 'treasure', 'Điểm rơi': 'Công pháp', 'Bậc sức mạnh': [1, 2, 3, 4, 5], 'Giải thích': 'Tâm pháp tu luyện tự vận chuyển đỉnh cấp, đẩy nhanh tu luyện và hồi phục Hồn lực dài lâu vượt bậc (đã học thì thăng đầy tầng).' },

  // [Series 17 · Long Uy Lĩnh Vực] Tiến hóa từng bậc trên cùng một tuyến chính Lĩnh vực Long Thần (đủ 6 cấp, nâng cấp tại chỗ không để lại lĩnh vực yếu thừa)
  { 'Tên gọi': 'Long Uy Lĩnh Vực·Nhiếp Thú Khí Trường', 'Phẩm cấp': 'Trắng', 'Nhóm': 'treasure', 'Điểm rơi': 'Lĩnh vực', 'Bậc sức mạnh': [1, 2, 3, 4, 5], 'Giải thích': 'Khai mở sơ hình khí trường Long uy xua đuổi độc trùng dã thú cấp thấp (nếu đã có lĩnh vực hệ Long thì mở rộng phạm vi).' },
  { 'Tên gọi': 'Long Uy Lĩnh Vực·Chiến Ý Long Cương', 'Phẩm cấp': 'Vàng', 'Nhóm': 'treasure', 'Điểm rơi': 'Lĩnh vực', 'Bậc sức mạnh': [1, 2, 3, 4, 5], 'Giải thích': 'Ngưng tụ hộ cương Khí huyết quanh thân ba trượng tăng công thủ (nếu đã có lĩnh vực hệ Long thì nâng cấp giảm tiêu hao và tăng gia trì).' },
  { 'Tên gọi': 'Long Uy Lĩnh Vực·Chân Long Trấn Áp', 'Phẩm cấp': 'Tím', 'Nhóm': 'treasure', 'Điểm rơi': 'Lĩnh vực', 'Bậc sức mạnh': [1, 2, 3, 4, 5], 'Giải thích': 'Tiến hóa thành lĩnh vực áp chế phạm vi, suy yếu chiến lực Thú Võ Hồn và Hồn thú quanh thân (nếu đã có thì nâng uy lực).' },
  { 'Tên gọi': 'Long Uy Lĩnh Vực·Thượng Vị Long Vực', 'Phẩm cấp': 'Đỏ', 'Nhóm': 'treasure', 'Điểm rơi': 'Lĩnh vực', 'Bậc sức mạnh': [2, 3, 4, 5], 'Giải thích': 'Nâng cấp lĩnh vực bản thân thành Lĩnh vực Long uy thượng vị, làm chậm rõ rệt tốc độ vận chuyển Hồn lực của địch trong phạm vi.' },
  { 'Tên gọi': 'Long Uy Lĩnh Vực·Vạn Long Triều Tông', 'Phẩm cấp': 'Kim', 'Nhóm': 'treasure', 'Điểm rơi': 'Lĩnh vực', 'Bậc sức mạnh': [3, 4, 5], 'Giải thích': 'Tiến hóa lĩnh vực bản thân thành Lĩnh vực Long Vương cao giai, suy yếu toàn diện quần địch và tăng cường kỹ năng hệ Long của bản thân.' },
  { 'Tên gọi': 'Long Uy Lĩnh Vực·Cửu Thải Thần Vực', 'Phẩm cấp': 'Thải', 'Nhóm': 'treasure', 'Điểm rơi': 'Lĩnh vực', 'Bậc sức mạnh': [3, 4, 5], 'Giải thích': 'Tiến hóa tối thượng lĩnh vực bản thân thành Lĩnh vực nguyên tố Cửu Thải cấp Thần, tăng vọt toàn nguyên tố và áp chế quần địch.' },

  // [Series 18 · Long Đoán Trọng Bảo] Tư lương trữ vật, chiến khải toàn thân / Đấu khải bổ sung từng bộ vị thành bộ thăng bậc chữ và Thần khí hộ đạo (đủ 6 cấp)
  { 'Tên gọi': 'Long Đoán Trọng Bảo·Phong Dụ Kim Hạp', 'Phẩm cấp': 'Trắng', 'Nhóm': 'treasure', 'Điểm rơi': 'Ví tiền', 'Bậc sức mạnh': [1, 2, 3, 4, 5], 'Giải thích': 'Hộp tiền chất đầy ngân lượng, quy đổi trực tiếp thành Kim Hồn Tệ hoặc Liên Bang Tệ theo thời đại hiện tại bỏ vào ví tiền.' },
  { 'Tên gọi': 'Long Đoán Trọng Bảo·Long Văn Đạo Giới', 'Phẩm cấp': 'Vàng', 'Nhóm': 'treasure', 'Điểm rơi': 'Hành trang', 'Hạng mục': 'Khí vật', 'Bậc sức mạnh': [1, 2, 3, 4, 5], 'Giải thích': 'Nhẫn Hồn đạo trữ vật không gian dung lượng lớn (nếu đã có nhẫn trữ vật thì tự động mở rộng không gian và tăng cường liễm tức bảo quản).' },
  { 'Tên gọi': 'Long Đoán Trọng Bảo·Thiên Đoán Long Giáp', 'Phẩm cấp': 'Tím', 'Nhóm': 'treasure', 'Điểm rơi': 'Khác', 'Hạng mục': 'Khí vật', 'Bậc sức mạnh': [1, 2, 3, 4, 5], 'Giải thích': 'Bộ phận chiến giáp vảy rồng rèn nghìn lần, ưu tiên bổ sung vị trí thiếu của chiến giáp toàn thân / Đấu khải Nhất tự, nếu đã đủ bộ thì thăng giai.' },
  { 'Tên gọi': 'Long Đoán Trọng Bảo·Linh Đoán Dực Khải', 'Phẩm cấp': 'Đỏ', 'Nhóm': 'treasure', 'Điểm rơi': 'Khác', 'Hạng mục': 'Khí vật', 'Bậc sức mạnh': [1, 2, 3, 4, 5], 'Giải thích': 'Bộ phận chiến khải kim loại hữu linh, ưu tiên bổ sung vị trí thiếu của chiến giáp toàn thân / Đấu khải Nhị đến Tam tự, nếu đã đủ thì nâng chất liệu.' },
  { 'Tên gọi': 'Long Đoán Trọng Bảo·Thiên Đoán Thần Khải', 'Phẩm cấp': 'Kim', 'Nhóm': 'treasure', 'Điểm rơi': 'Khác', 'Hạng mục': 'Thần khí', 'Bậc sức mạnh': [1, 2, 3, 4, 5], 'Giải thích': 'Bộ phận thần khải thiên đoán, bổ sung đầu thân tứ chi ghép thành trọn bộ Đấu khải Tứ tự / Long khải cấp Thần, nếu đã đủ tiếp tục thăng giai.' },
  { 'Tên gọi': 'Long Đoán Trọng Bảo·Long Thần Lệ Trụy', 'Phẩm cấp': 'Thải', 'Nhóm': 'treasure', 'Điểm rơi': 'Khác', 'Hạng mục': 'Thần khí', 'Bậc sức mạnh': [1, 2, 3, 4, 5], 'Giải thích': 'Thần khí bảo mệnh đỉnh cấp (có thể trợ giúp Đấu khải tấn thăng Thần trang Lục tự), triệt tiêu trọng thương tất tử và liên tục hồi phục tinh thần.' },
]);

const POOL_NAME_SET = new Set(LSY_REWARD_POOL.map((x) => x['Tên gọi']));
const POOL_SERIES_LIST = Object.freeze([...new Set(LSY_REWARD_POOL.map((x) => x['Tên gọi'].split('·')[0]))]);

// Thất tinh Thức Hải (bán kính 74, bán kính chữ 105, bảo đảm khoảng cách giữa vòng tròn và chữ rộng rãi và không có bất kỳ khung chọn tiêu điểm nào)

const STAR_NODES = Object.freeze(
  [
    {
      idx: 1,
      short: 'Song tu phản bổ',
      name: 'Đệ nhất tinh · Song tu phản bổ',
      desc: 'Khi giao hợp song tu, hồn lực, tinh thần lực và khí huyết của hai bên cùng tăng trưởng; thực lực nữ phương càng mạnh thì phản bổ càng hậu hĩnh, đồng thời tích lũy lượt quỹ tặng huyết mạch.',
    },
    {
      idx: 2,
      short: 'Tử cung long văn',
      name: 'Đệ nhị tinh · Tử cung long văn',
      desc: 'Mỗi lần giao hợp sâu sẽ khắc sâu tử cung long văn; khi đạt 100%, mặc định giữ trọn vẹn nhân cách độc lập và kiêu ngạo, chuyển hóa thành sức hút sinh lý cực mạnh cùng bản nguyên trầm luân, và mở khóa trọng lễ riêng.',
    },
    {
      idx: 3,
      short: 'Tử khế bài tha',
      name: 'Đệ tam tinh · Tử khế bài tha',
      desc: 'Sau khi nuốt long tinh hoặc nội xạ, bản năng sinh lý chỉ nhận một mình nhân vật chính, bài xích mạnh mẽ người khác giới; theo số lần sẽ nâng tầm dung nhan cùng dáng ngực mông.',
    },
    {
      idx: 4,
      short: 'Dị hương thôi tình',
      name: 'Đệ tứ tinh · Dị hương thôi tình',
      desc: 'Tự mang u hương và song hiệu long tinh, thân cận thường ngày khiến bạn lữ say đắm; áp sát đối địch sẽ khơi dậy tình dục làm suy yếu hồn lực, áp chế vượt bậc tăng theo huyết mạch và tinh thần lực.',
    },
    {
      idx: 5,
      short: 'Long đồng khi man',
      name: 'Đệ ngũ tinh · Long đồng khi man',
      desc: 'Trong chính văn thúc giục long đồng bóp méo nhận thức của kẻ cùng bậc và người có tinh thần lực không vượt xa bản thân, khiến khổ chủ coi thân mật là chuyện thường, nổi dục chỉ vào ảo mộng tự tiết mà không lưu dấu vết.',
    },
    {
      idx: 6,
      short: 'Tầm bảo huyễn hóa',
      name: 'Đệ lục tinh · Tầm bảo huyễn hóa',
      desc: 'Năng lực huyễn hóa bắt nguồn từ Tầm Bảo Thú; trong chính văn có thể tự do thay đổi ngoại hình, vóc dáng và dao động khí tức để tiềm nhập hoặc thoát thân, theo bậc huyết mạch tăng tiến đến dưới Thần Vương khó lòng nhận ra.',
    },
    {
      idx: 7,
      short: 'Xuyên toa thời không',
      name: 'Đệ thất tinh · Xuyên toa thời không',
      desc: 'Năng lực không gian bắt nguồn từ Thời Không Chi Trùng; trong chính văn có thể mở khe nứt không gian không tốn hao, tự do qua lại các thời đại Đấu La và Thần Giới.',
    },
  ].map((s, i) => {
    const rad = ((-90 + (i * 360) / 7) * Math.PI) / 180;
    const cos = Math.cos(rad);
    const sin = Math.sin(rad);
    const x = Number((cos * 68).toFixed(1));
    const y = Number((sin * 68).toFixed(1));
    const hPad = Math.abs(cos) > 0.35 ? Math.sign(cos) * 9 : 0;
    const vPad = sin > 0.7 ? 5.5 : (sin < -0.9 ? -2 : 3.5);
    const lx = Number((cos * 101 + hPad).toFixed(1));
    const ly = Number((sin * 96 + vPad).toFixed(1));
    return { ...s, x, y, lx, ly };
  }),
);

const HEPTAGRAM_PTS = [0, 2, 4, 6, 1, 3, 5, 0].map((i) => `${STAR_NODES[i].x},${STAR_NODES[i].y}`).join(' ');
const HEPTAGON_PTS = [...STAR_NODES, STAR_NODES[0]].map((n) => `${n.x},${n.y}`).join(' ');

const SILK_ARCS = Object.freeze([
  ['#E6C687', 0, 48],
  ['#DDA4B8', 60, 108],
  ['#B8A8E2', 120, 168],
  ['#E6C687', 180, 228],
  ['#9EC4DF', 240, 288],
  ['#DDB494', 300, 348],
]);

function svgArc(r, deg0, deg1) {
  const a0 = ((deg0 - 90) * Math.PI) / 180;
  const a1 = ((deg1 - 90) * Math.PI) / 180;
  const x0 = (Math.cos(a0) * r).toFixed(2);
  const y0 = (Math.sin(a0) * r).toFixed(2);
  const x1 = (Math.cos(a1) * r).toFixed(2);
  const y1 = (Math.sin(a1) * r).toFixed(2);
  return `M${x0} ${y0} A${r} ${r} 0 0 1 ${x1} ${y1}`;
}

const ASTRO_TICKS_SVG = Array.from({ length: 60 }, (_, i) => {
  const major = i % 5 === 0;
  return `<line y1="${major ? -92.5 : -94.8}" y2="-98" stroke="#E5C687" stroke-opacity="${major ? '.3' : '.11'}" stroke-width="${major ? '1.1' : '.75'}" transform="rotate(${i * 6})"/>`;
}).join('');

const ASTRO_ARCS_SVG = SILK_ARCS.map(([col, d0, d1], i) => {
  const pearlRad = (((d0 + d1) / 2 - 90) * Math.PI) / 180;
  const px = (Math.cos(pearlRad) * 86).toFixed(1);
  const py = (Math.sin(pearlRad) * 86).toFixed(1);
  return `<path d="${svgArc(86, d0, d1)}" fill="none" stroke="${col}" stroke-width="1.3" stroke-linecap="round" stroke-opacity=".26"/>`
    + (i % 2 === 0 ? `<circle cx="${px}" cy="${py}" r="1.15" fill="#F6E2B3" fill-opacity=".36"/>` : '');
}).join('');

function clampInt(v, lo, hi, def = lo) {
  const n = Number(v);
  return Number.isFinite(n) ? Math.min(hi, Math.max(lo, Math.round(n))) : def;
}

function parseDayKey(dateStr) {
  const raw = String(dateStr || '').replace(/\s+/gu, ' ').trim();
  if (!raw) return null;
  const isBc = /trước/iu.test(raw);
  let m = /(?:ngày\s*)?(\d{1,2})\s*tháng\s*(\d{1,2})\s*năm\s*(\d{1,9})/iu.exec(raw);
  let y0;
  let mo;
  let d;
  if (m) {
    d = Number(m[1]);
    mo = Number(m[2]);
    y0 = (isBc ? -1 : 1) * Number(m[3]);
  } else if ((m = /năm\s*(\d{1,9})\s*tháng\s*(\d{1,2})\s*ngày\s*(\d{1,2})/iu.exec(raw))) {
    y0 = (isBc ? -1 : 1) * Number(m[1]);
    mo = Number(m[2]);
    d = Number(m[3]);
  } else if ((m = /^(-?\d{1,9})[-/.](\d{1,2})[-/.](\d{1,2})$/u.exec(raw))) {
    y0 = (isBc ? -1 : 1) * Number(m[1]);
    mo = Number(m[2]);
    d = Number(m[3]);
  } else {
    return null;
  }
  if (mo < 1 || mo > 12 || d < 1 || d > 31) return null;
  const y = y0 - (mo <= 2 ? 1 : 0);
  const era = Math.floor(y / 400);
  const yoe = y - era * 400;
  const doy = Math.floor((153 * ((mo + 9) % 12) + 2) / 5) + d - 1;
  return era * 146097 + yoe * 365 + Math.floor(yoe / 4) - Math.floor(yoe / 100) + doy;
}

// ── Nhận diện giới tính nhân vật chính (tương thích Nam / Thuần nữ bách hợp / Futa) ──
function detectHeroBodyKind(stat) {
  const h = stat && stat['Nhân vật chính'] && typeof stat['Nhân vật chính'] === 'object' ? stat['Nhân vật chính'] : {};
  const gender = String(h['Giới tính'] || 'Nam').trim();
  const profileBlob = [
    h['Ngoại hình'],
    h['Thân phận'],
    h['Chủng tộc'],
    h['Xưng hô'],
    h['Năng lực thiên phú'] ? JSON.stringify(h['Năng lực thiên phú']) : '',
    h['Huyết mạch'] ? JSON.stringify(h['Huyết mạch']) : '',
  ].filter(Boolean).join(' ');
  if (gender === 'Khác' || /(?:futa|lưỡng\s*tính|song\s*tính|âm\s*dương\s*đồng\s*thể|thân\s*nữ.*(?:côn\s*thịt|dương\s*vật|thần\s*căn)|nữ\s*thân.*(?:côn\s*thịt|dương\s*vật|thần\s*căn))/iu.test(profileBlob)) {
    return 'futa';
  }
  if (gender === 'Nữ') {
    return 'female';
  }
  return 'male';
}

function getGenderCopy(bodyKind) {
  if (bodyKind === 'female') {
    return {
      tierSuffix: ' · Bách hợp',
      essenceNote: 'Giao hợp song tu tự động tích lũy, mỗi lần đầy 100% nhận 1 lượt rút quỹ tặng',
      lustNote: 'Khi chưa hoan lạc sẽ tăng dần theo từng lượt, thân mật giao hòa liền về 0; đầy 100% không tiết sẽ chịu phản phệ',
      rosterSub: 'Uống bản nguyên ái dịch liền kết tử khế bài tha · Long văn đạt Sơ ấn/50%/100% tặng thêm quỹ tặng',
      emptyRoster: 'Chưa có nhân vật đã kết khế. Sau khi thân mật giao hòa kết tử khế với nữ nhân vật trong chính văn, nơi đây sẽ hiển thị chân dung, tiến độ tử cung long văn và gia thành cột mốc.',
    };
  }
  if (bodyKind === 'futa') {
    return {
      tierSuffix: ' · Futa',
      essenceNote: 'Giao hợp song tu tự động tích lũy, mỗi lần đầy 100% nhận 1 lượt rút quỹ tặng',
      lustNote: 'Khi chưa hoan lạc sẽ tăng dần theo từng lượt, hoan lạc phát tiết liền về 0; đầy 100% không tiết sẽ chịu phản phệ',
      rosterSub: 'Nuốt long tinh hoặc nội xạ liền kết tử khế bài tha · Long văn đạt Sơ ấn/50%/100% tặng thêm quỹ tặng',
      emptyRoster: 'Chưa có nhân vật đã kết khế. Sau khi song tu kết tử khế với nữ nhân vật trong chính văn, nơi đây sẽ hiển thị chân dung, tiến độ tử cung long văn và gia thành cột mốc.',
    };
  }
  return {
    tierSuffix: '',
    essenceNote: 'Giao hợp song tu tự động tích lũy, mỗi lần đầy 100% nhận 1 lượt rút quỹ tặng',
    lustNote: 'Khi chưa hoan lạc sẽ tăng dần theo từng lượt, hoan lạc phát tiết liền về 0; đầy 100% không tiết sẽ chịu phản phệ',
    rosterSub: 'Nuốt long tinh hoặc nội xạ liền kết tử khế bài tha · Long văn đạt Sơ ấn/50%/100% tặng thêm quỹ tặng',
    emptyRoster: 'Chưa có nhân vật đã kết khế. Sau khi song tu kết tử khế với nữ nhân vật trong chính văn, nơi đây sẽ hiển thị chân dung, tiến độ tử cung long văn và gia thành cột mốc.',
  };
}

function estimateBeastLv(years, fierce) {
  const y = Number(years);
  if (!Number.isFinite(y) || y <= 0) return NaN;
  if (y >= 200000 || fierce) return 100;
  if (y >= 100000) return 95;
  if (y >= 50000) return 85;
  if (y >= 10000) return 75;
  if (y >= 1000) return 45;
  return 20;
}

function heroEffectiveLv(stat) {
  const h = stat && stat['Nhân vật chính'] && typeof stat['Nhân vật chính'] === 'object' ? stat['Nhân vật chính'] : {};
  const lv = Number(h['Cấp bậc Hồn lực']);
  const pwrObj = h['Chiến lực'] && typeof h['Chiến lực'] === 'object' ? h['Chiến lực'] : null;
  const realmLv = pwrObj ? Number(pwrObj['Bậc quy đổi']) : NaN;
  const beastLv = estimateBeastLv(h['Niên hạn tu vi'], Boolean(h['Hung thú']));
  const eqObj = h['Cấp bậc tương đương'] && typeof h['Cấp bậc tương đương'] === 'object' ? h['Cấp bậc tương đương'] : null;
  const eq = eqObj ? Number(Number.isFinite(eqObj['Trạng thái thường']) ? eqObj['Trạng thái thường'] : eqObj['Hiện tại']) : NaN;
  const bestFallback = [realmLv, beastLv, eq].find((v) => Number.isFinite(v) && v > 0) ?? NaN;
  const isGod = h['Xuất thân'] === 'Thần chỉ'
    || h['Xuất thân'] === 'Thần'
    || h['Chủng tộc'] === 'Thần chỉ'
    || h['Chủng tộc'] === 'Thần'
    || Boolean(h['Thần giai'])
    || Boolean(h['Thần đồ'] && h['Thần đồ']['Thần vị']);
  if (isGod) return Math.max(100, Number.isFinite(lv) && lv > 0 ? lv : (Number.isFinite(bestFallback) ? bestFallback : 100));
  if (Number.isFinite(lv) && lv > 0) return lv;
  if (Number.isFinite(bestFallback) && bestFallback > 0) return bestFallback;
  return 12;
}

function strengthBandOf(lv) {
  if (lv >= 100) return 5;
  if (lv >= 90) return 4;
  if (lv >= 60) return 3;
  if (lv >= 30) return 2;
  return 1;
}

// ── Bậc thang phản tổ huyết mạch Long tộc sáu tầng (tương thích 100% quy tắc Dư Mạch·Phàm Huyết → Thủy Nguyên·Thái Sơ của thẻ chính) ──
const BLOOD_STAGES = Object.freeze([
  { lv: 1, key: 'Tiềm Long Huyết Mạch', src: 'Dư Mạch', rank: 'Phàm Huyết', label: 'Vi Bạc Dư Mạch·Phàm Huyết', sup: 'Chưa có áp chế long uy thượng vị', bonusDraws: 0, rwTier: 'Trắng', col: '#B8B2C8' },
  { lv: 2, key: 'Á Long Huyết Mạch', src: 'Chi Mạch', rank: 'Linh Huyết', label: 'Á Long Chi Mạch·Linh Huyết', sup: 'Áp chế Thú Võ Hồn phàm huyết -10% chiến lực', bonusDraws: 1, rwTier: 'Tím', col: '#8AB8F0' },
  { lv: 3, key: 'Chân Long Huyết Mạch', src: 'Chân Mạch', rank: 'Chân Linh', label: 'Thuần Huyết Chân Mạch·Chân Linh', sup: 'Áp chế Á Long trở xuống -10%～20%', bonusDraws: 1, rwTier: 'Đỏ', col: '#C49EF5' },
  { lv: 4, key: 'Long Vương Huyết Mạch', src: 'Vương Mạch', rank: 'Đế Hoàng', label: 'Cửu Long Vương Mạch·Đế Hoàng', sup: 'Áp chế Chân Long trở xuống -20% chiến lực', bonusDraws: 2, rwTier: 'Kim', col: '#F07280' },
  { lv: 5, key: 'Song Vương Long Mạch', src: 'Đích Nguyên', rank: 'Chí Tôn', label: 'Song Vương Đích Nguyên·Chí Tôn', sup: 'Áp chế Vương Mạch và Hung Thú -20%～30%', bonusDraws: 2, rwTier: 'Kim', col: '#F4D472' },
  { lv: 6, key: 'Long Thần Huyết Mạch', src: 'Thủy Nguyên', rank: 'Thái Sơ', label: 'Long Thần Thủy Nguyên·Thái Sơ', sup: 'Dưới Thần Vương áp chế vạn thú -30%', bonusDraws: 3, rwTier: 'Thải', col: '#88EED4' },
]);
const BLOOD_SRC_TO_LV = Object.freeze({ 'Dư Mạch': 1, 'Chi Mạch': 2, 'Chân Mạch': 3, 'Vương Mạch': 4, 'Đích Nguyên': 5, 'Thủy Nguyên': 6 });
const BLOOD_ITEM_ESSENCE = Object.freeze({ 'Trắng': 10, 'Vàng': 16, 'Tím': 24, 'Đỏ': 35, 'Kim': 50, 'Thải': 75 });

function bonusBloodEssenceOf(item) {
  if (!item || typeof item !== 'object') return 0;
  const nm = String(item['Tên gọi'] || '');
  const tier = String(item['Phẩm cấp'] || '');
  if (nm.startsWith('Long Mạch Nguyên Huyết·')) return BLOOD_ITEM_ESSENCE[tier] || 10;
  if (nm.startsWith('Phá Cảnh Long Đan·')) {
    if (tier === 'Thải') return 30;
    if (tier === 'Kim') return 20;
    if (tier === 'Đỏ') return 12;
  }
  if (nm === 'Võ Hồn Lột Xác·Siêu Thần Tạo Hóa' || nm === 'Võ Hồn Thuế Biến·Siêu Thần Tạo Hóa') return 25;
  if (/(?:Thần phục|Cộng hưởng|Cộng minh)·(?:Tiến hóa Võ Hồn|Võ Hồn Tiến Hóa|Thần Nguyên Quán Đỉnh)/iu.test(nm)) {
    if (tier === 'Thải') return 30;
    if (tier === 'Kim') return 20;
    return 12;
  }
  return 0;
}

function getBloodStageObj(lv) {
  const idx = clampInt(lv, 1, 6, 1) - 1;
  return BLOOD_STAGES[idx] || BLOOD_STAGES[0];
}

function detectDraftDragonStage(draft) {
  const who = String((draft && (draft['Thân phận nguyên tác'] || draft['Họ tên'] || '')) || '').trim();
  if (/^Long Thần$/iu.test(who)) return { lv: 6, essence: 100 };
  if (/(Cổ Nguyệt Na|Cổ Nguyệt|Na Nhi|Đường Vũ Lân)/iu.test(who)) return { lv: 5, essence: 40 };
  if (/(Đế Thiên|Tử Cơ|Xích Vương|Bạch Tú Tú|Đống Thiên Thu)/iu.test(who)) return { lv: 3, essence: 30 };
  if (/(Lam Hiên Vũ|Mục Ân|Bối Bối|Ngọc Nguyên Chấn|Ngọc Thiên Hằng|Liễu Nhị Long)/iu.test(who)) return { lv: 2, essence: 20 };
  return { lv: 1, essence: 10 };
}

function findHeroDragonBloodEntry(stat) {
  const bloods = stat && stat['Nhân vật chính'] && stat['Nhân vật chính']['Huyết mạch'] && typeof stat['Nhân vật chính']['Huyết mạch'] === 'object' ? stat['Nhân vật chính']['Huyết mạch'] : null;
  if (!bloods) return null;
  let best = null;
  for (const [k, b] of Object.entries(bloods)) {
    if (!b || typeof b !== 'object') continue;
    const isDragon = /^long\s*tộc$/iu.test(String(b['Huyết hệ'] || '').trim()) || /(Long|Ly|Kim Nghê)/iu.test(k);
    if (!isDragon) continue;
    const lv = BLOOD_SRC_TO_LV[String(b['Nguồn vị'] || '').trim()] || 1;
    if (!best || lv > best.lv) {
      best = { key: k, entry: b, lv };
    }
  }
  return best;
}

function hasPendingBloodBreakthrough(pendingList) {
  if (!Array.isArray(pendingList)) return false;
  return pendingList.some((r) => r && r['Trạng thái'] === 'Chờ nhập sổ' && /^(?:Phản tổ huyết mạch|Huyết Mạch Phản Tổ)·/iu.test(String(r['Tên gọi'] || '')));
}

function heroDragonBloodPurity(stat) {
  const G = stat && stat['Bàn tay vàng'] && stat['Bàn tay vàng']['Loại hình'] === 'Long Thần Dâm' ? stat['Bàn tay vàng'] : null;
  const p = G && G['Thần thông'];
  if (p && p['Nguyên túy huyết mạch'] != null) {
    const lv = clampInt(p['Cấp bậc huyết mạch'], 1, 6, 1);
    return lv >= 6 ? 100 : clampInt(p['Nguyên túy huyết mạch'], 0, 100, 10);
  }
  const hit = findHeroDragonBloodEntry(stat);
  return hit ? clampInt(hit.entry['Nồng độ'], 0, 100, 15) : 10;
}

function hasHeroDragonBloodline(stat) {
  return Boolean(findHeroDragonBloodEntry(stat));
}

function heroSoulNames(stat) {
  const h = stat && stat['Nhân vật chính'] && typeof stat['Nhân vật chính'] === 'object' ? stat['Nhân vật chính'] : {};
  const map = h['Võ Hồn'] && typeof h['Võ Hồn'] === 'object' ? h['Võ Hồn'] : {};
  return Object.entries(map)
    .filter(([, w]) => w && typeof w === 'object' && w['Hình thái'] !== 'Huyết mạch' && w['Hạng mục'] !== 'Huyết mạch')
    .map(([k]) => String(k).trim())
    .filter(Boolean);
}

function isRecyclablePending(r) {
  if (!r || typeof r !== 'object' || r['Trạng thái'] !== 'Chờ nhập sổ') return false;
  const nm = String(r['Tên gọi'] || '');
  if (/^(?:Dục hỏa đầy tràn|Dục Hỏa Tràn Đầy|Dục Hỏa Mãn Dật)·Huyết mạch phản phệ$/iu.test(nm) || /^(?:Phản tổ huyết mạch|Huyết Mạch Phản Tổ)·/iu.test(nm)) return false;
  return Boolean(r['Phẩm cấp'] && SMELT_POINTS[r['Phẩm cấp']] > 0);
}

function fixDropForPart(dropRaw, part) {
  const drop = String(dropRaw || 'Khác');
  if ((part === 'Thần Giới' || part === 'Anh Hùng') && drop === 'Ví tiền') return 'Hành trang';
  return drop;
}

function canDirectBagPending(r, stat) {
  if (!isRecyclablePending(r)) return false;
  const part = (stat && stat['Thời không'] && stat['Thời không']['Phần hiện tại']) || 'Đấu 1';
  const drop = fixDropForPart(r['Điểm rơi'], part);
  if (drop === 'Hành trang' || drop === 'Ví tiền') return true;
  if (drop === 'Khí vận' && r['Từ khóa'] && typeof r['Từ khóa'] === 'object') {
    const bag = stat && stat['Nhân vật chính'] && stat['Nhân vật chính']['Khí vận'] && stat['Nhân vật chính']['Khí vận']['Từ khóa'];
    const keys = bag && typeof bag === 'object' ? Object.keys(bag) : [];
    if ((bag && bag[r['Tên gọi']]) || keys.length >= 9) return false;
    if (r['Phẩm cấp'] === 'Thải' && keys.filter((k) => bag[k] && bag[k]['Phẩm cấp'] === 'Thải').length >= 2) return false;
    return true;
  }
  return false;
}

function calcBloodTierName(lv) {
  if (lv >= 100) return 'Thần cấp hoàn toàn thể';
  if (lv >= 70) return 'Kỳ Long Vương cao giai';
  if (lv >= 30) return 'Kỳ trưởng thành';
  return 'Kỳ sơ tỉnh';
}

function calcHeatState(heat, backlash = false) {
  if (backlash) return 'Phản phệ thiêu thân';
  const h = clampInt(heat, 0, 100, 0);
  if (h >= 100) return 'Cực hạn';
  if (h >= 80) return 'Thiêu đốt';
  if (h >= 45) return 'Xao động';
  if (h === 0) return 'Đã về 0';
  return 'Bình ổn';
}

function calcLustBoxMode(heat, backlash = false) {
  const h = clampInt(heat, 0, 100, 0);
  if (backlash || h >= 100) return 'crit';
  if (h >= 80) return 'warn';
  if (h === 0) return 'zero';
  return 'normal';
}

function readCurrentFloorSig() {
  try {
    const hw = (W && W.SillyTavern) ? W : (typeof window !== 'undefined' ? window : null);
    const ctx = hw && hw.SillyTavern && typeof hw.SillyTavern.getContext === 'function'
      ? hw.SillyTavern.getContext()
      : null;
    const chat = ctx && Array.isArray(ctx.chat) ? ctx.chat : null;
    if (!chat || !chat.length) return '';
    const last = chat[chat.length - 1];
    const sw = last && last.swipe_id != null ? Number(last.swipe_id) || 0 : 0;
    return `${chat.length}:${sw}`;
  } catch {
    return '';
  }
}

function buildLustNote(heat, backlash, bodyKind, pObj = null, todayStr = '') {
  const h = clampInt(heat, 0, 100, 0);
  if (backlash) return 'Đang phản phệ thiêu thân: thực chiến giảm 35% chiến lực và bể thưởng bị đóng băng; giao hoan trong chính văn liền về 0 giải phong';
  if (h >= 100) return 'Đã đầy 100% cực hạn! Lượt này không giao hoan phát tiết tất kích hoạt trọng phạt huyết mạch phản phệ';
  const daysLeft = Math.max(1, Math.ceil((100 - h) / 22));
  if (h === 0 && todayStr && pObj && pObj['Ngày giải tỏa gần nhất'] === todayStr) {
    return 'Dư vị hoan lạc thanh sảng: trong hôm nay miễn tăng giữ nguyên 0% (sau đó khoảng 4～5 ngày đầy mức)';
  }
  if (h === 0) return 'Sau khi giao hoan phát tiết dục hỏa đã về 0 (mỗi lượt +3% và chạm trần theo ngày, khoảng 4～5 ngày đầy mức)';
  if (h >= 80) return `Cảnh báo nguy cấp: còn cách mức đầy ${100 - h}% (khoảng ${daysLeft} ngày nữa đầy 100%), mau chóng giao hoan về 0`;
  const actTxt = bodyKind === 'female' ? 'thân mật giao hòa liền về 0' : 'giao hoan phát tiết liền về 0';
  if (clampInt(pObj && pObj['Hôm nay đã tăng'], 0, 100, 0) >= 22) {
    return `Mức tăng hôm nay đã chạm trần (sang ngày tiếp theo tiếp tục tích lũy, còn khoảng ${daysLeft} ngày đầy mức) · ${actTxt}`;
  }
  return `Đang tăng chậm (+3%/lượt · trần mỗi ngày +22% · còn khoảng ${daysLeft} ngày đầy mức) · ${actTxt}`;
}

function calcMarkStage(pct, domOn = false) {
  const p = clampInt(pct, 0, 100, 0);
  if (p >= 100) return domOn ? 'Thần phục hoàn toàn' : 'Bản nguyên viên mãn';
  if (p >= 70) return domOn ? 'Cận kề thần phục' : 'Tình động khó kìm';
  if (p >= 35) return 'Dần sinh say đắm';
  if (p >= 1) return 'Sơ khắc ấn ký';
  return 'Đã kết tử khế';
}

function calcDefaultMindState(pct, domOn = false) {
  const p = clampInt(pct, 0, 100, 0);
  if (p >= 100) {
    return domOn
      ? 'Tử cung long văn hoàn toàn thành hình, thức hải ánh hiện cửu thải chân long, thân tâm triệt để quy thuận thần phục.'
      : 'Long văn viên mãn cộng minh, vẫn giữ cái tôi độc lập và tính khí vốn có, duy chỉ khi đối mặt nhân vật chính lại thực tủy tri vị, tình động khó kìm.';
  }
  if (p >= 70) {
    return domOn
      ? 'Long văn nơi bụng dưới thường xuyên ấm nóng rung động, khi ở một mình lại nhớ nhung khó nhịn, chủ động khát khao thân cận song tu.'
      : 'Long văn nơi bụng dưới thường xuyên nóng rực tê dại, lý trí tuy tỉnh táo cứng miệng nhưng khi lại gần nhân vật chính cơ thể lại thành thật khó kìm.';
  }
  if (p >= 35) return 'Lý trí vẫn còn nên vẫn có chút e thẹn giữ kẽ, nhưng khi tiếp xúc thân mật cơ thể đã khó lòng kháng cự.';
  if (p >= 1) return 'Sơ khắc long văn vẫn giữ tỉnh táo kiềm chế, khi đối diện dị hương và sự thân cận rất dễ đỏ tai loạn nhịp.';
  return 'Đã kết tử khế bài tha, bản năng bài xích sự đụng chạm của người khác giới khác, chưa khắc sâu cung văn.';
}

function stripOuterQuotes(raw) {
  let s = String(raw || '').trim();
  while (
    s.length >= 2
    && (
      (s.startsWith('「') && s.endsWith('」'))
      || (s.startsWith('『') && s.endsWith('』'))
      || (s.startsWith('“') && s.endsWith('”'))
      || (s.startsWith('"') && s.endsWith('"'))
    )
  ) {
    s = s.slice(1, -1).trim();
  }
  return s;
}

function sanitizeMindStateForMode(rawTxt, pct, domOn = false) {
  const txt = stripOuterQuotes(rawTxt);
  const p = clampInt(pct, 0, 100, 0);
  if (!txt) return calcDefaultMindState(p, domOn);
  if (p < 70) return txt;
  if (!domOn && /(hoàn\s*toàn\s*quy\s*thuận|quy\s*thuận\s*hoàn\s*toàn|hoàn\s*toàn\s*thần\s*phục|thần\s*phục\s*hoàn\s*toàn|triệt\s*để\s*quy\s*thuận|triệt\s*để\s*thần\s*phục|thức\s*hải\s*hiện\s*rõ|thức\s*hải\s*ánh\s*hiện|mất\s*sức\s*phản\s*kháng|duy\s*mệnh\s*thị\s*tòng|chịu\s*sự\s*chi\s*phối|thân\s*tâm\s*thần\s*phục|tuyệt\s*đối\s*phục\s*tùng|không\s*còn\s*cãi\s*lại|ngoan\s*ngoãn\s*phối\s*hợp)/iu.test(txt)) {
    return calcDefaultMindState(p, false);
  }
  if (domOn && /(giữ\s*cái\s*tôi\s*độc\s*lập|giữ\s*nhân\s*cách\s*độc\s*lập|lý\s*trí\s*tỉnh\s*táo\s*cứng\s*miệng|lý\s*trí\s*tuy\s*tỉnh\s*táo)/iu.test(txt)) {
    return calcDefaultMindState(p, true);
  }
  return txt;
}

function getStarNodeDesc(st, domOn = false) {
  if (!st) return '';
  if (st.idx === 2 && domOn) {
    return 'Mỗi lần giao hợp sâu sẽ khắc sâu cửu thải long văn nơi tử cung nữ phương; trước khi đạt 100% vẫn giữ lý trí giữ kẽ, khi đạt 100% thức hải triệt để thần phục và mở khóa trọng lễ riêng.';
  }
  return st.desc;
}

function calcBodySculpt(lv) {
  const n = clampInt(lv, 1, 10, 1);
  if (n >= 7) return `Tuyệt sắc vưu vật Lv.${n}`;
  if (n >= 4) return `Đẫy đà kiều diễm Lv.${n}`;
  return `Dung nhan rạng rỡ Lv.${n}`;
}

function milestoneTierFromPct(pct) {
  const p = clampInt(pct, 0, 100, 0);
  if (p >= 100) return 3;
  if (p >= 50) return 2;
  return 1;
}

function normalizeDeceiveMode(rawMode) {
  const s = String(rawMode || '').trim();
  if (s === 'Giảm cảnh giác' || s === 'Giảm phòng bị' || s === 'Phương tâm mềm yếu') return 'Giảm cảnh giác';
  if (s === 'Ảo mộng tự tiết' || s === 'Xuân mộng xuất tinh' || s === 'Ảo mộng tự xử') return 'Ảo mộng tự tiết';
  if (s === 'Che khuất tầm nhìn' || s === 'Người qua đường ngó lơ' || s === 'Người ngoài che khuất') return 'Che khuất tầm nhìn';
  return 'Khi man khổ chủ';
}

function isAtSoulRingCap(stat) {
  const h = stat && stat['Nhân vật chính'] && typeof stat['Nhân vật chính'] === 'object' ? stat['Nhân vật chính'] : {};
  if (h['Xuất thân'] === 'Thần chỉ' || h['Xuất thân'] === 'Thần' || (h['Xuất thân'] === 'Hồn thú' && h['Hình thái'] === 'Thân thú')) return false;
  const lv = Number(h['Cấp bậc Hồn lực']);
  if (!Number.isFinite(lv) || lv <= 0 || lv >= 90 || lv % 10 !== 0) return false;
  const souls = Object.values(h['Võ Hồn'] || {}).filter((w) => w && typeof w === 'object' && w['Hình thái'] !== 'Huyết mạch' && w['Hạng mục'] !== 'Huyết mạch');
  if (!souls.length) return false;
  const ringCounts = souls.map((w) => (Array.isArray(w['Hồn hoàn']) ? w['Hồn hoàn'].length : (w['Hồn hoàn'] && typeof w['Hồn hoàn'] === 'object' ? Object.keys(w['Hồn hoàn']).length : 0)));
  const maxRings = Math.max(0, ...ringCounts);
  return maxRings > 0 && maxRings < Math.floor(lv / 10);
}

// ── Trích xuất cấp bậc, trạng thái có mặt và danh hiệu NPC (hiển thị ngay dưới ảnh đại diện) ──
function inspectNpcPower(name, stat) {
  const nm = String(name || '').trim();
  const liveNpc = (stat && stat['Nhân vật'] && stat['Nhân vật'][nm]) || null;
  const npc = liveNpc
    || (stat && stat['Lưu trữ nhân vật'] && stat['Lưu trữ nhân vật'][nm])
    || null;
  if (!npc || typeof npc !== 'object') return { lv: 60, fierce: false, badge: '', gender: 'Nữ', present: false };

  const present = Boolean(liveNpc && (liveNpc['Có mặt'] ?? liveNpc['Tại trường']));
  const gender = String(npc['Giới tính'] || 'Nữ').trim();
  const fierce = Boolean(npc['Hung thú']);
  const rawLv = Number(npc['Cấp bậc Hồn lực']);
  const years = Number(npc['Niên hạn tu vi']);
  const godRank = String(npc['Thần giai'] || '').trim();

  if (godRank) {
    const lv = Number.isFinite(rawLv) && rawLv > 0 ? Math.round(rawLv) : (godRank.includes('Thần Vương') ? 150 : 110);
    return { lv, fierce, badge: `Cấp ${lv}·${godRank.length > 16 ? godRank.slice(0, 16) : godRank}`, gender, present };
  }
  if (Number.isFinite(rawLv) && rawLv > 0) {
    const lv = Math.round(rawLv);
    let title = 'Hồn Sư';
    if (lv >= 120) title = 'Siêu Thần';
    else if (lv >= 110) title = 'Chân Thần';
    else if (lv >= 100) title = 'Thần cấp';
    else if (lv === 99) title = 'Cực Hạn';
    else if (lv >= 95) title = 'Siêu Cấp';
    else if (lv >= 90) title = 'Phong Hào';
    else if (lv >= 80) title = 'Hồn Đấu La';
    else if (lv >= 70) title = 'Hồn Thánh';
    else if (lv >= 60) title = 'Hồn Đế';
    else if (lv >= 50) title = 'Hồn Vương';
    else if (lv >= 40) title = 'Hồn Tông';
    else if (lv >= 30) title = 'Hồn Tôn';
    else if (lv >= 20) title = 'Đại Hồn Sư';
    return { lv, fierce, badge: `Cấp ${lv}·${title}`, gender, present };
  }
  if (Number.isFinite(years) && years > 0) {
    const estLv = estimateBeastLv(years, fierce);
    const badge = years >= 10000
      ? `${Math.round(years / 10000)} vạn năm ${fierce ? 'Hung thú' : 'Hồn thú'}`
      : `${Math.round(years)} năm Hồn thú`;
    return { lv: Number.isFinite(estLv) ? estLv : 75, fierce, badge, gender, present };
  }
  const npcRealmLv = npc['Chiến lực'] && typeof npc['Chiến lực'] === 'object' ? Number(npc['Chiến lực']['Bậc quy đổi']) : NaN;
  if (Number.isFinite(npcRealmLv) && npcRealmLv > 0) {
    const rLv = Math.round(npcRealmLv);
    return { lv: rLv, fierce, badge: String(npc['Danh hiệu'] || `Bậc ${rLv}`).slice(0, 18), gender, present };
  }
  return { lv: 60, fierce, badge: '', gender, present };
}

function isSafeAvatarSrc(raw) {
  const s = String(raw || '').trim();
  if (!s) return false;
  if (/^(?:https?:\/\/|blob:|\/|\.\.?\/)/iu.test(s)) return true;
  if (/^data:image\/(?:png|jpe?g|webp|gif|avif|svg\+xml)[;,]/iu.test(s)) return true;
  return false;
}

// ── Kết nối kho ảnh đại diện chính thức của thẻ chính (window.DLAvatars + ảnh tự chọn + kho biểu cảm) ──
function resolveHeroineAvatar(name, stat, hostW) {
  const nm = String(name || '').trim();
  if (!nm) return null;
  const w = hostW || W;
  const part = (stat && stat['Thời không'] && stat['Thời không']['Phần hiện tại']) || null;
  const date = (stat && stat['Thời không'] && stat['Thời không']['Ngày giới ngoại']) || '';
  const npc = (stat && stat['Nhân vật'] && stat['Nhân vật'][nm])
    || (stat && stat['Lưu trữ nhân vật'] && stat['Lưu trữ nhân vật'][nm])
    || null;

  let mine = null;
  try {
    const raw = w && w.localStorage ? w.localStorage.getItem(STATUSBAR_STORE_KEY) : null;
    if (raw) {
      const parsed = JSON.parse(raw);
      mine = parsed && parsed.avatars ? parsed.avatars[nm] : null;
    }
  } catch (_) { /* ignore storage errors */ }

  if (mine && typeof mine.src === 'string' && isSafeAvatarSrc(mine.src)) {
    return { src: mine.src.trim(), label: 'Tùy chỉnh' };
  }

  const lib = w && w.DLAvatars;
  if (lib && typeof lib.pick === 'function') {
    const ctx = { part, age: npc && npc['Tuổi'], choice: mine && mine.pick };
    let shown = nm;
    if (typeof lib.persona === 'function') {
      try { shown = lib.persona(nm, { part, date, call: npc && npc['Xưng hô'] }) || nm; } catch (_) { shown = nm; }
    }
    try {
      const hit = (shown && shown !== nm ? lib.pick(shown, ctx) : null) || lib.pick(nm, ctx);
      if (hit && hit.src && isSafeAvatarSrc(hit.src)) return { src: hit.src, label: hit.label || '' };
    } catch (_) { /* Kho ảnh đại diện chủ bị lỗi thì quay về chữ cái đại diện */ }
  }

  if (lib && typeof lib.exprOf === 'function') {
    try {
      const rows = lib.exprOf(nm, part);
      if (Array.isArray(rows) && rows[0] && rows[0].src && isSafeAvatarSrc(rows[0].src)) {
        return { src: rows[0].src, label: rows[0]['Trang phục'] || rows[0]['trang phục'] || rows[0].Trang_phục || '' };
      }
    } catch (_) { /* ignore */ }
  }

  return null;
}

// ── Động cơ xác suất và rút thưởng 6 phẩm cấp ──
function buildOddsTable(noRainbowCount) {
  const bonus = noRainbowCount >= 35 ? (noRainbowCount - 34) * 1.0 : 0;
  const rb = Math.min(100, 2.0 + bonus);
  let cut = rb - 2.0;
  const base = [['Trắng', 22], ['Vàng', 30], ['Tím', 26], ['Đỏ', 13.5], ['Kim', 6.5]];
  for (let i = 0; i < base.length && cut > 0; i += 1) {
    const take = Math.min(base[i][1], cut);
    base[i][1] = Number((base[i][1] - take).toFixed(4));
    cut = Number((cut - take).toFixed(4));
  }
  return [['Thải', rb], ...base.reverse()];
}

function rollWeightedTable(table, rand = Math.random) {
  const total = table.reduce((s, [, w]) => s + Math.max(0, w), 0);
  if (!(total > 0)) return table[table.length - 1][0];
  let r = rand() * total;
  for (const [k, w] of table) {
    r -= Math.max(0, w);
    if (r < 0) return k;
  }
  return table[table.length - 1][0];
}

const BONE_SLOTS = Object.freeze(['Thân mình', 'Đầu', 'Tay phải', 'Tay trái', 'Chân phải', 'Chân trái', 'Ngoại phụ']);
const BONE_TIER_YEARS = Object.freeze({ 'Trắng': 1000, 'Vàng': 3000, 'Tím': 10000, 'Đỏ': 50000, 'Kim': 100000, 'Thải': 200000 });
const SOUL_QUALITY_RANK = Object.freeze({ 'Phế': 0, 'Phổ thông': 1, 'Ưu tú': 2, 'Đỉnh cấp': 3, 'Thần cấp': 4, 'Siêu Thần cấp': 5 });
const REPEATABLE_SLOT_SERIES = new Set(['Chân Long Hồn Cốt', 'Tôi Hoàn Long Tủy', 'Phá Cảnh Long Đan', 'Long Mạch Nguyên Huyết']);

function formatYearsBadge(years) {
  const y = Math.max(0, Number(years) || 0);
  if (!y) return 'Trống';
  if (y >= 10000) {
    const w = y / 10000;
    return `${Number.isInteger(w) ? w : w.toFixed(1)} vạn`;
  }
  if (y >= 1000) return `${Math.round(y / 1000)} nghìn`;
  return `${Math.round(y)} năm`;
}

// ── Quét 7 vị trí Hồn cốt của nhân vật chính (tính cả Hồn cốt cùng lượt trong Chờ nhập sổ để tránh rút trùng vị trí) ──
function inspectHeroBones(stat, includePending = true) {
  const raw = (stat && stat['Nhân vật chính'] && stat['Nhân vật chính']['Hồn cốt'] && typeof stat['Nhân vật chính']['Hồn cốt'] === 'object')
    ? stat['Nhân vật chính']['Hồn cốt']
    : {};
  const slotMap = new Map();
  for (const slot of BONE_SLOTS) {
    const b = raw[slot] || (slot === 'Đầu' ? raw['Phần đầu'] : null);
    if (b && typeof b === 'object') {
      slotMap.set(slot, Math.max(100, Number(b['Niên hạn']) || 1000));
    }
  }
  if (includePending) {
    const pend = (stat && stat['Bàn tay vàng'] && Array.isArray(stat['Bàn tay vàng']['Chờ nhập sổ']))
      ? stat['Bàn tay vàng']['Chờ nhập sổ']
      : [];
    for (const p of pend) {
      if (!p || p['Trạng thái'] !== 'Chờ nhập sổ' || p['Điểm rơi'] !== 'Hồn cốt') continue;
      const m = /【(Thân mình|Đầu|Phần đầu|Tay phải|Tay trái|Chân phải|Chân trái|Ngoại phụ)】/iu.exec(String(p['Giải thích'] || ''));
      if (m) {
        const rawSlot = m[1].toLowerCase();
        const s = rawSlot === 'phần đầu'
          ? 'Đầu'
          : (BONE_SLOTS.find((k) => k.toLowerCase() === rawSlot) || m[1]);
        const est = BONE_TIER_YEARS[p['Phẩm cấp']] || 10000;
        slotMap.set(s, Math.max(slotMap.get(s) || 0, est));
      }
    }
  }
  const missing = BONE_SLOTS.filter((s) => !slotMap.has(s));
  const equipped = [...slotMap.entries()]
    .map(([slot, years]) => ({ slot, years }))
    .sort((a, b) => a.years - b.years);
  return { slotMap, missing, equipped };
}

function resolveAdaptiveBoneDesc(tier, stat, manualSlot = '') {
  const { slotMap, missing, equipped } = inspectHeroBones(stat, true);
  const validManual = BONE_SLOTS.includes(manualSlot) ? manualSlot : '';
  if (validManual) {
    const hasIt = slotMap.has(validManual);
    const curY = slotMap.get(validManual) || 0;
    if (!hasIt) {
      if (tier === 'Thải') return `Ngưng tụ Chân Long Hồn Cốt 20 vạn năm tại vị trí chỉ định 【${validManual}】 (kèm song kỹ năng).`;
      if (tier === 'Kim') return `Ngưng tụ Chân Long Hồn Cốt 10 vạn năm tại vị trí chỉ định 【${validManual}】 (kèm song kỹ năng).`;
      return `Ngưng tụ Chân Long Hồn Cốt 5 vạn năm tại vị trí chỉ định 【${validManual}】.`;
    }
    if (tier === 'Thải') {
      return curY < 200000
        ? `Nâng thẳng Hồn cốt chỉ định 【${validManual}】 lên cấp Hung thú 20 vạn năm, các món còn lại mỗi món +3 vạn năm.`
        : `Hồn cốt chỉ định 【${validManual}】 +10 vạn năm, toàn bộ Hồn cốt còn lại trên người mỗi món +5 vạn năm.`;
    }
    if (tier === 'Kim') {
      return curY < 100000
        ? `Nâng thẳng Hồn cốt chỉ định 【${validManual}】 lên 10 vạn năm (mở khóa song kỹ năng).`
        : `Hồn cốt chỉ định 【${validManual}】 +5 vạn năm, toàn bộ Hồn cốt còn lại trên người mỗi món +2 vạn năm.`;
    }
    return curY < 50000
      ? `Nâng thẳng Hồn cốt chỉ định 【${validManual}】 lên 5 vạn năm và cường hóa kỹ năng Hồn cốt.`
      : `Tăng niên hạn tu vi Hồn cốt chỉ định 【${validManual}】 thêm 3 vạn năm.`;
  }

  if (tier === 'Trắng') {
    return equipped.length === 0
      ? 'Hiện chưa có Hồn cốt, ngưng tụ Chân Long Hồn Cốt ngàn năm đầu tiên tại 【Chân phải】 để mở bộ.'
      : 'Không nhét cốt cấp thấp chiếm ô trống, tăng thẳng +1000 năm cho toàn bộ Hồn cốt đã trang bị.';
  }
  if (tier === 'Vàng') {
    return equipped.length === 0
      ? 'Hiện chưa có Hồn cốt, ngưng tụ Chân Long Hồn Cốt 3000 năm đầu tiên tại 【Chân trái】 để mở bộ.'
      : 'Ôn dưỡng bản nguyên Hồn cốt toàn thân, tăng thẳng +3000 năm cho toàn bộ Hồn cốt đã trang bị.';
  }
  if (tier === 'Tím') {
    if (missing.length) return `Bổ khuyết ô Hồn cốt trống: Ngưng tụ Chân Long Hồn Cốt vạn năm tại vị trí 【${missing[0]}】.`;
    const w = equipped[0];
    return w.years < 10000
      ? `Kéo bằng điểm yếu Hồn cốt: Nâng thẳng 【${w.slot}】 thấp nhất lên vạn năm, các món còn lại +2000 năm.`
      : 'Toàn bộ 7 vị trí Hồn cốt đều đã đạt vạn năm, lần này đồng bộ mỗi món +5000 năm.';
  }
  if (tier === 'Đỏ') {
    if (missing.length) return `Bổ khuyết ô Hồn cốt trống: Ngưng tụ Long Vương Hồn Cốt 5 vạn năm tại vị trí 【${missing[0]}】.`;
    const w = equipped[0];
    return w.years < 50000
      ? `Kéo bằng điểm yếu Hồn cốt: Nâng thẳng Hồn cốt thấp nhất 【${w.slot}】 lên 5 vạn năm.`
      : 'Toàn bộ 7 vị trí Hồn cốt đều đã đạt 5 vạn năm, lần này đồng bộ mỗi món +1.5 vạn năm.';
  }
  if (tier === 'Kim') {
    if (missing.length) return `Bổ khuyết ô Hồn cốt trống: Ngưng tụ Chân Long Hồn Cốt 10 vạn năm tại 【${missing[0]}】 (kèm song kỹ năng).`;
    const w = equipped[0];
    return w.years < 100000
      ? `Kéo bằng điểm yếu Hồn cốt: Nâng thẳng Hồn cốt thấp nhất 【${w.slot}】 lên 10 vạn năm (mở song kỹ năng).`
      : 'Cả 7 món Hồn cốt đều đã đạt 10 vạn năm, lần này đồng bộ mỗi món +3 vạn năm.';
  }
  const slotPick = missing.includes('Ngoại phụ') ? 'Ngoại phụ' : missing[0];
  if (slotPick) return `Bổ khuyết ô Hồn cốt trống: Ngưng tụ Chân Long Hồn Cốt cấp Hung thú 20 vạn năm tại 【${slotPick}】.`;
  const w = equipped[0];
  return w && w.years < 200000
    ? `Kéo bằng điểm yếu Hồn cốt: Nâng 【${w.slot}】 thấp nhất lên 20 vạn năm, các món còn lại +5 vạn năm.`
    : 'Toàn bộ 7 món Hồn cốt đồng bộ cộng hưởng tiến hóa, mỗi món tăng thêm +8 vạn năm.';
}

// ── Quét toàn bộ Hồn hoàn thường của mọi Võ Hồn, tìm hoàn yếu nhất (tránh các hoàn đầu và Võ Hồn phụ bị kẹt bậc thấp) ──
function inspectHeroRings(stat, targetSoul = '') {
  const map = (stat && stat['Nhân vật chính'] && stat['Nhân vật chính']['Võ Hồn'] && typeof stat['Nhân vật chính']['Võ Hồn'] === 'object')
    ? stat['Nhân vật chính']['Võ Hồn']
    : {};
  const entries = Object.entries(map).filter(([, w]) => w && typeof w === 'object' && w['Hình thái'] !== 'Huyết mạch' && w['Hạng mục'] !== 'Huyết mạch');
  const multiSoul = entries.length > 1;
  const filtered = targetSoul && entries.some(([k]) => k === targetSoul)
    ? entries.filter(([k]) => k === targetSoul)
    : entries;
  const rings = [];
  for (const [soulName, w] of filtered) {
    const rawRings = Array.isArray(w['Hồn hoàn'])
      ? w['Hồn hoàn']
      : (w['Hồn hoàn'] && typeof w['Hồn hoàn'] === 'object' ? Object.values(w['Hồn hoàn']) : []);
    rawRings.forEach((r, idx) => {
      if (!r || typeof r !== 'object' || r['Thần cấp']) return;
      rings.push({
        soulName: String(soulName).trim(),
        ringNo: idx + 1,
        years: Math.max(10, Number(r['Niên hạn']) || 100),
      });
    });
  }
  const pend = (stat && stat['Bàn tay vàng'] && Array.isArray(stat['Bàn tay vàng']['Chờ nhập sổ']))
    ? stat['Bàn tay vàng']['Chờ nhập sổ']
    : [];
  for (const p of pend) {
    if (!p || p['Trạng thái'] !== 'Chờ nhập sổ' || p['Điểm rơi'] !== 'Hồn hoàn') continue;
    const m = /(?:【([^】]+)】\s*)?(?:Hoàn thứ|Vòng thứ|Hồn hoàn thứ)\s*(\d+)/iu.exec(String(p['Giải thích'] || ''));
    if (m) {
      const sName = m[1] || '';
      const rNo = Number(m[2]);
      const hit = rings.find((x) => x.ringNo === rNo && (!sName || x.soulName.startsWith(sName)));
      if (hit) {
        const bump = p['Phẩm cấp'] === 'Thải' ? 200000 : (p['Phẩm cấp'] === 'Kim' ? 100000 : (p['Phẩm cấp'] === 'Đỏ' ? 10000 : (hit.years + 3000)));
        hit.years = Math.max(hit.years, bump);
      }
    }
  }
  rings.sort((a, b) => a.years - b.years);
  return { rings, multiSoul };
}

function resolveAdaptiveRingDesc(tier, stat, targetSoul = '') {
  const { rings, multiSoul } = inspectHeroRings(stat, targetSoul);
  if (!rings.length) {
    if (!targetSoul) return '';
    const sp = `chỉ định 【${targetSoul.slice(0, 24)}】`;
    if (tier === 'Thải') return `Nâng Hồn hoàn ${sp} lên hoàn cam kim 20 vạn năm, hoặc ngưng tụ hoàn cao cấp chuyên biệt.`;
    if (tier === 'Kim') return `Nâng Hồn hoàn ${sp} lên hoàn đỏ 10 vạn năm, hoặc toàn hoàn +3 vạn năm.`;
    return `Nâng Hồn hoàn ${sp} lên hoàn đen vạn năm, hoặc Hồn hoàn hiện có +1.5 vạn năm.`;
  }
  const w = rings[0];
  const tag = targetSoul
    ? `【${w.soulName.slice(0, 20)}】 Hoàn thứ ${w.ringNo} (chỉ định)`
    : (multiSoul ? `【${w.soulName.slice(0, 20)}】 Hoàn thứ ${w.ringNo}` : `Hoàn thứ ${w.ringNo}`);
  if (tier === 'Trắng') return `Ưu tiên bù điểm yếu: Tăng 600 năm cho ${tag} thấp nhất, các Hồn hoàn còn lại mỗi hoàn +200 năm.`;
  if (tier === 'Vàng') {
    return w.years < 1000
      ? `Ưu tiên bù điểm yếu: Nâng thẳng ${tag} thấp nhất lên hoàn tím ngàn năm, các Hồn hoàn còn lại +400 năm.`
      : `Ưu tiên bù điểm yếu: Tăng 2000 năm cho ${tag} thấp nhất, các Hồn hoàn còn lại mỗi hoàn +400 năm.`;
  }
  if (tier === 'Tím') return `Ưu tiên bù điểm yếu: Tăng 6000 năm cho ${tag} thấp nhất, toàn bộ Hồn hoàn đồng bộ +1000 năm.`;
  if (tier === 'Đỏ') {
    return w.years < 10000
      ? `Kéo bằng phối hoàn: Nâng thẳng ${tag} thấp nhất lên hoàn đen vạn năm, các Hồn hoàn còn lại +2000 năm.`
      : `${targetSoul ? `【${w.soulName.slice(0, 20)}】 chỉ định` : 'Toàn thân'} toàn bộ Hồn hoàn đều đã đạt vạn năm, lần này mỗi hoàn +1 vạn năm.`;
  }
  if (tier === 'Kim') {
    return w.years < 100000
      ? `Kéo bằng phối hoàn: Nâng thẳng ${tag} thấp nhất lên hoàn đỏ 10 vạn năm (mở khóa song hồn kỹ).`
      : `${targetSoul ? `【${w.soulName.slice(0, 20)}】 chỉ định` : 'Toàn thân'} toàn bộ Hồn hoàn đều đã 10 vạn năm, lần này mỗi hoàn +3 vạn năm.`;
  }
  return w.years < 200000
    ? `Kéo bằng phối hoàn: Nâng ${tag} thấp nhất lên hoàn cam kim 20 vạn năm, các hoàn còn lại +5 vạn năm.`
    : `${targetSoul ? `【${w.soulName.slice(0, 20)}】 chỉ định` : 'Toàn thân'} toàn bộ Hồn hoàn đồng bộ cộng hưởng thăng hoa, mỗi hoàn +8 vạn năm.`;
}

// ── Quét phẩm chất toàn bộ Võ Hồn (song sinh / tam sinh), ưu tiên kéo Võ Hồn phụ có phẩm chất yếu ──
function inspectHeroSoulsQuality(stat) {
  const map = (stat && stat['Nhân vật chính'] && stat['Nhân vật chính']['Võ Hồn'] && typeof stat['Nhân vật chính']['Võ Hồn'] === 'object')
    ? stat['Nhân vật chính']['Võ Hồn']
    : {};
  const list = Object.entries(map)
    .filter(([, w]) => w && typeof w === 'object' && w['Hình thái'] !== 'Huyết mạch' && w['Hạng mục'] !== 'Huyết mạch')
    .map(([k, w]) => ({
      name: String(k).trim(),
      rank: SOUL_QUALITY_RANK[String(w['Phẩm chất'] || '').trim()] ?? 2,
    }));
  const pend = (stat && stat['Bàn tay vàng'] && Array.isArray(stat['Bàn tay vàng']['Chờ nhập sổ']))
    ? stat['Bàn tay vàng']['Chờ nhập sổ']
    : [];
  for (const p of pend) {
    if (!p || p['Trạng thái'] !== 'Chờ nhập sổ' || p['Điểm rơi'] !== 'Võ Hồn') continue;
    const m = /【([^】]+)】.*?(?:nâng|lên|tiến hóa thành)\s*(Đỉnh cấp|Thần cấp|Siêu Thần cấp)/iu.exec(String(p['Giải thích'] || ''));
    if (m) {
      const hit = list.find((x) => x.name.startsWith(m[1]));
      if (hit) {
        const matchedRank = Object.entries(SOUL_QUALITY_RANK).find(([k]) => k.toLowerCase() === m[2].toLowerCase());
        if (matchedRank) hit.rank = Math.max(hit.rank, matchedRank[1]);
      }
    }
  }
  list.sort((a, b) => a.rank - b.rank);
  return list;
}

function resolveAdaptiveSoulDesc(tier, stat, targetSoul = '') {
  const list = inspectHeroSoulsQuality(stat);
  if (!list.length) return '';
  const manualHit = targetSoul ? list.find((x) => x.name === targetSoul) : null;
  const picked = manualHit || list[0];
  const nm = picked.name.slice(0, 24);
  const tag = manualHit ? `【${nm}】 chỉ định` : `【${nm}】`;
  if (tier === 'Đỏ') {
    if (picked.rank < 3) return `${manualHit ? 'Cường hóa' : 'Bù điểm yếu Võ Hồn: Nâng phẩm chất'} ${tag} lên Đỉnh cấp.`;
    return manualHit
      ? `Cường hóa sâu uy lực hồn kỹ cốt lõi của ${tag} và ngưng hoàn huyết mạch, Long mạch hiện tại +4.`
      : 'Toàn bộ Võ Hồn đều đã đạt Đỉnh cấp trở lên, đồng bộ cường hóa uy lực hồn kỹ cốt lõi của mọi Võ Hồn.';
  }
  if (tier === 'Kim') {
    if (picked.rank < 4) return `${manualHit ? 'Cường hóa' : 'Bù điểm yếu Võ Hồn: Nâng phẩm chất'} ${tag} lên Thần cấp.`;
    return manualHit
      ? `Cường hóa sâu uy lực bản nguyên và hệ số hồn kỹ của ${tag}, nồng độ Long mạch hiện tại +5.`
      : 'Toàn bộ Võ Hồn đều đã đạt Thần cấp trở lên, nâng cao toàn diện uy lực bản nguyên của mọi Võ Hồn.';
  }
  if (tier === 'Thải') {
    if (picked.rank < 5) return `Tiến hóa ${tag} thành Siêu Thần cấp (đồng bộ ghi nhận nguồn gốc tiến hóa), Long mạch hiện tại +5.`;
    return manualHit
      ? `Nâng cao sâu giới hạn bản nguyên Siêu Thần của ${tag}, Long mạch hiện tại +5, tầng thức tỉnh +1.`
      : 'Toàn bộ Võ Hồn đều đã đạt Siêu Thần cấp, tăng cường độ toàn bộ Võ Hồn, Long mạch hiện tại +5, thức tỉnh +1.';
  }
  return '';
}

function pickOneFromPool({ tier, pref, stat, helpers, seenSet, batch, rand = Math.random }) {
  const wantGroup = PREF_TO_GROUP[pref] || null;
  const tierIdx = TIER_RANK.indexOf(tier);

  // Từ phẩm cấp Tím trở lên và thiên hướng là Cân bằng hoặc Huyết mạch Hồn cốt, có xác suất rút trực tiếp từ khóa Khí vận chính diện của card chính
  const luckChance = wantGroup === 'blood' ? 0.24 : (wantGroup == null ? 0.14 : 0);
  if (tierIdx >= 2 && luckChance > 0 && typeof helpers?.pickLuckReward === 'function' && rand() < luckChance) {
    const lr = helpers.pickLuckReward(tier, 'Quay thưởng', rand);
    if (lr && lr['Tên gọi']) {
      if (batch) {
        batch.names.add(lr['Tên gọi']);
        batch.drops.set('Khí vận', (batch.drops.get('Khí vận') || 0) + 1);
      }
      return lr;
    }
  }

  const band = strengthBandOf(heroEffectiveLv(stat));
  const tierItems = LSY_REWARD_POOL.filter((x) => x['Phẩm cấp'] === tier);
  let cands = tierItems.filter((x) => {
    const seg = x['Bậc sức mạnh'] || x['Đoạn sức mạnh'] || x['Cấp độ'];
    return Array.isArray(seg) && seg.includes(band);
  });
  if (!cands.length) cands = tierItems;

  const weights = cands.map((x) => {
    let w = wantGroup && x['Nhóm'] === wantGroup ? 3.8 : 1.0;
    const sr = String(x['Tên gọi'] || '').split('·')[0].trim();
    if (batch && batch.names.has(x['Tên gọi'])) w *= 0.001;
    else if (seenSet && seenSet.has(x['Tên gọi'])) w *= REPEATABLE_SLOT_SERIES.has(sr) ? 0.45 : 0.06;
    if (batch && (batch.drops.get(x['Điểm rơi']) || 0) >= 2) w *= 0.3;
    return w;
  });
  const sumW = weights.reduce((a, b) => a + b, 0);
  let picked = cands[0];
  if (sumW > 0) {
    let roll = rand() * sumW;
    picked = cands[cands.length - 1];
    for (let i = 0; i < cands.length; i += 1) {
      roll -= weights[i];
      if (roll < 0) {
        picked = cands[i];
        break;
      }
    }
  }

  if (batch) {
    batch.names.add(picked['Tên gọi']);
    batch.drops.set(picked['Điểm rơi'], (batch.drops.get(picked['Điểm rơi']) || 0) + 1);
  }

  const ringCapped = isAtSoulRingCap(stat);
  const srName = String(picked['Tên gọi'] || '').split('·')[0].trim();
  let dropTarget = picked['Điểm rơi'];
  let desc = picked['Giải thích'];
  if (dropTarget === 'Cấp bậc Hồn lực' && ringCapped) {
    dropTarget = 'Hồn hoàn';
    desc = resolveAdaptiveRingDesc(tier, stat) || 'Hiện đang ở trạng thái cấp tròn chục thiếu Hồn hoàn, tự động chuyển sang kéo bằng niên hạn Hồn hoàn yếu sẵn có.';
  } else if (srName === 'Chân Long Hồn Cốt') {
    desc = resolveAdaptiveBoneDesc(tier, stat);
  } else if (srName === 'Tôi Hoàn Long Tủy' || srName === 'Thối Hoàn Long Tủy') {
    desc = resolveAdaptiveRingDesc(tier, stat) || desc;
  } else if ((srName === 'Võ Hồn Thuế Biến' || srName === 'Võ Hồn Lột Xác' || srName === 'Võ Hồn Thoát Biến') && (tier === 'Đỏ' || tier === 'Kim' || tier === 'Thải')) {
    desc = resolveAdaptiveSoulDesc(tier, stat) || desc;
  }

  const out = {
    'Tên gọi': picked['Tên gọi'],
    'Phẩm cấp': picked['Phẩm cấp'],
    'Nguồn gốc': 'Quay thưởng',
    'Xuất xứ': 'Đấu La',
    'Giải thích': String(desc || '').slice(0, 220),
    'Điểm rơi': dropTarget,
  };
  if (picked['Hạng mục']) out['Hạng mục'] = picked['Hạng mục'];
  return out;
}

function buildConquestChoiceReward(girlName, tier, choiceKey, stat, helpers, targetSoul = '', domOn = false, targetBone = '') {
  const safeTier = TIER_RANK.includes(tier) ? tier : 'Đỏ';
  const shortGirl = String(girlName || 'Đạo lữ').trim().slice(0, 20);
  const modeTag = domOn ? 'Thần phục' : 'Cộng hưởng';
  const souls = heroSoulNames(stat);
  const validSoul = targetSoul && souls.includes(targetSoul) ? targetSoul.slice(0, 24) : '';
  const validBone = BONE_SLOTS.includes(targetBone) ? targetBone : '';

  if (choiceKey === 'Khí vận ban phúc' && typeof helpers?.pickLuckReward === 'function') {
    const lr = helpers.pickLuckReward(safeTier, 'Nhiệm vụ');
    if (lr && lr['Tên gọi']) return lr;
  }

  if (choiceKey === 'Thăng hoa Hồn hoàn') {
    const dynRing = resolveAdaptiveRingDesc(safeTier, stat, validSoul);
    const fallbackMap = {
      'Thải': 'Ưu tiên nâng Hồn hoàn yếu nhất lên hoàn cam kim 20 vạn năm, các Hồn hoàn còn lại mỗi hoàn +5 vạn năm.',
      'Kim': 'Ưu tiên nâng Hồn hoàn yếu nhất chưa đủ 10 vạn năm lên hoàn đỏ 10 vạn năm, hoặc toàn hoàn +3 vạn năm.',
      'Đỏ': 'Ưu tiên nâng Hồn hoàn yếu nhất chưa đủ vạn năm lên hoàn đen vạn năm, hoặc toàn hoàn +1 vạn năm.',
    };
    return {
      'Tên gọi': `${shortGirl} ${modeTag}·Thăng hoa Hồn hoàn`.slice(0, 64),
      'Phẩm cấp': safeTier,
      'Nguồn gốc': 'Nhiệm vụ',
      'Xuất xứ': 'Đấu La',
      'Giải thích': `Hậu lễ mãn văn cùng ${shortGirl}: ${dynRing || fallbackMap[safeTier] || fallbackMap['Đỏ']}`.slice(0, 220),
      'Điểm rơi': 'Hồn hoàn',
    };
  }

  if (choiceKey === 'Tiến hóa Võ Hồn') {
    const dynSoul = resolveAdaptiveSoulDesc(safeTier, stat, validSoul);
    const fallbackMap = {
      'Thải': `Tiến hóa ${validSoul ? `【${validSoul}】` : 'Võ Hồn chưa đạt Siêu Thần cấp'} thành Siêu Thần cấp, Long mạch hiện tại +5, thức tỉnh +1.`,
      'Kim': `Nâng ${validSoul ? `【${validSoul}】` : 'Võ Hồn phẩm chất thấp nhất'} lên Thần cấp, nồng độ Long mạch hiện tại +5.`,
      'Đỏ': `Nâng ${validSoul ? `【${validSoul}】` : 'Võ Hồn phẩm chất thấp nhất'} lên Đỉnh cấp và ngưng hoàn huyết mạch, Long mạch hiện tại +4.`,
    };
    return {
      'Tên gọi': `${shortGirl} ${modeTag}·Tiến hóa Võ Hồn`.slice(0, 64),
      'Phẩm cấp': safeTier,
      'Nguồn gốc': 'Nhiệm vụ',
      'Xuất xứ': 'Đấu La',
      'Giải thích': `Hậu lễ mãn văn cùng ${shortGirl}: ${dynSoul || fallbackMap[safeTier] || fallbackMap['Đỏ']}`.slice(0, 220),
      'Điểm rơi': 'Võ Hồn',
    };
  }

  if (choiceKey === 'Chân Long Hồn Cốt') {
    const dynBone = resolveAdaptiveBoneDesc(safeTier, stat, validBone);
    return {
      'Tên gọi': `${shortGirl} ${modeTag}·Chân Long Hồn Cốt`.slice(0, 64),
      'Phẩm cấp': safeTier,
      'Nguồn gốc': 'Nhiệm vụ',
      'Xuất xứ': 'Đấu La',
      'Giải thích': `Hậu lễ mãn văn cùng ${shortGirl}: ${dynBone}`.slice(0, 220),
      'Điểm rơi': 'Hồn cốt',
    };
  }

  // Phần thưởng bản nguyên tinh thần cao cấp bảo đảm khi bể Khí vận đã đầy
  return {
    'Tên gọi': `${shortGirl} ${modeTag}·Thần Nguyên Quán Đỉnh`.slice(0, 64),
    'Phẩm cấp': safeTier,
    'Nguồn gốc': 'Nhiệm vụ',
    'Xuất xứ': 'Đấu La',
    'Giải thích': `Hậu lễ mãn văn cùng ${shortGirl}: Tăng mạnh điểm số Tinh thần lực, nồng độ huyết mạch Long tộc hiện tại +5.`.slice(0, 220),
    'Điểm rơi': 'Tinh thần lực',
  };
}

function dedupeRoster(list, domOn = false) {
  if (!Array.isArray(list)) return [];
  const map = new Map();
  for (const raw of list) {
    if (!raw || typeof raw !== 'object') continue;
    const name = String(raw['Họ tên'] || '').trim();
    if (!name) continue;
    const pct = clampInt(raw['Tiến độ'] != null ? raw['Tiến độ'] : raw['Tiến độ long văn'], 0, 100, 0);
    const bodyLv = clampInt(raw['Tầng tố thể'] != null ? raw['Tầng tố thể'] : raw['Số tầng tố thể'], 1, 10, 1);
    const cnt = clampInt(raw['Số lần giao hợp'], 1, 9999, 1);
    const partsTxt = String(raw['Bộ phận khai phá'] || raw['Bộ vị khai phá'] || raw['Bộ phận khai phát'] || raw['Vị trí khai phát'] || '').trim();
    const recTxt = String(raw['Thật lục bản nguyên'] || raw['Thực lục bản nguyên'] || raw['Ghi chép bản nguyên'] || '').trim();
    const stateTxt = String(raw['Trạng thái thân tâm'] || '').trim();
    const contractDate = String(raw['Ngày kết khế'] || raw['Đã kết khế'] || '').trim();
    const claimed = raw['Mốc đã nhận'] != null ? clampInt(raw['Mốc đã nhận'], 0, 3, 0) : (raw['Đã phát định đỉnh'] ? 3 : 0);
    const prev = map.get(name);
    if (!prev) {
      map.set(name, {
        'Họ tên': name,
        'Tiến độ': pct,
        'Giai đoạn': calcMarkStage(pct, domOn),
        'Tử khế độc chiếm': raw['Tử khế độc chiếm'] !== false,
        'Tầng tố thể': bodyLv,
        'Biến đổi thể chất': calcBodySculpt(bodyLv),
        'Số lần giao hợp': cnt,
        'Bộ phận khai phá': partsTxt,
        'Thật lục bản nguyên': recTxt,
        'Trạng thái thân tâm': sanitizeMindStateForMode(stateTxt, pct, domOn),
        'Mốc đã nhận': claimed,
        'Ngày kết khế': contractDate,
      });
    } else {
      const mergedPct = Math.max(prev['Tiến độ'], pct);
      const mergedBody = Math.max(prev['Tầng tố thể'], bodyLv);
      map.set(name, {
        'Họ tên': name,
        'Tiến độ': mergedPct,
        'Giai đoạn': calcMarkStage(mergedPct, domOn),
        'Tử khế độc chiếm': Boolean(prev['Tử khế độc chiếm'] || raw['Tử khế độc chiếm'] !== false),
        'Tầng tố thể': mergedBody,
        'Biến đổi thể chất': calcBodySculpt(mergedBody),
        'Số lần giao hợp': Math.max(prev['Số lần giao hợp'], cnt),
        'Bộ phận khai phá': partsTxt || prev['Bộ phận khai phá'],
        'Thật lục bản nguyên': recTxt || prev['Thật lục bản nguyên'],
        'Trạng thái thân tâm': sanitizeMindStateForMode(stateTxt || prev['Trạng thái thân tâm'], mergedPct, domOn),
        'Mốc đã nhận': Math.max(prev['Mốc đã nhận'], claimed),
        'Ngày kết khế': contractDate || prev['Ngày kết khế'],
      });
    }
  }
  return [...map.values()].slice(-24);
}

function dedupeDeceptions(list) {
  if (!Array.isArray(list)) return [];
  const map = new Map();
  for (const raw of list) {
    if (!raw || typeof raw !== 'object') continue;
    const name = String(raw['Họ tên'] || '').trim();
    if (!name) continue;
    const mode = normalizeDeceiveMode(raw['Hiệu quả']);
    let fallbackDesc = 'Coi cử chỉ thân mật là bình thường hợp lý, khi bản thân nổi dục chỉ chìm vào ảo mộng tự tiết và không để lại dấu vết.';
    if (mode === 'Giảm cảnh giác') fallbackDesc = 'Chịu ảnh hưởng từ Long Đồng mà vô thức hạ xuống phòng bị tâm lý, càng dễ dàng thuận theo yêu cầu thân cận.';
    else if (mode === 'Che khuất tầm nhìn') fallbackDesc = 'Tự động bỏ qua động tĩnh thân mật xung quanh, coi như chỉ là trò chuyện bình thường.';
    map.set(name, {
      'Họ tên': name,
      'Hiệu quả': mode,
      'Bóp méo nhận thức': String(raw['Bóp méo nhận thức'] || '').trim() || fallbackDesc,
    });
  }
  return [...map.values()].slice(-16);
}

function parseExtBlock(inner) {
  const canonMap = new Map([
    ['nhân vật', 'Nhân vật'],
    ['giai đoạn', 'Giai đoạn'],
    ['tiến độ', 'Tiến độ'],
    ['tiêu đề', 'Tiêu đề'],
    ['phản bổ', 'Phản bổ'],
    ['phản hồi', 'Phản bổ'],
    ['hạng mục', 'Hạng mục'],
    ['mục tiêu', 'Mục tiêu'],
    ['hiệu quả', 'Hiệu quả'],
    ['bóp méo', 'Bóp méo'],
  ]);
  const lines = String(inner == null ? '' : inner).replace(/^\n+|\n+$/gu, '').split('\n');
  const meta = {};
  let idx = 0;
  for (; idx < lines.length; idx += 1) {
    const m = /^\s*([^｜|\n]{1,28}?)\s*[｜|](.*)$/u.exec(lines[idx]);
    if (!m) break;
    const canon = canonMap.get(m[1].trim().toLowerCase());
    if (!canon) break;
    meta[canon] = m[2].trim();
  }
  return { meta, body: lines.slice(idx).join('\n').trim() };
}

function extractProgressNum(progressText) {
  const s = String(progressText || '');
  const nums = [...s.matchAll(/(\d{1,3})\s*%/gu)].map((m) => clampInt(m[1], 0, 100, 0));
  if (nums.length >= 2) return { from: nums[0], to: nums[nums.length - 1] };
  if (nums.length === 1) return { from: null, to: nums[0] };
  return null;
}

function renderWombSealSvg(pct) {
  const p = clampInt(pct, 0, 100, 0);
  if (p >= 100) {
    return `<svg viewBox="-24 -24 48 48" fill="none" stroke="currentColor" stroke-width="1.55" aria-hidden="true">
      <path d="M0-17C9.5-12 15.5-3.8 12.2 6.2C9.2 13.4 3.2 16.4 0 19.5C-3.2 16.4-9.2 13.4-12.2 6.2C-15.5-3.8-9.5-12 0-17Z" fill="currentColor" fill-opacity=".32"/>
      <path d="M-19-4C-14-9-9-7-6-2M19-4C14-9 9-7 6-2" stroke-linecap="round" stroke-opacity=".85"/>
      <path d="M0-10.5L2.8-3 10.2-3 4.2 1.6 6.6 9.2 0 4.6-6.6 9.2-4.2 1.6-10.2-3-2.8-3Z" stroke-linejoin="round"/>
      <circle r="2.7" fill="#FFF6E5" stroke="none"/>
    </svg>`;
  }
  if (p >= 35) {
    return `<svg viewBox="-24 -24 48 48" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
      <path d="M0-15.5C7.6-10.5 12.5-3 10.2 5.2C8 11.4 3 14.2 0 17.2C-3 14.2-8 11.4-10.2 5.2C-12.5-3-7.6-10.5 0-15.5Z" fill="currentColor" fill-opacity=".16"/>
      <path d="M-15-3C-11-6.5-7.5-5-5-1.5M15-3C11-6.5 7.5-5 5-1.5" stroke-linecap="round" stroke-opacity=".68"/>
      <circle r="2.6" fill="currentColor" stroke="none" opacity=".9"/>
    </svg>`;
  }
  return `<svg viewBox="-24 -24 48 48" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true">
    <path d="M0-13.5C5.8-8.5 9-2 7.8 4.2C6.6 9.2 2.6 12.2 0 14.8C-2.6 12.2-6.6 9.2-7.8 4.2C-9-2-5.8-8.5 0-13.5Z" stroke-opacity=".84"/>
  </svg>`;
}

function renderLustPulseCrestSvg() {
  return `<svg class="lsy-lust-svg" viewBox="-26 -26 52 52" fill="none" stroke="currentColor" stroke-width="1.55" aria-hidden="true">
    <circle class="lsy-lc-ring" r="22" stroke-opacity=".22" stroke-dasharray="2.5 3.5"/>
    <path class="lsy-lc-wing" d="M-21-3C-16-10-10.5-8.5-7.5-2.5C-11 1.5-15.5 2-21-3ZM21-3C16-10 10.5-8.5 7.5-2.5C11 1.5 15.5 2 21-3Z" fill="currentColor" fill-opacity=".14"/>
    <path class="lsy-lc-heart" d="M0-15.5C8.8-10.6 14.2-2.8 11.2 6.2C8.4 13 2.8 15.8 0 18.8C-2.8 15.8-8.4 13-11.2 6.2C-14.2-2.8-8.8-10.6 0-15.5Z" fill="currentColor" fill-opacity=".24"/>
    <path d="M-7.5-2.2Q0 4.8 7.5-2.2M0-8.8V9.2" stroke-opacity=".82" stroke-linecap="round"/>
    <circle class="lsy-lc-core" r="3.1" fill="#FFF4F8" stroke="none"/>
  </svg>`;
}

function renderEssenceCrestSvg() {
  return `<svg class="lsy-ess-svg" viewBox="-26 -26 52 52" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
    <circle r="21" stroke-opacity=".2" stroke-dasharray="3 3"/>
    <path d="M0-17L5.2-5.2L17 0L5.2 5.2L0 17L-5.2 5.2L-17 0L-5.2-5.2Z" fill="currentColor" fill-opacity=".18" stroke-linejoin="round"/>
    <circle r="6.5" stroke-opacity=".55"/>
    <circle r="2.6" fill="#FFF9E8" stroke="none"/>
  </svg>`;
}

function renderHeroineAvatarHtml(name, pct, stat, hostW, esc) {
  const hit = resolveHeroineAvatar(name, stat, hostW);
  const nameTokens = String(name || '').trim().split(/\s+/u).filter(Boolean);
  const glyph = nameTokens.length ? nameTokens[nameTokens.length - 1].charAt(0).toUpperCase() : 'N';
  const imgTag = hit && hit.src
    ? `<img class="lsy-av-img" src="${esc(hit.src)}" alt="${esc(name)}" loading="lazy" decoding="async">`
    : '';
  return `<div class="lsy-girl-av ${hit && hit.src ? 'has-img' : 'is-cameo'}" data-girl-av="${esc(name)}">
    <div class="lsy-av-ring">
      ${imgTag}
      <span class="lsy-av-cameo" aria-hidden="true">
        <svg viewBox="-36 -50 72 100" fill="none" stroke="currentColor" stroke-width=".95">
          <rect x="-31" y="-45" width="62" height="90" rx="2" stroke-opacity=".22"/>
          <path d="M-25-39H25M-25 39H25" stroke-opacity=".28"/>
          <circle cy="-4" r="19" stroke-opacity=".26" stroke-dasharray="2 3"/>
          <path d="M0-21C7.5-14 11.5-5 9 4C6.5 10.5 2.5 14 0 17C-2.5 14-6.5 10.5-9 4C-11.5-5-7.5-14 0-21Z" fill="currentColor" fill-opacity=".1" stroke-opacity=".34"/>
        </svg>
        <i>${esc(glyph)}</i>
      </span>
    </div>
    <span class="lsy-av-seal" title="Long Văn Tử Cung ${pct}%">${renderWombSealSvg(pct)}</span>
  </div>`;
}

let uiSelectedStar = 1;
let uiConquestOpt = 'Thăng hoa Hồn hoàn';
let uiConquestGirl = '';
let uiConquestSoul = '';
let uiConquestBone = '';
let uiViewTab = 'all'; // 'all' | 'altar' | 'roster' | 'ledger'
let uiRosterFilter = 'all'; // 'all' | 'present' | 'growing' | 'full'
let uiMobileWheelOpen = false;
let uiOddsOpen = false;
let uiCodexOpen = false;
let uiActiveToast = null; // { msg, expiresAt }
let uiLastDrawBatch = null; // { total, out, tally, best, settled }

// ── Đăng ký mở rộng Bàn tay vàng ──

const LSY_DEF = {
  id: 'Long Thần Dâm',
  key: 'dragon-lust',
  'Biển': 'Long Thần Dâm',
  'Thẻ tab': 'Long Thần Dâm',
  'Tên mặc định': 'Long Thần Huyết Mạch',
  'Xưng hô mặc định': 'Ký chủ',
  'Lời đề': 'Song tu phản bổ phá cảnh, long văn viên mãn ban phúc',
  'Giải thích': 'Bàn tay vàng huyết mạch chí cao bắt nguồn từ Long Thần sơ đại (dùng chung cho nam, nữ và futa): song tu tăng tu vi và rút công pháp, hồn hoàn, hồn cốt, khí vận từ bậc Trắng đến Thải; giao hoan giúp dục hỏa về 0; nếu dục hỏa đầy trăm vẫn không giải tỏa sẽ kích hoạt huyết mạch phản phệ trừng phạt nặng và đóng băng quỹ thưởng.',
  'Khí vận tri tình': true,
  'Màu': ['#ECCE94', '#0B0A10'],
  'Khẩu vị mẫu': SILENT_BLOODLINE_TONES,

  'Khối ban đầu'(draft, _base, startDate) {
    const who = String((draft && (draft['Thân phận nguyên tác'] || draft['Họ tên'] || draft['Võ Hồn'] || '')) || '');
    const isDragonLine = /(Lam Hiên Vũ|Đường Vũ Lân|Cổ Nguyệt|Long|Rồng)/iu.test(who);
    const initBlood = detectDraftDragonStage(draft);
    return {
      'Thần thông': {
        'Chi phối thức hải': false,
        'Cấp bậc huyết mạch': initBlood.lv,
        'Nguyên túy huyết mạch': initBlood.essence,
        'Đã hiệu chuẩn huyết mạch': false,
        'Chỉ số dục hỏa': isDragonLine ? 30 : 24,
        'Trạng thái dục hỏa': 'Bình ổn',
        'Đang phản phệ': false,
        'Số lần phản phệ': 0,
        'Ngày tính gần nhất': String(startDate || ''),
        'Ngày giải tỏa gần nhất': '',
        'Hôm nay đã tăng': 0,
        'Tầng đã chốt': '',
        'Chế độ Long Tinh': 'Song hiệu cùng lợi',
        'Dương nguyên song tu': 0,
        'Số lần song tu': 0,
        'Tổng cấp phá cảnh': 0,
        'Ngụy trang hiện tại': '',
        'Điểm neo thời không': '',
        'Bảo mật vẹn toàn': true,
      },
      'Quỹ tặng': {
        'Lượt rút': 2,
        'Điểm dung luyện': 0,
        'Tổng đã rút': 0,
        'Cách bảo hiểm Đỏ': 10,
        'Cách bảo hiểm Kim': 30,
        'Chưa ra Thải': 0,
        'Thiên hướng': 'Cân bằng',
        'Đã ra': [],
        'Gần đây': [],
        'Thưởng thần phục chờ chọn': [],
      },
      'Mệnh phổ': [],
      'Khi man': [],
    };
  },

  schema(z, K) {
    const powerObj = K.pre(
      (v) => {
        if (!v || typeof v !== 'object' || Array.isArray(v)) return {};
        return {
          ...v,
          'Tổng cấp phá cảnh': v['Tổng cấp phá cảnh'] != null ? v['Tổng cấp phá cảnh'] : (v['Tổng hồn lực phản bổ'] || 0),
        };
      },
      z.object({
        'Chi phối thức hải': K.bool(false),
        'Cấp bậc huyết mạch': K.int(1, 1, 6),
        'Nguyên túy huyết mạch': K.int(10, 0, 999),
        'Đã hiệu chuẩn huyết mạch': K.bool(false),
        'Chỉ số dục hỏa': K.int(24, 0, 100),
        'Trạng thái dục hỏa': K.str('Bình ổn', 32),
        'Đang phản phệ': K.bool(false),
        'Số lần phản phệ': K.int(0, 0, 999),
        'Ngày tính gần nhất': K.str('', 32),
        'Ngày giải tỏa gần nhất': K.str('', 32),
        'Hôm nay đã tăng': K.int(0, 0, 100),
        'Tầng đã chốt': K.str('', 48),
        'Chế độ Long Tinh': K.pick(['Song hiệu cùng lợi', 'Phẩm chất song tu', 'Đắm chìm ôn dưỡng', 'Áp chế phát xuân'], 'Song hiệu cùng lợi'),
        'Dương nguyên song tu': K.int(0, 0, 999),
        'Số lần song tu': K.int(0, 0, 9999),
        'Tổng cấp phá cảnh': K.int(0, 0, 999),
        'Ngụy trang hiện tại': K.str('', 64),
        'Điểm neo thời không': K.str('', 64),
        'Bảo mật vẹn toàn': K.bool(true),
      }),
    ).transform((p) => ({
      ...p,
      'Chế độ Long Tinh': 'Song hiệu cùng lợi',
      'Trạng thái dục hỏa': calcHeatState(p['Chỉ số dục hỏa'], p['Đang phản phệ']),
    }));

    const recentItem = z.object({
      'Tên gọi': K.str('', 48),
      'Phẩm cấp': K.pick(TIER_RANK, 'Trắng'),
      'Điểm rơi': K.str('Khác', 28),
      'Ngày tháng': K.str('', 32),
    });

    const conquestBoxItem = K.pre(
      (v) => {
        if (!v || typeof v !== 'object' || Array.isArray(v)) return {};
        return {
          ...v,
          'Nhân vật': v['Nhân vật'] != null ? v['Nhân vật'] : (v['Họ tên'] || ''),
          'Bậc': v['Bậc'] != null ? v['Bậc'] : (v['Phẩm cấp'] || 'Đỏ'),
          'Ngày tháng': v['Ngày tháng'] != null ? v['Ngày tháng'] : (v['Cấp bậc'] || ''),
        };
      },
      z.object({
        'Nhân vật': K.str('', 36),
        'Bậc': K.pick(['Đỏ', 'Kim', 'Thải'], 'Đỏ'),
        'Ngày tháng': K.str('', 32),
      }),
    );

    const giftObj = K.pre(
      (v) => (v && typeof v === 'object' && !Array.isArray(v) ? v : {}),
      z.object({
        'Lượt rút': K.int(2, 0, 999),
        'Điểm dung luyện': K.int(0, 0, 99),
        'Tổng đã rút': K.int(0, 0, 999999),
        'Cách bảo hiểm Đỏ': K.int(10, 1, 10),
        'Cách bảo hiểm Kim': K.int(30, 1, 30),
        'Chưa ra Thải': K.int(0, 0, 999999),
        'Thiên hướng': K.pick(PREF_MODES, 'Cân bằng'),
        'Đã ra': K.strList(180, 64),
        'Gần đây': K.headList(recentItem, 15),
        'Thưởng thần phục chờ chọn': K.list(conquestBoxItem, 24),
      }),
    );

    const markItem = K.pre(
      (v) => {
        if (!v || typeof v !== 'object' || Array.isArray(v)) return {};
        return {
          ...v,
          'Tiến độ': v['Tiến độ'] != null ? v['Tiến độ'] : (v['Tiến độ long văn'] != null ? v['Tiến độ long văn'] : 0),
          'Tầng tố thể': v['Tầng tố thể'] != null ? v['Tầng tố thể'] : (v['Số tầng tố thể'] != null ? v['Số tầng tố thể'] : 1),
          'Bộ phận khai phá': v['Bộ phận khai phá'] != null ? v['Bộ phận khai phá'] : (v['Bộ vị khai phá'] || v['Bộ phận khai phát'] || v['Vị trí khai phát'] || ''),
          'Tử khế độc chiếm': v['Tử khế độc chiếm'] != null ? v['Tử khế độc chiếm'] : (v['Tử khế bài tha'] !== undefined ? v['Tử khế bài tha'] : true),
          'Thật lục bản nguyên': v['Thật lục bản nguyên'] != null ? v['Thật lục bản nguyên'] : (v['Thực lục bản nguyên'] || v['Ghi chép bản nguyên'] || ''),
          'Ngày kết khế': v['Ngày kết khế'] != null ? v['Ngày kết khế'] : (v['Đã kết khế'] || ''),
          'Mốc đã nhận': v['Mốc đã nhận'] != null ? v['Mốc đã nhận'] : (v['Đã phát định đỉnh'] ? 3 : 0),
        };
      },
      z.object({
        'Họ tên': K.str('', 48),
        'Tiến độ': K.int(0, 0, 100),
        'Giai đoạn': K.str('Đã kết tử khế', 48),
        'Tử khế độc chiếm': K.bool(true),
        'Tầng tố thể': K.int(1, 1, 10),
        'Biến đổi thể chất': K.str('', 80),
        'Số lần giao hợp': K.int(1, 1, 9999),
        'Bộ phận khai phá': K.str('', 140),
        'Thật lục bản nguyên': K.str('', 200),
        'Trạng thái thân tâm': K.str('', 260),
        'Mốc đã nhận': K.int(0, 0, 3),
        'Ngày kết khế': K.str('', 48),
      }),
    ).transform((it) => ({
      ...it,
      'Giai đoạn': calcMarkStage(it['Tiến độ']),
      'Biến đổi thể chất': calcBodySculpt(it['Tầng tố thể']),
    }));

    const deceiveItem = K.pre(
      (v) => {
        if (!v || typeof v !== 'object' || Array.isArray(v)) return {};
        return {
          ...v,
          'Hiệu quả': normalizeDeceiveMode(v['Hiệu quả']),
        };
      },
      z.object({
        'Họ tên': K.str('', 36),
        'Hiệu quả': K.pick(['Khi man khổ chủ', 'Giảm cảnh giác', 'Ảo mộng tự tiết', 'Che khuất tầm nhìn'], 'Khi man khổ chủ'),
        'Bóp méo nhận thức': K.str('', 140),
      }),
    );

    return z.object({
      'Thần thông': powerObj,
      'Quỹ tặng': giftObj,
      'Mệnh phổ': K.list(markItem, 24),
      'Khi man': K.list(deceiveItem, 16),
    }).transform((g) => {
      const domOn = Boolean(g['Thần thông'] && g['Thần thông']['Chi phối thức hải']);
      return {
        ...g,
        'Mệnh phổ': dedupeRoster(g['Mệnh phổ'], domOn),
        'Khi man': dedupeDeceptions(g['Khi man']),
      };
    });
  },

  onUpdated(G, afterStat, beforeStat) {
    const p = Object.assign({}, G['Thần thông'] || {});
    const prevGf = beforeStat && beforeStat['Bàn tay vàng'] && beforeStat['Bàn tay vàng']['Loại hình'] === 'Long Thần Dâm' ? beforeStat['Bàn tay vàng'] : null;
    const prevP = prevGf && prevGf['Thần thông'] && typeof prevGf['Thần thông'] === 'object' ? prevGf['Thần thông'] : null;
    const prevGift = prevGf && prevGf['Quỹ tặng'] && typeof prevGf['Quỹ tặng'] === 'object' ? prevGf['Quỹ tặng'] : null;
    p['Chi phối thức hải'] = prevP ? Boolean(prevP['Chi phối thức hải']) : Boolean(p['Chi phối thức hải']);
    p['Cấp bậc huyết mạch'] = prevP ? clampInt(prevP['Cấp bậc huyết mạch'], 1, 6, 1) : clampInt(p['Cấp bậc huyết mạch'], 1, 6, 1);
    p['Nguyên túy huyết mạch'] = prevP ? clampInt(prevP['Nguyên túy huyết mạch'], 0, 999, 10) : clampInt(p['Nguyên túy huyết mạch'], 0, 999, 10);
    p['Đã hiệu chuẩn huyết mạch'] = prevP ? Boolean(prevP['Đã hiệu chuẩn huyết mạch']) : Boolean(p['Đã hiệu chuẩn huyết mạch']);

    // Lượt đầu hiệu chuẩn huyết mạch Long tộc bậc cao có sẵn của nhân vật nguyên tác (như Cổ Nguyệt Na / Đường Vũ Lân có sẵn Đích Nguyên), nhân vật tự tạo thông thường giữ ổn định ở bậc 1 Dư Mạch·Phàm Huyết
    if (!p['Đã hiệu chuẩn huyết mạch']) {
      const canonHit = findHeroDragonBloodEntry(afterStat);
      if (canonHit && canonHit.lv > p['Cấp bậc huyết mạch']) {
        p['Cấp bậc huyết mạch'] = canonHit.lv;
        p['Nguyên túy huyết mạch'] = canonHit.lv >= 6 ? 100 : Math.max(p['Nguyên túy huyết mạch'], clampInt(canonHit.entry['Nồng độ'], 10, 95, 25));
      }
      p['Đã hiệu chuẩn huyết mạch'] = true;
    }

    // 1. Bảo vệ các trường quỹ tặng do script toàn quyền quản lý khỏi bị AI ghi đè nhầm
    const gift = prevGift
      ? JSON.parse(JSON.stringify(prevGift))
      : Object.assign(
        {
          'Lượt rút': 2,
          'Điểm dung luyện': 0,
          'Tổng đã rút': 0,
          'Cách bảo hiểm Đỏ': 10,
          'Cách bảo hiểm Kim': 30,
          'Chưa ra Thải': 0,
          'Thiên hướng': 'Cân bằng',
          'Đã ra': [],
          'Gần đây': [],
          'Thưởng thần phục chờ chọn': [],
        },
        G['Quỹ tặng'] || {},
      );

    const today = String((afterStat && afterStat['Thời không'] && afterStat['Thời không']['Ngày giới ngoại']) || '').trim();
    const roster = dedupeRoster(G['Mệnh phổ'], p['Chi phối thức hải']);
    const prevRoster = dedupeRoster(prevGf && prevGf['Mệnh phổ'], p['Chi phối thức hải']);
    const prevGirlMap = new Map(prevRoster.map((r) => [r['Họ tên'], r]));
    const nextPending = Array.isArray(G['Chờ nhập sổ']) ? G['Chờ nhập sổ'].slice() : [];

    // 2. Dục hỏa huyết mạch (Phương án A: script độc quyền quản lý · chống trùng lũy đẳng cùng tầng · 0% dư âm miễn tăng trong ngày giao hoan · từ ngày hôm sau +3%/lượt +12%/ngày và trần mỗi ngày +22%)
    const HEAT_TURN_STEP = 3;
    const HEAT_DAY_STEP = 12;
    const HEAT_SKIP_CAP = 36;
    const HEAT_DAILY_CAP = 22;

    const curFloorSig = readCurrentFloorSig();
    const prevFloorSig = prevP ? String(prevP['Tầng đã chốt'] || '') : '';
    const prevLastDayStr = prevP ? String(prevP['Ngày tính gần nhất'] || '') : String(p['Ngày tính gần nhất'] || '');
    const prevLastVentDay = prevP ? String(prevP['Ngày giải tỏa gần nhất'] || '') : String(p['Ngày giải tỏa gần nhất'] || '');
    const dateChanged = Boolean(today && prevLastDayStr && today !== prevLastDayStr);

    let passedDays = 0;
    if (today) {
      const curDay = parseDayKey(today);
      const prevDay = parseDayKey(prevLastDayStr);
      if (curDay != null && prevDay != null && curDay > prevDay) {
        passedDays = curDay - prevDay;
      }
      p['Ngày tính gần nhất'] = today;
    }

    const prevDual = prevP ? (Number(prevP['Số lần song tu']) || 0) : 0;
    const curDual = Number(p['Số lần song tu']) || 0;
    const prevHeat = prevP ? clampInt(prevP['Chỉ số dục hỏa'], 0, 100, 24) : clampInt(p['Chỉ số dục hỏa'], 0, 100, 24);
    const rawAfterHeat = clampInt(p['Chỉ số dục hỏa'], 0, 100, prevHeat);
    const prevEssence = prevP ? clampInt(prevP['Dương nguyên song tu'], 0, 999, 0) : 0;
    const rawAfterEssence = clampInt(p['Dương nguyên song tu'], 0, 999, 0);

    let rosterProgressed = Boolean(prevGf && roster.length > prevRoster.length);
    if (prevGf && !rosterProgressed) {
      for (const item of roster) {
        const oldItem = prevGirlMap.get(item['Họ tên']);
        if (!oldItem
          || clampInt(item['Tiến độ'], 0, 100, 0) > clampInt(oldItem['Tiến độ'], 0, 100, 0)
          || clampInt(item['Số lần giao hợp'], 1, 9999, 1) > clampInt(oldItem['Số lần giao hợp'], 1, 9999, 1)) {
          rosterProgressed = true;
          break;
        }
      }
    }

    // Phán định giải tỏa bằng giao hoan: tăng số lần song tu / tiến triển mệnh phổ / tăng dương nguyên song tu (dự phòng tương thích việc AI hay tự ghi Chỉ số dục hỏa = 0)
    const didVent = Boolean(
      prevGf && (
        curDual > prevDual
        || rosterProgressed
        || rawAfterEssence > prevEssence
        || (rawAfterHeat === 0 && prevHeat > 0)
      )
    );

    // Khóa chống trùng lũy đẳng cùng tầng: nếu chữ ký tầng chat hiện tại khớp với chữ ký đã chốt ở beforeStat, chặn việc tăng dục hỏa lần hai do sự kiện lặp
    const sameFloorDuplicate = Boolean(
      prevGf && curFloorSig && prevFloorSig === curFloorSig && !dateChanged && !didVent
    );

    if (!prevGf) {
      p['Chỉ số dục hỏa'] = clampInt(p['Chỉ số dục hỏa'], 0, 100, 24);
      p['Đang phản phệ'] = Boolean(p['Đang phản phệ']);
      p['Số lần phản phệ'] = clampInt(p['Số lần phản phệ'], 0, 999, 0);
      p['Ngày giải tỏa gần nhất'] = String(p['Ngày giải tỏa gần nhất'] || '');
      p['Hôm nay đã tăng'] = clampInt(p['Hôm nay đã tăng'], 0, 100, 0);
      p['Tầng đã chốt'] = String(p['Tầng đã chốt'] || '');
    } else if (didVent) {
      // Giao hoan phát tiết: lập tức đưa dục hỏa về 0, giải trừ đóng băng phản phệ, đồng thời ghi nhận ngày giải tỏa hôm nay để bật bảo vệ "miễn tăng dư âm trong ngày"
      p['Chỉ số dục hỏa'] = 0;
      p['Đang phản phệ'] = false;
      p['Số lần phản phệ'] = clampInt(prevP['Số lần phản phệ'], 0, 999, 0);
      p['Ngày giải tỏa gần nhất'] = today || prevLastVentDay;
      p['Hôm nay đã tăng'] = 0;
      p['Tầng đã chốt'] = curFloorSig || prevFloorSig;
      for (let i = nextPending.length - 1; i >= 0; i -= 1) {
        if (nextPending[i] && nextPending[i]['Tên gọi'] === 'Dục hỏa đầy tràn·Huyết mạch phản phệ' && nextPending[i]['Trạng thái'] === 'Chờ nhập sổ') {
          nextPending.splice(i, 1);
        }
      }
    } else if (sameFloorDuplicate) {
      // Tái nhập sự kiện lần hai trên cùng tầng: giữ nguyên chỉ số dục hỏa và tích lũy hôm nay
      p['Chỉ số dục hỏa'] = prevHeat;
      p['Đang phản phệ'] = Boolean(prevP['Đang phản phệ']);
      p['Số lần phản phệ'] = clampInt(prevP['Số lần phản phệ'], 0, 999, 0);
      p['Ngày giải tỏa gần nhất'] = prevLastVentDay;
      p['Hôm nay đã tăng'] = clampInt(prevP['Hôm nay đã tăng'], 0, 100, 0);
      p['Tầng đã chốt'] = curFloorSig;
    } else if (prevHeat >= 100) {
      // Lượt trước đã đạt mức đầy 100% mà lượt này vẫn chưa giao hoan phát tiết: tự động kích hoạt trừng phạt thực chất huyết mạch phản phệ!
      p['Chỉ số dục hỏa'] = 100;
      p['Đang phản phệ'] = true;
      p['Số lần phản phệ'] = clampInt((Number(prevP['Số lần phản phệ']) || 0) + 1, 0, 999, 1);
      p['Ngày giải tỏa gần nhất'] = prevLastVentDay;
      p['Hôm nay đã tăng'] = clampInt(prevP['Hôm nay đã tăng'], 0, 100, 0);
      p['Tầng đã chốt'] = curFloorSig || prevFloorSig;
      p['Dương nguyên song tu'] = 0;
      gift['Lượt rút'] = Math.max(0, clampInt(gift['Lượt rút'], 0, 999, 0) - 1);
      const hasActivePenalty = nextPending.some((x) => x && x['Tên gọi'] === 'Dục hỏa đầy tràn·Huyết mạch phản phệ' && x['Trạng thái'] === 'Chờ nhập sổ');
      if (!hasActivePenalty) {
        nextPending.push({
          'Tên gọi': 'Dục hỏa đầy tràn·Huyết mạch phản phệ',
          'Phẩm cấp': null,
          'Nguồn gốc': 'Nhiệm vụ',
          'Xuất xứ': 'Đấu La',
          'Giải thích': 'Dục hỏa đầy trăm chưa giải tỏa kích hoạt phản phệ: khí huyết tinh thần mỗi thứ -35, hồn lực giảm nửa, trọng thương thấu chi và chiến lực thực chiến -35%, sau khi giao hoan về 0 sẽ giải trừ',
          'Điểm rơi': 'Trạng thái hiệu lực',
          'Ngày tháng': today,
          'Trạng thái': 'Chờ nhập sổ',
        });
      }
    } else if (today && prevLastVentDay && today === prevLastVentDay && !dateChanged) {
      // Phương án A · Miễn tăng dư âm trong ngày: hôm nay đã hoàn tất giao hoan giải tỏa, toàn bộ các lượt còn lại trong ngày giữ ổn định trạng thái thanh sảng 0%, bỏ qua mọi giá trị AI tự cộng thêm
      p['Chỉ số dục hỏa'] = 0;
      p['Đang phản phệ'] = false;
      p['Số lần phản phệ'] = clampInt(prevP['Số lần phản phệ'], 0, 999, 0);
      p['Ngày giải tỏa gần nhất'] = prevLastVentDay;
      p['Hôm nay đã tăng'] = 0;
      p['Tầng đã chốt'] = curFloorSig || prevFloorSig;
    } else {
      // Phương án A · Tăng chậm khi chưa giao hoan: bỏ qua giá trị AI tự ý cộng vượt quyền, qua ngày tự nhiên +12%/ngày (nhảy thời gian trần +36%), cùng ngày mỗi lượt +3% và trần tổng mức tăng một ngày +22%
      let nextHeat = prevHeat;
      let nextDayAcc = dateChanged ? 0 : clampInt(prevP['Hôm nay đã tăng'], 0, 100, 0);
      if (passedDays > 0) {
        const dayGain = Math.min(HEAT_SKIP_CAP, passedDays * HEAT_DAY_STEP);
        nextHeat = Math.min(100, prevHeat + dayGain);
        nextDayAcc = Math.min(HEAT_DAILY_CAP, dayGain);
      } else if (nextDayAcc < HEAT_DAILY_CAP) {
        const turnGain = Math.min(HEAT_TURN_STEP, HEAT_DAILY_CAP - nextDayAcc);
        nextHeat = Math.min(100, prevHeat + turnGain);
        nextDayAcc += turnGain;
      }
      p['Chỉ số dục hỏa'] = nextHeat;
      p['Đang phản phệ'] = Boolean(prevP['Đang phản phệ']);
      p['Số lần phản phệ'] = clampInt(prevP['Số lần phản phệ'], 0, 999, 0);
      p['Ngày giải tỏa gần nhất'] = prevLastVentDay;
      p['Hôm nay đã tăng'] = nextDayAcc;
      p['Tầng đã chốt'] = curFloorSig || prevFloorSig;
    }

    p['Chế độ Long Tinh'] = 'Song hiệu cùng lợi';
    p['Trạng thái dục hỏa'] = calcHeatState(p['Chỉ số dục hỏa'], p['Đang phản phệ']);

    // 3. Dương nguyên song tu mỗi khi đầy 100 tự động quy đổi thành +1 lượt rút quỹ tặng huyết mạch và giữ lại phần dư tràn (trong trạng thái phản phệ thì dương nguyên đã bị thiêu hủy về 0)
    const curEssence = clampInt(p['Dương nguyên song tu'], 0, 999, 0);
    if (p['Đang phản phệ']) {
      p['Dương nguyên song tu'] = 0;
    } else if (curEssence >= 100) {
      const addDraws = Math.floor(curEssence / 100);
      p['Dương nguyên song tu'] = curEssence % 100;
      gift['Lượt rút'] = clampInt((gift['Lượt rút'] || 0) + addDraws, 0, 999, addDraws);
    } else {
      p['Dương nguyên song tu'] = curEssence;
    }

    // 4. Đối chiếu bậc mốc long văn của nhân vật nữ (sơ ấn +1 lượt rút, 50% +1 lượt rút, 100% +2 lượt rút và mở khóa một phần lễ trọng phẩm cấp cao) cùng tự động tích lũy nguyên túy huyết mạch
    const prevClaimMap = new Map(prevRoster.map((r) => [r['Họ tên'], clampInt(r['Mốc đã nhận'], 0, 3, 0)]));
    const pendingConquests = Array.isArray(gift['Thưởng thần phục chờ chọn']) ? gift['Thưởng thần phục chờ chọn'].slice() : [];
    let essenceGain = 0;
    if (prevGf && !sameFloorDuplicate && p['Cấp bậc huyết mạch'] < 6) {
      if (curDual > prevDual || rosterProgressed) essenceGain += 18;
      else if (didVent) essenceGain += 8;
    }

    for (const item of roster) {
      const targetTier = milestoneTierFromPct(item['Tiến độ']);
      if (!prevGf) {
        // Tầng khởi tạo đặt sẵn: căn thẳng theo bậc mốc hiện tại, tránh lặp vé thưởng
        item['Mốc đã nhận'] = Math.max(item['Mốc đã nhận'] || 0, targetTier);
        continue;
      }
      const prevClaimed = Math.max(item['Mốc đã nhận'] || 0, prevClaimMap.get(item['Họ tên']) || 0);
      if (targetTier > prevClaimed) {
        for (let step = prevClaimed + 1; step <= targetTier; step += 1) {
          if (step === 1) {
            gift['Lượt rút'] = clampInt((gift['Lượt rút'] || 0) + 1, 0, 999, 1);
            essenceGain += 10;
          } else if (step === 2) {
            gift['Lượt rút'] = clampInt((gift['Lượt rút'] || 0) + 1, 0, 999, 1);
            essenceGain += 20;
          } else if (step === 3) {
            gift['Lượt rút'] = clampInt((gift['Lượt rút'] || 0) + 2, 0, 999, 2);
            const npcInfo = inspectNpcPower(item['Họ tên'], afterStat);
            const isTop = npcInfo.lv >= 100 || npcInfo.fierce;
            const isTitled = !isTop && npcInfo.lv >= 90;
            const cqTier = isTop ? 'Thải' : (isTitled ? 'Kim' : 'Đỏ');
            essenceGain += cqTier === 'Thải' ? 60 : (cqTier === 'Kim' ? 45 : 30);
            if (!pendingConquests.some((c) => c && (c['Nhân vật'] || c['Họ tên']) === item['Họ tên']) && pendingConquests.length < 24) {
              pendingConquests.push({
                'Nhân vật': item['Họ tên'],
                'Bậc': cqTier,
                'Ngày tháng': npcInfo.badge || today || '',
              });
            }
          }
        }
      }
      item['Mốc đã nhận'] = Math.max(prevClaimed, targetTier);
    }
    gift['Thưởng thần phục chờ chọn'] = pendingConquests;
    if (p['Cấp bậc huyết mạch'] >= 6) {
      p['Nguyên túy huyết mạch'] = 100;
    } else if (essenceGain > 0) {
      p['Nguyên túy huyết mạch'] = clampInt((p['Nguyên túy huyết mạch'] || 0) + essenceGain, 0, 999, 10);
    }

    return {
      'Chờ nhập sổ': nextPending,
      'Thần thông': p,
      'Quỹ tặng': gift,
      'Mệnh phổ': roster,
      'Khi man': dedupeDeceptions(G['Khi man']),
    };
  },
  remind(G, stat) {
    const p = (G && G['Thần thông']) || {};
    const gift = (G && G['Quỹ tặng']) || {};
    const lv = heroEffectiveLv(stat);
    const tier = calcBloodTierName(lv);
    const bloodLv = clampInt(p['Cấp bậc huyết mạch'], 1, 6, 1);
    const stageObj = getBloodStageObj(bloodLv);
    const purity = heroDragonBloodPurity(stat);
    const bodyKind = detectHeroBodyKind(stat);
    const bodyNote = bodyKind === 'female' ? 'Nữ thân bách hợp' : (bodyKind === 'futa' ? 'Song tính Futa' : 'Nam thân');
    const heat = clampInt(p['Chỉ số dục hỏa'], 0, 100, 24);
    const backlash = Boolean(p['Đang phản phệ']);
    const heatState = calcHeatState(heat, backlash);
    const roster = Array.isArray(G && G['Mệnh phổ']) ? G['Mệnh phổ'] : [];
    const fullCount = roster.filter((r) => Number(r['Tiến độ']) >= 100).length;
    const pendArr = Array.isArray(G && G['Chờ nhập sổ']) ? G['Chờ nhập sổ'] : [];
    const pendingCnt = pendArr.filter((r) => r && r['Trạng thái'] === 'Chờ nhập sổ').length;
    const hasEvoPend = hasPendingBloodBreakthrough(pendArr);

    const domOn = Boolean(p['Chi phối thức hải']);
    const parts = [
      `Long Thần Dâm·${tier}(Bậc ${stageObj.lv}/6 ${stageObj.src}·${stageObj.rank}, Nguyên túy ${purity}%, ${bodyNote}, cấm Ting)`,
      domOn ? '【Cung văn: Thức hải thần phục(Đầy 100% thân tâm quy thuận hoàn toàn)】' : '【Cung văn: Dục cốt trầm luân(Đầy 100% cấm sửa nhân cách độc lập, chỉ cực kỳ hấp dẫn xác thịt)】',
      `Dục hỏa ${heat}%(${heatState})`,
      `Phản bổ ${p['Dương nguyên song tu'] ?? 0}%`,
      `Lượt rút ${gift['Lượt rút'] ?? 0}`,
    ];
    if (backlash) {
      parts.push('【Đang phản phệ huyết mạch: Chiến lực thực chiến -35%(Trọng thương chế ngự) và trọng thương, giao hoan sẽ về 0 và gỡ /Nhân vật chính/Trạng thái hiệu lực/Dục hỏa phản phệ】');
    } else if (heat >= 100) {
      parts.push('【Nguy: Dục hỏa đã đầy 100%! Lượt này không giao hoan tất kích hoạt trọng phạt phản phệ huyết mạch】');
    } else if (heat >= 80) {
      parts.push('【Dục hỏa nguy cao: Mau giao hoan để đưa dục hỏa về 0】');
    }
    if (hasEvoPend) {
      parts.push(`【Lượt này phản tổ phá giai: Bắt buộc theo Chờ nhập sổ dị biến nâng /Nhân vật chính/Huyết mạch lên ${stageObj.key}(Nguồn vị:${stageObj.src}) và xuất <Huyết mạch>】`);
    } else if (!hasHeroDragonBloodline(stat)) {
      parts.push(`【Lượt này bắt buộc add /Nhân vật chính/Huyết mạch/${stageObj.key}(Long tộc·Nguồn vị:${stageObj.src}·Nồng độ ${bloodLv === 1 ? 15 : 55})】`);
    }
    if (pendingCnt > 0) parts.push(`【Bắt buộc chốt ${pendingCnt} mục Chờ nhập sổ và đánh dấu Đã nhập sổ】`);
    if (roster.length) parts.push(`Mệnh phổ ${roster.length} người(đầy ${fullCount})`);
    if (p['Ngụy trang hiện tại']) parts.push(`Ảo hóa:${p['Ngụy trang hiện tại']}`);
    return parts.join('; ').slice(0, 320);
  },

  async act(action, payload, helpers) {
    const G = helpers.gfData || {};
    const stat = helpers.stat || {};
    const gift = Object.assign(
      {
        'Lượt rút': 0,
        'Điểm dung luyện': 0,
        'Tổng đã rút': 0,
        'Cách bảo hiểm Đỏ': 10,
        'Cách bảo hiểm Kim': 30,
        'Chưa ra Thải': 0,
        'Thiên hướng': 'Cân bằng',
        'Đã ra': [],
        'Gần đây': [],
        'Thưởng thần phục chờ chọn': [],
      },
      G['Quỹ tặng'] || {},
    );
    const today = helpers.today ? helpers.today() : ((stat['Thời không'] && stat['Thời không']['Ngày giới ngoại']) || '');

    if (action === 'Đổi chế độ chi phối') {
      const curP = Object.assign({}, G['Thần thông'] || {});
      const curDom = Boolean(curP['Chi phối thức hải']);
      const nextDom = payload && typeof payload['Bật'] === 'boolean'
        ? payload['Bật']
        : (payload && typeof payload['Mở'] === 'boolean'
          ? payload['Mở']
          : (payload && typeof payload.open === 'boolean' ? payload.open : !curDom));
      curP['Chi phối thức hải'] = nextDom;
      const nextRoster = dedupeRoster(G['Mệnh phổ'], nextDom);
      helpers.updateGf({ 'Thần thông': curP, 'Mệnh phổ': nextRoster });
      return {
        ok: true,
        'Chi phối thức hải': nextDom,
        msg: nextDom
          ? 'Hiệu quả đầy văn đã chuyển thành «Thức hải thần phục» (đầy 100% thân tâm quy thuận hoàn toàn, có hiệu lực từ chính văn lượt sau)'
          : 'Hiệu quả đầy văn đã chuyển thành «Dục cốt trầm luân» (đầy 100% giữ nguyên nhân cách độc lập và ngạo khí, hóa thành lực hấp dẫn xác thịt cực mạnh, có hiệu lực từ chính văn lượt sau)',
      };
    }

    if (action === 'Phản tổ huyết mạch') {
      if (G['Thần thông'] && G['Thần thông']['Đang phản phệ']) {
        return { ok: false, why: 'Dục hỏa tràn đầy đang phản phệ thiêu thân, tạm thời không thể phá giai phản tổ! Hãy giao hoan giải tỏa trong chính văn trước' };
      }
      const curP = Object.assign({}, G['Thần thông'] || {});
      const curLv = clampInt(curP['Cấp bậc huyết mạch'], 1, 6, 1);
      if (curLv >= 6) {
        return { ok: false, why: 'Huyết mạch hiện tại đã đạt đỉnh bậc 6 «Long Thần Thủy Nguyên · Thái Sơ» thể hoàn toàn tối thượng' };
      }
      if (hasPendingBloodBreakthrough(G['Chờ nhập sổ'])) {
        return { ok: false, why: 'Lượt này đã có một lần phản tổ huyết mạch chờ lột xác trong chính văn, hoàn thành cốt truyện lượt này rồi hãy thăng bậc tiếp' };
      }
      const curEss = clampInt(curP['Nguyên túy huyết mạch'], 0, 999, 10);
      if (curEss < 100) {
        return { ok: false, why: `Nguyên túy huyết mạch chưa tích đủ (hiện tại ${curEss}%/100%), có thể tích lũy thêm qua song tu, khắc đầy long văn hoặc rút quỹ tặng` };
      }

      const nextLv = curLv + 1;
      const nextStage = getBloodStageObj(nextLv);
      curP['Cấp bậc huyết mạch'] = nextLv;
      curP['Nguyên túy huyết mạch'] = nextLv >= 6 ? 100 : Math.max(0, curEss - 100);
      curP['Đã hiệu chuẩn huyết mạch'] = true;
      gift['Lượt rút'] = clampInt((gift['Lượt rút'] || 0) + nextStage.bonusDraws, 0, 999, nextStage.bonusDraws);

      const existBlood = findHeroDragonBloodEntry(stat);
      const oldKey = existBlood && existBlood.key ? existBlood.key : '';
      const evoDesc = oldKey && oldKey !== nextStage.key
        ? `Huyết mạch đột phá bậc ${nextLv} 【${nextStage.src}·${nextStage.rank}】: Gỡ 【${oldKey}】, thêm 【${nextStage.key}】(Nguồn vị:${nextStage.src}, Nguồn gốc:Biến dị, Biến từ:${oldKey}).`
        : `Huyết mạch đột phá bậc ${nextLv} 【${nextStage.src}·${nextStage.rank}】: Ghi 【${nextStage.key}】(Long tộc, Nguồn vị:${nextStage.src}, Nồng độ:55, Tầng thức tỉnh:${nextLv}).`;

      const pushed = helpers.addPendingReward({
        'Tên gọi': `Phản tổ huyết mạch·${nextStage.key}`,
        'Phẩm cấp': nextStage.rwTier,
        'Nguồn gốc': 'Nhiệm vụ',
        'Xuất xứ': 'Đấu La',
        'Giải thích': evoDesc.slice(0, 220),
        'Điểm rơi': 'Võ Hồn',
      });
      gift['Gần đây'] = [
        { 'Tên gọi': pushed['Tên gọi'], 'Phẩm cấp': pushed['Phẩm cấp'] || nextStage.rwTier, 'Điểm rơi': 'Võ Hồn', 'Ngày tháng': today },
        ...(Array.isArray(gift['Gần đây']) ? gift['Gần đây'] : []),
      ].slice(0, 15);
      helpers.updateGf({ 'Thần thông': curP, 'Quỹ tặng': gift });

      return {
        ok: true,
        'Cấp bậc huyết mạch': nextLv,
        'Nguyên túy huyết mạch': curP['Nguyên túy huyết mạch'],
        bonusDraws: nextStage.bonusDraws,
        'Phần thưởng': pushed,
        best: nextStage.rwTier,
        msg: `Huyết mạch phản tổ thành công lên bậc ${nextLv}/6 «${nextStage.label}» (tặng thêm +${nextStage.bonusDraws} lượt rút), sẽ lột xác hiệu lực ở chính văn lượt sau!`,
      };
    }

    if (action === 'Đổi thiên hướng') {
      const nextPref = PREF_MODES.includes(payload && payload['Thiên hướng']) ? payload['Thiên hướng'] : 'Cân bằng';
      gift['Thiên hướng'] = nextPref;
      helpers.updateGf({ 'Quỹ tặng': gift });
      return { ok: true, 'Thiên hướng': nextPref, msg: `Đã chuyển thiên hướng rút quỹ tặng sang «${nextPref}»` };
    }

    if (action === 'Rút quỹ tặng') {
      if (G['Thần thông'] && G['Thần thông']['Đang phản phệ']) {
        return { ok: false, why: 'Dục hỏa tràn đầy đang phản phệ thiêu thân, bể thưởng đã bị đóng băng! Hãy giao hoan giải tỏa để đưa dục hỏa về 0 trong chính văn trước' };
      }
      const count = clampInt(payload && payload.n, 1, 10, 1);
      if ((gift['Lượt rút'] || 0) < count) {
        return { ok: false, why: `Số lượt rút khả dụng không đủ (hiện còn ${gift['Lượt rút'] || 0} lượt)` };
      }
      const pref = PREF_MODES.includes(payload && payload['Thiên hướng']) ? payload['Thiên hướng'] : (gift['Thiên hướng'] || 'Cân bằng');
      gift['Thiên hướng'] = pref;
      gift['Lượt rút'] -= count;

      const seenList = Array.isArray(gift['Đã ra']) ? gift['Đã ra'].slice() : [];
      const seenSet = new Set(seenList);
      for (const r of (Array.isArray(G['Chờ nhập sổ']) ? G['Chờ nhập sổ'] : [])) {
        if (r && r['Tên gọi']) seenSet.add(r['Tên gọi']);
      }
      for (const r of (Array.isArray(G['Nhật ký nhập sổ']) ? G['Nhật ký nhập sổ'] : [])) {
        if (r && r['Tên gọi']) seenSet.add(String(r['Tên gọi']).replace(/×\d+$/u, ''));
      }

      const batch = count > 1 ? { names: new Set(), drops: new Map() } : null;
      const out = [];
      const rankOf = (t) => TIER_RANK.indexOf(t);

      for (let i = 0; i < count; i += 1) {
        let tier = rollWeightedTable(buildOddsTable(gift['Chưa ra Thải'] || 0));
        // Nếu quay từ 5 lần trở lên mà đến lượt thứ 5 vẫn toàn dưới bậc Tím thì bảo hiểm kéo lên bậc Tím
        if (count >= 5 && i === 4 && !out.some((x) => rankOf(x['Phẩm cấp']) >= rankOf('Tím')) && rankOf(tier) < rankOf('Tím')) {
          tier = 'Tím';
        }
        if ((gift['Cách bảo hiểm Kim'] || 30) <= 1 && rankOf(tier) < rankOf('Kim')) {
          tier = 'Kim';
        } else if ((gift['Cách bảo hiểm Đỏ'] || 10) <= 1 && rankOf(tier) < rankOf('Đỏ')) {
          tier = 'Đỏ';
        }

        gift['Cách bảo hiểm Đỏ'] = rankOf(tier) >= rankOf('Đỏ') ? 10 : Math.max(1, (gift['Cách bảo hiểm Đỏ'] || 10) - 1);
        gift['Cách bảo hiểm Kim'] = rankOf(tier) >= rankOf('Kim') ? 30 : Math.max(1, (gift['Cách bảo hiểm Kim'] || 30) - 1);
        gift['Chưa ra Thải'] = tier === 'Thải' ? 0 : (gift['Chưa ra Thải'] || 0) + 1;
        gift['Tổng đã rút'] = (gift['Tổng đã rút'] || 0) + 1;

        const rw = pickOneFromPool({ tier, pref, stat, helpers, seenSet, batch });
        const pushed = helpers.addPendingReward(rw);
        if (pushed && pushed['Tên gọi'] && !seenSet.has(pushed['Tên gọi'])) {
          seenSet.add(pushed['Tên gọi']);
          seenList.push(pushed['Tên gọi']);
        }
        gift['Gần đây'] = [
          { 'Tên gọi': pushed['Tên gọi'], 'Phẩm cấp': pushed['Phẩm cấp'] || tier, 'Điểm rơi': pushed['Điểm rơi'] || 'Khác', 'Ngày tháng': today },
          ...(Array.isArray(gift['Gần đây']) ? gift['Gần đây'] : []),
        ].slice(0, 15);
        out.push({ ...pushed });
      }

      const curP = Object.assign({}, G['Thần thông'] || {});
      const curBloodLv = clampInt(curP['Cấp bậc huyết mạch'], 1, 6, 1);
      if (curBloodLv < 6) {
        let addBloodEss = count * 4;
        for (const item of out) {
          addBloodEss += bonusBloodEssenceOf(item);
        }
        curP['Nguyên túy huyết mạch'] = clampInt((curP['Nguyên túy huyết mạch'] || 0) + addBloodEss, 0, 999, 10);
      }
      gift['Đã ra'] = seenList.slice(-180);
      helpers.updateGf({ 'Thần thông': curP, 'Quỹ tặng': gift });

      const best = out.reduce((m, x) => (rankOf(x['Phẩm cấp']) > rankOf(m) ? x['Phẩm cấp'] : m), 'Trắng');
      const tally = TIER_RANK.slice().reverse()
        .map((t) => [t, out.filter((x) => x['Phẩm cấp'] === t).length])
        .filter(([, k]) => k > 0)
        .map(([t, k]) => `${t}×${k}`)
        .join('  ');

      const pullLabel = count === 10 ? 'Rút 10 lần' : (count === 5 ? 'Rút 5 lần' : `Rút liên tiếp ${count} lần`);
      return {
        ok: true,
        out,
        best,
        tally,
        msg: count > 1
          ? `${pullLabel} hoàn tất (${tally}), phế phẩm không muốn dùng có thể dung luyện đổi lượt rút ngay`
          : `Rút được 【Bậc ${best}】 «${out[0]['Tên gọi']}», đã lưu vào Chờ nhập sổ`,
      };
    }

    if (action === 'Dung luyện chờ nhập sổ') {
      if (G['Thần thông'] && G['Thần thông']['Đang phản phệ']) {
        return { ok: false, why: 'Dục hỏa tràn đầy đang phản phệ thiêu thân, bể thưởng và dung luyện đã bị đóng băng! Hãy giao hoan giải tỏa trong chính văn trước' };
      }
      const rawPending = Array.isArray(G['Chờ nhập sổ']) ? G['Chờ nhập sổ'].slice() : [];
      if (!rawPending.length) return { ok: false, why: 'Hiện Chờ nhập sổ đang trống, không có vật phẩm có thể dung luyện' };

      const maxTier = payload && TIER_RANK.includes(payload.maxTier) ? payload.maxTier : null;
      const wantIdx = payload && Number.isInteger(Number(payload.index)) && payload.index !== '' && payload.index != null
        ? Number(payload.index)
        : -1;
      const wantName = String((payload && (payload['Tên gọi'] || payload.name)) || '').trim();

      const curP = Object.assign({}, G['Thần thông'] || {});
      const curBloodLv = clampInt(curP['Cấp bậc huyết mạch'], 1, 6, 1);
      const pendBreak = hasPendingBloodBreakthrough(rawPending);
      let availBloodEss = clampInt(curP['Nguyên túy huyết mạch'], 0, 999, 0);
      const canRefundEss = (needEss) => {
        if (!(needEss > 0)) return true;
        if (curBloodLv >= 6) return !pendBreak;
        return availBloodEss >= needEss;
      };

      let gainedPts = 0;
      let refundBloodEss = 0;
      let recycledCount = 0;
      let skippedLockedEss = 0;
      const recycledNames = [];
      const keptPending = [];

      if (maxTier) {
        const maxRank = TIER_RANK.indexOf(maxTier);
        for (const item of rawPending) {
          if (isRecyclablePending(item) && TIER_RANK.indexOf(item['Phẩm cấp']) <= maxRank) {
            const qty = Math.max(1, Math.round(Number(item['Số lượng']) || 1));
            const needEss = bonusBloodEssenceOf(item) * qty;
            if (!canRefundEss(needEss)) {
              skippedLockedEss += 1;
              keptPending.push(item);
              continue;
            }
            if (needEss > 0 && curBloodLv < 6) availBloodEss -= needEss;
            gainedPts += (SMELT_POINTS[item['Phẩm cấp']] || 0) * qty;
            refundBloodEss += needEss;
            recycledCount += qty;
            recycledNames.push(item['Tên gọi']);
          } else {
            keptPending.push(item);
          }
        }
        if (!recycledCount) {
          return {
            ok: false,
            why: skippedLockedEss > 0
              ? 'Nguyên túy huyết mạch đi kèm Nguyên huyết/Long đan chờ dung luyện đã dùng để phản tổ phá giai, không thể dung luyện hoàn trả nữa'
              : `Trong Chờ nhập sổ hiện không có vật phẩm có thể dung luyện từ bậc ${maxTier} trở xuống`,
          };
        }
      } else {
        let hitIdx = -1;
        if (wantIdx >= 0 && wantIdx < rawPending.length && (!wantName || rawPending[wantIdx]?.['Tên gọi'] === wantName)) {
          hitIdx = wantIdx;
        } else if (wantName) {
          for (let i = rawPending.length - 1; i >= 0; i -= 1) {
            if (rawPending[i] && rawPending[i]['Trạng thái'] === 'Chờ nhập sổ' && rawPending[i]['Tên gọi'] === wantName) {
              hitIdx = i;
              break;
            }
          }
        }
        if (hitIdx < 0) {
          return { ok: false, why: 'Không tìm thấy vật phẩm Chờ nhập sổ này (có thể đã nhập sổ hoặc đã dung luyện)' };
        }
        const target = rawPending[hitIdx];
        if (!isRecyclablePending(target)) {
          return { ok: false, why: 'Mục trừng phạt phản phệ hoặc đột phá phản tổ huyết mạch không thể dung luyện bỏ đi' };
        }
        const qty = Math.max(1, Math.round(Number(target['Số lượng']) || 1));
        const needEss = bonusBloodEssenceOf(target) * qty;
        if (!canRefundEss(needEss)) {
          return { ok: false, why: 'Nguyên túy huyết mạch đi kèm vật phẩm này đã dùng để phản tổ phá giai, không thể dung luyện hoàn trả nữa' };
        }
        gainedPts = (SMELT_POINTS[target['Phẩm cấp']] || 0) * qty;
        refundBloodEss = needEss;
        recycledCount = qty;
        recycledNames.push(target['Tên gọi']);
        for (let i = 0; i < rawPending.length; i += 1) {
          if (i !== hitIdx) keptPending.push(rawPending[i]);
        }
      }

      const prevSmelt = clampInt(gift['Điểm dung luyện'], 0, 99, 0);
      const totalSmelt = prevSmelt + gainedPts;
      const addTickets = Math.floor(totalSmelt / 100);
      gift['Điểm dung luyện'] = totalSmelt % 100;
      gift['Lượt rút'] = clampInt((gift['Lượt rút'] || 0) + addTickets, 0, 999, addTickets);
      if (refundBloodEss > 0 && curBloodLv < 6) {
        curP['Nguyên túy huyết mạch'] = Math.max(0, clampInt(curP['Nguyên túy huyết mạch'], 0, 999, 0) - refundBloodEss);
      }
      helpers.updateGf({ 'Chờ nhập sổ': keptPending, 'Thần thông': curP, 'Quỹ tặng': gift });

      return {
        ok: true,
        recycledCount,
        gainedPts,
        addTickets,
        'Điểm dung luyện': gift['Điểm dung luyện'],
        'Lượt rút': gift['Lượt rút'],
        recycledNames,
        best: addTickets > 0 ? 'Kim' : 'Vàng',
        msg: addTickets > 0
          ? `Đã dung luyện ${recycledCount} phế phẩm (+${gainedPts} Linh túy), quy đổi +${addTickets} lượt rút (dư ${gift['Điểm dung luyện']}/100)`
          : `Đã dung luyện ${recycledCount} phế phẩm, Linh túy +${gainedPts} (hiện ${gift['Điểm dung luyện']}/100, đủ 100 tự động +1 lượt rút)`,
      };
    }

    if (action === 'Nhập thẳng vật tư') {
      if (G['Thần thông'] && G['Thần thông']['Đang phản phệ']) {
        return { ok: false, why: 'Dục hỏa tràn đầy đang phản phệ thiêu thân, hãy giao hoan giải phong trong chính văn trước' };
      }
      const rawPending = Array.isArray(G['Chờ nhập sổ']) ? G['Chờ nhập sổ'].slice() : [];
      const part = (stat['Thời không'] && stat['Thời không']['Phần hiện tại']) || 'Đấu 1';
      const nextLog = Array.isArray(G['Nhật ký nhập sổ']) ? G['Nhật ký nhập sổ'].slice() : [];
      const nextSummaries = Array.isArray(G['Tóm tắt nhập thẳng']) ? G['Tóm tắt nhập thẳng'].slice() : [];
      const remainPending = [];
      let settledCount = 0;

      for (const r of rawPending) {
        if (!canDirectBagPending(r, stat)) {
          remainPending.push(r);
          continue;
        }
        const drop = fixDropForPart(r['Điểm rơi'], part);
        const qty = Math.max(1, Math.round(Number(r['Số lượng']) || 1));
        if (drop === 'Hành trang') {
          if (!stat['Hành trang'] || typeof stat['Hành trang'] !== 'object' || Array.isArray(stat['Hành trang'])) stat['Hành trang'] = {};
          const ex = stat['Hành trang'][r['Tên gọi']] && typeof stat['Hành trang'][r['Tên gọi']] === 'object' ? stat['Hành trang'][r['Tên gọi']] : null;
          if (ex) {
            ex['Số lượng'] = Math.min(1e9, Math.max(1, Number(ex['Số lượng']) || 1) + qty);
          } else {
            stat['Hành trang'][r['Tên gọi']] = {
              'Hạng mục': r['Hạng mục'] || 'Kỳ trân',
              'Số lượng': qty,
              'Giải thích': r['Giải thích'] || `Ban tặng huyết mạch bậc ${r['Phẩm cấp'] || ''}`,
              ...(r['Phẩm cấp'] ? { 'Phẩm cấp': `Bậc ${r['Phẩm cấp']}` } : {}),
            };
          }
        } else if (drop === 'Ví tiền') {
          if (!stat['Ví tiền'] || typeof stat['Ví tiền'] !== 'object' || Array.isArray(stat['Ví tiền'])) stat['Ví tiền'] = {};
          const coin = (part === 'Đấu 3' || part === 'Đấu 4') ? 'Liên Bang Tệ' : 'Kim Hồn Tệ';
          const mult = (part === 'Đấu 3' || part === 'Đấu 4') ? 50 : 1;
          const mNum = /(\d+)\s*(vạn)?\s*(Kim Hồn Tệ|Liên Bang Tệ|Đấu La Tệ|Tinh La Tệ)/iu.exec(String(r['Giải thích'] || '') + ' ' + String(r['Tên gọi'] || ''));
          const unitVal = mNum
            ? Number(mNum[1]) * (mNum[2] ? 10000 : 1)
            : (WALLET_TIER_VAL[r['Phẩm cấp']] || 200) * mult;
          const curCoin = mNum && mNum[3] ? mNum[3] : coin;
          stat['Ví tiền'][curCoin] = Math.max(0, Number(stat['Ví tiền'][curCoin]) || 0) + unitVal * qty;
        } else if (drop === 'Khí vận' && r['Từ khóa'] && typeof r['Từ khóa'] === 'object') {
          if (!stat['Nhân vật chính'] || typeof stat['Nhân vật chính'] !== 'object') stat['Nhân vật chính'] = {};
          if (!stat['Nhân vật chính']['Khí vận'] || typeof stat['Nhân vật chính']['Khí vận'] !== 'object') stat['Nhân vật chính']['Khí vận'] = { 'Từ khóa': {}, 'Kết cục': null };
          if (!stat['Nhân vật chính']['Khí vận']['Từ khóa'] || typeof stat['Nhân vật chính']['Khí vận']['Từ khóa'] !== 'object') stat['Nhân vật chính']['Khí vận']['Từ khóa'] = {};
          const bag = stat['Nhân vật chính']['Khí vận']['Từ khóa'];
          if (bag[r['Tên gọi']] || Object.keys(bag).length >= 9) {
            remainPending.push(r);
            continue;
          }
          if (r['Phẩm cấp'] === 'Thải' && Object.values(bag).filter((x) => x && x['Phẩm cấp'] === 'Thải').length >= 2) {
            remainPending.push(r);
            continue;
          }
          bag[r['Tên gọi']] = { ...JSON.parse(JSON.stringify(r['Từ khóa'])), 'Nguồn gốc': r['Nguồn gốc'] || 'Quay thưởng', 'Ngày nhận': r['Ngày tháng'] || today };
        } else {
          remainPending.push(r);
          continue;
        }
        settledCount += qty;
        const label = qty > 1 ? `${r['Tên gọi']}×${qty}` : r['Tên gọi'];
        nextLog.unshift({ 'Tên gọi': label.slice(0, 76), 'Điểm rơi': drop, 'Ngày tháng': r['Ngày tháng'] || today });
        nextSummaries.push(`${label} (${r['Phẩm cấp'] ? 'Bậc ' + r['Phẩm cấp'] + '→' : '→'}${drop})`.slice(0, 92));
      }

      if (!settledCount) {
        return { ok: false, why: 'Trong Chờ nhập sổ hiện không có vật tư Hành trang / Ví tiền / Khí vận thường quy nào có thể nhập thẳng vào túi' };
      }

      helpers.updateGf({
        'Chờ nhập sổ': remainPending,
        'Nhật ký nhập sổ': nextLog.slice(0, 50),
        'Tóm tắt nhập thẳng': [...new Set(nextSummaries)].slice(-120),
      });

      return {
        ok: true,
        settledCount,
        msg: `Đã nhập thẳng ${settledCount} vật tư thường quy vào Hành trang / Ví tiền / Khí vận, các món cốt lõi giữ lại chờ đối chiếu ở chính văn`,
      };
    }

    if (action === 'Nhận lễ thần phục') {
      if (G['Thần thông'] && G['Thần thông']['Đang phản phệ']) {
        return { ok: false, why: 'Dục hỏa tràn đầy đang phản phệ thiêu thân, bể thưởng đã bị đóng băng! Hãy giao hoan giải tỏa để đưa dục hỏa về 0 trong chính văn trước' };
      }
      const queue = Array.isArray(gift['Thưởng thần phục chờ chọn']) ? gift['Thưởng thần phục chờ chọn'].slice() : [];
      if (!queue.length) return { ok: false, why: 'Hiện không có trọng lễ thần phục nào đang chờ nhận' };
      const wantName = String((payload && (payload['Nhân vật'] || payload['Họ tên'])) || '').trim();
      const idx = wantName ? queue.findIndex((c) => c && (c['Nhân vật'] || c['Họ tên']) === wantName) : 0;
      const target = queue[idx >= 0 ? idx : 0];
      const targetName = target['Nhân vật'] || target['Họ tên'] || '';
      const targetTier = target['Bậc'] || target['Phẩm cấp'] || 'Đỏ';
      const choice = String((payload && (payload['Lựa chọn'] || payload['Tùy chọn'])) || 'Thăng hoa Hồn hoàn').trim();
      const targetSoul = String((payload && (payload['Võ Hồn mục tiêu'] || payload['Mục tiêu Võ Hồn'])) || '').trim();
      const targetBone = String((payload && (payload['Vị trí mục tiêu'] || payload['Bộ phận mục tiêu'])) || '').trim();

      queue.splice(idx >= 0 ? idx : 0, 1);
      gift['Thưởng thần phục chờ chọn'] = queue;

      const domOn = Boolean(G['Thần thông'] && G['Thần thông']['Chi phối thức hải']);
      const rw = buildConquestChoiceReward(targetName, targetTier, choice, stat, helpers, targetSoul, domOn, targetBone);
      const pushed = helpers.addPendingReward(rw);
      const curP = Object.assign({}, G['Thần thông'] || {});
      const curBloodLv = clampInt(curP['Cấp bậc huyết mạch'], 1, 6, 1);
      const cqEss = curBloodLv < 6 ? bonusBloodEssenceOf(pushed) : 0;
      if (cqEss > 0) {
        curP['Nguyên túy huyết mạch'] = clampInt((curP['Nguyên túy huyết mạch'] || 0) + cqEss, 0, 999, 10);
      }
      gift['Gần đây'] = [
        { 'Tên gọi': pushed['Tên gọi'], 'Phẩm cấp': pushed['Phẩm cấp'] || targetTier, 'Điểm rơi': pushed['Điểm rơi'] || 'Khác', 'Ngày tháng': today },
        ...(Array.isArray(gift['Gần đây']) ? gift['Gần đây'] : []),
      ].slice(0, 15);
      helpers.updateGf({ 'Thần thông': curP, 'Quỹ tặng': gift });

      return {
        ok: true,
        'Phần thưởng': pushed,
        msg: `Đã nhận «${pushed['Tên gọi']}» (Bậc ${pushed['Phẩm cấp']}${cqEss > 0 ? ` · Nguyên túy +${cqEss}%` : ''}), kết toán có hiệu lực ở chính văn lượt sau`,
      };
    }

    return { ok: false, why: `Thao tác không được hỗ trợ: ${action}` };
  },

  page({ W: hostWin, D: hostDoc, INFO, shared, act, disabledReason, syncBar }) {
    // ── Trình kết xuất khối <long_dam_cung_van> trong tầng ──
    const dragonMarkBlock = {
      render(seg, kit) {
        try {
          const { meta, body } = parseExtBlock(seg && seg.inner);
          const prog = extractProgressNum(meta['Tiến độ']);
          const lines = body ? body.split('\n').filter((l) => l.trim()) : [];
          const stEnv = kit && kit.env && kit.env.stat;
          const domOn = Boolean(stEnv && stEnv['Bàn tay vàng'] && stEnv['Bàn tay vàng']['Thần thông'] && stEnv['Bàn tay vàng']['Thần thông']['Chi phối thức hải']);
          const explicitDom = /Thần phục hoàn toàn|Cận kề thần phục|Thư phục/iu.test(String(meta['Giai đoạn'] || ''));
          const isFull = (prog && prog.to >= 100) || /100%|Thần phục hoàn toàn|Viên mãn|Thành hình|Thư phục/iu.test(String(meta['Giai đoạn'] || ''));
          const fullBadgeTxt = (domOn || explicitDom) ? 'Tử Cung Long Văn · Thần phục hoàn toàn' : 'Tử Cung Long Văn · Bản nguyên viên mãn';
          return kit.h(
            'section',
            { class: 'dlp dl-lsy-card dl-lsy-mark' + (isFull ? ' is-full' : '') },
            kit.h(
              'header',
              { class: 'dl-lsy-chd dlp-nodeco' },
              kit.h('span', { class: 'dl-lsy-badge', text: isFull ? fullBadgeTxt : 'Tử Cung Long Văn' }),
              meta['Nhân vật'] ? kit.h('b', { class: 'dl-lsy-who', text: meta['Nhân vật'] }) : null,
              meta['Giai đoạn'] ? kit.h('span', { class: 'dl-lsy-stage', text: meta['Giai đoạn'] }) : null,
              meta['Tiến độ'] ? kit.h('span', { class: 'dl-lsy-prog-txt', text: meta['Tiến độ'] }) : null,
            ),
            meta['Tiêu đề'] ? kit.h('h5', { class: 'dl-lsy-ctitle dlp-nodeco', text: meta['Tiêu đề'] }) : null,
            prog != null
              ? kit.h('div', { class: 'dl-lsy-bar' }, kit.h('i', { style: { width: `${prog.to}%` } }))
              : null,
            meta['Phản bổ']
              ? kit.h('div', { class: 'dl-lsy-gain dlp-nodeco', text: 'Song tu phản bổ: ' + meta['Phản bổ'] })
              : null,
            kit.h(
              'div',
              { class: 'dl-lsy-cbody' },
              lines.map((l) => kit.h('p', { class: 'dl-lsy-p' }, kit.sub ? kit.sub(l) : l)),
            ),
          );
        } catch (err) {
          console.warn('[Đấu La Bàn Tay Vàng · Long Thần Dâm] Kết xuất dự phòng khối Cung Văn', err);
          return kit.h('div', { class: 'dlp dlp-block' }, String((seg && seg.inner) || ''));
        }
      },
    };

    // ── Trình kết xuất khối <long_dam_hoac_dong> trong tầng ──
    const dragonEyeBlock = {
      render(seg, kit) {
        try {
          const { meta, body } = parseExtBlock(seg && seg.inner);
          const lines = body ? body.split('\n').filter((l) => l.trim()) : [];
          const eyeBadge = meta['Hiệu quả'] || meta['Hạng mục'] || 'Long Đồng Khi Man';
          const eyeTarget = meta['Mục tiêu'] || meta['Nhân vật'];
          return kit.h(
            'section',
            { class: 'dlp dl-lsy-card dl-lsy-eye' },
            kit.h(
              'header',
              { class: 'dl-lsy-chd dlp-nodeco' },
              kit.h('span', { class: 'dl-lsy-badge eye', text: eyeBadge }),
              eyeTarget ? kit.h('b', { class: 'dl-lsy-who', text: eyeTarget }) : null,
            ),
            meta['Tiêu đề'] ? kit.h('h5', { class: 'dl-lsy-ctitle dlp-nodeco', text: meta['Tiêu đề'] }) : null,
            meta['Bóp méo']
              ? kit.h('div', { class: 'dl-lsy-gain dlp-nodeco', text: 'Bóp méo nhận thức: ' + meta['Bóp méo'] })
              : null,
            kit.h(
              'div',
              { class: 'dl-lsy-cbody' },
              lines.map((l) => kit.h('p', { class: 'dl-lsy-p' }, kit.sub ? kit.sub(l) : l)),
            ),
          );
        } catch (err) {
          console.warn('[Đấu La Bàn Tay Vàng · Long Thần Dâm] Kết xuất dự phòng khối Hoặc Đồng', err);
          return kit.h('div', { class: 'dlp dlp-block' }, String((seg && seg.inner) || ''));
        }
      },
    };

    const CREST_MARK_URI = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='-36 -36 72 72' fill='none'%3E%3Ccircle r='29' stroke='%23ECCE94' stroke-opacity='.11' stroke-width='.8' stroke-dasharray='2 3.5'/%3E%3Cpath d='M-26-4C-20-12-13-10-9-3C-14 2-19 3-26-4ZM26-4C20-12 13-10 9-3C14 2 19 3 26-4Z' stroke='%23EC7B9E' stroke-opacity='.15' stroke-width='.9'/%3E%3Cpath d='M0-20C11-13.5 17.5-3.5 13.8 7.5C10.5 15.8 3.6 19.5 0 23C-3.6 19.5-10.5 15.8-13.8 7.5C-17.5-3.5-11-13.5 0-20Z' stroke='%23ECCE94' stroke-opacity='.16' stroke-width='1'/%3E%3Cpath d='M-9-2.5Q0 5.5 9-2.5M0-11V11' stroke='%23EC7B9E' stroke-opacity='.14' stroke-width='.85'/%3E%3C/svg%3E")`;
    const CREST_EYE_URI = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='-36 -36 72 72' fill='none' stroke='%239BC4BC' stroke-width='.9'%3E%3Ccircle r='28' stroke-opacity='.1' stroke-dasharray='2 4'/%3E%3Cpath d='M-27 0Q0-18 27 0Q0 18-27 0Z' stroke-opacity='.16'/%3E%3Ccircle r='9.5' stroke-opacity='.14'/%3E%3Cellipse rx='2.4' ry='7.8' fill='%239BC4BC' fill-opacity='.09' stroke='none'/%3E%3C/svg%3E")`;

    /* ── v9.0 Tinh Duy Bí Khuê · Lưu Kim Phi Dạ Lục (B: Cung văn hô hấp kết hợp chân dung 3:4 & tiếng lòng + A: Bố cục serif hắc diện thạch cao cấp + D: Thánh khoán chiết quang & thang bậc 6 sao) ── */

    const CSS = `
@property --lsy-ang{
  syntax:'<angle>';
  inherits:false;
  initial-value:135deg;
}
@keyframes lsy-spin-cw{to{transform:rotate(360deg)}}
@keyframes lsy-spin-ccw{to{transform:rotate(-360deg)}}
@keyframes lsy-conic-turn{from{--lsy-ang:0deg}to{--lsy-ang:360deg}}
@keyframes lsy-nebula-breath{
  0%,100%{transform:scale(.97);opacity:.54}
  50%{transform:scale(1.03);opacity:.76}
}
@keyframes lsy-silk-tide{
  0%,100%{stroke-opacity:.11}
  50%{stroke-opacity:.26}
}
@keyframes lsy-halo-breath{
  0%,100%{transform:scale(.94);opacity:.15}
  50%{transform:scale(1.08);opacity:.32}
}
@keyframes lsy-slit-breath{
  0%,100%{transform:scaleX(1)}
  50%{transform:scaleX(.82)}
}
@keyframes lsy-womb-pulse{
  0%,100%{transform:scale(1);filter:drop-shadow(0 0 6px var(--lc-glow,rgba(236,123,158,.38)))}
  42%{transform:scale(1.075);filter:drop-shadow(0 0 13px var(--lc-glow,rgba(236,123,158,.68)))}
  68%{transform:scale(1.02);filter:drop-shadow(0 0 8px var(--lc-glow,rgba(236,123,158,.46)))}
}
@keyframes lsy-aurora-drift{
  0%{transform:translate3d(-1.5%, -1%, 0) scale(1)}
  100%{transform:translate3d(2%, 1.5%, 0) scale(1.03)}
}
@keyframes lsy-mote-float{
  0%{transform:translate3d(0, 10px, 0) scale(.75);opacity:0}
  38%{opacity:.34}
  100%{transform:translate3d(0, -18px, 0) scale(1.05);opacity:0}
}
@keyframes lsy-bar-glide{
  0%{transform:translate3d(-120%,0,0)}
  45%,100%{transform:translate3d(240%,0,0)}
}
@keyframes lsy-sheen-sweep{
  0%{transform:translateX(-150%) skewX(-22deg)}
  30%,100%{transform:translateX(270%) skewX(-22deg)}
}
@keyframes lsy-ripple-out{
  0%{transform:scale(.5);opacity:.58}
  100%{transform:scale(2.6);opacity:0}
}
@keyframes lsy-card-pop{
  0%{opacity:0;transform:translateY(8px) scale(.97)}
  100%{opacity:1;transform:none}
}

/* Long Thần Dâm UI CSS */
#dl-root .jp[data-sys="dragon-lust"],
#dl-root .jp[data-sys="dragon-lust"].jp-in>*{
  animation:none !important;
  opacity:1;
}
#dl-root .jp[data-sys="dragon-lust"] .lsy-wheel-svg,
#dl-root .jp[data-sys="dragon-lust"] .lsy-wheel-svg *,
#dl-root .jp[data-sys="dragon-lust"] .lsy-snode,
#dl-root .jp[data-sys="dragon-lust"] .lsy-snode:focus,
#dl-root .jp[data-sys="dragon-lust"] .lsy-snode:focus-visible{
  outline:none !important;
  box-shadow:none !important;
  -webkit-tap-highlight-color:transparent;
}

/* Long Thần Dâm UI CSS */
#dl-root .jp[data-sys="dragon-lust"]{
  --s1:#ECCE94;
  --s2:#0B0A10;
  --s3:#EC7B9E;
  --lsy-celadon:#9BC4BC;
  --sg:rgba(236,206,148,.34);
  --lsy-aura-a:rgba(236,206,148,.10);
  --lsy-aura-b:rgba(236,123,158,.11);
  --lsy-aura-c:rgba(155,196,188,.07);
  --tx:#F5EFE4;
  --tx2:#C9C0CA;
  --tx3:#968E9E;
  --ln:rgba(236,206,148,.16);
  --ln2:rgba(236,206,148,.36);
  position:relative;
  overflow:clip;
  border-radius:2px;
  background:
    radial-gradient(circle at 1px 1px,rgba(236,206,148,.05) 1px,transparent 0) 0 0 / 22px 22px,
    linear-gradient(174deg,#0E0D14 0%,#0A090E 52%,#110C14 100%);
  border:1px solid rgba(236,206,148,.24);
  border-top:1.5px solid rgba(236,206,148,.58);
  border-bottom:1px solid rgba(236,123,158,.34);
  box-shadow:
    inset 0 1px 0 rgba(255,249,236,.16),
    0 26px 56px -20px rgba(0,0,0,.92);
}
#dl-root .jp[data-sys="dragon-lust"]::before{
  content:"";position:absolute;inset:0;z-index:0;pointer-events:none;
  background:
    radial-gradient(50% 46% at 15% 20%,var(--lsy-aura-a),transparent 70%),
    radial-gradient(48% 46% at 88% 76%,var(--lsy-aura-b),transparent 72%),
    radial-gradient(44% 40% at 52% 12%,var(--lsy-aura-c),transparent 74%);
  transform-origin:50% 50%;
  animation:lsy-aurora-drift 20s ease-in-out infinite alternate;
}
#dl-root .jp[data-sys="dragon-lust"]>*{position:relative;z-index:1}
#dl-root .jp[data-sys="dragon-lust"] [hidden]{display:none !important}

/* Long Thần Dâm UI CSS */
#dl-root .jp[data-sys="dragon-lust"] .lsy-dial-bezel{transform-origin:0px 0px;animation:lsy-spin-cw 112s linear infinite}
#dl-root .jp[data-sys="dragon-lust"] .lsy-dial-filigree{transform-origin:0px 0px;animation:lsy-spin-ccw 82s linear infinite}
#dl-root .jp[data-sys="dragon-lust"] .lsy-silk-orb-a{transform-origin:0px 0px;animation:lsy-spin-cw 64s linear infinite}
#dl-root .jp[data-sys="dragon-lust"] .lsy-silk-orb-b{transform-origin:0px 0px;animation:lsy-spin-ccw 74s linear infinite}
#dl-root .jp[data-sys="dragon-lust"] .lsy-iris-ring{transform-origin:0px 0px;animation:lsy-spin-ccw 56s linear infinite}
#dl-root .jp[data-sys="dragon-lust"] .lsy-nebula-glow{transform-origin:0px 0px;animation:lsy-nebula-breath 15s ease-in-out infinite}
#dl-root .jp[data-sys="dragon-lust"] .lsy-silk-web{animation:lsy-silk-tide 22s ease-in-out infinite}
#dl-root .jp[data-sys="dragon-lust"] .lsy-dragon-slit{
  transform-origin:0px 0px;
  animation:lsy-slit-breath 9.5s ease-in-out infinite;
  transition:transform .26s cubic-bezier(.2,.9,.2,1),fill .26s;
}
#dl-root .jp[data-sys="dragon-lust"] .lsy-altar.is-pulsing .lsy-dragon-slit{
  transform:scaleX(.28);fill:#FFF9E4;animation:none;
}
#dl-root .jp[data-sys="dragon-lust"] .lsy-mote{
  animation:lsy-mote-float var(--dur,13s) ease-in-out infinite;
  animation-delay:var(--del,0s);
  pointer-events:none;
}
#dl-root .jp[data-sys="dragon-lust"] .lsy-ripple-ring{
  transform-origin:0px 0px;
  animation:lsy-ripple-out .82s cubic-bezier(.16,.8,.24,1) forwards;
  pointer-events:none;
}

/* Long Thần Dâm UI CSS */
#dl-root .jp[data-sys="dragon-lust"] .lsy-view-bar{
  display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px 14px;
  padding:8px 26px;
  border-bottom:1px solid rgba(236,206,148,.16);
  background:linear-gradient(90deg,rgba(11,10,16,.84),rgba(20,13,22,.72));
}
#dl-root .jp[data-sys="dragon-lust"] .lsy-view-tabs{
  display:inline-flex;align-items:center;flex-wrap:wrap;gap:2px 14px;
}
#dl-root .jp[data-sys="dragon-lust"] .lsy-vtab{
  position:relative;padding:6px 2px;border:0;border-radius:0;
  font:600 12px/1.3 var(--serif);letter-spacing:.08em;color:var(--tx3);
  background:transparent;cursor:pointer;
  transition:color .18s;
}
#dl-root .jp[data-sys="dragon-lust"] .lsy-vtab::after{
  content:"";position:absolute;left:0;right:0;bottom:-1px;height:2px;
  background:linear-gradient(90deg,#ECCE94,#EC7B9E);
  transform:scaleX(0);transform-origin:0 50%;transition:transform .22s cubic-bezier(.2,.8,.2,1);
}
#dl-root .jp[data-sys="dragon-lust"] .lsy-vtab:hover{color:#F5EFE4}
#dl-root .jp[data-sys="dragon-lust"] .lsy-vtab.on{
  color:#FFF6E3;font-weight:700;
  text-shadow:0 0 14px rgba(236,206,148,.38);
}
#dl-root .jp[data-sys="dragon-lust"] .lsy-vtab.on::after{transform:scaleX(1)}
#dl-root .jp[data-sys="dragon-lust"] .lsy-vtab em{
  font-style:normal;font-family:var(--mono);font-size:10.5px;margin-left:4px;
  padding:0 5px;color:#ECCE94;background:rgba(236,206,148,.11);border:1px solid rgba(236,206,148,.24);
}
#dl-root .jp[data-sys="dragon-lust"] .lsy-dom-toggle{
  display:inline-flex;align-items:center;gap:7px;padding:4.5px 13px;
  font:600 11px/1.3 var(--sans);letter-spacing:.04em;cursor:pointer;
  clip-path:polygon(6px 0,100% 0,calc(100% - 6px) 100%,0 100%);
  transition:background .18s,border-color .18s,color .18s,filter .18s;
}
#dl-root .jp[data-sys="dragon-lust"] .lsy-dom-toggle.is-dom{
  color:#FCE8B4;background:linear-gradient(90deg,rgba(236,206,148,.18),rgba(236,206,148,.07));
  border:1px solid rgba(236,206,148,.46);
}
#dl-root .jp[data-sys="dragon-lust"] .lsy-dom-toggle.is-dom:hover:not([disabled]){
  background:rgba(236,206,148,.25);border-color:rgba(248,222,164,.72);
}
#dl-root .jp[data-sys="dragon-lust"] .lsy-dom-toggle.is-lure{
  color:#FFDCE9;background:linear-gradient(90deg,rgba(236,123,158,.20),rgba(236,123,158,.07));
  border:1px solid rgba(236,123,158,.52);
}
#dl-root .jp[data-sys="dragon-lust"] .lsy-dom-toggle.is-lure:hover:not([disabled]){
  background:rgba(236,123,158,.28);border-color:rgba(248,162,192,.76);
}
#dl-root .jp[data-sys="dragon-lust"] .lsy-dom-toggle .dot{
  width:6px;height:6px;transform:rotate(45deg);flex:none;
  background:#F4D484;box-shadow:0 0 7px rgba(244,212,132,.8);
}
#dl-root .jp[data-sys="dragon-lust"] .lsy-dom-toggle.is-lure .dot{
  background:#F58AB0;box-shadow:0 0 7px rgba(245,138,176,.88);
}
#dl-root .jp[data-sys="dragon-lust"] .lsy-dom-toggle[disabled]{opacity:.45;cursor:not-allowed}
#dl-root .jp[data-sys="dragon-lust"][data-lsy-view="altar"] [data-sec-roster],
#dl-root .jp[data-sys="dragon-lust"][data-lsy-view="altar"] [data-tasks-wrap],
#dl-root .jp[data-sys="dragon-lust"][data-lsy-view="altar"] [data-ledger-wrap]{display:none !important}
#dl-root .jp[data-sys="dragon-lust"][data-lsy-view="roster"] [data-altar],
#dl-root .jp[data-sys="dragon-lust"][data-lsy-view="roster"] [data-ledger-wrap]{display:none !important}
#dl-root .jp[data-sys="dragon-lust"][data-lsy-view="ledger"] [data-altar],
#dl-root .jp[data-sys="dragon-lust"][data-lsy-view="ledger"] [data-sec-roster]{display:none !important}
#dl-root .jp[data-sys="dragon-lust"] .lsy-wheel-fold-btn{
  display:none;width:100%;padding:6px 12px;
  background:linear-gradient(90deg,rgba(236,206,148,.11),rgba(236,206,148,.03));
  border:0;border-left:2px solid #ECCE94;
  color:#F6DDA0;font:600 11.5px/1.35 var(--serif);letter-spacing:.06em;cursor:pointer;text-align:left;
  justify-content:space-between;align-items:center;gap:8px;
}

/* Long Thần Dâm UI CSS */
#dl-root .jp[data-sys="dragon-lust"] .lsy-altar{
  display:grid;grid-template-columns:250px minmax(0,1fr);gap:26px;align-items:start;
  padding:20px 26px 22px;
  border-bottom:1px solid var(--ln);
}
#dl-root .jp[data-sys="dragon-lust"] .lsy-wheel-col{
  display:flex;flex-direction:column;align-items:center;gap:10px;
  padding-right:10px;border-right:1px solid rgba(236,206,148,.12);
}
#dl-root .jp[data-sys="dragon-lust"] .lsy-wheel-wrap{
  position:relative;width:232px;height:232px;
  display:grid;place-items:center;
  filter:drop-shadow(0 12px 28px rgba(0,0,0,.72));
}
#dl-root .jp[data-sys="dragon-lust"] .lsy-wheel-svg{width:100%;height:100%;overflow:visible;user-select:none}
#dl-root .jp[data-sys="dragon-lust"] .lsy-snode{cursor:pointer;pointer-events:all}
#dl-root .jp[data-sys="dragon-lust"] .lsy-snode .hit{fill:rgba(0,0,0,.001);stroke:none}
#dl-root .jp[data-sys="dragon-lust"] .lsy-snode .halo{
  fill:rgba(236,206,148,.9);stroke:none;transform-origin:0px 0px;
  animation:lsy-halo-breath 7.6s ease-in-out infinite;
  animation-delay:var(--st-del,0s);
}
#dl-root .jp[data-sys="dragon-lust"] .lsy-snode.iris .halo{fill:rgba(155,196,188,.9)}
#dl-root .jp[data-sys="dragon-lust"] .lsy-snode .ring{
  fill:transparent;stroke:rgba(236,206,148,.24);stroke-width:1.15;
  transition:stroke .24s,stroke-opacity .24s,transform .24s;transform-origin:0px 0px;
}
#dl-root .jp[data-sys="dragon-lust"] .lsy-snode:hover .ring{stroke:#F7E2AA;stroke-opacity:.7;transform:scale(1.08)}
#dl-root .jp[data-sys="dragon-lust"] .lsy-snode.sel .ring{
  stroke:#FCEAB8;stroke-opacity:.9;stroke-width:1.35;
}
#dl-root .jp[data-sys="dragon-lust"] .lsy-snode .core{
  transform:rotate(45deg);transform-origin:0px 0px;transition:transform .24s,fill .24s;
  fill:#ECCE94;filter:drop-shadow(0 0 4px rgba(236,206,148,.55));
}
#dl-root .jp[data-sys="dragon-lust"] .lsy-snode.iris .core{fill:#9BC4BC;filter:drop-shadow(0 0 4px rgba(155,196,188,.55))}
#dl-root .jp[data-sys="dragon-lust"] .lsy-snode:hover .core{transform:rotate(45deg) scale(1.16)}
#dl-root .jp[data-sys="dragon-lust"] .lsy-snode.sel .core{fill:#FFF7E4;transform:rotate(45deg) scale(1.15)}
#dl-root .jp[data-sys="dragon-lust"] .lsy-star-lbl{
  font:600 10.5px/1 var(--serif);letter-spacing:.04em;fill:var(--tx2);pointer-events:none;transition:fill .22s;
}
#dl-root .jp[data-sys="dragon-lust"] .lsy-star-lbl.sel{fill:#FFF6E4;font-weight:700}

/* Long Thần Dâm UI CSS */
#dl-root .jp[data-sys="dragon-lust"] .lsy-star-cap{
  width:100%;padding:7px 10px 7px 11px;border-radius:0;
  background:linear-gradient(90deg,rgba(236,206,148,.09),transparent 92%);
  border:0;border-left:2px solid #ECCE94;
  font-size:11.5px;line-height:1.52;color:var(--tx2);text-align:left;
}
#dl-root .jp[data-sys="dragon-lust"] .lsy-star-cap-hd{
  display:flex;align-items:center;justify-content:space-between;gap:6px;margin-bottom:2px;
}
#dl-root .jp[data-sys="dragon-lust"] .lsy-star-cap b{
  color:#F6DFA8;display:block;margin:0;font:700 12px/1.3 var(--serif);letter-spacing:.06em;
}
#dl-root .jp[data-sys="dragon-lust"] .lsy-star-steps{
  display:inline-flex;align-items:center;gap:3px;flex:none;
}
#dl-root .jp[data-sys="dragon-lust"] .lsy-star-step{
  width:18px;height:18px;padding:0;border-radius:0;
  display:grid;place-items:center;cursor:pointer;
  font:700 11px/1 var(--mono);color:var(--tx2);
  background:rgba(236,206,148,.06);border:1px solid rgba(236,206,148,.24);
  transition:color .16s,border-color .16s,background .16s;
}
#dl-root .jp[data-sys="dragon-lust"] .lsy-star-step:hover,
#dl-root .jp[data-sys="dragon-lust"] .lsy-star-step:focus-visible{
  color:#FFF6E4;border-color:#ECCE94;background:rgba(236,206,148,.18);outline:none;
}

#dl-root .jp[data-sys="dragon-lust"] .lsy-cmd-col{
  display:flex;flex-direction:column;gap:0;min-width:0;
}
#dl-root .jp[data-sys="dragon-lust"] .lsy-eyebrow{
  font:600 10px/1.2 var(--sans);letter-spacing:.24em;color:#EC7B9E;
  display:flex;align-items:center;gap:8px;margin-bottom:4px;
}
#dl-root .jp[data-sys="dragon-lust"] .lsy-eyebrow::after{
  content:"";flex:1;height:1px;background:linear-gradient(90deg,rgba(236,123,158,.32),rgba(236,206,148,.16),transparent);
}
#dl-root .jp[data-sys="dragon-lust"] .lsy-title-bar{
  display:flex;align-items:baseline;justify-content:space-between;flex-wrap:wrap;gap:6px 14px;
  padding-bottom:10px;border-bottom:1px solid rgba(236,206,148,.18);
}
#dl-root .jp[data-sys="dragon-lust"] .lsy-title-main{display:flex;align-items:center;flex-wrap:wrap;gap:10px}
#dl-root .jp[data-sys="dragon-lust"] .lsy-title-main h3{
  margin:0;font:700 24px/1.12 var(--serif);letter-spacing:.14em;color:#FFF8EC;
  text-shadow:0 2px 22px rgba(236,206,148,.26);
}
#dl-root .jp[data-sys="dragon-lust"] .lsy-tier-pill{
  padding:3px 12px;border-radius:0;
  font:700 11px/1.4 var(--sans);letter-spacing:.05em;
  color:#F7E3B5;
  background:linear-gradient(90deg,rgba(236,206,148,.18),rgba(236,123,158,.12));
  border:1px solid rgba(236,206,148,.48);
  clip-path:polygon(6px 0,100% 0,calc(100% - 6px) 100%,0 100%);
}
#dl-root .jp[data-sys="dragon-lust"] .lsy-tally-txt{font-size:11.5px;color:var(--tx3);letter-spacing:.02em}
#dl-root .jp[data-sys="dragon-lust"] .lsy-tally-txt b{
  color:#F5DCA2;font:700 13px/1 var(--serif);font-variant-numeric:tabular-nums;
}

/* Long Thần Dâm UI CSS */
#dl-root .jp[data-sys="dragon-lust"] .lsy-blood-box{
  padding:11px 0 12px;border-radius:0;
  background:transparent;
  border:0;border-bottom:1px solid rgba(236,206,148,.15);
  box-shadow:none;
  display:flex;flex-direction:column;gap:7px;
}
#dl-root .jp[data-sys="dragon-lust"] .lsy-blood-box.is-ready{
  padding:11px 12px 12px;margin:2px 0;
  background:linear-gradient(95deg,rgba(236,206,148,.12),rgba(236,123,158,.08) 65%,transparent);
  border-left:2px solid #ECCE94;
}
#dl-root .jp[data-sys="dragon-lust"] .lsy-blood-hd{
  display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:6px 10px;
}
#dl-root .jp[data-sys="dragon-lust"] .lsy-blood-info{
  display:flex;align-items:center;flex-wrap:wrap;gap:8px;min-width:0;
}
#dl-root .jp[data-sys="dragon-lust"] .lsy-blood-badge{
  padding:2px 8px;border-radius:0;font:800 10.5px/1.4 var(--mono);letter-spacing:.04em;
  color:#130E18;background:var(--bc,#C4BCCF);
  clip-path:polygon(4px 0,100% 0,calc(100% - 4px) 100%,0 100%);
}
#dl-root .jp[data-sys="dragon-lust"] .lsy-blood-name{
  font:700 13.5px/1.3 var(--serif);letter-spacing:.06em;color:#FFF7E8;
}
#dl-root .jp[data-sys="dragon-lust"] .lsy-blood-sup{
  font:500 11px/1.3 var(--sans);color:var(--tx3);
}
#dl-root .jp[data-sys="dragon-lust"] .lsy-blood-act{
  display:inline-flex;align-items:center;gap:10px;flex-wrap:wrap;
}
#dl-root .jp[data-sys="dragon-lust"] .lsy-blood-pips{
  display:inline-flex;align-items:center;gap:0;font:700 10.5px/1 var(--mono);color:rgba(236,206,148,.22);
}
#dl-root .jp[data-sys="dragon-lust"] .lsy-blood-pips i{
  font-style:normal;display:inline-flex;align-items:center;
}
#dl-root .jp[data-sys="dragon-lust"] .lsy-blood-pips i+i::before{
  content:"";display:inline-block;width:9px;height:1px;margin:0 2px;
  background:rgba(236,206,148,.2);
}
#dl-root .jp[data-sys="dragon-lust"] .lsy-blood-pips i.on{
  color:#F6DDA0;text-shadow:0 0 8px rgba(246,221,160,.55);
}
#dl-root .jp[data-sys="dragon-lust"] .lsy-blood-pips i.on::before{
  background:linear-gradient(90deg,#ECCE94,#F5A4BE);
}
#dl-root .jp[data-sys="dragon-lust"] .lsy-blood-btn{
  padding:5.5px 13px;border-radius:0;font:700 11.5px/1.2 var(--sans);letter-spacing:.04em;
  color:#150D18;border:0;
  background:linear-gradient(125deg,#FBE8BA,#E8B972 52%,#E58AA8);
  clip-path:polygon(7px 0,100% 0,calc(100% - 7px) 100%,0 100%);
  box-shadow:0 4px 16px -4px rgba(238,182,136,.52);
  transition:transform .15s,filter .2s,opacity .2s;
}
#dl-root .jp[data-sys="dragon-lust"] .lsy-blood-btn:hover:not([disabled]){
  transform:translateY(-1px);filter:brightness(1.06);
}
#dl-root .jp[data-sys="dragon-lust"] .lsy-blood-btn.muted{
  color:var(--tx3);background:rgba(236,206,148,.06);
  border:1px solid rgba(236,206,148,.2);box-shadow:none;clip-path:none;
}
#dl-root .jp[data-sys="dragon-lust"] .lsy-blood-btn[disabled]{opacity:.62;cursor:not-allowed;transform:none}
#dl-root .jp[data-sys="dragon-lust"] .lsy-blood-note{
  font-size:11px;line-height:1.45;color:var(--tx3);
}
#dl-root .jp[data-sys="dragon-lust"] .lsy-blood-note b{color:#F3D89C;font-weight:600}

/* Long Thần Dâm UI CSS */
#dl-root .jp[data-sys="dragon-lust"] .lsy-gauges{
  display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0;
  padding:11px 0 12px;border-bottom:1px solid rgba(236,206,148,.15);
}
#dl-root .jp[data-sys="dragon-lust"] .lsy-gauge-box{
  position:relative;display:grid;grid-template-columns:42px minmax(0,1fr);gap:11px;align-items:center;
  padding:2px 14px 2px 0;border-radius:0;
  background:transparent;border:0;box-shadow:none;
}
#dl-root .jp[data-sys="dragon-lust"] .lsy-gauge-box+.lsy-gauge-box{
  padding:2px 0 2px 15px;border-left:1px solid rgba(236,206,148,.15);
}
#dl-root .jp[data-sys="dragon-lust"] .lsy-meter-crest{
  width:42px;height:42px;display:grid;place-items:center;flex:none;
}
#dl-root .jp[data-sys="dragon-lust"] .lsy-meter-crest svg{width:40px;height:40px;display:block}
#dl-root .jp[data-sys="dragon-lust"] .lsy-meter-crest.ess{
  color:#9BC4BC;filter:drop-shadow(0 0 8px rgba(155,196,188,.35));
}
#dl-root .jp[data-sys="dragon-lust"] .lsy-meter-crest.lust{
  --lc-glow:rgba(240,148,178,.42);
  color:#F09AB6;
  animation:lsy-womb-pulse 4.4s ease-in-out infinite;
}
#dl-root .jp[data-sys="dragon-lust"] .lsy-meter-body{min-width:0;display:flex;flex-direction:column;gap:4px}
#dl-root .jp[data-sys="dragon-lust"] .lsy-slot-top{
  display:flex;align-items:baseline;justify-content:space-between;gap:8px;margin:0;
}
#dl-root .jp[data-sys="dragon-lust"] .lsy-slot-top b{
  font:600 11.5px/1.25 var(--sans);letter-spacing:.05em;color:var(--tx2);
}
#dl-root .jp[data-sys="dragon-lust"] .lsy-slot-val{
  font:700 23px/1 var(--serif);color:#ECCE94;font-variant-numeric:tabular-nums;
}
#dl-root .jp[data-sys="dragon-lust"] .lsy-slot-val small{font-size:12px;margin-left:1px;opacity:.82}
#dl-root .jp[data-sys="dragon-lust"] .lsy-gauge-note{
  margin:0;font-size:11px;line-height:1.42;color:var(--tx3);
}
#dl-root .jp[data-sys="dragon-lust"] .lsy-gauge-box[data-lust-mode="zero"] .lsy-meter-crest.lust{
  --lc-glow:rgba(155,196,188,.45);color:#9BC4BC;animation-duration:6s;
}
#dl-root .jp[data-sys="dragon-lust"] .lsy-gauge-box[data-lust-mode="zero"] .lsy-slot-val{color:#A8E6D6}
#dl-root .jp[data-sys="dragon-lust"] .lsy-gauge-box[data-lust-mode="zero"] .lsy-gauge-note{color:#96D4C4}

#dl-root .jp[data-sys="dragon-lust"] .lsy-gauge-box[data-lust-mode="warn"] .lsy-meter-crest.lust{
  --lc-glow:rgba(244,110,156,.66);color:#F674A0;animation-duration:2.5s;
}
#dl-root .jp[data-sys="dragon-lust"] .lsy-gauge-box[data-lust-mode="warn"] .lsy-slot-top b{color:#F5B8CC}
#dl-root .jp[data-sys="dragon-lust"] .lsy-gauge-box[data-lust-mode="warn"] .lsy-slot-val{color:#FFA4C0}
#dl-root .jp[data-sys="dragon-lust"] .lsy-gauge-box[data-lust-mode="warn"] .lsy-gauge-note{color:#E8ACC0}

#dl-root .jp[data-sys="dragon-lust"] .lsy-gauge-box[data-lust-mode="crit"] .lsy-meter-crest.lust{
  --lc-glow:rgba(255,78,120,.88);color:#FF547C;animation-duration:1.35s;
}
#dl-root .jp[data-sys="dragon-lust"] .lsy-gauge-box[data-lust-mode="crit"] .lsy-slot-top b{color:#FFD0DC}
#dl-root .jp[data-sys="dragon-lust"] .lsy-gauge-box[data-lust-mode="crit"] .lsy-slot-val{
  color:#FF7A9A;text-shadow:0 0 14px rgba(255,84,124,.45);
}
#dl-root .jp[data-sys="dragon-lust"] .lsy-gauge-box[data-lust-mode="crit"] .lsy-gauge-note{color:#F8B0C2}
#dl-root .jp[data-sys="dragon-lust"] .lsy-gauge-box[data-lust-mode="crit"] .lsy-lush-fill.lust{
  background:linear-gradient(90deg,#C83858,#FF5C82,#FFB298);
  box-shadow:0 0 10px rgba(255,84,124,.6);
}

#dl-root .jp[data-sys="dragon-lust"] .lsy-backlash-alert{
  margin-top:10px;padding:9px 13px;border-radius:0;
  background:linear-gradient(95deg,rgba(220,56,92,.18),rgba(24,10,16,.92));
  border:1px solid rgba(244,98,128,.45);border-left:2.5px solid #FF5C82;
  display:flex;flex-direction:column;gap:3px;
}
#dl-root .jp[data-sys="dragon-lust"] .lsy-backlash-alert.imminent{
  background:linear-gradient(95deg,rgba(236,123,158,.18),rgba(24,12,18,.92));
  border-color:rgba(242,148,176,.48);border-left-color:#F688AC;
}
#dl-root .jp[data-sys="dragon-lust"] .lsy-backlash-alert b{
  font:700 12.5px/1.3 var(--serif);color:#FFD8E2;letter-spacing:.05em;
}
#dl-root .jp[data-sys="dragon-lust"] .lsy-backlash-alert.imminent b{color:#FFE2EC}
#dl-root .jp[data-sys="dragon-lust"] .lsy-backlash-alert span{
  font-size:11.5px;line-height:1.5;color:#F2C2CE;
}
#dl-root .jp[data-sys="dragon-lust"] .lsy-freeze-tag{
  padding:2px 8px;font:700 10.5px/1.35 var(--sans);
  color:#FFDCE4;background:rgba(236,68,104,.24);border:1px solid rgba(244,104,132,.52);
}

/* Long Thần Dâm UI CSS */
#dl-root .jp[data-sys="dragon-lust"] .lsy-lush-track{
  position:relative;height:3px;border-radius:0;
  background:rgba(255,255,255,.08);
}
#dl-root .jp[data-sys="dragon-lust"] .lsy-lush-fill{
  position:relative;display:block;height:100%;border-radius:0;
  background:linear-gradient(90deg,#9BC4BC,#ECCE94 60%,#F8E7BE);
  box-shadow:0 0 8px rgba(236,206,148,.32);
  transition:width .42s cubic-bezier(.2,.8,.2,1);
  overflow:visible;
}
#dl-root .jp[data-sys="dragon-lust"] .lsy-lush-fill.lust{
  background:linear-gradient(90deg,#ECCE94,#EC7B9E 66%,#FF9EBC);
  box-shadow:0 0 9px rgba(236,123,158,.36);
}
#dl-root .jp[data-sys="dragon-lust"] .lsy-lush-fill.has-tip::after{
  content:"";position:absolute;right:-2px;top:50%;width:5px;height:5px;
  transform:translateY(-50%) rotate(45deg);
  background:#FFFDF6;box-shadow:0 0 6px 1px rgba(246,214,148,.85);
}

/* Long Thần Dâm UI CSS */
#dl-root .jp[data-sys="dragon-lust"] .lsy-gift-box{
  margin-top:12px;padding:12px 15px;border-radius:0;
  background:
    linear-gradient(115deg,rgba(236,206,148,.10) 0%,rgba(19,15,24,.9) 48%,rgba(236,123,158,.09) 100%);
  border:1px solid rgba(236,206,148,.28);
  border-left:2.5px solid #ECCE94;
  clip-path:polygon(0 0,calc(100% - 12px) 0,100% 12px,100% 100%,0 100%);
  display:flex;flex-direction:column;gap:10px;
}
#dl-root .jp[data-sys="dragon-lust"] .lsy-gift-top{
  display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px 12px;
}
#dl-root .jp[data-sys="dragon-lust"] .lsy-ticket-readout{
  display:inline-flex;align-items:baseline;flex-wrap:wrap;gap:7px;
}
#dl-root .jp[data-sys="dragon-lust"] .lsy-ticket-readout span{
  font:600 11.5px/1 var(--sans);letter-spacing:.05em;color:var(--tx2);
}
#dl-root .jp[data-sys="dragon-lust"] .lsy-ticket-readout b{
  font:700 26px/1 var(--serif);color:#FFF5DE;text-shadow:0 0 16px rgba(236,206,148,.42);
  font-variant-numeric:tabular-nums;
}
#dl-root .jp[data-sys="dragon-lust"] .lsy-ticket-readout small{font-size:11.5px;color:var(--tx2)}
#dl-root .jp[data-sys="dragon-lust"] .lsy-smelt-pill{
  display:inline-flex;align-items:center;gap:5px;margin-left:4px;padding:2px 9px;
  font:600 10.5px/1.35 var(--sans);color:#BEE6DC;
  background:rgba(155,196,188,.12);border:1px solid rgba(155,196,188,.36);
}
#dl-root .jp[data-sys="dragon-lust"] .lsy-smelt-pill b{
  font:700 11.5px/1 var(--mono);color:#E2FAF2;text-shadow:none;
}

#dl-root .jp[data-sys="dragon-lust"] .lsy-pity-row{
  display:flex;flex-wrap:wrap;gap:6px 8px;align-items:center;font-size:11px;color:var(--tx2);
}
#dl-root .jp[data-sys="dragon-lust"] .lsy-pity-tag{
  display:inline-flex;align-items:center;gap:5px;padding:2px 8px;
  background:rgba(255,255,255,.03);border:1px solid rgba(236,206,148,.16);
}
#dl-root .jp[data-sys="dragon-lust"] .lsy-pity-tag i{width:6px;height:6px;transform:rotate(45deg)}
#dl-root .jp[data-sys="dragon-lust"] .lsy-pity-tag.red i{background:#F05A74;box-shadow:0 0 6px #F05A74}
#dl-root .jp[data-sys="dragon-lust"] .lsy-pity-tag.gold i{background:#F6D877;box-shadow:0 0 6px #F6D877}
#dl-root .jp[data-sys="dragon-lust"] .lsy-pity-tag.rb i{background:linear-gradient(135deg,#FF6B8B,#FFE46C,#7CE0D4,#D97BFF)}
#dl-root .jp[data-sys="dragon-lust"] .lsy-pity-tag b{color:#FFF6E4;font-family:var(--mono)}

#dl-root .jp[data-sys="dragon-lust"] .lsy-pref-bar{
  display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px 12px;
  padding-top:9px;border-top:1px solid rgba(236,206,148,.13);
}
#dl-root .jp[data-sys="dragon-lust"] .lsy-pref-group{
  display:inline-flex;align-items:center;flex-wrap:wrap;gap:4px;
}
#dl-root .jp[data-sys="dragon-lust"] .lsy-pref-lbl{font-size:11px;color:var(--tx3);margin-right:2px}
#dl-root .jp[data-sys="dragon-lust"] .lsy-pref-btn{
  padding:4px 9.5px;border-radius:0;font:600 11px/1.3 var(--sans);color:var(--tx2);
  background:rgba(255,255,255,.025);border:1px solid rgba(236,206,148,.18);
  transition:background .18s,color .18s,border-color .18s;
}
#dl-root .jp[data-sys="dragon-lust"] .lsy-pref-btn:hover:not([disabled]){
  color:#FFF7E6;border-color:rgba(236,206,148,.48);
}
#dl-root .jp[data-sys="dragon-lust"] .lsy-pref-btn.on{
  color:#150E18;font-weight:700;border-color:transparent;
  background:linear-gradient(135deg,#F6E2B0,#DFA868);
}

#dl-root .jp[data-sys="dragon-lust"] .lsy-draw-btns{
  display:flex;flex-wrap:wrap;gap:8px;align-items:center;
}
#dl-root .jp[data-sys="dragon-lust"] .lsy-draw-btn{
  display:inline-flex;align-items:center;justify-content:center;gap:6px;
  min-height:35px;padding:0 15px;border-radius:0;
  font:700 12px/1 var(--sans);letter-spacing:.06em;
  color:#F6E3B4;background:rgba(236,206,148,.08);
  border:1px solid rgba(236,206,148,.4);
  clip-path:polygon(7px 0,100% 0,calc(100% - 7px) 100%,0 100%);
  transition:transform .15s,background .2s,border-color .2s,filter .2s;
}
#dl-root .jp[data-sys="dragon-lust"] .lsy-draw-btn:hover:not([disabled]){
  transform:translateY(-1px);border-color:#FCE3A4;background:rgba(236,206,148,.16);
}
#dl-root .jp[data-sys="dragon-lust"] .lsy-draw-btn.pri{
  color:#160D18;border:0;
  background:linear-gradient(125deg,#FBE8BA 0%,#E8B974 50%,#E58AA8 100%);
  box-shadow:0 4px 18px -4px rgba(236,164,152,.52);
}
#dl-root .jp[data-sys="dragon-lust"] .lsy-draw-btn.pri:hover:not([disabled]){filter:brightness(1.06)}
#dl-root .jp[data-sys="dragon-lust"] .lsy-draw-btn[disabled]{opacity:.38;cursor:not-allowed;transform:none}
#dl-root .jp[data-sys="dragon-lust"] .lsy-draw-btn small{font:600 10.5px/1 var(--mono);opacity:.82}

/* Long Thần Dâm UI CSS */
#dl-root .jp[data-sys="dragon-lust"] .lsy-draw-stage{
  padding-top:10px;border-top:1px solid rgba(236,206,148,.16);
  display:flex;flex-direction:column;gap:7px;
}
#dl-root .jp[data-sys="dragon-lust"] .lsy-stage-hd{
  display:flex;align-items:center;justify-content:space-between;font-size:11px;color:#ECCE94;letter-spacing:.03em;
}
#dl-root .jp[data-sys="dragon-lust"] .lsy-stage-cards{
  display:grid;grid-template-columns:repeat(auto-fit,minmax(138px,1fr));gap:7px;
}
#dl-root .jp[data-sys="dragon-lust"] .lsy-mini-card{
  position:relative;padding:8px 10px 8px 12px;border-radius:0;
  background:linear-gradient(135deg,color-mix(in srgb,var(--tc,#F4F1EA) 14%,rgba(20,16,26,.96)),rgba(11,10,16,.98));
  border:1px solid color-mix(in srgb,var(--tc,#F4F1EA) 40%,transparent);
  clip-path:polygon(0 0,calc(100% - 8px) 0,100% 8px,100% 100%,0 100%);
  animation:lsy-card-pop .34s cubic-bezier(.2,.8,.2,1) both;
  animation-delay:calc(var(--idx,0) * 55ms);
  overflow:hidden;
}
#dl-root .jp[data-sys="dragon-lust"] .lsy-draw-stage[data-settled="1"] .lsy-mini-card{
  animation:none;
}
#dl-root .jp[data-sys="dragon-lust"] .lsy-mini-card::before{
  content:"";position:absolute;left:0;top:0;bottom:0;width:2.5px;background:var(--tc,#F4F1EA);
}
#dl-root .jp[data-sys="dragon-lust"] .lsy-mini-card[data-tier="Thải"]::before{
  background:linear-gradient(180deg,#FF6B8B,#FFE46C,#7CE0D4,#D97BFF);
}
#dl-root .jp[data-sys="dragon-lust"] .lsy-mini-card .top{
  display:flex;align-items:center;gap:6px;margin-bottom:4px;
}
#dl-root .jp[data-sys="dragon-lust"] .lsy-mini-card .t{
  padding:0 5px;border-radius:0;font:800 10px/1.45 var(--mono);color:#110D16;background:var(--tc,#F4F1EA);
}
#dl-root .jp[data-sys="dragon-lust"] .lsy-mini-card[data-tier="Thải"] .t{
  background:linear-gradient(90deg,#FF6B8B,#FFE46C,#7CE0D4,#D97BFF);
}
#dl-root .jp[data-sys="dragon-lust"] .lsy-mini-card b{
  font:700 12.5px/1.3 var(--serif);color:#FFF8EC;
}
#dl-root .jp[data-sys="dragon-lust"] .lsy-mini-card span{
  display:block;font-size:10.5px;line-height:1.4;color:var(--tx3);
}
#dl-root .jp[data-sys="dragon-lust"] .lsy-mini-foot{
  display:flex;align-items:center;justify-content:space-between;gap:6px;margin-top:4px;
}
#dl-root .jp[data-sys="dragon-lust"] .lsy-smelt-btn{
  padding:2px 8px;border-radius:0;font:600 10.5px/1.35 var(--sans);
  color:#C6EFE4;background:rgba(155,196,188,.14);border:1px solid rgba(155,196,188,.38);
  cursor:pointer;white-space:nowrap;transition:background .15s,border-color .15s,color .15s;
}
#dl-root .jp[data-sys="dragon-lust"] .lsy-smelt-btn:hover:not([disabled]){
  background:rgba(155,196,188,.26);border-color:#B4E8DC;color:#FFF;
}
#dl-root .jp[data-sys="dragon-lust"] .lsy-smelt-btn[disabled]{opacity:.38;cursor:not-allowed}
#dl-root .jp[data-sys="dragon-lust"] .lsy-smelted-tag{
  font:600 10px/1.3 var(--sans);color:var(--tx3);opacity:.78;
}
#dl-root .jp[data-sys="dragon-lust"] .lsy-mini-card.is-smelted{opacity:.48}

/* Long Thần Dâm UI CSS */
#dl-root .jp[data-sys="dragon-lust"] .lsy-conquest-box{
  margin-top:11px;padding:12px 14px;border-radius:0;
  background:
    radial-gradient(80% 120% at 0% 0%,rgba(236,206,148,.16),transparent 60%),
    linear-gradient(135deg,rgba(28,18,28,.92),rgba(13,11,18,.96));
  border:1px solid rgba(236,206,148,.46);
  border-left:2.5px solid #F2CE84;
  clip-path:polygon(0 0,calc(100% - 12px) 0,100% 12px,100% 100%,0 100%);
  display:flex;flex-direction:column;gap:9px;
}
#dl-root .jp[data-sys="dragon-lust"] .lsy-cq-hd{
  display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:6px 10px;
}
#dl-root .jp[data-sys="dragon-lust"] .lsy-cq-title{
  display:flex;align-items:center;flex-wrap:wrap;gap:8px;font:700 13px/1.3 var(--serif);color:#FFF8EA;
}
#dl-root .jp[data-sys="dragon-lust"] .lsy-cq-badge{
  padding:2px 8px;border-radius:0;font:800 10.5px/1.4 var(--mono);color:#160E1A;
  background:linear-gradient(90deg,#FCE49C,#E49AB4);
  clip-path:polygon(4px 0,100% 0,calc(100% - 4px) 100%,0 100%);
}
#dl-root .jp[data-sys="dragon-lust"] .lsy-cq-grid{
  display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:7px;
}
#dl-root .jp[data-sys="dragon-lust"] .lsy-cq-opt{
  padding:8px 9px;border-radius:0;text-align:left;
  background:rgba(255,255,255,.025);border:1px solid rgba(236,206,148,.22);
  display:flex;flex-direction:column;gap:3px;transition:border-color .18s,background .18s;
}
#dl-root .jp[data-sys="dragon-lust"] .lsy-cq-opt b{font:700 12px/1.25 var(--serif);color:#F7DFA4}
#dl-root .jp[data-sys="dragon-lust"] .lsy-cq-opt span{font-size:10.5px;line-height:1.38;color:var(--tx2)}
#dl-root .jp[data-sys="dragon-lust"] .lsy-cq-opt.on{
  border-color:#F6DA92;background:linear-gradient(135deg,rgba(236,206,148,.16),rgba(236,123,158,.10));
  box-shadow:inset 0 0 14px rgba(236,206,148,.12);
}
#dl-root .jp[data-sys="dragon-lust"] .lsy-cq-sub{
  display:flex;align-items:center;flex-wrap:wrap;gap:5px;font-size:11px;color:var(--tx2);
}
#dl-root .jp[data-sys="dragon-lust"] .lsy-cq-pill{
  padding:3px 9px;border-radius:0;font:600 10.5px/1.3 var(--sans);color:var(--tx2);
  background:rgba(255,255,255,.03);border:1px solid rgba(236,206,148,.24);cursor:pointer;
}
#dl-root .jp[data-sys="dragon-lust"] .lsy-cq-pill.on{
  color:#160E1A;font-weight:700;border-color:transparent;background:linear-gradient(135deg,#F8E4B0,#E2A678);
}
#dl-root .jp[data-sys="dragon-lust"] .lsy-folds-wrap{
  display:flex;flex-direction:column;gap:5px;padding-top:4px;border-top:1px solid rgba(236,206,148,.1);
}
#dl-root .jp[data-sys="dragon-lust"] .lsy-codex-rc{
  display:flex;flex-wrap:wrap;gap:5px 7px;margin-top:6px;padding:0;list-style:none;
}
#dl-root .jp[data-sys="dragon-lust"] .lsy-series-grid{
  display:grid;grid-template-columns:repeat(auto-fill,minmax(98px,1fr));gap:5px;margin-top:6px;
}
#dl-root .jp[data-sys="dragon-lust"] .lsy-series-tag{
  display:flex;align-items:center;justify-content:space-between;gap:4px;
  padding:2.5px 7px;border-radius:0;font-size:10.5px;color:var(--tx2);
  background:rgba(255,255,255,.025);border:1px solid rgba(236,206,148,.14);
}
#dl-root .jp[data-sys="dragon-lust"] .lsy-series-tag em{
  font-style:normal;font-family:var(--mono);font-size:10px;color:var(--tx3);
}
#dl-root .jp[data-sys="dragon-lust"] .lsy-series-tag.done{
  color:#FCE8B2;background:rgba(236,206,148,.13);border-color:rgba(246,216,138,.48);
}
#dl-root .jp[data-sys="dragon-lust"] .lsy-series-tag.done em{color:#FFE49A;font-weight:700}
#dl-root .jp[data-sys="dragon-lust"] .lsy-codex-rc li{
  display:inline-flex;align-items:center;gap:4px;padding:2px 8px;border-radius:0;
  font-size:10.5px;color:var(--tx2);background:rgba(255,255,255,.03);border:1px solid rgba(255,255,255,.08);
}
#dl-root .jp[data-sys="dragon-lust"] .lsy-codex-rc i{
  width:5px;height:5px;transform:rotate(45deg);background:var(--tc,#F4F1EA);
}

/* Long Thần Dâm UI CSS */
#dl-root .jp[data-sys="dragon-lust"] .lsy-odds-fold summary{
  cursor:pointer;list-style:none;font-size:11px;color:var(--tx3);user-select:none;letter-spacing:.03em;
}
#dl-root .jp[data-sys="dragon-lust"] .lsy-odds-fold summary:hover{color:#ECCE94}
#dl-root .jp[data-sys="dragon-lust"] .lsy-odds-fold summary::-webkit-details-marker{display:none}
#dl-root .jp[data-sys="dragon-lust"] .lsy-odds-fold p{
  margin-top:6px;font-size:11px;line-height:1.58;color:var(--tx2);
}
#dl-root .jp[data-sys="dragon-lust"] .lsy-crystals{display:flex;flex-wrap:wrap;gap:7px;margin-top:10px}
#dl-root .jp[data-sys="dragon-lust"] .lsy-crystal{
  display:inline-flex;align-items:center;gap:5px;padding:2.5px 10px;
  font-size:11px;color:#DDF2EE;
  background:rgba(155,196,188,.11);border:1px solid rgba(155,196,188,.32);
}
#dl-root .jp[data-sys="dragon-lust"] .lsy-crystal.warn{
  color:#FFE4EC;background:rgba(236,104,142,.18);border-color:rgba(244,136,166,.46);
}

/* Long Thần Dâm UI CSS */
#dl-root .jp[data-sys="dragon-lust"] .jp-sec{padding:19px 26px 21px}
#dl-root .jp[data-sys="dragon-lust"] .jp-st{
  margin:0 0 14px;font:700 13px/1.2 var(--serif);letter-spacing:.14em;color:#F2D9A2;
}
#dl-root .jp[data-sys="dragon-lust"] .jp-st::before{
  width:14px;height:1.5px;background:linear-gradient(90deg,#ECCE94,#EC7B9E);box-shadow:none;
}
#dl-root .jp[data-sys="dragon-lust"] .jp-st em{
  font-family:var(--sans);font-size:11px;letter-spacing:.04em;color:var(--tx3);
}
#dl-root .jp[data-sys="dragon-lust"] .jp-caveat{padding:10px 26px 16px;color:var(--tx3);font-size:11px}

#dl-root .jp[data-sys="dragon-lust"] .lsy-roster{
  display:grid;grid-template-columns:repeat(auto-fill,minmax(354px,1fr));gap:15px;
}
#dl-root .jp[data-sys="dragon-lust"] .lsy-girl{
  position:relative;
  display:grid;grid-template-columns:104px minmax(0,1fr);gap:14px;align-items:start;
  padding:12px 14px;border-radius:0;
  background:
    ${CREST_MARK_URI} no-repeat right -22px bottom -22px / 118px 118px,
    linear-gradient(135deg,#16121D 0%,#0E0C14 62%,rgba(236,118,156,.12) 100%);
  border:1px solid rgba(236,206,148,.26);
  clip-path:polygon(0 0,calc(100% - 14px) 0,100% 14px,100% 100%,12px 100%,0 calc(100% - 12px));
  box-shadow:0 16px 32px -18px rgba(0,0,0,.85);
  overflow:hidden;
  transition:transform .22s ease,border-color .22s ease,box-shadow .22s ease;
}
#dl-root .jp[data-sys="dragon-lust"] .lsy-girl:hover{
  transform:translateY(-2px);
  border-color:rgba(236,206,148,.48);
  box-shadow:0 20px 38px -16px rgba(0,0,0,.92);
}
#dl-root .jp[data-sys="dragon-lust"] .lsy-girl.full{
  background:
    ${CREST_MARK_URI} no-repeat right -18px bottom -18px / 128px 128px,
    radial-gradient(65% 85% at 0% 0%,rgba(236,206,148,.12),transparent 65%),
    linear-gradient(135deg,#1B1424 0%,#100C17 58%,rgba(236,118,156,.19) 100%);
  border:1px solid rgba(242,188,152,.58);
  box-shadow:inset 0 0 24px rgba(236,123,158,.08),0 18px 38px -16px rgba(236,156,148,.26);
}
#dl-root .jp[data-sys="dragon-lust"] .lsy-girl.full::after{
  content:"";position:absolute;top:0;bottom:0;left:0;width:36%;
  background:linear-gradient(90deg,transparent,rgba(255,244,232,.07),transparent);
  animation:lsy-sheen-sweep 10.5s ease-in-out infinite;
  pointer-events:none;
}

/* Long Thần Dâm UI CSS */
#dl-root .jp[data-sys="dragon-lust"] .lsy-girl-aside{
  position:relative;align-self:start;width:104px;height:146px;
  display:block;padding:0;flex:none;
}
#dl-root .jp[data-sys="dragon-lust"] .lsy-girl-av{
  position:relative;width:104px;height:146px;
}
#dl-root .jp[data-sys="dragon-lust"] .lsy-av-ring{
  position:relative;width:100%;height:100%;border-radius:2px;overflow:hidden;
  background:
    radial-gradient(75% 60% at 50% 30%,rgba(236,123,158,.24),transparent 72%),
    linear-gradient(180deg,#1F172A 0%,#0E0B14 100%);
  border:1px solid rgba(236,206,148,.42);
  box-shadow:0 8px 20px -8px rgba(0,0,0,.85);
}
#dl-root .jp[data-sys="dragon-lust"] .lsy-av-ring::after{
  content:"";position:absolute;inset:0;z-index:3;pointer-events:none;
  background:linear-gradient(180deg,rgba(10,8,14,.18) 0%,transparent 32%,transparent 58%,rgba(10,8,14,.86) 100%);
}
#dl-root .jp[data-sys="dragon-lust"] .lsy-girl.full .lsy-av-ring{
  border-color:rgba(246,196,162,.75);
  box-shadow:0 0 18px -4px rgba(236,142,168,.42);
}
#dl-root .jp[data-sys="dragon-lust"] .lsy-av-img{
  position:relative;z-index:2;display:block;width:100%;height:100%;
  object-fit:cover;object-position:center 14%;
  transition:transform .35s cubic-bezier(.2,.8,.2,1);
}
#dl-root .jp[data-sys="dragon-lust"] .lsy-girl:hover .lsy-av-img{
  transform:scale(1.04);
}
#dl-root .jp[data-sys="dragon-lust"] .lsy-av-cameo{
  position:absolute;inset:0;z-index:1;display:grid;place-items:center;color:#ECCE94;
}
#dl-root .jp[data-sys="dragon-lust"] .lsy-av-cameo svg{
  position:absolute;inset:4px;width:calc(100% - 8px);height:calc(100% - 8px);
}
#dl-root .jp[data-sys="dragon-lust"] .lsy-av-cameo i{
  position:relative;font:700 28px/1 var(--serif);color:#FCE8BA;letter-spacing:.04em;
  text-shadow:0 0 16px rgba(236,156,168,.55);
}
#dl-root .jp[data-sys="dragon-lust"] .lsy-girl-av.has-img .lsy-av-cameo{opacity:0}
#dl-root .jp[data-sys="dragon-lust"] .lsy-girl-av.av-err .lsy-av-img{display:none}
#dl-root .jp[data-sys="dragon-lust"] .lsy-girl-av.av-err .lsy-av-cameo{opacity:1}

/* Long Thần Dâm UI CSS */
#dl-root .jp[data-sys="dragon-lust"] .lsy-av-seal{
  position:absolute;right:-4px;bottom:-4px;z-index:5;
  width:26px;height:26px;padding:3px;border-radius:50%;
  background:radial-gradient(circle at 35% 30%,#2E1828,#120B16);
  border:1px solid rgba(238,162,188,.62);
  color:#F59AB8;
  box-shadow:0 3px 10px rgba(0,0,0,.85);
}
#dl-root .jp[data-sys="dragon-lust"] .lsy-girl.full .lsy-av-seal{
  color:#FFE4EC;background:radial-gradient(circle at 35% 30%,#4E1E38,#1B0D1A);
  border-color:#F8D29C;box-shadow:0 0 12px rgba(244,126,166,.65);
}

/* Long Thần Dâm UI CSS */
#dl-root .jp[data-sys="dragon-lust"] .lsy-present-tag{
  position:absolute;top:5px;left:5px;z-index:4;
  display:inline-flex;align-items:center;gap:3.5px;padding:1.5px 6.5px;border-radius:1px;
  font:700 9.5px/1.3 var(--sans);letter-spacing:.06em;color:#D6FAF0;
  background:rgba(12,18,18,.78);border:1px solid rgba(155,196,188,.55);
  backdrop-filter:blur(4px);
}
#dl-root .jp[data-sys="dragon-lust"] .lsy-present-tag::before{
  content:"";width:4.5px;height:4.5px;border-radius:50%;background:#7CE8C8;box-shadow:0 0 6px #7CE8C8;
}
#dl-root .jp[data-sys="dragon-lust"] .lsy-realm-tag{
  position:absolute;left:4px;bottom:4px;z-index:4;
  display:inline-block;max-width:78px;padding:1.5px 5.5px;border-radius:1px;
  font:600 9.5px/1.3 var(--sans);color:#F3DCA2;text-align:left;
  background:rgba(11,10,16,.82);border-left:1.5px solid #ECCE94;
  white-space:nowrap;overflow:hidden;text-overflow:ellipsis;
}

#dl-root .jp[data-sys="dragon-lust"] .lsy-roster-hd{
  display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px 12px;margin-bottom:14px;
}
#dl-root .jp[data-sys="dragon-lust"] .lsy-roster-hd .jp-st{margin:0}
#dl-root .jp[data-sys="dragon-lust"] .lsy-roster-bar{
  display:inline-flex;align-items:center;flex-wrap:wrap;gap:5px;
}
#dl-root .jp[data-sys="dragon-lust"] .lsy-rflt{
  padding:3.5px 10px;border-radius:0;font:600 11px/1.3 var(--sans);color:var(--tx2);
  background:rgba(255,255,255,.025);border:1px solid rgba(236,206,148,.18);
  clip-path:polygon(5px 0,100% 0,calc(100% - 5px) 100%,0 100%);
  cursor:pointer;transition:color .16s,border-color .16s,background .16s;
}
#dl-root .jp[data-sys="dragon-lust"] .lsy-rflt:hover{color:#FFF6E5;border-color:rgba(236,206,148,.45)}
#dl-root .jp[data-sys="dragon-lust"] .lsy-rflt.on{
  color:#160D18;font-weight:700;border-color:transparent;
  background:linear-gradient(135deg,#F6E2B0,#E29AB2);
}

#dl-root .jp[data-sys="dragon-lust"] .lsy-ledger-hd{
  display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px 12px;margin-bottom:12px;
}
#dl-root .jp[data-sys="dragon-lust"] .lsy-ledger-hd .jp-st{margin:0}
#dl-root .jp[data-sys="dragon-lust"] .lsy-ledger-tools{
  display:flex;align-items:center;flex-wrap:wrap;gap:6px;
}
#dl-root .jp[data-sys="dragon-lust"] .lsy-batch-btn{
  padding:4.5px 11px;border-radius:0;font:600 11px/1.3 var(--sans);
  color:#C8F0E6;background:rgba(155,196,188,.12);border:1px solid rgba(155,196,188,.36);
  clip-path:polygon(5px 0,100% 0,calc(100% - 5px) 100%,0 100%);
  cursor:pointer;transition:background .15s,border-color .15s;
}
#dl-root .jp[data-sys="dragon-lust"] .lsy-batch-btn:hover:not([disabled]){
  background:rgba(155,196,188,.24);border-color:#B4ECE0;color:#FFF;
}
#dl-root .jp[data-sys="dragon-lust"] .lsy-batch-btn.bag{
  color:#F6E3B4;background:rgba(236,206,148,.12);border:1px solid rgba(236,206,148,.38);
}
#dl-root .jp[data-sys="dragon-lust"] .lsy-batch-btn.bag:hover:not([disabled]){
  background:rgba(236,206,148,.22);border-color:#FCE3A4;color:#FFF9EE;
}
#dl-root .jp[data-sys="dragon-lust"] .lsy-batch-btn[disabled]{opacity:.38;cursor:not-allowed}
#dl-root .jp[data-sys="dragon-lust"] .lsy-no-smelt{
  margin-left:auto;font:600 10.5px/1.3 var(--sans);color:#F4A6B8;
}
#dl-root .jp[data-sys="dragon-lust"] .jp-toast.resumed{
  animation:none !important;opacity:1;transform:translateX(-50%);
}

/* Long Thần Dâm UI CSS */
#dl-root .jp[data-sys="dragon-lust"] .lsy-girl-main{
  display:flex;flex-direction:column;justify-content:space-between;gap:7px;min-width:0;
}
#dl-root .jp[data-sys="dragon-lust"] .lsy-girl-top{
  display:flex;align-items:baseline;justify-content:space-between;gap:8px;
}
#dl-root .jp[data-sys="dragon-lust"] .lsy-girl-who{
  display:flex;align-items:center;flex-wrap:wrap;gap:7px;min-width:0;
}
#dl-root .jp[data-sys="dragon-lust"] .lsy-girl-who b{
  font:700 17.5px/1.2 var(--serif);letter-spacing:.06em;color:#FFF8EC;
}
#dl-root .jp[data-sys="dragon-lust"] .lsy-stage-pill{
  padding:1.5px 9px;border-radius:0;font-size:10.5px;font-weight:700;letter-spacing:.04em;
  color:#FFC8DC;background:rgba(236,123,158,.18);border:1px solid rgba(236,123,158,.44);
  clip-path:polygon(5px 0,100% 0,calc(100% - 5px) 100%,0 100%);
}
#dl-root .jp[data-sys="dragon-lust"] .lsy-girl.full .lsy-stage-pill{
  color:#180D16;background:linear-gradient(125deg,#FAE6B6,#E89EB8);border-color:transparent;
}
#dl-root .jp[data-sys="dragon-lust"] .lsy-ms-pill{
  display:inline-flex;align-items:center;gap:5px;font:600 9.5px/1.3 var(--mono);color:var(--tx3);
}
#dl-root .jp[data-sys="dragon-lust"] .lsy-ms-step{opacity:.38}
#dl-root .jp[data-sys="dragon-lust"] .lsy-ms-step.on{color:#F2D494;opacity:1}
#dl-root .jp[data-sys="dragon-lust"] .lsy-girl-pct{
  font:700 19px/1 var(--serif);color:#F0B4CA;font-variant-numeric:tabular-nums;flex:none;
}
#dl-root .jp[data-sys="dragon-lust"] .lsy-girl.full .lsy-girl-pct{
  color:#FCE3A6;text-shadow:0 0 12px rgba(246,204,148,.48);
}
#dl-root .jp[data-sys="dragon-lust"] .lsy-mark-track{height:2.5px}
#dl-root .jp[data-sys="dragon-lust"] .lsy-mark-track .lsy-lush-fill{
  background:linear-gradient(90deg,#ECCE94,#EC7B9E 72%,#FFB4CC);
}

#dl-root .jp[data-sys="dragon-lust"] .lsy-girl-meta{
  display:flex;flex-direction:column;gap:6px;margin:0;padding-top:2px;
}
#dl-root .jp[data-sys="dragon-lust"] .lsy-girl-meta>div.lsy-meta-row{
  display:grid;grid-template-columns:4.1em minmax(0,1fr);gap:7px;align-items:center;
  font-size:11.5px;line-height:1.48;
}
#dl-root .jp[data-sys="dragon-lust"] .lsy-girl-meta dt{
  font:600 10.5px/1.35 var(--sans);letter-spacing:.04em;color:var(--tx3);white-space:nowrap;
}
#dl-root .jp[data-sys="dragon-lust"] .lsy-girl-meta dd{
  margin:0;color:var(--tx2);min-width:0;overflow-wrap:anywhere;
}
#dl-root .jp[data-sys="dragon-lust"] .lsy-vn-chips{
  display:flex;flex-wrap:wrap;gap:4px;align-items:center;
}
#dl-root .jp[data-sys="dragon-lust"] .lsy-vn-chip{
  display:inline-flex;align-items:center;padding:1.5px 7.5px;
  font-size:10.5px;line-height:1.35;color:#FAD2E0;
  background:rgba(236,123,158,.13);border:1px solid rgba(236,123,158,.32);
}
#dl-root .jp[data-sys="dragon-lust"] .lsy-vn-chip em{
  color:#FFE8B8;font-weight:700;font-style:normal;
}
#dl-root .jp[data-sys="dragon-lust"] .lsy-vn-chip.soft{
  color:#E6D6DE;background:rgba(255,255,255,.035);border-color:rgba(236,206,148,.2);
}
#dl-root .jp[data-sys="dragon-lust"] .lsy-girl-meta dd.gain{
  color:#B4DBD3;font-size:11px;
}
/* Long Thần Dâm UI CSS */
#dl-root .jp[data-sys="dragon-lust"] .lsy-girl-meta>div.lsy-meta-voice{
  display:flex;flex-direction:column;gap:2.5px;margin-top:1px;
  padding:6px 9px 6.5px 10px;
  background:linear-gradient(90deg,rgba(236,123,158,.10),rgba(236,123,158,.02));
  border-left:2px solid #EC7B9E;
}
#dl-root .jp[data-sys="dragon-lust"] .lsy-girl-meta>div.lsy-meta-voice dt{
  font:600 9.5px/1.2 var(--sans);letter-spacing:.12em;color:#E88CAB;
}
#dl-root .jp[data-sys="dragon-lust"] .lsy-girl-meta>div.lsy-meta-voice dd{
  font:400 11.5px/1.54 var(--serif);color:#F7E2EA;
}
#dl-root .jp[data-sys="dragon-lust"] .lsy-girl-meta>div.lsy-meta-voice dd::before{
  content:"「";color:#EC7B9E;margin-right:1px;
}
#dl-root .jp[data-sys="dragon-lust"] .lsy-girl-meta>div.lsy-meta-voice dd::after{
  content:"」";color:#EC7B9E;margin-left:1px;
}

#dl-root .jp[data-sys="dragon-lust"] .jp-rw{
  border-radius:0;
  clip-path:polygon(0 0,calc(100% - 9px) 0,100% 9px,100% 100%,0 100%);
}

@container jp (max-width:720px){
  #dl-root .jp[data-sys="dragon-lust"] .lsy-view-bar{padding:8px 16px}
  #dl-root .jp[data-sys="dragon-lust"] .lsy-altar{
    grid-template-columns:1fr;justify-items:stretch;padding:14px 16px;gap:12px;
  }
  #dl-root .jp[data-sys="dragon-lust"] .lsy-wheel-col{
    width:100%;padding-right:0;border-right:0;
  }
  #dl-root .jp[data-sys="dragon-lust"] .lsy-wheel-fold-btn{display:flex}
  #dl-root .jp[data-sys="dragon-lust"]:not([data-wheel-open="1"]) .lsy-wheel-wrap{display:none}
  #dl-root .jp[data-sys="dragon-lust"] .lsy-cmd-col{width:100%}
  #dl-root .jp[data-sys="dragon-lust"] .lsy-gauges{grid-template-columns:1fr;gap:10px}
  #dl-root .jp[data-sys="dragon-lust"] .lsy-gauge-box{padding:0}
  #dl-root .jp[data-sys="dragon-lust"] .lsy-gauge-box+.lsy-gauge-box{
    padding:10px 0 0;border-left:0;border-top:1px solid rgba(236,206,148,.12);
  }
  #dl-root .jp[data-sys="dragon-lust"] .lsy-cq-grid{grid-template-columns:repeat(2,minmax(0,1fr))}
  #dl-root .jp[data-sys="dragon-lust"] .jp-sec,
  #dl-root .jp[data-sys="dragon-lust"] .jp-caveat{padding-left:16px;padding-right:16px}
  #dl-root .jp[data-sys="dragon-lust"] .lsy-roster{grid-template-columns:1fr}
  #dl-root .jp[data-sys="dragon-lust"] .lsy-girl.full::after{animation:none;display:none}
}
@container jp (max-width:440px){
  #dl-root .jp[data-sys="dragon-lust"] .lsy-girl{
    grid-template-columns:88px minmax(0,1fr);gap:11px;padding:10px 11px;
  }
  #dl-root .jp[data-sys="dragon-lust"] .lsy-girl-aside,
  #dl-root .jp[data-sys="dragon-lust"] .lsy-girl-av{
    width:88px;min-height:124px;height:124px;
  }
  #dl-root .jp[data-sys="dragon-lust"] .lsy-realm-tag{
    left:3px;bottom:3px;max-width:68px;padding:1px 4.5px;font-size:9px;
  }
}

/* Long Thần Dâm UI CSS */
[data-dlp-theme] .sx[data-sys="dragon-lust"]{
  position:relative;overflow:hidden;
  max-width:580px;margin:18px auto;padding:17px 22px 18px;border-radius:0;
  background:
    radial-gradient(75% 95% at 96% 0%,rgba(236,123,158,.15),transparent 68%),
    linear-gradient(170deg,#14111C 0%,#0B0A10 100%);
  border:1px solid rgba(236,206,148,.34);
  border-top:1.5px solid rgba(236,206,148,.62);
  clip-path:polygon(0 0,calc(100% - 12px) 0,100% 12px,100% 100%,12px 100%,0 calc(100% - 12px));
  box-shadow:0 16px 36px -16px rgba(6,4,10,.72);
}
[data-dlp-theme] .sx[data-sys="dragon-lust"] .sx-ding{display:none !important}
[data-dlp-theme] .sx[data-sys="dragon-lust"] .sx-k{
  border-radius:0;padding:3px 11px;
  background:linear-gradient(125deg,#F8E3B4,#E59AB4);
  clip-path:polygon(5px 0,100% 0,calc(100% - 5px) 100%,0 100%);
  color:#170E1A;font-weight:700;letter-spacing:.08em;
}

[data-dlp-theme] .dlp.dl-lsy-card{
  position:relative;max-width:580px;margin:18px auto;padding:19px 24px 20px;
  border-radius:0;
  background:
    ${CREST_MARK_URI} no-repeat right -18px bottom -18px / 132px 132px,
    radial-gradient(75% 85% at 0% 0%,rgba(236,206,148,.11),transparent 62%),
    radial-gradient(65% 80% at 100% 100%,rgba(236,123,158,.12),transparent 65%),
    linear-gradient(168deg,#15111D 0%,#0C0A11 100%);
  border:1px solid rgba(236,206,148,.32);
  border-top:1.5px solid rgba(236,206,148,.62);
  border-bottom:1px solid rgba(236,123,158,.38);
  clip-path:polygon(0 0,calc(100% - 14px) 0,100% 14px,100% 100%,14px 100%,0 calc(100% - 14px));
  box-shadow:0 18px 40px -16px rgba(6,4,10,.72);
  color:#F4EFE6;
  font:14.5px/1.85 var(--dlp-sans,system-ui,sans-serif);
  overflow:hidden;
}
[data-dlp-theme] .dlp.dl-lsy-card.is-full{
  background:
    ${CREST_MARK_URI} no-repeat right -16px bottom -16px / 138px 138px,
    radial-gradient(70% 85% at 0% 0%,rgba(236,206,148,.16),transparent 62%),
    linear-gradient(165deg,#1B1324 0%,#0D0A13 62%,rgba(236,118,156,.18) 100%);
  border-color:rgba(244,186,154,.58);
  border-top:1.5px solid #F6DDA0;
  box-shadow:inset 0 0 26px rgba(236,123,158,.08),0 20px 42px -14px rgba(236,152,148,.28);
}
[data-dlp-theme] .dlp.dl-lsy-card.is-full::after{
  content:"";position:absolute;top:0;bottom:0;left:0;width:36%;
  background:linear-gradient(90deg,transparent,rgba(255,246,228,.07),transparent);
  animation:lsy-sheen-sweep 10s ease-in-out infinite;
  pointer-events:none;
}
[data-dlp-theme] .dlp.dl-lsy-card.dl-lsy-eye{
  background:
    ${CREST_EYE_URI} no-repeat right -16px bottom -18px / 126px 126px,
    radial-gradient(80% 90% at 0% 0%,rgba(155,196,188,.14),transparent 65%),
    linear-gradient(168deg,#10181C 0%,#0A0E12 100%);
  border-color:rgba(155,196,188,.38);
  border-top-color:rgba(155,196,188,.68);
  border-bottom-color:rgba(155,196,188,.32);
}
[data-dlp-theme] .dlp.dl-lsy-card .dl-lsy-chd{
  display:flex;align-items:center;flex-wrap:wrap;gap:8px 10px;
  padding-bottom:9px;margin-bottom:10px;
  border-bottom:1px solid rgba(236,206,148,.16);
}
[data-dlp-theme] .dlp.dl-lsy-card.dl-lsy-eye .dl-lsy-chd{
  border-bottom-color:rgba(155,196,188,.18);
}
[data-dlp-theme] .dlp.dl-lsy-card .dl-lsy-badge{
  padding:2.5px 11px;border-radius:0;
  font:700 10.5px/1.4 var(--dlp-sans,system-ui,sans-serif);letter-spacing:.08em;
  color:#180E18;background:linear-gradient(125deg,#F8E3B4,#E596B2);
  clip-path:polygon(5px 0,100% 0,calc(100% - 5px) 100%,0 100%);
}
[data-dlp-theme] .dlp.dl-lsy-card .dl-lsy-badge.eye{
  background:linear-gradient(125deg,#D6EFEA,#8EC2BA);color:#091414;
}
[data-dlp-theme] .dlp.dl-lsy-card .dl-lsy-who{
  font:700 15.5px/1.3 var(--dlp-serif,serif);letter-spacing:.06em;color:#FFF8EC;
}
[data-dlp-theme] .dlp.dl-lsy-card .dl-lsy-stage{
  font-size:12px;color:#F4AAC4;letter-spacing:.04em;
}
[data-dlp-theme] .dlp.dl-lsy-card .dl-lsy-prog-txt{
  margin-left:auto;font:700 13px/1 var(--dlp-serif,serif);
  color:#F6DFA6;font-variant-numeric:tabular-nums;
}
[data-dlp-theme] .dlp.dl-lsy-card .dl-lsy-ctitle{
  margin:0 0 10px;font:700 16.5px/1.4 var(--dlp-serif,serif);
  color:#FFF8EA;letter-spacing:.06em;
}
[data-dlp-theme] .dlp.dl-lsy-card .dl-lsy-bar{
  height:3px;border-radius:0;background:rgba(255,255,255,.08);
  margin-bottom:12px;overflow:hidden;
}
[data-dlp-theme] .dlp.dl-lsy-card .dl-lsy-bar i{
  display:block;height:100%;border-radius:0;
  background:linear-gradient(90deg,#ECCE94,#EC7B9E 72%,#FFB4CC);
}
[data-dlp-theme] .dlp.dl-lsy-card .dl-lsy-gain{
  margin-bottom:12px;padding:7px 12px;border-radius:0;
  background:linear-gradient(90deg,rgba(236,206,148,.13),rgba(236,123,158,.05) 75%,transparent);
  border-left:2px solid #ECCE94;
  font-size:12.5px;line-height:1.55;color:#F6E4BA;
}
[data-dlp-theme] .dlp.dl-lsy-card .dl-lsy-cbody{display:grid;gap:8px}
[data-dlp-theme] .dlp.dl-lsy-card p.dl-lsy-p{margin:0;color:#E6DFE6;line-height:1.86}
[data-dlp-theme] .dlp.dl-lsy-card .dlp-name b{color:var(--d)}

/* Long Thần Dâm UI CSS */
:is([data-dlp-theme="shouzha"],[data-dlp-theme][data-dlp-surface="light"]) .sx[data-sys="dragon-lust"]{
  background:
    radial-gradient(75% 95% at 96% 0%,rgba(196,98,128,.12),transparent 68%),
    linear-gradient(170deg,#FAF5EB 0%,#EFE6D4 100%);
  border-color:rgba(176,132,58,.46);
  border-top-color:rgba(168,118,44,.72);
  box-shadow:inset 0 1px 0 rgba(255,255,255,.82),0 10px 26px -14px rgba(58,44,24,.2);
  color:#261E17;
}
:is([data-dlp-theme="shouzha"],[data-dlp-theme][data-dlp-surface="light"]) .sx[data-sys="dragon-lust"] .sx-nm,
:is([data-dlp-theme="shouzha"],[data-dlp-theme][data-dlp-surface="light"]) .sx[data-sys="dragon-lust"] .qt-sx-t{
  color:#2E1F12;
}
:is([data-dlp-theme="shouzha"],[data-dlp-theme][data-dlp-surface="light"]) .sx[data-sys="dragon-lust"] .sx-line{
  color:#382E24;
}
:is([data-dlp-theme="shouzha"],[data-dlp-theme][data-dlp-surface="light"]) .dlp.dl-lsy-card{
  background:
    ${CREST_MARK_URI} no-repeat right -18px bottom -18px / 132px 132px,
    radial-gradient(80% 90% at 0% 0%,rgba(198,148,68,.12),transparent 65%),
    linear-gradient(168deg,#FAF5EC 0%,#EFE6D3 100%);
  border:1px solid rgba(176,132,58,.44);
  border-top:1.5px solid rgba(168,118,44,.72);
  border-bottom:1px solid rgba(188,96,124,.42);
  box-shadow:inset 0 1px 0 rgba(255,255,255,.84),0 12px 28px -14px rgba(58,44,24,.18);
  color:#261E17;
}
:is([data-dlp-theme="shouzha"],[data-dlp-theme][data-dlp-surface="light"]) .dlp.dl-lsy-card.is-full{
  background:
    ${CREST_MARK_URI} no-repeat right -16px bottom -16px / 138px 138px,
    linear-gradient(165deg,#FCF7EE 0%,#EFE3CE 100%);
  border-color:rgba(184,116,74,.58);
  border-top-color:#B47C22;
}
:is([data-dlp-theme="shouzha"],[data-dlp-theme][data-dlp-surface="light"]) .dlp.dl-lsy-card.dl-lsy-eye{
  background:
    ${CREST_EYE_URI} no-repeat right -16px bottom -18px / 126px 126px,
    radial-gradient(80% 90% at 0% 0%,rgba(74,132,126,.12),transparent 65%),
    linear-gradient(168deg,#F4F8F7 0%,#E6EFED 100%);
  border-color:rgba(76,130,124,.44);
  color:#1C2826;
}
:is([data-dlp-theme="shouzha"],[data-dlp-theme][data-dlp-surface="light"]) .dlp.dl-lsy-card .dl-lsy-chd{
  border-bottom-color:rgba(164,122,52,.22);
}
:is([data-dlp-theme="shouzha"],[data-dlp-theme][data-dlp-surface="light"]) .dlp.dl-lsy-card .dl-lsy-who,
:is([data-dlp-theme="shouzha"],[data-dlp-theme][data-dlp-surface="light"]) .dlp.dl-lsy-card .dl-lsy-ctitle{
  color:#241A12;
}
:is([data-dlp-theme="shouzha"],[data-dlp-theme][data-dlp-surface="light"]) .dlp.dl-lsy-card .dl-lsy-stage{
  color:#9E3E5E;
}
:is([data-dlp-theme="shouzha"],[data-dlp-theme][data-dlp-surface="light"]) .dlp.dl-lsy-card .dl-lsy-prog-txt{
  color:#8A5E14;
}
:is([data-dlp-theme="shouzha"],[data-dlp-theme][data-dlp-surface="light"]) .dlp.dl-lsy-card .dl-lsy-bar{
  background:rgba(92,70,36,.14);
}
:is([data-dlp-theme="shouzha"],[data-dlp-theme][data-dlp-surface="light"]) .dlp.dl-lsy-card .dl-lsy-gain{
  background:linear-gradient(90deg,rgba(188,140,56,.15),rgba(188,96,124,.05) 75%,transparent);
  border-left-color:#B58222;color:#583D10;
}
:is([data-dlp-theme="shouzha"],[data-dlp-theme][data-dlp-surface="light"]) .dlp.dl-lsy-card p.dl-lsy-p{
  color:#342B22;
}
:is([data-dlp-theme="shouzha"],[data-dlp-theme][data-dlp-surface="light"]) .dlp.dl-lsy-card .dlp-name b{
  color:var(--l);
}

/* Long Thần Dâm UI CSS */
#dl-root .jp[data-sys="dragon-lust"][data-motion="lite"]::before,
#dl-root .jp[data-sys="dragon-lust"][data-motion="reduced"]::before,
#dl-root .jp[data-sys="dragon-lust"][data-motion="off"]::before,
#dl-root .jp[data-sys="dragon-lust"][data-motion="lite"] *,
#dl-root .jp[data-sys="dragon-lust"][data-motion="reduced"] *,
#dl-root .jp[data-sys="dragon-lust"][data-motion="off"] *,
#dl-root .jp[data-sys="dragon-lust"][data-motion="lite"] *::after,
#dl-root .jp[data-sys="dragon-lust"][data-motion="reduced"] *::after,
#dl-root .jp[data-sys="dragon-lust"][data-motion="off"] *::after,
[data-dlp-motion="reduced"] .dlp.dl-lsy-card,
[data-dlp-motion="off"] .dlp.dl-lsy-card,
[data-dlp-motion="reduced"] .dlp.dl-lsy-card *,
[data-dlp-motion="off"] .dlp.dl-lsy-card *,
[data-dlp-motion="reduced"] .dlp.dl-lsy-card::after,
[data-dlp-motion="off"] .dlp.dl-lsy-card::after{
  animation:none !important;
  transition:none !important;
}
@media (prefers-reduced-motion:reduce){
  #dl-root .jp[data-sys="dragon-lust"]::before,
  #dl-root .jp[data-sys="dragon-lust"] *,
  #dl-root .jp[data-sys="dragon-lust"] *::after,
  [data-dlp-theme] .dlp.dl-lsy-card,
  [data-dlp-theme] .dlp.dl-lsy-card *,
  [data-dlp-theme] .dlp.dl-lsy-card::after{
    animation:none !important;
    transition:none !important;
  }
}
`;

    const existingBlocks = (hostWin || W) && (hostWin || W).__DL_PROSE_BLOCKS__;
    const blockMap = {
      long_dam_cung_van: dragonMarkBlock,
      long_dam_hoac_dong: dragonEyeBlock,
      'Long Dâm Cung Văn': dragonMarkBlock,
      'Long Dâm Hoặc Đồng': dragonEyeBlock,
    };
    if (!existingBlocks || typeof existingBlocks.has !== 'function' || !existingBlocks.has('long_van')) {
      blockMap.long_van = dragonMarkBlock;
    }
    if (!existingBlocks || typeof existingBlocks.has !== 'function' || !existingBlocks.has('long_dong')) {
      blockMap.long_dong = dragonEyeBlock;
    }

    // ── Công cụ DOM an toàn cho Document đang sống của cửa sổ chính (tránh lỗi template.content === null khi iframe con zod cũ tách khỏi document lúc chuyển chat trên SillyTavern) ──
    const getHostWin = () => hostWin || W || window;
    const getHostDoc = () => hostDoc || (hostWin && hostWin.document) || (W && W.document) || document;
    const hostTimer = (fn, ms) => {
      const hw = getHostWin();
      const st = (hw && typeof hw.setTimeout === 'function') ? hw.setTimeout.bind(hw) : setTimeout;
      return st(fn, ms);
    };
    const hostMotionOf = (kit) => {
      const doc = getHostDoc();
      const raw = (kit && kit.motion) || (doc && doc.documentElement && doc.documentElement.dataset && doc.documentElement.dataset.dlMotion) || 'full';
      if (raw === 'off') return 'off';
      try {
        const hw = getHostWin();
        if (hw && hw.matchMedia && hw.matchMedia('(prefers-reduced-motion: reduce)').matches) return 'off';
      } catch { /* ignore */ }
      return raw === 'reduced' || raw === 'lite' ? 'lite' : 'full';
    };
    const hostFrag = (html) => {
      const doc = getHostDoc();
      const s = String(html || '').trim();
      if (!s || !doc || typeof doc.createElement !== 'function') return null;
      const tpl = doc.createElement('template');
      if (tpl && tpl.content) {
        tpl.innerHTML = s;
        if (tpl.content.firstElementChild) return tpl.content.firstElementChild;
      }
      const box = doc.createElement('div');
      box.innerHTML = s;
      return box.firstElementChild || box;
    };
    const hostDockMark = (sys, iconSvgInner, innerHtml, k, title, kit, tab) => {
      const escFn = shared.esc;
      const el = hostFrag(`<button type="button" class="jp-dk" data-sys="${escFn(sys)}" data-k="${escFn(k || '')}" title="${escFn(title || '')}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="square" aria-hidden="true">${iconSvgInner}</svg>${innerHtml}</button>`);
      if (el && kit && typeof kit.open === 'function' && tab) {
        el.addEventListener('click', () => kit.open(tab));
      }
      return el;
    };
    const hostRoll = (el, to, kit, ms = 420) => {
      if (!el) return;
      const doc = getHostDoc();
      const nodes = el.childNodes ? [...el.childNodes] : [];
      let tn = nodes.find((n) => n.nodeType === 3);
      if (!tn && doc && typeof doc.createTextNode === 'function' && typeof el.insertBefore === 'function') {
        tn = el.insertBefore(doc.createTextNode(''), el.firstChild || null);
      }
      if (!tn) {
        el.textContent = String(to);
        return;
      }
      const from = Number(el.dataset && el.dataset.v != null ? el.dataset.v : parseFloat(tn.textContent)) || 0;
      if (el.dataset) el.dataset.v = String(to);
      if (hostMotionOf(kit) !== 'full' || from === to) {
        tn.textContent = String(to);
        return;
      }
      const hw = getHostWin();
      const nowFn = (hw && hw.performance && typeof hw.performance.now === 'function')
        ? () => hw.performance.now()
        : () => Date.now();
      const t0 = nowFn();
      const step = () => {
        if (el.isConnected === false) return;
        const p = Math.min(1, (nowFn() - t0) / ms);
        tn.textContent = String(Math.round(from + (to - from) * (1 - Math.pow(1 - p, 3))));
        if (p < 1) hostTimer(step, 16);
      };
      step();
    };
    const hostBurst = (host, x, y, colors, kit, n = 16, spread = 80) => {
      if (hostMotionOf(kit) !== 'full' || !host || host.isConnected === false) return;
      const doc = getHostDoc();
      if (!doc || typeof doc.createElement !== 'function') return;
      const cols = colors && colors.length ? colors : ['#F6DDA0'];
      for (let i = 0; i < n; i += 1) {
        const s = doc.createElement('i');
        s.className = 'jp-spark';
        s.style.left = `${x}px`;
        s.style.top = `${y}px`;
        if (s.style.setProperty) s.style.setProperty('--c', cols[i % cols.length]);
        host.appendChild(s);
        const a = Math.random() * Math.PI * 2;
        const r = spread * (0.4 + Math.random() * 0.8);
        if (typeof s.animate === 'function') {
          s.animate([
            { transform: 'translate(-50%,-50%) scale(1)', opacity: 1 },
            { transform: `translate(calc(-50% + ${Math.cos(a) * r}px), calc(-50% + ${Math.sin(a) * r}px)) scale(.2)`, opacity: 0 },
          ], { duration: 700 + Math.random() * 450, easing: 'cubic-bezier(.2,.7,.2,1)' }).onfinish = () => s.remove();
        } else {
          hostTimer(() => s.remove(), 400);
        }
      }
    };
    const mountToastNode = (rootEl, msg, remainMs = 2700, resumed = false) => {
      if (!rootEl) return;
      const doc = getHostDoc();
      if (!doc || typeof doc.createElement !== 'function') return;
      if (typeof rootEl.querySelectorAll === 'function') {
        rootEl.querySelectorAll('.jp-toast').forEach((t) => t.remove());
      }
      const t = doc.createElement('div');
      t.className = resumed ? 'jp-toast resumed' : 'jp-toast';
      t.setAttribute('role', 'status');
      t.textContent = String(msg || '');
      rootEl.appendChild(t);
      hostTimer(() => {
        if (t.isConnected !== false) t.remove();
        if (uiActiveToast && Date.now() >= uiActiveToast.expiresAt) uiActiveToast = null;
      }, Math.max(200, remainMs));
    };
    const hostToast = (rootEl, msg) => {
      const text = String(msg || '');
      uiActiveToast = { msg: text, expiresAt: Date.now() + 2700 };
      mountToastNode(rootEl, text, 2700, false);
    };

    // Thao tác trên bảng dùng deferRefresh cập nhật tại chỗ, lúc này host sẽ không làm mới cache thanh trạng thái;
    // Sau khi phát xong hiệu ứng phải báo thanh trạng thái đọc lại tầng, nếu không khi chuyển tab sẽ vẽ lại bằng dữ liệu cũ trước khi thao tác (cách làm giống Bàn tay vàng rút thưởng chính thức).
    // Thao tác liên tiếp chỉ giữ lần đếm ngược cuối; dù người chơi chuyển tab giữa chừng, hết giờ vẫn đồng bộ bình thường.
    const HOST_SYNC_DELAY = 1400;
    let hostSyncTimer = 0;
    const requestHostSync = () => {
      const hw = getHostWin();
      const clearT = (hw && typeof hw.clearTimeout === 'function') ? hw.clearTimeout.bind(hw) : clearTimeout;
      if (hostSyncTimer) clearT(hostSyncTimer);
      hostSyncTimer = hostTimer(() => {
        hostSyncTimer = 0;
        if (uiLastDrawBatch) uiLastDrawBatch.settled = true;
        try {
          if (typeof syncBar === 'function') {
            syncBar();
          } else {
            const w = getHostWin();
            if (w && w.__DL_BAR__ && typeof w.__DL_BAR__.refresh === 'function') w.__DL_BAR__.refresh(0);
          }
        } catch (e) {
          console.error('[Long Thần Dâm] Đồng bộ thanh trạng thái thất bại', e);
        }
      }, HOST_SYNC_DELAY);
    };

    function buildDockMeta(stat, esc) {
      const G = stat && stat['Bàn tay vàng'];
      const p = (G && G['Thần thông']) || {};
      const gift = (G && G['Quỹ tặng']) || {};
      const tickets = clampInt(gift['Lượt rút'], 0, 999, 0);
      const cqCount = Array.isArray(gift['Thưởng thần phục chờ chọn']) ? gift['Thưởng thần phục chờ chọn'].length : 0;
      const heat = clampInt(p['Chỉ số dục hỏa'], 0, 100, 24);
      const backlash = Boolean(p['Đang phản phệ']);
      const roster = Array.isArray(G && G['Mệnh phổ']) ? G['Mệnh phổ'] : [];
      const full = roster.filter((r) => Number(r['Tiến độ'] ?? r['Tiến độ Long Văn']) >= 100).length;
      const bloodLv = clampInt(p['Cấp bậc huyết mạch'], 1, 6, 1);
      const bloodEss = clampInt(p['Nguyên túy huyết mạch'], 0, 999, 10);
      const canEvolve = !backlash && bloodLv < 6 && bloodEss >= 100 && !hasPendingBloodBreakthrough(G && G['Chờ nhập sổ']);
      const hot = backlash || tickets > 0 || cqCount > 0 || heat >= 80 || canEvolve;
      let labelInner;
      if (backlash) {
        labelInner = `Phản phệ<i class="dot"></i>`;
      } else if (heat >= 100) {
        labelInner = `Đầy hỏa<i class="dot"></i>`;
      } else if (heat >= 80) {
        labelInner = `Dục hỏa ${heat}%<i class="dot"></i>`;
      } else if (cqCount > 0) {
        labelInner = `Trọng lễ<i class="dot"></i>`;
      } else if (canEvolve) {
        labelInner = `Phản tổ<i class="dot"></i>`;
      } else {
        labelInner = `${esc(String(tickets))}<small>rút</small>${roster.length ? ` · ${full}/${roster.length}` : ''}`;
      }
      const title = `${(INFO && INFO['Thẻ tab']) || 'Long Thần Dâm'} · Dục hỏa ${heat}% (${calcHeatState(heat, backlash)}) · Có thể rút ${tickets} lượt · Đã kết khế ${roster.length} người`;
      return { hot, labelHtml: `<span data-lsy-dk-txt>${labelInner}</span>`, labelInner, title };
    }

    // Bảng rút gọn: chỉ đọc dữ liệu riêng của Bàn tay vàng, giữ lại dục hỏa, số lượt rút và nút rút
    function renderDegradedPage(stat, kit) {
      const esc = shared.esc;
      let G = {};
      try { G = (stat && stat['Bàn tay vàng']) || {}; } catch (_) { G = {}; }
      const p = G['Thần thông'] || {};
      const gift = G['Quỹ tặng'] || {};
      const heat = clampInt(p['Chỉ số dục hỏa'], 0, 100, 24);
      const backlash = Boolean(p['Đang phản phệ']);
      const tickets = clampInt(gift['Lượt rút'], 0, 999, 0);
      let lock = '';
      try { lock = disabledReason(kit) || ''; } catch (_) { lock = ''; }
      const off = (need) => (lock || backlash || tickets < need ? 'disabled' : '');
      const root = hostFrag(`<div class="jp" data-sys="dragon-lust" data-degraded="1">
        <div class="lsy-title-bar">
          <div class="lsy-title-main"><h3>${esc((INFO && INFO['Thẻ tab']) || 'Long Thần Dâm')}</h3></div>
          <span class="lsy-tally-txt">Huyết mạch dục hỏa <b>${heat}%</b> (${esc(calcHeatState(heat, backlash))}) · Có thể rút <b data-ticket-num>${tickets}</b> lượt</span>
        </div>
        <p class="jp-none">Một phần nội dung tải thất bại, đã chuyển sang bảng rút gọn, chi tiết xem tại bảng điều khiển trình duyệt.</p>
        <div class="lsy-draw-btns">
          <button type="button" class="lsy-draw-btn pri" data-draw-n="1" ${off(1)}>Rút một lần<small>1 lượt</small></button>
          <button type="button" class="lsy-draw-btn" data-draw-n="5" ${off(5)}>Rút năm lần<small>5 lượt·Bảo hiểm Tím</small></button>
        </div>
      </div>`);
      if (!root || typeof root.querySelectorAll !== 'function') return root;
      root.querySelectorAll('[data-draw-n]').forEach((btn) => {
        btn.addEventListener('click', async () => {
          btn.disabled = true;
          try {
            const r = await act('Rút quỹ tặng', { n: Number(btn.dataset.drawN) || 1 });
            if (!r || !r.ok) {
              btn.disabled = false;
              hostToast(root, (r && r.why) || 'Tạm thời không thể thao tác');
            }
          } catch (e) {
            btn.disabled = false;
            console.error('[Long Thần Dâm] Rút từ bảng rút gọn thất bại', e);
            hostToast(root, 'Rút thất bại, chi tiết xem tại bảng điều khiển trình duyệt');
          }
        });
      });
      return root;
    }

    return {
      css: CSS,
      blocks: blockMap,
      bar: {
        tab: INFO['Thẻ tab'],
        iconPath: ICON_PATH,
        page(stat, kit) {
          // Khi phần thân bảng gặp lỗi bất ngờ thì lùi về bảng rút gọn, tránh để host hiện trang trống
          try {
            return renderFullPage();
          } catch (e) {
            console.error('[Long Thần Dâm] Dựng bảng thất bại, đã chuyển sang bảng rút gọn', e);
            return renderDegradedPage(stat, kit);
          }

          function renderFullPage() {
            const esc = shared.esc;
            let curStat = stat;
            const G0 = (stat && stat['Bàn tay vàng']) || {};
            const p0 = G0['Thần thông'] || {};
            const gift0 = G0['Quỹ tặng'] || {};
            const lv0 = heroEffectiveLv(stat);
            const purity0 = heroDragonBloodPurity(stat);
            const bodyKind0 = detectHeroBodyKind(stat);
            const gCopy0 = getGenderCopy(bodyKind0);
            const tierName0 = calcBloodTierName(lv0);
            const domOn0 = Boolean(p0['Chi phối thức hải']);
            const heat0 = clampInt(p0['Chỉ số dục hỏa'], 0, 100, 24);
            const backlash0 = Boolean(p0['Đang phản phệ']);
            const heatLabel0 = calcHeatState(heat0, backlash0);
            const lustMode0 = calcLustBoxMode(heat0, backlash0);
            const lustNote0 = buildLustNote(heat0, backlash0, bodyKind0, p0, (stat && stat['Thời không'] && stat['Thời không']['Ngày giới ngoại']) || '');
            const essence0 = clampInt(p0['Dương nguyên song tu'], 0, 100, 0);
            const roster0 = (Array.isArray(G0['Mệnh phổ']) ? G0['Mệnh phổ'] : []).filter((r) => r && typeof r === 'object').sort((a, b) => (Number(b['Tiến độ'] ?? b['Tiến độ Long Văn']) || 0) - (Number(a['Tiến độ'] ?? a['Tiến độ Long Văn']) || 0));
            const fullCount0 = roster0.filter((r) => Number(r['Tiến độ'] ?? r['Tiến độ Long Văn']) >= 100).length;
            const dualCnt0 = Number(p0['Số lần song tu']) || 0;
            const totalDraws0 = Number(gift0['Tổng đã rút']) || 0;
            const lock = disabledReason(kit);

            const selNode0 = STAR_NODES.find((n) => n.idx === uiSelectedStar) || STAR_NODES[0];

            const buildBloodEvoHtml = (pObj, GObj, curLock, isFrozen) => {
              const bLv = clampInt(pObj && pObj['Cấp bậc huyết mạch'], 1, 6, 1);
              const curSt = getBloodStageObj(bLv);
              const rawEss = bLv >= 6 ? 100 : clampInt(pObj && pObj['Nguyên túy huyết mạch'], 0, 999, 10);
              const barPct = Math.min(100, rawEss);
              const pendEvo = hasPendingBloodBreakthrough(GObj && GObj['Chờ nhập sổ']);
              const ready = bLv < 6 && rawEss >= 100 && !pendEvo && !isFrozen;
              const nextSt = bLv < 6 ? getBloodStageObj(bLv + 1) : null;
              const pipsHtml = BLOOD_STAGES.map((st) => `<i class="${st.lv <= bLv ? 'on' : ''}" title="${esc(`Bậc ${st.lv}·${st.label}`)}">◆</i>`).join('');

              let btnHtml;
              if (bLv >= 6) {
                btnHtml = '<span class="lsy-blood-btn muted">Thái Sơ Long Thần · Đã đầy bậc</span>';
              } else if (pendEvo) {
                btnHtml = '<button type="button" class="lsy-blood-btn muted" disabled>Phản tổ lượt này chờ lột xác trong chính văn</button>';
              } else if (rawEss >= 100) {
                btnHtml = `<button type="button" class="lsy-blood-btn" data-evolve-blood="1" ${curLock || isFrozen ? 'disabled' : ''}>${isFrozen ? 'Đóng băng phản phệ' : `Phản tổ huyết mạch · Thăng ${esc(nextSt.src)}(+${nextSt.bonusDraws} rút)`}</button>`;
              } else {
                btnHtml = `<button type="button" class="lsy-blood-btn muted" data-evolve-blood="1" disabled>Nguyên túy ${rawEss}% / 100%</button>`;
              }

              let noteHtml;
              if (bLv >= 6) {
                noteHtml = 'Đã đạt đỉnh bậc 6 <b>Sơ Đại Long Thần Thủy Nguyên Chân Huyết (Thái Sơ)</b>, áp chế vạn thú dưới Thần Vương -15 cấp, Thất Tinh Thức Hải viên mãn toàn diện.';
              } else if (pendEvo) {
                noteHtml = `Đã kích hoạt phá bậc (nguyên túy dư <b>${rawEss}%</b> đã giữ lại), sau khi gửi tin nhắn lượt tới sẽ hoàn tất lột xác huyết mạch <b>【${esc(curSt.key)} (${esc(curSt.src)}·${esc(curSt.rank)})】</b> trong chính văn.`;
              } else if (rawEss >= 100) {
                const overTxt = rawEss > 100 ? ` (tràn +${rawEss - 100}% tự động giữ lại sau phá bậc)` : '';
                noteHtml = `Nguyên túy huyết mạch đã tích đầy <b>${rawEss}%</b>${esc(overTxt)}! Nhấn nút góc trên bên phải để tự tay phá bậc thăng lên <b>【Bậc ${nextSt.lv}·${esc(nextSt.label)}】</b> và nhận tặng +${nextSt.bonusDraws} lượt rút.`;
              } else {
                noteHtml = `Dùng Bàn tay vàng để tinh luyện tiến hóa: Song tu sâu <b>+18%</b> · Long Văn nữ bạn phá bậc <b>+10%~60%</b> · Mỗi lần rút thẻ <b>+4%</b> · Rút trúng 「Long Mạch Nguyên Huyết」 thêm <b>+10%~75%</b> (đầy 100% tự tay phá bậc).`;
              }

              return `<div class="lsy-blood-box ${ready ? 'is-ready' : ''}" data-blood-box data-blood-lv="${bLv}" style="--bc:${curSt.col}">
                <div class="lsy-blood-hd">
                  <div class="lsy-blood-info">
                    <span class="lsy-blood-badge">${bLv}/6 bậc · ${esc(curSt.src)} · ${esc(curSt.rank)}</span>
                    <b class="lsy-blood-name">${esc(curSt.key)}</b>
                    <span class="lsy-blood-sup">(${esc(curSt.sup)})</span>
                  </div>
                  <div class="lsy-blood-act">
                    <span class="lsy-blood-pips" aria-label="Tiến độ sáu bậc huyết mạch">${pipsHtml}</span>
                    ${btnHtml}
                  </div>
                </div>
                <div class="lsy-lush-track"><i class="lsy-lush-fill ${barPct > 0 ? 'has-tip' : ''}" data-blood-fill style="width:${barPct}%"></i></div>
                <div class="lsy-blood-note">${noteHtml}</div>
              </div>`;
            };

            const buildBacklashBannerHtml = (pObj) => {
              const h = clampInt(pObj && pObj['Chỉ số dục hỏa'], 0, 100, 24);
              const bl = Boolean(pObj && pObj['Đang phản phệ']);
              const cnt = clampInt(pObj && pObj['Số lần phản phệ'], 0, 999, 0);
              if (bl) {
                return `<div class="lsy-backlash-alert" data-backlash-banner="active">
                  <b>Huyết mạch dục hỏa đang phản phệ thiêu đốt${cnt > 0 ? ` (tích lũy lần thứ ${cnt})` : ''} · Quỹ tặng đã đóng băng</b>
                  <span>Dục hỏa đầy 100% chưa kịp giải tỏa: tiến độ phản bổ song tu đã thiêu hủy về 0, bị trừ lượt rút, khí huyết tinh thần trọng thương và chiến lực thực chiến -35% (Trọng thương chế ngự). Chỉ cần tìm bạn lữ giao hoan giải tỏa trong chính văn là dục hỏa lập tức về 0 và mở khóa Quỹ tặng!</span>
                </div>`;
              }
              if (h >= 100) {
                return `<div class="lsy-backlash-alert imminent" data-backlash-banner="imminent">
                  <b>Huyết mạch dục hỏa đã đạt ngưỡng 100% cực hạn!</b>
                  <span>Lượt này bắt buộc phải hoàn thành giao hoan giải tỏa trong chính văn để dục hỏa về 0; nếu kết thúc lượt vẫn chưa giải tỏa sẽ tự động kích hoạt trọng phạt phản phệ huyết mạch (trừ huyết trọng thương, chiến lực thực chiến -35%, thiêu hủy tiến độ phản bổ và đóng băng Quỹ tặng)!</span>
                </div>`;
              }
              return '';
            };

            const buildPassiveStatusHtml = (pObj, decList) => {
              const items = [];
              if (pObj['Bảo mật vẹn toàn'] === false) {
                items.push('<span class="lsy-crystal warn">Cảnh báo: Từng để lộ bí mật Long Thần Dâm, tuyệt đối đừng nhắc lại với người khác</span>');
              }
              if (pObj['Ngụy trang hiện tại']) {
                items.push(`<span class="lsy-crystal">Huyễn hóa hiện tại: ${esc(pObj['Ngụy trang hiện tại'])}</span>`);
              }
              if (pObj['Điểm neo thời không']) {
                items.push(`<span class="lsy-crystal">Tọa độ xuyên qua: ${esc(pObj['Điểm neo thời không'])}</span>`);
              }
              const decs = Array.isArray(decList) ? decList.filter((d) => d && typeof d === 'object') : [];
              if (decs.length) {
                const names = decs.slice(0, 3).map((d) => `${d['Họ tên']}(${normalizeDeceiveMode(d['Hiệu quả'])})`).join(', ');
                items.push(`<span class="lsy-crystal">Long Đồng đang hiệu lực: ${esc(names)}${decs.length > 3 ? ` cùng ${decs.length} người` : ''}</span>`);
              }
              return items.join('');
            };

            const buildConquestBoxHtml = (giftObj, curStatObj, curLock, isFrozen, domOn = false) => {
              const rawList = Array.isArray(giftObj['Thưởng thần phục chờ chọn']) ? giftObj['Thưởng thần phục chờ chọn'] : [];
              const getCqName = (c) => String((c && (c['Nhân vật'] || c['Họ tên'])) || '').trim();
              const getCqTier = (c) => String((c && (c['Bậc'] || c['Phẩm cấp'])) || 'Đỏ').trim();
              const list = rawList.filter((c) => c && getCqName(c));
              if (!list.length) return '';
              const activeGirl = list.find((c) => getCqName(c) === uiConquestGirl) || list[0];
              const activeName = getCqName(activeGirl);
              uiConquestGirl = activeName;
              const souls = heroSoulNames(curStatObj);
              if (uiConquestSoul && !souls.includes(uiConquestSoul)) uiConquestSoul = '';
              if (uiConquestBone && !BONE_SLOTS.includes(uiConquestBone)) uiConquestBone = '';
              const showSoulPick = souls.length >= 2 && (uiConquestOpt === 'Thăng hoa Hồn hoàn' || uiConquestOpt === 'Tiến hóa Võ Hồn');
              const showBonePick = uiConquestOpt === 'Chân Long Hồn Cốt';
              const liveBoneMap = showBonePick ? inspectHeroBones(curStatObj, false).slotMap : null;
              const giftWord = domOn ? 'Trọng lễ thần phục' : 'Trọng lễ cộng hưởng';
              const opts = [
                { k: 'Thăng hoa Hồn hoàn', t: 'Thăng hoa niên hạn Hồn hoàn', d: 'Ưu tiên kéo bằng Hồn hoàn thấp nhất hoặc tăng niên hạn toàn bộ Hồn hoàn' },
                { k: 'Tiến hóa Võ Hồn', t: 'Tiến hóa huyết mạch Võ Hồn', d: 'Ưu tiên bù đắp phẩm chất Võ Hồn yếu hơn và tinh luyện Long mạch hiện tại' },
                { k: 'Chân Long Hồn Cốt', t: 'Chân Long Hồn cốt chuyên thuộc', d: 'Bổ sung vị trí còn trống trong 7 bộ phận hoặc nâng Hồn cốt chỉ định lên tối đa' },
                { k: 'Khí vận ban phúc', t: 'Khí vận Thiên Mệnh đồng giai', d: 'Rút một từ khóa Khí vận chính diện đồng phẩm cấp không trùng lặp' },
              ];
              return `<div class="lsy-conquest-box" data-conquest-card>
                <div class="lsy-cq-hd">
                  <div class="lsy-cq-title">
                    <span class="lsy-cq-badge">Bậc ${esc(getCqTier(activeGirl))} · ${giftWord}</span>
                    <span>「${esc(activeName)}」Tử Cung Long Văn đã đầy 100%${list.length > 1 ? ` (tổng ${list.length} phần chờ nhận)` : ''}</span>
                  </div>
                  <button type="button" class="lsy-draw-btn pri" data-claim-conquest="${esc(activeName)}" ${curLock || isFrozen ? 'disabled' : ''}>${isFrozen ? 'Đóng băng phản phệ' : 'Xác nhận nhận'}</button>
                </div>
                ${list.length > 1 ? `<div class="lsy-cq-sub">
                  <span>Chọn đối tượng nhận:</span>
                  ${list.map((c) => `<button type="button" class="lsy-cq-pill ${getCqName(c) === activeName ? 'on' : ''}" data-cq-girl="${esc(getCqName(c))}" ${curLock || isFrozen ? 'disabled' : ''}>${esc(getCqName(c))} (Bậc ${esc(getCqTier(c))})</button>`).join('')}
                </div>` : ''}
                <div class="lsy-cq-grid">
                  ${opts.map((o) => `<button type="button" class="lsy-cq-opt ${uiConquestOpt === o.k ? 'on' : ''}" data-cq-opt="${esc(o.k)}" ${curLock || isFrozen ? 'disabled' : ''}>
                    <b>${esc(o.t)}</b>
                    <span>${esc(o.d)}</span>
                  </button>`).join('')}
                </div>
                ${showSoulPick ? `<div class="lsy-cq-sub" data-cq-soul-bar>
                  <span>Chỉ định Võ Hồn cường hóa:</span>
                  <button type="button" class="lsy-cq-pill ${!uiConquestSoul ? 'on' : ''}" data-cq-soul="" ${curLock || isFrozen ? 'disabled' : ''}>Tự động bù phần yếu</button>
                  ${souls.map((sn) => `<button type="button" class="lsy-cq-pill ${uiConquestSoul === sn ? 'on' : ''}" data-cq-soul="${esc(sn)}" ${curLock || isFrozen ? 'disabled' : ''}>${esc(sn)}</button>`).join('')}
                </div>` : ''}
                ${showBonePick ? `<div class="lsy-cq-sub" data-cq-bone-bar>
                  <span>Chỉ định vị trí Hồn cốt:</span>
                  <button type="button" class="lsy-cq-pill ${!uiConquestBone ? 'on' : ''}" data-cq-bone="" ${curLock || isFrozen ? 'disabled' : ''}>Thông minh bù phần yếu</button>
                  ${BONE_SLOTS.map((sl) => `<button type="button" class="lsy-cq-pill ${uiConquestBone === sl ? 'on' : ''}" data-cq-bone="${esc(sl)}" ${curLock || isFrozen ? 'disabled' : ''}>${esc(sl)}(${esc(formatYearsBadge(liveBoneMap && liveBoneMap.get(sl)))})</button>`).join('')}
                </div>` : ''}
              </div>`;
            };

            const buildGiftBoxHtml = (giftObj, GObj, curLock, isFrozen) => {
              const tickets = clampInt(giftObj['Lượt rút'], 0, 999, 0);
              const smeltVal = clampInt(giftObj['Điểm dung luyện'], 0, 99, 0);
              const rPity = clampInt(giftObj['Cách bảo hiểm Đỏ'], 1, 10, 10);
              const gPity = clampInt(giftObj['Cách bảo hiểm Kim'], 1, 30, 30);
              const noRb = clampInt(giftObj['Chưa ra Thải'], 0, 999999, 0);
              const rbRate = Math.min(100, 2.0 + (noRb >= 35 ? (noRb - 34) * 1.0 : 0)).toFixed(1);
              const pref = PREF_MODES.includes(giftObj['Thiên hướng']) ? giftObj['Thiên hướng'] : 'Cân bằng';
              const batchHit = uiLastDrawBatch && uiLastDrawBatch.total === (giftObj['Tổng đã rút'] || 0) ? uiLastDrawBatch : null;
              const livePending = Array.isArray(GObj && GObj['Chờ nhập sổ']) ? GObj['Chờ nhập sổ'] : [];
              const livePendNames = new Set(livePending.filter((x) => x && x['Trạng thái'] === 'Chờ nhập sổ').map((x) => x['Tên gọi']));
              const curPForLock = (GObj && GObj['Thần thông']) || {};
              const curBLvForLock = clampInt(curPForLock['Cấp bậc huyết mạch'], 1, 6, 1);
              const curBEssForLock = clampInt(curPForLock['Nguyên túy huyết mạch'], 0, 999, 0);
              const pendBreakForLock = hasPendingBloodBreakthrough(livePending);
              const isEssSpentItem = (it) => {
                const need = bonusBloodEssenceOf(it) * Math.max(1, Math.round(Number(it && it['Số lượng']) || 1));
                if (!(need > 0)) return false;
                return curBLvForLock >= 6 ? pendBreakForLock : curBEssForLock < need;
              };
              const seenArr = Array.isArray(giftObj['Đã ra']) ? giftObj['Đã ra'] : [];
              const seenPoolSet = new Set(seenArr.filter((nm) => POOL_NAME_SET.has(nm)));
              const unlockedCnt = seenPoolSet.size;
              const seriesStats = POOL_SERIES_LIST.map((sr) => {
                let hit = 0;
                for (const nm of seenPoolSet) {
                  if (nm.startsWith(sr + '·')) hit += 1;
                }
                return { sr, hit };
              });
              const fullSeriesCnt = seriesStats.filter((x) => x.hit >= 6).length;
              const recentArr = Array.isArray(giftObj['Gần đây']) ? giftObj['Gần đây'] : [];

              return `<div class="lsy-gift-top">
                  <div class="lsy-ticket-readout">
                    <span>Quỹ tặng huyết mạch · Có thể rút</span>
                    <b data-ticket-num>${tickets}</b>
                    <small>lượt</small>
                    <span class="lsy-smelt-pill" title="Dung luyện vật phẩm thừa chờ nhập sổ bên dưới để tích lũy linh túy, mỗi đủ 100 điểm tự động quy đổi +1 lượt rút">Linh túy dung luyện <b data-smelt-num>${smeltVal}</b>/100</span>
                    ${isFrozen ? '<em class="lsy-freeze-tag">Đang đóng băng phản phệ</em>' : ''}
                  </div>
                  <div class="lsy-pity-row">
                    <span class="lsy-pity-tag red"><i></i>Trong <b>${rPity}</b> lượt chắc chắn Đỏ</span>
                    <span class="lsy-pity-tag gold"><i></i>Trong <b>${gPity}</b> lượt chắc chắn Kim</span>
                    <span class="lsy-pity-tag rb"><i></i>Tỉ lệ Thải <b>${rbRate}%</b></span>
                  </div>
                </div>

                <div class="lsy-pref-bar">
                  <div class="lsy-pref-group" role="group" aria-label="Thiên hướng rút Quỹ tặng">
                    <span class="lsy-pref-lbl">Thiên hướng rút:</span>
                    ${PREF_MODES.map((m) => `<button type="button" class="lsy-pref-btn ${pref === m ? 'on' : ''}" data-pref-mode="${esc(m)}" ${curLock ? 'disabled' : ''}>${esc(m)}</button>`).join('')}
                  </div>
                  <div class="lsy-draw-btns">
                    <button type="button" class="lsy-draw-btn ${!isFrozen && tickets === 1 ? 'pri' : ''}" data-draw-n="1" ${curLock || isFrozen || tickets < 1 ? 'disabled' : ''}>Rút một lần<small>1 lượt</small></button>
                    ${tickets >= 2 && tickets < 5 ? `<button type="button" class="lsy-draw-btn ${!isFrozen ? 'pri' : ''}" data-draw-n="${tickets}" ${curLock || isFrozen ? 'disabled' : ''}>Rút tất cả<small>${tickets} lượt</small></button>` : ''}
                    <button type="button" class="lsy-draw-btn ${!isFrozen && tickets >= 5 && tickets < 10 ? 'pri' : ''}" data-draw-n="5" ${curLock || isFrozen || tickets < 5 ? 'disabled' : ''}>Rút năm lần<small>5 lượt·Bảo hiểm Tím</small></button>
                    ${tickets >= 10 ? `<button type="button" class="lsy-draw-btn ${!isFrozen ? 'pri' : ''}" data-draw-n="10" ${curLock || isFrozen ? 'disabled' : ''}>Rút mười lần<small>10 lượt·Chắc chắn Đỏ</small></button>` : ''}
                  </div>
                </div>

                ${batchHit && batchHit.out.length ? `<div class="lsy-draw-stage" data-draw-stage data-settled="${batchHit.settled ? '1' : '0'}">
                  <div class="lsy-stage-hd">
                    <span>Kết quả lượt rút này (${esc(batchHit.tally)})</span>
                    <span>Vật phẩm không muốn có thể nhấn dung luyện trực tiếp để đổi lượt</span>
                  </div>
                  <div class="lsy-stage-cards">
                    ${batchHit.out.map((item, idx) => {
                      const tier = item['Phẩm cấp'] || 'Trắng';
                      const pts = SMELT_POINTS[tier] || 0;
                      const stillInPending = !item.smelted && livePendNames.has(item['Tên gọi']);
                      const essLocked = stillInPending && isEssSpentItem(item);
                      const smeltLbl = pts >= 100 ? `Luyện +${pts / 100} lượt` : `Luyện +${pts} túy`;
                      return `<div class="lsy-mini-card ${stillInPending ? '' : 'is-smelted'}" data-tier="${esc(tier)}" style="--idx:${idx};--tc:${TIER_COLOR[tier] || '#F4F1EA'}">
                        <div class="top"><span class="t">${esc(tier)}</span><b>${esc(item['Tên gọi'])}</b></div>
                        <div class="lsy-mini-foot">
                          <span>→ ${esc(item['Điểm rơi'] || 'Khác')}</span>
                          ${stillInPending && pts > 0 && !essLocked
                            ? `<button type="button" class="lsy-smelt-btn" data-smelt-stage-name="${esc(item['Tên gọi'])}" ${curLock || isFrozen ? 'disabled' : ''}>${esc(smeltLbl)}</button>`
                            : `<em class="lsy-smelted-tag">${essLocked ? 'Nguyên túy đã phá bậc' : (item.smelted ? 'Đã dung luyện' : 'Đã cất túi')}</em>`}
                        </div>
                      </div>`;
                    }).join('')}
                  </div>
                </div>` : ''}

                <div class="lsy-folds-wrap">
                  <details class="lsy-odds-fold" data-fold="odds" ${uiOddsOpen ? 'open' : ''}>
                    <summary>Xem tỉ lệ sáu phẩm cấp, dung luyện vật phẩm thừa đổi lượt & quy tắc dục hỏa ▾</summary>
                    <p>Tỉ lệ cơ bản: Trắng 22% · Vàng 30% · Tím 26% · Đỏ 13.5% · Kim 6.5% · Thải 2.0% (10 lượt chắc chắn Đỏ, 30 lượt chắc chắn Kim, sau 35 lượt chưa ra Thải mỗi lượt tỉ lệ Thải tăng thêm +1%). Dung luyện đổi lượt: Hủy bỏ phần thưởng không mong muốn trước khi nhập sổ sẽ hoàn trả linh túy (Trắng +25 / Vàng +40 / Tím +65 / Đỏ +100 tức 1 lượt / Kim +200 tức 2 lượt / Thải +300 tức 3 lượt, mỗi đủ 100 linh túy lập tức tự động +1 lượt, phần dư giữ lại). Cơ chế Dục hỏa: Do script độc quyền tính toán, giao hoan giải tỏa lập tức về 0 và trong ngày giữ 0% dư vị miễn tăng; khi chưa giao hoan mỗi lượt +3%, qua ngày mới +12%/ngày (tổng mức tăng tối đa 1 ngày +22%, khoảng 4~5 ngày trong game đầy 100%); đầy 100% cuối lượt vẫn không giải tỏa sẽ kích hoạt trọng phạt phản phệ huyết mạch và đóng băng Quỹ tặng.</p>
                  </details>
                  <details class="lsy-odds-fold lsy-codex-fold" data-fold="codex" ${uiCodexOpen ? 'open' : ''}>
                    <summary>Đồ giám Quỹ tặng huyết mạch (Đã mở khóa ${unlockedCnt}/${LSY_REWARD_POOL.length} loại · Đủ bộ ${fullSeriesCnt}/${POOL_SERIES_LIST.length} hệ) ▾</summary>
                    <div class="lsy-series-grid" data-series-grid>
                      ${seriesStats.map((s) => `<span class="lsy-series-tag ${s.hit >= 6 ? 'done' : ''}"><span>${esc(s.sr)}</span><em>${s.hit}/6</em></span>`).join('')}
                    </div>
                    ${recentArr.length
                      ? `<ul class="lsy-codex-rc">${recentArr.slice(0, 10).map((r) => `<li style="--tc:${TIER_COLOR[r['Phẩm cấp']] || '#F4F1EA'}"><i></i><b>${esc(r['Tên gọi'])}</b><span>(${esc(r['Phẩm cấp'] || 'Trắng')}→${esc(r['Điểm rơi'] || 'Khác')})</span></li>`).join('')}</ul>`
                      : '<p>Chưa có lịch sử rút thưởng, sau khi rút tại đây sẽ thắp sáng tiến độ sưu tầm theo hệ và phần thưởng gần đây.</p>'}
                  </details>
                </div>`;
            };

            const buildCustomLedgerHtml = (GObj, curStatObj, curLock, isFrozen, freshCount = 0) => {
              const rawArr = Array.isArray(GObj && GObj['Chờ nhập sổ']) ? GObj['Chờ nhập sổ'] : [];
              const indexedPend = [];
              for (let i = 0; i < rawArr.length; i += 1) {
                const r = rawArr[i];
                if (r && r['Trạng thái'] === 'Chờ nhập sổ') indexedPend.push({ r, origIdx: i });
              }
              const revList = indexedPend.slice().reverse();
              const log = Array.isArray(GObj && GObj['Nhật ký nhập sổ']) ? GObj['Nhật ký nhập sổ'] : [];
              const autoList = Array.isArray(GObj && GObj['Tóm tắt nhập thẳng']) ? GObj['Tóm tắt nhập thẳng'] : [];
              const smeltVal = clampInt(GObj && GObj['Quỹ tặng'] && GObj['Quỹ tặng']['Điểm dung luyện'], 0, 99, 0);

              const curPLedger = (GObj && GObj['Thần thông']) || {};
              const curBLvLedger = clampInt(curPLedger['Cấp bậc huyết mạch'], 1, 6, 1);
              const curBEssLedger = clampInt(curPLedger['Nguyên túy huyết mạch'], 0, 999, 0);
              const pendBreakLedger = hasPendingBloodBreakthrough(rawArr);
              const isEssLockedRow = (it, q = 1) => {
                const need = bonusBloodEssenceOf(it) * q;
                if (!(need > 0)) return false;
                return curBLvLedger >= 6 ? pendBreakLedger : curBEssLedger < need;
              };

              let whiteCnt = 0, whitePts = 0, wyCnt = 0, wyPts = 0, directCnt = 0;
              let simAvailEss = curBEssLedger;
              for (const { r } of indexedPend) {
                const qty = Math.max(1, Math.round(Number(r['Số lượng']) || 1));
                if (isRecyclablePending(r)) {
                  const need = bonusBloodEssenceOf(r) * qty;
                  const essOk = !(need > 0) || (curBLvLedger >= 6 ? !pendBreakLedger : simAvailEss >= need);
                  if (essOk && (r['Phẩm cấp'] === 'Trắng' || r['Phẩm cấp'] === 'Vàng')) {
                    if (need > 0 && curBLvLedger < 6) simAvailEss -= need;
                    const pts = (SMELT_POINTS[r['Phẩm cấp']] || 0) * qty;
                    if (r['Phẩm cấp'] === 'Trắng') { whiteCnt += qty; whitePts += pts; }
                    wyCnt += qty;
                    wyPts += pts;
                  }
                }
                if (canDirectBagPending(r, curStatObj)) {
                  directCnt += qty;
                }
              }
              const wyTotalWithCur = smeltVal + wyPts;
              const wyDraws = Math.floor(wyTotalWithCur / 100);

              return `<section class="jp-sec" data-part="ledger">
                <div class="lsy-ledger-hd">
                  <h5 class="jp-st">Chờ nhập sổ & Dung luyện<em>${revList.length} món chờ nhận · Linh túy ${smeltVal}/100${autoList.length ? ` · Tầng này đã nhập thẳng ${autoList.length} món` : ''}</em></h5>
                  ${revList.length ? `<div class="lsy-ledger-tools">
                    ${whiteCnt > 0 ? `<button type="button" class="lsy-batch-btn" data-smelt-tier="Trắng" ${curLock || isFrozen ? 'disabled' : ''}>Dung luyện nhanh bậc Trắng (${whiteCnt} món·+${whitePts} túy)</button>` : ''}
                    ${wyCnt > whiteCnt || (wyCnt > 0 && whiteCnt === 0) ? `<button type="button" class="lsy-batch-btn" data-smelt-tier="Vàng" ${curLock || isFrozen ? 'disabled' : ''}>Dung luyện nhanh Trắng·Vàng (${wyCnt} món·${wyDraws > 0 ? `Đổi ngay +${wyDraws} lượt` : `+${wyPts} túy`})</button>` : ''}
                    ${directCnt > 0 ? `<button type="button" class="lsy-batch-btn bag" data-direct-bag="1" ${curLock || isFrozen ? 'disabled' : ''} title="Cất thẳng vật tư Hành trang / Ví tiền / Khí vận không muốn dung luyện vào túi đồ, khỏi chờ AI viết từng món vào chính văn">Vật tư thường nhập thẳng túi (${directCnt} món)</button>` : ''}
                  </div>` : ''}
                </div>
                ${autoList.length ? `<p class="jp-none" style="margin-bottom:8px;color:var(--ok)">Đã nhập thẳng vào túi có hiệu lực (chính văn lượt tới tóm tắt gọn): ${esc(autoList.slice(-12).join(', '))}${autoList.length > 12 ? ` cùng ${autoList.length} món` : ''}</p>` : ''}
                ${revList.length ? `<div class="jp-lg">${revList.map(({ r, origIdx }, idx) => {
                  const qty = Math.max(1, Math.round(Number(r['Số lượng']) || 1));
                  const qtyTxt = qty > 1 ? ` ×${qty}` : '';
                  const essLocked = isRecyclablePending(r) && isEssLockedRow(r, qty);
                  const canSmelt = isRecyclablePending(r) && !essLocked;
                  const pts = canSmelt ? (SMELT_POINTS[r['Phẩm cấp']] || 0) * qty : 0;
                  const smeltBtnTxt = pts >= 100 && pts % 100 === 0 ? `Dung luyện +${pts / 100} lượt` : `Dung luyện +${pts} linh túy`;
                  return `<article class="jp-rw ${idx < freshCount ? 'new' : ''}"${r['Phẩm cấp'] ? ` data-tier="${esc(r['Phẩm cấp'])}"` : ''}>
                    <div class="jp-rw-h">${r['Phẩm cấp'] ? `<span class="jp-rw-t">${esc(r['Phẩm cấp'])}</span>` : ''}<b>${esc(r['Tên gọi'])}${esc(qtyTxt)}</b></div>
                    ${r['Giải thích'] ? `<p>${esc(r['Giải thích'])}</p>` : ''}
                    <div class="jp-rw-f">
                      <span class="to">${esc(r['Điểm rơi'] || 'Khác')}</span>
                      <span>${esc(r['Nguồn gốc'] || '')}${r['Ngày tháng'] ? ' · ' + esc(shared.short(r['Ngày tháng'])) : ''}</span>
                      ${canSmelt
                        ? `<button type="button" class="lsy-smelt-btn" style="margin-left:auto" data-smelt-idx="${origIdx}" data-smelt-name="${esc(r['Tên gọi'])}" ${curLock || isFrozen ? 'disabled' : ''}>${esc(smeltBtnTxt)}</button>`
                        : `<span class="lsy-no-smelt">${essLocked ? 'Nguyên túy đã phá bậc·Không thể dung luyện' : 'Đột phá/Hình phạt·Không thể dung luyện'}</span>`}
                    </div>
                  </article>`;
                }).join('')}</div>` : '<p class="jp-none">Không có vật phẩm nào chờ nhập sổ.</p>'}
                ${log.length ? `<ol class="jp-log">${log.slice(0, 8).map((x) => `<li><b>${esc(x['Tên gọi'])}</b><span>→ ${esc(x['Điểm rơi'])}</span><time>${esc(shared.short(x['Ngày tháng']))}</time></li>`).join('')}</ol>` : ''}
              </section>`;
            };

            const bloodStage0 = getBloodStageObj(clampInt(p0['Cấp bậc huyết mạch'], 1, 6, 1));
            const bloodEvoHtml0 = buildBloodEvoHtml(p0, G0, lock, backlash0);
            const backlashHtml0 = buildBacklashBannerHtml(p0);
            const passiveHtml0 = buildPassiveStatusHtml(p0, G0['Khi man']);
            const conquestHtml0 = buildConquestBoxHtml(gift0, stat, lock, backlash0, domOn0);
            const tasksList0 = Array.isArray(G0['Nhiệm vụ']) ? G0['Nhiệm vụ'] : [];
            const pendCnt0 = (Array.isArray(G0['Chờ nhập sổ']) ? G0['Chờ nhập sổ'] : []).filter((r) => r && r['Trạng thái'] === 'Chờ nhập sổ').length;

            // Từng thẻ danh lục Long Văn (nơi gọi try/catch từng thẻ: một dòng dữ liệu lỗi chỉ hạ cấp thẻ đó, không làm mất cả trang)
            const renderGirlCard = (g, domOn = domOn0) => {
              const pct = clampInt(g['Tiến độ'] ?? g['Tiến độ Long Văn'], 0, 100, 0);
              const isFull = pct >= 100;
              const cnt = clampInt(g['Số lần giao hợp'], 1, 9999, 1);
              const npcInfo = inspectNpcPower(g['Họ tên'], curStat);
              const cleanMind = stripOuterQuotes(g['Trạng thái thân tâm']);
              const mindTxt = cleanMind || calcDefaultMindState(pct, domOn);
              const msHtml = `<span class="lsy-ms-step on">Sơ Ấn◆</span><span class="lsy-ms-step ${pct >= 50 ? 'on' : ''}">Nửa Thành◆</span><span class="lsy-ms-step ${isFull ? 'on' : ''}">Viên Mãn◆</span>`;
              return `<article class="lsy-girl ${isFull ? 'full' : ''}" data-girl-pct="${pct}" data-girl-has-mind="${cleanMind ? '1' : '0'}" data-girl-full="${isFull ? '1' : '0'}" data-girl-present="${npcInfo.present ? '1' : '0'}">
                <div class="lsy-girl-aside">
                  ${renderHeroineAvatarHtml(g['Họ tên'], pct, curStat, hostWin, esc)}
                  ${npcInfo.present ? '<span class="lsy-present-tag">Tại trường</span>' : ''}
                  ${npcInfo.badge ? `<span class="lsy-realm-tag">${esc(npcInfo.badge)}</span>` : ''}
                </div>
                <div class="lsy-girl-main">
                  <header class="lsy-girl-top">
                    <div class="lsy-girl-who">
                      <b>${esc(g['Họ tên'])}</b>
                      <span class="lsy-stage-pill" data-girl-stage>${esc(calcMarkStage(pct, domOn))}</span>
                      <span class="lsy-ms-pill">${msHtml}</span>
                    </div>
                    <span class="lsy-girl-pct">${pct}%</span>
                  </header>
                  <div class="lsy-lush-track lsy-mark-track"><i class="lsy-lush-fill ${pct > 0 ? 'has-tip' : ''}" style="width:${pct}%"></i></div>
                  <dl class="lsy-girl-meta">
                    <div class="lsy-meta-row sculpt">
                      <dt>Biến đổi cơ thể</dt>
                      <dd class="lsy-vn-chips"><span class="lsy-vn-chip"><em>${esc(calcBodySculpt(g['Tầng tố thể'] ?? g['Số tầng tố thể']))}</em></span><span class="lsy-vn-chip">Giao hợp ${cnt} lần</span>${(g['Bộ phận khai phá'] || g['Bộ phận khai phát'] || g['Vị trí khai phát']) ? `<span class="lsy-vn-chip soft">${esc(g['Bộ phận khai phá'] || g['Bộ phận khai phát'] || g['Vị trí khai phát'])}</span>` : ''}</dd>
                    </div>
                    ${(g['Thật lục bản nguyên'] || g['Thực lục bản nguyên']) ? `<div class="lsy-meta-row gain-row"><dt>Lợi ích song tu</dt><dd class="gain">${esc(g['Thật lục bản nguyên'] || g['Thực lục bản nguyên'])}</dd></div>` : ''}
                    <div class="lsy-meta-voice">
                      <dt>Trạng thái hiện tại</dt>
                      <dd data-girl-mind>${esc(mindTxt)}</dd>
                    </div>
                  </dl>
                </div>
              </article>`;
            };

            const root = hostFrag(`<div class="jp" data-sys="dragon-lust" data-body-kind="${bodyKind0}" data-dom-mode="${domOn0 ? 'dom' : 'lure'}" data-motion="${hostMotionOf(kit)}" data-lsy-view="${uiViewTab}" data-wheel-open="${uiMobileWheelOpen ? '1' : '0'}">
              ${shared.lockBanner(lock)}

              <nav class="lsy-view-bar" aria-label="Chuyển nhanh bảng">

                <div class="lsy-view-tabs">
                  <button type="button" class="lsy-vtab ${uiViewTab === 'all' ? 'on' : ''}" data-lsy-view="all">Hiện tất cả</button>
                  <button type="button" class="lsy-vtab ${uiViewTab === 'altar' ? 'on' : ''}" data-lsy-view="altar">Huyết mạch &amp; Quỹ tặng</button>
                  <button type="button" class="lsy-vtab ${uiViewTab === 'roster' ? 'on' : ''}" data-lsy-view="roster">Danh lục Long Văn<em>${roster0.length}</em></button>
                  <button type="button" class="lsy-vtab ${uiViewTab === 'ledger' ? 'on' : ''}" data-lsy-view="ledger">Chờ nhập sổ &amp; Dung luyện<em data-vtab-pend>${pendCnt0}</em></button>
                </div>
                <button type="button" class="lsy-dom-toggle ${domOn0 ? 'is-dom' : 'is-lure'}" data-toggle-dominance aria-pressed="${String(domOn0)}" ${lock ? 'disabled' : ''} title="Nhấn để chuyển đổi hiệu quả Long Văn khi đạt 100%: Bật để kích hoạt Chi phối thức hải quy thuận hoàn toàn như nguyên tác; Tắt để giữ nguyên nhân cách độc lập và sự kiêu hãnh của nữ nhân vật, chuyển hóa thành sức hút sinh lý cực mạnh và trầm luân bản năng (vẫn giữ Khế ước tuyệt đối và trọng lễ 100%)">
                  <i class="dot"></i>
                  <span data-dom-txt>${domOn0 ? 'Long Văn 100%: Bật · Chi phối thức hải' : 'Long Văn 100%: Tắt · Dục cốt trầm luân (Giữ nhân cách)'}</span>
                </button>
              </nav>

              <!-- ══ Nửa trên: Bàn Thiên Phú Thất Tinh bên trái + Song Tào & Đài rút Quỹ Tặng Huyết Mạch bên phải ══ -->
              <section class="lsy-altar" data-altar>
                <div class="lsy-wheel-col">
                  <button type="button" class="lsy-wheel-fold-btn" data-toggle-wheel>
                    <span>Thất Tinh Thức Hải · ${esc(selNode0.short)}</span>
                    <span data-wheel-fold-txt>${uiMobileWheelOpen ? 'Thu gọn tinh bàn ▴' : 'Mở rộng tinh bàn ▾'}</span>
                  </button>
                  <div class="lsy-wheel-wrap">
                    <svg class="lsy-wheel-svg" viewBox="-136 -118 272 236" aria-label="Tinh bàn Thất Tinh Thức Hải Long Thần Dâm">
                      <defs>
                        <radialGradient id="lsy-nebula-rg">
                          <stop offset="0%" stop-color="#FBF0D4" stop-opacity=".28"/>
                          <stop offset="42%" stop-color="#E5C687" stop-opacity=".12"/>
                          <stop offset="76%" stop-color="#B8A4E0" stop-opacity=".06"/>
                          <stop offset="100%" stop-color="#110D19" stop-opacity="0"/>
                        </radialGradient>
                      </defs>

                      <circle class="lsy-nebula-glow" r="95" fill="url(#lsy-nebula-rg)"/>
                      <circle class="lsy-mote" cx="-70" cy="42" r="1.2" fill="#F2DC9E" style="--dur:13.5s;--del:.2s"/>
                      <circle class="lsy-mote" cx="66" cy="48" r="1.2" fill="#E4A8BC" style="--dur:15.2s;--del:2.4s"/>
                      <circle class="lsy-mote" cx="-28" cy="66" r="1.05" fill="#A8C8E6" style="--dur:14.1s;--del:4.8s"/>
                      <circle class="lsy-mote" cx="40" cy="-24" r="1.15" fill="#F2DC9E" style="--dur:12.6s;--del:1.5s"/>
                      <circle class="lsy-mote" cx="-48" cy="-18" r="1.05" fill="#C4B0EA" style="--dur:15.8s;--del:3.6s"/>
                      <circle class="lsy-mote" cx="16" cy="60" r="1.1" fill="#A2DEC6" style="--dur:13.9s;--del:5.9s"/>

                      <g class="lsy-dial-bezel">
                        <circle r="98" fill="none" stroke="#E5C687" stroke-opacity=".14" stroke-width=".85"/>
                        ${ASTRO_TICKS_SVG}
                      </g>

                      <g class="lsy-dial-filigree">${ASTRO_ARCS_SVG}</g>

                      <g class="lsy-silk-orb-a">
                        <ellipse rx="53" ry="24" transform="rotate(-28)" fill="none" stroke="#EED496" stroke-opacity=".18" stroke-width=".9"/>
                      </g>
                      <g class="lsy-silk-orb-b">
                        <ellipse rx="53" ry="24" transform="rotate(28)" fill="none" stroke="#B6CBE8" stroke-opacity=".16" stroke-width=".9"/>
                      </g>

                      <polyline class="lsy-silk-web" points="${HEPTAGON_PTS}" fill="none" stroke="#E5C687" stroke-opacity=".18" stroke-width=".95"/>
                      <polyline class="lsy-silk-web" points="${HEPTAGRAM_PTS}" fill="none" stroke="#C6B4E8" stroke-opacity=".14" stroke-width=".85"/>

                      <g class="lsy-core-eye">
                        <path d="M-24 0 Q0 -14.5 24 0 Q0 14.5 -24 0 Z" fill="rgba(13,10,22,.92)" stroke="#ECCE8B" stroke-opacity=".62" stroke-width="1.15"/>
                        <circle class="lsy-iris-ring" r="10" fill="rgba(235,202,138,.11)" stroke="#DDA0B6" stroke-opacity=".38" stroke-dasharray="4 3" stroke-width=".95"/>
                        <ellipse class="lsy-dragon-slit" rx="2.5" ry="9.2" fill="#F8E7BA"/>
                      </g>

                      <g data-star-ripples></g>

                      ${STAR_NODES.map((s, idx) => {
                        const sel = s.idx === selNode0.idx;
                        const irisCls = s.idx >= 5 ? 'iris' : '';
                        return `<g>
                          <g class="lsy-snode lit ${irisCls} ${sel ? 'sel' : ''}" data-pick-star="${s.idx}" style="--st-del:${(idx * 0.95).toFixed(2)}s" transform="translate(${s.x} ${s.y})">
                            <circle class="hit" r="16"/>
                            <circle class="halo" r="8.8"/>
                            <circle class="ring" r="10.6"/>
                            <rect class="core" x="-4.1" y="-4.1" width="8.2" height="8.2"/>
                          </g>
                          <text class="lsy-star-lbl ${sel ? 'sel' : ''}" data-star-lbl="${s.idx}" x="${s.lx}" y="${s.ly}" text-anchor="middle">${esc(s.short)}</text>
                        </g>`;
                      }).join('')}
                    </svg>
                  </div>

                  <div class="lsy-star-cap" data-star-cap aria-live="polite">
                    <div class="lsy-star-cap-hd">
                      <b data-star-cap-name>${esc(selNode0.name)}</b>
                      <span class="lsy-star-steps">
                        <button type="button" class="lsy-star-step" data-step-star="-1" aria-label="Chuyển sao trước" title="Sao trước (hỗ trợ phím mũi tên trái/phải)">‹</button>
                        <button type="button" class="lsy-star-step" data-step-star="1" aria-label="Chuyển sao sau" title="Sao sau (hỗ trợ phím mũi tên trái/phải)">›</button>
                      </span>
                    </div>
                    <span data-star-cap-desc>${esc(getStarNodeDesc(selNode0, domOn0))}</span>
                  </div>
                </div>

                <!-- Bên phải: Tổng quan huyết mạch + Song Nghi (Long Châu phản bổ × Nghi thức Cung Văn Dục Hỏa) + Trọng lễ thần phục 4 chọn 1 + Hộp Thánh Khoán chiết quang -->
                <div class="lsy-cmd-col">
                  <div class="lsy-eyebrow">Tinh Vi Bí Khuê · Thánh Khế Bản Nguyên Sơ Đại Long Thần</div>
                  <div class="lsy-title-bar">
                    <div class="lsy-title-main">
                      <h3>Long Thần Dâm</h3>
                      <span class="lsy-tier-pill" data-tier-pill>${esc(bloodStage0.key)} · ${esc(tierName0)} · Bậc ${bloodStage0.lv} ${esc(bloodStage0.src)} (${esc(bloodStage0.rank)})${esc(gCopy0.tierSuffix)}</span>
                    </div>
                    <span class="lsy-tally-txt">Nguyên túy bậc này <b data-tally-purity>${purity0}%</b> · Song tu <b data-tally-dual>${dualCnt0}</b> lần · Tổng đã rút <b data-tally-draws>${totalDraws0}</b> lượt</span>
                  </div>

                  <div data-blood-evo-wrap>${bloodEvoHtml0}</div>

                  <div class="lsy-gauges">
                    <div class="lsy-gauge-box">
                      <span class="lsy-meter-crest ess">${renderEssenceCrestSvg()}</span>
                      <div class="lsy-meter-body">
                        <div class="lsy-slot-top">
                          <b>Phản bổ song tu</b>
                          <em class="lsy-slot-val"><span data-essence-num data-v="${essence0}">${essence0}</span><small>%</small></em>
                        </div>
                        <div class="lsy-lush-track"><i class="lsy-lush-fill ${essence0 > 0 ? 'has-tip' : ''}" data-essence-fill style="width:${essence0}%"></i></div>
                        <div class="lsy-gauge-note" data-essence-note>${esc(gCopy0.essenceNote)}</div>
                      </div>
                    </div>

                    <div class="lsy-gauge-box" data-lust-box data-lust-mode="${lustMode0}">
                      <span class="lsy-meter-crest lust">${renderLustPulseCrestSvg()}</span>
                      <div class="lsy-meter-body">
                        <div class="lsy-slot-top">
                          <b data-lust-title>Dục hỏa huyết mạch · ${esc(heatLabel0)}</b>
                          <em class="lsy-slot-val"><span data-heat-num data-v="${heat0}">${heat0}</span><small>%</small></em>
                        </div>
                        <div class="lsy-lush-track"><i class="lsy-lush-fill lust ${heat0 > 0 ? 'has-tip' : ''}" data-lust-fill style="width:${heat0}%"></i></div>
                        <div class="lsy-gauge-note" data-lust-note>${esc(lustNote0)}</div>
                      </div>
                    </div>
                  </div>

                  <div data-backlash-wrap ${backlashHtml0 ? '' : 'hidden'}>${backlashHtml0}</div>

                  <div data-conquest-wrap ${conquestHtml0 ? '' : 'hidden'}>${conquestHtml0}</div>

                  <div class="lsy-gift-box" data-gift-box>${buildGiftBoxHtml(gift0, G0, lock, backlash0)}</div>

                  <div class="lsy-crystals" data-crystals-wrap ${passiveHtml0 ? '' : 'hidden'}>${passiveHtml0}</div>
                </div>
              </section>

              <!-- ══ Nửa dưới: Danh lục Long Văn (Cột trái Chân dung & Cảnh giới ｜ Cột phải Chi tiết cấu trúc) ══ -->
              <section class="jp-sec" data-sec-roster>
                <div class="lsy-roster-hd">
                  <h5 class="jp-st">Danh lục Long Văn<em data-roster-em>${esc(gCopy0.rosterSub)} · Đã thu nạp ${roster0.length} người · ${domOn0 ? 'Hoàn toàn thần phục' : 'Bản nguyên viên mãn'} ${fullCount0} người</em></h5>
                  ${roster0.length >= 2 ? `<div class="lsy-roster-bar" role="group" aria-label="Lọc danh lục">
                    <button type="button" class="lsy-rflt ${uiRosterFilter === 'all' ? 'on' : ''}" data-roster-flt="all">Tất cả</button>
                    <button type="button" class="lsy-rflt ${uiRosterFilter === 'present' ? 'on' : ''}" data-roster-flt="present">Đang có mặt</button>
                    <button type="button" class="lsy-rflt ${uiRosterFilter === 'growing' ? 'on' : ''}" data-roster-flt="growing">Chưa đủ 100%</button>
                    <button type="button" class="lsy-rflt ${uiRosterFilter === 'full' ? 'on' : ''}" data-roster-flt="full">${domOn0 ? 'Hoàn toàn thần phục' : 'Bản nguyên viên mãn'}</button>
                  </div>` : ''}
                </div>
                ${roster0.length ? `<div class="lsy-roster" data-roster-grid>
                  ${roster0.map((g) => {
                    try {
                      return renderGirlCard(g);
                    } catch (e) {
                      const who = String(g['Họ tên'] || 'Nhân vật chưa rõ');
                      console.error(`[Long Thần Dâm] Lỗi hiển thị thẻ danh lục: ${who}`, e);
                      return `<article class="lsy-girl" data-girl-err="1">
                        <div class="lsy-girl-main">
                          <header class="lsy-girl-top"><div class="lsy-girl-who"><b>${esc(who)}</b></div></header>
                          <p class="jp-none">Đọc dữ liệu nhân vật thất bại, xem chi tiết trong bảng điều khiển trình duyệt.</p>
                        </div>
                      </article>`;
                    }
                  }).join('')}
                </div>` : `<p class="jp-none">${esc(gCopy0.emptyRoster)}</p>`}
              </section>

              <div data-tasks-wrap ${tasksList0.length ? '' : 'hidden'}>${tasksList0.length ? shared.tasks(G0, stat) : ''}</div>
              <div data-ledger-wrap>${buildCustomLedgerHtml(G0, stat, lock, backlash0, 0)}</div>
              ${shared.caveat('Quỹ tặng huyết mạch rút trên bảng có thể dung luyện lấy lượt rút ngay phía trên hoặc trong mục Chờ nhập sổ, hoặc đưa thẳng vật tư thường vào Hành trang; phần thưởng cốt lõi giữ lại sẽ có hiệu lực ở lượt chính văn tiếp theo; nếu tạo lại phản hồi ở tầng này, thao tác tại tầng này cũng sẽ hoàn tác đồng bộ.')}
            </div>`);

            const bindAvatarFallbacks = (scopeEl) => {
              scopeEl.querySelectorAll('img.lsy-av-img').forEach((imgEl) => {
                imgEl.addEventListener('error', () => {
                  const wrap = imgEl.closest ? imgEl.closest('.lsy-girl-av') : null;
                  if (wrap && wrap.classList) wrap.classList.add('av-err');
                  else imgEl.style.display = 'none';
                }, { once: true });
              });
            };
            bindAvatarFallbacks(root);

            const altar = root.querySelector('[data-altar]');
            const rippleLayer = root.querySelector('[data-star-ripples]');
            const starCapEl = root.querySelector('[data-star-cap]');
            const bloodEvoWrap = root.querySelector('[data-blood-evo-wrap]');
            const backlashWrap = root.querySelector('[data-backlash-wrap]');
            const conquestWrap = root.querySelector('[data-conquest-wrap]');
            const giftBoxEl = root.querySelector('[data-gift-box]');
            const crystalsWrap = root.querySelector('[data-crystals-wrap]');
            const ledgerWrap = root.querySelector('[data-ledger-wrap]');

            const fireCenterWave = (x = 0, y = 0, color = '#F6DDA0') => {
              if (!rippleLayer || root.dataset.motion !== 'full') return;
              const doc = getHostDoc();
              if (!doc || typeof doc.createElementNS !== 'function') return;
              if (altar) {
                altar.classList.remove('is-pulsing');
                void altar.offsetWidth;
                altar.classList.add('is-pulsing');
                hostTimer(() => altar.classList.remove('is-pulsing'), 620);
              }
              const gWrap = doc.createElementNS('http://www.w3.org/2000/svg', 'g');
              gWrap.setAttribute('transform', `translate(${x} ${y})`);
              const ring = doc.createElementNS('http://www.w3.org/2000/svg', 'circle');
              ring.setAttribute('r', '12');
              ring.setAttribute('fill', 'none');
              ring.setAttribute('stroke-width', '1.5');
              ring.setAttribute('stroke', color);
              ring.setAttribute('class', 'lsy-ripple-ring');
              gWrap.appendChild(ring);
              rippleLayer.appendChild(gWrap);
              hostTimer(() => gWrap.remove(), 860);
            };

            const selectStarIdx = (targetIdx) => {
              const nextIdx = ((targetIdx - 1 + 7) % 7) + 1;
              const st = STAR_NODES.find((x) => x.idx === nextIdx) || STAR_NODES[0];
              const changed = uiSelectedStar !== nextIdx;
              uiSelectedStar = nextIdx;
              root.querySelectorAll('[data-pick-star]').forEach((nd) => {
                nd.classList.toggle('sel', Number(nd.getAttribute('data-pick-star')) === uiSelectedStar);
              });
              root.querySelectorAll('[data-star-lbl]').forEach((lb) => {
                lb.classList.toggle('sel', Number(lb.getAttribute('data-star-lbl')) === uiSelectedStar);
              });
              if (starCapEl) {
                const curDomNow = Boolean(curStat && curStat['Bàn tay vàng'] && curStat['Bàn tay vàng']['Thần thông'] && curStat['Bàn tay vàng']['Thần thông']['Chi phối thức hải']);
                const nmEl = starCapEl.querySelector('[data-star-cap-name]');
                const dsEl = starCapEl.querySelector('[data-star-cap-desc]');
                if (nmEl) nmEl.textContent = st.name;
                if (dsEl) dsEl.textContent = getStarNodeDesc(st, curDomNow);
                const foldTitleEl = root.querySelector('[data-toggle-wheel] span:first-child');
                if (foldTitleEl) foldTitleEl.textContent = `Thất Tinh Thức Hải · ${st.short}`;
              }
              if (changed) {
                fireCenterWave(st.x, st.y, nextIdx >= 5 ? '#AFCBEB' : '#F6DDA0');
              }
            };

            root.querySelectorAll('[data-pick-star]').forEach((node) => {
              node.addEventListener('click', () => {
                selectStarIdx(clampInt(node.getAttribute('data-pick-star'), 1, 7, 1));
              });
            });
            root.querySelectorAll('[data-step-star]').forEach((btn) => {
              btn.addEventListener('click', () => {
                const step = Number(btn.getAttribute('data-step-star')) || 1;
                selectStarIdx(uiSelectedStar + step);
              });
              btn.addEventListener('keydown', (ev) => {
                if (ev.key === 'ArrowLeft') { ev.preventDefault(); selectStarIdx(uiSelectedStar - 1); }
                else if (ev.key === 'ArrowRight') { ev.preventDefault(); selectStarIdx(uiSelectedStar + 1); }
              });
            });

            const applyRosterFilter = () => {
              root.querySelectorAll('[data-roster-flt]').forEach((b) => {
                b.classList.toggle('on', b.dataset.rosterFlt === uiRosterFilter);
              });
              root.querySelectorAll('.lsy-roster .lsy-girl').forEach((card) => {
                let show = true;
                if (uiRosterFilter === 'present') show = card.dataset.girlPresent === '1';
                else if (uiRosterFilter === 'full') show = card.dataset.girlFull === '1';
                else if (uiRosterFilter === 'growing') show = card.dataset.girlFull !== '1';
                card.style.display = show ? '' : 'none';
              });
            };
            applyRosterFilter();

            root.querySelectorAll('[data-lsy-view]').forEach((btn) => {
              btn.addEventListener('click', () => {
                uiViewTab = btn.dataset.lsyView || 'all';
                root.dataset.lsyView = uiViewTab;
                root.querySelectorAll('[data-lsy-view]').forEach((x) => {
                  x.classList.toggle('on', x.dataset.lsyView === uiViewTab);
                });
              });
            });

            const wheelFoldBtn = root.querySelector('[data-toggle-wheel]');
            if (wheelFoldBtn) {
              wheelFoldBtn.addEventListener('click', () => {
                uiMobileWheelOpen = !uiMobileWheelOpen;
                root.dataset.wheelOpen = uiMobileWheelOpen ? '1' : '0';
                const txtEl = wheelFoldBtn.querySelector('[data-wheel-fold-txt]');
                if (txtEl) txtEl.textContent = uiMobileWheelOpen ? 'Thu gọn tinh bàn ▴' : 'Mở rộng tinh bàn ▾';
              });
            }

            root.querySelectorAll('[data-roster-flt]').forEach((btn) => {
              btn.addEventListener('click', () => {
                uiRosterFilter = btn.dataset.rosterFlt || 'all';
                applyRosterFilter();
              });
            });

            const domToggleBtn = root.querySelector('[data-toggle-dominance]');
            if (domToggleBtn) {
              domToggleBtn.addEventListener('click', (ev) => runAct('Đổi chế độ chi phối', {}, ev, '#E59AB4'));
            }

            let busy = false;

            const bindInteractiveBoxes = () => {
              if (bloodEvoWrap) {
                const evoBtn = bloodEvoWrap.querySelector('button[data-evolve-blood]:not([disabled])');
                if (evoBtn) {
                  evoBtn.addEventListener('click', (ev) => runAct('Phản tổ huyết mạch', {}, ev, '#FFE484'));
                }
              }
              if (giftBoxEl) {
                giftBoxEl.querySelectorAll('[data-pref-mode]').forEach((btn) => {
                  btn.addEventListener('click', (ev) => runAct('Đổi thiên hướng', { 'Thiên hướng': btn.dataset.prefMode }, ev, '#F6DDA0'));
                });
                giftBoxEl.querySelectorAll('[data-draw-n]').forEach((btn) => {
                  btn.addEventListener('click', (ev) => runAct('Rút quỹ tặng', { n: Number(btn.dataset.drawN) || 1 }, ev, '#FFE484'));
                });
                giftBoxEl.querySelectorAll('[data-smelt-stage-name]').forEach((btn) => {
                  btn.addEventListener('click', (ev) => runAct('Dung luyện chờ nhập sổ', { 'Tên gọi': btn.dataset.smeltStageName }, ev, '#8CE8C4'));
                });
                const oddsDet = giftBoxEl.querySelector('details[data-fold="odds"]');
                if (oddsDet) oddsDet.addEventListener('toggle', () => { uiOddsOpen = oddsDet.open; });
                const codexDet = giftBoxEl.querySelector('details[data-fold="codex"]');
                if (codexDet) codexDet.addEventListener('toggle', () => { uiCodexOpen = codexDet.open; });
              }
              if (conquestWrap) {
                const refreshCqView = () => {
                  const Gn = (curStat && curStat['Bàn tay vàng']) || {};
                  const giftn = Gn['Quỹ tặng'] || {};
                  const backlash = Boolean(Gn['Thần thông'] && Gn['Thần thông']['Đang phản phệ']);
                  const domNow = Boolean(Gn['Thần thông'] && Gn['Thần thông']['Chi phối thức hải']);
                  conquestWrap.innerHTML = buildConquestBoxHtml(giftn, curStat, disabledReason(kit), backlash, domNow);
                  bindConquestEvents();
                };
                const bindConquestEvents = () => {
                  conquestWrap.querySelectorAll('[data-cq-girl]').forEach((btn) => {
                    btn.addEventListener('click', () => {
                      uiConquestGirl = btn.dataset.cqGirl || '';
                      refreshCqView();
                    });
                  });
                  conquestWrap.querySelectorAll('[data-cq-opt]').forEach((btn) => {
                    btn.addEventListener('click', () => {
                      uiConquestOpt = btn.dataset.cqOpt || 'Thăng hoa Hồn hoàn';
                      refreshCqView();
                    });
                  });
                  conquestWrap.querySelectorAll('[data-cq-soul]').forEach((btn) => {
                    btn.addEventListener('click', () => {
                      uiConquestSoul = btn.dataset.cqSoul || '';
                      refreshCqView();
                    });
                  });
                  conquestWrap.querySelectorAll('[data-cq-bone]').forEach((btn) => {
                    btn.addEventListener('click', () => {
                      uiConquestBone = btn.dataset.cqBone || '';
                      refreshCqView();
                    });
                  });
                  const claimBtn = conquestWrap.querySelector('[data-claim-conquest]');
                  if (claimBtn) {
                    claimBtn.addEventListener('click', (ev) => runAct('Nhận lễ thần phục', {
                      'Họ tên': claimBtn.dataset.claimConquest,
                      'Tùy chọn': uiConquestOpt,
                      'Võ Hồn mục tiêu': uiConquestSoul,
                      'Vị trí mục tiêu': uiConquestBone,
                    }, ev, '#FFE45C'));
                  }
                };
                bindConquestEvents();
              }
              if (ledgerWrap) {
                ledgerWrap.querySelectorAll('[data-smelt-idx]').forEach((btn) => {
                  btn.addEventListener('click', (ev) => runAct('Dung luyện chờ nhập sổ', {
                    index: Number(btn.dataset.smeltIdx),
                    'Tên gọi': btn.dataset.smeltName || '',
                  }, ev, '#8CE8C4'));
                });
                ledgerWrap.querySelectorAll('[data-smelt-tier]').forEach((btn) => {
                  btn.addEventListener('click', (ev) => runAct('Dung luyện chờ nhập sổ', {
                    maxTier: btn.dataset.smeltTier,
                  }, ev, '#8CE8C4'));
                });
                const directBagBtn = ledgerWrap.querySelector('[data-direct-bag]');
                if (directBagBtn) {
                  directBagBtn.addEventListener('click', (ev) => runAct('Nhập thẳng vật tư', {}, ev, '#F6DDA0'));
                }
              }
            };

            const syncPanelInPlace = (nextStat, freshCount = 0) => {
              if (!nextStat || typeof nextStat !== 'object') return;
              curStat = nextStat;
              const Gn = nextStat['Bàn tay vàng'] || {};
              const pn = Gn['Thần thông'] || {};
              const giftn = Gn['Quỹ tặng'] || {};
              const lvn = heroEffectiveLv(nextStat);
              const purity = heroDragonBloodPurity(nextStat);
              const bodyKind = detectHeroBodyKind(nextStat);
              const gCopy = getGenderCopy(bodyKind);
              const tierName = calcBloodTierName(lvn);
              const domOn = Boolean(pn['Chi phối thức hải']);
              const heat = clampInt(pn['Chỉ số dục hỏa'], 0, 100, 24);
              const backlash = Boolean(pn['Đang phản phệ']);
              const heatLabel = calcHeatState(heat, backlash);
              const lustMode = calcLustBoxMode(heat, backlash);
              const lustNote = buildLustNote(heat, backlash, bodyKind, pn, (nextStat && nextStat['Thời không'] && nextStat['Thời không']['Ngày giới ngoại']) || '');
              const essence = clampInt(pn['Dương nguyên song tu'], 0, 100, 0);
              const dualCnt = Number(pn['Số lần song tu']) || 0;
              const totalDraws = Number(giftn['Tổng đã rút']) || 0;
              const curLock = disabledReason(kit);

              root.dataset.bodyKind = bodyKind;
              root.dataset.domMode = domOn ? 'dom' : 'lure';

              const domBtnEl = root.querySelector('[data-toggle-dominance]');
              if (domBtnEl) {
                domBtnEl.classList.toggle('is-dom', domOn);
                domBtnEl.classList.toggle('is-lure', !domOn);
                domBtnEl.setAttribute('aria-pressed', String(domOn));
                const domTxtEl = domBtnEl.querySelector('[data-dom-txt]');
                if (domTxtEl) domTxtEl.textContent = domOn ? 'Long Văn 100%: Bật · Chi phối thức hải' : 'Long Văn 100%: Tắt · Dục cốt trầm luân (Giữ nhân cách)';
              }
              if (starCapEl) {
                const curSt = STAR_NODES.find((x) => x.idx === uiSelectedStar) || STAR_NODES[0];
                const nmEl = starCapEl.querySelector('[data-star-cap-name]');
                const dsEl = starCapEl.querySelector('[data-star-cap-desc]');
                if (nmEl) nmEl.textContent = curSt.name;
                if (dsEl) dsEl.textContent = getStarNodeDesc(curSt, domOn);
              }
              const rosterArrNow = (Array.isArray(Gn['Mệnh phổ']) ? Gn['Mệnh phổ'] : []).filter((r) => r && typeof r === 'object');
              const fullCntNow = rosterArrNow.filter((r) => Number(r['Tiến độ']) >= 100).length;
              const rosterEmEl = root.querySelector('[data-roster-em]');
              if (rosterEmEl) {
                rosterEmEl.textContent = `${gCopy.rosterSub} · Đã thu nạp ${rosterArrNow.length} người · ${domOn ? 'Hoàn toàn thần phục' : 'Bản nguyên viên mãn'} ${fullCntNow} người`;
              }
              const fltFullBtn = root.querySelector('[data-roster-flt="full"]');
              if (fltFullBtn) fltFullBtn.textContent = domOn ? 'Hoàn toàn thần phục' : 'Bản nguyên viên mãn';
              root.querySelectorAll('.lsy-roster .lsy-girl[data-girl-pct]').forEach((cardEl) => {
                const pctN = clampInt(cardEl.dataset.girlPct, 0, 100, 0);
                const stgEl = cardEl.querySelector('[data-girl-stage]');
                if (stgEl) stgEl.textContent = calcMarkStage(pctN, domOn);
                if (cardEl.dataset.girlHasMind !== '1') {
                  const mdEl = cardEl.querySelector('[data-girl-mind]');
                  if (mdEl) mdEl.textContent = calcDefaultMindState(pctN, domOn);
                }
              });

              const bloodStNow = getBloodStageObj(clampInt(pn['Cấp bậc huyết mạch'], 1, 6, 1));
              const tierEl = root.querySelector('[data-tier-pill]');
              if (tierEl) tierEl.textContent = `${bloodStNow.key} · ${tierName} · Bậc ${bloodStNow.lv} ${bloodStNow.src} (${bloodStNow.rank})${gCopy.tierSuffix}`;
              const purEl = root.querySelector('[data-tally-purity]');
              if (purEl) purEl.textContent = `${purity}%`;
              if (bloodEvoWrap) {
                bloodEvoWrap.innerHTML = buildBloodEvoHtml(pn, Gn, curLock, backlash);
              }
              const dualEl = root.querySelector('[data-tally-dual]');
              if (dualEl) dualEl.textContent = String(dualCnt);
              const drawsEl = root.querySelector('[data-tally-draws]');
              if (drawsEl) drawsEl.textContent = String(totalDraws);

              const essNumEl = root.querySelector('[data-essence-num]');
              if (essNumEl) hostRoll(essNumEl, essence, kit, 420);
              const essFillEl = root.querySelector('[data-essence-fill]');
              if (essFillEl) {
                essFillEl.style.width = `${essence}%`;
                essFillEl.classList.toggle('has-tip', essence > 0);
              }

              const lustBoxEl = root.querySelector('[data-lust-box]');
              if (lustBoxEl) lustBoxEl.dataset.lustMode = lustMode;
              const lustTitleEl = root.querySelector('[data-lust-title]');
              if (lustTitleEl) lustTitleEl.textContent = `Dục hỏa huyết mạch · ${heatLabel}`;
              const heatNumEl = root.querySelector('[data-heat-num]');
              if (heatNumEl) hostRoll(heatNumEl, heat, kit, 420);
              const lustFillEl = root.querySelector('[data-lust-fill]');
              if (lustFillEl) {
                lustFillEl.style.width = `${heat}%`;
                lustFillEl.classList.toggle('has-tip', heat > 0);
              }
              const lustNoteEl = root.querySelector('[data-lust-note]');
              if (lustNoteEl) lustNoteEl.textContent = lustNote;

              if (backlashWrap) {
                const nextBl = buildBacklashBannerHtml(pn);
                backlashWrap.innerHTML = nextBl;
                backlashWrap.hidden = !nextBl;
              }
              if (conquestWrap) {
                const nextCq = buildConquestBoxHtml(giftn, nextStat, curLock, backlash, domOn);
                conquestWrap.innerHTML = nextCq;
                conquestWrap.hidden = !nextCq;
              }
              if (giftBoxEl) {
                giftBoxEl.innerHTML = buildGiftBoxHtml(giftn, Gn, curLock, backlash);
              }

              if (crystalsWrap) {
                const nextPassive = buildPassiveStatusHtml(pn, Gn['Khi man']);
                crystalsWrap.innerHTML = nextPassive;
                crystalsWrap.hidden = !nextPassive;
              }

              if (ledgerWrap) {
                ledgerWrap.innerHTML = buildCustomLedgerHtml(Gn, nextStat, curLock, backlash, freshCount);
              }
              const vtabPendEl = root.querySelector('[data-vtab-pend]');
              if (vtabPendEl) {
                const pendN = (Array.isArray(Gn['Chờ nhập sổ']) ? Gn['Chờ nhập sổ'] : []).filter((r) => r && r['Trạng thái'] === 'Chờ nhập sổ').length;
                vtabPendEl.textContent = String(pendN);
              }
              bindInteractiveBoxes();

              const docRef = getHostDoc();
              const dkBtn = docRef && docRef.querySelector ? docRef.querySelector('#dl-root .jp-dk[data-sys="dragon-lust"]') : null;
              if (dkBtn) {
                const dm = buildDockMeta(nextStat, esc);
                dkBtn.dataset.k = dm.hot ? 'hot' : '';
                dkBtn.setAttribute('title', dm.title);
                const dkTxt = dkBtn.querySelector('[data-lsy-dk-txt]');
                if (dkTxt) dkTxt.innerHTML = dm.labelInner;
              }
            };

            async function runAct(name, payload, ev, waveColor = '#F6DDA0') {
              if (busy) return;
              const btn = ev && ev.currentTarget;
              const bRect = btn && btn.getBoundingClientRect ? btn.getBoundingClientRect() : null;
              busy = true;
              try {
                fireCenterWave(0, 0, waveColor);
                const hw = getHostWin();
                const liveRec = hw && hw.__DL_EXT__ && hw.__DL_EXT__.gfs && typeof hw.__DL_EXT__.gfs.get === 'function'
                  ? hw.__DL_EXT__.gfs.get(INFO.id)
                  : null;
                const execAct = liveRec && typeof liveRec.act === 'function' ? liveRec.act : act;
                const r = await execAct(name, payload, { deferRefresh: true });
                if (!r || !r.ok) {
                  hostToast(root, (r && r.why) || 'Tạm thời không thể thao tác');
                  return;
                }
                if (name === 'Rút quỹ tặng' && Array.isArray(r.out) && r.stat) {
                  const totalAfter = (r.stat['Bàn tay vàng'] && r.stat['Bàn tay vàng']['Quỹ tặng'] && r.stat['Bàn tay vàng']['Quỹ tặng']['Tổng đã rút']) || 0;
                  uiLastDrawBatch = { total: totalAfter, out: r.out.map((x) => ({ ...x, smelted: false })), tally: r.tally || '', best: r.best || 'Trắng', settled: false };
                } else if (name === 'Dung luyện chờ nhập sổ' && uiLastDrawBatch && Array.isArray(r.recycledNames)) {
                  const rmCounts = new Map();
                  for (const nm of r.recycledNames) rmCounts.set(nm, (rmCounts.get(nm) || 0) + 1);
                  for (const item of uiLastDrawBatch.out) {
                    if (!item || item.smelted) continue;
                    const left = rmCounts.get(item['Tên gọi']) || 0;
                    if (left > 0) {
                      item.smelted = true;
                      rmCounts.set(item['Tên gọi'], left - 1);
                    }
                  }
                }
                const freshCnt = Array.isArray(r.out) ? r.out.length : (r['Phần thưởng'] ? 1 : 0);
                if (r.stat) syncPanelInPlace(r.stat, freshCnt);
                if (bRect) {
                  const rect = root.getBoundingClientRect();
                  const isHigh = r.best === 'Thải' || r.best === 'Kim' || (r['Phần thưởng'] && (r['Phần thưởng']['Phẩm cấp'] === 'Thải' || r['Phần thưởng']['Phẩm cấp'] === 'Kim'));
                  const cols = name === 'Dung luyện chờ nhập sổ'
                    ? ['#8CE8C4', '#F6DDA0', '#A8F0D6']
                    : (isHigh
                      ? ['#FFE45C', '#FF6B78', '#58C7F3', '#D96BFF', '#F6DDA0']
                      : ['#F6DDA0', '#E59AB4', '#AFCBEB']);
                  hostBurst(root, bRect.left - rect.left + bRect.width / 2, bRect.top - rect.top + bRect.height / 2, cols, kit, isHigh ? 24 : 12, isHigh ? 95 : 64);
                }
                hostToast(root, r.msg || 'Thao tác đã hoàn tất');
                requestHostSync();
              } finally {
                busy = false;
              }
            }

            bindInteractiveBoxes();

            // Nếu được vẽ lại từ syncBar() của thanh trạng thái mỗi 1.4s khi thông báo trước chưa hết hạn, tiếp tục phát nốt thời lượng còn lại
            if (uiActiveToast && uiActiveToast.expiresAt > Date.now() + 180) {
              mountToastNode(root, uiActiveToast.msg, uiActiveToast.expiresAt - Date.now(), true);
            }

            return root;
          }
        },

        dock(stat, kit) {
          const dm = buildDockMeta(stat, shared.esc);
          return hostDockMark('dragon-lust', `<path d="${ICON_PATH}"/>`, dm.labelHtml, dm.hot ? 'hot' : '', dm.title, kit, INFO['Thẻ tab']);
        },
      },
    };
  },
};

registerDLExt('gf', LSY_DEF);

// ── Bảo vệ tái kết nối iframe trên SillyTavern: khi 02_Đấu La ZOD từ xa tải bất đồng bộ xong và thay thế W.DLExt cũ của phiên trước, tự động gắn lại vào host đang hoạt động mới nhất ──
(() => {
  if (!W || typeof window === 'undefined') return;
  let boundHost = W.DLExt || null;
  const isSelfAlive = () => {
    try {
      if (window.closed) return false;
      if (window.frameElement && window.frameElement.isConnected === false) return false;
      return true;
    } catch {
      return false;
    }
  };
  const syncToLiveHost = () => {
    if (!isSelfAlive()) return;
    const curHost = W && W.DLExt;
    if (curHost && typeof curHost.register === 'function' && curHost !== boundHost) {
      boundHost = curHost;
      curHost.register({ type: 'gf', def: LSY_DEF, scriptWin: window, registerMvuSchema });
    }
  };
  if (typeof W.setTimeout === 'function') {
    const sched = W.setTimeout.bind(W);
    for (const ms of [40, 150, 450, 1200, 2800, 6000, 12000]) {
      sched(syncToLiveHost, ms);
    }
  }
  if (typeof W.addEventListener === 'function') {
    const onHostEvt = () => syncToLiveHost();
    W.addEventListener('dl-workshop-changed', onHostEvt);
    W.addEventListener('dl-ext-changed', onHostEvt);
    if (window !== W && typeof window.addEventListener === 'function') {
      window.addEventListener('pagehide', () => {
        try {
          W.removeEventListener('dl-workshop-changed', onHostEvt);
          W.removeEventListener('dl-ext-changed', onHostEvt);
        } catch { /* ignore */ }
      }, { once: true });
    }
  }
})();
// DL-VN-REMOTE-END
