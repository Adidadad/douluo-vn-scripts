// DL-VN-REMOTE core-chu-than.js 2.2.11
// Đấu La Cốt Lõi · Chư Thần Vây Xem

import { registerMvuSchema } from "https://testingcf.jsdelivr.net/gh/StageDog/tavern_resource/dist/util/mvu_zod.js";

const CORE = "Chư Thần Vây Xem";

const CORES = Object.freeze([
  'Vạn Niên Hắc Mạc',
  'Toàn Viên Gia Hào',
  'Thần Giới Ô Nhiễm',
  'Tố Giảm Cầu Không',
  'Chư Thần Vây Xem',
  'Y Quan Tu La',
  'Chư Thiên Liệp Trường',
  'Tiền Trần Hồi Hưởng',
]);
const NO_CORE = 'Không có cốt lõi';
const CORE_CN_ALIAS = Object.freeze({
  '万年黑幕': 'Vạn Niên Hắc Mạc',
  '全员嘉豪': 'Toàn Viên Gia Hào',
  '神界污染': 'Thần Giới Ô Nhiễm',
  '做减求空': 'Tố Giảm Cầu Không',
  '诸神围观': 'Chư Thần Vây Xem',
  '衣冠修罗': 'Y Quan Tu La',
  '诸天猎场': 'Chư Thiên Liệp Trường',
  '前尘回响': 'Tiền Trần Hồi Hưởng',
  '无核心': NO_CORE,
});
const CORE_ID_RE = /^[^·/\r\n]{1,36}$/u;
const CORE_INFO = Object.freeze({
  'Vạn Niên Hắc Mạc': Object.freeze({ "Tên đầy đủ": 'Vạn Niên Hắc Mạc · Ngụy Thần Đường Vương', "Tiêu đề": 'Ngụy Thần Đường Vương', "Dẫn nhập": 'Đấu La mà ngươi biết, là phiên bản do kẻ thắng cuộc viết nên.' }),
  'Toàn Viên Gia Hào': Object.freeze({ "Tên đầy đủ": 'Toàn Viên Gia Hào · Thể Diện Trên Hết', "Tiêu đề": 'Thể Diện Trên Hết', "Dẫn nhập": 'Trên mảnh đại lục này, mỗi người đều sống dưới ánh đèn sân khấu.' }),
  'Thần Giới Ô Nhiễm': Object.freeze({ "Tên đầy đủ": 'Thần Giới Ô Nhiễm · Lừa Bịp Phi Thăng', "Tiêu đề": 'Lừa Bịp Phi Thăng', "Dẫn nhập": 'Khoảnh khắc thành thần, bọn họ mới nhìn rõ mình đã bước vào đâu.' }),
  'Tố Giảm Cầu Không': Object.freeze({ "Tên đầy đủ": 'Tố Giảm Cầu Không · Trảm Ngã Kiến Chân', "Tiêu đề": 'Trảm Ngã Kiến Chân', "Dẫn nhập": 'Người đời tu hành đều làm phép cộng, chỉ có ngươi từng nhát chém bỏ chính mình.' }),
  'Chư Thần Vây Xem': Object.freeze({ "Tên đầy đủ": 'Chư Thần Vây Xem · Thần Tọa Tặng Thưởng', "Tiêu đề": 'Thần Tọa Tặng Thưởng', "Dẫn nhập": 'Trên tầng mây ngồi kín những thần minh nhàn rỗi, bi hoan của ngươi là trò tiêu khiển của các Ngài.' }),
  'Y Quan Tu La': Object.freeze({ "Tên đầy đủ": 'Y Quan Tu La · Giai Vi Lợi Vãng', "Tiêu đề": 'Giai Vi Lợi Vãng', "Dẫn nhập": 'Tình nghĩa là vẻ thể diện khi tiền cược chưa đủ, chí thân là hồn hoàn còn chưa nuôi chín.' }),
  'Chư Thiên Liệp Trường': Object.freeze({ "Tên đầy đủ": 'Chư Thiên Liệp Trường · Mê Cục Đoạt Xá', "Tiêu đề": 'Mê Cục Đoạt Xá', "Dẫn nhập": 'Bên dưới lớp da quen thuộc đã đổi mất lõi hồn, mỗi kẻ đều đang mang phương thế giới này đi đổi tiền thưởng.' }),
  'Tiền Trần Hồi Hưởng': Object.freeze({ "Tên đầy đủ": 'Tiền Trần Hồi Hưởng · Duy Quân Vong Xuyên', "Tiêu đề": 'Duy Quân Vong Xuyên', "Dẫn nhập": 'Người xưa mang mộng quay về thời khắc khai cuộc, chỉ riêng ngươi uống cạn nước Vong Xuyên mà chẳng hay tiền trần.' }),
});
const CORE_ENTRY = /^(?:\[mvu_update\]\s*)?(?:Cốt lõi tự sự|叙事核心)\s*·\s*([^·/\r\n]{1,36}?)\s*·\s*\S[^\r\n]*$/u;

