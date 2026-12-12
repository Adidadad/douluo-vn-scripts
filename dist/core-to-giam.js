// DL-VN-REMOTE core-to-giam.js 2.2.18
// Đấu La Cốt Lõi · Tố Giảm Cầu Không

import { registerMvuSchema } from "https://testingcf.jsdelivr.net/gh/StageDog/tavern_resource/dist/util/mvu_zod.js";

const CORE = "Tố Giảm Cầu Không";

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
  const doKhongTier = [[100, 'Thái Thượng Quy Không'], [75, 'Trảm Ngã Kiến Chân'], [50, 'Vong Thuyên Đắc Ngư'], [20, 'Tổn Chi Hựu Tổn'], [0, 'Vạn Tượng Phụ Thân']];
  const tranDuyenTier = [[80, 'Hồng Trần Mãn Tụ'], [60, 'Vi Sương Nhiễm Y'], [40, 'Bán Vong Bi Hoan'], [15, 'Cô Hồng Tuyết Nê'], [0, 'Hình Thần Câu Tịch']];
  const daoTamList = ['Phàm tâm chưa mài', 'Trừng minh kiến tính', 'Cô cao cận đạo', 'Tâm ma ngầm dậy', 'Lâm không sắp hóa'];
  const tramLoaiList = ['Hồn hoàn', 'Hồn cốt', 'Hồn linh', 'Tình duyên', 'Ký ức', 'Chấp niệm', 'Danh tính', 'Huyết mạch', 'Khí giáp', 'Quyền bính', 'Ngoại vật'];
  const tamChuongList = ['Tiềm phục', 'Xao động', 'Phản phệ', 'Đạo ngân'];
  const coTuyet = new Set(['Quý Tuyệt Trần', 'Trần Tâm', 'Vân Minh']);
  const catLiet = new Set(['Cổ Nguyệt Na', 'Cổ Nguyệt', 'Dung Niệm Băng']);
  const MAX_STEP = 45;

  function openingOf(hero) {
    const who = coreWho(hero);
    if (coTuyet.has(who)) return { "Độ Không": 25, "Trần duyên": 76 };
    if (catLiet.has(who)) return { "Độ Không": 22, "Trần duyên": 72 };
    return null;
  }

  function heartOf(c) {
    const demons = Array.isArray(c['Tàn chấp tâm chướng']) ? c['Tàn chấp tâm chướng'].filter((x) => x && x['Trạng thái'] !== 'Đạo ngân') : [];
    const restless = demons.filter((x) => x['Trạng thái'] === 'Xao động').length;
    if (demons.some((x) => x['Trạng thái'] === 'Phản phệ') || restless >= 2 || demons.length >= 4 || (c['Độ Không'] >= 55 && c['Trần duyên'] >= 75)) {
      return 'Tâm ma ngầm dậy';
    }
    if (c['Độ Không'] >= 85 || c['Trần duyên'] <= 14) return 'Lâm không sắp hóa';
    if (c['Độ Không'] >= 50) return 'Cô cao cận đạo';
    if (c['Độ Không'] >= 20 || (Array.isArray(c['Vật đã trảm']) && c['Vật đã trảm'].length > 0)) return 'Trừng minh kiến tính';
    return 'Phàm tâm chưa mài';
  }

  return {
    schema(z) {
      const k = coreKit(z);
      return k.block('Tố Giảm Cầu Không', {
        "Độ Không": k.int(0), "Bậc Độ Không": k.derived(),
        "Trần duyên": k.int(100), "Bậc trần duyên": k.derived(),
        "Trạng thái đạo tâm": k.pick(daoTamList, 'Phàm tâm chưa mài'),
        "Vật đã trảm": k.list({
          "Tên gọi": k.str(),
          "Loại hình": k.pick(tramLoaiList, 'Ngoại vật'),
          "Cái giá": k.str(),
          "Thu hoạch": k.str(),
          "Ngày tháng": k.str(),
        }, 12),
        "Tàn chấp tâm chướng": k.list({
          "Chấp niệm": k.str(),
          "Nguyên nhân": k.str(),
          "Trạng thái": k.pick(tamChuongList, 'Tiềm phục'),
        }, 6),
        "Kết cục": k.ending(),
      }, (c) => ({ ...c, "Bậc Độ Không": TIER(doKhongTier, c['Độ Không']), "Bậc trần duyên": TIER(tranDuyenTier, c['Trần duyên']) }));
    },
    onUpdated(after, before) {
      const c = after['Cốt lõi tự sự'];
      const bCore = before && (before['Cốt lõi tự sự'] || before['叙事核心']);
      const prev = bCore && normCoreId(bCore['Cốt lõi'] || bCore['核心']) === 'Tố Giảm Cầu Không' ? bCore : null;
      const isReset = prev && Array.isArray(prev['Vật đã trảm']) && prev['Vật đã trảm'].length > 0 && c['Vật đã trảm'].length === 0;
      if (prev && !isReset) {
        if (typeof prev['Độ Không'] === 'number') c['Độ Không'] = Math.min(prev['Độ Không'] + MAX_STEP, Math.max(prev['Độ Không'] - MAX_STEP, c['Độ Không']));
        if (typeof prev['Trần duyên'] === 'number') c['Trần duyên'] = Math.min(prev['Trần duyên'] + MAX_STEP, Math.max(prev['Trần duyên'] - MAX_STEP, c['Trần duyên']));
        const from = CORE_ERA[corePart(before && (before['Thời không'] || before['时空']))];
        const to = CORE_ERA[corePart(after['Thời không'] || after['时空'])];
        if (from && to && to > from && typeof prev['Trần duyên'] === 'number' && c['Trần duyên'] === prev['Trần duyên'] && prev['Trần duyên'] > 15) {
          c['Trần duyên'] = Math.max(15, c['Trần duyên'] - 6);
        }
      } else if (!prev && c['Độ Không'] === 0 && c['Trần duyên'] === 100) {
        Object.assign(c, openingOf(after['Nhân vật chính'] || after['主角']) || {});
      }
      c['Trạng thái đạo tâm'] = heartOf(c);
    },
  };
})();

