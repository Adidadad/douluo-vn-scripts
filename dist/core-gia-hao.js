// DL-VN-REMOTE core-gia-hao.js 2.2.11
// Đấu La Cốt Lõi · Toàn Viên Gia Hào

import { registerMvuSchema } from "https://testingcf.jsdelivr.net/gh/StageDog/tavern_resource/dist/util/mvu_zod.js";

const CORE = "Toàn Viên Gia Hào";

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
  const baiDienTier = [[90, 'Vạn Cổ Độc Tôn'], [70, 'Bức Vương Lâm Thế'], [40, 'Tâm Điểm Toàn Trường'], [15, 'Có Chút Phong Phạm'], [0, 'Người Qua Đường']];
  const doHotTier = [[90, 'Chư Thiên Tụ Tiêu'], [70, 'Cử Thế Xôn Xao'], [45, 'Mãn Thành Chú Mục'], [20, 'Phố Nhỏ Dừng Chân'], [0, 'Cẩm Y Dạ Hành']];
  const quyDoi = (v) => Math.max(Math.round(v * 0.6), v >= 90 ? 55 : v >= 40 ? 35 : 0);

  return {
    schema(z) {
      const k = coreKit(z);
      return k.block('Toàn Viên Gia Hào', {
        "Bài diện": k.int(20), "Bậc bài diện": k.derived(),
        "Độ hot": k.int(10), "Bậc độ hot": k.derived(),
        "Danh hiệu giang hồ": k.str('Vô danh tiểu tốt', 40),
        "Lục danh trường diện": k.list({ "Tiêu đề": k.str(), "Ngày tháng": k.str(), "Nhân vật chính": k.str(), "Lời thoại": k.str(), "Chiến quả": k.str() }, 10),
        "Chuyện bẽ mặt": k.list({ "Sự kiện": k.str(), "Kẻ vả mặt": k.str(), "Tổn thất": k.str() }, 6),
        "Kết cục": k.ending(),
      }, (c) => ({ ...c, "Bậc bài diện": TIER(baiDienTier, c['Bài diện']), "Bậc độ hot": TIER(doHotTier, c['Độ hot']) }));
    },
    onUpdated(after, before) {
      const c = after['Cốt lõi tự sự'];
      const bCore = before && (before['Cốt lõi tự sự'] || before['叙事核心']);
      const prev = bCore && normCoreId(bCore['Cốt lõi'] || bCore['核心']) === 'Toàn Viên Gia Hào' ? bCore : null;
      const from = CORE_ERA[corePart(before && (before['Thời không'] || before['时空']))];
      const to = CORE_ERA[corePart(after['Thời không'] || after['时空'])];
      if (prev && from && to && to > from) {
        c['Bài diện'] = quyDoi(c['Bài diện']);
        c['Độ hot'] = Math.min(c['Độ hot'], 15);
      }
    },
  };
})();