function normCoreId(c) {
  if (typeof c !== 'string') return '';
  const t = c.trim();
  return CORE_CN_ALIAS[t] || t;
}
function coreHostWin(win) {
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
const isValidCoreId = (c) => {
  const n = normCoreId(c);
  return !!n && CORE_ID_RE.test(n) && n !== NO_CORE && n !== 'Không có Bàn tay vàng' && n !== '无金手指';
};
function extCoreMap(win) {
  const W = coreHostWin(win);
  const m = W && W.__DL_EXT__ && W.__DL_EXT__.cores;
  return m && typeof m.get === 'function' ? m : null;
}
function extCoreOf(c, win) {
  const id = normCoreId(c);
  if (!isValidCoreId(id) || CORES.includes(id)) return null;
  const m = extCoreMap(win);
  const rec = m ? m.get(id) : null;
  if (!rec || rec.destroyed) return null;
  return rec.def || rec;
}
const isCore = (c, win) => CORES.includes(normCoreId(c)) || !!extCoreOf(c, win);
function allCores(win) {
  const m = extCoreMap(win);
  if (!m) return CORES.slice();
  const extra = [];
  for (const [k, rec] of m.entries()) {
    if (rec && !rec.destroyed && isValidCoreId(k) && !CORES.includes(k)) extra.push(k);
  }
  return CORES.concat(extra);
}
function coreInfoOf(c, win) {
  const id = normCoreId(c);
  if (CORE_INFO[id]) return CORE_INFO[id];
  return extCoreOf(id, win);
}
function coreRequiredEntries(c) {
  const id = normCoreId(c);
  if (!isValidCoreId(id)) return [];
  return [`Cốt lõi tự sự·${id}·Thiết lập`, `Cốt lõi tự sự·${id}·Thẩm tra`, `[mvu_update]Cốt lõi tự sự·${id}·Quy tắc cập nhật biến số`];
}
function coreOfEntry(name) {
  const m = CORE_ENTRY.exec(String(name || '').trim());
  const id = m && normCoreId(m[1]);
  return id && id !== NO_CORE && id !== 'Không có Bàn tay vàng' && id !== '无金手指' ? id : null;
}
function chatCore(record, stat) {
  const r = record && typeof record === 'object' ? record : null;
  const drafts = [r && r['Bản nháp'], r && r['草稿'], r && r.draft].filter((x) => x && typeof x === 'object');
  const rawCands = [
    r && r['Cốt lõi tự sự'], r && r['叙事核心'],
    ...drafts.flatMap((d) => [d['Cốt lõi tự sự'], d['叙事核心']]),
  ];
  for (const raw of rawCands) {
    const c = normCoreId(raw);
    if (c === NO_CORE) return null;
    if (isValidCoreId(c)) return c;
  }
  const s = stat && typeof stat === 'object' && (stat['Cốt lõi tự sự'] || stat['叙事核心']);
  const sid = s && normCoreId(s['Cốt lõi'] || s['核心']);
  return isValidCoreId(sid) ? sid : null;
}
function corePlan(entries, core) {
  const want = core ? normCoreId(core) : null;
  const changes = [];
  let openCount = 0;
  for (const e of entries || []) {
    const c = coreOfEntry(e && e.name);
    if (!c) continue;
    const on = c === want;
    if (on) openCount += 1;
    if (Boolean(e.enabled) !== on) changes.push({ uid: e.uid, name: e.name, enabled: on });
  }
  return { "Thay đổi": changes, "Đang bật": openCount };
}

const CANON_ROSTER = {
  "Phần": {
    "Đấu 1": [
      {
        "Tên": "Đường Tam",
        "Bậc": "S",
        "Tộc": "Nhân loại",
        "Biệt danh": [
          "Tam ca",
          "Tiểu Tam",
          "Đường Ngân"
        ]
      },
      {
        "Tên": "Tiểu Vũ",
        "Bậc": "S",
        "Tộc": "Hồn thú",
        "Biệt danh": [
          "Linh hồn Tiểu Vũ"
        ]
      },
      {
        "Tên": "Ngọc Tiểu Cương",
        "Bậc": "S",
        "Tộc": "Nhân loại",
        "Biệt danh": [
          "Đại Sư",
          "Tiểu Cương"
        ]
      },
      {
        "Tên": "Ninh Vinh Vinh",
        "Bậc": "A",
        "Tộc": "Nhân loại",
        "Biệt danh": [
          "Vinh Vinh"
        ]
      },
      {
        "Tên": "Mã Hồng Tuấn",
        "Bậc": "A",
        "Tộc": "Nhân loại",
        "Biệt danh": [
          "Béo",
          "Hồng Tuấn"
        ]
      },
      {
        "Tên": "Áo Tư Tạp",
        "Bậc": "A",
        "Tộc": "Nhân loại",
        "Biệt danh": [
          "Tiểu Áo"
        ]
      },
      {
        "Tên": "Đới Mộc Bạch",
        "Bậc": "A",
        "Tộc": "Nhân loại",
        "Biệt danh": [
          "Mộc Bạch"
        ]
      },
      {
        "Tên": "Chu Trúc Thanh",
        "Bậc": "A",
        "Tộc": "Nhân loại",
        "Biệt danh": [
          "Trúc Thanh"
        ]
      },
      {
        "Tên": "Phất Lan Đức",
        "Bậc": "A",
        "Tộc": "Nhân loại",
        "Biệt danh": [
          "Viện trưởng"
        ]
      },
      {
        "Tên": "Đường Hạo",
        "Bậc": "A",
        "Tộc": "Nhân loại",
        "Biệt danh": [
          "Hạo Thiên Đấu La"
        ]
      },
      {
        "Tên": "Liễu Nhị Long",
        "Bậc": "A",
        "Tộc": "Nhân loại",
        "Biệt danh": [
          "Nhị Long"
        ]
      },
      {
        "Tên": "Bỉ Bỉ Đông",
        "Bậc": "A",
        "Tộc": "Nhân loại",
        "Biệt danh": [
          "Giáo hoàng"
        ]
      },
      {
        "Tên": "Thiên Nhận Tuyết",
        "Bậc": "A",
        "Tộc": "Nhân loại",
        "Biệt danh": [
          "Tuyết Thanh Hà"
        ]
      },
      {
        "Tên": "Độc Cô Bác",
        "Bậc": "A",
        "Tộc": "Nhân loại",
        "Biệt danh": [
          "Độc Đấu La"
        ]
      },
      {
        "Tên": "Ninh Phong Trí",
        "Bậc": "A",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Bạch Trầm Hương",
        "Bậc": "A",
        "Tộc": "Nhân loại",
        "Biệt danh": [
          "Trầm Hương"
        ]
      },
      {
        "Tên": "Thiên Đạo Lưu",
        "Bậc": "A",
        "Tộc": "Nhân loại",
        "Biệt danh": [
          "Đại Cúng Phụng"
        ]
      },
      {
        "Tên": "Hồ Liệt Na",
        "Bậc": "A",
        "Tộc": "Nhân loại",
        "Biệt danh": [
          "Na Na"
        ]
      },
      {
        "Tên": "A Ngân",
        "Bậc": "A",
        "Tộc": "Hồn thú",
        "Biệt danh": [
          "Lam Ngân Hoàng"
        ]
      },
      {
        "Tên": "Triệu Vô Cực",
        "Bậc": "B",
        "Tộc": "Nhân loại",
        "Biệt danh": [
          "Bất Động Minh Vương"
        ]
      },
      {
        "Tên": "Ba Tái Tây",
        "Bậc": "B",
        "Tộc": "Nhân loại",
        "Biệt danh": [
          "Hải Thần Đấu La"
        ]
      },
      {
        "Tên": "Đường Thần",
        "Bậc": "B",
        "Tộc": "Nhân loại",
        "Biệt danh": [
          "Sát Lục Chi Vương"
        ]
      },
      {
        "Tên": "Trần Tâm",
        "Bậc": "B",
        "Tộc": "Nhân loại",
        "Biệt danh": [
          "Kiếm Đấu La",
          "Kiếm Trần Tâm"
        ]
      },
      {
        "Tên": "Cổ Dung",
        "Bậc": "B",
        "Tộc": "Nhân loại",
        "Biệt danh": [
          "Cốt Đấu La",
          "Cốt gia gia"
        ]
      },
      {
        "Tên": "Thái Tản",
        "Bậc": "B",
        "Tộc": "Nhân loại",
        "Biệt danh": [
          "Đại Lực Thần"
        ]
      },
      {
        "Tên": "Tuyết Băng",
        "Bậc": "B",
        "Tộc": "Nhân loại",
        "Biệt danh": [
          "Tứ hoàng tử"
        ]
      },
      {
        "Tên": "Dương Vô Địch",
        "Bậc": "B",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Đường Khiếu",
        "Bậc": "B",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Thái Long",
        "Bậc": "B",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Tiểu Bạch",
        "Bậc": "B",
        "Tộc": "Hồn thú"
      },
      {
        "Tên": "Bạch Hạc",
        "Bậc": "B",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Hỏa Vũ",
        "Bậc": "B",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Phong Tiếu Thiên",
        "Bậc": "B",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Ngưu Cao",
        "Bậc": "B",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Cát Tường",
        "Bậc": "B",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Nhị Minh",
        "Bậc": "B",
        "Tộc": "Hồn thú",
        "Biệt danh": [
          "Thái Tản Cự Viên"
        ]
      },
      {
        "Tên": "Đại Minh",
        "Bậc": "B",
        "Tộc": "Hồn thú",
        "Biệt danh": [
          "Thiên Thanh Ngưu Mãng"
        ]
      },
      {
        "Tên": "Lâu Cao",
        "Bậc": "B",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Tuyết Dạ Đại Đế",
        "Bậc": "B",
        "Tộc": "Nhân loại",
        "Biệt danh": [
          "Tuyết Dạ"
        ]
      },
      {
        "Tên": "Hỏa Vô Song",
        "Bậc": "B",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Tà Nguyệt",
        "Bậc": "B",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Diễm",
        "Bậc": "B",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Qua Long",
        "Bậc": "B",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Kim Ngạc",
        "Bậc": "B",
        "Tộc": "Nhân loại",
        "Biệt danh": [
          "Kim Ngạc Đấu La"
        ]
      },
      {
        "Tên": "Nguyệt Quan",
        "Bậc": "B",
        "Tộc": "Nhân loại",
        "Biệt danh": [
          "Cúc Đấu La"
        ]
      },
      {
        "Tên": "Quỷ Mị",
        "Bậc": "B",
        "Tộc": "Nhân loại",
        "Biệt danh": [
          "Quỷ Đấu La"
        ]
      },
      {
        "Tên": "Thiên Tầm Tật",
        "Bậc": "B",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Thâm Hải Ma Kình Vương",
        "Bậc": "B",
        "Tộc": "Hồn thú"
      },
      {
        "Tên": "Hải Thần",
        "Bậc": "B",
        "Tộc": "Thần chỉ",
        "Biệt danh": [
          "Ba Tái Đông"
        ]
      },
      {
        "Tên": "Tu La Thần",
        "Bậc": "B",
        "Tộc": "Thần chỉ"
      },
      {
        "Tên": "Thiên Sứ Thần",
        "Bậc": "C",
        "Tộc": "Thần chỉ"
      },
      {
        "Tên": "Hoàng Viễn",
        "Bậc": "C",
        "Tộc": "Nhân loại",
        "Biệt danh": [
          "Độc Lang"
        ]
      },
      {
        "Tên": "Kinh Linh",
        "Bậc": "C",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Giáng Châu",
        "Bậc": "C",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Tần Minh",
        "Bậc": "C",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Tử Trân Châu",
        "Bậc": "C",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Đường Nguyệt Hoa",
        "Bậc": "C",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Tát Lạp Tư",
        "Bậc": "C",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Lão Kiệt Khắc",
        "Bậc": "C",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Hải Mã Đấu La",
        "Bậc": "C",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Hải Nữ Đấu La",
        "Bậc": "C",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Thái Nặc",
        "Bậc": "C",
        "Tộc": "Nhân loại",
        "Biệt danh": [
          "Đại Lực Vương"
        ]
      },
      {
        "Tên": "Xa Long",
        "Bậc": "C",
        "Tộc": "Nhân loại",
        "Biệt danh": [
          "Xà Mâu Đấu La"
        ]
      },
      {
        "Tên": "Thích Huyết",
        "Bậc": "C",
        "Tộc": "Nhân loại",
        "Biệt danh": [
          "Thích Đồn Đấu La"
        ]
      },
      {
        "Tên": "Tuyết Tinh Thân Vương",
        "Bậc": "C",
        "Tộc": "Nhân loại",
        "Biệt danh": [
          "Tuyết Tinh"
        ]
      },
      {
        "Tên": "Vương Thánh",
        "Bậc": "C",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Ngọc Thiên Hằng",
        "Bậc": "C",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Độc Cô Nhạn",
        "Bậc": "C",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Diệp Linh Linh",
        "Bậc": "C",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Thủy Băng Nhi",
        "Bậc": "C",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Triêu Thiên Hương",
        "Bậc": "C",
        "Tộc": "Nhân loại",
        "Biệt danh": [
          "Xà Bà"
        ]
      },
      {
        "Tên": "Mạnh Y Nhiên",
        "Bậc": "C",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Hô Diên Chấn",
        "Bậc": "C",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Ám Ma Tà Thần Hổ",
        "Bậc": "C",
        "Tộc": "Hồn thú"
      },
      {
        "Tên": "Nhân Diện Ma Chu",
        "Bậc": "C",
        "Tộc": "Hồn thú"
      },
      {
        "Tên": "Tư Long",
        "Bậc": "C",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Bất Lạc",
        "Bậc": "C",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Thời Niên",
        "Bậc": "C",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Ngọc La Miện",
        "Bậc": "C",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Đới Duy Tư",
        "Bậc": "C",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Chu Trúc Vân",
        "Bậc": "C",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Tố Vân Đào",
        "Bậc": "C",
        "Tộc": "Nhân loại"
      }
    ],
    "Đấu 2": [
      {
        "Tên": "Hoắc Vũ Hạo",
        "Bậc": "S",
        "Tộc": "Nhân loại",
        "Biệt danh": [
          "Vũ Hạo",
          "Đới Vũ Hạo",
          "Đường Ngũ",
          "Đường Đông"
        ]
      },
      {
        "Tên": "Vương Đông Nhi",
        "Bậc": "S",
        "Tộc": "Nhân loại",
        "Biệt danh": [
          "Vương Đông",
          "Đông Nhi",
          "Đường Vũ Đồng",
          "Vũ Đồng"
        ]
      },
      {
        "Tên": "Bối Bối",
        "Bậc": "S",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Từ Tam Thạch",
        "Bậc": "S",
        "Tộc": "Nhân loại",
        "Biệt danh": [
          "Tam Thạch"
        ]
      },
      {
        "Tên": "Hòa Thái Đầu",
        "Bậc": "S",
        "Tộc": "Nhân loại",
        "Biệt danh": [
          "Thái Đầu",
          "Đường Tứ",
          "Từ Hòa"
        ]
      },
      {
        "Tên": "Huyền Lão",
        "Bậc": "S",
        "Tộc": "Nhân loại",
        "Biệt danh": [
          "Huyền Tử"
        ]
      },
      {
        "Tên": "Tiêu Tiêu",
        "Bậc": "A",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Quất Tử",
        "Bậc": "A",
        "Tộc": "Nhân loại",
        "Biệt danh": [
          "Quất"
        ]
      },
      {
        "Tên": "Vương Thu Nhi",
        "Bậc": "A",
        "Tộc": "Hồn thú",
        "Biệt danh": [
          "Thu Nhi",
          "Tam Nhãn Kim Nghê"
        ]
      },
      {
        "Tên": "Giang Nam Nam",
        "Bậc": "A",
        "Tộc": "Nhân loại",
        "Biệt danh": [
          "Nam Nam"
        ]
      },
      {
        "Tên": "Vương Ngôn",
        "Bậc": "A",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Thiên Mộng Băng Tàm",
        "Bậc": "A",
        "Tộc": "Hồn thú",
        "Biệt danh": [
          "Thiên Mộng"
        ]
      },
      {
        "Tên": "Tuyết Đế",
        "Bậc": "A",
        "Tộc": "Hồn thú",
        "Biệt danh": [
          "Tuyết Nữ",
          "Tiểu Tuyết Nữ",
          "Băng Thiên Tuyết Nữ"
        ]
      },
      {
        "Tên": "Băng Đế",
        "Bậc": "A",
        "Tộc": "Hồn thú",
        "Biệt danh": [
          "Băng Bích Đế Hoàng Hạt"
        ]
      },
      {
        "Tên": "Mã Tiểu Đào",
        "Bậc": "A",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Ngôn Thiếu Triết",
        "Bậc": "A",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Nam Thu Thu",
        "Bậc": "A",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Hiên Tử Văn",
        "Bậc": "A",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Từ Thiên Nhiên",
        "Bậc": "A",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Quý Tuyệt Trần",
        "Bậc": "A",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Diệp Cốt Y",
        "Bậc": "A",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Đới Hạo",
        "Bậc": "A",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Mục Ân",
        "Bậc": "A",
        "Tộc": "Nhân loại",
        "Biệt danh": [
          "Mục Lão"
        ]
      },
      {
        "Tên": "Đường Nhã",
        "Bậc": "A",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Trương Nhạc Huyên",
        "Bậc": "A",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Đới Thược Hành",
        "Bậc": "A",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Phàm Vũ",
        "Bậc": "A",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Đế Thiên",
        "Bậc": "A",
        "Tộc": "Hồn thú"
      },
      {
        "Tên": "Hứa Cửu Cửu",
        "Bậc": "A",
        "Tộc": "Nhân loại",
        "Biệt danh": [
          "Công chúa Cửu Cửu"
        ]
      },
      {
        "Tên": "Lăng Lạc Thần",
        "Bậc": "B",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Tiên Lâm Nhi",
        "Bậc": "B",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Trịnh Chiến",
        "Bậc": "B",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Kinh Tử Yên",
        "Bậc": "B",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Chu Y",
        "Bậc": "B",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Long Tiêu Dao",
        "Bậc": "B",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Kính Hồng Trần",
        "Bậc": "B",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Chung Ly Ô",
        "Bậc": "B",
        "Tộc": "Nhân loại",
        "Biệt danh": [
          "Quốc sư"
        ]
      },
      {
        "Tên": "Đới Hoa Bân",
        "Bậc": "B",
        "Tộc": "Nhân loại",
        "Biệt danh": [
          "Hoa Bân"
        ]
      },
      {
        "Tên": "Tiếu Hồng Trần",
        "Bậc": "B",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Diệp Tịch Thủy",
        "Bậc": "B",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Tiểu Bạch",
        "Bậc": "B",
        "Tộc": "Hồn thú"
      },
      {
        "Tên": "Tiền Đa Đa",
        "Bậc": "B",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Mộng Hồng Trần",
        "Bậc": "B",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Thái Mị Nhi",
        "Bậc": "B",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Hàn Nhược Nhược",
        "Bậc": "B",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Kha Kha",
        "Bậc": "B",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Đới Lạc Lê",
        "Bậc": "B",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Y Lai Khắc Tư",
        "Bậc": "B",
        "Tộc": "Thần chỉ",
        "Biệt danh": [
          "Tử Linh Thánh Pháp Thần",
          "Lão nhân màu xám"
        ]
      },
      {
        "Tên": "Tống Lão",
        "Bậc": "B",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Nam Cung Oản",
        "Bậc": "B",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Hứa Gia Vĩ",
        "Bậc": "B",
        "Tộc": "Nhân loại",
        "Biệt danh": [
          "Hoàng đế Tinh La"
        ]
      },
      {
        "Tên": "Duy Na",
        "Bậc": "B",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Na Na",
        "Bậc": "B",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Độc Bất Tử",
        "Bậc": "B",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Đỗ Duy Luân",
        "Bậc": "B",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Nam Thủy Thủy",
        "Bậc": "B",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Bích Cơ",
        "Bậc": "B",
        "Tộc": "Hồn thú"
      },
      {
        "Tên": "Chu Lộ",
        "Bậc": "B",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Lệ Nhã",
        "Bậc": "B",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Tam Trưởng Lão",
        "Bậc": "B",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Hoàng Tân Tự",
        "Bậc": "B",
        "Tộc": "Nhân loại",
        "Biệt danh": [
          "Thiên Sát Đấu La"
        ]
      },
      {
        "Tên": "Ngưu Thiên",
        "Bậc": "B",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Lâm Giai Nghị",
        "Bậc": "B",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Thái Tản",
        "Bậc": "B",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Mặc Hiên",
        "Bậc": "B",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Mã Như Long",
        "Bậc": "B",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Chung Ly Nhân",
        "Bậc": "C",
        "Tộc": "Nhân loại",
        "Biệt danh": [
          "Chung Ly tam huynh đệ"
        ]
      },
      {
        "Tên": "Hạ Hiên Thần",
        "Bậc": "B",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Chung Ly Thiên",
        "Bậc": "C",
        "Tộc": "Nhân loại",
        "Biệt danh": [
          "Chung Ly tam huynh đệ"
        ]
      },
      {
        "Tên": "Chung Ly Địa",
        "Bậc": "C",
        "Tộc": "Nhân loại",
        "Biệt danh": [
          "Chung Ly tam huynh đệ"
        ]
      },
      {
        "Tên": "Hứa Vân",
        "Bậc": "B",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Từ Vân Hãn",
        "Bậc": "B",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Khổng Đức Minh",
        "Bậc": "B",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Hải Công Chúa",
        "Bậc": "C",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Thần An",
        "Bậc": "C",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Vu Phong",
        "Bậc": "C",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Ninh Thiên",
        "Bậc": "C",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Cao Đại Lâu",
        "Bậc": "C",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Hoắc Vân Nhi",
        "Bậc": "B",
        "Tộc": "Nhân loại",
        "Biệt danh": [
          "Mẹ của Hoắc Vũ Hạo",
          "Hoắc Vân"
        ]
      },
      {
        "Tên": "Xích Vương",
        "Bậc": "C",
        "Tộc": "Hồn thú"
      },
      {
        "Tên": "Dung Niệm Băng",
        "Bậc": "C",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Đường Tam",
        "Bậc": "B",
        "Tộc": "Thần chỉ"
      },
      {
        "Tên": "Diệp Vũ Lâm",
        "Bậc": "C",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Phượng Lăng",
        "Bậc": "C",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Lệ Tinh",
        "Bậc": "C",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Tuyết Linh Huân",
        "Bậc": "C",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Thanh Nhã",
        "Bậc": "C",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Thời Hưng",
        "Bậc": "C",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Trần Tử Phong",
        "Bậc": "C",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Hùng Quân",
        "Bậc": "C",
        "Tộc": "Hồn thú"
      },
      {
        "Tên": "Đới Mộc Bạch",
        "Bậc": "C",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Trương Bằng",
        "Bậc": "C",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Công Dương Mặc",
        "Bậc": "C",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Nhị Bạch",
        "Bậc": "C",
        "Tộc": "Hồn thú"
      },
      {
        "Tên": "Vạn Yêu Vương",
        "Bậc": "C",
        "Tộc": "Hồn thú"
      },
      {
        "Tên": "Hoàng Kim Đại Mạo",
        "Bậc": "C",
        "Tộc": "Hồn thú"
      },
      {
        "Tên": "Tây Tây",
        "Bậc": "C",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Sở Khuynh Thiên",
        "Bậc": "C",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Chu Trúc Thanh",
        "Bậc": "C",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Trang Lão",
        "Bậc": "C",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "U U",
        "Bậc": "C",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Diệp Vô Tình",
        "Bậc": "C",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Long Ngạo Thiên",
        "Bậc": "C",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Phong Lăng",
        "Bậc": "C",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Vương Dịch Hành",
        "Bậc": "C",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Lý Vĩnh Nguyệt",
        "Bậc": "C",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Mộc Cẩn",
        "Bậc": "C",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Tào Cẩn Hiên",
        "Bậc": "C",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Cung Trường Long",
        "Bậc": "C",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Diêu Hạo Hiên",
        "Bậc": "C",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Chu Tư Trần",
        "Bậc": "C",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Ngũ Mính",
        "Bậc": "C",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Hoàng Chinh",
        "Bậc": "C",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Tà Huyễn Nguyệt",
        "Bậc": "C",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Lâm Huệ Quần",
        "Bậc": "C",
        "Tộc": "Nhân loại",
        "Biệt danh": [
          "Lâm Lão"
        ]
      },
      {
        "Tên": "Vu Vũ",
        "Bậc": "C",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Thôi Nhã Khiết",
        "Bậc": "C",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "An Lãnh Dạ",
        "Bậc": "C",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Thượng Quan Tàn",
        "Bậc": "C",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Mặc Khắc",
        "Bậc": "C",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Mễ Già",
        "Bậc": "C",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Vương Thiếu Kiệt",
        "Bậc": "C",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Ngọc Thiên Long",
        "Bậc": "C",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Mạn Y",
        "Bậc": "C",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Thẩm Sách",
        "Bậc": "C",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Mộ Tuyết",
        "Bậc": "C",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Từ Thiên Nguyên",
        "Bậc": "C",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Dạ Hiểu Thắng",
        "Bậc": "C",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "A Thái",
        "Bậc": "C",
        "Tộc": "Hồn thú",
        "Biệt danh": [
          "Thái Thản Tuyết Ma Vương"
        ]
      }
    ],
    "Thần Giới": [
      {
        "Tên": "Đường Tam",
        "Bậc": "S",
        "Tộc": "Thần chỉ",
        "Biệt danh": [
          "Hải Thần",
          "Tu La Thần",
          "Tam ca"
        ]
      },
      {
        "Tên": "Tiểu Vũ",
        "Bậc": "S",
        "Tộc": "Thần chỉ",
        "Biệt danh": [
          "Tiểu Vũ tỷ"
        ]
      },
      {
        "Tên": "Hoắc Vũ Hạo",
        "Bậc": "S",
        "Tộc": "Thần chỉ",
        "Biệt danh": [
          "Tình Tự Chi Thần",
          "Đới Vũ Hạo",
          "Vũ Hạo"
        ]
      },
      {
        "Tên": "Đường Vũ Đồng",
        "Bậc": "S",
        "Tộc": "Thần chỉ",
        "Biệt danh": [
          "Điệp Thần",
          "Vũ Đồng",
          "Tiểu Ma Nữ"
        ]
      },
      {
        "Tên": "Hủy Diệt Chi Thần",
        "Bậc": "S",
        "Tộc": "Thần chỉ",
        "Biệt danh": [
          "Tiểu Tử",
          "Hủy Diệt"
        ]
      },
      {
        "Tên": "Sinh Mệnh Nữ Thần",
        "Bậc": "S",
        "Tộc": "Thần chỉ",
        "Biệt danh": [
          "Tiểu Lục"
        ]
      },
      {
        "Tên": "Dung Niệm Băng",
        "Bậc": "A",
        "Tộc": "Thần chỉ",
        "Biệt danh": [
          "Băng Hỏa Ma Trù",
          "Tiền nhiệm Tình Tự Chi Thần",
          "Niệm Băng"
        ]
      },
      {
        "Tên": "Thiện Lương Chi Thần",
        "Bậc": "A",
        "Tộc": "Thần chỉ",
        "Biệt danh": [
          "Thiện Lương Chi Thần đời thứ hai"
        ]
      },
      {
        "Tên": "Tà Ác Chi Thần",
        "Bậc": "A",
        "Tộc": "Thần chỉ",
        "Biệt danh": [
          "Tà Ác Chi Thần đời thứ hai"
        ]
      },
      {
        "Tên": "Phá Hoại Thần",
        "Bậc": "A",
        "Tộc": "Thần chỉ",
        "Biệt danh": [
          "Cánh tay phải của Hủy Diệt"
        ]
      },
      {
        "Tên": "Kim Long Vương",
        "Bậc": "A",
        "Tộc": "Thần chỉ",
        "Biệt danh": [
          "Nửa thân Long Thần"
        ]
      },
      {
        "Tên": "Đới Mộc Bạch",
        "Bậc": "A",
        "Tộc": "Thần chỉ",
        "Biệt danh": [
          "Chiến Thần",
          "Mộc Bạch"
        ]
      },
      {
        "Tên": "Chu Trúc Thanh",
        "Bậc": "A",
        "Tộc": "Thần chỉ",
        "Biệt danh": [
          "Tốc Độ Chi Thần",
          "Trúc Thanh"
        ]
      },
      {
        "Tên": "Áo Tư Tạp",
        "Bậc": "A",
        "Tộc": "Thần chỉ",
        "Biệt danh": [
          "Thực Thần",
          "Tiểu Áo"
        ]
      },
      {
        "Tên": "Ninh Vinh Vinh",
        "Bậc": "A",
        "Tộc": "Thần chỉ",
        "Biệt danh": [
          "Cửu Thải Thần Nữ",
          "Vinh Vinh"
        ]
      },
      {
        "Tên": "Mã Hồng Tuấn",
        "Bậc": "A",
        "Tộc": "Thần chỉ",
        "Biệt danh": [
          "Phượng Hoàng Chi Thần",
          "Hồng Tuấn"
        ]
      },
      {
        "Tên": "Tham Lam Chi Thần",
        "Bậc": "B",
        "Tộc": "Thần chỉ",
        "Biệt danh": [
          "Thủ lĩnh Nguyên Tội"
        ]
      },
      {
        "Tên": "Ngạo Mạn Chi Thần",
        "Bậc": "B",
        "Tộc": "Thần chỉ"
      },
      {
        "Tên": "Đố Kỵ Chi Thần",
        "Bậc": "B",
        "Tộc": "Thần chỉ",
        "Biệt danh": [
          "Tật Đố Chi Thần"
        ]
      },
      {
        "Tên": "Sắc Dục Chi Thần",
        "Bậc": "B",
        "Tộc": "Thần chỉ"
      },
      {
        "Tên": "Tham Thực Chi Thần",
        "Bậc": "B",
        "Tộc": "Thần chỉ"
      },
      {
        "Tên": "Lãn Đọa Chi Thần",
        "Bậc": "B",
        "Tộc": "Thần chỉ"
      },
      {
        "Tên": "Phẫn Nộ Chi Thần",
        "Bậc": "B",
        "Tộc": "Thần chỉ"
      },
      {
        "Tên": "Hỏa Thần",
        "Bậc": "B",
        "Tộc": "Thần chỉ"
      },
      {
        "Tên": "Thủy Thần",
        "Bậc": "B",
        "Tộc": "Thần chỉ"
      },
      {
        "Tên": "Quang Thần",
        "Bậc": "B",
        "Tộc": "Thần chỉ",
        "Biệt danh": [
          "Quang Minh Chi Thần"
        ]
      },
      {
        "Tên": "Hắc Ám Chi Thần",
        "Bậc": "B",
        "Tộc": "Thần chỉ"
      },
      {
        "Tên": "Thổ Thần",
        "Bậc": "B",
        "Tộc": "Thần chỉ"
      },
      {
        "Tên": "Phong Thần",
        "Bậc": "B",
        "Tộc": "Thần chỉ"
      },
      {
        "Tên": "Không Gian Chi Thần",
        "Bậc": "B",
        "Tộc": "Thần chỉ"
      },
      {
        "Tên": "Đới Hạo",
        "Bậc": "C",
        "Tộc": "Thần chỉ",
        "Biệt danh": [
          "Bạch Hổ Công Tước"
        ]
      },
      {
        "Tên": "Đường Vũ Lân",
        "Bậc": "C",
        "Tộc": "Thần chỉ",
        "Biệt danh": [
          "Tiểu Vũ Lân"
        ]
      },
      {
        "Tên": "Tuyết Đế",
        "Bậc": "C",
        "Tộc": "Thần chỉ",
        "Biệt danh": [
          "Băng Thiên Tuyết Nữ"
        ]
      },
      {
        "Tên": "Băng Đế",
        "Bậc": "C",
        "Tộc": "Thần chỉ",
        "Biệt danh": [
          "Băng Bích Đế Hoàng Hạt"
        ]
      },
      {
        "Tên": "Nê Đàm Quái",
        "Bậc": "C",
        "Tộc": "Thần chỉ"
      },
      {
        "Tên": "Lôi Long",
        "Bậc": "C",
        "Tộc": "Thần chỉ"
      },
      {
        "Tên": "Ngân Long Vương",
        "Bậc": "C",
        "Tộc": "Thần chỉ",
        "Biệt danh": [
          "Cổ Nguyệt Na"
        ]
      }
    ],
    "Đấu 3": [
      {
        "Tên": "Đường Vũ Lân",
        "Bậc": "S",
        "Tộc": "Nhân loại",
        "Biệt danh": [
          "Vũ Lân",
          "Ngọc Long Nguyệt"
        ]
      },
      {
        "Tên": "Cổ Nguyệt Na",
        "Bậc": "S",
        "Tộc": "Hồn thú",
        "Biệt danh": [
          "Cổ Nguyệt",
          "Na Nhi",
          "Ngân Long Vương"
        ]
      },
      {
        "Tên": "Tạ Giải",
        "Bậc": "S",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Hứa Tiểu Ngôn",
        "Bậc": "S",
        "Tộc": "Nhân loại",
        "Biệt danh": [
          "Tiểu Ngôn"
        ]
      },
      {
        "Tên": "Vũ Trường Không",
        "Bậc": "S",
        "Tộc": "Nhân loại",
        "Biệt danh": [
          "Vũ Đa"
        ]
      },
      {
        "Tên": "Nguyên Ân Dạ Huy",
        "Bậc": "S",
        "Tộc": "Nhân loại",
        "Biệt danh": [
          "Dạ Huy",
          "Nguyên Ân"
        ]
      },
      {
        "Tên": "Từ Lạp Trí",
        "Bậc": "A",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Nhã Lị",
        "Bậc": "A",
        "Tộc": "Nhân loại",
        "Biệt danh": [
          "Thánh Linh Đấu La"
        ]
      },
      {
        "Tên": "Diệp Tinh Lan",
        "Bậc": "A",
        "Tộc": "Nhân loại",
        "Biệt danh": [
          "Tinh Lan"
        ]
      },
      {
        "Tên": "Nhạc Chính Vũ",
        "Bậc": "A",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Tang Hâm",
        "Bậc": "A",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "A Như Hằng",
        "Bậc": "A",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Long Dạ Nguyệt",
        "Bậc": "A",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Thiên Cổ Đông Phong",
        "Bậc": "A",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Tào Đức Trí",
        "Bậc": "A",
        "Tộc": "Nhân loại",
        "Biệt danh": [
          "Huyết Nhất"
        ]
      },
      {
        "Tên": "Trần Tân Kiệt",
        "Bậc": "A",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Tư Mã Kim Trì",
        "Bậc": "A",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Long Vũ Tuyết",
        "Bậc": "A",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Thẩm Dập",
        "Bậc": "A",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Chấn Hoa",
        "Bậc": "A",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Đới Vân Nhi",
        "Bậc": "A",
        "Tộc": "Nhân loại",
        "Biệt danh": [
          "Bạch Thất"
        ]
      },
      {
        "Tên": "Long Dược",
        "Bậc": "A",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Thái Nguyệt Nhi",
        "Bậc": "A",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Đới Thiên Linh",
        "Bậc": "A",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Thâm Uyên Thánh Quân",
        "Bậc": "A",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Ma Hoàng",
        "Bậc": "A",
        "Tộc": "Hồn thú"
      },
      {
        "Tên": "Ân Từ",
        "Bậc": "B",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Lăng Tử Thần",
        "Bậc": "B",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Hồ Kiệt",
        "Bậc": "B",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Thiên Cổ Trượng Đình",
        "Bậc": "B",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Mục Dã",
        "Bậc": "B",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Nguyên Ân Chấn Thiên",
        "Bậc": "B",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Mộ Thần",
        "Bậc": "B",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Trương Huyễn Vân",
        "Bậc": "B",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Đới Nguyệt Viêm",
        "Bậc": "B",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Đường Tam",
        "Bậc": "B",
        "Tộc": "Thần chỉ",
        "Biệt danh": [
          "Lão Đường"
        ]
      },
      {
        "Tên": "Nhị Minh",
        "Bậc": "B",
        "Tộc": "Hồn thú",
        "Biệt danh": [
          "A Thái"
        ]
      },
      {
        "Tên": "Mặc Lam",
        "Bậc": "B",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Dư Quán Chí",
        "Bậc": "B",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Quan Nguyệt",
        "Bậc": "B",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Vân Minh",
        "Bậc": "B",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Kim Ngữ",
        "Bậc": "B",
        "Tộc": "Nhân loại",
        "Biệt danh": [
          "Kim Quang"
        ]
      },
      {
        "Tên": "Vũ Ti Đóa",
        "Bậc": "B",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Khỉ La Uất Kim Hương",
        "Bậc": "B",
        "Tộc": "Nhân loại",
        "Biệt danh": [
          "Khỉ La"
        ]
      },
      {
        "Tên": "Nguyên Ân Thiên Đãng",
        "Bậc": "B",
        "Tộc": "Nhân loại",
        "Biệt danh": [
          "Thiên Đãng"
        ]
      },
      {
        "Tên": "Đồng Vũ",
        "Bậc": "B",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Mộ Hi",
        "Bậc": "B",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Lạc Quế Tinh",
        "Bậc": "B",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Vương Kim Tỷ",
        "Bậc": "B",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Trọc Thế",
        "Bậc": "B",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Phong Vô Vũ",
        "Bậc": "B",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Đường Tư Nhiên",
        "Bậc": "B",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Lãnh Dao Thù",
        "Bậc": "B",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Lam Phật Tử",
        "Bậc": "B",
        "Tộc": "Hồn thú"
      },
      {
        "Tên": "Giang Ngũ Nguyệt",
        "Bậc": "B",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Trương Dương Tử",
        "Bậc": "B",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Long Hằng Húc",
        "Bậc": "B",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Mang Thiên",
        "Bậc": "B",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Lam Mộc Tử",
        "Bậc": "B",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Lang Nguyệt",
        "Bậc": "B",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Sinh Mệnh Chi Chủng",
        "Bậc": "B",
        "Tộc": "Nhân loại",
        "Biệt danh": [
          "Sinh Mệnh Cổ Thụ"
        ]
      },
      {
        "Tên": "Dương Niệm Hạ",
        "Bậc": "B",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Đường Âm Mộng",
        "Bậc": "B",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Thiên Cổ Điệt Đình",
        "Bậc": "B",
        "Tộc": "Nhân loại",
        "Biệt danh": [
          "Thiên Cổ Điệt Đình"
        ]
      },
      {
        "Tên": "Quỷ Đế",
        "Bậc": "B",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Cáp Lạc Tát",
        "Bậc": "B",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Bá Vương Long",
        "Bậc": "B",
        "Tộc": "Nhân loại",
        "Biệt danh": [
          "Bá Vương Long Hồn Linh",
          "Bá Vương Long Bất Khuất Hồn Linh"
        ]
      },
      {
        "Tên": "Thẩm Tinh",
        "Bậc": "B",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Đế Thiên",
        "Bậc": "B",
        "Tộc": "Hồn thú"
      },
      {
        "Tên": "Trịnh Di Nhiên",
        "Bậc": "B",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Đổng Tử An",
        "Bậc": "B",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Hắc Đế",
        "Bậc": "B",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Đại Minh",
        "Bậc": "B",
        "Tộc": "Hồn thú"
      },
      {
        "Tên": "Từ Du Trình",
        "Bậc": "C",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Lôi Minh Diêm Ngục Đằng",
        "Bậc": "C",
        "Tộc": "Hồn thú"
      },
      {
        "Tên": "Thẩm Nguyệt",
        "Bậc": "C",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Lâm Dục Hàm",
        "Bậc": "C",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Lý Vân Triết",
        "Bậc": "C",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Hắc Nhất",
        "Bậc": "C",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Hứa Mễ Nhi",
        "Bậc": "C",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Sầm Nhạc",
        "Bậc": "C",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Chu Trường Khê",
        "Bậc": "C",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Thiên Cổ Thanh Phong",
        "Bậc": "C",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Trường Cung Diễn",
        "Bậc": "C",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Huyết Nhị",
        "Bậc": "C",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Phương Nhi",
        "Bậc": "C",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Trương Qua Dương",
        "Bậc": "C",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Lăng Vũ Nguyệt",
        "Bậc": "C",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Vân Tiểu",
        "Bậc": "C",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Mã Sơn",
        "Bậc": "C",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Quách Trấn Phong",
        "Bậc": "C",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Quách Tiêu Nhứ",
        "Bậc": "C",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Huyết Tam",
        "Bậc": "C",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Tô Mộc",
        "Bậc": "C",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Thạch Mộng San",
        "Bậc": "C",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Hùng Quân",
        "Bậc": "C",
        "Tộc": "Hồn thú"
      },
      {
        "Tên": "Linh Đế",
        "Bậc": "C",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Lý lão",
        "Bậc": "C",
        "Tộc": "Nhân loại",
        "Biệt danh": [
          "Lý lão sư"
        ]
      },
      {
        "Tên": "Ác Mộng Lão Ma",
        "Bậc": "C",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Y Tử Trần",
        "Bậc": "C",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Long Thiên Vũ",
        "Bậc": "C",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "A Nhĩ Ba",
        "Bậc": "C",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Tham Lam Lão Ma",
        "Bậc": "C",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Huyết Bát",
        "Bậc": "C",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Huyết Cửu",
        "Bậc": "C",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Phá Diệt Lão Ma",
        "Bậc": "C",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Trí Đế",
        "Bậc": "C",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Lãnh Vũ Lai",
        "Bậc": "C",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Hoàng Chính Dương",
        "Bậc": "C",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Trần Trạch Vũ",
        "Bậc": "C",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Uất Trẫm",
        "Bậc": "C",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Hùng Hiểu Linh",
        "Bậc": "C",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Giang Thất Nguyệt",
        "Bậc": "C",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Âu Dương Tử Hinh",
        "Bậc": "C",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Tiểu Hồng",
        "Bậc": "C",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Na Na Lị",
        "Bậc": "C",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Lô Vũ Tinh",
        "Bậc": "C",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Lăng Vô Tà",
        "Bậc": "C",
        "Tộc": "Nhân loại"
      },
      {
        "Tên": "Vân Thiên Hằng",
        "Bậc": "C",
        "Tộc": "Nhân loại"
      }
    ]
  }
};

const PAST_ECHO_SCALES = Object.freeze(['Nhân tuyển chỉ định', 'Quần tượng trọng yếu', 'Toàn bộ trong danh sách']);
const PAST_ECHO_TAGS = Object.freeze([
  'Ánh trăng sáng tuẫn đạo',
  'Ân nặng cứu mạng',
  'Chí ái phản bội',
  'Huyết trái túc địch',
  'Sư đồ trở mặt',
  'Mắc nợ một chiều',
  'Kề vai chiến tử',
  'Vướng mắc kiếp trước',
]);
const PAST_ECHO_KARMA_MAX = 64;
const PAST_ECHO_ROSTER_MAX = 120;

const cleanCanonName = (s) => String(s == null ? '' : s).replace(/[（(][^）)]*[）)]/gu, '').replace(/\s+/gu, ' ').trim();

