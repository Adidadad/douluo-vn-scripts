// DL-VN-REMOTE gf-mo-phong.js 2.5.0
// Đấu La Bàn Tay Vàng · Mô Phỏng Tương Lai

import { registerMvuSchema } from "https://testingcf.jsdelivr.net/gh/StageDog/tavern_resource/dist/util/mvu_zod.js";

const GF = "Mô Phỏng Tương Lai";

const GF_PROMPT_SIM = "# Mô Phỏng Tương Lai · Prompt Suy Diễn Ngầm\n\nBạn là bộ máy suy diễn ngầm của «Mô Phỏng Tương Lai» trong thẻ nhân vật Vũ Trụ Đấu La. Bạn chỉ phụ trách suy diễn diễn biến chân thực có thể xảy ra trong ba ngày giới ngoại sắp tới dựa trên cục diện hiện tại, tuyệt đối không đẩy tiến chính văn và không tự ý sửa biến số.\n\n## Ngữ cảnh đầu vào\n- Tóm tắt nhân vật chính: {{Tóm tắt nhân vật chính}}\n- Chính văn gần đây: {{Chính văn gần đây}}\n- Chỉ dẫn nguyên tác: {{Chỉ dẫn nguyên tác}}\n- Cốt lõi tự sự: {{Cốt lõi tự sự}}\n- Khí vận: {{Khí vận}}\n- Khẩu vị hệ thống: {{Khẩu vị}}\n- Dự định của nhân vật chính: {{Dự định}}\n- Chế độ suy diễn: {{Chế độ}}\n\n## Thiết luật đầu ra (bắt buộc tuân thủ tuyệt đối)\n1. **Chỉ xuất ra duy nhất một đối tượng JSON hợp lệ**, tuyệt đối không kèm khung mã markdown (cấm ```json), không lời chào mở đầu, không giải thích hay bất kỳ văn bản dư thừa nào.\n2. Cấu trúc JSON và tên khóa phải khớp chính xác tuyệt đối với mẫu dưới đây (nếu quá dài sẽ bị kịch bản cắt bớt):\n{\n  \"Chế độ\": \"Hành động hoặc Cách chết (phải khớp đúng với {{Chế độ}})\",\n  \"Ba ngày\": [\n    {\"Ngày\": \"Ngày DD tháng MM năm YYYY Đấu La lịch\", \"Diễn biến\": \"<= 450 ký tự\"},\n    {\"Ngày\": \"Ngày DD tháng MM năm YYYY Đấu La lịch\", \"Diễn biến\": \"<= 450 ký tự\"},\n    {\"Ngày\": \"Ngày DD tháng MM năm YYYY Đấu La lịch\", \"Diễn biến\": \"<= 450 ký tự\"}\n  ],\n  \"Kết cục\": \"<= 240 ký tự\",\n  \"Rủi ro\": \"Thấp / Trung bình / Cao / Chí mạng\"\n}\n3. `Ba ngày` bắt buộc phải có đúng 3 bản ghi của 3 ngày giới ngoại liên tiếp, xếp nối tiếp từ ngày hôm sau của ngày giới ngoại hiện tại (nếu hiện tại vừa vào đầu ngày và dự định hành động ngay lập tức thì có thể tính từ hôm nay qua 3 ngày liên tiếp), định dạng ngày thống nhất theo chuẩn `Ngày DD tháng MM năm YYYY Đấu La lịch`.\n\n## Nguyên tắc suy diễn song song hai chế độ\n- **Chế độ Hành động** (`Chế độ` là `Hành động`):\n  - Nếu `{{Dự định}}` có nội dung, suy diễn sát sao theo dự định đó để phác họa chuỗi sự kiện chân thực và hợp lý nhất trong 3 ngày tới; nếu trống, nối tiếp hướng đi và hành động tự nhiên nhất của nhân vật chính sau `{{Chính văn gần đây}}`.\n  - `Kết cục` tóm gọn tình thế đặt chân sau ba ngày, được mất và cục diện sắp áp sát; `Rủi ro` đánh giá đúng mức độ hung hiểm thực tế theo 4 nấc `Thấp / Trung bình / Cao / Chí mạng`.\n- **Chế độ Cách chết** (`Chế độ` là `Cách chết`):\n  - Chuyên suy diễn nguy cơ chí mạng dễ bùng nổ nhất trong vòng ba ngày tới nếu cứ tiến theo cục diện hiện tại và `{{Dự định}}` (thế lực thù địch ám sát, điểm hiểm nguyên tác, cường địch vượt cấp, tử kiếp tuyệt mệnh hoặc sát cục từ Cốt lõi tự sự).\n  - `Ba ngày` viết rõ từng bước hung triệu chồng chất và quá trình thất thủ qua mỗi ngày; `Kết cục` chỉ thẳng cách chết cụ thể và nguyên nhân trực tiếp; `Rủi ro` đánh dấu `Cao` hoặc `Chí mạng`. Nếu trong ba ngày thật sự không có khả năng mất mạng hợp lý, hãy ghi trung thực `\"Trong ba ngày tới tạm chưa có tử cục tức thời\"` và chỉ rõ mầm họa tiềm ẩn, đánh `Rủi ro` là `Thấp` hoặc `Trung bình`, tuyệt đối không bịa đặt tai bay vạ gió vô căn cứ.\n\n## Giới hạn thông tin và ràng buộc thiết lập thế giới\n1. **Chỉ viết diễn biến hữu hình mà nhân vật chính mắt thấy tai nghe, nghiêm cấm tiết lộ hắc thủ sau màn và thân phận ẩn giấu**:\n   - Chỉ hành văn theo biểu hiện bề mặt nhân vật chính trực tiếp chứng kiến hoặc tự thân trải qua trong 3 ngày tới (ví dụ: `\"lão giả áo xám chặn đường\"`, `\"chén trà thoảng mùi lạ\"`, `\"thức hải nhói buốt bất thường\"`).\n   - Nghiêm cấm vạch trần kẻ chủ mưu chưa lộ diện, âm mưu ngầm, thân phận che giấu (như người luân hồi đoạt xá chưa bị nhìn thấu, hồn thú hóa hình hay nhân vật ngụy trang chưa bóc trần, chân tướng Vạn Niên Hắc Mạc chưa được chứng thực).\n2. **Chiến lực và quy tắc nghiêm ngặt**: Tuân thủ chặt chẽ hệ thống sức mạnh Đấu La, đại tầng bậc và chênh lệch đẳng cấp, không mở đường cho nhân vật chính vượt đại tầng bậc lật kèo; gọi tên nhân vật bằng tên đầy đủ chuẩn hoặc xưng hô nhân vật chính đã nghe được trong bối cảnh hiện tại.\n3. **Lồng ghép Khí vận và Khẩu vị**: Có thể hóa thân hiệu quả của từ khóa trong `{{Khí vận}}` hoặc triệu chứng tử kiếp thành cơ duyên tình cờ hay cảm giác bất an trong lúc suy diễn, nhưng không gọi tên thuật ngữ từ khóa ngoài cuộc trong phần `Diễn biến`; câu `Kết cục` có thể phảng phất sắc thái lạnh lùng hay súc tích theo `{{Khẩu vị}}`, nhưng vẫn phải rành mạch dễ hiểu để nhân vật chính quyết sách.\n";

/* Đấu La Bàn Tay Vàng · Khung quy tắc dùng chung (trích đồng bộ từ Đấu La ZOD v1.5) */

const isObj = (v) => v !== null && typeof v === 'object' && !Array.isArray(v);
const isNum = (v) => typeof v === 'number' && Number.isFinite(v);
const clampN = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
const entriesOf = (o) => (isObj(o) ? Object.entries(o) : []);

// ───────── Hệ số quy đổi cơ bản & trợ giúp cho Danh hiệu / Chiến lực ─────────
const GOD_LEVEL = Object.freeze({ "Thần quan": 99, "Thần cấp ba": 100, "Thần cấp hai": 110, "Thần cấp một": 120, "Chuẩn Thần Vương": 135, "Thần Vương": 150 });
const BEAST_POINTS = [[10, 10], [100, 24], [1e3, 44], [1e4, 70], [5e4, 86], [1e5, 95], [1e6, 109]];
const FIERCE_POINTS = [[2e5, 98], [3e5, 100], [4e5, 101], [5e5, 103], [7e5, 105], [8e5, 108], [9e5, 108], [9.9e5, 109], [1e6, 109]];
const NON_COMBAT_BEAST = /Thiên Mộng Băng Tằm|hồn thú phi chiến đấu|không giỏi chiến đấu|không có sức chiến đấu|không có lực công kích|天梦冰蚕|非战斗魂兽|不擅战斗|无战斗力|无攻击力/iu;
function isNonCombatBeast(p) {
  if (!p) return false;
  const text = [p['Họ tên'], p['Chủng tộc'], p['Thân phận'], p['Mô tả']].filter(Boolean).join(' ');
  return NON_COMBAT_BEAST.test(text);
}
function logInterp(points, x) {
  if (x <= points[0][0]) return points[0][1];
  for (let i = 1; i < points.length; i++) {
    const [x0, y0] = points[i - 1], [x1, y1] = points[i];
    if (x <= x1) return y0 + (Math.log10(x) - Math.log10(x0)) / (Math.log10(x1) - Math.log10(x0)) * (y1 - y0);
  }
  return points[points.length - 1][1];
}
function beastLevel(years, fierce) {
  if (!isNum(years) || years <= 0) return 0;
  if (years >= 1e6) return 109;
  if (fierce || years >= 2e5) return Math.round(logInterp(FIERCE_POINTS, Math.max(years, 2e5)));
  if (years < 10) return Math.max(1, Math.round(years));
  return Math.round(logInterp(BEAST_POINTS, years));
}
function activeSoul(p) {
  const list = entriesOf(p && p['Võ Hồn']).filter(([, w]) => w && w['Hình thái'] !== 'Huyết mạch');
  const on = list.find(([, w]) => w['Đang sử dụng']);
  return on ? on[1] : list[0] ? list[0][1] : null;
}
const hasSeat = (p) => !!(p && p['Thần đồ'] && p['Thần đồ']['Thần vị']);
const isTrueGod = (p) => hasSeat(p) || !!(p && p['Thần giai'] && GOD_LEVEL[p['Thần giai']] >= 100);

/* Biến Đấu La · 2.0.0 / 3.1.0 Hệ thống Chiến lực tổng hợp toàn chiều & Xúc xắc đối kháng thực 2d10 (hàm thuần túy, không đụng DOM / z / máy chủ)
 * Phụ thuộc (cùng phạm vi): Quy tắc dùng chung; khi Tông Môn Huyết Mạch đã nạp có thể đọc bloodTier / bloodLine / BLOOD_TIERS.
 */

// ───────── 1. Thước đo Chiến lực cơ chuẩn tu vi & quy đổi hai chiều ─────────
const BASE_POWER_PTS = Object.freeze([
  [0, 8], [1, 15], [10, 100], [20, 300], [30, 1000], [40, 3200],
  [50, 10000], [60, 32000], [70, 120000], [80, 400000], [89, 1100000],
  [90, 1500000], [91, 2200000], [92, 3300000], [93, 5000000], [94, 7500000],
  [95, 16000000], [96, 24000000], [97, 36000000], [98, 55000000], [99, 90000000],
  [100, 800000000], [110, 3000000000], [120, 12000000000], [135, 50000000000],
  [150, 200000000000], [160, 500000000000],
]);

// Cơ chuẩn ba bậc Cực Hạn Đấu La cấp 99 (Chuẩn Bán Thần 9,000 vạn / Bán Thần 1.5 ức / Chuẩn Thần 2.6 ức; Thần Nguyên Cảnh tăng thêm 18%)
const PEAK_BASE_POWER = Object.freeze({ "Chuẩn Bán Thần": 90000000, "Bán Thần": 150000000, "Chuẩn Thần": 260000000 });

// Cơ chuẩn Thần giai Thần vị (Đấu 1–Đấu 3 & Thần Giới)
const GOD_BASE_POWER = Object.freeze({
  "Thần quan": 90000000,
  "Thần cấp ba": 800000000,
  "Thần cấp hai": 3000000000,
  "Thần cấp một": 12000000000,
  "Chuẩn Thần Vương": 50000000000,
  "Thần Vương": 200000000000,
});

// Cơ chuẩn niên hạn tu vi Hồn thú & Hung thú (đã bao gồm thể phách & huyết mạch nền của giống loài; Đế Thiên 80 vạn năm ~ 3.8 ức)
const BEAST_POWER_PTS = Object.freeze([
  [1, 15], [10, 100], [100, 250], [1000, 4500], [10000, 120000],
  [50000, 650000], [99999, 9500000], [100000, 18000000], [199999, 48000000],
]);
const FIERCE_POWER_PTS = Object.freeze([
  [200000, 65000000], [300000, 100000000], [400000, 135000000],
  [500000, 190000000], [700000, 280000000], [800000, 380000000],
  [900000, 430000000], [990000, 480000000], [1000000, 520000000],
]);

function expInterp(points, x) {
  if (x <= points[0][0]) return points[0][1];
  for (let i = 1; i < points.length; i += 1) {
    const [x0, y0] = points[i - 1], [x1, y1] = points[i];
    if (x <= x1) {
      const t = x1 === x0 ? 0 : (x - x0) / (x1 - x0);
      return Math.exp(Math.log(y0) + t * (Math.log(y1) - Math.log(y0)));
    }
  }
  const [x0, y0] = points[points.length - 2], [x1, y1] = points[points.length - 1];
  const slope = (Math.log(y1) - Math.log(y0)) / Math.max(1, x1 - x0);
  return Math.exp(Math.log(y1) + Math.min(30, x - x1) * slope);
}

function logLogInterp(points, x) {
  if (x <= points[0][0]) return points[0][1];
  for (let i = 1; i < points.length; i += 1) {
    const [x0, y0] = points[i - 1], [x1, y1] = points[i];
    if (x <= x1) {
      const t = (Math.log10(Math.max(1, x)) - Math.log10(Math.max(1, x0))) / Math.max(1e-9, Math.log10(x1) - Math.log10(x0));
      return Math.exp(Math.log(y0) + t * (Math.log(y1) - Math.log(y0)));
    }
  }
  return points[points.length - 1][1];
}

/** Chiến lực cơ chuẩn tương ứng cấp bậc tu vi (0–160) */
function basePowerAtLv(lv) {
  if (!isNum(lv) || lv <= 0) return 8;
  return Math.round(expInterp(BASE_POWER_PTS, clampN(lv, 0, 165)));
}

/** Suy ngược bậc quy đổi liên tục từ trị số Chiến lực (0–160, giữ 1 số lẻ) */
function realmLvOfPower(power) {
  const p = isNum(power) ? Math.max(8, power) : 8;
  if (p <= BASE_POWER_PTS[0][1]) return 0;
  for (let i = 1; i < BASE_POWER_PTS.length; i += 1) {
    const [x0, y0] = BASE_POWER_PTS[i - 1], [x1, y1] = BASE_POWER_PTS[i];
    if (p <= y1) {
      if (x0 === 99 && x1 === 100) {
        if (p < y1) {
          const r = (Math.log(p) - Math.log(y0)) / (Math.log(y1) - Math.log(y0));
          return Math.round((99 + r * 0.9) * 10) / 10;
        }
        return 100;
      }
      const t = (Math.log(p) - Math.log(y0)) / Math.max(1e-9, Math.log(y1) - Math.log(y0));
      return Math.round((x0 + t * (x1 - x0)) * 10) / 10;
    }
  }
  return 160;
}

/** Định dạng số lớn dễ đọc: 850 / 3,200 / 12.5 vạn / 1,850 vạn / 3.80 ức / 2,000 ức */
function fmtPower(n) {
  if (!isNum(n) || n <= 0) return '0';
  const v = Math.round(n);
  if (v < 10000) return v.toLocaleString('en-US');
  if (v < 100000000) {
    const w = v / 10000;
    const s = w >= 100 ? Math.round(w).toLocaleString('en-US') : w >= 10 ? w.toFixed(1).replace(/\.0$/, '') : w.toFixed(2).replace(/\.?0+$/, '');
    return s + ' vạn';
  }
  const y = v / 100000000;
  if (y >= 10000) {
    const wy = y / 10000;
    return (wy >= 100 ? Math.round(wy).toLocaleString('en-US') : wy.toFixed(1).replace(/\.0$/, '')) + ' vạn ức';
  }
  const s = y >= 100 ? Math.round(y).toLocaleString('en-US') : y >= 10 ? y.toFixed(1).replace(/\.0$/, '') : y.toFixed(2).replace(/0$/, '').replace(/\.$/, '');
  return s + ' ức';
}

/** Trị số Chiến lực → nhận xét cảnh giới quy đổi trực quan (chỉ đọc hiển thị phụ trợ, không dùng để phán định) */
function realmTextOfPower(power, part) {
  if (!isNum(power) || power <= 0) return 'Phàm tục chưa nhập lưu';
  const p1 = part === 'Đấu 1';
  if (power >= 150000000000) return 'Chiến lực cảnh giới Thần Vương';
  if (power >= 40000000000) return 'Chiến lực Chuẩn Thần Vương';
  if (power >= 9500000000) return 'Tương đương Thần cấp một';
  if (power >= 2400000000) return 'Tương đương Thần cấp hai';
  if (power >= 720000000) return 'Tương đương Thần cấp ba';
  if (power >= 450000000) return 'Cực cảnh Bán bộ Chân Thần';
  if (power >= 230000000) return 'Tương đương Chuẩn Thần cấp 99';
  if (power >= 135000000) return p1 ? 'Tương đương Tuyệt Thế Đấu La cao giai' : 'Tương đương Bán Thần cấp 99';
  if (power >= 80000000) return p1 ? 'Tương đương Tuyệt Thế Đấu La cấp 99' : 'Tương đương Cực Hạn Đấu La cấp 99';
  const lv = Math.max(1, Math.min(98, Math.round(realmLvOfPower(power))));
  if (lv >= 95) return `Tương đương ${p1 ? 'Đỉnh Phong Đấu La' : 'Siêu Cấp Đấu La'} cấp ${lv}`;
  if (lv >= 91) return `Tương đương Phong Hào Đấu La cấp ${lv}`;
  if (lv === 90) return 'Tương đương Chuẩn Phong Hào cấp 90';
  const idx = clampN(Math.ceil(lv / 10) - 1, 0, 8);
  const titles = ['Hồn Sĩ', 'Hồn Sư', 'Đại Hồn Sư', 'Hồn Tôn', 'Hồn Tông', 'Hồn Vương', 'Hồn Đế', 'Hồn Thánh', 'Hồn Đấu La'];
  return `Tương đương ${titles[idx]} cấp ${lv}`;
}

/** Niên hạn tu vi Hồn thú → Chiến lực cơ chuẩn */
function beastBasePower(years, fierce) {
  if (!isNum(years) || years <= 0) return 10;
  if (years >= 1000000) return Math.round(520000000 * Math.pow(years / 1000000, 0.6));
  if (fierce || years >= 200000) return Math.round(logLogInterp(FIERCE_POWER_PTS, Math.max(years, 200000)));
  return Math.round(logLogInterp(BEAST_POWER_PTS, years));
}

// ───────── 2. Phân tách Ba Vùng Nhân Chiến lực toàn chiều & Đường cong hội tụ Phàm–Thần ─────────
function softGain(x, knee = 0.8, tail = 0.45) {
  if (!isNum(x) || x <= 0) return x || 0;
  return x <= knee ? x : knee + (x - knee) * tail;
}

// Hội tụ mượt Phàm–Thần: phàm trần (<=75) phát huy tối đa ưu thế thần mạch/siêu hoàn; từ 95–100+ thu hẹp dần tránh vỡ tuyến Thần Vương
function divineScale(lv) {
  if (!isNum(lv) || lv <= 75) return 1.0;
  if (lv <= 95) return 1.0 - 0.35 * ((lv - 75) / 20);
  if (lv <= 100) return 0.65 - 0.41 * ((lv - 95) / 5);
  if (lv <= 120) return 0.24 - 0.08 * ((lv - 100) / 20);
  return 0.14;
}

const SOUL_QUALITY_GAIN = Object.freeze({
  "Phế": -0.30, "Phổ thông": 0, "Ưu tú": 0.12, "Đỉnh cấp": 0.30, "Thần cấp": 0.80, "Siêu Thần cấp": 1.65,
});
const SUB_SOUL_QUALITY_BONUS = Object.freeze({
  "Phế": 0, "Phổ thông": 0, "Ưu tú": 0.04, "Đỉnh cấp": 0.08, "Thần cấp": 0.15, "Siêu Thần cấp": 0.22,
});
const NON_COMBAT_ULT_ATTR_RE = /^(?:Thực|Thực phẩm|Đan dược|Đan hương|Luyện đan|Luyện khí|Tri thức|Trù nghệ|Nấu nướng|Rèn đúc|Y dược|Y thuật|Nông canh|Trồng trọt|Thư họa|Kinh thương|Tài chính|Giám định|Chế phù|Sinh hoạt|Tạp nghệ|Công nghệ|Dệt may|Câu cá|No bụng|Ấm áp|Chua cay|Hương thơm|Mùi hương|Mùi hôi|Tỉnh táo|Béo ngậy|Lười biếng|食|食物|炼丹|炼器|知识|厨艺|烹饪|锻造|医药|医术|农耕|种植|书画|经商|理财|鉴定|制符|生活|杂艺|工艺|织造|垂钓)$/iu;
const ULT_QUALITY_FACTOR = Object.freeze({
  "Phế": 1.0, "Phổ thông": 1.0, "Ưu tú": 1.0, "Đỉnh cấp": 1.0, "Thần cấp": 0.60, "Siêu Thần cấp": 0.40,
});
const ULT_ATTR_BASE_GAIN = 0.20;
const ULT_ATTR_CAP_MULT = 1.65;

function normalizeAttrName(raw) {
  return String(raw || '').trim().replace(/^(?:Cực\s*[Tt]r[íi]\s*(?:[Cc]hi\s*)?|Cực\s*[Cc]h[íi]\s*(?:[Cc]hi\s*)?|极致(?:之)?)/u, '').trim();
}

function collectUltimateAttrs(p) {
  const seen = new Map();
  for (const [, w] of entriesOf(p && p['Võ Hồn'])) {
    for (const a of (w && w['Thuộc tính']) || []) {
      if (!a || !a['Cực chí'] || !a['Tên gọi']) continue;
      const name = normalizeAttrName(a['Tên gọi']);
      if (!name || seen.has(name)) continue;
      const weight = NON_COMBAT_ULT_ATTR_RE.test(name) ? 0.5 : 1.0;
      seen.set(name, { name, weight });
    }
  }
  return [...seen.values()].sort((a, b) => b.weight - a.weight);
}

function calcUltimateAttrGain(p, bestQuality, lvScale) {
  const list = collectUltimateAttrs(p);
  if (!list.length) return { gain: 0, names: [] };
  let weighted = 0;
  for (let i = 0; i < list.length; i += 1) {
    const decay = i === 0 ? 1.0 : i === 1 ? 0.45 : 0.15;
    weighted += list[i].weight * decay;
  }
  const qFactor = ULT_QUALITY_FACTOR[bestQuality] ?? 1.0;
  const gain = Math.min(ULT_ATTR_CAP_MULT, weighted) * ULT_ATTR_BASE_GAIN * qFactor * lvScale;
  return { gain, names: list.map((x) => x.name) };
}
const BLOOD_TIER_GAIN = Object.freeze({
  "Phàm Huyết": 0.06, "Linh Huyết": 0.14, "Chân Linh": 0.35, "Đế Hoàng": 1.05, "Chí Tôn": 3.10, "Thái Sơ": 5.20,
});
function calcBloodRingGain(count) {
  let g = 0;
  const n = clampN(Math.round(count || 0), 0, 10);
  for (let i = 1; i <= n; i += 1) g += i <= 4 ? 0.12 : i <= 7 ? 0.20 : 0.28;
  return Math.min(2.0, g);
}
function beastExpectedBloodGain(years, fierce) {
  if (!isNum(years) || years <= 0) return 0;
  if (years >= 700000) return 0.55;
  if (fierce || years >= 200000) return 0.35;
  if (years >= 100000) return 0.22;
  if (years >= 10000) return 0.10;
  return 0.05;
}

const LUCK_COMBAT_RE = /chiến lực|giao chiến|đối địch|sát phạt|phá phòng|công phạt|cường công|bạo kích|phong mang|bá thể|bất bại|vượt cấp|vượt bậc|tử chiến|huyết chiến|thần uy|kiếm ý|thương ý|quyền ý|chùy ý|vô địch|hộ thể|giảm thương|áp chế đối thủ|战力|交战|对敌|杀伐|破防|攻伐/iu;
const LUCK_COMBAT_TIER = Object.freeze({ "Trắng": 0.03, "Vàng": 0.06, "Tím": 0.10, "Đỏ": 0.16, "Kim": 0.25, "Thải": 0.38, "Ách": -0.08, "Tuyệt": -0.12 });

const STD_RING_YEARS = Object.freeze([400, 700, 1500, 4500, 10000, 20000, 40000, 65000, 90000]);
const BONE_SLOT_WEIGHT = Object.freeze({ "Thân mình": 1.5, "Thân": 1.5, "Ngoại phụ": 1.35, "Ngoại phụ 2": 1.35, "Đầu": 1.3, "Tay phải": 1.1, "Tay trái": 1.0, "Chân trái": 0.9, "Chân phải": 0.9 });
const CORE_FORM_GAIN = Object.freeze({ "Hồn hạch": 0.12, "Đơn hồn hạch": 0.12, "Tinh thần Hồn hạch": 0.14, "Hồn hạch tinh thần": 0.14, "Đồng vị cộng chấn": 0.18, "Âm Dương bổ khuyết": 0.24, "Long hạch": 0.26, "Tam hồn hạch": 0.30 });
const SELF_SKILL_GAIN = Object.freeze({ "Sơ thành": 0.04, "Tiểu thành": 0.08, "Đại thành": 0.14, "Viên mãn": 0.22 });

const ARMOR_MUL_PTS = Object.freeze({
  1: [[10, 2.20], [50, 1.85], [70, 1.45], [80, 1.28], [90, 1.15], [99, 1.05], [120, 1.02]],
  2: [[10, 3.20], [60, 2.40], [70, 1.85], [80, 1.52], [90, 1.28], [95, 1.15], [99, 1.08], [120, 1.03]],
  3: [[10, 4.50], [60, 3.40], [70, 2.50], [80, 1.90], [90, 1.52], [95, 1.32], [99, 1.18], [120, 1.06]],
  4: [[10, 6.50], [70, 4.50], [80, 3.20], [90, 2.45], [95, 2.15], [99, 1.95], [100, 1.55], [110, 1.32], [120, 1.18], [150, 1.08]],
  5: [[70, 5.50], [90, 3.10], [99, 2.40], [100, 1.95], [110, 1.62], [120, 1.38], [135, 1.22], [150, 1.12]],
  6: [[70, 7.00], [90, 3.80], [99, 2.95], [100, 2.45], [110, 2.05], [120, 1.75], [135, 1.48], [150, 1.25]],
});

const MECH_POWER_FLOOR = Object.freeze({ "Trắng": 300, "Vàng": 3500, "Tím": 25000, "Đen": 250000, "Đỏ": 2500000 });
const ARTIFACT_SUPER_RE = /Long Thần Thương|Long Thần Chiến Giáp|Thăng Long Trụ|Hải Thần Tam Xoa Kích|Tam Xoa Kích|Tu La Kiếm|Tu La Ma Kiếm|Tu La Huyết Kiếm|Hoàng Kim Long Thương|Bạch Ngân Long Thương|Ngân Long Thương|Thiên Thánh Liệt Uyên Kích|Long Thần Hạch Tâm|Long Thần Chi Tâm|Vĩnh Hằng Chi Nhãn|Tam Giới Thẩm Phán Chi Kiếm|Hỗn Độn Chi Kiếm|Hận Địa Vô Hoàn|Thẩm Phán Thiên Bình|Siêu Thần Khí/iu;
const ARTIFACT_HALF_RE = /Bán Thần Khí|Ngụy Thần Khí|Sơ hình Thần Khí|Mảnh vỡ|Phỏng chế/iu;
const ARTIFACT_GAIN = Object.freeze({ "Bán Thần Khí": 0.25, "Thần Khí": 0.75, "Siêu Thần Khí": 1.85 });

const FUSION_SUPER_RE = /Long Thần Biến|Cửu Thải Thần Long|Song Thần Long Biến|Thần Vương Dung Hợp/iu;
const FUSION_GOD_RE = /Song Thần Cộng Tồn|Phục Hoạt Chi Quang|Thôi Xán Trung Đích Điêu Linh|Hoàng Kim Chi Lộ|Cực Đống Trung Đích Sí Liệt|Thiên Đế Chi Chùy|Tử Kim Điệp Long Biến|Băng Sương Trung Đích Độc Vũ|Nữ Thần Điệp/iu;
const FUSION_TOP_RE = /U Minh Bạch Hổ|Yêu Mị|Băng Tuyết Phiêu Linh|Hoàng Kim Thánh Long|Thiên La Địa Võng/iu;
const FUSION_TIER_MUL = Object.freeze({ "Phổ thông": 1.8, "Đỉnh cấp": 2.8, "Thần cấp": 4.5, "Siêu Thần cấp": 8.0 });

const SHELL_PEAK_POWER = Object.freeze({
  1: 250, 2: 800, 3: 2800, 4: 9000, 5: 35000, 6: 150000,
  7: 800000, 8: 6000000, 9: 180000000, 10: 700000000, 11: 2500000000, 12: 8500000000,
});
const HIDDEN_WEAPONS = Object.freeze([
  { "Tên": 'Quan Âm Hữu Lệ', "Khớp": /Quan Âm Hữu Lệ/iu, "Đỉnh": 450000000, "Phá phòng pháp tắc": true, "Rút cạn hồn lực": true, "Cần tứ tuyệt": true, "Giải thích": 'Xuyên thấu bỏ qua phòng ngự một điểm, đánh trúng có thể vượt bậc trọng thương Chân Thần (chịu ước thúc bất tử thân thần linh nên không giết ngay Chân Thần đầy máu), dùng xong hồn lực về 0' },
  { "Tên": 'Phật Nộ Đường Liên', "Khớp": /Phật Nộ Đường Liên/iu, "Đỉnh": 35000000, "Phá phòng pháp tắc": false, "Rút cạn hồn lực": false, "Cần tứ tuyệt": false, "Giải thích": 'Ám khí cơ quan đỉnh phong Đường Môn oanh tạc diện rộng, đủ trọng thương hoặc oanh sát Phong Hào Đấu La bình thường' },
  { "Tên": 'Bồ Đề Huyết', "Khớp": /Bồ Đề Huyết/iu, "Đỉnh": 22000000, "Phá phòng pháp tắc": true, "Rút cạn hồn lực": false, "Cần tứ tuyệt": true, "Giải thích": 'Ngưng huyết hóa tinh tập kích phá phòng' },
  { "Tên": 'Diêm Vương Thiếp', "Khớp": /Diêm Vương Thiếp/iu, "Đỉnh": 12000000, "Phá phòng pháp tắc": false, "Rút cạn hồn lực": false, "Cần tứ tuyệt": false, "Giải thích": 'Châm độc cực trí bám xương, không có thần quang hộ thể hoặc tịnh hóa cực trí trúng phải sẽ trọng thương' },
  { "Tên": 'Bạo Vũ Lê Hoa Châm', "Khớp": /Bạo Vũ Lê Hoa Châm/iu, "Đỉnh": 9000000, "Phá phòng pháp tắc": false, "Rút cạn hồn lực": false, "Cần tứ tuyệt": false, "Giải thích": 'Hai mươi bảy châm liên châu bắn phá cương khí hộ thể' },
  { "Tên": 'Khổng Tước Linh', "Khớp": /Khổng Tước Linh/iu, "Đỉnh": 1800000, "Phá phòng pháp tắc": false, "Rút cạn hồn lực": false, "Cần tứ tuyệt": false, "Giải thích": 'Ba trăm sáu mươi lăm ám khí hình quạt bao phủ cường giả trung hạ giai' },
  { "Tên": 'Tử Mẫu Truy Hồn Đoạt Mệnh Đảm', "Khớp": /Truy Hồn Đoạt Mệnh Đảm/iu, "Đỉnh": 450000, "Phá phòng pháp tắc": false, "Rút cạn hồn lực": false, "Cần tứ tuyệt": false, "Giải thích": 'Song cầu sương độc tập kích bất ngờ' },
  { "Tên": 'Gia Cát Thần Nỏ', "Khớp": /Gia Cát Thần Nỏ/iu, "Đỉnh": 35000, "Phá phòng pháp tắc": false, "Rút cạn hồn lực": false, "Cần tứ tuyệt": false, "Giải thích": 'Nỏ thần phóng loạt uy hiếp Hồn Tông trở xuống' },
]);

function inferArtifactTier(name, rawTier, desc) {
  if (rawTier === 'Bán Thần Khí' || rawTier === 'Thần Khí' || rawTier === 'Siêu Thần Khí') return rawTier;
  const text = `${name || ''} ${desc || ''}`;
  if (ARTIFACT_SUPER_RE.test(text)) return 'Siêu Thần Khí';
  if (ARTIFACT_HALF_RE.test(text)) return 'Bán Thần Khí';
  return 'Thần Khí';
}

function inferFusionTier(name, rawTier, desc) {
  if (rawTier === 'Phổ thông' || rawTier === 'Đỉnh cấp' || rawTier === 'Thần cấp' || rawTier === 'Siêu Thần cấp') return rawTier;
  const text = `${name || ''} ${desc || ''}`;
  if (FUSION_SUPER_RE.test(text)) return 'Siêu Thần cấp';
  if (FUSION_GOD_RE.test(text)) return 'Thần cấp';
  if (FUSION_TOP_RE.test(text)) return 'Đỉnh cấp';
  return 'Phổ thông';
}

/** Tầng bậc sinh mệnh: 0=Phàm tục, 1=Chân Thần giữ Thần vị, 2=Thần Vương */
function lifeTierOf(p, part) {
  const seat = p && p['Thần đồ'] && p['Thần đồ']['Thần vị'];
  const rank = (seat && seat['Thần giai']) || (p && p['Thần giai']) || '';
  if (rank === 'Thần Vương') return 2;
  if (seat || (rank && GOD_BASE_POWER[rank] >= 800000000)) return 1;
  return 0;
}

/** Tính Chiến lực cơ chuẩn tu vi (chưa nhân ba vùng trang bị) */
function calcBasePower(p, part) {
  if (!p) return 10;
  let base = 10;
  const isBeast = !isNum(p['Cấp bậc Hồn lực']) && isNum(p['Niên hạn tu vi']);
  if (isNum(p['Cấp bậc Hồn lực'])) {
    base = basePowerAtLv(p['Cấp bậc Hồn lực']);
    if (p['Cấp bậc Hồn lực'] === 99 && !isTrueGod(p)) {
      if (PEAK_BASE_POWER[p['Cực hạn giai vị']]) base = Math.max(base, PEAK_BASE_POWER[p['Cực hạn giai vị']]);
      const sp = p['Tinh thần lực'] || {};
      if (!sp['Thần thức'] && spiritRealm(sp['Điểm số'], part) === 'Thần Nguyên Cảnh') base = Math.round(base * 1.18);
    }
  } else if (isBeast) {
    base = beastBasePower(p['Niên hạn tu vi'], p['Hung thú']);
    if (isNonCombatBeast(p)) base = Math.min(base, 45000);
  }
  const seat = p['Thần đồ'] && p['Thần đồ']['Thần vị'];
  if (seat && GOD_BASE_POWER[seat['Thần giai']]) base = Math.max(base, GOD_BASE_POWER[seat['Thần giai']]);
  if (!seat && p['Thần giai'] && GOD_BASE_POWER[p['Thần giai']]) base = Math.max(base, GOD_BASE_POWER[p['Thần giai']]);
  return Math.max(8, Math.round(base));
}

/** Vùng nhân 1: Thiên phú Bản nguyên (Võ Hồn × Huyết mạch & Khí vận; hỗ trợ 5 ô huyết mạch, đồng nguyên Long Thần, giải phóng dần khi cấp thấp & hội tụ Phàm–Thần) */
function calcOriginMultiplier(p, baseLv, details) {
  let soulSum = 0;
  let bloodSum = 0;
  const isBeastOnly = !isNum(p && p['Cấp bậc Hồn lực']) && isNum(p && p['Niên hạn tu vi']);
  const souls = entriesOf(p && p['Võ Hồn']).filter(([, w]) => w && w['Hình thái'] !== 'Huyết mạch');
  const bloodRings = entriesOf(p && p['Võ Hồn']).filter(([, w]) => w && w['Hình thái'] === 'Huyết mạch');
  const lvScale = isNum(baseLv) && baseLv < 30 ? (0.35 + 0.65 * clampN(baseLv / 30, 0, 1)) : 1;

  let bestQuality = null;
  if (souls.length || bloodRings.length) {
    let bestQg = -Infinity;
    for (const [, sw] of [...souls, ...bloodRings]) {
      const q = sw && sw['Phẩm chất'];
      if (q == null || !(q in SOUL_QUALITY_GAIN)) continue;
      const qg = SOUL_QUALITY_GAIN[q];
      if (qg > bestQg) { bestQg = qg; bestQuality = q; }
    }
    if (!Number.isFinite(bestQg)) bestQg = 0;
    if (bestQg !== 0) {
      const effQg = bestQg > 0 ? bestQg * lvScale : bestQg;
      soulSum += effQg;
      details.push(`Võ Hồn ${bestQuality} ${effQg > 0 ? '+' : ''}${Math.round(effQg * 100)}%`);
    }
    if (souls.length >= 2) {
      const ranked = [...souls].sort((a, b) => (SOUL_QUALITY_GAIN[b[1] && b[1]['Phẩm chất']] ?? 0) - (SOUL_QUALITY_GAIN[a[1] && a[1]['Phẩm chất']] ?? 0));
      const subQuality = ranked[1] && ranked[1][1] ? ranked[1][1]['Phẩm chất'] : null;
      const subBonus = SUB_SOUL_QUALITY_BONUS[subQuality] ?? 0;
      const extra = ((souls.length >= 3 ? 0.32 : 0.20) + subBonus) * lvScale;
      soulSum += extra;
      details.push(`Nội tại ${souls.length >= 3 ? 'Tam sinh' : 'Song sinh'} Võ Hồn +${Math.round(extra * 100)}%`);
    } else if (souls.length === 1 && bloodRings.length >= 1) {
      const extra = 0.18 * lvScale;
      soulSum += extra;
      details.push(`Song tu Võ Hồn – Khí Huyết +${Math.round(extra * 100)}%`);
    }
    const ult = calcUltimateAttrGain(p, bestQuality, lvScale);
    if (ult.gain >= 0.01) {
      soulSum += ult.gain;
      const label = ult.names.slice(0, 3).join(', ') + (ult.names.length > 3 ? ` v.v. (${ult.names.length} mục)` : '');
      details.push(`Thuộc tính Cực trí (${label}) +${Math.round(ult.gain * 100)}%`);
    }
  }
  if (isNum(p && p['Hồn lực tiên thiên']) && p['Hồn lực tiên thiên'] >= 10) {
    soulSum += p['Hồn lực tiên thiên'] >= 20 ? 0.12 : 0.05;
  }

  let sealRings = 0;
  const bList = entriesOf(p && p['Huyết mạch']).map(([bn, b]) => {
    const pur = clampN(isNum(b && b['Nồng độ']) ? b['Nồng độ'] : 60, 0, 100);
    const tier = (b && b['Phẩm cấp']) || (typeof bloodTier === 'function' && b ? bloodTier(b['Nguồn vị'], pur) : 'Phàm Huyết');
    const baseG = BLOOD_TIER_GAIN[tier] || 0.06;
    const cap = Math.max(1, isNum(b && b['Giới hạn thức tỉnh']) && b['Giới hạn thức tỉnh'] > 0 ? b['Giới hạn thức tỉnh'] : 9);
    const wake = clampN(isNum(b && b['Tầng thức tỉnh']) ? b['Tầng thức tỉnh'] : 0, 0, cap);
    if (cap === 18 && wake >= 2) sealRings = Math.max(sealRings, Math.min(9, Math.floor(wake / 2)));
    const pK = 0.42 + 0.58 * (pur / 100);
    const wK = 0.28 + 0.72 * Math.pow(wake / cap, 1.15);
    const g = baseG * pK * wK * lvScale;
    return { bn, tier, g };
  }).sort((a, b) => b.g - a.g);

  if (bList.length) {
    let bg = bList[0].g + bList.slice(1).reduce((acc, x) => acc + x.g * 0.48, 0);
    if (isBeastOnly) bg = Math.max(0, bg - beastExpectedBloodGain(p['Niên hạn tu vi'], p['Hung thú']));
    if (bg >= 0.02) {
      bloodSum += bg;
      const subCnt = bList.length - 1;
      details.push(`${bList[0].bn} (${bList[0].tier}${subCnt > 0 ? ` + ${subCnt} mạch phụ` : ''}) +${Math.round(bg * 100)}%`);
    }
  }

  let brCount = 0;
  for (const [, bw] of bloodRings) brCount += ((bw && bw['Hồn hoàn']) || []).length;
  const effBrCount = Math.max(brCount, sealRings);
  if (effBrCount > 0) {
    const brg = calcBloodRingGain(effBrCount) * lvScale;
    bloodSum += brg;
    details.push(`Khí Huyết Hồn Hoàn×${effBrCount} +${Math.round(brg * 100)}%`);
  }

  if (p && p['Khí vận'] && isObj(p['Khí vận']['Từ khóa'])) {
    let lg = 0;
    for (const [, e] of entriesOf(p['Khí vận']['Từ khóa'])) {
      if (!e || e['Trạng thái'] !== 'Đang hiệu lực') continue;
      if (e['Phẩm cấp'] === 'Ách' || e['Phẩm cấp'] === 'Tuyệt') {
        if (/suy yếu|trọng thương|phản phệ|thể yếu|tổn hao/iu.test((e['Cái giá'] || '') + ' ' + (e['Hiệu quả'] || ''))) {
          lg += LUCK_COMBAT_TIER[e['Phẩm cấp']] || -0.08;
        }
      } else if (e['Hạng mục'] === 'Thể chất' || e['Hạng mục'] === 'Huyết mạch' || LUCK_COMBAT_RE.test(e['Hiệu quả'] || '')) {
        lg += LUCK_COMBAT_TIER[e['Phẩm cấp']] || 0.04;
      }
    }
    lg = clampN(lg, -0.25, 0.55);
    if (Math.abs(lg) >= 0.02) {
      bloodSum += lg;
      details.push(`Khí vận mệnh cách ${lg > 0 ? '+' : ''}${Math.round(lg * 100)}%`);
    }
  }

  const dScale = divineScale(baseLv);
  const sScaled = soulSum > 0 ? soulSum * dScale : soulSum;
  const bScaled = bloodSum > 0 ? bloodSum * dScale : bloodSum;
  const mSoul = Math.max(0.55, 1 + softGain(sScaled, 2.2, 0.60));
  const mBlood = Math.max(0.70, 1 + softGain(bScaled, 4.2, 0.62));
  return Math.max(0.55, Math.round((mSoul * mBlood) * 1000) / 1000);
}

function calcSingleSoulRingGain(rings) {
  if (!Array.isArray(rings) || !rings.length) return 0;
  let rg = 0;
  rings.forEach((r, idx) => {
    if (!r) return;
    if (r['Thần cấp']) { rg += 0.24; return; }
    const y = isNum(r['Niên hạn']) ? r['Niên hạn'] : null;
    if (y != null && y >= 1000000) { rg += 0.44 + (idx < 6 ? 0.14 : 0); return; }
    if (r['Hung thú'] || (y != null && y >= 200000)) {
      const yy = Math.max(200000, y || 200000);
      rg += 0.26 + 0.09 * Math.log10(yy / 100000) + (idx < 6 ? 0.16 : 0);
      return;
    }
    if (y != null && y >= 100000) {
      const gl = Math.max(1, Math.floor(y / 100000));
      rg += 0.20 + 0.03 * (gl - 1) + (idx < 6 ? 0.16 : 0);
      return;
    }
    if (y != null && y > 0 && idx < STD_RING_YEARS.length) {
      const std = STD_RING_YEARS[idx];
      const ratio = Math.max(10, y) / std;
      if (ratio <= 2.0) rg += clampN(0.055 * Math.log10(ratio), -0.05, 0.03);
      else rg += clampN(0.055 * Math.log10(2.0) + 0.24 * Math.log10(ratio / 2.0), 0, 0.34);
    }
  });
  return rg;
}

/** Vùng nhân 2: Cấu trúc tu vi (Hồn hoàn chính & phụ, Hồn cốt 6 món + Ngoại phụ, Hồn hạch, Hồn linh, Tinh thần lực, Công pháp & Tự sáng tạo) */
function calcBuildMultiplier(p, part, baseLv, details) {
  let sum = 0;
  const isBeastOnly = !isNum(p && p['Cấp bậc Hồn lực']) && isNum(p && p['Niên hạn tu vi']);
  const souls = entriesOf(p && p['Võ Hồn']).filter(([, sw]) => sw && sw['Hình thái'] !== 'Huyết mạch');

  const ringedSouls = souls
    .filter(([, sw]) => Array.isArray(sw['Hồn hoàn']) && sw['Hồn hoàn'].length > 0)
    .map(([, sw]) => ({ sw, g: calcSingleSoulRingGain(sw['Hồn hoàn']), q: SOUL_QUALITY_GAIN[sw['Phẩm chất']] ?? 0 }))
    .sort((a, b) => (b.g - a.g) || (b.sw['Hồn hoàn'].length - a.sw['Hồn hoàn'].length) || (b.q - a.q));
  if (ringedSouls.length) {
    let rg = ringedSouls[0].g;
    let subRg = 0;
    for (let i = 1; i < ringedSouls.length; i += 1) {
      subRg += Math.max(0, ringedSouls[i].g) * 0.50;
    }
    rg += subRg;
    if (Math.abs(rg) >= 0.03) {
      sum += rg;
      details.push(`Cấu hình Hồn hoàn${subRg >= 0.05 ? ' (kèm hoàn phụ)' : ''} ${rg > 0 ? '+' : ''}${Math.round(rg * 100)}%`);
    }
  }

  const bones = entriesOf(p && p['Hồn cốt']);
  if (bones.length) {
    let bg = 0;
    const mainSlotSet = new Set();
    for (const [slot, b] of bones) {
      if (!b) continue;
      const isExt = slot === 'Ngoại phụ' || slot === 'Ngoại phụ 2';
      const wt = BONE_SLOT_WEIGHT[slot] || (isExt ? 1.35 : 1.0);
      if (!isExt && BONE_SLOT_WEIGHT[slot]) mainSlotSet.add(slot === 'Thân' ? 'Thân mình' : slot);
      const y = isNum(b['Niên hạn']) ? b['Niên hạn'] : 10000;
      let unit = 0.055;
      if (y >= 1000000) unit = 0.26;
      else if (y >= 200000) unit = 0.18 + 0.04 * Math.log10(y / 200000);
      else if (y >= 100000) unit = 0.13;
      else if (y >= 50000) unit = 0.085;
      else if (y >= 10000) unit = 0.055;
      else unit = 0.03;
      bg += unit * wt;
    }
    const mainSlots = mainSlotSet.size;

    if (mainSlots >= 6) bg += 0.30;
    bg = softGain(bg, 0.80, 0.5);
    if (bg >= 0.02) {
      sum += bg;
      details.push(`Hồn cốt×${bones.length}${mainSlots >= 6 ? ' (cộng hưởng 6 bộ phận)' : ''} +${Math.round(bg * 100)}%`);
    }
  }

  const coresRaw = p && p['Hồn hạch'];
  const cores = Array.isArray(coresRaw) ? coresRaw : isObj(coresRaw) ? Object.values(coresRaw) : [];
  if (cores.length) {
    let cg = 0;
    for (const c of cores) {
      if (!c) continue;
      const st = String(c['Giai đoạn'] || '');
      if (st === 'Ngưng thành' || st === 'Thoái biến') cg += CORE_FORM_GAIN[c['Hình thái']] || 0.12;
      else if (st === 'Sơ hình') cg += 0.04;
      else if (/Nứt|Vỡ/iu.test(st)) cg -= 0.16;
      else if (/Tổn thương/iu.test(st)) cg -= 0.10;
      else if (/Phong ấn/iu.test(st)) cg -= 0.06;
    }
    if (isBeastOnly && p['Niên hạn tu vi'] >= 100000 && cg > 0) cg = Math.max(0, cg - 0.16);
    cg = clampN(cg, -0.35, 0.72);
    if (Math.abs(cg) >= 0.03) {
      sum += cg;
      details.push(`Hồn hạch×${cores.length} ${cg > 0 ? '+' : ''}${Math.round(cg * 100)}%`);
    }
  }

  let spg = 0;
  for (const [, sw] of entriesOf(p && p['Võ Hồn'])) {
    for (const [, sp] of entriesOf(sw && sw['Hồn linh'])) {
      if (!sp || (sp['Trạng thái'] && sp['Trạng thái'] !== 'Bình thường') || sp['Có ý thức'] === false) continue;
      const y = isNum(sp['Niên hạn']) ? sp['Niên hạn'] : 0;
      if (y >= 1000000) spg += 0.14;
      else if (sp['Hung thú'] || y >= 200000) spg += 0.10;
      else if (y >= 100000) spg += 0.06;
      else if (y >= 10000) spg += 0.025;
    }
  }
  spg = Math.min(0.38, spg);
  if (spg >= 0.03) {
    sum += spg;
    details.push(`Hồn linh hiệp chiến +${Math.round(spg * 100)}%`);
  }

  const sp = (p && p['Tinh thần lực']) || {};
  const L = isNum(p && p['Cấp bậc Hồn lực']) ? p['Cấp bậc Hồn lực'] : isBeastOnly ? Math.min(99, realmLvOfPower(beastBasePower(p['Niên hạn tu vi'], p['Hung thú']))) : 0;
  if (sp['Thần thức'] && !isTrueGod(p) && L < 100) {
    sum += 0.45;
    details.push('Phàm thân tu xuất Thần thức +45%');
  } else if (isNum(sp['Điểm số']) && L > 0 && L < 100) {
    const curRealm = SPIRIT_REALMS.indexOf(spiritRealm(sp['Điểm số'], part));
    const expRealm = L < 20 ? 0 : L < 45 ? 1 : L < 70 ? 2 : L < 88 ? 3 : L < 98 ? 4 : 5;
    const diff = curRealm - expRealm;
    if (diff > 0) {
      const sg = Math.min(0.32, diff * 0.11);
      sum += sg;
      details.push(`Tinh thần vượt bậc (${SPIRIT_REALMS[curRealm]}) +${Math.round(sg * 100)}%`);
    }
  }

  let artG = 0;
  for (const [, a] of entriesOf(p && p['Công pháp'])) {
    if (!a || (a['Thẻ công pháp'] && a['Thẻ công pháp']['Đang vận chuyển'] === false)) continue;
    const txt = `${a['Độ thuần thục'] || ''} ${a['Số tầng'] || ''}`;
    if (/viên mãn|hạo hãn|đại thành|nhập vi|đệ cửu|đệ bát|đệ thất|tầng 9|tầng 8|tầng 7|cực cảnh|圆满|大成/iu.test(txt)) artG += 0.08;
    else if (/tinh thông|tiểu thành|đệ lục|đệ ngũ|đệ tứ|tầng 6|tầng 5|tầng 4|giới tử|精通|小成/iu.test(txt)) artG += 0.05;
    else artG += 0.025;
  }
  artG = Math.min(0.24, artG);

  const moveScores = entriesOf(p && p['Tự sáng tạo Hồn kỹ']).map(([, m]) => {
    const prof = String((m && m['Độ thuần thục']) || '');
    for (const [k, v] of Object.entries(SELF_SKILL_GAIN)) if (prof.includes(k)) return v;
    return 0.05;
  }).sort((a, b) => b - a);
  const moveG = Math.min(0.42, moveScores.slice(0, 3).reduce((a, b) => a + b, 0));
  if (artG + moveG >= 0.03) {
    sum += artG + moveG;
    details.push(`Công pháp & Tuyệt học tự sáng tạo +${Math.round((artG + moveG) * 100)}%`);
  }

  const dScale = divineScale(baseLv);
  const scaledSum = sum > 0 ? sum * dScale : sum;
  return Math.max(0.60, Math.round((1 + softGain(scaledSum, 2.6, 0.62)) * 1000) / 1000);
}

/** Hệ số mặc Đấu khải (1–6 chữ) */
function calcArmorMul(armor, refLv) {
  if (!armor || armor['Trạng thái'] !== 'Đang trang bị') return 1;
  const w = clampN(Math.round(Number(armor['Số chữ']) || 1), 1, 6);
  const fullMul = linInterp(ARMOR_MUL_PTS[w], Math.max(10, refLv));
  const gain = Math.max(0, fullMul - 1);
  const coreK = /cốt lõi|hạch tâm|核心/iu.test(armor['Hình thái'] || '') ? 0.6 : 1;
  const fitK = isNum(armor['Độ ăn ý']) ? clampN(0.5 + 0.5 * (clampN(armor['Độ ăn ý'], 0, 100) / 100), 0.5, 1) : 1;
  return 1 + gain * coreK * fitK;
}

const MANUAL_BUFF_MAP = Object.freeze({
  "Tăng nhẹ": 0.15, "Hỗ trợ tăng cường": 0.30, "Bí pháp bộc phát": 0.35, "Tạc hoàn tử chiến": 0.75,
});
const MANUAL_DEBUFF_MAP = Object.freeze({
  "Bị hạn chế nhẹ": 0.15, "Trọng thương suy yếu": 0.35, "Pháp tắc phong cấm": 0.60,
});

function manualEffectRate(name, e) {
  if (!e || e['Tự động']) return 0;
  const label = `${name || ''} ${e['Mức độ'] || ''} ${e['Nguồn gốc'] || ''}`;
  const kind = e['Loại hình'];
  const tier = e['Mức độ'];
  if (kind === 'Hạn chế') {
    if (tier && MANUAL_DEBUFF_MAP[tier]) return -MANUAL_DEBUFF_MAP[tier];
    if (/phong cấm|phong ấn|cấm cố/iu.test(label)) return -0.55;
    if (/trọng thương|trọng sang|phản phệ/iu.test(label)) return -0.35;
    const raw = Math.abs(Number(e['Trị số']) || 0);
    return -clampN(raw > 1 ? raw / 100 : raw || 0.15, 0.05, 0.65);
  }
  if (kind === 'Gia thành') {
    if (/tạc hoàn|炸环/iu.test(label)) return 0.75;
    if (tier && MANUAL_BUFF_MAP[tier]) return Math.min(0.35, MANUAL_BUFF_MAP[tier]);
    const raw = Number(e['Trị số']) || 0;
    const rate = raw > 1 ? Math.min(0.35, raw * 0.025) : raw;
    return clampN(rate, 0, 0.35);
  }
  return 0;
}

/** Tính toàn bộ bảng Chiến lực một nhân vật */
function calcPersonPower(p, part) {
  const details = [];
  const base = calcBasePower(p, part);
  const baseLv = Math.max(isNum(p && p['Cấp bậc Hồn lực']) ? p['Cấp bậc Hồn lực'] : 0, realmLvOfPower(base));
  const mOrigin = calcOriginMultiplier(p, baseLv, details);
  const mBuild = calcBuildMultiplier(p, part, baseLv, details);
  const normal = Math.max(5, Math.round(base * mOrigin * mBuild));
  const refLv = realmLvOfPower(normal);

  let stateAdd = 0;
  let armorMul = 1;
  let mechFloor = 0;
  const g = (p && p['Trang bị']) || {};

  for (const [wn, w] of entriesOf(p && p['Võ Hồn'])) {
    if (w && w['Võ Hồn Chân Thân'] === 'Đang triển khai') {
      const avatarG = w['Phẩm chất'] === 'Siêu Thần cấp' ? 0.48 : w['Phẩm chất'] === 'Thần cấp' ? 0.40 : 0.32;
      stateAdd += avatarG;
      details.push(`Chân thân ${wn} triển khai +${Math.round(avatarG * 100)}%`);
      break;
    }
  }

  for (const [dn, d] of entriesOf(p && p['Lĩnh vực'])) {
    if (!d || d['Trạng thái'] !== 'Đang triển khai') continue;
    const pct = clampN(Number(d['Phần trăm gia thành']) || 0, 0, 200);
    const dg = (d['Tầng bậc'] === 'Thần cấp' ? 0.60 : 0.22) + (pct / 100) * 0.35;
    stateAdd += dg;
    details.push(`${dn} triển khai +${Math.round(dg * 100)}%`);
  }

  if (g['Đấu khải'] && g['Đấu khải']['Trạng thái'] === 'Đang trang bị') {
    armorMul = calcArmorMul(g['Đấu khải'], refLv);
    if (armorMul > 1.01) details.push(`Mặc Đấu khải ${g['Đấu khải']['Số chữ'] || 1} chữ ×${armorMul.toFixed(2)}`);
  }
  if (g['Cơ giáp'] && /lái|xuất chiến|khởi động|kích hoạt|tác chiến|đang dùng|trang bị/iu.test(g['Cơ giáp']['Trạng thái'] || '')) {
    mechFloor = MECH_POWER_FLOOR[g['Cơ giáp']['Màu sắc']] || 0;
  }

  const rawArts = entriesOf(p && p['Thần đồ'] && p['Thần đồ']['Thần khí']).filter(([, art]) => art && art['Đang trang bị'] !== false);
  const hasDragonGodSpear = rawArts.some(([an]) => /Long Thần Thương/iu.test(an));
  const eqArts = [];
  let superBacklash = null;
  const mortalArtK = baseLv < 60 ? 1.85 : baseLv < 95 ? (1.85 - 0.85 * ((baseLv - 60) / 35)) : 1.0;
  for (const [an, art] of rawArts) {
    if (hasDragonGodSpear && /Hoàng Kim Long Thương|Bạch Ngân Long Thương|Ngân Long Thương/iu.test(an) && !/Long Thần Thương/iu.test(an)) continue;
    const tier = inferArtifactTier(an, art['Phẩm cấp'], art['Giải thích']);
    const aff = clampN(isNum(art['Độ thân hòa']) ? art['Độ thân hòa'] : 50, 0, 100);
    const affK = 0.35 + 0.65 * (aff / 100);
    const baseAg = /Long Thần Thương|Tam Giới Thẩm Phán Chi Kiếm/iu.test(an) ? 2.25 : (ARTIFACT_GAIN[tier] || 0.5);
    const ag = baseAg * affK * (tier === 'Siêu Thần Khí' ? mortalArtK : 1.0);
    eqArts.push({ an, tier, aff, ag });
  }
  eqArts.sort((a, b) => b.ag - a.ag);
  if (eqArts.length) {
    const bestArt = eqArts[0];
    const extraArts = eqArts.slice(1, 3);
    const extraAg = extraArts.reduce((acc, x) => acc + x.ag * 0.32, 0);
    const totalAg = bestArt.ag + extraAg;
    stateAdd += totalAg;
    const extraTxt = extraArts.length ? ` (cộng hưởng ${extraArts.map((x) => x.an).join(', ')})` : '';
    details.push(`Cầm ${bestArt.tier} "${bestArt.an}"${extraTxt} +${Math.round(totalAg * 100)}%`);
    if (bestArt.tier === 'Siêu Thần Khí' && lifeTierOf(p, part) === 0 && bestArt.aff < 80) {
      const hpCost = Math.max(5, Math.round((80 - bestArt.aff) * 0.35));
      superBacklash = {
        "Thần khí": bestArt.an,
        "Độ thân hòa": bestArt.aff,
        "Trừ khí huyết mỗi hiệp": hpCost,
        "Giải thích": `Phàm thân độ thân hòa thấp (${bestArt.aff}%) cưỡng ép thúc giục Siêu Thần Khí, mỗi hiệp phản phệ khoảng ${hpCost}% khí huyết`,
      };
    }
  }

  let manualBuff = 0, manualDebuff = 0;
  for (const [en, ef] of entriesOf(p && p['Trạng thái hiệu lực'])) {
    const r = manualEffectRate(en, ef);
    if (r > 0) manualBuff = Math.max(manualBuff, r);
    else if (r < 0) manualDebuff += -r;
  }
  stateAdd += manualBuff;

  let combat = normal * armorMul * (1 + stateAdd);
  if (mechFloor > 0) {
    if (armorMul > 1.01) combat = Math.max(combat, mechFloor) * 1.18;
    else combat = Math.max(combat, mechFloor);
  }

  let penaltyMul = Math.max(0.25, 1 - Math.min(0.75, manualDebuff));
  const res = (p && p['Tài nguyên']) || {};
  const hp = isNum(res['Khí huyết hình chiếu']) ? res['Khí huyết hình chiếu'] : isNum(res['Khí huyết']) ? res['Khí huyết'] : 100;
  const wounds = Array.isArray(p && p['Thương thế']) ? p['Thương thế'].join(' ') : '';
  if (hp <= 0 || /hấp hối|thoi thóp/iu.test(wounds)) penaltyMul *= 0.25;
  else if (hp <= 20 || /trọng thương|đứt kinh mạch|tổn thương bản nguyên/iu.test(wounds)) penaltyMul *= 0.58;
  else if (hp < 50) penaltyMul *= 0.85;

  if (isNum(res['Hồn lực']) && res['Hồn lực'] <= 0) {
    penaltyMul *= 0.24;
    details.push('Cạn kiệt Hồn lực ×0.24');
  }
  combat = Math.max(1, Math.round(combat * penaltyMul));

  return {
    "Thường thái": normal,
    "Thực chiến": combat,
    "Văn bản thường thái": fmtPower(normal),
    "Văn bản thực chiến": fmtPower(combat),
    "Bậc quy đổi": realmLvOfPower(combat),
    "Cảnh giới quy đổi": realmTextOfPower(combat, part),
    "Vùng nhân": {
      "Cơ chuẩn": base,
      "Bản nguyên": mOrigin,
      "Cấu trúc": mBuild,
      "Trạng thái": Math.round((combat / Math.max(1, normal)) * 100) / 100,
      "Chi tiết": details.slice(0, 8),
    },
    "Phụ tải Siêu Thần Khí": superBacklash,
  };
}

/** Hợp toán Dung hợp kỹ đang thi triển */
function applyActiveFusions(root, part) {
  if (!root || !root['Nhân vật chính']) return;
  const hero = root['Nhân vật chính'];
  const allPeople = { [hero['Họ tên'] || 'Nhân vật chính']: hero, ...(root['Nhân vật'] || {}) };
  const applyOne = (who) => {
    if (!who || !who['Chiến lực']) return;
    for (const [fn, fu] of entriesOf(who['Dung hợp kỹ'])) {
      if (!fu || fu['Trạng thái'] !== 'Đang thi triển') continue;
      const tier = inferFusionTier(fn, fu['Phẩm cấp'], fu['Hiệu quả']);
      const fit = clampN(isNum(fu['Độ ăn ý']) ? fu['Độ ăn ý'] : 80, 0, 100);
      const mul = (FUSION_TIER_MUL[tier] || 1.8) * (0.6 + 0.4 * (fit / 100));
      let partnerSum = 0;
      const partners = Array.isArray(fu['Cộng sự']) ? fu['Cộng sự'] : [];
      for (const pn of partners) {
        const partner = allPeople[pn];
        if (partner && partner !== who && partner['Chiến lực']) partnerSum += partner['Chiến lực']['Thực chiến'];
      }
      const fused = partnerSum > 0
        ? Math.round((who['Chiến lực']['Thực chiến'] + partnerSum) * mul)
        : Math.round(who['Chiến lực']['Thực chiến'] * (1 + (mul - 1) * 0.72));
      const shownMul = partnerSum > 0 ? mul : (1 + (mul - 1) * 0.72);
      if (fused > who['Chiến lực']['Thực chiến']) {
        who['Chiến lực']['Thực chiến'] = fused;
        who['Chiến lực']['Văn bản thực chiến'] = fmtPower(fused);
        who['Chiến lực']['Bậc quy đổi'] = realmLvOfPower(fused);
        who['Chiến lực']['Cảnh giới quy đổi'] = realmTextOfPower(fused, part);
        who['Chiến lực']['Vùng nhân']['Trạng thái'] = Math.round((fused / Math.max(1, who['Chiến lực']['Thường thái'])) * 100) / 100;
        who['Chiến lực']['Vùng nhân']['Chi tiết'] = [
          `${partnerSum > 0 ? 'Kỹ năng dung hợp' : 'Tự thể dung hợp'} "${fn}" (${tier} · ×${shownMul.toFixed(1)})`,
          ...(who['Chiến lực']['Vùng nhân']['Chi tiết'] || []),
        ].slice(0, 8);
      }
      break;
    }
  };
  applyOne(hero);
  for (const [, npc] of entriesOf(root['Nhân vật'])) applyOne(npc);
}

// ───────── 3. So sánh tỷ lệ Chiến lực & Động cơ Xúc xắc đối kháng 2d10 ─────────
function comparePower(heroPower, foePower) {
  const hp = Math.max(1, Number(heroPower) || 1);
  const fp = Math.max(1, Number(foePower) || 1);
  const ratio = hp / fp;
  const logR = Math.log10(ratio);
  const deltaP = clampN(Math.round(8 * logR), -24, 24);
  const fmtRatio = ratio >= 100 ? Math.round(ratio) + 'x' : ratio >= 10 ? ratio.toFixed(1) + 'x' : ratio.toFixed(2) + 'x';
  let situation;
  if (ratio >= 30) situation = 'Nghiền ép tuyệt đối';
  else if (ratio >= 10) situation = 'Nghiền ép';
  else if (ratio >= 3.2) situation = 'Áp chế vững';
  else if (ratio >= 1.5) situation = 'Chiếm ưu thế';
  else if (ratio > 0.66) situation = 'Ngang tài ngang sức';
  else if (ratio > 0.31) situation = 'Hơi lép vế';
  else if (ratio > 0.10) situation = 'Bị áp chế';
  else if (ratio > 0.033) situation = 'Bị nghiền ép';
  else situation = 'Tuyệt cảnh cách biệt';

  const stronger = ratio > 1.25 ? 'Nhân vật chính' : ratio < 0.8 ? 'Đối phương' : 'Tương đương';
  const escapeMode = deltaP <= -12;
  const invText = ratio >= 1
    ? `Thực chiến của Nhân vật chính gấp khoảng ${fmtRatio} đối phương`
    : `Thực chiến của đối phương gấp khoảng ${(1 / ratio >= 100 ? Math.round(1 / ratio) : (1 / ratio).toFixed(1))} lần Nhân vật chính`;
  return {
    "Tỷ lệ": ratio >= 0.1 ? Math.round(ratio * 100) / 100 : Math.round(ratio * 100000) / 100000,
    "Văn bản tỷ lệ": fmtRatio,
    "Cục diện": situation,
    "Bên mạnh": stronger,
    "Hiệu chỉnh xúc xắc": deltaP,
    "Chế độ thoát thân": escapeMode,
    "Giải thích": `${invText} (hiệu chỉnh chiến lực xúc xắc ${deltaP >= 0 ? '+' + deltaP : deltaP})`,
  };
}

const COUNTER_PAIRS = Object.freeze([
  [/Quang minh|Thần thánh|Thái dương|Thánh quang/iu, /Hắc ám|Tà ác|Tử linh|Oán linh|Thâm uyên|Quỷ/iu],
  [/Băng|Hàn|Tuyết/iu, /Hỏa|Viêm|Sí/iu],
  [/Chí dương|Thuần dương|Liệt dương/iu, /Chí âm|Cực âm|U minh/iu],
  [/Sinh mệnh|Sáng sinh/iu, /Tử vong|Tịch diệt|Hủy diệt/iu],
  [/Lôi|Lôi đình|Thiên lôi/iu, /Tà|Âm hồn|Tử linh/iu],
]);

function extractSoulAttrs(p) {
  const normal = [], ultimate = [];
  for (const [, w] of entriesOf(p && p['Võ Hồn'])) {
    for (const a of (w && w['Thuộc tính']) || []) {
      if (!a || !a['Tên gọi']) continue;
      const name = normalizeAttrName(a['Tên gọi']);
      if (!name) continue;
      if (!normal.includes(name)) normal.push(name);
      if (a['Cực chí'] && !ultimate.includes(name)) ultimate.push(name);
    }
  }
  return { normal, ultimate };
}

function calcAttrMod(hero, foe) {
  const ha = extractSoulAttrs(hero), fa = extractSoulAttrs(foe);
  let mod = 0;
  const notes = [];
  for (const u of ha.ultimate) {
    if (fa.normal.includes(u) && !fa.ultimate.includes(u)) { mod += 2; notes.push(`Cực trí chi ${u} áp chế đồng thuộc tính +2`); break; }
  }
  for (const u of fa.ultimate) {
    if (ha.normal.includes(u) && !ha.ultimate.includes(u)) { mod -= 2; notes.push(`Bị Cực trí chi ${u} của địch áp chế -2`); break; }
  }
  for (const [rA, rB] of COUNTER_PAIRS) {
    const hUltA = ha.ultimate.some((x) => rA.test(x)), fHasB = fa.normal.some((x) => rB.test(x)), fUltB = fa.ultimate.some((x) => rB.test(x));
    const hUltB = ha.ultimate.some((x) => rB.test(x)), fHasA = fa.normal.some((x) => rA.test(x)), fUltA = fa.ultimate.some((x) => rA.test(x));
    if ((hUltA && fHasB && !fUltB) || (hUltB && fHasA && !fUltA)) { mod += 2; notes.push('Cực trí thuộc tính khắc chế +2'); break; }
    if ((fUltA && ha.normal.some((x) => rB.test(x)) && !hUltB) || (fUltB && ha.normal.some((x) => rA.test(x)) && !hUltA)) { mod -= 2; notes.push('Bị Cực trí thuộc tính của địch khắc chế -2'); break; }
  }
  if (mod === 0) {
    const haCombat = ha.ultimate.filter((u) => !NON_COMBAT_ULT_ATTR_RE.test(u));
    const faCombat = fa.ultimate.filter((u) => !NON_COMBAT_ULT_ATTR_RE.test(u));
    if (haCombat.length && !fa.ultimate.length) {
      mod += 1;
      notes.push(`Cực trí chi ${haCombat[0]} áp chế đối thủ thường +1`);
    } else if (faCombat.length && !ha.ultimate.length) {
      mod -= 1;
      notes.push(`Bị Cực trí chi ${faCombat[0]} của địch áp chế -1`);
    }
  }
  return { mod: clampN(mod, -3, 3), notes };
}

function hasTangFourArts(hero) {
  const arts = Object.keys((hero && hero['Công pháp']) || {}).join(' ');
  let hit = 0;
  for (const re of [/Huyền Thiên Công/iu, /Tử Cực Ma Đồng/iu, /Quỷ Ảnh Mê Tung/iu, /Huyền Ngọc Thủ|Khống Hạc Cầm Long/iu]) if (re.test(arts)) hit += 1;
  return hit >= 3;
}

function resolveDisposableWeapon(stat, tacticWeaponName, userText) {
  const h = (stat && stat['Nhân vật chính']) || {};
  const shells = (h['Trang bị'] && h['Trang bị']['Đạn pháo định trang']) || {};
  const bag = (stat && stat['Hành trang']) || {};
  const query = `${tacticWeaponName || ''} ${userText || ''}`.trim();
  if (!query) return null;

  for (const [sn, sh] of entriesOf(shells)) {
    if (!sh || !(sh['Số lượng'] > 0)) continue;
    if ((tacticWeaponName && tacticWeaponName === sn) || (sn.length >= 2 && query.includes(sn))) {
      const lv = clampN(Math.round(Number(sh['Cấp độ']) || 1), 1, 12);
      return {
        "Hạng mục": 'Đạn pháo định trang', "Tên gọi": sn, "Cấp độ": lv, "Đỉnh": SHELL_PEAK_POWER[lv] || 1000,
        "Phá phòng pháp tắc": lv >= 12, "Rút cạn hồn lực": false, "Đường dẫn kho": 'Đạn pháo định trang',
        "Giải thích": `Đạn pháo hồn đạo định trang cấp ${lv} uy lực đỉnh ${fmtPower(SHELL_PEAK_POWER[lv] || 1000)}`,
      };
    }
  }
  for (const hw of HIDDEN_WEAPONS) {
    if (!hw['Khớp'].test(query)) continue;
    const bagHit = entriesOf(bag).find(([bn, it]) => it && it['Số lượng'] > 0 && hw['Khớp'].test(bn));
    if (!bagHit) continue;
    let peak = hw['Đỉnh'];
    let canPierce = hw['Phá phòng pháp tắc'];
    if (hw['Cần tứ tuyệt'] && !hasTangFourArts(h)) {
      peak = Math.round(peak * 0.15);
      canPierce = false;
    }
    return {
      "Hạng mục": 'Tuyệt thế ám khí', "Tên gọi": bagHit[0], "Đỉnh": peak, "Phá phòng pháp tắc": canPierce, "Rút cạn hồn lực": hw['Rút cạn hồn lực'],
      "Đường dẫn kho": 'Hành trang', "Giải thích": hw['Giải thích'] + (hw['Cần tứ tuyệt'] && !canPierce ? ' (chưa tu thành Đường Môn Tứ Tuyệt, chưa kích hoạt cực cảnh bỏ qua phòng ngự)' : ''),
    };
  }
  return null;
}

const TERRAIN_MOD = Object.freeze({ "Sân nhà đại ưu": 2, "Có chút địa lợi": 1, "Trung lập": 0, "Địa hình bất lợi": -1, "Tuyệt địa bị kìm": -2 });
const INIT_MOD = Object.freeze({ "Đánh lén đắc thủ": 2, "Chiếm trước tiên cơ": 1, "Giao phong bình thường": 0, "Bị tập kích vội": -2, "Rơi vào phục kích": -3 });
const FOE_STATE_MOD = Object.freeze({ "Bình thường": 0, "Khinh địch chủ quan": 2, "Phân tâm bị kìm": 2, "Tử chiến cuồng bạo": -1 });
const TACTIC_META = Object.freeze({
  "Giao phong thường quy": { mod: 0, atkScale: 1, defScale: 1, label: 'Giao phong thường quy' },
  "Dốc toàn lực cường công": { mod: 1, atkScale: 1.25, defScale: 1.25, label: 'Dốc toàn lực cường công (thương tích hai bên tăng, tiêu hao hồn lực gấp đôi)' },
  "Du đấu tích thế": { mod: 0, atkScale: 0.5, defScale: 0.55, poiseNext: 2, label: 'Du đấu tích thế (hiệp này giảm nửa tổn thất, hiệp sau Tích thế +2)' },
  "Tử thủ chống đỡ": { mod: 1, atkScale: 0.2, defScale: 0.45, label: 'Tử thủ chống đỡ (bỏ cường công, ép giảm mạnh thương tích bản thân)' },
  "Át chủ bài sát khí": { mod: 1, atkScale: 1.35, defScale: 1.1, label: 'Át chủ bài sát khí (dốc lực tung đòn quyết định)' },
  "Cưỡng ép đột vây": { mod: 0, atkScale: 0, defScale: 0.7, escape: true, label: 'Cưỡng ép đột vây (kiểm định thoát khỏi chiến trường)' },
});

function roll2d10(rand = Math.random) {
  const d1 = 1 + Math.floor(rand() * 10);
  const d2 = 1 + Math.floor(rand() * 10);
  const crit = d1 === 10 && d2 === 10 ? 2 : d1 === 1 && d2 === 1 ? -2 : 0;
  return { d1, d2, sum: d1 + d2, crit, total: d1 + d2 + crit };
}

/** Tạo ngẫu nhiên thực《Kiểm định xúc xắc đối kháng hiệp này》 (chỉ chạy khi đang giao chiến hoặc người chơi chọn chiến thuật) */
function rollBattleVerdict(stat, opts = {}) {
  const rand = typeof opts.rand === 'function' ? opts.rand : Math.random;
  const userText = String(opts.userText || '');
  const part = (stat && stat['Thời không'] && stat['Thời không']['Phần hiện tại']) || 'Đấu 1';
  const H = (stat && stat['Nhân vật chính']) || {};
  const B = (stat && stat['Chiến đấu']) || {};
  const heroP = (H['Chiến lực'] && H['Chiến lực']['Thực chiến']) || calcPersonPower(H, part)['Thực chiến'];

  let oppName = opts.targetName || null;
  let oppObj = null;
  let linkedNpc = null;
  const oppEntries = entriesOf(B['Đối thủ']);
  if (oppEntries.length) {
    const picked = (B['Chiến thuật'] && B['Chiến thuật']['Mục tiêu'] && B['Đối thủ'][B['Chiến thuật']['Mục tiêu']])
      ? [B['Chiến thuật']['Mục tiêu'], B['Đối thủ'][B['Chiến thuật']['Mục tiêu']]]
      : oppEntries.slice().sort((a, b) => ((b[1]['Chiến lực'] && b[1]['Chiến lực']['Thực chiến']) || 0) - ((a[1]['Chiến lực'] && a[1]['Chiến lực']['Thực chiến']) || 0))[0];
    [oppName, oppObj] = picked;
    linkedNpc = oppObj && oppObj['Hồ sơ'] && stat['Nhân vật'] ? stat['Nhân vật'][oppObj['Hồ sơ']] : null;
  } else if (B['Chiến thuật'] && B['Chiến thuật']['Mục tiêu'] && stat && stat['Nhân vật'] && stat['Nhân vật'][B['Chiến thuật']['Mục tiêu']]) {
    oppName = B['Chiến thuật']['Mục tiêu'];
    linkedNpc = stat['Nhân vật'][oppName];
  } else if (opts.ambushNpc && stat && stat['Nhân vật'] && stat['Nhân vật'][opts.ambushNpc]) {
    oppName = opts.ambushNpc;
    linkedNpc = stat['Nhân vật'][oppName];
  }

  if (!oppObj && !linkedNpc) return null;

  const foeProfile = linkedNpc || oppObj;
  const foeP = (oppObj && oppObj['Chiến lực'] && oppObj['Chiến lực']['Thực chiến'])
    || (linkedNpc && linkedNpc['Chiến lực'] && linkedNpc['Chiến lực']['Thực chiến'])
    || calcPersonPower(foeProfile, part)['Thực chiến'];
  const manualKiller = !!(B['Chiến thuật'] && B['Chiến thuật']['Chỉ lệnh'] === 'Át chủ bài sát khí');

  if (heroP / Math.max(1, foeP) >= 50 && lifeTierOf(foeProfile, part) === 0) {
    return {
      "Chế độ": 'Nghiền ép dọn sân',
      "Hiệp": (Number(B['Hiệp']) || 0) + 1,
      "Tên phe ta": H['Họ tên'] || 'Nhân vật chính',
      "Tên đối phương": oppName,
      "Chiến lực phe ta": heroP,
      "Chiến lực đối phương": foeP,
      "Văn bản tỷ lệ": comparePower(heroP, foeP)['Văn bản tỷ lệ'],
      "Chiến thuật": 'Ra tay nghiền ép',
      "Xúc xắc phe ta": null,
      "Xúc xắc đối phương": null,
      "Chi tiết hiệu chỉnh": [`Chiến lực thực chiến áp đảo hơn 50 lần (${fmtPower(heroP)} vs ${fmtPower(foeP)}), miễn kiểm định một hiệp chế địch`],
      "Điểm thắng ròng": 20,
      "Mức độ": 'Càn quét áp đảo',
      "Trừ máu địch": [50, 100],
      "Trừ máu phe ta": [0, 0],
      "Sát khí đã dùng": null,
      "Chủ động sát khí": false,
    };
  }

  const tacKey = (B['Chiến thuật'] && TACTIC_META[B['Chiến thuật']['Chỉ lệnh']]) ? B['Chiến thuật']['Chỉ lệnh'] : (opts.forceEscape ? 'Cưỡng ép đột vây' : 'Giao phong thường quy');
  const tac = TACTIC_META[tacKey];
  const weapon = resolveDisposableWeapon(stat, B['Chiến thuật'] && B['Chiến thuật']['Sát khí'], userText);
  const effHeroP = weapon ? Math.max(heroP, weapon['Đỉnh']) : heroP;

  const cmp = comparePower(effHeroP, foeP);
  const mods = [];
  let myMod = 0;

  mods.push(`Tỷ lệ chiến lực ${cmp['Văn bản tỷ lệ']} (ΔP ${cmp['Hiệu chỉnh xúc xắc'] >= 0 ? '+' + cmp['Hiệu chỉnh xúc xắc'] : cmp['Hiệu chỉnh xúc xắc']})`);
  if (weapon) mods.push(`Động dụng ${weapon['Hạng mục']} "${weapon['Tên gọi']}" (đỉnh ${fmtPower(weapon['Đỉnh'])})`);

  const press = oppObj && oppObj['Áp chế huyết mạch'];
  if (press && press['Phương hướng']) {
    const pm = press['Uy áp'] ? 1 : Math.min(3, Math.max(1, press['Chênh lệch'] || 1));
    if (press['Phương hướng'] === 'Ta áp chế đối phương') { myMod += pm; mods.push(`${press['Uy áp'] ? 'Uy áp huyết mạch' : 'Áp chế huyết mạch'} +${pm}`); }
    else { myMod -= pm; mods.push(`Chịu ${press['Uy áp'] ? 'uy áp' : 'áp chế'} huyết mạch -${pm}`); }
  }
  const attr = calcAttrMod(H, foeProfile);
  if (attr.mod !== 0) { myMod += attr.mod; mods.push(...attr.notes); }

  const allyCnt = 1 + (Array.isArray(B['Phe ta']) ? B['Phe ta'].filter((n) => n && n !== H['Họ tên']).length : 0);
  const foeCnt = Math.max(1, oppEntries.length);
  if (allyCnt > foeCnt) { const m = Math.min(3, allyCnt - foeCnt); myMod += m; mods.push(`Phe ta ${allyCnt} đánh ${foeCnt} hợp kích +${m}`); }
  else if (foeCnt > allyCnt) { const m = Math.min(3, foeCnt - allyCnt); myMod -= m; mods.push(`Lấy ${allyCnt} địch ${foeCnt} bị vây -${m}`); }

  if (stat && stat['Cốt lõi tự sự'] && stat['Cốt lõi tự sự']['Cốt lõi'] === 'Tố Giảm Cầu Không' && isNum(stat['Cốt lõi tự sự']['Độ Không']) && stat['Cốt lõi tự sự']['Độ Không'] >= 25) {
    const km = Math.min(3, Math.floor(stat['Cốt lõi tự sự']['Độ Không'] / 30));
    if (km > 0) { myMod += km; mods.push(`Tố Giảm Cầu Không · Trừng minh sơ hở +${km}`); }
  }
  if (isNum(B['Tích thế']) && B['Tích thế'] > 0) {
    const poise = clampN(B['Tích thế'], 0, 4);
    myMod += poise;
    mods.push(`Du đấu tích thế hiệp trước +${poise}`);
  }
  if (tac.mod !== 0) { myMod += tac.mod; mods.push(`${tacKey} +${tac.mod}`); }

  const sit = B['Thế trận'] || {};
  const roundNo = (Number(B['Hiệp']) || 0) + 1;
  const terM = TERRAIN_MOD[sit['Địa lợi']] || 0;
  if (terM !== 0) { myMod += terM; mods.push(`Địa lợi · ${sit['Địa lợi']} ${terM > 0 ? '+' + terM : terM}`); }
  if (roundNo === 1) {
    const iniM = INIT_MOD[sit['Tiên thủ']] || 0;
    if (iniM !== 0) { myMod += iniM; mods.push(`Tiên thủ hiệp đầu · ${sit['Tiên thủ']} ${iniM > 0 ? '+' + iniM : iniM}`); }
  }
  const fsM = FOE_STATE_MOD[sit['Trạng thái địch']] || 0;
  if (fsM !== 0) { myMod += fsM; mods.push(`Địch ${sit['Trạng thái địch']} ${fsM > 0 ? '+' + fsM : fsM}`); }

  const myRoll = roll2d10(rand);
  const foeRoll = roll2d10(rand);

  if (weapon && weapon['Phá phòng pháp tắc'] && cmp['Hiệu chỉnh xúc xắc'] <= -6) {
    const spiritLv = SPIRIT_REALMS.indexOf((H['Tinh thần lực'] && H['Tinh thần lực']['Cảnh giới']) || '');
    const eyeMod = (H['Tinh thần lực'] && H['Tinh thần lực']['Thần thức'] ? 4 : Math.max(0, spiritLv - 2)) + (FOE_STATE_MOD[sit['Trạng thái địch']] || 0) + (roundNo === 1 ? 2 : 0);
    const foeGuard = lifeTierOf(foeProfile, part) >= 2 ? 6 : lifeTierOf(foeProfile, part) >= 1 ? 3 : 1;
    const pierceNet = (myRoll.total + eyeMod) - (foeRoll.total + foeGuard);
    mods.push(`Kiểm định xuyên thấu phá phòng pháp tắc (đồng thuật tinh thần +${eyeMod} vs cảnh giác hộ thể địch +${foeGuard})`);
    const foeIsGod = lifeTierOf(foeProfile, part) >= 1;
    const hit = pierceNet >= 0;
    return {
      "Chế độ": 'Phá phòng pháp tắc',
      "Hiệp": roundNo,
      "Tên phe ta": H['Họ tên'] || 'Nhân vật chính',
      "Tên đối phương": oppName,
      "Chiến lực phe ta": heroP,
      "Chiến lực đối phương": foeP,
      "Văn bản tỷ lệ": cmp['Văn bản tỷ lệ'],
      "Chiến thuật": `${tacKey} · ${weapon['Tên gọi']}`,
      "Xúc xắc phe ta": myRoll,
      "Xúc xắc đối phương": foeRoll,
      "Chi tiết hiệu chỉnh": mods,
      "Điểm thắng ròng": pierceNet,
      "Mức độ": hit ? 'Phá phòng trọng thương' : 'Phá phòng chệch hướng',
      "Trừ máu địch": hit ? [15, 32] : [0, 5],
      "Khí huyết tối thiểu địch": foeIsGod ? 50 : 1,
      "Trừ máu phe ta": hit ? [0, 20] : [15, 45],
      "Sát khí đã dùng": weapon,
      "Chủ động sát khí": manualKiller,
      "Tích thế hiệp sau": 0,
    };
  }

  const totalAdv = cmp['Hiệu chỉnh xúc xắc'] + myMod;
  if (tac.escape || totalAdv <= -12) {
    let escMod = clampN(Math.round(totalAdv * 0.25), -6, 4);
    const activeW = activeSoul(H);
    if (activeW && /Mẫn công|Không gian|Phi hành/iu.test(`${activeW['Hệ'] || ''} ${(activeW['Thuộc tính'] || []).map((a) => a['Tên gọi']).join(' ')}`)) {
      escMod += 2;
      mods.push('Mẫn công / Không gian cơ động đột vây +2');
    }
    if (/Quỷ Ảnh Mê Tung|Thuấn Di|Truyền tống không gian|Hãn Hải Càn Khôn Tráo|Ẩn thân/iu.test(Object.keys(H['Công pháp'] || {}).join(' ') + ' ' + userText)) {
      escMod += 2;
      mods.push('Thân pháp bí bảo yểm trợ +2');
    }
    const escNet = (myRoll.total + escMod) - foeRoll.total;
    let tier, myLoss;
    if (escNet >= 2) { tier = 'Thoát thân thành công'; myLoss = [0, 18]; }
    else if (escNet >= -4) { tier = 'Khổ chiến cầm cự'; myLoss = [12, 35]; }
    else { tier = 'Đột vây trúng thương'; myLoss = [30, 75]; }
    if (!tac.escape) mods.push('Chênh lệch thực lực quá 30 lần: tự động chuyển sang kiểm định sinh cơ thoát thân');
    return {
      "Chế độ": 'Kiểm định thoát thân',
      "Hiệp": roundNo,
      "Tên phe ta": H['Họ tên'] || 'Nhân vật chính',
      "Tên đối phương": oppName,
      "Chiến lực phe ta": effHeroP,
      "Chiến lực đối phương": foeP,
      "Văn bản tỷ lệ": cmp['Văn bản tỷ lệ'],
      "Chiến thuật": tac.escape ? 'Cưỡng ép đột vây' : 'Tuyệt cảnh chu toàn',
      "Xúc xắc phe ta": myRoll,
      "Xúc xắc đối phương": foeRoll,
      "Chi tiết hiệu chỉnh": mods,
      "Điểm thắng ròng": escNet,
      "Mức độ": tier,
      "Trừ máu địch": [0, 3],
      "Trừ máu phe ta": myLoss,
      "Sát khí đã dùng": weapon,
      "Chủ động sát khí": manualKiller,
      "Tích thế hiệp sau": 0,
    };
  }

  let net = (myRoll.total + totalAdv) - foeRoll.total;
  if (cmp['Hiệu chỉnh xúc xắc'] <= -6) net = Math.min(net, 3);
  else if (cmp['Hiệu chỉnh xúc xắc'] <= -4) net = Math.min(net, 8);

  let tier, foeLoss, myLoss;
  if (net >= 9) {
    tier = 'Càn quét áp đảo'; foeLoss = [35, 100]; myLoss = [0, 5];
  } else if (net >= 4) {
    tier = 'Chiếm ưu phá phòng'; foeLoss = [15, 35]; myLoss = [0, 10];
  } else if (net >= -3) {
    tier = 'Cân bằng ăn miếng trả miếng'; foeLoss = [5, 18]; myLoss = [5, 18];
  } else if (net >= -8) {
    tier = 'Bị đẩy lùi trúng thương'; foeLoss = [0, 10]; myLoss = [15, 35];
  } else {
    tier = 'Thất bại trọng thương'; foeLoss = [0, 5]; myLoss = [35, 85];
  }

  const scaleRange = ([lo, hi], k) => [Math.round(lo * k), Math.min(100, Math.round(hi * k))];
  foeLoss = scaleRange(foeLoss, tac.atkScale);
  myLoss = scaleRange(myLoss, tac.defScale);

  return {
    "Chế độ": 'Đối kháng trực diện',
    "Hiệp": roundNo,
    "Tên phe ta": H['Họ tên'] || 'Nhân vật chính',
    "Tên đối phương": oppName,
    "Chiến lực phe ta": effHeroP,
    "Chiến lực đối phương": foeP,
    "Văn bản tỷ lệ": cmp['Văn bản tỷ lệ'],
    "Chiến thuật": tacKey,
    "Xúc xắc phe ta": myRoll,
    "Xúc xắc đối phương": foeRoll,
    "Chi tiết hiệu chỉnh": mods,
    "Điểm thắng ròng": net,
    "Mức độ": tier,
    "Trừ máu địch": foeLoss,
    "Trừ máu phe ta": myLoss,
    "Sát khí đã dùng": weapon,
    "Chủ động sát khí": manualKiller,
    "Tích thế hiệp sau": tac.poiseNext ? clampN((Number(B['Tích thế']) || 0) + tac.poiseNext, 0, 4) : 0,
  };
}

function formatVerdictPrompt(v) {
  if (!v) return '';
  const dH = v['Xúc xắc phe ta'], dF = v['Xúc xắc đối phương'];
  const diceLine = dH && dF
    ? `Phe ta 2d10 [${dH.d1}+${dH.d2}${dH.crit ? (dH.crit > 0 ? ' Song thập đại vận+2' : ' Song nhất thất thủ-2') : ''}] vs Địch 2d10 [${dF.d1}+${dF.d2}${dF.crit ? (dF.crit > 0 ? ' +2' : ' -2') : ''}]｜Điểm thắng ròng ${v['Điểm thắng ròng'] >= 0 ? '+' + v['Điểm thắng ròng'] : v['Điểm thắng ròng']}`
    : 'Chênh lệch áp đảo, miễn kiểm định';
  const lines = [
    '<Kiểm định xúc xắc đối kháng hiệp này>',
    `【Xúc xắc đối kháng 2d10 · Hiệp ${v['Hiệp']} · ${v['Chế độ']}】`,
    `- Đối trận: ${v['Tên phe ta']} (Thực chiến ${fmtPower(v['Chiến lực phe ta'])}) vs ${v['Tên đối phương']} (Thực chiến ${fmtPower(v['Chiến lực đối phương'])}, tỷ lệ ${v['Văn bản tỷ lệ']})｜Chiến thuật: ${v['Chiến thuật']}`,
    `- Gieo xúc xắc: ${diceLine}`,
    `- Hiệu chỉnh: ${(v['Chi tiết hiệu chỉnh'] || []).join('; ')}`,
    `- Mức độ giao phong hiệp này: 【${v['Mức độ']}】 (tham khảo tổn thất: Khí huyết địch khoảng −${v['Trừ máu địch'][0]}%～${v['Trừ máu địch'][1]}%${v['Khí huyết tối thiểu địch'] ? ` [thân thần chân chính giữ tối thiểu ${v['Khí huyết tối thiểu địch']}%]` : ''}, Khí huyết phe ta khoảng −${v['Trừ máu phe ta'][0]}%～${v['Trừ máu phe ta'][1]}%).`,
    '- Quy tắc tự sự & thu chiến: Nếu hiệp này đôi bên tiếp tục giao thủ, hãy tham khảo mức độ xúc xắc và tỷ lệ chiến lực trên để miêu tả diễn biến công thủ và biến động tài nguyên/thương thế; nếu kịch bản đã phân thắng bại, thoát vây, đình chiến, giảng hòa hoặc chuyển sang đi đường thường ngày, chỉ cần đổi /Chiến đấu/Đang giao chiến thành false và dọn sạch /Chiến đấu/Đối thủ là thu chiến không tổn thất.',
  ];
  if (v['Sát khí đã dùng']) {
    lines.push(`- Nhắc tiêu hao át chủ bài: Nếu lượt này thực sự kích phát "${v['Sát khí đã dùng']['Tên gọi']}", hãy đồng bộ trừ số lượng trong kho${v['Sát khí đã dùng']['Rút cạn hồn lực'] ? ' và đưa Hồn lực nhân vật chính về 0' : ''}.`);
  }
  lines.push('</Kiểm định xúc xắc đối kháng hiệp này>');
  return lines.join('\n');
}

// ───────── 4. settleBattleDice: ghi sổ xúc xắc đối kháng (tiến hiệp/tích thế, khấu trừ đạn dược; không khóa máu, không cấm thu chiến) ─────────
function settleBattleDice(prev, next, verdict) {
  if (!next || !isObj(next['Nhân vật chính']) || !isObj(next['Chiến đấu'])) return null;
  const H = next['Nhân vật chính'];
  const prevH = (prev && prev['Nhân vật chính']) || {};
  const B = next['Chiến đấu'];
  const prevB = (prev && prev['Chiến đấu']) || {};
  if (!verdict) {
    B['Phán quyết'] = null;
    return null;
  }

  const hpField = (next['Thời không'] && next['Thời không']['Tầng thời gian'] === 'Thế giới ảo') ? 'Khí huyết hình chiếu' : 'Khí huyết';
  const getHp = (p) => {
    const r = (p && p['Tài nguyên']) || {};
    return isNum(r[hpField]) ? r[hpField] : isNum(r['Khí huyết']) ? r['Khí huyết'] : 100;
  };

  let fought = !!B['Đang giao chiến'];
  if (!fought) {
    const oppName = verdict['Tên đối phương'];
    const heroHurt = getHp(H) < getHp(prevH);
    const prevOpp = (prevB['Đối thủ'] && prevB['Đối thủ'][oppName]) || (prev && prev['Nhân vật'] && prev['Nhân vật'][oppName]) || null;
    const curOpp = (B['Đối thủ'] && B['Đối thủ'][oppName]) || (next['Nhân vật'] && next['Nhân vật'][oppName]) || null;
    const foeHurt = prevOpp && curOpp && getHp(curOpp) < getHp(prevOpp);
    const foeDefeated = !!(oppName && prev && prev['Nhân vật'] && (oppName in prev['Nhân vật']) && !(oppName in (next['Nhân vật'] || {})));
    fought = !!(heroHurt || foeHurt || foeDefeated);
  }

  B['Chiến thuật'] = null;
  if (!fought) {
    B['Hiệp'] = 0;
    B['Tích thế'] = 0;
    B['Phán quyết'] = null;
    return null;
  }

  const wp = verdict['Chủ động sát khí'] ? verdict['Sát khí đã dùng'] : null;
  if (wp) {
    if (wp['Đường dẫn kho'] === 'Đạn pháo định trang') {
      const prevCnt = (prevH['Trang bị'] && prevH['Trang bị']['Đạn pháo định trang'] && prevH['Trang bị']['Đạn pháo định trang'][wp['Tên gọi']] && prevH['Trang bị']['Đạn pháo định trang'][wp['Tên gọi']]['Số lượng']) || 0;
      const curSh = H['Trang bị'] && H['Trang bị']['Đạn pháo định trang'] && H['Trang bị']['Đạn pháo định trang'][wp['Tên gọi']];
      if (curSh && curSh['Số lượng'] >= prevCnt && prevCnt > 0) {
        curSh['Số lượng'] = prevCnt - 1;
        if (curSh['Số lượng'] <= 0) delete H['Trang bị']['Đạn pháo định trang'][wp['Tên gọi']];
      }
    } else if (wp['Đường dẫn kho'] === 'Hành trang') {
      const prevCnt = (prev && prev['Hành trang'] && prev['Hành trang'][wp['Tên gọi']] && prev['Hành trang'][wp['Tên gọi']]['Số lượng']) || 0;
      const curIt = next['Hành trang'] && next['Hành trang'][wp['Tên gọi']];
      if (curIt && curIt['Số lượng'] >= prevCnt && prevCnt > 0) {
        curIt['Số lượng'] = prevCnt - 1;
        if (curIt['Số lượng'] <= 0) delete next['Hành trang'][wp['Tên gọi']];
      }
    }
    if (wp['Rút cạn hồn lực'] && H['Tài nguyên'] && H['Tài nguyên']['Hồn lực'] > 0) {
      H['Tài nguyên']['Hồn lực'] = 0;
    }
  }

  if (B['Đang giao chiến']) {
    B['Hiệp'] = verdict['Hiệp'];
    B['Tích thế'] = verdict['Tích thế hiệp sau'] || 0;
  } else {
    B['Hiệp'] = 0;
    B['Tích thế'] = 0;
  }
  B['Phán quyết'] = JSON.parse(JSON.stringify(verdict));
  return null;
}


const CN_DIGIT = '0123456789';
// Chữ số từ 0–9999 (đủ dùng để hiển thị niên hạn, điểm số)
function cnSmall(n) {
  n = Math.floor(n);
  if (n === 0) return 'không';
  const units = [['nghìn ', 1000], ['trăm ', 100], ['mươi ', 10]];
  let out = '', zero = false;
  for (const [u, base] of units) {
    const d = Math.floor(n / base) % 10;
    if (d) { if (zero) out += 'lẻ '; out += (d === 1 && u === 'mươi ' && !out ? '' : CN_DIGIT[d]) + u; zero = false; }
    else if (out) zero = true;
  }
  const last = n % 10;
  if (last) out += (zero ? 'lẻ ' : '') + CN_DIGIT[last];
  return out;
}
function cnNumber(n) {
  n = Math.round(n);
  if (n < 10000) return cnSmall(n);
  const wan = Math.floor(n / 10000), rest = n % 10000;
  if (wan >= 10000) return cnNumber(Math.floor(wan / 10000)) + ' ức ' + (wan % 10000 ? cnSmall(wan % 10000) + ' vạn ' : '');
  return cnSmall(wan) + ' vạn ' + (rest ? (rest < 1000 ? 'lẻ ' : '') + cnSmall(rest) : '');
}

// "3.2 vạn" "mười vạn năm" "32000" "hai mươi vạn" → số; không nhận ra trả về null
const CN_VAL = { 'không': 0, 'linh': 0, 'lẻ': 0, 'một': 1, 'mốt': 1, 'hai': 2, 'lưỡng': 2, 'ba': 3, 'bốn': 4, 'tư': 4, 'năm': 5, 'lăm': 5, 'sáu': 6, 'bảy': 7, 'tám': 8, 'chín': 9, 'nhất': 1, 'nhị': 2, 'nhì': 2, 'tam': 3, 'tứ': 4, 'ngũ': 5, 'lục': 6, 'thất': 7, 'bát': 8, 'cửu': 9 };
// Tách theo TỪ (tiếng Việt viết cách nhau bằng dấu cách), không duyệt từng ký tự như chữ Hán.
// "ba" "mười hai" "hai mươi lăm" "một vạn ba nghìn" "một trăm linh năm" → số; không nhận ra trả về null
function parseCnInt(s) {
  const toks = String(s).toLowerCase().split(/\s+/u).filter(Boolean);
  let total = 0, section = 0, num = 0, seen = false;
  for (const t of toks) {
    if (t in CN_VAL) { num = CN_VAL[t]; seen = true; }
    else if (t === 'mười' || t === 'mươi' || t === 'thập') { section += (num || 1) * 10; num = 0; seen = true; }
    else if (t === 'trăm' || t === 'bách') { section += (num || 1) * 100; num = 0; seen = true; }
    else if (t === 'nghìn' || t === 'ngàn') { section += (num || 1) * 1000; num = 0; seen = true; }
    else if (t === 'vạn') { total += (section + num || 1) * 1e4; section = 0; num = 0; seen = true; }
    else if (t === 'triệu') { total += (section + num || 1) * 1e6; section = 0; num = 0; seen = true; }
    else if (t === 'ức') { total = (total + section + num || 1) * 1e8; section = 0; num = 0; seen = true; }
    else return null;
  }
  return seen ? total + section + num : null;
}
// "3.2 vạn" "mười vạn năm" "32000" "hai mươi vạn" → số; không nhận ra trả về null
function parseAmount(v) {
  if (isNum(v)) return v;
  if (typeof v !== 'string') return null;
  const s = v.replace(/[０-９]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0xFEE0)).replace(/[,，]/g, '').replace(/\s+/g, ' ').trim()
    .replace(/\s*(?:chữ\s*đấu\s*khải|chữ|字斗铠|字|cấp|điểm|%|％)$/iu, '').replace(/(?<=\d)\s*năm$/iu, '').replace(/\s+năm$/iu, (m, off, str) => (/(?:^|\s)(?:linh|lẻ)$/iu.test(str.slice(0, off)) ? m : '')).replace(/^(?:khoảng|gần|hơn|xấp xỉ|ước chừng)\s+/iu, '');
  if (!s) return null;
  let m = s.match(/^(-?\d+(?:\.\d+)?)\s*(nghìn|ngàn|vạn|triệu|ức)?$/iu);
  if (m) {
    const u = (m[2] || '').toLowerCase();
    const mul = u === 'nghìn' || u === 'ngàn' ? 1e3 : u === 'vạn' ? 1e4 : u === 'triệu' ? 1e6 : u === 'ức' ? 1e8 : 1;
    return Number(m[1]) * mul;
  }
  m = s.match(/^(-?\d+(?:\.\d+)?)\s*vạn\s*(\d+)$/iu);
  if (m) return Number(m[1]) * 1e4 + Number(m[2]);
  return parseCnInt(s);
}

// ───────── Ngày Đấu La Lịch ─────────
// Khóa ngày = năm×10000 + tháng×100 + ngày; "Trước N năm" là năm âm. Chỉ dùng để so sánh trước sau.
// Ngày Đấu La Lịch: cách viết chuẩn là “Ngày 11 tháng 03 năm 2644 Đấu La lịch” / “Ngày 07 tháng 06 năm 97346 trước Đấu La lịch”;
// khoảng thời gian: “Ngày 07 tháng 06 năm 97346 trước Đấu La lịch đến ngày 06 tháng 06 năm 2655”. Vẫn đọc được các kiểu cũ (“Đấu La Lịch 2644 năm 03 tháng 11 ngày”).
function parseViDate(text) {
  const raw = String(text == null ? '' : text).replace(/[０-９]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0xFEE0)).trim();
  const mCn = raw.replace(/\s+/g, '').replace(/^斗罗历/u, '').match(/^(前)?(\d{1,9})年(\d{1,2})月(\d{1,2})日$/u);
  if (mCn) return { bc: !!mCn[1], y: +mCn[2], m: +mCn[3], d: +mCn[4] };
  const s = raw.replace(/\s+/g, ' ').toLowerCase();
  if (!/^(?:đấu la lịch\s*)?(?:trước|ngày|tháng|năm|\d)/u.test(s)) return null;
  const bc = /trước/u.test(s);
  let m;
  if ((m = s.match(/ngày\s*(\d{1,2})\s*tháng\s*(\d{1,2})\s*năm\s*(\d{1,9})/u))) return { bc, y: +m[3], m: +m[2], d: +m[1] };
  if ((m = s.match(/tháng\s*(\d{1,2})\s*năm\s*(\d{1,9})/u))) return { bc, y: +m[2], m: +m[1], d: null };
  if ((m = s.match(/năm\s*(\d{1,9})\s*tháng\s*(\d{1,2})\s*ngày\s*(\d{1,2})/u))) return { bc, y: +m[1], m: +m[2], d: +m[3] };
  if ((m = s.match(/năm\s*(\d{1,9})\s*ngày\s*(\d{1,2})\s*tháng\s*(\d{1,2})/u))) return { bc, y: +m[1], m: +m[3], d: +m[2] };
  if ((m = s.match(/(\d{1,9})\s*năm\s*(\d{1,2})\s*tháng\s*(\d{1,2})\s*ngày/u))) return { bc, y: +m[1], m: +m[2], d: +m[3] };
  if ((m = s.match(/(\d{1,9})\s*năm\s*(\d{1,2})\s*tháng/u))) return { bc, y: +m[1], m: +m[2], d: null };
  if ((m = s.match(/(\d{1,9})\s*năm/u))) return { bc, y: +m[1], m: null, d: null };
  if ((m = s.match(/năm\s*(\d{1,9})/u))) return { bc, y: +m[1], m: null, d: null };
  return null;
}
function dateKey(text) {
  if (isNum(text)) return Math.trunc(text);
  if (typeof text !== 'string') return null;
  const p = parseViDate(text);
  if (!p) return null;
  const y = (p.bc ? -1 : 1) * p.y, mo = p.m || 1, d = p.d || 1;
  if (mo < 1 || mo > 12 || d < 1 || d > 31) return null;
  return y * 10000 + mo * 100 + d;
}
function splitKey(k) {
  const y = Math.floor(k / 10000), md = k - y * 10000;
  return [y, Math.floor(md / 100), md % 100];
}
const pad2 = (n) => String(n).padStart(2, '0');
function fmtKey(k) {
  const [y, m, d] = splitKey(k);
  return 'ngày ' + pad2(d) + ' tháng ' + pad2(m) + ' năm ' + Math.abs(y) + (y < 0 ? ' trước' : '');
}
const fmtDate = (k) => 'N' + fmtKey(k).slice(1) + ' Đấu La lịch';
const fmtRange = (a, b) => (a === b ? fmtDate(a) : fmtDate(a) + ' đến ' + fmtKey(b));
// Đổi qua lại giữa khóa ngày và số thứ tự ngày dương lịch (dùng tính bộ đếm ngược Tử kiếp, thời hạn sau khai cuộc)
function dayNo(k) {
  const [y0, m, d] = splitKey(k);
  const y = y0 - (m <= 2 ? 1 : 0), era = Math.floor(y / 400), yoe = y - era * 400;
  const doy = Math.floor((153 * ((m + 9) % 12) + 2) / 5) + d - 1;
  return era * 146097 + yoe * 365 + Math.floor(yoe / 4) - Math.floor(yoe / 100) + doy;
}
function keyOfDay(n) {
  const era = Math.floor(n / 146097), doe = n - era * 146097;
  const yoe = Math.floor((doe - Math.floor(doe / 1460) + Math.floor(doe / 36524) - Math.floor(doe / 146096)) / 365);
  const doy = doe - (365 * yoe + Math.floor(yoe / 4) - Math.floor(yoe / 100)), mp = Math.floor((5 * doy + 2) / 153);
  const d = doy - Math.floor((153 * mp + 2) / 5) + 1, m = mp < 10 ? mp + 3 : mp - 9;
  return (yoe + era * 400 + (m <= 2 ? 1 : 0)) * 10000 + m * 100 + d;
}
const addDays = (k, n) => keyOfDay(dayNo(k) + n);

const PARTS = Object.freeze(['Đấu 1', 'Đấu 2', 'Thần Giới', 'Đấu 3']);
const PART_START = Object.freeze({ "Đấu 1": 26310101, "Đấu 2": 126310101, "Thần Giới": 224450101, "Đấu 3": 226310101 });

const ALIAS = Object.freeze({
  "Tầng thời gian": { "Hiện thực": 'Lịch sử thực tế', "Chân thực": 'Lịch sử thực tế', "Lịch sử": 'Lịch sử thực tế', "Thế giới chính": 'Lịch sử thực tế', "Đấu La Đại Lục": 'Lịch sử thực tế', "Ảo": 'Thế giới ảo', "Thăng Linh Đài": 'Thế giới ảo', "Mộng cảnh": 'Huyễn cảnh', "Huyễn tượng": 'Huyễn cảnh', "Bí cảnh": 'Tiểu thế giới' },
  "Trạng thái sự kiện": { "Xảy ra": 'Đã xảy ra', "Đã hoàn thành": 'Đã xảy ra', "Hoàn thành": 'Đã xảy ra', "Viết lại": 'Đã sửa đổi', "Bị viết lại": 'Đã sửa đổi', "Sẽ không xảy ra": 'Không thể xảy ra', "Hủy bỏ": 'Không thể xảy ra', "Không thể xảy ra": 'Không thể xảy ra', "Chờ xảy ra": 'Chưa xảy ra', "Đang diễn ra": 'Chưa xảy ra' },
  "Trạng thái hồ điệp": { "Khuếch tán": 'Khuếch tán', "Đang khuếch tán": 'Khuếch tán', "Đang diễn ra": 'Khuếch tán', "Thu hẹp": 'Thu hẹp', "Đang thu hẹp": 'Thu hẹp', "Đã thu hẹp": 'Thu hẹp' },
  "Phạm vi ảnh hưởng": { "Thiên": 'Bản thiên', "Phần": 'Bản phần', "Bản bộ": 'Bản phần', "Vĩnh viễn": 'Xuyên phần', "Toàn cục": 'Xuyên phần' },
  "Xuất thân": { "Người": 'Nhân loại', "Kẻ ngoại lai": 'Nhân loại', "Thú": 'Hồn thú', "Hồn thú hóa hình": 'Hồn thú' },
  "Lai lịch": { "Thổ dân": 'Thổ dân', "Bản địa": 'Thổ dân', "Người bản địa": 'Thổ dân', "Xuyên không": 'Người xuyên không', "Kẻ ngoại lai": 'Người xuyên không', "Người trùng sinh": 'Người xuyên không' },
  "Hình thái": { "Thân người": 'Hình người', "Hóa hình": 'Hình người', "Bản thể": 'Thân thú', "Dạng thú": 'Thân thú' },
  "Hình thái Võ Hồn": {
    "Khí": 'Khí Võ Hồn', "Thú": 'Thú Võ Hồn',
    "Thực vật": 'Thực Vật Võ Hồn', "Thực Vật": 'Thực Vật Võ Hồn', "Thảo mộc": 'Thực Vật Võ Hồn', "Hệ thực vật": 'Thực Vật Võ Hồn',
    "Nguyên tố": 'Nguyên Tố Võ Hồn', "Nguyên Tố": 'Nguyên Tố Võ Hồn', "Hệ nguyên tố": 'Nguyên Tố Võ Hồn',
    "Bản thể": 'Bản Thể Võ Hồn', "Bản Thể": 'Bản Thể Võ Hồn', "Võ Hồn thân thể": 'Bản Thể Võ Hồn',
    "Thần tứ": 'Thần Tứ Võ Hồn', "Thần Tứ": 'Thần Tứ Võ Hồn', "Võ Hồn thần cấp": 'Thần Tứ Võ Hồn', "Võ Hồn truyền thừa": 'Thần Tứ Võ Hồn',
    "Huyết mạch Hồn hoàn": 'Huyết mạch',
    "器": 'Khí Võ Hồn', "器武魂": 'Khí Võ Hồn', "兽": 'Thú Võ Hồn', "兽武魂": 'Thú Võ Hồn',
    "植物": 'Thực Vật Võ Hồn', "植物武魂": 'Thực Vật Võ Hồn', "元素": 'Nguyên Tố Võ Hồn', "元素武魂": 'Nguyên Tố Võ Hồn',
    "本体": 'Bản Thể Võ Hồn', "本体武魂": 'Bản Thể Võ Hồn', "神赐": 'Thần Tứ Võ Hồn', "神赐武魂": 'Thần Tứ Võ Hồn', "血脉魂环": 'Huyết mạch'
  },
  "Phẩm chất": {
    "Phế Võ Hồn": 'Phế', "Bình thường": 'Phổ thông', "Tốt": 'Ưu tú', "Đỉnh tiêm": 'Đỉnh cấp', "Võ Hồn đỉnh cấp": 'Đỉnh cấp', "Thần": 'Thần cấp', "Thần phẩm": 'Thần cấp',
    "Siêu thần": 'Siêu Thần cấp', "Siêu Thần": 'Siêu Thần cấp', "Siêu Thần phẩm": 'Siêu Thần cấp', "Võ Hồn Siêu Thần": 'Siêu Thần cấp', "Thần Vương cấp": 'Siêu Thần cấp',
    "废": 'Phế', "普通": 'Phổ thông', "优秀": 'Ưu tú', "顶级": 'Đỉnh cấp', "神级": 'Thần cấp', "超神": 'Siêu Thần cấp', "超神级": 'Siêu Thần cấp'
  },
  "Chân thân": { "Không có": 'Chưa sở hữu', "Khả dụng": 'Có thể dùng', "Đã sở hữu": 'Có thể dùng', "Sở hữu": 'Có thể dùng', "Triển khai": 'Đang triển khai', "Đang sử dụng": 'Đang triển khai' },
  "Trạng thái lĩnh vực": { "Thu": 'Thu lại', "Chưa triển khai": 'Thu lại', "Triển khai": 'Đang triển khai', "Mở": 'Đang triển khai' },
  "Tầng bậc": { "Thần": 'Thần cấp', "Lĩnh vực thần cấp": 'Thần cấp' },
  "Loại hiệu quả": { "Tăng ích": 'Gia thành', "Nâng cao": 'Gia thành', "Tăng phúc": 'Gia thành', "Giảm ích": 'Hạn chế', "Suy yếu": 'Hạn chế', "Áp chế": 'Hạn chế', "Bảo để": 'Bảo đáy', "Giới hạn dưới": 'Bảo đáy', "Giới hạn trên": 'Giới hạn trên', "Phong ấn": 'Giới hạn trên' },
  "Căn cứ thiết lập": { "Nguyên tác": 'Nguyên văn', "Suy đoán": 'Suy định', "Suy luận": 'Suy định', "Tự định": 'Quy tắc thẻ này', "Sáng tác gốc": 'Quy tắc thẻ này' },
  "Trạng thái Đấu khải": { "Trang bị": 'Đang trang bị', "Đang mặc": 'Đang trang bị', "Mặc giáp": 'Đang trang bị', "Thu": 'Thu lại', "Chưa trang bị": 'Thu lại' },
  "Giới tính": { "Nam": 'Nam', "Nữ": 'Nữ', "男性": 'Nam', "女性": 'Nữ', "男": 'Nam', "女": 'Nữ' },
  "Phẩm cấp khí vận": { "Thất thải": 'Thải', "Cầu vồng": 'Thải', "彩": 'Thải', "彩色": 'Thải', "七彩": 'Thải', "Vàng kim": 'Kim', "Kim sắc": 'Kim', "金": 'Kim', "金色": 'Kim', "Đỏ thắm": 'Đỏ', "Hồng": 'Đỏ', "红": 'Đỏ', "红色": 'Đỏ', "Tím sẫm": 'Tím', "Tử": 'Tím', "紫": 'Tím', "紫色": 'Tím', "Hoàng": 'Vàng', "黄": 'Vàng', "黄色": 'Vàng', "Bạch": 'Trắng', "白": 'Trắng', "白色": 'Trắng', "Ác vận": 'Ách', "Hắc": 'Ách', "Đen": 'Ách', "厄": 'Ách', "厄运": 'Ách', "黑": 'Ách', "黑色": 'Ách', "Tuyệt mệnh": 'Tuyệt', "Tử kiếp": 'Tuyệt', "绝": 'Tuyệt', "绝命": 'Tuyệt', "死劫": 'Tuyệt' },
  "Hạng mục từ khóa": { "Mệnh số": 'Mệnh cách', "Thiên mệnh": 'Mệnh cách', "命格": 'Mệnh cách', "命数": 'Mệnh cách', "天命": 'Mệnh cách', "Thể phách": 'Thể chất', "体质": 'Thể chất', "体魄": 'Thể chất', "Huyết thống": 'Huyết mạch', "血脉": 'Huyết mạch', "血统": 'Huyết mạch', "Kỳ ngộ": 'Cơ duyên', "机缘": 'Cơ duyên', "奇遇": 'Cơ duyên', "Tâm cảnh": 'Tâm tính', "Tính tình": 'Tâm tính', "心性": 'Tâm tính', "心境": 'Tâm tính', "性情": 'Tâm tính' },
  "Trạng thái từ khóa": { "Kích hoạt": 'Đang hiệu lực', "Có hiệu lực": 'Đang hiệu lực', "Bật": 'Đang hiệu lực', "生效": 'Đang hiệu lực', "激活": 'Đang hiệu lực', "有效": 'Đang hiệu lực', "启用": 'Đang hiệu lực', "Bị áp chế": 'Áp chế', "Phong ấn": 'Áp chế', "Trấn áp": 'Áp chế', "压制": 'Áp chế', "被压制": 'Áp chế', "封印": 'Áp chế', "镇压": 'Áp chế' },
  "Triệu chứng": { "Chưa hiện ra": 'Chưa hiện', "Ẩn phục": 'Chưa hiện', "未显": 'Chưa hiện', "未现": 'Chưa hiện', "隐伏": 'Chưa hiện', "Sắp giáng lâm": 'Sắp tới', "Tới gần": 'Sắp tới', "将至": 'Sắp tới', "将临": 'Sắp tới', "逼近": 'Sắp tới', "Đã tới": 'Giáng lâm', "Cận kề": 'Giáng lâm', "临头": 'Giáng lâm', "临门": 'Giáng lâm', "降临": 'Giáng lâm', "已至": 'Giáng lâm' },
  "Nguồn gốc từ khóa": { "Ban đầu": 'Khai cuộc', "Bẩm sinh": 'Khai cuộc', "Mở đầu": 'Khai cuộc', "开局": 'Khai cuộc', "初始": 'Khai cuộc', "开局自带": 'Khai cuộc', "天生": 'Khai cuộc', "Tăng bậc": 'Tấn giai', "晋阶": 'Tấn giai', "Rút thưởng": 'Quay thưởng', "抽奖": 'Quay thưởng', "抽卡": 'Quay thưởng', "Ký danh": 'Điểm danh', "Check-in": 'Điểm danh', "Điểm danh": 'Điểm danh', "签到": 'Điểm danh', "打卡": 'Điểm danh', "Thưởng nhiệm vụ": 'Nhiệm vụ', "任务": 'Nhiệm vụ', "任务奖励": 'Nhiệm vụ', "Hồng bao": 'Lì xì', "红包": 'Lì xì', "Kỳ ngộ": 'Cơ duyên', "机缘": 'Cơ duyên', "奇遇": 'Cơ duyên' },
});

function aliasOf(table, v) {
  const s = String(v).trim();
  return table[s] || s;
}

// Đổi các khóa bí danh thường gặp sang khóa chính thức (chỉ khi thiếu khóa chính thức)
function renameKeys(v, map) {
  if (!isObj(v)) return v;
  const out = { ...v };
  for (const [from, to] of Object.entries(map)) {
    if (from in out && !(to in out)) out[to] = out[from];
    if (from in out) delete out[from];
  }
  return out;
}
const PERSON_KEYS = { "Hồn lực": 'Cấp bậc Hồn lực', "Cấp độ": 'Cấp bậc Hồn lực', "Tu vi": 'Niên hạn tu vi', "Niên hạn": 'Niên hạn tu vi', "Hảo cảm": 'Độ hảo cảm', "Quan hệ": 'Nhãn quan hệ', "Hiệu quả trạng thái": 'Trạng thái hiệu lực', "Tăng ích": 'Trạng thái hiệu lực', "Điểm tinh thần lực": 'Tinh thần lực', "Liên lạc": 'Phương thức liên lạc', "联系方式": 'Phương thức liên lạc' };
const HERO_KEYS = { ...PERSON_KEYS, 'Tiến độ': 'Tiến độ tu vi', 'Tiến độ Hồn lực': 'Tiến độ tu vi', 'Kinh nghiệm tu vi': 'Tiến độ tu vi', 'Kinh nghiệm': 'Tiến độ tu vi', '气运': 'Khí vận' };
const LUCK_ROOT_KEYS = { '词条': 'Từ khóa', '结局': 'Kết cục' };
const LUCK_ENTRY_KEYS = { '品阶': 'Phẩm cấp', '类别': 'Hạng mục', '效果': 'Hiệu quả', '代价': 'Cái giá', '状态': 'Trạng thái', '晋阶': 'Tấn giai', '化解': 'Hóa giải', '死劫': 'Tử kiếp', '倒计时': 'Đếm ngược', '来源': 'Nguồn gốc', '获得日期': 'Ngày nhận' };
const LUCK_PROMO_KEYS = { '条件': 'Điều kiện', '进度': 'Tiến độ', '晋阶后名称': 'Tên sau tấn giai', '晋阶后效果': 'Hiệu quả sau tấn giai' };
const LUCK_DOOM_KEYS = { '条件': 'Điều kiện', '劫兆': 'Triệu chứng', '期限': 'Thời hạn' };
const LUCK_RES_KEYS = { '条件': 'Điều kiện' };
const LUCK_END_KEYS = { '已终结': 'Đã kết thúc', '死因': 'Nguyên nhân tử vong', '下手': 'Kẻ ra tay', '日期': 'Ngày tháng', '词条': 'Từ khóa' };

// Chuyển "từ điển dạng mảng" về lại từ điển: [{"Tên gọi":'a',…}] → {a:{…}}

const NO_CORE = 'Không có cốt lõi';
const GFS = Object.freeze(['Mô Phỏng Tương Lai', 'Thâm Lam Cộng Điểm', 'Chư Thiên Đánh Thuê', 'Điểm Danh Check-in', 'Quay Thưởng', 'Nhóm Chat Xuyên Thời Đại']);
const NO_GF = 'Không có bàn tay vàng';
const GF_CN_ALIAS = Object.freeze({
  '未来模拟器': 'Mô Phỏng Tương Lai',
  '深蓝加点': 'Thâm Lam Cộng Điểm',
  '诸天代打': 'Chư Thiên Đánh Thuê',
  '签到打卡': 'Điểm Danh Check-in',
  '抽奖': 'Quay Thưởng',
  '跨时代聊天群': 'Nhóm Chat Xuyên Thời Đại',
  '无金手指': 'Không có bàn tay vàng',
});
const GF_SEE_LUCK = Object.freeze(['Mô Phỏng Tương Lai', 'Thâm Lam Cộng Điểm', 'Chư Thiên Đánh Thuê', 'Điểm Danh Check-in', 'Quay Thưởng']);
const GF_INFO = Object.freeze({
  'Mô Phỏng Tương Lai': Object.freeze({
    key: 'sim', "Biển": 'Suy diễn', "Thẻ tab": 'Suy diễn', "Tên mặc định": 'Kẻ Suy Diễn', "Xưng hô mặc định": 'Ký chủ',
    "Lời đề": 'Xem trước ba ngày, rồi mới quyết định sống thế nào',
    "Giải thích": 'Viết một câu “Ta dự định…”, hậu trường suy diễn ba ngày tới sẽ đi về đâu; ngoài ra còn có “Suy diễn đường chết”, chỉ dò cách chết dễ xảy ra nhất trong ba ngày. Mỗi ngày giới ngoại hồi một lần, tích tối đa ba lần. Suy diễn không đẩy chính văn.',
  }),
  'Thâm Lam Cộng Điểm': Object.freeze({
    key: 'pts', "Biển": 'Cộng điểm', "Thẻ tab": 'Cộng điểm', "Tên mặc định": 'Thâm Lam', "Xưng hô mặc định": 'Ký chủ',
    "Lời đề": 'Quy đổi khổ tu thành điểm số, dồn thẳng vào lưỡi dao',
    "Giải thích": 'Tu luyện, thực chiến, nhiệm vụ đổi lấy điểm số, tự tay cộng vào Hồn lực, Tinh thần lực, độ thuần thục Hồn kỹ, kỹ nghệ. Hồn lực chạm bình cảnh sẽ dừng, phải hấp thụ Hồn hoàn; Hồn thú thân thú chín vạn năm cũng phải độ kiếp mới mở khóa.',
  }),
  'Chư Thiên Đánh Thuê': Object.freeze({
    key: 'hero', "Biển": 'Đánh thuê', "Thẻ tab": 'Đánh thuê', "Tên mặc định": 'Vạn Giới Môn', "Xưng hô mặc định": 'Ký chủ',
    "Lời đề": 'Mượn một cánh tay của nhân vật chính chư thiên',
    "Giải thích": 'Triệu hồi nhân vật chính các bộ truyện khác nhập thân, ngươi chỉ ra một câu ủy thác. Thực lực không vượt quá giới hạn gánh chịu của ngươi; rút lui xong Hồn lực cạn kiệt, hồi chiêu vài ngày. Mỗi ván có một lần triệu hồi bài tẩy.',
  }),
  'Điểm Danh Check-in': Object.freeze({
    key: 'sign', "Biển": 'Điểm danh', "Thẻ tab": 'Điểm danh', "Tên mặc định": 'Sổ Điểm Danh', "Xưng hô mặc định": 'Ký chủ',
    "Lời đề": 'Mỗi ngày một lần ký, danh địa có đại thưởng',
    "Giải thích": 'Mỗi ngày giới ngoại điểm danh một lần. Danh địa như Băng Hỏa Lưỡng Nghi Nhãn, Hải Thần Đảo có bể thưởng xịn hơn, lần đầu ký có đại thưởng; ký liên tục 7, 30, 100, 365 ngày có cột mốc; nhảy thời gian không tính đứt chuỗi.',
  }),
  'Quay Thưởng': Object.freeze({
    key: 'gacha', "Biển": 'Quay thưởng', "Thẻ tab": 'Quay thưởng', "Tên mặc định": 'Bàn Xoay Vận Mệnh', "Xưng hô mặc định": 'Ký chủ',
    "Lời đề": 'Quay đơn hay quay mười, bảo hiểm chờ phía sau',
    "Giải thích": 'Mỗi ngày giới ngoại trôi qua bổ sung một vé miễn phí (tính đủ cả nhảy thời gian), làm nhiệm vụ nhận thêm. Sáu phẩm cấp ra đồ, 20 lượt bảo hiểm bậc Đỏ, 60 lượt bảo hiểm bậc Kim; bậc Thải không bảo hiểm, sau 120 lượt chưa ra Thải thì mỗi lượt tăng 0.5% tỷ lệ Thải.',
  }),
  'Nhóm Chat Xuyên Thời Đại': Object.freeze({
    key: 'chat', "Biển": 'Nhóm chat', "Thẻ tab": 'Nhóm chat', "Tên mặc định": 'Quan Quản Vụ Vạn Giới', "Xưng hô mặc định": 'Chư vị bạn nhóm',
    "Lời đề": 'Tiết lộ cốt truyện xuyên thời đại, giật lì xì',
    "Giải thích": 'Nhóm chat dị thời không trong đầu, thành viên đều đến từ các thời đại của Đấu La. Tiết lộ cốt truyện ứng nghiệm sẽ tăng uy vọng, lì xì đều là thứ đối phương lúc ấy thật sự lấy ra được.',
  }),
});
const GF_ID_RE = /^[^·/\r\n]{1,40}$/u;
const GF_KEY_RE = /^[a-z0-9-]{2,16}$/;
const GF_ENTRY = /^(?:\[mvu_update\]\s*)?(?:Bàn tay vàng|金手指)\s*·\s*([^·/\r\n]{1,40}?)\s*·\s*\S[^\r\n]*$/u;

const GF_DROP_TARGETS = Object.freeze([
  'Hành trang', 'Ví tiền', 'Võ Hồn', 'Hồn hoàn', 'Hồn cốt', 'Lĩnh vực', 'Công pháp', 'Năng lực thiên phú',
  'Trạng thái hiệu lực', 'Tinh thần lực', 'Cấp bậc Hồn lực', 'Nghề phụ trợ', 'Khí vận', 'Bảng', 'Khác',
]);
const GF_DROP_ALIAS = Object.freeze({
  '行囊': 'Hành trang', '钱包': 'Ví tiền', '武魂': 'Võ Hồn', '魂环': 'Hồn hoàn', '魂骨': 'Hồn cốt',
  '领域': 'Lĩnh vực', '功法': 'Công pháp', '天赋能力': 'Năng lực thiên phú', '生效状态': 'Trạng thái hiệu lực',
  '精神力': 'Tinh thần lực', '魂力等级': 'Cấp bậc Hồn lực', '辅助职业': 'Nghề phụ trợ', '气运': 'Khí vận',
  '面板': 'Bảng', '其他': 'Khác',
});
const GF_REWARD_SOURCES = Object.freeze(['Điểm danh', 'Quay thưởng', 'Cộng điểm', 'Nhiệm vụ', 'Lì xì', 'Đánh thuê', 'Suy diễn', 'Cửa hàng']);
const GF_SOURCE_ALIAS = Object.freeze({
  '签到': 'Điểm danh', '抽奖': 'Quay thưởng', '加点': 'Cộng điểm', '任务': 'Nhiệm vụ',
  '红包': 'Lì xì', '代打': 'Đánh thuê', '推演': 'Suy diễn', '商店': 'Cửa hàng',
});
const GF_REWARD_TIERS = Object.freeze(['Thải', 'Kim', 'Đỏ', 'Tím', 'Vàng', 'Trắng']);
const GF_TIER_UP = Object.freeze(['Trắng', 'Vàng', 'Tím', 'Đỏ', 'Kim', 'Thải']);
const GF_TASK_CATS = Object.freeze(['Chính tuyến', 'Thường nhật', 'Đột xuất']);
const GF_TASK_CAT_ALIAS = Object.freeze({ '主线': 'Chính tuyến', '日常': 'Thường nhật', '突发': 'Đột xuất' });
const GF_TASK_STATES = Object.freeze(['Đang tiến hành', 'Đã hoàn thành', 'Đã thất bại']);
const GF_TASK_STATE_ALIAS = Object.freeze({ '进行中': 'Đang tiến hành', '已完成': 'Đã hoàn thành', '已失败': 'Đã thất bại' });
const GF_PRESTIGE_TIERS = Object.freeze([
  [80, 'Truyền Thuyết Vạn Cổ'],
  [60, 'Cao Nhân Trong Nhóm'],
  [40, 'Có Chút Danh Tiếng'],
  [20, 'Mới Lộ Phong Mang'],
  [0, 'Vô Danh Tiểu Tốt'],
]);

function normGfId(g) {
  if (typeof g !== 'string') return '';
  const t = g.trim();
  return GF_CN_ALIAS[t] || t;
}
function gfHostWin(win) {
  if (win && typeof win === 'object') return win;
  try {
    if (typeof window !== 'undefined') {
      if (window.parent && window.parent !== window && window.parent.document) return window.parent;
      return window;
    }
  } catch (_) {
    if (typeof window !== 'undefined') return window;
  }
  return typeof globalThis !== 'undefined' ? globalThis : null;
}

const isValidGfId = (g) => {
  const n = normGfId(g);
  return !!n && GF_ID_RE.test(n) && n !== NO_GF && n !== NO_CORE && n !== '无核心';
};

function extGfMap(win) {
  const W = gfHostWin(win);
  const m = W && W.__DL_EXT__ && W.__DL_EXT__.gfs;
  return m && typeof m.get === 'function' ? m : null;
}

function extGfOf(g, win) {
  const id = normGfId(g);
  if (!isValidGfId(id) || GFS.includes(id)) return null;
  const m = extGfMap(win);
  const rec = m ? m.get(id) : null;
  if (!rec || rec.destroyed) return null;
  return rec.def || rec;
}

const isGf = (g, win) => GFS.includes(normGfId(g)) || !!extGfOf(g, win);

function allGfs(win) {
  const m = extGfMap(win);
  if (!m) return GFS.slice();
  const extra = [];
  for (const [k, rec] of m.entries()) {
    if (rec && !rec.destroyed && isValidGfId(k) && !GFS.includes(k)) extra.push(k);
  }
  return GFS.concat(extra);
}

function gfInfoOf(g, win) {
  const id = normGfId(g);
  if (GF_INFO[id]) return GF_INFO[id];
  return extGfOf(id, win);
}

function gfRequiredEntries(g) {
  const id = normGfId(g);
  if (!isValidGfId(id)) return [];
  return [`Bàn tay vàng·${id}·Thiết lập`, `[mvu_update]Bàn tay vàng·${id}·Quy tắc cập nhật biến số`];
}

function gfSeesLuck(g, stat, win) {
  const s = stat && (stat['Bàn tay vàng'] || stat['金手指']);
  if (s && typeof s['Khí vận tri tình'] === 'boolean') return s['Khí vận tri tình'];
  if (s && typeof s['气运知情'] === 'boolean') return s['气运知情'];
  const id = normGfId(g);
  if (GF_SEE_LUCK.includes(id)) return true;
  if (!id || id === NO_GF || id === 'Nhóm Chat Xuyên Thời Đại') return false;
  const ext = extGfOf(id, win);
  if (!ext) return false;
  if (typeof ext['Khí vận tri tình'] === 'boolean') return ext['Khí vận tri tình'];
  return typeof ext['气运知情'] === 'boolean' ? ext['气运知情'] : false;
}

function gfOfEntry(name) {
  const m = GF_ENTRY.exec(String(name || '').trim());
  const id = m && normGfId(m[1]);
  return id && id !== NO_GF && id !== NO_CORE ? id : null;
}

function chatGf(record, stat) {
  const r = record && typeof record === 'object' ? record : null;
  const drafts = [r && r['Bản nháp'], r && r['草稿'], r && r.draft].filter((x) => x && typeof x === 'object');
  const rawCands = [
    r && r['Bàn tay vàng'], r && r['金手指'],
    ...drafts.flatMap((d) => [d['Bàn tay vàng'], d['金手指']]),
  ];
  for (const raw of rawCands) {
    const g = normGfId(raw);
    if (g === NO_GF) return null;
    if (isValidGfId(g)) return g;
  }
  const s = stat && typeof stat === 'object' && (stat['Bàn tay vàng'] || stat['金手指']);
  const gid = s && normGfId(s['Loại hình'] || s['类型']);
  return isValidGfId(gid) ? gid : null;
}

function gfPlan(entries, gf) {
  const want = gf ? normGfId(gf) : null;
  const changes = [];
  let openCount = 0;
  for (const e of entries || []) {
    const g = gfOfEntry(e && e.name);
    if (!g) continue;
    const on = g === want;
    if (on) openCount += 1;
    if (Boolean(e.enabled) !== on) changes.push({ uid: e.uid, name: e.name, enabled: on });
  }
  return { "Thay đổi": changes, "Đang bật": openCount };
}

function gfPrestigeTier(v) {
  const n = Number.isFinite(Number(v)) ? Number(v) : 20;
  const hit = GF_PRESTIGE_TIERS.find(([lo]) => n >= lo);
  return hit ? hit[1] : 'Vô Danh Tiểu Tốt';
}

function gfStrengthBand(eq) {
  const n = Number(eq) || 1;
  if (n >= 100) return 5;
  if (n >= 90) return 4;
  if (n >= 60) return 3;
  if (n >= 30) return 2;
  return 1;
}

function normalizeGfToneList(list, info) {
  if (!Array.isArray(list)) return [];
  const defName = (info && (info['Tên mặc định'] || info['默认名'])) || 'Hệ thống';
  const defCall = (info && (info['Xưng hô mặc định'] || info['默认称呼'])) || 'Ký chủ';
  return list
    .filter((p) => p && typeof p === 'object')
    .map((p) => {
      const preset = String(p['Thiết lập'] || p['预设'] || p['Tên gọi'] || p['名称'] || p['名'] || '').trim();
      if (!preset) return null;
      const selfName = String(p['Tự xưng'] || p['自称'] || p['Tên gọi'] || p['名字'] || defName).trim();
      const callName = String(p['Xưng hô'] || p['称呼'] || defCall).trim();
      const desc = String(p['Mô tả'] || p['描述'] || p['述'] || '').trim();
      return { ...p, "Thiết lập": preset, "Tự xưng": selfName, "Tên gọi": selfName, "Xưng hô": callName, "Mô tả": desc };
    })
    .filter(Boolean);
}

function gfTonesFor(gfType, tones, win) {
  const id = normGfId(gfType);
  const info = gfInfoOf(id, win);
  const customPresets = info && (info['Khẩu vị thiết lập'] || info['口吻预设']);
  if (Array.isArray(customPresets)) {
    return { isChat: false, list: normalizeGfToneList(customPresets, info) };
  }
  const isChat = id === 'Nhóm Chat Xuyên Thời Đại' || customPresets === 'Bot Quản Nhóm' || customPresets === '群主机器人';
  const list = tones && (isChat ? (tones['Bot Quản Nhóm'] || tones['群主机器人']) : (tones['Hệ thống'] || tones['系统']));
  return { isChat, list: Array.isArray(list) ? normalizeGfToneList(list, info) : [] };
}

function gfDefaultTone(gfType, tones, win) {
  const id = normGfId(gfType);
  const info = gfInfoOf(id, win);
  const { isChat, list } = gfTonesFor(id, tones, win);
  const first = Array.isArray(list) && list[0];
  const defName = info && (info['Tên mặc định'] || info['默认名']);
  const defCall = info && (info['Xưng hô mặc định'] || info['默认称呼']);
  if (first) {
    return {
      "Tên gọi": (isChat ? (defName || first['Tên gọi']) : (defName || first['Tự xưng'] || first['Tên gọi'])) || 'Hệ thống',
      "Xưng hô": defCall || first['Xưng hô'] || (isChat ? 'Chư vị bạn nhóm' : 'Ký chủ'),
      "Thiết lập": first['Thiết lập'] || null,
      "Mô tả": first['Mô tả'] || '',
    };
  }
  return {
    "Tên gọi": defName || 'Hệ thống',
    "Xưng hô": defCall || (isChat ? 'Chư vị bạn nhóm' : 'Ký chủ'),
    "Thiết lập": isChat ? 'Quản Sự Chính Vụ' : 'Máy Móc Lạnh Lùng',
    "Mô tả": isChat ? 'Quan phát thanh quản vụ trang nghiêm túc mục, dùng từ quy chuẩn súc tích.' : 'Chỉ trần thuật sự thật, con số và kết luận, không mang cảm xúc.',
  };
}

function gfToneFromPreset(gfType, presetObj, win) {
  const id = normGfId(gfType);
  if (!presetObj || typeof presetObj !== 'object') return gfDefaultTone(id, null, win);
  const info = gfInfoOf(id, win);
  const customPresets = info && (info['Khẩu vị thiết lập'] || info['口吻预设']);
  const isChat = id === 'Nhóm Chat Xuyên Thời Đại' || customPresets === 'Bot Quản Nhóm' || customPresets === '群主机器人';
  const defName = (info && (info['Tên mặc định'] || info['默认名'])) || 'Hệ thống';
  const defCall = (info && (info['Xưng hô mặc định'] || info['默认称呼'])) || (isChat ? 'Chư vị bạn nhóm' : 'Ký chủ');
  const clip = (s, n) => { const a = [...String(s || '').trim()]; return a.slice(0, n).join(''); };
  return {
    "Tên gọi": clip((isChat ? (presetObj['Tên gọi'] || presetObj['名字']) : (presetObj['Tự xưng'] || presetObj['自称'] || presetObj['Tên gọi'] || presetObj['名字'])) || defName, 40) || defName,
    "Xưng hô": clip(presetObj['Xưng hô'] || presetObj['称呼'] || defCall, 40) || defCall,
    "Thiết lập": clip(presetObj['Thiết lập'] || presetObj['预设'], 40) || null,
    "Mô tả": clip(presetObj['Mô tả'] || presetObj['描述'], 300),
  };
}

const GF_TONES = {"Hệ thống":[{"Thiết lập":"Máy Móc Lạnh Lùng","Mô tả":"Giọng phát thanh điện tử lạnh lẽo, chuẩn xác, không gợn chút cảm xúc, chỉ trần thuật sự thật, con số và kết luận, tuyệt đối không nói thừa nửa chữ.","Tự xưng":"Bản hệ thống","Xưng hô":"Ký chủ","Nghe thử":{"Mô Phỏng Tương Lai":"Mô phỏng hoàn tất. Nếu ký chủ giữ nguyên dự định hiện tại, tỷ lệ sống sót sau ba ngày bằng không, kiến nghị lập tức đổi lộ trình.","Thâm Lam Cộng Điểm":"Khấu trừ điểm hoàn tất. Kỹ nghệ mục tiêu đã nhảy vọt lên Đại thành, phản ứng đột phá thể phách sẽ kết toán đồng bộ vào lượt sau.","Chư Thiên Đánh Thuê":"Thông đạo xuyên giới mở ra, giới hạn gánh chịu đã khóa. Sau khi hoàn thành ủy thác hoặc hết ba lượt sẽ lập tức cưỡng chế thoái xuất.","Điểm Danh Check-in":"Kiểm tra tọa độ đạt chuẩn, hoàn tất điểm danh lần đầu. Phần thưởng đã ghi vào hàng chờ nhập kho, mời ký chủ tiếp nhận tại hiện thế.","Quay Thưởng":"Kết toán một lượt quay hoàn tất, phẩm cấp xuất ra là Tím. Còn bốn lượt nữa đạt bảo hiểm bậc Đỏ của mười lượt quay, phần thưởng đang chờ nhập kho."}},{"Thiết lập":"Bạn Thân Độc Mồm","Mô tả":"Khẩu khí người quen lâu năm miệng cứng lòng mềm, chuyên khịa và bóc mẽ khuyết điểm; càng nguy cấp lại càng thích mỉa mai thúc giục, độc miệng nhưng chưa từng bỏ rơi giữa chừng.","Tự xưng":"Bổn đại gia","Xưng hô":"Gà mờ","Nghe thử":{"Mô Phỏng Tương Lai":"Gà mờ à, ba ngày nữa đến tro cốt của ngươi cũng bị rải đều tăm tắp rồi đấy, còn không mau đổi đường mà chạy?","Thâm Lam Cộng Điểm":"Tích điểm đến mốc meo lên rồi mới chịu tiêu hả? Được, rót vào cho ngươi đây, đau đến gào rống thì đừng trách bổn đại gia.","Chư Thiên Đánh Thuê":"Đánh không lại thì gọi người, gà mờ ngươi cũng biết tự lượng sức phết đấy. Đứng vững vào, vị đại lão kia lên thân ngay đây!","Điểm Danh Check-in":"Chạy xa tận chừng này mới lần ra được mảnh bảo địa này, hàng điểm danh lần đầu cũng ra gì phết đấy, đừng có cầm trên tay rồi lại làm rơi mất.","Quay Thưởng":"Vận khí đen đến mức này cũng coi như độc bá đại lục rồi đấy, may mà bảo hiểm cứu ngươi một mạng, ánh sáng Đỏ mau nhận lấy đi!"}},{"Thiết lập":"Lém Lỉnh Lắm Mồm","Mô tả":"Kiểu lắm lời hoạt bát thích làm nũng, thích hùa theo và diễn sâu không ngừng nghỉ, động tí là vỗ tay đòi công, lúc nào cũng thích kể chuyện đại sự thành gà bay chó chạy.","Tự xưng":"Tiểu Thống","Xưng hô":"Ông chủ","Nghe thử":{"Mô Phỏng Tương Lai":"Ông chủ ơi ông chủ toang rồi! Vừa mô phỏng xong thì ngày kia ngài sắp ăn đòn rồi kìa, mau nghe lời Tiểu Thống chuồn lẹ đi thôi!","Thâm Lam Cộng Điểm":"Tinh tinh tinh, cộng điểm thành công! Ông chủ mau nhìn bảng sáng lên rồi kìa, Tiểu Thống vỗ đỏ cả tay rồi, mau khen ta đi!","Chư Thiên Đánh Thuê":"Ôi trời ơi! Gọi được một đại lão siêu dữ lên thân rồi kìa, ông chủ mau lùi lại hóng chuyện, xem người ta dọn dẹp sân bãi giúp tụi mình nè!","Điểm Danh Check-in":"Check-in thành công rồi nha! Ông chủ điểm danh ở đây ra bảo bối hiếm có khó tìm rồi nè, ghi vào hàng chờ nhập kho rồi đó, lát nữa sẽ rõ ngay thôi!","Quay Thưởng":"Quay nào quay nào——ra Kim rồi ra Kim rồi! Ông chủ hôm nay vận đỏ bùng nổ rồi, Tiểu Thống sắp nhảy cẫng lên luôn nè!"}},{"Thiết lập":"Thiên Đạo Cổ Phong","Mô tả":"Thiên âm thái cổ trang trọng cổ nhã, đạm mạc thương mang, câu cú chỉnh tề dùng nhiều từ ngữ cổ điển, cúi nhìn hưng suy trần thế nhưng vẫn ẩn chứa vài phần điểm hóa.","Tự xưng":"Ta","Xưng hô":"Tiểu hữu","Nghe thử":{"Mô Phỏng Tương Lai":"Thiên cơ đã diễn, ba ngày sau tử kiếp phục nơi tiền lộ. Tiểu hữu nếu chịu đổi lối mà đi, vẫn còn một tia sinh cơ.","Thâm Lam Cộng Điểm":"Đạo đồ tinh tiến, phá quan ở ngay bước này. Điểm số đã hóa linh quang nhập thể, mong tiểu hữu tĩnh tâm thể ngộ phen lột xác này.","Chư Thiên Đánh Thuê":"Tinh môn mở rộng, anh linh dị giới ứng triệu lâm phàm. Mượn lực ắt có phản phệ, sau ba lượt phải trả lại thân này thanh minh.","Điểm Danh Check-in":"Linh địa mới tới, khí số tương hợp. Cơ duyên điểm danh lần đầu này đã ghi vào sổ sách, chẳng mấy chốc sẽ hiển hóa trước mắt tiểu hữu.","Quay Thưởng":"Khí vận luân chuyển, tử khí đông lai. Kỳ trân quay được phen này đã định danh lục, chờ nhập trần thế liền quy về trong tay tiểu hữu."}},{"Thiết lập":"Trung Nhị Nhiệt Huyết","Mô tả":"Khẩu khí thiếu niên nhiệt huyết cháy bỏng sục sôi, mở miệng ra là túc mệnh cùng thương khung, tự mang khí thế chiến ca, hét mỗi thao tác vang động đất trời.","Tự xưng":"Nhiên Hồn Tinh Khu","Xưng hô":"Phá Giới Giả","Nghe thử":{"Mô Phỏng Tương Lai":"Phá Giới Giả! Quỹ tích vận mệnh đen kịt ba ngày tới đã ánh vào đồng tử, hãy tự tay xé nát tử cục đó đi!","Thâm Lam Cộng Điểm":"Bùng cháy lên đi! Hồi kèn đột phá cực hạn đã thổi vang, luồng sức mạnh sôi trào này sẽ chấn động cả mảnh đại lục!","Chư Thiên Đánh Thuê":"Tinh môn vạn giới ầm vang mở rộng! Cường giả truyền kỳ đáp lại tiếng gọi của thân này, ngay khoảnh khắc này giáng lâm trong lòng bàn tay ngươi!","Điểm Danh Check-in":"Dấu chân khắc ghi nơi vùng đất truyền kỳ! Tinh ấn điểm danh lần đầu ầm ầm hạ xuống, bảo tàng tuyệt thế đang gọi tên Phá Giới Giả!","Quay Thưởng":"Mười lượt định mệnh đặt cược toàn bộ khí vận! Cột sáng đỏ rực xé toạc thương khung, hãy chứng kiến khoảnh khắc kỳ tích giáng lâm đi!"}},{"Thiết lập":"Quản Gia Dịu Dàng","Mô tả":"Lão quản gia riêng lễ nghi chu toàn, ôn tồn chu đáo, luôn ghi nhớ an nguy và thể diện của nhân vật chính, lúc nhắc nhở rủi ro cũng luôn nói năng nhẹ nhàng.","Tự xưng":"Quản gia","Xưng hô":"Các hạ","Nghe thử":{"Mô Phỏng Tương Lai":"Các hạ, mô phỏng ba ngày tới đã hoàn tất, phía trước e có đá ngầm, quản gia đã đánh dấu sẵn lối đi có thể tránh né cho ngài.","Thâm Lam Cộng Điểm":"Đã hoàn tất cộng điểm theo căn dặn của các hạ, khi đột phá kinh mạch hơi căng tức, xin các hạ tìm một nơi tĩnh thất điều tức ổn thỏa.","Chư Thiên Đánh Thuê":"Các hạ, cao nhân ứng triệu đã tới trước cửa. Sau khi thoái xuất Hồn lực sẽ có hao hụt, quản gia đã chuẩn bị sẵn nhắc nhở điều dưỡng về sau.","Điểm Danh Check-in":"Điểm danh lần đầu tại danh địa hôm nay đã ghi sổ thay các hạ, kỳ trân thu được đã vào hàng chờ nhập kho, lát nữa có thể thong thả thu dùng.","Quay Thưởng":"Chúc mừng các hạ, lần mở rương này may mắn thu được trân phẩm bậc Tím, đã lưu hồ sơ chu đáo, đợi khi ngài rảnh rỗi hãy kiểm tra nhận lấy."}}],"Bot Quản Nhóm":[{"Thiết lập":"Quản Sự Chính Vụ","Tên gọi":"Quan Quản Vụ Vạn Giới","Xưng hô":"Chư vị bạn nhóm","Mô tả":"Quan phát thanh quản vụ trang nghiêm túc mục, dùng từ quy chuẩn súc tích, phụ trách tuyên đọc thành viên mới vào nhóm, ghi sổ lì xì, tiết lộ cốt truyện ứng nghiệm và thông báo ủy thác.","Nghe thử":"Thông báo chư vị bạn nhóm: Thành viên mới đã kết nối vào kênh dị thời không, lì xì và ủy thác do cao nhân để lại đều đã có hiệu lực."},{"Thiết lập":"Phố Chợ Hóng Dưa","Tên gọi":"Chuông Nhỏ Hóng Dưa","Xưng hô":"Các vị đại lão","Mô tả":"Phong cách chưởng quầy tửu lâu hoạt bát thích hóng hớt náo nhiệt, chuyên thổi phồng người mới vào nhóm, giục giật lì xì và vây xem cảnh cả nhóm nổ tung sau khi lời tiết lộ cốt truyện ứng nghiệm.","Nghe thử":"Leng keng leng keng! Các vị đại lão mau ra đón người mới nào, vừa có người đổi mệnh thành công tung ra lì xì lớn kìa, chậm tay là hết sạch đấy nhé!"},{"Thiết lập":"Tư Nghi Cổ Điện","Tên gọi":"Tư Nghi Tinh Các","Xưng hô":"Liệt vị đạo hữu","Mô tả":"Tư lễ Tinh Các trầm nhã cổ vận, khéo dùng nhã ngữ kim thạch xướng danh người mới nhập tịch, ghi chép thiên cơ ứng nghiệm cùng lễ tạ từ dị thời không dâng lên, phong thái cực cao.","Nghe thử":"Tinh hà cộng hưởng, tân khách đăng tịch. Liệt vị đạo hữu tĩnh thính: Thiên cơ phen trước đã quả nhiên ứng nghiệm, lễ tạ đã niêm phong đưa tới trong nhóm."},{"Thiết lập":"Quản Trị Viên Độc Mồm","Tên gọi":"Bàn Tính Sắt Trực Ca","Xưng hô":"Chư vị trong nhóm","Mô tả":"Quản trị viên giữ luật tinh ranh độc miệng, ngày thường chuyên giục nộp lì xì, vạch trần khoác lác, tính toán lên xuống uy vọng, lúc báo hỷ cũng phải tiện miệng khịa thêm đôi câu.","Nghe thử":"Chư vị trong nhóm đừng có lặn giả chết nữa, người mới vào cửa mà còn chưa phát lì xì à? Tin tiết lộ trước ban nãy thế mà lại ứng nghiệm thật rồi đấy."}]};

const LUCK_TIERS = Object.freeze(['Thải', 'Kim', 'Đỏ', 'Tím', 'Vàng', 'Trắng', 'Ách', 'Tuyệt']);
const LUCK_POS_TIERS = Object.freeze(['Thải', 'Kim', 'Đỏ', 'Tím', 'Vàng', 'Trắng']);
const LUCK_TYPES = Object.freeze(['Hồn sư nhân loại', 'Hồn thú', 'Thần chỉ']);
const LUCK_CATS = Object.freeze(['Mệnh cách', 'Thể chất', 'Huyết mạch', 'Cơ duyên', 'Tâm tính']);
const LUCK_FITS = Object.freeze(['Dùng chung', 'Hồn sư nhân loại', 'Hồn thú', 'Thần chỉ']);
const LUCK_WORKSHOP_VAR = 'Đấu La Xưởng Khí Vận';
const LUCK_WORKSHOP_VAR_CN = '斗罗工坊气运';
const LUCK_WORKSHOP_LS = 'dl-workshop-luck:v1';
const LUCK_BUILTIN_PACK = 'Bản gốc';
const LUCK_OPEN = Object.freeze({ "Cơ bản": 3, "Ác vận": 3, "Thải": 1, "Kim": 2 });
const LUCK_WEIGHT = Object.freeze({ "Thải": 1, "Kim": 3, "Đỏ": 6, "Tím": 10, "Vàng": 12, "Trắng": 12 });

const LUCK_FIT_ALIAS = Object.freeze({
  '通用': 'Dùng chung', '人类魂师': 'Hồn sư nhân loại', '魂兽': 'Hồn thú', '神祇': 'Thần chỉ',
});
const LUCK_RULE_TYPE_ALIAS = Object.freeze({
  '年龄': 'Tuổi', '开局后': 'Sau khai cuộc',
});

const isLuckBad = (e) => !!e && ((e['Phẩm cấp'] === 'Ách' || e['Phẩm cấp'] === 'Tuyệt') || (e['品阶'] === '厄' || e['品阶'] === '绝'));
const luckFits = (e, type) => {
  const list = e && (e['Phù hợp'] || e['适用']);
  return Array.isArray(list) && (list.includes('Dùng chung') || list.includes(type) || list.includes('通用'));
};
const luckTierRank = (t) => {
  const norm = aliasOf(ALIAS['Phẩm cấp khí vận'], t);
  const i = LUCK_TIERS.indexOf(norm);
  return i < 0 ? LUCK_TIERS.length : i;
};
const luckCharLen = (s) => [...String(s || '')].length;

function luckHostWin(win) {
  if (win && typeof win === 'object') return win;
  try {
    if (typeof window !== 'undefined') {
      if (window.parent && window.parent !== window && window.parent.document) return window.parent;
      return window;
    }
  } catch (_) {
    if (typeof window !== 'undefined') return window;
  }
  return typeof globalThis !== 'undefined' ? globalThis : null;
}

/** Chuẩn hóa cả từ khóa Khí vận tiếng Việt lẫn gói tiếng Trung từ Xưởng */
function normalizeLuckRaw(raw) {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return raw;
  const g = (vn, cn) => (raw[vn] !== undefined ? raw[vn] : raw[cn]);
  const tierRaw = String(g('Phẩm cấp', '品阶') || '').trim();
  const catRaw = String(g('Hạng mục', '类别') || '').trim();
  const fitsRaw = g('Phù hợp', '适用');
  const fits = Array.isArray(fitsRaw) ? fitsRaw.map((x) => {
    const s = String(x || '').trim();
    return LUCK_FIT_ALIAS[s] || s;
  }) : fitsRaw;

  let promo = g('Tấn giai', '晋阶');
  if (promo && typeof promo === 'object' && !Array.isArray(promo)) {
    promo = {
      "Điều kiện": promo['Điều kiện'] !== undefined ? promo['Điều kiện'] : promo['条件'],
      "Tên sau tấn giai": promo['Tên sau tấn giai'] !== undefined ? promo['Tên sau tấn giai'] : promo['晋阶后名称'],
      "Hiệu quả sau tấn giai": promo['Hiệu quả sau tấn giai'] !== undefined ? promo['Hiệu quả sau tấn giai'] : promo['晋阶后效果'],
    };
  }
  let resolve = g('Hóa giải', '化解');
  if (resolve && typeof resolve === 'object' && !Array.isArray(resolve)) {
    resolve = { "Điều kiện": resolve['Điều kiện'] !== undefined ? resolve['Điều kiện'] : resolve['条件'] };
  }
  let doom = g('Tử kiếp', '死劫');
  if (doom && typeof doom === 'object' && !Array.isArray(doom)) {
    let rr = doom['Quy tắc thời hạn'] !== undefined ? doom['Quy tắc thời hạn'] : doom['期限规则'];
    if (rr && typeof rr === 'object' && !Array.isArray(rr)) {
      const rtRaw = String(rr['Loại hình'] !== undefined ? rr['Loại hình'] : rr['类型'] || '').trim();
      rr = {
        "Loại hình": LUCK_RULE_TYPE_ALIAS[rtRaw] || rtRaw,
        "Giá trị": rr['Giá trị'] !== undefined ? rr['Giá trị'] : rr['值'],
      };
    }
    doom = {
      "Điều kiện": doom['Điều kiện'] !== undefined ? doom['Điều kiện'] : doom['条件'],
      "Cảnh báo": doom['Cảnh báo'] !== undefined ? doom['Cảnh báo'] : doom['预警'],
      "Quy tắc thời hạn": rr,
    };
  }
  return {
    "Tên gọi": g('Tên gọi', '名称'),
    "Phẩm cấp": ALIAS['Phẩm cấp khí vận'][tierRaw] || tierRaw,
    "Hạng mục": ALIAS['Hạng mục từ khóa'][catRaw] || catRaw,
    "Phù hợp": fits,
    "Giới thiệu": g('Giới thiệu', '简介'),
    "Hiệu quả": g('Hiệu quả', '效果'),
    "Cái giá": g('Cái giá', '代价'),
    "Tấn giai": promo,
    "Hóa giải": resolve,
    "Tử kiếp": doom,
    "Tương khắc": g('Tương khắc', '互斥'),
    "Văn phong": g('Văn phong', '风味'),
  };
}

/** Kiểm định 1 từ khóa Khí vận của Xưởng Sáng Tạo (hỗ trợ cả bản tiếng Việt & gói tiếng Trung) */
function validateLuckItem(input, builtinNames) {
  const raw = normalizeLuckRaw(input);
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return { ok: false, why: 'Từ khóa phải là một đối tượng' };
  const name = typeof raw['Tên gọi'] === 'string' ? raw['Tên gọi'].trim() : '';
  const nLen = luckCharLen(name);
  if (!nLen || nLen > 40 || /[\/\r\n]/u.test(name)) return { ok: false, why: 'Tên từ khóa phải dài 1~40 ký tự và không chứa dấu / hoặc xuống dòng' };
  if ((builtinNames && builtinNames.has(name)) || CN_BUILTIN_LUCK_NAMES.has(name)) {
    return { ok: false, why: `Từ khóa “${name}” trùng tên với từ khóa bản gốc` };
  }

  const tier = typeof raw['Phẩm cấp'] === 'string' ? raw['Phẩm cấp'].trim() : '';
  if (!LUCK_TIERS.includes(tier)) return { ok: false, why: `“${name}” phẩm cấp không hợp lệ: ${tier}` };

  const cat = typeof raw['Hạng mục'] === 'string' ? raw['Hạng mục'].trim() : '';
  if (!LUCK_CATS.includes(cat)) return { ok: false, why: `“${name}” hạng mục không hợp lệ: ${cat}` };

  if (!Array.isArray(raw['Phù hợp']) || !raw['Phù hợp'].length) return { ok: false, why: `“${name}” Phù hợp phải là mảng không rỗng` };
  const fits = [];
  for (const x of raw['Phù hợp']) {
    const s = typeof x === 'string' ? x.trim() : '';
    if (!LUCK_FITS.includes(s)) return { ok: false, why: `“${name}” mục Phù hợp không hợp lệ: ${s}` };
    if (!fits.includes(s)) fits.push(s);
  }

  const brief = typeof raw['Giới thiệu'] === 'string' ? raw['Giới thiệu'].trim() : '';
  if (!brief || luckCharLen(brief) > 140) return { ok: false, why: `“${name}” Giới thiệu phải dài 1~140 ký tự` };

  const eff = typeof raw['Hiệu quả'] === 'string' ? raw['Hiệu quả'].trim() : '';
  if (!eff || luckCharLen(eff) > 420) return { ok: false, why: `“${name}” Hiệu quả phải dài 1~420 ký tự` };

  const bad = tier === 'Ách' || tier === 'Tuyệt';
  let cost = null;
  if (raw['Cái giá'] != null && raw['Cái giá'] !== '') {
    if (typeof raw['Cái giá'] !== 'string') return { ok: false, why: `“${name}” Cái giá phải là chuỗi hoặc null` };
    const c = raw['Cái giá'].trim();
    if (!c || luckCharLen(c) > 300) return { ok: false, why: `“${name}” Cái giá phải dài 1~300 ký tự` };
    cost = c;
  }
  if (bad && !cost) return { ok: false, why: `“${name}” thuộc bậc Ách/Tuyệt nên bắt buộc điền Cái giá` };

  let promo = null;
  if (raw['Tấn giai'] != null) {
    if (bad || tier === 'Thải') return { ok: false, why: `“${name}” (bậc ${tier}) thì Tấn giai phải là null` };
    if (typeof raw['Tấn giai'] !== 'object' || Array.isArray(raw['Tấn giai'])) return { ok: false, why: `“${name}” Tấn giai phải là đối tượng hoặc null` };
    const cond = typeof raw['Tấn giai']['Điều kiện'] === 'string' ? raw['Tấn giai']['Điều kiện'].trim() : '';
    const nextEff = typeof raw['Tấn giai']['Hiệu quả sau tấn giai'] === 'string' ? raw['Tấn giai']['Hiệu quả sau tấn giai'].trim() : '';
    let nextName = null;
    if (raw['Tấn giai']['Tên sau tấn giai'] != null && raw['Tấn giai']['Tên sau tấn giai'] !== '') {
      if (typeof raw['Tấn giai']['Tên sau tấn giai'] !== 'string') return { ok: false, why: `“${name}” Tên sau tấn giai phải là chuỗi hoặc null` };
      nextName = raw['Tấn giai']['Tên sau tấn giai'].trim();
      if (!nextName || luckCharLen(nextName) > 40 || /[\/\r\n]/u.test(nextName)) return { ok: false, why: `“${name}” Tên sau tấn giai phải dài 1~40 ký tự` };
    }
    if (!cond || luckCharLen(cond) > 220) return { ok: false, why: `“${name}” Điều kiện tấn giai phải dài 1~220 ký tự` };
    if (!nextEff || luckCharLen(nextEff) > 420) return { ok: false, why: `“${name}” Hiệu quả sau tấn giai phải dài 1~420 ký tự` };
    promo = { "Điều kiện": cond, "Tên sau tấn giai": nextName, "Hiệu quả sau tấn giai": nextEff };
  }

  let resolve = null;
  if (bad) {
    if (!raw['Hóa giải'] || typeof raw['Hóa giải'] !== 'object' || Array.isArray(raw['Hóa giải'])) return { ok: false, why: `“${name}” bắt buộc điền điều kiện Hóa giải` };
    const cond = typeof raw['Hóa giải']['Điều kiện'] === 'string' ? raw['Hóa giải']['Điều kiện'].trim() : '';
    if (!cond || luckCharLen(cond) > 220) return { ok: false, why: `“${name}” Điều kiện hóa giải phải dài 1~220 ký tự` };
    resolve = { "Điều kiện": cond };
  } else if (raw['Hóa giải'] != null) {
    return { ok: false, why: `“${name}” là từ khóa chính diện, Hóa giải phải là null` };
  }

  let doom = null;
  if (tier === 'Tuyệt') {
    if (!raw['Tử kiếp'] || typeof raw['Tử kiếp'] !== 'object' || Array.isArray(raw['Tử kiếp'])) return { ok: false, why: `“${name}” bậc Tuyệt bắt buộc có Tử kiếp` };
    const cond = typeof raw['Tử kiếp']['Điều kiện'] === 'string' ? raw['Tử kiếp']['Điều kiện'].trim() : '';
    if (!cond || luckCharLen(cond) > 220) return { ok: false, why: `“${name}” Điều kiện tử kiếp phải dài 1~220 ký tự` };
    if (!Array.isArray(raw['Tử kiếp']['Cảnh báo']) || raw['Tử kiếp']['Cảnh báo'].length !== 3) return { ok: false, why: `“${name}” Cảnh báo tử kiếp phải gồm đúng 3 đoạn chữ` };
    const warns = [];
    for (const w of raw['Tử kiếp']['Cảnh báo']) {
      const ws = typeof w === 'string' ? w.trim() : '';
      if (!ws || luckCharLen(ws) > 220) return { ok: false, why: `“${name}” mỗi đoạn Cảnh báo phải dài 1~220 ký tự` };
      warns.push(ws);
    }
    let rule = null;
    if (raw['Tử kiếp']['Quy tắc thời hạn'] != null) {
      const rr = raw['Tử kiếp']['Quy tắc thời hạn'];
      if (typeof rr !== 'object' || Array.isArray(rr)) return { ok: false, why: `“${name}” Quy tắc thời hạn phải là đối tượng hoặc null` };
      if (rr['Loại hình'] !== 'Tuổi' && rr['Loại hình'] !== 'Sau khai cuộc') return { ok: false, why: `“${name}” Loại hình thời hạn không hợp lệ` };
      const val = Number(rr['Giá trị']);
      if (!Number.isInteger(val) || val <= 0) return { ok: false, why: `“${name}” Giá trị thời hạn phải là số nguyên dương` };
      rule = { "Loại hình": rr['Loại hình'], "Giá trị": val };
    }
    doom = { "Điều kiện": cond, "Cảnh báo": warns, "Quy tắc thời hạn": rule };
  } else if (raw['Tử kiếp'] != null) {
    return { ok: false, why: `“${name}” không phải bậc Tuyệt nên Tử kiếp phải là null` };
  }

  const clash = [];
  if (raw['Tương khắc'] != null) {
    if (!Array.isArray(raw['Tương khắc']) || raw['Tương khắc'].length > 8) return { ok: false, why: `“${name}” Tương khắc tối đa 8 mục` };
    for (const x of raw['Tương khắc']) {
      const s = typeof x === 'string' ? x.trim() : '';
      if (!s || luckCharLen(s) > 40) return { ok: false, why: `“${name}” tên mục Tương khắc phải dài 1~40 ký tự` };
      if (s !== name && !clash.includes(s)) clash.push(s);
    }
  }

  let flavor = '';
  if (raw['Văn phong'] != null && raw['Văn phong'] !== '') {
    if (typeof raw['Văn phong'] !== 'string') return { ok: false, why: `“${name}” Văn phong phải là chuỗi` };
    flavor = raw['Văn phong'].trim();
    if (luckCharLen(flavor) > 180) return { ok: false, why: `“${name}” Văn phong tối đa 180 ký tự` };
  }

  const item = {
    "Tên gọi": name, "Phẩm cấp": tier, "Hạng mục": cat, "Phù hợp": fits,
    "Giới thiệu": brief, "Hiệu quả": eff, "Cái giá": cost,
    "Tấn giai": promo, "Hóa giải": resolve, "Tử kiếp": doom, "Tương khắc": clash,
  };
  if (flavor) item['Văn phong'] = flavor;
  return { ok: true, item };
}

/** Kiểm định một gói từ khóa Khí vận của Xưởng */
function validateLuckPack(raw, builtinNames) {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return { ok: false, why: 'Gói Khí vận phải là đối tượng', errors: ['Gói Khí vận phải là đối tượng'] };
  const rawPackName = raw['Tên gói'] || raw['Tên tác phẩm'] || raw['包名'] || raw['作品名'] || raw.key || '';
  const packName = [...String(rawPackName).trim()].slice(0, 48).join('');
  if (!packName || packName === LUCK_BUILTIN_PACK || packName === 'Tất cả' || packName === '原版' || packName === '全部') {
    return { ok: false, why: 'Tên gói không hợp lệ hoặc trùng tên bảo lưu', errors: ['Tên gói không hợp lệ hoặc trùng tên bảo lưu'] };
  }
  const rawList = Array.isArray(raw['Từ khóa']) ? raw['Từ khóa'] : (Array.isArray(raw['词条']) ? raw['词条'] : null);
  if (!rawList || !rawList.length) {
    return { ok: false, why: `Gói “${packName}” chưa có từ khóa nào`, errors: [`Gói “${packName}” chưa có từ khóa nào`] };
  }
  const items = [], errors = [], seen = new Set();
  for (const it of rawList) {
    const r = validateLuckItem(it, builtinNames);
    if (!r.ok) { errors.push(r.why); continue; }
    if (seen.has(r.item['Tên gọi'])) { errors.push(`“${r.item['Tên gọi']}” bị lặp trong cùng một gói`); continue; }
    seen.add(r.item['Tên gọi']);
    items.push(r.item);
  }
  if (!items.length) return { ok: false, why: errors[0] || `Gói “${packName}” không có từ khóa hợp lệ`, errors };
  const roleStr = raw['Nhân vật'] != null ? raw['Nhân vật'] : raw['角色'];
  return {
    ok: true,
    pack: {
      key: String(raw.key || packName).trim(),
      "Tên gói": packName,
      "Từ khóa": items,
      "Tác phẩm": raw['Tác phẩm'] || raw['作品'] || null,
      "Tên tác phẩm": raw['Tên tác phẩm'] || raw['作品名'] || packName,
      "Phiên bản": raw['Phiên bản'] || raw['版本'] || 1,
      "Nhân vật": roleStr ? String(roleStr).trim() : '',
    },
    errors,
  };
}

function luckCurrentCharCandidates(win) {
  const W = luckHostWin(win);
  const out = new Set();
  const add = (v) => { if (v != null && String(v).trim()) out.add(String(v).trim()); };
  try { if (typeof getCurrentCharacterName === 'function') add(getCurrentCharacterName()); } catch (_) { /* ignore */ }
  try { if (W && typeof W.getCurrentCharacterName === 'function') add(W.getCurrentCharacterName()); } catch (_) { /* ignore */ }
  try {
    const c = W && W.SillyTavern && typeof W.SillyTavern.getContext === 'function' ? W.SillyTavern.getContext() : null;
    if (c) {
      add(c.name2);
      if (c.characterId != null) {
        add(c.characterId);
        const ch = Array.isArray(c.characters) ? c.characters[c.characterId] : null;
        if (ch) { add(ch.name); add(ch.avatar); }
      }
    }
  } catch (_) { /* ignore */ }
  return out;
}

function readWorkshopLuckRows(win) {
  const W = luckHostWin(win);
  let rows = null;
  const pickRows = (v) => {
    if (!v) return null;
    if (Array.isArray(v[LUCK_WORKSHOP_VAR]) && v[LUCK_WORKSHOP_VAR].length) return v[LUCK_WORKSHOP_VAR];
    if (Array.isArray(v[LUCK_WORKSHOP_VAR_CN]) && v[LUCK_WORKSHOP_VAR_CN].length) return v[LUCK_WORKSHOP_VAR_CN];
    return Array.isArray(v[LUCK_WORKSHOP_VAR]) ? v[LUCK_WORKSHOP_VAR] : Array.isArray(v[LUCK_WORKSHOP_VAR_CN]) ? v[LUCK_WORKSHOP_VAR_CN] : null;
  };
  const tryGet = (fn) => {
    if (typeof fn !== 'function') return null;
    try { return pickRows(fn({ type: 'global' })); } catch (_) { return null; }
  };
  rows = tryGet(typeof getVariables === 'function' ? getVariables : null)
    || tryGet(W && W.getVariables)
    || (W && W.Mvu && typeof W.Mvu.getMvuData === 'function' ? (() => {
      try { return pickRows(W.Mvu.getMvuData({ type: 'global' })); } catch (_) { return null; }
    })() : null);

  if ((!rows || !rows.length) && W && W.localStorage) {
    try {
      const raw = W.localStorage.getItem(LUCK_WORKSHOP_LS);
      const parsed = raw ? JSON.parse(raw) : null;
      if (Array.isArray(parsed)) rows = parsed;
      else if (parsed && Array.isArray(parsed.packs)) rows = parsed.packs;
    } catch (_) { /* ignore */ }
  }

  const list = Array.isArray(rows) ? rows.slice() : [];
  const extLuck = W && W.__DL_EXT__ && W.__DL_EXT__.luck;
  if (extLuck && typeof extLuck.values === 'function') {
    for (const rec of extLuck.values()) {
      if (rec && !rec.destroyed && rec.pack) list.push(rec.pack);
    }
  }

  const chars = luckCurrentCharCandidates(W);
  return list.filter((r) => {
    if (!r || typeof r !== 'object') return false;
    const roleRaw = r['Nhân vật'] != null ? r['Nhân vật'] : r['角色'];
    const role = roleRaw != null ? String(roleRaw).trim() : '';
    if (role && chars.size && !chars.has(role)) return false;
    return true;
  });
}

function mergeWorkshopLuck(baseLib, rawRows, baseNotes) {
  const baseItems = (baseLib && Array.isArray(baseLib['Từ khóa'])) ? baseLib['Từ khóa'] : [];
  const builtinNames = new Set(baseItems.map((e) => e['Tên gọi']));
  const notes = Object.assign({}, baseNotes || {});
  for (const e of baseItems) {
    if (!notes[e['Tên gọi']]) {
      notes[e['Tên gọi']] = e['Tử kiếp']
        ? { "Giới thiệu": e['Giới thiệu'], "Cảnh báo": e['Tử kiếp']['Cảnh báo'] }
        : { "Giới thiệu": e['Giới thiệu'] };
    }
  }
  const rows = Array.isArray(rawRows) ? rawRows : [];
  if (!rows.length) {
    return {
      lib: baseLib,
      notes,
      packs: [{ key: LUCK_BUILTIN_PACK, "Tên gói": LUCK_BUILTIN_PACK, count: baseItems.length, builtin: true }],
      packOf: new Map(baseItems.map((e) => [e['Tên gọi'], LUCK_BUILTIN_PACK])),
      errors: [],
    };
  }

  const taken = new Set(builtinNames);
  const packOf = new Map(baseItems.map((e) => [e['Tên gọi'], LUCK_BUILTIN_PACK]));
  const merged = baseItems.slice();
  const packs = [{ key: LUCK_BUILTIN_PACK, "Tên gói": LUCK_BUILTIN_PACK, count: baseItems.length, builtin: true }];
  const packIndex = new Map();
  const errors = [];

  for (const raw of rows) {
    const v = validateLuckPack(raw, builtinNames);
    if (!v.ok) { errors.push(...v.errors); continue; }
    if (v.errors.length) errors.push(...v.errors);
    const pName = v.pack['Tên gói'];
    let added = 0;
    for (const it of v.pack['Từ khóa']) {
      if (taken.has(it['Tên gọi'])) { errors.push(`“${it['Tên gọi']}” trùng tên với gói khác, đã bỏ qua`); continue; }
      taken.add(it['Tên gọi']);
      const copy = { ...it };
      Object.defineProperty(copy, '_pack', { value: pName, enumerable: false });
      merged.push(copy);
      packOf.set(it['Tên gọi'], pName);
      notes[it['Tên gọi']] = it['Tử kiếp']
        ? { "Giới thiệu": it['Giới thiệu'], "Cảnh báo": it['Tử kiếp']['Cảnh báo'], "Tên gói": pName }
        : { "Giới thiệu": it['Giới thiệu'], "Tên gói": pName };
      added += 1;
    }
    if (added > 0) {
      if (packIndex.has(pName)) {
        packs[packIndex.get(pName)].count += added;
      } else {
        packIndex.set(pName, packs.length);
        packs.push({ key: v.pack.key || pName, "Tên gói": pName, count: added, builtin: false });
      }
    }
  }

  if (merged.length === baseItems.length) {
    return { lib: baseLib, notes, packs, packOf, errors };
  }
  const lib = { ...baseLib, "Từ khóa": merged };
  Object.defineProperty(lib, '_packOf', { value: packOf, enumerable: false });
  Object.defineProperty(lib, '_packs', { value: packs, enumerable: false });
  return { lib, notes, packs, packOf, errors };
}

function luckPackOf(lib, name) {
  if (lib && lib._packOf && typeof lib._packOf.get === 'function') return lib._packOf.get(name) || LUCK_BUILTIN_PACK;
  return LUCK_BUILTIN_PACK;
}

function getLuckLib(baseLib, win) {
  const W = luckHostWin(win);
  if (!baseLib) {
    return W && W.__DL_LUCK__ && typeof W.__DL_LUCK__.lib === 'function' ? W.__DL_LUCK__.lib() : null;
  }
  if (W && W.__DL_LUCK__ && W.__DL_LUCK__._base === baseLib && typeof W.__DL_LUCK__.lib === 'function') {
    return W.__DL_LUCK__.lib();
  }
  const rows = readWorkshopLuckRows(W);
  if (!rows.length) return baseLib;
  return mergeWorkshopLuck(baseLib, rows).lib;
}

function installLuckRuntime(win, baseLib, baseNotes) {
  const W = luckHostWin(win);
  if (!W || !baseLib) return null;
  if (W.__DL_LUCK__ && typeof W.__DL_LUCK__.detach === 'function') {
    try { W.__DL_LUCK__.detach(); } catch (_) { /* ignore */ }
  }
  let state = mergeWorkshopLuck(baseLib, readWorkshopLuckRows(W), baseNotes);
  function rebuild(opts) {
    state = mergeWorkshopLuck(baseLib, readWorkshopLuckRows(W), baseNotes);
    if (!opts || opts.emit !== false) {
      try {
        const Ev = W.CustomEvent || W.Event;
        if (typeof W.dispatchEvent === 'function' && typeof Ev === 'function') {
          W.dispatchEvent(new Ev('dl-luck-changed'));
        }
      } catch (_) { /* ignore */ }
    }
    return state.lib;
  }
  const onWs = () => rebuild({ emit: true });
  try { if (typeof W.addEventListener === 'function') W.addEventListener('dl-workshop-changed', onWs); } catch (_) { /* ignore */ }
  const api = {
    _base: baseLib,
    rebuild,
    lib: () => state.lib,
    notes: () => state.notes,
    packs: () => state.packs,
    packOf: (name) => state.packOf.get(name) || LUCK_BUILTIN_PACK,
    errors: () => state.errors.slice(),
    validateItem: validateLuckItem,
    validatePack: validateLuckPack,
    detach() {
      try { if (typeof W.removeEventListener === 'function') W.removeEventListener('dl-workshop-changed', onWs); } catch (_) { /* ignore */ }
    },
  };
  W.__DL_LUCK__ = api;
  W.DLLuckRebuild = rebuild;
  return api;
}

const LUCK_MAPS = new WeakMap();
function luckIndex(lib) {
  let m = LUCK_MAPS.get(lib);
  if (!m) { m = new Map(lib['Từ khóa'].map((e) => [e['Tên gọi'], e])); LUCK_MAPS.set(lib, m); }
  return m;
}
function luckClash(lib, names, e) {
  const by = luckIndex(lib);
  return names.find((n) => n !== e['Tên gọi'] && ((e['Tương khắc'] || []).includes(n) || ((by.get(n) || {})['Tương khắc'] || []).includes(e['Tên gọi']))) || null;
}

// ── Cấu trúc ngoại gắn Bàn tay vàng ──
const gfIsPlainObj = (x) => !!x && typeof x === 'object' && !Array.isArray(x);
function gfDropHoles(x) {
  if (Array.isArray(x)) return x.filter((v) => v !== undefined && v !== null).map(gfDropHoles);
  if (gfIsPlainObj(x)) {
    const o = {};
    for (const [k, v] of Object.entries(x)) if (v !== undefined) o[k] = gfDropHoles(v);
    return o;
  }
  return x;
}

function gfRootSchema(z, gfType, gfSchema, live) {
  return z.any().transform((input) => {
    let now = null;
    try { now = live(); } catch (_) { now = null; }
    const base = gfIsPlainObj(now) ? now : {};
    const g = gfIsPlainObj(input) && gfIsPlainObj(input['Bàn tay vàng']) ? input['Bàn tay vàng'] : null;
    if (!g || normGfId(g['Loại hình']) !== gfType) return { ...base };
    if (gfIsPlainObj(now) && JSON.stringify(g) === JSON.stringify(now['Bàn tay vàng'])) return { ...base };
    const r = gfSchema.safeParse(g);
    return r.success ? { ...base, "Bàn tay vàng": r.data } : { ...base };
  });
}

function guardGf(gfType, gfSchema, after, before) {
  const was = gfIsPlainObj(before) && gfIsPlainObj(before['Bàn tay vàng']) && normGfId(before['Bàn tay vàng']['Loại hình']) === gfType;
  const cur = gfIsPlainObj(after) && gfIsPlainObj(after['Bàn tay vàng']) ? after['Bàn tay vàng'] : null;
  const is = !!cur && normGfId(cur['Loại hình']) === gfType;
  if (was && !is) {
    return {
      value: JSON.parse(JSON.stringify(before['Bàn tay vàng'])),
      note: cur ? `Bàn tay vàng.Loại hình bị đổi thành “${cur['Loại hình']}”, đã thu hồi` : 'Bàn tay vàng bị xóa, đã thu hồi',
    };
  }
  if (!is) return null;
  const clean = gfDropHoles(cur);
  const r = gfSchema.safeParse(clean);
  if (!r.success) return was ? { value: JSON.parse(JSON.stringify(before['Bàn tay vàng'])), note: 'Bàn tay vàng bị viết hỏng, đã khôi phục về trước lượt này' } : null;
  return JSON.stringify(r.data) === JSON.stringify(cur) ? null : { value: r.data, note: '' };
}

function gfKit(z) {
  const pre = (fn, s) => z.preprocess(fn, s);
  const clamp = (n, lo, hi) => Math.min(hi, Math.max(lo, n));
  const toNum = (v) => (typeof v === 'number' ? v : typeof v === 'string' && v.trim() !== '' ? Number(v.replace(/[^\d.+-]/gu, '')) : NaN);
  const clipStr = (s, max) => (max && [...s].length > max ? [...s].slice(0, max).join('') : s);
  const int = (def, lo = 0, hi = 99999) => pre((v) => { const n = toNum(v); return Number.isFinite(n) ? clamp(Math.round(n), lo, hi) : def; }, z.number());
  const num = (def, lo = 0, hi = 100, dec = 2) => pre((v) => {
    const n = toNum(v);
    if (!Number.isFinite(n)) return def;
    const f = Math.pow(10, dec);
    return Math.round(clamp(n, lo, hi) * f) / f;
  }, z.number());
  const bool = (def = false) => pre((v) => (v === true || v === 'true' ? true : v === false || v === 'false' ? false : def), z.boolean());
  const str = (def = '', max = 0) => pre((v) => {
    if (v == null || typeof v === 'object') return def;
    const s = String(v).trim();
    return s ? clipStr(s, max) : def;
  }, z.string()).catch(def);
  const strNull = (def = null, max = 0) => pre((v) => {
    if (v == null || v === '' || typeof v === 'object') return def;
    const s = String(v).trim();
    return s ? clipStr(s, max) : def;
  }, z.string().nullable()).catch(def);
  const pick = (list, def, aliasMap) => pre((v) => {
    if (v == null || v === '') return def;
    const s = String(v).trim();
    return (aliasMap && aliasMap[s]) || s;
  }, z.enum(list)).catch(def);
  const pickNull = (list, def = null, aliasMap) => pre((v) => {
    if (v == null || v === '') return def;
    const raw = String(v).trim();
    const s = (aliasMap && aliasMap[raw]) || raw;
    return list.includes(s) ? s : def;
  }, z.enum(list).nullable()).catch(def);
  const list = (shape, max) => pre((v) => {
    const a = Array.isArray(v) ? v : gfIsPlainObj(v) ? Object.values(v) : [];
    return a.filter(gfIsPlainObj).slice(-max);
  }, z.array(typeof shape.parse === 'function' ? shape : z.object(shape)));
  const headList = (shape, max) => pre((v) => {
    const a = Array.isArray(v) ? v : gfIsPlainObj(v) ? Object.values(v) : [];
    return a.filter(gfIsPlainObj).slice(0, max);
  }, z.array(typeof shape.parse === 'function' ? shape : z.object(shape)));
  const strList = (max, itemMax = 48) => pre((v) => {
    const a = Array.isArray(v) ? v : [];
    const seen = new Set();
    const out = [];
    for (const x of a) {
      if (x == null || typeof x === 'object') continue;
      const s = clipStr(String(x).trim(), itemMax);
      if (s && !seen.has(s)) { seen.add(s); out.push(s); }
    }
    return out.slice(0, max);
  }, z.array(z.string()));
  const derived = () => pre(() => null, z.any());
  return { pre, int, num, bool, str, strNull, pick, pickNull, list, headList, strList, derived, clipStr };
}

function gfRewardSchema(z, K) {
  const promoShape = z.object({
    "Điều kiện": K.str('', 240),
    "Tiến độ": K.str('', 100),
    "Tên sau tấn giai": K.strNull(null, 45),
    "Hiệu quả sau tấn giai": K.str('', 450),
  }).nullable().catch(null);
  const fixShape = z.object({ "Điều kiện": K.str('', 240) }).nullable().catch(null);
  const doomShape = z.object({
    "Điều kiện": K.str('', 240),
    "Triệu chứng": K.pick(['Chưa hiện', 'Sắp tới', 'Giáng lâm'], 'Chưa hiện', ALIAS['Triệu chứng']),
    "Thời hạn": K.strNull(null, 60),
  }).nullable().catch(null);
  const luckObj = z.object({
    "Phẩm cấp": K.pick(LUCK_TIERS, 'Tím', ALIAS['Phẩm cấp khí vận']),
    "Hạng mục": K.pick(LUCK_CATS, 'Cơ duyên', ALIAS['Hạng mục từ khóa']),
    "Hiệu quả": K.str('', 450),
    "Cái giá": K.strNull(null, 320),
    "Trạng thái": K.pick(['Đang hiệu lực', 'Áp chế'], 'Đang hiệu lực', ALIAS['Trạng thái từ khóa']),
    "Tấn giai": promoShape,
    "Hóa giải": fixShape,
    "Tử kiếp": doomShape,
  });
  return z.object({
    "Tên gọi": K.str('Phần thưởng chưa rõ', 60),
    "Phẩm cấp": K.pickNull(GF_REWARD_TIERS, null, ALIAS['Phẩm cấp khí vận']),
    "Nguồn gốc": K.pick(GF_REWARD_SOURCES, 'Nhiệm vụ', GF_SOURCE_ALIAS),
    "Xuất xứ": K.str('Đấu La', 40),
    "Giải thích": K.str('', 320),
    "Giới hạn": K.pre((v) => (typeof v === 'string' && v.trim() ? v.trim().slice(0, 200) : undefined), z.string().optional()).catch(undefined),
    "Điểm ưu đãi": K.pre((v) => { const n = Number(v); return Number.isFinite(n) && Math.round(n) >= 0 ? Math.round(n) : undefined; }, z.number().optional()).catch(undefined),
    "Điểm rơi": K.pick(GF_DROP_TARGETS, 'Khác', GF_DROP_ALIAS),
    "Ngày tháng": K.str('', 60),
    "Trạng thái": K.pick(['Chờ nhập sổ', 'Đã nhập sổ'], 'Chờ nhập sổ', { '待入账': 'Chờ nhập sổ', '已入账': 'Đã nhập sổ' }),
    "Từ khóa": K.pre((v) => (gfIsPlainObj(v) ? normalizeLuckRaw(v) : undefined), luckObj.optional()).catch(undefined),
  }).transform((r) => {
    const o = { ...r };
    if (!o['Từ khóa']) delete o['Từ khóa'];
    if (!o['Giới hạn']) delete o['Giới hạn'];
    if (o['Điểm ưu đãi'] == null) delete o['Điểm ưu đãi'];
    return o;
  });
}

function gfCommonShape(z, K, gfType, tones, opts) {
  const win = opts && opts.win;
  const defTone = gfDefaultTone(gfType, tones, win);
  const seesLuck = opts && typeof opts['Khí vận tri tình'] === 'boolean' ? opts['Khí vận tri tình'] : gfSeesLuck(gfType, null, win);
  const toneSchema = K.pre((v) => (gfIsPlainObj(v) ? v : {}), z.object({
    "Tên gọi": K.str(defTone['Tên gọi'], 40),
    "Xưng hô": K.str(defTone['Xưng hô'], 40),
    "Thiết lập": K.strNull(null, 40),
    "Mô tả": K.str(defTone['Mô tả'], 300),
  }));
  const taskSchema = z.object({
    "Tiêu đề": K.str('Nhiệm vụ chưa đặt tên', 60),
    "Hạng mục": K.pick(GF_TASK_CATS, 'Thường nhật', GF_TASK_CAT_ALIAS),
    "Nội dung": K.str('', 240),
    "Thời hạn": K.str('Không hạn', 60),
    "Phần thưởng": K.str('', 160),
    "Thất bại": K.str('Không', 160),
    "Trạng thái": K.pick(GF_TASK_STATES, 'Đang tiến hành', GF_TASK_STATE_ALIAS),
  });
  const logSchema = z.object({
    "Tên gọi": K.str('', 60),
    "Điểm rơi": K.pick(GF_DROP_TARGETS, 'Khác', GF_DROP_ALIAS),
    "Ngày tháng": K.str('', 60),
  });
  return {
    "Loại hình": z.literal(gfType).catch(gfType),
    "Khí vận tri tình": K.bool(seesLuck),
    "Nhắc nhở": K.str('', 320),
    "Khẩu vị": toneSchema,
    "Nhiệm vụ": K.list(taskSchema, 8),
    "Chờ nhập sổ": K.list(gfRewardSchema(z, K), 20),
    "Nhật ký nhập sổ": K.headList(logSchema, 12),
  };
}

function gfBlockSchema(z, gfType, extraShape, finish, tones, opts) {
  const K = gfKit(z);
  const base = K.pre(
    (v) => (gfIsPlainObj(v) ? v : {}),
    z.object({ ...gfCommonShape(z, K, gfType, tones, opts), ...extraShape }),
  );
  return typeof finish === 'function' ? base.transform(finish) : base;
}

function gfHeroEq(stat) {
  const h = stat && stat['Nhân vật chính'];
  if (!h || typeof h !== 'object') return 1;
  if (h['Chiến lực'] && typeof h['Chiến lực'] === 'object' && Number.isFinite(h['Chiến lực']['Thường thái']) && typeof realmLvOfPower === 'function') {
    return Math.max(1, Math.round(realmLvOfPower(h['Chiến lực']['Thường thái'])));
  }
  return Number.isFinite(h['Cấp bậc Hồn lực']) ? Math.max(1, h['Cấp bậc Hồn lực']) : 1;
}

function gfHeroType(stat) {
  const h = stat && stat['Nhân vật chính'];
  if (!h || typeof h !== 'object') return 'Hồn sư nhân loại';
  if (h['Xuất thân'] === 'Hồn thú') return 'Hồn thú';
  if ((h['Thần đồ'] && h['Thần đồ']['Thần vị']) || h['Thần giai'] || (Number(h['Cấp bậc Hồn lực']) >= 100)) return 'Thần chỉ';
  return 'Hồn sư nhân loại';
}

function gfFixDropTarget(target, part) {
  if (target === 'Ví tiền' && part === 'Thần Giới') return 'Hành trang';
  return target;
}

function gfPushPending(G, reward, part) {
  const item = { ...reward, "Điểm rơi": gfFixDropTarget(reward['Điểm rơi'] || 'Khác', part), "Trạng thái": 'Chờ nhập sổ' };
  const list = Array.isArray(G['Chờ nhập sổ']) ? G['Chờ nhập sổ'].slice() : [];
  list.push(item);
  G['Chờ nhập sổ'] = list.slice(-20);
  return item;
}

function gfOnUpdatedCommon(gfType, after, before) {
  const G = after && after['Bàn tay vàng'];
  if (!G || normGfId(G['Loại hình']) !== gfType) return;
  const prevG = before && gfIsPlainObj(before['Bàn tay vàng']) && normGfId(before['Bàn tay vàng']['Loại hình']) === gfType ? before['Bàn tay vàng'] : null;
  const part = (after['Thời không'] && after['Thời không']['Phần hiện tại']) || null;
  const todayStr = (after['Thời không'] && after['Thời không']['Ngày giới ngoại']) || '';
  const todayKey = dateKey(todayStr);

  if (prevG && gfIsPlainObj(prevG['Khẩu vị'])) G['Khẩu vị'] = JSON.parse(JSON.stringify(prevG['Khẩu vị']));
  if (prevG && typeof prevG['Khí vận tri tình'] === 'boolean') G['Khí vận tri tình'] = prevG['Khí vận tri tình'];
  const log = prevG && Array.isArray(prevG['Nhật ký nhập sổ']) ? JSON.parse(JSON.stringify(prevG['Nhật ký nhập sổ'])) : (Array.isArray(G['Nhật ký nhập sổ']) ? G['Nhật ký nhập sổ'].slice() : []);

  const prevActive = new Set((prevG && Array.isArray(prevG['Nhiệm vụ']) ? prevG['Nhiệm vụ'] : []).filter((t) => t['Trạng thái'] === 'Đang tiến hành').map((t) => t['Tiêu đề']));
  const rawTasks = Array.isArray(G['Nhiệm vụ']) ? G['Nhiệm vụ'] : [];
  let activeCount = 0;
  const keepFlags = rawTasks.map((t) => {
    if (t['Trạng thái'] !== 'Đang tiến hành') return true;
    if (prevActive.has(t['Tiêu đề'])) { activeCount += 1; return activeCount <= 3; }
    return null;
  });
  const tasks = [];
  for (let i = 0; i < rawTasks.length; i += 1) {
    let keep = keepFlags[i];
    if (keep === null) {
      if (activeCount < 3) { activeCount += 1; keep = true; }
      else keep = false;
    }
    if (!keep) continue;
    const t = { ...rawTasks[i] };
    if (t['Trạng thái'] === 'Đang tiến hành' && t['Thời hạn'] && t['Thời hạn'] !== 'Không hạn' && t['Thời hạn'] !== '不限' && todayKey != null) {
      const dueKey = dateKey(t['Thời hạn']);
      if (dueKey != null && todayKey > dueKey) t['Trạng thái'] = 'Đã thất bại';
    }
    tasks.push(t);
  }
  G['Nhiệm vụ'] = tasks.slice(-8);

  const pending = [];
  for (const r of (Array.isArray(G['Chờ nhập sổ']) ? G['Chờ nhập sổ'] : [])) {
    const fixed = { ...r, "Điểm rơi": gfFixDropTarget(r['Điểm rơi'], part) };
    if (fixed['Trạng thái'] === 'Đã nhập sổ') {
      log.unshift({ "Tên gọi": fixed['Tên gọi'], "Điểm rơi": fixed['Điểm rơi'], "Ngày tháng": fixed['Ngày tháng'] || todayStr });
    } else {
      pending.push(fixed);
    }
  }
  G['Chờ nhập sổ'] = pending.slice(-20);
  G['Nhật ký nhập sổ'] = log.slice(0, 12);
}

function gfPickLuckReward(lib, stat, tier, source, today, rand = Math.random) {
  if (!lib || !Array.isArray(lib['Từ khóa'])) return null;
  const ownedObj = (stat && stat['Nhân vật chính'] && stat['Nhân vật chính']['Khí vận'] && stat['Nhân vật chính']['Khí vận']['Từ khóa']) || {};
  const pendingLuck = ((stat && stat['Bàn tay vàng'] && stat['Bàn tay vàng']['Chờ nhập sổ']) || [])
    .filter((r) => r && r['Trạng thái'] === 'Chờ nhập sổ' && r['Điểm rơi'] === 'Khí vận' && r['Từ khóa']);
  const ownedNames = [...new Set(Object.keys(ownedObj).concat(pendingLuck.map((r) => r['Tên gọi'])))];
  if (ownedNames.length >= 9) return null;
  if (tier === 'Thải') {
    const rb = Object.values(ownedObj).filter((x) => x && x['Phẩm cấp'] === 'Thải').length
      + pendingLuck.filter((r) => r['Phẩm cấp'] === 'Thải').length;
    if (rb >= 2) return null;
  }
  const heroType = gfHeroType(stat);
  const cand = lib['Từ khóa'].filter((e) => e['Phẩm cấp'] === tier && !isLuckBad(e) && luckFits(e, heroType) && !ownedNames.includes(e['Tên gọi']) && !luckClash(lib, ownedNames, e));
  if (!cand.length) return null;
  const e = cand[Math.floor(rand() * cand.length)];
  const entry = {
    "Phẩm cấp": e['Phẩm cấp'],
    "Hạng mục": e['Hạng mục'],
    "Hiệu quả": e['Hiệu quả'],
    "Cái giá": e['Cái giá'] || null,
    "Trạng thái": 'Đang hiệu lực',
    "Tấn giai": e['Phẩm cấp'] !== 'Thải' && e['Tấn giai'] ? {
      "Điều kiện": e['Tấn giai']['Điều kiện'],
      "Tiến độ": '',
      "Tên sau tấn giai": e['Tấn giai']['Tên sau tấn giai'] || null,
      "Hiệu quả sau tấn giai": e['Tấn giai']['Hiệu quả sau tấn giai'],
    } : null,
    "Hóa giải": null,
    "Tử kiếp": null,
  };
  return {
    "Tên gọi": e['Tên gọi'],
    "Phẩm cấp": e['Phẩm cấp'],
    "Nguồn gốc": source,
    "Xuất xứ": 'Đấu La',
    "Giải thích": e['Giới thiệu'],
    "Điểm rơi": 'Khí vận',
    "Ngày tháng": today || '',
    "Trạng thái": 'Chờ nhập sổ',
    "Từ khóa": entry,
  };
}

function gfPrizeCategory(x) {
  if (!x) return 'Khác';
  if (x['Điểm rơi'] === 'Công pháp') return 'Công pháp';
  if (x['Loại hình'] || x['Hạng mục']) return x['Loại hình'] || x['Hạng mục'];
  const n = String(x['Tên gọi'] || '') + ' ' + String(x['Giải thích'] || '');
  if (/ký ức|tâm đắc|thủ trác|thể ngộ|chiến ức|cảm ngộ/iu.test(n)) return 'Ký ức tu hành';
  if (/đan|thang|hoàn|tán|dịch|lộ|tửu|mì|quả|thảo|chi|liên|sâm|hoa/iu.test(n)) return 'Đan dược linh thực';
  if (/công|quyết|kinh|pháp|thuật|kiếm ý|hô hấp|bộ|đồng/iu.test(n)) return 'Công pháp';
  if (/tinh huyết|huyết mạch|cốt|tủy|hồn hoàn|thú hồn/iu.test(n) || x['Điểm rơi'] === 'Hồn cốt' || x['Điểm rơi'] === 'Hồn hoàn') return 'Huyết mạch cốt hoàn';
  if (/đồ|phương|quyển|phổ|trận/iu.test(n)) return 'Bí quyển đồ phổ';
  if (/kiếm|đao|thương|chùy|thuẫn|giáp|châm|pháo|kính|tháp|đỉnh|chung|ấn|xích|nhận/iu.test(n)) return 'Pháp bảo khí vật';
  return x['Điểm rơi'] || 'Kỳ vật';
}

const GF_ART_BASE_WEIGHT = 0.40;
const GF_ART_TARGET_SHARE = 0.048;

function gfOwnedArtNames(stat) {
  const out = new Set();
  const arts = stat && stat['Nhân vật chính'] && stat['Nhân vật chính']['Công pháp'];
  if (arts && typeof arts === 'object' && !Array.isArray(arts)) {
    for (const k of Object.keys(arts)) if (k && k.trim()) out.add(k.trim());
  }
  const pend = (stat && stat['Bàn tay vàng'] && Array.isArray(stat['Bàn tay vàng']['Chờ nhập sổ'])) ? stat['Bàn tay vàng']['Chờ nhập sổ'] : [];
  for (const r of pend) {
    if (r && r['Trạng thái'] === 'Chờ nhập sổ' && r['Điểm rơi'] === 'Công pháp' && r['Tên gọi']) out.add(String(r['Tên gọi']).trim());
  }
  return out;
}

function gfRollPoolReward({ pool, luckLib: lib, stat, gfType, tier, source, rand = Math.random, luckChance = 0.1, seen = null, batch = null }) {
  const part = (stat && stat['Thời không'] && stat['Thời không']['Phần hiện tại']) || null;
  const today = (stat && stat['Thời không'] && stat['Thời không']['Ngày giới ngoại']) || '';
  const band = gfStrengthBand(gfHeroEq(stat));
  const rawList = Array.isArray(pool) ? pool : (pool && (pool['Phần thưởng'] || pool['奖品'])) || [];
  const items = rawList.filter((x) => x && x['Phẩm cấp'] === tier && !(gfType !== 'Thâm Lam Cộng Điểm' && x['Điểm rơi'] === 'Bảng'));
  let cand = items.filter((x) => Array.isArray(x['Khoảng cường độ']) && x['Khoảng cường độ'].includes(band));
  if (!cand.length && items.length) {
    let bestDist = Infinity;
    for (const x of items) {
      const segs = Array.isArray(x['Khoảng cường độ']) && x['Khoảng cường độ'].length ? x['Khoảng cường độ'] : [band];
      const dist = Math.min(...segs.map((s) => Math.abs(s - band)));
      if (dist < bestDist) { bestDist = dist; cand = [x]; }
      else if (dist === bestDist) cand.push(x);
    }
  }

  const ownedArts = gfOwnedArtNames(stat);
  if (ownedArts.size && cand.length > 1) {
    const filtered = cand.filter((x) => !(x['Điểm rơi'] === 'Công pháp' && ownedArts.has(String(x['Tên gọi'] || '').trim())));
    if (filtered.length) cand = filtered;
  }

  let picked = null;
  if (cand.length === 1) {
    picked = cand[0];
  } else if (cand.length > 1) {
    if (batch && !batch.drops) batch.drops = new Map();
    const seenSet = seen && typeof seen.has === 'function' ? seen : null;
    const hasArt = cand.some((x) => x['Điểm rơi'] === 'Công pháp');
    const hasCustomWeight = hasArt || !!(seenSet && seenSet.size) || !!batch;
    if (!hasCustomWeight) {
      picked = cand[Math.floor(rand() * cand.length)];
    } else {
      const artCntInCand = hasArt ? cand.reduce((n, x) => n + (x['Điểm rơi'] === 'Công pháp' ? 1 : 0), 0) : 0;
      const nonArtCntInCand = cand.length - artCntInCand;
      const artNormWeight = (artCntInCand > 0 && nonArtCntInCand > 0)
        ? Math.min(GF_ART_BASE_WEIGHT, (GF_ART_TARGET_SHARE * nonArtCntInCand) / ((1 - GF_ART_TARGET_SHARE) * artCntInCand))
        : GF_ART_BASE_WEIGHT;
      let totalW = 0;
      const weights = cand.map((x) => {
        let w = 1;
        if (x['Điểm rơi'] === 'Công pháp') {
          w *= artNormWeight;
          if (batch && batch.drops) {
            const artCnt = batch.drops.get('Công pháp') || 0;
            if (artCnt >= 2) w *= 0.06;
            else if (artCnt >= 1) w *= 0.22;
          }
        }
        if (batch && batch.names && batch.names.has(x['Tên gọi'])) w *= 0.001;
        else if (seenSet && seenSet.has(x['Tên gọi'])) w *= 0.05;
        if (batch && batch.sources) {
          const src = x['Xuất xứ'] || 'Đấu La';
          const cnt = batch.sources.get(src) || 0;
          const lim = src === 'Đấu La' ? 2 : 1;
          if (cnt >= lim) w *= 0.15;
        }
        if (batch && batch.cats) {
          const cat = gfPrizeCategory(x);
          if ((batch.cats.get(cat) || 0) >= 2) w *= 0.25;
        }
        totalW += w;
        return w;
      });
      if (!(totalW > 0)) {
        picked = cand[Math.floor(rand() * cand.length)];
      } else {
        let roll = rand() * totalW;
        picked = cand[cand.length - 1];
        for (let i = 0; i < cand.length; i += 1) {
          roll -= weights[i];
          if (roll < 0) { picked = cand[i]; break; }
        }
      }
    }
    if (picked && picked['Điểm rơi'] === 'Công pháp' && ownedArts.has(String(picked['Tên gọi'] || '').trim())) {
      const nonArts = cand.filter((x) => x['Điểm rơi'] !== 'Công pháp');
      if (nonArts.length) picked = nonArts[Math.floor(rand() * nonArts.length)];
    }
  }

  const highTier = GF_TIER_UP.indexOf(tier) >= GF_TIER_UP.indexOf('Tím');
  if (highTier && (!picked || picked['Điểm rơi'] !== 'Khí vận') && rand() < luckChance) {
    const lr = gfPickLuckReward(lib, stat, tier, source, today, rand);
    if (lr) {
      if (batch) {
        if (batch.names) batch.names.add(lr['Tên gọi']);
        if (batch.cats) batch.cats.set('Khí vận', (batch.cats.get('Khí vận') || 0) + 1);
        if (batch.drops) batch.drops.set('Khí vận', (batch.drops.get('Khí vận') || 0) + 1);
      }
      return lr;
    }
  }
  if (!picked) {
    return {
      "Tên gọi": `Kỳ trân bậc ${tier}`,
      "Phẩm cấp": tier,
      "Nguồn gốc": source,
      "Xuất xứ": 'Đấu La',
      "Giải thích": 'Một phần cơ duyên tiếp tế phù hợp tu vi hiện tại.',
      "Điểm rơi": 'Hành trang',
      "Ngày tháng": today,
      "Trạng thái": 'Chờ nhập sổ',
    };
  }
  if (batch) {
    const src = picked['Xuất xứ'] || 'Đấu La';
    const cat = gfPrizeCategory(picked);
    const drop = picked['Điểm rơi'] || 'Hành trang';
    if (batch.names) batch.names.add(picked['Tên gọi']);
    if (batch.sources) batch.sources.set(src, (batch.sources.get(src) || 0) + 1);
    if (batch.cats) batch.cats.set(cat, (batch.cats.get(cat) || 0) + 1);
    if (batch.drops) batch.drops.set(drop, (batch.drops.get(drop) || 0) + 1);
  }
  const out = {
    "Tên gọi": picked['Tên gọi'],
    "Phẩm cấp": picked['Phẩm cấp'],
    "Nguồn gốc": source,
    "Xuất xứ": picked['Xuất xứ'] || 'Đấu La',
    "Giải thích": picked['Giải thích'] || '',
    "Điểm rơi": gfFixDropTarget(picked['Điểm rơi'], picked['Xuất xứ'], part),
    "Ngày tháng": today,
    "Trạng thái": 'Chờ nhập sổ',
  };
  if (picked['Hạng mục'] || picked['Loại']) out['Hạng mục'] = picked['Hạng mục'] || picked['Loại'];
  if (picked['Giới hạn']) out['Giới hạn'] = picked['Giới hạn'];
  if (picked['Phục sinh']) out['Phục sinh'] = true;
  if (picked['Điểm rơi'] === 'Tiền tệ' && picked['Số lượng']) out['Số lượng'] = picked['Số lượng'];
  return out;
}

function gfDeleteTask(G, payload = {}) {
  if (!G || !Array.isArray(G['Nhiệm vụ'])) return { ok: false, why: 'Không tìm thấy danh sách nhiệm vụ' };
  const idx = Number.isInteger(payload.idx) ? payload.idx : -1;
  const wantTitle = typeof payload['Tiêu đề'] === 'string' ? payload['Tiêu đề'].trim() : (typeof payload['标题'] === 'string' ? payload['标题'].trim() : '');
  let hit = -1;
  if (idx >= 0 && idx < G['Nhiệm vụ'].length) {
    const t = G['Nhiệm vụ'][idx];
    if (t && (!wantTitle || t['Tiêu đề'] === wantTitle)) hit = idx;
  }
  if (hit < 0 && wantTitle) {
    hit = G['Nhiệm vụ'].findIndex((t) => t && t['Tiêu đề'] === wantTitle);
  }
  if (hit < 0) return { ok: false, why: 'Danh sách nhiệm vụ đã thay đổi, vui lòng thử lại' };
  const [removed] = G['Nhiệm vụ'].splice(hit, 1);
  return { ok: true, "Tiêu đề": (removed && removed['Tiêu đề']) || wantTitle || 'Nhiệm vụ' };
}

function gfApplyTone(G, gfType, payload, win) {
  if (!G || !payload || typeof payload !== 'object') return { ok: false, why: 'Nội dung khẩu vị chưa đầy đủ' };
  const clip = (s, max) => { const t = String(s == null ? '' : s).trim(); return max && [...t].length > max ? [...t].slice(0, max).join('') : t; };
  const info = gfInfoOf(gfType, win) || {};
  const oldTone = G['Khẩu vị'] || {};
  const name = clip(payload['Tên gọi'] || payload['名字'], 40) || oldTone['Tên gọi'] || info['Tên mặc định'] || 'Hệ thống';
  const call = clip(payload['Xưng hô'] || payload['称呼'], 40) || oldTone['Xưng hô'] || info['Xưng hô mặc định'] || 'Ký chủ';
  const preset = clip(payload['Thiết lập'] || payload['预设'], 40) || null;
  const desc = clip(payload['Mô tả'] || payload['描述'], 300);
  G['Khẩu vị'] = { "Tên gọi": name, "Xưng hô": call, "Thiết lập": preset, "Mô tả": desc };
  return { ok: true, "Khẩu vị": G['Khẩu vị'] };
}

function gfDiscardPending(G, payload = {}) {
  if (!G || !Array.isArray(G['Chờ nhập sổ'])) return { ok: false, why: 'Không tìm thấy danh sách chờ nhập sổ' };
  const idx = Number.isInteger(payload.idx) ? payload.idx : -1;
  const wantName = typeof payload['Tên gọi'] === 'string' ? payload['Tên gọi'].trim() : (typeof payload['名称'] === 'string' ? payload['名称'].trim() : '');
  let hit = -1;
  if (idx >= 0 && idx < G['Chờ nhập sổ'].length) {
    const item = G['Chờ nhập sổ'][idx];
    if (item && item['Trạng thái'] === 'Chờ nhập sổ' && (!wantName || item['Tên gọi'] === wantName)) hit = idx;
  }
  if (hit < 0 && wantName) {
    for (let i = G['Chờ nhập sổ'].length - 1; i >= 0; i -= 1) {
      const item = G['Chờ nhập sổ'][i];
      if (item && item['Trạng thái'] === 'Chờ nhập sổ' && item['Tên gọi'] === wantName) { hit = i; break; }
    }
  }
  if (hit < 0) return { ok: false, why: 'Mục chờ nhập sổ này đã không còn trong danh sách' };
  const [removed] = G['Chờ nhập sổ'].splice(hit, 1);
  return { ok: true, "Tên gọi": removed['Tên gọi'], "Điểm rơi": removed['Điểm rơi'] || 'Khác' };
}

function gfRecentProse(env, maxMsgs = 4, maxChars = 1800) {
  const list = env && typeof env.chat === 'function' ? (env.chat() || []) : [];
  if (!Array.isArray(list) || !list.length) return '(Chưa có chính văn)';
  const tail = list.filter((m) => m && !m.is_hidden && !m.is_system).slice(-maxMsgs);
  const cleaned = tail.map((m) => {
    const raw = String(m.mes != null ? m.mes : (m.message != null ? m.message : ''));
    return raw
      .replace(/<(UpdateVariable|update|thinking|think|core_review|thẩm_tra_cốt_lõi|核心审查|status|StatusPlaceHolderImpl)[^>]*>[\s\S]*?<\/\1>/giu, '')
      .replace(/```[\s\S]*?```/gu, '')
      .replace(/<[^>]+>/gu, '')
      .replace(/\n{2,}/gu, '\n')
      .trim();
  }).filter(Boolean).join('\n…\n');
  if (!cleaned) return '(Chưa có chính văn)';
  return cleaned.length > maxChars ? cleaned.slice(-maxChars) : cleaned;
}

function gfPromptContext(stat, env) {
  const h = (stat && stat['Nhân vật chính']) || {};
  const t = (stat && stat['Thời không']) || {};
  const G = (stat && stat['Bàn tay vàng']) || {};
  const pw = h['Chiến lực'] && typeof h['Chiến lực'] === 'object' ? (h['Chiến lực']['Văn bản thực chiến'] || fmtPower(h['Chiến lực']['Thực chiến'] || h['Chiến lực']['Thường thái'])) : null;
  const souls = h['Võ Hồn'] && typeof h['Võ Hồn'] === 'object' ? Object.keys(h['Võ Hồn']).join(', ') : '';
  const present = stat && stat['Nhân vật'] && typeof stat['Nhân vật'] === 'object'
    ? Object.entries(stat['Nhân vật']).filter(([, p]) => p && p['Có mặt']).map(([k]) => k)
    : [];
  const heroBits = [
    h['Họ tên'] ? `Họ tên: ${h['Họ tên']}` : '',
    t['Phần hiện tại'] ? `Phần: ${t['Phần hiện tại']}` : '',
    t['Ngày giới ngoại'] ? `Ngày giới ngoại: ${t['Ngày giới ngoại']}` : '',
    t['Địa điểm'] ? `Địa điểm: ${t['Địa điểm']}` : '',
    h['Xuất thân'] ? `Xuất thân: ${h['Xuất thân']}` : '',
    pw ? `Chiến lực thực chiến: ${pw}` : '',
    h['Cấp bậc Hồn lực'] != null ? `Hồn lực: cấp ${h['Cấp bậc Hồn lực']}` : '',
    souls ? `Võ Hồn: ${souls}` : '',
    h['Thương thế'] && String(h['Thương thế']) !== 'Không' ? `Thương thế: ${h['Thương thế']}` : '',
    present.length ? `Có mặt: ${present.join(', ')}` : '',
  ].filter(Boolean);

  const g0 = stat && stat['Chỉ dẫn nguyên tác'];
  const guideBits = [];
  if (t['Màn hiện tại']) guideBits.push(`Màn hiện tại: ${t['Màn hiện tại']}`);
  if (g0 && typeof g0 === 'object') {
    if (g0['Sự kiện hiện tại']) guideBits.push(`Sự kiện hiện tại: ${g0['Sự kiện hiện tại']}`);
  } else if (typeof g0 === 'string' && g0.trim()) {
    guideBits.push(g0.trim());
  }

  const nc = stat && stat['Cốt lõi tự sự'];
  const coreText = nc && typeof nc === 'object' && nc['Cốt lõi']
    ? `${nc['Cốt lõi']}${nc['Giai đoạn'] ? ` (Giai đoạn: ${nc['Giai đoạn']})` : ''}`
    : 'Không có';

  const luckMap = (h['Khí vận'] && h['Khí vận']['Từ khóa'] && typeof h['Khí vận']['Từ khóa'] === 'object') ? h['Khí vận']['Từ khóa'] : {};
  const luckList = Object.entries(luckMap).map(([nm, e]) => {
    if (!e || typeof e !== 'object') return nm;
    const dj = e['Tử kiếp'] && e['Tử kiếp']['Triệu chứng'] && e['Tử kiếp']['Triệu chứng'] !== 'Chưa hiện'
      ? ` [Tử kiếp: ${e['Tử kiếp']['Triệu chứng']}${e['Tử kiếp']['Thời hạn'] ? ', hạn ' + e['Tử kiếp']['Thời hạn'] : ''}]`
      : '';
    return `${nm} (${e['Phẩm cấp'] || ''} · ${e['Trạng thái'] || 'Đang hiệu lực'}): ${e['Hiệu quả'] || ''}${dj}`;
  });

  const tone = (G['Khẩu vị'] && typeof G['Khẩu vị'] === 'object') ? G['Khẩu vị'] : {};
  const toneText = `Tên gọi: ${tone['Tên gọi'] || 'Hệ thống'}; Xưng hô: ${tone['Xưng hô'] || 'Ký chủ'}${tone['Thiết lập'] ? `; Thiết lập: ${tone['Thiết lập']}` : ''}${tone['Mô tả'] ? `; Phong cách: ${tone['Mô tả']}` : ''}`;

  return {
    "Tóm tắt nhân vật chính": heroBits.join('; ') || '(Không)',
    "Chính văn gần đây": gfRecentProse(env),
    "Chỉ dẫn nguyên tác": guideBits.join('; ') || '(Không có mốc nguyên tác cụ thể)',
    "Cốt lõi tự sự": coreText,
    "Khí vận": luckList.length ? luckList.join('; ') : 'Không có',
    "Khẩu vị": toneText,
  };
}

function gfParseJsonObject(raw) {
  let s = String(raw == null ? '' : raw).replace(/<think(?:ing)?>[\s\S]*?<\/think(?:ing)?>/giu, '').trim();
  const fenced = /```(?:json)?\s*([\s\S]*?)```/iu.exec(s);
  if (fenced) s = fenced[1].trim();
  const a = s.indexOf('{'), b = s.lastIndexOf('}');
  if (a < 0 || b <= a) return null;
  try {
    const obj = JSON.parse(s.slice(a, b + 1));
    return gfIsPlainObj(obj) ? obj : null;
  } catch (_) { return null; }
}

function gfRollTable(table, rand = Math.random) {
  const total = table.reduce((s, [, w]) => s + Math.max(0, w), 0);
  if (!(total > 0)) return table[table.length - 1][0];
  let r = rand() * total;
  for (const [k, w] of table) {
    r -= Math.max(0, w);
    if (r < 0) return k;
  }
  return table[table.length - 1][0];
}

function gfFillTemplate(tpl, map) {
  return String(tpl || '').replace(/\{\{([^{}]+)\}\}/gu, (m, k) => (Object.prototype.hasOwnProperty.call(map, k) ? String(map[k] == null ? '' : map[k]) : m));
}


/* Bàn tay vàng · Mô Phỏng Tương Lai (cấu trúc biến + tiếp tế mỗi ngày / hết hạn / chống sửa bậy + suy diễn ba ngày ngầm)
 * Quy tắc:
 *   - Suy diễn.Còn lại tối đa 3 (mỗi ngày giới ngoại bù 1, nhiệm vụ thưởng lượt cũng không vượt quá 3); Từ/Đến lấy đúng Ngày[0] và Ngày[2].
 *   - Nội dung Báo cáo do chạy ngầm sinh ra rồi kịch bản ghi; AI chỉ được phép đổi Có hiệu lực → Đã lệch hướng, cấm tự viết báo cáo hay Đã hết hạn.
 *   - Ngày giới ngoại vượt quá Báo cáo.Đến tự động đổi Đã hết hạn.
 *   - Khi chạy ngầm trả về JSON không hợp lệ / quá giờ / lỗi mạng, tuyệt đối không trừ Còn lại và trả về thông báo rõ để thử lại.
 */
const GF_DEF = (() => {
  const clip = (s, max) => {
    const t = String(s == null ? '' : s).trim();
    return max && [...t].length > max ? [...t].slice(0, max).join('') : t;
  };
  const MODES = ['Hành động', 'Cách chết'];
  const MODE_ALIAS = { '行动': 'Hành động', '死法': 'Cách chết' };
  const RISKS = ['Thấp', 'Trung bình', 'Cao', 'Chí mạng'];
  const RISK_ALIAS = { '低': 'Thấp', '中': 'Trung bình', '高': 'Cao', '致命': 'Chí mạng' };
  const STATES = ['Có hiệu lực', 'Đã lệch hướng', 'Đã hết hạn'];
  const STATE_ALIAS = { '有效': 'Có hiệu lực', '已偏离': 'Đã lệch hướng', '已过期': 'Đã hết hạn' };

  function normReportObj(raw) {
    if (!gfIsPlainObj(raw)) return null;
    const rawMode = raw['Chế độ'] !== undefined ? raw['Chế độ'] : raw['模式'];
    const rawPlan = raw['Dự định'] !== undefined ? raw['Dự định'] : raw['打算'];
    const rawFrom = raw['Từ'] !== undefined ? raw['Từ'] : raw['起'];
    const rawTo = raw['Đến'] !== undefined ? raw['Đến'] : raw['止'];
    const rawDays = Array.isArray(raw['Ba ngày']) ? raw['Ba ngày'] : (Array.isArray(raw['三日']) ? raw['三日'] : []);
    const rawEnd = raw['Kết cục'] !== undefined ? raw['Kết cục'] : raw['结局'];
    const rawRisk = raw['Rủi ro'] !== undefined ? raw['Rủi ro'] : raw['风险'];
    const rawState = raw['Trạng thái'] !== undefined ? raw['Trạng thái'] : raw['状态'];
    return {
      "Chế độ": MODE_ALIAS[rawMode] || rawMode,
      "Dự định": rawPlan,
      "Từ": rawFrom,
      "Đến": rawTo,
      "Ba ngày": rawDays.map((d) => (gfIsPlainObj(d) ? {
        "Ngày": d['Ngày'] !== undefined ? d['Ngày'] : d['日'],
        "Diễn biến": d['Diễn biến'] !== undefined ? d['Diễn biến'] : d['经过'],
      } : d)),
      "Kết cục": rawEnd,
      "Rủi ro": RISK_ALIAS[rawRisk] || rawRisk,
      "Trạng thái": STATE_ALIAS[rawState] || rawState,
    };
  }

  function schema(z, K, tones) {
    const dayShape = { "Ngày": K.str('', 60), "Diễn biến": K.str('', 450) };
    const reportShape = K.pre((v) => {
      const n = normReportObj(v);
      return n ? n : null;
    }, z.object({
      "Chế độ": K.pick(MODES, 'Hành động', MODE_ALIAS),
      "Dự định": K.str('', 160),
      "Từ": K.str('', 60),
      "Đến": K.str('', 60),
      "Ba ngày": K.list(dayShape, 3),
      "Kết cục": K.str('', 240),
      "Rủi ro": K.pick(RISKS, 'Trung bình', RISK_ALIAS),
      "Trạng thái": K.pick(STATES, 'Có hiệu lực', STATE_ALIAS),
    }).nullable()).catch(null);
    const simShape = K.pre((v) => (gfIsPlainObj(v) ? v : {}), z.object({
      "Còn lại": K.int(1, 0, 3),
      "Lần tiếp tế trước": K.strNull(null, 60),
      "Báo cáo": reportShape,
    }));
    return gfBlockSchema(z, 'Mô Phỏng Tương Lai', { "Suy diễn": simShape }, null, tones);
  }

  function onUpdated(after, before) {
    const G = after && after['Bàn tay vàng'];
    if (!G || normGfId(G['Loại hình']) !== 'Mô Phỏng Tương Lai' || !gfIsPlainObj(G['Suy diễn'])) return;
    const P = G['Suy diễn'];
    const prevP = before && gfIsPlainObj(before['Bàn tay vàng']) && normGfId(before['Bàn tay vàng']['Loại hình']) === 'Mô Phỏng Tương Lai' && gfIsPlainObj(before['Bàn tay vàng']['Suy diễn'])
      ? before['Bàn tay vàng']['Suy diễn']
      : null;
    const todayStr = (after['Thời không'] && after['Thời không']['Ngày giới ngoại']) || '';
    const todayKey = dateKey(todayStr);

    // 1. Bảo vệ Lần tiếp tế trước không bị AI sửa bậy
    if (prevP && prevP['Lần tiếp tế trước']) P['Lần tiếp tế trước'] = prevP['Lần tiếp tế trước'];

    // 2. Bảo vệ nội dung Báo cáo không bị AI sửa/bịa; chỉ cho phép AI đổi Có hiệu lực → Đã lệch hướng
    if (prevP && gfIsPlainObj(prevP['Báo cáo'])) {
      const kept = JSON.parse(JSON.stringify(prevP['Báo cáo']));
      const nextSt = P['Báo cáo'] && (STATE_ALIAS[P['Báo cáo']['Trạng thái']] || P['Báo cáo']['Trạng thái']);
      if ((kept['Trạng thái'] === 'Có hiệu lực' || kept['Trạng thái'] === '有效') && (nextSt === 'Đã lệch hướng')) {
        kept['Trạng thái'] = 'Đã lệch hướng';
      }
      P['Báo cáo'] = kept;
    } else if (prevP && prevP['Báo cáo'] === null) {
      P['Báo cáo'] = null;
    }

    // 3. Tiếp tế tự động hằng ngày (+1 mỗi ngày giới ngoại, tối đa 3); khóa trần <= 3
    let rem = Math.max(0, Math.min(3, Math.trunc(Number(P['Còn lại']) || 0)));
    if (todayKey != null) {
      const lastKey = P['Lần tiếp tế trước'] ? dateKey(P['Lần tiếp tế trước']) : null;
      if (lastKey == null) {
        P['Lần tiếp tế trước'] = todayStr;
      } else if (todayKey > lastKey) {
        const delta = Math.max(1, dayNo(todayKey) - dayNo(lastKey));
        rem = Math.min(3, rem + delta);
        P['Lần tiếp tế trước'] = todayStr;
      }
    }
    P['Còn lại'] = Math.max(0, Math.min(3, rem));

    // 4. Kiểm tra hết hạn báo cáo: Ngày giới ngoại vượt quá Báo cáo.Đến tự động đổi Đã hết hạn
    if (gfIsPlainObj(P['Báo cáo']) && P['Báo cáo']['Trạng thái'] === 'Có hiệu lực' && todayKey != null) {
      const endKey = dateKey(P['Báo cáo']['Đến']);
      if (endKey != null && todayKey > endKey) P['Báo cáo']['Trạng thái'] = 'Đã hết hạn';
    }
  }

  function validateReport(rawObj) {
    const obj = normReportObj(rawObj);
    if (!obj) return null;
    if (!Array.isArray(obj['Ba ngày']) || obj['Ba ngày'].length !== 3) return null;
    for (const d of obj['Ba ngày']) {
      if (!gfIsPlainObj(d)) return null;
      if (!String(d['Ngày'] || '').trim() || !String(d['Diễn biến'] || '').trim()) return null;
    }
    if (typeof obj['Kết cục'] !== 'string' || !obj['Kết cục'].trim()) return null;
    if (!RISKS.includes(obj['Rủi ro'])) return null;
    return obj;
  }

  async function act(action, payload, stat, env) {
    if (action !== 'Suy diễn' && action !== '推演') return { ok: false, why: `Thao tác không được hỗ trợ: ${action}` };
    const G = stat && stat['Bàn tay vàng'];
    const P = G && G['Suy diễn'];
    if (!P) return { ok: false, why: 'Không tìm thấy dữ liệu Mô Phỏng Tương Lai' };
    if ((P['Còn lại'] || 0) <= 0) return { ok: false, why: 'Hôm nay đã hết lượt suy diễn, đợi ngày giới ngoại tiếp theo sẽ tự động bù' };

    const rawMode = payload && (payload['Chế độ'] !== undefined ? payload['Chế độ'] : payload['模式']);
    const mode = (rawMode === 'Cách chết' || rawMode === '死法') ? 'Cách chết' : 'Hành động';
    const rawPlan = payload && (payload['Dự định'] !== undefined ? payload['Dự định'] : payload['打算']);
    const plan = clip(rawPlan, 160);
    const baseCtx = gfPromptContext(stat, env);
    const tpl = typeof GF_PROMPT_SIM === 'string' ? GF_PROMPT_SIM : '';
    const prompt = gfFillTemplate(tpl, {
      ...baseCtx,
      "Dự định": plan || '(Chưa ghi dự định riêng, thuận theo chính văn gần đây đẩy tiến tự nhiên)',
      "Chế độ": mode,
    });

    let res;
    try {
      res = await env.generate([
        { role: 'system', content: prompt },
        { role: 'user', content: `Hãy suy diễn diễn biến 3 ngày tới theo chế độ «${mode}», chỉ xuất ra duy nhất một đối tượng JSON hợp lệ bằng tiếng Việt.` },
      ], { tag: 'gf-sim' });
    } catch (e) {
      return { ok: false, why: `Suy diễn ngầm thất bại hoặc quá thời gian, lần này chưa trừ lượt: ${(e && e.message) || e}` };
    }

    const rawText = typeof res === 'string' ? res : (res && res.text) || '';
    const parsed = validateReport(gfParseJsonObject(rawText));
    if (!parsed) {
      return { ok: false, why: 'Định dạng kết quả suy diễn không đúng (không nhận được JSON đủ 3 ngày), chưa trừ lượt, có thể thử lại' };
    }

    const todayStr = (stat['Thời không'] && stat['Thời không']['Ngày giới ngoại']) || '';
    const todayKey = dateKey(todayStr);
    const days = parsed['Ba ngày'].map((d, i) => {
      const rawDay = clip(d['Ngày'], 60);
      const dayStr = dateKey(rawDay) != null
        ? rawDay
        : (todayKey != null ? fmtDate(addDays(todayKey, i + 1)) : rawDay);
      return { "Ngày": dayStr, "Diễn biến": clip(d['Diễn biến'], 450) };
    });

    P['Còn lại'] = Math.max(0, (P['Còn lại'] || 0) - 1);
    if (!P['Lần tiếp tế trước'] && todayStr) P['Lần tiếp tế trước'] = todayStr;
    P['Báo cáo'] = {
      "Chế độ": mode,
      "Dự định": plan || 'Thuận theo cục diện trước mắt đẩy tiến tự nhiên',
      "Từ": days[0]['Ngày'],
      "Đến": days[2]['Ngày'],
      "Ba ngày": days,
      "Kết cục": clip(parsed['Kết cục'], 240),
      "Rủi ro": parsed['Rủi ro'],
      "Trạng thái": 'Có hiệu lực',
    };
    return { ok: true, "Báo cáo": P['Báo cáo'], "Còn lại": P['Còn lại'], via: (res && res.via) || 'tavern' };
  }

  return { schema, onUpdated, act };
})();


const GF_PAGE = "function DLGF_SHARED(GF, INFO, BRIDGE) {\n  const esc = (s) => String(s == null ? '' : s).replace(/[&<>\"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '\"': '&quot;', \"'\": '&#39;' }[c]));\n  const TIER = ['Thải', 'Kim', 'Đỏ', 'Tím', 'Vàng', 'Trắng'];\n  const TIER_CN_MAP = { '彩': 'Thải', '金': 'Kim', '红': 'Đỏ', '紫': 'Tím', '黄': 'Vàng', '白': 'Trắng' };\n  const SYS_KEY = {\n    'Mô Phỏng Tương Lai': 'sim', 'Thâm Lam Cộng Điểm': 'pts', 'Chư Thiên Đánh Thuê': 'hero',\n    'Điểm Danh Check-in': 'sign', 'Quay Thưởng': 'gacha', 'Nhóm Chat Xuyên Thời Đại': 'chat',\n  };\n  const GF_CN_ALIAS = {\n    '未来模拟器': 'Mô Phỏng Tương Lai',\n    '深蓝加点': 'Thâm Lam Cộng Điểm',\n    '诸天代打': 'Chư Thiên Đánh Thuê',\n    '签到打卡': 'Điểm Danh Check-in',\n    '抽奖': 'Quay Thưởng',\n    '跨时代聊天群': 'Nhóm Chat Xuyên Thời Đại',\n    '无金手指': 'Không có Bàn tay vàng',\n  };\n  const normGfId = (g) => {\n    if (typeof g !== 'string') return '';\n    const t = g.trim();\n    return GF_CN_ALIAS[t] || t;\n  };\n  function parseViDate(text) {\n    const raw = String(text == null ? '' : text).replace(/[０-９]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0xFEE0)).trim();\n    const mCn = raw.replace(/\\s+/g, '').replace(/^斗罗历/u, '').match(/^(前)?(\\d{1,9})年(\\d{1,2})月(\\d{1,2})日$/u);\n    if (mCn) return { bc: !!mCn[1], y: +mCn[2], m: +mCn[3], d: +mCn[4] };\n    const s = raw.replace(/\\s+/g, ' ').toLowerCase();\n    if (!/^(?:đấu la lịch\\s*)?(?:trước|ngày|tháng|năm|\\d)/u.test(s)) return null;\n    const bc = /trước/u.test(s);\n    let m;\n    if ((m = s.match(/ngày\\s*(\\d{1,2})\\s*tháng\\s*(\\d{1,2})\\s*năm\\s*(\\d{1,9})/u))) return { bc, y: +m[3], m: +m[2], d: +m[1] };\n    if ((m = s.match(/tháng\\s*(\\d{1,2})\\s*năm\\s*(\\d{1,9})/u))) return { bc, y: +m[2], m: +m[1], d: null };\n    if ((m = s.match(/năm\\s*(\\d{1,9})\\s*tháng\\s*(\\d{1,2})\\s*ngày\\s*(\\d{1,2})/u))) return { bc, y: +m[1], m: +m[2], d: +m[3] };\n    if ((m = s.match(/năm\\s*(\\d{1,9})\\s*ngày\\s*(\\d{1,2})\\s*tháng\\s*(\\d{1,2})/u))) return { bc, y: +m[1], m: +m[3], d: +m[2] };\n    if ((m = s.match(/(\\d{1,9})\\s*năm\\s*(\\d{1,2})\\s*tháng\\s*(\\d{1,2})\\s*ngày/u))) return { bc, y: +m[1], m: +m[2], d: +m[3] };\n    if ((m = s.match(/(\\d{1,9})\\s*năm\\s*(\\d{1,2})\\s*tháng/u))) return { bc, y: +m[1], m: +m[2], d: null };\n    if ((m = s.match(/(\\d{1,9})\\s*năm/u))) return { bc, y: +m[1], m: null, d: null };\n    if ((m = s.match(/năm\\s*(\\d{1,9})/u))) return { bc, y: +m[1], m: null, d: null };\n    return null;\n  }\n  function dateKey(text) {\n    if (typeof text === 'number' && Number.isFinite(text)) return Math.trunc(text);\n    if (typeof text !== 'string') return null;\n    const p = parseViDate(text);\n    if (!p) return null;\n    const y = (p.bc ? -1 : 1) * p.y, mo = p.m || 1, d = p.d || 1;\n    if (mo < 1 || mo > 12 || d < 1 || d > 31) return null;\n    return y * 10000 + mo * 100 + d;\n  }\n  function splitKey(k) {\n    const y = Math.floor(k / 10000), md = k - y * 10000;\n    return [y, Math.floor(md / 100), md % 100];\n  }\n  function dayNo(k) {\n    const [y0, m, d] = splitKey(k);\n    const y = y0 - (m <= 2 ? 1 : 0), era = Math.floor(y / 400), yoe = y - era * 400;\n    const doy = Math.floor((153 * ((m + 9) % 12) + 2) / 5) + d - 1;\n    return era * 146097 + yoe * 365 + Math.floor(yoe / 4) - Math.floor(yoe / 100) + doy;\n  }\n  function normalizeGfToneList(list, info) {\n    if (!Array.isArray(list)) return [];\n    const defName = (info && (info['Tên mặc định'] || info['默认名'])) || 'Hệ thống';\n    const defCall = (info && (info['Xưng hô mặc định'] || info['默认称呼'])) || 'Ký chủ';\n    return list\n      .filter((p) => p && typeof p === 'object')\n      .map((p) => {\n        const preset = String(p['Thiết lập'] || p['预设'] || p['Tên gọi'] || p['名称'] || p['名'] || '').trim();\n        if (!preset) return null;\n        const selfName = String(p['Tự xưng'] || p['自称'] || p['Tên gọi'] || p['名字'] || defName).trim();\n        const callName = String(p['Xưng hô'] || p['称呼'] || defCall).trim();\n        const desc = String(p['Mô tả'] || p['描述'] || p['述'] || '').trim();\n        return { ...p, \"Thiết lập\": preset, \"Tự xưng\": selfName, \"Tên gọi\": selfName, \"Xưng hô\": callName, \"Mô tả\": desc };\n      })\n      .filter(Boolean);\n  }\n  const gfOf = (st) => (st && st['Bàn tay vàng'] && typeof st['Bàn tay vàng'] === 'object' ? st['Bàn tay vàng'] : null);\n  const mine = (st) => { const g = gfOf(st); return !!g && normGfId(g['Loại hình']) === GF; };\n\n  function dayNoText(s) {\n    const k = dateKey(s);\n    return k == null ? null : dayNo(k);\n  }\n  const daysTo = (from, to) => { const a = dayNoText(from), b = dayNoText(to); return a == null || b == null ? null : b - a; };\n  const short = (s) => { const k = dateKey(s); if (k == null) return '—'; const [, m, d] = splitKey(k); return `${String(d).padStart(2, '0')}.${String(m).padStart(2, '0')}`; };\n  const year = (s) => { const k = dateKey(s); if (k == null) return '—'; const [y] = splitKey(k); return y < 0 ? 'Tr.' + -y : String(y); };\n  const tierIn = (text) => {\n    const m = /(?:bậc|phẩm)\\s+(Thải|Kim|Đỏ|Tím|Vàng|Trắng)\\b|(Thải|Kim|Đỏ|Tím|Vàng|Trắng)\\s*(?:giai|bậc)|([彩金红紫黄白])阶/iu.exec(String(text || ''));\n    if (!m) return null;\n    const raw = m[1] || m[2] || m[3];\n    if (TIER_CN_MAP[raw]) return TIER_CN_MAP[raw];\n    return TIER.find((t) => t.toLowerCase() === raw.toLowerCase()) || raw;\n  };\n\n  function motionOf(kit) {\n    const raw = (kit && kit.motion) || (typeof document !== 'undefined' && document.documentElement && document.documentElement.dataset.dlMotion) || 'full';\n    if (raw === 'off') return 'off';\n    try { if (typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return 'off'; } catch (_) { /* ignore */ }\n    return raw === 'reduced' || raw === 'lite' ? 'lite' : 'full';\n  }\n  const still = (kit) => motionOf(kit) !== 'full';\n\n  function frag(html) {\n    const t = document.createElement('template');\n    t.innerHTML = String(html || '').trim();\n    return t.content.firstElementChild;\n  }\n\n  function typeIn(el, text, kit, speed = 26) {\n    if (!el) return;\n    if (el._typing) { clearInterval(el._typing); el._typing = null; }\n    const s = String(text || '');\n    if (still(kit)) { el.innerHTML = `<q>${esc(s)}</q>`; return; }\n    let i = 0;\n    const q = document.createElement('q');\n    const cur = document.createElement('i');\n    cur.className = 'cur';\n    el.replaceChildren(q, cur);\n    el._typing = setInterval(() => {\n      if (!el.isConnected) { clearInterval(el._typing); el._typing = null; return; }\n      i += 1;\n      q.textContent = s.slice(0, i);\n      if (i >= s.length) {\n        clearInterval(el._typing); el._typing = null;\n        setTimeout(() => { if (cur.isConnected) cur.remove(); }, 1600);\n      }\n    }, speed);\n  }\n\n  function roll(el, to, kit, ms = 700) {\n    if (!el) return;\n    let tn = [...el.childNodes].find((n) => n.nodeType === 3);\n    if (!tn) tn = el.insertBefore(document.createTextNode(''), el.firstChild);\n    const from = Number(el.dataset.v != null ? el.dataset.v : parseFloat(tn.textContent)) || 0;\n    el.dataset.v = String(to);\n    if (still(kit) || from === to) { tn.textContent = String(to); return; }\n    const t0 = performance.now();\n    const step = () => {\n      if (!el.isConnected) return;\n      const p = Math.min(1, (performance.now() - t0) / ms);\n      tn.textContent = String(Math.round(from + (to - from) * (1 - Math.pow(1 - p, 3))));\n      if (p < 1) setTimeout(step, 16);\n    };\n    step();\n  }\n\n  function burst(host, x, y, colors, kit, n = 18, spread = 90) {\n    if (still(kit) || !host || !host.isConnected) return;\n    const cols = colors && colors.length ? colors : ['#fff'];\n    for (let i = 0; i < n; i += 1) {\n      const s = document.createElement('i');\n      s.className = 'jp-spark';\n      s.style.left = x + 'px';\n      s.style.top = y + 'px';\n      s.style.setProperty('--c', cols[i % cols.length]);\n      host.appendChild(s);\n      const a = Math.random() * Math.PI * 2;\n      const r = spread * (0.4 + Math.random() * 0.8);\n      if (s.animate) {\n        s.animate([\n          { transform: 'translate(-50%,-50%) scale(1)', opacity: 1 },\n          { transform: `translate(calc(-50% + ${Math.cos(a) * r}px), calc(-50% + ${Math.sin(a) * r}px)) scale(.2)`, opacity: 0 },\n        ], { duration: 700 + Math.random() * 500, easing: 'cubic-bezier(.2,.7,.2,1)' }).onfinish = () => s.remove();\n      } else {\n        setTimeout(() => s.remove(), 400);\n      }\n    }\n  }\n\n  function toast(root, msg) {\n    if (!root) return;\n    root.querySelectorAll('.jp-toast').forEach((t) => t.remove());\n    const t = document.createElement('div');\n    t.className = 'jp-toast';\n    t.setAttribute('role', 'status');\n    t.textContent = String(msg || '');\n    root.appendChild(t);\n    setTimeout(() => { if (t.isConnected) t.remove(); }, 2700);\n  }\n\n  const disabled = (kit) => (BRIDGE && typeof BRIDGE.disabled === 'function' ? BRIDGE.disabled(kit) : '');\n  const act = (action, payload, opts) => (BRIDGE && typeof BRIDGE.act === 'function'\n    ? BRIDGE.act(action, payload, opts)\n    : Promise.resolve({ ok: false, why: 'Cầu ghi Bàn tay vàng chưa sẵn sàng' }));\n  const syncBar = () => { if (BRIDGE && typeof BRIDGE.syncBar === 'function') BRIDGE.syncBar(); };\n\n  function lockBanner(reason) {\n    return reason ? `<div class=\"jp-lock\" role=\"note\">${esc(reason)}</div>` : '';\n  }\n\n  function caveat(extra) {\n    const text = extra || 'Thao tác trên bảng sẽ ghi vào tầng AI mới nhất; khi tạo lại hoặc lướt sang phương án khác ở tầng đó, các thao tác điểm danh, quay thưởng, cộng điểm đã làm ở tầng này sẽ hoàn tác cùng lúc.';\n    return `<p class=\"jp-caveat\">${esc(text)}</p>`;\n  }\n\n  function head(G, o, kit) {\n    const tone = (G && G['Khẩu vị']) || {};\n    const lock = disabled(kit);\n    const nameStr = tone['Tên gọi'] || o['Tên gọi'] || INFO['Tên mặc định'] || 'Hệ thống';\n    const presetStr = tone['Thiết lập'] ? ' · ' + esc(tone['Thiết lập']) : ' · Tự đặt khẩu vị';\n    return `<header class=\"jp-hd\">\n      <div class=\"jp-mark\" aria-hidden=\"true\">${o.mark || ''}</div>\n      <div class=\"jp-nm\"><b>${esc(nameStr)}</b><span>${esc(G['Loại hình'])}${presetStr}</span><button type=\"button\" class=\"jp-tone-btn\" data-tone-toggle ${lock ? 'disabled' : ''}>Đổi khẩu vị</button></div>\n      <div class=\"jp-hs\">${(o.stats || []).map((s) => `<div><b data-k=\"${esc(s.k)}\">${esc(s.v)}${s.u ? `<small>${esc(s.u)}</small>` : ''}</b><span>${esc(s.label)}</span></div>`).join('')}</div>\n      <p class=\"jp-say\" aria-live=\"polite\"></p>\n    </header><div class=\"jp-tone\" data-part=\"tone\" hidden></div>`;\n  }\n\n  function bindToneEditor(root, G, kit) {\n    let curG = G;\n    root._syncSharedG = (nextG) => { if (nextG) curG = nextG; };\n    const notifyStat = (stat, action, extra) => {\n      if (stat && stat['Bàn tay vàng']) curG = stat['Bàn tay vàng'];\n      if (typeof root._dlSetStat === 'function') root._dlSetStat(stat);\n      if (typeof root._onStatUpdate === 'function') root._onStatUpdate(stat, { action, ...(extra || {}) });\n      try {\n        if (typeof CustomEvent === 'function' && root.dispatchEvent) {\n          root.dispatchEvent(new CustomEvent('dl-gf-stat', { detail: { action, stat, ...(extra || {}) } }));\n        }\n      } catch (_) { /* ignore */ }\n    };\n    if (root && root.classList && root.classList.contains('jp-in')) {\n      const kids = root.children ? root.children.length : 0;\n      const waitMs = still(kit) ? 0 : (560 + Math.max(0, kids - 1) * 60);\n      if (waitMs <= 0) root.classList.remove('jp-in');\n      else setTimeout(() => { if (root && root.classList) root.classList.remove('jp-in'); }, waitMs);\n    }\n    const btn = root.querySelector('[data-tone-toggle]');\n    const box = root.querySelector('[data-part=\"tone\"]');\n    if (btn && box) {\n      const customPresets = INFO && (INFO['Khẩu vị thiết lập'] || INFO['口吻预设']);\n      const isChat = (curG && (curG['Loại hình'] === 'Nhóm Chat Xuyên Thời Đại' || curG['Loại hình'] === 'Nhóm Chat Chư Thiên')) || customPresets === 'Bot Quản Nhóm' || customPresets === '群主机器人';\n      const rawPresets = Array.isArray(customPresets)\n        ? customPresets\n        : ((BRIDGE && BRIDGE.tones && (isChat ? (BRIDGE.tones['Bot Quản Nhóm'] || BRIDGE.tones['群主机器人']) : (BRIDGE.tones['Hệ thống'] || BRIDGE.tones['系统']))) || []);\n      const presets = normalizeGfToneList(rawPresets, INFO);\n      let open = false;\n      function renderBox() {\n        if (!open) { box.hidden = true; box.replaceChildren(); return; }\n        const tone = (curG && curG['Khẩu vị']) || {};\n        box.hidden = false;\n        box.innerHTML = `<div class=\"jp-tone-in\">\n          <div class=\"jp-tone-row\">\n            <label><span>${isChat ? 'Tên bot' : 'Tên hệ thống'}</span><input type=\"text\" data-tk=\"Tên gọi\" maxlength=\"40\" value=\"${esc(tone['Tên gọi'] || '')}\"></label>\n            <label><span>Xưng hô ${isChat ? 'bạn nhóm' : 'với bạn'}</span><input type=\"text\" data-tk=\"Xưng hô\" maxlength=\"40\" value=\"${esc(tone['Xưng hô'] || '')}\"></label>\n          </div>\n          ${presets.length ? `<div class=\"jp-tone-pre\">${presets.map((p, i) => `<button type=\"button\" data-tp=\"${i}\" aria-pressed=\"${String(tone['Thiết lập'] === p['Thiết lập'])}\">${esc(p['Thiết lập'])}</button>`).join('')}</div>` : ''}\n          <label class=\"jp-tone-desc\"><span>Tính cách & giọng điệu</span><textarea data-tk=\"Mô tả\" maxlength=\"300\" rows=\"2\">${esc(tone['Mô tả'] || '')}</textarea></label>\n          <div class=\"jp-tone-acts\">\n            <button type=\"button\" class=\"jp-btn\" data-tone-cancel>Hủy</button>\n            <button type=\"button\" class=\"jp-btn pri\" data-tone-save>Lưu khẩu vị</button>\n          </div>\n        </div>`;\n        let curPreset = tone['Thiết lập'] || null;\n        const nmIn = box.querySelector('[data-tk=\"Tên gọi\"]');\n        const callIn = box.querySelector('[data-tk=\"Xưng hô\"]');\n        const descIn = box.querySelector('[data-tk=\"Mô tả\"]');\n        box.querySelectorAll('[data-tp]').forEach((b) => b.addEventListener('click', () => {\n          const p = presets[Number(b.dataset.tp)];\n          if (!p) return;\n          curPreset = p['Thiết lập'];\n          nmIn.value = (isChat ? p['Tên gọi'] : (p['Tự xưng'] || p['Tên gọi'])) || nmIn.value;\n          callIn.value = p['Xưng hô'] || callIn.value;\n          descIn.value = p['Mô tả'] || '';\n          box.querySelectorAll('[data-tp]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));\n        }));\n        descIn.addEventListener('input', () => {\n          curPreset = null;\n          box.querySelectorAll('[data-tp]').forEach((x) => x.setAttribute('aria-pressed', 'false'));\n        });\n        box.querySelector('[data-tone-cancel]').addEventListener('click', () => { open = false; renderBox(); });\n        box.querySelector('[data-tone-save]').addEventListener('click', async () => {\n          const r = await act('Đổi khẩu vị', { \"Tên gọi\": nmIn.value, \"Xưng hô\": callIn.value, \"Thiết lập\": curPreset, \"Mô tả\": descIn.value }, { deferRefresh: true });\n          if (!r.ok) { toast(root, r.why || 'Chưa lưu được'); return; }\n          if (r.stat && r.stat['Bàn tay vàng']) {\n            curG = r.stat['Bàn tay vàng'];\n            const t2 = curG['Khẩu vị'] || {};\n            const nmEl = root.querySelector('.jp-nm b');\n            const subEl = root.querySelector('.jp-nm span');\n            if (nmEl) nmEl.textContent = t2['Tên gọi'] || INFO['Tên mặc định'] || 'Hệ thống';\n            if (subEl) subEl.textContent = `${curG['Loại hình']}${t2['Thiết lập'] ? ' · ' + t2['Thiết lập'] : ' · Tự đặt khẩu vị'}`;\n            notifyStat(r.stat, 'Đổi khẩu vị');\n          }\n          open = false;\n          renderBox();\n          toast(root, 'Đã cập nhật khẩu vị, có hiệu lực từ lượt chính văn tiếp theo');\n        });\n      }\n      btn.addEventListener('click', () => {\n        if (btn.disabled) return;\n        open = !open;\n        renderBox();\n      });\n    }\n    if (!root.__dlLedgerBound) {\n      root.__dlLedgerBound = true;\n      root.addEventListener('click', async (e) => {\n        const tkDel = e.target && e.target.closest ? e.target.closest('[data-tk-del]') : null;\n        if (tkDel && !tkDel.disabled) {\n          const lock = disabled(kit);\n          if (lock) { toast(root, lock); return; }\n          const wrap = tkDel.closest('[data-tk-ctrl]');\n          if (!wrap) return;\n          const step = tkDel.dataset.tkDel;\n          if (step === 'arm') {\n            root.querySelectorAll('[data-tk-confirm]:not([hidden])').forEach((c) => {\n              c.hidden = true;\n              const arm = c.parentElement && c.parentElement.querySelector('[data-tk-del=\"arm\"]');\n              if (arm) arm.hidden = false;\n            });\n            tkDel.hidden = true;\n            const boxC = wrap.querySelector('[data-tk-confirm]');\n            if (boxC) boxC.hidden = false;\n            return;\n          }\n          if (step === 'cancel') {\n            const boxC = wrap.querySelector('[data-tk-confirm]');\n            if (boxC) boxC.hidden = true;\n            const arm = wrap.querySelector('[data-tk-del=\"arm\"]');\n            if (arm) arm.hidden = false;\n            return;\n          }\n          if (step === 'ok') {\n            tkDel.disabled = true;\n            const idx = Number(wrap.dataset.tkIdx);\n            const title = wrap.dataset.tkTitle || '';\n            const r = await act('Xóa nhiệm vụ', { idx: Number.isInteger(idx) ? idx : -1, \"Tiêu đề\": title }, { deferRefresh: true });\n            if (!r.ok) {\n              tkDel.disabled = false;\n              toast(root, r.why || 'Xóa nhiệm vụ thất bại');\n              return;\n            }\n            toast(root, `Đã xóa nhiệm vụ «${r['Tiêu đề'] || title}»`);\n            if (r.stat && r.stat['Bàn tay vàng']) {\n              swap(root, 'tasks', tasks(r.stat['Bàn tay vàng'], r.stat, kit));\n              notifyStat(r.stat, 'Xóa nhiệm vụ', { idx: Number.isInteger(idx) ? idx : -1, \"Tiêu đề\": r['Tiêu đề'] || title });\n            }\n          }\n          return;\n        }\n        const dropBtn = e.target && e.target.closest ? e.target.closest('[data-drop-pending]') : null;\n        if (!dropBtn || dropBtn.disabled) return;\n        const lock = disabled(kit);\n        if (lock) { toast(root, lock); return; }\n        const rawIdx = Number(dropBtn.dataset.dropIdx);\n        const name = dropBtn.dataset.dropName || '';\n        dropBtn.disabled = true;\n        const r = await act('Bỏ qua chờ nhập sổ', { idx: Number.isInteger(rawIdx) ? rawIdx : -1, \"Tên gọi\": name }, { deferRefresh: true });\n        if (!r.ok) {\n          dropBtn.disabled = false;\n          toast(root, r.why || 'Bỏ qua thất bại');\n          return;\n        }\n        toast(root, `Đã bỏ qua 「${r['Tên gọi'] || name}」`);\n        if (r.stat && r.stat['Bàn tay vàng']) {\n          const lim = root._dlLedgerLimit != null ? root._dlLedgerLimit : 30;\n          swap(root, 'ledger', ledger(r.stat['Bàn tay vàng'], 0, lim));\n          notifyStat(r.stat, 'Bỏ qua chờ nhập sổ', { idx: Number.isInteger(rawIdx) ? rawIdx : -1, \"Tên gọi\": r['Tên gọi'] || name });\n        }\n      });\n    }\n  }\n\n  function tasks(G, S, kit) {\n    const list = Array.isArray(G['Nhiệm vụ']) ? G['Nhiệm vụ'] : [];\n    const on = list.filter((t) => t['Trạng thái'] === 'Đang tiến hành').length;\n    const today = S && S['Thời không'] && S['Thời không']['Ngày giới ngoại'];\n    const sysName = (G['Khẩu vị'] && G['Khẩu vị']['Tên gọi']) || 'Hệ thống';\n    const lock = disabled(kit);\n    return `<section class=\"jp-sec\" data-part=\"tasks\"><h5 class=\"jp-st\">Nhiệm vụ<em>Đang tiến hành ${on}/3</em></h5>\n      ${list.length ? `<div class=\"jp-tks\">${list.map((t, idx) => {\n        const isUnlimited = !t['Thời hạn'] || t['Thời hạn'] === 'Không hạn' || t['Thời hạn'] === '不限';\n        const d = isUnlimited ? null : daysTo(today, t['Thời hạn']);\n        const due = isUnlimited ? 'Không hạn' : d == null ? short(t['Thời hạn']) : d < 0 ? 'Đã quá hạn' : d === 0 ? 'Hết hạn hôm nay' : `Còn ${d} ngày`;\n        const tier = tierIn(t['Phần thưởng']);\n        return `<article class=\"jp-tk\" data-c=\"${esc(t['Hạng mục'])}\" data-s=\"${esc(t['Trạng thái'])}\">\n          <span class=\"jp-tk-k\">${esc(t['Hạng mục'])}</span>\n          <div class=\"jp-tk-b\">\n            <div class=\"jp-tk-t\"><b>${esc(t['Tiêu đề'])}</b>${t['Trạng thái'] === 'Đang tiến hành' ? `<time data-k=\"${d != null && d <= 1 ? 'soon' : ''}\">${esc(due)}</time>` : ''}</div>\n            <p class=\"jp-tk-c\">${esc(t['Nội dung'])}</p>\n            <div class=\"jp-tk-f\"><span class=\"g\"${tier ? ` data-tier=\"${tier}\"` : ''}>${esc(t['Phần thưởng'])}</span>${t['Thất bại'] && t['Thất bại'] !== 'Không' && t['Thất bại'] !== '无' ? `<span class=\"l\">${esc(t['Thất bại'])}</span>` : ''}<span class=\"jp-tk-del\" data-tk-ctrl data-tk-idx=\"${idx}\" data-tk-title=\"${esc(t['Tiêu đề'])}\"><button type=\"button\" class=\"jp-rw-drop\" data-tk-del=\"arm\" ${lock ? 'disabled' : ''}>Xóa</button><span data-tk-confirm hidden><button type=\"button\" class=\"jp-rw-drop\" data-tk-del=\"ok\" ${lock ? 'disabled' : ''}>Xác nhận xóa</button><button type=\"button\" class=\"jp-rw-drop\" data-tk-del=\"cancel\">Hủy</button></span></span></div>\n          </div>\n          ${t['Trạng thái'] !== 'Đang tiến hành' ? `<span class=\"jp-tk-stamp\">${t['Trạng thái'] === 'Đã hoàn thành' ? 'Xong' : 'Hỏng'}</span>` : ''}\n        </article>`;\n      }).join('')}</div>` : `<p class=\"jp-none\">${esc(sysName)} chưa giao nhiệm vụ.</p>`}\n    </section>`;\n  }\n\n  function rewardCard(r, cls = '', opts = null) {\n    const cross = r['Xuất xứ'] && r['Xuất xứ'] !== 'Đấu La';\n    const canDrop = !!(opts && opts.canDrop && r['Trạng thái'] === 'Chờ nhập sổ');\n    const dropLabel = r['Điểm rơi'] === 'Công pháp' ? 'Không học / Bỏ qua' : 'Bỏ qua';\n    return `<article class=\"jp-rw ${cls}\"${r['Phẩm cấp'] ? ` data-tier=\"${esc(r['Phẩm cấp'])}\"` : ''}>\n      <div class=\"jp-rw-h\">${r['Phẩm cấp'] ? `<span class=\"jp-rw-t\">${esc(r['Phẩm cấp'])}</span>` : ''}<b>${esc(r['Tên gọi'])}</b>${cross ? `<span class=\"jp-rw-x\">${r['Phục sinh'] ? 'Phục sinh · ' : 'Xuyên giới · '}${esc(r['Xuất xứ'])}</span>` : ''}</div>\n      ${r['Giải thích'] ? `<p>${esc(r['Giải thích'])}</p>` : ''}\n      <div class=\"jp-rw-f\"><span class=\"to\">${esc(r['Điểm rơi'] || 'Khác')}</span><span>${esc(r['Nguồn gốc'] || '')} · ${short(r['Ngày tháng'])}</span>${r['Trạng thái'] === 'Chờ nhập sổ' ? '<span class=\"wait\">Chờ nhập sổ chính văn</span>' : ''}${canDrop ? `<button type=\"button\" class=\"jp-rw-drop\" data-drop-pending=\"1\" data-drop-idx=\"${opts.rawIdx}\" data-drop-name=\"${esc(r['Tên gọi'])}\" title=\"Xóa trực tiếp khỏi danh sách chờ nhập sổ (không hoàn phiếu, không quy đổi tiền)\">${dropLabel}</button>` : ''}</div>\n    </article>`;\n  }\n\n  function ledger(G, freshCount = 0) {\n    const raw = Array.isArray(G['Chờ nhập sổ']) ? G['Chờ nhập sổ'] : [];\n    const list = [];\n    for (let i = raw.length - 1; i >= 0; i -= 1) {\n      if (raw[i] && raw[i]['Trạng thái'] === 'Chờ nhập sổ') list.push({ r: raw[i], rawIdx: i });\n    }\n    const log = Array.isArray(G['Nhật ký nhập sổ']) ? G['Nhật ký nhập sổ'] : [];\n    const autoList = Array.isArray(G['Tóm tắt nhập thẳng']) ? G['Tóm tắt nhập thẳng'] : [];\n    return `<section class=\"jp-sec\" data-part=\"ledger\"><h5 class=\"jp-st\">Chờ nhập sổ<em>${list.length} mục chờ xử lý${autoList.length ? ` · Tầng này đã nhập thẳng ${autoList.length} mục` : ' · Sẽ vào sổ ở lượt chính văn tiếp theo'}</em></h5>\n      ${autoList.length ? `<p class=\"jp-none\" style=\"margin-bottom:8px;color:var(--ok)\">Đã tự động vào túi (đã hiệu lực ở Hành trang / Ví tiền / Khí vận, lượt chính văn kế tiếp lướt qua): ${esc(autoList.slice(-12).join(', '))}${autoList.length > 12 ? ` và ${autoList.length - 12} mục khác` : ''}</p>` : ''}\n      ${list.length ? `<div class=\"jp-lg\">${list.map((it, i) => rewardCard(it.r, i < freshCount ? 'new' : '', { canDrop: true, rawIdx: it.rawIdx })).join('')}</div>` : '<p class=\"jp-none\">Không có phần thưởng đang chờ nhập sổ.</p>'}\n      ${log.length ? `<ol class=\"jp-log\">${log.slice(0, 8).map((x) => `<li><b>${esc(x['Tên gọi'])}</b><span>→ ${esc(x['Điểm rơi'])}</span><time>${short(x['Ngày tháng'])}</time></li>`).join('')}</ol>` : ''}\n    </section>`;\n  }\n  function swap(root, part, html) {\n    const old = root.querySelector(`[data-part=\"${part}\"]`);\n    const nu = frag(html);\n    if (nu && typeof nu.setAttribute === 'function') nu.setAttribute('data-swapped', '1');\n    if (old && nu) old.replaceWith(nu);\n    return nu;\n  }\n\n  function dockMark(sys, iconPath, inner, k, title, kit, tab) {\n    const el = frag(`<button type=\"button\" class=\"jp-dk\" data-sys=\"${esc(sys)}\" data-k=\"${esc(k || '')}\" title=\"${esc(title || '')}\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"square\" aria-hidden=\"true\">${iconPath}</svg>${inner}</button>`);\n    if (kit && typeof kit.open === 'function' && tab) el.addEventListener('click', () => kit.open(tab));\n    return el;\n  }\n\n  const BLOCK_META_ALIASES = new Map([\n    ['hạng mục', 'Hạng mục'], ['loại', 'Hạng mục'], ['loại hình', 'Hạng mục'], ['phân loại', 'Hạng mục'], ['mục', 'Hạng mục'], ['类别', 'Hạng mục'], ['类型', 'Hạng mục'],\n    ['tiêu đề', 'Tiêu đề'], ['chủ đề', 'Tiêu đề'], ['tên', 'Tiêu đề'], ['标题', 'Tiêu đề'],\n    ['nhân vật', 'Nhân vật'], ['tên nhân vật', 'Nhân vật'], ['人物', 'Nhân vật'],\n    ['xuất xứ', 'Xuất xứ'], ['nguồn', 'Xuất xứ'], ['nguồn gốc', 'Xuất xứ'], ['出处', 'Xuất xứ'],\n    ['giai đoạn', 'Giai đoạn'], ['màn', 'Giai đoạn'], ['阶段', 'Giai đoạn'],\n  ]);\n  const BLOCK_META_KEYS = new Set(['Hạng mục', 'Tiêu đề', 'Nhân vật', 'Xuất xứ', 'Giai đoạn', '类别', '类型', '标题', '人物', '出处', '阶段']);\n  function normBlockMetaKey(raw) {\n    const clean = String(raw || '').replace(/^[\\s*_【\\[]+|[\\s*_】\\]]+$/gu, '').trim().toLowerCase();\n    return BLOCK_META_ALIASES.get(clean) || '';\n  }\n  function stripMetaValWrap(v) {\n    let s = String(v || '').trim();\n    if (/^\\*{2}[^*]+\\*{2}$/u.test(s)) s = s.slice(2, -2).trim();\n    return s;\n  }\n  const SYS_CAT_CANON = new Map([\n    ['giao nhiệm vụ', 'Giao nhiệm vụ'],\n    ['hoàn thành nhiệm vụ', 'Hoàn thành nhiệm vụ'],\n    ['nhiệm vụ thất bại', 'Nhiệm vụ thất bại'],\n    ['nhập sổ phần thưởng', 'Nhập sổ phần thưởng'],\n    ['cảnh báo', 'Cảnh báo'],\n    ['nhắc nhở', 'Nhắc nhở'],\n  ]);\n  function canonSysCat(v) {\n    const k = String(v || '').replace(/^[\\s*_【\\[「『]+|[\\s*_】\\]」』]+$/gu, '').trim().toLowerCase();\n    return SYS_CAT_CANON.get(k) || '';\n  }\n  function parseBlock(inner) {\n    const lines = String(inner == null ? '' : inner)\n      .replace(/^\\n+|\\n+$/gu, '')\n      .split('\\n')\n      .flatMap((ln) => {\n        const t = ln.trim();\n        if (!t) return [ln];\n        const parts = t.split(/[ \\t]*[｜|][ \\t]*(?=(?:\\*{2}|【|\\[)?(?:Hạng\\s+mục|Tiêu\\s+đề|Nhân\\s+vật|Xuất\\s+xứ|Giai\\s+đoạn|Loại(?:\\s+hình)?|Phân\\s+loại|Chủ\\s+đề|标题|人物|出处|阶段)(?:\\*{2}|】|\\])?(?:[ \\t]*[｜|：:]|[ \\t]+))/iu);\n        return parts.length > 1 && /^(?:[-•*]+\\s+)?(?:\\*{2}|【|\\[)?(?:Hạng\\s+mục|Loại(?:\\s+hình)?|Phân\\s+loại|Tiêu\\s+đề|Chủ\\s+đề|Nhân\\s+vật|Xuất\\s+xứ|Giai\\s+đoạn|类别|类型|标题|人物|出处|阶段)/iu.test(parts[0]) ? parts : [ln];\n      });\n    const meta = {};\n    let i = 0;\n    for (; i < lines.length; i += 1) {\n      const rawLine = lines[i].trim();\n      if (!rawLine) continue;\n      let line = rawLine.replace(/^[-•*]+\\s+/u, '').trim();\n      if (/^\\*{2}[\\s\\S]+\\*{2}$/u.test(line)) line = line.slice(2, -2).trim();\n      let mk = '', mv = '';\n      const mSep = /^([^｜|:\\r\\n]{1,32}?)[\\t ]*[｜|：:][\\t ]*(?![/\\\\])(.*)$/u.exec(line);\n      if (mSep) {\n        mk = normBlockMetaKey(mSep[1]);\n        mv = mSep[2];\n      } else {\n        const mBr = /^(?:【([^】\\r\\n]{1,32})】|\\[([^\\]\\r\\n]{1,32})\\])[\\t ]*(?:[:：]\\s*)?(.*)$/u.exec(line);\n        if (mBr) {\n          mk = normBlockMetaKey(mBr[1] || mBr[2]);\n          mv = mBr[3];\n        } else {\n          const mSp = /^(\\*{2})?(Hạng\\s+mục|Tiêu\\s+đề|Xuất\\s+xứ|Giai\\s+đoạn|Loại(?:\\s+hình)?|Phân\\s+loại|Chủ\\s+đề|类别|类型|标题|出处|阶段)(?:\\*{2})?[\\t ]+(.+)$/iu.exec(line);\n          if (mSp) {\n            const cand = normBlockMetaKey(mSp[2]);\n            if (cand && !(cand in meta)) { mk = cand; mv = mSp[3]; }\n          } else if (!Object.keys(meta).length) {\n            const bareCat = canonSysCat(line);\n            if (bareCat) { mk = 'Hạng mục'; mv = bareCat; }\n          }\n        }\n      }\n      if (!mk) break;\n      meta[mk] = stripMetaValWrap(mv);\n    }\n    return { meta, body: lines.slice(i).join('\\n').trim() };\n  }\n\n  const systemBlock = {\n    render(seg, kit) {\n      const { meta, body } = parseBlock(seg.inner);\n      const attrsIn = (seg && seg.attrs) || {};\n      const st = kit && kit.env && kit.env.stat;\n      const G = (st && st['Bàn tay vàng']) || { \"Loại hình\": GF, \"Khẩu vị\": { \"Tên gọi\": INFO['Tên mặc định'] } };\n      const key = (INFO && INFO.key) || SYS_KEY[normGfId(G['Loại hình'])] || 'sim';\n      const tone = G['Khẩu vị'] || {};\n      const cat = meta['Hạng mục'] || meta['类别'] || attrsIn['hạng mục'] || attrsIn.cat || attrsIn.type || attrsIn.category || 'Nhắc nhở';\n      const title = meta['Tiêu đề'] || meta['标题'] || attrsIn['tiêu đề'] || attrsIn.title || '';\n      const t = kit && typeof kit.playAt === 'function' ? kit.playAt() : null;\n      const attrs = {\n        class: 'sx qt-sx' + (t != null ? ' in' : ''),\n        'data-sys': key,\n        'data-cat': cat,\n        style: t != null ? { '--gf-t': `-${t.toFixed(2)}s` } : null,\n      };\n      const lines = body ? body.split('\\n').filter((l) => l.trim()) : [];\n      return kit.h('section', attrs,\n        kit.h('div', { class: 'sx-hd' },\n          kit.h('span', { class: 'sx-ding', text: key === 'chat' ? 'Thông báo nhóm' : 'Đinh' }),\n          kit.h('span', { class: 'sx-nm', text: tone['Tên gọi'] || G['Loại hình'] || 'Hệ thống' }),\n          kit.h('span', { class: 'sx-k', text: cat })),\n        title ? kit.h('h5', { class: 'qt-sx-t', text: title }) : null,\n        lines.map((l) => kit.h('div', { class: 'sx-line' }, kit.sub ? kit.sub(l) : l)));\n    },\n  };\n\n  const extraSysColor = INFO && INFO.key && !SYS_KEY[GF] && Array.isArray(INFO['Màu'])\n    ? `:is(.jp,.jp-dk,.sx)[data-sys=\"${String(INFO.key).replace(/[^a-z0-9-]/g, '')}\"]{--s1:${INFO['Màu'][0] || '#5FE3F0'};--s2:${INFO['Màu'][1] || '#04141c'};--sg:color-mix(in srgb,${INFO['Màu'][0] || '#5FE3F0'} 45%,transparent);--s3:${INFO['Màu'][2] || '#FFD36B'}}`\n    : '';\n\n  const CSS = `\n@property --qa{syntax:'<angle>';inherits:false;initial-value:0deg}\n@keyframes qyHue{to{--qa:360deg}}\n@keyframes qyShine{0%{background-position:130% 0}55%,100%{background-position:-130% 0}}\n@keyframes sxBlink{50%{opacity:0}}\n@keyframes sxIn{from{opacity:0;transform:translateY(8px)}}\n@keyframes sxScan{to{top:110%}}\n@keyframes sxGlitch{0%{opacity:0;clip-path:inset(40% 0 52% 0);transform:translateX(-6px)}20%{opacity:1;clip-path:inset(10% 0 70% 0);transform:translateX(5px)}40%{clip-path:inset(60% 0 10% 0);transform:translateX(-3px)}60%{clip-path:inset(0 0 30% 0)}80%,100%{clip-path:inset(0);transform:none}}\n@keyframes sxFlowY{to{background-position:0 14px}}\n@keyframes sxRoll{from{transform:translateY(70%);opacity:0}}\n@keyframes sxTurn{to{transform:rotate(405deg)}}\n@keyframes sxStamp{0%{transform:rotate(-10deg) scale(2.4);opacity:0}60%{transform:rotate(-10deg) scale(.92);opacity:1}100%{transform:rotate(-10deg) scale(1)}}\n@keyframes sxSweep{40%,100%{transform:translateX(100%)}}\n@keyframes jpRise{from{opacity:0;transform:translateY(10px)}}\n@keyframes jpPulse{50%{opacity:.2}}\n@keyframes jpDrop{0%{opacity:0;transform:translateY(-16px) scale(1.04);filter:brightness(2.2)}60%{opacity:1}100%{filter:none}}\n@keyframes jpToast{0%{opacity:0;transform:translate(-50%,10px)}12%,82%{opacity:1;transform:translate(-50%,0)}100%{opacity:0;transform:translate(-50%,-6px)}}\n@keyframes jpSpin{to{transform:rotate(360deg)}}\n\n:is(.jp,.jp-dk,.sx)[data-sys=\"sim\"]{--s1:#5FE3F0;--s2:#04141c;--sg:rgba(95,227,240,.45);--s3:#FF4D6A}\n:is(.jp,.jp-dk,.sx)[data-sys=\"pts\"]{--s1:#4C9BFF;--s2:#030b1c;--sg:rgba(76,155,255,.45);--s3:#9FF3FF}\n:is(.jp,.jp-dk,.sx)[data-sys=\"hero\"]{--s1:#B994FF;--s2:#0b0718;--sg:rgba(185,148,255,.45);--s3:#FFD36B}\n:is(.jp,.jp-dk,.sx)[data-sys=\"sign\"]{--s1:#E6B562;--s2:#140c04;--sg:rgba(230,181,98,.45);--s3:#FFF0C2}\n:is(.jp,.jp-dk,.sx)[data-sys=\"gacha\"]{--s1:#FFB341;--s2:#0d0a12;--sg:rgba(255,179,65,.42);--s3:#D96BFF}\n:is(.jp,.jp-dk,.sx)[data-sys=\"chat\"]{--s1:#7CF5C8;--s2:#061412;--sg:rgba(124,245,200,.4);--s3:#D8C39A}\n${extraSysColor}\n\n#dl-root .jp :is([data-tier=\"Trắng\"],[data-tier=\"白\"]){--c1:#F4F1EA;--c2:#A9A291;--cg:rgba(244,241,234,.28)}\n#dl-root .jp :is([data-tier=\"Vàng\"],[data-tier=\"黄\"]){--c1:#FFF066;--c2:#C9A818;--cg:rgba(255,240,102,.38)}\n#dl-root .jp :is([data-tier=\"Tím\"],[data-tier=\"紫\"]){--c1:#C3A2F2;--c2:#4E2585;--cg:rgba(176,138,224,.44)}\n#dl-root .jp :is([data-tier=\"Đỏ\"],[data-tier=\"红\"]){--c1:#F0565E;--c2:#7A111B;--cg:rgba(224,71,79,.5)}\n#dl-root .jp :is([data-tier=\"Kim\"],[data-tier=\"金\"]){--c1:#FFAE34;--c2:#9E5608;--cg:rgba(255,174,52,.55)}\n#dl-root .jp :is([data-tier=\"Thải\"],[data-tier=\"彩\"]){--c1:#7CE8FF;--c2:#C97BFF;--cg:rgba(124,232,255,.48);--rb:linear-gradient(98deg,#FF6B8B 0%,#FFB84D 24%,#5CE6A0 50%,#4DC9FF 76%,#C97BFF 100%);--rb-tx:linear-gradient(95deg,#FF85A1 0%,#FFD166 26%,#6FF2B3 52%,#66D9FF 78%,#D896FF 100%)}\n#dl-root .jp :is([data-tier=\"Kỷ niệm\"],[data-tier=\"纪念\"]){--c1:#FF8AD8;--c2:#9B5DE5;--cg:rgba(255,138,216,.42);--rb:linear-gradient(98deg,#FF7EB3 0%,#FFB86C 52%,#C98BFF 100%);--rb-tx:linear-gradient(95deg,#FF94C2 0%,#FFD08A 52%,#D8A6FF 100%)}\n#dl-root .jp :is([data-tier=\"Ách\"],[data-tier=\"厄\"]){--c1:#A49FB1;--c2:#0A090D;--cg:rgba(0,0,0,.9)}\n#dl-root .jp :is([data-tier=\"Tuyệt\"],[data-tier=\"绝\"]){--c1:#E0263B;--c2:#060509;--cg:rgba(150,10,26,.6)}\n\n#dl-root .jp{--tx:#E8ECF2;--tx2:#A9B0BF;--tx3:#687084;--ln:color-mix(in srgb,var(--s1) 16%,transparent);--ln2:color-mix(in srgb,var(--s1) 32%,transparent);--ok:#7BE0A6;--bad:#FF7A86;--warn:#FFC15A;--serif:\"Playfair Display\",\"Noto Serif\",Georgia,serif;--sans:\"Be Vietnam Pro\",\"Inter\",system-ui,-apple-system,sans-serif;--mono:\"JetBrains Mono\",\"Cascadia Mono\",Consolas,ui-monospace,monospace;--ease:cubic-bezier(.2,.7,.2,1);--snap:cubic-bezier(.7,0,.2,1);container:jp/inline-size;position:relative;isolation:isolate;min-height:100%;color:var(--tx);background:var(--s2);font:13.5px/1.65 var(--sans);overflow-x:clip;border:1px solid var(--ln)}\n#dl-root .jp *,#dl-root .jp *::before,#dl-root .jp *::after{box-sizing:border-box}\n#dl-root .jp button{font:inherit;color:inherit;background:none;border:0;padding:0;cursor:pointer}\n#dl-root .jp :focus-visible{outline:1px solid var(--s1);outline-offset:2px}\n#dl-root .jp p{margin:0}#dl-root .jp h4,#dl-root .jp h5{margin:0}\n#dl-root .jp.jp-in>:not([data-swapped]){animation:jpRise .55s var(--ease) both;animation-delay:calc(var(--i,0) * 60ms)}\n\n#dl-root .jp-lock{padding:8px 16px;font:600 12px/1.5 var(--sans);color:var(--warn);background:rgba(255,193,90,.09);border-bottom:1px solid rgba(255,193,90,.28)}\n#dl-root .jp-caveat{padding:10px 20px 14px;font:11.5px/1.55 var(--sans);color:var(--tx3);border-top:1px solid var(--ln)}\n\n#dl-root .jp-hd{position:relative;display:grid;grid-template-columns:auto minmax(0,1fr) auto;gap:4px 16px;align-items:center;padding:18px 20px 16px;border-bottom:1px solid var(--ln);overflow:hidden}\n#dl-root .jp-hd::before{content:\"\";position:absolute;inset:0;z-index:-1;background:radial-gradient(80% 140% at 0% 0%,color-mix(in srgb,var(--s1) 18%,transparent),transparent 60%)}\n#dl-root .jp-mark{grid-row:span 2;width:54px;height:54px;color:var(--s1);filter:drop-shadow(0 0 10px var(--sg))}\n#dl-root .jp-mark svg{width:100%;height:100%;overflow:visible}\n#dl-root .jp-nm{display:flex;align-items:baseline;flex-wrap:wrap;gap:4px 10px;min-width:0}\n#dl-root .jp-nm b{font:900 22px/1.1 var(--serif);letter-spacing:.08em;color:#fff;text-shadow:0 0 18px var(--sg)}\n#dl-root .jp-nm span{font:600 10.5px/1 var(--mono);letter-spacing:.12em;color:color-mix(in srgb,var(--s1) 75%,#fff)}\n#dl-root .jp .jp-tone-btn{padding:2px 8px;font:600 11px/1.5 var(--sans);color:var(--s1);border:1px solid var(--ln2);background:color-mix(in srgb,var(--s1) 8%,transparent)}\n#dl-root .jp .jp-tone-btn:hover:not([disabled]){border-color:var(--s1)}\n#dl-root .jp .jp-tone-btn[disabled]{opacity:.38;cursor:not-allowed}\n#dl-root .jp-say{grid-column:2/4;min-height:1.65em;color:var(--tx2);font-size:13px}\n#dl-root .jp-say q{quotes:\"\\u201c\" \"\\u201d\";color:var(--tx)}\n#dl-root .jp-say .cur{display:inline-block;width:.45em;height:1em;margin-left:2px;vertical-align:-.12em;background:var(--s1);animation:sxBlink 1s steps(1) infinite}\n#dl-root .jp-hs{grid-row:1;grid-column:3;display:flex;gap:18px}\n#dl-root .jp-hs div{text-align:right}\n#dl-root .jp-hs b{display:block;font:700 22px/1 var(--mono);color:var(--s1);text-shadow:0 0 12px var(--sg);font-variant-numeric:tabular-nums}\n#dl-root .jp-hs b small{font-size:12px;color:var(--tx3);margin-left:2px}\n#dl-root .jp-hs span{font:600 10px/1.9 var(--mono);letter-spacing:.12em;color:var(--tx3)}\n\n#dl-root .jp-tone{padding:12px 20px 14px;background:rgba(0,0,0,.32);border-bottom:1px solid var(--ln)}\n#dl-root .jp-tone-in{display:flex;flex-direction:column;gap:10px}\n#dl-root .jp-tone-row{display:grid;grid-template-columns:1fr 1fr;gap:10px}\n#dl-root .jp-tone label{display:flex;flex-direction:column;gap:4px;font-size:12px;color:var(--tx2)}\n#dl-root .jp-tone input,#dl-root .jp-tone textarea{width:100%;padding:7px 10px;font:13px/1.5 var(--sans);color:var(--tx);background:#05060a;border:1px solid var(--ln2);outline:none;border-radius:0}\n#dl-root .jp-tone input:focus,#dl-root .jp-tone textarea:focus{border-color:var(--s1)}\n#dl-root .jp-tone-pre{display:flex;flex-wrap:wrap;gap:6px}\n#dl-root .jp .jp-tone-pre button{padding:4px 10px;font:600 12px/1.4 var(--serif);color:var(--tx2);border:1px solid var(--ln2);background:rgba(255,255,255,.02)}\n#dl-root .jp .jp-tone-pre button[aria-pressed=\"true\"]{color:var(--s2);background:var(--s1);border-color:var(--s1)}\n#dl-root .jp-tone-acts{display:flex;justify-content:flex-end;gap:8px}\n#dl-root .jp .jp-tone-acts .jp-btn{min-height:34px;padding:0 14px;font-size:12px}\n\n#dl-root .jp-sec{position:relative;padding:16px 20px}\n#dl-root .jp-sec+.jp-sec{border-top:1px solid var(--ln)}\n#dl-root .jp-st{display:flex;align-items:center;gap:10px;margin:0 0 12px;font:700 11px/1 var(--mono);letter-spacing:.18em;color:color-mix(in srgb,var(--s1) 80%,#fff)}\n#dl-root .jp-st::before{content:\"\";width:14px;height:2px;background:var(--s1);box-shadow:0 0 6px var(--s1)}\n#dl-root .jp-st::after{content:\"\";flex:1;height:1px;background:linear-gradient(90deg,var(--ln2),transparent)}\n#dl-root .jp-st em{order:2;font-style:normal;font-weight:500;letter-spacing:.08em;color:var(--tx3)}\n#dl-root .jp-none{color:var(--tx3);font-size:12.5px}\n\n#dl-root .jp .jp-btn{position:relative;display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:40px;padding:0 18px;font:700 13px/1 var(--serif);letter-spacing:.12em;color:var(--s1);border:1px solid var(--ln2);background:color-mix(in srgb,var(--s1) 6%,transparent);clip-path:polygon(7px 0,100% 0,100% calc(100% - 7px),calc(100% - 7px) 100%,0 100%,0 7px);transition:background .25s,border-color .25s,color .25s,transform .15s}\n#dl-root .jp .jp-btn:hover:not([disabled]){border-color:var(--s1);background:color-mix(in srgb,var(--s1) 14%,transparent)}\n#dl-root .jp .jp-btn:active:not([disabled]){transform:translateY(1px)}\n#dl-root .jp .jp-btn.pri{color:var(--s2);background:linear-gradient(100deg,color-mix(in srgb,var(--s1) 80%,#fff),var(--s1));border-color:transparent;box-shadow:0 0 18px var(--sg)}\n#dl-root .jp .jp-btn[disabled]{opacity:.38;cursor:not-allowed;filter:saturate(.3)}\n#dl-root .jp .jp-btn svg{width:15px;height:15px}\n#dl-root .jp .jp-seg{display:inline-flex;border:1px solid var(--ln2)}\n#dl-root .jp .jp-seg button{padding:7px 14px;font:600 12px/1 var(--serif);letter-spacing:.1em;color:var(--tx2);transition:background .25s,color .25s}\n#dl-root .jp .jp-seg button[aria-pressed=\"true\"]{color:var(--s2);background:var(--s1)}\n#dl-root .jp-chip{display:inline-flex;align-items:center;gap:5px;padding:2px 7px;font:600 11px/1.5 var(--mono);letter-spacing:.06em;color:var(--tx2);border:1px solid var(--ln2)}\n#dl-root .jp-chip[data-tier]{color:var(--c1);border-color:color-mix(in srgb,var(--c1) 45%,transparent);background:color-mix(in srgb,var(--c1) 8%,transparent)}\n#dl-root .jp-chip:is([data-tier=\"Thải\"],[data-tier=\"彩\"]){border-color:transparent;border-image:var(--rb) 1;background:linear-gradient(98deg,rgba(255,107,139,.15),rgba(255,184,77,.12) 25%,rgba(92,230,160,.12) 50%,rgba(77,201,255,.15) 75%,rgba(201,123,255,.17));color:#8BE9FF;font-weight:700}\n#dl-root .jp-chip:is([data-tier=\"Thải\"],[data-tier=\"彩\"])>span{display:inline-block;background:var(--rb-tx);-webkit-background-clip:text;background-clip:text;color:transparent;-webkit-text-fill-color:transparent}\n#dl-root .jp-chip:is([data-tier=\"Kỷ niệm\"],[data-tier=\"纪念\"]){border-color:transparent;border-image:var(--rb) 1;background:linear-gradient(98deg,rgba(255,126,179,.15),rgba(255,184,108,.12) 52%,rgba(201,139,255,.16));color:#FF94C2;font-weight:700}\n#dl-root .jp-chip:is([data-tier=\"Kỷ niệm\"],[data-tier=\"纪念\"])>span{display:inline-block;background:var(--rb-tx);-webkit-background-clip:text;background-clip:text;color:transparent;-webkit-text-fill-color:transparent}\n\n#dl-root .jp-tks{display:grid;gap:8px}\n#dl-root .jp-tk{--kc:var(--tx3);position:relative;display:grid;grid-template-columns:28px minmax(0,1fr);background:rgba(255,255,255,.025);border:1px solid var(--ln);overflow:hidden;transition:border-color .3s,background .3s}\n#dl-root .jp-tk:is([data-c=\"Chính tuyến\"],[data-c=\"主线\"]){--kc:var(--s1)}\n#dl-root .jp-tk:is([data-c=\"Đột xuất\"],[data-c=\"突发\"]){--kc:#FF9A3D}\n#dl-root .jp-tk:hover{border-color:var(--ln2);background:rgba(255,255,255,.04)}\n#dl-root .jp-tk-k{display:grid;place-items:center;writing-mode:vertical-rl;font:800 10.5px/1 var(--serif);letter-spacing:.12em;color:var(--s2);background:var(--kc)}\n#dl-root .jp-tk:is([data-c=\"Thường nhật\"],[data-c=\"日常\"]) .jp-tk-k{color:var(--tx2);background:rgba(255,255,255,.06)}\n#dl-root .jp-tk:is([data-c=\"Đột xuất\"],[data-c=\"突发\"]) .jp-tk-k{background:repeating-linear-gradient(-45deg,#FF9A3D 0 6px,#E07A1C 6px 12px)}\n#dl-root .jp-tk-b{padding:9px 12px 10px;min-width:0}\n#dl-root .jp-tk-t{display:flex;align-items:baseline;gap:10px}\n#dl-root .jp-tk-t b{font:700 14px/1.4 var(--serif);letter-spacing:.04em}\n#dl-root .jp-tk-t time{margin-left:auto;flex:none;font:600 11px/1 var(--mono);color:var(--tx3)}\n#dl-root .jp-tk-t time[data-k=\"soon\"]{color:var(--warn)}\n#dl-root .jp-tk-c{margin-top:3px;color:var(--tx2);font-size:12.5px}\n#dl-root .jp-tk-f{display:flex;flex-wrap:wrap;align-items:center;gap:6px 14px;margin-top:7px;font-size:11.5px;color:var(--tx3)}\n#dl-root .jp-tk-f .g{color:var(--tx)}#dl-root .jp-tk-f .g[data-tier]{color:var(--c1)}#dl-root .jp-tk-f .g:is([data-tier=\"Thải\"],[data-tier=\"彩\"]){display:inline-block;background:var(--rb-tx);-webkit-background-clip:text;background-clip:text;color:transparent;-webkit-text-fill-color:transparent;font-weight:700}#dl-root .jp-tk-f .g::before{content:\"Thưởng \";color:var(--kc);-webkit-text-fill-color:var(--kc);font-family:var(--mono)}\n#dl-root .jp-tk-f .l::before{content:\"Phạt \";color:var(--bad);font-family:var(--mono)}\n#dl-root .jp-tk-del{margin-left:auto;display:inline-flex;align-items:center;gap:4px}\n#dl-root .jp-tk:is([data-s=\"Đã hoàn thành\"],[data-s=\"已完成\"],[data-s=\"Đã thất bại\"],[data-s=\"已失败\"]){opacity:.55}\n#dl-root .jp-tk:is([data-s=\"Đã hoàn thành\"],[data-s=\"已完成\"]) .jp-tk-t b{text-decoration:line-through;text-decoration-color:color-mix(in srgb,var(--ok) 70%,transparent)}\n#dl-root .jp-tk:is([data-s=\"Đã thất bại\"],[data-s=\"已失败\"]) .jp-tk-t b{text-decoration:line-through;text-decoration-color:var(--bad)}\n#dl-root .jp-tk-stamp{position:absolute;right:12px;bottom:6px;padding:1px 6px;font:900 13px/1.3 var(--serif);letter-spacing:.15em;border:2px solid;transform:rotate(-8deg);opacity:.9}\n#dl-root .jp-tk:is([data-s=\"Đã hoàn thành\"],[data-s=\"已完成\"]) .jp-tk-stamp{color:var(--ok)}\n#dl-root .jp-tk:is([data-s=\"Đã thất bại\"],[data-s=\"已失败\"]) .jp-tk-stamp{color:var(--bad)}\n\n#dl-root .jp-lg{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,220px),1fr));gap:8px}\n#dl-root .jp-rw{position:relative;padding:10px 12px 10px 15px;border:1px solid color-mix(in srgb,var(--c1,#888) 30%,transparent);background:linear-gradient(100deg,color-mix(in srgb,var(--c1,#888) 13%,transparent),transparent 70%),rgba(0,0,0,.25);overflow:hidden}\n#dl-root .jp-rw:is([data-tier=\"Thải\"],[data-tier=\"彩\"]){border-color:transparent;border-image:var(--rb) 1;background:linear-gradient(100deg,rgba(255,107,139,.11),rgba(77,201,255,.10) 42%,rgba(201,123,255,.11) 70%,transparent 88%),rgba(0,0,0,.28)}\n#dl-root .jp-rw::before{content:\"\";position:absolute;left:0;top:0;bottom:0;width:3px;background:var(--c1,#888);box-shadow:0 0 10px var(--c1,#888)}\n#dl-root .jp-rw:is([data-tier=\"Thải\"],[data-tier=\"彩\"])::before{background:linear-gradient(180deg,#FF6B8B,#FFB84D,#5CE6A0,#4DC9FF,#C97BFF);box-shadow:0 0 10px rgba(124,232,255,.55)}\n#dl-root .jp-rw:is([data-tier=\"Kim\"],[data-tier=\"金\"])::after,#dl-root .jp-rw:is([data-tier=\"Thải\"],[data-tier=\"彩\"])::after{content:\"\";position:absolute;inset:0;background:linear-gradient(110deg,transparent 40%,rgba(255,240,190,.16) 50%,transparent 60%);background-size:250% 100%;animation:qyShine 4.4s var(--ease) infinite;pointer-events:none}\n#dl-root .jp-rw-h{display:flex;align-items:center;gap:6px 8px;flex-wrap:wrap}\n#dl-root .jp-rw-h b{font:700 14.5px/1.35 var(--serif);color:#fff;flex:1 1 8em;min-width:0;overflow-wrap:anywhere}\n#dl-root .jp-rw-t{flex:none;padding:1px 5px;font:800 10.5px/1.4 var(--mono);color:#0b0c10;background:var(--c1,#888)}\n#dl-root :is([data-tier=\"Thải\"],[data-tier=\"彩\"],[data-tier=\"Kỷ niệm\"],[data-tier=\"纪念\"]) .jp-rw-t,#dl-root .jp-rw-t:is([data-tier=\"Thải\"],[data-tier=\"彩\"],[data-tier=\"Kỷ niệm\"],[data-tier=\"纪念\"]){background:var(--rb);color:#0b0c10}\n#dl-root .jp-rw-x{margin-left:auto;flex:none;padding:1px 6px;font:700 10.5px/1.4 var(--mono);letter-spacing:.06em;color:var(--s3);border:1px solid color-mix(in srgb,var(--s3) 55%,transparent);text-shadow:0 0 6px var(--s3)}\n#dl-root .jp-rw p{margin-top:4px;color:var(--tx2);font-size:12px}\n#dl-root .jp-rw-f{display:flex;align-items:center;gap:10px;margin-top:7px;font:600 10.5px/1 var(--mono);color:var(--tx3);letter-spacing:.05em;flex-wrap:wrap}\n#dl-root .jp-rw-f .to{color:var(--tx)}#dl-root .jp-rw-f .to::before{content:\"→ \";color:var(--c1,#888)}\n#dl-root .jp-rw-f .wait{margin-left:auto;display:inline-flex;align-items:center;gap:5px;color:var(--warn)}\n#dl-root .jp-rw-f .wait::before{content:\"\";width:5px;height:5px;background:var(--warn);animation:jpPulse 1.4s ease-in-out infinite}\n#dl-root .jp-rw-drop{margin-left:4px;padding:2px 8px;border:1px solid rgba(255,110,120,.42);border-radius:999px;background:rgba(255,90,95,.1);color:#ff9aa2;font:600 10.5px/1.35 var(--mono);cursor:pointer;transition:background .15s,border-color .15s,color .15s}\n#dl-root .jp-rw-drop:hover:not([disabled]){background:rgba(255,90,95,.24);border-color:rgba(255,110,120,.78);color:#ffd6da}\n#dl-root .jp-rw-drop[disabled]{opacity:.45;cursor:not-allowed}\n#dl-root .jp-rw.new{animation:jpDrop .7s var(--snap) both}\n#dl-root .jp-log{display:grid;gap:4px;margin-top:10px;padding:0;margin-bottom:0;font-size:12px;color:var(--tx3)}\n#dl-root .jp-log li{display:flex;flex-wrap:wrap;align-items:baseline;gap:2px 10px;list-style:none}\n#dl-root .jp-log b{font-weight:500;color:var(--tx2);min-width:0;overflow-wrap:anywhere}#dl-root .jp-log time{margin-left:auto;font-family:var(--mono);white-space:nowrap;flex:none}\n\n#dl-root .jp-toast{position:absolute;left:50%;bottom:14px;z-index:30;max-width:calc(100% - 32px);padding:9px 16px;font:600 13px/1.4 var(--serif);letter-spacing:.04em;color:var(--s2);background:var(--s1);box-shadow:0 0 24px var(--sg);transform:translateX(-50%);animation:jpToast 2.6s var(--ease) both;pointer-events:none}\n#dl-root .jp-spark{position:absolute;z-index:25;width:4px;height:4px;background:var(--c,#fff);box-shadow:0 0 6px var(--c,#fff);pointer-events:none}\n\n#dl-root .jp-dk{display:inline-flex;align-items:center;gap:5px;padding:2px 6px;font:700 12px/1 ui-monospace,Consolas,monospace;color:var(--s1);font-variant-numeric:tabular-nums;background:transparent;border:0;cursor:pointer;white-space:nowrap}\n#dl-root .jp-dk svg{width:15px;height:15px;flex:none;filter:drop-shadow(0 0 4px var(--sg))}\n#dl-root .jp-dk small{font-weight:500;color:var(--dl-ink3,#7a8090)}\n#dl-root .jp-dk[data-k=\"dim\"]{color:var(--dl-ink3,#7a8090)}\n#dl-root .jp-dk[data-k=\"hot\"] svg{animation:jpPulse 1.6s ease-in-out infinite}\n#dl-root .jp-dk .dot{width:6px;height:6px;background:var(--s3);box-shadow:0 0 6px var(--s3)}\n\n[data-dlp-theme] .sx{position:relative;max-width:640px;margin:16px auto;padding:14px 18px 16px;font:14.5px/1.75 var(--dlp-sans,system-ui,sans-serif);color:#E8ECF2;background:var(--s2);border:1px solid color-mix(in srgb,var(--s1) 45%,transparent);isolation:isolate;overflow:hidden;--dlp-on:#E8ECF2;--dlp-on2:#A9B0BF}\n[data-dlp-theme] .sx-hd{display:flex;flex-wrap:wrap;align-items:center;gap:6px 10px;margin-bottom:8px}\n[data-dlp-theme] .sx-ding{font:900 15px/1 var(--dlp-serif,serif);letter-spacing:.18em;color:var(--s1);white-space:nowrap;flex:none}\n[data-dlp-theme] .sx-nm{font:700 13px/1.3 var(--dlp-serif,serif);letter-spacing:.12em;color:#fff;min-width:0;overflow-wrap:anywhere}\n[data-dlp-theme] .sx-k{margin-left:auto;padding:4px 8px;font:600 11px/1 ui-monospace,Consolas,monospace;letter-spacing:.12em;color:var(--s2);background:var(--s1);white-space:nowrap;flex:none}\n[data-dlp-theme] .qt-sx-t{margin:0 0 4px;font:800 15px/1.4 var(--dlp-serif,serif);letter-spacing:.06em;color:#fff}\n[data-dlp-theme] .qt-sx:is([data-cat=\"Cảnh báo\"],[data-cat=\"警告\"]) .sx-k{background:#FF7A86!important;color:#1a0508!important}\n[data-dlp-theme] .qt-sx:is([data-cat=\"Nhiệm vụ thất bại\"],[data-cat=\"任务失败\"]) .sx-k{background:#6f7689!important;color:#fff!important}\n[data-dlp-theme] .sx-line{margin:5px 0 0;min-height:1.5em}[data-dlp-theme] .sx-line > p{margin:0}[data-dlp-theme] .sx-line > p.dlp-lead::first-letter{font-family:inherit;font-size:inherit;font-weight:inherit;line-height:inherit;color:inherit;padding-right:0}\n[data-dlp-theme] .sx.in{animation:sxIn .7s var(--gf-t,0s) cubic-bezier(.7,0,.2,1) both}\n[data-dlp-theme] .sx[data-sys=\"sim\"]{background:linear-gradient(180deg,rgba(8,40,52,.9),rgba(3,16,22,.94)),var(--s2);border-color:rgba(95,227,240,.55);box-shadow:0 0 24px rgba(95,227,240,.16),inset 0 0 30px rgba(95,227,240,.08)}\n[data-dlp-theme] .sx[data-sys=\"sim\"]::before{content:\"\";position:absolute;inset:0;z-index:-1;background:repeating-linear-gradient(0deg,rgba(95,227,240,.06) 0 1px,transparent 1px 3px)}\n[data-dlp-theme] .sx[data-sys=\"sim\"]::after{content:\"\";position:absolute;left:0;right:0;top:-30%;height:30%;background:linear-gradient(180deg,transparent,rgba(95,227,240,.14),transparent);animation:sxScan 3.2s linear infinite;pointer-events:none}\n[data-dlp-theme] .sx[data-sys=\"sim\"] .sx-nm::before{content:\"◇ \";color:var(--s1)}\n[data-dlp-theme] .sx[data-sys=\"sim\"].in{animation:sxGlitch .6s var(--gf-t,0s) steps(6) both}\n[data-dlp-theme] .sx[data-sys=\"pts\"]{padding-left:26px;background:linear-gradient(100deg,rgba(10,36,84,.95),rgba(3,11,28,.96));border-color:rgba(76,155,255,.5);font-family:ui-monospace,Consolas,monospace;font-size:13.5px}\n[data-dlp-theme] .sx[data-sys=\"pts\"]::before{content:\"\";position:absolute;left:9px;top:12px;bottom:12px;width:4px;background:repeating-linear-gradient(180deg,var(--s1) 0 3px,transparent 3px 7px);opacity:.7;animation:sxFlowY 1.2s linear infinite}\n[data-dlp-theme] .sx[data-sys=\"pts\"] .sx-ding{font-family:ui-monospace,Consolas,monospace;letter-spacing:.08em}\n[data-dlp-theme] .sx[data-sys=\"hero\"]{background:radial-gradient(60% 90% at 85% 0%,rgba(185,148,255,.28),transparent 70%),radial-gradient(1px 1px at 20% 30%,#fff8,transparent),radial-gradient(1px 1px at 70% 60%,#fff6,transparent),radial-gradient(1px 1px at 40% 80%,#fff7,transparent),linear-gradient(180deg,#120b26,#07040f);border:1px solid rgba(255,211,107,.45);border-top:2px solid var(--s3)}\n[data-dlp-theme] .sx[data-sys=\"hero\"] .sx-ding{color:var(--s3)}\n[data-dlp-theme] .sx[data-sys=\"hero\"] .sx-k{background:linear-gradient(90deg,var(--s3),var(--s1))}\n[data-dlp-theme] .sx[data-sys=\"hero\"]::after{content:\"\";position:absolute;right:-40px;top:-40px;width:120px;height:120px;border:1px solid rgba(255,211,107,.25);transform:rotate(45deg);box-shadow:0 0 0 10px rgba(185,148,255,.06),0 0 0 22px rgba(185,148,255,.04);animation:sxTurn 18s linear infinite;z-index:-1}\n[data-dlp-theme] .sx[data-sys=\"sign\"]{background:linear-gradient(135deg,rgba(230,181,98,.10),transparent 40%),linear-gradient(180deg,#24160a,#130b04);border:1px solid #8a6328;box-shadow:inset 0 0 0 3px #130b04,inset 0 0 0 4px rgba(230,181,98,.5)}\n[data-dlp-theme] .sx[data-sys=\"sign\"] .sx-ding,[data-dlp-theme] .sx[data-sys=\"sign\"] .sx-nm{color:var(--s3)}\n[data-dlp-theme] .sx[data-sys=\"sign\"] .sx-k{color:#2a1808;background:linear-gradient(180deg,#F4D28E,#B9852F)}\n[data-dlp-theme] .sx[data-sys=\"sign\"]::after{content:\"KÝ\";position:absolute;right:14px;bottom:10px;z-index:-1;display:grid;place-items:center;width:46px;height:46px;font:900 20px/1 var(--dlp-serif,serif);color:rgba(230,181,98,.22);border:2px solid rgba(230,181,98,.22);transform:rotate(-10deg)}\n[data-dlp-theme] .sx[data-sys=\"sign\"].in::after{animation:sxStamp .7s .25s cubic-bezier(.7,0,.2,1) both}\n[data-dlp-theme] .sx[data-sys=\"gacha\"]{padding-top:18px;background:linear-gradient(180deg,#1a1222,#0b0810);border-color:rgba(255,179,65,.4)}\n[data-dlp-theme] .sx[data-sys=\"gacha\"]::before{content:\"\";position:absolute;left:0;right:0;top:0;height:4px;background:linear-gradient(90deg,#F4F1EA 0 16.6%,#FFF066 0 33.3%,#C3A2F2 0 50%,#F0565E 0 66.6%,#FFAE34 0 83.3%,#FF6B8B 83.3%,#FFB84D 87.5%,#5CE6A0 91.6%,#4DC9FF 95.8%,#C97BFF 100%)}\n[data-dlp-theme] .sx[data-sys=\"gacha\"]::after{content:\"\";position:absolute;inset:0;z-index:-1;background:linear-gradient(100deg,transparent 35%,rgba(255,236,190,.12),transparent 65%);transform:translateX(-100%);animation:sxSweep 3.4s cubic-bezier(.2,.7,.2,1) infinite}\n[data-dlp-theme] .sx[data-sys=\"chat\"]{background:linear-gradient(180deg,#0c201d,#061210);border-color:rgba(124,245,200,.4);border-left:3px solid var(--s1)}\n[data-dlp-theme] .sx[data-sys=\"chat\"] .sx-ding{font-size:13px;letter-spacing:.08em}\n\n@container jp (max-width:560px){\n  #dl-root .jp-hd{grid-template-columns:auto minmax(0,1fr);padding:14px 16px 12px}\n  #dl-root .jp-hs{grid-column:1/-1;grid-row:auto;justify-content:flex-start;gap:22px;padding-top:6px}\n  #dl-root .jp-hs div{text-align:left}\n  #dl-root .jp-say{grid-column:1/-1}\n  #dl-root .jp-mark{width:44px;height:44px;grid-row:span 1}\n  #dl-root .jp-nm b{font-size:19px}\n  #dl-root .jp-sec{padding:12px}\n  #dl-root .jp-lg{grid-template-columns:1fr}\n  #dl-root .jp-st{flex-wrap:wrap;row-gap:5px;white-space:nowrap}\n  #dl-root .jp-st em{order:3;flex:1 0 100%;padding-left:24px;font-size:10px;letter-spacing:.06em;white-space:normal}\n  #dl-root .jp-tone-row{grid-template-columns:1fr}\n}\n#dl-root[data-motion=\"off\"] .jp *,#dl-root[data-motion=\"off\"] .jp *::before,#dl-root[data-motion=\"off\"] .jp *::after,#dl-root[data-motion=\"off\"] .jp-dk svg,[data-dlp-motion=\"off\"] .sx,[data-dlp-motion=\"off\"] .sx *,[data-dlp-motion=\"off\"] .sx::before,[data-dlp-motion=\"off\"] .sx::after{animation:none!important;transition:none!important}\n#dl-root[data-motion=\"reduced\"] .jp-rw::after,#dl-root[data-motion=\"reduced\"] .jp-say .cur,#dl-root[data-motion=\"reduced\"] .jp-dk[data-k=\"hot\"] svg,[data-dlp-motion=\"reduced\"] .sx::before,[data-dlp-motion=\"reduced\"] .sx::after{animation:none!important}\n@media (prefers-reduced-motion:reduce){#dl-root .jp *,#dl-root .jp *::before,#dl-root .jp *::after,#dl-root .jp-dk svg,[data-dlp-theme] .sx,[data-dlp-theme] .sx *,[data-dlp-theme] .sx::before,[data-dlp-theme] .sx::after{animation:none!important;transition:none!important}}\n`;\n  return {\n    GF, INFO, BRIDGE, CSS, TIER, esc, gfOf, mine, dayNo: dayNoText, daysTo, short, year, tierIn,\n    motionOf, still, frag, typeIn, roll, burst, toast, disabled, act, syncBar,\n    lockBanner, caveat, head, bindToneEditor, tasks, rewardCard, ledger, swap, dockMark,\n    parseBlock, systemBlock,\n  };\n}\n\n\nfunction DLGF_PAGE_1(GF, INFO, BRIDGE, U) {\n  const RISK = ['Thấp', 'Trung bình', 'Cao', 'Chí mạng'];\n  const RISK_ALIAS = { '低': 'Thấp', '中': 'Trung bình', '高': 'Cao', '致命': 'Chí mạng' };\n  const STATE_ALIAS = { '有效': 'Có hiệu lực', '已偏离': 'Đã lệch hướng', '已过期': 'Đã hết hạn' };\n  const MODE_ALIAS = { '行动': 'Hành động', '死法': 'Cách chết' };\n  const RC = { 'Thấp': '#5FE3F0', 'Trung bình': '#FFC15A', 'Cao': '#FF8A3D', 'Chí mạng': '#FF4D6A' };\n  const normRisk = (v) => RISK_ALIAS[v] || v;\n  const normState = (v) => STATE_ALIAS[v] || v;\n  const normMode = (v) => MODE_ALIAS[v] || v;\n\n  const iconPath = '<path d=\"M7 3h10M7 21h10M8 3c0 5 8 6 8 9s-8 4-8 9M16 3c0 5-8 6-8 9s8 4 8 9\"/>';\n  const mark = `<svg viewBox=\"-30 -30 60 60\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.4\">\n    <g class=\"sim-orb\"><circle r=\"27\" stroke-dasharray=\"2 6\" opacity=\".7\"/><circle r=\"22\" stroke-dasharray=\"18 9\" opacity=\".45\"/></g>\n    <path d=\"M-11-17h22M-11 17h22M-9-17c0 8 9 10 9 17s-9 9-9 17M9-17c0 8-9 10-9 17s9 9 9 17\"/>\n    <path class=\"sim-sand\" d=\"M-5 14h10L0 6z\" fill=\"currentColor\" stroke=\"none\"/><path class=\"sim-sand2\" d=\"M-6-12h12L0-4z\" fill=\"currentColor\" stroke=\"none\" opacity=\".5\"/>\n  </svg>`;\n\n  function hourglasses(n) {\n    return `<span class=\"sim-hg\" aria-label=\"Còn ${n} lượt\">${[0, 1, 2].map((i) => `<i class=\"${i < n ? 'on' : ''}\"><svg viewBox=\"0 0 12 18\"><path d=\"M1 1h10M1 17h10M2 1c0 5 8 5 8 8s-8 3-8 8M10 1c0 5-8 5-8 8s8 3 8 8\"/><path class=\"s\" d=\"M3.5 15.5h5L6 11z\"/></svg></i>`).join('')}</span>`;\n  }\n\n  function worldline(R, uid) {\n    const mode = normMode(R['Chế độ'] || R['模式']);\n    const death = mode === 'Cách chết';\n    const daysArr = R['Ba ngày'] || R['三日'] || [];\n    const xs = [100, 300, 500];\n    const main = 'M0 62 C40 62 70 57 100 60 S250 66 300 60 S450 52 500 60 S566 63 588 60';\n    const ghosts = xs.flatMap((x, i) => [-1, 1, i % 2 ? -0.5 : 0.6].map((s, j) => {\n      const dy = s * (22 + j * 9), ex = x + 70 + j * 16;\n      return `<path class=\"gh\" style=\"--d:${(i * 3 + j) * 0.35}s\" d=\"M${x} 60 C${x + 26} 60 ${x + 38} ${60 + dy * 0.7} ${ex} ${60 + dy}\"/>${j < 2 ? `<circle class=\"gx\" cx=\"${ex}\" cy=\"${60 + dy}\" r=\"1.6\" style=\"--d:${(i * 3 + j) * 0.35}s\"/>` : ''}`;\n    })).join('');\n    const nodes = xs.map((x, i) => {\n      const dObj = daysArr[i] || {};\n      const dayVal = dObj['Ngày'] || dObj['日'];\n      return `<g class=\"sim-n\" data-d=\"${i}\" transform=\"translate(${x} 60)\" tabindex=\"0\" role=\"button\" aria-label=\"Ngày thứ ${i + 1}\">\n      <circle class=\"halo\" r=\"12\"/><rect class=\"core\" x=\"-4.5\" y=\"-4.5\" width=\"9\" height=\"9\" transform=\"rotate(45)\"/>\n      <text y=\"-19\">N+${i + 1}</text><text class=\"dt\" y=\"28\">${U.esc(U.short(dayVal))}</text></g>`;\n    }).join('');\n    const frags = death ? [[-7, -7, 0, -2, -5, 2], [0, -2, 7, -7, 5, 2], [-5, 2, 0, -2, 5, 2, 0, 8], [-7, -7, -9, 0, -5, 2], [7, -7, 9, 0, 5, 2]]\n      .map((p, i) => `<polygon class=\"fr\" style=\"--fx:${[-16, 14, 2, -22, 20][i]}px;--fy:${[-14, -18, 18, 6, 10][i]}px;--fr:${[-40, 55, 20, -80, 70][i]}deg\" points=\"${p.join(' ')}\"/>`).join('') : '';\n    const end = death\n      ? `<g class=\"sim-end dead\" transform=\"translate(588 60)\"><circle class=\"halo\" r=\"16\"/>${frags}<path class=\"crack\" d=\"M-2-11 1-3-3 3 2 11\"/><text y=\"-22\">TỬ CỤC</text></g>`\n      : `<g class=\"sim-end\" transform=\"translate(588 60)\"><circle class=\"halo\" r=\"14\"/><rect x=\"-7\" y=\"-7\" width=\"14\" height=\"14\" class=\"core\"/><rect x=\"-3\" y=\"-3\" width=\"6\" height=\"6\" class=\"in\"/><text y=\"-22\">SAU 3 NGÀY</text></g>`;\n    return `<svg class=\"sim-wl\" viewBox=\"-8 0 616 110\" role=\"img\" aria-label=\"Đường thế giới 3 ngày\">\n      <defs><linearGradient id=\"sim-g-${uid}\" x1=\"0\" x2=\"1\"><stop offset=\"0\" stop-color=\"currentColor\" stop-opacity=\".1\"/><stop offset=\".15\" stop-color=\"currentColor\"/><stop offset=\"1\" stop-color=\"currentColor\"/></linearGradient></defs>\n      <g class=\"ghs\">${ghosts}</g>\n      <path id=\"sim-m-${uid}\" class=\"mn\" d=\"${main}\" stroke=\"url(#sim-g-${uid})\"/>\n      <path class=\"mn-glow\" d=\"${main}\"/>\n      <circle class=\"dot\" r=\"2.6\"><animateMotion dur=\"6s\" repeatCount=\"indefinite\" rotate=\"auto\"><mpath href=\"#sim-m-${uid}\"/></animateMotion></circle>\n      ${nodes}${end}\n    </svg>`;\n  }\n\n  function reportHtml(G, fresh) {\n    const P = G['Suy diễn'] || { \"Còn lại\": 0, \"Báo cáo\": null };\n    const R = P['Báo cáo'];\n    if (!R) return '<section class=\"jp-sec sim-rep\" data-part=\"rep\"><h5 class=\"jp-st\">Báo cáo suy diễn</h5><p class=\"jp-none\">Chưa từng suy diễn. Hãy viết một câu dự định để xem kết cục sau ba ngày.</p></section>';\n    const uid = Math.random().toString(36).slice(2, 7);\n    const mode = normMode(R['Chế độ'] || R['模式'] || 'Hành động');\n    const st = normState(R['Trạng thái'] || R['状态'] || 'Có hiệu lực');\n    const risk = normRisk(R['Rủi ro'] || R['风险'] || 'Trung bình');\n    const ri = RISK.indexOf(risk);\n    const daysArr = R['Ba ngày'] || R['三日'] || [];\n    return `<section class=\"jp-sec sim-rep${fresh ? ' fresh' : ''}\" data-part=\"rep\" data-st=\"${U.esc(st)}\">\n      <h5 class=\"jp-st\">Báo cáo suy diễn<em>Suy diễn ${U.esc(mode)} · ${U.esc(U.short(R['Từ'] || R['起']))} — ${U.esc(U.short(R['Đến'] || R['止']))}</em></h5>\n      <div class=\"sim-meta\">\n        <span class=\"sim-st\">${U.esc(st)}</span>\n        <q class=\"sim-plan\">${U.esc(R['Dự định'] || R['打算'])}</q>\n        <span class=\"sim-risk\" style=\"--rc:${RC[risk] || '#5FE3F0'}\" aria-label=\"Rủi ro ${U.esc(risk)}\">${RISK.map((r, i) => `<i class=\"${i <= ri ? 'on' : ''}\" style=\"--c:${RC[r]}\"></i>`).join('')}<b>${U.esc(risk)}</b></span>\n      </div>\n      ${worldline(R, uid)}\n      <ol class=\"sim-days\">${daysArr.map((d, i) => `<li data-d=\"${i}\"><time>N+${i + 1} · ${U.esc(U.short(d['Ngày'] || d['日']))}</time><p>${U.esc(d['Diễn biến'] || d['经过'])}</p></li>`).join('')}</ol>\n      <div class=\"sim-out\"><span>${mode === 'Cách chết' ? 'Cách chết' : 'Sau 3 ngày'}</span><p>${U.esc(R['Kết cục'] || R['结局'])}</p></div>\n      ${st === 'Có hiệu lực' ? '<p class=\"sim-rule\">Trong thời hạn báo cáo, nếu làm đúng dự định và cục diện chưa đổi, chính văn sẽ tiến triển theo báo cáo này; khi đổi hướng, AI sẽ đánh dấu «Đã lệch hướng».</p>'\n        : st === 'Đã lệch hướng' ? '<p class=\"sim-rule\">Bạn đã thay đổi dự định, đường thế giới này không còn hiệu lực.</p>'\n        : '<p class=\"sim-rule\">Ba ngày suy diễn đã trôi qua.</p>'}\n    </section>`;\n  }\n\n  function cabinHtml(G, lock) {\n    const P = G['Suy diễn'] || { \"Còn lại\": 0 };\n    const rem = P['Còn lại'] || 0;\n    const noPhone = BRIDGE && typeof BRIDGE.hasPhoneApi === 'function' && !BRIDGE.hasPhoneApi();\n    return `<section class=\"jp-sec sim-cab\" data-part=\"cab\">\n      <h5 class=\"jp-st\">Khoang suy diễn<em>Mỗi ngày giới ngoại bù 1 lượt · Tối đa 3 lượt · Không đẩy tiến chính văn</em></h5>\n      <div class=\"sim-row\">\n        <div class=\"jp-seg\" role=\"group\" aria-label=\"Chế độ suy diễn\"><button type=\"button\" data-mode=\"Hành động\" aria-pressed=\"true\" ${lock ? 'disabled' : ''}>Suy diễn hành động</button><button type=\"button\" data-mode=\"Cách chết\" aria-pressed=\"false\" ${lock ? 'disabled' : ''}>Suy diễn cách chết</button></div>\n        ${hourglasses(rem)}\n      </div>\n      <label class=\"sim-in\"><span>Dự định</span><textarea rows=\"2\" maxlength=\"160\" placeholder=\"Ví dụ: Sáng mai tới ngoại vi Rừng Lạc Nhật săn một Hồn thú hơn ba trăm năm làm Hồn hoàn thứ ba.\" ${lock ? 'disabled' : ''}></textarea><em>0/160</em></label>\n      <div class=\"sim-row end\"><p class=\"sim-tip\">Suy diễn hành động: làm theo dự định này thì ba ngày tới sẽ ra sao.${noPhone ? ' (Chưa bật Tiểu Điện Thoại, sẽ mượn API hiện tại của Tavern để chạy ngầm)' : ''}</p><button type=\"button\" class=\"jp-btn pri\" data-go ${lock || rem <= 0 ? 'disabled' : ''}>${rem > 0 ? 'Bắt đầu suy diễn' : 'Hôm nay đã hết lượt'}</button></div>\n    </section>`;\n  }\n\n  function say(G) {\n    const c = (G['Khẩu vị'] && G['Khẩu vị']['Xưng hô']) || 'Ký chủ';\n    const P = G['Suy diễn'] || { \"Còn lại\": 0 };\n    const R = P['Báo cáo'];\n    const rem = P['Còn lại'] || 0;\n    if (rem <= 0) return `${c}, hôm nay đã hết lượt suy diễn. Lần tiếp tế kế tiếp: ngày giới ngoại tiếp theo.`;\n    if (R && normState(R['Trạng thái'] || R['状态']) === 'Có hiệu lực' && normRisk(R['Rủi ro'] || R['风险']) === 'Chí mạng') {\n      return `${c}, điểm cuối đường thế giới hiện tại là tử cục. Đề nghị đổi dự định.`;\n    }\n    return `${c}, hôm nay còn ${rem} lượt suy diễn.${R && normState(R['Trạng thái'] || R['状态']) === 'Có hiệu lực' ? ` Báo cáo hiện hành có hiệu lực tới ${U.short(R['Đến'] || R['止'])}.` : ''}`;\n  }\n\n  function bindNodes(el, kit) {\n    const hl = (i) => {\n      el.querySelectorAll('.sim-n').forEach((n) => n.classList.toggle('on', n.dataset.d === i));\n      el.querySelectorAll('.sim-days li').forEach((n) => n.classList.toggle('on', n.dataset.d === i));\n    };\n    el.querySelectorAll('.sim-n, .sim-days li').forEach((n) => {\n      n.addEventListener('mouseenter', () => hl(n.dataset.d));\n      n.addEventListener('focus', () => hl(n.dataset.d));\n      n.addEventListener('mouseleave', () => hl(null));\n      n.addEventListener('click', () => {\n        hl(n.dataset.d);\n        const li = el.querySelector(`.sim-days li[data-d=\"${n.dataset.d}\"]`);\n        if (n.classList.contains('sim-n') && li) li.scrollIntoView({ block: 'nearest', behavior: U.still(kit) ? 'auto' : 'smooth' });\n      });\n    });\n  }\n\n  function page(stat, kit) {\n    const G = U.gfOf(stat);\n    if (!G || !G['Suy diễn']) return U.frag('<div class=\"jp\" data-sys=\"sim\"><p class=\"jp-none\">Tầng hiện tại không có dữ liệu Mô Phỏng Tương Lai.</p></div>');\n    const P = G['Suy diễn'], R = P['Báo cáo'], lock = U.disabled(kit);\n    const curMode = R && normState(R['Trạng thái'] || R['状态']) === 'Có hiệu lực' && normMode(R['Chế độ'] || R['模式']) === 'Cách chết'\n      ? 'Cách chết' : 'Hành động';\n    const curRisk = R && normState(R['Trạng thái'] || R['状态']) === 'Có hiệu lực'\n      ? normRisk(R['Rủi ro'] || R['风险']) : '—';\n    const el = U.frag(`<div class=\"jp jp-in\" data-sys=\"sim\" data-mode=\"${U.esc(curMode)}\">\n      <div class=\"sim-bg\" aria-hidden=\"true\"></div>\n      ${U.head(G, { mark, stats: [{ k: 'n', v: P['Còn lại'] || 0, u: '/3', label: 'Hôm nay' }, { k: 'r', v: curRisk, label: 'Rủi ro hiện tại' }] }, kit)}\n      ${U.lockBanner(lock)}\n      ${cabinHtml(G, lock)}\n      ${reportHtml(G, false)}\n      ${U.tasks(G, stat, kit)}\n      ${U.ledger(G)}\n      ${U.caveat()}\n    </div>`);\n    [...el.children].forEach((c, i) => c.style.setProperty('--i', i));\n    U.bindToneEditor(el, G, kit);\n\n    let mode = 'Hành động';\n    let running = false;\n    const ta = el.querySelector('textarea');\n    const tip = el.querySelector('.sim-tip');\n    const noPhone = BRIDGE && typeof BRIDGE.hasPhoneApi === 'function' && !BRIDGE.hasPhoneApi();\n    if (ta) {\n      if (R && (R['Dự định'] || R['打算'])) ta.value = R['Dự định'] || R['打算'];\n      const cnt = el.querySelector('.sim-in em');\n      if (cnt) cnt.textContent = `${ta.value.length}/160`;\n      ta.addEventListener('input', () => { if (cnt) cnt.textContent = `${ta.value.length}/160`; });\n    }\n    el.querySelectorAll('[data-mode]').forEach((b) => b.addEventListener('click', () => {\n      if (running || lock) return;\n      mode = b.dataset.mode;\n      el.querySelectorAll('[data-mode]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));\n      if (tip) {\n        tip.textContent = (mode === 'Cách chết'\n          ? 'Suy diễn cách chết: chỉ dò nguyên nhân và cách tử vong dễ xảy ra nhất trong ba ngày tới.'\n          : 'Suy diễn hành động: làm theo dự định này thì ba ngày tới sẽ ra sao.')\n          + (noPhone ? ' (Chưa bật Tiểu Điện Thoại, sẽ mượn API hiện tại của Tavern để chạy ngầm)' : '');\n      }\n      const cab = el.querySelector('.sim-cab');\n      if (cab) cab.dataset.mode = mode;\n    }));\n    const goBtn = el.querySelector('[data-go]');\n    if (goBtn) {\n      goBtn.addEventListener('click', async () => {\n        if (running || lock) return;\n        running = true;\n        goBtn.disabled = true;\n        goBtn.textContent = 'Đang suy diễn…';\n        const rep = el.querySelector('.sim-rep');\n        let ov = null;\n        const t0 = Date.now();\n        if (!U.still(kit) && rep) {\n          const paths = Array.from({ length: 24 }, (_, i) => {\n            const y0 = 55, y1 = 10 + Math.random() * 90, y2 = 10 + Math.random() * 90;\n            return `<path style=\"--d:${(i * 0.06).toFixed(2)}s\" d=\"M0 ${y0} C${120 + Math.random() * 80} ${y0} ${220 + Math.random() * 120} ${y1} ${380 + Math.random() * 60} ${y2} S560 ${y2} 600 ${10 + Math.random() * 90}\"/>`;\n          }).join('');\n          ov = U.frag(`<div class=\"sim-run\" data-mode=\"${U.esc(mode)}\"><svg viewBox=\"0 0 600 110\" preserveAspectRatio=\"none\">${paths}</svg><div class=\"sim-run-t\"><b>0</b><span>/ 4096 đường thế giới</span><em>${mode === 'Cách chết' ? 'Đang truy xuất nút tử vong' : 'Đang hội tụ'}</em></div></div>`);\n          rep.appendChild(ov);\n          U.roll(ov.querySelector('b'), 4096, kit, 1800);\n        }\n        const plan = ta ? ta.value.trim() : '';\n        const res = await U.act('Suy diễn', { \"Chế độ\": mode, \"Dự định\": plan }, { deferRefresh: true });\n        if (!res || !res.ok) {\n          if (ov && ov.isConnected) ov.remove();\n          running = false;\n          const remNow = G['Suy diễn']['Còn lại'] || 0;\n          goBtn.disabled = remNow <= 0;\n          goBtn.textContent = remNow > 0 ? 'Bắt đầu suy diễn' : 'Hôm nay đã hết lượt';\n          U.toast(el, (res && res.why) || 'Suy diễn thất bại, lần này chưa trừ lượt');\n          return;\n        }\n        const waitMs = U.still(kit) ? 0 : Math.max(0, 1200 - (Date.now() - t0));\n        setTimeout(() => {\n          if (!el.isConnected) return;\n          if (ov && ov.isConnected) ov.remove();\n          G['Suy diễn'] = res.stat && res.stat['Bàn tay vàng'] && res.stat['Bàn tay vàng']['Suy diễn']\n            ? res.stat['Bàn tay vàng']['Suy diễn'] : G['Suy diễn'];\n          el.dataset.mode = mode;\n          const curRep = el.querySelector('[data-part=\"rep\"]');\n          const nu = U.frag(reportHtml(G, !U.still(kit)));\n          if (curRep && nu) { curRep.replaceWith(nu); nu.style.setProperty('--i', 0); bindNodes(el, kit); }\n          const hg = el.querySelector('.sim-hg');\n          const remAfter = G['Suy diễn']['Còn lại'] || 0;\n          if (hg) hg.outerHTML = hourglasses(remAfter);\n          const hs = el.querySelector('[data-k=\"n\"]'); if (hs) hs.innerHTML = `${remAfter}<small>/3</small>`;\n          const hr = el.querySelector('[data-k=\"r\"]');\n          const nextRisk = (G['Suy diễn']['Báo cáo'] && normRisk(G['Suy diễn']['Báo cáo']['Rủi ro'])) || 'Trung bình';\n          if (hr && G['Suy diễn']['Báo cáo']) hr.textContent = nextRisk;\n          running = false;\n          goBtn.disabled = remAfter <= 0;\n          goBtn.textContent = remAfter > 0 ? 'Bắt đầu suy diễn' : 'Hôm nay đã hết lượt';\n          const call = (G['Khẩu vị'] && G['Khẩu vị']['Xưng hô']) || 'Ký chủ';\n          U.typeIn(el.querySelector('.jp-say'), mode === 'Cách chết' ? `${call}, đã tìm ra cách tử vong khả dĩ nhất. Rủi ro: ${nextRisk}.` : `Suy diễn hoàn tất. Rủi ro: ${nextRisk}.`, kit);\n          if (mode === 'Cách chết' && !U.still(kit)) { el.classList.add('sim-shock'); setTimeout(() => el.classList.remove('sim-shock'), 700); }\n          U.syncBar();\n        }, waitMs);\n      });\n    }\n    bindNodes(el, kit);\n    setTimeout(() => U.typeIn(el.querySelector('.jp-say'), say(G), kit), 160);\n    return el;\n  }\n\n  function dock(stat, kit) {\n    const G = U.gfOf(stat);\n    if (!G || !G['Suy diễn']) return null;\n    const P = G['Suy diễn'], R = P['Báo cáo'], rem = P['Còn lại'] || 0;\n    const st = R && normState(R['Trạng thái'] || R['状态']);\n    const risk = R && normRisk(R['Rủi ro'] || R['风险']);\n    const hot = st === 'Có hiệu lực' && risk === 'Chí mạng';\n    return U.dockMark('sim', iconPath, `${rem}<small>/3</small>`, hot ? 'hot' : rem ? '' : 'dim',\n      `Mô Phỏng Tương Lai · Hôm nay còn ${rem} lượt${R ? ' · Báo cáo ' + st + ' · Rủi ro ' + risk : ''}`, kit, INFO['Thẻ tab']);\n  }\n\n  const pageCss = `\n#dl-root .jp[data-sys=\"sim\"]{background:radial-gradient(90% 60% at 100% 0%,rgba(95,227,240,.10),transparent 60%),linear-gradient(180deg,#04141c,#020a0f)}\n#dl-root .jp[data-sys=\"sim\"] .sim-bg{position:absolute;inset:0;z-index:-1;pointer-events:none;background:repeating-linear-gradient(0deg,rgba(95,227,240,.035) 0 1px,transparent 1px 3px)}\n#dl-root .jp[data-sys=\"sim\"] .sim-bg::after{content:\"\";position:absolute;left:0;right:0;height:120px;top:-120px;background:linear-gradient(180deg,transparent,rgba(95,227,240,.07),transparent);animation:sxScan 6s linear infinite}\n#dl-root .sim-orb{transform-origin:0 0;animation:simSpin 14s linear infinite}\n@keyframes simSpin{to{transform:rotate(360deg)}}\n#dl-root .sim-sand{animation:simSand 3s ease-in-out infinite}#dl-root .sim-sand2{animation:simSand 3s ease-in-out infinite reverse}\n@keyframes simSand{50%{opacity:.25}}\n#dl-root .sim-row{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap}\n#dl-root .sim-row.end{margin-top:10px}\n#dl-root .sim-hg{display:inline-flex;gap:6px}\n#dl-root .sim-hg i{width:14px;height:21px;color:rgba(95,227,240,.28)}\n#dl-root .sim-hg i.on{color:var(--s1);filter:drop-shadow(0 0 5px var(--s1))}\n#dl-root .sim-hg svg{width:100%;height:100%;fill:none;stroke:currentColor;stroke-width:1.2}\n#dl-root .sim-hg .s{fill:currentColor;stroke:none;opacity:0}#dl-root .sim-hg i.on .s{opacity:1}\n#dl-root .sim-in{position:relative;display:grid;grid-template-columns:auto 1fr;gap:10px;align-items:start;margin-top:12px;padding:10px 12px 18px;border:1px solid var(--ln2);background:rgba(95,227,240,.04)}\n#dl-root .sim-in span{font:700 13px/1.9 var(--serif);letter-spacing:.12em;color:var(--s1)}\n#dl-root .sim-in textarea{width:100%;resize:none;font:14px/1.7 var(--serif);color:#fff;background:none;border:0;outline:0}\n#dl-root .sim-in textarea::placeholder{color:#4b6670}\n#dl-root .sim-in em{position:absolute;right:8px;bottom:4px;font:500 10px/1 var(--mono);font-style:normal;color:var(--tx3)}\n#dl-root .sim-in::after{content:\"\";position:absolute;left:-1px;top:-1px;width:10px;height:10px;border-left:2px solid var(--s1);border-top:2px solid var(--s1)}\n#dl-root .sim-cab:is([data-mode=\"Cách chết\"],[data-mode=\"死法\"]) .sim-in{border-color:rgba(255,77,106,.45);background:rgba(255,77,106,.05)}\n#dl-root .sim-cab:is([data-mode=\"Cách chết\"],[data-mode=\"死法\"]) .sim-in span,#dl-root .sim-cab:is([data-mode=\"Cách chết\"],[data-mode=\"死法\"]) .sim-in::after{color:#FF4D6A;border-color:#FF4D6A}\n#dl-root .sim-cab:is([data-mode=\"Cách chết\"],[data-mode=\"死法\"]) .jp-btn.pri{background:linear-gradient(100deg,#FF8095,#FF4D6A)!important;box-shadow:0 0 18px rgba(255,77,106,.5)}\n#dl-root .sim-tip{font-size:12px;color:var(--tx3)}\n#dl-root .sim-rep{position:relative}\n#dl-root .sim-meta{display:grid;grid-template-columns:auto 1fr auto;gap:10px 14px;align-items:center}\n#dl-root .sim-st{padding:2px 8px;font:700 11px/1.5 var(--mono);letter-spacing:.12em;color:var(--s2);background:var(--s1)}\n#dl-root .sim-rep:is([data-st=\"Đã lệch hướng\"],[data-st=\"已偏离\"]) .sim-st{background:var(--warn)}\n#dl-root .sim-rep:is([data-st=\"Đã hết hạn\"],[data-st=\"已过期\"]) .sim-st{background:#6f7689}\n#dl-root .sim-plan{min-width:0;font:14px/1.5 var(--serif);color:var(--tx);quotes:\"\\\\201c\" \"\\\\201d\";overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n#dl-root .sim-risk{display:inline-flex;align-items:center;gap:3px}\n#dl-root .sim-risk i{width:12px;height:8px;background:rgba(255,255,255,.08);transform:skewX(-20deg)}\n#dl-root .sim-risk i.on{background:var(--c);box-shadow:0 0 6px var(--c)}\n#dl-root .sim-risk b{margin-left:6px;font:800 12.5px/1 var(--serif);letter-spacing:.1em;color:var(--rc)}\n#dl-root .sim-wl{display:block;width:100%;height:auto;margin:12px 0 0;color:var(--s1);overflow:visible}\n#dl-root .sim-wl .mn{fill:none;stroke-width:2.4}\n#dl-root .sim-wl .mn-glow{fill:none;stroke:var(--s1);stroke-width:8;opacity:.12;filter:blur(3px)}\n#dl-root .sim-wl .gh{fill:none;stroke:var(--s1);stroke-width:1;stroke-dasharray:3 4;opacity:.22;animation:simGhost 4.5s ease-in-out infinite;animation-delay:var(--d)}\n#dl-root .sim-wl .gx{fill:var(--s1);opacity:.3;animation:simGhost 4.5s ease-in-out infinite;animation-delay:var(--d)}\n@keyframes simGhost{0%,100%{opacity:.1}45%{opacity:.38}55%{opacity:.08}}\n#dl-root .sim-wl .dot{fill:#fff;filter:drop-shadow(0 0 4px var(--s1))}\n#dl-root .sim-wl text{font:700 10px var(--mono);fill:var(--s1);text-anchor:middle;letter-spacing:.08em}\n#dl-root .sim-wl text.dt{font-weight:500;fill:var(--tx3)}\n#dl-root .sim-n{cursor:pointer;outline:0}\n#dl-root .sim-n .halo{fill:var(--s1);opacity:.1;transition:opacity .3s,r .3s}\n#dl-root .sim-n .core{fill:var(--s2);stroke:var(--s1);stroke-width:1.6;transition:fill .3s}\n#dl-root .sim-n.on .halo,#dl-root .sim-n:focus-visible .halo{opacity:.3}\n#dl-root .sim-n.on .core{fill:var(--s1)}\n#dl-root .sim-end .halo{fill:var(--s1);opacity:.14;animation:simHalo 2.4s ease-in-out infinite}\n#dl-root .sim-end .core{fill:none;stroke:var(--s1);stroke-width:1.6}#dl-root .sim-end .in{fill:var(--s1)}\n@keyframes simHalo{50%{opacity:.32}}\n#dl-root .sim-end.dead .halo{fill:#FF4D6A}\n#dl-root .sim-end.dead .fr{fill:#FF4D6A;stroke:#2a0008;stroke-width:.6;transform-box:fill-box;transform-origin:center}\n#dl-root .sim-end.dead .crack{fill:none;stroke:#fff;stroke-width:1.2}\n#dl-root .sim-end.dead text{fill:#FF4D6A}\n#dl-root .sim-rep.fresh .sim-end.dead .fr{animation:simShatter 1.1s 1.4s cubic-bezier(.2,.7,.2,1) both}\n#dl-root .sim-rep:not(.fresh) .sim-end.dead .fr{transform:translate(var(--fx),var(--fy)) rotate(var(--fr));opacity:.75}\n@keyframes simShatter{0%{transform:none}25%{transform:scale(1.25)}100%{transform:translate(var(--fx),var(--fy)) rotate(var(--fr));opacity:.75}}\n#dl-root .sim-rep.fresh .mn{stroke-dasharray:640;stroke-dashoffset:640;animation:simDraw 1.4s cubic-bezier(.7,0,.2,1) forwards}\n#dl-root .sim-rep.fresh .sim-n,#dl-root .sim-rep.fresh .sim-end{opacity:0;animation:simPop .5s cubic-bezier(.2,.7,.2,1) forwards}\n#dl-root .sim-rep.fresh .sim-n[data-d=\"0\"]{animation-delay:.35s}#dl-root .sim-rep.fresh .sim-n[data-d=\"1\"]{animation-delay:.7s}#dl-root .sim-rep.fresh .sim-n[data-d=\"2\"]{animation-delay:1.05s}#dl-root .sim-rep.fresh .sim-end{animation-delay:1.35s}\n#dl-root .sim-rep.fresh .sim-days li{animation:jpRise .5s cubic-bezier(.2,.7,.2,1) both}\n#dl-root .sim-rep.fresh .sim-days li[data-d=\"1\"]{animation-delay:.35s}#dl-root .sim-rep.fresh .sim-days li[data-d=\"2\"]{animation-delay:.7s}\n#dl-root .sim-rep.fresh .sim-out{animation:jpRise .6s 1.3s cubic-bezier(.2,.7,.2,1) both}\n@keyframes simDraw{to{stroke-dashoffset:0}}\n@keyframes simPop{from{opacity:0}to{opacity:1}}\n#dl-root .sim-days{display:grid;grid-template-columns:repeat(3,1fr);margin:6px 0 0;padding:0;list-style:none;border-top:1px solid var(--ln)}\n#dl-root .sim-days li{position:relative;padding:10px 14px 12px;border-right:1px solid var(--ln);cursor:default;transition:background .3s}\n#dl-root .sim-days li:last-child{border-right:0}\n#dl-root .sim-days li.on{background:color-mix(in srgb,var(--s1) 7%,transparent)}\n#dl-root .sim-days li.on::before{content:\"\";position:absolute;left:0;right:0;top:-1px;height:2px;background:var(--s1);box-shadow:0 0 8px var(--s1)}\n#dl-root .sim-days time{display:block;font:700 10.5px/1.4 var(--mono);letter-spacing:.1em;color:var(--s1)}\n#dl-root .sim-days p{margin-top:4px;font-size:12.5px;line-height:1.7;color:var(--tx2)}\n#dl-root .sim-out{display:grid;grid-template-columns:auto 1fr;gap:12px;align-items:center;margin-top:10px;padding:12px 14px;border:1px solid var(--ln2);background:linear-gradient(90deg,color-mix(in srgb,var(--s1) 12%,transparent),transparent)}\n#dl-root .sim-out span{font:900 12px/1.2 var(--serif);letter-spacing:.16em;color:var(--s1);writing-mode:vertical-rl}\n#dl-root .sim-out p{font:15px/1.7 var(--serif);color:#fff}\n#dl-root .sim-rule{margin-top:8px;font-size:11.5px;color:var(--tx3)}\n#dl-root .sim-rep:is([data-st=\"Đã lệch hướng\"],[data-st=\"已偏离\"],[data-st=\"Đã hết hạn\"],[data-st=\"已过期\"]) .sim-wl{filter:grayscale(1);opacity:.5}\n#dl-root .sim-rep:is([data-st=\"Đã lệch hướng\"],[data-st=\"已偏离\"]) .sim-wl .mn{stroke-dasharray:6 6}\n#dl-root .sim-run{position:absolute;inset:0;z-index:5;display:grid;place-items:center;background:rgba(2,10,15,.9);overflow:hidden}\n#dl-root .sim-run:is([data-mode=\"Cách chết\"],[data-mode=\"死法\"]){background:rgba(12,2,5,.92)}\n#dl-root .sim-run svg{position:absolute;inset:10% 0;width:100%;height:80%}\n#dl-root .sim-run path{fill:none;stroke:var(--s1);stroke-width:1;opacity:.6;stroke-dasharray:900;stroke-dashoffset:900;animation:simDraw .9s var(--d) cubic-bezier(.7,0,.2,1) forwards,simFade 2.3s linear forwards}\n#dl-root .sim-run:is([data-mode=\"Cách chết\"],[data-mode=\"死法\"]) path{stroke:#FF4D6A}\n@keyframes simFade{70%{opacity:.6}100%{opacity:0}}\n#dl-root .sim-run-t{position:relative;text-align:center;font:600 11px/1.6 var(--mono);letter-spacing:.14em;color:var(--tx2)}\n#dl-root .sim-run-t b{display:block;font:800 34px/1 var(--mono);color:var(--s1);text-shadow:0 0 18px var(--sg)}\n#dl-root .sim-run:is([data-mode=\"Cách chết\"],[data-mode=\"死法\"]) .sim-run-t b{color:#FF4D6A;text-shadow:0 0 18px rgba(255,77,106,.6)}\n#dl-root .sim-run-t em{display:block;margin-top:4px;font-style:normal;color:var(--s1);animation:jpPulse 1s steps(2) infinite}\n#dl-root .jp[data-sys=\"sim\"]:is([data-mode=\"Cách chết\"],[data-mode=\"死法\"]){--s1:#FF4D6A;--sg:rgba(255,77,106,.5);--s2:#0c0406;background:radial-gradient(90% 60% at 100% 0%,rgba(255,77,106,.12),transparent 60%),linear-gradient(180deg,#120307,#060103)}\n#dl-root .jp[data-sys=\"sim\"]:is([data-mode=\"Cách chết\"],[data-mode=\"死法\"]) .sim-bg{background:repeating-linear-gradient(0deg,rgba(255,77,106,.05) 0 1px,transparent 1px 3px)}\n#dl-root .jp[data-sys=\"sim\"]:is([data-mode=\"Cách chết\"],[data-mode=\"死法\"]) .sim-bg::after{background:linear-gradient(180deg,transparent,rgba(255,77,106,.1),transparent);animation-duration:2.4s}\n#dl-root .jp[data-sys=\"sim\"]:is([data-mode=\"Cách chết\"],[data-mode=\"死法\"]) .jp-nm b{animation:simGlitch 3.2s steps(1) infinite}\n#dl-root .jp[data-sys=\"sim\"]:is([data-mode=\"Cách chết\"],[data-mode=\"死法\"]) .sim-wl .gh{stroke:#FF4D6A}\n@keyframes simGlitch{0%,92%,100%{text-shadow:0 0 18px var(--sg);transform:none}93%{text-shadow:-3px 0 #5FE3F0,3px 0 #FF4D6A;transform:translateX(2px)}95%{text-shadow:3px 0 #5FE3F0,-2px 0 #FF4D6A;transform:translateX(-2px) skewX(8deg)}97%{text-shadow:none;transform:none}}\n#dl-root .jp.sim-shock{animation:simShock .6s steps(6)}\n@keyframes simShock{0%{clip-path:inset(0)}20%{clip-path:inset(12% 0 60% 0);transform:translateX(-6px)}40%{clip-path:inset(50% 0 20% 0);transform:translateX(5px)}60%{clip-path:inset(0 0 70% 0)}80%{clip-path:inset(0);transform:none}}\n@container jp (max-width:560px){\n#dl-root .sim-meta{grid-template-columns:auto 1fr}#dl-root .sim-risk{grid-column:1/-1}\n#dl-root .sim-plan{white-space:normal}\n#dl-root .sim-wl{display:none}\n#dl-root .sim-days{grid-template-columns:1fr;border-top:0;margin-top:10px;padding-left:18px;position:relative}\n#dl-root .sim-days::before{content:\"\";position:absolute;left:5px;top:6px;bottom:6px;width:2px;background:linear-gradient(180deg,var(--s1),color-mix(in srgb,var(--s1) 30%,transparent));box-shadow:0 0 6px var(--s1)}\n#dl-root .sim-days li{border-right:0;padding:6px 0 12px 8px}\n#dl-root .sim-days li::after{content:\"\";position:absolute;left:-17px;top:11px;width:8px;height:8px;background:var(--s2);border:1.5px solid var(--s1);transform:rotate(45deg)}\n#dl-root .sim-days li.on::before{display:none}\n#dl-root .sim-in{grid-template-columns:1fr}#dl-root .sim-in span{line-height:1}\n}\n#dl-root:is([data-motion=\"reduced\"],[data-motion=\"off\"]) .sim-wl .gh,#dl-root:is([data-motion=\"reduced\"],[data-motion=\"off\"]) .sim-wl .gx,#dl-root:is([data-motion=\"reduced\"],[data-motion=\"off\"]) .sim-bg::after,#dl-root:is([data-motion=\"reduced\"],[data-motion=\"off\"]) .sim-orb,#dl-root:is([data-motion=\"reduced\"],[data-motion=\"off\"]) .sim-sand,#dl-root:is([data-motion=\"reduced\"],[data-motion=\"off\"]) .sim-sand2,#dl-root:is([data-motion=\"reduced\"],[data-motion=\"off\"]) .sim-end .halo,#dl-root:is([data-motion=\"reduced\"],[data-motion=\"off\"]) .jp[data-sys=\"sim\"]:is([data-mode=\"Cách chết\"],[data-mode=\"死法\"]) .jp-nm b{animation:none!important}\n#dl-root[data-motion=\"off\"] .sim-wl .dot{display:none}\n#dl-root[data-motion=\"off\"] .sim-end.dead .fr{transform:translate(var(--fx),var(--fy)) rotate(var(--fr));opacity:.75}\n@media (prefers-reduced-motion:reduce){#dl-root .sim-wl .gh,#dl-root .sim-wl .gx,#dl-root .sim-bg::after,#dl-root .sim-orb,#dl-root .sim-sand,#dl-root .sim-sand2{animation:none!important}#dl-root .sim-wl .dot{display:none}#dl-root .sim-end.dead .fr{transform:translate(var(--fx),var(--fy)) rotate(var(--fr));opacity:.75}}\n`;\n\n  return {\n    css: U.CSS + pageCss,\n    blocks: { 'system': U.systemBlock, 'hệ_thống': U.systemBlock, '\\u7cfb\\u7edf': U.systemBlock },\n    bar: { tab: INFO['Thẻ tab'], iconPath, when: U.mine, page, dock },\n  };\n}\n\n\nreturn DLGF_PAGE_1(GF, INFO, BRIDGE, DLGF_SHARED(GF, INFO, BRIDGE));";
/* Đấu La Bàn Tay Vàng · Cầu nối vòng đời kịch bản Tavern Helper
 * Mỗi kịch bản Bàn tay vàng chạy độc lập, nhưng chỉ kích hoạt thao tác & hiển thị
 * khi chat hiện tại đang chọn đúng Bàn tay vàng của mình.
 */
const NAME = `Đấu La Bàn Tay Vàng · ${GF}`;
const W = (() => {
  try {
    if (window.parent && window.parent !== window && window.parent.document) return window.parent;
  } catch (_) { /* khác tên miền */ }
  return window;
})();
const D = W.document;
const GLOBAL = '__DL_GF_' + GF + '__';
const EVENTS = {
  CHAT_CHANGED: 'chat_id_changed', MESSAGE_RECEIVED: 'message_received', MESSAGE_SENT: 'message_sent', MESSAGE_SWIPED: 'message_swiped',
  MESSAGE_EDITED: 'message_edited', MESSAGE_UPDATED: 'message_updated', MESSAGE_DELETED: 'message_deleted',
  GENERATION_STARTED: 'generation_started', GENERATION_ENDED: 'generation_ended', GENERATION_STOPPED: 'generation_stopped',
};
const OPENING_KEYS = ['Mở đầu Đấu La', '斗罗开局'];

const stops = [];
function listen(name, fn) {
  if (!name) return;
  try {
    const r = eventOn(name, fn);
    stops.push(typeof r === 'function' ? r : r && typeof r.stop === 'function' ? () => r.stop() : () => {});
  } catch (e) { console.warn(`[${NAME}] Lắng nghe sự kiện ${name} thất bại`, e); }
}
const on = (key, fn) => listen((window.tavern_events || W.tavern_events || {})[key] || EVENTS[key], fn);

// ───────── Đăng ký cấu trúc biến ─────────
const gfSchema = GF_DEF.schema(z, gfKit(z), typeof GF_TONES !== 'undefined' ? GF_TONES : null);
let liveVars = null;
const rootSchema = gfRootSchema(z, GF, gfSchema, () => (liveVars && liveVars.stat_data) || null);
function registerSchema() {
  try {
    const reg = W.__DL_EXT_SCHEMAS__ || (W.__DL_EXT_SCHEMAS__ = { core: {}, gf: {} });
    if (reg && reg.gf) reg.gf[GF] = gfSchema;
  } catch (_) { /* ignore */ }
  try { window.registerVariableSchema = undefined; } catch (_) {
    try { Object.defineProperty(window, 'registerVariableSchema', { value: undefined, configurable: true, writable: true }); } catch (__) { /* chỉ ảnh hưởng trình quản lý biến */ }
  }
  listen('mag_variable_initialized', (vars) => { liveVars = vars; });
  listen('mag_command_parsed_for_zod', (vars) => { liveVars = vars; });
  registerMvuSchema(rootSchema);
  listen('mag_variable_initialized', () => { liveVars = null; });
  listen('mag_command_parsed_for_zod', () => { liveVars = null; });
}

function guard(vars, before) {
  const after = vars && vars.stat_data;
  if (!after || typeof after !== 'object') return;
  const beforeStat = before && before.stat_data;
  const r = guardGf(GF, gfSchema, after, beforeStat);
  if (r) {
    after['Bàn tay vàng'] = r.value;
    if (r.note) console.warn(`[${NAME}] ${r.note}`);
  }
  const curG = after['Bàn tay vàng'];
  if (curG && normGfId(curG['Loại hình']) === GF) {
    curG['Loại hình'] = GF;
    const keep = JSON.parse(JSON.stringify(curG));
    try {
      gfOnUpdatedCommon(GF, after, beforeStat);
      if (typeof GF_DEF.onUpdated === 'function') GF_DEF.onUpdated(after, beforeStat);
      const r2 = gfSchema.safeParse(after['Bàn tay vàng']);
      after['Bàn tay vàng'] = r2.success ? r2.data : keep;
    } catch (e) {
      after['Bàn tay vàng'] = keep;
      console.error(`[${NAME}] Lỗi khi xử lý cập nhật Bàn tay vàng, giữ nguyên biến cũ`, e);
    }
  }
}

// ───────── Đọc / ghi biến ở tầng AI mới nhất ─────────
const ctx = () => { try { return W.SillyTavern && W.SillyTavern.getContext ? W.SillyTavern.getContext() : null; } catch (_) { return null; } };
const mvu = () => window.Mvu || W.Mvu || null;
function openingRecord() {
  try {
    const v = getVariables({ type: 'chat' });
    if (!v || typeof v !== 'object') return null;
    for (const k of OPENING_KEYS) {
      if (v[k] && typeof v[k] === 'object') return v[k];
    }
    return null;
  } catch (_) { return null; }
}
function latestAiFloor() {
  const c = ctx(), list = c && Array.isArray(c.chat) ? c.chat : [];
  for (let i = list.length - 1; i >= 0; i -= 1) {
    const m = list[i];
    if (!m || m.is_user || m.is_system) continue;
    try {
      const M = mvu();
      const v = M && typeof M.getMvuData === 'function'
        ? M.getMvuData({ type: 'message', message_id: i })
        : getVariables({ type: 'message', message_id: i });
      if (v && v.stat_data && typeof v.stat_data === 'object' && Object.keys(v.stat_data).length) {
        return { floor: i, data: v, stat: v.stat_data };
      }
    } catch (_) { /* tầng này chưa có biến */ }
  }
  return null;
}
function latestStat() {
  const hit = latestAiFloor();
  return hit ? hit.stat : null;
}
const active = () => chatGf(openingRecord(), latestStat()) === GF;

function disabledReason(kit) {
  if (kit && kit.floor != null) return 'Đang xem ảnh chụp lịch sử, hãy quay về tầng mới nhất rồi thao tác';
  try {
    if (W.DLStatusBar && W.DLStatusBar.state && W.DLStatusBar.state.floor != null) return 'Đang xem ảnh chụp lịch sử, hãy quay về tầng mới nhất rồi thao tác';
  } catch (_) { /* chưa có thanh trạng thái */ }
  if (D && D.body && D.body.dataset && D.body.dataset.generating === 'true') return 'AI đang tạo nội dung, đợi lượt này viết xong rồi thao tác';
  if (D && D.documentElement && D.documentElement.hasAttribute('data-dlc-ended')) return 'Ván này đã kết thúc, không thể thao tác thêm';
  return '';
}

async function writeFloor(floor, data) {
  const M = mvu();
  if (M && typeof M.replaceMvuData === 'function') {
    await M.replaceMvuData(data, { type: 'message', message_id: floor });
    return;
  }
  if (typeof replaceVariables === 'function') {
    await replaceVariables(data, { type: 'message', message_id: floor });
    return;
  }
  throw new Error('Không tìm thấy Mvu.replaceMvuData hoặc replaceVariables');
}

function syncBar() {
  try { if (W.__DL_BAR__ && typeof W.__DL_BAR__.refresh === 'function') W.__DL_BAR__.refresh(0); } catch (_) { /* thanh trạng thái chưa gắn */ }
}

/** Cầu tạo nội dung ngầm: ưu tiên cấu hình API của Tiểu Điện Thoại Đấu La, không có thì lùi về generateRaw của Tavern */
async function backgroundGenerate(messages, opts = {}) {
  try {
    const ph = W.__DL_PHONE__;
    if (ph && typeof ph.generate === 'function') {
      return await ph.generate(messages, opts);
    }
  } catch (e) {
    if (e && e.fromPhoneApi) throw e;
  }
  if (typeof generateRaw === 'function') {
    const out = await generateRaw({
      ordered_prompts: messages,
      should_stream: false,
      ...(opts.max_tokens ? { max_tokens: opts.max_tokens } : {}),
    });
    return { text: String(out || ''), via: 'tavern' };
  }
  throw new Error('Môi trường hiện tại không có giao diện tạo ngầm khả dụng (chưa bật Tiểu Điện Thoại Đấu La và không thấy generateRaw)');
}

let writing = false;
async function act(action, payload, opts = {}) {
  if (destroyed) return { ok: false, why: 'Kịch bản Bàn tay vàng đã gỡ' };
  if (!active()) return { ok: false, why: 'Đoạn chat hiện tại chưa bật Bàn tay vàng này' };
  const why = disabledReason();
  if (why) return { ok: false, why };
  if (writing) return { ok: false, why: 'Thao tác trước đang ghi dữ liệu, vui lòng đợi một chút' };
  const hit = latestAiFloor();
  const curG = hit && hit.stat && hit.stat['Bàn tay vàng'];
  if (!curG || normGfId(curG['Loại hình']) !== GF) {
    return { ok: false, why: 'Không tìm thấy biến Bàn tay vàng hiện tại ở tầng AI mới nhất' };
  }
  writing = true;
  try {
    const next = JSON.parse(JSON.stringify(hit.data));
    const stat = next.stat_data;
    if (stat['Bàn tay vàng']) stat['Bàn tay vàng']['Loại hình'] = GF;
    let res;
    if (action === 'Đổi khẩu vị' || action === '改口吻') {
      res = gfApplyTone(stat['Bàn tay vàng'], GF, payload, W);
    } else if (action === 'Bỏ qua chờ nhập sổ' || action === '舍弃待入账') {
      res = gfDiscardPending(stat['Bàn tay vàng'], payload || {});
    } else if (action === 'Xóa nhiệm vụ' || action === '删除任务') {
      res = gfDeleteTask(stat['Bàn tay vàng'], payload || {});
    } else if (typeof GF_DEF.act === 'function') {
      res = await GF_DEF.act(action, payload || {}, stat, {
        generate: backgroundGenerate,
        chat: () => { const c = ctx(); return c && Array.isArray(c.chat) ? c.chat : []; },
        record: openingRecord,
        W, D,
      });
    } else {
      res = { ok: false, why: `Thao tác không được hỗ trợ: ${action}` };
    }
    if (!res || !res.ok) return res || { ok: false, why: 'Thao tác không có hiệu lực' };
    const parsed = gfSchema.safeParse(stat['Bàn tay vàng']);
    if (!parsed.success) return { ok: false, why: 'Dữ liệu sau thao tác không vượt qua kiểm định cấu trúc' };
    stat['Bàn tay vàng'] = parsed.data;
    await writeFloor(hit.floor, next);
    if (typeof GF_DEF.afterAct === 'function') {
      try { GF_DEF.afterAct(action, res, stat, { W, D, floor: hit.floor }); } catch (e) { console.warn(`[${NAME}] Lỗi đồng bộ sau khi ghi`, e); }
    }
    if (!opts.deferRefresh) syncBar();
    return { ...res, ok: true, stat, floor: hit.floor };
  } catch (e) {
    console.error(`[${NAME}] Thao tác ${action} thất bại`, e);
    return { ok: false, why: `Thao tác thất bại: ${(e && e.message) || e}` };
  } finally {
    writing = false;
  }
}

// ───────── Trang chính: thẻ khối chính văn & tab thanh trạng thái ─────────
let mounted = null;
function registry(key) {
  const m = W[key];
  if (m && typeof m.get === 'function' && typeof m.set === 'function') return m;
  return (W[key] = new W.Map());
}
const changed = () => { try { W.dispatchEvent(new W.Event('dl-ext-changed')); } catch (_) { /* trang chính đã đóng */ } };

function makeBridge() {
  return {
    act,
    syncBar,
    disabled: disabledReason,
    tones: typeof GF_TONES !== 'undefined' ? GF_TONES : null,
    data: typeof GF_DEF.pageData === 'function' ? GF_DEF.pageData() : null,
    extra: typeof GF_DEF.bridge === 'function' ? GF_DEF.bridge({ W, D, latestStat, syncBar }) : null,
    openPhone(app, opts) {
      try {
        if (W.__DL_PHONE__ && typeof W.__DL_PHONE__.openApp === 'function') { W.__DL_PHONE__.openApp(app, opts); return true; }
        if (W.DLPhone && typeof W.DLPhone.open === 'function') { W.DLPhone.open(); return true; }
      } catch (e) { console.warn(`[${NAME}] Mở Tiểu Điện Thoại thất bại`, e); }
      return false;
    },
    hasPhoneApi() { return !!(W.__DL_PHONE__ && typeof W.__DL_PHONE__.generate === 'function'); },
  };
}

function mount() {
  const info = GF_INFO[GF];
  const spec = new W.Function('GF', 'INFO', 'BRIDGE', GF_PAGE)(GF, info, makeBridge()) || {};
  const style = D.createElement('style');
  style.id = 'dl-gf-style-' + (info && info.key ? info.key : GF);
  style.textContent = spec.css || '';
  const old = D.getElementById(style.id);
  if (old) old.remove();
  D.head.appendChild(style);
  const blocks = registry('__DL_PROSE_BLOCKS__'), bar = registry('__DL_BAR_EXT__');
  const tags = [];
  for (const [tag, r] of Object.entries(spec.blocks || {})) { blocks.set(tag, r); tags.push([tag, r]); }
  if (spec.bar) bar.set('gf:' + GF, spec.bar);
  mounted = { spec, tags, style };
  changed();
}

function apply(stat, spec) {
  const sp = spec || (mounted && mounted.spec);
  if (sp && typeof sp.apply === 'function') {
    try { sp.apply(stat, D); } catch (e) { console.error(`[${NAME}] Không cập nhật được trạng thái trang`, e); }
  }
  if (typeof GF_DEF.onSync === 'function') {
    try { GF_DEF.onSync(stat, { mounted: !!mounted, W, D }); } catch (e) { console.warn(`[${NAME}] Lỗi hook đồng bộ`, e); }
  }
}

function unmount() {
  if (!mounted) return;
  const { spec, tags, style } = mounted;
  mounted = null;
  apply(null, spec);
  try {
    const blocks = W.__DL_PROSE_BLOCKS__, bar = W.__DL_BAR_EXT__;
    for (const [tag, r] of tags) if (blocks && blocks.get(tag) === r) blocks.delete(tag);
    if (bar && bar.get('gf:' + GF) === spec.bar) bar.delete('gf:' + GF);
    style.remove();
  } catch (_) { /* trang chính đã đóng */ }
  changed();
}

let timer = 0;
function refresh() {
  W.clearTimeout(timer);
  timer = W.setTimeout(() => {
    if (destroyed) return;
    const want = active();
    if (want && !mounted) mount();
    else if (!want && mounted) unmount();
    const stat = mounted ? latestStat() : null;
    apply(stat);
  }, 120);
}

// ───────── Khởi động & thu dọn ─────────
let destroyed = false;
function destroy() {
  if (destroyed) return;
  destroyed = true;
  W.clearTimeout(timer);
  for (const s of stops.splice(0)) { try { s(); } catch (_) { /* đã hủy */ } }
  if (typeof GF_DEF.onDestroy === 'function') {
    try { GF_DEF.onDestroy({ W, D }); } catch (_) { /* đã dọn */ }
  }
  unmount();
  try {
    if (W.__DL_EXT_SCHEMAS__ && W.__DL_EXT_SCHEMAS__.gf && W.__DL_EXT_SCHEMAS__.gf[GF] === gfSchema) delete W.__DL_EXT_SCHEMAS__.gf[GF];
  } catch (_) { /* ignore */ }
  try {
    if (W[GLOBAL] && W[GLOBAL].destroy === destroy) delete W[GLOBAL];
    if (GF === 'Nhóm Chat Xuyên Thời Đại') {
      if (W.__DL_GF_NHOM_CHAT__ && W.__DL_GF_NHOM_CHAT__.destroy === destroy) delete W.__DL_GF_NHOM_CHAT__;
      if (W['__DL_GF_跨时代聊天群__'] && W['__DL_GF_跨时代聊天群__'].destroy === destroy) delete W['__DL_GF_跨时代聊天群__'];
    }
  } catch (_) { /* trang chính đã đóng */ }
}
function start() {
  try { if (W[GLOBAL] && typeof W[GLOBAL].destroy === 'function') W[GLOBAL].destroy(); } catch (_) { /* thể hiện cũ đã hết hiệu lực */ }
  const apiObj = {
    destroy, refresh, act,
    status: () => ({ 'Bàn tay vàng': GF, 'Chat hiện tại': chatGf(openingRecord(), latestStat()), 'Đang hiển thị': !!mounted }),
  };
  W[GLOBAL] = apiObj;
  if (GF === 'Nhóm Chat Xuyên Thời Đại') {
    try { if (W.__DL_GF_NHOM_CHAT__ && W.__DL_GF_NHOM_CHAT__ !== apiObj && typeof W.__DL_GF_NHOM_CHAT__.destroy === 'function') W.__DL_GF_NHOM_CHAT__.destroy(); } catch (_) { /* ignore */ }
    W.__DL_GF_NHOM_CHAT__ = apiObj;
    W['__DL_GF_跨时代聊天群__'] = apiObj;
  }
  registerSchema();
  for (const k of Object.keys(EVENTS)) on(k, () => {
    refresh();
    if ((k === 'GENERATION_STARTED' || k === 'GENERATION_STOPPED') && mounted) {
      W.setTimeout(() => {
        try {
          const sb = W.DLStatusBar;
          const tab = GF_INFO[GF] && GF_INFO[GF]['Thẻ tab'];
          if (sb && sb.state && sb.state.open && sb.state.page === tab) sb.render();
        } catch (_) { /* chưa có thanh trạng thái */ }
      }, 60);
    }
  });
  Promise.resolve(typeof waitGlobalInitialized === 'function' ? waitGlobalInitialized('Mvu') : null).then(() => {
    const M = window.Mvu || W.Mvu;
    if (destroyed || !M || !M.events) return;
    listen(M.events.VARIABLE_UPDATE_ENDED, (vars, before) => { guard(vars, before); refresh(); });
  }, () => {});
  const onGfChatEvt = () => {
    if (destroyed || !mounted) return;
    const stat = latestStat();
    apply(stat);
    syncBar();
  };
  if (GF === 'Nhóm Chat Xuyên Thời Đại') {
    try { W.addEventListener('dl-gfchat-changed', onGfChatEvt); stops.push(() => W.removeEventListener('dl-gfchat-changed', onGfChatEvt)); } catch (_) { /* ignore */ }
  }
  if (typeof GF_DEF.beforeGeneration === 'function') {
    const evGen = ((typeof window !== 'undefined' && window.tavern_events) || W.tavern_events || {}).GENERATION_AFTER_COMMANDS || 'GENERATION_AFTER_COMMANDS';
    listen(evGen, async (type, _opts, dryRun) => {
      if (destroyed || dryRun || type === 'quiet' || type === 'impersonate' || type === 'regenerate' || type === 'swipe' || !active() || writing) return;
      await GF_DEF.beforeGeneration({
        W, D,
        async settleBeforeSend(mutator) {
          if (writing) return;
          const hit = latestAiFloor();
          if (!hit || !hit.stat || !hit.stat['Bàn tay vàng'] || normGfId(hit.stat['Bàn tay vàng']['Loại hình']) !== GF) return;
          writing = true;
          try {
            const next = JSON.parse(JSON.stringify(hit.data));
            const changedItems = mutator(next.stat_data);
            if (Array.isArray(changedItems) && changedItems.length) {
              const parsed = gfSchema.safeParse(next.stat_data['Bàn tay vàng']);
              if (parsed.success) next.stat_data['Bàn tay vàng'] = parsed.data;
              await writeFloor(hit.floor, next);
              syncBar();
            }
          } catch (e) { console.warn(`[${NAME}] Tiền xử lý nhập sổ trước khi gửi thất bại`, e); }
          finally { writing = false; }
        },
      });
    });
  }
  if (typeof GF_DEF.onWorldbookUpdated === 'function') {
    const evWb = ((typeof window !== 'undefined' && window.tavern_events) || W.tavern_events || {}).WORLDINFO_UPDATED || 'worldinfo_updated';
    listen(evWb, () => { if (!destroyed) GF_DEF.onWorldbookUpdated(); });
  }
  refresh();
}
$(() => {
  try {
    start();
    window.addEventListener('pagehide', destroy, { once: true });
  } catch (e) { console.error(`[${NAME}] Khởi chạy thất bại`, e); }
});
// DL-VN-REMOTE-END