const CORE_PAGE = "function DLC_SHARED(CORE, INFO) {\n  const CORE_CN_ALIAS = {\n    '万年黑幕': 'Vạn Niên Hắc Mạc',\n    '全员嘉豪': 'Toàn Viên Gia Hào',\n    '神界污染': 'Thần Giới Ô Nhiễm',\n    '做减求空': 'Tố Giảm Cầu Không',\n    '诸神围观': 'Chư Thần Vây Xem',\n    '衣冠修罗': 'Y Quan Tu La',\n    '诸天猎场': 'Chư Thiên Liệp Trường',\n    '前尘回响': 'Tiền Trần Hồi Hưởng',\n  };\n  const PART_CN_ALIAS = { '斗1': 'Đấu 1', '斗2': 'Đấu 2', '神界': 'Thần Giới', '斗3': 'Đấu 3' };\n  const normId = (v) => { const s = String(v == null ? '' : v).trim(); return CORE_CN_ALIAS[s] || s; };\n  const coreOf = (st) => (st && typeof st === 'object' ? (st['Cốt lõi tự sự'] || st['叙事核心'] || null) : null);\n  const mine = (st) => { const c = coreOf(st); return !!c && typeof c === 'object' && normId(c['Cốt lõi'] || c['核心']) === CORE; };\n  const num = (v, d = 0) => (typeof v === 'number' && Number.isFinite(v) ? v : d);\n  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));\n  const list = (v) => (Array.isArray(v) ? v.filter((x) => x && typeof x === 'object') : []);\n  const tierOf = (table, v) => { for (let i = 0; i < table.length; i += 1) if (v >= table[i][0]) return { i: table.length - 1 - i, name: table[i][1] }; return { i: 0, name: table[table.length - 1][1] }; };\n  const metaOf = (meta, keys, def = '') => {\n    if (!meta || typeof meta !== 'object') return def;\n    for (const k of keys) if (meta[k] != null && String(meta[k]).trim() !== '') return String(meta[k]).trim();\n    return def;\n  };\n\n  const META = /^[ \\t]*(Góc nhìn|Nguồn gốc|Nhân vật chính|Lời thoại|Nguyên nhân tử vong|Kẻ ra tay|Thứ đã chém|Loại hình|Cái giá|Thu được|Thu hoạch|Thần chỉ|Người phát|Cảnh tượng|Nội dung|Thời hạn|Phần thưởng|Trừng phạt|Trạng thái|Ban thưởng|Tặng thưởng|Điểm rơi|Nhân vật|Bề ngoài|Mưu đồ|Quân bài|Lợi hại|Tư thế|Kẻ chủ mưu|Mục tiêu|Mặt nạ|Đối tượng|Tiêu đề|Bản nguyên|Bất hòa|Phán định|Mật danh|Chức năng|Lý trí|Bậc|Vật chủ|Nhiệm vụ hiện tại|Tàn ảnh kiếp trước|Chấp niệm kiếp này|Sơ hở|Nợ cũ kiếp trước|Hành động kiếp này|Viết lại|视角|来源|主角|台词|死因|下手|所斩|类型|代价|所得|神祇|发布者|场面|内容|期限|奖励|惩罚|状态|赏赐|落点|人物|表面|图谋|筹码|利弊|姿态|主谋|目标|面具|对象|标题|本源|违和|判定|代号|职能|前世残影|今生执念|破绽|前世旧账|今生之举|改写)[ \\t]*[｜|][ \\t]*(.*)$/u;\n  function parseBlock(inner, inlineTags) {\n    const meta = {}, tags = {};\n    let text = String(inner == null ? '' : inner);\n    for (const t of inlineTags || []) {\n      tags[t] = [];\n      const escT = String(t).replace(/[.*+?^${}()|[\\]\\\\]/g, '\\\\$&');\n      text = text.replace(new RegExp(`<${escT}>([\\\\s\\\\S]*?)(?:</${escT}>|$)`, 'giu'), (_, x) => { tags[t].push(x.trim()); return ''; });\n    }\n    const lines = text.replace(/^\\n+/u, '').split('\\n');\n    while (lines.length) {\n      const m = META.exec(lines[0]);\n      if (!m) { if (!lines[0].trim()) { lines.shift(); continue; } break; }\n      if (!(m[1] in meta)) meta[m[1]] = m[2].trim();\n      lines.shift();\n    }\n    return { meta, tags, body: lines.join('\\n').trim() };\n  }\n  function play(kit) {\n    const t = kit && typeof kit.playAt === 'function' ? kit.playAt() : null;\n    return t == null ? {} : { 'data-play': true, style: { '--dlc-t': `-${t.toFixed(2)}s` } };\n  }\n  const part = (st) => {\n    const t = st && (st['Thời không'] || st['时空']);\n    const p = t && (t['Phần hiện tại'] || t['当前部']);\n    return PART_CN_ALIAS[p] || p || null;\n  };\n  const date = (st) => {\n    const t = st && (st['Thời không'] || st['时空']);\n    return String((t && (t['Ngày giới ngoại'] || t['外界日期'])) || '').replace(/\\s*Đấu La lịch$/u, '').replace(/^斗罗历/u, '');\n  };\n  const endingOf = (inner) => parseBlock(inner, []);\n  const ended = (c) => !!(c && typeof c === 'object' && ((c['Kết cục'] && (c['Kết cục']['Đã kết thúc'] === true || c['Kết cục']['Đã chung kết'] === true || c['Kết cục']['已终结'] === true)) || (c['结局'] && c['结局']['已终结'] === true)));\n\n  return { CORE, INFO, coreOf, mine, num, clamp, list, tierOf, metaOf, parseBlock, play, part, date, endingOf, ended };\n}\n\n/* Toàn Viên Gia Hào · Thể Diện Trên Hết · Mã giao diện trang chính\n * Chính văn: <spotlight> (Áp phích định cách: chùm sáng 3 sắc, lóe định cách, lời thoại chữ lớn, bình luận bay 3 làn; đổi nền theo phần — Đấu 1/Đấu 2 kim tiên, Thần Giới vòng thần thức, Đấu 3 toàn tức), <ending> (Nhục nhã đạo tiêu / Tuẫn đạo định cách).\n * Thanh trạng thái: Tab \"Toàn Viên Gia Hào\" (Biển vàng danh hiệu, Cột sáng Bài diện, Đồng hồ Độ hot, Tường danh trường diện, Chuyện bẽ mặt); thanh đáy hiển thị đèn tụ quang & Bài diện.\n */\nfunction DLC_PAGE_2(CORE, INFO, U) {\n  const baiDienTier = [[90, 'Vạn Cổ Độc Tôn'], [70, 'Bức Vương Lâm Thế'], [40, 'Tâm Điểm Toàn Trường'], [15, 'Có Chút Phong Phạm'], [0, 'Người Qua Đường']];\n  const doHotTier = [[90, 'Chư Thiên Tụ Tiêu'], [70, 'Cử Thế Xôn Xao'], [45, 'Mãn Thành Chú Mục'], [20, 'Phố Nhỏ Dừng Chân'], [0, 'Cẩm Y Dạ Hành']];\n  const RATE = ['×0.5', '×1', '×1.5', '×2', '×2.5'];\n  const eraOf = (part) => (part === 'Đấu 3' ? 'xing' : part === 'Thần Giới' ? 'shen' : 'gu');\n  const ERA_NAME = { gu: 'Quán trà truyền tụng', shen: 'Thần thức cộng hưởng', xing: 'Phát sóng toàn Liên Bang' };\n  const TONES = ['gold', 'pink', 'cyan', 'white', 'gold', 'lime', 'pink', 'cyan'];\n  const hash = (s) => { let x = 7; for (const ch of String(s)) x = (x * 31 + ch.codePointAt(0)) >>> 0; return x; };\n\n  function beams(h) {\n    return h('div', { class: 'dlc-jh-beams', 'aria-hidden': 'true' }, h('i', { class: 'dlc-jh-beam b1' }), h('i', { class: 'dlc-jh-beam b2' }), h('i', { class: 'dlc-jh-beam b3' }));\n  }\n  function sparks(h, n, seed) {\n    return h('div', { class: 'dlc-jh-sparks', 'aria-hidden': 'true' }, Array.from({ length: n }, (_, i) => {\n      const r = hash(seed + i);\n      return h('i', { style: { left: `${r % 100}%`, top: `${(r >> 7) % 100}%`, '--d': `${(r >> 3) % 40 / 10}s`, '--s': `${2 + (r % 3)}px` }, 'data-t': TONES[r % TONES.length] });\n    }));\n  }\n  /** Bình luận bay: khi bật đầy đủ chia 3 làn từ phải sang trái; mức khác xếp từng hàng bong bóng tĩnh */\n  function crowd(h, text, seed) {\n    const items = String(text || '').split(/[｜|]/u).map((s) => s.trim()).filter(Boolean);\n    if (!items.length) return null;\n    return h('div', { class: 'dlc-jh-crowd' },\n      h('div', { class: 'dlc-jh-crowd-k', text: 'Vây xem' }),\n      h('div', { class: 'dlc-jh-lanes' }, items.map((s, i) => {\n        const r = hash(seed + s), dur = 9 + (r % 6);\n        // Độ trễ âm: vừa xuất hiện là 3 làn đã có chữ chạy sẵn\n        return h('span', { class: 'dlc-jh-dm', 'data-t': TONES[(i + r) % TONES.length], style: { '--lane': i % 3, '--dur': `${dur}s`, '--dl': `-${(dur * i / items.length + (r % 10) / 10).toFixed(1)}s` }, text: s });\n      })));\n  }\n\n  // ───────── Chính văn: <spotlight> ─────────\n  function scene(p, kit) {\n    const { h } = kit;\n    const b = U.parseBlock(p.inner, ['crowd', '围观']);\n    const st = kit.env && kit.env.stat, era = eraOf(U.part(st));\n    const who = U.metaOf(b.meta, ['Nhân vật chính', '主角']), line = U.metaOf(b.meta, ['Lời thoại', '台词']).replace(/^[「“\"]|[」”\"]$/gu, '');\n    const titleText = U.metaOf(b.meta, ['Tiêu đề', '标题']);\n    const crowdList = [...(b.tags.crowd || []), ...(b.tags['围观'] || [])];\n    const seed = who + line;\n    return h('section', { class: 'dlc-jh dlc-jh-scene', 'data-era': era, 'data-writing': p.closed ? null : true, ...U.play(kit) },\n      beams(h), sparks(h, 18, seed), h('i', { class: 'dlc-jh-flash', 'aria-hidden': 'true' }),\n      era === 'shen' ? h('i', { class: 'dlc-jh-halo', 'aria-hidden': 'true' }) : null,\n      h('header', { class: 'dlc-jh-head' },\n        h('span', { class: 'dlc-jh-kick', text: 'Danh trường diện' }),\n        h('span', { class: 'dlc-jh-freeze', text: 'Định cách' }),\n        h('span', { class: 'dlc-jh-era', text: [ERA_NAME[era], U.date(st)].filter(Boolean).join(' · ') })),\n      who ? h('div', { class: 'dlc-jh-who', text: who }) : null,\n      line ? h('blockquote', { class: 'dlc-jh-line' }, h('span', { text: `「${line}」` })) : null,\n      b.body ? h('div', { class: 'dlc-jh-body' }, kit.sub(b.body)) : null,\n      crowd(h, crowdList.join('｜'), seed));\n  }\n\n  // ───────── Chính văn: <ending> ─────────\n  /** Hai kiểu kết cục: Nhục Nhã Đạo Tiêu, Tuẫn Đạo Định Cách (bài diện chung cuộc = 100). Kiểm chữ nhục nhã trước rồi chữ tuẫn đạo, không rõ thì xem Bài diện */\n  function martyrOf(why, body, c) {\n    const w = String(why || '');\n    return !/nhục nhã|bẽ mặt|lộ tẩy|cười nhạo|cười ồ|vỡ nát|xấu hổ|社死|穿帮|哄笑|嗤笑|道心寸断|羞愤/iu.test(w)\n      && (/tuẫn đạo|tử chiến|không lùi|không đổ|tuyệt xướng|tượng đài|殉道|死战不退|尸身不倒|立毙|绝唱/iu.test(w + String(body || '')) || (!!c && U.num(c['Bài diện'] ?? c.排面) >= 100));\n  }\n  function ending(p, kit) {\n    const { h } = kit;\n    const b = U.endingOf(p.inner);\n    const endCause = U.metaOf(b.meta, ['Nguyên nhân tử vong', '死因']);\n    const endKiller = U.metaOf(b.meta, ['Kẻ ra tay', '下手']);\n    const martyr = martyrOf(endCause, b.body, U.coreOf(kit.env && kit.env.stat));\n    return h('section', { class: 'dlc-jh dlc-jh-end', 'data-kind': martyr ? 'martyr' : 'shame', 'data-writing': p.closed ? null : true, ...U.play(kit) },\n      martyr ? h('i', { class: 'dlc-jh-topbeam', 'aria-hidden': 'true' }) : null,\n      sparks(h, martyr ? 26 : 10, endCause || 'end'),\n      h('div', { class: 'dlc-jh-end-k', text: martyr ? 'Tuẫn Đạo Định Cách' : 'Nhục Nhã Đạo Tiêu' }),\n      h('h3', { class: 'dlc-jh-end-t', text: martyr ? 'Thi Thân Bất Đảo' : 'Tan Trường' }),\n      martyr ? null : kit.sv('svg', { class: 'dlc-jh-tear', viewBox: '0 0 300 14', preserveAspectRatio: 'none', 'aria-hidden': 'true' },\n        kit.sv('path', { d: 'M0 7L18 4 31 10 47 2 60 11 78 5 92 12 109 3 124 9 141 1 155 12 172 4 188 10 203 2 219 11 236 5 251 12 268 3 284 9 300 6' })),\n      (endCause || endKiller) ? h('dl', { class: 'dlc-jh-end-m' },\n        endCause ? [h('dt', { text: 'Nguyên nhân' }), h('dd', { text: endCause })] : null,\n        endKiller ? [h('dt', { text: 'Kẻ ra tay' }), h('dd', { text: endKiller })] : null) : null,\n      h('div', { class: 'dlc-jh-body' }, kit.sub(b.body)),\n      martyr ? null : h('div', { class: 'dlc-jh-laugh', 'aria-hidden': 'true' }, ['Ha ha ha', 'Chỉ có thế thôi sao?', 'Tan đi tan đi', 'Cười chết chư vị tại trường', 'Thể diện vỡ vụn thật sạch sẽ'].map((s, i) => h('span', { style: { '--i': i }, text: s }))),\n      h('footer', { class: 'dlc-jh-end-f', text: martyr ? 'Ván này đã khép · Hóa thành tượng đài muôn đời' : 'Ván này đã khép · Trở thành trò cười thiên cổ' }));\n  }\n\n  // ───────── Thanh trạng thái ─────────\n  function crown(sv, n) {\n    const pts = Array.from({ length: 5 }, (_, i) => i);\n    return sv('svg', { class: 'dlc-jhp-crown', viewBox: '0 0 100 56', 'aria-hidden': 'true', 'data-n': n },\n      sv('path', { class: 'dlc-jhp-crown-b', d: 'M8 50h84v4H8ZM10 46 4 14l22 18L38 6l12 22L62 6l12 26 22-18-6 32Z' }),\n      pts.map((i) => sv('circle', { class: i < n + 1 ? 'on' : null, cx: [4, 38, 62, 96, 50][i], cy: [12, 5, 5, 12, 26][i], r: 3.6 })));\n  }\n  function page(st, kit) {\n    const { h, sv } = kit;\n    const c = U.coreOf(st) || {};\n    const baiDien = U.num(c['Bài diện'] ?? c.排面, 20), doHot = U.num(c['Độ hot'] ?? c.热度, 10);\n    const pt = U.tierOf(baiDienTier, baiDien), ht = U.tierOf(doHotTier, doHot);\n    const scenes = U.list(c['Lục danh trường diện'] || c.名场面录).slice().reverse(), shames = U.list(c['Chuyện bẽ mặt'] || c.社死把柄).slice().reverse();\n    const endObj = c['Kết cục'] || c.结局 || {};\n    const endC = endObj['Nguyên nhân tử vong'] || endObj.死因 || '', endK = endObj['Kẻ ra tay'] || endObj.下手 || '';\n    const bars = 14, lit = Math.round(doHot / 100 * bars);\n    return h('div', { class: 'dlc-jhp', 'data-m': kit.motion || 'full', 'data-era': eraOf(U.part(st)), 'data-pt': pt.i, 'data-ht': ht.i },\n      U.ended(c) ? h('div', { class: 'dlc-jhp-end', 'data-kind': martyrOf(endC, '', c) ? 'martyr' : 'shame' }, h('b', { text: martyrOf(endC, '', c) ? 'Tuẫn Đạo Định Cách' : 'Nhục Nhã Đạo Tiêu' }), h('span', { text: `${endC}${endK ? ' · ' + endK : ''}` })) : null,\n      beams(h),\n      h('header', { class: 'dlc-jhp-top' },\n        crown(sv, pt.i),\n        h('div', { class: 'dlc-jhp-k', text: 'Cốt lõi tự sự · Toàn Viên Gia Hào' }),\n        h('div', { class: 'dlc-jhp-name' }, h('span', { text: c['Danh hiệu giang hồ'] || c.江湖名号 || 'Vô danh tiểu tốt' })),\n        h('div', { class: 'dlc-jhp-tier', text: pt.name })),\n      h('section', { class: 'dlc-jhp-meters' },\n        h('div', { class: 'dlc-jhp-pillar', style: { '--v': (U.clamp(baiDien, 0, 100) / 100).toFixed(3) } },\n          h('div', { class: 'dlc-jhp-pillar-col' }, h('i', { class: 'dlc-jhp-pillar-fill' }), [15, 40, 70, 90].map((x) => h('i', { class: 'dlc-jhp-tick', style: { bottom: `${x}%` } }))),\n          h('div', { class: 'dlc-jhp-pillar-v' }, h('b', { text: String(baiDien) }), h('span', { text: 'Bài diện' }))),\n        h('div', { class: 'dlc-jhp-vu' },\n          h('div', { class: 'dlc-jhp-vu-h' }, h('span', { text: 'Độ hot' }), h('b', { text: String(doHot) }), h('em', { text: `${ht.name} ${RATE[ht.i]}` })),\n          h('div', { class: 'dlc-jhp-vu-bars' }, Array.from({ length: bars }, (_, i) => h('i', { 'data-on': i < lit ? true : null, style: { '--i': i, '--h': `${30 + ((i * 37) % 70)}%` } }))),\n          h('p', { class: 'dlc-jhp-note', text: ht.i === 0 ? 'Xung quanh vắng lặng: Bài diện biến động rất nhỏ, chưa thể ra danh trường diện.' : `Ở đây ra vẻ thành công sẽ tính Bài diện theo ${RATE[ht.i]}; ngã ngựa cũng vậy.` }))),\n      h('section', { class: 'dlc-jhp-sec' },\n        h('h5', null, 'Lục danh trường diện', h('span', { text: `${scenes.length}/10` })),\n        scenes.length ? h('div', { class: 'dlc-jhp-wall' }, scenes.map((x, i) => h('article', { class: 'dlc-jhp-poster', 'data-t': TONES[i % 3] },\n          h('b', { text: x['Tiêu đề'] || x.标题 || 'Không tiêu đề' }),\n          (x['Lời thoại'] || x.台词) ? h('q', { text: String(x['Lời thoại'] || x.台词).replace(/^[「“\"]|[」”\"]$/gu, '') }) : null,\n          h('small', { text: [x['Nhân vật chính'] || x.主角, (x['Ngày tháng'] || x.日期) && String(x['Ngày tháng'] || x.日期).replace(/\\s*Đấu La lịch$/u, '').replace(/^斗罗历/u, '')].filter(Boolean).join(' · ') }),\n          (x['Chiến quả'] || x.战果) ? h('p', { text: x['Chiến quả'] || x.战果 }) : null)))\n          : h('p', { class: 'dlc-jhp-none', text: 'Vẫn chưa có khoảnh khắc nào được định cách lưu danh.' })),\n      h('section', { class: 'dlc-jhp-sec dlc-jhp-shame', 'data-warn': shames.length >= 3 ? true : null },\n        h('h5', null, 'Chuyện bẽ mặt', h('span', { text: `${shames.length}/6` }), shames.length >= 3 ? h('em', { text: 'Đạo tâm đã rạn nứt' }) : null),\n        shames.length ? h('ul', null, shames.map((x) => h('li', null,\n          h('b', { text: x['Sự kiện'] || x.事件 || '' }), h('span', { text: (x['Kẻ vả mặt'] || x.打脸者) ? `Kẻ vả mặt · ${x['Kẻ vả mặt'] || x.打脸者}` : '' }), (x['Tổn thất'] || x.折损) ? h('small', { text: x['Tổn thất'] || x.折损 }) : null)))\n          : h('p', { class: 'dlc-jhp-none', text: 'Hiện tại vẫn chưa ai nắm được thóp của ngươi.' })));\n  }\n  function dock(st, kit) {\n    const c = U.coreOf(st) || {};\n    const baiDien = U.num(c['Bài diện'] ?? c.排面, 20);\n    return kit.h('span', { class: 'dlc-jhd', 'data-m': kit.motion || 'full', 'data-pt': U.tierOf(baiDienTier, baiDien).i, title: `Toàn Viên Gia Hào · ${c['Danh hiệu giang hồ'] || c.江湖名号 || 'Vô danh tiểu tốt'} · Bài diện ${baiDien} · Độ hot ${U.num(c['Độ hot'] ?? c.热度, 10)}` },\n      kit.sv('svg', { viewBox: '0 0 24 24', 'aria-hidden': 'true' }, kit.sv('path', { d: 'M9 2h6l-1 5h-4ZM10 8h4l6 14H4Z' })), kit.h('b', { text: String(baiDien) }));\n  }\n\n  const css = `\n.dlc-jh,.dlc-jhp,.dlc-jhd{--jh-ink:#0E0817;--jh-p1:#170D24;--jh-p2:#22113A;--jh-gold:#FFCF3F;--jh-gold2:#FFE9A3;--jh-pink:#FF4FB0;--jh-cyan:#3FE0FF;--jh-lime:#B6F45A;--jh-white:#FFF8EC;--jh-txt:#F2EAF8;--jh-txt2:#B9A6CB}\n.dlc-jh{position:relative;isolation:isolate;overflow:hidden;margin:1.2em 0;color:var(--jh-txt);font-family:var(--dlp-sans,sans-serif);--dlp-on:var(--jh-txt);--dlp-on2:var(--jh-txt2);--dlp-on-line:rgba(255,207,63,.3)}\n.dlc-jh-scene{container-type:inline-size;padding:14px 16px 0;border-top:3px solid var(--jh-gold);border-bottom:3px solid var(--jh-pink);\n  background:radial-gradient(70% 90% at 50% 0,rgba(255,207,63,.20),transparent 65%),radial-gradient(60% 80% at 0 100%,rgba(255,79,176,.20),transparent 60%),radial-gradient(60% 80% at 100% 100%,rgba(63,224,255,.16),transparent 60%),linear-gradient(180deg,var(--jh-p2),var(--jh-ink))}\n.dlc-jh-scene[data-era=gu]{background:repeating-linear-gradient(90deg,rgba(255,207,63,.045) 0 1px,transparent 1px 9px),radial-gradient(70% 90% at 50% 0,rgba(255,207,63,.26),transparent 65%),radial-gradient(60% 80% at 0 100%,rgba(255,79,176,.16),transparent 60%),linear-gradient(180deg,#2A1A10,#140B16 70%)}\n.dlc-jh-scene[data-era=gu]::before,.dlc-jh-scene[data-era=gu]::after{content:'';position:absolute;top:8px;bottom:8px;width:10px;z-index:0;border:1px solid rgba(255,207,63,.5);border-width:0 1px;background:repeating-linear-gradient(180deg,rgba(255,207,63,.5) 0 2px,transparent 2px 8px) center/2px 100% no-repeat}\n.dlc-jh-scene[data-era=gu]::before{left:6px}.dlc-jh-scene[data-era=gu]::after{right:6px}\n.dlc-jh-scene[data-era=xing]{background:repeating-linear-gradient(0deg,rgba(63,224,255,.06) 0 1px,transparent 1px 4px),linear-gradient(90deg,rgba(63,224,255,.08) 1px,transparent 1px) 0 0/28px 100%,radial-gradient(70% 90% at 50% 0,rgba(63,224,255,.22),transparent 65%),radial-gradient(60% 80% at 100% 100%,rgba(255,79,176,.2),transparent 60%),linear-gradient(180deg,#0A1630,#0A0716)}\n.dlc-jh-halo{position:absolute;left:50%;top:44px;width:260px;height:260px;margin-left:-130px;z-index:-1;pointer-events:none;border-radius:50%;opacity:.55;\n  background:repeating-radial-gradient(circle,transparent 0 22px,rgba(255,233,163,.35) 22px 23px,transparent 23px 34px),conic-gradient(from 0deg,transparent 0 10deg,rgba(255,207,63,.25) 10deg 12deg,transparent 12deg 30deg);mask:radial-gradient(circle,#000 30%,transparent 70%)}\n.dlc-jh-beams{position:absolute;inset:0;z-index:-1;pointer-events:none;overflow:hidden}\n.dlc-jh-beam{position:absolute;top:-30%;width:42%;height:170%;transform-origin:50% 0;mix-blend-mode:screen;opacity:.5;filter:blur(2px);clip-path:polygon(44% 0,56% 0,100% 100%,0 100%)}\n.dlc-jh-beam.b1{left:-8%;background:linear-gradient(180deg,rgba(255,207,63,.75),transparent 80%);transform:rotate(-18deg)}\n.dlc-jh-beam.b2{left:29%;background:linear-gradient(180deg,rgba(255,79,176,.6),transparent 80%);transform:rotate(4deg)}\n.dlc-jh-beam.b3{right:-8%;background:linear-gradient(180deg,rgba(63,224,255,.6),transparent 80%);transform:rotate(18deg)}\n.dlc-jh-sparks{position:absolute;inset:0;z-index:-1;pointer-events:none}\n.dlc-jh-sparks i{position:absolute;width:var(--s);height:var(--s);background:var(--jh-gold);transform:rotate(45deg);opacity:.75}\n.dlc-jh-sparks i[data-t=pink]{background:var(--jh-pink)}.dlc-jh-sparks i[data-t=cyan]{background:var(--jh-cyan)}.dlc-jh-sparks i[data-t=white]{background:var(--jh-white)}.dlc-jh-sparks i[data-t=lime]{background:var(--jh-lime)}\n.dlc-jh-flash{position:absolute;inset:0;z-index:5;pointer-events:none;background:#fff;opacity:0}\n.dlc-jh-head{position:relative;display:flex;align-items:center;flex-wrap:wrap;gap:6px 10px;margin-bottom:6px}\n.dlc-jh-kick{font-size:12px;font-weight:900;letter-spacing:.5em;padding:3px 4px 3px 10px;color:var(--jh-ink);background:linear-gradient(90deg,var(--jh-gold),var(--jh-gold2))}\n.dlc-jh-freeze{font-size:11px;font-weight:700;letter-spacing:.3em;padding:2px 3px 2px 7px;color:var(--jh-pink);border:1px solid var(--jh-pink);transform:rotate(-4deg)}\n.dlc-jh-era{margin-left:auto;font-size:11px;letter-spacing:.12em;color:var(--jh-cyan)}\n.dlc-jh-who{position:relative;font-family:var(--dlp-serif,serif);font-size:15px;font-weight:700;letter-spacing:.5em;color:var(--jh-gold2)}\n.dlc-jh-who::before{content:'';display:inline-block;width:22px;height:2px;margin:0 8px 4px 0;vertical-align:middle;background:linear-gradient(90deg,var(--jh-pink),var(--jh-gold))}\n.dlc-jh-line{position:relative;margin:6px 0 10px;padding:0;font-family:var(--dlp-serif,serif);font-weight:900;font-size:clamp(19px,5.4cqw,30px);line-height:1.28;letter-spacing:.04em}\n.dlc-jh-line span{background:linear-gradient(100deg,var(--jh-gold2) 0%,var(--jh-gold) 30%,#FFFFFF 45%,var(--jh-pink) 62%,var(--jh-cyan) 100%) 0 0/220% 100%;-webkit-background-clip:text;background-clip:text;color:transparent;\n  filter:drop-shadow(0 2px 0 rgba(14,8,23,.9)) drop-shadow(0 0 14px rgba(255,207,63,.35))}\n.dlc-jh-body{position:relative;padding:8px 12px;margin:0 -4px 10px;background:rgba(14,8,23,.55);border-left:2px solid var(--jh-gold)}\n.dlc-jh-body>:first-child{margin-top:0}.dlc-jh-body>:last-child{margin-bottom:0}\n.dlc-jh-crowd{position:relative;display:grid;grid-template-columns:auto minmax(0,1fr);margin:0 -16px;border-top:1px solid rgba(255,255,255,.1);background:rgba(8,4,14,.6)}\n.dlc-jh-crowd-k{writing-mode:vertical-rl;padding:6px 4px;font-size:10px;letter-spacing:.3em;color:var(--jh-ink);background:var(--jh-cyan);font-weight:900}\n.dlc-jh-lanes{display:flex;flex-wrap:wrap;gap:5px 8px;padding:8px 10px;min-width:0}\n.dlc-jh-dm{font-size:13px;font-weight:700;line-height:1.3;color:var(--jh-gold2);text-shadow:0 1px 0 #000,0 0 6px rgba(0,0,0,.8);white-space:nowrap}\n.dlc-jh-dm[data-t=pink]{color:#FF8BCB}.dlc-jh-dm[data-t=cyan]{color:#8BEEFF}.dlc-jh-dm[data-t=white]{color:var(--jh-white)}.dlc-jh-dm[data-t=lime]{color:var(--jh-lime)}\n.dlc-jh-scene[data-writing] .dlc-jh-freeze{opacity:.4}\n/* Kết cục */\n.dlc-jh-end{padding:20px 18px 14px;text-align:center;border:1px solid rgba(255,207,63,.4);background:radial-gradient(60% 90% at 50% 0,rgba(255,207,63,.22),transparent 70%),linear-gradient(180deg,#1C1226,var(--jh-ink))}\n.dlc-jh-end[data-kind=shame]{filter:saturate(.75);border-color:rgba(255,79,176,.45);background:repeating-linear-gradient(-12deg,rgba(255,255,255,.025) 0 2px,transparent 2px 9px),linear-gradient(180deg,#1A1420,#0B0810)}\n.dlc-jh-topbeam{position:absolute;left:50%;top:-10%;width:60%;height:120%;margin-left:-30%;z-index:-1;background:linear-gradient(180deg,rgba(255,233,163,.55),transparent 75%);clip-path:polygon(40% 0,60% 0,100% 100%,0 100%);mix-blend-mode:screen}\n.dlc-jh-tear{display:block;width:min(72%,420px);height:14px;margin:-6px auto 12px;overflow:visible;fill:none;stroke:var(--jh-pink);stroke-width:2;vector-effect:non-scaling-stroke;filter:drop-shadow(0 0 4px rgba(255,79,176,.7))}\n.dlc-jh-end-k{font-size:11px;font-weight:900;letter-spacing:.6em;color:var(--jh-pink)}\n.dlc-jh-end[data-kind=martyr] .dlc-jh-end-k{color:var(--jh-gold)}\n.dlc-jh-end-t{margin:4px 0 12px;font-family:var(--dlp-serif,serif);font-size:32px;line-height:1.1;font-weight:900;letter-spacing:.5em;color:var(--jh-gold2);text-shadow:0 0 22px rgba(255,207,63,.45)}\n.dlc-jh-end[data-kind=shame] .dlc-jh-end-t{color:#CFC6D8;text-shadow:3px 0 0 rgba(255,79,176,.5),-3px 0 0 rgba(63,224,255,.4)}\n.dlc-jh-end-m{display:grid;grid-template-columns:auto 1fr;gap:4px 12px;max-width:560px;margin:0 auto 12px;text-align:left;font-size:13.5px}\n.dlc-jh-end-m dt{letter-spacing:.3em;color:var(--jh-gold)}.dlc-jh-end-m dd{margin:0}\n.dlc-jh-end .dlc-jh-body{text-align:left;border-left-color:var(--jh-pink)}\n.dlc-jh-laugh{display:flex;flex-wrap:wrap;justify-content:center;gap:6px 12px;margin:0 0 10px;font-size:13px;font-weight:800;color:#FF8BCB}\n.dlc-jh-end-f{font-size:11.5px;letter-spacing:.2em;color:var(--jh-txt2)}\n/* Hiệu ứng động */\n[data-dlp-motion=full] .dlc-jh-beam{animation:dlcJhSway 6.5s ease-in-out infinite alternate}\n[data-dlp-motion=full] .dlc-jh-beam.b2{animation-duration:8s;animation-direction:alternate-reverse}\n[data-dlp-motion=full] .dlc-jh-beam.b3{animation-duration:7.2s}\n[data-dlp-motion=full] .dlc-jh-sparks i{animation:dlcJhTwinkle 2.6s ease-in-out var(--d) infinite}\n[data-dlp-motion=full] .dlc-jh-line span{animation:dlcJhShine 4.5s linear infinite}\n[data-dlp-motion=full] .dlc-jh-halo{animation:dlcJhSpin 30s linear infinite}\n[data-dlp-motion=full] .dlc-jh-scene[data-era=xing] .dlc-jh-line{animation:dlcJhGlitch 5s steps(1) infinite}\n[data-dlp-motion=full] .dlc-jh-lanes{position:relative;display:block;height:calc(3 * 22px + 14px);overflow:hidden;padding:0}\n[data-dlp-motion=full] .dlc-jh-dm{position:absolute;left:100%;top:calc(7px + var(--lane) * 22px);animation:dlcJhFly var(--dur) linear var(--dl) infinite;will-change:transform}\n[data-dlp-motion=full] .dlc-jh[data-play] .dlc-jh-flash{animation:dlcJhFlash .9s ease-out both;animation-delay:var(--dlc-t,0s)}\n[data-dlp-motion=full] .dlc-jh-scene[data-play]{animation:dlcJhPop 1.1s cubic-bezier(.2,.8,.2,1) both;animation-delay:var(--dlc-t,0s)}\n[data-dlp-motion=full] .dlc-jh-scene[data-play] .dlc-jh-freeze{animation:dlcJhStamp .5s cubic-bezier(.2,.9,.3,1.5) both;animation-delay:calc(var(--dlc-t,0s) + .55s)}\n[data-dlp-motion=full] .dlc-jh-scene[data-play] .dlc-jh-line{animation:dlcJhZoom .8s cubic-bezier(.2,.8,.2,1.2) both;animation-delay:calc(var(--dlc-t,0s) + .3s)}\n[data-dlp-motion=full] .dlc-jh-end[data-play] .dlc-jh-end-t{animation:dlcJhZoom .9s cubic-bezier(.2,.8,.2,1.2) both;animation-delay:calc(var(--dlc-t,0s) + .2s)}\n[data-dlp-motion=full] .dlc-jh-end[data-play] .dlc-jh-tear path{stroke-dasharray:700;animation:dlcJhTear .9s cubic-bezier(.7,0,.3,1) both;animation-delay:calc(var(--dlc-t,0s) + .6s)}\n[data-dlp-motion=full] .dlc-jh-end[data-kind=shame] .dlc-jh-laugh span{animation:dlcJhJitter .5s steps(2) calc(var(--i) * .13s) infinite}\n[data-dlp-motion=full] .dlc-jh-end[data-kind=martyr] .dlc-jh-topbeam{animation:dlcJhBreath 3.6s ease-in-out infinite}\n@keyframes dlcJhSway{from{rotate:-9deg}to{rotate:9deg}}\n@keyframes dlcJhTwinkle{0%,100%{opacity:.15;transform:rotate(45deg) scale(.6)}50%{opacity:1;transform:rotate(45deg) scale(1.3)}}\n@keyframes dlcJhShine{to{background-position:-220% 0}}\n@keyframes dlcJhSpin{to{transform:rotate(360deg)}}\n@keyframes dlcJhGlitch{0%,100%{transform:none;text-shadow:none}92%{transform:translateX(2px);filter:drop-shadow(-3px 0 0 rgba(63,224,255,.8)) drop-shadow(3px 0 0 rgba(255,79,176,.8))}94%{transform:translateX(-1px)}}\n@keyframes dlcJhFly{from{transform:translateX(0)}to{transform:translateX(calc(-100cqw - 100% - 40px))}}\n@keyframes dlcJhFlash{0%{opacity:.95}100%{opacity:0}}\n@keyframes dlcJhPop{0%{filter:grayscale(1) contrast(1.4)}35%{filter:grayscale(1) contrast(1.4)}100%{filter:none}}\n@keyframes dlcJhStamp{from{transform:rotate(-4deg) scale(2.2);opacity:0}to{transform:rotate(-4deg);opacity:1}}\n@keyframes dlcJhZoom{from{transform:scale(.6);opacity:0;letter-spacing:.3em}to{transform:none;opacity:1}}\n@keyframes dlcJhJitter{0%{transform:translate(0,0) rotate(-2deg)}100%{transform:translate(1px,-2px) rotate(2deg)}}\n@keyframes dlcJhTear{from{stroke-dashoffset:700}to{stroke-dashoffset:0}}\n@keyframes dlcJhBreath{0%,100%{opacity:.75}50%{opacity:1}}\n/* Trang thanh trạng thái */\n.dlc-jhp{position:relative;isolation:isolate;overflow:hidden;padding:14px 14px 16px;color:var(--jh-txt);font-family:\"Noto Sans SC\",\"PingFang SC\",\"Microsoft YaHei\",sans-serif;border-top:3px solid var(--jh-gold);border-bottom:3px solid var(--jh-pink);\n  background:radial-gradient(80% 60% at 50% 0,rgba(255,207,63,.18),transparent 70%),linear-gradient(180deg,var(--jh-p2),var(--jh-ink) 75%)}\n.dlc-jhp .dlc-jh-beam{opacity:.32}\n.dlc-jhp-end{display:flex;flex-wrap:wrap;gap:4px 12px;align-items:baseline;margin:-14px -14px 12px;padding:8px 14px;color:var(--jh-ink);background:repeating-linear-gradient(-45deg,rgba(0,0,0,.12) 0 8px,transparent 8px 16px),var(--jh-pink)}\n.dlc-jhp-end[data-kind=martyr]{background:repeating-linear-gradient(-45deg,rgba(0,0,0,.1) 0 8px,transparent 8px 16px),linear-gradient(90deg,var(--jh-gold),var(--jh-gold2))}\n.dlc-jhp-end b{font-size:15px;letter-spacing:.4em}.dlc-jhp-end span{font-size:12px}\n.dlc-jhp-top{text-align:center;padding:4px 0 10px}\n.dlc-jhp-crown{width:74px;height:42px;display:block;margin:0 auto 2px}\n.dlc-jhp-crown-b{fill:none;stroke:var(--jh-gold);stroke-width:2.2;stroke-linejoin:miter}\n.dlc-jhp-crown circle{fill:rgba(255,255,255,.12)}\n.dlc-jhp-crown circle.on{fill:var(--jh-gold)}\n.dlc-jhp-crown circle.on:nth-of-type(2){fill:var(--jh-pink)}.dlc-jhp-crown circle.on:nth-of-type(3){fill:var(--jh-cyan)}\n.dlc-jhp-k{font-size:10.5px;letter-spacing:.32em;color:var(--jh-txt2)}\n.dlc-jhp-name{margin:6px auto 4px;display:inline-block;padding:4px 18px;border:2px solid var(--jh-gold);outline:1px solid rgba(255,207,63,.4);outline-offset:3px;background:linear-gradient(180deg,rgba(255,207,63,.16),rgba(255,207,63,.04))}\n.dlc-jhp-name span{font-family:\"Noto Serif SC\",\"Songti SC\",serif;font-size:24px;font-weight:900;letter-spacing:.2em;background:linear-gradient(100deg,var(--jh-gold2),var(--jh-gold) 35%,#fff 48%,var(--jh-gold) 60%,var(--jh-gold2)) 0 0/220% 100%;-webkit-background-clip:text;background-clip:text;color:transparent}\n.dlc-jhp-tier{font-size:12px;font-weight:800;letter-spacing:.5em;color:var(--jh-pink)}\n.dlc-jhp[data-pt=\"0\"] .dlc-jhp-name{border-color:#6F6680;outline-color:rgba(111,102,128,.4)}\n.dlc-jhp[data-pt=\"0\"] .dlc-jhp-name span{background:none;color:#A79CB6}\n.dlc-jhp-meters{display:grid;grid-template-columns:86px minmax(0,1fr);gap:14px;align-items:stretch;margin:6px 0 4px}\n.dlc-jhp-pillar{display:grid;grid-template-rows:1fr auto;gap:4px;justify-items:center}\n.dlc-jhp-pillar-col{position:relative;width:34px;height:132px;background:rgba(255,255,255,.05);border:1px solid rgba(255,207,63,.35)}\n.dlc-jhp-pillar-fill{position:absolute;left:0;right:0;bottom:0;height:calc(var(--v) * 100%);background:linear-gradient(0deg,var(--jh-pink),var(--jh-gold) 70%,var(--jh-white));box-shadow:0 0 16px rgba(255,207,63,.55)}\n.dlc-jhp-pillar-fill::before{content:'';position:absolute;left:50%;bottom:100%;width:140%;height:60px;margin-left:-70%;background:linear-gradient(0deg,rgba(255,233,163,.45),transparent);clip-path:polygon(35% 100%,65% 100%,100% 0,0 0)}\n.dlc-jhp-tick{position:absolute;left:-5px;right:-5px;height:1px;background:rgba(255,255,255,.35)}\n.dlc-jhp-pillar-v b{display:block;font-family:\"Cascadia Mono\",Consolas,monospace;font-size:24px;line-height:1;color:var(--jh-gold2);text-align:center}\n.dlc-jhp-pillar-v span{font-size:11px;letter-spacing:.3em;color:var(--jh-txt2)}\n.dlc-jhp-vu{display:flex;flex-direction:column;gap:6px;justify-content:center}\n.dlc-jhp-vu-h{display:flex;align-items:baseline;gap:8px}\n.dlc-jhp-vu-h span{font-size:13px;letter-spacing:.3em;color:var(--jh-cyan)}\n.dlc-jhp-vu-h b{font-family:\"Cascadia Mono\",Consolas,monospace;font-size:22px;color:#fff}\n.dlc-jhp-vu-h em{font-style:normal;font-size:12px;font-weight:700;letter-spacing:.1em;color:var(--jh-gold)}\n.dlc-jhp-vu-bars{display:flex;align-items:flex-end;gap:3px;height:56px}\n.dlc-jhp-vu-bars i{flex:1;height:var(--h);background:rgba(255,255,255,.08)}\n.dlc-jhp-vu-bars i[data-on]{background:linear-gradient(0deg,var(--jh-cyan),var(--jh-gold) 60%,var(--jh-pink))}\n.dlc-jhp-note{margin:0;font-size:11.5px;color:var(--jh-txt2)}\n.dlc-jhp-sec{margin-top:14px}\n.dlc-jhp-sec h5{display:flex;align-items:baseline;gap:8px;margin:0 0 8px;font-size:14px;font-weight:900;letter-spacing:.3em;color:var(--jh-gold2)}\n.dlc-jhp-sec h5::before{content:'';width:10px;height:10px;transform:rotate(45deg);background:var(--jh-pink);align-self:center}\n.dlc-jhp-sec h5 span{font-family:\"Cascadia Mono\",Consolas,monospace;font-size:11px;letter-spacing:0;color:var(--jh-txt2);font-weight:400}\n.dlc-jhp-sec h5 em{font-style:normal;font-size:11px;letter-spacing:.1em;color:var(--jh-ink);background:var(--jh-pink);padding:0 6px}\n.dlc-jhp-none{margin:0;font-size:12.5px;color:var(--jh-txt2)}\n.dlc-jhp-wall{display:grid;grid-template-columns:repeat(auto-fill,minmax(170px,1fr));gap:8px}\n.dlc-jhp-poster{position:relative;padding:9px 10px 9px 12px;background:linear-gradient(160deg,rgba(255,207,63,.16),rgba(14,8,23,.7) 60%);border-left:3px solid var(--jh-gold)}\n.dlc-jhp-poster[data-t=pink]{background:linear-gradient(160deg,rgba(255,79,176,.18),rgba(14,8,23,.7) 60%);border-left-color:var(--jh-pink)}\n.dlc-jhp-poster[data-t=cyan]{background:linear-gradient(160deg,rgba(63,224,255,.16),rgba(14,8,23,.7) 60%);border-left-color:var(--jh-cyan)}\n.dlc-jhp-poster b{display:block;font-family:\"Noto Serif SC\",serif;font-size:14px;font-weight:900;letter-spacing:.06em;color:#fff}\n.dlc-jhp-poster q{display:block;margin:4px 0;font-family:\"Noto Serif SC\",serif;font-size:13px;color:var(--jh-gold2)}\n.dlc-jhp-poster q::before{content:'「'}.dlc-jhp-poster q::after{content:'」'}\n.dlc-jhp-poster small{display:block;font-size:11px;color:var(--jh-txt2)}\n.dlc-jhp-poster p{margin:4px 0 0;font-size:12px;color:var(--jh-txt)}\n.dlc-jhp-shame ul{list-style:none;margin:0;padding:0;display:grid;gap:6px}\n.dlc-jhp-shame li{position:relative;padding:7px 10px;background:repeating-linear-gradient(-8deg,rgba(255,255,255,.03) 0 2px,transparent 2px 7px),#1A1622;border:1px dashed rgba(207,198,216,.3)}\n.dlc-jhp-shame li::after{content:'';position:absolute;right:10px;top:6px;width:42px;height:22px;background:linear-gradient(115deg,transparent 46%,rgba(255,79,176,.7) 46% 50%,transparent 50%),linear-gradient(60deg,transparent 47%,rgba(255,79,176,.5) 47% 50%,transparent 50%)}\n.dlc-jhp-shame b{display:block;font-size:13px;color:#E2D9EA}\n.dlc-jhp-shame span{font-size:11.5px;color:#FF8BCB}\n.dlc-jhp-shame small{display:block;font-size:11px;color:var(--jh-txt2)}\n.dlc-jhp-shame[data-warn] li{border-color:rgba(255,79,176,.5)}\n.dlc-jhp[data-m=full] .dlc-jh-beam{animation:dlcJhSway 6.5s ease-in-out infinite alternate}\n.dlc-jhp[data-m=full] .dlc-jh-beam.b2{animation-duration:8s;animation-direction:alternate-reverse}\n.dlc-jhp[data-m=full] .dlc-jhp-name span{animation:dlcJhShine 5s linear infinite}\n.dlc-jhp[data-m=full] .dlc-jhp-vu-bars i[data-on]{animation:dlcJhVu .9s ease-in-out calc(var(--i) * -.13s) infinite alternate}\n.dlc-jhp[data-m=full][data-ht=\"0\"] .dlc-jhp-vu-bars i[data-on]{animation:none}\n.dlc-jhp[data-m=full] .dlc-jhp-pillar-fill::before{animation:dlcJhBreath 2.8s ease-in-out infinite}\n@keyframes dlcJhVu{from{transform:scaleY(1);transform-origin:bottom}to{transform:scaleY(.55);transform-origin:bottom}}\n@media (max-width:480px){.dlc-jhp-meters{grid-template-columns:70px minmax(0,1fr)}.dlc-jhp-name span{font-size:20px}.dlc-jh-end-t{font-size:26px;letter-spacing:.35em}}\n/* Thanh đáy */\n.dlc-jhd{display:inline-flex;align-items:center;gap:3px;height:22px;padding:0 7px 0 4px;color:var(--jh-ink);background:linear-gradient(90deg,var(--jh-gold),var(--jh-gold2));font:800 11px/1 \"Cascadia Mono\",Consolas,monospace}\n.dlc-jhd svg{width:14px;height:14px;fill:var(--jh-ink)}\n.dlc-jhd[data-pt=\"0\"]{background:#5F566E;color:#EDE6F3}.dlc-jhd[data-pt=\"0\"] svg{fill:#EDE6F3}\n.dlc-jhd[data-pt=\"4\"]{background:linear-gradient(90deg,var(--jh-gold),var(--jh-pink),var(--jh-cyan))}\n.dlc-jhd[data-m=full][data-pt=\"4\"]{background-size:200% 100%;animation:dlcJhShine 3s linear infinite}\n@media (prefers-reduced-motion:reduce){.dlc-jh *,.dlc-jh,.dlc-jhp *,.dlc-jhd{animation:none !important}}\n`;\n\n  return {\n    css,\n    tiers: { \"Bài diện\": baiDienTier, \"Độ hot\": doHotTier },\n    blocks: { spotlight: { render: scene }, \"名场面\": { render: scene }, ending: { render: ending }, \"kết_cục\": { render: ending }, \"结局\": { render: ending } },\n    bar: { tab: CORE, when: U.mine, page, dock, iconPath: 'M9 2h6l-1 5h-4ZM10 8h4l6 14H4Z' },\n  };\n}\n\nreturn DLC_PAGE_2(CORE, INFO, DLC_SHARED(CORE, INFO));";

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