/** Lấy danh sách phân hạng nhân vật nguyên tác của một phần [{ Tên, Bậc, Tộc, 'Biệt danh' }]; trả về mảng rỗng nếu chưa nạp danh sách */
function pastEchoRosterFor(part) {
  const R = typeof CANON_ROSTER !== 'undefined' && CANON_ROSTER && CANON_ROSTER['Phần'];
  const p = part && typeof CORE_PART_ALIAS !== 'undefined' && CORE_PART_ALIAS[part] ? CORE_PART_ALIAS[part] : part;
  return (R && p && Array.isArray(R[p])) ? R[p] : [];
}

/** Kiểm tra hai tên nhân vật có cùng chỉ một nhân vật nguyên tác không (hỗ trợ biệt danh như Tuyết Thanh Hà/Thiên Nhận Tuyết, Vương Đông/Vương Đông Nhi/Đường Vũ Đồng, v.v.) */
function isSameCanonPerson(a, b, part) {
  const ca = cleanCanonName(a).toLowerCase(), cb = cleanCanonName(b).toLowerCase();
  if (!ca || !cb) return false;
  if (ca === cb) return true;
  const R = typeof CANON_ROSTER !== 'undefined' && CANON_ROSTER && CANON_ROSTER['Phần'];
  if (!R) return false;
  const p = part && typeof CORE_PART_ALIAS !== 'undefined' && CORE_PART_ALIAS[part] ? CORE_PART_ALIAS[part] : part;
  const pools = p && Array.isArray(R[p]) ? [R[p]] : Object.values(R);
  for (const list of pools) {
    for (const item of list || []) {
      if (!item || !item['Tên']) continue;
      const aliases = Array.isArray(item['Biệt danh']) ? item['Biệt danh'] : [];
      const names = [cleanCanonName(item['Tên']).toLowerCase()].concat(aliases.map((x) => cleanCanonName(x).toLowerCase()));
      if (names.includes(ca) && names.includes(cb)) return true;
    }
  }
  return false;
}

/** Chuẩn hóa cấu hình khế ước khai cuộc của Tiền Trần Hồi Hưởng; không cắt ngắn số chữ của Tổng cương kiếp trước và từng Vướng mắc */
function normalizePastEcho(raw, opts) {
  const src = raw && typeof raw === 'object' && !Array.isArray(raw) ? raw : {};
  const o = opts && typeof opts === 'object' ? opts : {};
  const part = o.part || null;
  const heroName = o.excludeHero ? String(o.heroName || '').trim() : '';
  const isHero = (n) => !!(heroName && isSameCanonPerson(n, heroName, part));

  const scale = PAST_ECHO_SCALES.includes(src['Quy mô trọng sinh']) ? src['Quy mô trọng sinh'] : 'Nhân tuyển chỉ định';
  const summary = typeof src['Tổng cương kiếp trước'] === 'string' ? src['Tổng cương kiếp trước'].trim() : '';
  const blind = src['Ẩn tình chưa rõ'] === true || src['Ẩn tình chưa rõ'] === 'true';

  const roster = [];
  const addRoster = (v) => {
    const nm = typeof v === 'string' ? v.trim().slice(0, 48) : '';
    if (!nm || isHero(nm)) return;
    if (!roster.some((x) => isSameCanonPerson(x, nm, part))) roster.push(nm);
  };
  if (Array.isArray(src['Danh sách trọng sinh'])) src['Danh sách trọng sinh'].forEach(addRoster);

  const karmas = [];
  const rawKarmas = Array.isArray(src['Nhân quả kiếp trước']) ? src['Nhân quả kiếp trước'] : [];
  for (const item of rawKarmas) {
    if (!item || typeof item !== 'object' || Array.isArray(item)) continue;
    const who = typeof item['Nhân vật'] === 'string' ? item['Nhân vật'].trim().slice(0, 48) : '';
    const tagRaw = typeof item['Tính chất'] === 'string' ? item['Tính chất'].trim().slice(0, 40) : '';
    const tag = tagRaw || 'Vướng mắc kiếp trước';
    const text = typeof item['Vướng mắc'] === 'string' ? item['Vướng mắc'].trim() : '';
    if (o.keepDraftRows) {
      if (!who && !text && !tagRaw) continue;
      karmas.push({ 'Nhân vật': who, 'Tính chất': tag, 'Vướng mắc': text });
    } else {
      if (!who || !text || isHero(who)) continue;
      karmas.push({ 'Nhân vật': who, 'Tính chất': tag, 'Vướng mắc': text });
      if (scale === 'Nhân tuyển chỉ định') addRoster(who);
    }
    if (karmas.length >= PAST_ECHO_KARMA_MAX) break;
  }

  return {
    'Quy mô trọng sinh': scale,
    'Danh sách trọng sinh': roster.slice(0, PAST_ECHO_ROSTER_MAX),
    'Tổng cương kiếp trước': summary,
    'Ẩn tình chưa rõ': blind,
    'Nhân quả kiếp trước': karmas,
  };
}

const isPlainObj = (x) => !!x && typeof x === 'object' && !Array.isArray(x);
const isEnded = (x) => isPlainObj(x) && (x['Đã kết thúc'] === true || x['Đã kết thúc'] === 'true' || x['Đã chung kết'] === true || x['Đã chung kết'] === 'true' || x['已终结'] === true || x['已终结'] === 'true');
const CORE_PART_ALIAS = Object.freeze({ '斗1': 'Đấu 1', '斗2': 'Đấu 2', '神界': 'Thần Giới', '斗3': 'Đấu 3' });
const corePart = (t) => {
  const raw = t && (t['Phần hiện tại'] || t['当前部']);
  if (typeof raw !== 'string') return null;
  const s = raw.trim();
  return CORE_PART_ALIAS[s] || s;
};
const CORE_ERA = Object.freeze({ 'Đấu 1': 1, 'Đấu 2': 2, 'Thần Giới': 3, 'Đấu 3': 4, '斗1': 1, '斗2': 2, '神界': 3, '斗3': 4 });

function coreRootSchema(z, core, coreSchema, live) {
  return z.any().transform((input) => {
    let now = null;
    try { now = live(); } catch (_) { now = null; }
    const base = isPlainObj(now) ? now : {};
    const c = isPlainObj(input) && isPlainObj(input['Cốt lõi tự sự']) ? input['Cốt lõi tự sự'] : null;
    if (!c || normCoreId(c['Cốt lõi']) !== core) return { ...base };
    if (isPlainObj(now) && JSON.stringify(c) === JSON.stringify(now['Cốt lõi tự sự'])) return { ...base };
    const r = coreSchema.safeParse(c);
    return r.success ? { ...base, "Cốt lõi tự sự": r.data } : { ...base };
  });
}

function guardCore(core, coreSchema, after, before) {
  const was = isPlainObj(before) && isPlainObj(before['Cốt lõi tự sự']) && normCoreId(before['Cốt lõi tự sự']['Cốt lõi']) === core;
  const cur = isPlainObj(after) && isPlainObj(after['Cốt lõi tự sự']) ? after['Cốt lõi tự sự'] : null;
  const is = !!cur && normCoreId(cur['Cốt lõi']) === core;
  if (was && !is) return { value: JSON.parse(JSON.stringify(before['Cốt lõi tự sự'])), note: cur ? `Cốt lõi tự sự.Cốt lõi bị đổi thành “${cur['Cốt lõi']}”, đã thu hồi` : 'Cốt lõi tự sự bị xóa, đã thu hồi' };
  if (!is) return null;
  let clean = dropHoles(cur);
  const endedBefore = was && isEnded(before['Cốt lõi tự sự']['Kết cục']);
  if (endedBefore && !isEnded(clean['Kết cục'])) clean = { ...clean, "Kết cục": JSON.parse(JSON.stringify(before['Cốt lõi tự sự']['Kết cục'])) };
  const r = coreSchema.safeParse(clean);
  if (!r.success) return was ? { value: JSON.parse(JSON.stringify(before['Cốt lõi tự sự'])), note: 'Cốt lõi tự sự bị viết hỏng, đã khôi phục về trước lượt này' } : null;
  return JSON.stringify(r.data) === JSON.stringify(cur) ? null : { value: r.data, note: '' };
}

const TIER = (table, v) => (table.find(([lo]) => v >= lo) || table[table.length - 1])[1];
function parseCoreDate(text) {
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
function coreDateKey(text) {
  if (typeof text === 'number' && Number.isFinite(text)) return Math.trunc(text);
  if (typeof text !== 'string') return null;
  const p = parseCoreDate(text);
  if (!p) return null;
  const y = (p.bc ? -1 : 1) * p.y, mo = p.m || 1, d = p.d || 1;
  if (mo < 1 || mo > 12 || d < 1 || d > 31) return null;
  return y * 10000 + mo * 100 + d;
}
const coreWho = (hero) => String((hero && (hero['Thân phận nguyên tác'] || hero['原作身份'] || hero['Họ tên'] || hero['姓名'])) || '').replace(/[（(][^）)]*[）)]/gu, '').replace(/\s+/gu, ' ').trim();

function coreKit(z) {
  const pre = (fn, s) => z.preprocess(fn, s);
  const clamp = (n, lo, hi) => Math.min(hi, Math.max(lo, n));
  const toNum = (v) => (typeof v === 'number' ? v : typeof v === 'string' && v.trim() !== '' ? Number(v.replace(/[^\d.+-]/gu, '')) : NaN);
  const int = (def, lo = 0, hi = 100) => pre((v) => { const n = toNum(v); return Number.isFinite(n) ? clamp(Math.round(n), lo, hi) : def; }, z.number());
  const str = (def = '', max = 0) => pre((v) => {
    if (v == null || typeof v === 'object') return def;
    const s = String(v).trim();
    if (!s) return def;
    return max && [...s].length > max ? [...s].slice(0, max).join('') : s;
  }, z.string()).catch(def);
  const pick = (list, def) => pre((v) => (v == null || v === '' ? def : String(v).trim()), z.enum(list)).catch(def);
  const list = (shape, max) => pre((v) => {
    const a = Array.isArray(v) ? v : isPlainObj(v) ? Object.values(v) : [];
    return a.filter(isPlainObj).slice(-max);
  }, z.array(z.object(shape)));
  const derived = () => pre(() => null, z.any());
  const ending = () => pre((v) => {
    if (!isPlainObj(v)) return null;
    const said = v['Đã kết thúc'] === true || v['Đã kết thúc'] === 'true' || v['Đã chung kết'] === true || v['Đã chung kết'] === 'true' || v['已终结'] === true || v['已终结'] === 'true';
    const cause = v['Nguyên nhân tử vong'] !== undefined ? v['Nguyên nhân tử vong'] : v['死因'];
    return said || (cause != null && String(cause).trim()) ? {
      "Đã kết thúc": true,
      "Nguyên nhân tử vong": cause || '',
      "Kẻ ra tay": v['Kẻ ra tay'] !== undefined ? v['Kẻ ra tay'] : (v['下手'] || ''),
      "Ngày tháng": v['Ngày tháng'] !== undefined ? v['Ngày tháng'] : (v['日期'] || ''),
    } : null;
  }, z.object({ "Đã kết thúc": z.literal(true), "Nguyên nhân tử vong": str(), "Kẻ ra tay": str(), "Ngày tháng": str() }).nullable()).catch(null);
  const block = (core, shape, finish) => pre((v) => (isPlainObj(v) ? v : {}), z.object({ "Cốt lõi": z.literal(core).catch(core), ...shape })).transform(finish);
  return { int, str, pick, list, derived, ending, block };
}

function dropHoles(x) {
  if (Array.isArray(x)) return x.filter((v) => v !== undefined && v !== null).map(dropHoles);
  if (isPlainObj(x)) { const o = {}; for (const [k, v] of Object.entries(x)) if (v !== undefined) o[k] = dropHoles(v); return o; }
  return x;
}

const CORE_DEF = (() => {
  const chuMucTier = [[90, 'Vạn Thần Ngưng Mâu'], [70, 'Mãn Tọa Khuynh Tịch'], [45, 'Liệt Thần Trắc Mục'], [20, 'Thoáng Ánh Thiên Kính'], [0, 'Vi Trần Vị Giác']];
  const thanQuyenTier = [[90, 'Sủng Cực Sinh Phược'], [70, 'Thần Trạch Doanh Thân'], [40, 'Rũ Mắt Xem Cờ'], [15, 'Thần Uy Lạnh Mắt'], [0, 'Thần Khiển Lâm Đầu']];
  const quanSatList = ['Cựu thần rũ mắt', 'Tân thần chấp khu', 'Thần khu hoàn thị', 'Loạn lưu đứt quãng'];
  const thanGiaiList = ['Thần Vương', 'Thần cấp một', 'Thần cấp hai', 'Thần cấp ba', 'Linh thức vị diện'];
  const trangThaiMenhList = ['Đang tiến hành', 'Đã hoàn thành', 'Đã kháng mệnh', 'Đã thất bại'];
  const chanThan = new Set(['Thần cấp ba', 'Thần cấp hai', 'Thần cấp một', 'Thần Vương', '三级神', '二级神', '一级神', '神王']);

  const hoacVuHao = new Set(['Hoắc Vũ Hạo', 'Đới Vũ Hạo']);
  const duongVuDong = new Set(['Đường Vũ Đồng', 'Vương Đông', 'Vương Đông Nhi']);
  const dau1Ascension = 26550620;

  function hasGodSeat(hero) {
    const h = hero || {};
    const path = h['Thần đồ'] || h['神途'] || {};
    const seat = path['Thần vị'] || path['神位'];
    const rank = h['Thần giai'] || h['神阶'] || (seat && (seat['Thần giai'] || seat['神阶'])) || null;
    return chanThan.has(rank);
  }

  function watchStateOf(hero, t) {
    const part = corePart(t);
    if (part === 'Thần Giới' || hasGodSeat(hero)) return 'Thần khu hoàn thị';
    if (part === 'Đấu 3') return 'Loạn lưu đứt quãng';
    if (part === 'Đấu 2') return 'Tân thần chấp khu';
    const k1 = coreDateKey(t && (t['Ngày giới ngoại'] || t['外界日期']));
    return k1 != null && k1 >= dau1Ascension ? 'Tân thần chấp khu' : 'Cựu thần rũ mắt';
  }

  function openingOf(hero, t) {
    const who = coreWho(hero), part = corePart(t);
    if (who === 'Đường Tam') return part === 'Đấu 1' ? { "Chú mục": 45, "Thần quyến": 55 } : { "Chú mục": 85, "Thần quyến": 70 };
    if (who === 'Tiểu Vũ') return part === 'Đấu 1' ? { "Chú mục": 40, "Thần quyến": 55 } : { "Chú mục": 80, "Thần quyến": 75 };
    if (who === 'Thiên Nhận Tuyết' || who === 'Bỉ Bỉ Đông') return { "Chú mục": 55, "Thần quyến": 58 };
    if (hoacVuHao.has(who)) return part === 'Đấu 2' ? { "Chú mục": 45, "Thần quyến": 55 } : { "Chú mục": 80, "Thần quyến": 68 };
    if (duongVuDong.has(who)) return { "Chú mục": 78, "Thần quyến": 78 };
    if (who === 'Đường Vũ Lân') return part === 'Đấu 3' ? { "Chú mục": 55, "Thần quyến": 65 } : { "Chú mục": 75, "Thần quyến": 68 };
    return null;
  }

  const quyDoi = (v) => Math.max(Math.round(v * 0.7), v >= 45 ? 30 : 0);

  return {
    schema(z) {
      const k = coreKit(z);
      return k.block('Chư Thần Vây Xem', {
        "Trạng thái quan sát": k.pick(quanSatList, 'Cựu thần rũ mắt'),
        "Chú mục": k.int(10), "Bậc chú mục": k.derived(),
        "Thần quyến": k.int(50), "Bậc thần quyến": k.derived(),
        "Chư thần tại tọa": k.list({
          "Thần danh": k.str(),
          "Thần giai": k.pick(thanGiaiList, 'Thần cấp một'),
          "Trận doanh": k.str('Trung lập'),
          "Thái độ": k.int(0, -100, 100),
          "Tâm trạng": k.str('Hứng thú dạt dào', 40),
          "Khẩu vị": k.str('', 100),
        }, 8),
        "Thần mệnh hiện tại": k.list({
          "Tiêu đề": k.str(),
          "Thần chỉ": k.str(),
          "Nội dung": k.str(),
          "Thời hạn": k.str('Không giới hạn'),
          "Phần thưởng": k.str(),
          "Trừng phạt": k.str(),
          "Trạng thái": k.pick(trangThaiMenhList, 'Đang tiến hành'),
        }, 6),
        "Ghi chép thần thưởng": k.list({
          "Thần chỉ": k.str(),
          "Ban thưởng": k.str(),
          "Điểm rơi": k.str(),
          "Ngày tháng": k.str(),
        }, 10),
        "Kết cục": k.ending(),
      }, (c) => ({ ...c, "Bậc chú mục": TIER(chuMucTier, c['Chú mục']), "Bậc thần quyến": TIER(thanQuyenTier, c['Thần quyến']) }));
    },
    onUpdated(after, before) {
      const c = after['Cốt lõi tự sự'];
      const bCore = before && (before['Cốt lõi tự sự'] || before['叙事核心']);
      const prev = bCore && normCoreId(bCore['Cốt lõi'] || bCore['核心']) === 'Chư Thần Vây Xem' ? bCore : null;
      const t = after['Thời không'] || after['时空'] || {};
      const hero = after['Nhân vật chính'] || after['主角'];
      c['Trạng thái quan sát'] = watchStateOf(hero, t);

      const from = CORE_ERA[corePart(before && (before['Thời không'] || before['时空']))];
      const to = CORE_ERA[corePart(t)];
      if (prev && from && to && to > from) {
        if (corePart(t) === 'Đấu 3') {
          c['Chú mục'] = Math.min(c['Chú mục'], 35);
          c['Chư thần tại tọa'] = (c['Chư thần tại tọa'] || []).filter((g) => g && g['Thần giai'] === 'Linh thức vị diện');
        } else if (!hasGodSeat(hero)) {
          c['Chú mục'] = quyDoi(c['Chú mục']);
        }
      }

      if (!prev && c['Chú mục'] === 10 && c['Thần quyến'] === 50) {
        Object.assign(c, openingOf(hero, t) || {});
      }
    },
  };
})();

