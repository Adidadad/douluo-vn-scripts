// DL-VN-REMOTE core-tien-tran.js 2.2.17
// Đấu La Cốt Lõi · Tiền Trần Hồi Hưởng

import { registerMvuSchema } from "https://testingcf.jsdelivr.net/gh/StageDog/tavern_resource/dist/util/mvu_zod.js";

const CORE = "Tiền Trần Hồi Hưởng";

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


/* Tiền Trần Hồi Hưởng · Duy Quân Vong Xuyên —— Cấu trúc biến số cốt lõi tự sự
 * CORE_DEF.schema(z):
 *   Tầng khế ước khai cuộc: Mốc cắt ký ức, Nhân vật chính đời đầu, Thái độ truyền thừa, Quy mô trọng sinh, Danh sách trọng sinh, Tổng cương kiếp trước (không giới hạn số chữ), Ẩn tình chưa rõ, Nhân quả kiếp trước (tối đa 66 mục, Vướng mắc không giới hạn số chữ);
 *   Tầng động trong ván: Hồi hưởng, Động minh, Động thái cố nhân, Mảnh ghép tiền trần, Kết cục; Bậc hồi hưởng và Bậc động minh tự động tính từ trị số.
 * CORE_DEF.onUpdated(after, before):
 *   1. Lượt đầu tự động neo Mốc cắt ký ức (<Phần hiện tại> chung cục) và Nhân vật chính đời đầu, hiệu chỉnh Hồi hưởng ban đầu theo mật độ nhân quả;
 *   2. Hộ vệ bất biến khế ước khai cuộc: khóa cứng Quy mô trọng sinh, Danh sách trọng sinh, Tổng cương kiếp trước, Ẩn tình chưa rõ và Nhân quả kiếp trước có Nguồn gốc="Thiết lập khai cuộc";
 *      Khi Ẩn tình chưa rõ=false cấm AI thêm nhân quả mới; khi Ẩn tình chưa rõ=true cho phép tối đa 2 mục Nguồn gốc="Ẩn tình hé lộ";
 *   3. Thiết luật nhân vật chính mất ký ức: ở trạng thái Bản thân đời này luôn loại bỏ nhân vật chính hiện tại khỏi Danh sách trọng sinh, Nhân quả kiếp trước, Động thái cố nhân (hỗ trợ biệt danh nguyên tác);
 *   4. Kẹp biên độ mỗi lượt: Hồi hưởng ±40, Động minh ±30;
 *   5. Tiến phần và truyền thừa đổi đời: khi qua phần mới quy đổi Hồi hưởng x0.65 và lọc cố nhân phàm trần không qua đời; khi tông môn đổi đời sang truyền nhân đặt Thái độ truyền thừa="Truyền nhân cố nhân", Hồi hưởng giảm nửa tối thiểu 10, Động minh về 0, xóa Mảnh ghép tiền trần.
 */
const CORE_DEF = (() => {
  const hoiHuongTier = [[90, 'Kiếp uyên cận kề'], [70, 'Tu La xoáy nước'], [45, 'Tiền trần bức cận'], [20, 'Cố ảnh ám đầu'], [0, 'Vong Xuyên gợn sóng']];
  const dongMinhTier = [[90, 'Kiếp này cầm cờ'], [70, 'Cách thế động minh'], [45, 'Ghép mảnh tàn ảnh'], [20, 'Sơ giác bất hòa'], [0, 'Mơ hồ sơ kiến']];
  const quyMoList = ['Nhân tuyển chỉ định', 'Quần tượng trọng yếu', 'Toàn bộ trong danh sách'];
  const truyenThuaList = ['Bản thân đời này', 'Truyền nhân cố nhân'];
  const nguonGocList = ['Thiết lập khai cuộc', 'Ẩn tình hé lộ'];
  const tuThaiList = ['Ngầm hộ đạo', 'Dò xét tiếp cận', 'Cướp đoạt cơ duyên', 'Yêu hận đan xen', 'Chấp niệm mất kiểm soát', 'Cố ý đòi mạng'];
  const loDienList = ['Chưa lộ sơ hở', 'Lời nói hành vi bất hòa', 'Nửa lộ tâm ý', 'Đã ngửa bài'];
  const tienTrienList = ['Bất hòa', 'Tàn hưởng', 'Suy luận', 'Thực chứng', 'Ngộ phán'];

  const MAX_ECHO_STEP = 40;
  const MAX_INSIGHT_STEP = 30;
  const MAX_HIDDEN_KARMA = 2;

  function toBool(v) {
    if (typeof v === 'boolean') return v;
    if (typeof v === 'number') return v !== 0;
    if (typeof v === 'string') return /^(true|1|có|bật|đã bật|mở|đã mở|yes|on)$/iu.test(v.trim());
    return false;
  }

  function cleanRoster(v) {
    const raw = Array.isArray(v)
      ? v
      : typeof v === 'string' && v.trim()
        ? v.split(/[,;\n、，；]+/u)
        : isPlainObj(v) ? Object.values(v) : [];
    const out = [];
    for (const item of raw) {
      if (typeof item !== 'string') continue;
      const nm = item.trim().slice(0, 48);
      if (nm && !out.includes(nm)) out.push(nm);
      if (out.length >= 120) break;
    }
    return out;
  }

  function heroIdentity(hero) {
    const canon = coreWho(hero);
    if (canon) return canon;
    return String((hero && (hero['Họ tên'] || hero['姓名'])) || '').replace(/[（(][^）)]*[）)]/gu, '').replace(/\s+/gu, ' ').trim();
  }

  function samePerson(a, b, part) {
    if (typeof isSameCanonPerson === 'function') return isSameCanonPerson(a, b, part);
    const ca = String(a || '').trim().toLowerCase(), cb = String(b || '').trim().toLowerCase();
    return !!ca && ca === cb;
  }

  function existsInEra(name, part) {
    if (!name || !part || typeof pastEchoRosterFor !== 'function') return false;
    const list = pastEchoRosterFor(part);
    return list.some((it) => it && samePerson(it['Tên'], name, part));
  }

  function sectGenOf(st) {
    const s = st && (st['Tông môn'] || st['宗门']);
    const rec = s && (s['Lịch sử truyền thừa'] || s['传承记录']);
    const g = rec && (rec['Đời thứ'] ?? rec['代数']);
    return typeof g === 'number' && Number.isFinite(g) ? g : 1;
  }

  const quyDoiXuyenPhan = (v) => Math.max(Math.round(v * 0.65), v >= 45 ? 20 : 10);
  const hasDynamicList = (o) => ['Động thái cố nhân', 'Mảnh ghép tiền trần'].some((k) => Array.isArray(o[k]) && o[k].length > 0);

  return {
    schema(z) {
      const k = coreKit(z);
      const bool = () => z.preprocess(toBool, z.boolean()).catch(false);
      const roster = z.preprocess(cleanRoster, z.array(z.string())).catch([]);
      return k.block('Tiền Trần Hồi Hưởng', {
        'Mốc cắt ký ức': k.str('Đấu 1 chung cục', 36),
        'Nhân vật chính đời đầu': k.str('', 48),
        'Thái độ truyền thừa': k.pick(truyenThuaList, 'Bản thân đời này'),
        'Quy mô trọng sinh': k.pick(quyMoList, 'Nhân tuyển chỉ định'),
        'Danh sách trọng sinh': roster,
        'Tổng cương kiếp trước': k.str(''),
        'Ẩn tình chưa rõ': bool(),
        'Nhân quả kiếp trước': k.list({
          'Nhân vật': k.str('', 48),
          'Tính chất': k.str('Vướng mắc kiếp trước', 40),
          'Vướng mắc': k.str(''),
          'Nguồn gốc': k.pick(nguonGocList, 'Thiết lập khai cuộc'),
        }, 66),
        'Hồi hưởng': k.int(15), 'Bậc hồi hưởng': k.derived(),
        'Động minh': k.int(0), 'Bậc động minh': k.derived(),
        'Động thái cố nhân': k.list({
          'Nhân vật': k.str('', 48),
          'Chấp niệm kiếp trước': k.str('', 160),
          'Mưu đồ kiếp này': k.str(''),
          'Tư thái': k.pick(tuThaiList, 'Dò xét tiếp cận'),
          'Mức lộ diện': k.pick(loDienList, 'Chưa lộ sơ hở'),
        }, 8),
        'Mảnh ghép tiền trần': k.list({
          'Tiêu đề': k.str('', 64),
          'Nguồn gốc': k.str('', 48),
          'Tiến triển': k.pick(tienTrienList, 'Bất hòa'),
          'Tóm tắt': k.str(''),
        }, 10),
        'Kết cục': k.ending(),
      }, (c) => ({
        ...c,
        'Bậc hồi hưởng': TIER(hoiHuongTier, c['Hồi hưởng']),
        'Bậc động minh': TIER(dongMinhTier, c['Động minh']),
      }));
    },

    onUpdated(after, before) {
      const c = after['Cốt lõi tự sự'];
      const bCore = before && (before['Cốt lõi tự sự'] || before['叙事核心']);
      const prev = bCore && _normCore(bCore['Cốt lõi'] || bCore['核心']) === 'Tiền Trần Hồi Hưởng' ? bCore : null;
      const t = after['Thời không'] || after['时空'] || {};
      const part = corePart(t) || 'Đấu 1';
      const hero = after['Nhân vật chính'] || after['主角'];
      const who = heroIdentity(hero);

      if (!prev) {
        if (corePart(t) && (!c['Mốc cắt ký ức'] || c['Mốc cắt ký ức'] === 'Đấu 1 chung cục')) c['Mốc cắt ký ức'] = `${corePart(t)} chung cục`;
        if (!c['Nhân vật chính đời đầu'] && who) c['Nhân vật chính đời đầu'] = who;
        c['Nhân quả kiếp trước'] = (Array.isArray(c['Nhân quả kiếp trước']) ? c['Nhân quả kiếp trước'] : []).filter((x) => x && x['Nhân vật'] && x['Vướng mắc']);
      } else {
        // 1. Hộ vệ bất biến khế ước khai cuộc: quy mô, danh sách, tổng cương, cờ ẩn tình và nhân quả "Thiết lập khai cuộc" do người chơi đặt bị khóa cứng
        if (prev['Mốc cắt ký ức']) c['Mốc cắt ký ức'] = prev['Mốc cắt ký ức'];
        if (prev['Nhân vật chính đời đầu']) c['Nhân vật chính đời đầu'] = prev['Nhân vật chính đời đầu'];
        if (quyMoList.includes(prev['Quy mô trọng sinh'])) c['Quy mô trọng sinh'] = prev['Quy mô trọng sinh'];
        if (typeof prev['Ẩn tình chưa rõ'] === 'boolean') c['Ẩn tình chưa rõ'] = prev['Ẩn tình chưa rõ'];
        if (typeof prev['Tổng cương kiếp trước'] === 'string') c['Tổng cương kiếp trước'] = prev['Tổng cương kiếp trước'];
        if (Array.isArray(prev['Danh sách trọng sinh'])) c['Danh sách trọng sinh'] = prev['Danh sách trọng sinh'].slice();

        if (Array.isArray(prev['Nhân quả kiếp trước'])) {
          const prevAll = prev['Nhân quả kiếp trước'];
          const locked = prevAll.filter((x) => x && x['Nhân vật'] && x['Vướng mắc'] && x['Nguồn gốc'] !== 'Ẩn tình hé lộ').map((x) => ({
            'Nhân vật': x['Nhân vật'],
            'Tính chất': x['Tính chất'] || 'Vướng mắc kiếp trước',
            'Vướng mắc': x['Vướng mắc'],
            'Nguồn gốc': 'Thiết lập khai cuộc',
          }));

          if (!c['Ẩn tình chưa rõ']) {
            c['Nhân quả kiếp trước'] = locked;
          } else {
            const prevHidden = prevAll.filter((x) => x && x['Nhân vật'] && x['Vướng mắc'] && x['Nguồn gốc'] === 'Ẩn tình hé lộ');
            const curIncoming = (Array.isArray(c['Nhân quả kiếp trước']) ? c['Nhân quả kiếp trước'] : []).filter((x) => x && x['Nhân vật'] && x['Vướng mắc']);
            const isLockedRow = (x) => locked.some((L) => L['Nhân vật'] === x['Nhân vật'] && L['Vướng mắc'] === x['Vướng mắc']);
            const hiddenMap = new Map();
            for (const h of prevHidden) hiddenMap.set(h['Nhân vật'], { 'Nhân vật': h['Nhân vật'], 'Tính chất': h['Tính chất'] || 'Vướng mắc kiếp trước', 'Vướng mắc': h['Vướng mắc'], 'Nguồn gốc': 'Ẩn tình hé lộ' });
            for (const item of curIncoming) {
              if (isLockedRow(item)) continue;
              if (locked.some((L) => samePerson(L['Nhân vật'], item['Nhân vật'], part) && L['Vướng mắc'] === item['Vướng mắc'])) continue;
              if (hiddenMap.has(item['Nhân vật']) || hiddenMap.size < MAX_HIDDEN_KARMA) {
                hiddenMap.set(item['Nhân vật'], { 'Nhân vật': item['Nhân vật'], 'Tính chất': item['Tính chất'] || 'Vướng mắc kiếp trước', 'Vướng mắc': item['Vướng mắc'], 'Nguồn gốc': 'Ẩn tình hé lộ' });
              }
            }
            c['Nhân quả kiếp trước'] = locked.concat([...hiddenMap.values()].slice(0, MAX_HIDDEN_KARMA));
          }
        }
      }

      // 2. Nhận diện truyền thừa đổi đời (Đời thứ trong Lịch sử truyền thừa tăng, hoặc đã ở Thái độ truyền thừa = Truyền nhân cố nhân)
      const prevGen = sectGenOf(before);
      const curGen = sectGenOf(after);
      const heired = !!(prev && curGen > prevGen);
      if ((prev && prev['Thái độ truyền thừa'] === 'Truyền nhân cố nhân') || heired) {
        c['Thái độ truyền thừa'] = 'Truyền nhân cố nhân';
      }

      // 3. Thiết luật nhân vật chính không có ký ức đời đầu: ở trạng thái Bản thân đời này luôn loại bỏ bản thân nhân vật chính
      const anchorRaw = String(c['Mốc cắt ký ức'] || '').replace(/\s*chung cục$/iu, '').trim();
      const anchorPart = corePart({ 'Phần hiện tại': anchorRaw }) || part;
      if (c['Thái độ truyền thừa'] === 'Bản thân đời này' && who) {
        c['Danh sách trọng sinh'] = (Array.isArray(c['Danh sách trọng sinh']) ? c['Danh sách trọng sinh'] : []).filter((n) => !samePerson(n, who, anchorPart));
        c['Nhân quả kiếp trước'] = (Array.isArray(c['Nhân quả kiếp trước']) ? c['Nhân quả kiếp trước'] : []).filter((x) => x && !samePerson(x['Nhân vật'], who, anchorPart));
        c['Động thái cố nhân'] = (Array.isArray(c['Động thái cố nhân']) ? c['Động thái cố nhân'] : []).filter((x) => x && !samePerson(x['Nhân vật'], who, part));
      }

      // 4. Hiệu chỉnh trị số, kẹp biên độ mỗi lượt và quy đổi khi đổi đời/qua phần
      const isReset = prev && hasDynamicList(prev) && !hasDynamicList(c) && !heired;
      const isPartialFixture = prev && !('Quy mô trọng sinh' in prev) && !(typeof prev['Hồi hưởng'] === 'number' && typeof prev['Động minh'] === 'number') && hasDynamicList(prev);

      if (heired) {
        const baseEcho = typeof prev['Hồi hưởng'] === 'number' ? prev['Hồi hưởng'] : c['Hồi hưởng'];
        c['Hồi hưởng'] = Math.max(10, Math.round(baseEcho * 0.5));
        c['Động minh'] = 0;
        c['Mảnh ghép tiền trần'] = [];
      } else if (prev && !isReset && !isPartialFixture) {
        if (typeof prev['Hồi hưởng'] === 'number') {
          c['Hồi hưởng'] = Math.min(prev['Hồi hưởng'] + MAX_ECHO_STEP, Math.max(prev['Hồi hưởng'] - MAX_ECHO_STEP, c['Hồi hưởng']));
        }
        if (typeof prev['Động minh'] === 'number') {
          c['Động minh'] = Math.min(prev['Động minh'] + MAX_INSIGHT_STEP, Math.max(prev['Động minh'] - MAX_INSIGHT_STEP, c['Động minh']));
        }
      } else if (!prev && c['Hồi hưởng'] === 15 && c['Động minh'] === 0) {
        if (c['Nhân quả kiếp trước'].length >= 3 || (c['Quy mô trọng sinh'] === 'Toàn bộ trong danh sách' && c['Nhân quả kiếp trước'].length >= 1)) {
          c['Hồi hưởng'] = 25;
        } else if (c['Nhân quả kiếp trước'].length >= 1 || c['Quy mô trọng sinh'] !== 'Nhân tuyển chỉ định') {
          c['Hồi hưởng'] = 20;
        }
      }

      const from = CORE_ERA[corePart(before && (before['Thời không'] || before['时空']))];
      const to = CORE_ERA[corePart(t)];
      if (prev && from && to && to > from) {
        if (!heired) c['Hồi hưởng'] = quyDoiXuyenPhan(c['Hồi hưởng']);
        c['Động thái cố nhân'] = (Array.isArray(c['Động thái cố nhân']) ? c['Động thái cố nhân'] : []).filter(
          (g) => g && (g['Mức lộ diện'] === 'Đã ngửa bài' || existsInEra(g['Nhân vật'], part) || /Thần|Long Vương|Hung thú|Ngân Long|Đế Thiên/iu.test(`${g['Nhân vật']}${g['Mưu đồ kiếp này']}`))
        );
      }
    },
  };
})();


