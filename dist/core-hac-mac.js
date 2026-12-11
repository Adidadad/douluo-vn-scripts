// DL-VN-REMOTE core-hac-mac.js 2.2.12
// Đấu La Cốt Lõi · Vạn Niên Hắc Mạc

import { registerMvuSchema } from "https://testingcf.jsdelivr.net/gh/StageDog/tavern_resource/dist/util/mvu_zod.js";

const CORE = "Vạn Niên Hắc Mạc";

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
  const quanTamTier = [[90, 'Như gai sau lưng'], [70, 'Thần thức khóa chặt'], [45, 'Huyền kính thường soi'], [20, 'Thoáng vào thần mâu'], [0, 'Hạt bụi vô danh']];
  const uyHiepTier = [[100, 'Thần phạt xóa sổ'], [70, 'Bố cục diệt sát'], [45, 'Thu biên thuần hóa'], [20, 'Ám trung quấy nhiễu'], [0, 'Sâu kiến vô hại']];
  const cheDoList = ['Biến số ngoài cuộc', 'Thần Vương chấp cờ', 'Thần Vương dưỡng cổ', 'Nghịch lân bên gối'];
  const liecNhinList = ['Chưa mở', 'Mở toàn phần', 'Tàn hồn bán liếc', 'Chấp cờ tâm toán'];
  const tanTinhList = ['Chưa khóa mục tiêu', 'Mệnh quỹ dị động', 'Nghi ngờ bước đầu', 'Nghi ngờ cao độ', 'Đã xác nhận'];
  const doiSachList = ['Quan sát', 'Quấy nhiễu', 'Thu biên', 'Thuần hóa', 'Bố cục diệt sát', 'Cưỡng ép hạ giới', 'Tự mình ra tay', 'Pháp tắc xóa sổ', 'Tiềm phục toán tính'];
  const tienTrienList = ['Bất thường', 'Manh mối', 'Suy đoán', 'Bằng chứng', 'Phán sai'];
  const trangThaiCoList = ['Đang ấp ủ', 'Đang hiệu lực', 'Đã phá cục', 'Đã ứng nghiệm'];
  const hoacVuHao = new Set(['Hoắc Vũ Hạo', 'Đới Vũ Hạo', '霍雨浩', '戴雨浩']);
  const duongVuDong = new Set(['Đường Vũ Đồng', 'Vương Đông', 'Vương Đông Nhi', '唐舞桐', '王冬', '王冬儿']);
  const MOC_GIA_NHAP_DUONG_MON = 126310814;
  const MOC_O_CHUNG_VUONG_DONG = 126310819;
  const MOC_TA_HOA_BEN_HO = 126310822;
  const MOC_VO_HON_DUNG_HOP = 126311125;
  const duongCoNghiNgoCap = {
    'Chưa khóa mục tiêu': 0,
    'Mệnh quỹ dị động': 10,
    'Nghi ngờ bước đầu': 22,
    'Nghi ngờ cao độ': 35,
  };

  function toBool(v) {
    if (typeof v === 'boolean') return v;
    if (typeof v === 'number') return v !== 0;
    if (typeof v === 'string') return /^(true|1|có|đúng|đã lộ diện|đã xảy ra|đã kích hoạt|是|已暴露|已发生|已触发)$/iu.test(v.trim());
    return false;
  }
  function novaStateOf(exp) {
    const e = exp || {};
    const gndm = e['Gia nhập Đường Môn'] ?? e['加入唐门'];
    const ocvd = e['Ở chung ký túc với Vương Đông'] ?? e['王冬同宿'];
    const thbh = e['Tà hỏa bên hồ Hải Thần'] ?? e['湖畔邪火'];
    const vhdh = e['Võ hồn dung hợp'] ?? e['武魂融合'];
    if (vhdh) return 'Đã xác nhận';
    if (thbh && (gndm || ocvd)) return 'Nghi ngờ cao độ';
    if (thbh || (gndm && ocvd)) return 'Nghi ngờ bước đầu';
    if (gndm || ocvd) return 'Mệnh quỹ dị động';
    return 'Chưa khóa mục tiêu';
  }
  function canonExposureAt(dateKey) {
    if (dateKey == null) return { 'Gia nhập Đường Môn': false, 'Ở chung ký túc với Vương Đông': false, 'Tà hỏa bên hồ Hải Thần': false, 'Võ hồn dung hợp': false };
    return {
      'Gia nhập Đường Môn': dateKey > MOC_GIA_NHAP_DUONG_MON,
      'Ở chung ký túc với Vương Đông': dateKey > MOC_O_CHUNG_VUONG_DONG,
      'Tà hỏa bên hồ Hải Thần': dateKey > MOC_TA_HOA_BEN_HO,
      'Võ hồn dung hợp': dateKey > MOC_VO_HON_DUNG_HOP,
    };
  }

  function modeOf(hero) {
    const who = coreWho(hero);
    if (who === 'Đường Tam' || who === '唐三') return 'Thần Vương chấp cờ';
    if (who === 'Tiểu Vũ' || who === '小舞') return 'Nghịch lân bên gối';
    if (hoacVuHao.has(who) || duongVuDong.has(who) || who === 'Đường Vũ Lân' || who === '唐舞麟') return 'Thần Vương dưỡng cổ';
    return 'Biến số ngoài cuộc';
  }
  function gazeOf(mode, t) {
    if (mode === 'Thần Vương chấp cờ') return 'Chấp cờ tâm toán';
    const part = corePart(t);
    if (part === 'Đấu 2' || part === 'Thần Giới') return 'Mở toàn phần';
    if (part === 'Đấu 3') return 'Tàn hồn bán liếc';
    return 'Chưa mở';
  }
  function openingOf(mode, hero, t, novaState) {
    const who = coreWho(hero), part = corePart(t);
    if (mode === 'Thần Vương chấp cờ') return { "Quan tâm": 50, "Đối sách hiện tại": 'Tiềm phục toán tính' };
    if (mode === 'Nghịch lân bên gối') return { "Quan tâm": part === 'Đấu 1' ? 60 : 90, "Đối sách hiện tại": 'Quan sát' };
    if (hoacVuHao.has(who)) {
      if (part === 'Đấu 2') {
        if (novaState === 'Đã xác nhận') return { "Quan tâm": 45, "Đối sách hiện tại": 'Thuần hóa' };
        return { "Quan tâm": duongCoNghiNgoCap[novaState] || 0, "Đối sách hiện tại": 'Quan sát' };
      }
      return { "Quan tâm": 75, "Đối sách hiện tại": 'Thuần hóa' };
    }
    if (duongVuDong.has(who)) return { "Quan tâm": 80, "Đối sách hiện tại": 'Quan sát' };
    if (who === 'Đường Vũ Lân' || who === '唐舞麟') return { "Quan tâm": part === 'Đấu 3' ? 0 : 85, "Đối sách hiện tại": 'Quan sát' };
    return null;
  }

  return {
    schema(z) {
      const k = coreKit(z);
      const bool = () => z.preprocess(toBool, z.boolean()).catch(false);
      const expose = z.preprocess((v) => {
        if (!isPlainObj(v)) return {};
        return {
          'Gia nhập Đường Môn': v['Gia nhập Đường Môn'] !== undefined ? v['Gia nhập Đường Môn'] : v['加入唐门'],
          'Ở chung ký túc với Vương Đông': v['Ở chung ký túc với Vương Đông'] !== undefined ? v['Ở chung ký túc với Vương Đông'] : v['王冬同宿'],
          'Tà hỏa bên hồ Hải Thần': v['Tà hỏa bên hồ Hải Thần'] !== undefined ? v['Tà hỏa bên hồ Hải Thần'] : v['湖畔邪火'],
          'Võ hồn dung hợp': v['Võ hồn dung hợp'] !== undefined ? v['Võ hồn dung hợp'] : v['武魂融合'],
        };
      }, z.object({
        'Gia nhập Đường Môn': bool(),
        'Ở chung ký túc với Vương Đông': bool(),
        'Tà hỏa bên hồ Hải Thần': bool(),
        'Võ hồn dung hợp': bool(),
      })).catch({
        'Gia nhập Đường Môn': false,
        'Ở chung ký túc với Vương Đông': false,
        'Tà hỏa bên hồ Hải Thần': false,
        'Võ hồn dung hợp': false,
      });
      const innerBlock = k.block('Vạn Niên Hắc Mạc', {
        "Chế độ": k.pick(cheDoList, 'Biến số ngoài cuộc'),
        "Trạng thái liếc nhìn": k.pick(liecNhinList, 'Chưa mở'),
        "Trạng thái Tân Tinh": k.pick(tanTinhList, 'Chưa khóa mục tiêu'),
        "Sự kiện lộ diện": expose,
        "Chạm trực tiếp đầu dò": bool(),
        "Quan tâm": k.int(0), "Bậc quan tâm": k.derived(),
        "Uy hiếp": k.int(0), "Bậc uy hiếp": k.derived(),
        "Đối sách hiện tại": k.pick(doiSachList, 'Quan sát'),
        "Manh mối hắc mạc": k.list({ "Tiêu đề": k.str(), "Nguồn gốc": k.str(), "Tiến triển": k.pick(tienTrienList, 'Bất thường'), "Tóm tắt": k.str() }, 12),
        "Nước cờ Thần Vương": k.list({ "Tên gọi": k.str(), "Thủ đoạn": k.str(), "Trạng thái": k.pick(trangThaiCoList, 'Đang ấp ủ') }, 8),
        "Kết cục": k.ending(),
      }, (c) => ({
        ...c,
        "Trạng thái Tân Tinh": novaStateOf(c['Sự kiện lộ diện']),
        "Bậc quan tâm": TIER(quanTamTier, c['Quan tâm']),
        "Bậc uy hiếp": TIER(uyHiepTier, c['Uy hiếp']),
      }));
      return z.preprocess((v) => {
        if (!isPlainObj(v)) return {};
        const o = { ...v };
        if (o['Sự kiện lộ diện'] === undefined && v['暴露事件'] !== undefined) o['Sự kiện lộ diện'] = v['暴露事件'];
        if (o['Chạm trực tiếp đầu dò'] === undefined && v['直触探头'] !== undefined) o['Chạm trực tiếp đầu dò'] = v['直触探头'];
        return o;
      }, innerBlock);
    },
    onUpdated(after, before) {
      const c = after['Cốt lõi tự sự'];
      const bCore = before && (before['Cốt lõi tự sự'] || before['叙事核心']);
      const prev = bCore && normCoreId(bCore['Cốt lõi'] || bCore['核心']) === 'Vạn Niên Hắc Mạc' ? bCore : null;
      const t = after['Thời không'] || after['时空'] || {};
      const bt = before && (before['Thời không'] || before['时空']);
      const part = corePart(t);
      const hero = after['Nhân vật chính'] || after['主角'];
      const who = coreWho(hero);
      c['Chế độ'] = modeOf(hero);
      c['Trạng thái liếc nhìn'] = gazeOf(c['Chế độ'], t);

      if (!prev && part === 'Đấu 2') {
        const e = c['Sự kiện lộ diện'] || {};
        if (!e['Gia nhập Đường Môn'] && !e['Ở chung ký túc với Vương Đông'] && !e['Tà hỏa bên hồ Hải Thần'] && !e['Võ hồn dung hợp']) {
          c['Sự kiện lộ diện'] = canonExposureAt(coreDateKey(t['Ngày giới ngoại'] || t['外界日期']));
        }
      }
      c['Trạng thái Tân Tinh'] = novaStateOf(c['Sự kiện lộ diện']);

      if (prev && corePart(bt) === 'Đấu 3' && part === 'Đấu 3') c['Quan tâm'] = prev['Quan tâm'] ?? prev['关注'] ?? c['Quan tâm'];
      if (!prev && c['Quan tâm'] === 0 && c['Đối sách hiện tại'] === 'Quan sát') Object.assign(c, openingOf(c['Chế độ'], hero, t, c['Trạng thái Tân Tinh']) || {});

      if (prev && part === 'Đấu 2' && c['Trạng thái Tân Tinh'] !== 'Đã xác nhận' && c['Chế độ'] !== 'Thần Vương chấp cờ' && c['Chế độ'] !== 'Nghịch lân bên gối' && !duongVuDong.has(who)) {
        if (!c['Chạm trực tiếp đầu dò']) {
          const prevThreat = prev['Uy hiếp'] ?? prev['威胁'] ?? 0;
          const prevFocus = prev['Quan tâm'] ?? prev['关注'] ?? 0;
          if (c['Uy hiếp'] > prevThreat) c['Uy hiếp'] = prevThreat;
          if (hoacVuHao.has(who)) {
            const cap = Math.max(prevFocus, duongCoNghiNgoCap[c['Trạng thái Tân Tinh']] || 0);
            if (c['Quan tâm'] > cap) c['Quan tâm'] = cap;
          } else if (c['Quan tâm'] > prevFocus) {
            c['Quan tâm'] = prevFocus;
          }
          if (c['Uy hiếp'] < 20 && c['Quan tâm'] < 20 && c['Đối sách hiện tại'] !== 'Quan sát') c['Đối sách hiện tại'] = 'Quan sát';
        }
      }
      c['Chạm trực tiếp đầu dò'] = false;
    },
  };
})();