const CORE_PAGE = "function DLC_SHARED(CORE, INFO) {\n  const CORE_CN_ALIAS = {\n    '万年黑幕': 'Vạn Niên Hắc Mạc',\n    '全员嘉豪': 'Toàn Viên Gia Hào',\n    '神界污染': 'Thần Giới Ô Nhiễm',\n    '做减求空': 'Tố Giảm Cầu Không',\n    '诸神围观': 'Chư Thần Vây Xem',\n    '衣冠修罗': 'Y Quan Tu La',\n    '诸天猎场': 'Chư Thiên Liệp Trường',\n    '前尘回响': 'Tiền Trần Hồi Hưởng',\n  };\n  const PART_CN_ALIAS = { '斗1': 'Đấu 1', '斗2': 'Đấu 2', '神界': 'Thần Giới', '斗3': 'Đấu 3' };\n  const normId = (v) => { const s = String(v == null ? '' : v).trim(); return CORE_CN_ALIAS[s] || s; };\n  const coreOf = (st) => (st && typeof st === 'object' ? (st['Cốt lõi tự sự'] || st['叙事核心'] || null) : null);\n  const mine = (st) => { const c = coreOf(st); return !!c && typeof c === 'object' && normId(c['Cốt lõi'] || c['核心']) === CORE; };\n  const num = (v, d = 0) => (typeof v === 'number' && Number.isFinite(v) ? v : d);\n  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));\n  const list = (v) => (Array.isArray(v) ? v.filter((x) => x && typeof x === 'object') : []);\n  const tierOf = (table, v) => { for (let i = 0; i < table.length; i += 1) if (v >= table[i][0]) return { i: table.length - 1 - i, name: table[i][1] }; return { i: 0, name: table[table.length - 1][1] }; };\n  const metaOf = (meta, keys, def = '') => {\n    if (!meta || typeof meta !== 'object') return def;\n    for (const k of keys) if (meta[k] != null && String(meta[k]).trim() !== '') return String(meta[k]).trim();\n    return def;\n  };\n\n  const META = /^[ \\t]*(Góc nhìn|Nguồn gốc|Nhân vật chính|Lời thoại|Nguyên nhân tử vong|Kẻ ra tay|Thứ đã chém|Loại hình|Cái giá|Thu được|Thu hoạch|Thần chỉ|Người phát|Cảnh tượng|Nội dung|Thời hạn|Phần thưởng|Trừng phạt|Trạng thái|Ban thưởng|Tặng thưởng|Điểm rơi|Nhân vật|Bề ngoài|Mưu đồ|Quân bài|Lợi hại|Tư thế|Kẻ chủ mưu|Mục tiêu|Mặt nạ|Đối tượng|Tiêu đề|Bản nguyên|Bất hòa|Phán định|Mật danh|Chức năng|Lý trí|Bậc|Vật chủ|Nhiệm vụ hiện tại|Tàn ảnh kiếp trước|Chấp niệm kiếp này|Sơ hở|Nợ cũ kiếp trước|Hành động kiếp này|Viết lại|视角|来源|主角|台词|死因|下手|所斩|类型|代价|所得|神祇|发布者|场面|内容|期限|奖励|惩罚|状态|赏赐|落点|人物|表面|图谋|筹码|利弊|姿态|主谋|目标|面具|对象|标题|本源|违和|判定|代号|职能|前世残影|今生执念|破绽|前世旧账|今生之举|改写)[ \\t]*[｜|][ \\t]*(.*)$/u;\n  function parseBlock(inner, inlineTags) {\n    const meta = {}, tags = {};\n    let text = String(inner == null ? '' : inner);\n    for (const t of inlineTags || []) {\n      tags[t] = [];\n      const escT = String(t).replace(/[.*+?^${}()|[\\]\\\\]/g, '\\\\$&');\n      text = text.replace(new RegExp(`<${escT}>([\\\\s\\\\S]*?)(?:</${escT}>|$)`, 'giu'), (_, x) => { tags[t].push(x.trim()); return ''; });\n    }\n    const lines = text.replace(/^\\n+/u, '').split('\\n');\n    while (lines.length) {\n      const m = META.exec(lines[0]);\n      if (!m) { if (!lines[0].trim()) { lines.shift(); continue; } break; }\n      if (!(m[1] in meta)) meta[m[1]] = m[2].trim();\n      lines.shift();\n    }\n    return { meta, tags, body: lines.join('\\n').trim() };\n  }\n  function play(kit) {\n    const t = kit && typeof kit.playAt === 'function' ? kit.playAt() : null;\n    return t == null ? {} : { 'data-play': true, style: { '--dlc-t': `-${t.toFixed(2)}s` } };\n  }\n  const part = (st) => {\n    const t = st && (st['Thời không'] || st['时空']);\n    const p = t && (t['Phần hiện tại'] || t['当前部']);\n    return PART_CN_ALIAS[p] || p || null;\n  };\n  const date = (st) => {\n    const t = st && (st['Thời không'] || st['时空']);\n    return String((t && (t['Ngày giới ngoại'] || t['外界日期'])) || '').replace(/\\s*Đấu La lịch$/u, '').replace(/^斗罗历/u, '');\n  };\n  const endingOf = (inner) => parseBlock(inner, []);\n  const ended = (c) => !!(c && typeof c === 'object' && ((c['Kết cục'] && (c['Kết cục']['Đã kết thúc'] === true || c['Kết cục']['Đã chung kết'] === true || c['Kết cục']['已终结'] === true)) || (c['结局'] && c['结局']['已终结'] === true)));\n\n  return { CORE, INFO, coreOf, mine, num, clamp, list, tierOf, metaOf, parseBlock, play, part, date, endingOf, ended };\n}\n\n/* Chư Thần Vây Xem · Thần Tọa Tặng Thưởng · Mã giao diện trang chính\n * Chính văn: <oracle> (Vòm thần tọa & cột sáng thần chỉ), <decree> (Bia thần chỉ & cân thưởng phạt), <reward> (Ban thưởng & đồng hồ số), <ending> (smite Trời giáng thần kiếp / puppet Vật chơi thần tọa).\n * Thanh trạng thái: Tab \"Chư Thần Vây Xem\" (Bản đồ vòm thần, Mười mắt Chú mục, Thước Thần quyến, Thần tịch, Thần mệnh, Lục thần thưởng); thanh đáy tinh đồng + số thần + Chú mục.\n * apply: Chú mục >= 70 -> <html data-dlc-gaze=\"1\">, >= 90 -> \"2\".\n */\nfunction DLC_PAGE_5(CORE, INFO, U) {\n  const chuMucTier = [[90, 'Vạn Thần Ngưng Mâu'], [70, 'Mãn Tọa Khuynh Tịch'], [45, 'Liệt Thần Trắc Mục'], [20, 'Thoáng Ánh Thiên Kính'], [0, 'Vi Trần Vị Giác']];\n  const thanQuyenTier = [[90, 'Sủng Cực Sinh Phược'], [70, 'Thần Trạch Doanh Thân'], [40, 'Rũ Mắt Xem Cờ'], [15, 'Thần Uy Lạnh Mắt'], [0, 'Thần Khiển Lâm Đầu']];\n  const OBS = {\n    'Cựu thần rũ mắt': 'Thời đại cựu thần, chư thần cách Quan Trần Kính dõi nhìn hạ giới',\n    'Tân thần chấp khu': 'Tân thần chấp chưởng Thần Giới, trước gương đổi một lớp gương mặt mới',\n    'Thần khu hoàn thị': 'Ngươi đã ở ngay trong Thần Giới, thần minh đang nhìn ngay bên cạnh',\n    'Loạn lưu đứt quãng': 'Loạn lưu thời không chia cắt Thần Giới, ánh nhìn khi tỏ khi mờ',\n  };\n  const OBS_ALIAS = { '旧神垂眸': 'Cựu thần rũ mắt', '新神执枢': 'Tân thần chấp khu', '神枢环视': 'Thần khu hoàn thị', '乱流断续': 'Loạn lưu đứt quãng' };\n  const hash = (s) => { let x = 5; for (const ch of String(s)) x = (x * 33 + ch.codePointAt(0)) >>> 0; return x || 1; };\n  const rnd = (seed) => { let x = seed >>> 0 || 1; return () => { x ^= x << 13; x >>>= 0; x ^= x >>> 17; x ^= x << 5; x >>>= 0; return x / 4294967296; }; };\n  const fmtDate = (s) => {\n    const t = String(s || '').replace(/\\s*Đấu La lịch$/u, '').replace(/^斗罗历/u, '').trim();\n    const m = t.match(/ngày\\s*(\\d+)\\s*tháng\\s*(\\d+)\\s*năm\\s*(\\d+)/iu);\n    return m ? `${m[3]}.${m[2]}.${m[1]}` : t.replace(/[年月]/gu, '.').replace(/日$/u, '');\n  };\n\n  // Than chuc -> bang mau\n  const GODS = [\n    [/Dung Niệm Băng|Băng Hỏa|融念冰|冰火/iu, '#7FDFFF', '#FF9A6A'],\n    [/Hải Thần|Đường Tam|海神|唐三/iu, '#2FB8C9', '#F0C869'],\n    [/Tu La|修罗/iu, '#C8404E', '#F2C46B'],\n    [/Thiên Sứ|Thiên Nhận Tuyết|天使|千仞雪/iu, '#F3E2A0', '#FFFFFF'],\n    [/La Sát|Bỉ Bỉ Đông|罗刹|比比东/iu, '#A064E8', '#E0C8FF'],\n    [/Hủy Diệt|毁灭/iu, '#8A4FE0', '#FF8A3D'],\n    [/Sinh Mệnh|生命/iu, '#4FD08A', '#D9FFE6'],\n    [/Thiện Lương|善良/iu, '#8FD3FF', '#FFFFFF'],\n    [/Tà Ác|邪恶/iu, '#D0558F', '#FFC4DE'],\n    [/Tiểu Vũ|Nhu Cốt|小舞|柔骨/iu, '#F49AC2', '#FFE3F0'],\n    [/Hỏa Thần|Cơ Động|Viêm|火神|姬动|炎/iu, '#FF8A3D', '#FFD27A'],\n    [/Băng|Tuyết|Thủy Thần|冰|雪|水神/iu, '#8FE3FF', '#E8FBFF'],\n    [/Lôi|Cuồng Thần|雷|狂神/iu, '#7FA2FF', '#E6ECFF'],\n    [/Quang Minh|Trường Cung Uy|光明|长弓威/iu, '#FFEFB0', '#FFFFFF'],\n    [/Tham Lam|贪婪/iu, '#D3C043', '#FFF3A0'],\n    [/Cầm|Đàn|琴/iu, '#C6A6FF', '#F4EBFF'],\n    [/Linh thức|Vị diện|灵识|位面/iu, '#B8C4D6', '#FFFFFF'],\n    [/Bạch Hổ|Đới Mộc Bạch|Chiến Thần|白虎|戴沐白|战神/iu, '#EDEFF5', '#9FB4D8'],\n  ];\n  function godColor(name) {\n    for (const [re, a, b] of GODS) if (re.test(name)) return [a, b];\n    const hue = hash(name) % 360;\n    return [`hsl(${hue} 72% 66%)`, `hsl(${(hue + 40) % 360} 85% 86%)`];\n  }\n  const cleanGod = (s) => String(s || '').replace(/[（(][^）)]*[）)]/gu, '').trim();\n  const godsOf = (s) => String(s || '').split(/[、，,／/]/u).map(cleanGod).filter(Boolean);\n\n  /** Than van: huy hieu sinh theo ten */\n  function sigil(sv, name, cls, extra) {\n    const r = rnd(hash(name)), [a, b] = godColor(name);\n    const n = 3 + Math.floor(r() * 4), rot = r() * Math.PI * 2, R = 8.6 + r() * 1.6;\n    const poly = [...Array(n)].map((_, i) => { const t = rot + i * Math.PI * 2 / n; return `${(Math.cos(t) * R).toFixed(2)} ${(Math.sin(t) * R).toFixed(2)}`; });\n    let rays = '';\n    for (let i = 0; i < n; i += 1) { const t = rot + (i + 0.5) * Math.PI * 2 / n; rays += `M${(Math.cos(t) * 4).toFixed(2)} ${(Math.sin(t) * 4).toFixed(2)}L${(Math.cos(t) * 13.2).toFixed(2)} ${(Math.sin(t) * 13.2).toFixed(2)}`; }\n    const dash = [['5 2'], ['12 2 2 2'], ['2 2'], ['22 4'], ['8 3 1 3']][Math.floor(r() * 5)][0];\n    return sv('svg', { class: cls, viewBox: '-16 -16 32 32', 'aria-hidden': 'true', style: { '--g': a, '--g2': b }, ...(extra || {}) },\n      sv('circle', { class: 'zs-sg-ring', r: 14.4, 'stroke-dasharray': dash }),\n      sv('path', { class: 'zs-sg-poly', d: `M${poly.join('L')}Z` }),\n      sv('path', { class: 'zs-sg-ray', d: rays }),\n      sv('circle', { class: 'zs-sg-core', r: 2.3 }));\n  }\n  function withPlay(kit, attrs) {\n    const pl = U.play(kit);\n    return { ...attrs, ...pl, style: { ...(attrs.style || {}), ...(pl.style || {}) } };\n  }\n  function sky(h, seed, n) {\n    const r = rnd(seed), dots = [];\n    for (let i = 0; i < (n || 22); i += 1) dots.push(h('i', { style: { left: `${(r() * 100).toFixed(1)}%`, top: `${(r() * 100).toFixed(1)}%`, '--s': `${(1 + r() * 1.8).toFixed(1)}px`, '--d': `${(-r() * 5).toFixed(2)}s` } }));\n    return h('div', { class: 'dlc-zs-sky', 'aria-hidden': 'true' }, dots);\n  }\n\n  // ───────── Chính văn: <oracle> ─────────\n  function oracle(p, kit) {\n    const { h, sv } = kit;\n    const b = U.parseBlock(p.inner, []);\n    const items = [];\n    for (const ln of b.body.split('\\n')) {\n      const m = /^\\s*(?:【([^】]{1,28})】|\\[([^\\]]{1,28})\\])\\s*(.*)$/u.exec(ln);\n      const sp = m && (m[1] || m[2]);\n      if (m) items.push({ god: cleanGod(sp) || sp, text: (m[3] || '').trim() });\n      else if (ln.trim()) items.push({ narr: ln });\n    }\n    const gods = [...new Set(items.filter((x) => x.god).map((x) => x.god))];\n    const n = Math.max(1, gods.length);\n    const seatX = (g) => ((gods.indexOf(g) + 0.5) / n * 100).toFixed(2);\n    let k = 0;\n    return h('section', withPlay(kit, { class: 'dlc-zs dlc-zs-oracle', 'data-writing': p.closed ? null : true }),\n      sky(h, hash(U.metaOf(b.meta, ['Cảnh tượng', 'Bối cảnh', '场面']) || 'oracle')),\n      h('div', { class: 'dlc-zs-pillars', 'aria-hidden': 'true' }, gods.map((g, i) => {\n        const [a, c2] = godColor(g);\n        return h('i', { style: { left: `${seatX(g)}%`, '--g': a, '--g2': c2, '--i': i } });\n      })),\n      h('header', { class: 'dlc-zs-hd' },\n        ((sceneTxt) => [h('span', { class: 'dlc-zs-k', text: 'THẦN DỤ' }),\n        sceneTxt ? h('span', { class: 'dlc-zs-scene', text: sceneTxt }) : null,\n        h('span', { class: 'dlc-zs-cnt', text: `${gods.length} vị lên tiếng` })])(U.metaOf(b.meta, ['Cảnh tượng', 'Bối cảnh', '场面']))),\n      gods.length ? h('div', { class: 'dlc-zs-gallery' }, gods.map((g, i) => {\n        const [a] = godColor(g);\n        const lift = Math.sin(Math.PI * (i + 0.5) / n) * 14;\n        return h('figure', { class: 'dlc-zs-seat', style: { '--g': a, '--y': `${(-lift).toFixed(1)}px`, '--i': i } },\n          sigil(sv, g, 'dlc-zs-sg'), h('figcaption', { text: g }));\n      })) : null,\n      h('ol', { class: 'dlc-zs-feed' }, items.map((x) => {\n        if (x.narr) return h('li', { class: 'dlc-zs-narr' }, kit.sub(x.narr));\n        const [a, c2] = godColor(x.god);\n        k += 1;\n        return h('li', { class: 'dlc-zs-msg', style: { '--g': a, '--g2': c2, '--i': k - 1, '--sx': `${seatX(x.god)}%` } },\n          sigil(sv, x.god, 'dlc-zs-sg dlc-zs-msg-sg'),\n          h('div', null, h('b', { class: 'dlc-zs-who', text: x.god }), h('p', { text: x.text })));\n      })));\n  }\n\n  // ───────── Chính văn: <decree> ─────────\n  const stOf = (s) => (/kháng mệnh|vi kháng|từ chối|phản kháng|违抗|抗命|拒/iu.test(s) ? 'defy' : /thất bại|quá hạn|chưa hoàn thành|失败|未能|逾期/iu.test(s) ? 'fail' : /hoàn thành|đạt thành|đã xong|完成|达成|已成/iu.test(s) ? 'done' : 'live');\n  const ST_TXT = { live: 'Đang ban bố', done: 'Đã hoàn thành', defy: 'Đã kháng mệnh', fail: 'Đã thất bại' };\n  function hourglass(sv, st) {\n    return sv('svg', { class: 'dlc-zs-glass', viewBox: '0 0 20 30', 'data-st': st, 'aria-hidden': 'true' },\n      sv('path', { class: 'f', d: 'M3 2H17M3 28H17M4 2C4 10 9 12 9 15C9 18 4 20 4 28M16 2C16 10 11 12 11 15C11 18 16 20 16 28' }),\n      st === 'live' ? sv('path', { class: 's', d: 'M6 6H14L10 13Z' }) : null,\n      sv('path', { class: 's', d: st === 'live' ? 'M7 27H13L10 23Z' : 'M5 27H15L10 19Z' }),\n      st === 'live' ? sv('path', { class: 'm', d: 'M10 13V26' }) : null);\n  }\n  function scale(sv, st) {\n    const pan = (x, cls) => sv('g', { class: `dlc-zs-pan ${cls}`, style: { 'transform-origin': `${x}px 14px` } },\n      sv('path', { class: 'dlc-zs-pan-c', d: `M${x} 14 L${x - 16} 44 M${x} 14 L${x + 16} 44` }),\n      sv('path', { class: 'dlc-zs-pan-b', d: `M${x - 20} 44 Q${x} 60 ${x + 20} 44Z` }));\n    return sv('svg', { class: 'dlc-zs-scale', viewBox: '0 0 240 92', 'data-st': st, 'aria-hidden': 'true' },\n      sv('path', { class: 'dlc-zs-post', d: 'M120 10V82M98 86H142M106 82H134' }),\n      sv('g', { class: 'dlc-zs-beamg' },\n        sv('path', { class: 'dlc-zs-beam-l', d: 'M36 14H204' }),\n        sv('circle', { class: 'dlc-zs-pivot', cx: 120, cy: 14, r: 3.2 }),\n        pan(36, 'l'), pan(204, 'r')));\n  }\n  function decree(p, kit) {\n    const { h, sv } = kit;\n    const b = U.parseBlock(p.inner, []);\n    const who = U.metaOf(b.meta, ['Thần chỉ', 'Người phát', '神祇', '发布者'], 'Vị thần vô danh');\n    const g0 = godsOf(who)[0] || who;\n    const [a, c2] = godColor(g0);\n    const rawSt = U.metaOf(b.meta, ['Trạng thái', '状态']);\n    const st = stOf(rawSt);\n    const ordTxt = U.metaOf(b.meta, ['Nội dung', '内容']);\n    const termTxt = U.metaOf(b.meta, ['Thời hạn', '期限']);\n    const rwTxt = U.metaOf(b.meta, ['Phần thưởng', '奖励'], 'Chưa nói rõ');\n    const pnTxt = U.metaOf(b.meta, ['Trừng phạt', '惩罚'], 'Chưa nói rõ');\n    return h('section', withPlay(kit, { class: 'dlc-zs dlc-zs-decree', 'data-st': st, 'data-writing': p.closed ? null : true, style: { '--g': a, '--g2': c2 } }),\n      sky(h, hash(who), 14),\n      h('div', { class: 'dlc-zs-chains', 'aria-hidden': 'true' }, h('i'), h('i')),\n      h('div', { class: 'dlc-zs-tablet' },\n        h('header', { class: 'dlc-zs-tab-hd' },\n          sigil(sv, g0, 'dlc-zs-sg dlc-zs-tab-sg'),\n          h('div', null, h('span', { class: 'dlc-zs-k', text: 'THẦN MỆNH' }), h('b', { class: 'dlc-zs-tab-who', text: who })),\n          h('em', { class: 'dlc-zs-st', 'data-st': st, text: rawSt || ST_TXT[st] })),\n        ordTxt ? h('p', { class: 'dlc-zs-order', text: ordTxt }) : null,\n        termTxt ? h('div', { class: 'dlc-zs-term' }, hourglass(sv, st), h('span', { text: 'Thời hạn' }), h('b', { text: termTxt })) : null,\n        h('div', { class: 'dlc-zs-weigh' },\n          scale(sv, st),\n          h('div', { class: 'dlc-zs-sides' },\n            h('div', { class: 'dlc-zs-side', 'data-k': 'gain' }, h('span', { text: 'Thuận mệnh · Thưởng' }), h('p', { text: rwTxt })),\n            h('div', { class: 'dlc-zs-side', 'data-k': 'loss' }, h('span', { text: 'Nghịch mệnh · Phạt' }), h('p', { text: pnTxt }))))),\n      b.body ? h('div', { class: 'dlc-zs-body' }, kit.sub(b.body)) : null);\n  }\n\n  // ───────── Chính văn: <reward> ─────────\n  /** Phan loai ban thuong theo diem roi hoac ten */\n  const kindOf = (spot, gift) => {\n    for (const t of [spot || '', gift || '']) {\n      if (/hồn cốt|đầu cốt|tý cốt|thối cốt|khu cán cốt|ngoại phụ|魂骨|头骨|臂骨|腿骨|躯干骨|外附/iu.test(t)) return 'bone';\n      if (/hồn hoàn|niên hạn|魂环|年限/iu.test(t)) return 'ring';\n      if (/túi tiền|ví tiền|hồn tệ|kim tệ|ngân tệ|钱包|魂币|金币|银币/iu.test(t)) return 'coin';\n      if (/\\/võ hồn\\/|·võ hồn·|tiến hóa võ hồn|võ hồn tiến hóa|lột xác võ hồn|biến dị võ hồn|phẩm chất võ hồn|thức tỉnh võ hồn|võ hồn thứ|song sinh võ hồn|tam sinh võ hồn|cực hạn|thần tứ võ hồn|huyết mạch thức tỉnh|\\/武魂\\/|·武魂·|武魂进化|武魂蜕变|武魂变异|武魂品质|武魂觉醒|第二武魂|第三武魂|双生武魂|三生武魂|极致之|神赐武魂|血脉觉醒/iu.test(t)) return 'soul';\n    }\n    return 'boon';\n  };\n  const ringTier = (y) => (y >= 1000000 ? ['Thần cấp', '#F7D774'] : y >= 100000 ? ['Mười vạn năm', '#E2333A'] : y >= 10000 ? ['Vạn năm', '#17161F'] : y >= 1000 ? ['Ngàn năm', '#9A5BE0'] : y >= 100 ? ['Trăm năm', '#F2C94C'] : ['Mười năm', '#EEF2F5']);\n  function odo(h, from, to, unit) {\n    const A0 = String(Math.abs(from)), B0 = String(Math.abs(to)), len = Math.max(A0.length, B0.length);\n    const A = A0.padStart(len, '0'), B = B0.padStart(len, '0');\n    const lead = len - B0.length;\n    const cols = [...B].map((d, i) => {\n      const stop = 10 * (1 + i) + Number(d);\n      const strip = [];\n      for (let j = 0; j <= stop; j += 1) strip.push(h('span', { text: String(j % 10) }));\n      return h('span', { class: 'dlc-zs-odo-c', 'data-lead': i < lead ? true : null, style: { '--a': Number(A[i]), '--z': stop, '--i': i } }, h('span', { class: 'dlc-zs-odo-s' }, strip));\n    });\n    return h('span', { class: 'dlc-zs-odo', role: 'img', 'aria-label': `${from} → ${to}${unit || ''}` }, cols, unit ? h('small', { text: unit }) : null);\n  }\n  function giftArt(h, sv, kind, from, to) {\n    if (kind === 'ring') {\n      const [, c0] = ringTier(from == null ? to || 0 : from), [, c1] = ringTier(to || 0);\n      return sv('svg', { class: 'dlc-zs-art', viewBox: '0 0 160 96', 'data-k': 'ring', style: { '--c0': c0, '--c1': c1 }, 'aria-hidden': 'true' },\n        sv('path', { class: 'dlc-zs-art-fall', d: 'M80 0V40' }),\n        sv('ellipse', { class: 'dlc-zs-ring-glow', cx: 80, cy: 58, rx: 60, ry: 18 }),\n        sv('ellipse', { class: 'dlc-zs-ring', cx: 80, cy: 58, rx: 60, ry: 18 }),\n        sv('ellipse', { class: 'dlc-zs-ring-hi', cx: 80, cy: 56.5, rx: 57, ry: 15.5 }));\n    }\n    if (kind === 'bone') {\n      return sv('svg', { class: 'dlc-zs-art', viewBox: '0 0 160 96', 'data-k': 'bone', 'aria-hidden': 'true' },\n        sv('path', { class: 'dlc-zs-slot', d: 'M44 48c-8-10 4-22 13-14h46c9-8 21 4 13 14 8 10-4 22-13 14H57c-9 8-21-4-13-14Z' }),\n        sv('g', { class: 'dlc-zs-bone' }, sv('path', { d: 'M44 48c-8-10 4-22 13-14h46c9-8 21 4 13 14 8 10-4 22-13 14H57c-9 8-21-4-13-14Z' }),\n          sv('path', { class: 'v', d: 'M60 44H100M64 52H96' })));\n    }\n    if (kind === 'coin') {\n      const coins = [...Array(9)].map((_, i) => h('i', { style: { '--i': i, left: `${12 + i * 9.5}%` } }));\n      return h('div', { class: 'dlc-zs-art dlc-zs-coins', 'data-k': 'coin', 'aria-hidden': 'true' }, coins,\n        sv('svg', { viewBox: '0 0 160 96' }, [0, 1, 2, 3].map((i) => sv('ellipse', { cx: 80, cy: 78 - i * 7, rx: 30, ry: 8 }))));\n    }\n    if (kind === 'soul') {\n      const sparks = [[48, 72, 1.3], [57, 78, 1.7], [66, 65, 1.2], [74, 82, 1.5], [86, 81, 1.6], [94, 67, 1.2], [103, 77, 1.8], [112, 71, 1.3]];\n      return sv('svg', { class: 'dlc-zs-art', viewBox: '0 0 160 96', 'data-k': 'soul', 'aria-hidden': 'true' },\n        sv('path', { class: 'dlc-zs-art-fall', d: 'M80 0V18' }),\n        sv('ellipse', { class: 'dlc-zs-soul-ped-g', cx: 80, cy: 81, rx: 46, ry: 9 }),\n        sv('ellipse', { class: 'dlc-zs-soul-ped', cx: 80, cy: 81, rx: 46, ry: 9 }),\n        sv('ellipse', { class: 'dlc-zs-soul-ped2', cx: 80, cy: 81, rx: 31, ry: 5.8 }),\n        sv('circle', { class: 'dlc-zs-soul-glow', cx: 80, cy: 46, r: 25 }),\n        sv('g', { class: 'dlc-zs-soul-r1' },\n          sv('circle', { class: 'dlc-zs-soul-o1', cx: 80, cy: 46, r: 30 }),\n          sv('path', { class: 'dlc-zs-soul-ticks', d: 'M80 12V17M80 75V80M46 46H51M109 46H114M58.8 24.8L61.6 27.6M101.2 24.8L98.4 27.6M58.8 67.2L61.6 64.4M101.2 67.2L98.4 64.4' })),\n        sv('g', { class: 'dlc-zs-soul-r2' },\n          sv('circle', { class: 'dlc-zs-soul-o2', cx: 80, cy: 46, r: 22 }),\n          sv('path', { class: 'dlc-zs-soul-hex', d: 'M80 26L97.3 56H62.7ZM80 66L97.3 36H62.7Z' })),\n        sv('g', { class: 'dlc-zs-soul-wl' },\n          sv('path', { class: 'dlc-zs-soul-w1', d: 'M74 56C54 51 42 36 47 20C53 33 63 42 75 47Z' }),\n          sv('path', { class: 'dlc-zs-soul-w2', d: 'M75 61C57 62 45 53 41 39C50 48 62 53 76 55Z' })),\n        sv('g', { class: 'dlc-zs-soul-wr' },\n          sv('path', { class: 'dlc-zs-soul-w1', d: 'M86 56C106 51 118 36 113 20C107 33 97 42 85 47Z' }),\n          sv('path', { class: 'dlc-zs-soul-w2', d: 'M85 61C103 62 115 53 119 39C110 48 98 53 84 55Z' })),\n        sv('g', { class: 'dlc-zs-soul-gem' },\n          sv('path', { class: 'dlc-zs-soul-body', d: 'M80 21L93 44L80 69L67 44Z' }),\n          sv('path', { class: 'dlc-zs-soul-cut', d: 'M80 21V69M67 44H93M80 21L73.5 44L80 69L86.5 44Z' }),\n          sv('path', { class: 'dlc-zs-soul-core', d: 'M80 35L85.5 45L80 55L74.5 45Z' }),\n          sv('circle', { class: 'dlc-zs-soul-dot', cx: 80, cy: 45, r: 2.2 })),\n        sv('g', { class: 'dlc-zs-soul-sparks' }, sparks.map(([cx, cy, r], i) => sv('circle', { cx, cy, r, style: { '--i': i } }))));\n    }\n    return null;\n  }\n  function reward(p, kit) {\n    const { h, sv } = kit;\n    const b = U.parseBlock(p.inner, []);\n    const givers = godsOf(U.metaOf(b.meta, ['Thần chỉ', '神祇']));\n    const who = givers.length ? givers : ['Vị thần vô danh'];\n    const [a, c2] = godColor(who[0]);\n    const gift = U.metaOf(b.meta, ['Ban thưởng', 'Tặng thưởng', '赏赐'], 'Một phần thần tứ');\n    const spot = U.metaOf(b.meta, ['Điểm rơi', '落点']);\n    const m = /[（(]\\s*(-?\\d[\\d,]*)\\s*(?:→|->|=>|至|đến|tới)\\s*(-?\\d[\\d,]*)\\s*[)）]/iu.exec(spot);\n    const from = m ? Number(m[1].replace(/,/gu, '')) : null, to = m ? Number(m[2].replace(/,/gu, '')) : null;\n    const kind = kindOf(spot, gift), years = kind === 'ring' || (kind === 'bone' && /niên hạn|年限/iu.test(spot));\n    const path = spot.replace(/[（(][^）)]*[）)]\\s*$/u, '').trim();\n    const ri = /(?:hồn hoàn|魂环)\\/(\\d+)/iu.exec(spot);\n    const unit = years ? ' năm' : kind === 'coin' ? ' đồng' : '';\n    const yearTag = to != null ? `${from != null && ringTier(from)[0] !== ringTier(to)[0] ? `${ringTier(from)[0]} → ` : ''}${ringTier(to)[0]}` : '';\n    const soulTag = /tiến hóa|thức tỉnh|cực hạn|phẩm chất|biến dị|lột xác|进化|觉醒|极致|品质|变异|蜕变/iu.test(`${spot} ${gift}`) ? 'Võ Hồn Lột Xác' : 'Thần Tứ Võ Hồn';\n    const tag = kind === 'ring' && to != null\n      ? `${ri ? `Hồn hoàn thứ ${Number(ri[1]) + 1} · ` : ''}${yearTag}`\n      : kind === 'bone' ? `Hồn cốt${years && yearTag ? ` · ${yearTag}` : ''}`\n        : kind === 'soul' ? soulTag : { coin: 'Hồn tệ', boon: 'Thần tứ' }[kind] || '';\n    return h('section', withPlay(kit, { class: 'dlc-zs dlc-zs-reward', 'data-k': kind, 'data-writing': p.closed ? null : true, style: { '--g': a, '--g2': c2 } }),\n      sky(h, hash(gift), 18),\n      h('i', { class: 'dlc-zs-shaft', 'aria-hidden': 'true' }),\n      h('div', { class: 'dlc-zs-motes', 'aria-hidden': 'true' }, [...Array(14)].map((_, i) => h('i', { style: { '--i': i, left: `${(hash(gift + i) % 100)}%` } }))),\n      h('header', { class: 'dlc-zs-hd' },\n        h('span', { class: 'dlc-zs-k', text: 'THẦN THƯỞNG' }),\n        h('span', { class: 'dlc-zs-givers' }, who.map((g) => sigil(sv, g, 'dlc-zs-sg dlc-zs-giver-sg'))),\n        h('b', { class: 'dlc-zs-giver', text: who.join(', ') })),\n      h('div', { class: 'dlc-zs-gift' },\n        h('div', { class: 'dlc-zs-gift-art' }, giftArt(h, sv, kind, from, to) || sigil(sv, who[0], 'dlc-zs-sg dlc-zs-boon')),\n        h('div', { class: 'dlc-zs-gift-info' },\n          tag ? h('span', { class: 'dlc-zs-gift-tag', text: tag }) : null,\n          h('p', { class: 'dlc-zs-gift-name', text: gift }),\n          to != null ? h('div', { class: 'dlc-zs-gift-num' },\n            odo(h, from == null ? 0 : from, to, unit),\n            from != null ? h('em', { text: `${to - from >= 0 ? '+' : '−'}${Math.abs(to - from)}${unit}` }) : null) : null,\n          path ? h('code', { class: 'dlc-zs-gift-path', text: path }) : null)),\n      b.body ? h('div', { class: 'dlc-zs-body' }, kit.sub(b.body)) : null);\n  }\n\n  // ───────── Chính văn: <ending> ─────────\n  function isPuppet(why, body, c) {\n    if (/giáng kiếp|xóa sổ|thần phạt|lôi kích|tro bụi|bạo thể|trừ danh|降劫|抹杀|神罚|雷殛|灰飞烟灭|爆体|除名/iu.test(why || '')) return false;\n    const gVal = c ? U.num(c['Thần quyến'] ?? c.神眷, 50) : 50;\n    return /vật chơi|thần khôi|khôi lỗi|rối dây|mẫu vật|con rối|sủng cực|mất bản ngã|nuôi nhốt|sưu tầm|玩物|神傀|傀儡|提线|标本|戏偶|宠极|丧失自我|豢养|收藏/iu.test(`${why || ''} ${body || ''}`) || (!!c && gVal >= 100);\n  }\n  function ending(p, kit) {\n    const { h, sv } = kit;\n    const b = U.endingOf(p.inner);\n    const c = U.coreOf(kit.env && kit.env.stat);\n    const endCause = U.metaOf(b.meta, ['Nguyên nhân tử vong', '死因']);\n    const endKiller = U.metaOf(b.meta, ['Kẻ ra tay', '下手']);\n    const puppet = isPuppet(`${endCause}${endKiller}`, b.body, c);\n    const seated = U.list(c && (c['Chư thần tại tọa'] || c.在场诸神)).map((g) => g['Thần danh'] || g.神名).filter(Boolean);\n    const judges = (seated.length ? seated : godsOf(endKiller)).slice(0, 7);\n    const art = puppet\n      ? sv('svg', { class: 'dlc-zs-end-art', viewBox: '0 0 300 150', preserveAspectRatio: 'xMidYMin slice', 'aria-hidden': 'true' },\n        [40, 85, 130, 170, 215, 260].map((x, i) => sv('path', { class: 'dlc-zs-string', d: `M${x} 0 Q${x + (i % 2 ? 8 : -8)} 60 ${150 + (x - 150) * 0.22} ${118 - Math.abs(x - 150) * 0.1}`, style: { '--i': i } })),\n        sv('path', { class: 'dlc-zs-cage', d: 'M100 140V80Q100 30 150 26Q200 30 200 80V140M122 140V70Q122 40 150 36Q178 40 178 70V140M150 26V140M96 140H204' }))\n      : sv('svg', { class: 'dlc-zs-end-art', viewBox: '0 0 300 150', preserveAspectRatio: 'xMidYMin slice', 'aria-hidden': 'true' },\n        sv('path', { class: 'dlc-zs-bolt-g', d: 'M158 0 L142 46 L166 52 L138 104 L160 108 L132 150' }),\n        sv('path', { class: 'dlc-zs-bolt', d: 'M158 0 L142 46 L166 52 L138 104 L160 108 L132 150' }));\n    return h('section', withPlay(kit, { class: 'dlc-zs dlc-zs-end', 'data-kind': puppet ? 'puppet' : 'smite', 'data-writing': p.closed ? null : true }),\n      sky(h, hash(endCause || 'end'), 26),\n      art,\n      judges.length ? h('div', { class: 'dlc-zs-judges', 'aria-hidden': 'true' }, judges.map((g, i) => h('span', { style: { '--i': i } }, sigil(sv, g, 'dlc-zs-sg')))) : null,\n      h('div', { class: 'dlc-zs-end-k', text: puppet ? 'Sủng Cực Sinh Phược · Bị Đưa Lên Thần Tọa' : 'Thần Tọa Giáng Kiếp · Chư Thần Trừ Danh' }),\n      h('h3', { class: 'dlc-zs-end-t', text: puppet ? 'Vật Chơi Thần Tọa' : 'Chư Thần Giáng Phạt' }),\n      (endCause || endKiller) ? h('dl', { class: 'dlc-zs-end-m' },\n        endCause ? [h('dt', { text: 'Nguyên nhân' }), h('dd', { text: endCause })] : null,\n        endKiller ? [h('dt', { text: 'Kẻ ra tay' }), h('dd', { text: endKiller })] : null) : null,\n      b.body ? h('div', { class: 'dlc-zs-body' }, kit.sub(b.body)) : null,\n      h('footer', { class: 'dlc-zs-end-f', text: puppet ? 'Ván này đã khép · Ngươi bị đưa lên thần tọa, từ nay chỉ diễn cho một vị thần xem' : 'Ván này đã khép · Chư thần trên khán đài đã xem đủ, phủi tay rời ghế' }));\n  }\n\n  // ───────── Thanh trạng thái ─────────\n  function chart(sv, c) {\n    const gods = U.list(c['Chư thần tại tọa'] || c.在场诸神).slice(0, 8);\n    const gz = U.tierOf(chuMucTier, U.num(c['Chú mục'] ?? c.瞩目, 10)).i;\n    const obsKey = c['Trạng thái quan sát'] || c.观测状态 || 'Cựu thần rũ mắt';\n    const r = rnd(hash(OBS_ALIAS[obsKey] || obsKey));\n    const stars = [...Array(30)].map(() => sv('circle', { class: 'dlc-zsp-star', cx: (r() * 320).toFixed(1), cy: (r() * 130).toFixed(1), r: (0.4 + r() * 0.9).toFixed(2), style: { '--d': `${(-r() * 6).toFixed(2)}s` } }));\n    const n = Math.max(1, gods.length), ang = (k, m) => Math.PI + (k + 0.5) * Math.PI / m;\n    const seat = (i) => { const t = ang(i, n); return [160 + 136 * Math.cos(t), 150 + 136 * Math.sin(t)]; };\n    const marks = [...Array(8)].map((_, k) => { const t = ang(k, 8); return sv('path', { class: 'dlc-zsp-seat', d: `M${(160 + Math.cos(t) * 142).toFixed(1)} ${(150 + Math.sin(t) * 142).toFixed(1)}L${(160 + Math.cos(t) * 148).toFixed(1)} ${(150 + Math.sin(t) * 148).toFixed(1)}` }); });\n    const rays = [], seats = [], cut = n >= 6 ? 12 : 16;\n    gods.forEach((g, i) => {\n      const [x, y] = seat(i), name = g['Thần danh'] || g.神名 || 'Thần vô danh', [a, c2] = godColor(name);\n      const att = U.clamp(U.num(g['Thái độ'] ?? g.态度, 0), -100, 100), king = /thần vương|神王/iu.test(g['Thần giai'] || g.神阶 || '');\n      rays.push(sv('path', { class: 'dlc-zsp-ray', 'data-neg': att < 0 ? true : null, d: `M${x.toFixed(1)} ${y.toFixed(1)}L160 144`,\n        style: { '--g': a, '--w': (0.8 + Math.abs(att) / 100 * 2.4).toFixed(2), '--o': (0.25 + Math.abs(att) / 100 * 0.6).toFixed(2), '--i': i } }));\n      const s = king ? 30 : 24;\n      const lx = x, ly = y + s / 2 + 11;\n      seats.push(sv('g', { class: 'dlc-zsp-god', style: { '--g': a, '--g2': c2, '--i': i } },\n        sigil(sv, name, 'dlc-zs-sg', { x: (x - s / 2).toFixed(1), y: (y - s / 2).toFixed(1), width: s, height: s }),\n        sv('text', { x: lx.toFixed(1), y: ly.toFixed(1), 'text-anchor': 'middle', class: 'dlc-zsp-name' }, name.length > cut ? name.slice(0, cut) + '…' : name)));\n    });\n    return sv('svg', { class: 'dlc-zsp-chart', viewBox: '0 0 320 176', 'aria-hidden': 'true' },\n      stars,\n      sv('path', { class: 'dlc-zsp-arc', d: 'M24 150A136 136 0 0 1 296 150' }),\n      sv('path', { class: 'dlc-zsp-arc2', d: 'M48 150A112 112 0 0 1 272 150' }),\n      marks, rays,\n      sv('ellipse', { class: 'dlc-zsp-mirror', cx: 160, cy: 162, rx: 54, ry: 8 }),\n      [...Array(gz + 1)].map((_, i) => sv('circle', { class: 'dlc-zsp-you-r', cx: 160, cy: 146, r: 6 + i * 5, style: { '--i': i } })),\n      sv('circle', { class: 'dlc-zsp-you', cx: 160, cy: 146, r: 3.4 }),\n      sv('text', { class: 'dlc-zsp-you-t', x: 170, y: 140, 'text-anchor': 'start' }, 'Ngươi'),\n      seats);\n  }\n  function eyes(h, sv, v) {\n    const open = Math.round(U.clamp(v, 0, 100) / 10);\n    return h('div', { class: 'dlc-zsp-eyes', 'aria-hidden': 'true' }, [...Array(10)].map((_, i) => sv('svg', { viewBox: '0 0 20 12', 'data-open': i < open ? true : null, style: { '--i': i } },\n      i < open ? [sv('path', { class: 'l', d: 'M1 6Q10 -2 19 6Q10 14 1 6Z' }), sv('circle', { class: 'p', cx: 10, cy: 6, r: 2.4 })]\n        : sv('path', { class: 'c', d: 'M2 6Q10 11 18 6' }))));\n  }\n  function favor(h, v) {\n    const x = U.clamp(v, 0, 100), cur = U.tierOf(thanQuyenTier, x).name;\n    return h('div', { class: 'dlc-zsp-fav' },\n      h('div', { class: 'dlc-zsp-fav-bar', style: { '--v': `${x}%` } }, h('i', { class: 'dlc-zsp-fav-cage' }), h('i', { class: 'dlc-zsp-fav-m' })),\n      h('div', { class: 'dlc-zsp-ticks', 'aria-hidden': 'true' }, thanQuyenTier.slice().reverse().map(([at, name]) => [\n        h('i', { style: { '--x': `${at}%` } }),\n        h('span', { style: { '--x': `${at}%` }, 'data-at': at, 'data-on': name === cur ? true : null, text: name })])));\n  }\n  function giftIcon(sv, k) {\n    return sv('svg', { class: 'dlc-zsp-gi', viewBox: '0 0 20 20', 'data-k': k, 'aria-hidden': 'true' },\n      k === 'ring' ? sv('ellipse', { cx: 10, cy: 11, rx: 8, ry: 3.6 })\n        : k === 'bone' ? sv('path', { d: 'M4 10c-2-2 1-5 3-3h6c2-2 5 1 3 3 2 2-1 5-3 3H7c-2 2-5-1-3-3Z' })\n          : k === 'coin' ? [sv('ellipse', { cx: 10, cy: 13, rx: 6, ry: 2.4 }), sv('ellipse', { cx: 10, cy: 9.5, rx: 6, ry: 2.4 }), sv('ellipse', { cx: 10, cy: 6, rx: 6, ry: 2.4 })]\n            : k === 'soul' ? [sv('circle', { cx: 10, cy: 10, r: 7.5, 'stroke-dasharray': '3 2' }), sv('path', { d: 'M10 3.2L14.2 10L10 16.8L5.8 10Z' }), sv('circle', { cx: 10, cy: 10, r: 1.4 })]\n              : sv('path', { d: 'M10 2V18M2 10H18M4.5 4.5L15.5 15.5M15.5 4.5L4.5 15.5' }));\n  }\n  function page(st, kit) {\n    const { h, sv } = kit;\n    const c = U.coreOf(st) || {};\n    const chuMuc = U.num(c['Chú mục'] ?? c.瞩目, 10), thanQuyen = U.num(c['Thần quyến'] ?? c.神眷, 50);\n    const gods = U.list(c['Chư thần tại tọa'] || c.在场诸神), orders = U.list(c['Thần mệnh hiện tại'] || c.当前神命).slice().reverse(), gifts = U.list(c['Ghi chép thần thưởng'] || c.神赏记录).slice().reverse();\n    const endObj = c['Kết cục'] || c.结局 || {};\n    const endC = endObj['Nguyên nhân tử vong'] || endObj.死因 || '', endK = endObj['Kẻ ra tay'] || endObj.下手 || '';\n    const obsRaw = c['Trạng thái quan sát'] || c.观测状态 || 'Cựu thần rũ mắt';\n    const obsKey = OBS_ALIAS[obsRaw] || obsRaw;\n    const end = U.ended(c) ? (isPuppet(`${endC}${endK}`, '', c) ? 'puppet' : 'smite') : null;\n    const warn = [];\n    if (!end && thanQuyen >= 90) warn.push('Sủng cực sinh phược: Ân sủng quá dày, thần minh bắt đầu xem ngươi như vật sở hữu của riêng Ngài.');\n    if (!end && thanQuyen < 15) warn.push('Thần khiển lâm đầu: Chọc giận thêm một lần nữa, thứ giáng xuống sẽ không còn là lời nói.');\n    if (!end && chuMuc >= 90) warn.push('Vạn thần ngưng mâu: Nhất cử nhất động đều ở trên đài, không còn chuyện riêng tư nữa.');\n    return h('div', { class: 'dlc-zsp', 'data-m': kit.motion || 'full', 'data-gz': U.tierOf(chuMucTier, chuMuc).i },\n      end ? h('div', { class: 'dlc-zsp-end', 'data-kind': end }, h('b', { text: end === 'puppet' ? 'Vật Chơi Thần Tọa' : 'Chư Thần Giáng Phạt' }),\n        h('span', { text: `${endC}${endK ? ' · ' + endK : ''}` })) : null,\n      h('header', { class: 'dlc-zsp-top' },\n        h('div', { class: 'dlc-zsp-k', text: 'Cốt lõi tự sự · Đài Quan Sát Thần Tọa' }),\n        h('h4', null, 'Chư Thần Vây Xem', h('small', { text: ' · Thần Tọa Tặng Thưởng' })),\n        h('div', { class: 'dlc-zsp-obs' }, h('b', { text: obsKey }), h('span', { text: OBS[obsKey] || INFO['Dẫn nhập'] || '' }))),\n      warn.length ? h('div', { class: 'dlc-zsp-warn' }, warn.map((x) => h('p', { text: x }))) : null,\n      chart(sv, c),\n      h('section', { class: 'dlc-zsp-meters' },\n        h('div', { class: 'dlc-zsp-m' },\n          h('div', { class: 'dlc-zsp-v' }, h('span', { text: 'Chú mục' }), h('b', { text: String(chuMuc) }), h('em', { text: c['Bậc chú mục'] || c.瞩目档位 || U.tierOf(chuMucTier, chuMuc).name })),\n          eyes(h, sv, chuMuc)),\n        h('div', { class: 'dlc-zsp-m' },\n          h('div', { class: 'dlc-zsp-v', 'data-k': 'fav' }, h('span', { text: 'Thần quyến' }), h('b', { text: String(thanQuyen) }), h('em', { text: c['Bậc thần quyến'] || c.神眷档位 || U.tierOf(thanQuyenTier, thanQuyen).name })),\n          favor(h, thanQuyen))),\n      h('section', { class: 'dlc-zsp-sec' },\n        h('h5', null, 'Chư Thần Tại Tọa', h('span', { text: `${gods.length}/8` })),\n        gods.length ? h('ul', { class: 'dlc-zsp-gods' }, gods.map((g) => {\n          const name = g['Thần danh'] || g.神名 || 'Thần vô danh', [a, c2] = godColor(name), att = U.clamp(U.num(g['Thái độ'] ?? g.态度, 0), -100, 100);\n          const rank = g['Thần giai'] || g.神阶, camp = g['Trận doanh'] || g.阵营, mood = g['Tâm trạng'] || g.心情, taste = g['Khẩu vị'] || g.口味;\n          return h('li', { style: { '--g': a, '--g2': c2 } },\n            sigil(sv, name, 'dlc-zs-sg dlc-zsp-gsg'),\n            h('div', null,\n              h('div', { class: 'dlc-zsp-g-hd' }, h('b', { text: name }), h('small', { text: [rank, camp].filter(Boolean).join(' · ') })),\n              mood ? h('p', { class: 'dlc-zsp-mood', text: mood }) : null,\n              taste ? h('p', { class: 'dlc-zsp-taste', text: taste }) : null),\n            h('div', { class: 'dlc-zsp-att', 'data-neg': att < 0 ? true : null, title: `Thái độ ${att}` },\n              h('i', { style: { '--a': `${Math.abs(att) / 2}%` } }), h('b', { text: `${att > 0 ? '+' : ''}${att}` })));\n        })) : h('p', { class: 'dlc-zsp-none', text: 'Trước gương vẫn chưa có thần minh nào an tọa.' })),\n      h('section', { class: 'dlc-zsp-sec' },\n        h('h5', null, 'Thần Mệnh', h('span', { text: `${orders.length}/6` })),\n        orders.length ? h('ul', { class: 'dlc-zsp-orders' }, orders.map((x) => {\n          const oSt = x['Trạng thái'] || x.状态 || '', oGod = x['Thần chỉ'] || x.神祇 || '', oTitle = x['Tiêu đề'] || x.标题 || 'Thần mệnh không tên', oBody = x['Nội dung'] || x.内容, oTerm = x['Thời hạn'] || x.期限, oRew = x['Phần thưởng'] || x.奖励, oPun = x['Trừng phạt'] || x.惩罚;\n          const s = stOf(oSt), [a] = godColor(godsOf(oGod)[0] || '');\n          return h('li', { 'data-st': s, style: { '--g': a } },\n            h('i', { class: 'dlc-zsp-os', 'aria-hidden': 'true' }),\n            h('div', null,\n              h('div', { class: 'dlc-zsp-o-hd' }, h('b', { text: oTitle }), h('small', { text: oGod }), h('em', { text: oSt || ST_TXT[s] })),\n              oBody ? h('p', { text: oBody }) : null,\n              h('p', { class: 'dlc-zsp-o-ft' },\n                oTerm ? h('span', null, h('i', { text: 'Hạn' }), oTerm) : null,\n                oRew ? h('span', { 'data-k': 'gain' }, h('i', { text: 'Thưởng' }), oRew) : null,\n                oPun ? h('span', { 'data-k': 'loss' }, h('i', { text: 'Phạt' }), oPun) : null)));\n        })) : h('p', { class: 'dlc-zsp-none', text: 'Hiện tại chưa có thần minh nào hạ mệnh.' })),\n      h('section', { class: 'dlc-zsp-sec' },\n        h('h5', null, 'Lục Thần Thưởng', h('span', { text: `${gifts.length}/10` })),\n        gifts.length ? h('ul', { class: 'dlc-zsp-gifts' }, gifts.map((x) => {\n          const gGod = x['Thần chỉ'] || x.神祇 || '', gGift = x['Ban thưởng'] || x.赏赐 || '', gSpot = x['Điểm rơi'] || x.落点 || '', gDate = x['Ngày tháng'] || x.日期;\n          const k = kindOf(gSpot, gGift), [a] = godColor(godsOf(gGod)[0] || '');\n          return h('li', { style: { '--g': a } },\n            giftIcon(sv, k),\n            h('div', null,\n              h('div', { class: 'dlc-zsp-gf-hd' }, h('b', { text: gGift }), gDate ? h('time', { text: fmtDate(gDate) }) : null),\n              h('p', null, h('span', { text: gGod }), gSpot ? h('code', { text: gSpot }) : null)));\n        })) : h('p', { class: 'dlc-zsp-none', text: 'Vẫn chưa có vị thần nào ban thưởng.' })));\n  }\n  function dock(st, kit) {\n    const c = U.coreOf(st) || {};\n    const n = U.list(c['Chư thần tại tọa'] || c.在场诸神).length, chuMuc = U.num(c['Chú mục'] ?? c.瞩目, 10);\n    const obsKey = OBS_ALIAS[c['Trạng thái quan sát'] || c.观测状态] || c['Trạng thái quan sát'] || 'Cựu thần rũ mắt';\n    return kit.h('span', { class: 'dlc-zsd', 'data-m': kit.motion || 'full', 'data-gz': U.tierOf(chuMucTier, chuMuc).i, 'data-end': U.ended(c) ? true : null,\n      title: `Chư Thần Vây Xem · ${obsKey} · ${n} thần đang xem · Chú mục ${chuMuc} · Thần quyến ${U.num(c['Thần quyến'] ?? c.神眷, 50)}` },\n      kit.sv('svg', { class: 'dlc-zsd-eye', viewBox: '0 0 24 16', 'aria-hidden': 'true' },\n        kit.sv('path', { class: 'l', d: 'M1 8Q12 -3 23 8Q12 19 1 8Z' }), kit.sv('circle', { class: 'i', cx: 12, cy: 8, r: 4.2 }), kit.sv('circle', { class: 'p', cx: 12, cy: 8, r: 1.6 })),\n      kit.h('b', { 'data-k': 'n', text: `${n} thần` }), kit.h('i', { text: '·' }), kit.h('b', { 'data-k': 'v', text: String(chuMuc) }));\n  }\n\n  /** Chu muc >= 70 -> <html data-dlc-gaze=\"1\">, >= 90 -> \"2\"; go khi ket thuc hoac doi cot loi */\n  function apply(st, doc) {\n    const root = doc && doc.documentElement;\n    if (!root) return;\n    const c = U.coreOf(st);\n    const gzVal = U.num(c && (c['Chú mục'] ?? c.瞩目), 0);\n    if (st && U.mine(st) && !U.ended(c) && gzVal >= 70) root.setAttribute('data-dlc-gaze', gzVal >= 90 ? '2' : '1');\n    else root.removeAttribute('data-dlc-gaze');\n  }\n\n  const P = '#chat .last_mes .mes_text[data-dlp-theme]';\n  const css = `\n@property --zs-a{syntax:'<angle>';inherits:true;initial-value:0deg}\n.dlc-zs,.dlc-zsp,.dlc-zsd{--zs-ink:#05070F;--zs-p1:#0A0F1E;--zs-p2:#111A33;--zs-gold:#E8C468;--zs-gold2:#FFF0C2;--zs-cyan:#5FD8EA;--zs-violet:#9D78FF;--zs-txt:#ECEFF7;--zs-txt2:#9AA6C0}\n.dlc-zs{position:relative;isolation:isolate;overflow:hidden;container-type:inline-size;margin:1.15em 0;color:var(--zs-txt);font-family:var(--dlp-serif,serif);\n  background:radial-gradient(90% 60% at 50% -10%,rgba(95,216,234,.16),transparent 62%),radial-gradient(70% 50% at 100% 100%,rgba(157,120,255,.14),transparent 64%),linear-gradient(180deg,var(--zs-p2),var(--zs-ink) 78%);\n  box-shadow:inset 0 0 0 1px rgba(232,196,104,.22);--dlp-on:var(--zs-txt);--dlp-on2:var(--zs-txt2);--dlp-on-line:rgba(232,196,104,.25)}\n.dlc-zs::before{content:'';position:absolute;left:0;right:0;top:0;height:1px;z-index:5;background:linear-gradient(90deg,transparent,var(--zs-gold) 20%,#FFFFFF 50%,var(--zs-gold) 80%,transparent)}\n.dlc-zs-sky{position:absolute;inset:0;z-index:-1;pointer-events:none}\n.dlc-zs-sky i{position:absolute;width:var(--s);height:var(--s);background:#FFFFFF;opacity:.5;box-shadow:0 0 4px rgba(255,255,255,.7)}\n.dlc-zs-hd{position:relative;z-index:2;display:flex;align-items:center;flex-wrap:wrap;gap:4px 10px;padding:12px 16px 6px;font-size:12px;color:var(--zs-txt2)}\n.dlc-zs-k{font-size:13px;letter-spacing:.5em;color:var(--zs-gold2);font-weight:700}\n.dlc-zs-scene{letter-spacing:.08em}\n.dlc-zs-cnt{margin-left:auto;font-family:var(--dlp-mono,ui-monospace,monospace);font-size:11px;color:var(--zs-gold)}\n.dlc-zs[data-writing] .dlc-zs-hd::after{content:'……';color:var(--zs-gold2);letter-spacing:.1em}\n.dlc-zs-body{position:relative;z-index:2;padding:6px 16px 16px;line-height:1.85}\n.dlc-zs-body>:first-child{margin-top:0}.dlc-zs-body>:last-child{margin-bottom:0}\n/* Than van */\n.dlc-zs-sg{display:block;overflow:visible}\n.zs-sg-ring{fill:none;stroke:var(--g);stroke-width:1.1}\n.zs-sg-poly{fill:var(--g);fill-opacity:.18;stroke:var(--g2);stroke-width:1.2;stroke-linejoin:miter}\n.zs-sg-ray{stroke:var(--g);stroke-width:1;fill:none}\n.zs-sg-core{fill:var(--g2)}\n/* Oracle */\n.dlc-zs-pillars{position:absolute;inset:0;z-index:0;pointer-events:none}\n.dlc-zs-pillars i{position:absolute;top:0;bottom:0;width:46px;margin-left:-23px;opacity:.34;\n  background:linear-gradient(180deg,var(--g) 0%,transparent 75%);-webkit-mask:linear-gradient(90deg,transparent,#000 46%,#000 54%,transparent);mask:linear-gradient(90deg,transparent,#000 46%,#000 54%,transparent)}\n.dlc-zs-pillars i::after{content:'';position:absolute;left:50%;top:0;bottom:12%;width:1px;background:linear-gradient(180deg,var(--g2),transparent)}\n.dlc-zs-gallery{position:relative;z-index:2;display:flex;justify-content:space-around;padding:14px 8px 6px}\n.dlc-zs-seat{flex:1 1 0;min-width:0;margin:0;display:flex;flex-direction:column;align-items:center;gap:4px;transform:translateY(var(--y))}\n.dlc-zs-seat .dlc-zs-sg{width:34px;height:34px;filter:drop-shadow(0 0 6px var(--g))}\n.dlc-zs-seat figcaption{max-width:100%;font-size:11px;letter-spacing:.06em;color:var(--g);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.dlc-zs-feed{position:relative;z-index:2;list-style:none;margin:0;padding:6px 12px 14px;display:grid;gap:4px}\n.dlc-zs-msg{position:relative;display:grid;grid-template-columns:26px minmax(0,1fr);gap:10px;padding:8px 10px 9px;\n  background:linear-gradient(90deg,rgba(5,7,15,.78),rgba(5,7,15,.35) 75%,transparent)}\n.dlc-zs-msg::before{content:'';position:absolute;left:0;top:0;bottom:0;width:2px;background:linear-gradient(180deg,var(--g2),var(--g))}\n.dlc-zs-msg-sg{width:26px;height:26px;margin-top:2px}\n.dlc-zs-who{display:block;font-size:13px;letter-spacing:.14em;color:var(--g);text-shadow:0 0 10px var(--g)}\n.dlc-zs-msg p{margin:2px 0 0;font-size:14px;line-height:1.75;color:var(--zs-txt)}\n.dlc-zs-narr{padding:4px 10px;color:var(--zs-txt2);font-size:13.5px;line-height:1.75}\n.dlc-zs-narr>*{margin:0}\n/* Decree */\n.dlc-zs-decree{padding-bottom:2px}\n.dlc-zs-chains{position:relative;z-index:1;height:22px;margin:0 14%}\n.dlc-zs-chains i{position:absolute;top:0;bottom:0;width:2px;background:repeating-linear-gradient(180deg,var(--g2) 0 4px,transparent 4px 7px);box-shadow:0 0 6px var(--g)}\n.dlc-zs-chains i:first-child{left:0}.dlc-zs-chains i:last-child{right:0}\n.dlc-zs-tablet{position:relative;z-index:2;margin:0 12px 10px;padding:12px 14px 12px;border:1px solid var(--g);outline:1px solid rgba(255,255,255,.08);outline-offset:-5px;\n  background:radial-gradient(90% 70% at 50% 0,color-mix(in srgb,var(--g) 22%,transparent),transparent 70%),linear-gradient(180deg,#0E1428,#070A14)}\n.dlc-zs-tab-hd{display:grid;grid-template-columns:34px minmax(0,1fr) auto;gap:10px;align-items:center}\n.dlc-zs-tab-sg{width:34px;height:34px;filter:drop-shadow(0 0 6px var(--g))}\n.dlc-zs-tab-who{display:block;margin-top:2px;font-size:14px;color:var(--g2);letter-spacing:.06em}\n.dlc-zs-st{font-style:normal;font-size:12px;letter-spacing:.2em;padding:3px 8px;border:1px solid currentColor}\n.dlc-zs-st[data-st=live]{color:var(--zs-cyan)}.dlc-zs-st[data-st=done]{color:var(--zs-gold2);background:rgba(232,196,104,.16)}\n.dlc-zs-st[data-st=defy],.dlc-zs-st[data-st=fail]{color:#C9A2FF;background:rgba(157,120,255,.12)}\n.dlc-zs-order{margin:12px 0 10px;font-size:clamp(16px,4.6cqw,20px);line-height:1.55;font-weight:700;color:#FFFFFF;letter-spacing:.04em}\n.dlc-zs-term{display:flex;align-items:center;gap:8px;font-size:12.5px;color:var(--zs-txt2)}\n.dlc-zs-term b{color:var(--zs-txt);font-weight:600}\n.dlc-zs-glass{width:16px;height:24px;flex:none}\n.dlc-zs-glass .f{fill:none;stroke:var(--g2);stroke-width:1.2}\n.dlc-zs-glass .s{fill:var(--zs-gold)}\n.dlc-zs-glass .m{stroke:var(--zs-gold);stroke-width:1;stroke-dasharray:1.5 2}\n.dlc-zs-weigh{margin-top:10px}\n.dlc-zs-scale{display:block;width:100%;max-width:340px;height:auto;margin:0 auto;overflow:visible;--zs-a:0deg}\n.dlc-zs-scale[data-st=done]{--zs-a:-9deg}.dlc-zs-scale[data-st=defy],.dlc-zs-scale[data-st=fail]{--zs-a:9deg}\n.dlc-zs-post{fill:none;stroke:rgba(236,239,247,.55);stroke-width:1.4}\n.dlc-zs-beamg{transform-box:view-box;transform-origin:120px 14px;transform:rotate(var(--zs-a))}\n.dlc-zs-beam-l{stroke:var(--zs-gold);stroke-width:2.2}\n.dlc-zs-pivot{fill:var(--zs-gold2)}\n.dlc-zs-pan{transform-box:view-box;transform:rotate(calc(var(--zs-a) * -1))}\n.dlc-zs-pan-c{fill:none;stroke:rgba(236,239,247,.5);stroke-width:1}\n.dlc-zs-pan.l .dlc-zs-pan-b{fill:rgba(232,196,104,.45);stroke:var(--zs-gold2);stroke-width:1}\n.dlc-zs-pan.r .dlc-zs-pan-b{fill:rgba(157,120,255,.35);stroke:#C9A2FF;stroke-width:1}\n.dlc-zs-scale[data-st=done] .dlc-zs-pan.l .dlc-zs-pan-b{filter:drop-shadow(0 0 8px var(--zs-gold))}\n.dlc-zs-scale[data-st=defy] .dlc-zs-pan.r .dlc-zs-pan-b,.dlc-zs-scale[data-st=fail] .dlc-zs-pan.r .dlc-zs-pan-b{filter:drop-shadow(0 0 8px var(--zs-violet))}\n.dlc-zs-sides{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:2px}\n.dlc-zs-side span{display:block;font-size:11px;letter-spacing:.3em}\n.dlc-zs-side p{margin:4px 0 0;font-size:12.5px;line-height:1.6;color:var(--zs-txt2)}\n.dlc-zs-side[data-k=gain] span{color:var(--zs-gold2)}.dlc-zs-side[data-k=loss]{text-align:right}.dlc-zs-side[data-k=loss] span{color:#C9A2FF}\n.dlc-zs-decree[data-st=done] .dlc-zs-side[data-k=gain] p{color:var(--zs-txt)}\n.dlc-zs-decree[data-st=defy] .dlc-zs-side[data-k=loss] p,.dlc-zs-decree[data-st=fail] .dlc-zs-side[data-k=loss] p{color:var(--zs-txt)}\n.dlc-zs-decree[data-st=done] .dlc-zs-side[data-k=loss],.dlc-zs-decree[data-st=defy] .dlc-zs-side[data-k=gain],.dlc-zs-decree[data-st=fail] .dlc-zs-side[data-k=gain]{opacity:.45}\n/* Reward */\n.dlc-zs-shaft{position:absolute;left:24%;top:0;width:150px;height:82%;margin-left:-75px;z-index:0;pointer-events:none;opacity:.6;\n  background:linear-gradient(180deg,#FFFFFF 0%,var(--g2) 10%,color-mix(in srgb,var(--g) 55%,transparent) 42%,transparent 90%);\n  -webkit-mask:linear-gradient(90deg,transparent,#000 38%,#000 62%,transparent);mask:linear-gradient(90deg,transparent,#000 38%,#000 62%,transparent)}\n.dlc-zs-motes{position:absolute;left:24%;top:0;width:150px;height:80%;margin-left:-75px;z-index:1;pointer-events:none}\n.dlc-zs-motes i{position:absolute;top:0;width:2px;height:2px;background:var(--g2);box-shadow:0 0 6px var(--g2);opacity:0}\n.dlc-zs-givers{display:inline-flex;gap:2px}\n.dlc-zs-giver-sg{width:20px;height:20px}\n.dlc-zs-giver{color:var(--g2);font-weight:600;letter-spacing:.06em}\n.dlc-zs-gift{position:relative;z-index:2;display:grid;grid-template-columns:minmax(120px,44%) minmax(0,1fr);gap:12px;align-items:center;padding:4px 16px 10px}\n@container (max-width:420px){.dlc-zs-gift{grid-template-columns:1fr}.dlc-zs-shaft,.dlc-zs-motes{left:50%}}\n@container (max-width:390px){.dlc-zs-art[data-k=soul]{max-width:176px}}\n.dlc-zs-gift-art{display:grid;place-items:center;min-height:96px}\n.dlc-zs-art{display:block;width:100%;max-width:200px;height:auto;overflow:visible}\n.dlc-zs-art-fall{stroke:var(--g2);stroke-width:1.4;opacity:.8}\n.dlc-zs-ring{fill:none;stroke:var(--c1);stroke-width:7}\n.dlc-zs-ring-glow{fill:none;stroke:var(--g);stroke-width:18;opacity:.32;filter:blur(5px)}\n.dlc-zs-ring-hi{fill:none;stroke:rgba(255,255,255,.55);stroke-width:1}\n.dlc-zs-art[data-k=bone] .dlc-zs-slot{fill:none;stroke:var(--g2);stroke-width:1;stroke-dasharray:3 3;opacity:.6}\n.dlc-zs-bone path{fill:#F3EBD7;stroke:var(--g2);stroke-width:1.2;filter:drop-shadow(0 0 8px var(--g))}\n.dlc-zs-bone .v{fill:none;stroke:var(--g);stroke-width:1.2;filter:none}\n.dlc-zs-coins{position:relative;height:96px}\n.dlc-zs-coins svg{position:absolute;inset:0;width:100%;height:100%}\n.dlc-zs-coins ellipse{fill:#E8C468;stroke:#FFF0C2;stroke-width:1}\n.dlc-zs-coins i{position:absolute;top:8%;width:10px;height:4px;background:#F3D98A;box-shadow:0 0 6px #E8C468;opacity:.8;transform:rotate(20deg)}\n.dlc-zs-soul-ped-g{fill:none;stroke:var(--g);stroke-width:10;opacity:.22;filter:blur(4px)}\n.dlc-zs-soul-ped{fill:color-mix(in srgb,var(--g) 14%,transparent);stroke:var(--g2);stroke-width:1.1;opacity:.82}\n.dlc-zs-soul-ped2{fill:none;stroke:var(--zs-gold);stroke-width:.9;stroke-dasharray:4 3;opacity:.65}\n.dlc-zs-soul-glow{fill:var(--g);opacity:.22;filter:blur(7px)}\n.dlc-zs-soul-r1,.dlc-zs-soul-r2,.dlc-zs-soul-gem{transform-box:view-box;transform-origin:80px 46px}\n.dlc-zs-soul-wl{transform-box:view-box;transform-origin:76px 56px}\n.dlc-zs-soul-wr{transform-box:view-box;transform-origin:84px 56px}\n.dlc-zs-soul-o1{fill:none;stroke:var(--g2);stroke-width:1.15;stroke-dasharray:15 4 2 4;opacity:.88}\n.dlc-zs-soul-ticks{fill:none;stroke:var(--zs-gold2);stroke-width:1.1;opacity:.85}\n.dlc-zs-soul-o2{fill:none;stroke:var(--g);stroke-width:1;stroke-dasharray:5 3;opacity:.8}\n.dlc-zs-soul-hex{fill:color-mix(in srgb,var(--g) 10%,transparent);stroke:var(--g2);stroke-width:.85;opacity:.58}\n.dlc-zs-soul-w1{fill:color-mix(in srgb,var(--g2) 28%,transparent);stroke:var(--g2);stroke-width:1.05;filter:drop-shadow(0 0 5px var(--g))}\n.dlc-zs-soul-w2{fill:color-mix(in srgb,var(--g) 22%,transparent);stroke:var(--g);stroke-width:.95;opacity:.88}\n.dlc-zs-soul-body{fill:color-mix(in srgb,var(--g) 36%,#0A0F1E);stroke:var(--g2);stroke-width:1.35;filter:drop-shadow(0 0 9px var(--g))}\n.dlc-zs-soul-cut{fill:none;stroke:rgba(255,255,255,.55);stroke-width:.8}\n.dlc-zs-soul-core{fill:var(--zs-gold2);stroke:#FFFFFF;stroke-width:.8;opacity:.92}\n.dlc-zs-soul-dot{fill:#FFFFFF}\n.dlc-zs-soul-sparks circle{fill:var(--zs-gold2);opacity:.6;filter:drop-shadow(0 0 3px var(--g2))}\n.dlc-zs-boon{width:84px;height:84px;filter:drop-shadow(0 0 12px var(--g))}\n.dlc-zs-gift-tag{display:inline-block;font-size:11px;letter-spacing:.24em;color:var(--g2);padding-bottom:4px;border-bottom:1px solid var(--g)}\n.dlc-zs-gift-name{margin:8px 0 6px;font-size:clamp(15px,4.4cqw,19px);line-height:1.5;font-weight:700;color:#FFFFFF}\n.dlc-zs-gift-num{display:flex;align-items:flex-end;flex-wrap:wrap;gap:6px 12px}\n.dlc-zs-gift-num em{font-style:normal;font-family:var(--dlp-mono,ui-monospace,monospace);font-size:13px;color:var(--zs-gold2);padding-bottom:4px}\n.dlc-zs-gift-path{display:block;margin-top:8px;font-family:var(--dlp-mono,ui-monospace,monospace);font-size:11px;color:var(--zs-txt2);overflow-wrap:anywhere;background:none;padding:0}\n.dlc-zs-odo{display:inline-flex;align-items:flex-end;gap:2px;font:700 clamp(28px,9cqw,42px)/1 var(--dlp-mono,ui-monospace,monospace);font-variant-numeric:tabular-nums;color:#FFF6DC;text-shadow:0 0 14px var(--g)}\n.dlc-zs-odo-c{display:inline-block;height:1em;overflow:hidden;padding:2px .06em;box-sizing:content-box;background:linear-gradient(180deg,rgba(255,255,255,.1),transparent 45%,rgba(0,0,0,.3));box-shadow:inset 0 0 0 1px rgba(232,196,104,.38)}\n.dlc-zs-odo-c[data-lead]{display:none}\n.dlc-zs-odo-s{display:flex;flex-direction:column;transform:translateY(calc(var(--z) * -1em))}\n.dlc-zs-odo-s span{display:block;height:1em;line-height:1em}\n.dlc-zs-odo small{font-size:.38em;margin-left:4px;padding-bottom:4px;color:var(--zs-gold2)}\n/* Ket cuc */\n.dlc-zs-end{padding-bottom:4px;text-align:center}\n.dlc-zs-end[data-kind=smite]{background:radial-gradient(60% 50% at 50% 0,rgba(201,162,255,.28),transparent 70%),linear-gradient(180deg,#120B22,#05040A)}\n.dlc-zs-end[data-kind=puppet]{background:radial-gradient(70% 60% at 50% 10%,rgba(232,196,104,.3),transparent 70%),linear-gradient(180deg,#1A1408,#07060A)}\n.dlc-zs-end-art{position:absolute;left:0;top:0;width:100%;height:150px;z-index:0;pointer-events:none}\n.dlc-zs-bolt{fill:none;stroke:#FFFFFF;stroke-width:2}\n.dlc-zs-bolt-g{fill:none;stroke:#C9A2FF;stroke-width:10;opacity:.4;filter:blur(4px)}\n.dlc-zs-string{fill:none;stroke:var(--zs-gold2);stroke-width:1;opacity:.7}\n.dlc-zs-cage{fill:none;stroke:var(--zs-gold);stroke-width:1.4;opacity:.55}\n.dlc-zs-judges{position:relative;z-index:2;display:flex;justify-content:center;gap:10px;padding:16px 12px 0}\n.dlc-zs-judges .dlc-zs-sg{width:26px;height:26px}\n.dlc-zs-end[data-kind=smite] .dlc-zs-judges .zs-sg-poly{fill:#FFFFFF;fill-opacity:.85}\n.dlc-zs-end-k{position:relative;z-index:2;margin-top:24px;font-size:12px;letter-spacing:.42em;color:var(--zs-txt2)}\n.dlc-zs-end-t{position:relative;z-index:2;margin:8px 0 4px;font-size:clamp(30px,10cqw,52px);line-height:1.15;letter-spacing:.32em;text-indent:.32em;font-weight:800}\n.dlc-zs-end[data-kind=smite] .dlc-zs-end-t{color:#F4EEFF;text-shadow:0 0 18px rgba(201,162,255,.9),0 0 2px #FFFFFF}\n.dlc-zs-end[data-kind=puppet] .dlc-zs-end-t{color:var(--zs-gold2);text-shadow:0 0 18px rgba(232,196,104,.85)}\n.dlc-zs-end-m{position:relative;z-index:2;display:grid;grid-template-columns:auto minmax(0,1fr);gap:4px 12px;margin:14px 16px 4px;font-size:13px;line-height:1.6;text-align:left}\n.dlc-zs-end-m dt{color:var(--zs-txt2);letter-spacing:.2em}.dlc-zs-end-m dd{margin:0}\n.dlc-zs-end .dlc-zs-body{text-align:left}\n.dlc-zs-end-f{position:relative;z-index:2;padding:6px 16px 14px;font-size:12px;letter-spacing:.14em;color:var(--zs-txt2)}\n\n/* ───── Trang thanh trang thai ───── */\n.dlc-zsp{position:relative;isolation:isolate;overflow:hidden;container-type:inline-size;padding:16px 14px 16px;color:var(--zs-txt);font-family:var(--dlp-serif,serif);\n  background:radial-gradient(90% 40% at 50% 0,rgba(95,216,234,.14),transparent 70%),radial-gradient(70% 40% at 100% 40%,rgba(157,120,255,.12),transparent 70%),linear-gradient(180deg,#0E1630,#05070F 60%)}\n.dlc-zsp::before{content:'';position:absolute;left:0;right:0;top:0;height:1px;background:linear-gradient(90deg,transparent,var(--zs-gold),#FFFFFF,var(--zs-gold),transparent)}\n.dlc-zsp-end{margin:-16px -14px 14px;padding:10px 14px;display:grid;gap:3px}\n.dlc-zsp-end[data-kind=smite]{background:linear-gradient(90deg,#2A1A48,#120B22);color:#E9DEFF}\n.dlc-zsp-end[data-kind=puppet]{background:linear-gradient(90deg,#4A3812,#1A1408);color:var(--zs-gold2)}\n.dlc-zsp-end b{font-size:15px;letter-spacing:.36em}.dlc-zsp-end span{font-size:12px;line-height:1.5}\n.dlc-zsp-k{font-size:11px;letter-spacing:.3em;color:var(--zs-txt2)}\n.dlc-zsp h4{margin:3px 0 4px;font-size:22px;letter-spacing:.14em;color:#FFFFFF}\n.dlc-zsp h4 small{margin-left:4px;font-size:13px;color:var(--zs-gold);letter-spacing:.08em;font-weight:400}\n.dlc-zsp-obs{display:flex;align-items:baseline;flex-wrap:wrap;gap:4px 10px;font-size:12px}\n.dlc-zsp-obs b{color:var(--zs-gold2);letter-spacing:.2em;padding:2px 8px;border:1px solid rgba(232,196,104,.5)}\n.dlc-zsp-obs span{color:var(--zs-txt2)}\n.dlc-zsp-warn p{margin:10px 0 0;padding:6px 10px;font-size:12px;line-height:1.55;border-left:2px solid var(--zs-violet);background:linear-gradient(90deg,rgba(157,120,255,.18),transparent);color:#E6DCFF}\n.dlc-zsp-chart{display:block;width:100%;height:auto;margin:10px 0 2px;overflow:visible}\n.dlc-zsp-star{fill:#FFFFFF;opacity:.55}\n.dlc-zsp-arc{fill:none;stroke:rgba(232,196,104,.55);stroke-width:1}\n.dlc-zsp-arc2{fill:none;stroke:rgba(232,196,104,.18);stroke-width:1;stroke-dasharray:2 4}\n.dlc-zsp-seat{stroke:rgba(232,196,104,.4);stroke-width:1.2}\n.dlc-zsp-ray{fill:none;stroke:var(--g);stroke-width:var(--w);stroke-opacity:var(--o)}\n.dlc-zsp-ray[data-neg]{stroke-dasharray:3 4}\n.dlc-zsp-mirror{fill:rgba(95,216,234,.14);stroke:rgba(95,216,234,.55);stroke-width:1}\n.dlc-zsp-you{fill:#FFFFFF}\n.dlc-zsp-you-r{fill:none;stroke:var(--zs-gold);stroke-width:.8;opacity:calc(.6 - var(--i) * .1)}\n.dlc-zsp-you-t{font-size:9px;fill:var(--zs-txt2);letter-spacing:.2em}\n.dlc-zsp-name{font-size:9px;fill:var(--g);letter-spacing:.04em;paint-order:stroke;stroke:#070A16;stroke-width:3px;stroke-linejoin:round}\n.dlc-zsp-god .dlc-zs-sg{filter:drop-shadow(0 0 4px var(--g))}\n.dlc-zsp-meters{display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-top:8px}\n@container (max-width:380px){.dlc-zsp-meters{grid-template-columns:1fr}}\n.dlc-zsp-v{display:flex;align-items:baseline;gap:9px;margin-bottom:7px}\n.dlc-zsp-v span{font-size:12px;letter-spacing:.3em;color:var(--zs-txt2)}\n.dlc-zsp-v b{font-family:var(--dlp-mono,ui-monospace,monospace);font-size:26px;line-height:1;color:#FFFFFF;font-variant-numeric:tabular-nums}\n.dlc-zsp-v em{font-style:normal;font-size:13px;letter-spacing:.14em;color:var(--zs-gold2)}\n.dlc-zsp-v[data-k=fav] em{color:var(--zs-cyan)}\n.dlc-zsp-eyes{display:grid;grid-template-columns:repeat(10,1fr);gap:3px}\n.dlc-zsp-eyes svg{width:100%;height:auto;overflow:visible}\n.dlc-zsp-eyes .l{fill:rgba(232,196,104,.2);stroke:var(--zs-gold);stroke-width:1.2}\n.dlc-zsp-eyes .p{fill:var(--zs-gold2)}\n.dlc-zsp-eyes .c{fill:none;stroke:rgba(154,166,192,.5);stroke-width:1.2}\n.dlc-zsp-eyes svg[data-open]{transform-box:fill-box;transform-origin:center}\n.dlc-zsp-fav-bar{position:relative;height:12px;background:linear-gradient(90deg,#2A1240 0%,#5A2F98 15%,#3D7FC0 40%,#5FD8EA 60%,#E8C468 76%,#FFF0C2 90%,#FFFFFF 100%);box-shadow:inset 0 0 0 1px rgba(255,255,255,.15)}\n.dlc-zsp-fav-cage{position:absolute;left:90%;right:0;top:-3px;bottom:-3px;background:repeating-linear-gradient(90deg,rgba(5,7,15,.75) 0 1px,transparent 1px 5px)}\n.dlc-zsp-fav-m{position:absolute;left:var(--v);top:-5px;bottom:-5px;width:2px;margin-left:-1px;background:#FFFFFF;box-shadow:0 0 8px #FFFFFF}\n.dlc-zsp-ticks{position:relative;height:26px;margin-top:3px;font-size:10px;color:var(--zs-txt2)}\n.dlc-zsp-ticks i{position:absolute;top:0;left:var(--x);width:1px;height:5px;background:rgba(236,239,247,.35)}\n.dlc-zsp-ticks span{position:absolute;top:8px;left:var(--x);transform:translateX(-50%);white-space:nowrap}\n.dlc-zsp-ticks span[data-at=\"0\"]{transform:none}.dlc-zsp-ticks span[data-at=\"90\"]{transform:translateX(-70%)}\n.dlc-zsp-ticks span[data-on]{color:#FFFFFF}\n.dlc-zsp-ticks span:not([data-on]){display:none}\n.dlc-zsp-sec{margin-top:18px}\n.dlc-zsp-sec h5{display:flex;align-items:baseline;gap:10px;margin:0 0 6px;font-size:13px;letter-spacing:.3em;color:var(--zs-gold2);font-weight:600}\n.dlc-zsp-sec h5 span{font-family:var(--dlp-mono,ui-monospace,monospace);font-size:11px;letter-spacing:.04em;color:var(--zs-txt2);font-weight:400}\n.dlc-zsp-gods,.dlc-zsp-orders,.dlc-zsp-gifts{list-style:none;margin:0;padding:0}\n.dlc-zsp-gods li{display:grid;grid-template-columns:28px minmax(0,1fr) 74px;gap:10px;align-items:start;padding:9px 0;border-top:1px solid rgba(236,239,247,.07)}\n.dlc-zsp-gsg{width:28px;height:28px;filter:drop-shadow(0 0 4px var(--g))}\n.dlc-zsp-g-hd{display:flex;align-items:baseline;flex-wrap:wrap;gap:2px 8px}\n.dlc-zsp-g-hd b{font-size:14px;color:var(--g);letter-spacing:.06em}\n.dlc-zsp-g-hd small{font-size:11px;color:var(--zs-txt2)}\n.dlc-zsp-mood{margin:2px 0 0;font-size:12px;color:var(--g2);font-style:italic}\n.dlc-zsp-taste{margin:2px 0 0;font-size:12px;line-height:1.5;color:var(--zs-txt2)}\n.dlc-zsp-att{position:relative;height:16px;margin-top:4px;background:linear-gradient(90deg,transparent calc(50% - .5px),rgba(236,239,247,.4) calc(50% - .5px) calc(50% + .5px),transparent calc(50% + .5px)),rgba(236,239,247,.06)}\n.dlc-zsp-att i{position:absolute;top:5px;height:6px;left:50%;width:var(--a);background:var(--g)}\n.dlc-zsp-att[data-neg] i{left:auto;right:50%;background:repeating-linear-gradient(90deg,var(--g) 0 3px,transparent 3px 5px)}\n.dlc-zsp-att b{position:absolute;top:16px;left:0;right:0;text-align:center;font:600 10.5px/1.4 var(--dlp-mono,ui-monospace,monospace);color:var(--zs-txt2)}\n.dlc-zsp-orders li{display:grid;grid-template-columns:12px minmax(0,1fr);gap:10px;padding:9px 0;border-top:1px solid rgba(236,239,247,.07)}\n.dlc-zsp-os{width:10px;height:10px;margin-top:5px;border:1.5px solid var(--zs-cyan);transform:rotate(45deg)}\n.dlc-zsp-orders li[data-st=done] .dlc-zsp-os{background:var(--zs-gold);border-color:var(--zs-gold2)}\n.dlc-zsp-orders li[data-st=defy] .dlc-zsp-os,.dlc-zsp-orders li[data-st=fail] .dlc-zsp-os{border-color:#C9A2FF;border-style:dashed}\n.dlc-zsp-o-hd{display:flex;align-items:baseline;flex-wrap:wrap;gap:2px 8px}\n.dlc-zsp-o-hd b{font-size:14px;color:#FFFFFF}\n.dlc-zsp-o-hd small{font-size:11px;color:var(--g)}\n.dlc-zsp-o-hd em{margin-left:auto;font-style:normal;font-size:11px;letter-spacing:.14em;color:var(--zs-cyan)}\n.dlc-zsp-orders li[data-st=done] .dlc-zsp-o-hd em{color:var(--zs-gold2)}\n.dlc-zsp-orders li[data-st=defy] .dlc-zsp-o-hd em,.dlc-zsp-orders li[data-st=fail] .dlc-zsp-o-hd em{color:#C9A2FF}\n.dlc-zsp-orders p{margin:3px 0 0;font-size:12.5px;line-height:1.55;color:var(--zs-txt)}\n.dlc-zsp-o-ft{display:flex;flex-wrap:wrap;gap:2px 12px;color:var(--zs-txt2) !important;font-size:11.5px !important}\n.dlc-zsp-o-ft i{font-style:normal;margin-right:4px;color:var(--zs-gold)}\n.dlc-zsp-o-ft span[data-k=loss] i{color:#C9A2FF}\n.dlc-zsp-gifts li{display:grid;grid-template-columns:20px minmax(0,1fr);gap:10px;padding:9px 0;border-top:1px solid rgba(236,239,247,.07)}\n.dlc-zsp-gi{width:20px;height:20px;margin-top:1px;fill:none;stroke:var(--g);stroke-width:1.4}\n.dlc-zsp-gi[data-k=coin]{stroke:var(--zs-gold)}\n.dlc-zsp-gi[data-k=soul]{stroke:var(--g2)}\n.dlc-zsp-gf-hd{display:flex;align-items:baseline;gap:8px}\n.dlc-zsp-gf-hd b{font-size:13.5px;color:#FFFFFF;line-height:1.5}\n.dlc-zsp-gf-hd time{margin-left:auto;flex:none;font-family:var(--dlp-mono,ui-monospace,monospace);font-size:10.5px;color:var(--zs-txt2)}\n.dlc-zsp-gifts p{margin:2px 0 0;display:flex;flex-wrap:wrap;gap:2px 10px;font-size:11.5px;color:var(--g)}\n.dlc-zsp-gifts code{font-family:var(--dlp-mono,ui-monospace,monospace);color:var(--zs-txt2);background:none;padding:0;overflow-wrap:anywhere}\n.dlc-zsp-none{margin:4px 0 0;font-size:12px;color:var(--zs-txt2)}\n/* Thanh day */\n.dlc-zsd{display:inline-flex;align-items:center;gap:5px;font:600 12px/1 var(--dlp-mono,ui-monospace,monospace);color:var(--zs-txt)}\n.dlc-zsd-eye{width:22px;height:15px;overflow:visible}\n.dlc-zsd-eye .l{fill:rgba(232,196,104,.15);stroke:var(--zs-gold);stroke-width:1.4}\n.dlc-zsd-eye .i{fill:none;stroke:var(--zs-cyan);stroke-width:1.2}\n.dlc-zsd-eye .p{fill:var(--zs-gold2)}\n.dlc-zsd[data-gz=\"3\"] .dlc-zsd-eye .l,.dlc-zsd[data-gz=\"4\"] .dlc-zsd-eye .l{fill:rgba(232,196,104,.45);filter:drop-shadow(0 0 4px var(--zs-gold))}\n.dlc-zsd[data-end] .dlc-zsd-eye .l{stroke:#8A7FA8;fill:none}\n.dlc-zsd b[data-k=n]{color:var(--zs-gold2)}.dlc-zsd i{font-style:normal;color:var(--zs-txt2)}\n\n/* ───── Hieu ung dong ───── */\n[data-dlp-motion=full] .dlc-zs-sky i{animation:dlcZsTwinkle 4.5s ease-in-out infinite;animation-delay:var(--d)}\n[data-dlp-motion=full] .dlc-zs-pillars i{animation:dlcZsPillar 5s ease-in-out infinite;animation-delay:calc(var(--i) * -1.3s)}\n[data-dlp-motion=full] .dlc-zs-oracle[data-play] .dlc-zs-pillars i{animation:dlcZsDrop .8s cubic-bezier(.3,.7,.2,1) both,dlcZsPillar 5s ease-in-out infinite;transform-origin:top;\n  animation-delay:calc(var(--dlc-t,0s) + var(--i) * .12s),calc(var(--dlc-t,0s) + .9s + var(--i) * -1.3s)}\n[data-dlp-motion=full] .dlc-zs-seat .dlc-zs-sg{animation:dlcZsSpin 30s linear infinite}\n[data-dlp-motion=full] .dlc-zs-oracle[data-play] .dlc-zs-seat{animation:dlcZsSeat .7s cubic-bezier(.2,.8,.3,1.3) both;animation-delay:calc(var(--dlc-t,0s) + .2s + var(--i) * .12s)}\n[data-dlp-motion=full] .dlc-zs-oracle[data-play] .dlc-zs-msg{animation:dlcZsFall .7s cubic-bezier(.2,.7,.2,1) both;animation-delay:calc(var(--dlc-t,0s) + .7s + var(--i) * .35s)}\n[data-dlp-motion=full] .dlc-zs-oracle[data-play] .dlc-zs-msg::before{animation:dlcZsStreak .7s ease-out both;animation-delay:calc(var(--dlc-t,0s) + .7s + var(--i) * .35s)}\n[data-dlp-motion=full] .dlc-zs-oracle[data-writing] .dlc-zs-msg:last-child .dlc-zs-msg-sg{animation:dlcZsBlink 1s steps(2) infinite}\n[data-dlp-motion=full] .dlc-zs-decree[data-play] .dlc-zs-chains{animation:dlcZsChain .6s ease-out both;animation-delay:var(--dlc-t,0s);transform-origin:top}\n[data-dlp-motion=full] .dlc-zs-decree[data-play] .dlc-zs-tablet{animation:dlcZsDescend .9s cubic-bezier(.2,.8,.3,1.15) both;animation-delay:calc(var(--dlc-t,0s) + .2s)}\n[data-dlp-motion=full] .dlc-zs-decree .dlc-zs-chains i{animation:dlcZsLinks 1.2s linear infinite}\n[data-dlp-motion=full] .dlc-zs-scale[data-st=live]{animation:dlcZsSwing 3.2s ease-in-out infinite alternate}\n[data-dlp-motion=full] .dlc-zs-decree[data-play] .dlc-zs-scale:not([data-st=live]){animation:dlcZsSettle 1.8s cubic-bezier(.3,1.6,.4,1) both;animation-delay:calc(var(--dlc-t,0s) + 1s)}\n[data-dlp-motion=full] .dlc-zs-glass[data-st=live] .m{animation:dlcZsSand .6s linear infinite}\n[data-dlp-motion=full] .dlc-zs-decree[data-st=live] .dlc-zs-tab-sg{animation:dlcZsSpin 18s linear infinite}\n[data-dlp-motion=full] .dlc-zs-shaft{animation:dlcZsBreathe 3.6s ease-in-out infinite}\n[data-dlp-motion=full] .dlc-zs-reward[data-play] .dlc-zs-shaft{animation:dlcZsSlam .7s cubic-bezier(.7,0,.2,1) both,dlcZsBreathe 3.6s ease-in-out infinite;transform-origin:top;\n  animation-delay:var(--dlc-t,0s),calc(var(--dlc-t,0s) + .8s)}\n[data-dlp-motion=full] .dlc-zs-motes i{animation:dlcZsMote 2.6s linear infinite;animation-delay:calc(var(--i) * -.19s)}\n[data-dlp-motion=full] .dlc-zs-reward[data-play] .dlc-zs-art[data-k=ring]{animation:dlcZsRingIn 1.1s cubic-bezier(.2,.8,.25,1.2) both;animation-delay:calc(var(--dlc-t,0s) + .45s)}\n[data-dlp-motion=full] .dlc-zs-reward[data-play] .dlc-zs-ring{animation:dlcZsRingTone 1.4s ease-in-out both;animation-delay:calc(var(--dlc-t,0s) + 1.3s)}\n[data-dlp-motion=full] .dlc-zs-ring-glow{animation:dlcZsGlow 2.4s ease-in-out infinite}\n[data-dlp-motion=full] .dlc-zs-reward[data-play] .dlc-zs-bone{animation:dlcZsSlot 1.2s cubic-bezier(.2,.8,.3,1.2) both;animation-delay:calc(var(--dlc-t,0s) + .5s)}\n[data-dlp-motion=full] .dlc-zs-coins i{animation:dlcZsCoin 1.8s cubic-bezier(.5,0,.8,.6) infinite;animation-delay:calc(var(--i) * -.21s)}\n[data-dlp-motion=full] .dlc-zs-soul-r1{animation:dlcZsSpin 22s linear infinite}\n[data-dlp-motion=full] .dlc-zs-soul-r2{animation:dlcZsSpinRev 15s linear infinite}\n[data-dlp-motion=full] .dlc-zs-soul-glow{animation:dlcZsGlow 2.6s ease-in-out infinite}\n[data-dlp-motion=full] .dlc-zs-soul-gem{animation:dlcZsSoulFloat 3.4s ease-in-out infinite}\n[data-dlp-motion=full] .dlc-zs-reward[data-play] .dlc-zs-soul-gem{animation:dlcZsSoulAwake 1.1s cubic-bezier(.2,.85,.28,1.25) both,dlcZsSoulFloat 3.4s ease-in-out infinite;\n  animation-delay:calc(var(--dlc-t,0s) + .4s),calc(var(--dlc-t,0s) + 1.5s)}\n[data-dlp-motion=full] .dlc-zs-reward[data-play] .dlc-zs-soul-wl{animation:dlcZsWingL 1.05s cubic-bezier(.2,.85,.25,1.18) both;animation-delay:calc(var(--dlc-t,0s) + .52s)}\n[data-dlp-motion=full] .dlc-zs-reward[data-play] .dlc-zs-soul-wr{animation:dlcZsWingR 1.05s cubic-bezier(.2,.85,.25,1.18) both;animation-delay:calc(var(--dlc-t,0s) + .52s)}\n[data-dlp-motion=full] .dlc-zs-soul-sparks circle{animation:dlcZsSoulRise 2.6s ease-out infinite;animation-delay:calc(var(--i) * -.32s)}\n[data-dlp-motion=full] .dlc-zs-boon{animation:dlcZsSpin 24s linear infinite}\n[data-dlp-motion=full] .dlc-zs-reward[data-play] .dlc-zs-odo-s{animation:dlcZsRoll calc(1.3s + var(--i) * .22s) cubic-bezier(.2,.7,.1,1) both;animation-delay:calc(var(--dlc-t,0s) + 1.1s)}\n[data-dlp-motion=full] .dlc-zs-reward[data-play] .dlc-zs-gift-num em{animation:dlcZsPop .5s cubic-bezier(.2,.9,.3,1.5) both;animation-delay:calc(var(--dlc-t,0s) + 2.6s)}\n[data-dlp-motion=full] .dlc-zs-end[data-kind=smite] .dlc-zs-bolt,[data-dlp-motion=full] .dlc-zs-end[data-kind=smite] .dlc-zs-bolt-g{animation:dlcZsBolt 3.4s steps(1) infinite}\n[data-dlp-motion=full] .dlc-zs-end[data-kind=smite][data-play] .dlc-zs-judges span{animation:dlcZsJudge .5s ease-out both;animation-delay:calc(var(--dlc-t,0s) + var(--i) * .14s)}\n[data-dlp-motion=full] .dlc-zs-end[data-kind=puppet] .dlc-zs-string{stroke-dasharray:240;animation:dlcZsString 2.4s ease-out both;animation-delay:calc(var(--dlc-t,0s) + var(--i) * .15s)}\n[data-dlp-motion=full] .dlc-zs-end[data-kind=puppet] .dlc-zs-cage{animation:dlcZsBreathe 3s ease-in-out infinite}\n[data-dlp-motion=reduced] .dlc-zs[data-play] .dlc-zs-feed,[data-dlp-motion=reduced] .dlc-zs[data-play] .dlc-zs-tablet,[data-dlp-motion=reduced] .dlc-zs[data-play] .dlc-zs-gift{animation:dlcZsFade .5s ease-out both}\n.dlc-zsp[data-m=full] .dlc-zsp-star{animation:dlcZsTwinkle 5s ease-in-out infinite;animation-delay:var(--d)}\n.dlc-zsp[data-m=full] .dlc-zsp-ray{stroke-dasharray:2 5;animation:dlcZsFlow 1.6s linear infinite;animation-delay:calc(var(--i) * -.2s)}\n.dlc-zsp[data-m=full] .dlc-zsp-ray[data-neg]{stroke-dasharray:3 4;animation-duration:2.6s}\n.dlc-zsp[data-m=full] .dlc-zsp-you-r{transform-box:fill-box;transform-origin:center;animation:dlcZsRipple 3s ease-out infinite;animation-delay:calc(var(--i) * -.6s)}\n.dlc-zsp[data-m=full] .dlc-zsp-eyes svg[data-open]{animation:dlcZsLid 6s ease-in-out infinite;animation-delay:calc(var(--i) * -.61s)}\n.dlc-zsd[data-m=full] .dlc-zsd-eye .i{transform-box:fill-box;transform-origin:center;animation:dlcZsSpin 9s linear infinite}\n@keyframes dlcZsTwinkle{0%,100%{opacity:.15}50%{opacity:.8}}\n@keyframes dlcZsPillar{0%,100%{opacity:.26}50%{opacity:.45}}\n@keyframes dlcZsDrop{from{transform:scaleY(0);opacity:0}to{transform:none;opacity:.34}}\n@keyframes dlcZsSpin{to{transform:rotate(360deg)}}\n@keyframes dlcZsSeat{from{transform:translateY(-26px) scale(.6);opacity:0}to{transform:translateY(var(--y));opacity:1}}\n@keyframes dlcZsFall{from{transform:translate(18px,-16px);opacity:0;filter:blur(3px)}to{transform:none;opacity:1;filter:none}}\n@keyframes dlcZsStreak{from{transform:scaleY(0);transform-origin:top}to{transform:none}}\n@keyframes dlcZsBlink{50%{opacity:.3}}\n@keyframes dlcZsChain{from{transform:scaleY(0)}to{transform:none}}\n@keyframes dlcZsDescend{from{transform:translateY(-34px);opacity:0}to{transform:none;opacity:1}}\n@keyframes dlcZsLinks{to{background-position:0 7px}}\n@keyframes dlcZsSwing{from{--zs-a:-6deg}to{--zs-a:6deg}}\n@keyframes dlcZsSettle{from{--zs-a:0deg}}\n@keyframes dlcZsSand{to{stroke-dashoffset:-7}}\n@keyframes dlcZsBreathe{0%,100%{opacity:.48}50%{opacity:.72}}\n@keyframes dlcZsSlam{from{transform:scaleY(0);opacity:1;filter:brightness(2)}to{transform:none;opacity:.6;filter:none}}\n@keyframes dlcZsMote{0%{transform:translateY(0);opacity:0}15%{opacity:1}100%{transform:translateY(150px);opacity:0}}\n@keyframes dlcZsRingIn{from{transform:translateY(-60px) scale(.5);opacity:0}70%{opacity:1}to{transform:none;opacity:1}}\n@keyframes dlcZsRingTone{0%{stroke:var(--c0)}45%{stroke:#FFFFFF;stroke-width:9}100%{stroke:var(--c1)}}\n@keyframes dlcZsGlow{0%,100%{opacity:.25}50%{opacity:.5}}\n@keyframes dlcZsSlot{from{transform:translate(0,-40px) rotate(-12deg);opacity:0}to{transform:none;opacity:1}}\n@keyframes dlcZsCoin{0%{transform:translateY(0) rotate(20deg);opacity:0}10%{opacity:1}100%{transform:translateY(70px) rotate(380deg);opacity:0}}\n@keyframes dlcZsSpinRev{to{transform:rotate(-360deg)}}\n@keyframes dlcZsSoulFloat{0%,100%{transform:translateY(0)}50%{transform:translateY(-3.5px)}}\n@keyframes dlcZsSoulAwake{0%{transform:translateY(14px) scale(.35);opacity:0;filter:brightness(2)}65%{opacity:1;filter:brightness(1.35)}100%{transform:none;opacity:1;filter:none}}\n@keyframes dlcZsWingL{0%{transform:rotate(28deg) scale(.42);opacity:0}100%{transform:none;opacity:1}}\n@keyframes dlcZsWingR{0%{transform:rotate(-28deg) scale(.42);opacity:0}100%{transform:none;opacity:1}}\n@keyframes dlcZsSoulRise{0%{transform:translateY(6px);opacity:0}22%{opacity:.95}100%{transform:translateY(-38px);opacity:0}}\n@keyframes dlcZsRoll{from{transform:translateY(calc(var(--a) * -1em))}}\n@keyframes dlcZsPop{from{transform:scale(.4);opacity:0}to{transform:none;opacity:1}}\n@keyframes dlcZsBolt{0%,100%{opacity:.9}6%{opacity:.2}8%{opacity:1}40%{opacity:.85}42%{opacity:.3}44%{opacity:.9}}\n@keyframes dlcZsJudge{from{transform:translateY(-12px);opacity:0}to{transform:none;opacity:1}}\n@keyframes dlcZsString{from{stroke-dashoffset:240}to{stroke-dashoffset:0}}\n@keyframes dlcZsFade{from{opacity:0}to{opacity:1}}\n@keyframes dlcZsFlow{to{stroke-dashoffset:-14}}\n@keyframes dlcZsRipple{0%{transform:scale(.85);opacity:.7}100%{transform:scale(1.15);opacity:.1}}\n@keyframes dlcZsLid{0%,92%,100%{transform:none}95%{transform:scaleY(.12)}}\n\n/* ───── apply: Chu muc cao se phu anh sang than menh len tang cuoi ───── */\nhtml[data-dlc-gaze=\"1\"] ${P}{box-shadow:inset 0 1px 0 rgba(232,196,104,.5),inset 0 44px 40px -40px rgba(232,196,104,.3)}\nhtml[data-dlc-gaze=\"2\"] ${P}{box-shadow:inset 0 1px 0 rgba(255,240,194,.8),inset 0 70px 60px -54px rgba(232,196,104,.42)}\nhtml[data-dlc-gaze=\"2\"] ${P}[data-dlp-motion=full]{animation:dlcZsGaze 5s ease-in-out infinite}\n@keyframes dlcZsGaze{0%,100%{box-shadow:inset 0 1px 0 rgba(255,240,194,.8),inset 0 70px 60px -54px rgba(232,196,104,.42)}50%{box-shadow:inset 0 1px 0 rgba(255,255,255,.95),inset 0 90px 70px -60px rgba(232,196,104,.55)}}\n`;\n\n  return {\n    css,\n    tiers: { 'Chú mục': chuMucTier, 'Thần quyến': thanQuyenTier },\n    blocks: {\n      oracle: { render: oracle }, '神谕': { render: oracle },\n      decree: { render: decree }, '神命': { render: decree },\n      reward: { render: reward }, '神赏': { render: reward },\n      ending: { render: ending }, 'kết_cục': { render: ending }, '结局': { render: ending },\n    },\n    bar: {\n      tab: CORE,\n      when: U.mine,\n      page,\n      dock,\n      iconPath: 'M2 12Q12 2 22 12Q12 22 2 12ZM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z',\n    },\n    apply,\n  };\n}\n\nreturn DLC_PAGE_5(CORE, INFO, DLC_SHARED(CORE, INFO));";