const CORE_PAGE = "function DLC_SHARED(CORE, INFO) {\n  const CORE_CN_ALIAS = {\n    '万年黑幕': 'Vạn Niên Hắc Mạc',\n    '全员嘉豪': 'Toàn Viên Gia Hào',\n    '神界污染': 'Thần Giới Ô Nhiễm',\n    '做减求空': 'Tố Giảm Cầu Không',\n    '诸神围观': 'Chư Thần Vây Xem',\n    '衣冠修罗': 'Y Quan Tu La',\n    '诸天猎场': 'Chư Thiên Liệp Trường',\n    '前尘回响': 'Tiền Trần Hồi Hưởng',\n  };\n  const PART_CN_ALIAS = { '斗1': 'Đấu 1', '斗2': 'Đấu 2', '神界': 'Thần Giới', '斗3': 'Đấu 3' };\n  const normId = (v) => { const s = String(v == null ? '' : v).trim(); return CORE_CN_ALIAS[s] || s; };\n  const coreOf = (st) => (st && typeof st === 'object' ? (st['Cốt lõi tự sự'] || st['叙事核心'] || null) : null);\n  const mine = (st) => { const c = coreOf(st); return !!c && typeof c === 'object' && normId(c['Cốt lõi'] || c['核心']) === CORE; };\n  const num = (v, d = 0) => (typeof v === 'number' && Number.isFinite(v) ? v : d);\n  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));\n  const list = (v) => (Array.isArray(v) ? v.filter((x) => x && typeof x === 'object') : []);\n  const tierOf = (table, v) => { for (let i = 0; i < table.length; i += 1) if (v >= table[i][0]) return { i: table.length - 1 - i, name: table[i][1] }; return { i: 0, name: table[table.length - 1][1] }; };\n  const metaOf = (meta, keys, def = '') => {\n    if (!meta || typeof meta !== 'object') return def;\n    for (const k of keys) if (meta[k] != null && String(meta[k]).trim() !== '') return String(meta[k]).trim();\n    return def;\n  };\n\n  const META = /^[ \\t]*(Góc nhìn|Nguồn gốc|Nhân vật chính|Lời thoại|Nguyên nhân tử vong|Kẻ ra tay|Thứ đã chém|Loại hình|Cái giá|Thu được|Thu hoạch|Thần chỉ|Người phát|Cảnh tượng|Nội dung|Thời hạn|Phần thưởng|Trừng phạt|Trạng thái|Ban thưởng|Tặng thưởng|Điểm rơi|Nhân vật|Bề ngoài|Mưu đồ|Quân bài|Lợi hại|Tư thế|Kẻ chủ mưu|Mục tiêu|Mặt nạ|Đối tượng|Tiêu đề|Bản nguyên|Bất hòa|Phán định|Mật danh|Chức năng|Lý trí|Bậc|Vật chủ|Nhiệm vụ hiện tại|Tàn ảnh kiếp trước|Chấp niệm kiếp này|Sơ hở|Nợ cũ kiếp trước|Hành động kiếp này|Viết lại|视角|来源|主角|台词|死因|下手|所斩|类型|代价|所得|神祇|发布者|场面|内容|期限|奖励|惩罚|状态|赏赐|落点|人物|表面|图谋|筹码|利弊|姿态|主谋|目标|面具|对象|标题|本源|违和|判定|代号|职能|前世残影|今生执念|破绽|前世旧账|今生之举|改写)[ \\t]*[｜|][ \\t]*(.*)$/u;\n  function parseBlock(inner, inlineTags) {\n    const meta = {}, tags = {};\n    let text = String(inner == null ? '' : inner);\n    for (const t of inlineTags || []) {\n      tags[t] = [];\n      const escT = String(t).replace(/[.*+?^${}()|[\\]\\\\]/g, '\\\\$&');\n      text = text.replace(new RegExp(`<${escT}>([\\\\s\\\\S]*?)(?:</${escT}>|$)`, 'giu'), (_, x) => { tags[t].push(x.trim()); return ''; });\n    }\n    const lines = text.replace(/^\\n+/u, '').split('\\n');\n    while (lines.length) {\n      const m = META.exec(lines[0]);\n      if (!m) { if (!lines[0].trim()) { lines.shift(); continue; } break; }\n      if (!(m[1] in meta)) meta[m[1]] = m[2].trim();\n      lines.shift();\n    }\n    return { meta, tags, body: lines.join('\\n').trim() };\n  }\n  function play(kit) {\n    const t = kit && typeof kit.playAt === 'function' ? kit.playAt() : null;\n    return t == null ? {} : { 'data-play': true, style: { '--dlc-t': `-${t.toFixed(2)}s` } };\n  }\n  const part = (st) => {\n    const t = st && (st['Thời không'] || st['时空']);\n    const p = t && (t['Phần hiện tại'] || t['当前部']);\n    return PART_CN_ALIAS[p] || p || null;\n  };\n  const date = (st) => {\n    const t = st && (st['Thời không'] || st['时空']);\n    return String((t && (t['Ngày giới ngoại'] || t['外界日期'])) || '').replace(/\\s*Đấu La lịch$/u, '').replace(/^斗罗历/u, '');\n  };\n  const endingOf = (inner) => parseBlock(inner, []);\n  const ended = (c) => !!(c && typeof c === 'object' && ((c['Kết cục'] && (c['Kết cục']['Đã kết thúc'] === true || c['Kết cục']['Đã chung kết'] === true || c['Kết cục']['已终结'] === true)) || (c['结局'] && c['结局']['已终结'] === true)));\n\n  return { CORE, INFO, coreOf, mine, num, clamp, list, tierOf, metaOf, parseBlock, play, part, date, endingOf, ended };\n}\n\nfunction DLC_PAGE_TienTranHoiHuong(CORE, INFO, U) {\n  const hoiHuongTier = [[90, 'Kiếp uyên cận kề'], [70, 'Tu La xoáy nước'], [45, 'Tiền trần bức cận'], [20, 'Cố ảnh ám đầu'], [0, 'Vong Xuyên gợn sóng']];\n  const dongMinhTier = [[90, 'Kiếp này cầm cờ'], [70, 'Cách thế động minh'], [45, 'Ghép mảnh tàn ảnh'], [20, 'Sơ giác bất hòa'], [0, 'Mơ hồ sơ kiến']];\n\n  const POSE = {\n    'Ngầm hộ đạo': { k: 'guard', c: '#43D6C8', c2: '#A4FFF5', bg: 'rgba(67,214,200,.16)', tag: 'Ẩn lân hộ đạo' },\n    'Dò xét tiếp cận': { k: 'probe', c: '#8BB8F0', c2: '#D8EAFF', bg: 'rgba(139,184,240,.16)', tag: 'Cách sương dò xét' },\n    'Cướp đoạt cơ duyên': { k: 'seize', c: '#E8B968', c2: '#FFE6B3', bg: 'rgba(232,185,104,.16)', tag: 'Tranh trước đoạt thế' },\n    'Yêu hận đan xen': { k: 'tangle', c: '#C688FF', c2: '#EBD4FF', bg: 'rgba(198,136,255,.18)', tag: 'Ân oán khó giải' },\n    'Chấp niệm mất kiểm soát': { k: 'mania', c: '#EB4F6A', c2: '#FFA6B6', bg: 'rgba(235,79,106,.22)', tag: 'Điên chấp sắp giam' },\n    'Cố ý đòi mạng': { k: 'kill', c: '#FF385C', c2: '#FFC2CE', bg: 'rgba(255,56,92,.25)', tag: 'Nợ máu đòi mạng' },\n  };\n  const POSE_ALIAS = {\n    '暗中护道': 'Ngầm hộ đạo',\n    '试探接近': 'Dò xét tiếp cận',\n    '抢夺机缘': 'Cướp đoạt cơ duyên',\n    '爱恨交织': 'Yêu hận đan xen',\n    '执念失控': 'Chấp niệm mất kiểm soát',\n    '蓄意索命': 'Cố ý đòi mạng',\n  };\n  const poseKey = (s) => POSE_ALIAS[s] || s;\n  const poseOf = (s) => POSE[poseKey(s)] || POSE['Dò xét tiếp cận'];\n\n  const EXPOSE = {\n    'Chưa lộ sơ hở': { k: 'hid', txt: 'Chưa lộ sơ hở', c: '#7E98B5' },\n    'Lời nói hành vi bất hòa': { k: 'odd', txt: 'Lời nói hành vi bất hòa', c: '#E8B968' },\n    'Nửa lộ tâm ý': { k: 'half', txt: 'Nửa lộ tâm ý', c: '#43D6C8' },\n    'Đã ngửa bài': { k: 'open', txt: 'Đã ngửa bài', c: '#FFA6B6' },\n  };\n  const EXPOSE_ALIAS = {\n    '未露破绽': 'Chưa lộ sơ hở',\n    '言行违和': 'Lời nói hành vi bất hòa',\n    '半明心迹': 'Nửa lộ tâm ý',\n    '已摊牌': 'Đã ngửa bài',\n  };\n  const exposeOf = (s) => EXPOSE[EXPOSE_ALIAS[s] || s] || EXPOSE['Chưa lộ sơ hở'];\n\n  const STEP = {\n    'Bất hòa': { k: 'odd', txt: 'Bất hòa', c: '#8BB8F0', c2: '#D8EAFF' },\n    'Tàn hưởng': { k: 'echo', txt: 'Tàn hưởng', c: '#C688FF', c2: '#EBD4FF' },\n    'Suy luận': { k: 'infer', txt: 'Suy luận', c: '#E8B968', c2: '#FFE6B3' },\n    'Thực chứng': { k: 'proof', txt: 'Thực chứng', c: '#43D6C8', c2: '#A4FFF5' },\n    'Ngộ phán': { k: 'err', txt: 'Ngộ phán', c: '#EB4F6A', c2: '#FFA6B6' },\n  };\n  const STEP_ALIAS = {\n    '违和': 'Bất hòa',\n    '残响': 'Tàn hưởng',\n    '推论': 'Suy luận',\n    '实证': 'Thực chứng',\n    '误判': 'Ngộ phán',\n  };\n  const stepOf = (s) => STEP[STEP_ALIAS[s] || s] || STEP['Bất hòa'];\n\n  const SCALE_ALIAS = {\n    '指定人选': 'Nhân tuyển chỉ định',\n    '重要群像': 'Quần tượng trọng yếu',\n    '在册全员': 'Toàn bộ trong danh sách',\n  };\n  const TAG_ALIAS = {\n    '白月光殉道': 'Ánh trăng sáng tuẫn đạo',\n    '救命恩重': 'Ân nặng cứu mạng',\n    '挚爱背叛': 'Chí ái phản bội',\n    '宿敌血债': 'Huyết trái túc địch',\n    '师徒反目': 'Sư đồ trở mặt',\n    '单向亏欠': 'Mắc nợ một chiều',\n    '并肩战死': 'Kề vai chiến tử',\n    '旧世纠葛': 'Vướng mắc kiếp trước',\n  };\n  const ECHO_TIER_ALIAS = {\n    '劫渊临头': 'Kiếp uyên cận kề',\n    '修罗漩涡': 'Tu La xoáy nước',\n    '前尘迫近': 'Tiền trần bức cận',\n    '故影暗投': 'Cố ảnh ám đầu',\n    '忘川微澜': 'Vong Xuyên gợn sóng',\n  };\n  const INSIGHT_TIER_ALIAS = {\n    '今我执棋': 'Kiếp này cầm cờ',\n    '隔世洞明': 'Cách thế động minh',\n    '残影拼图': 'Ghép mảnh tàn ảnh',\n    '违和初觉': 'Sơ giác bất hòa',\n    '懵懂初见': 'Mơ hồ sơ kiến',\n  };\n\n  let _uid = 0;\n  const uid = (tag) => `qcc-${tag}-${++_uid}`;\n  const hash = (s) => { let x = 23; for (const ch of String(s || '')) x = (x * 43 + ch.codePointAt(0)) >>> 0; return x || 1; };\n\n  function withPlay(kit, attrs) {\n    const pl = U.play(kit);\n    return { ...attrs, ...pl, style: { ...(attrs.style || {}), ...(pl.style || {}) } };\n  }\n\n  /** Bo phan tich du phong cho <Hoi huong> / <Tuc duyen> / <Ket cuc> (ho tro ca khoa VN va CN) */\n  const ECHO_META = /^[ \\t]*(Nhân vật|Tàn ảnh kiếp trước|Chấp niệm kiếp này|Sơ hở|Nợ cũ kiếp trước|Hành động kiếp này|Viết lại|Điểm rơi|Nguyên nhân tử vong|Kẻ ra tay|人物|前世残影|今生执念|破绽|前世旧账|今生之举|改写|落点|死因|下手)[ \\t]*[｜|][ \\t]*(.*)$/iu;\n  function parseEcho(inner) {\n    const b = U.parseBlock(inner, []);\n    if (!b.body) return b;\n    const lines = b.body.split('\\n');\n    while (lines.length) {\n      const m = ECHO_META.exec(lines[0]);\n      if (!m) { if (!lines[0].trim()) { lines.shift(); continue; } break; }\n      if (!(m[1] in b.meta)) b.meta[m[1]] = m[2].trim();\n      lines.shift();\n    }\n    b.body = lines.join('\\n').trim();\n    return b;\n  }\n\n  function corners(h) {\n    return ['tl', 'tr', 'bl', 'br'].map((k) => h('i', { class: 'dlc-qc-corner ' + k, 'aria-hidden': 'true' }));\n  }\n\n  /** An trien guong vo day do SVG */\n  function mirrorCrest(sv, name, pose, cls) {\n    const rot = (hash(name || 'Co nhan') % 12) * 30;\n    return sv('svg', {\n      class: 'dlc-qc-crest' + (cls ? ' ' + cls : ''),\n      viewBox: '-18 -18 36 36',\n      'aria-hidden': 'true',\n      style: { '--pc': pose.c, '--pc2': pose.c2 },\n    },\n      sv('circle', { class: 'qcc-cr-ring', cx: 0, cy: 0, r: 15.5 }),\n      sv('g', { transform: `rotate(${rot})` },\n        sv('polygon', { class: 'qcc-cr-shard a', points: '0,-13 8,-3 2,4 -6,-4' }),\n        sv('polygon', { class: 'qcc-cr-shard b', points: '3,5 12,1 6,12 -3,10' }),\n        sv('polygon', { class: 'qcc-cr-shard c', points: '-7,-2 -2,7 -11,8 -13,-4' })),\n      sv('path', { class: 'qcc-cr-knot', d: 'M-6 0 C-2 -5 2 5 6 0 C2 -5 -2 5 -6 0 Z' }),\n      sv('circle', { class: 'qcc-cr-dot', cx: 0, cy: 0, r: 2 }));\n  }\n\n  /** Trung khu guong vo anh trang va chi do chu sa SVG (dung cho <Hoi huong>) */\n  function mirrorCenterSvg(sv, pose) {\n    const gId = uid('mir');\n    return sv('svg', { class: 'dlc-qc-mirror-svg', viewBox: '-56 -48 112 96', 'aria-hidden': 'true' },\n      sv('defs', null,\n        sv('radialGradient', { id: gId, cx: '50%', cy: '50%', r: '55%' },\n          sv('stop', { offset: '0%', 'stop-color': pose.c2, 'stop-opacity': '.42' }),\n          sv('stop', { offset: '62%', 'stop-color': '#43D6C8', 'stop-opacity': '.14' }),\n          sv('stop', { offset: '100%', 'stop-color': '#09111B', 'stop-opacity': '0' }))),\n      sv('circle', { cx: 0, cy: 0, r: 44, fill: `url(#${gId})` }),\n      sv('ellipse', { class: 'qcc-m-rip r1', cx: 0, cy: 32, rx: 38, ry: 7 }),\n      sv('ellipse', { class: 'qcc-m-rip r2', cx: 0, cy: 32, rx: 24, ry: 4.2 }),\n      sv('g', { class: 'qcc-m-orbit' },\n        sv('circle', { class: 'qcc-m-halo', cx: 0, cy: -2, r: 30 })),\n      sv('g', { class: 'qcc-m-shards' },\n        sv('polygon', { class: 'qcc-ms s1', points: '-2,-31 19,-18 6,-3 -11,-12' }),\n        sv('polygon', { class: 'qcc-ms s2', points: '-14,-10 4,-1 -4,19 -23,6' }),\n        sv('polygon', { class: 'qcc-ms s3', points: '8,-1 25,-8 20,14 2,21' }),\n        sv('polygon', { class: 'qcc-ms s4', points: '-22,-16 -6,-28 -12,-12 -25,-4' })),\n      sv('path', { class: 'qcc-m-thread', d: 'M-44 -6 C-22 -22 -10 12 0 -2 C10 -16 24 16 44 -4' }),\n      sv('circle', { class: 'qcc-m-core', cx: 0, cy: -2, r: 3.6 }));\n  }\n\n  // ───────── Chinh van khoi 1: <Hoi huong> (hoi uc cach the va song long kiep nay) ─────────\n  function echoBlock(seg, kit) {\n    const { h, sv, sub, env } = kit;\n    const b = parseEcho(seg.inner);\n    const who = U.metaOf(b.meta, ['Nhân vật', '人物'], 'Cố nhân');\n    const past = U.metaOf(b.meta, ['Tàn ảnh kiếp trước', '前世残影']);\n    const vow = U.metaOf(b.meta, ['Chấp niệm kiếp này', '今生执念']);\n    const flaw = U.metaOf(b.meta, ['Sơ hở', '破绽']);\n    const c = U.coreOf(env && env.stat) || {};\n    const hit = U.list(c['Động thái cố nhân'] || c.故人动向).find((x) => {\n      const nm = x['Nhân vật'] || x.人物;\n      return nm && (nm === who || who.includes(nm) || nm.includes(who));\n    });\n    const rawPose = hit && (hit['Tư thái'] || hit.姿态);\n    const pose = poseOf(rawPose);\n    const badgeTxt = rawPose ? (POSE_ALIAS[rawPose] || rawPose) : pose.tag;\n\n    return h('aside', withPlay(kit, {\n      class: 'dlc-qc dlc-qc-echo',\n      'data-pose': pose.k,\n      'data-writing': !seg.closed ? '1' : null,\n      style: { '--pc': pose.c, '--pc2': pose.c2, '--pbg': pose.bg },\n    }),\n      ...corners(h),\n      h('header', { class: 'dlc-qc-hd' },\n        h('div', { class: 'dlc-qc-mhd' },\n          mirrorCrest(sv, who, pose),\n          h('div', { class: 'dlc-qc-title' },\n            h('span', { class: 'dlc-qc-kicker', text: 'Tiền Trần Hồi Hưởng · Sóng Lòng Cách Thế (Nhân vật chính chưa hay)' }),\n            h('strong', { class: 'dlc-qc-who', text: who })),\n          h('em', { class: 'dlc-qc-badge', text: badgeTxt }))),\n      (past || vow) ? h('div', { class: 'dlc-qc-triptych' },\n        h('div', { class: 'dlc-qc-wing past' },\n          h('span', { class: 'dlc-qc-wk', text: 'Đời thứ nhất · Tàn ảnh kiếp trước' }),\n          h('p', { text: past || 'Sương mù tiền trần dày đặc, bóng cũ chưa hiện' })),\n        h('div', { class: 'dlc-qc-center' }, mirrorCenterSvg(sv, pose)),\n        h('div', { class: 'dlc-qc-wing now' },\n          h('span', { class: 'dlc-qc-wk', text: 'Đời thứ hai · Chấp niệm kiếp này' }),\n          h('p', { text: vow || 'Nén hơi dõi nhìn, âm thầm toan tính' }))) : null,\n      flaw ? h('div', { class: 'dlc-qc-flaw' },\n        h('i', { text: 'Sơ hở trong cuộc' }),\n        h('span', { text: flaw })) : null,\n      b.body ? h('div', { class: 'dlc-qc-body' }, sub(b.body)) : null);\n  }\n\n  // ───────── Chinh van khoi 2: <Tuc duyen> (tien tri doi menh / tang doat co duyen / ngua bai cach the) ─────────\n  function karmaBlock(seg, kit) {\n    const { h, sv, sub } = kit;\n    const b = parseEcho(seg.inner);\n    const who = U.metaOf(b.meta, ['Nhân vật', '人物'], 'Cố nhân trọng sinh');\n    const debt = U.metaOf(b.meta, ['Nợ cũ kiếp trước', '前世旧账']);\n    const act = U.metaOf(b.meta, ['Hành động kiếp này', '今生之举']);\n    const shift = U.metaOf(b.meta, ['Viết lại', '改写']);\n    const land = U.metaOf(b.meta, ['Điểm rơi', '落点']);\n\n    return h('aside', withPlay(kit, {\n      class: 'dlc-qc dlc-qc-karma',\n      'data-writing': !seg.closed ? '1' : null,\n    }),\n      ...corners(h),\n      h('header', { class: 'dlc-qc-khd' },\n        sv('svg', { class: 'dlc-qc-knot-svg', viewBox: '0 0 120 34', 'aria-hidden': 'true' },\n          sv('path', { class: 'old-arc', d: 'M6 25 Q44 24 58 17 T114 8' }),\n          sv('path', { class: 'new-arc', d: 'M6 25 Q44 24 58 17 Q82 12 114 26' }),\n          sv('circle', { class: 'knot-pt', cx: 58, cy: 17, r: 4.2 }),\n          sv('circle', { class: 'knot-halo', cx: 58, cy: 17, r: 8.5 })),\n        h('div', { class: 'dlc-qc-ktitle' },\n          h('span', { class: 'dlc-qc-kicker', text: 'Túc Duyên Hạ Tử · Mệnh Quỹ Lệch Hướng' }),\n          h('strong', { class: 'dlc-qc-who', text: who })),\n        h('em', { class: 'dlc-qc-kseal', text: 'Đối chiếu nhân quả' })),\n      h('div', { class: 'dlc-qc-ledger' },\n        debt ? h('div', { class: 'dlc-qc-row' }, h('i', { class: 'k1', text: 'Nợ cũ kiếp trước' }), h('span', { text: debt })) : null,\n        act ? h('div', { class: 'dlc-qc-row' }, h('i', { class: 'k2', text: 'Hành động kiếp này' }), h('span', { text: act })) : null,\n        shift ? h('div', { class: 'dlc-qc-row' }, h('i', { class: 'k3', text: 'Viết lại mệnh quỹ' }), h('span', { text: shift })) : null,\n        land ? h('div', { class: 'dlc-qc-row land' }, h('i', { class: 'k4', text: 'Điểm rơi chính tuyến' }), h('span', { text: land })) : null),\n      b.body ? h('div', { class: 'dlc-qc-body' }, sub(b.body)) : null);\n  }\n\n  // ───────── Chinh van khoi 3: <Ket cuc> (no mau doi nay tra / chiet duc tu lung) ─────────\n  function endingBlock(seg, kit) {\n    const { h, sv, sub } = kit;\n    const b = parseEcho(seg.inner);\n    const cause = U.metaOf(b.meta, ['Nguyên nhân tử vong', '死因'], 'Kiếp số tiền trần đã mãn');\n    const killer = U.metaOf(b.meta, ['Kẻ ra tay', '下手'], 'Cố nhân kiếp trước');\n    const isCage = /giam|cầm|tù|lồng|chiết dực|gãy cánh|nuôi nhốt|giam lỏng|khóa|xích|囚|禁|笼|折翼|圈养|软禁|锁/iu.test(cause);\n    const kind = isCage ? 'cage' : 'debt';\n\n    return h('aside', withPlay(kit, {\n      class: 'dlc-qc dlc-qc-end',\n      'data-kind': kind,\n    }),\n      ...corners(h),\n      h('div', { class: 'dlc-qc-end-top' },\n        sv('svg', { class: 'dlc-qc-end-svg', viewBox: '-46 -36 92 72', 'aria-hidden': 'true' },\n          isCage\n            ? [\n              sv('circle', { class: 'cage-ring r1', cx: 0, cy: 0, r: 30 }),\n              sv('circle', { class: 'cage-ring r2', cx: 0, cy: 0, r: 22 }),\n              [-16, -8, 0, 8, 16].map((x) => sv('line', { class: 'cage-bar', x1: x, y1: -26, x2: x, y2: 26 })),\n              sv('polygon', { class: 'end-shard', points: '0,-11 7,0 0,11 -7,0' }),\n            ]\n            : [\n              sv('polygon', { class: 'end-shard l', points: '-22,-16 -2,-24 -6,6 -26,10' }),\n              sv('polygon', { class: 'end-shard r', points: '4,-20 24,-10 18,14 0,8' }),\n              sv('path', { class: 'end-slash', d: 'M-34 22 L34 -22' }),\n              sv('ellipse', { class: 'end-pool', cx: 0, cy: 26, rx: 32, ry: 5 }),\n            ]),\n        h('span', { class: 'dlc-qc-end-k', text: isCage ? 'Chung cục · Chiết Dực Tù Lung' : 'Chung cục · Nợ Máu Đời Này Trả' }),\n        h('h4', { class: 'dlc-qc-end-t', text: cause }),\n        h('p', { class: 'dlc-qc-end-by' }, h('i', { text: isCage ? 'Kẻ cầm tù' : 'Kẻ ra tay' }), killer)),\n      b.body ? h('div', { class: 'dlc-qc-body' }, sub(b.body)) : null);\n  }\n\n  // ───────── Tab thanh trang thai: Tien Tran Hoi Huong ─────────\n  function gaugeCard(h, label, val, table, tierName, accent) {\n    const pct = `${U.clamp(val, 0, 100)}%`;\n    const cur = tierName || U.tierOf(table, val).name;\n    return h('div', { class: 'dlc-qcp-gauge', 'data-g': accent },\n      h('div', { class: 'dlc-qcp-ghd' },\n        h('span', { class: 'gk', text: label }),\n        h('strong', { class: 'gv', text: String(val) }),\n        h('em', { class: 'gt', text: cur })),\n      h('div', { class: 'dlc-qcp-bar', style: { '--v': pct } },\n        h('i', { class: 'dlc-qcp-bar-fill' }),\n        h('b', { class: 'dlc-qcp-bar-m' })),\n      h('div', { class: 'dlc-qcp-tiers' },\n        table.slice().reverse().map(([lo, nm]) => h('span', { 'data-on': nm === cur ? '1' : null, text: `${lo}+ ${nm}` }))));\n  }\n\n  function page(st, kit) {\n    const { h, sv } = kit;\n    const c = U.coreOf(st) || {};\n    const echoVal = U.num(c['Hồi hưởng'] ?? c.回响, 15);\n    const insightVal = U.num(c['Động minh'] ?? c.洞明, 0);\n    const rawScale = c['Quy mô trọng sinh'] || c.重生规模 || 'Nhân tuyển chỉ định';\n    const scale = SCALE_ALIAS[rawScale] || rawScale;\n    const rawRoster = c['Danh sách trọng sinh'] || c.重生名单;\n    const roster = Array.isArray(rawRoster) ? rawRoster.filter((x) => typeof x === 'string' && x.trim()) : [];\n    const rawSummary = c['Tổng cương kiếp trước'] ?? c.前世总纲;\n    const summary = typeof rawSummary === 'string' ? rawSummary.trim() : '';\n    const karmas = U.list(c['Nhân quả kiếp trước'] || c.前世因果);\n    const movers = U.list(c['Động thái cố nhân'] || c.故人动向);\n    const clues = U.list(c['Mảnh ghép tiền trần'] || c.前尘碎片);\n    const rawHerit = c['Thái độ truyền thừa'] || c.传承态;\n    const isHeir = rawHerit === 'Truyền nhân cố nhân' || rawHerit === '故人传人';\n    const rawCut = c['Mốc cắt ký ức'] || c.记忆截点;\n    const memCut = rawCut ? String(rawCut).replace(/终局$/u, ' chung cục') : ((U.part(st) || 'Đấu 1') + ' chung cục');\n    const firstHero = c['Nhân vật chính đời đầu'] || c.初代主角 || '';\n    const blind = !!(c['Ẩn tình chưa rõ'] ?? c.未知隐情);\n    const rawEchoTier = c['Bậc hồi hưởng'] || c.回响档位;\n    const echoTier = (rawEchoTier && (ECHO_TIER_ALIAS[rawEchoTier] || rawEchoTier)) || U.tierOf(hoiHuongTier, echoVal).name;\n    const rawInsightTier = c['Bậc động minh'] || c.洞明档位;\n    const insightTier = (rawInsightTier && (INSIGHT_TIER_ALIAS[rawInsightTier] || rawInsightTier)) || U.tierOf(dongMinhTier, insightVal).name;\n\n    return h('section', { class: 'dlc-qcp', 'data-m': kit.motion || 'full' },\n      h('header', { class: 'dlc-qcp-hd' },\n        sv('svg', { class: 'dlc-qcp-dial', viewBox: '-42 -42 84 84', 'aria-hidden': 'true' },\n          sv('circle', { class: 'd-outer', cx: 0, cy: 0, r: 38 }),\n          sv('g', { class: 'd-rot' },\n            sv('circle', { class: 'd-dash', cx: 0, cy: 0, r: 31 }),\n            [0, 60, 120, 180, 240, 300].map((a) => sv('line', { class: 'd-tick', x1: 0, y1: -31, x2: 0, y2: -36, transform: `rotate(${a})` }))),\n          sv('polygon', { class: 'd-shard a', points: '0,-24 15,-7 4,6 -11,-8' }),\n          sv('polygon', { class: 'd-shard b', points: '-12,-4 3,8 -5,23 -20,9' }),\n          sv('polygon', { class: 'd-shard c', points: '6,7 21,-3 16,18 1,22' }),\n          sv('path', { class: 'd-knot', d: 'M-16 0 C-6 -10 6 10 16 0 C6 -10 -6 10 -16 0 Z' }),\n          sv('circle', { class: 'd-core', cx: 0, cy: 0, r: 3.2 })),\n        h('div', { class: 'dlc-qcp-hmeta' },\n          h('h4', null, 'Tiền Trần Hồi Hưởng', h('small', { text: ' · Duy Quân Vong Xuyên' })),\n          h('p', { class: 'dlc-qcp-sub', text: (INFO && INFO['Dẫn nhập']) || '' }),\n          h('div', { class: 'dlc-qcp-chips' },\n            h('span', { class: 'chip river', text: `Quy mô: ${scale}` }),\n            h('span', { class: 'chip', text: `Mốc cắt: ${memCut}` }),\n            isHeir ? h('span', { class: 'chip amber', text: `Truyền nhân cố nhân${firstHero ? ' · Đời đầu ' + firstHero : ''}` }) : h('span', { class: 'chip', text: 'Chỉ nhân vật chính không có ký ức kiếp trước' }),\n            blind ? h('span', { class: 'chip crimson', text: 'Ẩn giấu ẩn tình kiếp trước' }) : null))),\n\n      h('div', { class: 'dlc-qcp-gauges' },\n        gaugeCard(h, 'Hồi hưởng · Sóng Nhân Quả Cố Nhân', echoVal, hoiHuongTier, echoTier, 'echo'),\n        gaugeCard(h, 'Động minh · Độ Truy Nguyên Kiếp Này', insightVal, dongMinhTier, insightTier, 'insight')),\n\n      // 1. Quyen Khe Uoc Kiep Truoc (hien thi day du khong cat ngan)\n      h('div', { class: 'dlc-qcp-sec' },\n        h('h5', null, 'Quyển Khế Ước Kiếp Trước', h('span', { text: `${scale}${scale === 'Nhân tuyển chỉ định' ? ` · ${roster.length} người` : roster.length ? ` + Bổ sung ${roster.length} người` : ''} · Nhân quả ${karmas.length} mục` })),\n        h('div', { class: 'dlc-qcp-pact' },\n          h('div', { class: 'dlc-qcp-roster' },\n            h('i', { class: 'pk', text: 'Phạm vi trọng sinh' }),\n            scale === 'Toàn bộ trong danh sách'\n              ? h('span', { class: 'ptxt', text: `Toàn bộ nhân vật nguyên tác có danh tính trong phần này đều mang ký ức trở về (trừ nhân vật chính, bách tính bình thường vô danh không có ký ức)${roster.length ? '; chỉ định thêm: ' + roster.join(', ') : ''}` })\n              : scale === 'Quần tượng trọng yếu'\n                ? h('span', { class: 'ptxt', text: `Toàn bộ nhân vật nguyên tác chủ chốt bậc S / A / B trong phần này đều mang ký ức trở về (trừ nhân vật chính)${roster.length ? '; chỉ định thêm: ' + roster.join(', ') : ''}` })\n                : roster.length\n                  ? h('div', { class: 'dlc-qcp-names' }, roster.map((n) => h('span', { class: 'nm', text: n })))\n                  : h('span', { class: 'ptxt dim', text: 'Chưa chỉ định nhân tuyển trọng sinh' })),\n          summary ? h('div', { class: 'dlc-qcp-summary' },\n            h('i', { class: 'pk', text: 'Tổng cương đời thứ nhất' }),\n            h('p', { text: summary })) : null,\n          karmas.length ? h('ul', { class: 'dlc-qcp-karmas' }, karmas.map((x) => {\n            const kWho = x['Nhân vật'] || x.人物 || 'Cố nhân chưa rõ';\n            const rawTag = x['Tính chất'] || x.性质 || 'Vướng mắc kiếp trước';\n            const kTag = TAG_ALIAS[rawTag] || rawTag;\n            const kSrc = x['Nguồn gốc'] || x.来源;\n            const isRev = kSrc === 'Ẩn tình hé lộ' || kSrc === '暗藏揭晓';\n            const kText = x['Vướng mắc'] || x.纠葛 || '';\n            return h('li', { 'data-hidden': isRev ? '1' : null },\n              h('div', { class: 'khd' },\n                h('b', { text: kWho }),\n                h('em', { class: 'ktag', text: kTag }),\n                isRev ? h('span', { class: 'krev', text: 'Ẩn tình hé lộ' }) : null),\n              h('p', { class: 'kbody', text: kText }));\n          })) : (!summary ? h('p', { class: 'dlc-qcp-none', text: 'Chưa thiết lập sẵn ân oán tình thù riêng của kiếp trước, cố nhân trọng sinh nhập cuộc theo ký ức chung cục nguyên tác đời thứ nhất.' }) : null))),\n\n      // 2. Dong Thai Co Nhan\n      h('div', { class: 'dlc-qcp-sec' },\n        h('h5', null, 'Động Thái Cố Nhân', h('span', { text: `${movers.length}/8` })),\n        movers.length ? h('ul', { class: 'dlc-qcp-movers' }, movers.map((x) => {\n          const rawPose = x['Tư thái'] || x.姿态;\n          const p = poseOf(rawPose);\n          const poseTxt = rawPose ? (POSE_ALIAS[rawPose] || rawPose) : 'Dò xét tiếp cận';\n          const ex = exposeOf(x['Mức lộ diện'] || x.暴露度);\n          const mWho = x['Nhân vật'] || x.人物 || 'Cố nhân chưa rõ';\n          const mPast = x['Chấp niệm kiếp trước'] || x.前世执念;\n          const mNow = x['Mưu đồ kiếp này'] || x.今生图谋;\n          return h('li', { class: 'dlc-qcp-mover', 'data-pose': p.k, style: { '--pc': p.c, '--pc2': p.c2, '--pbg': p.bg } },\n            h('div', { class: 'mtop' },\n              mirrorCrest(sv, mWho, p, 'sm'),\n              h('div', { class: 'mid' },\n                h('b', { class: 'mwho', text: mWho }),\n                h('span', { class: 'mexp', style: { '--ec': ex.c }, text: ex.txt })),\n              h('em', { class: 'mpose', text: poseTxt })),\n            h('div', { class: 'mbot' },\n              mPast ? h('p', { class: 'mline past' }, h('i', { text: 'Chấp niệm kiếp trước' }), mPast) : null,\n              mNow ? h('p', { class: 'mline now' }, h('i', { text: 'Mưu đồ kiếp này' }), mNow) : null));\n        })) : h('p', { class: 'dlc-qcp-none', text: 'Nước Vong Xuyên tĩnh lặng, cố nhân mang ký ức thức tỉnh vẫn chưa hiện thân giao hội.' })),\n\n      // 3. Manh Ghep Tien Tran\n      h('div', { class: 'dlc-qcp-sec' },\n        h('h5', null, 'Mảnh Ghép Tiền Trần', h('span', { text: `${clues.length}/10` })),\n        clues.length ? h('ul', { class: 'dlc-qcp-clues' }, clues.map((x) => {\n          const rawStep = x['Tiến triển'] || x.进展;\n          const stp = stepOf(rawStep);\n          const cTitle = x['Tiêu đề'] || x.标题 || 'Tàn hưởng vô danh';\n          const cSrc = x['Nguồn gốc'] || x.来源;\n          const cSum = x['Tóm tắt'] || x.摘要;\n          return h('li', { style: { '--sc': stp.c, '--sc2': stp.c2 } },\n            h('div', { class: 'chd' },\n              h('b', { text: cTitle }),\n              cSrc ? h('small', { text: `Nguồn: ${cSrc}` }) : null,\n              h('em', { text: STEP_ALIAS[rawStep] || rawStep || stp.txt })),\n            cSum ? h('p', { class: 'csum', text: cSum }) : null);\n        })) : h('p', { class: 'dlc-qcp-none', text: 'Nhân vật chính mới chỉ sơ kiến, chưa nhặt được mảnh ghép kiếp trước từ lời nói hành vi của cố nhân.' })));\n  }\n\n  // ───────── Ky hieu thanh day ─────────\n  function dock(st, kit) {\n    const c = U.coreOf(st) || {};\n    const echoVal = U.num(c['Hồi hưởng'] ?? c.回响, 15);\n    const insightVal = U.num(c['Động minh'] ?? c.洞明, 0);\n    const danger = U.list(c['Động thái cố nhân'] || c.故人动向).some((x) => {\n      const p = poseKey(x['Tư thái'] || x.姿态);\n      return p === 'Chấp niệm mất kiểm soát' || p === 'Cố ý đòi mạng';\n    });\n    const alert = !U.ended(c) && (echoVal >= 70 || danger);\n    const rawScale = c['Quy mô trọng sinh'] || c.重生规模 || 'Nhân tuyển chỉ định';\n    const scale = SCALE_ALIAS[rawScale] || rawScale;\n    const rawEchoTier = c['Bậc hồi hưởng'] || c.回响档位;\n    const echoTier = (rawEchoTier && (ECHO_TIER_ALIAS[rawEchoTier] || rawEchoTier)) || U.tierOf(hoiHuongTier, echoVal).name;\n    const rawInsightTier = c['Bậc động minh'] || c.洞明档位;\n    const insightTier = (rawInsightTier && (INSIGHT_TIER_ALIAS[rawInsightTier] || rawInsightTier)) || U.tierOf(dongMinhTier, insightVal).name;\n    return kit.h('span', {\n      class: 'dlc-qcd',\n      'data-m': kit.motion || 'full',\n      'data-alert': alert ? true : null,\n      'data-end': U.ended(c) ? true : null,\n      title: `Tiền Trần Hồi Hưởng · ${scale} · Hồi hưởng ${echoVal} (${echoTier}) · Động minh ${insightVal} (${insightTier})`,\n    },\n      kit.sv('svg', { class: 'dlc-qcd-ic', viewBox: '-12 -12 24 24', 'aria-hidden': 'true' },\n        kit.sv('circle', { class: 'r', cx: 0, cy: 0, r: 10.2 }),\n        kit.sv('polygon', { class: 's', points: '0,-8.5 6,-1.5 1,4.5 -5.5,-2' }),\n        kit.sv('path', { class: 'k', d: 'M-5.5 2.5 C-2 -1.5 2 5.5 5.5 1.5' })),\n      kit.h('b', { 'data-k': 'e', text: String(echoVal) }),\n      kit.h('i', { text: '·' }),\n      kit.h('b', { 'data-k': 'i', text: String(insightVal) }));\n  }\n\n  // ───────── Khong khi tang moi nhat: Hoi huong >= 70 / mat kiem soat doi mang -> \"1\"; Hoi huong >= 90 -> \"2\" ─────────\n  function apply(st, doc) {\n    const root = doc && doc.documentElement;\n    if (!root) return;\n    const c = st && U.coreOf(st);\n    if (st && U.mine(st) && !U.ended(c)) {\n      const echo = U.num(c && (c['Hồi hưởng'] ?? c.回响), 0);\n      const danger = U.list(c && (c['Động thái cố nhân'] || c.故人动向)).some((x) => {\n        const p = poseKey(x['Tư thái'] || x.姿态);\n        return p === 'Chấp niệm mất kiểm soát' || p === 'Cố ý đòi mạng';\n      });\n      if (echo >= 90) { root.setAttribute('data-dlc-echo', '2'); return; }\n      if (echo >= 70 || danger) { root.setAttribute('data-dlc-echo', '1'); return; }\n    }\n    root.removeAttribute('data-dlc-echo');\n  }\n\n  const P = '#chat .last_mes :is(.mes_text[data-dlp-theme],[data-dl-content][data-dlp-theme],[data-dl-zone][data-dlp-theme])';\n  const css = `\n.dlc-qc,.dlc-qcp,.dlc-qcd{\n  --qc-ink:#09111B;--qc-ink2:#101C2C;--qc-ink3:#17283D;\n  --qc-moon:#E6F0FA;--qc-moon2:#9EB8D4;\n  --qc-river:#43D6C8;--qc-river2:#A4FFF5;\n  --qc-crimson:#EB4F6A;--qc-crimson2:#FFA6B6;\n  --qc-amber:#E8B968;--qc-amber2:#FFE6B3}\n.dlc-qc{position:relative;isolation:isolate;overflow:hidden;container-type:inline-size;margin:1.2em 0;color:var(--qc-moon);font-family:var(--dlp-serif,serif);box-sizing:border-box;\n  background:\n    radial-gradient(85% 58% at 15% 0%,rgba(67,214,200,.2),transparent 62%),\n    radial-gradient(75% 55% at 88% 10%,rgba(235,79,106,.18),transparent 62%),\n    linear-gradient(175deg,var(--qc-ink3),var(--qc-ink2) 48%,var(--qc-ink));\n  box-shadow:inset 0 0 0 1px rgba(158,184,212,.34),inset 0 0 26px rgba(6,11,18,.7);\n  --dlp-on:var(--qc-moon);--dlp-on2:var(--qc-moon2);--dlp-on-line:rgba(67,214,200,.28)}\n.dlc-qc::before{content:'';position:absolute;left:0;right:0;top:0;height:2px;z-index:6;\n  background:linear-gradient(90deg,rgba(67,214,200,.5),var(--qc-moon) 28%,var(--qc-crimson) 56%,var(--qc-river2) 84%,rgba(67,214,200,.5))}\n[data-dlp-surface=light] .dlc-qc{box-shadow:0 8px 26px rgba(9,17,27,.26),inset 0 0 0 1px rgba(120,164,204,.62)}\n.dlc-qc-corner{position:absolute;width:11px;height:11px;z-index:6;pointer-events:none;border:1.4px solid rgba(164,255,245,.62)}\n.dlc-qc-corner.tl{left:5px;top:5px;border-right:none;border-bottom:none}\n.dlc-qc-corner.tr{right:5px;top:5px;border-left:none;border-bottom:none}\n.dlc-qc-corner.bl{left:5px;bottom:5px;border-right:none;border-top:none}\n.dlc-qc-corner.br{right:5px;bottom:5px;border-left:none;border-top:none}\n.dlc-qc-body{position:relative;z-index:3;padding:11px 16px 15px;border-top:1px solid rgba(158,184,212,.2);\n  background:linear-gradient(180deg,rgba(9,17,27,.45),rgba(9,17,27,.18));line-height:1.85;color:var(--qc-moon)}\n.dlc-qc-body>:first-child{margin-top:0}.dlc-qc-body>:last-child{margin-bottom:0}\n\n/* An trien va trung khu guong vo SVG */\n.dlc-qc-crest{width:34px;height:34px;display:block;overflow:visible;flex:none}\n.dlc-qc-crest.sm{width:25px;height:25px}\n.qcc-cr-ring{fill:rgba(9,17,27,.66);stroke:rgba(158,184,212,.55);stroke-width:.9;stroke-dasharray:3 2}\n.qcc-cr-shard{fill:rgba(220,234,249,.22);stroke:var(--pc2,#A4FFF5);stroke-width:.75}\n.qcc-cr-shard.b{fill:rgba(67,214,200,.2)}\n.qcc-cr-knot{fill:none;stroke:#EB4F6A;stroke-width:1.25}\n.qcc-cr-dot{fill:#FFE6B3}\n\n/* <Hoi huong> */\n.dlc-qc-hd{position:relative;z-index:3;padding:12px 16px 9px;background:linear-gradient(180deg,rgba(67,214,200,.12),transparent)}\n.dlc-qc-mhd{display:grid;grid-template-columns:34px minmax(0,1fr) auto;gap:10px;align-items:center}\n.dlc-qc-kicker{display:block;font-size:10.5px;letter-spacing:.22em;color:var(--qc-river2)}\n.dlc-qc-who{display:block;margin-top:2px;font-size:16px;letter-spacing:.08em;color:#FFF}\n.dlc-qc-badge{font-style:normal;font-size:11px;letter-spacing:.12em;padding:3px 9px;color:var(--pc2);background:var(--pbg);\n  border:1px solid color-mix(in srgb,var(--pc) 72%,transparent)}\n.dlc-qc-echo[data-writing] .dlc-qc-mhd::after,.dlc-qc-karma[data-writing] .dlc-qc-khd::after{content:'...';color:var(--qc-river2);font-size:12px}\n.dlc-qc-triptych{position:relative;z-index:3;display:grid;grid-template-columns:minmax(0,1fr) 108px minmax(0,1fr);gap:10px;align-items:center;padding:6px 16px 10px}\n@container (max-width:520px){.dlc-qc-triptych{grid-template-columns:1fr}.dlc-qc-center{order:-1;max-width:110px;margin:0 auto}}\n.dlc-qc-wing{padding:9px 11px;background:rgba(9,17,27,.52);border:1px solid rgba(158,184,212,.22)}\n.dlc-qc-wing.past{border-left:2px solid var(--qc-crimson2)}\n.dlc-qc-wing.now{border-left:2px solid var(--qc-river2)}\n.dlc-qc-wk{display:block;font-size:10.5px;letter-spacing:.16em;margin-bottom:4px;color:var(--qc-moon2)}\n.dlc-qc-wing.past .dlc-qc-wk{color:var(--qc-crimson2)}\n.dlc-qc-wing.now .dlc-qc-wk{color:var(--qc-river2)}\n.dlc-qc-wing p{margin:0;font-size:12.8px;line-height:1.62;color:var(--qc-moon);overflow-wrap:anywhere}\n.dlc-qc-mirror-svg{display:block;width:100%;height:auto;overflow:visible}\n.qcc-m-rip{fill:none;stroke:rgba(67,214,200,.42);stroke-width:.85}\n.qcc-m-halo{fill:none;stroke:rgba(220,234,249,.35);stroke-width:.9;stroke-dasharray:4 3}\n.qcc-ms{fill:rgba(220,234,249,.18);stroke:#E6F0FA;stroke-width:.85}\n.qcc-ms.s2{fill:rgba(67,214,200,.18);stroke:var(--qc-river2)}\n.qcc-ms.s3{fill:rgba(235,79,106,.16);stroke:var(--qc-crimson2)}\n.qcc-m-thread{fill:none;stroke:#EB4F6A;stroke-width:1.45;filter:drop-shadow(0 0 4px rgba(235,79,106,.65))}\n.qcc-m-core{fill:#FFE6B3}\n.dlc-qc-flaw{position:relative;z-index:3;margin:0 16px 11px;padding:7px 11px;display:flex;align-items:baseline;gap:8px;flex-wrap:wrap;\n  background:linear-gradient(90deg,rgba(232,185,104,.16),rgba(67,214,200,.08));border-left:2.5px solid var(--qc-amber2);font-size:12.5px;line-height:1.58}\n.dlc-qc-flaw i{font-style:normal;font-size:10.5px;font-weight:700;letter-spacing:.12em;padding:1px 6px;color:var(--qc-amber2);border:1px solid rgba(232,185,104,.55);background:rgba(232,185,104,.14)}\n\n/* <Tuc duyen> */\n.dlc-qc-khd{position:relative;z-index:3;display:grid;grid-template-columns:108px minmax(0,1fr) auto;gap:10px;align-items:center;padding:12px 16px 9px;\n  background:linear-gradient(90deg,rgba(235,79,106,.16),rgba(67,214,200,.1) 65%,transparent)}\n.dlc-qc-knot-svg{width:108px;height:32px;overflow:visible}\n.dlc-qc-knot-svg .old-arc{fill:none;stroke:rgba(158,184,212,.45);stroke-width:1.2;stroke-dasharray:3 3}\n.dlc-qc-knot-svg .new-arc{fill:none;stroke:var(--qc-river2);stroke-width:1.7}\n.dlc-qc-knot-svg .knot-pt{fill:var(--qc-crimson)}\n.dlc-qc-knot-svg .knot-halo{fill:none;stroke:var(--qc-crimson2);stroke-width:.9}\n.dlc-qc-kseal{font-style:normal;font-size:10.5px;letter-spacing:.16em;padding:3px 8px;color:var(--qc-amber2);border:1px solid rgba(232,185,104,.55);background:rgba(232,185,104,.14)}\n.dlc-qc-ledger{position:relative;z-index:3;padding:6px 16px 12px;display:grid;gap:6px}\n.dlc-qc-row{display:grid;grid-template-columns:auto minmax(0,1fr);gap:9px;align-items:baseline;padding:6px 10px;background:rgba(9,17,27,.48);border:1px solid rgba(158,184,212,.18);font-size:12.8px;line-height:1.58}\n.dlc-qc-row.land{border-color:rgba(67,214,200,.42);background:rgba(67,214,200,.1)}\n.dlc-qc-row i{font-style:normal;font-size:10.5px;font-weight:700;letter-spacing:.1em;padding:1px 6px;border:1px solid currentColor;white-space:nowrap}\n.dlc-qc-row i.k1{color:var(--qc-crimson2)}.dlc-qc-row i.k2{color:var(--qc-moon)}.dlc-qc-row i.k3{color:var(--qc-amber2)}.dlc-qc-row i.k4{color:var(--qc-river2)}\n.dlc-qc-row span{overflow-wrap:anywhere}\n\n/* <Ket cuc> */\n.dlc-qc-end{border:1px solid rgba(235,79,106,.55)}\n.dlc-qc-end-top{position:relative;z-index:3;padding:18px 16px 12px;text-align:center;\n  background:radial-gradient(70% 80% at 50% 0%,rgba(235,79,106,.24),transparent 72%)}\n.dlc-qc-end-svg{width:88px;height:68px;margin:0 auto 6px;display:block;overflow:visible}\n.dlc-qc-end-svg .cage-ring{fill:none;stroke:var(--qc-crimson2);stroke-width:1.1;stroke-dasharray:4 2}\n.dlc-qc-end-svg .cage-bar{stroke:rgba(230,240,250,.62);stroke-width:1.15}\n.dlc-qc-end-svg .end-shard{fill:rgba(220,234,249,.22);stroke:#FFF;stroke-width:.95}\n.dlc-qc-end-svg .end-slash{stroke:var(--qc-crimson);stroke-width:2.2}\n.dlc-qc-end-svg .end-pool{fill:none;stroke:var(--qc-river);stroke-width:1}\n.dlc-qc-end-k{display:block;font-size:11px;letter-spacing:.28em;color:var(--qc-crimson2)}\n.dlc-qc-end-t{margin:5px 0 4px;font-size:18px;letter-spacing:.1em;color:#FFF}\n.dlc-qc-end-by{margin:0;font-size:12.5px;color:var(--qc-moon2)}\n.dlc-qc-end-by i{font-style:normal;margin-right:6px;padding:1px 6px;color:var(--qc-crimson2);border:1px solid rgba(235,79,106,.5)}\n\n/* Tab thanh trang thai: Tien Tran Hoi Huong */\n.dlc-qcp{color:var(--qc-moon);font-family:var(--dlp-serif,serif)}\n.dlc-qcp-hd{display:grid;grid-template-columns:72px minmax(0,1fr);gap:12px;align-items:center;padding:11px 12px;\n  background:radial-gradient(85% 90% at 0% 0%,rgba(67,214,200,.18),transparent 68%),linear-gradient(160deg,var(--qc-ink3),var(--qc-ink));\n  border:1px solid rgba(158,184,212,.3)}\n.dlc-qcp-dial{width:72px;height:72px;display:block;overflow:visible}\n.dlc-qcp-dial .d-outer{fill:rgba(9,17,27,.72);stroke:rgba(158,184,212,.45);stroke-width:1}\n.dlc-qcp-dial .d-dash{fill:none;stroke:rgba(67,214,200,.42);stroke-width:.9;stroke-dasharray:3 3}\n.dlc-qcp-dial .d-tick{stroke:var(--qc-moon2);stroke-width:.9}\n.dlc-qcp-dial .d-shard{fill:rgba(220,234,249,.2);stroke:var(--qc-moon);stroke-width:.8}\n.dlc-qcp-dial .d-shard.b{fill:rgba(67,214,200,.18);stroke:var(--qc-river2)}\n.dlc-qcp-dial .d-knot{fill:none;stroke:var(--qc-crimson);stroke-width:1.4}\n.dlc-qcp-dial .d-core{fill:var(--qc-amber2)}\n.dlc-qcp-hmeta h4{margin:0;font-size:16px;letter-spacing:.1em;color:#FFF}\n.dlc-qcp-hmeta h4 small{font-size:12px;font-weight:400;color:var(--qc-river2);margin-left:2px}\n.dlc-qcp-sub{margin:3px 0 7px;font-size:11.8px;color:var(--qc-moon2);line-height:1.45}\n.dlc-qcp-chips{display:flex;flex-wrap:wrap;gap:5px}\n.dlc-qcp-chips .chip{font-size:10.5px;padding:2px 7px;background:rgba(158,184,212,.14);border:1px solid rgba(158,184,212,.34);color:var(--qc-moon)}\n.dlc-qcp-chips .chip.river{color:var(--qc-river2);border-color:rgba(67,214,200,.5);background:rgba(67,214,200,.14)}\n.dlc-qcp-chips .chip.crimson{color:var(--qc-crimson2);border-color:rgba(235,79,106,.5);background:rgba(235,79,106,.16)}\n.dlc-qcp-chips .chip.amber{color:var(--qc-amber2);border-color:rgba(232,185,104,.55);background:rgba(232,185,104,.16)}\n\n.dlc-qcp-gauges{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:9px;margin-top:10px}\n.dlc-qcp-gauge{padding:9px 11px;background:linear-gradient(165deg,var(--qc-ink2),var(--qc-ink));border:1px solid rgba(158,184,212,.26)}\n.dlc-qcp-ghd{display:flex;align-items:baseline;gap:8px;margin-bottom:6px}\n.dlc-qcp-ghd .gk{font-size:12px;color:var(--qc-moon2);letter-spacing:.08em}\n.dlc-qcp-ghd .gv{margin-left:auto;font:700 16px/1 var(--dlp-mono,ui-monospace,monospace);color:#FFF}\n.dlc-qcp-ghd .gt{font-style:normal;font-size:11px;padding:1px 6px;background:rgba(67,214,200,.15);color:var(--qc-river2);border:1px solid rgba(67,214,200,.4)}\n.dlc-qcp-gauge[data-g=echo] .dlc-qcp-ghd .gt{background:rgba(235,79,106,.16);color:var(--qc-crimson2);border-color:rgba(235,79,106,.45)}\n.dlc-qcp-bar{position:relative;height:7px;background:rgba(9,17,27,.92);box-shadow:inset 0 0 0 1px rgba(158,184,212,.25)}\n.dlc-qcp-bar-fill{position:absolute;left:0;top:0;bottom:0;width:var(--v);background:linear-gradient(90deg,#3D8FD6,var(--qc-river),var(--qc-river2))}\n.dlc-qcp-gauge[data-g=echo] .dlc-qcp-bar-fill{background:linear-gradient(90deg,var(--qc-river),var(--qc-amber) 55%,var(--qc-crimson))}\n.dlc-qcp-bar-m{position:absolute;left:var(--v);top:-2px;bottom:-2px;width:2px;margin-left:-1px;background:#FFF;box-shadow:0 0 5px #FFF}\n.dlc-qcp-tiers{display:flex;flex-wrap:wrap;gap:4px 7px;margin-top:6px;font-size:10px;color:rgba(158,184,212,.6)}\n.dlc-qcp-tiers span[data-on]{color:#FFF;font-weight:700}\n\n.dlc-qcp-sec{margin-top:14px}\n.dlc-qcp-sec h5{display:flex;align-items:baseline;gap:8px;margin:0 0 7px;font-size:12.8px;letter-spacing:.2em;color:var(--qc-river2);font-weight:700}\n.dlc-qcp-sec h5 span{font:400 11px/1 var(--dlp-mono,ui-monospace,monospace);letter-spacing:.03em;color:var(--qc-moon2)}\n.dlc-qcp-pact{padding:10px 11px;background:linear-gradient(165deg,rgba(23,40,61,.9),rgba(9,17,27,.94));border:1px solid rgba(158,184,212,.26);display:grid;gap:8px}\n.dlc-qcp-roster,.dlc-qcp-summary{display:grid;gap:4px}\n.dlc-qcp-pact .pk{font-style:normal;font-size:10.5px;letter-spacing:.14em;color:var(--qc-amber2)}\n.dlc-qcp-pact .ptxt{font-size:12.2px;line-height:1.55;color:var(--qc-moon)}\n.dlc-qcp-pact .ptxt.dim{color:var(--qc-moon2)}\n.dlc-qcp-names{display:flex;flex-wrap:wrap;gap:5px}\n.dlc-qcp-names .nm{font-size:11.5px;padding:2px 8px;background:rgba(67,214,200,.13);border:1px solid rgba(67,214,200,.38);color:var(--qc-river2)}\n.dlc-qcp-summary p{margin:0;font-size:12.4px;line-height:1.62;color:var(--qc-moon);white-space:pre-wrap;overflow-wrap:anywhere}\n.dlc-qcp-karmas,.dlc-qcp-movers,.dlc-qcp-clues{list-style:none;margin:0;padding:0;display:grid;gap:7px}\n.dlc-qcp-karmas li{padding:7px 9px;background:rgba(9,17,27,.64);border:1px solid rgba(235,79,106,.28);border-left:2.5px solid var(--qc-crimson)}\n.dlc-qcp-karmas li[data-hidden]{border-left-color:var(--qc-amber);border-color:rgba(232,185,104,.4)}\n.dlc-qcp-karmas .khd{display:flex;flex-wrap:wrap;align-items:center;gap:6px;margin-bottom:4px}\n.dlc-qcp-karmas .khd b{font-size:13px;color:#FFF}\n.dlc-qcp-karmas .ktag{font-style:normal;font-size:10.5px;padding:1px 6px;color:var(--qc-crimson2);background:rgba(235,79,106,.16);border:1px solid rgba(235,79,106,.42)}\n.dlc-qcp-karmas .krev{font-size:10px;padding:1px 6px;color:var(--qc-amber2);background:rgba(232,185,104,.16);border:1px solid rgba(232,185,104,.45)}\n.dlc-qcp-karmas .kbody{margin:0;font-size:12.3px;line-height:1.6;color:var(--qc-moon);white-space:pre-wrap;overflow-wrap:anywhere}\n\n.dlc-qcp-mover{border:1px solid color-mix(in srgb,var(--pc) 42%,rgba(158,184,212,.25));border-left:3px solid var(--pc);\n  background:linear-gradient(165deg,rgba(23,40,61,.92),rgba(9,17,27,.95))}\n.dlc-qcp-mover .mtop{display:grid;grid-template-columns:25px minmax(0,1fr) auto;gap:8px;align-items:center;padding:7px 10px;border-bottom:1px solid rgba(158,184,212,.16)}\n.dlc-qcp-mover .mid{display:flex;flex-wrap:wrap;align-items:center;gap:6px;min-width:0}\n.dlc-qcp-mover .mwho{font-size:13.5px;color:#FFF}\n.dlc-qcp-mover .mexp{font-size:10px;padding:1px 6px;color:var(--ec);border:1px solid color-mix(in srgb,var(--ec) 55%,transparent)}\n.dlc-qcp-mover .mpose{font-style:normal;font-size:10.5px;padding:2px 7px;color:var(--pc2);background:var(--pbg);border:1px solid color-mix(in srgb,var(--pc) 65%,transparent);white-space:nowrap}\n.dlc-qcp-mover .mbot{padding:7px 10px 8px;display:grid;gap:4px}\n.dlc-qcp-mover .mline{margin:0;font-size:12.3px;line-height:1.58;color:var(--qc-moon);overflow-wrap:anywhere}\n.dlc-qcp-mover .mline i{font-style:normal;margin-right:6px;padding:0 5px;font-size:10px;font-weight:700;border:1px solid currentColor}\n.dlc-qcp-mover .mline.past i{color:var(--qc-crimson2);background:rgba(235,79,106,.12)}\n.dlc-qcp-mover .mline.now i{color:var(--qc-river2);background:rgba(67,214,200,.12)}\n\n.dlc-qcp-clues li{padding:8px 10px;background:linear-gradient(90deg,rgba(23,40,61,.78),rgba(9,17,27,.9));border:1px solid rgba(158,184,212,.22);border-left:2.5px solid var(--sc)}\n.dlc-qcp-clues .chd{display:flex;flex-wrap:wrap;align-items:baseline;gap:4px 8px}\n.dlc-qcp-clues .chd b{font-size:13px;color:#FFF}\n.dlc-qcp-clues .chd small{font-size:11px;color:var(--qc-moon2)}\n.dlc-qcp-clues .chd em{margin-left:auto;font-style:normal;font-size:10.5px;letter-spacing:.12em;color:var(--sc2)}\n.dlc-qcp-clues .csum{margin:4px 0 0;font-size:12.2px;line-height:1.56;color:var(--qc-moon);overflow-wrap:anywhere}\n.dlc-qcp-none{margin:4px 0 0;font-size:12px;color:var(--qc-moon2)}\n\n/* Guong vo day do ti hon o thanh day */\n.dlc-qcd{display:inline-flex;align-items:center;gap:5px;font:700 12px/1 var(--dlp-mono,ui-monospace,monospace);color:var(--qc-moon)}\n.dlc-qcd-ic{width:19px;height:19px;overflow:visible}\n.dlc-qcd-ic .r{fill:rgba(9,17,27,.5);stroke:var(--qc-moon2);stroke-width:1}\n.dlc-qcd-ic .s{fill:rgba(67,214,200,.42);stroke:var(--qc-river2);stroke-width:.85}\n.dlc-qcd-ic .k{fill:none;stroke:var(--qc-crimson2);stroke-width:1.3}\n.dlc-qcd b[data-k=e]{color:var(--qc-crimson2)}.dlc-qcd b[data-k=i]{color:var(--qc-river2)}.dlc-qcd i{font-style:normal;color:var(--qc-moon2)}\n.dlc-qcd[data-alert] b[data-k=e]{color:#FF6B84}\n.dlc-qcd[data-end] .dlc-qcd-ic{opacity:.65}\n\n/* Hieu ung chuyen dong */\n[data-dlp-motion=full] .qcc-m-orbit{animation:qccSpin 38s linear infinite}\n[data-dlp-motion=full] .qcc-m-rip.r1{animation:qccPulse 3.6s ease-in-out infinite}\n[data-dlp-motion=full] .dlc-qc[data-play]{animation:qccRise .5s cubic-bezier(.22,.82,.26,1) both;animation-delay:var(--dlc-t,0s)}\n[data-dlp-motion=reduced] .dlc-qc[data-play]{animation:qccFade .38s ease-out both}\n.dlc-qcp[data-m=full] .dlc-qcp-dial .d-rot{animation:qccSpin 46s linear infinite}\n.dlc-qcd[data-m=full][data-alert] .dlc-qcd-ic{animation:qccPulse 1.9s ease-in-out infinite}\n@keyframes qccSpin{to{transform:rotate(360deg)}}\n@keyframes qccPulse{0%,100%{opacity:.62;transform:scale(.96)}50%{opacity:1;transform:scale(1.05)}}\n@keyframes qccRise{from{opacity:.55;transform:translateY(6px)}to{opacity:1;transform:none}}\n@keyframes qccFade{from{opacity:0}to{opacity:1}}\n\n/* Khong khi guong vuc hoi huong cao o tang moi nhat */\nhtml[data-dlc-echo=\"1\"] ${P}{\n  box-shadow:inset 0 1px 0 rgba(164,255,245,.52),inset 0 -36px 34px -28px rgba(67,214,200,.26),inset 0 28px 32px -28px rgba(235,79,106,.22)}\nhtml[data-dlc-echo=\"2\"] ${P}{\n  box-shadow:inset 0 1px 0 rgba(255,166,182,.76),inset 0 0 0 1px rgba(235,79,106,.32),inset 0 -52px 46px -32px rgba(235,79,106,.32),inset 0 36px 40px -30px rgba(67,214,200,.28)}\n`;\n\n  return {\n    css,\n    tiers: { 'Hồi hưởng': hoiHuongTier, 'Động minh': dongMinhTier },\n    blocks: {\n      echo: { render: echoBlock },\n      'Hồi hưởng': { render: echoBlock },\n      '回响': { render: echoBlock },\n      karma: { render: karmaBlock },\n      'Túc duyên': { render: karmaBlock },\n      '宿缘': { render: karmaBlock },\n      ending: { render: endingBlock },\n      'Kết cục': { render: endingBlock },\n      '结局': { render: endingBlock },\n    },\n    bar: {\n      tab: CORE,\n      when: U.mine,\n      page,\n      dock,\n      iconPath: 'M12 2L17 8L13 13L7 7L12 2ZM6 11L12 15L9 22L4 16L6 11ZM14 14L20 11L18 20L12 21L14 14Z',\n    },\n    apply,\n  };\n}\n\nreturn DLC_PAGE_TienTranHoiHuong(CORE, INFO, DLC_SHARED(CORE, INFO));\n";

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
