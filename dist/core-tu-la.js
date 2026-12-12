// DL-VN-REMOTE core-tu-la.js 2.2.18
// Đấu La Cốt Lõi · Y Quan Tu La

import { registerMvuSchema } from "https://testingcf.jsdelivr.net/gh/StageDog/tavern_resource/dist/util/mvu_zod.js";

const CORE = "Y Quan Tu La";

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
  const nhomNgoTier = [[90, 'Thập Diện Mai Đao'], [70, 'Cừu Béo Chờ Thịt'], [45, 'Ám Lưu Thèm Thuồng'], [20, 'Hơi Có Mưu Đồ'], [0, 'Vô Lợi Khả Đồ']];
  const thamTramTier = [[90, 'Chấp Cờ Tu La'], [70, 'Tiếu Lý Tàng Đao'], [45, 'Minh Triết Bảo Thân'], [20, 'Sơ Khuy Lương Bạc'], [0, 'Xích Tử Ngây Thơ']];
  const theDaoList = ['Tông môn hắc mạc', 'Học phủ lũng đoạn', 'Thần quyền mục trường', 'Quả đầu cắt hẹ'];
  const thaiDoList = ['Nuôi béo chờ thời', 'Hợp tác cùng có lợi', 'Âm thầm giăng bẫy', 'Sắp trở mặt', 'Đã xé rách mặt'];
  const giaiDoanList = ['Đang bố cục', 'Đang thu lưới', 'Đã phá cục', 'Đã đắc thủ'];

  const theDaoMap = Object.freeze({
    "Đấu 1": 'Tông môn hắc mạc',
    "Đấu 2": 'Học phủ lũng đoạn',
    "Thần Giới": 'Thần quyền mục trường',
    "Đấu 3": 'Quả đầu cắt hẹ',
  });

  const hoacVuHao = new Set(['Hoắc Vũ Hạo', 'Đới Vũ Hạo']);
  const duongVuDong = new Set(['Đường Vũ Đồng', 'Vương Đông', 'Vương Đông Nhi']);
  const giaoHoangTru = new Set(['Bỉ Bỉ Đông', 'Thiên Nhận Tuyết', 'Tuyết Thanh Hà']);
  const coNguyetNa = new Set(['Cổ Nguyệt Na', 'Cổ Nguyệt', 'Na Nhi']);

  const MAX_COVET = 40;
  const MAX_DEPTH = 35;
  const quyDoi = (v) => Math.max(Math.round(v * 0.6), 15);

  function worldStateOf(t) {
    return theDaoMap[corePart(t)] || 'Tông môn hắc mạc';
  }

  function openingOf(hero, t) {
    const who = coreWho(hero);
    const part = corePart(t);
    if (who === 'Tiểu Vũ') return part === 'Đấu 1' || !part ? { "Nhòm ngó": 65, "Thâm trầm": 55 } : { "Nhòm ngó": 55, "Thâm trầm": 70 };
    if (who === 'Đường Tam') return part === 'Đấu 1' || !part ? { "Nhòm ngó": 25, "Thâm trầm": 75 } : { "Nhòm ngó": 50, "Thâm trầm": 90 };
    if (giaoHoangTru.has(who)) return { "Nhòm ngó": 50, "Thâm trầm": 70 };
    if (hoacVuHao.has(who)) return part === 'Đấu 2' || !part ? { "Nhòm ngó": 60, "Thâm trầm": 45 } : { "Nhòm ngó": 55, "Thâm trầm": 75 };
    if (duongVuDong.has(who)) return { "Nhòm ngó": 55, "Thâm trầm": 60 };
    if (who === 'Đường Vũ Lân') return part === 'Đấu 3' || !part ? { "Nhòm ngó": 68, "Thâm trầm": 48 } : { "Nhòm ngó": 72, "Thâm trầm": 65 };
    if (coNguyetNa.has(who)) return { "Nhòm ngó": 72, "Thâm trầm": 72 };
    return null;
  }

  return {
    schema(z) {
      const k = coreKit(z);
      return k.block('Y Quan Tu La', {
        "Trạng thái thế đạo": k.pick(theDaoList, 'Tông môn hắc mạc'),
        "Nhòm ngó": k.int(15), "Bậc nhòm ngó": k.derived(),
        "Thâm trầm": k.int(30), "Bậc thâm trầm": k.derived(),
        "Sổ đen lợi ích": k.list({
          "Nhân vật": k.str(),
          "Bề ngoài": k.str('Ôn hòa tiếp đãi', 72),
          "Mưu đồ": k.str(),
          "Quân bài": k.str('', 120),
          "Thái độ": k.pick(thaiDoList, 'Nuôi béo chờ thời'),
        }, 8),
        "Ám cục": k.list({
          "Tên gọi": k.str(),
          "Chủ mưu": k.str(),
          "Mục tiêu": k.str(),
          "Giai đoạn": k.pick(giaiDoanList, 'Đang bố cục'),
        }, 6),
        "Kết cục": k.ending(),
      }, (c) => ({ ...c, "Bậc nhòm ngó": TIER(nhomNgoTier, c['Nhòm ngó']), "Bậc thâm trầm": TIER(thamTramTier, c['Thâm trầm']) }));
    },
    onUpdated(after, before) {
      const c = after['Cốt lõi tự sự'];
      const bCore = before && (before['Cốt lõi tự sự'] || before['叙事核心']);
      const prev = bCore && normCoreId(bCore['Cốt lõi'] || bCore['核心']) === 'Y Quan Tu La' ? bCore : null;
      const t = after['Thời không'] || after['时空'] || {};
      c['Trạng thái thế đạo'] = worldStateOf(t);

      const hasList = (o) => ['Sổ đen lợi ích', 'Ám cục'].some((k) => Array.isArray(o[k]) && o[k].length > 0);
      const isReset = prev && hasList(prev) && !hasList(c);
      const isPartialFixture = prev && !('Trạng thái thế đạo' in prev) && !(typeof prev['Nhòm ngó'] === 'number' && typeof prev['Thâm trầm'] === 'number') && hasList(prev);

      if (prev && !isReset && !isPartialFixture) {
        if (typeof prev['Nhòm ngó'] === 'number') {
          c['Nhòm ngó'] = Math.min(prev['Nhòm ngó'] + MAX_COVET, Math.max(prev['Nhòm ngó'] - MAX_COVET, c['Nhòm ngó']));
        }
        if (typeof prev['Thâm trầm'] === 'number') {
          c['Thâm trầm'] = Math.min(prev['Thâm trầm'] + MAX_DEPTH, Math.max(prev['Thâm trầm'] - MAX_DEPTH, c['Thâm trầm']));
        }
        const from = CORE_ERA[corePart(before && (before['Thời không'] || before['时空']))];
        const to = CORE_ERA[corePart(t)];
        if (from && to && to > from) {
          c['Nhòm ngó'] = quyDoi(c['Nhòm ngó']);
        }
      } else if (!prev && c['Nhòm ngó'] === 15 && c['Thâm trầm'] === 30) {
        Object.assign(c, openingOf(after['Nhân vật chính'] || after['主角'], t) || {});
      }
    },
  };
})();