const LOCK_ATTR = 'data-dlc-ended';
const LOCK_BTNS = ['#send_but', '#mes_continue', '#mes_impersonate', '#option_regenerate', '#option_continue', '#option_impersonate', '#chat .last_mes .swipe_right'];
const LOCK_TIP = 'Ván này đã kết thúc. Muốn chơi lại, hãy xóa tầng kết cục trước.';
const LOCK_STYLE = 'dl-end-lock';

function createEndingLock(W, owner, label) {
  const D = W.document;
  let mine = null;
  const table = () => {
    const m = W.__DL_END_LOCK__;
    if (m && typeof m.get === 'function' && typeof m.set === 'function') return m;
    return (W.__DL_END_LOCK__ = new W.Map());
  };
  const ctx = () => { try { return W.SillyTavern && W.SillyTavern.getContext ? W.SillyTavern.getContext() : null; } catch (_) { return null; } };
  function paint() {
    const m = table(), root = D.documentElement, ta = D.getElementById('send_textarea');
    const first = m.size ? m.keys().next().value : null;
    if (first) {
      if (root.getAttribute(LOCK_ATTR) !== first) root.setAttribute(LOCK_ATTR, first);
      let st = D.getElementById(LOCK_STYLE);
      if (!st) { st = D.createElement('style'); st.id = LOCK_STYLE; D.head.appendChild(st); }
      const css = `html[${LOCK_ATTR}] :is(${LOCK_BTNS.join(',')}){display:none !important}`;
      if (st.textContent !== css) st.textContent = css;
      if (ta && !('dlcPlaceholder' in ta.dataset)) { ta.dataset.dlcPlaceholder = ta.placeholder || ''; ta.placeholder = LOCK_TIP; ta.readOnly = true; }
      return;
    }
    root.removeAttribute(LOCK_ATTR);
    const st = D.getElementById(LOCK_STYLE);
    if (st) st.remove();
    if (ta && 'dlcPlaceholder' in ta.dataset) { ta.placeholder = ta.dataset.dlcPlaceholder; delete ta.dataset.dlcPlaceholder; ta.readOnly = false; }
  }
  function set(ending) {
    const m = table();
    const cause = ending ? (ending['Nguyên nhân tử vong'] || ending['死因'] || '') : '';
    if (ending) { mine = { "Nguyên nhân tử vong": cause }; m.set(owner, mine); }
    else { mine = null; m.delete(owner); }
    paint();
  }
  function note() {
    try {
      const why = mine && mine['Nguyên nhân tử vong'] ? ` (${String(mine['Nguyên nhân tử vong']).slice(0, 80)})` : '';
      if (W.toastr && W.toastr.warning) W.toastr.warning(`Ván này đã khép lại${why}, cuộc trò chuyện sẽ không tiếp diễn. Muốn chơi lại, hãy xóa tầng kết cục trước.`, label, { preventDuplicates: true, timeOut: 6000 });
    } catch (_) { /* không có toastr */ }
  }
  function blockKeys(e) {
    if (!mine || e.key !== 'Enter' || e.isComposing) return;
    const ta = D.getElementById('send_textarea');
    if (e.ctrlKey && D.querySelector('#chat .mes_edit_done, #chat .mes_reasoning_edit_done')) {
      const btn = D.querySelector('#chat .mes_edit_done, #chat .mes_reasoning_edit_done');
      if (btn && btn.offsetParent) return;
    }
    if (e.ctrlKey || e.altKey || (D.activeElement === ta && !e.shiftKey)) { e.preventDefault(); e.stopImmediatePropagation(); note(); }
  }
  function blockClicks(e) {
    if (!mine || !e.target || !e.target.closest) return;
    if (e.target.closest(LOCK_BTNS.join(','))) { e.preventDefault(); e.stopImmediatePropagation(); note(); }
  }
  const stopper = (isEndedFn) => (type, _opt, dry) => {
    if (dry || type === 'quiet' || !isEndedFn()) return;
    try { const c = ctx(); if (c && typeof c.stopGeneration === 'function') c.stopGeneration(); } catch (e) { console.warn(`[${label}] Không thể dừng lượt tạo này`, e); }
    note();
  };
  let attached = false;
  function attach(listen, isEndedFn) {
    listen(((typeof window !== 'undefined' && window.tavern_events) || (W && W.tavern_events) || {}).GENERATION_AFTER_COMMANDS || 'GENERATION_AFTER_COMMANDS', stopper(isEndedFn));
    if (typeof W.addEventListener === 'function') W.addEventListener('keydown', blockKeys, true);
    if (D && typeof D.addEventListener === 'function') D.addEventListener('click', blockClicks, true);
    attached = true;
  }
  function detach() {
    if (attached) {
      if (typeof W.removeEventListener === 'function') W.removeEventListener('keydown', blockKeys, true);
      if (D && typeof D.removeEventListener === 'function') D.removeEventListener('click', blockClicks, true);
      attached = false;
    }
    try { set(null); } catch (_) { /* trang chính đã đóng */ }
  }
  return { set, attach, detach, locked: () => !!mine };
}