const CORE_PAGE = "function DLC_SHARED(CORE, INFO) {\n  const CORE_CN_ALIAS = {\n    '万年黑幕': 'Vạn Niên Hắc Mạc',\n    '全员嘉豪': 'Toàn Viên Gia Hào',\n    '神界污染': 'Thần Giới Ô Nhiễm',\n    '做减求空': 'Tố Giảm Cầu Không',\n    '诸神围观': 'Chư Thần Vây Xem',\n    '衣冠修罗': 'Y Quan Tu La',\n    '诸天猎场': 'Chư Thiên Liệp Trường',\n    '前尘回响': 'Tiền Trần Hồi Hưởng',\n  };\n  const PART_CN_ALIAS = { '斗1': 'Đấu 1', '斗2': 'Đấu 2', '神界': 'Thần Giới', '斗3': 'Đấu 3' };\n  const normId = (v) => { const s = String(v == null ? '' : v).trim(); return CORE_CN_ALIAS[s] || s; };\n  const coreOf = (st) => (st && typeof st === 'object' ? (st['Cốt lõi tự sự'] || st['叙事核心'] || null) : null);\n  const mine = (st) => { const c = coreOf(st); return !!c && typeof c === 'object' && normId(c['Cốt lõi'] || c['核心']) === CORE; };\n  const num = (v, d = 0) => (typeof v === 'number' && Number.isFinite(v) ? v : d);\n  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));\n  const list = (v) => (Array.isArray(v) ? v.filter((x) => x && typeof x === 'object') : []);\n  const tierOf = (table, v) => { for (let i = 0; i < table.length; i += 1) if (v >= table[i][0]) return { i: table.length - 1 - i, name: table[i][1] }; return { i: 0, name: table[table.length - 1][1] }; };\n  const metaOf = (meta, keys, def = '') => {\n    if (!meta || typeof meta !== 'object') return def;\n    for (const k of keys) if (meta[k] != null && String(meta[k]).trim() !== '') return String(meta[k]).trim();\n    return def;\n  };\n\n  const META = /^[ \\t]*(Góc nhìn|Nguồn gốc|Nhân vật chính|Lời thoại|Nguyên nhân tử vong|Kẻ ra tay|Thứ đã chém|Loại hình|Cái giá|Thu được|Thu hoạch|Thần chỉ|Người phát|Cảnh tượng|Nội dung|Thời hạn|Phần thưởng|Trừng phạt|Trạng thái|Ban thưởng|Tặng thưởng|Điểm rơi|Nhân vật|Bề ngoài|Mưu đồ|Quân bài|Lợi hại|Tư thế|Kẻ chủ mưu|Mục tiêu|Mặt nạ|Đối tượng|Tiêu đề|Bản nguyên|Bất hòa|Phán định|Mật danh|Chức năng|Lý trí|Bậc|Vật chủ|Nhiệm vụ hiện tại|Tàn ảnh kiếp trước|Chấp niệm kiếp này|Sơ hở|Nợ cũ kiếp trước|Hành động kiếp này|Viết lại|视角|来源|主角|台词|死因|下手|所斩|类型|代价|所得|神祇|发布者|场面|内容|期限|奖励|惩罚|状态|赏赐|落点|人物|表面|图谋|筹码|利弊|姿态|主谋|目标|面具|对象|标题|本源|违和|判定|代号|职能|前世残影|今生执念|破绽|前世旧账|今生之举|改写)[ \\t]*[｜|][ \\t]*(.*)$/u;\n  function parseBlock(inner, inlineTags) {\n    const meta = {}, tags = {};\n    let text = String(inner == null ? '' : inner);\n    for (const t of inlineTags || []) {\n      tags[t] = [];\n      const escT = String(t).replace(/[.*+?^${}()|[\\]\\\\]/g, '\\\\$&');\n      text = text.replace(new RegExp(`<${escT}>([\\\\s\\\\S]*?)(?:</${escT}>|$)`, 'giu'), (_, x) => { tags[t].push(x.trim()); return ''; });\n    }\n    const lines = text.replace(/^\\n+/u, '').split('\\n');\n    while (lines.length) {\n      const m = META.exec(lines[0]);\n      if (!m) { if (!lines[0].trim()) { lines.shift(); continue; } break; }\n      if (!(m[1] in meta)) meta[m[1]] = m[2].trim();\n      lines.shift();\n    }\n    return { meta, tags, body: lines.join('\\n').trim() };\n  }\n  function play(kit) {\n    const t = kit && typeof kit.playAt === 'function' ? kit.playAt() : null;\n    return t == null ? {} : { 'data-play': true, style: { '--dlc-t': `-${t.toFixed(2)}s` } };\n  }\n  const part = (st) => {\n    const t = st && (st['Thời không'] || st['时空']);\n    const p = t && (t['Phần hiện tại'] || t['当前部']);\n    return PART_CN_ALIAS[p] || p || null;\n  };\n  const date = (st) => {\n    const t = st && (st['Thời không'] || st['时空']);\n    return String((t && (t['Ngày giới ngoại'] || t['外界日期'])) || '').replace(/\\s*Đấu La lịch$/u, '').replace(/^斗罗历/u, '');\n  };\n  const endingOf = (inner) => parseBlock(inner, []);\n  const ended = (c) => !!(c && typeof c === 'object' && ((c['Kết cục'] && (c['Kết cục']['Đã kết thúc'] === true || c['Kết cục']['Đã chung kết'] === true || c['Kết cục']['已终结'] === true)) || (c['结局'] && c['结局']['已终结'] === true)));\n\n  return { CORE, INFO, coreOf, mine, num, clamp, list, tierOf, metaOf, parseBlock, play, part, date, endingOf, ended };\n}\n\n/* Vạn Niên Hắc Mạc · Ngụy Thần Đường Vương · Mã giao diện trang chính\n * Chính văn: <gaze> (Thị song Thần Vương: hải đồ nền tối, góc ngắm, tia quét, đồng tử Tam Xoa Kích; đổi sắc theo góc nhìn, <counter> chia 3 bậc lam lạnh / kim tối / huyết Tu La), <ending> (Đã bị xóa sổ).\n * Thanh trạng thái: Tab \"Vạn Niên Hắc Mạc\" (Thần Nhãn, thước đo Quan tâm & Uy hiếp, Nước cờ Thần Vương, Manh mối hắc mạc); thanh đáy hiển thị Thần Nhãn đóng mở theo độ Quan tâm.\n */\nfunction DLC_PAGE_1(CORE, INFO, U) {\n  const quanTamTier = [[90, 'Như gai sau lưng'], [70, 'Thần thức khóa chặt'], [45, 'Huyền kính thường soi'], [20, 'Thoáng vào thần mâu'], [0, 'Hạt bụi vô danh']];\n  const uyHiepTier = [[100, 'Thần phạt xóa sổ'], [70, 'Bố cục diệt sát'], [45, 'Thu biên thuần hóa'], [20, 'Ám trung quấy nhiễu'], [0, 'Sâu kiến vô hại']];\n  const CALM = ['Quan sát', 'Tiềm phục toán tính', '观望', '潜伏算计'], KILL = ['Bố cục diệt sát', 'Cưỡng ép hạ giới', 'Tự mình ra tay', 'Pháp tắc xóa sổ', '布局击杀', '强行下界', '亲自出手', '法则抹杀'];\n  const planTier = (k) => (KILL.includes(k) ? 'kill' : CALM.includes(k) ? 'calm' : k ? 'gold' : null);\n  const STEPS = ['Bất thường', 'Manh mối', 'Suy đoán', 'Bằng chứng'];\n  const STEP_SHORT = ['Lạ', 'Mối', 'Đoán', 'Thực'];\n  const GAZE_KEY = { 'Chưa mở': 'off', 'Mở toàn phần': 'open', 'Tàn hồn bán liếc': 'half', 'Chấp cờ tâm toán': 'calc', '未开启': 'off', '全开': 'open', '残魂半瞥视': 'half', '执棋心算': 'calc' };\n  let seq = 0;\n  const uid = () => `dlcwh${(seq += 1)}${Math.random().toString(36).slice(2, 6)}`;\n\n  /** Góc nhìn -> phối màu và tiêu đề: Thần Vương bản tôn, Tàn hồn Lão Đường, Vị diện chi chủ Đường Hạo, Sinh mệnh chi hạch A Ngân, tâm toán khi nhập vai Đường Tam */\n  function povOf(text) {\n    const s = String(text || '');\n    if (/Tâm toán|tâm toán|心算/u.test(s)) return { key: 'mind', title: 'Thần Vương tâm toán' };\n    if (/Lão Đường|Tàn hồn|tàn hồn|老唐|残魂/u.test(s)) return { key: 'ghost', title: 'Tàn hồn thoáng liếc' };\n    if (/Đường Hạo|Vị diện|vị diện|唐昊/u.test(s)) return { key: 'hao', title: 'Ánh nhìn vị diện' };\n    if (/A Ngân|Sinh mệnh|sinh mệnh|阿银/u.test(s)) return { key: 'yin', title: 'Ánh nhìn sinh mệnh' };\n    if (/Quan tinh|Tân tinh|quan tinh|tân tinh|观星|新星/u.test(s)) return { key: 'god', title: 'Thần Giới Quan Tinh' };\n    return { key: 'god', title: 'Thần Vương liếc nhìn' };\n  }\n\n  /** Thần Nhãn: open 0 (nhắm) đến 4 (mở toàn phần), khi kill đồng tử chuyển sắc huyết Tu La */\n  function eye(sv, open, kill, cls) {\n    const id = uid(), L = [1.2, 6, 11, 15.5, 19][U.clamp(open, 0, 4)];\n    const up = `M8 32 Q60 ${32 - L * 2.3} 112 32`, lo = `M8 32 Q60 ${32 + L * 2.3} 112 32`;\n    const rays = [];\n    for (let i = 0; i < 9; i += 1) {\n      const a = (-160 + i * 17.5) * Math.PI / 180, r1 = 25 + (i % 2) * 2, r2 = r1 + 5 + (i % 3);\n      rays.push(sv('line', { x1: (60 + Math.cos(a) * r1).toFixed(1), y1: (34 + Math.sin(a) * r1).toFixed(1), x2: (60 + Math.cos(a) * r2).toFixed(1), y2: (34 + Math.sin(a) * r2).toFixed(1) }));\n    }\n    return sv('svg', { class: cls, viewBox: '0 0 120 64', 'aria-hidden': 'true', 'data-open': open, 'data-kill': kill ? true : null },\n      sv('defs', null, sv('clipPath', { id }, sv('path', { d: `${up} Q60 ${32 + L * 2.3} 8 32Z` }))),\n      sv('g', { class: 'dlc-wh-rays' }, rays),\n      sv('g', { class: 'dlc-wh-lidg' },\n        sv('g', { 'clip-path': `url(#${id})` },\n          sv('rect', { x: 0, y: 0, width: 120, height: 64, class: 'dlc-wh-sclera' }),\n          sv('g', { class: 'dlc-wh-iris' },\n            sv('circle', { cx: 60, cy: 32, r: 14, class: 'dlc-wh-irisc' }),\n            sv('circle', { cx: 60, cy: 32, r: 9, class: 'dlc-wh-irisr' }),\n            sv('path', { d: 'M60 21V43M54.5 23.5V28.5Q54.5 32 60 32Q65.5 32 65.5 28.5V23.5M60 21l-2 3.2h4Z', class: 'dlc-wh-pupil' }),\n            sv('circle', { cx: 54, cy: 26.5, r: 1.6, class: 'dlc-wh-glint' }))),\n        sv('path', { d: up, class: 'dlc-wh-lid' }),\n        sv('path', { d: lo, class: 'dlc-wh-lid dlc-wh-lid2' })));\n  }\n  /** Đường thủy triều hải đồ nền */\n  function tide(sv) {\n    const wave = (y, a) => `M0 ${y}` + Array.from({ length: 8 }, (_, i) => ` q25 ${i % 2 ? a : -a} 50 0`).join('');\n    return sv('svg', { class: 'dlc-wh-tide', viewBox: '0 0 400 120', preserveAspectRatio: 'none', 'aria-hidden': 'true' },\n      sv('path', { d: wave(30, 6) }), sv('path', { d: wave(62, 9) }), sv('path', { d: wave(94, 5) }));\n  }\n  const corners = (h) => ['tl', 'tr', 'bl', 'br'].map((p) => h('i', { class: `dlc-wh-c dlc-wh-c-${p}`, 'aria-hidden': 'true' }));\n\n  // ───────── Chính văn: <gaze> ─────────\n  function gaze(p, kit) {\n    const { h, sv } = kit;\n    const b = U.parseBlock(p.inner, ['counter', '对策']);\n    const povText = U.metaOf(b.meta, ['Góc nhìn', '视角']);\n    const pov = povOf(povText);\n    const counterList = [...(b.tags.counter || []), ...(b.tags['对策'] || [])];\n    const plan = counterList.length ? counterList[counterList.length - 1] : '';\n    const [kind, ...rest] = plan.split(/[｜|]/u);\n    const c = U.coreOf(kit.env && kit.env.stat);\n    const threatVal = c ? U.num(c['Uy hiếp'] ?? c.威胁) : 0;\n    const tier = planTier(kind && kind.trim()) || (c ? (threatVal >= 70 ? 'kill' : threatVal >= 20 ? 'gold' : 'calm') : 'calm');\n    const look = c ? U.tierOf(quanTamTier, U.num(c['Quan tâm'] ?? c.关注)).i : 3;\n    const when = U.date(kit.env && kit.env.stat);\n    return h('section', { class: 'dlc-wh dlc-wh-gaze', 'data-pov': pov.key, 'data-tier': tier, 'data-writing': p.closed ? null : true, ...U.play(kit) },\n      tide(sv), h('div', { class: 'dlc-wh-scan', 'aria-hidden': 'true' }), corners(h),\n      h('header', { class: 'dlc-wh-head' },\n        eye(sv, Math.max(2, look), tier === 'kill', 'dlc-wh-eye'),\n        h('div', { class: 'dlc-wh-title' },\n          h('b', { text: pov.title }),\n          h('span', { text: `Góc nhìn｜${povText || 'Thần Vương Đường Tam'}` })),\n        when ? h('span', { class: 'dlc-wh-stamp', text: `Mật lục · ${when}` }) : null),\n      h('div', { class: 'dlc-wh-body' }, kit.sub(b.body)),\n      plan ? h('footer', { class: 'dlc-wh-plan', 'data-tier': tier },\n        h('span', { class: 'dlc-wh-chip', text: (kind || 'Đối sách').trim() }),\n        h('span', { class: 'dlc-wh-plan-t', text: rest.join('｜').trim() })) : null);\n  }\n\n  // ───────── Chính văn: <ending> ─────────\n  function trident(sv) {\n    return sv('svg', { class: 'dlc-wh-tri', viewBox: '0 0 60 160', 'aria-hidden': 'true' },\n      sv('path', { d: 'M30 4l-6 14h4v44h4V18h4ZM10 22l-4 12h3v18q0 14 17 16v-5q-12-2-12-11V34h3ZM50 22l4 12h-3v18q0 14-17 16v-5q12-2 12-11V34h-3Z' }),\n      sv('path', { d: 'M28 64h4v92h-4Z' }),\n      sv('path', { d: 'M22 70h16v4H22ZM24 150h12v6H24Z', class: 'dlc-wh-tri2' }));\n  }\n  function ending(p, kit) {\n    const { h, sv } = kit;\n    const b = U.endingOf(p.inner);\n    return h('section', { class: 'dlc-wh dlc-wh-end', 'data-writing': p.closed ? null : true, ...U.play(kit) },\n      tide(sv), corners(h), trident(sv),\n      h('div', { class: 'dlc-wh-end-k', text: 'Nhân quả khép màn' }),\n      h('h3', { class: 'dlc-wh-end-t' }, h('span', { text: 'Đã bị xóa sổ' }), h('i', { class: 'dlc-wh-redact', 'aria-hidden': 'true' })),\n      ((endCause, endKiller) => (endCause || endKiller) ? h('dl', { class: 'dlc-wh-end-m' },\n        endCause ? [h('dt', { text: 'Nguyên nhân' }), h('dd', { text: endCause })] : null,\n        endKiller ? [h('dt', { text: 'Kẻ ra tay' }), h('dd', { text: endKiller })] : null) : null)(U.metaOf(b.meta, ['Nguyên nhân tử vong', '死因']), U.metaOf(b.meta, ['Kẻ ra tay', '下手'])),\n      h('div', { class: 'dlc-wh-body' }, kit.sub(b.body)),\n      h('footer', { class: 'dlc-wh-end-f', text: 'Ván này đã khép · Lịch sử khép kín, mọi dấu vết dị số bị xóa sạch' }));\n  }\n\n  // ───────── Thanh trạng thái ─────────\n  function gauge(h, label, v, table, grows, extra) {\n    const t = U.tierOf(table, v);\n    return h('div', { class: 'dlc-whp-g', 'data-tier': t.i, style: { '--v': (U.clamp(v, 0, 100) / 100).toFixed(3) } },\n      h('div', { class: 'dlc-whp-g-h' }, h('span', { text: label }), h('b', { text: String(v) }), h('em', { text: t.name }), extra || null),\n      h('div', { class: 'dlc-whp-g-t' },\n        h('div', { class: 'dlc-whp-g-seg' }, table.slice().reverse().map(([, name], i) => h('span', { style: { 'flex-grow': grows[i] }, 'data-on': i <= t.i ? true : null, text: name }))),\n        h('i', { class: 'dlc-whp-g-fill' }), h('i', { class: 'dlc-whp-g-needle' })));\n  }\n  const MOVE = { 'Đang ấp ủ': 'brew', 'Đang hiệu lực': 'live', 'Đã phá cục': 'broken', 'Đã ứng nghiệm': 'done', 酝酿中: 'brew', 生效中: 'live', 已破局: 'broken', 已应验: 'done' };\n  const NOVA_CN_ALIAS = {\n    '未锁定': 'Chưa khóa mục tiêu',\n    '命轨异动': 'Mệnh quỹ dị động',\n    '初步怀疑': 'Nghi ngờ bước đầu',\n    '高度怀疑': 'Nghi ngờ cao độ',\n    '已确认': 'Đã xác nhận',\n  };\n  function page(st, kit) {\n    const { h, sv } = kit;\n    const c = U.coreOf(st) || {};\n    const quanTam = U.num(c['Quan tâm'] ?? c.关注), uyHiep = U.num(c['Uy hiếp'] ?? c.威胁), kill = uyHiep >= 70;\n    const gazeState = c['Trạng thái liếc nhìn'] || c.瞥视状态 || 'Chưa mở';\n    const frozen = gazeState === 'Tàn hồn bán liếc' || gazeState === '残魂半瞥视';\n    const isD2 = U.part(st) === 'Đấu 2';\n    const rawNova = c['Trạng thái Tân Tinh'] || c['新星状态'] || 'Chưa khóa mục tiêu';\n    const nova = NOVA_CN_ALIAS[rawNova] || rawNova;\n    const rawExp = c['Sự kiện lộ diện'] || c['暴露事件'];\n    const expSrc = (rawExp && typeof rawExp === 'object') ? rawExp : {};\n    const exp = {\n      'Gia nhập Đường Môn': !!(expSrc['Gia nhập Đường Môn'] ?? expSrc['加入唐门']),\n      'Ở chung ký túc với Vương Đông': !!(expSrc['Ở chung ký túc với Vương Đông'] ?? expSrc['王冬同宿']),\n      'Tà hỏa bên hồ Hải Thần': !!(expSrc['Tà hỏa bên hồ Hải Thần'] ?? expSrc['湖畔邪火']),\n      'Võ hồn dung hợp': !!(expSrc['Võ hồn dung hợp'] ?? expSrc['武魂融合']),\n    };\n    const modeVal = c['Chế độ'] || c.模式 || 'Biến số ngoài cuộc';\n    const novaBuffered = isD2 && nova !== 'Đã xác nhận' && modeVal !== 'Thần Vương chấp cờ' && modeVal !== 'Nghịch lân bên gối' && modeVal !== '执棋神王' && modeVal !== '枕边逆鳞';\n    const expItems = [\n      ['Gia nhập Đường Môn', '1. Gia nhập Đường Môn', 'Tân Tinh gắn kết trực diện với Đường Môn'],\n      ['Ở chung ký túc với Vương Đông', '2. Ở chung ký túc với Vương Đông', 'Mệnh quỹ lệch theo quan hệ cùng Vương Đông'],\n      ['Tà hỏa bên hồ Hải Thần', '3. Tà hỏa bên hồ Hải Thần', 'Thần thức Vương Đông thấy Cực Trí Chi Băng'],\n      ['Võ hồn dung hợp', '4. Võ hồn dung hợp', 'Độ tương hợp Hạo Đông đạt đỉnh · Xác nhận ngay'],\n    ];\n    const moves = U.list(c['Nước cờ Thần Vương'] || c.神王落子).slice().reverse(), clues = U.list(c['Manh mối hắc mạc'] || c.黑幕线索).slice().reverse();\n    const plan = c['Đối sách hiện tại'] || c.当前对策 || 'Quan sát';\n    const endObj = c['Kết cục'] || c.结局 || {};\n    return h('div', { class: 'dlc-whp', 'data-m': kit.motion || 'full', 'data-kill': kill ? true : null },\n      U.ended(c) ? h('div', { class: 'dlc-whp-end' }, h('b', { text: 'Đã bị xóa sổ' }), h('span', { text: `${endObj['Nguyên nhân tử vong'] || endObj.死因 || ''}${(endObj['Kẻ ra tay'] || endObj.下手) ? ' · ' + (endObj['Kẻ ra tay'] || endObj.下手) : ''}` })) : null,\n      h('header', { class: 'dlc-whp-top' },\n        h('div', { class: 'dlc-whp-eyebox' }, eye(sv, U.tierOf(quanTamTier, quanTam).i, kill, 'dlc-wh-eye dlc-whp-eye'), tide(sv)),\n        h('div', { class: 'dlc-whp-id' },\n          h('div', { class: 'dlc-whp-k', text: 'Cốt lõi tự sự' }),\n          h('h4', null, 'Vạn Niên Hắc Mạc', h('small', { text: ' · Ngụy Thần Đường Vương' })),\n          h('div', { class: 'dlc-whp-tags' },\n            h('span', { class: 'dlc-whp-tag', text: modeVal }),\n            h('span', { class: 'dlc-whp-tag', 'data-gaze': GAZE_KEY[gazeState] || 'off', text: `Liếc nhìn · ${gazeState}` }),\n            isD2 ? h('span', { class: 'dlc-whp-tag', 'data-nova': nova === 'Đã xác nhận' ? 'confirmed' : nova, text: `Tân Tinh · ${nova}` }) : null,\n            h('span', { class: 'dlc-wh-chip', 'data-tier': planTier(plan), text: plan })),\n          h('p', { class: 'dlc-whp-q', text: INFO['Dẫn nhập'] || '' }))),\n      isD2 ? h('section', { class: 'dlc-whp-nova', 'data-locked': nova === 'Đã xác nhận' ? '1' : '0' },\n        h('div', { class: 'dlc-whp-nova-hd' },\n          h('b', { text: `Thần Giới Quan Tinh · Tân Tinh ${nova}` }),\n          h('span', { text: nova === 'Đã xác nhận' ? 'Thân phận Khí Vận Chi Tử đã khóa chặt Hoắc Vũ Hạo, cảnh giác đổi mệnh khôi phục bình thường' : 'Đường Tam chỉ có thể quan sát bị động quỹ đạo Tân Tinh vô danh: trước khi xác nhận và không chạm trực tiếp đầu dò, đổi mệnh không tăng Quan tâm hay Uy hiếp' })),\n        h('div', { class: 'dlc-whp-nova-grid' }, expItems.map(([k, lb, sub]) => h('div', { class: 'dlc-whp-nstep', 'data-on': exp[k] ? '1' : null },\n          h('b', { text: lb }),\n          h('small', { text: exp[k] ? `Đã lộ diện · ${sub}` : `Chưa lộ diện · ${sub}` }))))) : null,\n      h('section', { class: 'dlc-whp-gauges' },\n        gauge(h, 'Quan tâm', quanTam, quanTamTier, [20, 25, 25, 20, 11], frozen ? h('i', { class: 'dlc-whp-lock', text: 'Đấu 3 khóa' }) : novaBuffered ? h('i', { class: 'dlc-whp-lock', text: 'Tân Tinh chưa khóa · Đang giảm chấn' }) : null),\n        gauge(h, 'Uy hiếp', uyHiep, uyHiepTier, [20, 25, 25, 30, 4], novaBuffered ? h('i', { class: 'dlc-whp-lock', text: 'Đổi mệnh không tăng cảnh giác' }) : null)),\n      h('section', { class: 'dlc-whp-sec' },\n        h('h5', null, 'Nước cờ Thần Vương', h('span', { text: `${moves.length}/8` })),\n        moves.length ? h('ol', { class: 'dlc-whp-moves' }, moves.map((m) => h('li', { 'data-s': MOVE[m['Trạng thái'] || m.状态] || 'brew' },\n          h('i', { class: 'dlc-whp-piece', 'aria-hidden': 'true' }),\n          h('div', null, h('b', { text: m['Tên gọi'] || m.名称 || 'Nước cờ vô danh' }), h('p', { text: m['Thủ đoạn'] || m.手段 || '' })),\n          h('em', { text: m['Trạng thái'] || m.状态 || 'Đang ấp ủ' }))))\n          : h('p', { class: 'dlc-whp-none', text: 'Trên bàn cờ vẫn chưa có quân cờ nào giáng xuống ngươi.' })),\n      h('section', { class: 'dlc-whp-sec' },\n        h('h5', null, 'Manh mối hắc mạc', h('span', { text: `${clues.length}/12` })),\n        clues.length ? h('div', { class: 'dlc-whp-clues' }, clues.map((x) => {\n          const prog = x['Tiến triển'] || x.进展;\n          const stepAlias = { '异常': 'Bất thường', '线索': 'Manh mối', '猜测': 'Suy đoán', '实证': 'Bằng chứng' };\n          const k = STEPS.indexOf(stepAlias[prog] || prog), wrong = prog === 'Phán sai' || prog === '误判';\n          return h('article', { class: 'dlc-whp-clue', 'data-wrong': wrong ? true : null },\n            h('div', { class: 'dlc-whp-steps' }, STEPS.map((s, i) => h('i', { 'data-on': !wrong && i <= k ? true : null, text: STEP_SHORT[i] })), wrong ? h('i', { class: 'dlc-whp-x', text: 'Phán sai' }) : null),\n            h('b', { text: x['Tiêu đề'] || x.标题 || 'Không tiêu đề' }),\n            h('p', { text: x['Tóm tắt'] || x.摘要 || '' }),\n            (x['Nguồn gốc'] || x.来源) ? h('small', { text: `Nguồn · ${x['Nguồn gốc'] || x.来源}` }) : null);\n        })) : h('p', { class: 'dlc-whp-none', text: 'Ngươi vẫn chưa phát hiện gì. Lịch sử trông vẫn y như trong sách viết.' })));\n  }\n  function dock(st, kit) {\n    const c = U.coreOf(st) || {};\n    const quanTam = U.num(c['Quan tâm'] ?? c.关注), kill = U.num(c['Uy hiếp'] ?? c.威胁) >= 70;\n    return kit.h('span', { class: 'dlc-whd', 'data-m': kit.motion || 'full', 'data-kill': kill ? true : null, title: `Vạn Niên Hắc Mạc · Quan tâm ${quanTam} (${U.tierOf(quanTamTier, quanTam).name}) · Uy hiếp ${U.num(c['Uy hiếp'] ?? c.威胁)}` },\n      eye(kit.sv, Math.max(1, U.tierOf(quanTamTier, quanTam).i), kill, 'dlc-wh-eye dlc-whd-eye'), kit.h('b', { text: String(quanTam) }));\n  }\n\n  const css = `\n.dlc-wh,.dlc-whp,.dlc-whd{--wh-ink:#060C0F;--wh-p1:#0A1418;--wh-p2:#0F2027;--wh-gold:#C7A466;--wh-gold2:#EBD49A;--wh-teal:#5FB6B0;--wh-teal2:#93E2D8;--wh-cold:#6E9FD6;--wh-blood:#C9264E;--wh-blood2:#5E0B20;--wh-txt:#D6E3E2;--wh-txt2:#8EA8AA;--a1:var(--wh-gold);--a2:var(--wh-teal)}\n.dlc-wh{position:relative;isolation:isolate;overflow:hidden;margin:1.15em 0;color:var(--wh-txt);font-family:var(--dlp-serif,serif);\n  --dlp-on:var(--wh-txt);--dlp-on2:var(--wh-txt2);--dlp-on-line:rgba(199,164,102,.3)}\n.dlc-wh[data-pov=ghost]{--a1:#A9BFCB;--a2:#62808E}\n.dlc-wh[data-pov=hao]{--a1:#A493D6;--a2:#C7A466}\n.dlc-wh[data-pov=yin]{--a1:#86D3BE;--a2:#A7CBEA}\n.dlc-wh[data-tier=kill]{--a1:#E0B76A}\n/* Thị song */\n.dlc-wh-gaze{padding:12px 16px 12px 18px;border:1px solid color-mix(in srgb,var(--a1) 32%,transparent);\n  background:radial-gradient(120% 90% at 0 0,rgba(95,182,176,.14),transparent 60%),radial-gradient(90% 120% at 100% 100%,rgba(199,164,102,.11),transparent 55%),linear-gradient(180deg,var(--wh-p2),var(--wh-p1) 55%,var(--wh-ink));\n  box-shadow:inset 0 0 0 3px rgba(6,12,15,.85),inset 0 0 0 4px color-mix(in srgb,var(--a1) 14%,transparent)}\n.dlc-wh-gaze[data-pov=mind]{background:repeating-conic-gradient(rgba(199,164,102,.055) 0 25%,transparent 0 50%) 0 0/26px 26px,linear-gradient(180deg,#141A16,var(--wh-p1) 60%,var(--wh-ink))}\n.dlc-wh-gaze[data-pov=ghost]{border-style:dashed}\n.dlc-wh-gaze[data-pov=ghost] .dlc-wh-body{opacity:.88;text-shadow:1.5px 0 rgba(169,191,203,.22)}\n.dlc-wh-gaze[data-tier=kill]{border-color:rgba(201,38,78,.55);box-shadow:inset 0 0 0 3px rgba(6,12,15,.85),inset 0 0 0 4px rgba(201,38,78,.22),inset 0 -40px 60px -40px rgba(201,38,78,.35)}\n.dlc-wh-c{position:absolute;width:13px;height:13px;border:0 solid var(--a1);z-index:2;pointer-events:none}\n.dlc-wh-c-tl{top:5px;left:5px;border-width:2px 0 0 2px}.dlc-wh-c-tr{top:5px;right:5px;border-width:2px 2px 0 0}\n.dlc-wh-c-bl{bottom:5px;left:5px;border-width:0 0 2px 2px}.dlc-wh-c-br{bottom:5px;right:5px;border-width:0 2px 2px 0}\n.dlc-wh[data-tier=kill] .dlc-wh-c{border-color:var(--wh-blood)}\n.dlc-wh-tide{position:absolute;left:0;top:0;width:200%;height:100%;z-index:-1;fill:none;stroke:var(--a2);stroke-width:.8;opacity:.16;pointer-events:none}\n.dlc-wh-scan{position:absolute;left:0;right:0;top:-45%;height:40%;z-index:0;pointer-events:none;opacity:0;\n  background:linear-gradient(180deg,transparent,color-mix(in srgb,var(--a2) 6%,transparent) 70%,color-mix(in srgb,var(--a2) 26%,transparent) 99%,transparent)}\n.dlc-wh-head{position:relative;z-index:1;display:grid;grid-template-columns:auto minmax(0,1fr) auto;align-items:center;gap:10px;margin:0 0 8px}\n.dlc-wh-eye{width:58px;height:31px;overflow:visible}\n.dlc-wh-rays{stroke:var(--a1);stroke-width:1.2;opacity:.65;transform-origin:60px 34px}\n.dlc-wh-sclera{fill:#03080A}\n.dlc-wh-irisc{fill:#071216;stroke:var(--a2);stroke-width:1.6}\n.dlc-wh-irisr{fill:none;stroke:var(--a1);stroke-width:.8;opacity:.55;stroke-dasharray:2 2.4}\n.dlc-wh-pupil{fill:var(--a1);stroke:var(--a1);stroke-width:1.9;stroke-linecap:square}\n.dlc-wh-glint{fill:#fff;opacity:.75}\n.dlc-wh-lid{fill:none;stroke:var(--a1);stroke-width:1.5}\n.dlc-wh-lid2{opacity:.6}\n.dlc-wh-lidg{transform-box:view-box;transform-origin:60px 32px}\nsvg[data-kill] .dlc-wh-pupil{fill:var(--wh-blood);stroke:var(--wh-blood)}\nsvg[data-kill] .dlc-wh-irisc{stroke:var(--wh-blood);fill:#1A0309}\nsvg[data-kill] .dlc-wh-rays{stroke:var(--wh-blood)}\n.dlc-wh-title{display:flex;flex-direction:column;min-width:0;line-height:1.25}\n.dlc-wh-title b{font-size:15px;letter-spacing:.42em;color:var(--a1);font-weight:700}\n.dlc-wh-title span{font-family:var(--dlp-sans,sans-serif);font-size:11.5px;letter-spacing:.12em;color:var(--a2);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.dlc-wh[data-writing] .dlc-wh-title b::after{content:'▍';margin-left:.2em;letter-spacing:0;color:var(--a2)}\n.dlc-wh-stamp{font-family:var(--dlp-mono,monospace);font-size:10.5px;letter-spacing:.08em;color:var(--a1);border:1px solid color-mix(in srgb,var(--a1) 55%,transparent);padding:2px 6px;transform:rotate(-2.5deg);opacity:.85;white-space:nowrap}\n.dlc-wh-body{position:relative;z-index:1;padding:2px 0 2px 13px;border-left:1px solid color-mix(in srgb,var(--a1) 30%,transparent);\n  background:repeating-linear-gradient(180deg,color-mix(in srgb,var(--a1) 40%,transparent) 0 1px,transparent 1px 14px) left top/4px 100% no-repeat}\n.dlc-wh-body>:first-child{margin-top:0}.dlc-wh-body>:last-child{margin-bottom:0}\n.dlc-wh-plan{position:relative;z-index:1;display:flex;align-items:baseline;gap:10px;margin-top:10px;padding-top:9px;border-top:1px solid color-mix(in srgb,var(--a1) 22%,transparent);font-family:var(--dlp-sans,sans-serif);font-size:13px}\n.dlc-wh-chip{flex:none;display:inline-block;padding:2px 14px 2px 9px;font-family:var(--dlp-sans,sans-serif);font-size:12px;font-weight:700;letter-spacing:.2em;color:#07100F;background:var(--wh-cold);\n  clip-path:polygon(0 0,calc(100% - 8px) 0,100% 50%,calc(100% - 8px) 100%,0 100%)}\n[data-tier=calm]>.dlc-wh-chip,.dlc-wh-chip[data-tier=calm]{background:var(--wh-cold)}\n[data-tier=gold]>.dlc-wh-chip,.dlc-wh-chip[data-tier=gold]{background:var(--wh-gold)}\n[data-tier=kill]>.dlc-wh-chip,.dlc-wh-chip[data-tier=kill]{background:var(--wh-blood);color:#FCE9EE}\n.dlc-wh-plan-t{color:var(--wh-txt)}\n/* Kết cục */\n.dlc-wh-end{padding:22px 20px 16px 74px;text-align:left;border:1px solid rgba(201,38,78,.5);\n  background:radial-gradient(80% 120% at 0 50%,rgba(201,38,78,.22),transparent 60%),linear-gradient(160deg,#16070C,var(--wh-ink) 55%,#05090B)}\n.dlc-wh-end .dlc-wh-c{border-color:var(--wh-blood)}\n.dlc-wh-tri{position:absolute;left:14px;top:10px;width:40px;height:calc(100% - 20px);fill:var(--wh-gold);opacity:.9}\n.dlc-wh-tri2{fill:var(--wh-blood)}\n.dlc-wh-end-k{font-family:var(--dlp-sans,sans-serif);font-size:11px;letter-spacing:.5em;color:var(--wh-blood)}\n.dlc-wh-end-t{position:relative;display:inline-block;margin:4px 0 12px;font-size:30px;line-height:1.1;letter-spacing:.32em;color:var(--wh-gold2);font-weight:900}\n.dlc-wh-redact{position:absolute;left:-4px;right:.1em;top:55%;height:5px;background:var(--wh-blood);transform-origin:left center}\n.dlc-wh-end-m{display:grid;grid-template-columns:auto 1fr;gap:4px 12px;margin:0 0 12px;font-size:13.5px}\n.dlc-wh-end-m dt{font-family:var(--dlp-sans,sans-serif);letter-spacing:.3em;color:var(--wh-blood)}\n.dlc-wh-end-m dd{margin:0;color:var(--wh-txt)}\n.dlc-wh-end .dlc-wh-body{border-left-color:rgba(201,38,78,.4)}\n.dlc-wh-end-f{margin-top:12px;font-family:var(--dlp-sans,sans-serif);font-size:11.5px;letter-spacing:.18em;color:var(--wh-txt2)}\n/* Hiệu ứng động: chỉ chạy ở mức Đầy đủ */\n[data-dlp-motion=full] .dlc-wh-tide{animation:dlcWhTide 22s linear infinite}\n[data-dlp-motion=full] .dlc-wh-scan{animation:dlcWhScan 5.6s cubic-bezier(.45,0,.55,1) infinite}\n[data-dlp-motion=full] .dlc-wh[data-writing] .dlc-wh-scan{animation-duration:1.5s}\n[data-dlp-motion=full] .dlc-wh-rays{animation:dlcWhSpin 46s linear infinite}\n[data-dlp-motion=full] .dlc-wh-iris{animation:dlcWhLook 9s ease-in-out infinite}\n[data-dlp-motion=full] .dlc-wh-lidg{animation:dlcWhBlink 7.5s ease-in-out infinite}\n[data-dlp-motion=full] .dlc-wh-gaze[data-pov=ghost]{animation:dlcWhGhost 5s steps(1) infinite}\n[data-dlp-motion=full] .dlc-wh-gaze[data-tier=kill] .dlc-wh-chip{animation:dlcWhBeat 1.6s ease-in-out infinite}\n[data-dlp-motion=full] .dlc-wh-gaze[data-tier=kill]::after{content:'';position:absolute;left:0;right:0;bottom:0;height:2px;background:linear-gradient(90deg,transparent,var(--wh-blood),transparent);animation:dlcWhVein 2.4s ease-in-out infinite}\n[data-dlp-motion=full] .dlc-wh[data-play] .dlc-wh-c{animation:dlcWhCorner .7s cubic-bezier(.2,.8,.2,1) both;animation-delay:var(--dlc-t,0s)}\n[data-dlp-motion=full] .dlc-wh[data-play] .dlc-wh-eye .dlc-wh-lidg{animation:dlcWhOpen 1.1s cubic-bezier(.3,.7,.2,1) both,dlcWhBlink 7.5s ease-in-out 1.1s infinite;animation-delay:var(--dlc-t,0s),calc(var(--dlc-t,0s) + 1.1s)}\n[data-dlp-motion=full] .dlc-wh[data-play] .dlc-wh-body,[data-dlp-motion=full] .dlc-wh[data-play] .dlc-wh-plan{animation:dlcWhRise .7s ease-out both;animation-delay:calc(var(--dlc-t,0s) + .35s)}\n[data-dlp-motion=full] .dlc-wh-end[data-play] .dlc-wh-tri{animation:dlcWhDrop .9s cubic-bezier(.5,0,.3,1.3) both;animation-delay:var(--dlc-t,0s)}\n[data-dlp-motion=full] .dlc-wh-end[data-play] .dlc-wh-redact{animation:dlcWhRedact 1.2s cubic-bezier(.7,0,.2,1) both;animation-delay:calc(var(--dlc-t,0s) + .5s)}\n[data-dlp-motion=full] .dlc-wh-end[data-play] .dlc-wh-end-t span{animation:dlcWhSlam .5s cubic-bezier(.2,.9,.3,1.4) both;animation-delay:calc(var(--dlc-t,0s) + .25s)}\n[data-dlp-motion=reduced] .dlc-wh[data-play] .dlc-wh-body{animation:dlcWhRise .3s ease-out both}\n@keyframes dlcWhTide{to{transform:translateX(-50%)}}\n@keyframes dlcWhScan{0%{top:-45%;opacity:0}12%{opacity:1}85%{opacity:1}100%{top:105%;opacity:0}}\n@keyframes dlcWhSpin{to{transform:rotate(360deg)}}\n@keyframes dlcWhLook{0%,100%{transform:translateX(0)}22%{transform:translateX(-5px)}30%{transform:translateX(-5px) translateY(1px)}58%{transform:translateX(5px)}70%{transform:translateX(4px) translateY(-1px)}}\n@keyframes dlcWhBlink{0%,93%,100%{transform:scaleY(1)}96%{transform:scaleY(.08)}}\n@keyframes dlcWhOpen{0%{transform:scaleY(.04)}55%{transform:scaleY(.04)}100%{transform:scaleY(1)}}\n@keyframes dlcWhGhost{0%,100%{opacity:1}31%{opacity:.82}33%{opacity:1}71%{opacity:.9}72%{opacity:1}}\n@keyframes dlcWhBeat{0%,100%{filter:none}12%{filter:brightness(1.5) drop-shadow(0 0 6px rgba(201,38,78,.9))}24%{filter:none}36%{filter:brightness(1.3)}}\n@keyframes dlcWhVein{0%,100%{opacity:.35}50%{opacity:1}}\n@keyframes dlcWhCorner{from{transform:scale(2.6);opacity:0}to{transform:none;opacity:1}}\n@keyframes dlcWhRise{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}\n@keyframes dlcWhDrop{from{transform:translateY(-70%);opacity:0;filter:blur(3px)}to{transform:none;opacity:.9;filter:none}}\n@keyframes dlcWhRedact{0%{transform:scaleX(0)}55%{transform:scaleX(1);height:1.15em;top:-.05em}100%{transform:scaleX(1);height:5px;top:55%}}\n@keyframes dlcWhSlam{from{transform:scale(1.5);opacity:0;letter-spacing:.6em}to{transform:none;opacity:1}}\n/* Trang thanh trạng thái */\n.dlc-whp{position:relative;isolation:isolate;color:var(--wh-txt);font-family:\"Noto Serif SC\",\"Source Han Serif SC\",\"Songti SC\",serif;background:linear-gradient(180deg,var(--wh-p2),var(--wh-ink) 70%);border:1px solid rgba(199,164,102,.3);padding:14px 14px 16px}\n.dlc-whp[data-kill]{border-color:rgba(201,38,78,.5);box-shadow:inset 0 0 50px -20px rgba(201,38,78,.45)}\n.dlc-whp-end{display:flex;flex-wrap:wrap;align-items:baseline;gap:4px 12px;margin:-14px -14px 12px;padding:8px 14px;color:#FCE9EE;\n  background:repeating-linear-gradient(-45deg,rgba(0,0,0,.18) 0 8px,transparent 8px 16px),var(--wh-blood)}\n.dlc-whp-end b{font-size:15px;letter-spacing:.4em}.dlc-whp-end span{font-family:\"Noto Sans SC\",sans-serif;font-size:12px}\n.dlc-whp-top{display:grid;grid-template-columns:132px minmax(0,1fr);gap:14px;align-items:center}\n.dlc-whp-eyebox{position:relative;height:84px;display:grid;place-items:center;overflow:hidden;border:1px solid rgba(199,164,102,.25);background:radial-gradient(closest-side,rgba(95,182,176,.18),transparent)}\n.dlc-whp-eyebox .dlc-wh-tide{width:200%}\n.dlc-whp-eye{width:120px;height:64px}\n.dlc-whp-k{font-family:\"Noto Sans SC\",sans-serif;font-size:10.5px;letter-spacing:.5em;color:var(--wh-teal)}\n.dlc-whp-id h4{margin:2px 0 6px;font-size:21px;letter-spacing:.2em;color:var(--wh-gold2);font-weight:800}\n.dlc-whp-id h4 small{font-size:13px;letter-spacing:.1em;color:var(--wh-gold);font-weight:500}\n.dlc-whp-tags{display:flex;flex-wrap:wrap;gap:6px;align-items:center}\n.dlc-whp-tag{font-family:\"Noto Sans SC\",sans-serif;font-size:11.5px;letter-spacing:.1em;padding:1px 7px;border:1px solid rgba(95,182,176,.5);color:var(--wh-teal2)}\n.dlc-whp-tag[data-gaze=open]{border-color:var(--wh-gold);color:var(--wh-gold2)}\n.dlc-whp-tag[data-gaze=off]{opacity:.65}\n.dlc-whp-tag[data-nova=\"confirmed\"]{border-color:var(--wh-blood);color:#F6A9BC}\n.dlc-whp-nova{margin:14px 0 4px;padding:10px 12px;border:1px solid rgba(95,182,176,.35);background:linear-gradient(180deg,rgba(95,182,176,.08),rgba(6,12,15,.65))}\n.dlc-whp-nova[data-locked=\"1\"]{border-color:rgba(201,38,78,.48);background:linear-gradient(180deg,rgba(201,38,78,.12),rgba(6,12,15,.72))}\n.dlc-whp-nova-hd{display:flex;flex-wrap:wrap;align-items:baseline;gap:4px 10px;margin-bottom:8px}\n.dlc-whp-nova-hd b{font-size:13px;letter-spacing:.14em;color:var(--wh-teal2)}\n.dlc-whp-nova[data-locked=\"1\"] .dlc-whp-nova-hd b{color:#F6A9BC}\n.dlc-whp-nova-hd span{font-family:var(--dlp-sans,sans-serif);font-size:11.5px;color:var(--wh-txt2)}\n.dlc-whp-nova-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:6px}\n.dlc-whp-nstep{display:flex;flex-direction:column;gap:2px;padding:6px 8px;border:1px dashed rgba(214,227,226,.18);background:rgba(6,12,15,.55)}\n.dlc-whp-nstep b{font-size:12px;color:var(--wh-txt2)}\n.dlc-whp-nstep small{font-family:var(--dlp-sans,sans-serif);font-size:10.5px;color:rgba(142,168,170,.75)}\n.dlc-whp-nstep[data-on]{border-style:solid;border-color:var(--wh-gold);background:rgba(199,164,102,.11)}\n.dlc-whp-nstep[data-on] b{color:var(--wh-gold2)}\n.dlc-whp-nstep[data-on] small{color:var(--wh-txt)}\n.dlc-whp-q{margin:8px 0 0;font-size:12.5px;color:var(--wh-txt2);font-style:italic}\n.dlc-whp-gauges{display:grid;gap:12px;margin:16px 0 6px}\n.dlc-whp-g-h{display:flex;align-items:baseline;gap:8px;margin-bottom:5px}\n.dlc-whp-g-h span{font-size:13px;letter-spacing:.3em;color:var(--wh-gold)}\n.dlc-whp-g-h b{font-family:\"Cascadia Mono\",Consolas,monospace;font-size:22px;line-height:1;color:#fff}\n.dlc-whp-g-h em{font-style:normal;font-size:12.5px;letter-spacing:.12em;color:var(--wh-teal2)}\n.dlc-whp-g[data-tier=\"3\"] .dlc-whp-g-h em,.dlc-whp-g[data-tier=\"4\"] .dlc-whp-g-h em{color:#F08DA6}\n.dlc-whp-lock{font-style:normal;font-family:\"Noto Sans SC\",sans-serif;font-size:11px;padding:0 6px;color:#06100F;background:var(--wh-teal2)}\n.dlc-whp-g-t{position:relative;height:36px}\n.dlc-whp-g-seg{position:absolute;inset:8px 0 0;display:flex;gap:2px}\n.dlc-whp-g-seg span{flex-basis:0;min-width:0;padding-top:4px;font-family:\"Noto Sans SC\",sans-serif;font-size:10px;line-height:1.3;letter-spacing:.06em;color:rgba(214,227,226,.38);white-space:nowrap;overflow:hidden;text-overflow:clip;border-top:6px solid rgba(255,255,255,.07)}\n.dlc-whp-g-seg span[data-on]{color:rgba(214,227,226,.78)}\n.dlc-whp-g-fill{position:absolute;left:0;top:8px;height:6px;width:calc(var(--v) * 100%);background:linear-gradient(90deg,var(--wh-teal) 0,var(--wh-gold) 55%,var(--wh-blood) 100%) 0 0/calc(100% / max(var(--v),.01)) 100% no-repeat}\n.dlc-whp-g-needle{position:absolute;top:0;left:calc(var(--v) * 100%);width:0;height:0;margin-left:-5px;border:5px solid transparent;border-top:7px solid #fff;filter:drop-shadow(0 0 4px var(--wh-gold))}\n.dlc-whp-sec{margin-top:16px}\n.dlc-whp-sec h5{display:flex;align-items:baseline;gap:8px;margin:0 0 8px;font-size:14px;letter-spacing:.35em;color:var(--wh-gold2);font-weight:700;border-bottom:1px solid rgba(199,164,102,.25);padding-bottom:4px}\n.dlc-whp-sec h5 span{font-family:\"Cascadia Mono\",Consolas,monospace;font-size:11px;letter-spacing:0;color:var(--wh-txt2);font-weight:400}\n.dlc-whp-none{margin:0;font-size:12.5px;color:var(--wh-txt2)}\n.dlc-whp-moves{list-style:none;margin:0;padding:0;display:grid;gap:6px;\n  background:repeating-linear-gradient(90deg,rgba(199,164,102,.07) 0 1px,transparent 1px 34px),repeating-linear-gradient(0deg,rgba(199,164,102,.07) 0 1px,transparent 1px 34px)}\n.dlc-whp-moves li{display:grid;grid-template-columns:22px minmax(0,1fr) auto;gap:10px;align-items:start;padding:7px 9px;background:rgba(6,12,15,.72);border-left:2px solid var(--wh-gold)}\n.dlc-whp-moves b{font-size:13.5px;color:var(--wh-txt)}\n.dlc-whp-moves p{margin:2px 0 0;font-family:\"Noto Sans SC\",sans-serif;font-size:12px;color:var(--wh-txt2)}\n.dlc-whp-moves em{font-style:normal;font-family:\"Noto Sans SC\",sans-serif;font-size:11px;letter-spacing:.1em;color:var(--wh-gold)}\n.dlc-whp-piece{width:13px;height:13px;margin:3px 0 0 4px;transform:rotate(45deg);border:1.5px dashed var(--wh-gold)}\n.dlc-whp-moves li[data-s=live]{border-left-color:var(--wh-teal)}\n.dlc-whp-moves li[data-s=live] .dlc-whp-piece{border:0;background:var(--wh-teal);box-shadow:0 0 8px var(--wh-teal)}\n.dlc-whp-moves li[data-s=live] em{color:var(--wh-teal2)}\n.dlc-whp-moves li[data-s=broken]{border-left-color:#59666A;opacity:.62}\n.dlc-whp-moves li[data-s=broken] b{text-decoration:line-through;text-decoration-color:var(--wh-teal)}\n.dlc-whp-moves li[data-s=broken] .dlc-whp-piece{border:1.5px solid #59666A;background:linear-gradient(45deg,transparent 45%,#59666A 45% 55%,transparent 55%)}\n.dlc-whp-moves li[data-s=broken] em{color:#8D9A9E}\n.dlc-whp-moves li[data-s=done]{border-left-color:var(--wh-blood);background:linear-gradient(90deg,rgba(201,38,78,.2),rgba(6,12,15,.72) 60%)}\n.dlc-whp-moves li[data-s=done] .dlc-whp-piece{border:0;background:var(--wh-blood)}\n.dlc-whp-moves li[data-s=done] em{color:#F08DA6}\n.dlc-whp-clues{display:grid;grid-template-columns:repeat(auto-fill,minmax(190px,1fr));gap:8px}\n.dlc-whp-clue{position:relative;padding:8px 10px 9px;background:linear-gradient(180deg,rgba(235,212,154,.08),rgba(235,212,154,.02));border:1px solid rgba(199,164,102,.25)}\n.dlc-whp-clue::before{content:'';position:absolute;right:8px;top:-1px;width:18px;height:7px;background:var(--wh-gold);clip-path:polygon(0 0,100% 0,100% 100%,50% 60%,0 100%)}\n.dlc-whp-clue b{display:block;margin:5px 0 2px;font-size:13.5px;color:var(--wh-gold2)}\n.dlc-whp-clue p{margin:0;font-size:12.5px;color:var(--wh-txt)}\n.dlc-whp-clue small{display:block;margin-top:4px;font-family:\"Noto Sans SC\",sans-serif;font-size:11px;color:var(--wh-txt2)}\n.dlc-whp-steps{display:flex;gap:3px;align-items:center}\n.dlc-whp-steps i{font-style:normal;min-width:22px;height:18px;padding:0 4px;display:grid;place-items:center;font-size:10px;color:rgba(214,227,226,.4);border:1px solid rgba(214,227,226,.2)}\n.dlc-whp-steps i[data-on]{color:#07100F;background:var(--wh-teal);border-color:var(--wh-teal)}\n.dlc-whp-steps i[data-on]:nth-child(4){background:var(--wh-gold);border-color:var(--wh-gold)}\n.dlc-whp-clue[data-wrong]{border-style:dashed;opacity:.8}\n.dlc-whp-x{width:auto !important;padding:0 6px;color:#E7D8FF !important;background:#5A4A86;border-color:#5A4A86 !important;transform:rotate(-6deg);margin-left:4px}\n.dlc-whp[data-m=full] .dlc-wh-tide{animation:dlcWhTide 22s linear infinite}\n.dlc-whp[data-m=full] .dlc-wh-rays{animation:dlcWhSpin 46s linear infinite}\n.dlc-whp[data-m=full] .dlc-wh-iris{animation:dlcWhLook 9s ease-in-out infinite}\n.dlc-whp[data-m=full] .dlc-wh-lidg{animation:dlcWhBlink 7.5s ease-in-out infinite}\n.dlc-whp[data-m=full] .dlc-whp-moves li[data-s=live] .dlc-whp-piece{animation:dlcWhVein 1.8s ease-in-out infinite}\n.dlc-whp[data-m=full][data-kill] .dlc-whp-g:last-child .dlc-whp-g-needle{animation:dlcWhBeat 1.6s ease-in-out infinite}\n@container (max-width:420px){.dlc-whp-top{grid-template-columns:1fr}.dlc-whp-eyebox{height:74px}}\n@media (max-width:480px){.dlc-whp-top{grid-template-columns:1fr}.dlc-whp-eyebox{height:74px}.dlc-wh-stamp{display:none}.dlc-wh-end{padding-left:58px}.dlc-wh-end-t{font-size:24px}}\n/* Thanh đáy */\n.dlc-whd{display:inline-flex;align-items:center;gap:3px;padding:0 6px 0 2px;height:22px;background:var(--wh-ink);border:1px solid rgba(199,164,102,.45);color:var(--wh-gold2);font:600 11px/1 \"Cascadia Mono\",Consolas,monospace}\n.dlc-whd[data-kill]{border-color:var(--wh-blood);color:#F6A9BC}\n.dlc-whd-eye{width:30px;height:16px}\n.dlc-whd .dlc-wh-rays{display:none}\n.dlc-whd[data-m=full] .dlc-wh-lidg{animation:dlcWhBlink 6s ease-in-out infinite}\n.dlc-whd[data-m=full] .dlc-wh-iris{animation:dlcWhLook 9s ease-in-out infinite}\n@media (prefers-reduced-motion:reduce){.dlc-wh *,.dlc-wh,.dlc-whp *,.dlc-whd *{animation:none !important}}\n`;\n\n  return {\n    css,\n    tiers: { \"Quan tâm\": quanTamTier, \"Uy hiếp\": uyHiepTier },\n    blocks: { gaze: { render: gaze }, \"瞥视\": { render: gaze }, ending: { render: ending }, \"kết_cục\": { render: ending }, \"结局\": { render: ending } },\n    bar: { tab: CORE, when: U.mine, page, dock, iconPath: 'M2 12C5 7 8.5 5 12 5s7 2 10 7c-3 5-6.5 7-10 7S5 17 2 12ZM12 8.5a3.5 3.5 0 1 0 0 7a3.5 3.5 0 0 0 0-7ZM12 10.5v3' },\n  };\n}\n\nreturn DLC_PAGE_1(CORE, INFO, DLC_SHARED(CORE, INFO));";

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