const CORE_PAGE = "function DLC_SHARED(CORE, INFO) {\n  const CORE_CN_ALIAS = {\n    '万年黑幕': 'Vạn Niên Hắc Mạc',\n    '全员嘉豪': 'Toàn Viên Gia Hào',\n    '神界污染': 'Thần Giới Ô Nhiễm',\n    '做减求空': 'Tố Giảm Cầu Không',\n    '诸神围观': 'Chư Thần Vây Xem',\n    '衣冠修罗': 'Y Quan Tu La',\n    '诸天猎场': 'Chư Thiên Liệp Trường',\n    '前尘回响': 'Tiền Trần Hồi Hưởng',\n  };\n  const PART_CN_ALIAS = { '斗1': 'Đấu 1', '斗2': 'Đấu 2', '神界': 'Thần Giới', '斗3': 'Đấu 3' };\n  const normId = (v) => { const s = String(v == null ? '' : v).trim(); return CORE_CN_ALIAS[s] || s; };\n  const coreOf = (st) => (st && typeof st === 'object' ? (st['Cốt lõi tự sự'] || st['叙事核心'] || null) : null);\n  const mine = (st) => { const c = coreOf(st); return !!c && typeof c === 'object' && normId(c['Cốt lõi'] || c['核心']) === CORE; };\n  const num = (v, d = 0) => (typeof v === 'number' && Number.isFinite(v) ? v : d);\n  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));\n  const list = (v) => (Array.isArray(v) ? v.filter((x) => x && typeof x === 'object') : []);\n  const tierOf = (table, v) => { for (let i = 0; i < table.length; i += 1) if (v >= table[i][0]) return { i: table.length - 1 - i, name: table[i][1] }; return { i: 0, name: table[table.length - 1][1] }; };\n  const metaOf = (meta, keys, def = '') => {\n    if (!meta || typeof meta !== 'object') return def;\n    for (const k of keys) if (meta[k] != null && String(meta[k]).trim() !== '') return String(meta[k]).trim();\n    return def;\n  };\n\n  const META = /^[ \\t]*(Góc nhìn|Nguồn gốc|Nhân vật chính|Lời thoại|Nguyên nhân tử vong|Kẻ ra tay|Thứ đã chém|Loại hình|Cái giá|Thu được|Thu hoạch|Thần chỉ|Người phát|Cảnh tượng|Nội dung|Thời hạn|Phần thưởng|Trừng phạt|Trạng thái|Ban thưởng|Tặng thưởng|Điểm rơi|Nhân vật|Bề ngoài|Mưu đồ|Quân bài|Lợi hại|Tư thế|Kẻ chủ mưu|Mục tiêu|Mặt nạ|Đối tượng|Tiêu đề|Bản nguyên|Bất hòa|Phán định|Mật danh|Chức năng|Lý trí|Bậc|Vật chủ|Nhiệm vụ hiện tại|Tàn ảnh kiếp trước|Chấp niệm kiếp này|Sơ hở|Nợ cũ kiếp trước|Hành động kiếp này|Viết lại|视角|来源|主角|台词|死因|下手|所斩|类型|代价|所得|神祇|发布者|场面|内容|期限|奖励|惩罚|状态|赏赐|落点|人物|表面|图谋|筹码|利弊|姿态|主谋|目标|面具|对象|标题|本源|违和|判定|代号|职能|前世残影|今生执念|破绽|前世旧账|今生之举|改写)[ \\t]*[｜|][ \\t]*(.*)$/u;\n  function parseBlock(inner, inlineTags) {\n    const meta = {}, tags = {};\n    let text = String(inner == null ? '' : inner);\n    for (const t of inlineTags || []) {\n      tags[t] = [];\n      const escT = String(t).replace(/[.*+?^${}()|[\\]\\\\]/g, '\\\\$&');\n      text = text.replace(new RegExp(`<${escT}>([\\\\s\\\\S]*?)(?:</${escT}>|$)`, 'giu'), (_, x) => { tags[t].push(x.trim()); return ''; });\n    }\n    const lines = text.replace(/^\\n+/u, '').split('\\n');\n    while (lines.length) {\n      const m = META.exec(lines[0]);\n      if (!m) { if (!lines[0].trim()) { lines.shift(); continue; } break; }\n      if (!(m[1] in meta)) meta[m[1]] = m[2].trim();\n      lines.shift();\n    }\n    return { meta, tags, body: lines.join('\\n').trim() };\n  }\n  function play(kit) {\n    const t = kit && typeof kit.playAt === 'function' ? kit.playAt() : null;\n    return t == null ? {} : { 'data-play': true, style: { '--dlc-t': `-${t.toFixed(2)}s` } };\n  }\n  const part = (st) => {\n    const t = st && (st['Thời không'] || st['时空']);\n    const p = t && (t['Phần hiện tại'] || t['当前部']);\n    return PART_CN_ALIAS[p] || p || null;\n  };\n  const date = (st) => {\n    const t = st && (st['Thời không'] || st['时空']);\n    return String((t && (t['Ngày giới ngoại'] || t['外界日期'])) || '').replace(/\\s*Đấu La lịch$/u, '').replace(/^斗罗历/u, '');\n  };\n  const endingOf = (inner) => parseBlock(inner, []);\n  const ended = (c) => !!(c && typeof c === 'object' && ((c['Kết cục'] && (c['Kết cục']['Đã kết thúc'] === true || c['Kết cục']['Đã chung kết'] === true || c['Kết cục']['已终结'] === true)) || (c['结局'] && c['结局']['已终结'] === true)));\n\n  return { CORE, INFO, coreOf, mine, num, clamp, list, tierOf, metaOf, parseBlock, play, part, date, endingOf, ended };\n}\n\n/* Y Quan Tu La · Giai Vi Lợi Vãng · Mã giao diện trang chính\n * Chính văn: <scheme> (Bình phong Dạ yến Bách Hoa & Độc liên Mạn Đà La), <dagger> (Đồ cùng · Độc cức giảo sát & Lục bảo vật thu hoạch), <ending> (betray Dưỡng phì kiến huyết / carve Chính đạo phân thây).\n * Thanh trạng thái: Tab \"Y Quan Tu La\" (Hoa bàn Mạn Đà La, Kim tước Nhòm ngó, Trọng liêm Thâm trầm, Sổ đen lợi ích, Ám cục); thanh đáy sen độc + Nhòm ngó · Thâm trầm.\n * apply: Nhòm ngó >= 70 hoặc có kẻ Sắp trở mặt -> <html data-dlc-asura=\"1\">, Nhòm ngó >= 90 -> \"2\".\n */\nfunction DLC_PAGE_6(CORE, INFO, U) {\n  const nhomNgoTier = [[90, 'Thập Diện Mai Đao'], [70, 'Cừu Béo Chờ Thịt'], [45, 'Ám Lưu Thèm Thuồng'], [20, 'Hơi Có Mưu Đồ'], [0, 'Vô Lợi Khả Đồ']];\n  const thamTramTier = [[90, 'Chấp Cờ Tu La'], [70, 'Tiếu Lý Tàng Đao'], [45, 'Minh Triết Bảo Thân'], [20, 'Sơ Khuy Lương Bạc'], [0, 'Xích Tử Ngây Thơ']];\n\n  const WORLD = {\n    'Tông môn hắc mạc': 'Chén rượu hoa yến đều ghi giá ngầm, ân sư kết bái chỉ là tấm lụa bình phong',\n    'Học phủ lũng đoạn': 'Danh môn độc chiếm bậc thang, sau lời ôn nhu ban thưởng là khế ước bán thân tẩm độc',\n    'Thần quyền mục trường': 'Dao Trì mây cao độc quyền hạn ngạch trường sinh, nguyện lực chúng sinh hóa thành rượu đầy chén',\n    'Quả đầu cắt hẹ': 'Hào phiệt tháp các nắm giữ linh tài thiên công, máu mồ hôi hàn môn chảy hết vào sổ sách hoa đường',\n  };\n  const WORLD_ALIAS = { '宗门黑幕': 'Tông môn hắc mạc', '学府垄断': 'Học phủ lũng đoạn', '神权牧场': 'Thần quyền mục trường', '寡头割韭': 'Quả đầu cắt hẹ' };\n\n  const POSE = {\n    'Nuôi béo chờ thời': { k: 'watch', name: 'Nuôi béo chờ thời', c: '#F7C85A', c2: '#FFF1C0', bg: 'rgba(247,200,90,.16)', tag: 'Nhu Kim Quan Hậu' },\n    'Hợp tác cùng có lợi': { k: 'ally', name: 'Hợp tác cùng có lợi', c: '#FF9B42', c2: '#FFD7A3', bg: 'rgba(255,155,66,.16)', tag: 'Lưu Ly Phân Trản' },\n    'Âm thầm giăng bẫy': { k: 'trap', name: 'Âm thầm giăng bẫy', c: '#24DFC8', c2: '#94FFF2', bg: 'rgba(36,223,200,.16)', tag: 'Bích Lộ Tàng Cức' },\n    'Sắp trở mặt': { k: 'brink', name: 'Sắp trở mặt', c: '#FF4D79', c2: '#FFA6BC', bg: 'rgba(255,77,121,.2)', tag: 'Phi Nhụy Đảo Thứ' },\n    'Đã xé rách mặt': { k: 'torn', name: 'Đã xé rách mặt', c: '#FF3662', c2: '#FFC0CF', bg: 'rgba(255,54,98,.24)', tag: 'Độc Cức Hiện Hình' },\n  };\n  const POSE_ALIAS = { '养肥观望': 'Nuôi béo chờ thời', '互利共谋': 'Hợp tác cùng có lợi', '暗中下套': 'Âm thầm giăng bẫy', '濒临翻脸': 'Sắp trở mặt', '已撕破脸': 'Đã xé rách mặt' };\n  const poseOf = (s) => POSE[POSE_ALIAS[s] || s] || POSE['Nuôi béo chờ thời'];\n\n  const STAGE = {\n    plan: { k: 'plan', txt: 'Đang bố cục', c: '#F7C85A', c2: '#FFF1C0' },\n    net: { k: 'net', txt: 'Đang thu lưới', c: '#FF4D79', c2: '#FFA6BC' },\n    break: { k: 'break', txt: 'Đã phá cục', c: '#24DFC8', c2: '#94FFF2' },\n    done: { k: 'done', txt: 'Đã đắc thủ', c: '#FF9B42', c2: '#FFD8A8' },\n  };\n  const stageOf = (s) => (/phá cục|vạch trần|tan rã|破局|识破|瓦解/iu.test(s || '') ? STAGE.break\n    : /đắc thủ|thành công|thu hoạch|得手|已成|收割/iu.test(s || '') ? STAGE.done\n      : /thu lưới|phát động|đồ cùng|收网|发动|图穷/iu.test(s || '') ? STAGE.net : STAGE.plan);\n\n  // Bang mau bao thach 8 sac\n  const GEMS = [\n    ['#F7C85A', '#FFF1C0', '#70490D'],\n    ['#24DFC8', '#98FFF2', '#0B554E'],\n    ['#FF4D79', '#FFA8BE', '#6E122C'],\n    ['#FF9B42', '#FFD6A0', '#7A3A0E'],\n    ['#C97EFF', '#EED1FF', '#4D1F78'],\n    ['#3BE092', '#ADFFD6', '#0F5C3B'],\n    ['#FF7EB6', '#FFC8E0', '#6F1B46'],\n    ['#54B8FF', '#BCE5FF', '#134A78'],\n  ];\n\n  let _uid = 0;\n  const uid = (tag) => `ygc-${tag}-${++_uid}`;\n  const hash = (s) => { let x = 17; for (const ch of String(s || '')) x = (x * 41 + ch.codePointAt(0)) >>> 0; return x || 1; };\n  const rnd = (seed) => { let x = seed >>> 0 || 1; return () => { x ^= x << 13; x >>>= 0; x ^= x >>> 17; x ^= x << 5; x >>>= 0; return x / 4294967296; }; };\n  const gemOf = (name, salt) => GEMS[(hash(name) + (salt || 0)) % GEMS.length];\n\n  function withPlay(kit, attrs) {\n    const pl = U.play(kit);\n    return { ...attrs, ...pl, style: { ...(attrs.style || {}), ...(pl.style || {}) } };\n  }\n\n  /** Tach dong dau khoi <scheme>/<dagger>/<ending> */\n  const ASURA_META = /^[ \\t]*(Nhân vật|Bề ngoài|Mưu đồ|Quân bài|Kẻ chủ mưu|Chủ mưu|Mục tiêu|Mặt nạ|Cái giá|Thu được|Thu hoạch|Điểm rơi|Nguyên nhân tử vong|Kẻ ra tay|人物|表面|图谋|筹码|主谋|目标|面具|代价|所得|落点|死因|下手)[ \\t]*[｜|][ \\t]*(.*)$/iu;\n  function parseAsura(inner) {\n    const b = U.parseBlock(inner, []);\n    if (!b.body) return b;\n    const lines = b.body.split('\\n');\n    while (lines.length) {\n      const m = ASURA_META.exec(lines[0]);\n      if (!m) { if (!lines[0].trim()) { lines.shift(); continue; } break; }\n      if (!(m[1] in b.meta)) b.meta[m[1]] = m[2].trim();\n      lines.shift();\n    }\n    b.body = lines.join('\\n').trim();\n    return b;\n  }\n\n  /** Hoa dien an rieng cho tung nhan vat */\n  function floralCrest(sv, name, pose, cls, extra) {\n    const r = rnd(hash(name || 'Vô danh'));\n    const [g1, g2] = gemOf(name || 'Vô danh');\n    const n = 5 + Math.floor(r() * 4);\n    const rot = r() * 36;\n    const isVenom = pose.k === 'trap' || pose.k === 'brink' || pose.k === 'torn';\n    const gid = uid('cr');\n    const petals = [...Array(n)].map((_, i) => sv('path', {\n      class: 'ygc-cr-p',\n      d: 'M0 -3 C4 -6 5 -12 0 -14.5 C-5 -12 -4 -6 0 -3 Z',\n      transform: `rotate(${(rot + i * (360 / n)).toFixed(1)})`,\n    }));\n    const barbs = [...Array(n)].map((_, i) => sv('path', {\n      class: 'ygc-cr-b',\n      d: 'M0 -5 L1.6 -10.6 L0 -13 L-1.6 -10.6 Z',\n      transform: `rotate(${(rot + (i + 0.5) * (360 / n)).toFixed(1)})`,\n    }));\n    return sv('svg', {\n      class: cls,\n      viewBox: '-17 -17 34 34',\n      'aria-hidden': 'true',\n      style: { '--g1': g1, '--g2': g2, '--pc': pose.c, '--pc2': pose.c2 },\n      ...(extra || {}),\n    },\n      sv('defs', null,\n        sv('radialGradient', { id: gid, cx: '50%', cy: '50%', r: '55%' },\n          sv('stop', { offset: '0%', 'stop-color': g2 }),\n          sv('stop', { offset: '65%', 'stop-color': g1 }),\n          sv('stop', { offset: '100%', 'stop-color': '#1D1320' }))),\n      sv('circle', { class: 'ygc-cr-halo', r: 15.6 }),\n      sv('g', { fill: `url(#${gid})` }, petals),\n      isVenom ? sv('g', { class: 'ygc-cr-barbs' }, barbs) : null,\n      sv('polygon', { class: 'ygc-cr-core', points: '0,-4.2 3.6,0 0,4.2 -3.6,0' }),\n      sv('circle', { class: 'ygc-cr-dot', r: 1.4 }));\n  }\n\n  /** Nen anh nen am va canh hoa phat sang */\n  function banquetAtmosphere(h, sv, seed, count) {\n    const r = rnd(seed ^ 0x4b93);\n    const gGold = uid('orbG'), gRose = uid('orbR'), gCyan = uid('orbC');\n    const fillIds = [gGold, gRose, gCyan];\n    const orbs = [...Array(5)].map((_, i) => {\n      const cx = 12 + i * 20 + (r() - 0.5) * 10;\n      const cy = 16 + (i % 2 ? 52 : 14) + (r() - 0.5) * 14;\n      const rad = 28 + r() * 24;\n      return sv('circle', {\n        class: `ygc-orb o${i % 3}`,\n        cx: cx.toFixed(1),\n        cy: cy.toFixed(1),\n        r: rad.toFixed(1),\n        fill: `url(#${fillIds[i % 3]})`,\n        style: { '--d': `${(-r() * 6).toFixed(2)}s` },\n      });\n    });\n    const petals = [];\n    const n = count || 14;\n    const cols = ['#FFF1C0', '#F7C85A', '#FF9B42', '#FF4D79', '#24DFC8'];\n    for (let i = 0; i < n; i += 1) {\n      const left = 3 + (i / n) * 94 + (r() - 0.5) * 5;\n      const top = 4 + r() * 82;\n      const sz = 7 + r() * 6.5;\n      const col = cols[i % cols.length];\n      petals.push(sv('svg', {\n        class: 'ygc-petal',\n        viewBox: '0 0 14 14',\n        style: {\n          left: `${left.toFixed(1)}%`,\n          top: `${top.toFixed(1)}%`,\n          width: `${sz.toFixed(1)}px`,\n          height: `${sz.toFixed(1)}px`,\n          '--dx': `${((r() - 0.32) * 44).toFixed(0)}px`,\n          '--dy': `${(36 + r() * 44).toFixed(0)}px`,\n          '--rot': `${(-60 + r() * 180).toFixed(0)}deg`,\n          '--d': `${(-r() * 9).toFixed(2)}s`,\n          '--dur': `${(6.2 + r() * 4.5).toFixed(2)}s`,\n          '--c': col,\n        },\n      }, sv('path', { d: 'M7 1 C11 4 12 9 7 13 C2 9 3 4 7 1 Z' })));\n    }\n    return h('div', { class: 'dlc-yg-atm', 'aria-hidden': 'true' },\n      sv('svg', { class: 'dlc-yg-bokeh', viewBox: '0 0 100 100', preserveAspectRatio: 'none' },\n        sv('defs', null,\n          sv('radialGradient', { id: gGold }, sv('stop', { offset: '0%', 'stop-color': '#FFF1C0', 'stop-opacity': '.34' }), sv('stop', { offset: '55%', 'stop-color': '#F7C85A', 'stop-opacity': '.14' }), sv('stop', { offset: '100%', 'stop-color': '#F7C85A', 'stop-opacity': '0' })),\n          sv('radialGradient', { id: gRose }, sv('stop', { offset: '0%', 'stop-color': '#FF4D79', 'stop-opacity': '.28' }), sv('stop', { offset: '58%', 'stop-color': '#FF9B42', 'stop-opacity': '.1' }), sv('stop', { offset: '100%', 'stop-color': '#FF4D79', 'stop-opacity': '0' })),\n          sv('radialGradient', { id: gCyan }, sv('stop', { offset: '0%', 'stop-color': '#24DFC8', 'stop-opacity': '.25' }), sv('stop', { offset: '58%', 'stop-color': '#24DFC8', 'stop-opacity': '.07' }), sv('stop', { offset: '100%', 'stop-color': '#24DFC8', 'stop-opacity': '0' }))),\n        orbs),\n      h('div', { class: 'dlc-yg-petals' }, petals));\n  }\n\n  /** Duong vien hoa van luu ly */\n  function filigreeArchSvg(sv) {\n    const idL = uid('fl');\n    return sv('svg', { class: 'dlc-yg-fili-div', viewBox: '0 0 400 16', preserveAspectRatio: 'none', 'aria-hidden': 'true' },\n      sv('defs', null,\n        sv('linearGradient', { id: idL, x1: '0', y1: '0', x2: '1', y2: '0' },\n          sv('stop', { offset: '0%', 'stop-color': '#F7C85A', 'stop-opacity': '.1' }),\n          sv('stop', { offset: '22%', 'stop-color': '#F7C85A', 'stop-opacity': '.85' }),\n          sv('stop', { offset: '50%', 'stop-color': '#24DFC8', 'stop-opacity': '1' }),\n          sv('stop', { offset: '78%', 'stop-color': '#FF4D79', 'stop-opacity': '.85' }),\n          sv('stop', { offset: '100%', 'stop-color': '#F7C85A', 'stop-opacity': '.1' }))),\n      sv('path', { class: 'line', stroke: `url(#${idL})`, d: 'M0 8 H164 Q182 8 190 3 Q195 1 200 1 Q205 1 210 3 Q218 8 236 8 H400' }),\n      sv('path', { class: 'sub', d: 'M60 11 H172 Q190 11 200 15 Q210 11 228 11 H340' }),\n      sv('polygon', { class: 'gem', points: '200,3.2 205.5,8 200,12.8 194.5,8' }),\n      sv('circle', { class: 'dot', cx: 178, cy: 8, r: 1.6 }),\n      sv('circle', { class: 'dot', cx: 222, cy: 8, r: 1.6 }));\n  }\n\n  /** Co quan trung tam doc lien Man Da La */\n  function mandalaLotusSvg(sv, pose, seed) {\n    const idAura = uid('la'), idOuter = uid('lo'), idMid = uid('lm'), idInner = uid('li'), idSil = uid('ls'), idHeart = uid('lh');\n    const r = rnd(seed ^ 0x19e7);\n\n    // Vong ngoai 16 tia vang\n    const rays = [...Array(16)].map((_, i) => {\n      const a = (i * 22.5) * Math.PI / 180;\n      const r0 = i % 2 ? 78 : 70;\n      const r1 = i % 2 ? 102 : 109;\n      return sv('path', {\n        class: 'ygc-lt-ray',\n        d: `M${(Math.cos(a) * r0).toFixed(1)} ${(Math.sin(a) * r0).toFixed(1)}L${(Math.cos(a) * r1).toFixed(1)} ${(Math.sin(a) * r1).toFixed(1)}`,\n      });\n    });\n    const rimGems = [...Array(8)].map((_, i) => {\n      const a = (i * 45) * Math.PI / 180;\n      const gx = (Math.cos(a) * 105).toFixed(1);\n      const gy = (Math.sin(a) * 105).toFixed(1);\n      const col = ['#24DFC8', '#F7C85A', '#FF4D79', '#FF9B42'][i % 4];\n      return sv('polygon', {\n        class: 'ygc-lt-gem',\n        points: '0,-4.2 3.3,0 0,4.2 -3.3,0',\n        transform: `translate(${gx} ${gy}) rotate(${i * 45})`,\n        fill: col,\n      });\n    });\n\n    // Tang 1: 8 canh sen vang ngoai\n    const outerPetals = [...Array(8)].map((_, i) => sv('g', {\n      class: 'ygc-lt-p-out',\n      transform: `rotate(${i * 45})`,\n    },\n      sv('path', {\n        class: 'ygc-lt-po-fill',\n        d: 'M0 -18 C22 -30 30 -70 0 -97 C-30 -70 -22 -30 0 -18 Z',\n        fill: `url(#${idOuter})`,\n      }),\n      sv('path', {\n        class: 'ygc-lt-po-arch',\n        d: 'M0 -28 C12 -39 17 -64 0 -85 C-17 -64 -12 -39 0 -28 Z',\n      }),\n      sv('path', {\n        class: 'ygc-lt-po-vein',\n        d: 'M0 -22 V-89 M0 -46 Q9 -58 12 -67 M0 -46 Q-9 -58 -12 -67',\n      })));\n\n    // Tang 2: 8 canh ho phach giua\n    const midPetals = [...Array(8)].map((_, i) => sv('g', {\n      class: 'ygc-lt-p-mid',\n      transform: `rotate(${22.5 + i * 45})`,\n    },\n      sv('path', {\n        class: 'ygc-lt-pm-fill',\n        d: 'M0 -14 C19 -26 23 -56 0 -79 C-23 -56 -19 -26 0 -14 Z',\n        fill: `url(#${idMid})`,\n      }),\n      sv('path', {\n        class: 'ygc-lt-pm-vein',\n        d: 'M0 -18 V-72 M0 -40 L8 -52 M0 -40 L-8 -52',\n      }),\n      sv('circle', { class: 'ygc-lt-pm-bead', cx: 0, cy: -67, r: 1.8 })));\n\n    // Vong gai vang 16 mui\n    const goldThorns = [...Array(16)].map((_, i) => sv('path', {\n      class: 'ygc-lt-thorn',\n      d: i % 2\n        ? 'M0 -30 Q4.2 -47 1.2 -67 L-1.4 -59 Q1.2 -46 0 -30 Z'\n        : 'M0 -28 Q-4.2 -45 -1 -63 L1.6 -55 Q-1.2 -45 0 -28 Z',\n      transform: `rotate(${(11.25 + i * 22.5).toFixed(2)})`,\n    }));\n\n    // Tang 3: 8 canh ngoc bich trong\n    const innerPetals = [...Array(8)].map((_, i) => sv('g', {\n      class: 'ygc-lt-p-in',\n      transform: `rotate(${i * 45})`,\n    },\n      sv('path', {\n        class: 'ygc-lt-pi-fill',\n        d: 'M0 -10 C10 -18 15 -28 10 -35 L15.5 -42 L9 -47 L12 -55 L0 -64 L-12 -55 L-9 -47 L-15.5 -42 L-10 -35 C-15 -28 -10 -18 0 -10 Z',\n        fill: `url(#${idInner})`,\n      }),\n      sv('path', {\n        class: 'ygc-lt-pi-vein',\n        d: 'M0 -14 V-58 M0 -32 L7 -41 M0 -32 L-7 -41',\n      })));\n\n    // Tang 4: nhuy hoa bac lanh\n    const stamens = [...Array(12)].map((_, i) => sv('g', {\n      class: 'ygc-lt-stm',\n      transform: `rotate(${i * 30})`,\n    },\n      sv('path', { class: 'ygc-lt-stm-f', d: 'M0 -11 Q2.6 -19 0 -27' }),\n      sv('polygon', { class: 'ygc-lt-stm-t', points: '0,-33.5 2.5,-26.5 0,-23.5 -2.5,-26.5', fill: `url(#${idSil})` })));\n\n    // Giot suong doc huynh quang\n    const dews = [-28, 0, 28].map((dx, i) => {\n      const y0 = i === 1 ? 68 : 61 + (r() * 4);\n      return sv('g', { class: 'ygc-lt-dew' },\n        sv('path', { class: 'ygc-lt-dew-s', d: `M${dx} ${(y0 - 6).toFixed(1)} V${(y0 + 34).toFixed(1)}` }),\n        sv('g', { transform: `translate(${dx} ${y0.toFixed(1)})` },\n          sv('g', { class: 'ygc-lt-dew-drop', style: { '--d': `${(-i * 1.15).toFixed(2)}s` } },\n            sv('path', { class: 'ygc-lt-dew-b', d: 'M0 -6.8 C4 -1.2 4.4 3.4 0 6.5 C-4.4 3.4 -4 -1.2 0 -6.8 Z' }),\n            sv('circle', { class: 'ygc-lt-dew-hi', cx: -1.1, cy: 0.4, r: 1.15 }))));\n    });\n\n    return sv('svg', {\n      class: 'dlc-yg-scale',\n      viewBox: '0 0 240 248',\n      'data-pose': pose.k,\n      'aria-hidden': 'true',\n    },\n      sv('defs', null,\n        sv('radialGradient', { id: idAura, cx: '50%', cy: '48%', r: '50%' },\n          sv('stop', { offset: '0%', 'stop-color': '#FFF1C0', 'stop-opacity': '.45' }),\n          sv('stop', { offset: '36%', 'stop-color': '#FF4D79', 'stop-opacity': '.26' }),\n          sv('stop', { offset: '70%', 'stop-color': '#24DFC8', 'stop-opacity': '.15' }),\n          sv('stop', { offset: '100%', 'stop-color': '#120C14', 'stop-opacity': '0' })),\n        sv('linearGradient', { id: idOuter, x1: '0', y1: '1', x2: '0', y2: '0' },\n          sv('stop', { offset: '0%', 'stop-color': '#7A3E18', 'stop-opacity': '.94' }),\n          sv('stop', { offset: '38%', 'stop-color': '#F7C85A', 'stop-opacity': '.9' }),\n          sv('stop', { offset: '82%', 'stop-color': '#FFF1C0', 'stop-opacity': '.96' }),\n          sv('stop', { offset: '100%', 'stop-color': '#FAF1E8', 'stop-opacity': '1' })),\n        sv('linearGradient', { id: idMid, x1: '0', y1: '1', x2: '0', y2: '0' },\n          sv('stop', { offset: '0%', 'stop-color': '#4A0E26', 'stop-opacity': '.96' }),\n          sv('stop', { offset: '42%', 'stop-color': '#FF4D79', 'stop-opacity': '.92' }),\n          sv('stop', { offset: '82%', 'stop-color': '#FF9B42', 'stop-opacity': '.95' }),\n          sv('stop', { offset: '100%', 'stop-color': '#FFF1C0', 'stop-opacity': '.98' })),\n        sv('linearGradient', { id: idInner, x1: '0', y1: '1', x2: '0', y2: '0' },\n          sv('stop', { offset: '0%', 'stop-color': '#093836', 'stop-opacity': '.98' }),\n          sv('stop', { offset: '48%', 'stop-color': '#18B8A6', 'stop-opacity': '.95' }),\n          sv('stop', { offset: '85%', 'stop-color': '#24DFC8', 'stop-opacity': '.99' }),\n          sv('stop', { offset: '100%', 'stop-color': '#C6FFF8', 'stop-opacity': '1' })),\n        sv('linearGradient', { id: idSil, x1: '0', y1: '1', x2: '0', y2: '0' },\n          sv('stop', { offset: '0%', 'stop-color': '#8DA3BA' }),\n          sv('stop', { offset: '55%', 'stop-color': '#EBF5FF' }),\n          sv('stop', { offset: '100%', 'stop-color': '#FFFFFF' })),\n        sv('radialGradient', { id: idHeart, cx: '45%', cy: '40%', r: '58%' },\n          sv('stop', { offset: '0%', 'stop-color': '#FFF7DC' }),\n          sv('stop', { offset: '42%', 'stop-color': '#FF4D79' }),\n          sv('stop', { offset: '84%', 'stop-color': '#8A1236' }),\n          sv('stop', { offset: '100%', 'stop-color': '#24DFC8' }))),\n      sv('g', { transform: 'translate(120 114)' },\n        sv('circle', { class: 'ygc-lt-aura', r: 112, fill: `url(#${idAura})` }),\n        sv('g', { class: 'ygc-lt-halo-rot' },\n          sv('circle', { class: 'ygc-lt-ring1', r: 105 }),\n          sv('circle', { class: 'ygc-lt-ring2', r: 95 }),\n          rays,\n          rimGems),\n        sv('g', { class: 'ygc-lt-outer' }, outerPetals),\n        sv('g', { class: 'ygc-lt-mid' }, midPetals),\n        sv('g', { class: 'ygc-lt-thorns' }, goldThorns),\n        sv('g', { class: 'ygc-lt-inner' }, innerPetals),\n        sv('g', { class: 'ygc-lt-stamens' }, stamens),\n        sv('g', { class: 'ygc-lt-heart' },\n          sv('polygon', { class: 'ygc-lt-h-oct', points: '0,-13.2 9.3,-9.3 13.2,0 9.3,9.3 0,13.2 -9.3,9.3 -13.2,0 -9.3,-9.3', fill: `url(#${idHeart})` }),\n          sv('polygon', { class: 'ygc-lt-h-star', points: '0,-7.5 2.4,-2.4 7.5,0 2.4,2.4 0,7.5 -2.4,2.4 -7.5,0 -2.4,-2.4' })),\n        sv('ellipse', { class: 'ygc-lt-pool', cx: 0, cy: 114, rx: 48, ry: 5.5 }),\n        sv('ellipse', { class: 'ygc-lt-pool2', cx: 0, cy: 114, rx: 24, ry: 2.8 }),\n        dews));\n  }\n\n  // ───────── Chính văn: <scheme> ─────────\n  function scheme(p, kit) {\n    const { h, sv } = kit;\n    const b = parseAsura(p.inner);\n    const who = U.metaOf(b.meta, ['Nhân vật', '人物'], 'Kẻ áo mũ chỉnh tề');\n    const face = U.metaOf(b.meta, ['Bề ngoài', '表面'], 'Ôn hòa tiếp đãi');\n    const plot = U.metaOf(b.meta, ['Mưu đồ', '图谋'], 'Tính kỹ được mất, lặng chờ thời cơ thu hoạch');\n    const chip = U.metaOf(b.meta, ['Quân bài', '筹码']);\n    const c = U.coreOf(kit.env && kit.env.stat);\n    const rec = U.list(c && (c['Sổ đen lợi ích'] || c.利益暗账)).find((x) => (x['Nhân vật'] || x.人物) === who);\n    const rawPose = (rec && (rec['Thái độ'] || rec.姿态)) || 'Nuôi béo chờ thời';\n    const pose = poseOf(rawPose);\n    const poseName = pose.name;\n    const [g1, g2] = gemOf(who);\n    const seed = hash(who + plot);\n\n    return h('section', withPlay(kit, {\n      class: 'dlc-yg dlc-yg-scheme',\n      'data-pose': pose.k,\n      'data-has-chip': chip ? '1' : null,\n      'data-writing': p.closed ? null : true,\n      style: { '--pc': pose.c, '--pc2': pose.c2, '--pbg': pose.bg, '--g1': g1, '--g2': g2 },\n    }),\n      banquetAtmosphere(h, sv, seed, 14),\n      h('div', { class: 'dlc-yg-folds', 'aria-hidden': 'true' }, h('i'), h('i'), h('i')),\n      h('i', { class: 'dlc-yg-corner tl', 'aria-hidden': 'true' }),\n      h('i', { class: 'dlc-yg-corner tr', 'aria-hidden': 'true' }),\n      h('i', { class: 'dlc-yg-corner bl', 'aria-hidden': 'true' }),\n      h('i', { class: 'dlc-yg-corner br', 'aria-hidden': 'true' }),\n      h('header', { class: 'dlc-yg-screen-hd' },\n        h('div', { class: 'dlc-yg-mhd' },\n          floralCrest(sv, who, pose, 'dlc-yg-crest'),\n          h('div', { class: 'dlc-yg-mtitle' },\n            h('span', { class: 'dlc-yg-mk', text: 'Độc Yến Bách Hoa · Lời Ngọt Bề Ngoài' }),\n            h('b', { class: 'dlc-yg-who', text: who })),\n          h('em', { class: 'dlc-yg-pose', text: poseName })),\n        h('p', { class: 'dlc-yg-face', text: `「${face}」` })),\n      filigreeArchSvg(sv),\n      h('div', { class: 'dlc-yg-triptych' },\n        chip ? h('div', { class: 'dlc-yg-wing', 'data-k': 'chip' },\n          h('div', { class: 'dlc-yg-wing-hd' },\n            h('i', { class: 'dlc-yg-wing-pip', 'aria-hidden': 'true' }),\n            h('span', { text: 'Quân Bài Thèm Thuồng' })),\n          h('p', { text: chip })) : null,\n        h('div', { class: 'dlc-yg-lotus-stage' },\n          mandalaLotusSvg(sv, pose, seed),\n          h('div', { class: 'dlc-yg-lotus-cap', 'aria-hidden': 'true' },\n            h('span', { text: 'Độc Liên Mạn Đà La' }),\n            h('i', { text: '·' }),\n            h('em', { text: pose.tag }))),\n        h('div', { class: 'dlc-yg-wing', 'data-k': 'plot' },\n          h('div', { class: 'dlc-yg-wing-hd' },\n            h('i', { class: 'dlc-yg-wing-pip', 'aria-hidden': 'true' }),\n            h('span', { text: 'Mưu Đồ Đáy Lòng' })),\n          h('p', { text: plot }))),\n      b.body ? h('div', { class: 'dlc-yg-body' }, kit.sub(b.body)) : null);\n  }\n\n  // ───────── Chính văn: <dagger> ─────────\n  const lootKindOf = (spot, gain) => {\n    const s = `${spot || ''} ${gain || ''}`;\n    if (/hồn cốt|đầu cốt|tý cốt|thối cốt|khu cán cốt|ngoại phụ|魂骨|头骨|臂骨|腿骨|躯干骨|外附/iu.test(s)) return 'bone';\n    if (/hồn hoàn|hồn linh|niên hạn|魂环|魂灵|年限/iu.test(s)) return 'ring';\n    if (/túi tiền|ví tiền|hồn tệ|kim tệ|ngân tệ|đồng tệ|liên bang tệ|đấu la tệ|钱包|魂币|金币|银币|铜币|联邦币|斗罗币/iu.test(s)) return 'coin';\n    if (/võ hồn|thần hạch|tinh tủy|bản nguyên|thần khí|武魂|神核|晶髓|本源|神器/iu.test(s)) return 'soul';\n    return 'loot';\n  };\n\n  /** Day leo gai doc xe toac mat na hoa yen */\n  function thornStrangleSvg(sv, seed) {\n    const r = rnd(seed ^ 0x62a9);\n    const idV1 = uid('tv1'), idV2 = uid('tv2'), idBurst = uid('tbu'), idMask = uid('tmk'), idTrim = uid('ttr');\n\n    // Day leo nen phia sau\n    const vineBack1 = 'M-8 122 C72 108, 138 66, 210 72 C282 78, 348 34, 428 20';\n    const vineBack2 = 'M42 0 C102 52, 152 94, 212 72 C272 50, 326 88, 382 144';\n    // Day leo tien canh xuyen qua mat na\n    const vineFront1 = 'M-8 22 C66 8, 128 46, 192 70 C248 92, 316 122, 428 106';\n    const vineFront2 = 'M378 0 C322 52, 268 92, 206 72 C146 52, 92 96, 36 144';\n\n    const barbPts = [\n      [34, 18, -22], [78, 22, 148], [122, 40, -16], [164, 58, 162], [244, 90, -18], [296, 106, 164], [354, 110, -14], [394, 108, 160],\n      [40, 118, 162], [88, 108, -22], [140, 86, 156], [254, 62, -20], [306, 46, 152], [362, 30, -16],\n      [94, 48, 42], [146, 76, -128], [274, 62, 35], [326, 90, -135],\n      [322, 46, -44], [272, 76, 132], [146, 70, -38], [92, 96, 138],\n      [192, 48, 28], [228, 94, -152], [184, 94, 142], [234, 48, -32],\n    ];\n    const barbs = barbPts.map(([x, y, ang], i) => sv('polygon', {\n      class: `ygc-vb ${i % 2 ? 'c' : 'g'}`,\n      points: '0,0 8.8,-2.8 3,3.8',\n      transform: `translate(${x} ${y}) rotate(${ang})`,\n    }));\n\n    // Nu hoa gai doc tren mat day leo\n    const buds = [[106, 32, '#24DFC8'], [316, 106, '#FF4D79'], [114, 100, '#FF9B42'], [312, 42, '#24DFC8']].map(([x, y, c]) => sv('g', { transform: `translate(${x} ${y})` },\n      sv('polygon', { class: 'ygc-vbud', points: '0,-5 4.2,0 0,5 -4.2,0', fill: c }),\n      sv('circle', { r: 1.5, fill: '#FFF1C0' })));\n\n    // Tia lua vang do ban ra\n    const sparks = [...Array(26)].map((_, i) => {\n      const a = (i / 26) * Math.PI * 2 + (r() - 0.5) * 0.25;\n      const dist = 24 + r() * 98;\n      const x = 210 + Math.cos(a) * dist * 1.48;\n      const y = 72 + Math.sin(a) * dist * 0.58;\n      const sz = 2.6 + r() * 4.2;\n      const col = ['#FFF1C0', '#F7C85A', '#FF9B42', '#FF4D79', '#24DFC8'][i % 5];\n      return sv('g', { transform: `translate(${x.toFixed(1)} ${y.toFixed(1)})` },\n        sv('polygon', {\n          class: 'ygc-spark',\n          points: `0,${(-sz).toFixed(1)} ${(sz * 0.58).toFixed(1)},0 0,${sz.toFixed(1)} ${(-sz * 0.58).toFixed(1)},0`,\n          fill: col,\n          style: { '--dx': `${(Math.cos(a) * 34).toFixed(1)}px`, '--dy': `${(Math.sin(a) * 20).toFixed(1)}px`, '--d': `${(-r() * 3.2).toFixed(2)}s` },\n        }));\n    });\n\n    // Canh hoa va manh vang roi vun\n    const shreds = [...Array(12)].map((_, i) => {\n      const side = i % 2 ? 1 : -1;\n      const x = 210 + side * (18 + r() * 52);\n      const y = 26 + r() * 92;\n      const rot = (r() - 0.5) * 100;\n      return sv('g', { transform: `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${rot.toFixed(0)})` },\n        sv('path', {\n          class: 'ygc-shred',\n          d: 'M0 -5.5 C4 -2 4 3 0 6.5 C-3.2 3 -3.2 -2 0 -5.5 Z',\n          style: { '--i': i, '--dx': `${(side * (16 + r() * 28)).toFixed(0)}px`, '--dy': `${((r() - 0.5) * 28).toFixed(0)}px` },\n        }));\n    });\n\n    return sv('svg', { class: 'dlc-yg-vines', viewBox: '0 0 420 144', preserveAspectRatio: 'xMidYMid meet', 'aria-hidden': 'true' },\n      sv('defs', null,\n        sv('radialGradient', { id: idBurst, cx: '50%', cy: '50%', r: '50%' },\n          sv('stop', { offset: '0%', 'stop-color': '#FFF1C0', 'stop-opacity': '.54' }),\n          sv('stop', { offset: '32%', 'stop-color': '#FF4D79', 'stop-opacity': '.36' }),\n          sv('stop', { offset: '66%', 'stop-color': '#FF9B42', 'stop-opacity': '.14' }),\n          sv('stop', { offset: '100%', 'stop-color': '#120C14', 'stop-opacity': '0' })),\n        sv('linearGradient', { id: idV1, x1: '0', y1: '0', x2: '1', y2: '0' },\n          sv('stop', { offset: '0%', 'stop-color': '#24DFC8' }),\n          sv('stop', { offset: '48%', 'stop-color': '#F7C85A' }),\n          sv('stop', { offset: '100%', 'stop-color': '#24DFC8' })),\n        sv('linearGradient', { id: idV2, x1: '0', y1: '0', x2: '1', y2: '0' },\n          sv('stop', { offset: '0%', 'stop-color': '#FF4D79' }),\n          sv('stop', { offset: '50%', 'stop-color': '#FF9B42' }),\n          sv('stop', { offset: '100%', 'stop-color': '#FF4D79' })),\n        sv('linearGradient', { id: idMask, x1: '0', y1: '0', x2: '0', y2: '1' },\n          sv('stop', { offset: '0%', 'stop-color': '#FAF1E8' }),\n          sv('stop', { offset: '55%', 'stop-color': '#FFE3B0' }),\n          sv('stop', { offset: '100%', 'stop-color': '#D4952A' })),\n        sv('linearGradient', { id: idTrim, x1: '0', y1: '0', x2: '1', y2: '1' },\n          sv('stop', { offset: '0%', 'stop-color': '#FFF1C0' }),\n          sv('stop', { offset: '50%', 'stop-color': '#FF4D79' }),\n          sv('stop', { offset: '100%', 'stop-color': '#24DFC8' }))),\n      sv('ellipse', { class: 'ygc-v-burst', cx: 210, cy: 72, rx: 162, ry: 66, fill: `url(#${idBurst})` }),\n      // Lop day leo sau\n      sv('path', { class: 'ygc-vine-glow g2', d: vineBack1 }),\n      sv('path', { class: 'ygc-vine v2', d: vineBack1, stroke: `url(#${idV2})` }),\n      sv('path', { class: 'ygc-vine v3', d: vineBack2, stroke: `url(#${idV2})` }),\n      // Mat na luu kim bi xe doi\n      sv('g', { class: 'ygc-mask l' },\n        sv('path', { class: 'f', fill: `url(#${idMask})`, d: 'M146 38 Q166 20 192 26 Q200 28 205 34 L199 54 L206 72 L197 92 L205 112 Q178 112 162 88 Q154 70 154 54 Q148 48 146 38 Z' }),\n        sv('path', { class: 'trim', stroke: `url(#${idTrim})`, d: 'M152 40 Q170 27 195 33 M162 82 Q178 96 196 98' }),\n        sv('path', { class: 'o', d: 'M165 56 Q178 49 191 57 Q178 60 165 56 Z' }),\n        sv('path', { class: 'd', d: 'M164 44 Q178 37 192 45 M178 72 L185 78 L178 84 L171 78 Z' })),\n      sv('g', { class: 'ygc-mask r' },\n        sv('path', { class: 'f', fill: `url(#${idMask})`, d: 'M215 34 Q220 28 228 26 Q254 20 274 38 Q272 48 266 54 Q266 70 258 88 Q242 112 215 112 L223 92 L214 72 L221 54 Z' }),\n        sv('path', { class: 'trim', stroke: `url(#${idTrim})`, d: 'M268 40 Q250 27 225 33 M258 82 Q242 96 224 98' }),\n        sv('path', { class: 'o', d: 'M229 57 Q242 49 255 56 Q242 60 229 57 Z' }),\n        sv('path', { class: 'd', d: 'M256 44 Q242 37 228 45 M242 72 L249 78 L242 84 L235 78 Z' })),\n      // Tia sang lanh tu khe nut\n      sv('path', { class: 'ygc-tear-beam', d: 'M210 18 L206 54 L214 72 L205 94 L211 126' }),\n      // Lop day leo truoc xuyen mat na\n      sv('path', { class: 'ygc-vine-glow g1', d: vineFront1 }),\n      sv('path', { class: 'ygc-vine v1', d: vineFront1, stroke: `url(#${idV1})` }),\n      sv('path', { class: 'ygc-vine v4', d: vineFront2, stroke: `url(#${idV1})` }),\n      barbs,\n      buds,\n      shreds,\n      sparks);\n  }\n\n  /** Huy hieu bao vat thu hoach */\n  function lootTreasureSvg(sv, kind) {\n    const idG = uid('ltg');\n    return sv('svg', { class: 'dlc-yg-loot-ic', viewBox: '0 0 54 54', 'data-k': kind, 'aria-hidden': 'true' },\n      sv('defs', null,\n        sv('linearGradient', { id: idG, x1: '0', y1: '0', x2: '1', y2: '1' },\n          sv('stop', { offset: '0%', 'stop-color': '#FFF1C0' }),\n          sv('stop', { offset: '50%', 'stop-color': '#F7C85A' }),\n          sv('stop', { offset: '100%', 'stop-color': '#FF9B42' }))),\n      sv('polygon', { class: 'ygc-li-bg', points: '27,3 45,10 51,27 45,44 27,51 9,44 3,27 9,10' }),\n      kind === 'bone' ? [\n        sv('path', { class: 'ygc-li-main', stroke: `url(#${idG})`, d: 'M14 27 C9 21 15 14 20 19 H34 C39 14 45 21 40 27 C45 33 39 40 34 35 H20 C15 40 9 33 14 27 Z' }),\n        sv('path', { class: 'ygc-li-sub', d: 'M20 27 H34 M27 16 L31 27 L27 38 L23 27 Z' }),\n      ] : kind === 'ring' ? [\n        sv('ellipse', { class: 'ygc-li-main', stroke: `url(#${idG})`, cx: 27, cy: 28, rx: 18, ry: 8.5 }),\n        sv('ellipse', { class: 'ygc-li-sub', cx: 27, cy: 28, rx: 12, ry: 5 }),\n        sv('path', { class: 'ygc-li-thorn', d: 'M39 11 L15 43 M34 14 L38 20' }),\n      ] : kind === 'coin' ? [\n        sv('ellipse', { class: 'ygc-li-main', stroke: `url(#${idG})`, cx: 27, cy: 36, rx: 14, ry: 5 }),\n        sv('ellipse', { class: 'ygc-li-main', stroke: `url(#${idG})`, cx: 27, cy: 28, rx: 14, ry: 5 }),\n        sv('ellipse', { class: 'ygc-li-sub', cx: 27, cy: 20, rx: 14, ry: 5 }),\n        sv('rect', { class: 'ygc-li-sq', x: 24, y: 18, width: 6, height: 4 }),\n      ] : kind === 'soul' ? [\n        sv('polygon', { class: 'ygc-li-main', stroke: `url(#${idG})`, points: '27,9 39,27 27,45 15,27' }),\n        sv('polygon', { class: 'ygc-li-sub', points: '27,16 33,27 27,38 21,27' }),\n        sv('path', { class: 'ygc-li-thorn', d: 'M12 27 H17 M37 27 H42 M27 6 V11 M27 43 V48' }),\n      ] : [\n        sv('path', { class: 'ygc-li-main', stroke: `url(#${idG})`, d: 'M12 42 L39 11 L43 15 L16 44 Z' }),\n        sv('path', { class: 'ygc-li-sub', d: 'M32 13 L41 22 M12 42 L20 34' }),\n        sv('circle', { class: 'ygc-li-gem', cx: 36, cy: 18, r: 2.6 }),\n      ]);\n  }\n\n  function dagger(p, kit) {\n    const { h, sv } = kit;\n    const b = parseAsura(p.inner);\n    const actor = U.metaOf(b.meta, ['Kẻ chủ mưu', 'Chủ mưu', '主谋'], 'Kẻ cầm đao');\n    const target = U.metaOf(b.meta, ['Mục tiêu', '目标'], 'Khách nhập tiệc');\n    const mask = U.metaOf(b.meta, ['Mặt nạ', '面具'], 'Lời ngọt hoa yến');\n    const gain = U.metaOf(b.meta, ['Thu được', 'Thu hoạch', '所得']);\n    const cost = U.metaOf(b.meta, ['Cái giá', '代价']);\n    const spot = U.metaOf(b.meta, ['Điểm rơi', '落点']);\n    const kind = lootKindOf(spot, gain);\n    const numMatch = /[（(]\\s*(-?\\d[\\d,]*)\\s*(?:→|->|=>|至|đến|tới)\\s*(-?\\d[\\d,]*)\\s*[)）]/iu.exec(`${spot} ${gain}`);\n    const deltaTxt = numMatch ? `${numMatch[1]} → ${numMatch[2]}` : '';\n\n    return h('section', withPlay(kit, {\n      class: 'dlc-yg dlc-yg-dagger',\n      'data-k': kind,\n      'data-writing': p.closed ? null : true,\n    }),\n      h('i', { class: 'dlc-yg-corner tl', 'aria-hidden': 'true' }),\n      h('i', { class: 'dlc-yg-corner tr', 'aria-hidden': 'true' }),\n      h('i', { class: 'dlc-yg-corner bl', 'aria-hidden': 'true' }),\n      h('i', { class: 'dlc-yg-corner br', 'aria-hidden': 'true' }),\n      h('header', { class: 'dlc-yg-dhd' },\n        h('span', { class: 'dlc-yg-k', text: 'ĐỒ CÙNG · ĐỘC CỨC GIẢO SÁT' }),\n        h('div', { class: 'dlc-yg-versus' },\n          h('b', { class: 'dlc-yg-actor', text: actor }),\n          sv('svg', { class: 'dlc-yg-varr', viewBox: '0 0 34 12', 'aria-hidden': 'true' },\n            sv('path', { class: 'l', d: 'M1 6 Q11 2 20 6 Q26 8 31 6' }),\n            sv('path', { class: 'h', d: 'M24 2 L32 6 L24 10 M11 3 L14 6 L10 9' })),\n          h('span', { class: 'dlc-yg-target', text: target }))),\n      thornStrangleSvg(sv, hash(actor + target + mask)),\n      h('div', { class: 'dlc-yg-unmask' },\n        h('span', { text: 'Xé toạc mặt nạ ôn tình' }),\n        h('del', { text: mask })),\n      (gain || cost || spot) ? h('div', { class: 'dlc-yg-bill' },\n        h('div', { class: 'dlc-yg-bill-side' },\n          lootTreasureSvg(sv, kind),\n          h('span', { class: 'dlc-yg-bill-k', text: 'Lục Bảo Thu Hoạch' })),\n        h('dl', { class: 'dlc-yg-bill-dl' },\n          gain ? h('div', { class: 'dlc-yg-brow', 'data-k': 'gain' },\n            h('dt', { text: 'Thu được' }),\n            h('dd', null, h('span', { text: gain }), deltaTxt ? h('em', { class: 'dlc-yg-delta', text: deltaTxt }) : null)) : null,\n          cost ? h('div', { class: 'dlc-yg-brow', 'data-k': 'cost' },\n            h('dt', { text: 'Cái giá' }),\n            h('dd', { text: cost })) : null,\n          spot ? h('div', { class: 'dlc-yg-brow', 'data-k': 'spot' },\n            h('dt', { text: 'Điểm rơi' }),\n            h('dd', null, h('code', { text: spot }))) : null)) : null,\n      b.body ? h('div', { class: 'dlc-yg-body' }, kit.sub(b.body)) : null);\n  }\n\n  // ───────── Chính văn: <ending> ─────────\n  function endKindOf(why, by, body) {\n    const head = `${why || ''} ${by || ''}`;\n    if (/chính đạo phân thây|bài phường|vây tiễu|công thẩm|thảo phạt|liên thủ chia chác|danh môn chính phái|trừ ma vệ đạo|hộ thế|nghị hội|hội đồng|正道分尸|牌坊|围剿|公审|讨伐|联手瓜分|名门正派|除魔卫道|护世|议会|委员会合议/iu.test(head)) return 'carve';\n    if (/dưỡng phì|nuôi béo|đâm sau lưng|chí thân|kết nghĩa|sư đồ|kề gối|hiến tế|rượu độc|rút hoàn|róc cốt|đồng minh|trở mặt|养肥|背刺|至亲|结义|师徒|枕边|献祭|毒酒|抽环|剔骨|盟友|翻脸/iu.test(head)) return 'betray';\n    const all = `${head} ${body || ''}`;\n    if (/bài phường|liên thủ|vây tiễu|chia chác|Hải Thần Các|Truyền Linh Tháp|Võ Hồn Điện|đại nghĩa tông môn|trừ ma|牌坊|联手|围剿|瓜分|海神阁|传灵塔|武魂殿|宗门大义|除魔/iu.test(all)) return 'carve';\n    return 'betray';\n  }\n\n  function endingArt(sv, kind, seed) {\n    const r = rnd(seed ^ 0x8d41);\n    if (kind === 'carve') {\n      // Chinh dao phan thay: Kim tuoc giao nhau, luu ly vo\n      const idRay = uid('er'), idGold = uid('eg'), idGlass = uid('egl');\n      const shards = [...Array(16)].map((_, i) => {\n        const a = (i / 16) * Math.PI * 2 + (r() - 0.5) * 0.25;\n        const d = 16 + r() * 48;\n        const cx = 190 + Math.cos(a) * d * 1.15;\n        const cy = 78 + Math.sin(a) * d * 0.68;\n        const s = 4.5 + r() * 6.2;\n        const col = ['#24DFC8', '#FF9B42', '#F7C85A', '#FF4D79', '#FFF1C0'][i % 5];\n        return sv('g', { transform: `translate(${cx.toFixed(1)} ${cy.toFixed(1)}) rotate(${(r() * 360).toFixed(0)})` },\n          sv('polygon', {\n            class: 'ygc-e-shard',\n            points: `0,${(-s).toFixed(1)} ${(s * 0.85).toFixed(1)},${(s * 0.3).toFixed(1)} ${(-s * 0.65).toFixed(1)},${(s * 0.85).toFixed(1)}`,\n            fill: col,\n            style: { '--i': i, '--dx': `${(Math.cos(a) * 28).toFixed(0)}px`, '--dy': `${(Math.sin(a) * 22).toFixed(0)}px` },\n          }));\n      });\n      const rain = [...Array(22)].map((_, i) => {\n        const x = 10 + i * 17.5 + (r() - 0.5) * 6;\n        const y = 8 + r() * 144;\n        const col = ['#FF4D79', '#F7C85A', '#24DFC8', '#FF9B42', '#FAF1E8'][i % 5];\n        return sv('g', { transform: `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(-45 + r() * 90).toFixed(0)})` },\n          sv('path', {\n            class: 'ygc-e-petal',\n            d: 'M0 -5.5 C3.5 -2 4 3 0 6.2 C-4 3 -3.5 -2 0 -5.5 Z',\n            fill: col,\n            style: { '--d': `${(-r() * 5.5).toFixed(2)}s`, '--dx': `${(18 + r() * 24).toFixed(0)}px`, '--dy': `${(34 + r() * 38).toFixed(0)}px` },\n          }));\n      });\n      const goblet = (side) => sv('g', { class: `ygc-e-gob ${side}` },\n        sv('path', { class: 'ear', d: 'M-22 -28 C-30 -26 -30 -14 -20 -12 M22 -28 C30 -26 30 -14 20 -12' }),\n        sv('path', { class: 'body', fill: `url(#${idGold})`, d: 'M-22 -38 C-24 -10 -12 5 0 9 C12 5 24 -10 22 -38 C10 -32 -10 -32 -22 -38 Z' }),\n        sv('path', { class: 'rim', d: 'M-22 -38 Q0 -30 22 -38' }),\n        sv('path', { class: 'band', d: 'M-19 -23 Q0 -17 19 -23' }),\n        sv('polygon', { class: 'gem', points: '0,-20 3.5,-16.5 0,-13 -3.5,-16.5' }),\n        sv('path', { class: 'stem', d: 'M0 9 V36 M-15 40 Q0 32 15 40 Z' }),\n        sv('circle', { class: 'knop', cx: 0, cy: 22, r: 3.4 }),\n        sv('ellipse', { class: 'wine', cx: 0, cy: -34, rx: 18, ry: 3.6 }));\n      return sv('svg', { class: 'dlc-yg-end-art', viewBox: '0 0 380 176', preserveAspectRatio: 'xMidYMid meet', 'aria-hidden': 'true' },\n        sv('defs', null,\n          sv('radialGradient', { id: idRay, cx: '50%', cy: '48%', r: '55%' },\n            sv('stop', { offset: '0%', 'stop-color': '#FFF1C0', 'stop-opacity': '.4' }),\n            sv('stop', { offset: '45%', 'stop-color': '#FF9B42', 'stop-opacity': '.2' }),\n            sv('stop', { offset: '100%', 'stop-color': '#120C14', 'stop-opacity': '0' })),\n          sv('linearGradient', { id: idGold, x1: '0', y1: '0', x2: '1', y2: '1' },\n            sv('stop', { offset: '0%', 'stop-color': '#FFF1C0' }),\n            sv('stop', { offset: '55%', 'stop-color': '#F7C85A' }),\n            sv('stop', { offset: '100%', 'stop-color': '#B66F1A' })),\n          sv('linearGradient', { id: idGlass, x1: '0', y1: '0', x2: '0', y2: '1' },\n            sv('stop', { offset: '0%', 'stop-color': '#94FFF2', 'stop-opacity': '.84' }),\n            sv('stop', { offset: '55%', 'stop-color': '#24DFC8', 'stop-opacity': '.54' }),\n            sv('stop', { offset: '100%', 'stop-color': '#FF4D79', 'stop-opacity': '.62' }))),\n        sv('rect', { x: 0, y: 0, width: 380, height: 176, fill: `url(#${idRay})` }),\n        [...Array(11)].map((_, i) => {\n          const a = (-155 + i * 13) * Math.PI / 180;\n          return sv('path', { class: 'ygc-e-beam', d: `M190 92 L${(190 + Math.cos(a) * 195).toFixed(1)} ${(92 + Math.sin(a) * 160).toFixed(1)}` });\n        }),\n        sv('g', { class: 'ygc-e-chalice' },\n          sv('path', { fill: `url(#${idGlass})`, d: 'M168 54 L188 66 L176 90 L164 76 Z M212 54 L216 76 L202 90 L192 66 Z M182 92 L198 92 L190 120 Z' }),\n          sv('path', { class: 'crack', d: 'M190 42 L185 66 L196 78 L188 98 L193 122 M185 66 L162 72 M196 78 L220 74' })),\n        sv('g', { transform: 'translate(108 112)' }, goblet('l')),\n        sv('g', { transform: 'translate(272 112)' }, goblet('r')),\n        shards,\n        rain);\n    }\n\n    // Duong phi kien huyet: Hoa sen doc khep canh\n    const idHalo = uid('eh'), idPet1 = uid('ep1'), idPet2 = uid('ep2'), idWisp = uid('ew');\n    const motes = [...Array(20)].map((_, i) => {\n      const x = 190 + (r() - 0.5) * 116;\n      const y = 14 + r() * 118;\n      const col = ['#24DFC8', '#FFF1C0', '#FF4D79', '#FF9B42'][i % 4];\n      return sv('g', { transform: `translate(${x.toFixed(1)} ${y.toFixed(1)})` },\n        sv('polygon', {\n          class: 'ygc-e-mote',\n          points: '0,-3.4 2.3,0 0,3.4 -2.3,0',\n          fill: col,\n          style: { '--d': `${(-r() * 4.5).toFixed(2)}s` },\n        }));\n    });\n\n    return sv('svg', { class: 'dlc-yg-end-art', viewBox: '0 0 380 176', preserveAspectRatio: 'xMidYMid meet', 'aria-hidden': 'true' },\n      sv('defs', null,\n        sv('radialGradient', { id: idHalo, cx: '50%', cy: '70%', r: '58%' },\n          sv('stop', { offset: '0%', 'stop-color': '#FF4D79', 'stop-opacity': '.54' }),\n          sv('stop', { offset: '42%', 'stop-color': '#F7C85A', 'stop-opacity': '.24' }),\n          sv('stop', { offset: '75%', 'stop-color': '#24DFC8', 'stop-opacity': '.14' }),\n          sv('stop', { offset: '100%', 'stop-color': '#120C14', 'stop-opacity': '0' })),\n        sv('linearGradient', { id: idPet1, x1: '0', y1: '1', x2: '0', y2: '0' },\n          sv('stop', { offset: '0%', 'stop-color': '#3A0A1B' }),\n          sv('stop', { offset: '48%', 'stop-color': '#D62856' }),\n          sv('stop', { offset: '86%', 'stop-color': '#FF7E5F' }),\n          sv('stop', { offset: '100%', 'stop-color': '#FFF1C0' })),\n        sv('linearGradient', { id: idPet2, x1: '0', y1: '1', x2: '0', y2: '0' },\n          sv('stop', { offset: '0%', 'stop-color': '#1C0814' }),\n          sv('stop', { offset: '52%', 'stop-color': '#FF4D79' }),\n          sv('stop', { offset: '88%', 'stop-color': '#F7C85A' }),\n          sv('stop', { offset: '100%', 'stop-color': '#94FFF2' })),\n        sv('linearGradient', { id: idWisp, x1: '0', y1: '1', x2: '0', y2: '0' },\n          sv('stop', { offset: '0%', 'stop-color': '#FFF1C0' }),\n          sv('stop', { offset: '38%', 'stop-color': '#24DFC8' }),\n          sv('stop', { offset: '72%', 'stop-color': '#FF4D79' }),\n          sv('stop', { offset: '100%', 'stop-color': '#FFF1C0', 'stop-opacity': '.18' }))),\n      sv('rect', { x: 0, y: 0, width: 380, height: 176, fill: `url(#${idHalo})` }),\n      sv('g', { class: 'ygc-e-soul' },\n        sv('path', { class: 'glow', stroke: `url(#${idWisp})`, d: 'M190 124 C170 96 210 72 188 42 C176 24 196 12 190 2' }),\n        sv('path', { class: 'core', stroke: `url(#${idWisp})`, d: 'M190 124 C170 96 210 72 188 42 C176 24 196 12 190 2' }),\n        sv('path', { class: 'silk', d: 'M190 120 C210 94 172 68 196 38 C204 22 184 10 190 3' })),\n      sv('g', { transform: 'translate(190 166)' },\n        sv('ellipse', { class: 'ygc-e-base-ring', cx: 0, cy: 2, rx: 74, ry: 7 }),\n        sv('g', { class: 'ygc-e-jaw l1' },\n          sv('path', { fill: `url(#${idPet1})`, d: 'M0 0 C-74 -18 -114 -84 -54 -132 C-26 -98 -10 -44 0 0 Z' }),\n          sv('path', { class: 'vein', d: 'M-10 -20 Q-56 -60 -52 -118' })),\n        sv('g', { class: 'ygc-e-jaw r1' },\n          sv('path', { fill: `url(#${idPet1})`, d: 'M0 0 C74 -18 114 -84 54 -132 C26 -98 10 -44 0 0 Z' }),\n          sv('path', { class: 'vein', d: 'M10 -20 Q56 -60 52 -118' })),\n        sv('g', { class: 'ygc-e-jaw l2' },\n          sv('path', { fill: `url(#${idPet2})`, d: 'M0 0 C-56 -22 -74 -80 -24 -120 C-8 -84 -2 -40 0 0 Z' }),\n          sv('path', { class: 'vein', d: 'M-6 -20 Q-32 -58 -24 -106' })),\n        sv('g', { class: 'ygc-e-jaw r2' },\n          sv('path', { fill: `url(#${idPet2})`, d: 'M0 0 C56 -22 74 -80 24 -120 C8 -84 2 -40 0 0 Z' }),\n          sv('path', { class: 'vein', d: 'M6 -20 Q32 -58 24 -106' })),\n        sv('path', { class: 'ygc-e-center-p', fill: `url(#${idPet2})`, d: 'M0 0 C-26 -28 -24 -80 0 -108 C24 -80 26 -28 0 0 Z' }),\n        sv('path', { class: 'ygc-e-teeth', d: 'M-22 -44 L-12 -56 L-6 -46 L0 -62 L6 -46 L12 -56 L22 -44' })),\n      motes);\n  }\n\n  function ending(p, kit) {\n    const { h, sv } = kit;\n    const b = parseAsura(p.inner);\n    const endCause = U.metaOf(b.meta, ['Nguyên nhân tử vong', '死因']);\n    const endKiller = U.metaOf(b.meta, ['Kẻ ra tay', '下手']);\n    const kind = endKindOf(endCause, endKiller, b.body);\n    const isCarve = kind === 'carve';\n    return h('section', withPlay(kit, {\n      class: 'dlc-yg dlc-yg-end',\n      'data-kind': kind,\n      'data-writing': p.closed ? null : true,\n    }),\n      h('i', { class: 'dlc-yg-corner tl', 'aria-hidden': 'true' }),\n      h('i', { class: 'dlc-yg-corner tr', 'aria-hidden': 'true' }),\n      h('i', { class: 'dlc-yg-corner bl', 'aria-hidden': 'true' }),\n      h('i', { class: 'dlc-yg-corner br', 'aria-hidden': 'true' }),\n      endingArt(sv, kind, hash(endCause || kind)),\n      h('div', { class: 'dlc-yg-end-k', text: isCarve ? 'Kim Tước Giao Nhau · Mưa Hoa Chia Thịnh Yến' : 'Huyết Liên Khép Cánh · Nuôi Béo Hóa Sương' }),\n      h('h3', { class: 'dlc-yg-end-t', text: isCarve ? 'Chính Đạo Phân Thây' : 'Dưỡng Phì Kiến Huyết' }),\n      (endCause || endKiller) ? h('dl', { class: 'dlc-yg-end-m' },\n        endCause ? [h('dt', { text: 'Nguyên nhân' }), h('dd', { text: endCause })] : null,\n        endKiller ? [h('dt', { text: 'Kẻ ra tay' }), h('dd', { text: endKiller })] : null) : null,\n      b.body ? h('div', { class: 'dlc-yg-body' }, kit.sub(b.body)) : null,\n      h('footer', {\n        class: 'dlc-yg-end-f',\n        text: isCarve\n          ? 'Ván này đã khép · Chén lưu ly vỡ, chén vàng chạm cốc, chư vị cao hiền trong mưa hoa chia nhau xong bàn tiệc mang tên ngươi'\n          : 'Ván này đã khép · Hương sắc đầy bàn đều là mật độc gây mê, khoảnh khắc cự liên khép cánh, ngươi hóa thành tia hồn mang béo bở nhất',\n      }));\n  }\n\n  // ───────── Thanh trạng thái ─────────\n  /** San khau hoa ban Man Da La */\n  function mandalaWebSvg(sv, c) {\n    const ledger = U.list(c['Sổ đen lợi ích'] || c.利益暗账).slice(0, 8);\n    const covet = U.num(c['Nhòm ngó'] ?? c.觊觎, 15);\n    const depthIdx = U.tierOf(thamTramTier, U.num(c['Thâm trầm'] ?? c.城府, 30)).i;\n    const cx = 180, cy = 138;\n    const idBg = uid('wb'), idCore = uid('wc'), idBaseP = uid('wbp');\n    const defs = [\n      sv('radialGradient', { id: idBg, cx: '50%', cy: '50%', r: '50%' },\n        sv('stop', { offset: '0%', 'stop-color': '#FFF1C0', 'stop-opacity': '.38' }),\n        sv('stop', { offset: '42%', 'stop-color': '#FF4D79', 'stop-opacity': '.2' }),\n        sv('stop', { offset: '72%', 'stop-color': '#24DFC8', 'stop-opacity': '.13' }),\n        sv('stop', { offset: '100%', 'stop-color': '#120C14', 'stop-opacity': '0' })),\n      sv('radialGradient', { id: idCore, cx: '42%', cy: '38%', r: '60%' },\n        sv('stop', { offset: '0%', 'stop-color': '#FFF8E2' }),\n        sv('stop', { offset: '55%', 'stop-color': '#F7C85A' }),\n        sv('stop', { offset: '100%', 'stop-color': '#C4771F' })),\n      sv('linearGradient', { id: idBaseP, x1: '0', y1: '1', x2: '0', y2: '0' },\n        sv('stop', { offset: '0%', 'stop-color': '#2B1630', 'stop-opacity': '.55' }),\n        sv('stop', { offset: '65%', 'stop-color': '#F7C85A', 'stop-opacity': '.2' }),\n        sv('stop', { offset: '100%', 'stop-color': '#FFF1C0', 'stop-opacity': '.34' })),\n    ];\n\n    // Dai hoa vang 12 canh + 8 tinh toan\n    const calyx = [...Array(12)].map((_, i) => sv('path', {\n      class: 'ygc-wb-calyx',\n      fill: `url(#${idBaseP})`,\n      d: 'M0 -28 C16 -44 18 -72 0 -92 C-18 -72 -16 -44 0 -28 Z',\n      transform: `rotate(${i * 30 + 15})`,\n    }));\n    const rimStars = [...Array(8)].map((_, i) => {\n      const a = (i * 45) * Math.PI / 180;\n      const col = ['#24DFC8', '#F7C85A', '#FF4D79', '#FF9B42'][i % 4];\n      return sv('polygon', {\n        class: 'ygc-wb-star',\n        points: '0,-3.6 2.8,0 0,3.6 -2.8,0',\n        fill: col,\n        transform: `translate(${(Math.cos(a) * 103).toFixed(1)} ${(Math.sin(a) * 103).toFixed(1)}) rotate(${i * 45})`,\n      });\n    });\n\n    const petalNodes = [];\n    const nameLabels = [];\n    const n = ledger.length;\n    const cut = n >= 6 ? 12 : 16;\n\n    if (n > 0) {\n      const used = new Set();\n      ledger.forEach((item, i) => {\n        const who = item['Nhân vật'] || item.人物 || 'Vô danh';\n        const pose = poseOf(item['Thái độ'] || item.姿态);\n        let idx = hash(who) % GEMS.length;\n        while (used.has(idx) && used.size < GEMS.length) idx = (idx + 1) % GEMS.length;\n        used.add(idx);\n        const [g1, g2, gDark] = GEMS[idx];\n        const deg = n === 2 ? (i === 0 ? -135 : -45) : -90 + (i * 360) / n;\n        const rad = deg * Math.PI / 180;\n        const pid = uid('wp');\n        const tipCol = pose.k === 'brink' || pose.k === 'torn' ? '#FF94AE' : pose.k === 'trap' ? '#94FFF2' : g2;\n        const midCol = pose.k === 'brink' ? '#FF4D79' : pose.k === 'torn' ? '#E82452' : g1;\n        defs.push(sv('linearGradient', { id: pid, x1: '0', y1: '1', x2: '0', y2: '0' },\n          sv('stop', { offset: '0%', 'stop-color': gDark, 'stop-opacity': '.95' }),\n          sv('stop', { offset: '46%', 'stop-color': midCol, 'stop-opacity': '.92' }),\n          sv('stop', { offset: '86%', 'stop-color': tipCol, 'stop-opacity': '.98' }),\n          sv('stop', { offset: '100%', 'stop-color': '#FAF1E8', 'stop-opacity': '1' })));\n\n        const shapeD = pose.k === 'brink'\n          ? 'M0 -24 C16 -34 23 -48 16 -56 L25 -64 L15 -71 L21 -80 L0 -95 L-21 -80 L-15 -71 L-25 -64 L-16 -56 C-23 -48 -16 -34 0 -24 Z'\n          : pose.k === 'torn'\n            ? 'M0 -24 C18 -35 25 -58 14 -83 L4 -66 L0 -93 L-4 -66 L-14 -83 C-25 -58 -18 -35 0 -24 Z'\n            : 'M0 -24 C21 -36 26 -68 0 -92 C-26 -68 -21 -36 0 -24 Z';\n\n        const extras = [];\n        if (pose.k === 'trap') {\n          extras.push(\n            sv('path', { class: 'ygc-wb-venom', d: 'M0 -28 Q4 -48 0 -85 M0 -46 Q10 -56 12 -68 M0 -54 Q-10 -62 -11 -72' }),\n            sv('circle', { class: 'ygc-wb-vdot', cx: 0, cy: -75, r: 2.3 }),\n            sv('circle', { class: 'ygc-wb-vdot', cx: 8.5, cy: -60, r: 1.6 }),\n            sv('circle', { class: 'ygc-wb-vdot', cx: -8.5, cy: -64, r: 1.6 }));\n        } else if (pose.k === 'brink' || pose.k === 'torn') {\n          extras.push(\n            sv('path', { class: 'ygc-wb-spine', d: 'M0 -28 V-85 M0 -48 L12 -58 M0 -48 L-12 -58 M0 -64 L10 -74 M0 -64 L-10 -74' }),\n            sv('g', { transform: 'translate(0 -101)' },\n              sv('g', { class: 'ygc-wb-dew', style: { '--i': i } },\n                sv('path', { d: 'M0 -5 C3 -1 3.2 2.5 0 4.8 C-3.2 2.5 -3 -1 0 -5 Z' }))));\n        } else {\n          extras.push(\n            sv('path', { class: 'ygc-wb-vein', d: 'M0 -28 V-83 M0 -50 Q8 -60 10 -68 M0 -50 Q-8 -60 -10 -68' }),\n            sv('circle', { class: 'ygc-wb-gdot', cx: 0, cy: -75, r: 1.8 }));\n        }\n\n        petalNodes.push(sv('g', {\n          class: 'ygc-wb-petal',\n          'data-pose': pose.k,\n          transform: `rotate(${(deg + 90).toFixed(1)})`,\n          style: { '--g1': g1, '--g2': tipCol, '--pc': pose.c, '--i': i },\n        },\n          sv('path', { class: 'ygc-wb-pfill', d: shapeD, fill: `url(#${pid})` }),\n          extras));\n\n        const lx = cx + Math.cos(rad) * 126;\n        const ly = cy + Math.sin(rad) * 120;\n        const anchor = Math.cos(rad) > 0.35 ? 'start' : Math.cos(rad) < -0.35 ? 'end' : 'middle';\n        const safeX = Math.max(18, Math.min(342, lx));\n        const safeY = Math.max(15, Math.min(264, ly + (Math.sin(rad) > 0.6 ? 5 : Math.sin(rad) < -0.8 ? -3 : 2)));\n        nameLabels.push(sv('text', {\n          class: 'ygc-wb-name',\n          'data-pose': pose.k,\n          x: safeX.toFixed(1),\n          y: safeY.toFixed(1),\n          'text-anchor': anchor,\n          style: { '--g2': tipCol, '--pc': pose.c },\n        }, who.length > cut ? who.slice(0, cut) + '…' : who));\n      });\n    }\n\n    const innerGuard = [...Array(8)].map((_, i) => sv('path', {\n      class: 'ygc-wb-in',\n      d: 'M0 -13 C6 -19 7 -30 0 -38 C-7 -30 -6 -19 0 -13 Z',\n      transform: `rotate(${i * 45})`,\n    }));\n    const wards = [...Array(depthIdx + 1)].map((_, i) => sv('circle', {\n      class: 'ygc-wb-ward',\n      r: 19 + i * 4.5,\n      style: { '--i': i },\n    }));\n\n    return sv('svg', { class: 'dlc-ygp-web', viewBox: '0 0 360 272', 'aria-hidden': 'true' },\n      sv('defs', null, defs),\n      sv('g', { transform: `translate(${cx} ${cy})` },\n        sv('circle', { class: 'ygc-wb-halo', r: 112, fill: `url(#${idBg})` }),\n        sv('g', { class: 'ygc-wb-rot-slow' },\n          sv('circle', { class: 'ygc-wb-rim1', r: 103 }),\n          sv('circle', { class: 'ygc-wb-rim2', r: 80 }),\n          calyx,\n          rimStars),\n        sv('g', { class: 'ygc-wb-petals' }, petalNodes),\n        covet >= 70 ? sv('circle', { class: 'ygc-wb-danger', r: 44 }) : null,\n        wards,\n        sv('g', { class: 'ygc-wb-rot-rev' }, innerGuard),\n        sv('polygon', { class: 'ygc-wb-you', points: '0,-16 11.3,-11.3 16,0 11.3,11.3 0,16 -11.3,11.3 -16,0 -11.3,-11.3', fill: `url(#${idCore})` }),\n        sv('text', { class: 'ygc-wb-you-t', x: 0, y: 4, 'text-anchor': 'middle' }, 'Ngươi')),\n      !n ? sv('text', { class: 'ygc-wb-empty', x: cx, y: 260, 'text-anchor': 'middle' }, 'Thịnh yến mới mở · Chưa ghi tên khách') : null,\n      nameLabels);\n  }\n\n  /** Kim tuoc do Nhom ngo */\n  function covetGoblet(h, sv, v) {\n    const x = U.clamp(v, 0, 100);\n    const tier = U.tierOf(nhomNgoTier, x);\n    const hot = x >= 70;\n    const mid = x >= 45;\n    const clipId = uid('gobc'), goldId = uid('gobg'), liqId = uid('gobl');\n    const liqY = (58 - (x / 100) * 43).toFixed(1);\n    const tiersAsc = nhomNgoTier.slice().reverse();\n\n    return h('div', { class: 'dlc-ygp-gob', 'data-hot': hot ? true : null, 'data-mid': mid ? true : null },\n      sv('svg', { class: 'dlc-ygp-gob-svg', viewBox: '0 0 216 94', 'aria-hidden': 'true' },\n        sv('defs', null,\n          sv('clipPath', { id: clipId },\n            sv('path', { d: 'M24 14 C23 40 35 55 54 58 C73 55 85 40 84 14 Z' })),\n          sv('linearGradient', { id: goldId, x1: '0', y1: '0', x2: '1', y2: '1' },\n            sv('stop', { offset: '0%', 'stop-color': '#FFF1C0' }),\n            sv('stop', { offset: '50%', 'stop-color': '#F7C85A' }),\n            sv('stop', { offset: '100%', 'stop-color': '#B8721E' })),\n          sv('linearGradient', { id: liqId, x1: '0', y1: '0', x2: '0', y2: '1' },\n            sv('stop', { offset: '0%', 'stop-color': hot ? '#FF94AE' : mid ? '#8FFFF0' : '#FFF1C0' }),\n            sv('stop', { offset: '42%', 'stop-color': hot ? '#FF4D79' : mid ? '#24DFC8' : '#F7C85A' }),\n            sv('stop', { offset: '100%', 'stop-color': hot ? '#7A0E32' : mid ? '#0B5C55' : '#A45B18' }))),\n        sv('path', { class: 'ygc-gb-ear', stroke: `url(#${goldId})`, d: 'M24 20 C12 20 11 36 25 38 M84 20 C96 20 97 36 83 38' }),\n        sv('path', { class: 'ygc-gb-back', d: 'M24 14 C23 40 35 55 54 58 C73 55 85 40 84 14 Z' }),\n        sv('g', { 'clip-path': `url(#${clipId})` },\n          sv('g', { transform: `translate(0 ${liqY})` },\n            sv('path', { class: 'ygc-gb-wave w1', fill: `url(#${liqId})`, d: 'M-20 2 Q-2 -4 16 2 T52 2 T88 2 T124 2 V68 H-20 Z' }),\n            sv('path', { class: 'ygc-gb-wave w2', d: 'M-20 4 Q0 0 20 4 T60 4 T100 4 T140 4' })),\n          x >= 15 ? [38, 52, 65, 46].map((bx, i) => sv('circle', {\n            class: 'ygc-gb-bub',\n            cx: bx,\n            cy: 52 - i * 4,\n            r: (1.2 + (i % 2) * 0.7).toFixed(1),\n            style: { '--d': `${(-i * 0.7).toFixed(2)}s` },\n          })) : null),\n        sv('path', { class: 'ygc-gb-rim', stroke: `url(#${goldId})`, d: 'M20 14 H88 M24 14 C23 40 35 55 54 58 C73 55 85 40 84 14' }),\n        sv('path', { class: 'ygc-gb-fili', d: 'M27 25 Q54 32 81 25 M31 40 Q54 46 77 40' }),\n        sv('path', { class: 'ygc-gb-stem', stroke: `url(#${goldId})`, d: 'M54 58 V82 M46 69 H62 M34 86 Q54 78 74 86 Z' }),\n        sv('polygon', { class: 'ygc-gb-knop', points: '54,64 59,69 54,74 49,69' }),\n        hot ? sv('g', { class: 'ygc-gb-spill' },\n          sv('path', { d: 'M82 14 C86 24 85 32 84 38' }),\n          sv('path', { class: 'drop', d: 'M84 44 C86.5 48 86.5 51.5 84 53.5 C81.5 51.5 81.5 48 84 44 Z' })) : null,\n        tiersAsc.map(([at, name], i) => {\n          const y = 78 - i * 15.5;\n          const active = i <= tier.i;\n          const cur = name === tier.name;\n          return sv('g', { class: 'ygc-gb-tk', 'data-on': active ? true : null, 'data-cur': cur ? true : null },\n            sv('rect', { class: 'bar', x: 108, y: (y - 5).toFixed(1), width: cur ? 18 : 12, height: 6 }),\n            sv('text', { class: 'lbl', x: 132, y: (y + 1).toFixed(1) }, name),\n            sv('text', { class: 'num', x: 212, y: (y + 1).toFixed(1), 'text-anchor': 'end' }, String(at)));\n        })));\n  }\n\n  /** Trong liem luu ly do Tham tram */\n  function depthScreens(h, sv, v) {\n    const x = U.clamp(v, 0, 100);\n    const tier = U.tierOf(thamTramTier, x);\n    const tiersAsc = thamTramTier.slice().reverse();\n    const hues = [\n      ['#FAF1E8', '#F7C85A'],\n      ['#FFD7A3', '#FF9B42'],\n      ['#94FFF2', '#24DFC8'],\n      ['#FFA8BE', '#FF4D79'],\n      ['#FFF1C0', '#C97EFF'],\n    ];\n    return h('div', { class: 'dlc-ygp-screens-wrap' },\n      h('div', { class: 'dlc-ygp-screens', 'aria-hidden': 'true' },\n        tiersAsc.map(([, name], i) => {\n          const on = i <= tier.i;\n          const cur = name === tier.name;\n          const [cHi, cLo] = hues[i];\n          const gid = uid('scr');\n          return h('div', {\n            class: 'dlc-ygp-scr',\n            'data-on': on ? true : null,\n            'data-cur': cur ? true : null,\n            style: { '--s1': cHi, '--s2': cLo, '--i': i },\n          },\n            sv('svg', { viewBox: '0 0 44 62', class: 'dlc-ygp-scr-svg' },\n              sv('defs', null,\n                sv('linearGradient', { id: gid, x1: '0', y1: '0', x2: '0', y2: '1' },\n                  sv('stop', { offset: '0%', 'stop-color': cHi, 'stop-opacity': on ? '.42' : '.06' }),\n                  sv('stop', { offset: '55%', 'stop-color': cLo, 'stop-opacity': on ? '.28' : '.04' }),\n                  sv('stop', { offset: '100%', 'stop-color': '#120C14', 'stop-opacity': '.88' }))),\n              sv('path', { class: 'glass', fill: `url(#${gid})`, d: 'M3 10 Q22 2 41 10 V59 H3 Z' }),\n              sv('path', { class: 'frame', d: 'M3 10 Q22 2 41 10 V59 H3 Z M7 14 Q22 8 37 14 V55 H7 Z' }),\n              sv('path', { class: 'lat', d: 'M22 10 V55 M7 32 H37 M22 20 L31 32 L22 44 L13 32 Z' }),\n              on ? sv('circle', { class: 'jewel', cx: 22, cy: 32, r: 3.4 }) : null,\n              i >= 2 && on ? sv('path', { class: 'lat2', d: 'M13 20 L31 44 M31 20 L13 44' }) : null),\n            h('span', { class: 'dlc-ygp-scr-t', text: name.split(' ').slice(0, 2).join(' ') }));\n        })),\n      h('div', { class: 'dlc-ygp-bar', style: { '--v': `${x}%` } },\n        h('i', { class: 'dlc-ygp-bar-fill' }),\n        h('i', { class: 'dlc-ygp-bar-m' })),\n      h('div', { class: 'dlc-ygp-ticks', 'aria-hidden': 'true' },\n        tiersAsc.map(([at, name]) => [\n          h('i', { style: { '--x': `${at}%` } }),\n          h('span', { style: { '--x': `${at}%` }, 'data-at': at, 'data-on': name === tier.name ? true : null, text: name }),\n        ])));\n  }\n\n  /** Hoa tien an ghi giai doan am cuc */\n  function stageGlyph(sv, stg) {\n    const k = stg.k;\n    return sv('svg', { class: 'dlc-ygp-sg', viewBox: '0 0 22 22', 'data-st': k, style: { '--sc': stg.c, '--sc2': stg.c2 }, 'aria-hidden': 'true' },\n      k === 'net' ? [\n        sv('path', { d: 'M11 2 L14 8 L20 11 L14 14 L11 20 L8 14 L2 11 L8 8 Z' }),\n        sv('circle', { class: 'c', cx: 11, cy: 11, r: 2.6 }),\n      ] : k === 'break' ? [\n        sv('path', { d: 'M3 16 L19 6 M5 7 C9 9 11 12 9 16 M17 15 C13 13 11 10 13 6' }),\n      ] : k === 'done' ? [\n        sv('path', { d: 'M5 4 H17 L15 11 C14 14 12.5 15 11 15 C9.5 15 8 14 7 11 Z M11 15 V19 M7 19 H15' }),\n      ] : [\n        sv('path', { d: 'M11 3 C15 7 16 12 11 18 C6 12 7 7 11 3 Z' }),\n        sv('circle', { class: 'c', cx: 11, cy: 11, r: 2 }),\n      ]);\n  }\n\n  function page(st, kit) {\n    const { h, sv } = kit;\n    const c = U.coreOf(st) || {};\n    const nhomNgo = U.num(c['Nhòm ngó'] ?? c.觊觎, 15);\n    const thamTram = U.num(c['Thâm trầm'] ?? c.城府, 30);\n    const ledger = U.list(c['Sổ đen lợi ích'] || c.利益暗账);\n    const plots = U.list(c['Ám cục'] || c.暗局).slice().reverse();\n    const rawWorld = c['Trạng thái thế đạo'] || c.世道状态 || 'Tông môn hắc mạc';\n    const world = WORLD_ALIAS[rawWorld] || rawWorld;\n    const endObj = c['Kết cục'] || c.结局 || {};\n    const endC = endObj['Nguyên nhân tử vong'] || endObj.死因 || '', endK = endObj['Kẻ ra tay'] || endObj.下手 || '';\n    const end = U.ended(c) ? endKindOf(endC, endK, '') : null;\n\n    const vergeWho = ledger.filter((x) => { const ps = poseOf(x['Thái độ'] || x.姿态); return ps.k === 'brink' || ps.k === 'torn'; }).map((x) => x['Nhân vật'] || x.人物).filter(Boolean);\n    const warn = [];\n    if (!end && nhomNgo >= 90) warn.push('Thập diện mai đao: Mật độc đã tràn miệng chén vàng, mãn tọa quý khách đang chờ ngươi nâng ly sơ hở.');\n    else if (!end && nhomNgo >= 70) warn.push('Cừu béo chờ thịt: Quân bài trên người ngươi tỏa hương chói mắt, vô số gai độc trong tối đang lặng lẽ khép lại.');\n    if (!end && vergeWho.length) warn.push(`Gai độc lộ mũi: ${vergeWho.join(', ')} đã khó kìm lòng trở mặt, dưới cánh hoa lộ rõ gai bạc lạnh.`);\n    if (!end && thamTram < 20 && nhomNgo >= 45) warn.push('Mặt mộc phó yến: Ôm ngọc quý mà không rèm che chở, dễ trở thành món chính bị hạ đao đầu tiên.');\n\n    return h('div', { class: 'dlc-ygp', 'data-m': kit.motion || 'full', 'data-cv': U.tierOf(nhomNgoTier, nhomNgo).i },\n      end ? h('div', { class: 'dlc-ygp-end', 'data-kind': end },\n        h('b', { text: end === 'carve' ? 'Chính Đạo Phân Thây' : 'Dưỡng Phì Kiến Huyết' }),\n        h('span', { text: `${endC}${endK ? ' · ' + endK : ''}` })) : null,\n      h('header', { class: 'dlc-ygp-top' },\n        h('div', { class: 'dlc-ygp-k', text: 'Cốt lõi tự sự · Bình Phong Bách Hoa Độc Yến' }),\n        h('h4', null, 'Y Quan Tu La', h('small', { text: ' · Giai Vi Lợi Vãng' })),\n        h('div', { class: 'dlc-ygp-world' },\n          h('b', { text: world }),\n          h('span', { text: WORLD[world] || INFO['Dẫn nhập'] || '' }))),\n      warn.length ? h('div', { class: 'dlc-ygp-warn' }, warn.map((x) => h('p', { text: x }))) : null,\n      h('div', { class: 'dlc-ygp-stage' },\n        mandalaWebSvg(sv, c)),\n      h('section', { class: 'dlc-ygp-meters' },\n        h('div', { class: 'dlc-ygp-m', 'data-k': 'covet' },\n          h('div', { class: 'dlc-ygp-v', 'data-k': 'covet' },\n            h('span', { text: 'Nhòm ngó' }),\n            h('b', { text: String(nhomNgo) }),\n            h('em', { text: c['Bậc nhòm ngó'] || c.觊觎档位 || U.tierOf(nhomNgoTier, nhomNgo).name })),\n          covetGoblet(h, sv, nhomNgo)),\n        h('div', { class: 'dlc-ygp-m', 'data-k': 'depth' },\n          h('div', { class: 'dlc-ygp-v', 'data-k': 'depth' },\n            h('span', { text: 'Thâm trầm' }),\n            h('b', { text: String(thamTram) }),\n            h('em', { text: c['Bậc thâm trầm'] || c.城府档位 || U.tierOf(thamTramTier, thamTram).name })),\n          depthScreens(h, sv, thamTram))),\n      h('section', { class: 'dlc-ygp-sec' },\n        h('h5', null, 'Sổ Đen Lợi Ích · Hoa Tiễn Dát Vàng', h('span', { text: `${ledger.length}/8` })),\n        ledger.length ? h('ul', { class: 'dlc-ygp-slips' }, ledger.map((x, idx) => {\n          const who = x['Nhân vật'] || x.人物 || 'Vô danh';\n          const pose = poseOf(x['Thái độ'] || x.姿态 || 'Nuôi béo chờ thời');\n          const poseName = pose.name;\n          const lFace = x['Bề ngoài'] || x.表面 || 'Ôn hòa tiếp đãi', lPlot = x['Mưu đồ'] || x.图谋, lChip = x['Quân bài'] || x.筹码;\n          const [g1, g2] = gemOf(who, idx);\n          return h('li', {\n            class: 'dlc-ygp-slip',\n            'data-pose': pose.k,\n            style: { '--pc': pose.c, '--pc2': pose.c2, '--pbg': pose.bg, '--g1': g1, '--g2': g2 },\n          },\n            h('div', { class: 'dlc-ygp-slip-top' },\n              floralCrest(sv, who, pose, 'dlc-yg-crest dlc-ygp-screst'),\n              h('div', { class: 'dlc-ygp-sid' },\n                h('b', { class: 'dlc-ygp-swho', text: who }),\n                h('span', { class: 'dlc-ygp-sface', text: `“${lFace}”` })),\n              h('em', { class: 'dlc-ygp-spose', text: poseName })),\n            h('div', { class: 'dlc-ygp-slip-bot' },\n              lPlot ? h('p', { class: 'dlc-ygp-splot' }, h('i', { text: 'Mưu' }), lPlot) : null,\n              lChip ? h('p', { class: 'dlc-ygp-schip' }, h('i', { text: 'Mồi' }), lChip) : null));\n        })) : h('p', { class: 'dlc-ygp-none', text: 'Hoa tiễn còn trống, tân khách trên tiệc chưa lộ ra giá ngầm.' })),\n      h('section', { class: 'dlc-ygp-sec' },\n        h('h5', null, 'Ám Cục Lục · Thiếp Đêm Dạ Yến', h('span', { text: `${plots.length}/6` })),\n        plots.length ? h('ul', { class: 'dlc-ygp-plots' }, plots.map((x) => {\n          const pSt = x['Giai đoạn'] || x.阶段, pName = x['Tên gọi'] || x.名称 || 'Ám cục vô danh', pActor = x['Chủ mưu'] || x['Kẻ chủ mưu'] || x.主谋, pTarget = x['Mục tiêu'] || x.目标;\n          const stg = stageOf(pSt);\n          return h('li', { 'data-st': stg.k, style: { '--sc': stg.c, '--sc2': stg.c2 } },\n            stageGlyph(sv, stg),\n            h('div', null,\n              h('div', { class: 'dlc-ygp-phd' },\n                h('b', { text: pName }),\n                h('em', { text: stg.txt })),\n              (pActor || pTarget) ? h('p', { class: 'dlc-ygp-pmeta' },\n                pActor ? h('span', null, h('i', { text: 'Chủ mưu' }), pActor) : null,\n                pTarget ? h('span', null, h('i', { text: 'Mục tiêu' }), pTarget) : null) : null));\n        })) : h('p', { class: 'dlc-ygp-none', text: 'Ánh đèn phẳng lặng, chưa dò ra sát cục thành hình.' })));\n  }\n\n  /** Thanh day: Sen doc mini + Nhom ngo · Tham tram */\n  function dock(st, kit) {\n    const c = U.coreOf(st) || {};\n    const nhomNgo = U.num(c['Nhòm ngó'] ?? c.觊觎, 15);\n    const thamTram = U.num(c['Thâm trầm'] ?? c.城府, 30);\n    const verge = U.list(c['Sổ đen lợi ích'] || c.利益暗账).some((x) => { const k = poseOf(x['Thái độ'] || x.姿态).k; return k === 'brink' || k === 'torn'; });\n    const alert = !U.ended(c) && (nhomNgo >= 70 || verge);\n    const world = WORLD_ALIAS[c['Trạng thái thế đạo'] || c.世道状态] || c['Trạng thái thế đạo'] || 'Tông môn hắc mạc';\n    return kit.h('span', {\n      class: 'dlc-ygd',\n      'data-m': kit.motion || 'full',\n      'data-alert': alert ? true : null,\n      'data-end': U.ended(c) ? true : null,\n      title: `Y Quan Tu La · ${world} · Nhòm ngó ${nhomNgo} (${c['Bậc nhòm ngó'] || c.觊觎档位 || U.tierOf(nhomNgoTier, nhomNgo).name}) · Thâm trầm ${thamTram} (${c['Bậc thâm trầm'] || c.城府档位 || U.tierOf(thamTramTier, thamTram).name})`,\n    },\n      kit.sv('svg', { class: 'dlc-ygd-ic', viewBox: '-13 -13 26 26', 'aria-hidden': 'true' },\n        [0, 60, 120, 180, 240, 300].map((a) => kit.sv('path', {\n          class: 'o',\n          d: 'M0 -2 C3.8 -5 4.4 -9.6 0 -11.8 C-4.4 -9.6 -3.8 -5 0 -2 Z',\n          transform: `rotate(${a})`,\n        })),\n        [30, 90, 150, 210, 270, 330].map((a) => kit.sv('path', {\n          class: 'i',\n          d: 'M0 -1.5 C2.6 -4 2.8 -7.4 0 -9.4 C-2.8 -7.4 -2.6 -4 0 -1.5 Z',\n          transform: `rotate(${a})`,\n        })),\n        kit.sv('polygon', { class: 'c', points: '0,-3.2 2.8,0 0,3.2 -2.8,0' })),\n      kit.h('b', { 'data-k': 'c', text: String(nhomNgo) }),\n      kit.h('i', { text: '·' }),\n      kit.h('b', { 'data-k': 'd', text: String(thamTram) }));\n  }\n\n  /** Nhom ngo >= 70 hoac Sap tro mat -> <html data-dlc-asura=\"1\">, >= 90 -> \"2\" */\n  function apply(st, doc) {\n    const root = doc && doc.documentElement;\n    if (!root) return;\n    const c = st && U.coreOf(st);\n    if (st && U.mine(st) && !U.ended(c)) {\n      const covet = U.num(c && (c['Nhòm ngó'] ?? c.觊觎), 0);\n      const verge = U.list(c && (c['Sổ đen lợi ích'] || c.利益暗账)).some((x) => { const k = poseOf(x['Thái độ'] || x.姿态).k; return k === 'brink' || k === 'torn'; });\n      if (covet >= 90) { root.setAttribute('data-dlc-asura', '2'); return; }\n      if (covet >= 70 || verge) { root.setAttribute('data-dlc-asura', '1'); return; }\n    }\n    root.removeAttribute('data-dlc-asura');\n  }\n\n  const P = '#chat .last_mes .mes_text[data-dlp-theme]';\n  const css = `\n.dlc-yg,.dlc-ygp,.dlc-ygd{\n  --yg-ink:#120C14;--yg-ink2:#1D1320;--yg-ink3:#29192D;\n  --yg-gold:#F7C85A;--yg-gold2:#FFF1C0;--yg-gold3:#C98727;\n  --yg-jade:#24DFC8;--yg-jade2:#94FFF2;--yg-jade3:#0E6B63;\n  --yg-rose:#FF4D79;--yg-rose2:#FFA6BC;--yg-rose3:#8F1437;\n  --yg-amb:#FF9B42;--yg-amb2:#FFD6A0;\n  --yg-silk:#FAF1E8;--yg-silk2:#DBC6B8;--yg-sil:#E6F2FA}\n.dlc-yg{position:relative;isolation:isolate;overflow:hidden;container-type:inline-size;margin:1.2em 0;color:var(--yg-silk);font-family:var(--dlp-serif,serif);box-sizing:border-box;\n  background:\n    radial-gradient(88% 58% at 14% 0%,rgba(247,200,90,.22),transparent 62%),\n    radial-gradient(76% 52% at 88% 12%,rgba(255,77,121,.18),transparent 60%),\n    radial-gradient(82% 58% at 50% 100%,rgba(36,223,200,.16),transparent 65%),\n    linear-gradient(176deg,var(--yg-ink3),var(--yg-ink2) 44%,var(--yg-ink));\n  box-shadow:inset 0 0 0 1px rgba(247,200,90,.38),inset 0 0 28px rgba(18,12,20,.65);\n  --dlp-on:var(--yg-silk);--dlp-on2:var(--yg-silk2);--dlp-on-line:rgba(247,200,90,.28)}\n.dlc-yg::before{content:'';position:absolute;left:0;right:0;top:0;height:2px;z-index:6;\n  background:linear-gradient(90deg,var(--yg-gold3),var(--yg-gold2) 22%,var(--yg-jade) 44%,var(--yg-rose) 62%,var(--yg-amb) 80%,var(--yg-gold2))}\n.dlc-yg::after{content:'';position:absolute;left:0;right:0;bottom:0;height:1px;z-index:6;\n  background:linear-gradient(90deg,transparent,rgba(247,200,90,.55) 26%,rgba(36,223,200,.52) 50%,rgba(255,77,121,.48) 74%,transparent)}\n[data-dlp-surface=light] .dlc-yg{box-shadow:0 8px 26px rgba(22,10,28,.28),inset 0 0 0 1px rgba(212,150,48,.72)}\n.dlc-yg-corner{position:absolute;width:12px;height:12px;z-index:6;pointer-events:none;border:1.5px solid var(--yg-gold)}\n.dlc-yg-corner.tl{left:5px;top:5px;border-right:none;border-bottom:none}\n.dlc-yg-corner.tr{right:5px;top:5px;border-left:none;border-bottom:none}\n.dlc-yg-corner.bl{left:5px;bottom:5px;border-right:none;border-top:none}\n.dlc-yg-corner.br{right:5px;bottom:5px;border-left:none;border-top:none}\n.dlc-yg-body{position:relative;z-index:3;padding:11px 16px 16px;border-top:1px solid rgba(247,200,90,.2);\n  background:linear-gradient(180deg,rgba(18,12,20,.46),rgba(18,12,20,.2));line-height:1.86;color:var(--yg-silk)}\n.dlc-yg-body>:first-child{margin-top:0}.dlc-yg-body>:last-child{margin-bottom:0}\n\n/* Anh nen + canh hoa phat sang */\n.dlc-yg-atm{position:absolute;inset:0;z-index:0;pointer-events:none;overflow:hidden}\n.dlc-yg-bokeh{position:absolute;inset:0;width:100%;height:100%}\n.ygc-orb{transform-box:fill-box;transform-origin:center}\n.dlc-yg-petals{position:absolute;inset:0}\n.ygc-petal{position:absolute;overflow:visible;opacity:.58;filter:drop-shadow(0 0 4px var(--c));transform:rotate(var(--rot))}\n.ygc-petal path{fill:var(--c);fill-opacity:.84;stroke:#FFF1C0;stroke-width:.45}\n.dlc-yg-folds{position:absolute;inset:0;z-index:1;pointer-events:none;display:grid;grid-template-columns:repeat(4,1fr)}\n.dlc-yg-folds i{border-right:1px solid rgba(247,200,90,.11);box-shadow:1px 0 0 rgba(10,5,14,.55)}\n\n/* Hoa dien an luu ly */\n.dlc-yg-crest{display:block;overflow:visible;flex:none;filter:drop-shadow(0 0 6px color-mix(in srgb,var(--g1) 46%,transparent))}\n.ygc-cr-halo{fill:rgba(18,12,20,.6);stroke:var(--yg-gold);stroke-width:.85;stroke-dasharray:3 2}\n.ygc-cr-p{stroke:var(--yg-gold2);stroke-width:.65}\n.ygc-cr-barbs .ygc-cr-b{fill:var(--yg-sil);stroke:var(--pc);stroke-width:.55}\n.ygc-cr-core{fill:var(--pc);stroke:var(--yg-gold2);stroke-width:.75}\n.ygc-cr-dot{fill:var(--yg-gold2)}\n\n/* ───── <scheme>: Binh phong bach hoa ───── */\n.dlc-yg-screen-hd{position:relative;z-index:3;padding:13px 16px 10px;\n  background:\n    radial-gradient(70% 110% at 12% 0%,rgba(255,241,192,.22),transparent 70%),\n    linear-gradient(180deg,rgba(247,200,90,.15),rgba(255,155,66,.06) 65%,rgba(18,12,20,.22))}\n.dlc-yg-mhd{display:grid;grid-template-columns:36px minmax(0,1fr) auto;gap:10px;align-items:center}\n.dlc-yg-mhd .dlc-yg-crest{width:36px;height:36px}\n.dlc-yg-mk{display:block;font-size:10.5px;letter-spacing:.28em;color:var(--yg-gold)}\n.dlc-yg-who{display:block;margin-top:1px;font-size:16px;letter-spacing:.1em;color:var(--yg-gold2);text-shadow:0 0 12px rgba(247,200,90,.38)}\n.dlc-yg-pose{font-style:normal;font-size:11px;letter-spacing:.16em;padding:3px 9px;color:var(--pc2);background:var(--pbg);\n  border:1px solid color-mix(in srgb,var(--pc) 75%,var(--yg-gold2));box-shadow:0 0 10px color-mix(in srgb,var(--pc) 28%,transparent)}\n.dlc-yg-face{margin:9px 0 2px;padding:7px 12px;font-size:clamp(14.5px,4cqw,16.5px);line-height:1.6;color:var(--yg-silk);letter-spacing:.04em;\n  background:linear-gradient(90deg,rgba(250,241,232,.12),rgba(247,200,90,.06) 60%,transparent);\n  border-left:2px solid var(--yg-gold2)}\n.dlc-yg-scheme[data-writing] .dlc-yg-mhd::after{content:'……';color:var(--yg-gold2);font-size:12px}\n\n.dlc-yg-fili-div{position:relative;z-index:3;display:block;width:100%;height:14px;overflow:visible}\n.dlc-yg-fili-div .line{fill:none;stroke-width:1.3}\n.dlc-yg-fili-div .sub{fill:none;stroke:rgba(247,200,90,.28);stroke-width:.75}\n.dlc-yg-fili-div .gem{fill:var(--yg-jade);stroke:var(--yg-gold2);stroke-width:.85}\n.dlc-yg-fili-div .dot{fill:var(--yg-gold2)}\n\n/* Tam binh phong: Quan bai - Doc lien - Muu do */\n.dlc-yg-triptych{position:relative;z-index:3;display:grid;grid-template-columns:minmax(0,1fr) minmax(186px,228px) minmax(0,1fr);gap:12px;align-items:center;padding:8px 15px 14px}\n.dlc-yg-scheme:not([data-has-chip]) .dlc-yg-triptych{grid-template-columns:minmax(186px,236px) minmax(0,1fr)}\n@container (max-width:520px){\n  .dlc-yg-triptych,.dlc-yg-scheme:not([data-has-chip]) .dlc-yg-triptych{grid-template-columns:1fr;gap:10px;padding:8px 14px 12px}\n  .dlc-yg-lotus-stage{order:-1}}\n.dlc-yg-lotus-stage{display:flex;flex-direction:column;align-items:center;justify-content:center}\n.dlc-yg-scale{display:block;width:100%;max-width:226px;height:auto;overflow:visible;filter:drop-shadow(0 6px 18px rgba(10,4,14,.68))}\n.ygc-lt-halo-rot,.ygc-lt-outer,.ygc-lt-mid,.ygc-lt-inner,.ygc-lt-thorns,.ygc-lt-heart{transform-origin:0 0}\n.ygc-lt-ring1{fill:none;stroke:rgba(247,200,90,.44);stroke-width:.95;stroke-dasharray:5 3}\n.ygc-lt-ring2{fill:none;stroke:rgba(36,223,200,.28);stroke-width:.85;stroke-dasharray:2 4}\n.ygc-lt-ray{stroke:rgba(255,241,192,.38);stroke-width:.8}\n.ygc-lt-gem{stroke:#120C14;stroke-width:.6}\n.ygc-lt-po-fill{stroke:var(--yg-gold2);stroke-width:.95;stroke-linejoin:round}\n.ygc-lt-po-arch{fill:none;stroke:rgba(255,241,192,.48);stroke-width:.65}\n.ygc-lt-po-vein{fill:none;stroke:rgba(130,62,22,.42);stroke-width:.7}\n.ygc-lt-pm-fill{stroke:var(--yg-gold);stroke-width:.85;stroke-linejoin:round}\n.ygc-lt-pm-vein{fill:none;stroke:rgba(255,241,192,.58);stroke-width:.65}\n.ygc-lt-pm-bead{fill:var(--yg-gold2)}\n.ygc-lt-thorn{fill:var(--yg-gold);stroke:#FFF1C0;stroke-width:.45}\n.ygc-lt-pi-fill{stroke:var(--yg-sil);stroke-width:.95;stroke-linejoin:miter}\n.ygc-lt-pi-vein{fill:none;stroke:#C6FFF8;stroke-width:.72}\n.ygc-lt-stm-f{fill:none;stroke:var(--yg-gold2);stroke-width:.85}\n.ygc-lt-stm-t{stroke:#FFFFFF;stroke-width:.45}\n.ygc-lt-h-oct{stroke:var(--yg-gold2);stroke-width:1.1}\n.ygc-lt-h-star{fill:var(--yg-gold2)}\n.ygc-lt-pool{fill:none;stroke:rgba(36,223,200,.48);stroke-width:.95;transform-box:fill-box;transform-origin:center}\n.ygc-lt-pool2{fill:rgba(36,223,200,.2);stroke:rgba(148,255,242,.68);stroke-width:.7}\n.ygc-lt-dew-s{stroke:rgba(36,223,200,.26);stroke-width:.8;stroke-dasharray:2 3}\n.ygc-lt-dew-drop{transform-origin:0 0}\n.ygc-lt-dew-b{fill:var(--yg-jade);stroke:var(--yg-jade2);stroke-width:.65;filter:drop-shadow(0 0 5px var(--yg-jade))}\n.ygc-lt-dew-hi{fill:#FFFFFF}\n\n.dlc-yg-scale[data-pose=watch] .ygc-lt-inner{opacity:.86}\n.dlc-yg-scale[data-pose=brink] .ygc-lt-thorn,.dlc-yg-scale[data-pose=torn] .ygc-lt-thorn{fill:var(--yg-rose2);stroke:#FFFFFF}\n.dlc-yg-scale[data-pose=brink] .ygc-lt-h-oct,.dlc-yg-scale[data-pose=torn] .ygc-lt-h-oct{filter:drop-shadow(0 0 8px var(--yg-rose))}\n.dlc-yg-scale[data-pose=torn] .ygc-lt-outer{opacity:.76}\n\n.dlc-yg-lotus-cap{display:inline-flex;align-items:center;gap:6px;margin-top:2px;font-size:10.5px;letter-spacing:.2em;color:var(--yg-gold)}\n.dlc-yg-lotus-cap i{font-style:normal;color:rgba(247,200,90,.45)}\n.dlc-yg-lotus-cap em{font-style:normal;color:var(--pc2)}\n\n/* Hai canh quat trai phai */\n.dlc-yg-wing{position:relative;padding:10px 12px 11px;box-sizing:border-box;\n  background:linear-gradient(160deg,rgba(41,25,45,.88),rgba(18,12,20,.92));\n  border:1px solid rgba(247,200,90,.32);box-shadow:inset 0 0 0 1px rgba(255,241,192,.06)}\n.dlc-yg-wing[data-k=chip]{border-top:2px solid var(--yg-amb);\n  background:radial-gradient(90% 80% at 0% 0%,rgba(255,155,66,.18),transparent 65%),linear-gradient(165deg,rgba(43,25,36,.88),rgba(18,12,20,.92))}\n.dlc-yg-wing[data-k=plot]{border-top:2px solid var(--yg-jade);\n  background:radial-gradient(90% 80% at 100% 0%,rgba(36,223,200,.16),transparent 65%),radial-gradient(70% 70% at 0% 100%,rgba(255,77,121,.13),transparent 65%),linear-gradient(165deg,rgba(24,26,38,.9),rgba(18,12,20,.92))}\n.dlc-yg-wing-hd{display:flex;align-items:center;gap:7px;margin-bottom:5px;font-size:11px;letter-spacing:.26em;font-weight:700}\n.dlc-yg-wing[data-k=chip] .dlc-yg-wing-hd{color:var(--yg-amb2)}\n.dlc-yg-wing[data-k=plot] .dlc-yg-wing-hd{color:var(--yg-jade2)}\n.dlc-yg-wing-pip{width:7px;height:7px;transform:rotate(45deg);flex:none}\n.dlc-yg-wing[data-k=chip] .dlc-yg-wing-pip{background:var(--yg-amb);box-shadow:0 0 7px var(--yg-amb)}\n.dlc-yg-wing[data-k=plot] .dlc-yg-wing-pip{background:var(--yg-jade);box-shadow:0 0 7px var(--yg-jade)}\n.dlc-yg-wing p{margin:0;font-size:13.5px;line-height:1.68;color:var(--yg-silk);overflow-wrap:anywhere}\n\n/* ───── <dagger>: Do cung doc cuc giao sat ───── */\n.dlc-yg-dagger{\n  background:\n    radial-gradient(85% 55% at 50% 8%,rgba(255,77,121,.3),transparent 62%),\n    radial-gradient(70% 52% at 8% 85%,rgba(255,155,66,.18),transparent 62%),\n    radial-gradient(70% 52% at 94% 90%,rgba(36,223,200,.18),transparent 64%),\n    linear-gradient(180deg,#26101B,#170D18 52%,#110A12)}\n.dlc-yg-dhd{position:relative;z-index:3;display:flex;align-items:center;flex-wrap:wrap;gap:6px 12px;padding:12px 16px 4px}\n.dlc-yg-k{font-size:11.5px;letter-spacing:.28em;padding:3px 9px;color:#1A0A12;font-weight:800;\n  background:linear-gradient(90deg,var(--yg-gold2),var(--yg-gold) 65%,var(--yg-amb));box-shadow:0 0 12px rgba(247,200,90,.38)}\n.dlc-yg-versus{display:inline-flex;align-items:center;flex-wrap:wrap;gap:6px;font-size:14.5px}\n.dlc-yg-actor{color:var(--yg-gold2);letter-spacing:.08em;text-shadow:0 0 10px rgba(247,200,90,.35)}\n.dlc-yg-varr{width:32px;height:12px;overflow:visible}\n.dlc-yg-varr .l{fill:none;stroke:var(--yg-jade);stroke-width:1.4}\n.dlc-yg-varr .h{fill:none;stroke:var(--yg-rose2);stroke-width:1.4;stroke-linejoin:miter}\n.dlc-yg-target{color:var(--yg-rose2);letter-spacing:.08em;font-weight:600}\n.dlc-yg-dagger[data-writing] .dlc-yg-dhd::after{content:'……';color:var(--yg-gold2);margin-left:auto}\n\n.dlc-yg-vines{position:relative;z-index:2;display:block;width:100%;max-height:146px;overflow:visible}\n.ygc-mask .f{stroke:var(--yg-gold2);stroke-width:1.15;stroke-linejoin:round}\n.ygc-mask .trim{fill:none;stroke-width:1.25;opacity:.88}\n.ygc-mask .o{fill:#260F1C;stroke:#5A2336;stroke-width:.9}\n.ygc-mask .d{fill:none;stroke:rgba(143,20,55,.6);stroke-width:.9}\n.dlc-yg-dagger:not([data-writing]) .ygc-mask.l{transform-box:fill-box;transform-origin:center;transform:translate(-10px,-3px) rotate(-8deg)}\n.dlc-yg-dagger:not([data-writing]) .ygc-mask.r{transform-box:fill-box;transform-origin:center;transform:translate(11px,3px) rotate(9deg)}\n.ygc-tear-beam{fill:none;stroke:#FFF1C0;stroke-width:1.6;filter:drop-shadow(0 0 6px var(--yg-rose))}\n.ygc-vine-glow{fill:none;stroke-width:7;opacity:.34}\n.ygc-vine-glow.g1{stroke:var(--yg-jade)}.ygc-vine-glow.g2{stroke:var(--yg-rose)}\n.ygc-vine{fill:none;stroke-width:2.2;stroke-linecap:round}\n.ygc-vine.v3,.ygc-vine.v4{stroke-width:1.5;opacity:.92}\n.ygc-vb.g{fill:var(--yg-gold2);stroke:var(--yg-jade3);stroke-width:.45}\n.ygc-vb.c{fill:var(--yg-rose2);stroke:var(--yg-rose3);stroke-width:.45}\n.ygc-vbud{stroke:#FFF1C0;stroke-width:.6}\n.ygc-shred{fill:var(--yg-silk);stroke:var(--yg-gold);stroke-width:.6;opacity:.85;transform-origin:0 0}\n.ygc-spark{opacity:.92;transform-origin:0 0}\n\n.dlc-yg-unmask{position:relative;z-index:3;display:flex;align-items:baseline;flex-wrap:wrap;gap:6px 10px;margin:0 16px 11px;padding:6px 11px;\n  background:linear-gradient(90deg,rgba(255,77,121,.18),rgba(247,200,90,.07) 68%,transparent);border-left:2px solid var(--yg-rose)}\n.dlc-yg-unmask span{font-size:11px;letter-spacing:.22em;color:var(--yg-rose2);font-weight:600}\n.dlc-yg-unmask del{font-size:13.5px;color:var(--yg-silk);text-decoration-color:var(--yg-gold);text-decoration-thickness:1.6px;overflow-wrap:anywhere}\n\n/* Luc bao thu hoach */\n.dlc-yg-bill{position:relative;z-index:3;display:grid;grid-template-columns:68px minmax(0,1fr);gap:14px;align-items:center;margin:0 16px 13px;padding:12px 14px;\n  background:radial-gradient(85% 90% at 0% 50%,rgba(247,200,90,.14),transparent 65%),linear-gradient(165deg,rgba(28,16,32,.92),rgba(14,9,17,.96));\n  border:1px solid rgba(247,200,90,.44);outline:1px solid rgba(36,223,200,.26);outline-offset:-4px}\n@container (max-width:400px){.dlc-yg-bill{grid-template-columns:1fr;gap:10px}.dlc-yg-bill-side{flex-direction:row;justify-content:flex-start}}\n.dlc-yg-bill-side{display:flex;flex-direction:column;align-items:center;gap:5px}\n.dlc-yg-bill-k{font-size:10px;letter-spacing:.22em;color:var(--yg-gold);white-space:nowrap}\n.dlc-yg-loot-ic{width:54px;height:54px;overflow:visible;filter:drop-shadow(0 0 8px rgba(247,200,90,.35))}\n.ygc-li-bg{fill:rgba(18,12,20,.84);stroke:rgba(247,200,90,.48);stroke-width:1}\n.ygc-li-main{fill:rgba(247,200,90,.14);stroke-width:1.6;stroke-linejoin:round}\n.ygc-li-sub{fill:none;stroke:var(--yg-jade);stroke-width:1.25}\n.ygc-li-thorn{fill:none;stroke:var(--yg-rose2);stroke-width:1.35}\n.ygc-li-sq{fill:var(--yg-ink);stroke:var(--yg-gold2);stroke-width:.9}\n.ygc-li-gem{fill:var(--yg-rose);stroke:var(--yg-gold2);stroke-width:.8}\n.dlc-yg-bill-dl{margin:0;display:grid;gap:7px}\n.dlc-yg-brow{display:grid;grid-template-columns:44px minmax(0,1fr);gap:8px;align-items:baseline}\n.dlc-yg-brow dt{font-size:11px;letter-spacing:.2em;font-weight:700}\n.dlc-yg-brow[data-k=gain] dt{color:var(--yg-gold2)}\n.dlc-yg-brow[data-k=cost] dt{color:var(--yg-rose2)}\n.dlc-yg-brow[data-k=spot] dt{color:var(--yg-jade2)}\n.dlc-yg-brow dd{margin:0;font-size:13.5px;line-height:1.58;color:var(--yg-silk);overflow-wrap:anywhere}\n.dlc-yg-brow[data-k=gain] dd{font-weight:700;color:var(--yg-gold2)}\n.dlc-yg-delta{display:inline-block;margin-left:8px;padding:0 6px;font:700 11.5px/1.55 var(--dlp-mono,ui-monospace,monospace);font-style:normal;\n  color:var(--yg-jade2);background:rgba(36,223,200,.14);border:1px solid rgba(36,223,200,.52)}\n.dlc-yg-brow code{font-family:var(--dlp-mono,ui-monospace,monospace);font-size:11.5px;color:var(--yg-jade2);background:none;padding:0;overflow-wrap:anywhere}\n\n/* ───── <ending>: Huyet lien vs Kim tuoc ───── */\n.dlc-yg-end{padding-bottom:4px;text-align:center}\n.dlc-yg-end[data-kind=betray]{\n  background:radial-gradient(75% 58% at 50% 18%,rgba(255,77,121,.36),transparent 66%),radial-gradient(60% 45% at 50% 0%,rgba(36,223,200,.22),transparent 60%),linear-gradient(180deg,#250C19,#120912)}\n.dlc-yg-end[data-kind=carve]{\n  background:radial-gradient(80% 56% at 50% 14%,rgba(247,200,90,.32),transparent 66%),radial-gradient(65% 48% at 15% 40%,rgba(36,223,200,.18),transparent 62%),linear-gradient(180deg,#271810,#130B13)}\n.dlc-yg-end-art{position:relative;display:block;width:100%;height:auto;max-height:204px;z-index:1;pointer-events:none}\n.ygc-e-soul .glow{fill:none;stroke-width:10;opacity:.42;filter:blur(3px)}\n.ygc-e-soul .core{fill:none;stroke-width:2.5;stroke-linecap:round}\n.ygc-e-soul .silk{fill:none;stroke:#FFF1C0;stroke-width:1;opacity:.88;stroke-dasharray:5 3}\n.ygc-e-base-ring{fill:rgba(36,223,200,.14);stroke:rgba(247,200,90,.48);stroke-width:1}\n.ygc-e-jaw{transform-origin:0 0}\n.ygc-e-jaw path,.ygc-e-center-p{stroke:var(--yg-gold2);stroke-width:1.1;stroke-linejoin:round}\n.ygc-e-jaw .vein{fill:none;stroke:rgba(255,241,192,.5);stroke-width:.8}\n.ygc-e-teeth{fill:none;stroke:var(--yg-sil);stroke-width:1.45;stroke-linejoin:miter}\n.ygc-e-mote{transform-origin:0 0}\n.ygc-e-beam{stroke:rgba(255,241,192,.18);stroke-width:1.1}\n.ygc-e-gob{transform-origin:0 0}\n.ygc-e-gob .ear{fill:none;stroke:var(--yg-gold);stroke-width:1.5}\n.ygc-e-gob .body{stroke:var(--yg-gold2);stroke-width:1.1}\n.ygc-e-gob .rim{fill:none;stroke:#FFFFFF;stroke-width:1}\n.ygc-e-gob .band{fill:none;stroke:var(--yg-jade);stroke-width:1.6}\n.ygc-e-gob .gem{fill:var(--yg-rose);stroke:var(--yg-gold2);stroke-width:.75}\n.ygc-e-gob .stem{fill:rgba(247,200,90,.28);stroke:var(--yg-gold);stroke-width:1.9;stroke-linejoin:round}\n.ygc-e-gob .knop{fill:var(--yg-jade);stroke:var(--yg-gold2);stroke-width:.9}\n.ygc-e-gob .wine{fill:var(--yg-rose);fill-opacity:.88}\n.ygc-e-gob.l{transform:rotate(22deg)}\n.ygc-e-gob.r{transform:rotate(-22deg)}\n.ygc-e-chalice path{stroke:var(--yg-gold2);stroke-width:.95}\n.ygc-e-chalice .crack{fill:none;stroke:#FFFFFF;stroke-width:1.45}\n.ygc-e-shard{stroke:#FFF1C0;stroke-width:.55;opacity:.92;transform-origin:0 0}\n.ygc-e-petal{stroke:#FFF1C0;stroke-width:.4;opacity:.84;transform-origin:0 0}\n\n.dlc-yg-end-k{position:relative;z-index:2;margin-top:6px;font-size:12px;letter-spacing:.38em;color:var(--yg-gold2)}\n.dlc-yg-end-t{position:relative;z-index:2;margin:6px 0 6px;font-size:clamp(30px,10cqw,50px);line-height:1.15;letter-spacing:.32em;text-indent:.32em;font-weight:800}\n.dlc-yg-end[data-kind=betray] .dlc-yg-end-t{color:#FFF5EE;text-shadow:0 0 22px rgba(255,77,121,.85),0 0 8px rgba(36,223,200,.55),0 2px 10px #120C14}\n.dlc-yg-end[data-kind=carve] .dlc-yg-end-t{color:var(--yg-gold2);text-shadow:0 0 22px rgba(247,200,90,.82),0 0 8px rgba(255,155,66,.55),0 2px 10px #120C14}\n.dlc-yg-end-m{position:relative;z-index:2;display:grid;grid-template-columns:auto minmax(0,1fr);gap:5px 12px;margin:12px 16px 6px;padding:9px 13px;\n  background:rgba(18,12,20,.78);border:1px solid rgba(247,200,90,.36);font-size:13px;line-height:1.65;text-align:left}\n.dlc-yg-end-m dt{color:var(--yg-gold);letter-spacing:.2em;font-weight:700}.dlc-yg-end-m dd{margin:0;color:var(--yg-silk);overflow-wrap:anywhere}\n.dlc-yg-end .dlc-yg-body{text-align:left}\n.dlc-yg-end-f{position:relative;z-index:2;padding:7px 16px 15px;font-size:12px;letter-spacing:.12em;color:var(--yg-silk2)}\n\n/* ───── Trang thanh trang thai ───── */\n.dlc-ygp{position:relative;isolation:isolate;overflow:hidden;container-type:inline-size;padding:16px 14px 18px;color:var(--yg-silk);font-family:var(--dlp-serif,serif);box-sizing:border-box;\n  background:\n    radial-gradient(95% 42% at 50% 0%,rgba(247,200,90,.2),transparent 65%),\n    radial-gradient(72% 38% at 100% 35%,rgba(255,77,121,.16),transparent 66%),\n    radial-gradient(75% 42% at 0% 72%,rgba(36,223,200,.14),transparent 68%),\n    linear-gradient(180deg,var(--yg-ink3),var(--yg-ink2) 45%,var(--yg-ink))}\n.dlc-ygp::before{content:'';position:absolute;left:0;right:0;top:0;height:2px;\n  background:linear-gradient(90deg,var(--yg-gold3),var(--yg-gold2) 25%,var(--yg-jade) 50%,var(--yg-rose) 75%,var(--yg-gold2))}\n.dlc-ygp-end{margin:-16px -14px 14px;padding:10px 14px;display:grid;gap:3px;border-bottom:1px solid rgba(247,200,90,.35)}\n.dlc-ygp-end[data-kind=betray]{background:linear-gradient(90deg,#4A1026,#200E1B);color:var(--yg-silk)}\n.dlc-ygp-end[data-kind=carve]{background:linear-gradient(90deg,#472B10,#1D1320);color:var(--yg-gold2)}\n.dlc-ygp-end b{font-size:15px;letter-spacing:.32em}.dlc-ygp-end span{font-size:12px;line-height:1.5}\n\n.dlc-ygp-k{font-size:11px;letter-spacing:.28em;color:var(--yg-gold)}\n.dlc-ygp h4{margin:3px 0 6px;font-size:22px;letter-spacing:.14em;color:var(--yg-gold2);text-shadow:0 0 14px rgba(247,200,90,.3)}\n.dlc-ygp h4 small{margin-left:5px;font-size:13px;color:var(--yg-amb2);letter-spacing:.08em;font-weight:400}\n.dlc-ygp-world{display:flex;align-items:baseline;flex-wrap:wrap;gap:5px 10px;font-size:12px}\n.dlc-ygp-world b{color:#1A0D16;background:linear-gradient(90deg,var(--yg-gold2),var(--yg-gold));padding:1px 9px;letter-spacing:.18em;font-weight:700}\n.dlc-ygp-world span{color:var(--yg-silk2)}\n.dlc-ygp-warn p{margin:9px 0 0;padding:7px 11px;font-size:12px;line-height:1.58;border-left:2px solid var(--yg-rose);\n  background:linear-gradient(90deg,rgba(255,77,121,.22),rgba(255,155,66,.08) 70%,transparent);color:#FFE2EA}\n\n/* Hoa ban Man Da La xoay */\n.dlc-ygp-stage{position:relative;margin:10px 0 6px;padding:6px 2px;\n  background:radial-gradient(80% 70% at 50% 50%,rgba(247,200,90,.1),transparent 72%);\n  border-top:1px solid rgba(247,200,90,.24);border-bottom:1px solid rgba(247,200,90,.24)}\n.dlc-ygp-web{display:block;width:100%;height:auto;overflow:visible}\n.ygc-wb-rot-slow,.ygc-wb-rot-rev,.ygc-wb-danger,.ygc-wb-dew{transform-origin:0 0}\n.ygc-wb-rim1{fill:none;stroke:rgba(247,200,90,.42);stroke-width:.95;stroke-dasharray:6 3}\n.ygc-wb-rim2{fill:none;stroke:rgba(36,223,200,.26);stroke-width:.8;stroke-dasharray:2 4}\n.ygc-wb-calyx{stroke:rgba(247,200,90,.26);stroke-width:.65}\n.ygc-wb-pfill{stroke:var(--yg-gold2);stroke-width:.95;stroke-linejoin:round;filter:drop-shadow(0 0 7px color-mix(in srgb,var(--g1) 46%,transparent))}\n.ygc-wb-petal[data-pose=brink] .ygc-wb-pfill,.ygc-wb-petal[data-pose=torn] .ygc-wb-pfill{stroke:#FFFFFF;stroke-width:1.1;filter:drop-shadow(0 0 9px rgba(255,77,121,.6))}\n.ygc-wb-vein{fill:none;stroke:rgba(255,241,192,.62);stroke-width:.75}\n.ygc-wb-gdot{fill:var(--yg-gold2)}\n.ygc-wb-venom{fill:none;stroke:var(--yg-jade2);stroke-width:1.2;filter:drop-shadow(0 0 3px var(--yg-jade))}\n.ygc-wb-vdot{fill:var(--yg-jade2)}\n.ygc-wb-spine{fill:none;stroke:var(--yg-sil);stroke-width:1.05;opacity:.94}\n.ygc-wb-dew path{fill:var(--yg-jade);stroke:var(--yg-jade2);stroke-width:.65;filter:drop-shadow(0 0 5px var(--yg-jade))}\n.ygc-wb-danger{fill:rgba(255,77,121,.16);stroke:var(--yg-rose);stroke-width:1.15;stroke-dasharray:4 2.5}\n.ygc-wb-ward{fill:none;stroke:var(--yg-gold);stroke-width:.82;opacity:calc(.7 - var(--i) * .1)}\n.ygc-wb-in{fill:rgba(247,200,90,.22);stroke:var(--yg-gold2);stroke-width:.75}\n.ygc-wb-you{stroke:#FFFFFF;stroke-width:1.25;filter:drop-shadow(0 0 9px rgba(247,200,90,.7))}\n.ygc-wb-you-t{font-size:11px;font-weight:800;fill:#1A0D16}\n.ygc-wb-name{font-size:10px;font-weight:700;fill:var(--g2);letter-spacing:.05em;paint-order:stroke;stroke:#120C14;stroke-width:3.6px;stroke-linejoin:round}\n.ygc-wb-empty{font-size:10px;fill:var(--yg-silk2);letter-spacing:.18em}\n\n/* Song nghi: Kim tuoc + Trong liem */\n.dlc-ygp-meters{display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-top:12px}\n@container (max-width:410px){.dlc-ygp-meters{grid-template-columns:1fr}}\n.dlc-ygp-m{padding:10px 11px;background:linear-gradient(165deg,rgba(41,25,45,.76),rgba(18,12,20,.9));border:1px solid rgba(247,200,90,.28)}\n.dlc-ygp-v{display:flex;align-items:baseline;flex-wrap:wrap;gap:6px 8px;margin-bottom:8px}\n.dlc-ygp-v span{font-size:12px;letter-spacing:.26em;color:var(--yg-silk2)}\n.dlc-ygp-v b{font-family:var(--dlp-mono,ui-monospace,monospace);font-size:25px;line-height:1;color:var(--yg-gold2);font-variant-numeric:tabular-nums}\n.dlc-ygp-v em{font-style:normal;font-size:12.5px;letter-spacing:.12em;color:var(--yg-jade2);font-weight:600}\n.dlc-ygp-v[data-k=depth] em{color:var(--yg-amb2)}\n.dlc-ygp[data-cv=\"3\"] .dlc-ygp-v[data-k=covet] em,.dlc-ygp[data-cv=\"4\"] .dlc-ygp-v[data-k=covet] em{color:var(--yg-rose2)}\n\n/* Kim tuoc do Nhom ngo */\n.dlc-ygp-gob-svg{display:block;width:100%;height:auto;overflow:visible}\n.ygc-gb-ear,.ygc-gb-rim,.ygc-gb-stem{fill:none;stroke-width:1.8;stroke-linejoin:round}\n.ygc-gb-back{fill:rgba(18,12,20,.88)}\n.ygc-gb-fili{fill:none;stroke:rgba(255,241,192,.38);stroke-width:.85;stroke-dasharray:3 2}\n.ygc-gb-knop{fill:var(--yg-rose);stroke:var(--yg-gold2);stroke-width:.9}\n.ygc-gb-wave.w2{fill:none;stroke:rgba(255,255,255,.58);stroke-width:.95}\n.ygc-gb-bub{fill:#FFFFFF;opacity:.74}\n.ygc-gb-spill path{fill:none;stroke:var(--yg-rose2);stroke-width:1.4;stroke-linecap:round}\n.ygc-gb-spill .drop{fill:var(--yg-rose);stroke:var(--yg-gold2);stroke-width:.6;transform-box:fill-box;transform-origin:center}\n.ygc-gb-tk .bar{fill:rgba(247,200,90,.16);stroke:rgba(247,200,90,.3);stroke-width:.7}\n.ygc-gb-tk[data-on] .bar{fill:var(--yg-jade);stroke:var(--yg-jade2)}\n.dlc-ygp-gob[data-hot] .ygc-gb-tk[data-on] .bar{fill:var(--yg-rose);stroke:var(--yg-rose2)}\n.ygc-gb-tk[data-cur] .bar{fill:var(--yg-gold2);stroke:#FFFFFF}\n.ygc-gb-tk .lbl{font-size:9.5px;fill:var(--yg-silk2);letter-spacing:.06em}\n.ygc-gb-tk[data-cur] .lbl{fill:var(--yg-gold2);font-weight:700}\n.ygc-gb-tk .num{font-size:9px;font-family:var(--dlp-mono,ui-monospace,monospace);fill:rgba(219,198,184,.58)}\n\n/* Trong liem luu ly */\n.dlc-ygp-screens{display:grid;grid-template-columns:repeat(5,1fr);gap:5px;margin-bottom:7px}\n.dlc-ygp-scr{display:flex;flex-direction:column;align-items:center;gap:2px}\n.dlc-ygp-scr-svg{display:block;width:100%;height:auto;max-height:62px}\n.dlc-ygp-scr-svg .frame{fill:none;stroke:rgba(247,200,90,.38);stroke-width:1}\n.dlc-ygp-scr[data-on] .dlc-ygp-scr-svg .frame{stroke:var(--s1);stroke-width:1.25}\n.dlc-ygp-scr[data-cur] .dlc-ygp-scr-svg{filter:drop-shadow(0 0 6px color-mix(in srgb,var(--s2) 64%,transparent))}\n.dlc-ygp-scr-svg .lat{fill:none;stroke:rgba(255,241,192,.18);stroke-width:.8}\n.dlc-ygp-scr[data-on] .dlc-ygp-scr-svg .lat{stroke:var(--s1);opacity:.8}\n.dlc-ygp-scr-svg .lat2{fill:none;stroke:var(--s2);stroke-width:.75;opacity:.78}\n.dlc-ygp-scr-svg .jewel{fill:var(--s2);stroke:#FFF1C0;stroke-width:.7}\n.dlc-ygp-scr-t{font-size:9.5px;color:rgba(219,198,184,.55);letter-spacing:.08em}\n.dlc-ygp-scr[data-on] .dlc-ygp-scr-t{color:var(--s1)}\n.dlc-ygp-scr[data-cur] .dlc-ygp-scr-t{color:var(--yg-gold2);font-weight:700}\n\n.dlc-ygp-bar{position:relative;height:7px;background:rgba(18,12,20,.9);box-shadow:inset 0 0 0 1px rgba(247,200,90,.28)}\n.dlc-ygp-bar-fill{position:absolute;left:0;top:0;bottom:0;width:var(--v);\n  background:linear-gradient(90deg,var(--yg-gold),var(--yg-amb) 36%,var(--yg-jade) 68%,var(--yg-rose))}\n.dlc-ygp-bar-m{position:absolute;left:var(--v);top:-3px;bottom:-3px;width:2px;margin-left:-1px;background:var(--yg-gold2);box-shadow:0 0 6px var(--yg-gold2)}\n.dlc-ygp-ticks{position:relative;height:20px;margin-top:3px;font-size:10px;color:var(--yg-silk2)}\n.dlc-ygp-ticks i{position:absolute;top:0;left:var(--x);width:1px;height:4px;background:rgba(247,200,90,.36)}\n.dlc-ygp-ticks span{position:absolute;top:5px;left:var(--x);transform:translateX(-50%);white-space:nowrap}\n.dlc-ygp-ticks span[data-at=\"0\"]{transform:none}.dlc-ygp-ticks span[data-at=\"90\"]{transform:translateX(-75%)}\n.dlc-ygp-ticks span[data-on]{color:var(--yg-gold2);font-weight:700}\n.dlc-ygp-ticks span:not([data-on]){display:none}\n\n/* So den loi ich */\n.dlc-ygp-sec{margin-top:16px}\n.dlc-ygp-sec h5{display:flex;align-items:baseline;gap:10px;margin:0 0 8px;font-size:13px;letter-spacing:.26em;color:var(--yg-gold2);font-weight:700}\n.dlc-ygp-sec h5 span{font-family:var(--dlp-mono,ui-monospace,monospace);font-size:11px;letter-spacing:.04em;color:var(--yg-silk2);font-weight:400}\n.dlc-ygp-slips,.dlc-ygp-plots{list-style:none;margin:0;padding:0;display:grid;gap:8px}\n.dlc-ygp-slip{border:1px solid color-mix(in srgb,var(--g1) 44%,rgba(247,200,90,.35));border-left:3px solid var(--g1);\n  background:radial-gradient(80% 80% at 100% 0%,color-mix(in srgb,var(--g1) 14%,transparent),transparent 65%),linear-gradient(165deg,rgba(36,22,41,.92),rgba(18,12,20,.95))}\n.dlc-ygp-slip[data-pose=brink],.dlc-ygp-slip[data-pose=torn]{border-left-color:var(--yg-rose);border-color:rgba(255,77,121,.54)}\n.dlc-ygp-slip-top{display:grid;grid-template-columns:26px minmax(0,1fr) auto;gap:8px;align-items:center;padding:7px 10px;\n  background:linear-gradient(90deg,rgba(247,200,90,.12),rgba(250,241,232,.04) 70%,transparent);border-bottom:1px solid rgba(247,200,90,.18)}\n.dlc-ygp-screst{width:26px;height:26px}\n.dlc-ygp-sid{min-width:0;display:flex;flex-wrap:wrap;align-items:baseline;gap:2px 8px}\n.dlc-ygp-swho{font-size:14px;color:var(--g2);letter-spacing:.06em}\n.dlc-ygp-sface{font-size:12px;color:var(--yg-silk2);overflow-wrap:anywhere}\n.dlc-ygp-spose{font-style:normal;font-size:10.5px;letter-spacing:.12em;padding:2px 7px;color:var(--pc2);background:var(--pbg);border:1px solid color-mix(in srgb,var(--pc) 68%,transparent);white-space:nowrap}\n.dlc-ygp-slip-bot{padding:7px 10px 8px;display:grid;gap:4px}\n.dlc-ygp-splot,.dlc-ygp-schip{margin:0;font-size:12.5px;line-height:1.58;overflow-wrap:anywhere}\n.dlc-ygp-splot{color:var(--yg-silk)}.dlc-ygp-schip{color:var(--yg-silk2)}\n.dlc-ygp-splot i,.dlc-ygp-schip i{font-style:normal;margin-right:6px;padding:0 4px;font-size:10px;font-weight:700;border:1px solid currentColor}\n.dlc-ygp-splot i{color:var(--yg-jade2);background:rgba(36,223,200,.12)}\n.dlc-ygp-schip i{color:var(--yg-amb2);background:rgba(255,155,66,.12)}\n\n/* Am cuc luc */\n.dlc-ygp-plots li{display:grid;grid-template-columns:22px minmax(0,1fr);gap:10px;align-items:start;padding:8px 10px;\n  background:linear-gradient(90deg,rgba(41,25,45,.68),rgba(18,12,20,.84));border:1px solid rgba(247,200,90,.22);border-left:2px solid var(--sc)}\n.dlc-ygp-sg{width:20px;height:20px;margin-top:2px;fill:none;stroke:var(--sc);stroke-width:1.4;overflow:visible}\n.dlc-ygp-sg .c{fill:var(--sc2);stroke:none}\n.dlc-ygp-phd{display:flex;align-items:baseline;flex-wrap:wrap;gap:4px 8px}\n.dlc-ygp-phd b{font-size:13.5px;color:var(--yg-gold2)}\n.dlc-ygp-phd em{margin-left:auto;font-style:normal;font-size:11px;letter-spacing:.14em;color:var(--sc2)}\n.dlc-ygp-pmeta{margin:3px 0 0;display:flex;flex-wrap:wrap;gap:2px 12px;font-size:11.5px;color:var(--yg-silk2)}\n.dlc-ygp-pmeta i{font-style:normal;margin-right:4px;color:var(--yg-gold)}\n.dlc-ygp-none{margin:4px 0 0;font-size:12px;color:var(--yg-silk2)}\n\n/* Thanh day: Sen doc mini */\n.dlc-ygd{display:inline-flex;align-items:center;gap:5px;font:700 12px/1 var(--dlp-mono,ui-monospace,monospace);color:var(--yg-silk)}\n.dlc-ygd-ic{width:20px;height:20px;overflow:visible}\n.dlc-ygd-ic .o{fill:rgba(247,200,90,.32);stroke:var(--yg-gold2);stroke-width:.85}\n.dlc-ygd-ic .i{fill:rgba(36,223,200,.48);stroke:var(--yg-jade2);stroke-width:.75}\n.dlc-ygd-ic .c{fill:var(--yg-rose);stroke:var(--yg-gold2);stroke-width:.65}\n.dlc-ygd b[data-k=c]{color:var(--yg-jade2)}.dlc-ygd b[data-k=d]{color:var(--yg-gold2)}.dlc-ygd i{font-style:normal;color:var(--yg-silk2)}\n.dlc-ygd[data-alert] b[data-k=c]{color:var(--yg-rose2)}\n.dlc-ygd[data-alert] .dlc-ygd-ic .i{fill:rgba(255,77,121,.6);stroke:var(--yg-rose2)}\n.dlc-ygd[data-end] .dlc-ygd-ic{opacity:.65}\n\n/* ───── Hieu ung dong ───── */\n[data-dlp-motion=full] .ygc-orb{animation:ygcCandle 6.2s ease-in-out infinite alternate;animation-delay:var(--d)}\n[data-dlp-motion=full] .ygc-petal{animation:ygcPetalDrift var(--dur) linear infinite;animation-delay:var(--d)}\n[data-dlp-motion=full] .ygc-lt-halo-rot{animation:ygcSpin 44s linear infinite}\n[data-dlp-motion=full] .ygc-lt-inner{animation:ygcSpinRev 32s linear infinite}\n[data-dlp-motion=full] .ygc-lt-dew-drop{animation:ygcDewFall 3.4s cubic-bezier(.45,.05,.65,.95) infinite;animation-delay:var(--d)}\n[data-dlp-motion=full] .ygc-lt-pool{animation:ygcRipple 3.4s ease-out infinite}\n[data-dlp-motion=full] .dlc-yg-scheme[data-play] .ygc-lt-outer{animation:ygcBloomOut .75s cubic-bezier(.22,.85,.32,1.12) both;animation-delay:var(--dlc-t,0s)}\n[data-dlp-motion=full] .dlc-yg-scheme[data-play] .ygc-lt-mid{animation:ygcBloomMid .82s cubic-bezier(.22,.85,.32,1.12) both;animation-delay:calc(var(--dlc-t,0s) + .08s)}\n[data-dlp-motion=full] .dlc-yg-scheme[data-play] .ygc-lt-inner{animation:ygcBloomIn .88s cubic-bezier(.2,.85,.28,1.14) both,ygcSpinRev 32s linear infinite;animation-delay:calc(var(--dlc-t,0s) + .16s),calc(var(--dlc-t,0s) + 1.05s)}\n[data-dlp-motion=full] .dlc-yg-scheme[data-play] .ygc-lt-thorns{animation:ygcThornOut .65s ease-out both;animation-delay:calc(var(--dlc-t,0s) + .22s)}\n[data-dlp-motion=full] .dlc-yg-scheme[data-play] .dlc-yg-wing{animation:ygcWingOpen .55s cubic-bezier(.2,.8,.25,1) both;animation-delay:calc(var(--dlc-t,0s) + .08s)}\n[data-dlp-motion=full] .dlc-yg-scheme[data-pose=brink] .ygc-lt-heart,[data-dlp-motion=full] .dlc-yg-scheme[data-pose=torn] .ygc-lt-heart{animation:ygcHeartPulse 1.8s ease-in-out infinite}\n\n[data-dlp-motion=full] .dlc-yg-dagger[data-play] .ygc-vine{stroke-dasharray:560;animation:ygcVineGrow .75s cubic-bezier(.35,.05,.2,1) both;animation-delay:var(--dlc-t,0s)}\n[data-dlp-motion=full] .dlc-yg-dagger[data-play]:not([data-writing]) .ygc-mask.l{animation:ygcTearL .75s cubic-bezier(.22,.82,.24,1) both;animation-delay:calc(var(--dlc-t,0s) + .18s)}\n[data-dlp-motion=full] .dlc-yg-dagger[data-play]:not([data-writing]) .ygc-mask.r{animation:ygcTearR .75s cubic-bezier(.22,.82,.24,1) both;animation-delay:calc(var(--dlc-t,0s) + .18s)}\n[data-dlp-motion=full] .dlc-yg-dagger[data-play] .ygc-shred{animation:ygcShredFly .85s ease-out both;animation-delay:calc(var(--dlc-t,0s) + .2s + var(--i) * .03s)}\n[data-dlp-motion=full] .ygc-spark{animation:ygcSparkFloat 2.8s ease-out infinite;animation-delay:var(--d)}\n[data-dlp-motion=full] .dlc-yg-dagger[data-play] .dlc-yg-bill{animation:ygcWingOpen .55s ease-out both;animation-delay:calc(var(--dlc-t,0s) + .12s)}\n\n[data-dlp-motion=full] .dlc-yg-end[data-kind=betray][data-play] .ygc-e-jaw.l1{animation:ygcCloseL1 1.1s cubic-bezier(.25,.75,.25,1) both;animation-delay:var(--dlc-t,0s)}\n[data-dlp-motion=full] .dlc-yg-end[data-kind=betray][data-play] .ygc-e-jaw.r1{animation:ygcCloseR1 1.1s cubic-bezier(.25,.75,.25,1) both;animation-delay:var(--dlc-t,0s)}\n[data-dlp-motion=full] .dlc-yg-end[data-kind=betray][data-play] .ygc-e-jaw.l2{animation:ygcCloseL2 1s cubic-bezier(.25,.75,.25,1) both;animation-delay:calc(var(--dlc-t,0s) + .12s)}\n[data-dlp-motion=full] .dlc-yg-end[data-kind=betray][data-play] .ygc-e-jaw.r2{animation:ygcCloseR2 1s cubic-bezier(.25,.75,.25,1) both;animation-delay:calc(var(--dlc-t,0s) + .12s)}\n[data-dlp-motion=full] .dlc-yg-end[data-kind=betray] .ygc-e-soul .core{stroke-dasharray:180;animation:ygcSoulRise 3.8s ease-in-out infinite}\n[data-dlp-motion=full] .dlc-yg-end[data-kind=betray] .ygc-e-mote{animation:ygcMoteUp 4.2s linear infinite;animation-delay:var(--d)}\n[data-dlp-motion=full] .dlc-yg-end[data-kind=carve][data-play] .ygc-e-gob.l{animation:ygcToastL .9s cubic-bezier(.2,.85,.3,1.15) both;animation-delay:var(--dlc-t,0s)}\n[data-dlp-motion=full] .dlc-yg-end[data-kind=carve][data-play] .ygc-e-gob.r{animation:ygcToastR .9s cubic-bezier(.2,.85,.3,1.15) both;animation-delay:var(--dlc-t,0s)}\n[data-dlp-motion=full] .dlc-yg-end[data-kind=carve][data-play] .ygc-e-shard{animation:ygcShredFly .95s ease-out both;animation-delay:calc(var(--dlc-t,0s) + .18s + var(--i) * .025s)}\n[data-dlp-motion=full] .dlc-yg-end[data-kind=carve] .ygc-e-petal{animation:ygcPetalRain 5.2s linear infinite;animation-delay:var(--d)}\n\n[data-dlp-motion=reduced] .dlc-yg[data-play] .dlc-yg-triptych,[data-dlp-motion=reduced] .dlc-yg[data-play] .dlc-yg-bill,[data-dlp-motion=reduced] .dlc-yg-end[data-play] .dlc-yg-end-t{animation:ygcFade .45s ease-out both}\n\n.dlc-ygp[data-m=full] .ygc-wb-rot-slow{animation:ygcSpin 48s linear infinite}\n.dlc-ygp[data-m=full] .ygc-wb-rot-rev{animation:ygcSpinRev 28s linear infinite}\n.dlc-ygp[data-m=full] .ygc-wb-danger{animation:ygcHeartPulse 2.2s ease-in-out infinite}\n.dlc-ygp[data-m=full] .ygc-wb-dew{animation:ygcHeartPulse 1.8s ease-in-out infinite;animation-delay:calc(var(--i) * -.35s)}\n.dlc-ygp[data-m=full] .ygc-gb-wave.w1{animation:ygcWave 4.4s linear infinite}\n.dlc-ygp[data-m=full] .ygc-gb-wave.w2{animation:ygcWave 3.2s linear infinite reverse}\n.dlc-ygp[data-m=full] .ygc-gb-bub{animation:ygcBub 3s ease-in infinite;animation-delay:var(--d)}\n.dlc-ygp[data-m=full] .ygc-gb-spill .drop{animation:ygcSpill 2.4s ease-in infinite}\n.dlc-ygd[data-m=full][data-alert] .dlc-ygd-ic{animation:ygcHeartPulse 1.8s ease-in-out infinite}\n\n@keyframes ygcCandle{0%{opacity:.55;transform:scale(.94)}100%{opacity:1;transform:scale(1.08)}}\n@keyframes ygcPetalDrift{0%{transform:translate(0,0) rotate(var(--rot));opacity:0}15%{opacity:.8}82%{opacity:.64}100%{transform:translate(var(--dx),var(--dy)) rotate(calc(var(--rot) + 120deg));opacity:0}}\n@keyframes ygcSpin{to{transform:rotate(360deg)}}\n@keyframes ygcSpinRev{to{transform:rotate(-360deg)}}\n@keyframes ygcBloomOut{from{transform:scale(.68) rotate(-18deg);opacity:.45}to{transform:scale(1) rotate(0);opacity:1}}\n@keyframes ygcBloomMid{from{transform:scale(.62) rotate(24deg);opacity:.4}to{transform:scale(1) rotate(0);opacity:1}}\n@keyframes ygcBloomIn{from{transform:scale(.5) rotate(-38deg);opacity:.35}to{transform:scale(1) rotate(0);opacity:1}}\n@keyframes ygcThornOut{from{transform:scale(.7);opacity:.35}to{transform:scale(1);opacity:1}}\n@keyframes ygcDewFall{0%{transform:translateY(-2px) scale(.7);opacity:0}18%{opacity:1;transform:translateY(2px) scale(1)}72%{opacity:.95;transform:translateY(24px) scale(.95)}100%{transform:translateY(36px) scale(.55);opacity:0}}\n@keyframes ygcRipple{0%,45%{opacity:.22;transform:scale(.85)}75%{opacity:.78;transform:scale(1.06)}100%{opacity:.22;transform:scale(1.12)}}\n@keyframes ygcWingOpen{from{opacity:.68;transform:translateY(7px)}to{opacity:1;transform:none}}\n@keyframes ygcHeartPulse{0%,100%{opacity:.68;transform:scale(.95)}50%{opacity:1;transform:scale(1.07)}}\n@keyframes ygcVineGrow{from{stroke-dashoffset:560}to{stroke-dashoffset:0}}\n@keyframes ygcTearL{from{transform:none}to{transform:translate(-10px,-3px) rotate(-8deg)}}\n@keyframes ygcTearR{from{transform:none}to{transform:translate(11px,3px) rotate(9deg)}}\n@keyframes ygcShredFly{from{transform:translate(calc(var(--dx) * -.5),calc(var(--dy) * -.5)) scale(.45);opacity:.2}to{transform:none;opacity:.92}}\n@keyframes ygcSparkFloat{0%{opacity:0;transform:scale(.5)}20%{opacity:1}100%{opacity:0;transform:translate(var(--dx),var(--dy)) scale(.3)}}\n@keyframes ygcCloseL1{from{transform:rotate(-20deg)}to{transform:rotate(0deg)}}\n@keyframes ygcCloseR1{from{transform:rotate(20deg)}to{transform:rotate(0deg)}}\n@keyframes ygcCloseL2{from{transform:rotate(-15deg)}to{transform:rotate(0deg)}}\n@keyframes ygcCloseR2{from{transform:rotate(15deg)}to{transform:rotate(0deg)}}\n@keyframes ygcSoulRise{0%{stroke-dashoffset:180;opacity:.35}50%{stroke-dashoffset:0;opacity:1}100%{stroke-dashoffset:-180;opacity:.4}}\n@keyframes ygcMoteUp{0%{opacity:0;transform:translateY(14px)}25%{opacity:.92}100%{opacity:0;transform:translateY(-28px)}}\n@keyframes ygcToastL{from{transform:rotate(4deg) translateX(-14px)}to{transform:rotate(22deg)}}\n@keyframes ygcToastR{from{transform:rotate(-4deg) translateX(14px)}to{transform:rotate(-22deg)}}\n@keyframes ygcPetalRain{0%{opacity:0;transform:translate(0,0)}18%{opacity:.86}85%{opacity:.74}100%{opacity:0;transform:translate(var(--dx),var(--dy))}}\n@keyframes ygcWave{from{transform:translateX(0)}to{transform:translateX(-36px)}}\n@keyframes ygcBub{0%{transform:translateY(0);opacity:0}25%{opacity:.85}100%{transform:translateY(-26px);opacity:0}}\n@keyframes ygcSpill{0%{transform:translateY(-8px) scale(.7);opacity:0}25%{opacity:1}100%{transform:translateY(16px) scale(.55);opacity:0}}\n@keyframes ygcFade{from{opacity:0}to{opacity:1}}\n\n/* ───── apply: suong doc vang ngoc vien tang cuoi ───── */\nhtml[data-dlc-asura=\"1\"] ${P}{\n  box-shadow:inset 0 1px 0 rgba(247,200,90,.55),inset 0 -38px 36px -30px rgba(36,223,200,.26),inset 0 28px 32px -28px rgba(255,155,66,.2)}\nhtml[data-dlc-asura=\"2\"] ${P}{\n  box-shadow:inset 0 1px 0 rgba(255,241,192,.78),inset 0 0 0 1px rgba(255,77,121,.28),inset 0 -54px 48px -34px rgba(36,223,200,.34),inset 0 38px 40px -32px rgba(255,77,121,.26)}\nhtml[data-dlc-asura=\"2\"] ${P}[data-dlp-motion=full]{animation:ygcMist 5.2s ease-in-out infinite}\n@keyframes ygcMist{\n  0%,100%{box-shadow:inset 0 1px 0 rgba(255,241,192,.72),inset 0 0 0 1px rgba(255,77,121,.24),inset 0 -52px 46px -34px rgba(36,223,200,.3),inset 0 34px 36px -30px rgba(247,200,90,.24)}\n  50%{box-shadow:inset 0 1px 0 rgba(255,241,192,.92),inset 0 0 0 1px rgba(255,77,121,.44),inset 0 -64px 54px -36px rgba(255,77,121,.34),inset 0 42px 44px -32px rgba(36,223,200,.28)}}\n`;\n\n  return {\n    css,\n    tiers: { 'Nhòm ngó': nhomNgoTier, 'Thâm trầm': thamTramTier },\n    blocks: {\n      scheme: { render: scheme }, '暗算': { render: scheme },\n      dagger: { render: dagger }, '图穷': { render: dagger },\n      ending: { render: ending }, 'kết_cục': { render: ending }, '结局': { render: ending },\n    },\n    bar: {\n      tab: CORE,\n      when: U.mine,\n      page,\n      dock,\n      iconPath: 'M12 2C14.5 5.5 15 9 12 12C9 9 9.5 5.5 12 2ZM22 12C18.5 14.5 15 15 12 12C15 9 18.5 9.5 22 12ZM12 22C9.5 18.5 9 15 12 12C15 15 14.5 18.5 12 22ZM2 12C5.5 9.5 9 9 12 12C9 15 5.5 14.5 2 12Z',\n    },\n    apply,\n  };\n}\n\nreturn DLC_PAGE_6(CORE, INFO, DLC_SHARED(CORE, INFO));";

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