const NAME = `Đấu La Cốt Lõi · ${CORE}`;
const W = (() => { try { if (window.parent && window.parent !== window && window.parent.document) return window.parent; } catch (_) { /* fallback về window hiện tại */ } return window; })();
const D = W.document;
const GLOBAL = '__DL_CORE_' + CORE + '__';
const EVENTS = {
  CHAT_CHANGED: 'chat_id_changed',
  MESSAGE_RECEIVED: 'message_received',
  MESSAGE_SENT: 'message_sent',
  MESSAGE_SWIPED: 'message_swiped',
  MESSAGE_EDITED: 'message_edited',
  MESSAGE_UPDATED: 'message_updated',
  MESSAGE_DELETED: 'message_deleted',
  GENERATION_ENDED: 'generation_ended',
};
const OPENING_KEYS = ['Mở đầu Đấu La', '斗罗开局'];

const stops = [];
function listen(name, fn) {
  if (!name) return;
  try {
    const r = eventOn(name, fn);
    stops.push(typeof r === 'function' ? r : r && typeof r.stop === 'function' ? () => r.stop() : () => {});
  } catch (e) { console.warn(`[${NAME}] Lắng nghe ${name} thất bại`, e); }
}
const on = (key, fn) => listen(((typeof window !== 'undefined' && window.tavern_events) || W.tavern_events || {})[key] || EVENTS[key], fn);