const CORE_PAGE = "function DLC_SHARED(CORE, INFO) {\n  const CORE_CN_ALIAS = {\n    '万年黑幕': 'Vạn Niên Hắc Mạc',\n    '全员嘉豪': 'Toàn Viên Gia Hào',\n    '神界污染': 'Thần Giới Ô Nhiễm',\n    '做减求空': 'Tố Giảm Cầu Không',\n    '诸神围观': 'Chư Thần Vây Xem',\n    '衣冠修罗': 'Y Quan Tu La',\n    '诸天猎场': 'Chư Thiên Liệp Trường',\n    '前尘回响': 'Tiền Trần Hồi Hưởng',\n  };\n  const PART_CN_ALIAS = { '斗1': 'Đấu 1', '斗2': 'Đấu 2', '神界': 'Thần Giới', '斗3': 'Đấu 3' };\n  const normId = (v) => { const s = String(v == null ? '' : v).trim(); return CORE_CN_ALIAS[s] || s; };\n  const coreOf = (st) => (st && typeof st === 'object' ? (st['Cốt lõi tự sự'] || st['叙事核心'] || null) : null);\n  const mine = (st) => { const c = coreOf(st); return !!c && typeof c === 'object' && normId(c['Cốt lõi'] || c['核心']) === CORE; };\n  const num = (v, d = 0) => (typeof v === 'number' && Number.isFinite(v) ? v : d);\n  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));\n  const list = (v) => (Array.isArray(v) ? v.filter((x) => x && typeof x === 'object') : []);\n  const tierOf = (table, v) => { for (let i = 0; i < table.length; i += 1) if (v >= table[i][0]) return { i: table.length - 1 - i, name: table[i][1] }; return { i: 0, name: table[table.length - 1][1] }; };\n  const metaOf = (meta, keys, def = '') => {\n    if (!meta || typeof meta !== 'object') return def;\n    for (const k of keys) if (meta[k] != null && String(meta[k]).trim() !== '') return String(meta[k]).trim();\n    return def;\n  };\n\n  const META = /^[ \\t]*(Góc nhìn|Nguồn gốc|Nhân vật chính|Lời thoại|Nguyên nhân tử vong|Kẻ ra tay|Thứ đã chém|Loại hình|Cái giá|Thu được|Thu hoạch|Thần chỉ|Người phát|Cảnh tượng|Nội dung|Thời hạn|Phần thưởng|Trừng phạt|Trạng thái|Ban thưởng|Tặng thưởng|Điểm rơi|Nhân vật|Bề ngoài|Mưu đồ|Quân bài|Lợi hại|Tư thế|Kẻ chủ mưu|Mục tiêu|Mặt nạ|Đối tượng|Tiêu đề|Bản nguyên|Bất hòa|Phán định|Mật danh|Chức năng|Lý trí|Bậc|Vật chủ|Nhiệm vụ hiện tại|Tàn ảnh kiếp trước|Chấp niệm kiếp này|Sơ hở|Nợ cũ kiếp trước|Hành động kiếp này|Viết lại|视角|来源|主角|台词|死因|下手|所斩|类型|代价|所得|神祇|发布者|场面|内容|期限|奖励|惩罚|状态|赏赐|落点|人物|表面|图谋|筹码|利弊|姿态|主谋|目标|面具|对象|标题|本源|违和|判定|代号|职能|前世残影|今生执念|破绽|前世旧账|今生之举|改写)[ \\t]*[｜|][ \\t]*(.*)$/u;\n  function parseBlock(inner, inlineTags) {\n    const meta = {}, tags = {};\n    let text = String(inner == null ? '' : inner);\n    for (const t of inlineTags || []) {\n      tags[t] = [];\n      const escT = String(t).replace(/[.*+?^${}()|[\\]\\\\]/g, '\\\\$&');\n      text = text.replace(new RegExp(`<${escT}>([\\\\s\\\\S]*?)(?:</${escT}>|$)`, 'giu'), (_, x) => { tags[t].push(x.trim()); return ''; });\n    }\n    const lines = text.replace(/^\\n+/u, '').split('\\n');\n    while (lines.length) {\n      const m = META.exec(lines[0]);\n      if (!m) { if (!lines[0].trim()) { lines.shift(); continue; } break; }\n      if (!(m[1] in meta)) meta[m[1]] = m[2].trim();\n      lines.shift();\n    }\n    return { meta, tags, body: lines.join('\\n').trim() };\n  }\n  function play(kit) {\n    const t = kit && typeof kit.playAt === 'function' ? kit.playAt() : null;\n    return t == null ? {} : { 'data-play': true, style: { '--dlc-t': `-${t.toFixed(2)}s` } };\n  }\n  const part = (st) => {\n    const t = st && (st['Thời không'] || st['时空']);\n    const p = t && (t['Phần hiện tại'] || t['当前部']);\n    return PART_CN_ALIAS[p] || p || null;\n  };\n  const date = (st) => {\n    const t = st && (st['Thời không'] || st['时空']);\n    return String((t && (t['Ngày giới ngoại'] || t['外界日期'])) || '').replace(/\\s*Đấu La lịch$/u, '').replace(/^斗罗历/u, '');\n  };\n  const endingOf = (inner) => parseBlock(inner, []);\n  const ended = (c) => !!(c && typeof c === 'object' && ((c['Kết cục'] && (c['Kết cục']['Đã kết thúc'] === true || c['Kết cục']['Đã chung kết'] === true || c['Kết cục']['已终结'] === true)) || (c['结局'] && c['结局']['已终结'] === true)));\n\n  return { CORE, INFO, coreOf, mine, num, clamp, list, tierOf, metaOf, parseBlock, play, part, date, endingOf, ended };\n}\n\n/* Tố Giảm Cầu Không · Trảm Ngã Kiến Chân · Mã giao diện trang chính\n * Chủ đề là \"giảm\": sắc khoáng nham thái bị rút cạn từng lớp, khoảng trắng ngày càng rộng.\n * Chính văn: <sever> (Thẻ tên nham thái bị một đao chém xéo, nửa lìa thân phai thành tro chì rơi vụn; dòng \"Mất\" gạch ngang, dòng \"Đạt\" lưu lại), <ending> (Quy không / Phản phệ).\n * Thanh trạng thái: Tab \"Tố Giảm Cầu Không\" (Ấn Đao Đoạn Hoàn, dải nham thái Độ Không, tơ Trần Duyên, Đạo tâm, Sổ phép trừ, Tàn chấp tâm chướng); thanh đáy Ấn đao + Độ Không · Trần Duyên.\n * apply: Bậc Độ Không mới nhất -> <html data-dlc-void=\"0..4\">.\n */\nfunction DLC_PAGE_4(CORE, INFO, U) {\n  const doKhongTier = [[100, 'Thái Thượng Quy Không'], [75, 'Trảm Ngã Kiến Chân'], [50, 'Vong Thuyên Đắc Ngư'], [20, 'Tổn Chi Hựu Tổn'], [0, 'Vạn Tượng Phụ Thân']];\n  const tranDuyenTier = [[80, 'Hồng Trần Mãn Tụ'], [60, 'Vi Sương Nhiễm Y'], [40, 'Bán Vong Bi Hoan'], [15, 'Cô Hồng Tuyết Nê'], [0, 'Hình Thần Câu Tịch']];\n  const voidLv = (c) => U.tierOf(doKhongTier, U.num(c && (c['Độ Không'] ?? c.空度), 0)).i;\n  const hash = (s) => { let x = 7; for (const ch of String(s)) x = (x * 31 + ch.codePointAt(0)) >>> 0; return x || 1; };\n  const rnd = (seed) => { let x = seed >>> 0 || 1; return () => { x ^= x << 13; x >>>= 0; x ^= x >>> 17; x ^= x << 5; x >>>= 0; return x / 4294967296; }; };\n  const fmtDate = (s) => {\n    const t = String(s || '').replace(/\\s*Đấu La lịch$/u, '').replace(/^斗罗历/u, '').trim();\n    const m = t.match(/ngày\\s*(\\d+)\\s*tháng\\s*(\\d+)\\s*năm\\s*(\\d+)/iu);\n    return m ? `${m[3]}.${m[2]}.${m[1]}` : t.replace(/[年月]/gu, '.').replace(/日$/u, '');\n  };\n\n  // Loai hinh tram -> sac khoang nham thai\n  const PIG = {\n    'Hồn hoàn': ['#5C4FB0', '#B6AAF2'], '魂环': ['#5C4FB0', '#B6AAF2'],\n    'Hồn cốt': ['#B9B09A', '#F1ECDD'], '魂骨': ['#B9B09A', '#F1ECDD'],\n    'Hồn linh': ['#3E9C8A', '#A2E2D2'], '魂灵': ['#3E9C8A', '#A2E2D2'],\n    'Tình duyên': ['#D9A63A', '#F6DC8E'], '情缘': ['#D9A63A', '#F6DC8E'],\n    'Ký ức': ['#3D7FB8', '#9CC9EE'], '记忆': ['#3D7FB8', '#9CC9EE'],\n    'Chấp niệm': ['#B8683A', '#EBB287'], '执念': ['#B8683A', '#EBB287'],\n    'Danh tính': ['#8C97A5', '#E1E7EE'], '名姓': ['#8C97A5', '#E1E7EE'],\n    'Huyết mạch': ['#9A4E5C', '#E2A9B2'], '血脉': ['#9A4E5C', '#E2A9B2'],\n    'Khí giáp': ['#5E8F6B', '#B5D8BC'], '器甲': ['#5E8F6B', '#B5D8BC'],\n    'Quyền bính': ['#BF9A3F', '#F2E1A0'], '权柄': ['#BF9A3F', '#F2E1A0'],\n    'Ngoại vật': ['#77818B', '#C5CDD4'], '外物': ['#77818B', '#C5CDD4'],\n  };\n  const RAMP = ['#3D7FB8', '#3E9C8A', '#D9A63A', '#B8683A', '#4A56B0', '#B9B09A'];\n  const pigOf = (k) => PIG[k] || PIG['Ngoại vật'];\n  const HEART = {\n    'Phàm tâm chưa mài': '#B8BDC4', 'Trừng minh kiến tính': '#9CC9EE', 'Cô cao cận đạo': '#E6EEF4', 'Tâm ma ngầm dậy': '#EBB287', 'Lâm không sắp hóa': '#FFFFFF',\n    '凡心未琢': '#B8BDC4', '澄明见性': '#9CC9EE', '孤高近道': '#E6EEF4', '心魔暗涌': '#EBB287', '临空将化': '#FFFFFF',\n  };\n  const HEART_KEY = { 'Lâm không sắp hóa': 'void', 'Tâm ma ngầm dậy': 'demon', '临空将化': 'void', '心魔暗涌': 'demon' };\n  const STATE_KEY = { 'Tiềm phục': 'hide', 'Xao động': 'stir', 'Phản phệ': 'back', 'Đạo ngân': 'scar', '潜伏': 'hide', '躁动': 'stir', '反噬': 'back', '道痕': 'scar' };\n\n  /** Gop thuoc tinh hieu ung vao san co cung style rieng */\n  function withPlay(kit, attrs) {\n    const pl = U.play(kit);\n    return { ...attrs, ...pl, style: { ...(attrs.style || {}), ...(pl.style || {}) } };\n  }\n\n  /** Lop nham thai: nhieu dai sac khoang chong len nhau */\n  function strata(sv, seed, cols, cls) {\n    const r = rnd(seed), bands = [], n = 6;\n    for (let i = 0; i < n; i += 1) {\n      const y0 = (i / n) * 100 - 6;\n      let d = `M0 ${(y0 + r() * 6).toFixed(1)}`;\n      for (let x = 50; x <= 400; x += 50) d += ` Q${x - 25} ${(y0 + (r() - 0.5) * 16).toFixed(1)} ${x} ${(y0 + (r() - 0.5) * 9).toFixed(1)}`;\n      bands.push(sv('path', { d: `${d} L400 100 L0 100Z`, fill: cols[i % cols.length], 'fill-opacity': (0.5 + r() * 0.45).toFixed(2) }));\n    }\n    return sv('svg', { class: cls, viewBox: '0 0 400 100', preserveAspectRatio: 'none', 'aria-hidden': 'true' }, bands);\n  }\n\n  // ───────── Chính văn: <sever> ─────────\n  function cut(p, kit) {\n    const { h, sv } = kit;\n    const b = U.parseBlock(p.inner, []);\n    const name = U.metaOf(b.meta, ['Thứ đã chém', '所斩'], 'Vật vô danh'), kind = U.metaOf(b.meta, ['Loại hình', '类型'], 'Ngoại vật');\n    const [pg, pg2] = pigOf(kind);\n    const seed = hash(name);\n    const yl = 60 + (seed % 9), yr = 30 + ((seed >>> 5) % 9); // Chieu cao hai dau vet tram (%)\n    const r = rnd(seed ^ 0x5bd1);\n    const flecks = [];\n    for (let i = 0; i < 14; i += 1) {\n      const x = 5 + i * 6.6 + r() * 3, y = yl + (yr - yl) * x / 100;\n      flecks.push(h('i', { class: 'dlc-jk-fleck', style: {\n        left: `${x.toFixed(1)}%`, top: `${y.toFixed(1)}%`, '--s': `${(2 + r() * 4).toFixed(1)}px`,\n        '--dx': `${(12 + r() * 44).toFixed(0)}px`, '--dy': `${(-20 - r() * 50).toFixed(0)}px`,\n        '--d': `${(-r() * 7).toFixed(2)}s`, '--c': i % 3 === 0 ? pg2 : i % 3 === 1 ? pg : '#8A9099' } }));\n    }\n    const cols = [pg, '#1D2933', pg2, '#2B2721', pg, '#16191D'];\n    const half = (cls, clip) => h('div', { class: `dlc-jk-half ${cls}`, style: { 'clip-path': clip }, 'aria-hidden': cls === 'gone' ? 'true' : null },\n      strata(sv, seed, cols, 'dlc-jk-strata'), h('b', { class: 'dlc-jk-name', text: name }));\n    const date = fmtDate(U.date(kit.env && kit.env.stat));\n    const line = `M-2 ${yl} L102 ${yr}`;\n    return h('section', withPlay(kit, { class: 'dlc-jk dlc-jk-cut', 'data-writing': p.closed ? null : true, style: { '--pg': pg, '--pg2': pg2 } }),\n      h('i', { class: 'dlc-jk-grain', 'aria-hidden': 'true' }),\n      h('header', { class: 'dlc-jk-hd' },\n        h('span', { class: 'dlc-jk-k', text: 'TRẢM' }),\n        h('span', { class: 'dlc-jk-kind', text: kind }),\n        h('span', { class: 'dlc-jk-sub', text: 'Trảm một vật · Sáng một phần' }),\n        date ? h('time', { class: 'dlc-jk-date', text: date }) : null),\n      h('div', { class: 'dlc-jk-slab' },\n        half('keep', `polygon(0 ${yl}%,100% ${yr}%,100% 100%,0 100%)`),\n        half('gone', `polygon(0 0,100% 0,100% ${yr}%,0 ${yl}%)`),\n        sv('svg', { class: 'dlc-jk-blade', viewBox: '0 0 100 100', preserveAspectRatio: 'none', 'aria-hidden': 'true' },\n          sv('path', { class: 'dlc-jk-blade-g', d: line }), sv('path', { class: 'dlc-jk-blade-l', d: line })),\n        h('div', { class: 'dlc-jk-flecks', 'aria-hidden': 'true' }, flecks)),\n      ((costTxt, gainTxt) => (costTxt || gainTxt) ? h('dl', { class: 'dlc-jk-ledger' },\n        costTxt ? h('div', { class: 'dlc-jk-row', 'data-k': 'cost' }, h('dt', { text: 'Mất', title: 'Cái giá' }), h('dd', null, h('span', { text: costTxt }))) : null,\n        gainTxt ? h('div', { class: 'dlc-jk-row', 'data-k': 'gain' }, h('dt', { text: 'Đạt', title: 'Thu được' }), h('dd', null, h('span', { text: gainTxt }))) : null) : null)(U.metaOf(b.meta, ['Cái giá', '代价']), U.metaOf(b.meta, ['Thu được', 'Thu hoạch', '所得'])),\n      b.body ? h('div', { class: 'dlc-jk-body' }, kit.sub(b.body)) : null);\n  }\n\n  // ───────── Chính văn: <ending> ─────────\n  /** Phan phe (demon) hay Quy khong (void): xet nguyen nhan, ke ra tay, noi dung roi moi toi dao tam */\n  function demonOf(why, by, body, c) {\n    const head = `${why || ''} ${by || ''}`;\n    if (/phản phệ|vọng niệm|tâm ma|nghịch tâm|tàn chấp|nuốt chân|tan rã|vụn vỡ|dội ngược|trảm mà chưa đứt|反噬|妄念|心魔|逆心|残执|吞真|崩解|寸断|倒灌|斩而未断/iu.test(head)) return true;\n    if (/quy không|hóa đạo|khoảng trắng|phai sạch|thái thượng|hư vô|pháp tắc|thân này đã không|归空|化道|留白|褪尽|太上|虚无|天地法则|此身已空/iu.test(head)) return false;\n    if (/phản phệ|vọng niệm|tâm ma|dội ngược|反噬|妄念|心魔|吞真|倒灌/iu.test(body || '')) return true;\n    if (/quy không|khoảng trắng|thái thượng|归空|留白|太上/iu.test(body || '')) return false;\n    const hState = c && (c['Trạng thái đạo tâm'] || c.道心状态);\n    return !!((hState === 'Tâm ma ngầm dậy' || hState === '心魔暗涌') && U.num(c['Độ Không'] ?? c.空度, 0) < 100);\n  }\n  function shards(sv, seed) {\n    const r = rnd(seed), out = [];\n    for (let i = 0; i < 22; i += 1) {\n      const a = r() * Math.PI * 2, d = 40 + r() * 150, x = 200 + Math.cos(a) * d, y = 90 + Math.sin(a) * d * 0.45;\n      const s = 6 + r() * 14, k = r() * Math.PI;\n      const pts = [0, 1, 2].map((j) => { const t = k + j * 2.1 + r() * 0.6; return `${(x + Math.cos(t) * s).toFixed(1)},${(y + Math.sin(t) * s).toFixed(1)}`; }).join(' ');\n      out.push(sv('polygon', { points: pts, fill: RAMP[i % RAMP.length], 'fill-opacity': (0.35 + r() * 0.5).toFixed(2),\n        style: { '--ox': `${(Math.cos(a) * 120).toFixed(0)}px`, '--oy': `${(Math.sin(a) * 60).toFixed(0)}px`, '--i': i } }));\n    }\n    return sv('svg', { class: 'dlc-jk-end-shards', viewBox: '0 0 400 180', preserveAspectRatio: 'xMidYMid slice', 'aria-hidden': 'true' },\n      out, sv('path', { class: 'dlc-jk-end-crack', d: 'M200 0 L192 40 L208 70 L186 112 L200 180 M208 70 L262 84 L300 76 M192 40 L150 50' }));\n  }\n  function ending(p, kit) {\n    const { h, sv } = kit;\n    const b = U.endingOf(p.inner);\n    const c = U.coreOf(kit.env && kit.env.stat);\n    const endCause = U.metaOf(b.meta, ['Nguyên nhân tử vong', '死因']);\n    const endKiller = U.metaOf(b.meta, ['Kẻ ra tay', '下手']);\n    const demon = demonOf(endCause, endKiller, b.body, c);\n    const title = demon ? 'Trảm Mà Chưa Đứt' : 'Thân Này Đã Không';\n    return h('section', withPlay(kit, { class: 'dlc-jk dlc-jk-end', 'data-kind': demon ? 'demon' : 'void', 'data-writing': p.closed ? null : true }),\n      h('i', { class: 'dlc-jk-grain', 'aria-hidden': 'true' }),\n      demon ? shards(sv, hash(endCause || 'demon'))\n        : h('div', { class: 'dlc-jk-end-wash', 'aria-hidden': 'true' }, strata(sv, hash(endCause || 'void'), RAMP, 'dlc-jk-end-strata')),\n      h('div', { class: 'dlc-jk-end-frame' },\n        h('div', { class: 'dlc-jk-end-k', text: demon ? 'Tâm Ma Phản Phệ · Vọng Niệm Nuốt Chân' : 'Thái Thượng Quy Không · Khoảng Trắng' }),\n        h('h3', { class: 'dlc-jk-end-t', 'aria-label': title }, [...title].map((ch, i) => h('span', { text: ch, style: { '--i': i } })))),\n      (endCause || endKiller) ? h('dl', { class: 'dlc-jk-end-m' },\n        endCause ? [h('dt', { text: 'Nguyên nhân' }), h('dd', { text: endCause })] : null,\n        endKiller ? [h('dt', { text: 'Kẻ ra tay' }), h('dd', { text: endKiller })] : null) : null,\n      b.body ? h('div', { class: 'dlc-jk-body' }, kit.sub(b.body)) : null,\n      h('footer', { class: 'dlc-jk-end-f', text: demon ? 'Ván này đã khép · Những thứ từng chém xuống đang lần lượt trở về' : 'Ván này đã khép · Thế gian bớt đi một người, cũng chẳng ai nhớ đã thiếu ai' }));\n  }\n\n  // ───────── Thanh trạng thái ─────────\n  /** Ấn Đao Đoạn Hoàn: vòng nham thái 12 đoạn, Độ Không càng cao đoạn bị xóa càng nhiều */\n  function emblem(sv, doKhong, end, cls) {\n    const v = U.clamp(doKhong, 0, 100), gone = Math.round(v / 100 * 12), segs = [];\n    for (let i = 0; i < 12; i += 1) {\n      const a0 = (i * 30 - 90 + 3) * Math.PI / 180, a1 = ((i + 1) * 30 - 90 - 3) * Math.PI / 180;\n      segs.push(sv('path', { class: 'dlc-jk-seg', d: `M${(32 + 24 * Math.cos(a0)).toFixed(2)} ${(32 + 24 * Math.sin(a0)).toFixed(2)} A24 24 0 0 1 ${(32 + 24 * Math.cos(a1)).toFixed(2)} ${(32 + 24 * Math.sin(a1)).toFixed(2)}`,\n        stroke: RAMP[i % RAMP.length], 'data-off': i >= 12 - gone ? true : null }));\n    }\n    return sv('svg', { class: cls, viewBox: '0 0 64 64', 'aria-hidden': 'true', 'data-end': end || null },\n      sv('g', { class: 'dlc-jk-emb-ring' }, segs),\n      sv('circle', { class: 'dlc-jk-emb-void', cx: 32, cy: 32, r: (3 + v / 100 * 15).toFixed(1) }),\n      sv('path', { class: 'dlc-jk-emb-blade', d: 'M6 50 L58 14' }));\n  }\n  function eraseBar(h, sv, v) {\n    const x = U.clamp(v, 0, 100), cur = U.tierOf(doKhongTier, x).name;\n    const dust = [0, 1, 2, 3, 4].map((i) => h('i', { class: 'dlc-jkp-dust', style: { '--i': i, top: `${15 + i * 17}%` } }));\n    return h('div', { class: 'dlc-jkp-erase' },\n      h('div', { class: 'dlc-jkp-bar', style: { '--v': `${x}%` } },\n        strata(sv, 77, RAMP, 'dlc-jkp-bar-s'),\n        h('span', { class: 'dlc-jkp-edge', 'aria-hidden': 'true' }, dust)),\n      h('div', { class: 'dlc-jkp-ticks', 'aria-hidden': 'true' },\n        doKhongTier.slice().reverse().map(([at, name]) => [\n          h('i', { style: { '--x': `${at}%` } }),\n          h('span', { style: { '--x': `${at}%` }, 'data-on': name === cur ? true : null, 'data-at': at, text: name })])));\n  }\n  function threads(sv, v) {\n    const N = 20, lit = Math.round(U.clamp(v, 0, 100) / 100 * N), cols = ['#D9A63A', '#3E9C8A', '#3D7FB8', '#B8683A', '#F6DC8E'];\n    const gs = [];\n    for (let i = 0; i < N; i += 1) {\n      const x = 5 + i * (190 / (N - 1));\n      if (i < lit) {\n        gs.push(sv('g', { class: 'dlc-jkp-th-on', style: { '--i': i } },\n          sv('path', { d: `M${x.toFixed(1)} 2 C${(x + 3).toFixed(1)} 20 ${(x - 3).toFixed(1)} 40 ${x.toFixed(1)} 58`, stroke: cols[i % cols.length] }),\n          sv('circle', { cx: x.toFixed(1), cy: 58, r: 1.6, fill: cols[i % cols.length] })));\n      } else {\n        const end = 9 + ((i * 7) % 13);\n        gs.push(sv('g', { class: 'dlc-jkp-th-off', style: { '--i': i } },\n          sv('path', { d: `M${x.toFixed(1)} 2 L${x.toFixed(1)} ${end}` }),\n          sv('path', { class: 'dlc-jkp-fray', d: `M${(x - 2).toFixed(1)} ${end + 1} L${(x + 2).toFixed(1)} ${end + 4}` })));\n      }\n    }\n    return sv('svg', { class: 'dlc-jkp-th', viewBox: '0 0 200 60', preserveAspectRatio: 'none', 'aria-hidden': 'true' },\n      sv('path', { class: 'dlc-jkp-th-beam', d: 'M0 2 H200' }), gs);\n  }\n  function knotGlyph(sv, s) {\n    const k = STATE_KEY[s] || 'hide';\n    return sv('svg', { class: 'dlc-jkp-knot', viewBox: '0 0 24 24', 'data-k': k, 'aria-hidden': 'true' },\n      k === 'scar' ? [sv('path', { d: 'M5 18 L19 6' }), sv('circle', { cx: 8, cy: 8, r: 0.9 }), sv('circle', { cx: 16, cy: 17, r: 0.9 })]\n        : [sv('circle', { cx: 12, cy: 12, r: k === 'hide' ? 4.5 : 6 }),\n          k === 'stir' ? sv('path', { d: 'M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M5 19l2-2' }) : null,\n          k === 'back' ? sv('path', { class: 'c', d: 'M12 4 L10 10 L14 13 L11 20' }) : null]);\n  }\n  function page(st, kit) {\n    const { h, sv } = kit;\n    const c = U.coreOf(st) || {};\n    const doKhong = U.num(c['Độ Không'] ?? c.空度, 0), tranDuyen = U.num(c['Trần duyên'] ?? c.尘缘, 100);\n    const cuts = U.list(c['Vật đã trảm'] || c.所斩之物).slice().reverse(), knots = U.list(c['Tàn chấp tâm chướng'] || c.残执心障);\n    const heart = c['Trạng thái đạo tâm'] || c.道心状态 || 'Phàm tâm chưa mài';\n    const endObj = c['Kết cục'] || c.结局 || {};\n    const endC = endObj['Nguyên nhân tử vong'] || endObj.死因 || '', endK = endObj['Kẻ ra tay'] || endObj.下手 || '';\n    const end = U.ended(c) ? (demonOf(endC, endK, '', c) ? 'demon' : 'void') : null;\n    const warn = [];\n    if (!end && doKhong >= 85) warn.push('Lâm không: Chém thêm một đao nữa, con người này sẽ không còn tồn tại.');\n    if (!end && tranDuyen <= 20) warn.push('Trần duyên sắp cạn: Người còn kéo ngươi lại được chẳng còn bao nhiêu.');\n    if (!end && (heart === 'Tâm ma ngầm dậy' || heart === '心魔暗涌')) warn.push('Tâm ma ngầm dậy: Những thứ chém mà chưa dứt đang tìm đường quay về.');\n    return h('div', { class: 'dlc-jkp', 'data-m': kit.motion || 'full', 'data-lv': voidLv(c), style: { '--jk-sat': (1 - U.clamp(doKhong, 0, 100) / 100 * 0.82).toFixed(2) } },\n      end ? h('div', { class: 'dlc-jkp-end', 'data-kind': end },\n        h('b', { text: end === 'demon' ? 'Trảm Mà Chưa Đứt' : 'Thân Này Đã Không' }),\n        h('span', { text: `${endC}${endK ? ' · ' + endK : ''}` })) : null,\n      h('header', { class: 'dlc-jkp-top' },\n        emblem(sv, doKhong, end, 'dlc-jk-emb'),\n        h('div', null,\n          h('div', { class: 'dlc-jkp-k', text: 'Cốt lõi tự sự · Ấn Đao Đoạn Hoàn' }),\n          h('h4', null, 'Tố Giảm Cầu Không', h('small', { text: ' · Trảm Ngã Kiến Chân' })),\n          h('p', { class: 'dlc-jkp-q', text: INFO['Dẫn nhập'] || '' }),\n          h('div', { class: 'dlc-jkp-heart', 'data-h': HEART_KEY[heart] || null, style: { '--hc': HEART[heart] || '#D3DDE6' } }, h('span', { text: 'Đạo tâm' }), h('b', { text: heart })))),\n      warn.length ? h('div', { class: 'dlc-jkp-warn' }, warn.map((x) => h('p', { text: x }))) : null,\n      h('section', { class: 'dlc-jkp-sec' },\n        h('div', { class: 'dlc-jkp-v' }, h('span', { text: 'Độ Không' }), h('b', { text: String(doKhong) }), h('em', { text: c['Bậc Độ Không'] || c.空度档位 || U.tierOf(doKhongTier, doKhong).name })),\n        eraseBar(h, sv, doKhong)),\n      h('section', { class: 'dlc-jkp-sec' },\n        h('div', { class: 'dlc-jkp-v', 'data-k': 'dust' }, h('span', { text: 'Trần duyên' }), h('b', { text: String(tranDuyen) }), h('em', { text: c['Bậc trần duyên'] || c.尘缘档位 || U.tierOf(tranDuyenTier, tranDuyen).name })),\n        threads(sv, tranDuyen)),\n      h('section', { class: 'dlc-jkp-sec' },\n        h('h5', null, 'Sổ Phép Trừ', h('span', { text: `Đã trảm ${cuts.length}/12` })),\n        cuts.length ? h('ol', { class: 'dlc-jkp-cuts' }, cuts.map((x) => {\n          const cKind = x['Loại hình'] || x.类型 || 'Ngoại vật', cName = x['Tên gọi'] || x.名称 || 'Vật vô danh', cDate = x['Ngày tháng'] || x.日期, cCost = x['Cái giá'] || x.代价, cGain = x['Thu hoạch'] || x['Thu được'] || x.所得;\n          const [pg, pg2] = pigOf(cKind);\n          return h('li', { class: 'dlc-jkp-cut', style: { '--pg': pg, '--pg2': pg2 } },\n            h('i', { class: 'dlc-jkp-sw', 'aria-hidden': 'true' }),\n            h('div', null,\n              h('div', { class: 'dlc-jkp-cut-hd' },\n                h('span', { class: 'dlc-jkp-cut-k', text: cKind }),\n                h('b', { text: cName }),\n                cDate ? h('time', { text: fmtDate(cDate) }) : null),\n              cCost ? h('p', { class: 'dlc-jkp-cost' }, h('i', { text: 'Mất' }), cCost) : null,\n              cGain ? h('p', { class: 'dlc-jkp-gain' }, h('i', { text: 'Đạt' }), cGain) : null));\n        })) : h('p', { class: 'dlc-jkp-none', text: 'Chưa từng chém bỏ thứ gì. Mọi thứ trên người vẫn còn nguyên.' })),\n      h('section', { class: 'dlc-jkp-sec' },\n        h('h5', null, 'Tàn Chấp Tâm Chướng', h('span', { text: `${knots.length}/6` })),\n        knots.length ? h('ul', { class: 'dlc-jkp-knots' }, knots.map((x) => { const kSt = x['Trạng thái'] || x.状态 || 'Tiềm phục'; return h('li', { 'data-s': STATE_KEY[kSt] || 'hide' },\n          knotGlyph(sv, kSt),\n          h('div', null, h('b', { text: x['Chấp niệm'] || x.执念 || '' }), (x['Nguyên nhân'] || x.成因) ? h('p', { text: x['Nguyên nhân'] || x.成因 }) : null),\n          h('em', { text: kSt })); }))\n          : h('p', { class: 'dlc-jkp-none', text: 'Tâm hồ trong vắt, không còn chấp niệm nào chém mà chưa dứt.' })));\n  }\n  function dock(st, kit) {\n    const c = U.coreOf(st) || {};\n    const doKhong = U.num(c['Độ Không'] ?? c.空度, 0), tranDuyen = U.num(c['Trần duyên'] ?? c.尘缘, 100);\n    const end = U.ended(c) ? 'end' : null;\n    return kit.h('span', { class: 'dlc-jkd', 'data-m': kit.motion || 'full', 'data-lv': voidLv(c), title: `Tố Giảm Cầu Không · Độ Không ${doKhong} (${c['Bậc Độ Không'] || c.空度档位 || U.tierOf(doKhongTier, doKhong).name}) · Trần duyên ${tranDuyen} · ${c['Trạng thái đạo tâm'] || c.道心状态 || 'Phàm tâm chưa mài'}`,\n      style: { '--jk-sat': (1 - U.clamp(doKhong, 0, 100) / 100 * 0.82).toFixed(2) } },\n      emblem(kit.sv, doKhong, end, 'dlc-jk-emb dlc-jkd-emb'),\n      kit.h('b', { 'data-k': 'v', text: String(doKhong) }), kit.h('i', { text: '·' }), kit.h('b', { 'data-k': 'b', text: String(tranDuyen) }));\n  }\n\n  /** Bậc Độ Không tầng mới nhất -> <html data-dlc-void=\"0..4\">; gỡ khi kết cục hoặc đổi cốt lõi */\n  function apply(st, doc) {\n    const root = doc && doc.documentElement;\n    if (!root) return;\n    const c = st && U.coreOf(st);\n    if (st && U.mine(st) && !U.ended(c)) root.setAttribute('data-dlc-void', String(voidLv(c)));\n    else root.removeAttribute('data-dlc-void');\n  }\n\n  const P = '#chat .last_mes .mes_text[data-dlp-theme]';\n  const css = `\n.dlc-jk,.dlc-jkp,.dlc-jkd{--jk-ink:#0F1114;--jk-p2:#1B1F25;--jk-azure:#3D7FB8;--jk-azure2:#9CC9EE;--jk-mala:#3E9C8A;--jk-gam:#D9A63A;--jk-gam2:#F6DC8E;--jk-ochre:#B8683A;--jk-ochre2:#EBB287;--jk-ultra:#4A56B0;--jk-shell:#ECE7DB;--jk-moon:#D3DDE6;--jk-lead:#8A9099;--jk-txt:#E8E5DD;--jk-txt2:#A0A5AC;\n  --jk-rule:linear-gradient(90deg,#3D7FB8,#3E9C8A 22%,#D9A63A 46%,#B8683A 68%,#4A56B0 88%,#9CC9EE)}\n.dlc-jk{position:relative;isolation:isolate;overflow:hidden;container-type:inline-size;margin:1.15em 0;color:var(--jk-txt);font-family:var(--dlp-serif,serif);\n  background:radial-gradient(110% 70% at 0 0,rgba(61,127,184,.16),transparent 58%),radial-gradient(80% 60% at 100% 100%,rgba(217,166,58,.10),transparent 62%),linear-gradient(180deg,var(--jk-p2),var(--jk-ink));\n  --dlp-on:var(--jk-txt);--dlp-on2:var(--jk-txt2);--dlp-on-line:rgba(233,230,222,.14)}\n.dlc-jk::before{content:'';position:absolute;left:0;right:0;top:0;height:2px;z-index:4;background:var(--jk-rule);\n  -webkit-mask:linear-gradient(90deg,#000 0 58%,transparent 58% 66%,#000 66%);mask:linear-gradient(90deg,#000 0 58%,transparent 58% 66%,#000 66%)}\n.dlc-jk::after{content:'';position:absolute;left:0;right:0;bottom:0;height:1px;z-index:4;background:linear-gradient(90deg,transparent,rgba(233,230,222,.2) 30%,transparent)}\n.dlc-jk-grain{position:absolute;inset:0;z-index:-1;pointer-events:none;opacity:.55;\n  background:repeating-linear-gradient(97deg,rgba(255,255,255,.02) 0 1px,transparent 1px 4px),repeating-linear-gradient(7deg,rgba(0,0,0,.14) 0 1px,transparent 1px 5px)}\n.dlc-jk-hd{display:flex;align-items:baseline;flex-wrap:wrap;gap:4px 10px;padding:13px 16px 9px;font-size:12px;letter-spacing:.08em;color:var(--jk-txt2)}\n.dlc-jk-k{position:relative;font-size:19px;line-height:1;color:var(--jk-shell);letter-spacing:0}\n.dlc-jk-k::after{content:'';position:absolute;left:-4px;right:-4px;top:52%;height:1.5px;background:var(--pg2);transform:rotate(-26deg)}\n.dlc-jk-kind{color:var(--pg2);font-weight:600}\n.dlc-jk-kind::before{content:'';display:inline-block;width:12px;height:2px;margin-right:6px;vertical-align:middle;background:var(--pg)}\n.dlc-jk-sub{opacity:.75}\n.dlc-jk-date{margin-left:auto;font-family:var(--dlp-mono,ui-monospace,monospace);font-size:11px;letter-spacing:.04em;font-variant-numeric:tabular-nums}\n.dlc-jk[data-writing] .dlc-jk-hd::after{content:'……';letter-spacing:.1em;color:var(--pg2)}\n/* Thẻ tên: hai nửa chồng cùng ô cắt theo đường đao */\n.dlc-jk-slab{position:relative;display:grid;background:#0B0D10}\n.dlc-jk-half{grid-area:1/1;position:relative;overflow:hidden;background:#15181C;padding:30px 16px 32px}\n.dlc-jk-strata{position:absolute;top:0;left:-3%;width:106%;height:100%}\n.dlc-jk-half::after{content:'';position:absolute;inset:0;background:linear-gradient(90deg,rgba(13,15,18,.76),rgba(13,15,18,.34) 62%,rgba(13,15,18,.08))}\n.dlc-jk-name{position:relative;z-index:1;display:block;font-size:clamp(18px,5.6cqw,30px);line-height:1.32;letter-spacing:.06em;font-weight:700;color:#F5F1E7;\n  text-shadow:0 1px 0 rgba(0,0,0,.55),0 0 18px rgba(10,12,16,.6);overflow-wrap:anywhere}\n.dlc-jk-cut:not([data-writing]) .dlc-jk-half.gone{transform:translate(7px,-6px) rotate(-.6deg);filter:grayscale(1) brightness(.72) contrast(.9)}\n.dlc-jk-blade{position:absolute;inset:0;width:100%;height:100%;z-index:2;overflow:visible;pointer-events:none}\n.dlc-jk-blade path{fill:none;vector-effect:non-scaling-stroke;stroke-linecap:square}\n.dlc-jk-blade-l{stroke:#F8F4EA;stroke-width:1.4}\n.dlc-jk-blade-g{stroke:var(--pg2);stroke-width:6;opacity:.22}\n.dlc-jk-cut[data-writing] .dlc-jk-blade-l{stroke-dasharray:3 6;opacity:.5}\n.dlc-jk-cut[data-writing] .dlc-jk-blade-g,.dlc-jk-cut[data-writing] .dlc-jk-flecks{display:none}\n.dlc-jk-flecks{position:absolute;inset:0;z-index:3;pointer-events:none}\n.dlc-jk-fleck{position:absolute;width:var(--s);height:var(--s);background:var(--c);opacity:.5;transform:translate(calc(var(--dx) * .35),calc(var(--dy) * .35)) rotate(30deg)}\n/* Mất / Đạt */\n.dlc-jk-ledger{margin:0;padding:12px 16px 2px;display:grid;gap:8px}\n.dlc-jk-row{display:grid;grid-template-columns:20px minmax(0,1fr);gap:10px;align-items:start}\n.dlc-jk-row dt{width:20px;height:20px;display:grid;place-items:center;font-size:12px;line-height:1;border:1px solid;box-sizing:border-box}\n.dlc-jk-row dd{margin:0;font-size:13.5px;line-height:1.6}\n.dlc-jk-row[data-k=cost] dt{color:var(--jk-lead);border-color:rgba(138,144,153,.55)}\n.dlc-jk-row[data-k=cost] dd{color:var(--jk-txt2)}\n.dlc-jk-row[data-k=cost] dd span{text-decoration:line-through;text-decoration-thickness:1px;text-decoration-color:var(--pg)}\n.dlc-jk-row[data-k=gain] dt{color:#101215;background:var(--pg2);border-color:var(--pg2)}\n.dlc-jk-row[data-k=gain] dd{color:var(--jk-txt);font-weight:600}\n.dlc-jk-body{margin-top:12px;padding:10px 16px 16px;border-top:1px solid rgba(233,230,222,.08);line-height:1.85}\n.dlc-jk-body>:first-child{margin-top:0}.dlc-jk-body>:last-child{margin-bottom:0}\n/* Kết cục · Quy không: một tờ giấy trắng */\n.dlc-jk-end[data-kind=void]{color:#3A3F46;background:radial-gradient(80% 60% at 50% 0,rgba(255,255,255,.7),transparent 70%),linear-gradient(180deg,#F0ECE2,#E1DBCE);\n  --dlp-on:#3A3F46;--dlp-on2:#6B717A;--dlp-on-line:rgba(40,44,50,.16)}\n.dlc-jk-end[data-kind=void]::before{filter:grayscale(1);opacity:.3}\n.dlc-jk-end[data-kind=void] .dlc-jk-grain{background:repeating-linear-gradient(97deg,rgba(0,0,0,.03) 0 1px,transparent 1px 4px),repeating-linear-gradient(7deg,rgba(0,0,0,.025) 0 1px,transparent 1px 5px)}\n.dlc-jk-end-wash{position:absolute;left:0;right:0;top:0;height:52%;z-index:0;opacity:.08;filter:grayscale(1);pointer-events:none}\n.dlc-jk-end-strata{display:block;width:100%;height:100%}\n.dlc-jk-end-frame{position:relative;z-index:1;margin:24px 16px 6px;padding:22px 12px 20px;text-align:center;border:1px solid rgba(58,63,70,.3);outline:1px solid rgba(58,63,70,.1);outline-offset:5px}\n.dlc-jk-end-k{font-size:12px;letter-spacing:.42em;color:#8A9099;margin-bottom:12px}\n.dlc-jk-end-t{margin:0;font-size:clamp(30px,10cqw,54px);line-height:1.15;letter-spacing:.38em;text-indent:.38em;font-weight:700}\n.dlc-jk-end[data-kind=void] .dlc-jk-end-t span{color:transparent;-webkit-text-stroke:1px rgba(58,63,70,.62)}\n.dlc-jk-end[data-kind=void] .dlc-jk-end-t span:last-child{-webkit-text-stroke-color:rgba(58,63,70,.22)}\n.dlc-jk-end-m{position:relative;z-index:1;display:grid;grid-template-columns:auto minmax(0,1fr);gap:4px 12px;margin:14px 16px 0;padding:8px 10px;font-size:13px;line-height:1.6}\n.dlc-jk-end[data-kind=demon] .dlc-jk-end-m{background:rgba(13,11,10,.72)}\n.dlc-jk-end-m dt{color:#8A9099;letter-spacing:.2em}\n.dlc-jk-end-m dd{margin:0}\n.dlc-jk-end .dlc-jk-body{position:relative;z-index:1}\n.dlc-jk-end[data-kind=void] .dlc-jk-body{border-top-color:rgba(58,63,70,.12)}\n.dlc-jk-end-f{position:relative;z-index:1;padding:8px 16px 14px;font-size:12px;letter-spacing:.14em;color:#8A9099;text-align:center}\n/* Kết cục · Phản phệ: mảnh vỡ dội ngược */\n.dlc-jk-end[data-kind=demon]{background:radial-gradient(70% 60% at 50% 36%,rgba(184,104,58,.3),transparent 70%),radial-gradient(60% 50% at 18% 92%,rgba(74,86,176,.24),transparent 70%),linear-gradient(180deg,#1D1814,#0D0B0A)}\n.dlc-jk-end-shards{position:absolute;left:0;top:0;width:100%;height:172px;z-index:0;pointer-events:none}\n.dlc-jk-end-shards polygon{transform-box:fill-box;transform-origin:center}\n.dlc-jk-end-crack{fill:none;stroke:#F0B48A;stroke-width:1.2;opacity:.7}\n.dlc-jk-end[data-kind=demon] .dlc-jk-end-frame{border-color:rgba(235,178,135,.45);outline-color:rgba(156,201,238,.2);background:rgba(13,11,10,.55)}\n.dlc-jk-end[data-kind=demon] .dlc-jk-end-k{color:var(--jk-ochre2)}\n.dlc-jk-end[data-kind=demon] .dlc-jk-end-t{color:#F1E3CF;text-shadow:2px 0 rgba(184,104,58,.8),-2px 0 rgba(61,127,184,.65),0 2px rgba(62,156,138,.5)}\n.dlc-jk-end[data-kind=demon] .dlc-jk-end-m dt,.dlc-jk-end[data-kind=demon] .dlc-jk-end-f{color:var(--jk-ochre2)}\n\n/* ───── Trang thanh trạng thái ───── */\n.dlc-jkp{position:relative;isolation:isolate;overflow:hidden;container-type:inline-size;padding:16px 14px 16px;color:var(--jk-txt);font-family:var(--dlp-serif,serif);\n  background:radial-gradient(90% 50% at 0 0,rgba(61,127,184,.16),transparent 60%),radial-gradient(70% 50% at 100% 30%,rgba(217,166,58,.09),transparent 60%),linear-gradient(180deg,#171B21,#0F1114)}\n.dlc-jkp::before{content:'';position:absolute;left:0;right:0;top:0;height:2px;background:var(--jk-rule);filter:saturate(var(--jk-sat,1));\n  -webkit-mask:linear-gradient(90deg,#000 0 58%,transparent 58% 66%,#000 66%);mask:linear-gradient(90deg,#000 0 58%,transparent 58% 66%,#000 66%)}\n.dlc-jkp-end{margin:-16px -14px 14px;padding:10px 14px;display:grid;gap:3px;background:#E7E2D6;color:#3A3F46}\n.dlc-jkp-end b{font-size:15px;letter-spacing:.36em}\n.dlc-jkp-end span{font-size:12px;line-height:1.5}\n.dlc-jkp-end[data-kind=demon]{background:linear-gradient(90deg,#3B2519,#1C1512);color:#F1DCC8}\n.dlc-jkp-top{display:grid;grid-template-columns:76px minmax(0,1fr);gap:14px;align-items:center}\n.dlc-jk-emb{display:block;width:76px;height:76px;overflow:visible;filter:saturate(var(--jk-sat,1))}\n.dlc-jk-seg{fill:none;stroke-width:5.5}\n.dlc-jk-seg[data-off]{stroke:#4A5058;stroke-width:1;stroke-dasharray:1.5 2.5}\n.dlc-jk-emb-ring{transform-box:view-box;transform-origin:50% 50%}\n.dlc-jk-emb-void{fill:#DCD6C8}\n.dlc-jk-emb-blade{fill:none;stroke:#F7F3EA;stroke-width:1.4}\n.dlc-jk-emb[data-end] .dlc-jk-seg{stroke:#4A5058;stroke-width:1;stroke-dasharray:1.5 2.5}\n.dlc-jkp-k{font-size:11px;letter-spacing:.3em;color:var(--jk-txt2)}\n.dlc-jkp h4{margin:3px 0 2px;font-size:22px;line-height:1.2;letter-spacing:.14em;color:var(--jk-shell)}\n.dlc-jkp h4 small{margin-left:4px;font-size:13px;letter-spacing:.08em;color:var(--jk-txt2);font-weight:400}\n.dlc-jkp-q{margin:0;font-size:12px;line-height:1.6;color:var(--jk-txt2)}\n.dlc-jkp-heart{display:inline-flex;align-items:baseline;gap:8px;margin-top:6px;font-size:12px}\n.dlc-jkp-heart span{color:var(--jk-txt2);letter-spacing:.3em}\n.dlc-jkp-heart b{color:var(--hc);letter-spacing:.14em}\n.dlc-jkp-heart::before{content:'';width:7px;height:7px;align-self:center;background:var(--hc)}\n.dlc-jkp-warn p{margin:10px 0 0;padding:6px 10px;font-size:12px;line-height:1.55;border-left:2px solid var(--jk-ochre);background:linear-gradient(90deg,rgba(184,104,58,.18),transparent);color:#F1DCC8}\n.dlc-jkp-sec{margin-top:18px}\n.dlc-jkp-sec h5{display:flex;align-items:baseline;gap:10px;margin:0 0 6px;font-size:13px;letter-spacing:.3em;color:var(--jk-shell);font-weight:600}\n.dlc-jkp-sec h5 span{font-family:var(--dlp-mono,ui-monospace,monospace);font-size:11px;letter-spacing:.04em;color:var(--jk-txt2);font-weight:400}\n.dlc-jkp-v{display:flex;align-items:baseline;gap:9px;margin-bottom:7px}\n.dlc-jkp-v span{font-size:12px;letter-spacing:.3em;color:var(--jk-txt2)}\n.dlc-jkp-v b{font-family:var(--dlp-mono,ui-monospace,monospace);font-size:26px;line-height:1;color:var(--jk-shell);font-variant-numeric:tabular-nums}\n.dlc-jkp-v em{font-style:normal;font-size:13px;letter-spacing:.16em;color:var(--jk-azure2)}\n.dlc-jkp-v[data-k=dust] em{color:var(--jk-gam2)}\n/* Độ Không: dải nham thái xóa trắng dần */\n.dlc-jkp-bar{position:relative;height:24px;background:#DAD4C6;box-shadow:inset 0 0 0 1px rgba(0,0,0,.2)}\n.dlc-jkp-bar-s{position:absolute;inset:0;width:100%;height:100%;clip-path:inset(0 0 0 var(--v));filter:saturate(var(--jk-sat,1))}\n.dlc-jkp-edge{position:absolute;top:-3px;bottom:-3px;left:var(--v);width:2px;margin-left:-1px;background:#F7F3EA;box-shadow:0 0 8px rgba(247,243,234,.6)}\n.dlc-jkp-dust{position:absolute;left:0;width:3px;height:3px;background:#8A9099;opacity:0}\n.dlc-jkp-ticks{position:relative;height:28px;margin-top:3px;font-size:10.5px;color:var(--jk-txt2)}\n.dlc-jkp-ticks i{position:absolute;top:0;left:var(--x);width:1px;height:6px;background:rgba(233,230,222,.35)}\n.dlc-jkp-ticks span{position:absolute;top:9px;left:var(--x);transform:translateX(-50%);white-space:nowrap;letter-spacing:.06em}\n.dlc-jkp-ticks span[data-at=\"0\"]{transform:none}.dlc-jkp-ticks span[data-at=\"100\"]{transform:translateX(-100%)}\n.dlc-jkp-ticks span[data-on]{color:var(--jk-shell)}\n@container (max-width:360px){.dlc-jkp-ticks span:not([data-on]){display:none}}\n/* Sợi trần duyên */\n.dlc-jkp-th{display:block;width:100%;height:64px;overflow:visible}\n.dlc-jkp-th path{fill:none;vector-effect:non-scaling-stroke}\n.dlc-jkp-th-beam{stroke:rgba(233,230,222,.4);stroke-width:1}\n.dlc-jkp-th-on path{stroke-width:1.6;filter:saturate(var(--jk-sat,1))}\n.dlc-jkp-th-on circle{filter:saturate(var(--jk-sat,1))}\n.dlc-jkp-th-off path{stroke:#4C535C;stroke-width:1.2}\n.dlc-jkp-th-on,.dlc-jkp-th-off{transform-box:fill-box;transform-origin:50% 0}\n/* Sổ phép trừ */\n.dlc-jkp-cuts{list-style:none;margin:0;padding:0}\n.dlc-jkp-cut{display:grid;grid-template-columns:14px minmax(0,1fr);gap:11px;padding:10px 0;border-top:1px solid rgba(233,230,222,.08)}\n.dlc-jkp-sw{display:block;width:14px;height:36px;background:linear-gradient(162deg,#565D66 0 40%,transparent 40% 47%,var(--pg) 47% 80%,var(--pg2) 80%);filter:saturate(var(--jk-sat,1))}\n.dlc-jkp-cut-hd{display:flex;align-items:baseline;flex-wrap:wrap;gap:2px 8px}\n.dlc-jkp-cut-k{font-size:11px;color:var(--pg2);letter-spacing:.1em}\n.dlc-jkp-cut-hd b{font-size:14px;color:var(--jk-shell);text-decoration:line-through;text-decoration-thickness:1px;text-decoration-color:rgba(233,230,222,.4)}\n.dlc-jkp-cut-hd time{margin-left:auto;font-family:var(--dlp-mono,ui-monospace,monospace);font-size:10.5px;color:var(--jk-txt2)}\n.dlc-jkp-cost,.dlc-jkp-gain{margin:3px 0 0;font-size:12px;line-height:1.55}\n.dlc-jkp-cost{color:var(--jk-txt2)}.dlc-jkp-gain{color:var(--jk-moon)}\n.dlc-jkp-cost i,.dlc-jkp-gain i{font-style:normal;margin-right:6px;padding:0 3px;border:1px solid currentColor;font-size:10.5px}\n.dlc-jkp-gain i{color:var(--pg2)}\n/* Tàn chấp tâm chướng */\n.dlc-jkp-knots{list-style:none;margin:0;padding:0}\n.dlc-jkp-knots li{display:grid;grid-template-columns:22px minmax(0,1fr) auto;gap:10px;align-items:start;padding:9px 0;border-top:1px solid rgba(233,230,222,.08)}\n.dlc-jkp-knots b{font-size:13.5px;color:var(--jk-txt)}\n.dlc-jkp-knots p{margin:2px 0 0;font-size:12px;line-height:1.5;color:var(--jk-txt2)}\n.dlc-jkp-knots em{font-style:normal;font-size:11px;letter-spacing:.14em;color:var(--jk-txt2)}\n.dlc-jkp-knots li[data-s=stir] em{color:var(--jk-ochre2)}.dlc-jkp-knots li[data-s=back] em{color:#F2A070}.dlc-jkp-knots li[data-s=scar] em{color:var(--jk-moon)}\n.dlc-jkp-knot{width:22px;height:22px;fill:none;stroke:#7B828B;stroke-width:1.4}\n.dlc-jkp-knot[data-k=stir]{stroke:var(--jk-ochre2)}\n.dlc-jkp-knot[data-k=back]{stroke:#F2A070}.dlc-jkp-knot[data-k=back] circle{fill:rgba(184,104,58,.3)}.dlc-jkp-knot .c{stroke:#FFE2C8}\n.dlc-jkp-knot[data-k=scar]{stroke:var(--jk-moon);stroke-width:2}.dlc-jkp-knot[data-k=scar] circle{fill:var(--jk-moon);stroke:none}\n.dlc-jkp-none{margin:4px 0 0;font-size:12px;color:var(--jk-txt2)}\n/* Thanh đáy */\n.dlc-jkd{display:inline-flex;align-items:center;gap:5px;font:600 12px/1 var(--dlp-mono,ui-monospace,monospace);color:var(--jk-txt)}\n.dlc-jkd-emb{width:20px;height:20px}\n.dlc-jkd b[data-k=v]{color:var(--jk-shell)}.dlc-jkd b[data-k=b]{color:var(--jk-gam2)}.dlc-jkd i{font-style:normal;color:var(--jk-txt2)}\n\n/* ───── Hiệu ứng động: chỉ chạy ở full; reduced chỉ hiện nhẹ; off tĩnh hoàn toàn ───── */\n[data-dlp-motion=full] .dlc-jk-strata{animation:dlcJkFlow 16s ease-in-out infinite alternate}\n[data-dlp-motion=full] .dlc-jk-cut[data-play] .dlc-jk-blade{animation:dlcJkWipe .5s cubic-bezier(.7,0,.3,1) both;animation-delay:calc(var(--dlc-t,0s) + .25s)}\n[data-dlp-motion=full] .dlc-jk-cut[data-play] .dlc-jk-blade-g{animation:dlcJkFlash 1s ease-out both;animation-delay:calc(var(--dlc-t,0s) + .6s)}\n[data-dlp-motion=full] .dlc-jk-cut:not([data-writing]) .dlc-jk-half.gone{animation:dlcJkDrift 7s ease-in-out infinite alternate}\n[data-dlp-motion=full] .dlc-jk-cut[data-play]:not([data-writing]) .dlc-jk-half.gone{animation:dlcJkSever 1.4s cubic-bezier(.3,.6,.2,1) both,dlcJkDrift 7s ease-in-out infinite alternate;\n  animation-delay:calc(var(--dlc-t,0s) + .75s),calc(var(--dlc-t,0s) + 2.2s)}\n[data-dlp-motion=full] .dlc-jk-cut:not([data-writing]) .dlc-jk-fleck{animation:dlcJkFleck 7s linear infinite;animation-delay:var(--d)}\n[data-dlp-motion=full] .dlc-jk-cut[data-play] .dlc-jk-row[data-k=cost] dd span{animation:dlcJkStrike .9s ease-out both;animation-delay:calc(var(--dlc-t,0s) + 1.6s)}\n[data-dlp-motion=full] .dlc-jk-cut[data-play] .dlc-jk-row[data-k=gain]{animation:dlcJkRise .8s ease-out both;animation-delay:calc(var(--dlc-t,0s) + 2.1s)}\n[data-dlp-motion=full] .dlc-jk-cut[data-writing] .dlc-jk-blade{animation:dlcJkHover 1.4s ease-in-out infinite alternate}\n[data-dlp-motion=full] .dlc-jk-end[data-kind=void][data-play] .dlc-jk-end-wash{animation:dlcJkDrain 2.6s ease-in both;animation-delay:var(--dlc-t,0s)}\n[data-dlp-motion=full] .dlc-jk-end[data-kind=void][data-play] .dlc-jk-end-t span{animation:dlcJkHollow 1.2s ease-in-out both;animation-delay:calc(var(--dlc-t,0s) + 1.4s + var(--i) * .45s)}\n[data-dlp-motion=full] .dlc-jk-end[data-kind=void] .dlc-jk-end-frame{animation:dlcJkBreath 8s ease-in-out infinite}\n[data-dlp-motion=full] .dlc-jk-end[data-kind=demon] .dlc-jk-end-shards polygon{animation:dlcJkJitter 2.6s ease-in-out infinite alternate;animation-delay:calc(var(--i) * -.23s)}\n[data-dlp-motion=full] .dlc-jk-end[data-kind=demon][data-play] .dlc-jk-end-shards polygon{animation:dlcJkReturn 1.6s cubic-bezier(.2,.7,.2,1) both,dlcJkJitter 2.6s ease-in-out infinite alternate;\n  animation-delay:calc(var(--dlc-t,0s) + var(--i) * .04s),calc(var(--dlc-t,0s) + 1.8s + var(--i) * -.23s)}\n[data-dlp-motion=full] .dlc-jk-end[data-kind=demon] .dlc-jk-end-crack{animation:dlcJkCrack 2.2s ease-in-out infinite}\n[data-dlp-motion=full] .dlc-jk-end[data-kind=demon] .dlc-jk-end-t{animation:dlcJkSplit 3.2s steps(1) infinite}\n[data-dlp-motion=reduced] .dlc-jk[data-play] .dlc-jk-half.gone,[data-dlp-motion=reduced] .dlc-jk-end[data-play] .dlc-jk-end-frame{animation:dlcJkFade .5s ease-out both}\n.dlc-jkp[data-m=full] .dlc-jk-emb-ring,.dlc-jkd[data-m=full] .dlc-jk-emb-ring{animation:dlcJkSpin 48s linear infinite}\n.dlc-jkp[data-m=full] .dlc-jk-emb-blade{animation:dlcJkGlint 3.6s ease-in-out infinite}\n.dlc-jkp[data-m=full] .dlc-jkp-th-on{animation:dlcJkSway 4.6s ease-in-out infinite alternate;animation-delay:calc(var(--i) * -.41s)}\n.dlc-jkp[data-m=full] .dlc-jkp-th-off{animation:dlcJkSway 6s ease-in-out infinite alternate;animation-delay:calc(var(--i) * -.53s)}\n.dlc-jkp[data-m=full] .dlc-jkp-dust{animation:dlcJkDust 3.4s linear infinite;animation-delay:calc(var(--i) * -.68s)}\n.dlc-jkp[data-m=full] .dlc-jkp-knot[data-k=stir]{animation:dlcJkStir .9s steps(2) infinite}\n.dlc-jkp[data-m=full] .dlc-jkp-knot[data-k=back]{animation:dlcJkPulse 1.6s ease-in-out infinite}\n.dlc-jkp[data-m=full] .dlc-jkp-heart[data-h=void] b{animation:dlcJkFlicker 2.4s steps(1) infinite}\n.dlc-jkp[data-m=full] .dlc-jkp-heart[data-h=demon]::before{animation:dlcJkPulse 1.4s ease-in-out infinite}\n@keyframes dlcJkFlow{to{transform:translateX(-2.5%)}}\n@keyframes dlcJkWipe{from{clip-path:inset(0 100% 0 0)}to{clip-path:inset(0 0 0 0)}}\n@keyframes dlcJkFlash{0%{opacity:0;stroke-width:1}25%{opacity:.9;stroke-width:14}100%{opacity:.22;stroke-width:6}}\n@keyframes dlcJkSever{from{transform:none;filter:none}to{transform:translate(7px,-6px) rotate(-.6deg);filter:grayscale(1) brightness(.72) contrast(.9)}}\n@keyframes dlcJkDrift{from{translate:0 0}to{translate:3px -3px}}\n@keyframes dlcJkFleck{0%{transform:translate(0,0) rotate(0);opacity:0}12%{opacity:.95}100%{transform:translate(var(--dx),var(--dy)) rotate(200deg);opacity:0}}\n@keyframes dlcJkStrike{from{text-decoration-color:transparent;color:var(--jk-txt)}to{text-decoration-color:var(--pg);color:var(--jk-txt2)}}\n@keyframes dlcJkRise{from{opacity:0;transform:translateY(5px)}to{opacity:1;transform:none}}\n@keyframes dlcJkHover{from{transform:translateY(-4px)}to{transform:translateY(4px)}}\n@keyframes dlcJkDrain{0%{opacity:.95;filter:none}100%{opacity:.08;filter:grayscale(1)}}\n@keyframes dlcJkHollow{from{color:#2A2E33;-webkit-text-stroke-color:transparent}to{color:transparent}}\n@keyframes dlcJkBreath{0%,100%{outline-offset:5px}50%{outline-offset:9px}}\n@keyframes dlcJkReturn{from{transform:translate(var(--ox),var(--oy)) scale(.4);opacity:0}to{transform:none;opacity:1}}\n@keyframes dlcJkJitter{from{transform:none}to{transform:translate(2px,-1.5px) rotate(4deg)}}\n@keyframes dlcJkCrack{0%,100%{opacity:.45}50%{opacity:.95}}\n@keyframes dlcJkSplit{0%,100%{transform:none}92%{transform:translateX(2px)}94%{transform:translateX(-3px)}96%{transform:none}}\n@keyframes dlcJkFade{from{opacity:0}to{opacity:1}}\n@keyframes dlcJkSpin{to{transform:rotate(360deg)}}\n@keyframes dlcJkGlint{0%,100%{opacity:.55}50%{opacity:1}}\n@keyframes dlcJkSway{from{transform:rotate(-2.4deg)}to{transform:rotate(2.4deg)}}\n@keyframes dlcJkDust{0%{transform:translate(0,0);opacity:0}15%{opacity:.9}100%{transform:translate(-36px,-6px);opacity:0}}\n@keyframes dlcJkStir{0%{transform:translate(0,0)}50%{transform:translate(.6px,-.6px)}}\n@keyframes dlcJkPulse{0%,100%{opacity:.55}50%{opacity:1}}\n@keyframes dlcJkFlicker{0%,100%{opacity:1}46%{opacity:.35}48%{opacity:1}72%{opacity:.6}}\n\n/* ───── apply: Độ Không càng cao, sắc chữ tầng cuối càng nhạt dần ───── */\nhtml[data-dlc-void=\"2\"] ${P} p{filter:saturate(.78)}\nhtml[data-dlc-void=\"3\"] ${P} p{filter:saturate(.5);letter-spacing:.03em}\nhtml[data-dlc-void=\"4\"] ${P} p{filter:saturate(.24);letter-spacing:.07em;word-spacing:.12em}\nhtml[data-dlc-void=\"3\"] ${P}[data-dlp-motion=full] p:nth-child(4n+3),html[data-dlc-void=\"4\"] ${P}[data-dlp-motion=full] p:nth-child(3n+2){animation:dlcJkThin 10s ease-in-out infinite}\n@keyframes dlcJkThin{0%,100%{opacity:1}50%{opacity:.8}}\n`;\n\n  return {\n    css,\n    tiers: { \"Độ Không\": doKhongTier, \"Trần duyên\": tranDuyenTier },\n    blocks: { sever: { render: cut }, \"斩\": { render: cut }, ending: { render: ending }, \"kết_cục\": { render: ending }, \"结局\": { render: ending } },\n    bar: {\n      tab: CORE,\n      when: U.mine,\n      page,\n      dock,\n      iconPath: 'M5 19 19 5M8 4a9 9 0 1 0 12 12',\n    },\n    apply,\n  };\n}\n\nreturn DLC_PAGE_4(CORE, INFO, DLC_SHARED(CORE, INFO));";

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