const coreSchema = CORE_DEF.schema(z);
let liveVars = null;
const rootSchema = coreRootSchema(z, CORE, coreSchema, () => (liveVars && liveVars.stat_data) || null);
function registerSchema() {
  try {
    const reg = W.__DL_EXT_SCHEMAS__ || (W.__DL_EXT_SCHEMAS__ = { core: {}, gf: {} });
    if (reg && reg.core) reg.core[CORE] = coreSchema;
  } catch (_) { /* ignore */ }
  try { window.registerVariableSchema = undefined; } catch (_) {
    try { Object.defineProperty(window, 'registerVariableSchema', { value: undefined, configurable: true, writable: true }); } catch (__) { /* bỏ qua nếu không thể tắt */ }
  }
  eventOn('mag_variable_initialized', (vars) => { liveVars = vars; });
  eventOn('mag_command_parsed_for_zod', (vars) => { liveVars = vars; });
  registerMvuSchema(rootSchema);
  eventOn('mag_variable_initialized', () => { liveVars = null; });
  eventOn('mag_command_parsed_for_zod', () => { liveVars = null; });
}
function guard(vars, before) {
  const after = vars && vars.stat_data;
  if (!after || typeof after !== 'object') return;
  const r = guardCore(CORE, coreSchema, after, before && before.stat_data);
  if (r) {
    after['Cốt lõi tự sự'] = r.value;
    if (r.note) console.warn(`[${NAME}] ${r.note}`);
  }
  if (typeof CORE_DEF.onUpdated === 'function' && after['Cốt lõi tự sự'] && normCoreId(after['Cốt lõi tự sự']['Cốt lõi']) === CORE) {
    const keep = JSON.parse(JSON.stringify(after['Cốt lõi tự sự']));
    try {
      CORE_DEF.onUpdated(after, before && before.stat_data);
      const r2 = coreSchema.safeParse(after['Cốt lõi tự sự']);
      after['Cốt lõi tự sự'] = r2.success ? r2.data : keep;
    } catch (e) {
      after['Cốt lõi tự sự'] = keep;
      console.error(`[${NAME}] Lỗi xử lý cập nhật Cốt lõi tự sự, giữ nguyên biến số`, e);
    }
  }
}

const ctx = () => { try { return W.SillyTavern && W.SillyTavern.getContext ? W.SillyTavern.getContext() : null; } catch (_) { return null; } };
function openingRecord() {
  try {
    const v = getVariables({ type: 'chat' });
    if (!v || typeof v !== 'object') return null;
    for (const k of OPENING_KEYS) if (v[k] && typeof v[k] === 'object') return v[k];
    return null;
  } catch (_) { return null; }
}
function latestStat() {
  const c = ctx(), n = c && Array.isArray(c.chat) ? c.chat.length : 0;
  for (let i = n - 1; i >= 0; i -= 1) {
    try {
      const v = getVariables({ type: 'message', message_id: i });
      if (v && v.stat_data && typeof v.stat_data === 'object' && Object.keys(v.stat_data).length) return v.stat_data;
    } catch (_) { /* tầng này không có biến số */ }
  }
  return null;
}
const active = () => chatCore(openingRecord(), latestStat()) === CORE;

let mounted = null;
function registry(key) {
  const m = W[key];
  if (m && typeof m.get === 'function' && typeof m.set === 'function') return m;
  return (W[key] = new W.Map());
}
const changed = () => { try { W.dispatchEvent(new W.Event('dl-ext-changed')); } catch (_) { /* trang chính đã đóng */ } };
function mount() {
  const spec = new W.Function('CORE', 'INFO', CORE_PAGE)(CORE, CORE_INFO[CORE]) || {};
  const style = D.createElement('style');
  style.id = 'dl-core-style-' + CORE;
  style.textContent = spec.css || '';
  const old = D.getElementById(style.id);
  if (old) old.remove();
  D.head.appendChild(style);
  const blocks = registry('__DL_PROSE_BLOCKS__'), bar = registry('__DL_BAR_EXT__');
  const tags = [];
  for (const [tag, r] of Object.entries(spec.blocks || {})) { blocks.set(tag, r); tags.push([tag, r]); }
  if (spec.bar) bar.set('core:' + CORE, spec.bar);
  mounted = { spec, tags, style };
  changed();
}
function apply(stat, spec) {
  const sp = spec || (mounted && mounted.spec);
  if (!sp || typeof sp.apply !== 'function') return;
  try { sp.apply(stat, D); } catch (e) { console.error(`[${NAME}] Không cập nhật được trạng thái trang chính`, e); }
}
function unmount() {
  if (!mounted) return;
  const { spec, tags, style } = mounted;
  mounted = null;
  apply(null, spec);
  try {
    const blocks = W.__DL_PROSE_BLOCKS__, bar = W.__DL_BAR_EXT__;
    for (const [tag, r] of tags) if (blocks && blocks.get(tag) === r) blocks.delete(tag);
    if (bar && bar.get('core:' + CORE) === spec.bar) bar.delete('core:' + CORE);
    style.remove();
  } catch (_) { /* trang chính đã đóng */ }
  changed();
}
const endingOf = (stat) => {
  const c = stat && (stat['Cốt lõi tự sự'] || stat['叙事核心']);
  if (!c || typeof c !== 'object' || normCoreId(c['Cốt lõi'] || c['核心']) !== CORE) return null;
  const end = c['Kết cục'] || c['结局'];
  return isEnded(end) ? end : null;
};
const lock = createEndingLock(W, CORE, NAME);

let timer = 0;
function refresh() {
  W.clearTimeout(timer);
  timer = W.setTimeout(() => {
    const want = active();
    if (want && !mounted) mount();
    else if (!want && mounted) unmount();
    const stat = mounted ? latestStat() : null;
    apply(stat);
    try { lock.set(mounted ? endingOf(stat) : null); } catch (e) { console.warn(`[${NAME}] Không cập nhật được khóa kết cục`, e); }
  }, 120);
}

let destroyed = false;
function destroy() {
  if (destroyed) return;
  destroyed = true;
  W.clearTimeout(timer);
  for (const s of stops.splice(0)) { try { s(); } catch (_) { /* đã hủy */ } }
  try { lock.detach(); } catch (_) { /* trang chính đã đóng */ }
  unmount();
  try {
    if (W.__DL_EXT_SCHEMAS__ && W.__DL_EXT_SCHEMAS__.core && W.__DL_EXT_SCHEMAS__.core[CORE] === coreSchema) delete W.__DL_EXT_SCHEMAS__.core[CORE];
    if (W[GLOBAL] && W[GLOBAL].destroy === destroy) delete W[GLOBAL];
  } catch (_) { /* trang chính đã đóng */ }
}
function start() {
  try { if (W[GLOBAL] && typeof W[GLOBAL].destroy === 'function') W[GLOBAL].destroy(); } catch (_) { /* bản thể cũ đã hết hiệu lực */ }
  W[GLOBAL] = { destroy, refresh, status: () => ({ "Cốt lõi": CORE, "Chat hiện tại": chatCore(openingRecord(), latestStat()), "Đang hiển thị": !!mounted }) };
  registerSchema();
  for (const k of Object.keys(EVENTS)) on(k, refresh);
  try {
    lock.attach(listen, () => !!mounted && !!endingOf(latestStat()));
  } catch (e) { console.warn(`[${NAME}] Không gắn được khóa kết cục`, e); }
  Promise.resolve(typeof waitGlobalInitialized === 'function' ? waitGlobalInitialized('Mvu') : null).then(() => {
    const M = window.Mvu || W.Mvu;
    if (destroyed || !M || !M.events) return;
    listen(M.events.VARIABLE_UPDATE_ENDED, (vars, before) => { guard(vars, before); refresh(); });
  }, () => {});
  refresh();
}
$(() => {
  try {
    start();
    window.addEventListener('pagehide', destroy, { once: true });
  } catch (e) { console.error(`[${NAME}] Khởi động thất bại`, e); }
});
// DL-VN-REMOTE-END
