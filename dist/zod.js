// DL-VN-REMOTE zod.js 1.1.0
import { registerMvuSchema } from "https://testingcf.jsdelivr.net/gh/StageDog/tavern_resource/dist/util/mvu_zod.js";

/* Biến số Đấu La · Quy tắc dùng chung (hàm thuần túy, không chạm vào z, không chạm vào máy chủ)
 * Khi build sẽ ghép nguyên văn vào script ZOD; khi test sẽ nạp bằng vm.
 * Căn cứ trị số: Quyết định thiết kế.md §4, §5, §9; Khảo cứu A, B, C. Sửa quy tắc phải sửa Quyết định thiết kế trước, rồi mới sửa ở đây.
 */

// ───────── Công cụ nhỏ ─────────
const isObj = (v) => v !== null && typeof v === 'object' && !Array.isArray(v);
const isNum = (v) => typeof v === 'number' && Number.isFinite(v);
const clampN = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
const entriesOf = (o) => (isObj(o) ? Object.entries(o) : []);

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
    .replace(/\s*(?:cấp|điểm|%|％)$/iu, '').replace(/(?<=\d)\s*năm$/iu, '').replace(/\s+năm$/iu, (m, off, str) => (/(?:^|\s)(?:linh|lẻ)$/iu.test(str.slice(0, off)) ? m : '')).replace(/^(?:khoảng|gần|hơn|xấp xỉ|ước chừng)\s+/iu, '');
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
// Phần hiện tại: rơi vào sau điểm khởi đầu của phần nào, trước điểm khởi đầu của phần tiếp theo; trước điểm khởi đầu Đấu 1 cũng tính là Đấu 1 (Tiền sử)
function partOf(key) {
  if (!isNum(key)) return null;
  if (key >= PART_START['Đấu 3']) return 'Đấu 3';
  if (key >= PART_START['Thần Giới']) return 'Thần Giới';
  if (key >= PART_START['Đấu 2']) return 'Đấu 2';
  return 'Đấu 1';
}
const partNo = (p) => PARTS.indexOf(p);
function partEnd(index, part) {
  const b = ((index && index['Phần']) || []).find((x) => x['Tên'] === part);
  return b && b['Chính truyện'] && b['Chính truyện'].length ? Math.max(...b['Chính truyện'].map((a) => a[2])) : null;
}
function contentPart(index, key) {
  const p = partOf(key);
  if (!p) return null;
  const end = partEnd(index, p);
  const next = PARTS[partNo(p) + 1];
  return end != null && key > end && next ? next : p;
}

// ───────── Chỉ dẫn nguyên tác: định vị Màn hiện tại theo Ngày giới ngoại ─────────
// Định dạng mục lục (do build['py tạo']): { "Phần": [{ Tên, "Thiên Tiền Sử", "Tiền sử": [[Tên màn, Khởi đầu, Kết thúc, Việc]], "Chính truyện": [[Tên màn, Khởi đầu, Kết thúc, Việc]] }] }
// Việc = [[Mã sự kiện, Khởi đầu, Kết thúc, Tiêu đề]]
const EMPTY_LOC = Object.freeze({ "Nguồn gốc": 'Không', "Thiên": null, "Màn": null, "Màn tiếp theo": null, "Tên chỉ dẫn": null, "Sự kiện": [] });
const actPian = (name) => (name ? String(name).split('·')[0] : null);

function pickPrehistory(book, key) {
  const all = [];
  book['Tiền sử'].forEach((act, i) => act[3].forEach(([no, a, b, title]) => all.push({ id: `Màn thứ ${i + 1} Sự kiện ${no}`, a, b, title })));
  all.sort((x, y) => x.a - y.a || x.b - y.b);
  const ongoing = all.filter((e) => e.a <= key && key <= e.b);
  const past = all.filter((e) => e.b < key).sort((x, y) => x.b - y.b).slice(-2);
  const next = all.filter((e) => e.a > key).slice(0, Math.max(3, 6 - ongoing.length));
  const picked = [...past, ...ongoing.slice(-4), ...next];
  const seen = new Set();
  return picked.filter((e) => !seen.has(e.id) && seen.add(e.id)).sort((x, y) => x.a - y.a).map((e) => [e.id, e.a, e.b, e.title]);
}
function prehistoryLoc(book, key) {
  const first = book['Chính truyện'][0];
  return {
    "Nguồn gốc": 'Thiên Tiền Sử', "Thiên": book['Thiên Tiền Sử'], "Màn": null, "Màn tiếp theo": first ? first[0] : null,
    "Tên chỉ dẫn": book['Thiên Tiền Sử'] + ' (lấy theo ngày)', "Sự kiện": pickPrehistory(book, key),
  };
}

/**
 * @param index  Mục lục màn
 * @param key    Khóa ngày giới ngoại
 * @param prev   { "Màn": Tên chỉ dẫn lần trước, "Sự kiện": {id: {"Trạng thái"}} }, dùng để thúc đẩy lần lượt các màn bắt đầu cùng một ngày
 */
function locateAct(index, key, prev) {
  if (!index || !isNum(key)) return { ...EMPTY_LOC };
  const part = partOf(key), books = index['Phần'] || [];
  const book = books.find((b) => b['Tên'] === part);
  const nextBook = books.find((b) => b['Tên'] === PARTS[partNo(part) + 1]);
  if (!book || !book['Chính truyện'].length) return { ...EMPTY_LOC };
  const acts = book['Chính truyện'];
  if (key < acts[0][1]) return prehistoryLoc(book, key);
  let last = 0;
  for (let lo = 0, hi = acts.length - 1; lo <= hi;) {
    const mid = (lo + hi) >> 1;
    if (acts[mid][1] <= key) { last = mid; lo = mid + 1; } else hi = mid - 1;
  }
  // Khoảng thời gian của các màn chồng chéo lên nhau (sự kiện dài kéo dài "thời gian màn này"). Quy tắc thúc đẩy:
  // Xuất phát từ màn của lượt trước (nếu không có thì xuất phát từ màn đầu tiên trong nhóm cùng ngày chứa "màn cuối cùng có ngày bắt đầu ≤ ngày giới ngoại"),
  // màn này đã trôi qua hoàn toàn, hoặc các sự kiện đến hạn của nó đều đã có kết quả, thì mới thúc đẩy sang màn tiếp theo; xa nhất là tới màn cuối cùng có ngày bắt đầu ≤ ngày giới ngoại.
  let g0 = last;
  while (g0 > 0 && acts[g0 - 1][1] === acts[last][1]) g0 -= 1;
  const pi = prev && prev['Màn'] ? acts.findIndex((a) => a[0] === prev['Màn']) : -1;
  let cur = pi >= 0 && pi <= last ? pi : g0;
  while (cur < last) {
    const [, , end, evs] = acts[cur];
    if (key > end) { cur += 1; continue; }
    const st = cur === pi ? (prev && prev['Sự kiện']) || {} : {};
    const due = evs.filter((e) => e[1] <= key);
    if (due.every(([no]) => st['Sự kiện ' + no] && st['Sự kiện ' + no]['Trạng thái'] && st['Sự kiện ' + no]['Trạng thái'] !== 'Chưa xảy ra')) cur += 1;
    else break;
  }
  if (cur === last) {
    const lastEnd = Math.max(...acts.map((a) => a[2]));
    if (last === acts.length - 1 && key > lastEnd) {
      // Giữa hai phần: dùng Thiên Tiền Sử của phần tiếp theo
      return nextBook && nextBook['Chính truyện'].length ? prehistoryLoc(nextBook, key) : { ...EMPTY_LOC };
    }
    if (key > acts[last][2] && last + 1 < acts.length && key < acts[last + 1][1]) {
      return { "Nguồn gốc": 'Giữa các màn', "Thiên": actPian(acts[last + 1][0]), "Màn": null, "Màn tiếp theo": acts[last + 1][0], "Tên chỉ dẫn": null, "Sự kiện": [] };
    }
  }
  const act = acts[cur];
  return {
    "Nguồn gốc": 'Màn hiện tại', "Thiên": actPian(act[0]), "Màn": act[0], "Màn tiếp theo": acts[cur + 1] ? acts[cur + 1][0] : (nextBook && nextBook['Chính truyện'][0] ? nextBook['Chính truyện'][0][0] : null),
    "Tên chỉ dẫn": act[0], "Sự kiện": act[3].map(([no, a, b, title]) => ['Sự kiện ' + no, a, b, title]),
  };
}

// Bảng thời gian cấp Thiên (dùng để AI định ngày khi Ngày giới ngoại chưa được thiết lập)
function pianTable(index) {
  const rows = [];
  for (const book of (index && index['Phần']) || []) {
    const by = new Map();
    for (const [name, a] of book['Chính truyện']) {
      const p = actPian(name);
      if (!by.has(p)) by.set(p, { "Thiên": p, "Khởi đầu": a, "Số màn": 0 });
      by.get(p)['Số màn'] += 1;
    }
    rows.push(...[...by.values()].map((r) => ({ "Phần": book['Tên'], ...r })));
  }
  return rows;
}

// ───────── Thang đo sức mạnh (ADR 0003) ─────────
const QUALITY_BONUS = Object.freeze({ "Phế": -5, "Phổ thông": 0, "Ưu tú": 2, "Đỉnh cấp": 5, "Thần cấp": 10, "Siêu Thần cấp": 15 });
const GOD_LEVEL = Object.freeze({ "Thần quan": 99, "Thần cấp ba": 100, "Thần cấp hai": 110, "Thần cấp một": 120, "Thần Vương": 150 });
const BEAST_POINTS = [[10, 10], [100, 24], [1e3, 44], [1e4, 70], [5e4, 86], [1e5, 95], [1e6, 109]];
const FIERCE_POINTS = [[2e5, 98], [3e5, 100], [4e5, 101], [5e5, 103], [7e5, 105], [8e5, 108], [9e5, 108], [9.9e5, 109], [1e6, 109]];
const NON_COMBAT_BEAST = /(?:Thiên Mộng Băng Tàm|Thiên Mộng Băng Tằm|Thiên Mộng|phi chiến đấu|không giỏi chiến đấu|không có sức chiến đấu|không có lực công kích)/iu;
function isNonCombatBeast(p) {
  if (!p) return false;
  const text = [p['Họ tên'], p['Chủng tộc'], p['Thân phận'], p['Giải thích']].filter(Boolean).join(' ');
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
function linInterp(points, x) {
  if (x <= points[0][0]) return points[0][1];
  for (let i = 1; i < points.length; i++) {
    const [x0, y0] = points[i - 1], [x1, y1] = points[i];
    if (x <= x1) return y0 + (x - x0) / (x1 - x0) * (y1 - y0);
  }
  return points[points.length - 1][1];
}
// Niên hạn tu vi Hồn thú → Cấp bậc tương đương: mười năm 10, trăm năm 24, nghìn năm 44, vạn năm 70, mười vạn năm 95, Hung thú 98–108 (Đế Thiên 80 vạn năm = 108), triệu năm chiến đấu 109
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
// Ba bậc Cực Hạn Đấu La (chỉ áp dụng cấp 99 phi thần): Chuẩn Bán Thần (+0) / Bán Thần (+2) / Chuẩn Thần (+4)
const LIMIT_TIER_BONUS = Object.freeze({ "Chuẩn Bán Thần": 0, "Bán Thần": 2, "Chuẩn Thần": 4 });
const LIMIT_TIER_POOL = Object.freeze({ "Chuẩn Bán Thần": 80000, "Bán Thần": 110000, "Chuẩn Thần": 150000 });
function limitTierOf(p, part) {
  if (!p || !isNum(p['Cấp bậc Hồn lực']) || p['Cấp bậc Hồn lực'] !== 99 || isTrueGod(p)) return null;
  const t = p['Cực hạn giai vị'];
  return Object.prototype.hasOwnProperty.call(LIMIT_TIER_BONUS, t) ? t : null;
}

// Gia thành Tinh thần lực Thần Nguyên Cảnh (chỉ áp dụng Cực Hạn Đấu La cấp 99 chưa thành thần: Điểm số >= 50000 hoặc có sơ hình Thần thức -> trạng thái thường +1)
function spiritGodBonus(p) {
  if (!p || !isNum(p['Cấp bậc Hồn lực']) || p['Cấp bậc Hồn lực'] !== 99 || isTrueGod(p)) return 0;
  const m = p['Tinh thần lực'];
  if (!isObj(m)) return 0;
  return (isNum(m['Điểm số']) && m['Điểm số'] >= 50000) || !!m['Thần thức'] ? 1 : 0;
}

// Gia thành Hồn hạch ở trạng thái thường (bản hội tụ chống lạm phát với Cực hạn giai vị / Đấu khải 4 chữ; tăng đều không đảo ngược suốt dải 70–99)
// Phân mốc: Hồn Thánh–Hồn Đấu La (<90) / Phong Hào (90–94) / Siêu Cấp (95–98) / Cực Hạn (99)
const CORE_BONUS_TABLE = Object.freeze({
  single: [2, 1, 1, 0],
  dualSync: [4, 3, 2, 1],
  dualYinYang: [5, 4, 3, 2],
  triple: [6, 5, 4, 3],
});
function soulCoreCalc(p, part) {
  const out = { bonus: 0, damaged: false, count: 0, tier: null, evolved: false };
  if (!p || !isObj(p['Hồn hạch'])) return out;
  const list = entriesOf(p['Hồn hạch']).map(([, c]) => c).filter(isObj);
  if (!list.length) return out;
  const active = [];
  for (const c of list) {
    const st = String(c['Giai đoạn'] || 'Ngưng thành');
    if (/Nứt hạch|Tổn thương|Vỡ nát|Nứt tổn/iu.test(st)) { out.damaged = true; continue; }
    if (/Sơ hình|Phong ấn/iu.test(st)) continue;
    active.push(c);
  }
  out.count = active.length;
  if (!active.length || !isNum(p['Cấp bậc Hồn lực']) || isTrueGod(p)) return out;
  const lv = p['Cấp bậc Hồn lực'];
  const band = lv >= 99 ? 3 : lv >= 95 ? 2 : lv >= 90 ? 1 : 0;
  const formTxt = active.map((c) => String(c['Hình thái'] || '')).join(' ');
  let key = 'single';
  if (active.length >= 3 || /Tam sinh|Tam hạch/iu.test(formTxt)) key = 'triple';
  else if (active.length === 2 || /Song hạch|Hỗ bổ|Cộng chấn/iu.test(formTxt)) key = /Âm dương|Hỗ bổ/iu.test(formTxt) ? 'dualYinYang' : 'dualSync';
  out.tier = key;
  out.evolved = active.some((c) => /Thoái biến/iu.test(String(c['Giai đoạn'] || '')));
  out.bonus = CORE_BONUS_TABLE[key][band] + (out.evolved ? 1 : 0);
  return out;
}

// Cấp bậc tương đương Trạng thái thường = quy đổi trị số nguyên tác + Phẩm chất Võ Hồn (từ cấp 95 trở lên không tính, riêng Siêu Thần cấp dưới 120 còn +5) + Cực hạn giai vị + Hồn hạch + Thần Nguyên Cảnh cấp 99; Hồn thú phi chiến đấu cận chiến tối đa 65
function normalLevel(p, part) {
  let base = 0;
  if (isNum(p['Cấp bậc Hồn lực'])) base = p['Cấp bậc Hồn lực'];
  else if (isNum(p['Niên hạn tu vi'])) {
    base = beastLevel(p['Niên hạn tu vi'], p['Hung thú']);
    if (isNonCombatBeast(p)) base = Math.min(base, 65);
  }
  const seat = p['Thần đồ'] && p['Thần đồ']['Thần vị'];
  if (seat && GOD_LEVEL[seat['Thần giai']]) base = Math.max(base, GOD_LEVEL[seat['Thần giai']]);
  if (!seat && GOD_LEVEL[p['Thần giai']]) base = Math.max(base, GOD_LEVEL[p['Thần giai']]);
  let q = 0;
  if (isNum(p['Cấp bậc Hồn lực'])) {
    const w = activeSoul(p);
    if (w) {
      if (base < 95) q = QUALITY_BONUS[w['Phẩm chất']] || 0;
      else if (w['Phẩm chất'] === 'Siêu Thần cấp' && base < 120) q = 5;
    }
  }
  const lt = limitTierOf(p, part);
  const lb = lt ? LIMIT_TIER_BONUS[lt] : 0;
  const cb = soulCoreCalc(p, part).bonus;
  const sb = spiritGodBonus(p);
  return Math.max(0, Math.round(base + q + lb + cb + sb));
}
// Đường cong suy giảm Đấu khải 1–6 chữ theo cấp bậc chủ nhân: tăng đều không đảo ngược, 1–3 chữ phàm trần tối đa 99, 4 chữ Chuẩn Thần (99+4 chữ=105), 6 chữ không thể chỉ dựa vào Đấu khải vượt ngưỡng Thần Vương 140
const ARMOR_BONUS_PTS = Object.freeze({
  1: [[10, 8], [50, 8], [70, 6], [80, 4], [90, 2], [98, 1], [99, 0]],
  2: [[10, 13], [60, 13], [70, 10], [80, 7], [90, 4], [95, 2], [98, 1], [99, 0]],
  3: [[10, 18], [60, 18], [70, 15], [80, 11], [90, 6], [95, 3], [98, 1], [99, 0]],
  4: [[10, 22], [70, 22], [80, 17], [85, 14], [90, 11], [95, 8], [99, 4], [102, 3], [106, 3], [110, 2], [120, 2], [150, 1]],
  5: [[10, 26], [70, 26], [80, 19], [90, 14], [95, 11], [99, 9], [100, 9], [110, 7], [120, 5], [130, 3], [140, 2], [150, 2]],
  6: [[10, 30], [70, 30], [80, 23], [90, 17], [95, 14], [99, 12], [100, 12], [110, 10], [120, 8], [130, 6], [135, 4], [140, 3], [150, 3]],
});
function armorBonus(words, normal, fit = null, isCore = false) {
  const w = clampN(Math.round(Number(words) || 0), 1, 6);
  const lv = Math.max(0, Number(normal) || 0);
  const raw = linInterp(ARMOR_BONUS_PTS[w], lv);
  const coreMul = isCore ? 0.6 : 1;
  const fitMul = isNum(fit) ? clampN(0.5 + 0.5 * (clampN(fit, 0, 100) / 100), 0.5, 1) : 1;
  let b = Math.round(raw * coreMul * fitMul);
  if (w <= 3) {
    if (lv >= 99) return 0;
    b = Math.min(b, Math.max(0, 99 - Math.round(lv)));
  }
  if (w >= 4 && !isCore && lv >= 85 && lv < 99 && (fit == null || fit >= 60)) {
    b = Math.max(b, 99 - Math.round(lv));
  }
  if (lv < 140 && Math.round(lv) + b >= 140) b = Math.max(0, 139 - Math.round(lv));
  return Math.max(0, b);
}
// Hiện tại = Trạng thái thường + lấy lớn nhất giữa Gia thành (lấy cao nhất) và Bảo để − Hạn chế (cộng dồn), rồi ép theo Giới hạn trên
function currentLevel(normal, effects) {
  let bonus = 0, floor = -Infinity, minus = 0, cap = Infinity;
  for (const [, e] of entriesOf(effects)) {
    const v = isNum(e && e['Trị số']) ? e['Trị số'] : 0;
    if (e['Loại hình'] === 'Gia thành') bonus = Math.max(bonus, v);
    else if (e['Loại hình'] === 'Bảo đáy') floor = Math.max(floor, v);
    else if (e['Loại hình'] === 'Hạn chế') minus += v;
    else if (e['Loại hình'] === 'Giới hạn trên') cap = Math.min(cap, v);
  }
  return Math.max(0, Math.round(Math.min(Math.max(normal + bonus, floor) - minus, cap)));
}

// Chênh lệch cấp bậc (quy tắc thẻ này): chênh <5 Ngang tài ngang sức; 5–10 Chênh lệch rõ rệt; 11–20 Áp chế; >20 Nghiền ép; từ cấp 90 trở lên mỗi cấp tính bằng 3 cấp; vượt đại tầng thứ trực tiếp Nghiền ép
// Trong Đấu 1–3 & Thần Giới, 100–109 là dải Chuẩn Thần/Hung thú cấp cao, chỉ người ngưng tụ Thần vị/Thần giai mới tính là "Thần", tránh Hung thú nhận nhầm miễn dịch Thần-Phàm
const adjLevel = (x) => (x <= 90 ? x : 90 + (x - 90) * 3);
function bigTier(eq, part, seat) {
  return seat ? 1 : 0;
}
const TIER_NAME = Object.freeze({ "Khác": ['Phàm nhân', 'Thần'] });
const NEED = Object.freeze({ "Ngang tài ngang sức": 0, "Chênh lệch rõ rệt": 1, "Áp chế": 2, "Nghiền ép": null });
const bandOf = (a) => (a < 5 ? 'Ngang tài ngang sức' : a <= 10 ? 'Chênh lệch rõ rệt' : a <= 20 ? 'Áp chế' : 'Nghiền ép');
/** h, o: { "Hiện tại", "Trạng thái thường", "Thần vị"(bool) }. Giá trị chênh lệch = Hiện tại của Nhân vật chính − Hiện tại của Đối phương (chênh lệch cấp độ gốc); Cục diện phán định theo mức chênh đã quy đổi;
 *  Đại tầng thứ định theo Trạng thái thường và Thần vị, các gia thành tạm thời như Đấu khải, Lĩnh vực sẽ không nâng người thành "Thần". */
function gapOf(h, o, part) {
  const d = h['Hiện tại'] - o['Hiện tại'], a = Math.abs(adjLevel(h['Hiện tại']) - adjLevel(o['Hiện tại']));
  const nh = isNum(h['Trạng thái thường']) ? h['Trạng thái thường'] : h['Hiện tại'], no = isNum(o['Trạng thái thường']) ? o['Trạng thái thường'] : o['Hiện tại'];
  const th = bigTier(nh, part, h['Thần vị']), to = bigTier(no, part, o['Thần vị']);
  const names = TIER_NAME['Khác'];
  if (th !== to) {
    return { "Cục diện": 'Nghiền ép', "Giá trị chênh lệch": d, "Bên mạnh": th > to ? 'Nhân vật chính' : 'Đối phương', "Điều kiện cần để vượt cấp": null, "Giải thích": `Vượt đại tầng thứ: ${names[th]} đấu ${names[to]}, chỉ có thể chạy, câu giờ, cầu viện hoặc đàm phán` };
  }
  
  const CụcDiện = bandOf(a);
  return {
    "Cục diện": CụcDiện, "Giá trị chênh lệch": d, "Bên mạnh": a < 5 ? 'Tương đương' : d > 0 ? 'Nhân vật chính' : 'Đối phương', "Điều kiện cần để vượt cấp": NEED[CụcDiện],
    "Giải thích": CụcDiện !== bandOf(Math.abs(d)) ? `Từ cấp 90 trở lên mỗi cấp tính bằng 3 cấp (sau quy đổi chênh ${a})` : '',
  };
}

// ───────── Danh hiệu, Ngưỡng tiếp theo, Cảnh giới Tinh thần lực ─────────
const TITLES = ['Hồn Sĩ', 'Hồn Sư', 'Đại Hồn Sư', 'Hồn Tôn', 'Hồn Tông', 'Hồn Vương', 'Hồn Đế', 'Hồn Thánh', 'Hồn Đấu La', 'Phong Hào Đấu La'];
function beastTitle(years, fierce) {
  if (!isNum(years)) return 'Hồn thú';
  if (years >= 1e6) return 'Hồn thú triệu năm';
  if (fierce) return 'Hung thú';
  if (years >= 1e5) return 'Hồn thú mười vạn năm';
  if (years >= 1e4) return 'Hồn thú vạn năm';
  if (years >= 1e3) return 'Hồn thú nghìn năm';
  if (years >= 100) return 'Hồn thú trăm năm';
  return 'Hồn thú mười năm';
}
function titleOf(p, part) {
  const seat = p['Thần đồ'] && p['Thần đồ']['Thần vị'];
  if (seat && seat['Thần giai']) return seat['Thần giai'];
  if (p['Thần giai'] && GOD_LEVEL[p['Thần giai']]) return p['Thần giai'];
  const L = p['Cấp bậc Hồn lực'];
  if (!isNum(L)) return p['Xuất thân'] === 'Hồn thú' || isNum(p['Niên hạn tu vi']) ? beastTitle(p['Niên hạn tu vi'], p['Hung thú']) : '';
  
  if (L >= 99) { const lt = limitTierOf(p, part); return lt ? 'Cực Hạn Đấu La · ' + lt : 'Cực Hạn Đấu La'; }
  if (L >= 95) return 'Siêu Cấp Đấu La';
  // Khi kẹt ở cấp tròn chục, đã lấy được Hồn hoàn tiếp theo thì tính là bước vào bậc tiếp theo (cấp 30 ba hoàn = Hồn Tôn)
  const idx = Math.max(Math.ceil(L / 10) - 1, Math.min(ringCount(p), Math.floor(L / 10)));
  return TITLES[clampN(idx, 0, 9)];
}
const RING_ORD = ['', 'Nhất', 'Nhị', 'Tam', 'Tứ', 'Ngũ', 'Lục', 'Thất', 'Bát', 'Cửu', 'Thập'];
function ringCount(p) {
  let n = 0;
  for (const [, w] of entriesOf(p['Võ Hồn'])) {
    if (!w || w['Hình thái'] === 'Huyết mạch') continue;
    n = Math.max(n, (w['Hồn hoàn'] || []).filter((r) => r && !r['Thần cấp']).length);
  }
  return n;
}
function heroBottleneck(p) {
  const L = p['Cấp bậc Hồn lực'];
  if (!isNum(L) || isTrueGod(p)) return null;
  if (L >= 90) return 99;
  const rings = ringCount(p);
  const expectedCap = (rings + 1) * 10;
  if (expectedCap >= L) return Math.min(90, expectedCap);
  return L % 10 === 0 ? L : Math.min(90, Math.ceil(L / 10) * 10);
}
function nextHurdle(p, part) {
  const L = p['Cấp bậc Hồn lực'];
  const seat = p['Thần đồ'] && p['Thần đồ']['Thần vị'];
  if (!isNum(L)) {
    const y = p['Niên hạn tu vi'];
    if (!isNum(y)) return null;
    if (y < 1e5) return { "Cấp độ": null, "Giải thích": `Thiên kiếp mười vạn năm · Còn thiếu ${cnNumber(1e5 - y)} năm` };
    if (y < 1e6) return { "Cấp độ": null, "Giải thích": p['Hung thú'] ? 'Thiên kiếp tiếp theo · Tiến tới triệu năm' : 'Thiên kiếp mười vạn năm đã tới · Vượt qua sẽ thành Hung thú' };
    return { "Cấp độ": null, "Giải thích": 'Triệu năm · Cận thần' };
  }
  if (seat) return { "Cấp độ": null, "Giải thích": 'Đã thành thần · Thăng cấp Thần giai theo cốt truyện' };
  if (L >= 99) {
    const lt = limitTierOf(p, part);
    if (lt === 'Chuẩn Bán Thần') return { "Cấp độ": 99, "Giải thích": 'Cấp 99 · Cực Hạn Đấu La · Bán Thần (lĩnh ngộ sơ hình pháp tắc)' };
    if (lt === 'Bán Thần') return { "Cấp độ": 99, "Giải thích": 'Cấp 99 · Cực Hạn Đấu La · Chuẩn Thần (đỉnh cao phàm trần)' };
    if (lt === 'Chuẩn Thần') return { "Cấp độ": null, "Giải thích": 'Cấp 99 · Chuẩn Thần đỉnh phong; muốn lên nữa cần kế thừa Thần vị' };
    return { "Cấp độ": null, "Giải thích": 'Cấp 99 · Cực Hạn Đấu La (Chuẩn Bán Thần → Bán Thần → Chuẩn Thần); muốn lên nữa cần kế thừa Thần vị' };
  }
  if (L >= 90) return { "Cấp độ": 99, "Giải thích": 'Cấp 99 · Cực Hạn Đấu La; muốn lên nữa cần Thần vị' };
  const rings = ringCount(p);
  let T = Math.max(10, Math.ceil(L / 10) * 10);
  while (rings >= T / 10 && T < 90) T += 10;
  const need = T / 10;
  return { "Cấp độ": T, "Giải thích": `Bình cảnh cấp ${T} · Cần Đệ ${RING_ORD[need] || need} Hồn Hoàn` };
}
const SPIRIT_REALMS = ['Linh Nguyên Cảnh', 'Linh Thông Cảnh', 'Linh Hải Cảnh', 'Linh Uyên Cảnh', 'Linh Vực Cảnh', 'Thần Nguyên Cảnh'];
function spiritRealm(points, part) {
  if (!isNum(points)) return null;
  const cut = [100, 500, 5000, 20000, 50000];
  let i = 0;
  while (i < cut.length && points >= cut[i]) i += 1;
  return SPIRIT_REALMS[i];
}

// ───────── Màu sắc Hồn hoàn ─────────
function ringColor(r) {
  if (r['Thần cấp']) return 'Thần kim';
  if (r['Hung thú']) return 'Cam kim';
  const y = r['Niên hạn'];
  if (!isNum(y)) return 'Đặc biệt'; // Huyết mạch Hồn hoàn v.v. không tính theo niên hạn, hiển thị xem Màu đặc biệt
  if (y >= 1e6) return 'Kim';
  if (y >= 1e5) return 'Đỏ';
  if (y >= 1e4) return 'Đen';
  if (y >= 1e3) return 'Tím';
  if (y >= 100) return 'Vàng';
  return 'Trắng';
}
const goldLines = (r, color) => (color === 'Đỏ' && isNum(r['Niên hạn']) ? Math.floor(r['Niên hạn'] / 1e5) : 0);

// ───────── Hảo cảm ─────────
const AFFECTION_STAGES = Object.freeze([
  [-151, 'Không đội trời chung'], [-101, 'Thù thị'], [-51, 'Địch ý'], [-21, 'Đề phòng'], [20, 'Người dưng'],
  [50, 'Thân thiện'], [100, 'Tin tưởng'], [150, 'Thân cận'], [Infinity, 'Sinh tử chi giao'],
]);
function affectionStage(v) {
  if (!isNum(v)) return 'Người dưng';
  if (v <= -151) return 'Không đội trời chung';
  for (const [hi, name] of AFFECTION_STAGES.slice(1)) if (v <= hi) return name;
  return 'Sinh tử chi giao';
}

// ───────── Tầng thời gian ─────────
const LAYERS = Object.freeze(['Lịch sử thực tế', 'Thần Giới', 'Tiểu thế giới', 'Huyễn cảnh', 'Thế giới ảo']);
const DAMAGE_MODE = Object.freeze({ "Lịch sử thực tế": 'Chân thực', "Thần Giới": 'Chân thực', "Tiểu thế giới": 'Chân thực', "Huyễn cảnh": 'Chỉ trừ Tinh thần', "Thế giới ảo": 'Khí huyết hình chiếu' });

// ───────── Bể dung lượng Hồn lực / Thần lực thực (ADR 0007) ─────────
const SOUL_POOL_PTS = Object.freeze([
  [0, 20], [10, 100], [20, 240], [30, 500], [40, 1000], [50, 2000], [60, 4000],
  [70, 8000], [80, 15000], [90, 30000], [95, 50000], [99, 80000],
  [100, 150000], [108, 280000], [110, 350000], [120, 800000], [135, 1500000], [150, 2500000], [160, 3500000],
]);
function nicePool(n) {
  const v = Math.max(20, n);
  const step = v < 200 ? 5 : v < 2000 ? 10 : v < 20000 ? 100 : v < 200000 ? 1000 : 5000;
  return Math.round(v / step) * step;
}
function maxSoulPower(p, part) {
  let lv = 0;
  if (p && isNum(p['Cấp bậc Hồn lực'])) lv = p['Cấp bậc Hồn lực'];
  else if (p && isNum(p['Niên hạn tu vi'])) lv = isNonCombatBeast(p) && p['Niên hạn tu vi'] >= 1e5 ? 100 : beastLevel(p['Niên hạn tu vi'], p['Hung thú']);
  const seat = p && p['Thần đồ'] && p['Thần đồ']['Thần vị'];
  if (seat && GOD_LEVEL[seat['Thần giai']]) lv = Math.max(lv, GOD_LEVEL[seat['Thần giai']]);
  if (!seat && p && GOD_LEVEL[p['Thần giai']]) lv = Math.max(lv, GOD_LEVEL[p['Thần giai']]);
  const lt = limitTierOf(p, part);
  if (lt && lv === 99) return LIMIT_TIER_POOL[lt];
  return nicePool(linInterp(SOUL_POOL_PTS, Math.max(0, lv)));
}

// ───────── Ví tiền 3 loại tiền minh văn & kiểm tra tiền tệ theo phần (ADR 0007) ─────────
const SOUL_COIN_UNIT = Object.freeze({
  'kim hồn tệ': 100, 'kim tệ': 100, 'kim': 100, 'vàng': 100, 'đồng vàng': 100, '金魂币': 100, '金币': 100, '金': 100,
  'ngân hồn tệ': 10, 'ngân tệ': 10, 'ngân': 10, 'bạc': 10, 'đồng bạc': 10, '银魂币': 10, '银币': 10, '银': 10,
  'đồng hồn tệ': 1, 'đồng tệ': 1, 'đồng': 1, 'hồn tệ': 1, 'tổng đồng hồn tệ': 1, 'tổng đồng tệ': 1, '铜魂币': 1, '铜币': 1, '铜': 1, '魂币': 1, '铜魂币总计': 1,
});
const PART_CURRENCIES = Object.freeze({
  "Đấu 3": new Set(['Liên Bang Tệ', 'Tinh La Tệ', 'Đấu Linh Tệ']),
  "Thần Giới": new Set(),
});
const MODERN_COIN_ALIAS = Object.freeze({
  'liên bang tệ': 'Liên Bang Tệ', 'tiền liên bang': 'Liên Bang Tệ', '联邦币': 'Liên Bang Tệ',
  'tinh la tệ': 'Tinh La Tệ', 'tiền tinh la': 'Tinh La Tệ', '星罗币': 'Tinh La Tệ',
  'đấu linh tệ': 'Đấu Linh Tệ', 'tiền đấu linh': 'Đấu Linh Tệ', '斗灵币': 'Đấu Linh Tệ',
});
function parseSoulCoinValue(val, defaultCopper = 100) {
  if (isNum(val)) return val * defaultCopper;
  if (typeof val !== 'string') return null;
  const s = val.replace(/[,，]/g, '').replace(/\s+/g, ' ').trim().replace(/^(?:khoảng|gần|hơn|xấp xỉ)\s+/iu, '');
  if (!s) return null;
  const segRe = /(-?\d+(?:\.\d+)?(?:\s*(?:nghìn|ngàn|vạn|triệu|ức))?|(?:một|hai|ba|bốn|tư|năm|sáu|bảy|tám|chín|mười|linh|lẻ|mươi|trăm|nghìn|ngàn|vạn|triệu|ức|\s)+)\s*(?:viên|枚|个|đồng(?=\s+(?:kim|ngân|vàng|bạc)))?\s*(kim hồn tệ|ngân hồn tệ|đồng hồn tệ|kim tệ|ngân tệ|đồng tệ|đồng vàng|đồng bạc|kim|ngân|vàng|bạc|đồng|金魂币|银魂币|铜魂币|金币|银币|铜币|金|银|铜)/giu;
  let sum = 0, matched = '', m;
  while ((m = segRe.exec(s)) !== null) {
    const n = parseAmount(m[1]);
    if (n == null) return null;
    const unitKey = m[2].toLowerCase();
    const u = unitKey.startsWith('kim') || unitKey.includes('vàng') || unitKey.startsWith('金') ? 100 : unitKey.startsWith('ngân') || unitKey.includes('bạc') || unitKey.startsWith('银') ? 10 : 1;
    sum += n * u;
    matched += m[0];
  }
  if (matched && s.replace(segRe, '').trim() === '') return sum;
  const plain = s.replace(/\s*(?:viên|đồng|hồn tệ|tệ|枚|个|魂币|币)$/iu, '');
  const n = parseAmount(plain);
  return n == null ? null : n * defaultCopper;
}
function splitCopper(totalCopper) {
  const c = Math.max(0, Math.round(totalCopper || 0));
  return { "Kim Hồn Tệ": Math.floor(c / 100), "Ngân Hồn Tệ": Math.floor((c % 100) / 10), "Đồng Hồn Tệ": c % 10 };
}
function parseModernCoinValue(val) {
  if (isNum(val)) return val;
  if (typeof val !== 'string') return null;
  const s = val.replace(/[,，]/g, '').replace(/\s+/g, ' ').trim()
    .replace(/^(?:khoảng|gần|hơn|xấp xỉ)\s+/iu, '')
    .replace(/\s*(?:liên bang tệ|tinh la tệ|đấu linh tệ|hồn tệ|tệ|viên|tờ|đồng|联邦币|星罗币|斗灵币|币|元)$/iu, '');
  return parseAmount(s);
}
function normalizeWallet(raw, part) {
  if (!isObj(raw)) return {};
  const keys = Object.keys(raw);
  if (!keys.length) return {};
  const hasSoulCoin = keys.some((k) => Object.prototype.hasOwnProperty.call(SOUL_COIN_UNIT, String(k).trim().toLowerCase()));
  if (part === 'Đấu 1' || part === 'Đấu 2' || (!part && hasSoulCoin)) {
    let copper = 0, seen = false;
    for (const [k, v] of Object.entries(raw)) {
      const unit = SOUL_COIN_UNIT[String(k).trim().toLowerCase()];
      if (!unit) continue;
      const c = parseSoulCoinValue(v, unit);
      if (c != null) { copper += c; seen = true; }
    }
    return seen ? splitCopper(copper) : { "Kim Hồn Tệ": 0, "Ngân Hồn Tệ": 0, "Đồng Hồn Tệ": 0 };
  }
  if (part && Object.prototype.hasOwnProperty.call(PART_CURRENCIES, part)) {
    const allow = PART_CURRENCIES[part];
    if (!allow.size) return {};
    const out = {};
    for (const [k, v] of Object.entries(raw)) {
      const rawKey = String(k).trim();
      const key = MODERN_COIN_ALIAS[rawKey.toLowerCase()] || rawKey;
      if (!allow.has(key)) continue;
      const n = parseModernCoinValue(v);
      if (n != null) out[key] = (out[key] || 0) + Math.max(0, Math.round(n));
    }
    return out;
  }
  const out = {};
  for (const [k, v] of Object.entries(raw)) {
    const n = parseModernCoinValue(v);
    if (n != null) out[String(k).trim()] = Math.max(0, Math.round(n));
  }
  return out;
}

// Mục lục màn (dạng rút gọn của Mã nguồn/Mục lục màn/Mục lục màn.json)
const ACT_INDEX = {"Phần":[{"Tên":"Đấu 1","Thiên Tiền Sử":"Đấu La Đại Lục Thiên Tiền Sử","Tiền sử":[["Đấu La Đại Lục Thiên Tiền Sử · Màn thứ nhất: Hải lục viễn cổ và mối thù xưa",-973459393,26550606,[[1,-973459393,26550606,"Ma Kình mười vạn năm kẹt ải thành thần"],[2,-183509689,-173499690,"Ngàn năm thống nhất biển cả, tín ngưỡng thành thần"],[3,-173499689,-173499689,"Thâm Hải Ma Kình bị thương mất mắt trái"],[4,-73508998,-73508998,"Cứu thanh xà kết duyên tỷ đệ"],[5,24870115,24880114,"Ngoại thích thợ rèn sáng lập Lực tộc"],[6,25210207,25210207,"La Sát lưu tà xâm thực Sát Giới"],[7,25500307,26000306,"Bát Khảo được ban thưởng bước lên tuyệt đỉnh"],[8,25540622,25540622,"Kình Vương giết đệ kết huyết thù"],[9,25540622,26540621,"Thử xông Kình Hải trăm năm ngưng chiến"],[10,25550601,25560531,"Binh kiến phản hậu nuốt chửng trưởng thành"],[11,25570603,25570603,"Dòm ngó Vương Hồ ngược lại bị đuổi"],[12,25750409,25750409,"Chết đi hoàn hồn thức tỉnh Quỷ Võ Hồn"]]],["Đấu La Đại Lục Thiên Tiền Sử · Màn thứ hai: Song tinh trưởng thành và tuyệt nghệ tiền kiếp",25820101,26270127,[[1,25820101,25820101,"Trăm nỏ đồng loạt giữ vững Đường Môn"],[2,25830817,25830817,"Lời cược sơ ngộ se duyên tình cảm"],[3,25870115,26170114,"Song tinh trưởng thành nhận cốt xuất tông"],[4,25870128,26270127,"Kiếm phụ leo đỉnh bại trận ngậm cười qua đời"],[5,25920101,25920101,"Kẻ vô công dùng châm giết cao thủ"],[6,25920115,25920115,"Bạch thị mất sớm để lại con nhỏ"],[7,25920330,25920330,"Ba Tái Tây xưa vượt hai trăm hai mươi tám"],[8,26010115,26020114,"Ngự tộc nhận xây sơn môn Hạo Thiên"],[9,26010207,26010207,"Hai ngàn Hồn sư chinh đảo thảm bại"],[10,26010207,26010207,"Đường Thần thắng nửa đường đổi ước phong sơn"],[11,26010307,26010309,"Lưỡng Nhạc ra hải đảo cả hai đều bại"],[12,26010310,26010310,"Tình ước cấp một trăm lỡ cách mấy chục năm"]]],["Đấu La Đại Lục Thiên Tiền Sử · Màn thứ ba: Thiếu niên hai kiếp mỗi người tìm đường",26020101,26301231,[[1,26020101,26301231,"Thiếu niên ngoại môn cầu tuyệt học"],[2,26020307,26020307,"Huynh đệ đưa thư bị Hải Hồn sư bắt"],[3,26020310,26120309,"Biến dị bị khinh chưa thành niên đã rời tộc"],[4,26040115,26040115,"Cách đời chọn định truyền nhân Hạo Thiên"],[5,26050115,26060114,"Dạy Hạo đúc rèn cả tộc trung thành"],[6,26070115,26070714,"Nửa năm áp lực nước luyện thành liên chùy"],[7,26070115,26120114,"Năm năm tu luyện vượt qua sáu mươi"],[8,26070415,26070415,"Thám hiểm chia được đai trữ vật"],[9,26100310,26110309,"Tuổi nhỏ khổ tu muốn bảo vệ mẹ"],[10,26120310,26120310,"Tiểu Cương bị đuổi rời khỏi gia tộc"]]],["Đấu La Đại Lục Thiên Tiền Sử · Màn thứ tư: Thánh nữ dứt tình Hạo Thiên định duyên",26150115,26250113,[[1,26150115,26150115,"Hai mươi tám tuổi xông ra khỏi địa ngục"],[2,26150720,26150720,"Cựu Giáo hoàng săn được Trí Tuệ Cốt"],[3,26170114,26250113,"Ba người đồng hành huynh lui định duyên"],[4,26170310,26190309,"Thánh nữ tương luyến cuối cùng dứt tình"],[5,26190210,26190210,"Giáo hoàng dùng bạo lực chia rẽ mối tình đầu"],[6,26190310,26191209,"Giam cầm sinh nở trút hận nhầm con gái"],[7,26190922,26190922,"Thái Nặc khiêu chiến cường địch cầu hôn"],[8,26200310,26210309,"Ba người đồng hành kết thành Thiết Tam Giác"],[9,26200910,26200910,"Mẹ bệnh mất trên đường du lịch"],[10,26200910,26200910,"Thánh Long Bản Tướng chỉ thành một nửa"]]],["Đấu La Đại Lục Thiên Tiền Sử · Màn thứ năm: Rời tông cầu thần Thiết Tam Giác ly tán",26210207,26550408,[[1,26210207,26210207,"Đường Thần rời tông truy tìm trăm cấp"],[2,26210208,26550408,"Tu La chịu khảo hóa thành Sát Vương"],[3,26240307,26240309,"Tỏ tình lựa chọn giữ trọn tình huynh muội"],[4,26240310,26240310,"Đêm tân hôn nhận thân kinh động phá tan nhân duyên"],[5,26240310,26440309,"Ly biệt trốn tình gửi lòng nghiên cứu"],[6,26240311,26240313,"Nhị Long rời tộc tìm kiếm Tiểu Cương"],[7,26240410,26240410,"Sau nỗi đau tình trường tàn sát khu rừng"],[8,26240510,26240512,"Làm bị thương tộc đệ dẫn tới truy sát"]]],["Đấu La Đại Lục Thiên Tiền Sử · Màn thứ sáu: Ẩn cư chờ con và nguy cơ tông môn",26250114,26310115,[[1,26250114,26250213,"Chặn đường về, tông môn bị chiếu lệnh ép bức"],[2,26250213,26310115,"Ẩn thế thành hôn, chờ đón con nhỏ"],[3,26250214,26250214,"Lấy thực lực khuất phục trưởng lão, kế thừa ngôi vị tông chủ"],[4,26290311,26290311,"Thử dùng kỳ thảo suýt bị độc chết"]]]],"Chính truyện":[["Thánh Hồn Thôn Thiên · Màn thứ nhất: Tuyệt nhai chuyển sinh gió mưa nhập thế",26310101,26361214,[[1,26310101,26310101,"Để lại liên hoa nhảy xuống tuyệt nhai"],[2,26310115,26361214,"Lớn lên lần nữa trong nhà thợ rèn"],[3,26310115,26310115,"Lực tộc theo Đường Hạo rời tông"],[4,26310115,26310117,"A Ngân hiến tế Hạo Thiên huyết chiến"],[5,26310118,26310217,"Hạt cỏ lưu cốc phong tông tránh họa"]]],["Thánh Hồn Thôn Thiên · Màn thứ hai: Giáo hoàng đổi ngôi bốn tộc lưu lạc",26310215,26500922,[[1,26310215,26310215,"Bỉ Bỉ Đông thôn phệ tiền nhiệm Giáo hoàng"],[2,26310216,26310216,"Mới lên ngôi đề xuất Liệp Hồn bị ép lùi"],[3,26310216,26500922,"Đóng cửa khổ tu tích lũy lực lượng tông môn"],[4,26310216,26310315,"Mất con truy sát Đường Hạo rồi mất dấu"],[5,26310316,26310316,"Thu mua gặp tập kích đau đớn mất con trưởng"],[6,26310331,26410330,"Tế tư hộ trì bảy trụ vượt khảo"],[7,26320115,26320115,"Phá tộc gặp tập kích mất nửa tộc nhân"],[8,26320115,26330114,"Cải tạo thành phủ đứng vững ở Long Hưng"],[9,26320115,26330114,"Ngự tộc giúp xây Lực phủ ở Thiên Đấu"],[10,26320115,26320115,"Phá tộc gặp tập kích huynh đệ thất lạc"]]],["Thánh Hồn Thôn Thiên · Màn thứ ba: Oán cũ Phong Hào và ám độc hoàng thất",26330310,26350327,[[1,26330310,26340309,"Bạn cũ khuyên giải thu liễm sát tính"],[2,26330811,26330811,"Mười sáu chủ giáo vây mà không bắt được"],[3,26330821,26330821,"Hộ pháp bắt cóc người trực hệ tông môn"],[4,26330821,26330821,"Đầu trâu ngoi lên hồ kinh động đẩy lui Phong Hào"],[5,26340310,26340310,"Kim Ngạc chủ trì lễ sách phong Độc Phong Hào"],[6,26340311,26340311,"Sáu Đầu Minh Tích vào cốc nổ xác"],[7,26350327,26350327,"Mẫu thân tặng lược chúc phúc nữ nhi"]]],["Thánh Hồn Thôn Thiên · Màn thứ tư: Thiếu niên thí luyện song hồn sơ tỉnh",26351013,26370414,[[1,26351013,26351015,"Sau khi nghị sự lập trữ vị, ấu hoàng tử chết yểu"],[2,26361015,26361114,"Lại mất hoàng tử, tra độc dạy cách ngụy trang"],[3,26361230,26370110,"Vạn búa đổi lấy thí luyện"],[4,26370113,26370113,"Ngọn cỏ thắp sáng quả cầu thủy tinh"],[5,26370113,26370113,"Võ Hồn thứ hai đánh thức tình cha"],[6,26370113,26370412,"Cha truyền lại liên chùy pháp"],[7,26370413,26370414,"Mang theo tụ tiễn rời thôn"]]],["Nặc Đinh Thiên · Màn thứ nhất: Bái sư kết bạn cùng bước vào hồn đồ",26370414,26380429,[[1,26370414,26370414,"Nhận ra song hồn từ giấy chứng nhận"],[2,26370414,26370414,"Thất Xá hai lần đổi lão đại"],[3,26370414,26370414,"Chọn con đường cho Lam Ngân Thảo"],[4,26370414,26370414,"Nhu kỹ chạm trán phi thạch"],[5,26370415,26370416,"Đeo đai ngọc bước vào rừng rậm"],[6,26370416,26370416,"Ám khí phản kích rắn truy mạng"],[7,26370416,26370420,"Cỏ được Hồn hoàn, thầy được cứu"],[8,26370428,26370430,"Triền Nhiễu chế phục bá vương học viện"],[9,26370430,26370430,"Đăng ký soi ra cấp mười ba"],[10,26370430,26380429,"Liên chùy đổi lấy công việc đầu tiên"]]],["Nặc Đinh Thiên · Màn thứ hai: Phụ thân gửi con huynh muội nhận nhau",26380428,26501101,[[1,26380428,26380429,"Để lại thư rồi gửi gắm nhi tử"],[2,26380430,26380430,"Nhận lại người thân trước căn nhà trống"],[3,26390416,26390416,"Lần đầu gặp Hỏa Vũ liền đem lòng theo đuổi"],[4,26390715,26390715,"Viện trưởng giúp lấy hoàn Quỷ Đằng"],[5,26390810,26430809,"Tốt nghiệp chọn đường đến Tác Thác"],[6,26400721,26410720,"Một năm săn nhện thành Bất Tử Chi Thân"],[7,26401013,26401013,"Thân vương cứu mạng kết nên ân xưa"],[8,26401102,26501101,"Âm thầm chu cấp giữ gìn tôn nghiêm của tộc"]]],["Nặc Đinh Thiên · Màn thứ ba: Sáu năm học tập và dòng chảy ngầm các phương",26401103,26510102,[[1,26401103,26501102,"Tình cờ có được Huyết Tham giấu kỹ không bán"],[2,26410103,26510102,"Mười năm luyện liệu chế ra nhuyễn giáp"],[3,26410331,26410331,"Âu Á xông bầy cá mập hoàn thành Hắc Tứ"],[4,26410809,26410809,"Săn hổ lấy được hoàn nghìn năm"],[5,26410823,26410823,"Lễ trưởng thành thề dâng trọn đời cho Điện"],[6,26420811,26420811,"Từ chối tài trợ của hoàng thất"],[7,26420811,26420811,"Phát hiện thiếu niên Tà Hỏa trong thôn"],[8,26420811,26420811,"Tiểu Vũ dụ địch thi triển Trọng Suất"]]],["Quái Vật Học Viện Thiên · Màn thứ nhất: Tác Thác giao phong vượt ải nhập học",26430809,26430812,[[1,26430809,26430809,"Lam Ngân Thảo bức ra Bạch Hổ Biến"],[2,26430810,26430810,"Thủy tinh nát mở ra Long Tu Châm"],[3,26430811,26430811,"Cửa ải quái vật đầu thôn mở cửa"],[4,26430811,26430811,"Bốn người hợp kích khó vượt Hồn Thánh"],[5,26430811,26430811,"Đầy mình ám khí bức qua ải thi"],[6,26430811,26430812,"Tỉnh dậy ở ký túc xá mới thu hồi ám khí"],[7,26430811,26430811,"Trong đêm đen đòi lại cho kẻ nhỏ"]]],["Quái Vật Học Viện Thiên · Màn thứ hai: Kiêu ngạo chạm trán trận đấu hồn đầu tiên",26430812,26430812,[[1,26430812,26430812,"Tìm bữa sáng đụng phải Tà Hỏa"],[2,26430812,26430812,"Nhận thư viện trưởng mở tiết học đầu tiên"],[3,26430812,26430812,"Tông chủ từ chối đón con gái về nhà"],[4,26430812,26430812,"Kiêu ngạo chạm trán trước mặt đồng bạn"],[5,26430812,26430812,"Tổ hợp Tam Ngũ bước lên đấu đài"],[6,26430812,26430812,"Yêu Cung thắng trận đầu trước Thiết Giác Ngưu"],[7,26430812,26430812,"Lưới dây chặn đứng U Minh Đột Thứ"],[8,26430812,26430812,"Song chùy truy tung suýt phá tổ hợp"],[9,26430812,26430812,"Tiền bạc không mua được đồng bạn"]]],["Tinh Đấu Sâm Lâm Thiên · Màn thứ nhất: Xúc xích thăng cấp tranh đoạt hoàn rắn",26430813,26430817,[[1,26430813,26430813,"Tiết học xúc xích đón cấp ba mươi"],[2,26430814,26430814,"Liên thủ chiến Huyền Quy trên trấn"],[3,26430815,26430815,"Rắn ngàn năm dẫn tới tranh chấp chủ quyền"],[4,26430815,26430815,"Truy thương rắn nhưng lại để nó chạy thoát"],[5,26430815,26430815,"Thắng hoàn rắn lại thấy bay lượn"],[6,26430816,26430817,"Hai ngày tìm hoàn bàn chuyện giết bừa"],[7,26430816,26430816,"Truy thương Ma Chu lại mất mục tiêu"]]],["Tinh Đấu Sâm Lâm Thiên · Màn thứ hai: Đuổi muội săn nhện ngoại cốt sơ sinh",26430817,26430822,[[1,26430817,26430817,"Vua rừng bắt mất Tiểu Vũ"],[2,26430817,26430817,"Trên đường đuổi muội dùng nỏ giết Ma Chu"],[3,26430817,26430817,"Nhị Minh canh giữ tự ngưng hoàn"],[4,26430817,26430817,"Lại gặp Long Xà phi đao giải quyết tranh chấp"],[5,26430817,26430818,"Trong sương máu mọc ra tám chân nhện"],[6,26430818,26430821,"Thử nỏ hẹn trang bị lại về học viện"],[7,26430821,26430821,"Vinh Vinh thay tông môn hỏi mua ám khí"],[8,26430821,26430821,"Sư trưởng nghe tình hình hiểm nguy lại nhắc khúc mắc cũ"],[9,26430822,26430822,"Chân nhện được xác nhận là Ngoại Phụ Hồn Cốt"],[10,26430822,26430822,"Bản vẽ đổi lấy mặc cả ở tiệm rèn"],[11,26430822,26430822,"Ba hoàn lấy được lòng tin của cha con họ Thiết"]]],["Tác Thác Đấu Hồn Thiên · Màn thứ nhất: Mang nặng gánh chung cùng trải khổ luyện",26430823,26431130,[[1,26430823,26430823,"Giao đấu làm lộ sơ hở của từng người"],[2,26430823,26430823,"Cùng gánh nặng không bỏ rơi đồng đội"],[3,26430823,26430823,"Tỉnh dậy sau tắm thuốc cùng ăn bữa tối"],[4,26430824,26431123,"Ba tháng khổ luyện rèn chắc cơ thể"],[5,26431124,26431124,"Béo bị thương cầu cứu đồng đội"],[6,26431124,26431124,"Bát Đoạn Suất đánh trọng thương Bất Lạc"],[7,26431124,26431124,"Đồng bọn cứu người gieo mầm thù hận"],[8,26431130,26431130,"Kinh phí cạn kiệt vẫn tiếp tục đặc huấn"]]],["Tác Thác Đấu Hồn Thiên · Màn thứ hai: Thất Quái đeo mặt nạ nghênh chiến Hoàng Đấu",26431201,26431229,[[1,26431201,26431201,"Đeo mặt nạ tiến quân Đấu Hồn"],[2,26431201,26431201,"Tam Ngũ thắng nhanh tổ hợp Mèo Chuột"],[3,26431201,26431201,"Bay lên không kéo hết Cuồng Nhiệt lật ngược thế cờ"],[4,26431201,26431202,"Thắng trận đầu được khen Vinh Vinh xin lỗi"],[5,26431203,26431228,"Liên chiến liên thắng áp sát huy hiệu Ngân"],[6,26431229,26431229,"Nhận lời thách đấu từ cường địch Hoàng Đấu"],[7,26431229,26431229,"Tần Minh răn dạy chớ khinh Lam Ngân Thảo"],[8,26431229,26431229,"Bạch Hổ Chu Mâu dốc sức thắng Hoàng Đấu"],[9,26431229,26431229,"Sau khi bại nhận lỗi chấp nhận trắc trở"]]],["Tác Thác Đấu Hồn Thiên · Màn thứ ba: Sư môn trùng phùng mưu tính viễn hành",26431229,26440216,[[1,26431229,26431229,"Đàn anh bái sư lộ ra họ Ngọc"],[2,26431229,26431229,"Một tháng nhảy vọt Kim Đấu Hồn"],[3,26431229,26431229,"Chú cháu trùng phùng khuyên bỏ kiêu ngạo"],[4,26431229,26431229,"Mượn tài nguyên Hoàng gia tiếp tục bồi dưỡng Thất Quái"],[5,26431230,26431230,"Về trường thu xếp việc trước khi rời viện"],[6,26431230,26431230,"Quy củ tông môn chắn ngang trước tình cảm"],[7,26431230,26431230,"Hợp tác ám khí chờ Tông chủ quyết định"],[8,26431230,26440216,"Đóng cửa rèn đúc mười tám thiết cầu"],[9,26440216,26440216,"Chia tặng Phi Thiên Thần Trảo cho đồng bạn"]]],["Thiên Đấu Học Viện Thiên · Màn thứ nhất: Biệt viện viễn hành hoàng thành bị đuổi",26440228,26440310,[[1,26440228,26440228,"Từ biệt viện cũ tiến về hoàng thành"],[2,26440301,26440301,"Thần nỏ đồng loạt khai hỏa lần đầu trải nghiệm giết chóc"],[3,26440302,26440309,"Xung đột sơn môn Hoàng gia sau đó nhập viện"],[4,26440310,26440310,"Thử áp lực Hồn lực đả thông Xung Mạch"],[5,26440310,26440310,"Độc Đấu La uy hiếp ép thầy trò rời viện"],[6,26440310,26440310,"Lam Bá tiếp nhận tái tụ Thiết Tam Giác"],[7,26440310,26440310,"Trong rừng giãi bày đối diện tình cũ"],[8,26440310,26440310,"Độc Đấu La đêm tối bắt cóc Đường Tam"]]],["Thiên Đấu Học Viện Thiên · Màn thứ hai: Độc cốc cầu sinh sư trưởng tới cứu",26440310,26440911,[[1,26440310,26440310,"Lấy việc giải độc đổi lấy một tia sinh cơ"],[2,26440310,26440311,"Thiết Tam Giác tìm đồ đệ nghênh chiến Xà Hoàng"],[3,26440311,26440311,"Nuốt hai thảo dược băng hỏa luyện thân"],[4,26440311,26440311,"Khéo léo tạo bậc thang cứu về sư trưởng"],[5,26440311,26440311,"Giáo ủy khiếu nại không được coi trọng"],[6,26440312,26440312,"Vượt qua ba độc chứng minh liệu pháp thành công"],[7,26440312,26440312,"Nuốt đan châu lập ước chữa trị"],[8,26440312,26440911,"Nửa năm trị độc hóa thù thành bạn"],[9,26440312,26440911,"Ở lại trường tiềm tu toàn bộ tấn cấp Hồn Tôn"]]],["Thiên Đấu Học Viện Thiên · Màn thứ ba: Nửa năm trị độc mang thảo trở về",26440721,26440921,[[1,26440721,26440721,"Viên Nguyệt đánh bại thầy được suy tôn đứng đầu"],[2,26440911,26440912,"Diêm Vương Thiếp thành công trả lại đan châu"],[3,26440912,26440912,"Tặng túi thử gan hẹn làm cố vấn"],[4,26440912,26440915,"Hái sạch vườn dược cùng bạn về trường"],[5,26440915,26440915,"Nửa năm trùng phùng hứa hẹn bên nhau"],[6,26440915,26440915,"Chia tặng tiên thảo thử hái Tương Tư"],[7,26440915,26440915,"Tương Tư nhận chủ Cửu Bảo sơ hiện"],[8,26440915,26440921,"Giữ nhà tiềm tu củng cố dược lực"]]],["Thiên Đấu Học Viện Thiên · Màn thứ tư: Cửu Bảo kinh tông Lực Vương bại trận",26440918,26440923,[[1,26440918,26440919,"Giao thuốc Nhạn tiễn biệt bạn cũ"],[2,26440921,26440921,"Về tông hiện Cửu Bảo chấn kinh thân trưởng"],[3,26440921,26440921,"Liên hoàn ám khí bức ra Kiếm Hồn"],[4,26440922,26440922,"Ngày đầu lên lớp hai lần bại Thái Long"],[5,26440922,26440922,"Cơm hộp đầu phố cởi mở tâm kết"],[6,26440922,26440922,"Đấu giá ám khí kết giao Ninh tông chủ"],[7,26440922,26440922,"Lực Vương khinh địch trúng độc thất bại"],[8,26440922,26440923,"Đêm trị thương qua sáng bàn tiền đồ"]]],["Thiên Đấu Học Viện Thiên · Màn thứ năm: Hắc chùy nhận chủ ám khí định ước",26440923,26450327,[[1,26440923,26440923,"Thái Thản lập cược lấy lực ép Đường Tam"],[2,26440923,26440923,"Hắc Chùy hiện thân cuộc đấu cược dừng"],[3,26440923,26440923,"Lực Tộc nguyện tôn Đường Tam làm chủ"],[4,26440923,26440923,"Năm trăm bộ ám khí định ước"],[5,26440923,26440923,"Vinh Vinh tạm hoãn môn quy thẳng thắn"],[6,26440928,26440928,"Đại sư giải thích thân thế Hạo Thiên"],[7,26440928,26450327,"Nửa năm khổ luyện xung Hồn Tông"],[8,26440928,26450327,"Ám khí giao hàng khó mà mô phỏng"]]],["Thiên Đấu Học Viện Thiên · Màn thứ sáu: Đêm trăng gửi tình săn hồn khởi hành",26450327,26450331,[[1,26450327,26450327,"Dưới trăng lấy lược gỗ gửi lòng"],[2,26450327,26450327,"Thiên tài nhân ngư đưa đi giữ trụ"],[3,26450328,26450328,"Săn hồn kiêm làm thi tốt nghiệp"],[4,26450328,26450328,"Tình cũ sắp hợp lại bị đánh động"],[5,26450328,26450329,"Xích Long ép bọ cạp Bàn Tử được hoàn"],[6,26450329,26450329,"U Hương hộ chúng phá sương phấn"],[7,26450329,26450329,"Tiếu Thiên Kích bắt Phấn Hồng Nương Nương"],[8,26450331,26450331,"Mượn độc trận lấy u hương dụ thú"]]],["Thiên Đấu Học Viện Thiên · Màn thứ bảy: Độc trận dụ thú vạn năm nhập hoàn",26450331,26450404,[[1,26450331,26450331,"Quỷ Hổ đột trận Mộc Bạch hộ người"],[2,26450331,26450331,"Hợp kích Quỷ Hổ lui giữ độc trận"],[3,26450331,26450331,"Thần trảo bắt thú Vinh Vinh được hoàn"],[4,26450331,26450331,"Kiên trì lựa chọn Hồn Hoàn vạn năm"],[5,26450331,26450331,"Hoa Tương Tư thay Tiểu Vũ chắn kiếp"],[6,26450331,26450331,"Chu Mâu tiến hóa Tiểu Vũ nhận mẹ"],[7,26450331,26450331,"Trong suối băng hỏa luyện hoàn vạn năm"],[8,26450331,26450331,"Phất Lan Đức cởi bỏ tâm kết cũ"],[9,26450401,26450401,"Tù Lung quần thể kinh động mọi người"],[10,26450402,26450404,"Dự bị nhập đội giấu kín át chủ bài"]]],["Tinh Anh Đại Sái Thiên · Màn thứ nhất: Khai mạc dương oai kết giao Thái tử",26450405,26450406,[[1,26450405,26450405,"Đồng phục kỳ quái rước họa kẻ thù cũ"],[2,26450405,26450405,"Khai mạc bốc trúng Hoàng Gia Nhị Đội"],[3,26450405,26450405,"Một phút đánh tan Hoàng Gia Đội"],[4,26450405,26450405,"Ninh Phong Trí sau trận nhận mặt quần anh"],[5,26450405,26450405,"Trà lâu kết giao Thái tử Thanh Hà"],[6,26450405,26450405,"Được phép cùng luyện Phân Tâm Khống Chế"],[7,26450406,26450406,"Thảo mộc đồng cảm sơ khai Tam Khiếu"]]],["Tinh Anh Đại Sái Thiên · Màn thứ hai: Đoàn khống phá giáp Tàn Mộng bày phục",26450407,26450412,[[1,26450407,26450407,"Chiết trung đổi trận nghênh chiến Tượng Giáp"],[2,26450407,26450407,"Đoàn khống trên không ép lộ đầu cốt"],[3,26450407,26450407,"U Minh Bạch Hổ xé toạc trận phòng ngự"],[4,26450408,26450411,"Trong sáu trận thắng liên tiếp chăm chỉ luyện khống thảo"],[5,26450412,26450412,"Đối thủ bỏ cuộc chuyển sang xem cường đội"],[6,26450412,26450412,"Tàn Mộng dẫn đường về ra khỏi thành"],[7,26450412,26450412,"Nhẫn nhịn qua mộng yểm Diêm Thiếp phản sát"],[8,26450412,26450412,"Hoa hiện dị quang Tiểu Vũ tìm huynh"],[9,26450412,26450412,"Nhịn dung hợp cốt về trường hôn mê"]]],["Tinh Anh Đại Sái Thiên · Màn thứ ba: Hồn cốt giữ bí mật lại thắng Sí Hỏa",26450413,26450417,[[1,26450413,26450413,"Đại Sư giám cốt dặn dò giữ bí mật"],[2,26450413,26450415,"Mười trận toàn thắng vững bước vào nhóm đầu"],[3,26450416,26450416,"Sí Hỏa phân công phản bố trí vòng vây"],[4,26450416,26450416,"Quỷ Ảnh vòng địch ép dùng lại Hỏa Hoàn"],[5,26450416,26450416,"Miễn hỏa phá Diệu Dương giành thắng lợi"],[6,26450416,26450417,"Hỏa Vũ lấy hẹn hò đổi lấy việc đánh bại Đường Tam"],[7,26450416,26450416,"Tiếp tục dự thi tăng thêm hộ vệ"]]],["Tinh Anh Đại Sái Thiên · Màn thứ tư: Nhìn thấu huyễn trận vòng loại xuất tuyến",26450417,26450504,[[1,26450417,26450417,"Thất Bảo Thạch hiện hình bố trí huyễn trận"],[2,26450417,26450417,"Phá huyễn trọng thương xong giả vờ bị thương"],[3,26450417,26450417,"Giáo Hoàng Lệnh đè bẹp cuộc điều tra"],[4,26450418,26450501,"Bỏ hai trận xong giữ vững suất xuất tuyến"],[5,26450429,26450429,"Tử Mẫu Đảm lật ngược thế cục trước kẻ thù cũ"],[6,26450502,26450502,"Băng Phong tức thời áp chế khống chế sân"],[7,26450502,26450502,"Băng Phượng Hoàng ép lộ Bát Chu Mâu"],[8,26450502,26450502,"Vòng loại phong tước xong lại nổi tranh chấp"],[9,26450502,26450504,"Độc Cô điểm tỉnh nghi vấn Võ Hồn"],[10,26450502,26450502,"Tra tuổi mật báo Giáo Hoàng"]]],["Tinh Anh Đại Sái Thiên · Màn thứ năm: Nhu kỹ khai ngộ trận đầu thăng cấp",26450504,26450605,[[1,26450504,26450504,"Đưa cơm xong dùng bím tóc trói thân"],[2,26450504,26450504,"Nhu kỹ khóa thân chỉ rõ lối đi mới"],[3,26450505,26450530,"Mười ngày tiềm tu trở lại đội chịu áp lực"],[4,26450531,26450531,"Liên hoàn ngắt chiêu tính thắng Nhị Long"],[5,26450531,26450531,"Vào doanh trại lại nhận lời mời tông môn"],[6,26450601,26450601,"Tiểu Vũ năm trận thắng ngày đầu vang danh"],[7,26450601,26450601,"Thái Tản lấy hoàn thứ tám từ Nghĩ Vương"],[8,26450602,26450602,"Thân pháp Đường Môn liên tiếp phá sáu người"],[9,26450602,26450602,"Dung Hoàn mất khống chế Đường Tam hộ người"],[10,26450602,26450605,"Trong thương từ khách đồng bạn nối tiếp chiến thắng"]]],["Tinh Anh Đại Sái Thiên · Màn thứ sáu: Phượng Hoàng dương oai Lôi Đình khổ chiến",26450606,26450612,[[1,26450606,26450606,"Phượng Hoàng liên tiếp phá toàn đội Thực Vật"],[2,26450606,26450606,"Sau hiểu lầm nụ hôn thẳng thắn bày tỏ tâm ý"],[3,26450607,26450611,"Liên tiếp giành thắng lợi lại đánh bại Thiên Thủy"],[4,26450612,26450612,"Dự bị kéo sụp tuyến trước Lôi Đình"],[5,26450612,26450612,"Né tránh tiêu tán Lôi Ưng trên không"],[6,26450612,26450612,"Xuyên lưới sét rồi trúng Tỏa Hoàn thất bại"],[7,26450612,26450612,"Bạch Hổ phá vòng lại đón Lôi Long"],[8,26450612,26450612,"Hổ thắng Lôi Long lại nhận chiến thư Phong"]]],["Tinh Anh Đại Sái Thiên · Màn thứ bảy: Hắc chùy phá phong tới thành gặp tập kích",26450612,26450629,[[1,26450612,26450612,"Trong phòng thương bệnh thừa nhận hôn ước"],[2,26450613,26450613,"Hạo Thiên Chùy phá liên trảm"],[3,26450614,26450627,"Toàn thắng xuất tuyến tới Võ Hồn Thành"],[4,26450628,26450628,"Phục kích đường núi ám khí phá vây"],[5,26450628,26450628,"Tiên thảo tạm hoãn sát cơ Phong Hào"],[6,26450628,26450628,"Kiếm Độc liên thủ đẩy lui Cúc Quỷ"],[7,26450628,26450628,"Từ chối bỏ giải tránh vào tông môn"],[8,26450629,26450629,"Cầu pháp trùng phùng trái lại thành quyết liệt"]]],["Võ Hồn Thành Chung Kết Thiên · Màn thứ nhất: Tử cục Tinh La Thất Quái cùng phá",26450629,26450719,[[1,26450629,26450707,"Tăng viện hộ tống vào Thánh Thành"],[2,26450630,26450630,"Trưởng lão định giết trên sân trừ họa"],[3,26450709,26450709,"Thầy trò về đủ sắp xếp lại chung kết"],[4,26450710,26450710,"Phong Hỏa bí mật hợp đội"],[5,26450710,26450712,"Liên tiếp được miễn đấu Phong Hỏa lộ đội hình"],[6,26450714,26450714,"Huynh tỷ trước mặt nói toạc tử cục"],[7,26450714,26450714,"Thất Quái bạo động phá Tinh La"],[8,26450714,26450714,"Yêu Mị áp đảo Hoàng Đấu"],[9,26450714,26450714,"Hoàng tử mời đệ cùng về Tinh La"],[10,26450716,26450719,"Ba cường thăng cấp tĩnh lặng chờ chung cuộc"]]],["Võ Hồn Thành Chung Kết Thiên · Màn thứ hai: Ba cường tranh tiên chân thân phá cục",26450720,26450720,[[1,26450720,26450720,"Giáo hoàng ra mặt trưng bày ba khối hồn cốt"],[2,26450720,26450720,"Nhìn thấu việc luân phiên bỏ cuộc để rút lui"],[3,26450720,26450720,"Thất Quái tụ lực đánh lui Phong Hỏa"],[4,26450720,26450720,"Cấm dùng Chân Thân tìm cách khác phá Yêu Mị"],[5,26450720,26450720,"Giáo hoàng phá trận vẫn bảo vệ người cũ"]]],["Võ Hồn Thành Chung Kết Thiên · Màn thứ ba: Nghịch chuyển đoạt quán thân phận kinh biến",26450721,26500720,[[1,26450721,26450721,"Viện trưởng tiễn bước quyết chiến nhập sương"],[2,26450721,26450721,"Chu mâu gãy hết chặn đứng Viên Nguyệt"],[3,26450721,26450721,"Bức Dực Luân Hồi nghịch chuyển đoạt quán"],[4,26450721,26450721,"Nhận cốt từ chối chiêu mộ lại chia cốt cũ"],[5,26450721,26450721,"Hồn thú hiện hình đồng đội hộ thân"],[6,26450721,26450721,"Hạo Thiên đập điện mang thương cứu con"],[7,26450721,26450721,"Tốt nghiệp chia đường hẹn năm năm tái ngộ"],[8,26450721,26450721,"Đêm chia tay Tiểu Vũ cha con nhận nhau"],[9,26450721,26500720,"Đế quốc lễ sính mở rộng học viện"]]],["Sát Lục Chi Đô Thiên · Màn thứ nhất: Ly biệt nhập cốc phong hồn rèn luyện",26450722,26500806,[[1,26450722,26450805,"Nửa tháng gấp rút tiến vào thung lũng thác nước"],[2,26450722,26450722,"Nói rõ môn quy hẹn ước mười năm"],[3,26450805,26450807,"Trí tuệ nhập cốt mắt xanh nát đá"],[4,26450807,26450807,"Thần Quang sơ thành phong hồn nhập thác"],[5,26450807,26451106,"Chùy sắt ba tháng cuộn ngược màn nước"],[6,26450807,26500806,"Mượn Thuấn Di nối tiếp Loạn Phi Phong"],[7,26451106,26460805,"Chùy gỗ chín tháng luyện tận xảo lực"],[8,26460327,26460327,"Một khúc Trấn Hải kinh động đẩy lui đàn kình"],[9,26460721,26460721,"Na Na cầu hiểm lại nhận đầu cốt"]]],["Sát Lục Chi Đô Thiên · Màn thứ hai: Thác đứt hoàng tỉnh bước vào Sát Đô",26460805,26480831,[[1,26460805,26460811,"Giải phong bảy ngày thông mạch đạt năm mươi"],[2,26460811,26470803,"Luyện thêm một năm chùy chém đứt thác nước"],[3,26470803,26470808,"Sát khí thị uy chuyển tới rừng cổ"],[4,26470808,26470817,"Lam Ngân Hoàng thức tỉnh ngưng tụ hoàn thứ năm"],[5,26470817,26470817,"Thương cũ ngã quỵ cha con tranh sống"],[6,26470818,26470901,"Sát cục quán rượu phá đất vào thành"],[7,26470901,26470901,"Nhận mã số vào đô gặp lại kẻ địch cũ"],[8,26470901,26480831,"Một năm tử đấu thành Tu La Vương"]]],["Sát Lục Chi Đô Thiên · Màn thứ ba: Trăm thắng kết minh lại xông huyết lộ",26480826,26501126,[[1,26480826,26480826,"Cứu mạng nơi hoang dã kết nghĩa huynh đệ"],[2,26480901,26480901,"Bối cảnh Sát Thần ngăn cản mưu đồ ám toán"],[3,26480901,26490820,"Chín mươi chín trận thắng kết minh giải độc"],[4,26481127,26501126,"Hai năm khổ luyện nơi Phong Cốc thăng cấp"],[5,26490823,26490823,"Đôi bên trăm thắng cự phong bước lên huyết lộ"],[6,26490823,26490823,"Đường hẹp chung dây lam vực đẩy lùi đàn dơi"],[7,26490823,26490823,"Đường đứt cứu viện hợp kích Dơi Vương"],[8,26490823,26490823,"Chín chín quy nhất đoạt nội đan rắn"]]],["Sát Lục Chi Đô Thiên · Màn thứ tư: Huyết hồ trở về Nguyệt Hiên tẩy tâm",26490823,26500901,[[1,26490823,26490823,"Cõng đồng bạn vượt huyết hồ"],[2,26490823,26490823,"Đôi bên nhận Sát Vực mỗi người về đường cũ"],[3,26490823,26490823,"Trưởng lão đón về Sát Thần thất ý"],[4,26490902,26490902,"Nguyệt Hiên gặp cô thu liễm sát khí"],[5,26490902,26500901,"Tiếng đàn rửa sạch phù khí giết chóc"],[6,26490912,26490912,"Bỏ đi hai cốt trả sạch nợ tông"],[7,26500302,26500302,"Tạm rời Nguyệt Hiên báo bình an cho thầy"],[8,26500325,26500325,"Thiếu niên không hồn lực rời đảo hành y"]]],["Sát Lục Chi Đô Thiên · Màn thứ năm: Săn hồn tái khởi về cốc biết thân thế",26500713,26500925,[[1,26500713,26500715,"Chẩn ra hỗn độc ngầm bảo vệ hoàng đế"],[2,26500823,26500823,"Độc huyết phản phệ Sát Đô sụp đổ"],[3,26500826,26500925,"Rừng băng đuổi thú nhận được hoàn thứ sáu"],[4,26500827,26500827,"Lập Thánh Nữ tái khởi Lệnh Săn Hồn"],[5,26500901,26500903,"Từ biệt cô về cốc kinh ngạc thấy cụt chi"],[6,26500903,26500903,"Lam Ngân trong động đáp lại tình mẫu tử"],[7,26500903,26500905,"Cốt mẹ nhập thể tám mạch thông suốt"],[8,26500906,26500919,"Dời mẹ tới Lưỡng Nghi luyện thuốc an phụ thân"]]],["Hạo Thiên Quy Lai Thiên · Màn thứ nhất: Trả cốt quy tông thiết tỏa lập ước",26500922,26500925,[[1,26500922,26500922,"Quy tông vượt xích sắt bay cứu đồng môn"],[2,26500922,26500922,"Trả cốt nhập tông gặp đại bá"],[3,26500922,26500923,"Đêm nghe bất đồng sáng dự hội"],[4,26500923,26500923,"Bị nhục tên mẹ xin đấu đồng môn"],[5,26500923,26500923,"Kim thương thu thế thắng Đường Hổ"],[6,26500923,26500923,"Xích sắt định cược công khai tông cốt"],[7,26500923,26500923,"Vượt hạn xử thua đổi lấy quy tông"],[8,26500925,26500925,"Kính Tượng tập kích giết đội lấy cốt"]]],["Hạo Thiên Quy Lai Thiên · Màn thứ hai: Năm năm trùng phùng tông môn kinh biến",26500926,26500928,[[1,26500926,26500926,"Năm năm trước cổng bốn quái trùng phùng"],[2,26500926,26500926,"Lam Ngân khốn bạn chứng minh Đường Tam trở về"],[3,26500926,26500926,"Thầy trò bạn cũ hàn huyên hẹn đấu biểu diễn"],[4,26500927,26500927,"Mặt nạ xanh trở lại trường nghênh song viện trưởng"],[5,26500927,26500927,"Năm quái liên thủ ép hòa viện trưởng"],[6,26500927,26500928,"Mỗi người định đi ở lại hẹn năm năm"],[7,26500927,26500927,"Tuần tiêu bỏ mạng phát tín giữ tông"],[8,26500927,26500927,"Lam Điện tông phá tộc trưởng tử trận"]]],["Hạo Thiên Quy Lai Thiên · Màn thứ ba: Chôn cốt lập thệ đơn thân tìm Vũ",26500928,26501029,[[1,26500928,26500928,"Tông phá cầu viện kinh tán trùng phùng"],[2,26500928,26501001,"Về tông chôn cốt trước mộ lập thệ"],[3,26500929,26500929,"Kiểm kê huyết chiến chuyển mưu thâm nhập"],[4,26500930,26500930,"Tinh Hồ nhớ người cảnh giác truy dấu"],[5,26500930,26501029,"Mượn giáp binh bóc lột người qua cửa"],[6,26501001,26501001,"Nén hận huyết thù cùng bàn liên hợp"],[7,26501001,26501001,"Độc thân vào Tinh Đấu nhà cỏ gặp cảnh báo"],[8,26501001,26501001,"Mượn tình cũ lẻn vào đội săn thú"]]],["Hạo Thiên Quy Lai Thiên · Màn thứ tư: Song Vương mắc kẹt huyết tế cứu ái nhân",26501002,26501008,[[1,26501002,26501002,"Dò thú phản phệ giấu qua địch ý"],[2,26501002,26501002,"Song Vương áp địch trái lại bị tĩnh chỉ"],[3,26501002,26501002,"Đột kích cứu Vũ diện mạo cũ nhận nhau"],[4,26501002,26501002,"Tam Ngũ hợp kích liên tiếp giết truy binh"],[5,26501002,26501002,"Ma Chu chặn đường rơi lại vòng vây"],[6,26501002,26501002,"Xả mạng lấy cốt chỉ cầu Vũ sống"],[7,26501002,26501002,"Linh hồn hiến tế cứu về người yêu"],[8,26501002,26501002,"Huyết mạch chợt báo cảm nhận tái diễn"],[9,26501002,26501008,"Tiên hoa nối mạng bảy ngày chờ tỉnh"],[10,26501003,26501005,"Cường tông chiêu sáp nhập ép ra liên hợp"]]],["Hạo Thiên Quy Lai Thiên · Màn thứ năm: Phục sinh có vọng về trường gặp thầy",26501004,26501015,[[1,26501004,26501006,"Giả bệnh khuyên nghỉ san sẻ khổ luyện"],[2,26501008,26501010,"Ba điều kiện phục sinh thắp lại hy vọng"],[3,26501010,26501010,"Truy sát Ma Chu nuốt cốt ngưng giáp"],[4,26501013,26501013,"Chặn ngựa làm bị thương chiến mã nhận lại bạn độc"],[5,26501013,26501013,"Trà lâu nghe cảnh báo vội tới sư môn"],[6,26501013,26501013,"Mang nặng thay thầy rèn phục đám đông"],[7,26501013,26501013,"Thầy trò cùng đau thương cứu hộ thầy ngất xỉu"],[8,26501013,26501015,"Ổn định tu vi xem xét hồn giáp"],[9,26501013,26501015,"Trở về tìm Vinh âm thầm chờ cổng viện"],[10,26501014,26501014,"Bắt thú bại trận trở về Thánh nữ diện bích"]]],["Dị Giới Đường Môn Thiên · Màn thứ nhất: Nhận lại người yêu Đường Môn lập chí",26501015,26501031,[[1,26501015,26501015,"Bàn kín lập Đường Môn chiêu mộ bạn đồng hành đầu tiên"],[2,26501015,26501015,"Đánh nhầm nhận bạn khuyên trân trọng người trước mắt"],[3,26501015,26501015,"Tháo nón trùng phùng nhận lại người yêu"],[4,26501015,26501015,"Mật đàm cách âm nhận tài trợ từ Thất Bảo"],[5,26501015,26501015,"Thử chiến kính tượng giành được sự công nhận"],[6,26501016,26501016,"Lực tộc quy Đường hiến phủ dâng thợ"],[7,26501016,26501017,"Hẹn đồng hành tạm hoãn khai trương Đường Môn"],[8,26501017,26501031,"Bàn khí giới trong xe hẹn giữ Đường Môn"]]],["Dị Giới Đường Môn Thiên · Màn thứ hai: Viễn phó bốn tộc Ngự tộc nhập Đường",26501027,26501126,[[1,26501027,26501126,"Từ chối sáp nhập bị chèn ép bốn học viện hợp nhất dời đi"],[2,26501027,26501126,"Trụ sở tông mới ngầm chừa đường lui"],[3,26501031,26501031,"Cửa ải lui địch chừa mạng qua biên giới"],[4,26501101,26501101,"Ba quyền phá phòng hóa giải oán cha con"],[5,26501101,26501101,"Lộ hoàn thử nỏ giành lấy lòng tin"],[6,26501101,26501101,"Từ chối Tượng Giáp thôn tính cả tộc nhập Đường"],[7,26501102,26501102,"Giá nỏ dẫn cược thân pháp thắng Trầm Hương"],[8,26501102,26501102,"Kèo cược cả tộc đón cuộc truy đuổi thuần mẫn"]]],["Dị Giới Đường Môn Thiên · Màn thứ ba: Cậu ông nhận thân Phá thương hợp lưu",26501102,26501127,[[1,26501102,26501102,"Hư Vô hiện Vũ chủ động dừng cược"],[2,26501102,26501102,"Thẳng thắn tên cha hẹn cùng tiến thoái"],[3,26501103,26501103,"Cậu ông tặng sâm thân thỏ lại biến"],[4,26501103,26501103,"Phá tộc ép rời khích tướng lập cược"],[5,26501103,26501103,"Xả thân phá thương bóng Vũ quyết thắng"],[6,26501103,26501103,"Song tiên dược thành thân người trở về"],[7,26501103,26501103,"Tặng Khỉ La bốn tộc cuối cùng hợp lưu"],[8,26501104,26501127,"Ngự tộc dời thành chăm sóc đồng hành"]]],["Dị Giới Đường Môn Thiên · Màn thứ tư: Bạn cũ tranh viện chỉnh bị thu mua",26501127,26510102,[[1,26501127,26501127,"Ba lần ngắt liên trảm một mình thắng đối thủ cũ"],[2,26501127,26501127,"Từ chối nhường quyền trường chờ viện trưởng quyết định"],[3,26501127,26501203,"Cấp vốn hộ viện chỉnh bị đi xa thu mua"],[4,26501127,26501127,"Song Phong Hào tọa trấn bốn viện sáp nhập"],[5,26501127,26501127,"Bình ôn ngọc hai lớp mang đi thần tuyền"],[6,26501202,26501202,"Hiệp hội bị quấy phá khí sư bị thương"],[7,26501203,26510102,"Tới Kim Thuộc Thành vạch trần giáp giả"],[8,26501221,26510101,"Mua về thần nỗ tháo hỏng khó phục hồi"]]],["Dị Giới Đường Môn Thiên · Màn thứ năm: Thần Tượng nhập Đường mang bảo về thành",26501228,26510128,[[1,26501228,26510127,"Hỗn độc sáu lần biến đổi áp sát tử hạn"],[2,26510102,26510102,"Nỏ tàn bắc cầu Thần Tượng nhập Đường"],[3,26510102,26510102,"Định thu mua mượn lệnh lui chủ giáo"],[4,26510103,26510103,"Giám bảo liên tiếp được vật liệu đỉnh cấp"],[5,26510103,26510103,"Đấu giá chịu ép hẹn đoạt lại thần khí"],[6,26510103,26510104,"Đêm phố diệt điện mang vật liệu về"],[7,26510104,26510128,"Phân chia nhuyễn giáp nối hẹn khí giới cao cấp"],[8,26510128,26510128,"Ngũ đường định chức Đường Môn vận hành"]]],["Dị Giới Đường Môn Thiên · Màn thứ sáu: Bệnh đế nguy kịch nhìn thấu Thái tử",26510128,26510128,[[1,26510128,26510128,"Về trường hỏi kế bỗng báo đế nguy"],[2,26510128,26510128,"Mời Dược đường chủ cùng tới hoàng cung"],[3,26510128,26510128,"Ba chỗ sơ hở vạch trần bức cung"],[4,26510128,26510128,"Phá Hồn Thương liên thủ đẩy lui song địch"],[5,26510128,26510128,"Giả vờ ra điều kiện dò ra chân thân"],[6,26510128,26510128,"Thiên Sứ thanh tẩy vây khốn Đường Tam"],[7,26510128,26510128,"Tám mươi mốt chùy đánh nát Thiên Sứ Vực"],[8,26510128,26510128,"Tiểu Vũ tạm tỉnh ôm che người yêu"]]],["Dị Giới Đường Môn Thiên · Màn thứ bảy: Hộ đế phá vây loạn quân diệt vong",26510128,26510128,[[1,26510128,26510128,"Hoàng Kim Thánh Long cứu lấy tàn trận"],[2,26510128,26510128,"Nhận ra thất độc mang đế phá vây"],[3,26510128,26510128,"Mất bệnh đế đổi lệnh hủy tông"],[4,26510128,26510128,"Đường Môn Thất Bảo hợp sức diệt quân giám viện"],[5,26510128,26510128,"Tĩnh tâm chờ giải độc bàn về thần trang Thiên Sứ"],[6,26510128,26510128,"Độc Tí Kiếm Đấu La vén chênh lệch đỉnh phong"],[7,26510128,26510128,"Hoàng đế tỉnh lại phản công chỉ thấy xác khắp nơi"],[8,26510128,26510128,"Rút khỏi Thiên Đấu lại mưu cốt Thiên Sứ"]]],["Dị Giới Đường Môn Thiên · Màn thứ tám: Cùng ra hải đảo giao phó tông môn",26510202,26510524,[[1,26510202,26510202,"Sau khi bình loạn thầy trò bàn chuyện Hải Thần Đảo"],[2,26510202,26510202,"Thất Quái định ước cùng ra hải đảo"],[3,26510202,26510202,"Trầm Hương từ hôn Đường Tam bảo vệ ý nguyện"],[4,26510202,26510202,"Bốn đường nhận ủy thác trấn giữ Đường Môn"],[5,26510202,26510202,"Nguồn gốc thất thải độc kéo theo tình thân"],[6,26510204,26510303,"Dung hợp trăm khí luyện thành Nhất Thiên Linh Nhất Dạ"],[7,26510205,26510205,"Mẹ con đoạn tuyệt tổ phụ từ chối chia quyền"],[8,26510206,26510524,"Trăm lẻ tám ngày tĩnh tâm nhận được Thiên Sứ Cửu Khảo"],[9,26510207,26510216,"Về tông gửi Thần Tượng lại được truyền thụ chùy pháp"]]],["Dị Giới Đường Môn Thiên · Màn thứ chín: Trước mẫu thân đính hôn bái sư nhận bảo",26510216,26510222,[[1,26510216,26510216,"A Ngân chứng kiến con cái đính hôn"],[2,26510216,26510216,"Ninh Phong Trí để con gái ra khơi"],[3,26510217,26510219,"Hoàng trữ xin đi mang theo Trúc Thanh tới ước"],[4,26510219,26510219,"Đồng bạn trùng phùng cùng tụ chung thù"],[5,26510219,26510219,"Thất Sát Kiếm nghiền nát hợp trận Lục Quái"],[6,26510219,26510221,"Ba ngày tĩnh tu Phượng Hoàng lại tiến bậc"],[7,26510221,26510221,"Tuyết Băng bái sư Lam Hạo Vương nhận bảo"],[8,26510221,26510222,"Hãn Hải nhận máu đêm truyền bốn pháp"]]],["Dị Giới Đường Môn Thiên · Màn thứ mười: Tây hành gặp sói đặt chân Hải Thành",26510222,26510308,[[1,26510222,26510223,"Đêm đầu tây hành Béo Hương giải hiểu lầm"],[2,26510222,26510222,"Ẩn tráo phi hành ba hơi cạn nửa lực"],[3,26510304,26510304,"Thảm án ngoài thôn dẫn ra Lang Đạo vây giết"],[4,26510304,26510304,"Thiên Nhất ám khí phá vòng vây Lang Đạo"],[5,26510304,26510304,"Di cốt đầu sói trao Bạch Hổ"],[6,26510304,26510304,"Trầm Hương nhịn bỏng khâu vết thương nặng"],[7,26510304,26510308,"Cốt nóng hồi phục đặt chân Hãn Hải"]]],["Hải Thần Đảo Thiên · Màn thứ nhất: Thử nước chuẩn bị ra khơi hải tặc dẫn kình",26510308,26510311,[[1,26510308,26510308,"Chuẩn bị ra khơi hỏi nước thử sức Hồn Sư biển trước"],[2,26510308,26510308,"Phượng Hương hợp chiến hiểm thắng phá Vòi Rồng Nước"],[3,26510308,26510308,"Mua Thuyền Long Uyên tổng kết hải chiến"],[4,26510309,26510310,"Hải Ma khởi hành mọi người lần đầu say sóng"],[5,26510310,26510310,"Đêm trên biển nhắc lại lời hẹn phục sinh"],[6,26510311,26510311,"Nhìn thấu thuốc mê giữ lại ba tên hải tặc"],[7,26510311,26510311,"Thuyền trưởng mất con dẫn nổ vùng Ma Kình"],[8,26510311,26510311,"Kim Thân hộ trận Bạch Hổ vẫn tan rã"],[9,26510311,26510311,"Mâu nhện nuốt kình đổi đường sống cho đồng bạn"]]],["Hải Thần Đảo Thiên · Màn thứ hai: Thất lạc được cứu hải đảo trùng phùng",26510311,26510327,[[1,26510311,26510318,"Hư ảnh Hãn Hải đẩy lui kình đưa khách lẻ loi"],[2,26510311,26510321,"Mười ngày trôi biển hợp sức giết rắn trúng độc"],[3,26510318,26510321,"Bát Chu trữ lực kình Cát Tường cứu mạng"],[4,26510322,26510325,"Thần y chăm sóc Đường Tam luyện hóa dị năng"],[5,26510325,26510326,"Cát Tường bái sư không hồn lực được trúc cơ"],[6,26510326,26510326,"Thấy đồng đội bị trói giận dữ bắt đoàn trưởng"],[7,26510326,26510326,"Đan Liệt Dương Xà giải hàn độc"],[8,26510326,26510327,"Giữa trận ngàn hải tặc thắng cược chủ tớ"]]],["Hải Thần Đảo Thiên · Màn thứ ba: Từ biệt Cát Tường lên đảo nhận khảo",26510327,26550613,[[1,26510327,26510327,"Cát Tường khuyên ngăn khảo hạch Hải Thần"],[2,26510327,26510329,"Dưỡng thương ba ngày truyền tuyệt học biệt thầy trò"],[3,26510330,26510331,"Buồm tím tiễn tới biển cá mập lại chia tay"],[4,26510330,26550613,"Ở lại đảo chăm chỉ luyện phi đao thành vòng tròn"],[5,26510331,26510331,"Tránh nước gãy chèo đổi sang đi dưới đáy biển"],[6,26510331,26510331,"Ngầm vượt đàn cá mập đặt chân lên đảo Hải Thần"],[7,26510331,26510331,"Mỗi người trổ tài vượt sóng lên Thánh Đài"],[8,26510331,26510331,"Bạch Hổ nhận Hắc cấp Lục Khảo"]]],["Hải Thần Đảo Thiên · Màn thứ tư: Cửu Khảo giáng lâm sơ thám thần giai",26510331,26510331,[[1,26510331,26510331,"Vinh Vinh Hồng Thất kinh động Thần Điện"],[2,26510331,26510331,"Hoàng cấp nhất hôn lay động Phượng Hương"],[3,26510331,26510331,"Tam Xoa Kích hiện Hải Thần Cửu Khảo"],[4,26510331,26510331,"Hỏi rõ số bậc tới cấm địa cứu Hương"],[5,26510331,26510331,"Năm mươi lăm bậc dò ra áp lực phản đòn"],[6,26510331,26510331,"Tiểu Vũ lên bậc trách độc giữ chỗ chết"],[7,26510331,26510331,"Kính tượng bại trận ngộ ra hoãn qua đệ nhất khảo"],[8,26510331,26510331,"Phượng Hoàng được ban hoàn thứ sáu lại đo giới hạn"],[9,26510331,26510331,"Trong bậc thứ nhất kiểm chứng phương pháp tu luyện"]]],["Hải Thần Đảo Thiên · Màn thứ năm: Khổ tu thần hoàn đột phá sắp tới",26510331,26520330,[[1,26510331,26510331,"Giáo hoàng mật tu thề hủy nền tảng Thiên Sứ"],[2,26510331,26510629,"Ba tháng khổ tu Lam Hoàng phá bảy mươi"],[3,26510629,26511006,"Máu nhuộm thần hoàn trăm ngày thành đỏ"],[4,26511006,26511006,"Lam Ngân Chân Thân hiện Sâm La Vạn Tượng"],[5,26511006,26511006,"Vượt trăm bậc vẫn lo ba trăm ba mươi ba"],[6,26511006,26520330,"Ngày cuối xung bậc Trầm Hương thăng quyền Tím"],[7,26520105,26520105,"Tân Thất Tông cùng suy tôn Võ Hồn thống ngự"],[8,26520228,26520228,"Bạch Hổ thần ban thành tựu bảy hoàn"]]],["Hải Thần Đảo Thiên · Màn thứ sáu: Hợp lực lên đỉnh lại đón Hoàn Hải",26520330,26550404,[[1,26520330,26520330,"Bốn người hợp sức vượt qua trăm lẻ tám bậc"],[2,26520330,26520330,"Cõng tháp vượt bậc Vinh Vinh được tăng hoàn"],[3,26520330,26520330,"Mượn sinh lực đầy núi xông ba trăm bậc"],[4,26520330,26520330,"Bát Đoạn Suất và Tu La Trận cùng vượt ải"],[5,26520330,26520331,"Hai nữ thành Thánh Hoàn Hải phong kỹ"],[6,26520331,26520706,"Ba tháng tích lực Hồn sư xúc xích thành Thánh"],[7,26520405,26550404,"Bỉ Bỉ Đông lập quốc chỉnh quân mở đất"],[8,26520721,26520721,"Ruồi vàng lộ diện bước nhảy vọt tiếp tế"]]],["Hải Thần Đảo Thiên · Màn thứ bảy: Biển cá mập luyện chiến Phượng Hoàng thất thủ",26520721,26530322,[[1,26520721,26520721,"Chùy chấn bầy cá dò ra Bạch Sa Vương"],[2,26520721,26520721,"Sa Vương đánh nhầm Kim Kích ngăn sát"],[3,26520721,26521020,"Ba tháng biển cá mập rèn nên ăn ý dưới nước"],[4,26520721,26520721,"Tiểu Bạch chỉ rõ ánh sáng phục hồn"],[5,26521020,26521020,"Liệt Dương Đan nhập Phượng Hoàng mọi người hộ mạch"],[6,26521020,26521022,"Thất Thủ Phượng Hoàng phá đan thành hình"],[7,26521023,26530322,"Năm tháng hợp luyện định kỳ tập"]]],["Hải Thần Đảo Thiên · Màn thứ tám: Phá hải thông quan sóng dữ rèn thể",26530322,26540622,[[1,26530322,26530322,"Song Phượng thiêu biển ép ra hóa tinh"],[2,26530322,26530322,"Bạch Hổ dọa dẫm chùy xếp phá biển"],[3,26530322,26530323,"Trụ Trầm Ngân lần đầu chịu sóng dữ"],[4,26530322,26540221,"Sóng rèn một năm mài ra triệt lực"],[5,26540221,26540221,"Hạo Hãn thức tỉnh vượt khảo trước hạn"],[6,26540321,26540323,"Rèn thể kết thúc tạm biệt sóng dữ"],[7,26540323,26540622,"Ba tháng nghỉ ngơi ngưng hồn chờ chiến"],[8,26540531,26540531,"Song Vương hợp lực đuổi Tà Hổ"]]],["Hải Thần Đảo Thiên · Màn thứ chín: Cá mập kình huyết chiến Hải Quang sơ thành",26540622,26540624,[[1,26540622,26540622,"Triệu cá mập bàn chiến hứa hẹn đồng sinh"],[2,26540622,26540622,"Ẩn thân song kỵ lẻn vào vùng kình"],[3,26540622,26540622,"Tên tuyền bào kình mở màn truy săn"],[4,26540622,26540622,"Tu La áp kình liên quân đoạt thế"],[5,26540622,26540622,"Lưỡng Nghi ngăn nổ Hải Quang sơ minh"],[6,26540622,26540624,"Hải Quang trấn hoàn hai người thăng cấp"],[7,26540624,26540624,"Tà Ma dung cốt lại đón Ngũ Khảo"],[8,26540624,26540624,"Thiên Sứ sau Ngũ Khảo lại chịu trọng kích"]]],["Hải Thần Đảo Thiên · Màn thứ mười: Tích lực chuẩn bị chiến Thất Trụ khai cuộc",26540627,26550408,[[1,26540627,26550326,"Kỹ năng Hổ Kình mới luyện lui Tiểu Bạch"],[2,26541113,26541113,"Giáo hoàng dị biến ẩn vào điện sâu"],[3,26550205,26550205,"Thần Tượng chung đúc lấy thân tuẫn lò"],[4,26550213,26550402,"Bảy tuần chuẩn bị xong xúc xích cứu mạng"],[5,26550325,26550408,"Nhện độc nửa tháng truy đứt Thú Vương"],[6,26550326,26550326,"Ngũ Quái hợp công bị chia cắt từng người"],[7,26550326,26550326,"Thứ tự tương trợ định ra bảy trận"]]],["Hải Thần Đảo Thiên · Màn thứ mười một: Thất Trụ liên chiến nhân ngư bày cục",26550327,26550327,[[1,26550327,26550327,"Tơ vàng phá thuẫn thắng trận đầu Hải Mã"],[2,26550327,26550327,"Ảnh gương Phượng Hoàng tiếp chiến nhận nửa thưởng"],[3,26550327,26550327,"Sương ảo dời uy Bạch Hổ gãy mâu"],[4,26550327,26550327,"Hải Quang nhiếp mâu nhị trụ qua nhanh"],[5,26550327,26550327,"Huyễn thương hiến tế suýt phạm sát giới"],[6,26550327,26550327,"Phượng Hoàng phá quỷ tứ trụ qua liền"],[7,26550327,26550327,"Tám mâu áp sát nuốt gọn Hải Tinh"],[8,26550327,26550327,"Nhân ngư đọc tâm dụ ra chiêu hiểm"]]],["Hải Thần Đảo Thiên · Màn thứ mười hai: Chùy rồng định ước tế tư sát cục",26550327,26550329,[[1,26550327,26550327,"Phượng Hoàng phản dụ Trúc Thanh kết thúc khảo hạch"],[2,26550327,26550327,"Trấn Hải Thần Khúc thúc đỏ năm hoàn"],[3,26550327,26550327,"Trước Phá Ma đổi ước chùy rồng"],[4,26550327,26550327,"Chùy bay ám khí ép rồng phạm ước"],[5,26550327,26550327,"Lục Khảo đổi do Đại Tế Tư ra tay"],[6,26550327,26550329,"Đới Mộc Bạch vì sinh tồn cầu hoàn"],[7,26550329,26550329,"Vũ Yến phân tán bỏ chạy tinh thần cứng đọ"],[8,26550329,26550329,"Kim Thân nhập hải ẩn bước Thần Sơn"]]],["Hải Thần Đảo Thiên · Màn thứ mười ba: Mượn lực thoát thân Thần Kích nhận chủ",26550329,26550405,[[1,26550329,26550329,"Dụ Thất Trụ nhập cục mượn chưởng ra giới"],[2,26550329,26550329,"Sát ý nói toạc nguy cục tạm giải"],[3,26550329,26550330,"Tỉnh dậy huynh đệ truy hỏi mạo hiểm một mình"],[4,26550402,26550402,"Thần Điện vén mở con đường truyền thừa"],[5,26550402,26550402,"Thất Khảo nắm kích nóng chảy không buông"],[6,26550402,26550402,"Hải Thần Chi Tâm về kích nhận chủ"],[7,26550402,26550402,"Tiểu Vũ truyền máu giữ lấy sinh cơ"],[8,26550402,26550402,"Cửu Bảo thần ban lần đầu được hoàn đỏ"],[9,26550403,26550403,"Năm năm Bát Khảo không bỏ phục sinh Vũ"],[10,26550403,26550405,"Cưỡi cá mập về lục địa chia đường lưu luyến"]]],["Phục Sinh Quy Lai Thiên · Màn thứ nhất: Đế quốc biến cục Sát Vương nhận thân",26550405,26550409,[[1,26550405,26550405,"Tây Lỗ hỏi ra Võ Hồn Đế Quốc"],[2,26550405,26550405,"Đêm tập kích Tây Lỗ sơ thử Thần Kích"],[3,26550406,26550408,"Thánh Nữ ra điều tra sáu thành cáo cấp"],[4,26550406,26550408,"Sáu thành quấy nhiễu địch xong thu lại sát tâm"],[5,26550408,26550408,"Chặt đứt cửa ngầm Sát Vực cứu bạn cũ"],[6,26550408,26550408,"Thần Quang phá tà ngược gặp trọng kiếm"],[7,26550408,26550408,"Sát Vương nhận thân trao tín vật thủ tịch"],[8,26550408,26550408,"Vạch ranh giới đoạn tình kinh ngạc nghe săn thú"],[9,26550408,26550409,"Lam Ngân dò rừng gấp rút cứu Song Vương"]]],["Phục Sinh Quy Lai Thiên · Màn thứ hai: Song Vương hiến tế Tiểu Vũ quy hồn",26550409,26550410,[[1,26550409,26550409,"Thần quang đâm Quỷ phá Lưỡng Cực dung hợp"],[2,26550409,26550409,"Tam vực cứu thú phi kích cản truy"],[3,26550409,26550409,"Hải Thần lạc ấn đích thân thị diễn tam kích"],[4,26550409,26550409,"Song Vương hiến tế tặng Đường Tam chín hoàn"],[5,26550409,26550409,"Thần quang luyện thể bái biệt Song Vương"],[6,26550409,26550409,"Song hồn hút hoàn làm lộ Đường Tam"],[7,26550409,26550410,"Lạc Nhật về nhà trút hết bi hoài"],[8,26550410,26550410,"Trả hoàn quy hồn Tiểu Vũ phục sinh"]]],["Phục Sinh Quy Lai Thiên · Màn thứ ba: Hai nơi quyết biệt phụ mẫu phục sinh",26550410,26550601,[[1,26550410,26550531,"Vương mất Tà Hổ lén về rừng"],[2,26550410,26550601,"Nhân Vương mất chiếm hồ đòi cống"],[3,26550411,26550413,"Thần quang tu tâm định lại hôn ước"],[4,26550411,26550413,"Ba ngày trùng phùng kiếm lưu di nguyện"],[5,26550413,26550413,"Tổ chùy tín vật giải tâm kết cho cha"],[6,26550413,26550426,"Hải Nạp Bách Xuyên thúc mẹ kết kén"],[7,26550413,26550419,"Bảy ngày giữ xác dung nhan chợt già"],[8,26550426,26550426,"Phục sinh dạo bước gặp Địa Huyệt Chu tập kích"],[9,26550426,26550426,"Mượn kích giết địch bù lại Tù Lung"]]],["Phục Sinh Quy Lai Thiên · Màn thứ tư: Trở lại tông môn minh oan cho cha",26550427,26550507,[[1,26550427,26550429,"Ba ngày bù hoàn ngụy trang thành hình"],[2,26550429,26550502,"Ngân Hoàng trùng sinh cả nhà ôm nhau"],[3,26550503,26550503,"Về tông cha bị chặn ngoài núi"],[4,26550503,26550503,"Đòi công bằng cho cha ba lần đẩy lui Thất Trưởng Lão"],[5,26550503,26550503,"Liên tiếp thần khống khuất phục năm lão"],[6,26550503,26550503,"Dưới Hạo Thiên Lệnh minh oan cho cha"],[7,26550503,26550505,"Anh em đón về ba ngày trước mộ"],[8,26550505,26550505,"Di khí thương người thợ nghị định xuất sơn"],[9,26550505,26550505,"Thần quang nối cốt thông lại bát mạch"],[10,26550505,26550507,"Hạo Thiên trở lại cấp chín mươi sáu"]]],["Gia Lăng Quan Thánh Chiến Thiên · Màn thứ nhất: Đế sư về quân mưu giữ lương đạo",26550506,26550516,[[1,26550506,26550506,"Đường Môn cấp báo đại quân xuất chinh"],[2,26550506,26550508,"Trường khiếu phá cấp trùng phùng Đế sư"],[3,26550508,26550508,"Nữ Hoàng về đô triệu tông nghênh chiến"],[4,26550508,26550508,"Trước quân trao quyền Đế sư"],[5,26550508,26550508,"Hai tông giải oán bàn việc truyền ngôi"],[6,26550508,26550508,"Duyệt binh Đường Môn Ám Khí Quân"],[7,26550508,26550508,"Quân nghị chuyển hướng giữ lương đạo"],[8,26550509,26550509,"Trước khi hộ lương chia tặng Hồn cốt"],[9,26550509,26550516,"Tha cho trinh sát chờ cắt lương"]]],["Gia Lăng Quan Thánh Chiến Thiên · Màn thứ hai: Chặn lương phá địch đại quân thắng trận đầu",26550516,26550530,[[1,26550516,26550516,"Song kỹ Thanh Long diệt Nguyệt Quan"],[2,26550516,26550516,"Mười đường chặn lương đều thất bại"],[3,26550516,26550530,"Vạn người đúc chùy Lực Đường vận trận"],[4,26550517,26550517,"Du kỵ dẫn ra Thánh Long Quân"],[5,26550517,26550517,"Thần Kích liên tiếp chém hai tông chủ"],[6,26550517,26550517,"Bảo tháp tự thủ cứu tám người"],[7,26550517,26550517,"Kiếm mở phòng tuyến nỏ đồng loạt bắn"],[8,26550517,26550517,"Quần khống giành cơ hội đổi thương"]]],["Gia Lăng Quan Thánh Chiến Thiên · Màn thứ ba: Bị thương đẩy lui địch lại mưu công quan",26550517,26550526,[[1,26550517,26550517,"Mang gấu chắn đao cứu Đường Tam"],[2,26550517,26550517,"Tu La Ma Quang đoạt lại kích"],[3,26550517,26550519,"Sau đại thắng kẹt trước ải kiên cố"],[4,26550519,26550519,"Định kế phi quân phá tường"],[5,26550526,26550526,"Hồ Liệt Na lâm nguy thủ quan"]]],["Gia Lăng Quan Thánh Chiến Thiên · Màn thứ tư: Phá cửa gặp viện chùy cha cứu quân",26550526,26550526,[[1,26550526,26550526,"Phi kích phá cửa dẫn nước công quan"],[2,26550526,26550526,"Sư đồ đối mặt hỏi chuyện diệt tộc"],[3,26550526,26550526,"Đường Liên hoành không diệt quần thánh"],[4,26550526,26550526,"Tiếng viện ép ra cục diện tuyệt sát"],[5,26550526,26550526,"Hai đạo quân lệnh lỡ thời cơ rút"],[6,26550526,26550526,"Song cốt phản kích Bàn Long Côn"],[7,26550526,26550526,"Huynh đệ Hạo Thiên cứu nguy quân"],[8,26550526,26550526,"Ba chùy chấn ngạc hộ con về"]]],["Gia Lăng Quan Thánh Chiến Thiên · Màn thứ năm: Đình binh cầu thần Thiên Sứ truyền thừa",26550526,26550613,[[1,26550526,26550526,"Sau trận nhận lỗi bàn đình binh"],[2,26550526,26550526,"Mật nghị rời doanh cầu Hải Thần"],[3,26550526,26550526,"Cha truyền Đại Tu Di Chùy Pháp"],[4,26550526,26550526,"Sáu Cung Phụng ép lui Nữ hoàng"],[5,26550526,26550528,"Ba ngày tu chỉnh chia đường ra biển"],[6,26550526,26550613,"Hai quân nghỉ ngơi cố thủ cầm cự"]]],["Gia Lăng Quan Thánh Chiến Thiên · Màn thứ sáu: Tổ tế thành thần trong rừng săn hoàn",26550528,26550531,[[1,26550528,26550528,"Hai ông cháu tiến vào Thiên Sứ Điện"],[2,26550528,26550528,"Tổ phụ hiến tế mở thần truyền"],[3,26550528,26550528,"Tam trọng chấp niệm giữ thần kiếp"],[4,26550531,26550531,"Phá tan chấp niệm thành Thiên Sứ"],[5,26550531,26550531,"Cảm nhận thần uy từ xa tiến vào Tinh Đấu"],[6,26550531,26550531,"Tà Hổ bày cục nuốt hai địch"],[7,26550531,26550531,"Thân nhỏ dùng nỏ giết Tà Thần Hổ"],[8,26550531,26550531,"Mất châu hút hoàn tỉnh lòng kiêu"]]],["Gia Lăng Quan Thánh Chiến Thiên · Màn thứ bảy: Nuốt nhện săn kiến Thiên Sứ chặn đường",26550531,26550601,[[1,26550531,26550531,"Liên kỹ phá giết Chu Hoàng"],[2,26550531,26550601,"Bát Chu Mâu tiên đăng Thần cấp"],[3,26550601,26550601,"Trọng lực chồng kích thắng kéo co"],[4,26550601,26550601,"Thần mâu khắc kiến nuốt sạch năng lượng"],[5,26550601,26550601,"Ba hoàn cùng nhập tâm chùy tỉnh"],[6,26550601,26550601,"Thiên Sứ chiêu hàng Đường Tam cự tuyệt"],[7,26550601,26550601,"Chấn thần bị thương mất Thần Kích"],[8,26550601,26550601,"Thân cỏ đánh lừa kẹt rìa rừng"]]],["Gia Lăng Quan Thánh Chiến Thiên · Màn thứ tám: Nổ hoàn đánh cược Quan Âm phá thần",26550602,26550605,[[1,26550602,26550602,"Cược một nén nhang đổi ba ngày"],[2,26550602,26550602,"Lam Ngân nổ hoàn chống nửa chặng"],[3,26550602,26550602,"Ăn xúc xích phục thể sáng chùy đỏ"],[4,26550602,26550602,"Tu Di liên chùy ép thần thuẫn"],[5,26550602,26550602,"Chồng chùy tám mốt phá thần vực"],[6,26550602,26550602,"Quan Âm Lệ xuyên thần thắng ước"],[7,26550602,26550602,"Ẩn mình quay lại lấy kích cắt tay đuổi"],[8,26550602,26550605,"Sửa kinh mạch phá cấp gấp chạy ra biển"]]],["Gia Lăng Quan Thánh Chiến Thiên · Màn thứ chín: Nhật kiếm truy sát bờ biển trùng phùng",26550605,26550607,[[1,26550605,26550605,"Kiếm mặt trời rơi người độn thổ"],[2,26550605,26550605,"Mượn kiếm gãy mâu đổi kiến độn"],[3,26550605,26550605,"Xuyên đất dẫn nhật ép tám hoàn"],[4,26550605,26550605,"Hải Thần lưu niệm dốc sức cứu"],[5,26550605,26550605,"Bờ biển trùng phùng theo cá mập trốn"],[6,26550605,26550605,"Thiên Sứ ở lại bờ đợi Hải Thần"],[7,26550605,26550605,"Kể tường tận ba trận tụ lại niềm tin"],[8,26550605,26550605,"Thận trọng bàn săn kình mong Bạch Sa"],[9,26550605,26550607,"Ba ngày chuẩn bị tới vực kình"]]],["Gia Lăng Quan Thánh Chiến Thiên · Màn thứ mười: Khổ chiến Ma Kình hoàn thành Bát Khảo",26550607,26550613,[[1,26550607,26550607,"Nhận ra kình triệu năm bám đuôi thôn phệ"],[2,26550607,26550607,"Thôn thực ép cá voi ngưng giáp người"],[3,26550607,26550607,"Phá sét liên hoàn chùy chuyển thoát lưới"],[4,26550607,26550607,"Hộ viện truyền hỏa lục hoàn quyết chiến"],[5,26550607,26550607,"Thần quang định kình Bồ Đề diệt"],[6,26550607,26550607,"Kình năng chia chúng Vũ phá tám mươi"],[7,26550607,26550613,"Bảy ngày tranh cốt Bát Khảo thành"],[8,26550613,26550613,"Đầu cá voi lấy châu giữ lại chờ vá kích"]]],["Gia Lăng Quan Thánh Chiến Thiên · Màn thứ mười một: Thương tiếc tổ tế bước vào thần điện",26550613,26550613,[[1,26550613,26550613,"Về đảo đón chào bảy trụ mang sầu"],[2,26550613,26550613,"Tin tổ qua đời hé lộ trong điện"],[3,26550613,26550613,"Ép xuống Tu La kiên quyết chọn Hải Thần"],[4,26550613,26550613,"Lục Quái lên đài bảy trụ tiễn biệt"],[5,26550613,26550613,"Hiến tế mở cửa bước vào khảo cuối"],[6,26550613,26550613,"Ấn ký xuyên lồng tới thần điện thật"],[7,26550613,26550613,"Vì người hiến tế hỏi thần được chỉ dẫn"],[8,26550613,26550613,"Song thần tranh chọn truy luận trước sau"]]],["Gia Lăng Quan Thánh Chiến Thiên · Màn thứ mười hai: Thất tình trải hết Hải Thần tái hiện",26550613,26550613,[[1,26550613,26550613,"Bát Dực thức tỉnh cạm bẫy cuồng hỉ"],[2,26550613,26550613,"Đại Minh hộ niệm đè nén kinh nộ"],[3,26550613,26550613,"Nhìn thấu Ai Cụ liên tiếp qua hai ải"],[4,26550613,26550613,"Ải Ái chải tóc tiếng lòng cứu rỗi"],[5,26550613,26550613,"Không theo ác niệm nghiền nát kình hồn"],[6,26550613,26550613,"Xác định người yêu từ chối ải Dục"],[7,26550613,26550613,"Kình châu bù tâm Hải Thần tái hiện"],[8,26550613,26550613,"Hải Thần trở về Lục Quái nhận thưởng"]]],["Gia Lăng Quan Thánh Chiến Thiên · Màn thứ mười ba: Bờ biển thần chiến song phụ trợ được chọn",26550613,26550613,[[1,26550613,26550613,"Giao đảo cho Hải Long dắt Vũ tới hẹn"],[2,26550613,26550613,"Song thần tới biển trực diện khiêu chiến"],[3,26550613,26550613,"Chân thủy phá mở ngục lửa mặt trời"],[4,26550613,26550613,"Vô Tận Úy Lam cuốn ngược Vạn Dương"],[5,26550613,26550613,"Giả lệ lui địch ngược lại lưu ước chết"],[6,26550613,26550613,"Thần huyết hộ Áo đột phá thực phong"],[7,26550613,26550613,"Thực Thần chọn Áo U Minh thăng giai"],[8,26550613,26550613,"Cửu Thải giáng tháp tình yêu giải hiềm khích cũ"]]],["Gia Lăng Quan Thánh Chiến Thiên · Màn thứ mười bốn: Chín hoàn quy tề Thiên Sứ giữ quan",26550613,26550613,[[1,26550613,26550613,"Phượng Hổ chín hoàn đủ định phong hào"],[2,26550613,26550613,"Nhu Cốt song hoàn âm thầm nhập mạch"],[3,26550613,26550613,"Tiểu Vũ tự chọn Ma Kiếm nhập thể"],[4,26550613,26550613,"Qua đảo tặng hoàn nhận lại đệ tử"],[5,26550613,26550613,"Thiên Sứ tới quan tiếp chưởng chiến lệnh"],[6,26550613,26550613,"Tuyết Băng tin giả định quân tử thủ"],[7,26550613,26550613,"Hải Thần trợ chế sáu cây Toản Tràng"],[8,26550613,26550613,"Chấp Pháp mượn quy tắc dẫn song phụ thần"]]],["Gia Lăng Quan Thánh Chiến Thiên · Màn thứ mười lăm: Hải Thần lâm quân Thất Quái phá quan",26550614,26550614,[[1,26550614,26550614,"Trăm vạn xuất trận Hải Thần về quân"],[2,26550614,26550614,"Lĩnh vực ép quân song thần lên không"],[3,26550614,26550614,"Chín tầng sóng chồng chấn lui Thiên Sứ"],[4,26550614,26550614,"Phượng Hổ giáp công trọng thương Kim Ngạc"],[5,26550614,26550614,"Song khí mở đường Nhu Cốt giết Cung phụng"],[6,26550614,26550614,"Bao cát lấp đường cự chùy húc cửa"],[7,26550614,26550614,"Một giây thần quang nối lại Bạch Hổ"],[8,26550614,26550614,"Độc rắn tràn thành phá cửa dừng quân"]]],["Gia Lăng Quan Thánh Chiến Thiên · Màn thứ mười sáu: Thần chiến phá địch mưa biển thu hàng",26550614,26550616,[[1,26550614,26550614,"Đấu Chuyển Tinh Di gỡ bỏ Thái Dương Thiên Sứ"],[2,26550614,26550614,"Ba vị Cung phụng xả thân hộ chủ"],[3,26550614,26550614,"Mưa biển rửa thành đốt độc thu hàng"],[4,26550614,26550614,"Thần niệm mất dấu đuổi địch vô quả"],[5,26550614,26550614,"Sau thắng bái cha nhận lại ân sư"],[6,26550614,26550614,"Thần huyết nối mạch cứu về tân phụ"],[7,26550614,26550615,"Chia binh Tinh La hợp vây tàn địch"],[8,26550614,26550616,"La Sát thành thần che Tuyết trị thương"]]],["Gia Lăng Quan Thánh Chiến Thiên · Màn thứ mười bảy: La Sát phản kích Hải Thần bỏ mình",26550617,26550619,[[1,26550617,26550617,"Tàn quân trở lại La Sát hiện thân"],[2,26550617,26550617,"Song thần giáp kích Hải Thần trọng thương"],[3,26550617,26550617,"Kiếm Cốt bỏ mình Hải Thần tan nát cõi lòng"],[4,26550617,26550617,"Ai binh phó tử bỗng thấy sinh cơ"],[5,26550617,26550617,"Mẹ con trở mặt La Sát giấu thương"],[6,26550617,26550617,"Thần quang phục sinh vắt kiệt song phụ"],[7,26550617,26550619,"Thất Trụ gọi biển tụ tín phục hồn"],[8,26550617,26550619,"Trăm vạn cầu nguyện thần hồn quy vị"]]],["Gia Lăng Quan Thánh Chiến Thiên · Màn thứ mười tám: Thần hồn bế tu song thần cùng tồn tại",26550619,26550620,[[1,26550619,26550619,"Cha nhận ra chí chết thần hồn bế tu"],[2,26550620,26550620,"Sáng sớm chải tóc từ biệt tái lâm song thần"],[3,26550620,26550620,"Con gái cứu mẹ phá thế song lệ"],[4,26550620,26550620,"Đơn hải bại lui Nhu Cốt ôm nguy"],[5,26550620,26550620,"Vỏ kiếm quy thân song thần cùng tồn tại"],[6,26550620,26550620,"Thần vị nát hết mẹ thế con chết"],[7,26550620,26550620,"Lâm chung vén màn chân tướng tuyệt tình"]]],["Gia Lăng Quan Thánh Chiến Thiên · Màn thứ mười chín: Bốn ước đình chiến thôn cũ lưu danh",26550620,26650620,[[1,26550620,26550620,"Lâm chung gửi con La Sát qua đời"],[2,26550620,26550620,"Bốn ước đình chiến hứa làm chủ hôn"],[3,26550620,26550620,"Song thần luận quy tắc chấp pháp nhận triệu"],[4,26550621,26550621,"Thôn cũ đổi bia thần hồn lưu danh"],[5,26580620,26580620,"Sau khi thành danh nhắc tới nghịch lân"],[6,26650620,26650620,"Kể lại đêm đau đớn cho con cái nghe"]]]]},{"Tên":"Đấu 2","Thiên Tiền Sử":"Tuyệt Thế Đường Môn Thiên Tiền Sử","Tiền sử":[["Tuyệt Thế Đường Môn Thiên Tiền Sử · Màn thứ nhất: Viễn cổ quần thú tranh mệnh",-9873699185,126310814,[[1,-9873699185,126310814,"Hàn tủy dưỡng tằm lao ngục cầu sinh"],[2,-2873638899,-2873638899,"Cửu tử di huyết Long trị chung kết"],[3,-1873689185,-1873689185,"Tìm tủy sơ ngộ đơn phương yêu thiên địch"],[4,-1873629472,-1873629472,"Tuyết Đế chém bá thú lập quy củ băng nguyên"],[5,-1873629471,-1873629471,"Tuyết Đế nhặt gấu bầu bạn thành nhà"],[6,-373638899,-363638969,"Cứu thú nhỏ kết hộ tụ tộc ngừng tranh"],[7,26310814,26310814,"Lén hút tự mãn nuốt vàng trốn Đế"],[8,26310814,56310813,"Vàng phản phệ mạng giấu yếu cầu sinh"],[9,26330117,26330117,"Trứng vàng vỡ vỏ mở ra ba mắt"],[10,26371101,36371031,"Ngàn năm giả vờ che chở độc nuốt tiên thảo"]]],["Tuyệt Thế Đường Môn Thiên Tiền Sử · Màn thứ hai: Thần tích dư trạch và đại lục biến đổi",26380630,88501231,[[1,26380630,26380630,"Hàn đao khảm thần thạch đổi tên Thần Lộ"],[2,26570101,26570101,"Thú vương xả thân nhân loại thành thần"],[3,26570101,26570101,"Chỉnh cốc lưu thư lập ước hậu nhân"],[4,26570102,26570102,"Lập dụ ràng buộc Phong Hào tàn sát"],[5,36371031,37371030,"Trăm năm dung oán viết lại căn nguyên"],[6,37371101,37371101,"Giữ lại ma thụ bảo vệ đường lui rừng rậm"],[7,66320925,66330924,"Học viện chia viện gánh vác giám sát"],[8,86310101,86501231,"Hai lục va chạm liên quân quyết thắng"],[9,86510101,88501231,"Ám khí mất chợ Đường Môn suy tàn"],[10,86510101,86511231,"Cựu hoàng Tinh La thoái vị thụ phong"]]],["Tuyệt Thế Đường Môn Thiên Tiền Sử · Màn thứ ba: Các nước hưng suy Các mới dựng",86510101,126321004,[[1,86510101,86511231,"Tinh Quan cứu nước kế thừa hoàng vị"],[2,86510101,86510101,"Tổ tiên Thiên Hòa bảo vệ hoàng thất được phong tước thế tập"],[3,96321005,96321104,"Tà sư chế hung đao gặp địch bỏ mạng"],[4,96321005,126321004,"Hung đao phệ chủ liên tiếp ế đấu giá"],[5,96371017,96371019,"Hai hung thú tranh mồi Chúa Thượng đẩy lui địch"],[6,106310813,106320812,"Pháp sư dị giới phục hồi linh hồn người vợ đã khuất"],[7,106321031,106331030,"Thất bại lần đầu triệu tập cường giả lập Hải Thần Các"],[8,106331031,106331031,"Giữ sinh mệnh cây điêu khắc Hải Thần Các"],[9,111310813,111310813,"Vì nghiên cứu vong linh pháp thuật mở ra bán giới"],[10,116310813,116310813,"Vong linh diệt nước sau ngộ ra pháp môn thuần khiết"]]],["Tuyệt Thế Đường Môn Thiên Tiền Sử · Màn thứ tư: Tình cục thiếu niên Thánh Long",116310926,126310925,[[1,116310926,126310925,"Tuyết Ma cầu ái trọng thương dưỡng bệnh lâu dài"],[2,116371101,116371101,"Tê Thiên khiêu chiến rồng bị thương rồi chịu chế ước"],[3,120320925,120520924,"Tà tu tàn hại mạng trẻ thành Phong Hào"],[4,120520925,120570924,"Đoàn trưởng Giám sát năm năm trừ tà"],[5,123780415,123800414,"Thánh Long biến dị phá lệ tám tuổi nhập học"],[6,123900415,123900415,"Mười tám tuổi đoạt quán quân ba tuấn kiệt tương tích"],[7,123900416,124000415,"Kề vai trừ tà cùng yêu Diệp chọn Mục"],[8,124000415,124010414,"Độc hành một năm trùng phùng cùng say"],[9,124010414,124010415,"Bày cục dụ Long giả vờ nhận nhầm"],[10,124010415,124020414,"Sinh con của Long giấu vào nhân gian"]]],["Tuyệt Thế Đường Môn Thiên Tiền Sử · Màn thứ năm: Lời thề cũ kẹt dài và thú triều",124110414,126371031,[[1,124110414,124110417,"Diệp khiêu chiến tình cũ tà sư cứu đi"],[2,124110717,124140716,"Giận chiến bạn cũ Song Long cùng tìm Diệp"],[3,124140716,124140716,"Diệp đánh bại Song Long ép lời thề chết mười năm"],[4,124240716,124840715,"Hẹn chiến mười năm đến trăm tuổi chưa phân thắng bại"],[5,124310414,124320413,"Chung Ly cưỡng ép sinh con truyền ngôi"],[6,124370724,125370723,"Ba lần sai Vấn Tình trăm năm bị giam"],[7,125040719,126040718,"Mục được Long Đan trăm năm mài bá khí"],[8,125330105,125330105,"Tiền bối đổi được bí mật chưởng cốt"],[9,125371101,125381031,"Săn hồn dẫn thú triều gọi cường giả hộ thành"],[10,125371101,126371031,"Sau bại trận chọn huyết mạch trăm năm nuôi Huyền"]]],["Tuyệt Thế Đường Môn Thiên Tiền Sử · Màn thứ sáu: Nợ tình sư bối và trưởng thành",125371101,126321028,[[1,125371101,125371101,"Ba hung thú ngầm hẹn không tôn Hùng Quân"],[2,125420927,125420927,"Phượng Hoàng dẫn đường ngầm kiểm tra hậu nhân"],[3,125520927,125570926,"Cách lớp yêu thầm khổ sở đuổi theo cường địch"],[4,125530927,125531226,"Yêu ba tháng tà phượng tỉnh Ngôn buông tay"],[5,125531226,125561225,"Mục phạt cấm túc ba năm khiến Ngôn khổ tu"],[6,125561226,125561226,"Thiếu niên Thiếu Triết truy tà gặp độc sẩy tay"],[7,125570927,125580926,"Đau lòng rời đi mượn hôn thử tình"],[8,125721029,126321028,"Cô tinh mất người thân tự tu thành Phong Hào"],[9,125971009,126321008,"Chuyển sang nghiên cứu Võ Hồn vào viện giảng dạy"],[10,126020926,126120925,"Giấu tên tòng quân dựa quân công được biết đến"]]],["Tuyệt Thế Đường Môn Thiên Tiền Sử · Màn thứ bảy: Vết thương cũ Long Đan và tà giáo",126040719,126360723,[[1,126040719,126040719,"Long Thần huyết chiến lưu tàn khu"],[2,126040720,126340719,"Sau thương vội hút đan lệ xâm bản nguyên"],[3,126040724,126360723,"Ba mươi hai năm thành Tử Thần Khí"],[4,126070620,126070620,"Song cực hạn đổi lấy nơi đóng quân trong rừng"],[5,126080317,126080317,"Môn chủ cũ tích vàng lưu hậu nhân"],[6,126080607,126080607,"Mộng yểm đồ thôn trốn truy về Thánh Linh"],[7,126080610,126080612,"Trẻ sơ sinh bị bỏ hoang dã nhiễm thi độc biến Võ Hồn"],[8,126120925,126120925,"Ác Hồn Đế lấy cớ cơm canh đồ thôn"],[9,126121001,126130930,"Hoàng tử giấu tên cầu học lưu luyến"],[10,126121024,126121024,"Chọn hôn ly tâm tình cũ nhập tà"]]],["Tuyệt Thế Đường Môn Thiên Tiền Sử · Màn thứ tám: Quần tượng tiểu bối mất cha",126150316,126350522,[[1,126150316,126170115,"Nam tước cứu thương thành hôn sinh con gái"],[2,126150523,126350522,"Thiên phú thấp độc kiếm khổ tu thành si"],[3,126150717,126150717,"Tuyết Khuê cùng phu nhân công tước ngầm sinh con"],[4,126160115,126220114,"Công chúa trái hoàng mệnh bỏ trốn mang con trở về"],[5,126170115,126170115,"Mới sinh mất mẹ cha đi hiểm không về"],[6,126170621,126270620,"Chung một mình mười năm bắt Cốt Long lên ngôi giáo chủ"],[7,126190506,126190506,"Quang hoàn ngàn mét phá cách nhập học"],[8,126200115,126200214,"Trốn kiếp dưới gầm giường được cứu lập lời thề cũ"],[9,126200415,126220414,"Con út công tước bị đuổi vào phòng củi"]]],["Tuyệt Thế Đường Môn Thiên Tiền Sử · Màn thứ chín: Vết rạn giữa tông môn và gia tộc",126200415,126340719,[[1,126200415,126230414,"Trắc thất tiếp tế mẹ con bị cấm"],[2,126200720,126330719,"Cưỡng ép đột phá nứt hạch Mục cứu Huyền dưỡng thương"],[3,126220909,126220909,"Thất lạc gặp thú mạnh tám đệ tử tử trận"],[4,126221030,126321029,"Lỡ chọn hoàn đầu luyện thành khống búa"],[5,126230115,126290114,"Săn hoàn bị khống chế giết chồng rồi tuẫn tình"],[6,126240719,126240719,"Mục xét Trương chưa hại người tha cho một mạng"],[7,126240720,126340719,"Hủy ước khó thành tình thân không làm tình yêu"],[8,126240910,126250909,"Tân đế nhân hậu giữ lại quyền bính cho em trai"],[9,126241028,126271027,"Trưng binh cha tử trận mẹ hiền bệnh mất"]]],["Tuyệt Thế Đường Môn Thiên Tiền Sử · Màn thứ mười: Mẹ con hàn môn và hoàng kiếp",126250415,126370713,[[1,126250415,126250415,"Giấu bánh nóng trong ngực sưởi ấm con thơ"],[2,126250707,126250707,"Cha bị chết thảm sinh kế gia đình đột ngột đứt"],[3,126250708,126370707,"Làm thuê tự học tới cấp năm"],[4,126260809,126310808,"Linh Mâu thân yếu năm năm khổ tu"],[5,126260909,126260909,"Hoàng cung bị thảm sát con út trốn đường hầm"],[6,126260910,126261009,"Lưu vong dị quốc được thầy thu lưu"],[7,126270115,126270115,"Mùa đông lạnh giặt áo đổi dầu bảo vệ con"],[8,126270714,126370713,"Đơn luyện Cửu Diệu thành chủ khống"],[9,126271104,126271104,"Mua chuộc thành phòng đêm đoạt Đường Môn"],[10,126280415,126280415,"Phơi áo gặp đánh mẹ bảo vệ con"],[11,126280821,126290820,"Bối Từ được nội định chấp nhận giấu mũi nhọn"]]],["Tuyệt Thế Đường Môn Thiên Tiền Sử · Màn thứ mười một: Di cô mỗi người tìm đường sống",126281028,126390619,[[1,126281028,126291027,"Thu nhận Quất Tử, đỡ đòn tập kích, gãy chân giữ ngôi thái tử"],[2,126290114,126350713,"Bắt giữ hồn phách cha mẹ ép Na Na nhập học chờ thăng linh"],[3,126290505,126290510,"Sáu ngày chế pháo, bước chân vào vị trí nghiên cứu viên hàng đầu Minh Đức Đường"],[4,126290620,126390619,"Ô Vân bị truy sát nhầm, phản sát rồi đầu quân tà giáo"],[5,126290723,126370722,"Ăn não thúc đẩy hồn lực, dần đánh mất bản tính"],[6,126291006,126301005,"Bóng dáng lướt qua ở Cực Bắc làm ông nội bị thương vì giá rét"],[7,126291104,126291104,"Đường Môn cầu viện bị Hạo Thiên Tông từ chối"],[8,126300415,126300415,"Mẫu thân bệnh mất, để lại dao găm và mối hận"],[9,126300814,126310813,"Thiếu nữ mồ côi gánh vác tông môn, có bạn đồng hành nâng đỡ"]]]],"Chính truyện":[["Linh Mâu Thiếu Niên Thiên · Màn thứ nhất: Thiếu niên rời phủ nhập Đường Môn",126310101,126340426,[[1,126310101,126310101,"Trong mây dõi theo ngôi sao mới của Đường Môn"],[2,126310425,126310425,"Nghi thức cũ làm tổn thương Giang Nam Nam, Huyền Vũ thức tỉnh một nửa"],[3,126310426,126310426,"Đưa thuốc cứu mẹ, nén đau thương rời quê"],[4,126310427,126340426,"Hao tổn nguyên khí trợ dược, âm thầm chăm sóc mẹ hiền"],[5,126310809,126310814,"Rời phủ đi về phương bắc, nướng cá kết duyên"],[6,126310813,126310813,"Thần thức hấp hối phá giới nương nhờ"],[7,126310814,126310814,"Bạch Hổ Chủy phản sát Phong Phí Phí"],[8,126310814,126310814,"Hồn hoàn trăm vạn năm gửi gắm song linh"],[9,126310814,126310814,"Trong biển tinh thần phó thác sinh tử cho nhau"],[10,126310814,126310814,"Bái nhập Đường Môn, được truyền công pháp và có bạn đồng hành"],[11,126310814,126310814,"Dò xét và chia sẻ tinh thần giúp bắt rắn độc"],[12,126310814,126310815,"Sư huynh đả thông kinh mạch, bước đầu luyện Huyền Thiên Công"],[13,126310815,126310818,"Đi vòng qua rừng nghe kể lịch sử, lập chí vào học viện"]]],["Sử Lai Khắc Tân Sinh Thiên · Màn thứ nhất: Nhập học ở chung đấu hồn đầu tiên",126310818,126310821,[[1,126310818,126310818,"Miễn thi nhập học, nghe danh giáo viên nghiêm khắc"],[2,126310818,126310819,"Chăm chỉ tu luyện và tự lập trên giường ván gỗ"],[3,126310819,126310819,"Tranh chấp với bạn cùng phòng, dùng Linh Hồn Trùng Kích giành thắng lợi"],[4,126310821,126310821,"Buổi học đầu chạy trăm vòng, thể lực yếu gặp nguy cơ bị đuổi"],[5,126310821,126310821,"Cánh bướm trợ lực chạy bộ, xóa bỏ hiềm khích trước đây"],[6,126310821,126310821,"Thử nghiệm Hồn Đạo Pháo lần đầu, lập giao ước trăm mét"],[7,126310821,126310821,"Mặc áo sắt gắng gượng, dẫn dắt cả lớp đứng dậy"],[8,126310821,126310821,"Mở sạp cá nướng, bất ngờ bị cướp hàng"],[9,126310821,126310821,"Rút kim đổi đan dược, lại lập kèo cá cược"],[10,126310821,126310821,"Từ khán đài trợ chiến, phá vỡ khiên mai rùa"]]],["Sử Lai Khắc Tân Sinh Thiên · Màn thứ hai: Tẩy tủy lập đội vượt khảo hạch",126310821,126311124,[[1,126310821,126310822,"Huyền Thủy Đan tẩy tủy, Linh Mâu đạt cảnh giới Nhập Vi"],[2,126310822,126310822,"Tà hỏa bên hồ bùng phát, Thiên Mộng bảo vệ tính mạng"],[3,126310822,126310822,"Tà hỏa tạm lắng, tìm kiếm hệ băng gặp trở ngại"],[4,126310822,126310822,"Mở lại sạp cá nướng, chọn thời điểm dùng thuốc từ từ"],[5,126310823,126311122,"Ba tháng khổ học, giữ vững vị trí lớp trưởng"],[6,126311122,126311122,"Ba người lập đội, song sinh Võ Hồn lộ bài tẩy"],[7,126311122,126311122,"Mã Tiểu Đào ghé sạp cá, tặng ám khí chuẩn bị khảo hạch"],[8,126311123,126311123,"Diễn luyện trong rừng, hai hệ khống chế liên thủ"],[9,126311123,126311123,"Trận đầu ra quân, cánh bướm liên tiếp phá hai hệ mẫn công"],[10,126311124,126311124,"Năm trận toàn thắng, giữ kín bài tẩy"]]],["Sử Lai Khắc Tân Sinh Thiên · Màn thứ ba: Hồn lực thông nhau kết Hạo Đông",126311124,126311126,[[1,126311124,126311124,"Bên hồ bức hỏi lại bị áp chế"],[2,126311125,126311125,"Ba người hợp lực phá Thiên La Võng"],[3,126311125,126311125,"Tiêu Tiêu tiếp sức toàn thắng vòng tuần hoàn"],[4,126311125,126311125,"Vương Ngôn nhận ra Bản Thể Linh Mâu"],[5,126311125,126311125,"Tìm lời giải thích khác cho công kích tinh thần"],[6,126311125,126311126,"Thiên Mộng kết kén trợ dung hợp hoàn mỹ"],[7,126311125,126311125,"Huyền Lão hẹn xem xếp hạng tân sinh"],[8,126311126,126311126,"Đi muộn chịu phạt phát hiện Hồn lực thông nhau"],[9,126311126,126311126,"Biết có Hồn Tôn vẫn tranh quán quân"],[10,126311126,126311126,"Hợp tu đặt tên Hạo Đông Chi Lực"]]],["Sử Lai Khắc Tân Sinh Thiên · Màn thứ tư: Hoàng kim sơ hiện tranh hồn cốt",126311126,126311128,[[1,126311126,126311127,"Ngoài rừng sơ hiện Hoàng Kim Chi Lộ"],[2,126311127,126311127,"Suýt lỡ điểm danh thăng cấp vòng đầu"],[3,126311127,126311127,"Dung hợp mất hiệu lực dẫn tới Vương Ngôn"],[4,126311127,126311127,"Chu Y bày tiệc khích lệ tranh đầu"],[5,126311127,126311127,"Oán cũ trên đài cao hóa cược Hồn cốt"],[6,126311127,126311127,"Phàm Vũ ra mặt nhận ván cược"],[7,126311127,126311127,"Linh Hồn Trùng Kích đánh gục Thất Bảo Tháp"],[8,126311127,126311127,"Báo cho Tiêu Tiêu bí mật dung hợp"],[9,126311127,126311127,"Ninh Thiên từ chối mượn thế gia tộc báo thù"],[10,126311128,126311128,"Đỉnh khóa Bì Tượng Điệp Nhận phá cục"]]],["Sử Lai Khắc Tân Sinh Thiên · Màn thứ năm: Sư môn tranh tài chuẩn bị chung kết",126311128,126311129,[[1,126311128,126311128,"Phàm Vũ nguyện nhận làm hạch tâm Hồn đạo"],[2,126311128,126311128,"Trị thương hợp tu thay Tiêu Tiêu tái chiến"],[3,126311128,126311128,"Huyền Lão bỏ chọn Vương Ngôn vẫn tranh thủ"],[4,126311128,126311128,"Song nhân bộc phát tiến thẳng top bốn"],[5,126311129,126311129,"Viện trưởng cầm hộp thăm kẻ thù hiện thân"],[6,126311129,126311129,"Song nhân đổi công phá ba khí hồn"],[7,126311129,126311129,"Kể với Vương Đông vết thương cũ của mẹ"],[8,126311129,126311129,"Tiếng thở dài lạ Thiên Mộng cảnh báo"],[9,126311129,126311129,"Tiêu Tiêu về đội chung kết tái tụ"],[10,126311129,126311129,"Ván cược hai viện tranh giành tân sinh"]]],["Sử Lai Khắc Tân Sinh Thiên · Màn thứ sáu: Đoạt quán chia cốt nhập hồn đạo",126311129,126311130,[[1,126311129,126311129,"Dụ địch đổi vị trí diệt trước đuôi hồ ly"],[2,126311129,126311129,"Tiêu hao ép ra U Minh Bạch Hổ"],[3,126311129,126311129,"Hoàng Kim Chi Lộ đoạt ngôi quán quân"],[4,126311129,126311129,"Đồng bạn quán quân cùng nhập Đường Môn"],[5,126311129,126311129,"Giảm miễn nợ cược kết thành đồng bạn"],[6,126311130,126311130,"Quán quân trượt hạch tâm chính thức"],[7,126311130,126311130,"Hai khối Hồn cốt chia tặng đồng bạn"],[8,126311130,126311130,"Dò xét mở ra con đường Hồn đạo mới"],[9,126311130,126311130,"Dập đầu bái nhập môn hạ Phàm Vũ"],[10,126311130,126311130,"Hai thầy hợp bàn Cực Hạn Đơn Binh"]]],["Sử Lai Khắc Tân Sinh Thiên · Màn thứ bảy: Sơ học hồn đạo vượt qua oán cũ",126311130,126380201,[[1,126311130,126311130,"Chu Y gỡ mặt nạ dặn dò"],[2,126311130,126311130,"Một hoàn tranh vị nhận lời khiêu chiến"],[3,126311130,126311130,"Linh hồn xám nghịch chuyển thế bại"],[4,126311130,126311130,"Tàn hồn khuyên giải buông bỏ giận lây"],[5,126311130,126311201,"Sau thương tích thức đêm lại được chăm sóc"],[6,126311201,126311201,"Lệnh nghiêm chỉnh đốn lớp bốn người bị điều đi"],[7,126311201,126311201,"Vung búa mở đầu cơ sở hồn đạo"],[8,126311201,126311201,"Đường Môn gửi gắm con đường ám khí mới"],[9,126311202,126320801,"Tám tháng khổ học rèn cốt khắc trận"],[10,126320202,126380201,"Khó vào danh hiệu học viện rời phủ tòng quân"]]],["Sử Lai Khắc Tân Sinh Thiên · Màn thứ tám: Hồn đạo thành khí và kỳ nghỉ",126320430,126321029,[[1,126320430,126321029,"Hoàn đỏ hiểm hóc dung hợp nửa năm phục thân"],[2,126320701,126320701,"Dạy lưới đối luyện cười đặt tên tình"],[3,126320704,126320704,"Trước khi trùng tu tìm Băng Đế không kết quả"],[4,126320719,126320719,"Hóa người nửa chừng gặp Phong Thần Đài"],[5,126320731,126320731,"Ba thầy săn thú thuốc trợ hoàn kim dịch"],[6,126320801,126320801,"Lần đầu khắc hạch tâm cấp hai được công nhận"],[7,126320801,126320801,"Đêm mưa che ô độc hưởng cá nướng"],[8,126320802,126320802,"Quy tắc lên lớp đè nén niềm vui nghỉ lễ"]]],["Cực Bắc Chi Hành Thiên · Màn thứ nhất: Băng Đế đổi cốt thành song hồn",126320803,126320820,[[1,126320803,126320810,"Lưu luyến từ biệt đồng bạn một mình lao tới bắc cương"],[2,126320810,126320812,"Dưới tuyết nín thở tránh khỏi chân khổng lồ"],[3,126320812,126320815,"Đục băng giấu thân dụ ra Thiên Vương"],[4,126320815,126320815,"Dụ địch áp sát xác lột khóa Đế"],[5,126320815,126320815,"Nói toạc tư tâm lập lại lòng tin"],[6,126320815,126320816,"Chạy như điên thoát hiểm chuẩn bị đàm phán"],[7,126320816,126320816,"Ước hẹn vĩnh sinh đổi lấy bản nguyên"],[8,126320816,126320817,"Chịu đựng đổi cốt giữ vững Thần thức"],[9,126320817,126320819,"Song hồn thành hình hoàn đỏ phong lực"],[10,126320817,126320817,"Gia tộc trợ Vương Đông bước vào Hồn Tôn"],[11,126320820,126320820,"Nhìn thấu Bạch Hổ săn được Mô Phỏng"],[12,126320820,126320820,"Hai vị học trưởng vì bầu bạn mà ở lại lớp"]]],["Cực Bắc Chi Hành Thiên · Màn thứ hai: Về muộn lại bái hai thầy",126320827,126320902,[[1,126320827,126320827,"Tận mắt thấy cự khí uy hiếp Long Thần"],[2,126320830,126320901,"Về trường không người chúng bạn lo lắng chờ đợi"],[3,126320901,126320901,"Về muộn trùng phùng trong nước mắt truy vấn"],[4,126320901,126320901,"Dùng Võ Hồn mới che giấu sự thật"],[5,126320901,126320901,"Mô Phỏng đổi hình lại nhận sư môn"],[6,126320901,126320902,"Giữ kín bí mật yên tâm tụ họp lại"],[7,126320902,126320902,"Chặn đường cược điểm đổi thành dập đầu"]]],["Cực Bắc Chi Hành Thiên · Màn thứ ba: Mô phỏng hoàn đỏ kinh động trường thi",126320902,126320902,[[1,126320902,126320902,"Cùng vì quý tài hai thầy tranh luận"],[2,126320902,126320902,"Đổi cược năm xưa hồn đạo thu người"],[3,126320902,126320902,"Người đến đuổi học chứng kiến trao huy hiệu"],[4,126320902,126320902,"Viện trưởng truy xét tiềm năng bỏ lỡ"],[5,126320902,126320902,"Hợp tu tiến mạnh chia cơm chuẩn bị thi"],[6,126320902,126320902,"Mô phỏng hoàn đỏ làm dừng khảo hạch"],[7,126320902,126320902,"Nắm chặt kèo cược ép địch dập đầu"],[8,126320902,126320902,"Cung Lão thử chưởng nhận ra Băng cực chí"],[9,126320902,126320902,"Mượn uy áp huấn luyện vượt qua nỗi sợ"]]],["Cực Bắc Chi Hành Thiên · Màn thứ tư: Cực Băng điểm tối đa tranh thuộc về",126320902,126320904,[[1,126320902,126320902,"Hỏi rõ thần hoàn chấp nhận thi lại"],[2,126320902,126320902,"Sau khi chịu nhục ngầm mưu giết người ngoài viện"],[3,126320902,126320902,"Phương án đơn binh chuyển sang một chính một phụ"],[4,126320904,126320904,"Lại lập kèo cược Điệp Trảm hiểm hóc lấy điểm"],[5,126320904,126320904,"Bạch Hổ giết mạnh đoạt điểm cao nhận lệnh bồi thường"],[6,126320904,126320904,"Uy thế Cực Băng đẩy lui Sư Vương đoạt điểm tối đa"],[7,126320904,126320904,"Giải thích cực chí khó đổi lựa chọn sư môn"],[8,126320904,126320904,"Viện trưởng xin lỗi hứa trọng thưởng tranh tài"],[9,126320904,126320904,"Tranh chấp hai hệ chuyển giao Hải Thần Các"]]],["Sử Lai Khắc Dự Bị Đội Thiên · Màn thứ nhất: Song hệ cùng nuôi gặp chặn giết",126320904,126320905,[[1,126320904,126320904,"Các chủ phán quyết song hệ cùng bồi dưỡng"],[2,126320904,126320904,"Song hạch tâm định đoạt vẫn cứ hợp tu"],[3,126320905,126320905,"Khảo hạch hồn đạo một đấu ba"],[4,126320905,126320905,"Nhận lời mời thưởng bảo hẹn lần đầu vào thành"],[5,126320905,126320905,"Tụ Bảo Các trao quyền lấy bảo vật đỉnh cấp"],[6,126320905,126320905,"Biết rõ nhân tình vẫn tặng đồng bạn Hồn cốt"],[7,126320905,126320905,"Băng Đế nhận bảo vật giá rẻ mua Kình Giao"],[8,126320905,126320905,"Biết tin Cực Chí Băng vội tìm tiểu sư đệ"],[9,126320905,126320905,"Sáu người chặn giết trên không đóng băng địch thoát truy đuổi"],[10,126320905,126320905,"Hoàng kim phong hồn sư tỷ thiêu địch giải cứu"]]],["Sử Lai Khắc Dự Bị Đội Thiên · Màn thứ hai: Tụ Bảo tôi thể thành dự bị",126320905,126320909,[[1,126320905,126320906,"Tầng lớp cao truy xét ngầm khóa đường vào nội viện"],[2,126320906,126320906,"Lại ép ba cái dập đầu kìm nén xung động truy hung"],[3,126320906,126320906,"Cực Băng áp tà lạnh nóng rèn thân"],[4,126320906,126320907,"Uống Kình Giao nghỉ dưỡng thể chất lại tiến"],[5,126320907,126320907,"Thông báo tuyển chọn ép riêng suất song hạch tâm"],[6,126320907,126320908,"Hoàng kim dung cốt cùng nhận sức mạnh hồi phục"],[7,126320908,126320909,"Gấp rút chế tạo trang bị cấp hai chờ hỗn chiến"],[8,126320909,126320909,"Bảy người kết trận Kim Lộ quét mười hai địch"],[9,126320909,126320909,"Đội dự bị lộ diện tài năng thống soái"],[10,126320909,126320909,"Bảy người xếp vai Thái Đầu chính thức nhập Đường Môn"]]],["Sử Lai Khắc Dự Bị Đội Thiên · Màn thứ ba: Hỗn biên đối kháng nắm chủ khống",126320909,126320924,[[1,126320909,126320909,"Sư huynh thẳng thắn mối thù cũ kết ước chiến hữu"],[2,126320910,126320923,"Hai tuần thực chiến luân phiên mài giũa"],[3,126320924,126320924,"Thất Quái mới cũ gặp mặt nhận lệnh"],[4,126320924,126320924,"Chính thức và dự bị hỗn biên đối kháng"],[5,126320924,126320924,"Mô phỏng Băng Đế đóng băng khống chế băng"],[6,126320924,126320924,"Dò xét dẫn dắt Phượng Hoàng Lưu Tinh"],[7,126320924,126320924,"Đổi đội đồng hóa băng hàn thắng tiếp"],[8,126320924,126320924,"Nhận chức chủ khống vẫn sợ về quê"],[9,126320924,126320924,"Huynh trưởng tát mặt đè nén sát niệm"]]],["Sử Lai Khắc Dự Bị Đội Thiên · Màn thứ tư: Giám sát xuất chinh gặp cha ruột",126320925,126320926,[[1,126320925,126320925,"Trên đường xuất phát giảng trách nhiệm giám sát"],[2,126320925,126320925,"Bảy người nhập đoàn nhận lệnh tiễu phỉ"],[3,126320925,126320925,"Đới Thược Hành tỏ ý tốt bàn chuyện tà hồn"],[4,126320925,126320925,"Phân công dã ngoại xích lại gần nhau"],[5,126320925,126320925,"Mượn khí học bay vượt biên giới"],[6,126320925,126320926,"Huyền Lão kéo bay đêm tới Tây Cương"],[7,126320926,126320926,"Quân doanh lần đầu gặp cha ruột nén hận"],[8,126320926,126320926,"Lần theo dấu cây Ôn Lam tiến sát sào huyệt phỉ"],[9,126320926,126320926,"Vào hang phỉ lần đầu giết người"]]],["Sử Lai Khắc Dự Bị Đội Thiên · Màn thứ năm: Thi nổ gãy cánh tới Tinh La",126320926,126320930,[[1,126320926,126320926,"Thi nổ liên hoàn hủy hoại đội chính thức"],[2,126320926,126320926,"Y Lai Khắc Tư tịnh hồn trừ tà"],[3,126320926,126320926,"Cứu về Vũ Hạo chia đội trị thương"],[4,126320927,126320927,"Tỉnh lại giải nghi gắng sức dự thi"],[5,126320927,126320927,"Mục Ân giữ Huyền Tử đổi sang dạy học"],[6,126320927,126320927,"Mượn thương vong thúc đẩy cải cách hồn đạo"],[7,126320927,126320927,"Ở lại một mình Đường Nhã lo môn phái quyết tâm"],[8,126320930,126320930,"Trước trận an ủi giấu đi việc không có viện binh"],[9,126320930,126320930,"Nhật Nguyệt nghi ngờ đội hình Tiếu Hồng Trần ngạo mạn phát ngôn"]]],["Sơ Đại Đại Sái Thiên · Màn thứ nhất: Đội hình tàn trận đầu dương danh Đường Môn",126321001,126321031,[[1,126321001,126321001,"Tiếng hô khai mạc dồn lên người dự bị"],[2,126321001,126321001,"Sáu hoàn đỏ một kích dương danh Đường Môn"],[3,126321001,126321001,"Cưỡng ép chống đỡ về phòng ngã quỵ được cảm ơn"],[4,126321001,126321001,"Đêm bàn được mất trận đầu tu luyện tiếp"],[5,126321001,126321031,"Ngầm mở thiên phú đêm đêm nuốt sinh cơ"],[6,126321002,126321002,"Suy đoán phá ngụy trang tôn trọng đối thủ"],[7,126321002,126321002,"Mục Ân lại từ chối phái viện binh tranh quán quân"],[8,126321003,126321003,"Xì gà của Thái Đầu lộ thiên phú hậu cần"],[9,126321003,126321003,"Bố trí vòng tròn tiếp tục giấu chủ khống"],[10,126321003,126321003,"Tiếu Hồng Trần khiêu khích thúc đẩy hợp tu"]]],["Sơ Đại Đại Sái Thiên · Màn thứ hai: Cá nhân liên thắng mua hồn khí",126321003,126321102,[[1,126321003,126321009,"Huyền Tử rời viện ngầm bảo vệ thiếu niên"],[2,126321003,126321102,"Xét bò cạp xem đấu đoán cơ duyên"],[3,126321004,126321004,"Huyền Minh hoán vị ba giây đoạt tiên cơ"],[4,126321004,126321004,"Dụ đao cạn sức rồi tiễn xuống đài"],[5,126321004,126321004,"Đạp khe phá pháo đài Vân La nhận thua"],[6,126321004,126321004,"Trên nóc lầu xem đấu lộ hai cường giả ẩn giấu"],[7,126321004,126321004,"Hồng Trần chấn động nhận tin giao lưu"],[8,126321005,126321005,"Trước cửa đấu giá bàn lại về hồn đạo"],[9,126321005,126321005,"Dùng tín dụng vào sân phối khí cho đội"],[10,126321005,126321005,"Đấu giá được bình sữa bổ sung duy trì"]]],["Sơ Đại Đại Sái Thiên · Màn thứ ba: Sinh Linh hung đao và cường địch",126321005,126321006,[[1,126321005,126321005,"Hung đao áp trục phơi bày rủi ro"],[2,126321005,126321005,"Nhận ra Sinh Linh Chi Kim mua Phệ Linh"],[3,126321005,126321005,"Nhìn trộm thức hải Vương Đông suýt bị hủy"],[4,126321005,126321005,"Song hùng cổ bảo kinh giác bảo vệ Tiểu Đông"],[5,126321006,126321006,"Một kích tinh thần mượn mâu phá bốn thuẫn"],[6,126321006,126321006,"Sáu mươi ba pháo nát thuẫn ép Hồn Vương"],[7,126321006,126321006,"Hoán vị cứu mạng Cực Băng đảo ngược lốc xoáy"],[8,126321006,126321006,"Khống băng nhận ra nỗi sợ ngày cũ"],[9,126321006,126321006,"Từ chối bỏ cuộc trước cường địch đánh cược đoàn chiến"],[10,126321006,126321006,"Bố trí trảm thủ chọc giận Nam Nam"]]],["Sơ Đại Đại Sái Thiên · Màn thứ tư: Chính Thiên nghịch chiến lộ Hạo Thiên",126321008,126321008,[[1,126321008,126321008,"Bốc thăm thất sách Bối Bối nhận lệnh"],[2,126321008,126321008,"Huyền Vũ phá phong đánh đôi đoạt thắng"],[3,126321008,126321008,"Giữ song cường Thái Tiêu quyết ý liều mạng"],[4,126321008,126321008,"Tiêu đỉnh vỡ nát pháo chấn Hồn Thánh"],[5,126321008,126321008,"Cứu chữa hai người bị thương ba người tiếp chiến"],[6,126321008,126321008,"Hư xạ tê liệt phá vỡ viện hộ của địch"],[7,126321008,126321008,"Cực băng phá lồng quay lại đài tiếp tục chiến đấu"],[8,126321008,126321008,"Ám khí phá trận Thánh Long Lôi Vực"],[9,126321008,126321008,"Mượn Băng Đế khống lực đóng băng Hồn Vương"],[10,126321008,126321008,"Vương Đông lộ búa kết thúc trận nghịch chiến"]]],["Sơ Đại Đại Sái Thiên · Màn thứ năm: Sau hiểm cảnh bao che chuẩn bị đấu Đấu Linh",126321008,126321010,[[1,126321008,126321008,"Vương Ngôn công khai nguyên do đội hình tàn"],[2,126321008,126321008,"Chính thức tiếp nhận chăm sóc Vũ Hạo tỉnh lại"],[3,126321009,126321009,"Sáng tỉnh ngộ khống chế ngượng ngùng gặp khách tới"],[4,126321009,126321009,"Hiểu lầm buổi sớm bàn bí mật song sinh"],[5,126321009,126321009,"Trình Cương tham cốt vào phòng bắt nhầm"],[6,126321009,126321009,"Hỏi bảng hung thú lại thúc lấy đao"],[7,126321009,126321009,"Một tay đè kiến phạt tự tát mặt"],[8,126321009,126321009,"Thăm bệnh thấy sự tỉ mỉ thầy giải đáp nghi vấn"],[9,126321009,126321009,"Bốn giả thuyết dung hợp mở ra cánh cửa"],[10,126321010,126321010,"Lăng mượn Cực Băng hai người dọn sạch đài"]]],["Sơ Đại Đại Sái Thiên · Màn thứ sáu: Đấu giá đỉnh cao trọng bảo dẫn tranh phong",126321010,126321019,[[1,126321010,126321019,"Toàn thắng xuất tuyến các vết thương hồi phục hết"],[2,126321016,126321016,"Nhật Nguyệt nhận diện pháo răn thói nóng vội"],[3,126321019,126321019,"Chuẩn bị chiến Đấu Linh nhận thiệp mời đấu giá đỉnh cao"],[4,126321019,126321019,"Vào đấu giá đỉnh cao thấy màn hình Nhã tặng tin"],[5,126321019,126321019,"Đới chi nặng tiền đấu giá Bá Hổ chiến đao"],[6,126321019,126321019,"Sát giây nâng giá mua mười hai viên đạn"],[7,126321019,126321019,"Băng Bạo hấp thu có giới hạn Cực Băng"],[8,126321019,126321019,"Hoàng đế mượn cốt kết giao tương lai"],[9,126321019,126321019,"Phôi thai áp trục khơi lòng muốn dung hợp"],[10,126321019,126321019,"Hoàng đế đích thân thăm hứa đoạt quán tặng cốt"]]],["Sơ Đại Đại Sái Thiên · Màn thứ bảy: Trọng bảo đổi khí thắng Đấu Linh",126321019,126321025,[[1,126321019,126321019,"Mượn trọng bảo đổi khí kìm hãm Minh Đức"],[2,126321019,126321019,"Tiếu vung tiền mua phôi thai kẻ địch ngầm dò"],[3,126321019,126321019,"Nhận đao thu đạn về khách sạn hợp tu"],[4,126321019,126321019,"Hai thú bàn vận mệnh tộc nghi ngờ phôi thai"],[5,126321020,126321020,"Xuất chiến trêu Hồng Trần răn thói khinh địch"],[6,126321020,126321020,"Song hoán đổi phá trận pháo đài Đấu Linh"],[7,126321020,126321020,"Hỏa Phượng phá trận Bạch Hổ bẻ chi"],[8,126321020,126321020,"Vương Ngôn trách nặng đội trưởng nhận lỗi"],[9,126321022,126321022,"Bạch Hổ liên thắng hóa giải oán địch"],[10,126321025,126321025,"Lại hoán đổi Vô Tình tiến thẳng tứ cường"]]],["Sơ Đại Đại Sái Thiên · Màn thứ tám: Sinh Linh mở mắt chiến Tinh La",126321026,126321028,[[1,126321026,126321026,"Nhẫn nứt ép lấy đao đuổi hung hồn"],[2,126321026,126321026,"Sinh Linh Chi Kim mở mắt thứ ba"],[3,126321026,126321027,"Thâm minh một ngày đêm canh giữ ngoài cửa"],[4,126321027,126321027,"Họp quân khích chí Bối Bối giải tỏa áp lực"],[5,126321027,126321028,"Hơi thở sinh mệnh cộng tu cùng có lợi"],[6,126321027,126321027,"Song cấp bảy đè bẹp Đế Áo"],[7,126321027,126321027,"Hoàng đế luận nội lực giải nỗi oán của em gái"],[8,126321028,126321028,"Công chúa vào đội bốc thăm chiến Tinh La"],[9,126321028,126321028,"Song tráo Tinh Quan chia cắt băng hỏa"],[10,126321028,126321028,"Tứ hồn nhất thể trọng thương Bạch Hổ"]]],["Sơ Đại Đại Sái Thiên · Màn thứ chín: Băng kim hộ tỷ đẩy lui Bản Thể",126321028,126321029,[[1,126321028,126321028,"Kim Lộ hòa tan cự chùy phá sao"],[2,126321028,126321028,"Phượng Hoàng đánh vòng ba mũi phản sát"],[3,126321028,126321028,"Công chúa nhận thua tà hỏa khó yên"],[4,126321028,126321028,"Bảo vệ người sau trận và phong tỏa tin tức"],[5,126321028,126321028,"Cưỡng ép rót tà hỏa băng kim hộ mạng"],[6,126321028,126321029,"Nhận chị khóc lớn có lại người thân"],[7,126321029,126321029,"Báo tin vui nhận thân hỏi thử hoán đổi dung hợp"],[8,126321029,126321029,"Lôi Khải sơ chiến búa vòng sau lưng"],[9,126321029,126321029,"Liên tiếp phong giác quan Hồn đạo khống trường"],[10,126321029,126321029,"Bản Thể chiêu mộ từ chối về tông bị bắt"],[11,126321029,126321029,"Xương gà trấn Hồn Đấu La đẩy lui địch"],[12,126321029,126321029,"Duyên khởi Hải Thần Các kinh động mọi người"]]],["Sơ Đại Đại Sái Thiên · Màn thứ mười: Chung kết vén cục chiến Nhật Nguyệt",126321029,126321031,[[1,126321029,126321029,"Tỷ tỷ khuyên giữ mạng thiếu niên ngộ khí"],[2,126321030,126321030,"Mưu kín cuối cùng lộ giữ song sinh hậu chiêu"],[3,126321030,126321030,"Tinh La tỏ ý tốt bị khéo léo từ chối"],[4,126321031,126321031,"Chung kết bóng song thân Huyền Lão trấn trận"],[5,126321031,126321031,"Song lưu tinh chặn pháo Phượng Hoàng đột trận"],[6,126321031,126321031,"Dưới đài chia sẻ đổi Tiếu vào lôi ngục"],[7,126321031,126321031,"Lồng đôi tan hết nhiệt cao đoạt mạng"],[8,126321031,126321031,"Kim Thiềm trăm pháo Nhu Thỏ phản chế"]]],["Sơ Đại Đại Sái Thiên · Màn thứ mười một: Huyền Vũ huyết chiến phá Băng Thiềm",126321031,126321031,[[1,126321031,126321031,"Hắc Phượng đoạt mạng xuống đài áp hỏa"],[2,126321031,126321031,"Bối Bối nhận thua Công Tước dẹp chửi"],[3,126321031,126321031,"Giữ Huyền Vũ tranh giữ anh em Hồng Trần"],[4,126321031,126321031,"Huyền Vũ truyền tống chấn Ly Diễm"],[5,126321031,126321031,"Lấy thương giữ địch Huyền Vũ sát"],[6,126321031,126321031,"Huyền Lão hộ thương chấn Nhật Nguyệt"],[7,126321031,126321031,"Độc châm Đường Môn phá pháo định giờ"],[8,126321031,126321031,"Sương độc Băng Thiềm hạ gục Bối Bối"],[9,126321031,126321031,"Trong băng truyền độc bại Lạc Thần"],[10,126321031,126321031,"Bạch Hổ dụ địch phá Độc Long"]]],["Sơ Đại Đại Sái Thiên · Màn thứ mười hai: Hắc Hoàng nghê thường đoạt ngôi quán quân",126321031,126321031,[[1,126321031,126321031,"Nhật Nguyệt bỏ thi ép toàn thắng"],[2,126321031,126321031,"Tường sấm dụ tiến Thẩm Phán giáng xuống"],[3,126321031,126321031,"Hắc Hoàng cầm đao nghịch song địch"],[4,126321031,126321031,"Hộ tỷ bất lực vẫn xin chiến"],[5,126321031,126321031,"Song nhân điệp ảnh xuyên lưới pháo"],[6,126321031,126321031,"Cực băng ép Thiềm xiềng xích cứu"],[7,126321031,126321031,"Tâm Linh Phong Bạo cắt Hồng Trần"],[8,126321031,126321031,"Quang Chi Nghê Thường định quán quân"],[9,126321031,126321031,"Đòi kiếm giải độc hai viện tản"],[10,126321031,126321031,"Đầu thành bàn lập trường Sử Lai Khắc"]]],["Sơ Đại Đại Sái Thiên · Màn thứ mười ba: Đường về quán quân dòng ngầm nổi lên",126321101,126370620,[[1,126321101,126321101,"Sau khi đoạt quán tỉnh dậy thức hải tăng"],[2,126321101,126321101,"Hồi phục hỏi tỷ biết cục nguy"],[3,126321101,126321101,"Tạ bạn dốc lòng lại cộng tu"],[4,126321101,126321101,"Giường băng phong Hoàng chờ hậu sách"],[5,126321101,126370425,"Cùng nghiên rung động ngầm tu đuổi Hàn"],[6,126321101,126370620,"Sau giải ngầm tra định quốc sách lôi kéo"],[7,126321102,126321103,"Nhận giải chỉnh trang về học viện"],[8,126321102,126321102,"Đội bại về đường trách rồi tha"],[9,126321102,126321102,"Đường chủ xét thai muốn tước năng"]]],["Tinh Đấu Lịch Luyện Thiên · Màn thứ nhất: Thất Quái trọn đời Đường Nhã biến đổi",126321103,126330102,[[1,126321103,126321103,"Về nhà đón ánh sáng lên Hải Thần Các"],[2,126321103,126321103,"Công tội phân minh trọng trị học"],[3,126321103,126321103,"Thất Quái trọn đời cùng gánh vinh quang"],[4,126321103,126321103,"Nhận ra Mục Lão vào cửa dưới lòng đất"],[5,126321103,126321103,"Biết bí mật không ép giành trọn lòng tin"],[6,126321103,126321103,"Tiểu Nhã quyết ý về Thiên Đấu"],[7,126321103,126330102,"Bế quan ngưng luyện tìm đường riêng"],[8,126321104,126321203,"Thôi học về thành khắp nơi vấp váp"],[9,126321203,126321203,"Ám thảo phá biển nuốt Thiết Đường"],[10,126321203,126321203,"Lão giả cứu Đường Nhã báo thù bắt người"]]],["Tinh Đấu Lịch Luyện Thiên · Màn thứ hai: Bái sư giải độc mời Hồng Trần",126330102,126330103,[[1,126330102,126330102,"Cùng viết Đường Môn dung hợp song cốt"],[2,126330102,126330102,"Hai lớp so kè chọn bảy người"],[3,126330103,126330103,"Về lớp bố khống chớp mắt phá bảy người"],[4,126330103,126330103,"Hai hệ nới ranh giới cường địch lâm môn"],[5,126330103,126330103,"Thao Thiết đấu Độc cự tuyệt giao người"],[6,126330103,126330103,"Kim quang Hải Thần đẩy lui Bản Thể"],[7,126330103,126330103,"Ba thiếu niên chính thức bái sư"],[8,126330103,126330103,"Bố trí tám khí ngầm áp sát Sử Lai Khắc"],[9,126330103,126330103,"Kính Hồng Trần thăm khám Hắc Hoàng"],[10,126330103,126330103,"Định trao đổi đòi vé vào cửa"],[11,126330103,126330103,"Thu tám khí giao cho Hồn Đạo nghiên cứu"],[12,126330103,126330103,"Tuổi già truyền đồ tranh thủ thời gian"]]],["Tinh Đấu Lịch Luyện Thiên · Màn thứ ba: Băng bạo săn gấu dung hợp Khủng Trảo",126330104,126330107,[[1,126330104,126330105,"Đi đường ước định ranh giới săn hoàn"],[2,126330105,126330105,"Chế phục mèo nhỏ chừa đường sống"],[3,126330105,126330105,"Hợp lực đóng băng khốn mèo già vạn năm"],[4,126330105,126330105,"Băng bạo trọng thương Ám Kim Khủng Trảo Hùng"],[5,126330105,126330105,"Chưởng cốt phản phệ chuyển giao tay Hoắc Vũ Hạo"],[6,126330105,126330106,"Sinh Linh hộ chưởng dung hợp Khủng Trảo"],[7,126330105,126330105,"Tin tức Hắc Hoàng dẫn tới mật mưu"],[8,126330107,126330107,"Nghỉ ngơi thử ra Đỉnh Chi Uy"]]],["Tinh Đấu Lịch Luyện Thiên · Màn thứ tư: Người thú tương phùng mở rộng vận mệnh",126330107,126330117,[[1,126330107,126330116,"Mười ngày tìm hoàn sau khi thử trảo"],[2,126330108,126330108,"Tà tập kích dẫn người canh Mã Tiểu Đào thoát phong ấn"],[3,126330109,126330109,"Tà dược xâm tâm tích trữ át chủ bài Thánh nữ"],[4,126330116,126330116,"Đống lửa kết bạn giấu lai lịch"],[5,126330117,126330117,"Đỉnh chắn Hầu Vương cứu Duy Na"],[6,126330117,126330117,"Tin lời phong hoàn tách đội tìm thú"],[7,126330117,126330117,"Mượn uy Băng Đế tránh đòn giẫm của người khổng lồ"],[8,126330117,126330117,"Đánh nhầm Thụy Thú ép Xích Vương đổi thú"],[9,126330117,126330117,"Cưỡng ép tiếp dẫn Thụy Thú trao đổi ký ức"],[10,126330117,126330117,"Y Lão chỉ rõ vận mệnh liên kết"],[11,126330117,126330117,"Đế Thiên hứa hẹn đổi về Thụy Thú"],[12,126330117,126330117,"Đế Thiên nhận Thụy Thú làm người nhà"]]],["Tinh Đấu Lịch Luyện Thiên · Màn thứ năm: Phong hoàn khai nhãn thử thách đơn binh",126330117,126330120,[[1,126330117,126330117,"Về các kinh ngạc thấy Mục Lão suy tàn"],[2,126330117,126330119,"Phong hoàn thăng cấp mở Mắt Vận Mệnh"],[3,126330117,126330120,"Chạy nhầm vào rừng sâu tổn thất ba hộ vệ"],[4,126330119,126330119,"Mục định bảy ngày tăng tốc tu luyện"],[5,126330119,126330119,"Kế hoạch đơn binh hai người khai huấn"],[6,126330119,126330119,"Trắc nghiệm sáu thú lộ rõ trảo mới"],[7,126330119,126330119,"Phán xét suy yếu xoay chuyển vòng vây"],[8,126330119,126330119,"Dừng trắc nghiệm thú chuyển sang đấu đồng môn"]]],["Tinh Đấu Lịch Luyện Thiên · Màn thứ sáu: Trường tu từ biệt thầy nhận di mệnh",126330119,126340719,[[1,126330119,126330119,"Mệt mỏi đấu sư huynh lộ trảo nhận thua"],[2,126330119,126330119,"Tiết đầu dịch dung bữa tối dưỡng thần"],[3,126330120,126340719,"Một năm rưỡi khổ học đều thăng tiến"],[4,126330120,126340719,"Tìm Nhã không kết quả bế quan tự khổ"],[5,126330720,126330720,"Hỏi hết báo thù tặng thiện nguyện"],[6,126340623,126340623,"Chống lệnh giải cấm chuyển sang Minh Đô"],[7,126340704,126340704,"Mục gửi rồng đúng lúc truyền đan hộ Hoắc"],[8,126340719,126340719,"Mục Lão lâm chung bàn giao các vụ"],[9,126340719,126340719,"Từ Giang nhập Đường huyết mạch Bối định hình"],[10,126340719,126340719,"Phó thác tiền đồ cho hai đệ tử quan môn"],[11,126340719,126340719,"Thánh Long về cây Mục Lão trường thệ"],[12,126340719,126340719,"Đế Thiên nhận lệnh tạm tránh Sử Lai Khắc"]]],["Tinh Đấu Lịch Luyện Thiên · Màn thứ bảy: Bế quan lưu luyến tới giao lưu",126340719,126351018,[[1,126340719,126340719,"Tỉnh ngộ món quà cuối cùng cấp bốn mươi"],[2,126340720,126341019,"Khép kín ba tháng khổ tu thành khí"],[3,126340720,126341019,"Y truyền vong linh xóa nghi sợ cho Hoắc"],[4,126340809,126340809,"Đới Hạo sửa lại mộ xưng ái thê"],[5,126341019,126341021,"Huyền ngăn khổ tu định lại trao đổi"],[6,126341019,126351018,"Bị giam ngược đãi sinh hận thức tỉnh hồn báo thù"],[7,126341021,126341021,"Lúc biệt ước ba việc giữ thân mình"],[8,126341022,126341022,"Để thư rời trường bay tới Phong Diệp"]]],["Minh Đô Giao Lưu Thiên · Màn thứ nhất: Kiểm tra thể chất lập ước thầy trò sơ ngộ",126341023,126341024,[[1,126341023,126341023,"Phong Diệp hoán đổi học viên hai viện"],[2,126341023,126341023,"Cánh vàng chở chúng lần đầu thấy Minh Đô"],[3,126341023,126341023,"Kiểm tra thể chất lộ thể phách ngầm nhớ ba khí cụ"],[4,126341023,126341023,"Đóng cửa vẽ lại cấu tạo ba máy"],[5,126341023,126341023,"Giám sát tân sinh tạm hoãn số một"],[6,126341024,126341024,"Bốc trúng Hiên sư chịu khảo hạch sáng tạo"],[7,126341024,126341024,"Hồn Đạo Gia Cát Nỏ qua bài thi của Hiên"],[8,126341024,126341024,"Từ chối chuyển viện lập ước mười thành quả"],[9,126341024,126341024,"Lý niệm mới sơ quen Quất Tử"],[10,126341024,126341024,"Xem khắc trận lỡ giật mình đóng băng Quất Tử"]]],["Minh Đô Giao Lưu Thiên · Màn thứ hai: Thịt nướng tình cũ vòng sói sơ khởi",126341025,126341029,[[1,126341025,126341026,"Tĩnh học ba ngày chăm chỉ quét dọn phòng thí nghiệm"],[2,126341027,126341027,"Phá cửa phản kích đánh bại ba bạn học"],[3,126341027,126341027,"Hiên dẹp tranh chấp cứu trị hai người bị thương"],[4,126341027,126341027,"Hiên che chở đệ tử ra ngoài thử nghiệm lánh nạn"],[5,126341028,126341028,"Bay bị hạn chế ngộ ra sự lựa chọn"],[6,126341028,126341028,"Thịt nướng hương chương chạm nỗi đau nhà cũ"],[7,126341029,126341029,"Lần đầu ngồi máy thăm dò toàn địa hình"],[8,126341029,126341029,"Quất Tử thổ lộ chí báo thù thăm dò Hoắc"],[9,126341029,126341029,"Thành thạo lái máy ra khoang giết Ngân Lang"],[10,126341029,126341029,"Hai thiếu nữ kiên quyết đồng hành dẫn sói mạnh"]]],["Minh Đô Giao Lưu Thiên · Màn thứ ba: Ngân Lang lấy hoàn xả thân hộ bạn",126341029,126341031,[[1,126341029,126341029,"Độc thủ đỉnh núi phát hiện vòng vây sói"],[2,126341029,126341029,"Đưa cầu xuống núi nỏ nổ bầy sói"],[3,126341029,126341029,"Dốc hết át chủ bài chém Ngân Nguyệt Lang Vương"],[4,126341029,126341029,"Ôm sói lượn xuống thoát vây chờ hấp thu hoàn"],[5,126341029,126341029,"Triệu hồi vong linh Kim Lang làm hộ vệ"],[6,126341029,126341031,"Hai cường giả hộ dung hợp thăng cấp bốn mươi hai"],[7,126341030,126341031,"Quay lại núi tìm Hoắc lại rơi vào vòng vây sói"],[8,126341031,126341031,"Hỗn Loạn mới phá ba vương giải vây"],[9,126341031,126341031,"Ôm hai thiếu nữ chắn nổ trọng thương"],[10,126341031,126341031,"Quất Tử khâu vết thương máu Kha giữ trận địa"]]],["Minh Đô Giao Lưu Thiên · Màn thứ tư: Tư hình hoàng thất và Quất Tử từ hành",126341101,126341107,[[1,126341101,126341102,"Phối hợp lấy mảnh vỡ kinh mạch dần thông"],[2,126341101,126341101,"Toàn phiếu nhận nhiệm vụ nắm giữ phòng thủ thành"],[3,126341102,126341104,"Ba ngày ngoài núi bình phục định tình nghĩa"],[4,126341105,126341105,"Về trường nộp tổn thất biết tin Hòa vào Đường"],[5,126341106,126341106,"Giữ cục bị bắt chịu tư hình hoàng thất"],[6,126341106,126341106,"Quất Tử mượn việc cứu Hoắc thúc đẩy Thái tử ra tay"],[7,126341106,126341106,"Kính xông vào phòng hình Hoắc mượn thương thế gây áp lực"],[8,126341106,126341106,"Thái tử giết năm người mượn thế định cục"],[9,126341106,126341106,"Phàm Hoắc phối hợp tranh bồi thường vào Đường"],[10,126341106,126341107,"Phòng bệnh từ biệt Quất Tử thôi học"]]],["Minh Đô Giao Lưu Thiên · Màn thứ năm: Địa tập Minh Đức đoạt Cự Nhân",126341107,126371106,[[1,126341107,126341115,"Sau khi tĩnh dưỡng lần đầu vào Minh Đức Đường"],[2,126341107,126371106,"Dẹp loạn lập uy dần nắm Hỏa Phượng"],[3,126341116,126350515,"Nửa năm sao chép chế thành khí cụ đẩy mới"],[4,126350115,126350115,"Thành niên mẹ truyền mặt dây Đấu Linh sáu bảo vật"],[5,126350515,126350515,"Bản Thể địa tập Minh Đức huyết chiến"],[6,126350515,126350515,"Chui đường hầm gặp sập buộc phải đi sâu"],[7,126350515,126350515,"Phòng bí mật thu đi Cự Nhân kim loại"],[8,126350515,126350515,"Giả Tông chủ đoạt thai đánh nứt Phong Đài"],[9,126350515,126350515,"Tuyết Đế phá phong Hoắc giết địch trốn về"],[10,126350515,126350515,"Tuyết Đế nổ linh bản nguyên nương về Băng Đế"]]],["Minh Đô Giao Lưu Thiên · Màn thứ sáu: Phong Tuyết bản nguyên trăm trận lập uy",126350515,126350521,[[1,126350515,126350515,"Y Lai Khắc Tư phong tồn bản nguyên Tuyết Đế"],[2,126350515,126350518,"Mất Số Một bưng bít theo Thái tử"],[3,126350519,126350519,"Tỉnh dậy giấu bảo chống lục soát kéo dài rời viện"],[4,126350519,126350519,"Mở còng thêm lợi lại bàn tỷ thí"],[5,126350519,126350519,"Giấu bảo rà soát toàn viện chiêu mộ đối thủ"],[6,126350521,126350521,"Ba biểu ngữ khiêu khích địch ý đầy sân"],[7,126350521,126350521,"Hai trận thắng nhanh Kính Hồng Trần mượn thế khích lệ học trò"],[8,126350521,126350521,"Đoạt oán linh thắng Na Na suýt xuyên hầu"],[9,126350521,126350521,"Tinh thần đánh gục trọng giáp ba mươi trận thắng"],[10,126350521,126350521,"Thắng kèo xong vẫn cược đánh hết sức"]]],["Minh Đô Giao Lưu Thiên · Màn thứ bảy: Khổ chiến Kiếm Si vào sâu u minh",126350521,126351205,[[1,126350521,126350521,"Na Na đòi hồn hẹn sau giải trả"],[2,126350522,126350522,"Đóng băng Nham Giáp trảo giả ép phán thắng"],[3,126350522,126350522,"Tứ khí tật quyền chấn vỡ thân khói"],[4,126350522,126350522,"Quyền kiếm tranh phong Quý Tuyệt Trần nhận thua"],[5,126350522,126351121,"Nửa năm thủ quan thức hải lột xác"],[6,126351121,126351205,"Tắm thuốc thông mạch nửa tháng hồi phục cơ thể"],[7,126351205,126351205,"Không tiếng động ép kiếm Quý Tuyệt Trần định mục tiêu suốt đời"],[8,126351205,126351205,"Trả lại mảnh hồn Na Na lại cầu cứu"]]],["Minh Đô Giao Lưu Thiên · Màn thứ tám: Tịnh hồn cứu Na nhập Hải Thần",126351205,126370421,[[1,126351205,126351205,"Khóc kể bị khống chế cầu giải hồn cha mẹ"],[2,126351208,126351208,"Ảnh độn vào đàn giết trước Khô Lâu đen"],[3,126351208,126351208,"Tịnh hóa quần hồn Đại Thánh Linh tự diệt"],[4,126351208,126351208,"Dẫn chín người nhập Đường hủy đàn báo viện"],[5,126351208,126360807,"Giám sát lục soát khắp các nước tà giáo mất tích"],[6,126351208,126361209,"Kín đáo nghiên cứu khí cụ truyền nghìn bản vẽ vào Các"],[7,126351210,126361209,"Học viện trợ Đường Môn dựng trụ sở nhận đơn pháo"],[8,126360422,126370421,"Độc hành Tinh Đấu thuộc đường rừng"],[9,126360429,126360429,"Di chủng hình dê kích hoạt phong ấn"],[10,126360620,126360620,"Ân thần thất lễ nhận lệnh chết thảm"],[11,126360620,126360620,"Hai Cực Hạn vạch ranh giới đánh viện"],[12,126360623,126360623,"Thả người thử cốc kiểm chứng sát cục"]]],["Minh Đô Giao Lưu Thiên · Màn thứ chín: Đông nhi trở về trùng phùng cứu doanh Quất Tử",126360910,126361210,[[1,126360910,126361209,"Thế tử mưu độc lập Thái tử quyết bình loạn"],[2,126361209,126361209,"Chạy trốn gặp Vương Đông chặn kiếm trùng phùng"],[3,126361209,126361209,"Hạo Đông tái hợp Hoàng Kim Lộ phá kiếm"],[4,126361209,126361209,"Nhận phạt vào viện giãi bày tình cảm hứa về nhà"],[5,126361209,126361209,"Cho phép du lịch khuyên trút bỏ gánh nặng ngủ yên"],[6,126361210,126361210,"Tặng song dực gửi cự bảo gây hiểu lầm"],[7,126361210,126361210,"Đuổi bay giả rơi hòa giải nghe tiếng pháo rung"],[8,126361210,126361210,"Dò xa nhận người quen xông vào vòng vây cứu Quất Tử"],[9,126361210,126361210,"Xung trận Tâm Linh Phong Bạo diệt tám mươi"],[10,126361210,126361210,"Tam dung hợp giết Triệu Dương Hoắc Vũ Hạo hộ Vương Đông bị thương"]]],["Minh Đô Giao Lưu Thiên · Màn thứ mười: Lành thương mang Đông xông Hạo Thiên",126361210,126361216,[[1,126361210,126361211,"Vương Quất trị lưng Hoắc tỉnh ngộ khinh địch"],[2,126361211,126361211,"Cơm ngũ vị báo ân khéo từ chối quân phương"],[3,126361211,126361211,"Quất Tử giữ thù từ chối theo tình yêu đi xa"],[4,126361212,126361212,"Kha Kha tiễn biệt để lại đường lui Đường Môn"],[5,126361212,126361214,"Trượt đi một ngày dừng lại chế tạo lại cánh"],[6,126361216,126361216,"Biển mây gợi ngộ chuyển hóa hình thái tinh thần"],[7,126361216,126361216,"Dò xét mất linh vào bảo chịu thử uy"],[8,126361216,126361216,"Nhận ra hiến tế gia trưởng đổi nhìn hộ quan"],[9,126361216,126361216,"Giường ngọc giải phong lên bốn mươi bảy gặp biến"],[10,126361216,126361216,"Tuyệt cảnh cùng tin Thiên Mộng hiến bản nguyên"]]],["Minh Đô Giao Lưu Thiên · Màn thứ mười một: Đốt thức lưu hồn Tuyết Anh sinh",126361216,126361219,[[1,126361216,126361216,"Sơ tán tông nhân hai tông chủ phá băng cứu khách"],[2,126361216,126361216,"Thần hỏa dẫn đan tái tạo phôi tuyết"],[3,126361216,126361216,"Y Lai Khắc Tư đốt thức cứu đồ đệ để lại hoàn xám"],[4,126361217,126361217,"Trọng thương tỉnh lại thức hải trống hai ấn"],[5,126361217,126361217,"Y Lai Khắc Tư lưu ảnh giải thích Hồn linh Hoắc lại khóc"],[6,126361218,126361218,"Ở riêng định chí cùng Vương ước giữ bí mật"],[7,126361219,126361219,"Nửa ngày kể tình bạn hai thúc công nhận"],[8,126361219,126361219,"Ngưu Thiên sửa biển hẹn cùng nghiên cứu Hồn linh"],[9,126361219,126361219,"Tuyết Anh phá vỏ đền đáp nhận cha"],[10,126361219,126361219,"Bốn hoàn cam gửi Võ Hồn băng tấn Vương"]]],["Minh Đô Giao Lưu Thiên · Màn thứ mười hai: Tuyết vực thử Thái chế khí trăm ngày",126361219,126370421,[[1,126361219,126361220,"Một đêm lột xác Ngưu Thiên chỉ điểm tiến hóa"],[2,126361220,126361220,"Thái Tản tay không đỡ hết liên chiêu của Hoắc Vũ Hạo"],[3,126361220,126361220,"Tuyết Vũ Băng Vực Đế Chưởng ép Thái Tản mở hồn"],[4,126361220,126361221,"Trên đỉnh tĩnh tu mài giũa Tuyết Tam Tuyệt"],[5,126361222,126361222,"Vương Đông về nhận nhầm con gái ruột Hoắc Vũ Hạo thổ lộ bí mật"],[6,126361222,126361222,"Ngưu Thiên trao túi xanh để lại khảo nghiệm của cha"],[7,126361222,126361223,"Đi về nam biệt Vương Đông về Nhật Nguyệt kết thúc"],[8,126361223,126370421,"Trăm hai mươi ngày chế khí chuẩn bị chiêu mộ Hiên Tử Văn"],[9,126361224,126361224,"Báo cho đồng môn thân phận nữ chuẩn bị hội duyên"],[10,126370124,126370124,"Bạch Hổ vào chín hoàn ẩn cảnh giới mạnh"]]],["Minh Đô Giao Lưu Thiên · Màn thứ mười ba: Kỳ tác đổi vảy từ biệt Minh Đức",126370323,126370423,[[1,126370323,126370323,"Mượn giải đấu sắp xếp lại đường lậu kim loại"],[2,126370420,126370420,"Người kim loại điều khiển kép bay thử lần đầu ghi hình"],[3,126370421,126370421,"Hai tác phẩm làm lay động Hiên Tử Văn khéo từ chối đổi bình kín"],[4,126370421,126370421,"Rời đường để lại bình kín báo ân cũ"],[5,126370422,126370422,"Song chiến trước lúc từ biệt phá kiếm lưu nghi vấn thắng"],[6,126370422,126370422,"Tặng nỏ dụ tháo tự hủy đòi cấp chín"],[7,126370422,126370423,"Chọc giận nâng giá đổi nửa đơn ba mươi vảy"],[8,126370422,126370422,"Lấy bóng thành hình nhận nhầm thân tỷ"],[9,126370422,126370422,"Mượn ký ức nhân thế hóa hình ra khỏi rừng"]]],["Hải Thần Duyên Thiên · Màn thứ nhất: Long Hoàng chặn đường kinh ngạc thấy bóng Thu",126370423,126370425,[[1,126370423,126370423,"Đổi lại đồng học chia đội phòng bị chặn đường về"],[2,126370423,126370423,"Hạt Hổ chặn đường Long Hoàng ba kích ép Ngôn Thiếu Triết"],[3,126370423,126370423,"Mượn mặt trời tịnh hồn giúp Tiên Lâm Nhi phá Hạt Hổ"],[4,126370423,126370423,"Chưởng kiếm ép Long Tiêu Dao vượt ước Huyền Lão đón về"],[5,126370423,126370423,"Trên đường về nghe ân oán trăm năm của Song Long"],[6,126370423,126370423,"Về nhà kinh ngạc thấy Thu Nhi đuổi theo bóng mất dấu"],[7,126370423,126370424,"Trùng phùng bàn kinh doanh suốt đêm chỉnh đúc đường"],[8,126370424,126370424,"Đêm độc thân từ chối cược của Đới Hoa Bân nhìn Bối Bối say rượu"],[9,126370424,126370425,"Khóc dưới Hoàng Kim Thụ chiều học quy tắc"]]],["Hải Thần Duyên Thiên · Màn thứ hai: Dưới đèn tháo nón kể chuyện thiếu niên",126370424,126370623,[[1,126370424,126370623,"Tạm hoãn điều tra tà giáo Huyền Lão gấp rút tu luyện"],[2,126370425,126370425,"Đèn hồ khai duyên Từ Tam Thạch đổi vị trí sen đầu tiên"],[3,126370425,126370425,"Từ Tam Thạch lật nón Giang Nam Nam, Dạ Liễu vượt giới rơi xuống nước"],[4,126370425,126370425,"Đánh lừa bằng điện quang giật nón Kim Ô"],[5,126370425,126370425,"Tuyết Nữ xin năm nón lần đầu lộ diện Hồn linh"],[6,126370425,126370425,"Phô trương cự pháo dùng cột khí lấy ba nón"],[7,126370425,126370425,"Giữ đèn chọn duyên đồng môn bảo đảm qua ải"],[8,126370425,126370425,"Một phút tự thuật Hòa Thái Đầu tỏ bày chân tâm"],[9,126370425,126370425,"Hoàn cam trải đài tuyết lại lộ diện bạn đồng hành"]]],["Hải Thần Duyên Thiên · Màn thứ ba: Duyên định Đông Nhi nghê thường trở về",126370425,126370425,[[1,126370425,126370425,"Từ Tam Thạch khóc lui xuống nước Giang Nam Nam gọi về ôm chặt"],[2,126370425,126370425,"Hoa sen nhường nhau trên đỉnh định tình"],[3,126370425,126370425,"Ba nữ chọn Hoắc Vũ Hạo băng mỏng chờ đáp"],[4,126370425,126370425,"Sở Khuynh Thiên rơi nước dỗ Ngũ Mính xin phá lệ"],[5,126370425,126370425,"Vương Ngôn vượt đám đông nắm tay Hàn Nhược Nhược rời đi"],[6,126370425,126370425,"Bên bờ lập giới hạn nắm tay xem duyên"],[7,126370425,126370425,"Nắm tay nhận Đông Nhi đón chiến năm người"],[8,126370425,126370425,"Hư Nhược chia trận Băng Vực định năm người"],[9,126370425,126370425,"Nghê Thường giải đông Đông Nhi lộ chân dung"]]],["Hải Thần Duyên Thiên · Màn thứ tư: Hồn khế nhập Các chuẩn bị săn hoàn",126370425,126370428,[[1,126370425,126370426,"Bóng Thu thành ẩn số nhận tình trao túi gấm"],[2,126370426,126370426,"Hội nghị Các kể chuyện lạ lai lịch Tuyết Linh"],[3,126370426,126370426,"Lập nghiên cứu Hồng Mật tạm hoãn đàm phán thú"],[4,126370426,126370426,"Tặng khế ước nhận kế vị cách đời"],[5,126370426,126370426,"Trên đường tìm Thu Nhi bị quở trách trùng phùng Chu Y"],[6,126370426,126370426,"Hai gương mặt đối diện tra ra Hoàng Kim Long"],[7,126370426,126370427,"Khế ước nhập kho đêm về lại cùng tu luyện"],[8,126370426,126370428,"Ba ngày mài gấu giam giữ hồn phách"]]],["Đường Môn Tráng Đại Thiên · Màn thứ nhất: Thất Quái tái tụ mài giũa chiến trận",126370427,126370429,[[1,126370427,126370427,"Chờ duyệt săn hoàn Thất Quái hẹn đàn anh đàn chị"],[2,126370427,126370427,"Vương Ngôn kể lại chuyện Thất Quái giữ vinh quang"],[3,126370427,126370427,"Đổi trận phá Kim Ô Từ Tam Thạch bị trói"],[4,126370427,126370427,"Vây Sở Khuynh Thiên xong Hoảng Kim Chân Thân định bại"],[5,126370427,126370427,"Vương Ngôn nhận xét giữ bài Thất Quái tiếp tục rèn giũa"],[6,126370427,126370429,"Tăng hộ vệ được duyệt tám người tới Tinh Đấu"],[7,126370428,126370428,"Hiên Tử Văn tặng riêng bệ pháo tự hành"],[8,126370429,126370429,"Nướng cá tụ đội Cộng hưởng đổi chủ khống"],[9,126370429,126370429,"Song trận vây vượn Điệp Vẫn chừa đòn cuối"],[10,126370429,126370429,"Đội trưởng trách cả hai điều phối Mặc Hiên thành Đế"]]],["Đường Môn Tráng Đại Thiên · Màn thứ hai: Song Vương lấy hoàn gặp săn gấu",126370429,126370430,[[1,126370429,126370429,"Chọn trại trong rừng sâu luân phiên canh đêm tới Song Vương"],[2,126370429,126370429,"Tranh cãi vì bánh nóng chạm vào vết thương cũ"],[3,126370429,126370429,"Đêm kể ân tình mẹ giấu bánh trong ngực"],[4,126370429,126370429,"Nguyệt Hoa Kim Thăng phá vòng vây bầy khỉ đầu chó"],[5,126370429,126370429,"Nhường hoàn vua hẹn dẫn đường bày xác đông"],[6,126370429,126370429,"Xác đông nổ sư tử mất hoàn hộ trại"],[7,126370430,126370430,"Sáng thành sáu hoàn chuyện chiếc bánh sưởi ấm Đông Nhi"],[8,126370430,126370430,"Thương vàng diệt Mặc Báo lộ Thần khí"],[9,126370430,126370430,"Giả tông môn giấu thực lực đi theo ba lão già"],[10,126370430,126370430,"Dò thấy gấu đẻ nhận ra bẫy cướp con"]]],["Đường Môn Tráng Đại Thiên · Màn thứ ba: Thương đứt tam tà vận mệnh dung hợp",126370430,126370501,[[1,126370430,126370430,"Hai phát lôi phá vây lẻn hang cướp con"],[2,126370430,126370430,"Thu Nhi giúp gấu mẹ quay về ba thú bản mệnh vây công"],[3,126370430,126370430,"Băng vực cứu Thu Nhi thương đứt hồn gấu mẹ"],[4,126370430,126370430,"Chạy trốn gặp tập kích bất ngờ hồn dung hợp"],[5,126370430,126370430,"Tịnh hồn giáp vàng lui địch bị thương bỏ trốn"],[6,126370430,126370430,"Đặt tên Long Ngâm lần theo dấu tìm đội"],[7,126370430,126370430,"Quả tím bị hủy vẫn chia bánh nóng"],[8,126370430,126370430,"Lang Viên hợp kích Long Khải hộ sinh"],[9,126370430,126370430,"Khâu vết thương mớm máu sinh mệnh cả hai cùng ngất"],[10,126370430,126370430,"Ba tà sư rút lui đội chính lần theo tiếng nổ"],[11,126370430,126370501,"Trùng phùng kiểm tra sự sống Đông Nhi tin tưởng không nghi ngờ"]]],["Đường Môn Tráng Đại Thiên · Màn thứ tư: Cứu thương nuôi nhỏ mỗi người lấy hoàn",126370430,126370504,[[1,126370430,126370502,"Rời trường đuổi theo kiếm khách tá túc Đường Môn"],[2,126370501,126370501,"Kể hiểm cảnh giữ bí mật giục phục hồi gấu con"],[3,126370501,126370501,"Cứu sống gấu con hỏi chuyện ăn uống hai cô gái mở lòng trò chuyện"],[4,126370501,126370501,"Mổ sói được ba cốt định việc chia và quyên tặng"],[5,126370501,126370502,"Dưỡng thương mang con non tiến vào khu lõi lần nữa"],[6,126370502,126370502,"Pháo tự hành bảo vệ con non mở ra đề nghị mới"],[7,126370502,126370502,"Nhận diện Thác Ấn đợi hai thú kiệt sức"],[8,126370502,126370502,"Vây pháo giữ hai thú mỗi người lấy hoàn"],[9,126370502,126370504,"Săn xong về nhà mang con non trở về Các"]]],["Đường Môn Tráng Đại Thiên · Màn thứ năm: Kiếm sư nhập môn song đội thành",126370504,126370506,[[1,126370504,126370505,"Ngủ say hiểu lầm nụ hôn đầu tan thẹn"],[2,126370505,126370505,"Trình diễn hình người được ủng hộ thí điểm"],[3,126370505,126370505,"Cơ hội song đội Thất Quái chọn Đường Môn"],[4,126370505,126370505,"Thăm thầy gặp Kiếm Si Thu Nhi tiếp chiến"],[5,126370505,126370505,"Hai đòn gãy kiếm đón vào Đường Môn"],[6,126370505,126370505,"Hiên sư nhập tông tiếp quản hồn khí"],[7,126370505,126370505,"Mang hai gấu con cùng mừng môn mới"],[8,126370505,126370506,"Thâu đêm bàn khí định đường chuyên tu"],[9,126370506,126370506,"Cầu pháo đài Mặc Hiên thề nhập môn"],[10,126370506,126370506,"Khói công rùa thủ lấy hòa thu màn"]]],["Đường Môn Tráng Đại Thiên · Màn thứ sáu: Kim thương phá trận tình lưu thủ",126370506,126370520,[[1,126370506,126370506,"Kiếm Tịch bức ra Quang Long Lôi Vực"],[2,126370506,126370506,"Bàn phối hợp kiếm định tình cùng tu"],[3,126370506,126370520,"Vay vốn viện xây đổi Hồn Đường thành Hiên Đường"],[4,126370507,126370507,"Định tên song đội công bố quy tắc mới"],[5,126370507,126370507,"Vượt hồ nhận Đông Nhi Thu Nhi lập uy"],[6,126370507,126370507,"Quang Điệp phá triệu hoán liên tiếp lấy bốn thắng"],[7,126370507,126370507,"Pháo đài khóa không Ninh Thiên bại trận"],[8,126370507,126370507,"Kim thương truyền thân phá pháo đài"],[9,126370507,126370507,"Băng vực dụ chưởng đều giữ đường lui"],[10,126370507,126370507,"Giải băng chọc giận hiểu lầm làm đau Đông Nhi"]]],["Đường Môn Tráng Đại Thiên · Màn thứ bảy: Thiên Mộng làm linh mở phong nang",126370507,126370508,[[1,126370507,126370507,"Thức hải trùng phùng Thiên Mộng thành linh"],[2,126370507,126370507,"Ngọc hoàn hóa thuẫn phát hiện phong nang"],[3,126370507,126370508,"Mượn Mộng giải phong đêm tĩnh phục thần"],[4,126370508,126370508,"Kinh nghe ám thương bỏ lời cầu thuốc"],[5,126370508,126370508,"Chặn đường đồng hành bay gấp Thiên Đấu"],[6,126370508,126370508,"Rời Các không tiếng cả đám tìm người mất tích"],[7,126370508,126370508,"Phong ấn sớm vỡ song chủ lo hiểm"],[8,126370508,126370508,"Hai chân dung cốt thực đắc thuấn di"],[9,126370508,126370508,"Đi nhầm không phận nương tay thoát vây"],[10,126370508,126370508,"Rừng thưa cảm hiểm vẫn vì Đông Nhi tiến bước"]]],["Đường Môn Tráng Đại Thiên · Màn thứ tám: Băng hỏa hiểm đồ thử chân tâm",126370508,126370509,[[1,126370508,126370509,"Nhận chướng cải đài đêm bàn băng hỏa"],[2,126370509,126370509,"Song phát không bạo phá mây đáp rừng độc"],[3,126370509,126370509,"Cực hàn đổi lồng mắt dọc định cốc"],[4,126370509,126370509,"Bích Lân phản hỏa ép lùi lên cao"],[5,126370509,126370509,"Quỳ cầu điểm yếu chia ngả định lại kế"],[6,126370509,126370509,"Thu Nhi quay lại Tuyết Nữ hàn hộ phá trận"],[7,126370509,126370509,"Tránh dây leo hạ cốc thấy kỳ cảnh băng hỏa"],[8,126370509,126370509,"Thử hoa biết tiếng U U đón khách"],[9,126370509,126370509,"Đòi sách gặp thử chế Thu Nhi một mình chịu thuốc"],[10,126370509,126370509,"Sương nhập Linh Mâu Thu Nhi uy bức hỏi thật"],[11,126370509,126370509,"Song đồng chất biến hỏi lại đường lui"]]],["Đường Môn Tráng Đại Thiên · Màn thứ chín: Tuyết kiếm đoạt thư huyết trích hồng",126370509,126370517,[[1,126370509,126370509,"Dương tuyền hộ hỏa nữ sơ chiến gặp trắc trở"],[2,126370509,126370509,"Mượn băng gọi đế uy áp lấy sách"],[3,126370509,126370509,"Khu cán nạp băng giảm nguy cơ muốn nổ"],[4,126370509,126370509,"Trả bảo qua ải bí lục nhận tiên tổ"],[5,126370509,126370511,"Nhận thuốc bổ điển lưu năm lần thiện duyên"],[6,126370509,126370517,"Mười ngày tìm khắp đợi được tin về"],[7,126370511,126370511,"Huyết băng khó tan uống lửa hái hồng"],[8,126370511,126370513,"Thu cầu cỏ cứu đưa người thương về viện"],[9,126370513,126370513,"Trước cổng bao che đối đầu chờ giải thích"]]],["Đường Môn Tráng Đại Thiên · Màn thứ mười: Hai nữ hộ ái chịu thương hôn mê",126370513,126370619,[[1,126370513,126370513,"Thu kể cầu thảo chúng nhân biết chân tướng"],[2,126370513,126370513,"Tâm huyết nối mệnh Đông Nhi đón người yêu"],[3,126370513,126370513,"Quần y biện loạn tĩnh dưỡng bảo sinh"],[4,126370513,126370527,"Nửa tháng thủ hộ đánh thức người thương"],[5,126370513,126370619,"Thực chiến mài giũa ép mạnh đội học viện"],[6,126370523,126370523,"Sáu vòng thử ra chân thân Sâm Nhiêm"],[7,126370528,126370528,"Tỉnh táo dò nội loạn Đông Nhi truy túi gấm"]]],["Đường Môn Tráng Đại Thiên · Màn thứ mười một: Dẫn hàn phục hồn ngồi xe lăn xuất chinh",126370528,126370917,[[1,126370528,126370530,"Tinh thần hiện hình được viện trợ cũng chịu phạt"],[2,126370530,126370608,"Vẽ thể mười ngày định liệu pháp phân bước"],[3,126370608,126370609,"Thông chi dưới trước rồi sửa mạch tay"],[4,126370610,126370610,"Mở ngực trừ hỏa phong ba chi phục hồn"],[5,126370610,126370619,"Thông mạch dưỡng thân ghế hoàng kim thay bước"],[6,126370616,126370616,"Cầu quán thuốc đẩy ngưỡng bảy mươi"],[7,126370617,126370707,"Học viện góp cổ phần thổ sư xây công xưởng"],[8,126370618,126370917,"Thương hội cấp vốn thúc đẩy vật liệu tăng giá"],[9,126370619,126370619,"Trước chiến giữ nhà kiếm si xin đồng hành"],[10,126370619,126370619,"Đẫm máu trấn áp phản đối chuẩn cho tà dự thi"],[11,126370619,126370619,"Nén dung ổn thế luyện thành hoán trận"]]],["Minh Đô Đại Sái Thiên · Màn thứ nhất: Xe lăn tới Minh lần đầu gặp Nhã",126370620,126370620,[[1,126370620,126370620,"Xe lăn ra thành hiện ý phục đồng môn"],[2,126370620,126370620,"Trong vườn bàn quân đợi ngôi lo đại hội"],[3,126370620,126370620,"Ngoài thành nghỉ nấu kết thiện Thiên Giáp"],[4,126370620,126370620,"Một kiếm nát giáp nhưng không giết người"],[5,126370620,126370620,"Tới Minh dò quán công chúa Cửu Cửu tặng lệnh"],[6,126370620,126370620,"Kiểm tra thể chất trùng phùng Đường Nhã thương Bối Bối"],[7,126370620,126370620,"Kiểm tra tuổi vào phòng thấp trong bệnh giao quyền"],[8,126370620,126370620,"Cầm lệnh báo nguy chấn động công chúa"],[9,126370620,126370620,"Hộ vệ thử áp Hứa đuổi khách xin lỗi"],[10,126370620,126370620,"Nỗ pháo vén kín dụ tới đơn hàng"]]],["Minh Đô Đại Sái Thiên · Màn thứ hai: Thu mua song ước Nhiếp chính khai sái",126370620,126370624,[[1,126370620,126370622,"Chuyên trình về nước thử pháo hồi âm"],[2,126370620,126370621,"Đêm nghĩ hoãn chiến sáng hôm sau báo cáo bàn bạc"],[3,126370621,126370621,"Đội trưởng thăm bệnh Bối giấu Đường Nhã"],[4,126370621,126370621,"Bối kể ước xưa đồng dưỡng khó giải"],[5,126370621,126370621,"Đổi diện mạo giấu chiêu chuẩn bị trận đầu vòng loại"],[6,126370621,126370621,"Tầng thượng bàn thất tình khuyên giữ tự tôn"],[7,126370622,126370622,"Quy định mới tranh cãi khách hai nước đụng cửa"],[8,126370622,126370622,"Hai nước cùng ký thu mua Đường Môn"],[9,126370623,126370624,"Bốc thăm vào sân Nhiếp chính khai mạc"],[10,126370624,126370624,"Độc khống sáu thắng thử ra lồng bảo hộ"]]],["Minh Đô Đại Sái Thiên · Màn thứ ba: Tuyết linh liên thắng thu Thu Thu",126370624,126370625,[[1,126370624,126370624,"Tin đêm cường viện Bản Thể lẻn vào đô"],[2,126370624,126370624,"Mộng quấn người quen Đông giận bảo vệ Hoắc"],[3,126370624,126370624,"Hoàng thất tra Hoắc Đường chủ đòi giết"],[4,126370625,126370625,"Tuyết Nữ liên tiếp đóng băng ba người Địa Long"],[5,126370625,126370625,"Diệt Vong bị chế cược nhập Đường Môn"],[6,126370625,126370625,"Ngầm xung kích lấy trọn mười hai"],[7,126370625,126370625,"Mẹ định thời hạn Thu Thu nhập môn"],[8,126370625,126370625,"Nuốt hồn giết đầu ép lui Thiên Đô"],[9,126370625,126370625,"Ngờ nghe Tiểu Đào tinh thần khẽ gọi"],[10,126370625,126370625,"Tiệc trưa chào đón lại tranh chỗ ở"]]],["Minh Đô Đại Sái Thiên · Màn thứ tư: Thất thuẫn nghịch thời đổi tổ thăng cấp",126370625,126370721,[[1,126370625,126370625,"Xông phòng bắt gặp người yêu tỏ tình"],[2,126370627,126370628,"Vòng đầu khép lại thăng cấp ngồi lều mát"],[3,126370628,126370628,"Đới phá Thiên Giáp hai thắng đổi người"],[4,126370628,126370628,"Luân phiên luyện binh cá nhân bốn điểm"],[5,126370628,126370628,"Bảy thuẫn hợp nhất ép ra nguy cơ"],[6,126370628,126370628,"Nghịch thời tăng phúc hợp phá bảy thuẫn"],[7,126370628,126370628,"Luân phiên luyện binh kiêm lo mua kim loại"],[8,126370628,126370721,"Ba lần phái đi mất tích Tinh Vân đứt tin"],[9,126370629,126370629,"Từ phá tóc rắn hai thắng rời sân"],[10,126370629,126370629,"Bốn người đồng đội thắng giữ sức thăng cấp"]]],["Minh Đô Đại Sái Thiên · Màn thứ năm: Ngầm lập uy gặp túc địch",126370629,126370704,[[1,126370629,126370629,"Nguồn hàng bị chiếm chuyển báo giải ngầm"],[2,126370629,126370629,"Cắt bàn chế khí hai người qua vòng loại"],[3,126370629,126370629,"Giết quản sự lập uy thế tà sư"],[4,126370629,126370629,"Tịnh hồn thân phận giả thu phục Thần An"],[5,126370629,126370629,"Về khách sạn phân tích minh dự cảm cục diện ngầm"],[6,126370629,126370629,"Quất vén thân nữ nhi bình nghi ngờ của nhiếp chính"],[7,126370630,126370701,"Tránh liều mạng cứng lấy điểm phụ thăng cấp"],[8,126370702,126370702,"Bình sữa niêm phong tinh xảo lấy lợi cố định nội tuyến"],[9,126370702,126370703,"Cùng tổ gặp lại định chiến túc địch"],[10,126370704,126370704,"Túc địch bày trận lòng lạnh chờ chiến"]]],["Minh Đô Đại Sái Thiên · Màn thứ sáu: Băng tuyết phá đội cũ Nhật Nguyệt",126370704,126370705,[[1,126370704,126370704,"Quang Thần phản pháo ám mang đoạt mạng"],[2,126370704,126370704,"Trăm mét lao nhanh tháo dỡ trọng pháo đài"],[3,126370704,126370704,"Đánh lén sau phán quyết trăm mét phản sát"],[4,126370704,126370704,"Lệnh lạnh đổi tướng lưới bạc chặn xung phong"],[5,126370704,126370704,"Châm tê xuyên tim chấm dứt tiếp chiến"],[6,126370704,126370704,"Nhật Nguyệt rút đoàn Đường Môn dương danh"],[7,126370704,126370704,"Trị thương dốc lòng tìm lại chính mình"],[8,126370705,126370705,"Đấu đêm hộ chủ từ chối khinh khi"],[9,126370705,126370705,"Khoái đao giành trước thua cược ba mươi vạn"],[10,126370705,126370705,"Lấy lại Sinh Linh phán quyết bàn gỗ"]]],["Minh Đô Đại Sái Thiên · Màn thứ bảy: Đổi trận phong rồng lại giành chiến thắng",126370706,126370706,[[1,126370706,126370706,"Kiếm ý hộ đội nhìn thấu cựu sinh"],[2,126370706,126370706,"Lục Mang dụ bước Hạo Thiên chặt gai"],[3,126370706,126370706,"Nuốt máu phản phệ dơi tự vong"],[4,126370706,126370706,"Tỷ tỷ phạm quy báo thù bị xử thua"],[5,126370706,126370706,"Vung đỉnh hao giáp chấn bại trường đao"],[6,126370706,126370706,"Ba giây phong trăn liên đỉnh thương địch"],[7,126370706,126370706,"Chế đạo chia trận trước lui thích khách"],[8,126370706,126370706,"Đổi vị trí kẹp giết dơi phân thân thoát"],[9,126370706,126370706,"Nữ Thần tuyết vực phong tỏa hai cốt lõi"],[10,126370706,126370706,"Ước hẹn giải băng Kiếm Si nhận chiến"]]],["Minh Đô Đại Sái Thiên · Màn thứ tám: Hắc sái kim loại thêm bạn mới",126370706,126370714,[[1,126370706,126370706,"Báo tin thắng giảm áp lực Bối giấu thực tình"],[2,126370706,126370706,"Công chúa kinh ngạc nghe mật báo tiếp tục điều tra"],[3,126370707,126370707,"Hắc sái đối kháng cược nặng vào trận"],[4,126370707,126370707,"Thổ pháp tinh công hẹn nhau thử pháo"],[5,126370707,126370707,"Lệch hướng tự nổ xe lăn giành thắng"],[6,126370707,126370707,"Tiệc rượu bàn kỹ thuật giữ lại thành phẩm"],[7,126370707,126370707,"Rượu giúp hóa băng bàn thành thu dụng"],[8,126370708,126370714,"Liên thắng dưỡng sức lặng chờ học viện"],[9,126370709,126370709,"Biên soái được pháo coi trọng thường binh"],[10,126370713,126370713,"Tâm quán quân ngưng tụ đội mới"]]],["Minh Đô Đại Sái Thiên · Màn thứ chín: Kim Long Thương quyết tình Hồng Trần",126370713,126370714,[[1,126370713,126370713,"Nhiếp chính hứa quán quân Tà tông dọn đường"],[2,126370714,126370714,"Hoàng Kim tập kích chớp nhoáng thương nuốt Khô Lâu Sư"],[3,126370714,126370714,"Tích thương ép lui Mộng mượn trọng tài"],[4,126370714,126370714,"Thị Huyết uy hiếp lui chồng lồng du đấu"],[5,126370714,126370714,"Cửu Diệu chặn rồng Thời Tỏa phá khống"],[6,126370714,126370714,"Rồng thương Băng Thiềm tia suy lão đoạt sinh"],[7,126370714,126370714,"Băng Khải Long Ngâm ngầm giúp phá Quyến Luyến"],[8,126370714,126370714,"Vén thân nữ nhi giữ phán quyết học viện thăng cấp"],[9,126370714,126370714,"Thú nhận dung hợp hộ thương lại đi thi"],[10,126370714,126370714,"Tinh nguyên lộ lợi cược nặng tranh top ba"]]],["Minh Đô Đại Sái Thiên · Màn thứ mười: Thần Lộ truyền pháp hoàn xám tỉnh",126370714,126400717,[[1,126370714,126370714,"Giả yếu đánh cược Hắc Ám Thanh Long"],[2,126370714,126370715,"Độc chế khiên kép hoàn thành sát giờ"],[3,126370714,126370714,"Tà giáo xem khiên muốn thu thiên tài"],[4,126370714,126370714,"Mất dấu dò đáy Thần An giấu mối"],[5,126370714,126400717,"Tiếu dưỡng thương lâu ngày hồi phục nguyên khí"],[6,126370715,126370715,"Bắt cầu phản pháo Lôi Đình vào top 3"],[7,126370715,126370715,"Hoàn xám giải phong Điêu Linh phá lồng"],[8,126370715,126370715,"Vật cược trao tay chọn ngõ thoát thân"],[9,126370715,126370715,"Tin tưởng tặng đao Đông cản nằm vùng"],[10,126370715,126370715,"Di ảnh truyền pháp rõ bản chất hoàn xám"]]],["Minh Đô Đại Sái Thiên · Màn thứ mười một: Bối trở về thử giới chia hai giải",126370715,126370719,[[1,126370715,126370715,"Bối khỏe lại dùng bữa cùng nhường đầu bảng"],[2,126370715,126370715,"Thử đi bán vị diện định lại ràng buộc"],[3,126370716,126370716,"Loạn Phi Phong tranh mạnh kịp thời dừng đấu"],[4,126370716,126370716,"Trách phạm quân lệnh hộ tay làm hòa"],[5,126370718,126370718,"Chia nhánh tránh đồng môn bốc Tuyết Ma"],[6,126370718,126370719,"Đề phòng phục binh Bản Thể chuẩn bị hai giải"],[7,126370719,126370719,"Tích lũy hóa băng tay trái cử động lại"],[8,126370719,126370719,"Băng Đế tỉnh lại giải rõ hoàn cuối"],[9,126370719,126370719,"Tranh đồ hứa đao phạt đệ tử phù phiếm"],[10,126370719,126370719,"Muốn tẩy não thiên tài đổi thành canh thu phục"]]],["Minh Đô Đại Sái Thiên · Màn thứ mười hai: Kiêu Dương mượn nhật lôi đài thắng",126370720,126370720,[[1,126370720,126370720,"Trước trận tỷ muội mở lòng chúc thắng"],[2,126370720,126370720,"Ngự y ổn định thương thế Đường chủ bị lôi kéo"],[3,126370720,126370720,"Giẫm lồng ép bay dịch chuyển khóa họng"],[4,126370720,126370720,"Thái Dương rọi sân cường địch tích thế"],[5,126370720,126370720,"Mượn nhật tinh thuần bốn thắng vượt vòng"],[6,126370720,126370720,"Luận khí lập nguyện hộ quốc dừng chiến"],[7,126370720,126370720,"Xem kiếm phá rồng lôi đình lật cục"],[8,126370720,126370720,"Rà soát Bản Thể định người xuất phát đầu"]]],["Minh Đô Đại Sái Thiên · Màn thứ mười ba: Song sinh long hợp đánh bại Tuyết Ma",126370720,126370720,[[1,126370720,126370720,"Tinh La bỏ giải công chúa cảnh báo"],[2,126370720,126370720,"Cường công dụ giận phục khắc đổi chưởng"],[3,126370720,126370720,"Huyễn ảnh dụ chân phản thuẫn gãy xương"],[4,126370720,126370720,"Nữ thần ngưng thiếp làm địch bị thương nhận thua"],[5,126370720,126370720,"Thủy vực triệt thế đổi trọng tài nhận thua"],[6,126370720,126370720,"Ngầm bảo thiên vị thúc đẩy hai bên cùng thương"],[7,126370720,126370720,"Từ chối sửa thương lượng lập tức đoàn chiến"],[8,126370720,126370720,"Cơ pháo cướp tiên cơ Bản Thể phản khống"],[9,126370720,126370720,"Trói rồng liên dung giữ mạng đoạt thắng"],[10,126370720,126370720,"Sau thắng giải oán trân trọng hẹn đấu"],[11,126370720,126370720,"Nhìn rõ chênh lệch vẫn muốn thu hết"],[12,126370720,126370720,"Từ chối lời mời đi cùng mập mờ"]]],["Minh Đô Đại Sái Thiên · Màn thứ mười bốn: Kho mưu phong thành tranh xuất tuyến",126370720,126370722,[[1,126370720,126370720,"Đêm gặp Thần An đặt cọc mua vật liệu"],[2,126370720,126370720,"Phân thần truy tung tìm thấy kho thật"],[3,126370720,126370720,"Thân chinh tuần tra Tây Sơn chưa thấy phục binh lớn"],[4,126370721,126370721,"Ngả bài chuyện phong thành dẫn kiến học viện"],[5,126370721,126370721,"Đường nghi vấn Tây Sơn học viện hộ tống rút lui"],[6,126370721,126370721,"Từ chối ám sát giữ mạng mỗi bên tự trù tính"],[7,126370722,126370722,"Song long lập ước một trận tranh suất"],[8,126370722,126370722,"Hoàng kim áp lôi gối hạ định thắng"]]],["Minh Đô Đại Sái Thiên · Màn thứ mười lăm: Gọi Nhã bỏ thắng cả đoàn phá tà",126370722,126370722,[[1,126370722,126370722,"Khích lệ mọi người giữ cửa Bối đón tà trước"],[2,126370722,126370722,"Ngưng lôi khóa lưỡi bốn chưởng phá tà"],[3,126370722,126370722,"Phá roi chấn hải Thánh Long diệt cốt"],[4,126370722,126370722,"Trùng phùng lưới tình gợi ký ức cũ"],[5,126370722,126370722,"Ôm thương gọi Nhã nhận thua cứu mạng"],[6,126370722,126370722,"Nói dối thông đồng ngầm để ổn định sư đệ"],[7,126370722,126370722,"Nhận lấy trận thắng bỏ cuộc ẩn viện binh lên đài"],[8,126370722,126370722,"Đổi phụ trợ phá hư vô trấn cốt chia địch"],[9,126370722,126370722,"Cốt Long Chân Thân liên tiếp phá các phòng tuyến"],[10,126370722,126370722,"Bạch Ngân nhiễu thức Băng Bạo mượn đao giết"],[11,126370722,126370722,"Điệp Long hợp tam Băng Tuyết chung sát"],[12,126370722,126370722,"Đệ tử chết hết Giáo chủ muốn bắt người"]]],["Minh Đô Đại Sái Thiên · Màn thứ mười sáu: Đẩy lui tà hội minh cung biến nổi lên",126370722,126370723,[[1,126370722,126370722,"Vang danh cùng mừng kẻ thù lui sân"],[2,126370722,126370722,"Thầy trò hội bàn đổi ý phối hợp"],[3,126370722,126370722,"Quán nhỏ bình dân tái kết hành động"],[4,126370722,126370722,"Ba mặt thị uy tây phục chờ chọn"],[5,126370722,126370722,"Mượn tà mưu bá đón trước kẻ địch tới"],[6,126370722,126370722,"Huyết Nguyệt hủy các rừng pháo đẩy lui địch"],[7,126370722,126370722,"Khóa chặt ba mặt lại ép đi về tây"],[8,126370722,126370722,"Minh Đức hủy sạch Lão Đế băng hà"],[9,126370722,126370722,"Mượn tai an nội thúc thù giữ tây"],[10,126370723,126370723,"Thăm Bối biết thương lại dặn giữ mạng"]]],["Minh Đô Đại Sái Thiên · Màn thứ mười bảy: Phân thần dự thi ngầm lẻn vào kho",126370723,126370723,[[1,126370723,126370723,"Nhận ra thư cảnh báo của Quất định đường rút lui phía tây"],[2,126370723,126370723,"Tới Tịch Thủy nghe quy củ thấy đạn nặng"],[3,126370723,126370723,"Hóa trứng phân thần song tuyến lên đường"],[4,126370723,126370723,"Tam minh tranh thưởng giận lệnh giết địch"],[5,126370723,126370723,"Vàng hiếm giữ nhân tài Đại Lâu đi theo"],[6,126370723,126370723,"Nhật Nguyệt Thần Châm bay lên trời lộ thưởng"],[7,126370723,126370723,"Phân thần chế vỏ nhẫn nhịn chờ về"],[8,126370723,126370723,"Trả nốt nghiệm hàng giữ vững đường buôn"],[9,126370723,126370723,"Song chín mươi tám chiến Long Hoàng rút lui"],[10,126370723,126370723,"Chờ viện rời kho đâm Lý lấy chìa khóa"]]],["Minh Đô Đại Sái Thiên · Màn thứ mười tám: Lấy vàng trộm kho sát giờ thành giáp",126370723,126370723,[[1,126370723,126370723,"Theo mã lén xuống phá thủ vào kho"],[2,126370723,126370723,"Mẫu kim ăn mòn cửa Điệp Long phá thủ"],[3,126370723,126370723,"Chọn kim dòm quân thu dọn truyền cảnh báo"],[4,126370723,126370723,"Thấy tin phân dòng trước ra ngoại ô tây"],[5,126370723,126370723,"Mất trung quản sự thang máy nhốt về"],[6,126370723,126370723,"Hộ Bối ra thành rừng ẩn tiếp giải"],[7,126370723,126370723,"Quy Hồn khắc trận sát giờ thành giáp"],[8,126370723,126370723,"Kiểm lâm hoàn thần vào giáp lại đi"],[9,126370723,126370723,"Ngưng băng ăn mòn quang khéo khoan kim khó"],[10,126370723,126370723,"Kỹ xảo tấn cấp tránh khỏi đồng môn"]]],["Minh Đô Đại Sái Thiên · Màn thứ mười chín: Tai nổ đoạt quán ra Tây Sơn",126370723,126370723,[[1,126370723,126370723,"Cưỡng phá kho sâu đụng trúng đếm ngược"],[2,126370723,126370723,"Tráo vàng đội đao pháo gần đoạt mạng"],[3,126370723,126370723,"Linh giáp giả vụng quyền chấn Nhược Nhược"],[4,126370723,126370723,"Thánh Kiếm diệt tà kinh động Ngũ Lão"],[5,126370723,126370723,"Quang Minh Vong Linh giấu thiên sứ"],[6,126370723,126370723,"Nhận thưởng bị vây Tà Phượng chiêu con"],[7,126370723,126370723,"Kho nổ liên tai Huyền cướp hai đồ đệ"],[8,126370723,126370723,"Độn đất trốn đông tránh khỏi binh phong"],[9,126370723,126370723,"Tây Sơn vấn trách đồng môn cùng gánh"],[10,126370723,126370723,"Ép tình giết lữ huyết tế hồ"]]],["Càn Khôn Vấn Tình Thiên · Màn thứ nhất: Hồ khóa vấn tình mổ xẻ niệm cũ",126370723,126370724,[[1,126370723,126370723,"Đường cũ tái hiện ôm đoàn chờ sáng"],[2,126370723,126370724,"Ba lực cùng tu tử kim phục nguyên"],[3,126370723,126370723,"Nội ứng dẫn dấu hai án ám sát soái"],[4,126370723,126370723,"Mượn thảm họa Minh Đô thành Tử Thần"],[5,126370724,126370724,"Sương khóa trời đất đánh dấu rừng tìm đường"],[6,126370724,126370724,"Vong Linh nói rõ sư trưởng giải nghi"],[7,126370724,126370724,"Triều vàng kéo mọi người phân Vấn Tình"],[8,126370724,126370724,"Vu Ninh xả mạng đều kể chân tâm"],[9,126370724,126370724,"Bối nguyện xả thân cầu Nhã về thường"],[10,126370724,126370724,"Lạc Huyên mổ lòng Bối nghe tình cũ"]]],["Càn Khôn Vấn Tình Thiên · Màn thứ hai: Sinh tử vấn ái cùng vượt ải",126370724,126370724,[[1,126370724,126370724,"Đới Chu đau hỏi phân rõ bên nhau"],[2,126370724,126370724,"Ba lòng nối hỏi đều rõ người yêu"],[3,126370724,126370724,"Tiêu Hòa sinh tử hỏi ra gánh nặng"],[4,126370724,126370724,"Giang nhớ mẹ hiền Từ chịu ba roi"],[5,126370724,126370724,"Từ lại chịu phạt hai bạn rơi hiểm"],[6,126370724,126370724,"Áp sát liên khống phá Vu Ninh"],[7,126370724,126370724,"Đới nguyện nhường ải Chu cầu đồng hành"],[8,126370724,126370724,"Giáp quyền huyễn vực chiến Thu nhường ải"]]],["Càn Khôn Vấn Tình Thiên · Màn thứ ba: Bỏ ải cứu cha lại cứu huynh",126370724,126370724,[[1,126370724,126370724,"Bối Từ kẹt thành đốt mệnh cứu nhau"],[2,126370724,126370724,"Đới Chu hóa vệ cùng gánh cứu cha"],[3,126370724,126370724,"Tạm nén oán cũ cùng đón nguy quân"],[4,126370724,126370724,"Giả hoàn chấn soái dò thật chặn đường"],[5,126370724,126370724,"Lở núi hộ binh Thần Châm lui thích khách"],[6,126370724,126370724,"Bỏ ải đổi về sinh cơ trăm binh"],[7,126370724,126370724,"Lưu châm nhớ cha lại nhận lệnh cứu"],[8,126370724,126370724,"Thả Diệp cùng viện dò mắt tìm huynh"],[9,126370724,126370724,"Hồn kích dừng mệnh băng bạo cắt truy"],[10,126370724,126370724,"Ngoài thành biệt Diệp về cốc trị thương"]]],["Càn Khôn Vấn Tình Thiên · Màn thứ tư: Chân tâm đều rõ rèn luyện sinh tử",126370724,126370724,[[1,126370724,126370724,"Sinh tử đúc lại ép chiến vô danh"],[2,126370724,126370724,"Đuổi rết hộ Chu gấp cắt đường độc"],[3,126370724,126370724,"Về lại nhà cũ bỏ lễ hộ Giang"],[4,126370724,126370724,"Tình cũ soi rọi Giang Từ mở lòng"],[5,126370724,126370724,"Thảo nguyên hỏi yêu buông bỏ niệm cũ"],[6,126370724,126370724,"Áp lực đỉnh núi dụ nhảy vực sâu"],[7,126370724,126370724,"Hư ảnh thấy Nhã nhận chỉ dẫn thuốc"],[8,126370724,126370724,"Huyễn địch ép thù Tiêu hứa cùng gánh"],[9,126370724,126370724,"Đỉnh băng tranh phong thấy Hoắc dừng chiến"],[10,126370724,126370724,"Giọng cha sau màn kiên trì mài giũa"],[11,126370724,126370724,"Khổ chiến chấm dứt trở lại thân đông"]]],["Càn Khôn Vấn Tình Thiên · Màn thứ năm: Xả thân cứu Đông mộng tạm chìm",126370724,126380330,[[1,126370724,126370724,"Đông xả mệnh trước Thu ôm về đường"],[2,126370724,126370724,"Chúng quy xem màn đau thấy Đông mất"],[3,126370724,126370724,"Vấn tình phát thưởng mỗi người mang cầu"],[4,126370724,126370724,"Từ chối đổi người yêu đút hồng nối mạng"],[5,126370724,126370724,"Miễn thi ra cốc một mình lui tà phong"],[6,126370724,126370725,"Bay vòng xuất cảnh chia hộ đưa y"],[7,126370724,126370724,"Thu biệt đất thương một mình về nhà"],[8,126370724,126380330,"Kính bệnh dần khỏi trọng nhiệm Thiên Đấu"],[9,126370724,126370726,"Sau giải tìm Đường Ngũ hụt chịu trách"]]],["Nhật Thăng Doanh Cứu Thiên · Màn thứ nhất: Từ biệt Đông hồi phục chân lại mưu cứu tù",126370725,126371024,[[1,126370725,126370726,"Đưa Đông về bảo gánh áp bái biệt"],[2,126370725,126370808,"Thu nạp nhân tài trữ vàng cùng đợi tin mẹ"],[3,126370725,126370924,"Vẽ hình hỏi khắp thảo dược vô danh"],[4,126370725,126371024,"Sau cốc ngầm tìm thủy chung bặt tin"],[5,126370728,126371012,"Tử quan dung băng hai chân phục toàn"],[6,126370728,126370927,"Hai nữ mài kiếm chuyển thử Huyền Vũ"],[7,126370731,126370731,"Lên ngôi nhận Diệp củng cố hậu thuẫn"],[8,126370808,126370808,"Thánh kiếm diệt vong vẫn nhường kiếm si"],[9,126370808,126370808,"Tin mẹ bị bắt chắc chắn mưu cứu đợi cơ"],[10,126370809,126371008,"Cục diện yên tĩnh lên ngôi mở đường giao pháo"],[11,126370812,126370812,"Ngôn hộ hai nữ thêm sáu hoàn"]]],["Nhật Thăng Doanh Cứu Thiên · Màn thứ hai: Dẫn đội đổi cánh hải lục vòng quanh",126370825,126371031,[[1,126370825,126370825,"Đưa song hùng ở lại Lạc Nhật"],[2,126370918,126371017,"Bị bắt chịu ngược đãi ép làm công cụ"],[3,126371001,126371031,"Ứng kim tinh chế sáu mươi mốt đài"],[4,126371001,126371031,"Tháo cự giáp chế chiến khải đơn binh"],[5,126371012,126371012,"Tư Quyền Niệm Kiếm chấn lui Huyền Vũ"],[6,126371012,126371012,"Định địa điểm cứu tù Hoắc nhận dẫn đội"],[7,126371012,126371012,"Gặp hoa hồng nhận ra mở lối cứu Nhã"],[8,126371012,126371012,"Cổng trường dẹp tranh chấp răn đe Thu Thu"],[9,126371012,126371013,"Về Các bàn cứu viện đổi cánh xuất thành"],[10,126371013,126371013,"Bảy cánh vòng rừng nam hạ lâm hải"],[11,126371013,126371013,"Bắt cá trên băng cùng nấu bên biển"]]],["Nhật Thăng Doanh Cứu Thiên · Màn thứ ba: Thuê thuyền lẫn vào thành đêm nhận bóng tù",126371014,126371017,[[1,126371014,126371014,"Vòng biển vào cảng đặt thuyền giữ đường lui"],[2,126371014,126371016,"Dụ phỉ vào hẻm chuyển tới Nhật Thăng"],[3,126371014,126371015,"Tám cường giả vượt biên hủy sạch quân bị"],[4,126371015,126371015,"Báo cáo biên giới vào cung tạm hoãn tà chiến"],[5,126371017,126371017,"Nơi hung địa xem mệnh quyết ý tương trợ"],[6,126371017,126371017,"Vong linh dụ cảnh sáu người lẫn vào thành"],[7,126371017,126371017,"Tĩnh phong Hồn lực một mình qua quét"],[8,126371017,126371017,"Thận trọng dò phòng thủ vẫn chưa thấy bóng tù"],[9,126371017,126371017,"Hai linh thức tỉnh bàn thêm đầu cốt"]]],["Nhật Thăng Doanh Cứu Thiên · Màn thứ tư: Tịnh oán cứu bạn gọi lại Tiểu Đào",126371018,126371019,[[1,126371018,126371018,"Đêm dò tình cờ thấy Phong Lăng mắc kẹt"],[2,126371018,126371018,"Ba thức tư niệm phá oán hóa bụi"],[3,126371018,126371019,"Dọn dẹp cứu người tĩnh dưỡng dư tình"],[4,126371019,126371019,"Khẽ gọi vết thương định cứu số đông trước"],[5,126371019,126371019,"Trong phòng cách tuyệt lắp đặt cự khí"],[6,126371019,126371019,"Kiếm tâm khai ngộ gắn bó định tình"],[7,126371019,126371019,"Mượn cảm ứng vận mệnh tìm thấy cửa nước"],[8,126371019,126371019,"Tinh thần lẻn lao nhận thuốc dòm khe hở"],[9,126371019,126371019,"Nhận chị lộ sóng suýt thoát lửa đen"],[10,126371019,126371019,"Mang thương gọi chị dừng chưởng trước cổ"],[11,126371019,126371019,"Hút hắc ám gọi lại tỷ tỷ thất lạc"]]],["Nhật Thăng Doanh Cứu Thiên · Màn thứ năm: Phối thuốc mở lao trận nam đoạt đường",126371019,126371024,[[1,126371019,126371019,"Ngầm đặt lôi đá kiếm trọng người yêu"],[2,126371020,126371020,"Tách nước thử độc phối thành thuốc giải"],[3,126371020,126371020,"Đêm hẹn nội ứng tra được tung tích mẹ"],[4,126371021,126371023,"Ngầm thả thuốc giải liên kết chờ thời"],[5,126371022,126371023,"Song sinh cảm tử dẫn chúng truy hung"],[6,126371022,126371022,"Ba đợt nỏ lửa phá trận đoạt trời"],[7,126371024,126371024,"Chia đầu vào vị trí cam kết ở lại cứu"],[8,126371024,126371024,"Đóng băng sông băng nổ mở lao bạo khởi"],[9,126371024,126371024,"Mượn gương đổi chỗ đánh thẳng doanh nam"],[10,126371024,126371024,"Mở hang khống trường chúng phá viện binh"],[11,126371024,126371024,"Viện tới quá sớm quay thành đón bạn"]]],["Nhật Thăng Doanh Cứu Thiên · Màn thứ sáu: Cứu mẫu gặp phục đốt niệm tru tà",126371024,126371024,[[1,126371024,126371024,"Phá trận chia cánh rẽ lối hướng biển"],[2,126371024,126371024,"Mượn cớ trì hoãn binh mã theo truy hộ đệ"],[3,126371024,126371024,"Lẻn vào viện cắt xích cứu Nam mẫu"],[4,126371024,126371024,"Về điếm gặp phục nát thân thành báo động"],[5,126371024,126371024,"Phát lại động tình huyễn độn vẫn kẹt"],[6,126371024,126371024,"Thu viện mở mắt đổi mệnh hợp lực"],[7,126371024,126371024,"Dung hợp đón kiếm khó phá Phong Hào"],[8,126371024,126371024,"Vì tiễn Thu về đốt cháy Tinh Hải"],[9,126371024,126371024,"Đốt niệm phá kiếm lại chém Vu Vũ"]]],["Nhật Thăng Doanh Cứu Thiên · Màn thứ bảy: Thụy Thú hiến tế vận chuyển quyết biệt",126371024,126371101,[[1,126371024,126371024,"Tim vàng chở trốn lâm nguy nhận yêu"],[2,126371024,126371024,"Thụy Thú hiến tế dập tắt hồn hỏa"],[3,126371024,126371024,"Đầu cốt vận mệnh hòa vào quyết biệt"],[4,126371024,126371024,"Giáng lâm vô hiệu giận lệnh tụ thú"],[5,126371024,126371024,"Kinh nghe đốt hải đơn độc truy tìm"],[6,126371024,126371030,"Bảy màu tĩnh dung mẹ con thủ hộ"],[7,126371025,126371025,"Kiểm kê thiếu người cắn răng nhổ neo"],[8,126371025,126371025,"Đoạt trách giết tướng triều đình sinh khe hở"],[9,126371030,126371030,"Kim quang vượt khe bướm rồng giao ánh"],[10,126371030,126371101,"Về đội không tin trong lo ứng biến cảnh báo"]]],["Thú Thần Truyền Linh Thiên · Màn thứ nhất: Đơn độc tìm Tà Nhãn thú triều ép thành",126371031,126371101,[[1,126371031,126371031,"Sau khi tỉnh mang bi thương nhờ báo tin rồi độc hành"],[2,126371031,126371031,"Tránh thú bất thành hai địch bỏ mạng"],[3,126371031,126371031,"Vận mệnh khắc nhãn đốt hồn lấy hoàn"],[4,126371031,126371031,"Miễn dịch chịu giận tàn lực xuyên giáp"],[5,126371101,126371101,"Mây đen ép cảnh toàn thành chuẩn bị chiến đấu"],[6,126371101,126371101,"Đòi người không thành hắc viêm khai chiến"],[7,126371101,126371101,"Ba mươi hai nỏ pháo chặn mũi nhọn thú"],[8,126371101,126371101,"Cánh bích hộ quân bóng ưng tranh phong"],[9,126371101,126371101,"Kim long lưu hồn hộ Huyền hóa Thao"],[10,126371101,126371101,"Thụ hồn trợ Thao tạm phong Thú Thần"]]],["Thú Thần Truyền Linh Thiên · Màn thứ hai: Liên pháo giết hổ nổ thuẫn hộ thê",126371101,126371102,[[1,126371101,126371101,"Báo rõ hiến tế được phép trợ phòng"],[2,126371101,126371101,"Luân phiên giữ tường lửa chặn đứng đợt triều đầu"],[3,126371101,126371102,"Triều đêm đốt sạch bình trữ trọng pháo"],[4,126371101,126371102,"Hoàn đỏ thăng Thánh chạy về thành nguy"],[5,126371102,126371102,"Liên động tia đỏ diệt hổ lui quân"],[6,126371102,126371102,"Bán hoàn đổi vốn mật báo tiêu hao"],[7,126371102,126371102,"Bốn hung hợp vây đạn lửa đón quân"],[8,126371102,126371102,"Cường đột thương Hùng nổ thuẫn hộ thê"],[9,126371102,126371102,"Lúc nguy kể hết tình thầm nhiều năm"],[10,126371102,126371102,"Hiểu lầm sinh tử chân tâm nhận nhau"]]],["Thú Thần Truyền Linh Thiên · Màn thứ ba: Vong linh lui thú bình sinh tồn tranh",126371102,126371104,[[1,126371102,126371102,"Cận chiến sắp vỡ ánh cây nối mạng"],[2,126371102,126371102,"Cửu môn vong linh phá hậu tranh hơi"],[3,126371102,126371102,"Thú quân quay vây cô thành tạm nghỉ"],[4,126371102,126371102,"Vòng qua thú về thành nghe tin thầy vẫn còn"],[5,126371102,126371102,"Phá phong diệt thế Bản Thể tới cứu"],[6,126371102,126371102,"Lại đốt tinh thần ép Thú Thần đàm phán"],[7,126371102,126371102,"Tuyết Nữ hiện thân giải thích khế ước"],[8,126371102,126371102,"Hẹn ước thử nghiệm thú triều rút lui"],[9,126371102,126371104,"Công khai nghiên cứu chiêu mộ trăm người"],[10,126371102,126371102,"Bên hồ mở lòng chuẩn bị thử lần đầu"]]],["Thú Thần Truyền Linh Thiên · Màn thứ tư: Khế ước bình đẳng lần đầu thành Hồn linh",126371102,126380203,[[1,126371102,126371102,"Kim ngọc dưỡng thân hợp lực lại"],[2,126371103,126371103,"Tư Đông Quyền chạm tình Thú Thần"],[3,126371103,126371104,"Dung kỹ hai ngày tới hẹn rìa rừng"],[4,126371104,126371104,"Tên đầu tiên gặp kẻ thù cũ bị hổ thương tập kích"],[5,126371104,126371104,"Long Vương Trảo trừng Hùng ổn định thử nghiệm"],[6,126371104,126371104,"Khế ước bình đẳng lần đầu thành Hắc Hổ"],[7,126371104,126371104,"Trăm lần thử nghiệm chín mươi mốt thành công"],[8,126371104,126380203,"Mở rộng thành thưởng Đường Môn giới hạn truyền linh"],[9,126371105,126371105,"Phúc tra Hồn linh làm rõ ranh giới"],[10,126371105,126371105,"Năm bên đồng ý trù bị Truyền Linh Tháp"]]],["Thú Thần Truyền Linh Thiên · Màn thứ năm: Dựng tháp ba tháng nghịch lân lưu thân",126371105,126380315,[[1,126371105,126371204,"Ngoài rừng lưu nghiên vẽ đồ lưu chú"],[2,126371109,126380208,"Tiểu công chúa tự xin ở lại quân doanh"],[3,126371204,126371204,"Nghị hội lập chế Huyền nhậm Tháp chủ"],[4,126371204,126380203,"Ba tháng truyền linh dạy thành nhóm đầu"],[5,126371216,126380315,"Loan Phượng từ lưu nhiệm tới dốc lòng truyền dạy"],[6,126380119,126380119,"Thiếu Triết từ chức kế vị chuyên tâm bế quan"],[7,126380203,126380203,"Xin rời được chuẩn đeo lên hắc trụy"],[8,126380203,126380203,"Nghịch lân phong thần lập lại chí dài"],[9,126380204,126380204,"Về Các thẳng thắn truyền thừa vong linh"],[10,126380204,126380204,"Các chủ gửi gắm du tử lại từ biệt"]]],["Bạch Hổ Quân Lữ Thiên · Màn thứ nhất: Bát Giác thành linh Đông tỉnh mất trí nhớ",126380204,126380205,[[1,126380204,126380204,"Lập hẹn báo tin Các lão tiễn bước"],[2,126380204,126380204,"Hội ngộ Đường Môn hẹn bạn tìm thuốc"],[3,126380205,126380205,"Cực Băng hộ huynh tái nhập Độc Cốc"],[4,126380205,126380205,"Vận mệnh bức hỏi nhận Lam Ngân Hoàng"],[5,126380205,126380205,"Thu giao lưu phấn giữ đường cứu người"],[6,126380205,126380205,"Bát Giác tự nguyện dâng tinh cầu bạn"],[7,126380205,126380205,"Huyền Băng thành linh song hoàn đều đủ"],[8,126380205,126380205,"Chia đường lên đỉnh phá trận cầu gặp"],[9,126380205,126380205,"Hồn linh liên kích ép ra lồng rồng"],[10,126380205,126380205,"Được nghe Đông tỉnh nhưng mất ký ức cũ"],[11,126380205,126380205,"Nghe an đứng dậy lại từ biệt Hạo Thiên"]]],["Bạch Hổ Quân Lữ Thiên · Màn thứ hai: Đổi tên nhập ngũ hổ đệ khai huyết",126380205,126380310,[[1,126380205,126380206,"Tây nam lên đường dịch dung về quê"],[2,126380206,126380207,"Gục mộ khóc thảm định lại báo thù"],[3,126380208,126380208,"Đường Đông nhập ngũ nhấc khóa nhận giáp"],[4,126380208,126380208,"Chỉnh phòng phục chúng dùng bữa có trật tự"],[5,126380208,126380208,"Quân tư xuất chúng được tạm lĩnh đội"],[6,126380208,126380208,"Đêm tỷ thí nhận đệ giấu tình truyền dạy"],[7,126380209,126380308,"Ban ngày luyện quân ban đêm mài đệ"],[8,126380308,126380308,"Mượn tinh bạo thử gan đệ chắn Hứa"],[9,126380309,126380309,"Hứa Vân tái chiến Tinh Quan thất thủ"],[10,126380309,126380309,"Chịu kích nhuốm máu biến hổ lộ phong mang"],[11,126380309,126380310,"Dừng chiến rửa thương phát lại giải nghi"]]],["Bạch Hổ Quân Lữ Thiên · Màn thứ ba: Tây Cương vỡ tuyến huyễn quân cứu cha",126380310,126380310,[[1,126380310,126380310,"Song trận tân binh thắng đội thân vệ"],[2,126380310,126380310,"Lộ vết thương nhún nhường giải nghi công chúa"],[3,126380310,126380310,"Cấp chín phá núi chém đầu vỡ tuyến"],[4,126380310,126380310,"Nổ xa chấn doanh thân binh giữ thành"],[5,126380310,126380310,"Theo vận mệnh hướng bắc tìm quân bị vây"],[6,126380310,126380310,"Chia đường ở lại chủ soái gửi con"],[7,126380310,126380310,"Giả danh quốc giáo huyễn quân thoát vây"],[8,126380310,126380310,"Thân vệ vào cửa phân đồng ngăn truy kích"],[9,126380310,126380310,"Đổi cha tập kích Diệp đoạt châm trốn đi"],[10,126380310,126380310,"Thả về thân vệ giấu thương từ biệt cha"]]],["Bạch Hổ Quân Lữ Thiên · Màn thứ tư: Nhỏ máu nhận đệ lỡ trúng kiềm chế",126380311,126380317,[[1,126380311,126380311,"Bản Thể tập kích bị Thánh Linh cản"],[2,126380311,126380311,"Về doanh giấu chuyện cứu nghe bảy vạn tử trận"],[3,126380312,126380317,"Viện binh tụ họp tĩnh chờ sinh nghi"],[4,126380316,126380316,"Áp đảo quần nghị phong Hậu làm soái"],[5,126380317,126380317,"Nhỏ máu nhận đệ phơi bày hận cũ"],[6,126380317,126380317,"Tầm cao cắt chuỗi thu trọn máy dò"],[7,126380317,126380317,"Bất ngờ thả rơi tầm cao thúc hổ dung linh"],[8,126380317,126380317,"Thám xa doanh trống nhận ra cục diện kiềm chế"],[9,126380317,126380317,"Mất máy dò thúc Quất sớm động binh"],[10,126380317,126380317,"Tin cảnh báo tới cha phản công theo sau nổi lên"]]],["Bạch Hổ Quân Lữ Thiên · Màn thứ năm: Tử thần bạch quang thúc dựng tân quân",126380317,126380416,[[1,126380317,126380317,"Đánh thử tiêu hao pháo trận áp sát cửa núi"],[2,126380317,126380317,"Tử thần bạch quang xóa sổ quần thánh"],[3,126380317,126380317,"Vứt bỏ tiểu binh gấp rút về báo chiến sự"],[4,126380317,126380318,"Cửu Cửu nhận trách đổi bàn chi viện phương bắc"],[5,126380317,126380317,"Ôm nhầm Vũ Đồng quyền truyền nỗi nhớ"],[6,126380317,126380317,"Xin bàn việc Vũ Đồng rồi báo quân tình"],[7,126380317,126380317,"Họp Các tân quân Đường Môn thành hình"],[8,126380317,126380317,"Về biên giới trinh sát đưa Vũ đồng hành"],[9,126380317,126380317,"Định đội đợi truyền linh lại ra tiền tuyến"],[10,126380317,126380416,"Kim loại hiếm bán chịu đổi đất đứng chân ở thành"]]],["Hồn Hạch Minh Đấu Thiên · Màn thứ nhất: Thông linh bỏ săn kim thuẫn hồi nhận",126380317,126380318,[[1,126380317,126380318,"Giao máy dò thâu đêm, nhận lệnh xuất phát"],[2,126380318,126380318,"Giữ bí mật cho huynh, giả xưng ơn thầy"],[3,126380318,126380318,"Bích Cơ chọn thú, tương ngộ trong điện"],[4,126380318,126380318,"Bốn người thề dứt săn hoàn, lấy trọn lòng tin"],[5,126380318,126380318,"Thiên Long thành khế, Quang Thánh Long thành"],[6,126380318,126380318,"Yên Chi thông linh, Giang Nam Nam lên bảy hoàn"],[7,126380318,126380318,"Đại Mạo thả sinh lực, Từ Tam Thạch được kim thuẫn"],[8,126380318,126380318,"Trước mặt chủ nợ cũ, thẳng thắn chuyện nuốt vàng"],[9,126380318,126380318,"Linh nhận thăng hoa, nghịch lân cắt đứt cảm ứng"],[10,126380318,126380318,"Định chí đánh bại Đế Thiên, giấu nỗi lo lên đường"],[11,126380318,126380318,"Đồng hành rung động, nhường chỗ cho quốc sự"]]],["Hồn Hạch Minh Đấu Thiên · Màn thứ hai: Bên suối nhận nhầm hương vị tình cũ",126380318,126380329,[[1,126380318,126380318,"Bên suối chuẩn bị cá, hương vị cũ chờ nếm"],[2,126380318,126380318,"Kim Quy thoát xác, thắng Kiếm Si"],[3,126380318,126380318,"Cá nướng ấm vị, mỗi người giấu tâm sự"],[4,126380318,126380318,"Nửa cái bánh nướng gợi chuyện xưa"],[5,126380318,126380318,"Giữ doanh kiểm tra, công chúa đón khách"],[6,126380318,126380318,"Bắt tay không nhận ra con ruột"],[7,126380318,126380318,"Chia sẻ năm dặm, bàn chuyện không cao"],[8,126380318,126380318,"Lập quân công lấy tước, vẫn cần tự do"],[9,126380318,126380318,"Chạm lòng bàn tay thử dung hợp, hụt hẫng"],[10,126380318,126380329,"Thiên Đấu thất thủ, hoàng thất rút về đông"],[11,126380319,126380319,"Giang Nam Nam nói rõ tình cũ"]]],["Hồn Hạch Minh Đấu Thiên · Màn thứ ba: Không trung lạnh lẽo chạm ngộ trộm dò cao tầng",126380319,126380320,[[1,126380319,126380319,"Dò xét bảy dặm, tranh đoạt đỉnh chính"],[2,126380319,126380319,"Giấu kín tuyệt vọng, sắp xếp tiếp ứng"],[3,126380319,126380319,"Lưng cha cõng lên trời cao lạnh lẽo"],[4,126380319,126380319,"Minh ngộ trên không cao, lại gặp nghịch lân"],[5,126380319,126380319,"Thú Thần giữ vận mệnh, thề ngăn thành thần"],[6,126380319,126380319,"Dò đỉnh đụng màn chắn, lao nhanh tránh vòng sáng"],[7,126380319,126380319,"Tuyết Vực thoát truy kích, về báo nguy hiểm mới"],[8,126380319,126380319,"Thiên Mộng hiến kế, mượn thuẫn Thú Thần"],[9,126380320,126380320,"Hướng dương thổ nạp, tinh hồn lại hợp"],[10,126380320,126380320,"Đổi sang trộm máy dò không trung, đặt sẵn điều khiển từ xa"]]],["Hồn Hạch Minh Đấu Thiên · Màn thứ tư: Liên sát Cuồng Ngưu đêm vuốt vết thương cũ",126380320,126380321,[[1,126380320,126380320,"Sợi bạc tiếp quản hơn hai mươi máy dò"],[2,126380320,126380320,"Cuồng Ngưu nghe mất máy dò, đích thân đuổi theo"],[3,126380320,126380320,"Tham lấy máy dò dư, dụ địch giết ba người"],[4,126380320,126380320,"Tuyết Nữ chặn đội mũi nhọn, Cuồng Ngưu khóa đường lui"],[5,126380320,126380320,"Đổi vị trí phá lưới, hai bạn tiếp ứng"],[6,126380320,126380320,"Năm nữ hợp thế chặn đứng Hỏa Ngưu"],[7,126380320,126380320,"Tám người hợp kích giết Cuồng Ngưu"],[8,126380320,126380320,"Giữ trang bị, tặng máy dò về doanh"],[9,126380320,126380320,"Đêm bàn chiến quả, lệnh đưa mẫu vật về"],[10,126380320,126380321,"Một đêm vỗ về, dứt cơn gặm nhấm tâm can"]]],["Hồn Hạch Minh Đấu Thiên · Màn thứ năm: Nanh hổ từ biệt đệ lẻn vào Minh Đấu",126380321,126380323,[[1,126380321,126380321,"Nhặt được khăn vuông lại nhen nhóm hy vọng"],[2,126380321,126380321,"Được phong Tử tước mạng lưới dò tìm thu hẹp"],[3,126380321,126380321,"Tin bại trận vào trướng nén chặt hoảng loạn"],[4,126380321,126380321,"Hai kế phá cục giấu hiểm mời đồng đội"],[5,126380321,126380321,"Trước lúc lên đường dặn đệ nếu chẳng về"],[6,126380321,126380323,"Hai ngày tĩnh bị tặng nanh hổ"],[7,126380323,126380323,"Theo khe hở sóng phá màn chắn lẻn lên đỉnh"],[8,126380323,126380323,"Vũ Đồng ngầm theo đổi chỗ thế kiếp"],[9,126380323,126380323,"Bán vị diện chờ cửa nhận ra đường lui"],[10,126380323,126380323,"Nghịch lân gánh oán tuyệt cảnh leo núi"]]],["Hồn Hạch Minh Đấu Thiên · Màn thứ sáu: Tử thần đè đỉnh bóng thú lui địch",126380323,126380504,[[1,126380323,126380323,"Quang môn mở ra Phong Hào nhập trận"],[2,126380323,126380323,"Toái Tinh hộ chúng Cự Chùy hủy trận"],[3,126380323,126380323,"Thánh kiếm tịnh oán phá đất lên đỉnh"],[4,126380323,126380323,"Huyết vực ép chúng Tử Thần hiện thân"],[5,126380323,126380323,"Báo tên thầy tạm được tha Thú Thần nghênh chiến"],[6,126380323,126380323,"Hư thân dọa lui Tháp Tử Thần"],[7,126380323,126380323,"Y Tiên dẫn mệnh giữ lấy mạch đứt"],[8,126380323,126380324,"Gác đêm lau máu Y Tiên thăng cấp"],[9,126380323,126380504,"Phá thành lấy lương không chiếm đất dân"],[10,126380324,126380325,"Vũ Đồng thay chăm một đêm ngủ yên"]]],["Hồn Hạch Minh Đấu Thiên · Màn thứ bảy: Hiểm ngưng Hồn hạch bị trách độc hành",126380325,126380329,[[1,126380325,126380325,"Tỉnh lại nhận Hầu tước nhìn lại việc mượn lực"],[2,126380325,126380325,"Đan điền xoay hồn giữa hiểm cảnh thu tay"],[3,126380325,126380325,"Đao thương bổ trợ tạm gửi Mệnh Nhãn"],[4,126380325,126380325,"Ngoài thân phễu rắn tự hút thành hình"],[5,126380325,126380325,"Thử ngoài hoang mất khống về trướng nhận lỗi"],[6,126380326,126380328,"Bình phục từ biệt doanh lại nếm cá nướng"],[7,126380326,126380326,"Giấu nhẹm Thú Thần chiến sự khó hỏi"],[8,126380328,126380328,"Bên hồ nhận khăn giữ cho hắn hy vọng"],[9,126380328,126380328,"Huyền Lão nén bán ngoài giữ thành trước"],[10,126380329,126380329,"Bối Bối trách độc hiểm lập thành ba đoàn"]]],["Hồn Hạch Minh Đấu Thiên · Màn thứ tám: Cảm xúc kết hạch trù tính bắc hành",126380329,126380511,[[1,126380329,126380329,"Từ chối hẹn yêu giả đổi sang thăm dò mỏ hàn"],[2,126380329,126380412,"Nửa tháng khéo chế đạn pháo giá rẻ"],[3,126380329,126380329,"Ngạo Thiên đỡ tia xạ cấp chín hộ vệ vị hôn thê"],[4,126380330,126380330,"Thánh Linh cưỡng ép đòi chức phó thành chiếm đóng"],[5,126380412,126380412,"Huyền Lão giải thích Hồn Hạch diễn hóa không gian"],[6,126380412,126380412,"Thiên Mộng hiến bản nguyên hạch rắn thành hình"],[7,126380412,126380412,"Mi tâm dung hạch chừa đan điền bụng"],[8,126380412,126380511,"Trong tháng tĩnh ngộ Vũ Đồng thăm nom"],[9,126380428,126380428,"Lão Thiên Long giữ thành tới chết"],[10,126380511,126380511,"Tỉnh lại ôm nhầm Vũ Đồng chia ly"]]],["Băng Nguyên Kỳ Tập Thiên · Màn thứ nhất: Long Thành lấy tủy Tuyết Đế tỉnh",126380511,126380513,[[1,126380511,126380512,"Về môn nhận thác lên bắc tới Long Thành"],[2,126380512,126380512,"Tinh thần gây áp lực Nam quật cường chịu rèn"],[3,126380512,126380513,"Thám Long Thành nhận ra thâm nhập công nghệ"],[4,126380512,126380512,"Đế hậu định sách lược dùng công nghệ ổn định chiếm đóng"],[5,126380513,126380513,"Tiệm vải gặp mẫu thân nghe chuyện Thiên Long tử trận"],[6,126380513,126380513,"Hàn tuyền mở hang vét sạch thần tinh"],[7,126380513,126380513,"Tạ tinh thể lặn tiếp tới đầu nguồn cực hàn"],[8,126380513,126380513,"Bàn chuyện tự do định lại việc đồng hành"],[9,126380513,126380513,"Chín tủy ngưng băng Tuyết Đế tỉnh lại"],[10,126380513,126380513,"Tuyết truyền Ôn Biến hứa phá nghịch lân"]]],["Băng Nguyên Kỳ Tập Thiên · Màn thứ hai: Thử nhiệt biến hóa khéo thoát Hỏa Phượng",126380513,126380519,[[1,126380513,126380513,"Giả giết soi rõ chân tình Băng Đế"],[2,126380513,126380513,"Mỗi người hút nốt số tủy đầy ắp rời hang"],[3,126380513,126380519,"Bảy ngày xâu vụn băng Nam canh cửa"],[4,126380516,126380516,"Các lão trợ giúp Hiên ngưng hạch vượt Phong Hào"],[5,126380519,126380519,"Lẻn vào Hỏa Phượng dừng bước trước soái trướng"],[6,126380519,126380519,"Liên cảnh đột ngột vang Ôn Biến phá lồng"],[7,126380519,126380519,"Ba kỹ Bát Giác hủy lưới thoát truy"],[8,126380519,126380519,"Quất ném chén nghi cùng một kẻ địch ẩn mình"],[9,126380519,126380519,"Quất lệnh tìm địch bảo vệ hành quân bắc đoạt mỏ"],[10,126380519,126380519,"Hoắc báo thoát vây để Nam giữ tiệm"]]],["Băng Nguyên Kỳ Tập Thiên · Màn thứ ba: Soái doanh cự chiến bước lên băng nguyên",126380520,126380608,[[1,126380520,126380525,"Theo xa bắc quân xem khí sưởi hành quân"],[2,126380525,126380525,"Sờ cột thăm doanh ngược lại rơi vào vòng dò nhiệt"],[3,126380525,126380525,"Giả đeo còng cấm hoán vị khống chế Quất"],[4,126380525,126380525,"Khuất gió nói chuyện riêng cuối cùng không chịu trợ chiến"],[5,126380525,126380526,"Sau Vạn Nhân Túy Quất một mình rời đi"],[6,126380525,126380608,"Quất mở rộng doanh trại mỏ phòng viện quân Sử viện"],[7,126380526,126380527,"Tuần tra trên cao cuối cùng nhận ra mưu đồ quân sự"],[8,126380527,126380529,"Vào vòng lõi đáp đất nhiếp phục gấu truyền tin"],[9,126380529,126380529,"Tuyết Nữ múa xong truyền ngôi cho A Thái"]]],["Băng Nguyên Kỳ Tập Thiên · Màn thứ tư: Truyền vị tụ thú tuyết tập kích mỏ",126380529,126400530,[[1,126380529,126380529,"Nhận cha định thân hẹn Bạch Hùng đồng hành"],[2,126380529,126380531,"Tĩnh ngộ Cực Băng chờ hai tộc bàn giao"],[3,126380530,126380530,"Thiên Mộng thân cận xong mượn phân tích Tuyết thoát thân"],[4,126380531,126380602,"Hai Thú Vương dẫn tinh nhuệ quay về khu mỏ"],[5,126380531,126400530,"Hai người chế tạo thành công hai bộ Băng Cực Giáp"],[6,126380531,126380702,"Kẻ tà ác mượn Hồn linh lừa hải thú luyện oán"],[7,126380601,126380601,"Tuyết Nữ nói về sức mạnh phía sau Đế Thiên"],[8,126380602,126380602,"Dò rõ lưới phân tầng lại định tập kích ban đêm"],[9,126380602,126380602,"Tiểu Bạch trên không cao tích tụ bão tuyết phủ doanh"]]],["Băng Nguyên Kỳ Tập Thiên · Màn thứ năm: Hủy mỏ lẻn đô băng bạo báo thù",126380602,126380609,[[1,126380602,126380602,"Bão tuyết ép hộ doanh mất sạch không trung"],[2,126380602,126380602,"Không địa kiềm chế đoạt trận hủy mỏ"],[3,126380602,126380602,"Gấu thương về doanh nhận lệnh kết thiện duyên"],[4,126380603,126380607,"Nhờ Nam báo tin mỏ dắt gấu tới Lạc Nhật"],[5,126380607,126380607,"Đón đi song hùng khiến tiên thảo kinh hãi tặng lễ"],[6,126380607,126380607,"Ẩn thân vào thành lấy thịt cung cấp ba gấu"],[7,126380607,126380607,"Chôn băng dưới hồ trước rồi quét bản đồ cung"],[8,126380607,126380607,"Hồ nổ gãy chân thương ẩn giết kẻ truy tung"],[9,126380608,126380609,"Quất Tử nhường lều cứu binh để phục binh không phát"]]],["Băng Nguyên Kỳ Tập Thiên · Màn thứ sáu: Long Hoàng chặn đường bắt giữ đồng bạn",126380608,126380610,[[1,126380608,126380610,"Sửa phố không phong thành lại mưu dụ bắt"],[2,126380608,126380610,"Bối Bối nhờ Vũ Đồng tìm Hoắc sớm về"],[3,126380610,126380610,"Tuyết cao không ép cung dụ Hồn Thánh rời trận"],[4,126380610,126380610,"Tam trọng khống chế tinh thần đóng băng sống địch thánh"],[5,126380610,126380610,"Long Hoàng hiện thân tranh luận tội giúp tà"],[6,126380610,126380610,"Kẹp Vũ Đồng dời đồng hoang bát kỹ mở cửa trốn bị cắt"],[7,126380610,126380610,"Huyết mạch Long Thần ép địch Nhị Đế Băng Bạo vẫn bại"]]],["Long Đan Cứu Nhã Thiên · Màn thứ nhất: Chín đao chịu hết mượn Long Đan",126380610,126380710,[[1,126380610,126380610,"Bắt giữ Vũ Đồng cưỡng ép tự thương năm đao"],[2,126380610,126380610,"Giữa lưỡi dao đen kể chuyện tình cũ Vương Đông"],[3,126380610,126380610,"Chín đao chịu hết nguy kịch cầu giải thoát"],[4,126380610,126380610,"Long rút độc đút đan khép lại chín vết thương"],[5,126380610,126380616,"Bảy ngày tỉnh lại không vết thương vẫn giấu chuyện chín đao"],[6,126380611,126380710,"Phong ấn ký ức chợt tỉnh bế quan phân biệt bản thân"],[7,126380612,126380612,"Bại trận ở mỏ về triều tạm ổn tuyến tiếp tế dài"],[8,126380612,126380612,"Lập trữ ép buộc Quất Tử ở lại cung sinh con"],[9,126380615,126380615,"Thiên Hòa bị giết Quất Tử giao vật liệu bí mật"],[10,126380616,126380616,"Giả cung phụng khống hồn thẩm vấn chạm tự nổ"],[11,126380616,126380616,"Xin viện binh cứu Nhã định hồn sư truyền thống xuất chiến"],[12,126380616,126380616,"Trước mặt Huyền Lão giải thích Tuyết Linh và viện quân Cực Bắc"],[13,126380616,126380616,"Tuyết Nữ giải nút thắt tâm lý cầu chết làm rõ cộng sinh"]]],["Long Đan Cứu Nhã Thiên · Màn thứ hai: Chế pháo được chuẩn tới Thiên Linh",126380616,126380619,[[1,126380616,126380616,"Bên bờ sông đón Tiểu Bạch tạm hoãn dung hợp tám hoàn"],[2,126380616,126380616,"Thần Tinh khó rèn Hiên Tử Văn đặt bài thi ra cửa cấp tám"],[3,126380616,126380618,"Ba ngày đọc hiểu pháo phân giải, dưỡng tinh thần trước"],[4,126380618,126380618,"Băng châm mười tám khúc, một đêm thành pháo"],[5,126380618,126380618,"Nói rõ cấp tám mươi, được chuẩn một tháng trở về"],[6,126380618,126380618,"Mười người tới Thiên Linh, vào pháo đài chỉnh đốn"],[7,126380618,126380618,"Duy Na cầu cứu cho nước hứa phong tước, Hoắc Vũ Hạo không nhận"],[8,126380618,126380618,"Tống lão giao quyền chỉ huy mười người, trinh sát trước tác chiến sau"],[9,126380618,126380618,"Duy Na xin đồng hành, kể việc Bản Thể Tông tổn thất nặng"],[10,126380618,126380618,"Ở độ cao bốn nghìn mét quan sát năm trận địa, gặp công kích liên hợp"],[11,126380619,126380619,"Chia tầng dụ dò, Tống lão phá khống chế của Giả Diện"]]],["Long Đan Cứu Nhã Thiên · Màn thứ ba: Giả tà tìm Nhã nổ Nhị đoàn",126380619,126380622,[[1,126380619,126380619,"Hoán đổi Giả Diện khóa độc bắt sống Thiên Ngô"],[2,126380619,126380619,"Rút hồn bức cung Thiên Ngô giao ra tung tích Nhã"],[3,126380619,126380619,"Mượn thân phận Giả Diện mang cả đội lẻn vào"],[4,126380619,126380619,"Báo giả Phượng Hoàng viện địch qua mặt Chung Ly"],[5,126380619,126380619,"Đuổi thị nữ bị khống chế bằng thuốc, phong trướng báo bình an"],[6,126380620,126380620,"Bữa sáng thấy Nhã nén chặt hận cũ Thu Nhi"],[7,126380620,126380621,"Tiểu tinh thần thể dò phòng ngự lại mưu tuần trận"],[8,126380622,126380622,"Nhã thấy thân thiết, giáo chủ lầm tưởng hiềm khích cũ"],[9,126380622,126380622,"Tuần trận thứ hai nhận đạn ngầm để lại phân thân"],[10,126380622,126380622,"Đặt Hủy Diệt Phong Bạo trong soái trướng cả đội chờ lệnh"],[11,126380622,126380622,"Nổ ngầm cửu cấp diệt Hồn Đạo đoàn thứ hai"]]],["Long Đan Cứu Nhã Thiên · Màn thứ tư: Xả vai đón thương đưa Nhã về",126380622,126380625,[[1,126380622,126380622,"Giả đánh dẫn đi cung phụng, chắn trướng chờ tập kích"],[2,126380622,126380622,"Siêu Đấu phá hộ, Bạch Hùng áp chế bầy tà"],[3,126380622,126380622,"Thuẫn Từ mắng tỉnh Bối Bối lại đón thương của Nhã"],[4,126380622,126380622,"Lấy vai đón thương ôm về Đường Nhã"],[5,126380622,126380622,"Song lão phá vây, Thiếu Triết đoạn hậu"],[6,126380622,126380625,"Lửa vàng mất tích, doanh địch lùng sục vô ích"],[7,126380622,126380622,"Đan ép tà độc, Sinh Mệnh Nhận nối mạng"],[8,126380622,126380623,"Đường Môn cùng gánh treo thưởng hộ Nhã"],[9,126380625,126380625,"Đêm thứ tư lén ra từ trướng cũ"],[10,126380625,126380625,"Thiên Linh gặp Thiếu Triết lưu báo địch tình"]]],["Đông Ức Quy Nhất Thiên · Màn thứ nhất: Treo thưởng nguồn thuốc Bạch Hùng độ kiếp",126380626,126381025,[[1,126380626,126380626,"Về môn công bố treo thưởng Lam Ngân Hoàng"],[2,126380626,126380626,"Thủ tục tốt nghiệp gắn với Hải Thần Duyên"],[3,126380626,126380626,"Bản vẽ lò bị quở trách, lập ước thầy trò ở lại thành"],[4,126380626,126380629,"Thầy trò liên tục nghiên cứu bản vẽ lò cửu cấp"],[5,126380626,126381025,"Ký ức Nhã dần về nhưng khó ngăn sinh mệnh rò rỉ"],[6,126380629,126380629,"Bạch gặp lôi kiếp, Hoắc xả thân chắn"],[7,126380629,126380629,"Đế bị thương nát kiếp, Bạch thành linh thứ năm"],[8,126380629,126380629,"Xác gấu vong linh hóa vẫn thông bản linh"],[9,126380629,126380629,"Giải thích với Đế về di giới của Y sư"]]],["Đông Ức Quy Nhất Thiên · Màn thứ hai: Tứ kỹ tái dung nhận người trở về",126380629,126380629,[[1,126380629,126380629,"Áo trắng về viện gặp hậu bối Kim Sa"],[2,126380629,126380629,"Bạn học cũ bảo vệ Hoắc từ chối sự làm khó của kỷ luật"],[3,126380629,126380629,"Bên hồ được báo bảy người thi nghiêm ngặt"],[4,126380629,126380629,"Hái nón nhận nhầm Đông Nhi bỗng hụt hẫng"],[5,126380629,126380629,"Mười sáu ngọn đều giữ, khó thoát đi qua loa"],[6,126380629,126380629,"Nhạc Huyên công khai công tích Tu La Đồng"],[7,126380629,126380629,"Bốn nữ tỏ tình, Hoắc giữ ước cũ"],[8,126380629,126380629,"Tư Đông rọi trời, hồ băng dứt khiêu chiến"],[9,126380629,126380629,"Hạo Đông tái dung, bốn kỹ chứng người về"]]],["Đông Ức Quy Nhất Thiên · Màn thứ ba: Cộng tu liên tình Thần Cốc lưu niệm",126380629,126380706,[[1,126380629,126380629,"Vũ Đồng nói rõ nhiều đoạn ký ức"],[2,126380629,126380630,"Hứa hẹn thủ hộ Vũ Đồng nương tựa đón bình minh"],[3,126380629,126380629,"Thấy bốn dung hợp liền đêm sửa khảo hạch nghiêm khắc"],[4,126380630,126380630,"Đề tốt nghiệp ba năm giữ lại tu luyện"],[5,126380630,126380630,"Song chiến Thiếu Triết mất Tam Tuyệt ngộ Chân Hỏa"],[6,126380630,126380706,"Bảy ngày ái dung giúp Vũ ký ức quy nhất"],[7,126380630,126380630,"Dẫn hồn nhập Thần Cốc xem Cửu Long Đao"],[8,126380630,126380630,"Dung Niệm Băng gieo xuống Thần tính Cảm Xúc"],[9,126380630,126380706,"Lưu lưỡi đao hộ Nhã ba đoàn tiếp tục luyện"]]],["Đông Ức Quy Nhất Thiên · Màn thứ tư: Thần đao thành lò luyện bảy đan",126380706,126381109,[[1,126380706,126380706,"Về môn nướng cá gọi lại quen biết cũ của Nhã"],[2,126380706,126380706,"Lò cấp chín đổi do Hoắc chủ chế"],[3,126380706,126380706,"Thần đao sơ dụng một ngày thành vỏ lò"],[4,126380706,126380707,"Thân cận chạm phong ấn phụ thân đổi sang cộng tu"],[5,126380707,126380707,"Hiên canh chừng cốt lõi Hoắc nửa ngày đọc bản vẽ"],[6,126380707,126380806,"Mười ba cốt lõi thành lò truyền dạy lẫn nhau đao pháp"],[7,126380806,126380810,"Năm ngày đan phổ thông thử thục lò mới"],[8,126380810,126381109,"Ba tháng hợp luyện bảy viên Tạo Hóa Đan"]]],["Phân Đan Tích Thế Thiên · Màn thứ nhất: Chia đan trường tu ba đoàn chờ phát",126381109,126400605,[[1,126381109,126381109,"Bảy đan không chia đều theo bảy người"],[2,126381110,126381110,"Hòa đan cứu quá tải hai người thăng tám lăm"],[3,126381110,126400509,"Một năm rưỡi khổ tu Hoắc trệ Vũ phong"],[4,126381110,126400509,"Tĩnh chiến phong biên Sử Thành chuẩn bị ba đoàn"],[5,126381110,126400509,"Một đan cung ba lão Huyền vượt Cực Hạn"],[6,126390223,126390322,"Vân Hãn chào đời đầy tháng lập trữ quân"],[7,126391209,126400508,"Năm tháng chế tạo đôi cánh siêu âm"],[8,126400306,126400605,"Vài tháng bố trí biên giới năm đoàn phá liên quân"],[9,126400509,126400509,"Lý thuyết khí mới thông suốt được nửa tháng nhàn rỗi"],[10,126400509,126400509,"Vũ nhận ghế Các hai người nhận mượn đường đi"]]],["Phân Đan Tích Thế Thiên · Màn thứ hai: Mười bảy cường giả lẻn vào Minh Đô",126400509,126400523,[[1,126400509,126400509,"Huyền truyền song hạch hai đường và cấm vội vàng"],[2,126400509,126400517,"Chín ngày chuẩn bị hành trình trên đường bàn hạch Âm Dương"],[3,126400517,126400517,"Minh Đấu tụ cường bàn diệt đế lẻn vào"],[4,126400517,126400517,"Công tước cảnh báo riêng Hoắc không truy hỏi nữa"],[5,126400517,126400517,"Độc khuyên Thiên Dương tin ẩn trinh nội tuyến"],[6,126400518,126400518,"Mười bảy người ẩn bay vượt biên tới ngoại ô đô thành"],[7,126400518,126400518,"Vòng thành vào đô giao quyền giấu mũi nhọn"],[8,126400518,126400518,"Độc cho mượn bí điển Bản Thể gửi gắm truyền thừa"],[9,126400523,126400523,"Đế hậu lên đài lễ tế mở màn"],[10,126400523,126400523,"Mười nỏ bắn nghi binh siêu âm thoát lưới"]]],["Phân Đan Tích Thế Thiên · Màn thứ ba: Độc đốt bỏ mình bắt con sinh tranh",126400523,126400524,[[1,126400523,126400523,"Độc đốt sinh mệnh bốn siêu giết dân"],[2,126400523,126400523,"Diệp từ chối cứu Long lặng lẽ chờ triệu hồn"],[3,126400523,126400523,"Sợ tà giáo thu hồn Hoắc quay lại"],[4,126400523,126400523,"Độc nói với Long bốn mưu kế đốt mạng"],[5,126400523,126400523,"Bốn trụ chắn hạch Độc tử trận đế trọng thương"],[6,126400523,126400523,"Đón về cường giả mới biết bắt trẻ sơ sinh"],[7,126400523,126400524,"Đế bỏ thái tử ép chiến Quất sinh oán"],[8,126400523,126400523,"Long trọng thương vẫn giữ lời hứa đền bù cũ"],[9,126400523,126400523,"Lương mềm dỗ trẻ nhỏ hộ tống về Minh Đấu"]]],["Phân Đan Tích Thế Thiên · Màn thứ tư: Không đòi giá trả đưa con về cung",126400523,126400525,[[1,126400523,126400523,"Dị nghị bảo vệ trẻ chạm con bài quốc nạn"],[2,126400523,126400523,"Đêm ôm Vân Hãn hai người phá vây"],[3,126400524,126400524,"Đưa con về cung không đòi giá trả"],[4,126400524,126400524,"Quay lại Minh Đấu ngầm bàn binh sau lưng địch"],[5,126400524,126400525,"Lạc Lê hỏi tình thân Hoắc tạm gác việc nhà"],[6,126400524,126400524,"Từ dời Vĩnh Hằng Tinh Vực bảo vệ Thái tử"],[7,126400525,126400525,"Quất báo muộn việc trả con vẫn bị giữ lại cung"],[8,126400525,126400525,"Mượn bán vị diện đề xuất nhảy cóc sau lưng địch"],[9,126400525,126400525,"Nhị Bạch hộ giới chư lão định kỳ binh"]]],["Bắc Hải Kỳ Binh Thiên · Màn thứ nhất: Ba đoàn nhảy cóc Bắc Cương kinh động",126400528,126400529,[[1,126400528,126400528,"Ba đoàn hai ngàn bảy trăm vào chín cửa"],[2,126400528,126400528,"Minh Đấu từ biệt công chúa lẻn trận sơ chấn"],[3,126400528,126400528,"Hồn chấn liên phát giết sạch sư trong trận"],[4,126400528,126400528,"Dọn sạch dò xét cướp đồ không đuổi tàn binh"],[5,126400528,126400528,"Quất lệnh chỉnh đốn lưới dò xét lại đẩy lên trước"],[6,126400529,126400529,"Đài tự hành đột kích Áo Khắc cướp kho lương"],[7,126400529,126400529,"Vào Đông Dương dò bình phong liền rút khóa định"],[8,126400529,126400529,"Hỏi Băng Hải định thăm Hải Công Chúa"],[9,126400529,126400529,"Mượn khách sạn bày cửa định công hai tuyến"],[10,126400529,126400529,"Phá lồng vào trước kinh hiện song tà đấu"]]],["Bắc Hải Kỳ Binh Thiên · Màn thứ hai: Tịnh Đông Dương oán đồng môn thử kỹ",126400529,126400531,[[1,126400529,126400529,"Băng Vực giữ oán thánh kiếm diệt Vạn Hồn"],[2,126400529,126400529,"Giải oán hồn nhân ngư lại tịnh hóa Tăng Ác"],[3,126400529,126400530,"Tháo bảy kho Đông Dương trưa hôm sau rút về bắc"],[4,126400530,126400530,"Tiêu tranh kề vai Hòa thu lòng bao che"],[5,126400530,126400530,"Phượng khống dụ kiếm dời đỉnh phong Quý"],[6,126400530,126400530,"Hoắc Vũ đấu kỹ băng quang hai bên giằng co"],[7,126400530,126400530,"Thần Lộ đóng băng thương vòng kích trói Hoắc"],[8,126400530,126400530,"Vũ trách nhường thắng hôn chạm cấm ấn"],[9,126400530,126400530,"Diệp tịnh oán xong bế quan thành Thiên Sứ Đấu La"],[10,126400531,126400531,"Trưa ra bờ biển theo lời Tuyết bay về bắc"]]],["Bắc Hải Kỳ Binh Thiên · Màn thứ ba: Thần ảnh dừng sát nhân ngư làm linh",126400531,126400531,[[1,126400531,126400531,"Pháp loa cấm không tuyết cuốn chẳng giết voi"],[2,126400531,126400531,"Kình đao giáp kích đường lui hãm huyễn hải"],[3,126400531,126400531,"Miễn tinh thần hợp kích bắt cá nổi lên"],[4,126400531,126400531,"Tuyệt cảnh Tam Nhãn Phong Thần cứu Vũ thoát ra"],[5,126400531,126400531,"Tuyết ngự băng giáp bay cao lộ chân thân"],[6,126400531,126400531,"Hải tố bị lừa Tuyết chứng vẫn bị từ chối"],[7,126400531,126400531,"Ngũ linh ngự hải Hoắc tỉnh xả thân đỡ"],[8,126400531,126400531,"Hải Thần lâm thế dừng sát tịnh hải oán"],[9,126400531,126400531,"Mẹ xin cứu con kim lệ gọi Hoắc tỉnh"],[10,126400531,126400531,"Hồi tố thấy tàn hồn mạo hiểm lập ước"],[11,126400531,126400531,"Chúc phúc nhận ân Lệ Nhã thành lục linh"]]],["Bắc Hải Kỳ Binh Thiên · Màn thứ tư: Hải tu nam tập mưu lay động đế đô",126400531,126400613,[[1,126400531,126400531,"Ngũ linh giải duyên cũ Vũ rõ thần kỹ"],[2,126400531,126400609,"Mười ngày hải tu cốt đủ tạm hoãn ngưng hạch"],[3,126400531,126400609,"Mười ngày chờ cửa chia thưởng ổn lòng quân"],[4,126400605,126400605,"Từ lệnh lục bắc cấp báo Thiên Hồn bại"],[5,126400609,126400609,"Về cửa nhận hiểm bay ẩn đổi nam cương"],[6,126400609,126400613,"Nam tập năm ngày mười hai thành vét của"],[7,126400612,126400612,"Nam cảnh lại tới Thừa tướng đoán nhầm đường biển"],[8,126400612,126400612,"Từ chuẩn Hoàng Gia nam hạ dọn kỳ binh"],[9,126400613,126400613,"Bàn dụ Hoàng Gia rời đô uy hiếp đế cung"]]],["Bắc Hải Kỳ Binh Thiên · Màn thứ năm: Lệ Ca thanh thiên Thái A nổ cung",126400613,126400615,[[1,126400613,126400613,"Từ thương nặng tỏ Thái tử an đè dị tâm"],[2,126400613,126400613,"Khổng ép uy Diệp bàn không gian báo Quất"],[3,126400614,126400615,"Tránh trận cảng phá Thiên Hải chuyển trầm ngân"],[4,126400615,126400615,"Thiện dung thảo mộc hỏi được tung tích hoàng thảo"],[5,126400615,126400615,"Mắt thấy bầy giáp Hoàng Gia gấp rút về ngoại ô đô"],[6,126400615,126400615,"Vòng quanh đô dò trận mạnh bàn phá mắt trên không cao"],[7,126400615,126400615,"Băng giáp ngầm dán khí cụ dò Lệ Ca hồi phục mệt"],[8,126400615,126400615,"Cá hát gấp bội chú mười tám cửa quét mắt trời"],[9,126400615,126400615,"Ba loạt áp trận Thái A khoan cung nổ"],[10,126400615,126400615,"Hoán đổi mượn Thần Châm hợp sát sư cấp chín"],[11,126400615,126400615,"Đạo dẫn phản pháo hộ hai trăm người rút xa"]]],["Bắc Hải Kỳ Binh Thiên · Màn thứ sáu: Thảo mộc dẫn đường Hoàng Thảo nguyện theo",126400615,126400617,[[1,126400615,126400615,"Quất đọc thư đế sáu cúng phụng ủng hộ thống soái"],[2,126400615,126400615,"Đại quân tiến lên chữ khói hạn giao Hoắc"],[3,126400615,126400615,"Từ khen không đánh hồi âm toàn quyền cho Quất"],[4,126400615,126400616,"Hai đoàn năm vạn ngầm rút giữ trướng trống"],[5,126400616,126400616,"Kiểm điểm tiếc đạn Bối ngăn về đô trinh sát"],[6,126400616,126400617,"Chia sẻ thảo mộc một đêm đi vòng tìm cốc"],[7,126400617,126400617,"May mắn an thảo cốc hồn Thu an ủi lòng Hoắc"],[8,126400617,126400617,"Thu an ủi về hồn Hoàng Thảo nguyện đi theo"]]],["Song Hạch Vi Thành Thiên · Màn thứ nhất: Hoàng Thảo đánh thức Nhã sáu linh ngưng hạch",126400617,126400617,[[1,126400617,126400617,"Về môn biết nước mất vội lên Các hỏi cục"],[2,126400617,126400617,"Trước Các báo kỳ tập vẫn giữ bí mật giới"],[3,126400617,126400617,"Nhận ra dương mưu vây thành vẫn phải chuẩn bị viện binh"],[4,126400617,126400617,"Vũ chấn chỉnh lòng đơn binh chia sứ giữ hai nước"],[5,126400617,126400617,"Hoàng mạch gọi Võ Hồn Nhã Bối cầm thư đi"],[6,126400617,126400617,"Hiên bàn đạn xuyên phá vén duyên cũ Khổng sư"],[7,126400617,126400617,"Hạch ngực chừa đan điền sáu linh cùng gánh hiểm"],[8,126400617,126400617,"Rút Hồn chứa tạm băng nghịch gieo hạch ngực"],[9,126400617,126400617,"Tiên đòi ba đoàn Huyền đích thân giữ cửa bế quan"],[10,126400617,126400617,"Long Đan thức tỉnh huyết Mục linh đỡ song hạch"],[11,126400617,126400617,"Mục Hồn cuối tan hết Huyền nén tiếng giữ cửa"],[12,126400617,126400617,"Quất Tử cự Chung thúc công ngầm mưu trừ Thánh Giáo"],[13,126400617,126400617,"Tuyết linh hóa tơ băng hạch chợt thành hình"]]],["Song Hạch Vi Thành Thiên · Màn thứ hai: Song hạch nghênh đế đêm hỏi Quất Nặc",126400617,126400617,[[1,126400617,126400617,"Đế mất nghịch lân mạnh đòi Hoắc bị Huyền ngăn"],[2,126400617,126400617,"Huyền mượn đại địa vẫn bị Hắc Long Kiếm ép"],[3,126400617,126400617,"Quất Tử lấy xác Đế dụ Thánh Linh mạo hiểm"],[4,126400617,126400617,"Huyền đốt Thao Thiết Đế mượn uy bảy màu"],[5,126400617,126400617,"Song hạch xuất quan trả vảy mời Thú Thần"],[6,126400617,126400617,"Thần Lộ đón kiếm chuyển hướng doanh Nhật Nguyệt"],[7,126400617,126400617,"Lốc xoáy băng ám nuốt hai trận năm vạn binh"],[8,126400617,126400617,"Quất Tử bắn Thú Thần Chung mượn mâu oán truy sát"],[9,126400617,126400617,"Về Các trị thương bàn đêm thăm doanh địch"],[10,126400617,126400617,"Quất Tử rút chắn bị đưa vào Vong Linh Bán Vị Diện"],[11,126400617,126400617,"Giam soái ngược lại bị ước hẹn giết Từ mười năm làm khó"],[12,126400617,126400617,"Đưa Quất Tử về doanh thả ba đoàn đón Vũ trở về"]]],["Đấu Linh Cứu Vong Thiên · Màn thứ nhất: Chém đầu kinh thành pháo xa hao địch",126400617,126400618,[[1,126400617,126400617,"Từ biệt Bối Nhã mang sáu người vội tới Đấu Linh"],[2,126400617,126400617,"Học viện mở rộng nội hàm cho viện binh ba nước"],[3,126400618,126400618,"Mười hai trận áp sát viện binh hai nước tới Sử"],[4,126400618,126400618,"Ngộ ra chém đầu đoạt trận hậu phương năm mươi người"],[5,126400618,126400618,"Cung hủy bảy Đấu chết Hoắc chặn hai trăm địch"],[6,126400618,126400618,"Tâm Linh Phong Bạo giết địch chưa phá lồng vàng"],[7,126400618,126400618,"Năm người mượn trận đoạt được dọa lui hai khí đoàn"],[8,126400618,126400618,"Từ lộ mặt dây hoàng gia điều binh thành cứu loạn"],[9,126400618,126400618,"Pháo xa lặp lại tiêu hao lồng bảo vệ địch"],[10,126400618,126400618,"Phân giải cấp chín xuyên lồng giết người Hoàng Long"]]],["Đấu Linh Cứu Vong Thiên · Màn thứ hai: Vong linh giá họa Từ nhiếp Đấu Linh",126400618,126400618,[[1,126400618,126400618,"Địch trong rừng phòng dày đặt mồi Hoắc đổi dương mưu"],[2,126400618,126400618,"Vong linh lộ diện hai đoàn nhận nhầm Thánh Giáo"],[3,126400618,126400618,"Trọng pháo nát vong linh Hồn hỏa vẫn về cửa"],[4,126400618,126400618,"Phục thi loạn quân thân vương bắn giết lính đào ngũ"],[5,126400618,126400618,"Lồng ấm giấu cực hàn băng bạo giết bảy mươi"],[6,126400618,126400618,"Giả thương binh áp sát đóng băng giết Từ Thiên Nguyên"],[7,126400618,126400618,"Giả khống chế dụ Hạ giết đồng bào giữ quân thù"],[8,126400618,126400618,"Về thành nghe hoàng tộc trong cung diệt vong"],[9,126400618,126400618,"Từ nói rõ huyết thân công chúa với quần thần"],[10,126400618,126400618,"Song chứng ổn định quần thần Từ tạm nhậm nhiếp chính"]]],["Đấu Linh Cứu Vong Thiên · Màn thứ ba: Ép giáo mười trận hồn diệt mây đen",126400618,126400717,[[1,126400618,126400618,"Truy thú thất bại Thánh Linh tổn thất trở về doanh"],[2,126400618,126400717,"Nhiếp chính hơn tháng tinh nhuệ quan sát hai quân phản loạn"],[3,126400619,126400619,"Bình minh Hải Thần Các báo thảm cảnh Đấu Linh bị chặt đầu"],[4,126400619,126400619,"Xin từ chức không được túc lão hứa làm hậu thuẫn"],[5,126400619,126400619,"Về môn định kỳ kế Vũ kiên trì quan chiến"],[6,126400619,126400619,"Quất nén giận quân giáo nhận ra giá họa"],[7,126400619,126400619,"Hư ảnh khiêu chiến vứt bỏ danh dự ép Nhật Nguyệt"],[8,126400619,126400619,"Nhị Bạch Thần Lộ dụ Thánh Linh nhận mười trận"],[9,126400619,126400619,"Chung tranh Nhị Bạch ký giấy thua chịu quân pháp"],[10,126400619,126400619,"Hồn kích ly thể song hạch nổ diệt Ô Vân"]]],["Đấu Linh Cứu Vong Thiên · Màn thứ tư: Cứu Đào tịnh rồng băng bạo chém Liêu",126400619,126400619,[[1,126400619,126400619,"Cấp chín từ chối cho mượn bán giá cao đồ phòng tinh thần"],[2,126400619,126400619,"Đóng băng Tà Phượng nát dây chuyền dời đồng tử bắt sống"],[3,126400619,126400619,"Thả Phượng đổi đối trận Tiểu Đào chín hoàn"],[4,126400619,126400619,"Không làm thương tỷ lấy gió tuyết từ từ hao cực hỏa"],[5,126400619,126400619,"Niết Bàn nuốt Hoắc cửa đen cướp trước tỷ tỷ"],[6,126400619,126400619,"Hư nhược hỗn loạn phá Kim Thiền đóng băng hạch Trương Bằng"],[7,126400619,126400619,"Gió vây mài không gian phản xoáy tan vòi rồng"],[8,126400619,126400619,"Thần Lộ chém từng tia lửa gió phá màn khởi động"],[9,126400619,126400619,"Nhịn liềm thương thật Hoán Vị tịnh hóa Cốt Long"],[10,126400619,126400619,"Long Vu xé không Liêu đốt đao xuyên vai"],[11,126400619,126400619,"Rút đao ép hồn băng bạo Liêu đoạt sáu thắng"]]],["Đấu Linh Cứu Vong Thiên · Màn thứ năm: Ma Khôi thương Vũ Hạo Thiên cầu cứu",126400619,126400706,[[1,126400619,126400619,"Nhị Bạch dụ Tô Quỷ Đao xuyên đầu lui quân"],[2,126400619,126400619,"Vũ đỡ Ma Khôi thương Hoắc bi quyền nát địch"],[3,126400619,126400619,"Đường Tam thả khí tức nhường Dung kế thừa Hoắc"],[4,126400619,126400621,"Tàn quân huyết chiến Thánh Giáo Quất gánh tội gửi con"],[5,126400622,126400622,"Ba ngày tỉnh biết Vũ nguy giao mười lăm quả đạn"],[6,126400622,126400622,"Trong giới lửa loạn sáu canh giờ tịnh tà cho Đào"],[7,126400622,126400622,"Sí Giao tịnh hỏa Tiểu Đào khóc về nhà"],[8,126400622,126400622,"Để thư mang Vũ rời viện Đào thay gánh trách nhiệm"],[9,126400622,126400706,"Giao Vũ Hạo Thiên quỳ chờ mười lăm ngày"]]],["Đấu Linh Cứu Vong Thiên · Màn thứ sáu: Âm Dương song hạch định Đấu Linh",126400706,126400716,[[1,126400706,126400706,"Nghe nguy cơ tổn hạch Hoắc vẫn cầu cứu Vũ"],[2,126400706,126400707,"Chiếu ứng chín phần tinh thần giúp Vũ ngưng song hạch"],[3,126400707,126400715,"Hai Thần dẫn phản hồi chín ngày song hạch vận chuyển"],[4,126400715,126400715,"Sáu linh tỉnh Hạo Đông hợp lại cùng thăng Siêu Đấu"],[5,126400715,126400716,"Ở bên nhau một ngày rồi lại tới Đấu Linh"],[6,126400716,126400716,"Chùy giết cấp chín ngoài điện Hoán Vị vào đóng băng quần địch"],[7,126400716,126400716,"Từ mượn uy Hoắc xử tử cha con mưu phản"],[8,126400716,126400716,"Nhiếp chính tháo mũ giao mẹ bảy người rời thành"],[9,126400716,126400716,"Diệp mượn tỷ thí giải tỏa mọi người chia đường"]]],["Diệt Thánh Linh Thiên · Màn thứ nhất: Ép Hồng Trần hỏi quân thấy cốc tập kích",126400716,126400718,[[1,126400716,126400718,"Dọc biên giới tìm quân không tung tích chuyển sang dò xét Thiên Đấu"],[2,126400717,126400717,"Mẫu thân khuyên dứt loạn Nam Nam hứa hẹn con cháu tương lai"],[3,126400717,126400717,"Thần quang phá ẩn năm Đấu La vây điện ép sát"],[4,126400717,126400717,"Diệp mười giây thần giáng hợp sức phá vây"],[5,126400717,126400717,"Pháo ngoài phong tỏa lối ra Đường Môn bày trận tử thủ"],[6,126400718,126400718,"Hồng Trần thất thế Hoắc đóng băng Tiếu ép hỏi quân báo"],[7,126400718,126400718,"Kính nói với cháu gia tộc cần loạn để cầu vị"],[8,126400718,126400718,"Định hướng giết Từ trinh sát cốc chờ quân tiếp viện"],[9,126400718,126400718,"Hoàng đế hoãn tội lệnh tiến công trận địa trong cốc bị tập kích đầu tiên"],[10,126400718,126400718,"Song Cực Hạn công thủ phá trận giết sáu mươi bảy người"]]],["Diệt Thánh Linh Thiên · Màn thứ hai: Liên huyết thúc quân nhập Hỏa Phượng",126400718,126400726,[[1,126400718,126400718,"Long khuyên Diệp dừng giết tặng tinh thạch hẹn chín tám"],[2,126400718,126400720,"Tĩnh dung vòng xoáy huyễn thái trong động hồi phục nhanh"],[3,126400720,126400720,"Chặn đánh quân tiếp viện hơn ngàn người chết sạch vật tư bị đoạt"],[4,126400720,126400720,"Quất Tử mượn cái chết ngàn người viết huyết thư cùng tướng lĩnh hồi sư"],[5,126400720,126400720,"Trong phượng liễn bàn ám sát Từ hẹn vào Hỏa Phượng"],[6,126400720,126400720,"Từ nhận huyết thư lệnh Ám Ảnh điều tra Thánh Linh"],[7,126400720,126400720,"Từ trở về nghe tin Bối Nhã thành Phong Hào vẫn báo cáo học viện trước"],[8,126400721,126400725,"Nữ giáp thân vệ theo quân tới biên giới"],[9,126400725,126400725,"Cá bên sông tỏ tình ấn vàng cấm lộ bí mật"],[10,126400725,126400726,"Về đô nghênh đón hoàng hậu ấn soái chưa thu"]]],["Diệt Thánh Linh Thiên · Màn thứ ba: Long Diệp truyền công rốt cuộc tán tận",126400727,126400731,[[1,126400727,126400727,"Dời giáo tránh họa Long ở lại cùng gánh"],[2,126400727,126400731,"Chờ lệnh bàn hôn sự cung nguy đổi đường"],[3,126400731,126400731,"Quán thịt nướng nghe Long làm rõ tình cũ"],[4,126400731,126400731,"Thật lòng nhượng bộ rơi vào cục vây giết"],[5,126400731,126400731,"Huyết hồn đổi mạng liên tiếp giết cửu cấp"],[6,126400731,126400731,"Long vào cung mười quả đạn cùng nổ"],[7,126400731,126400731,"Quay lại cung nổ tuyết sương cứu hai lão"],[8,126400731,126400731,"Lâm chung tiết lộ màn lừa Song Long"],[9,126400731,126400731,"Song truyền thuần lực cùng đạt chín tám"],[10,126400731,126400731,"Dời hạch phong tinh đặt nền tam hạch"],[11,126400731,126400731,"Song lão tán tận phó thác diệt Thánh Linh"],[12,126400731,126400731,"Hoàng đế sợ chưa chết lại lệnh chỉnh quân"]]],["Diệt Thánh Linh Thiên · Màn thứ tư: Thái A diệt giáo chém Tà Nhãn",126400731,126400802,[[1,126400731,126400731,"Thái A phá lồng nổ tung tổng bộ"],[2,126400731,126400731,"Ngũ linh phong tuyết quét sạch tàn dư"],[3,126400731,126400731,"Hoàng kim điêu linh Phượng Chung bỏ mạng"],[4,126400731,126400731,"Bay lên không kháng tà song hạch chịu áp lực"],[5,126400731,126400731,"Tam miễn phá đồng băng bạo chém tà"],[6,126400731,126400802,"Thiên Mộng trữ năng ba ngày dung hoàn"]]],["Diệt Thánh Linh Thiên · Màn thứ năm: Ám sát đế ám hải phản khống Tà Hồn",126400802,126400911,[[1,126400802,126400802,"Bàn loạn cục ẩn vào hành cung"],[2,126400802,126400802,"Mật lệnh thiết yến hẹn đêm nay tập kích"],[3,126400802,126400802,"Rượu băng vào bụng song chấn phá phòng"],[4,126400802,126400802,"Tâm bạo phá yến đế hoàng bỏ mạng"],[5,126400802,126400802,"Khuyên ngăn diệt khẩu thúc ước vội đi"],[6,126400802,126400802,"Hồn bạo ép đáp tà hồn hiện hình"],[7,126400802,126400911,"Băng cháy ổn hạch ám hải chờ biến"],[8,126400802,126400901,"Phò ấu đế buông rèm nảy ý trái ước"],[9,126400911,126400911,"Cảm xúc phản khống Tuyết cháy diệt tà"]]],["Tam Hạch Tĩnh Thế Thiên · Màn thứ nhất: Ba năm tam hạch chiến vây Tinh La",126400911,126431207,[[1,126400911,126430910,"Ba năm đổi hạch đôi thành tam hạch"],[2,126410610,126410610,"Hao thọ tăng thần lái giáp Hoàng gia"],[3,126410910,126411009,"Đột kích Đấu Linh kìm Tinh La mở hai tuyến"],[4,126411010,126420409,"Mỏ bắc cung cấp nghiên cứu quang năng thành kho trữ"],[5,126411109,126411109,"Ba cửa vỡ Minh Đấu quân Tinh La rút lui"],[6,126420606,126430905,"Chuyên nghiên cứu gây nhiễu phá đồng tần"],[7,126421109,126421208,"Nghi binh đánh Tinh La Hoàng gia diệt Đấu Linh"],[8,126421208,126431207,"Ba mặt tằm thực vây kín Tinh Thành"],[9,126430906,126430906,"Mở cửa cầu sinh lại bị vây uy hiếp"],[10,126430909,126430909,"Nhiễu đạn cửu cấp trận đầu đại thắng"],[11,126430910,126430910,"Trộn đạn đột trận Ngân Nguyệt khốn quân"]]],["Tam Hạch Tĩnh Thế Thiên · Màn thứ hai: Đổi cha diệt quân vén thân thế đình chiến",126430910,126430910,[[1,126430910,126430910,"Bát Đấu hộ quân hai tuyến gặp trắc trở"],[2,126430910,126430910,"Gửi ba con chịu chết tiếng vang chặt kiếm"],[3,126430910,126430910,"Đổi cha vỡ lồng chắn gương băng bẻ sáng"],[4,126430910,126430910,"Cảm xúc chồng chấn Hoàng gia diệt sạch"],[5,126430910,126430910,"Lấy đồ thành uy hiếp bắt đế làm tin"],[6,126430910,126430910,"Trước mặt mọi người nhận cha cũng nhận thù cũ"],[7,126430910,126430910,"Giữ con tin vén cha thần giáng mang Vũ Đồng đi"],[8,126430910,126430910,"Ba mắt chứng thân trả con rút quân"],[9,126430910,126430910,"Về thành cầu rời tỷ gánh trách nhiệm viện"],[10,126430910,126430910,"Hứa lấy chết ép Đới nhận nhường ngôi"]]],["Cảm Xúc Thần Vị Thiên · Màn thứ nhất: Trước mộ giải hận đánh bại thú thăng thần",126430910,126430911,[[1,126430910,126430910,"Trước mộ đòi nợ cuối cùng buông hận cũ"],[2,126430910,126430911,"Bái mẹ biệt bạn lại tới Thú Thần"],[3,126430910,126430910,"Theo hồn phục sinh mẹ giữ suất đón cha"],[4,126430911,126430911,"Đối đầu vạn mét mặt trời vàng mặt trời đen"],[5,126430911,126430911,"Long Trảo ép tốc Thần Lộ phá cục"],[6,126430911,126430911,"Phi đao thời không thắng mà giữ mạng"],[7,126430911,126430911,"Chủ thượng hẹn kỳ Đế Thiên vẫn giữ rừng"],[8,126430911,126430911,"Dung Niệm Băng nói rõ nhạc phụ chọn lại vẫn giữ ước"],[9,126430911,126430911,"Thất tình xuyên thể thừa vị thăng thần"],[10,126430911,126430911,"Tân thần cầu gặp lại bị từ chối"],[11,126430911,126430911,"Băng Nộ phá lưới trong rừng tìm đường"]]],["Cảm Xúc Thần Vị Thiên · Màn thứ hai: Thất tình phá khảo đoàn tụ Thiên Đấu",126430911,126440710,[[1,126430911,126430911,"Từ chối đổi họ mẹ kinh ngạc thấy mẹ ruột"],[2,126430911,126430911,"Mẹ con trút bỏ gánh nặng nhận tổ lại cầu kiến"],[3,126430911,126430911,"Vận mệnh phản thương mắc kẹt dưới lôi"],[4,126430911,126430911,"Thất tình quy ái phá vòng Vô Định"],[5,126430911,126430911,"Nói rõ mưu tính giải tỏa nghi ngờ đường vàng cho gặp"],[6,126430911,126430911,"Giữ thần ba mươi năm cùng phòng tai biến"],[7,126430911,126430911,"Tìm thấy người yêu cười nhận phu quân"],[8,126431010,126431010,"Đới lên ngôi đế viện môn đổi chức"],[9,126440110,126440110,"Rút sạch biên giới Tinh La trả lại Minh Đấu"],[10,126440710,126440710,"Nhật Nguyệt đổi tên Thiên Đấu định cục"]]]]},{"Tên":"Thần Giới","Thiên Tiền Sử":"Thần Giới Truyền Thuyết Thiên Tiền Sử","Tiền sử":[["Thần Giới Truyền Thuyết Thiên Tiền Sử · Màn thứ nhất: Loạn lưu sáng giới Long Thần phong cấm",-9773749899,-44999899,[[1,-9773749899,-9773749899,"Loạn lưu viễn cổ trọng thương Thần Giới"],[2,-49999899,-49999899,"Ngũ Vương chém Long, Kim Vương phong cấm"],[3,-44999899,-44999899,"Thổ Thần tru Lôi, tàn duệ náu rừng"]]],["Thần Giới Truyền Thuyết Thiên Tiền Sử · Màn thứ hai: Thỏ Vương ức xưa Tinh Đấu thuở nhỏ",-479999899,26250101,[[1,-479999899,-479999899,"Tiểu Ngũ thành hôn, an gia Tinh Đấu"],[2,25350101,25450101,"Thỏ nhỏ ham chơi, kết bạn song thú"],[3,26250101,26250101,"Cha xông khu lõi, mẹ tìm chẳng về"]]],["Thần Giới Truyền Thuyết Thiên Tiền Sử · Màn thứ ba: Thần Vương đổi ngôi sư đồ truyền vị",26650101,126450101,[[1,26650101,26650101,"Song thần phi thăng, chấp chưởng Thần Khu"],[2,126200101,126200101,"Song Vương đánh cược, truyền vị tân chủ"],[3,126450101,126450101,"Niệm Băng truyền vị, Vũ Hạo an gia"]]],["Thần Giới Truyền Thuyết Thiên Tiền Sử · Màn thứ tư: Cờ ngầm ẩn phục một năm lập ước",150000101,223850101,[[1,150000101,150000101,"Phá Hoại từ chối chiêu mộ, ngầm làm quân cờ chế hành"],[2,222650101,222650101,"Dự cảm đại kiếp, lập ước một năm"],[3,223850101,223850101,"Tiểu Vũ mang thai lần nữa tại Thần Giới"]]]],"Chính truyện":[["Thần Khu Ám Dũng Thiên · Màn thứ nhất: Ủy viên tranh chấp Lân nhi báo hỷ",224450101,224451231,[[1,224450101,224450101,"Ủy viên nghị chính Sinh Mệnh chúc hỷ"],[2,224450301,224450301,"Tím lục tâm sự oán niệm ngầm sinh"],[3,224450601,224451231,"Về nhà thăm thai ban tên Vũ Lân"]]],["Thần Khu Ám Dũng Thiên · Màn thứ hai: Cổ bảo mật mưu nửa năm tĩnh lặng",224460101,226250715,[[1,224460101,224460101,"Cổ Bảo Hủy Diệt mật triệu bát thần"],[2,224460102,226250714,"Nửa năm tĩnh lặng tận tâm hộ thai"],[3,226250715,226250715,"U cốc mai phục Cửu Bảo sáng tháp"]]],["Thần Khu Ám Dũng Thiên · Màn thứ ba: Nguyên Tội tập kích chư thần bị vây",226250715,226250716,[[1,226250715,226250715,"Tham Thực nuốt núi Thực Thải bị bắt"],[2,226250715,226250715,"Si niệm phá mị song tội bắt phượng"],[3,226250716,226250716,"Gia yến nhà gỗ tứ tội lâm môn"]]],["Thần Khu Ám Dũng Thiên · Màn thứ tư: Bạch Hổ phá phong giao chìa hộ thê",226250716,226250716,[[1,226250716,226250716,"Bạch Hổ húc giới Kim Lộ phá vây"],[2,226250716,226250716,"Bắt vợ bức cung giao ra thần chìa"]]],["Thần Cấm Cầu Viện Thiên · Màn thứ nhất: Thần khu khuếch trương lẻn vào cấm địa",226250717,226250717,[[1,226250717,226250717,"Hủy Diệt nắm khu chuẩn bị khuếch giới"],[2,226250717,226250717,"Ẩn thân tiềm lâm Kim Thương cứu quái"]]],["Thần Cấm Cầu Viện Thiên · Màn thứ hai: Băng Hỏa phá chướng cha con trùng phùng",226250717,226250717,[[1,226250717,226250717,"Gặp Lôi Long Song Đế đông không"],[2,226250717,226250717,"Cấm địa đoàn tụ trao châu phó kế"]]],["Thần Cấm Cầu Viện Thiên · Màn thứ ba: Tu La tỉnh thần sư tôn xuất sơn",226250717,226250717,[[1,226250717,226250717,"Sát Tâm Thông Minh sư tôn ứng viện"],[2,226250717,226250717,"Trăm trụ xung tiêu Thần Giới cưỡng khuếch"]]],["Thần Cấm Cầu Viện Thiên · Màn thứ tư: Sinh Mệnh rơi lệ nguyên tố quy tâm",226250717,226250717,[[1,226250717,226250717,"Trí khích nữ thần cổ thụ nhuộm đỏ"],[2,226250717,226250717,"Nguyên tố trì viện tịnh lâm hợp binh"]]],["Cổ Bảo Thần Chiến Thiên · Màn thứ nhất: Cổ bảo đối đầu phu thê quyết liệt",226250718,226250718,[[1,226250718,226250718,"Cổ bảo vấn tội sáng Sinh Mệnh Chi Chủng"],[2,226250718,226250718,"Tự hủy uy hiếp chúng thần khai chiến"]]],["Cổ Bảo Thần Chiến Thiên · Màn thứ hai: Nguyên Tội thần phạt hóa khải tử chiến",226250718,226250718,[[1,226250718,226250718,"Điệp Thần hóa khải cứng chọi song tội"],[2,226250718,226250718,"Đại trận thần phạt thất diệu toái đao"]]],["Cổ Bảo Thần Chiến Thiên · Màn thứ ba: Hạo Đông tam tuyệt nhiên hồn nhất kích",226250718,226250718,[[1,226250718,226250718,"Độc khiêu Thần Vương Hạo Đông Tam Tuyệt"],[2,226250718,226250718,"Thiêu đốt thần hỏa Nữ Thần cứu mạng"]]],["Cổ Bảo Thần Chiến Thiên · Màn thứ tư: Chuyện cũ ôn tồn Lân nhi phá phong",226250718,226250718,[[1,226250718,226250718,"Phòng giam kể chuyện cũ Lân nhi giáng sinh"],[2,226250718,226250718,"Tu La phá phong chư thần thoát khốn"]]],["Thất Quái Quyết Thắng Thiên · Màn thứ nhất: Thất Quái trùng tụ Sinh Mệnh chúc phúc",226250718,226250718,[[1,226250718,226250718,"Sinh Mệnh ban phúc Thất Quái bày trận"],[2,226250718,226250718,"Định ước đánh cược Cửu Bảo rạng thế"]]],["Thất Quái Quyết Thắng Thiên · Màn thứ hai: Tu La huyết kiếm Thực Thần kinh thế",226250718,226250718,[[1,226250718,226250718,"Song trảm huyết kiếm Thực Thần phục chế"],[2,226250718,226250718,"Tâm Linh Phong Bạo Nữ Thần thở dài"]]],["Thất Quái Quyết Thắng Thiên · Màn thứ ba: Hải Thần trấn địch Phá Hoại phản công",226250718,226250718,[[1,226250718,226250718,"Tam xoa trấn Đố Kỵ Phá Hoại phản công"],[2,226250718,226250718,"Cửu Bảo hợp nhất phi đao định thắng"]]],["Thất Quái Quyết Thắng Thiên · Màn thứ tư: Điểm xám thành kiếp chúng thần đồng chu",226250718,226250719,[[1,226250718,226250718,"Vạch rõ nội ứng khoan dung chư thần"],[2,226250719,226250719,"Điểm xám đột lâm quyết ý ở lại"]]],["Sáng Thế Tống Tử Thiên · Màn thứ nhất: Song Vương quy nguyên sáng thế hộ giới",226250719,226250719,[[1,226250719,226250719,"Hủy Diệt Sinh Mệnh dung hóa sáng thế"],[2,226250719,226250719,"Chúng thần lập thề cứng rắn chống loạn lưu"]]],["Sáng Thế Tống Tử Thiên · Màn thứ hai: Kim Long phá kén Tu La dụ địch",226250719,226250719,[[1,226250719,226250719,"Kim Long phá kén huyết tinh báo động"],[2,226250719,226250719,"Tu La giả bại khích tướng dẫn rồng"]]],["Sáng Thế Tống Tử Thiên · Màn thứ ba: Tam Giới Thẩm Phán thần hạch rót nhi",226250719,226250719,[[1,226250719,226250719,"Tam Giới Thẩm Phán kiếm chém Kim Long"],[2,226250719,226250719,"Phản phệ lâm chung thần hạch nhập nhi"]]],["Sáng Thế Tống Tử Thiên · Màn thứ tư: Mười tám huyết phong Thần Giới viễn độn",226250719,226250719,[[1,226250719,226250719,"Thần huyết mười tám phong đưa con xuống hạ giới"],[2,226250719,226250719,"Loạn lưu cuốn giới Ngân Long khẽ tỉnh"]]]]},{"Tên":"Đấu 3","Thiên Tiền Sử":"Long Vương Truyền Thuyết Thiên Tiền Sử","Tiền sử":[["Long Vương Truyền Thuyết Thiên Tiền Sử · Màn thứ nhất: Long Thần nứt giới các tộc ly tán",-199999899,-39999899,[[1,-199999899,-199999899,"Sơn Long hóa lục mất tự do được phong vương"],[2,-99999899,-97008769,"Phí phí trí tuệ phản vượn hai tộc cùng suy"],[3,-59999899,-59998769,"Thúy điểu săn rồng chuốc lấy vây quét"],[4,-50999899,-50999899,"Sừng rồng hóa đao quát lui Dạ Xoa"],[5,-49999899,-49999899,"Thú Thần tranh giới chiến bại tách Kim Ngân"],[6,-39999899,-39999899,"Hình đao tỉnh huyết cứu nghĩa sĩ sống lại"]]],["Long Vương Truyền Thuyết Thiên Tiền Sử · Màn thứ hai: Hải Thần lưu trạch Thâm Uyên hưng khởi",16560101,106310101,[[1,16560101,16560101,"Cá voi nhỏ trốn thuyền cùng thoát cá mập hổ"],[2,26560101,26560101,"Kình Vương để lại châu đưa vợ con lánh họa"],[3,26580101,26580101,"Dựng Hải Thần Đảo dời cây gọi thụ linh"],[4,26580101,26580101,"Hải Thần ra lệnh thú giữ bầy nơi biển sâu"],[5,26580101,26580101,"Thần Giới chế mũ tặng tộc hộ hải"],[6,63460114,63560113,"Nuốt năng lượng tạo tộc ẩn nấp mặt tối vũ trụ"],[7,63560114,63560114,"Đoạt Liệt Uyên Kích các lãnh chúa thần phục"],[8,86310101,86310101,"Va chạm lục địa nghe thần ý ngừng can thiệp"],[9,106310101,106310101,"Hải nạn cầu sinh mở ra Bản Thể"]]],["Long Vương Truyền Thuyết Thiên Tiền Sử · Màn thứ ba: Song Vương tạo giới hai nước dời lục",126310101,126551231,[[1,126310101,126310101,"Nhận thác xuống hạ giới ngầm bảo vệ Vũ Đồng"],[2,126310101,126310101,"Giữ tổ hộ con dẫn uyên làm bù"],[3,126440101,126440101,"Mở rộng ngoại thành thành cũ thành viện"],[4,126440101,126440101,"Quyến luyến nhân gian tiểu giới xây nhà"],[5,126450101,126451231,"Tàn quân Thiên Đấu vượt biển chiếm lục địa mới"],[6,126460101,126551231,"Tinh La dời lục Nhật Nguyệt thống nhất đất cũ"]]],["Long Vương Truyền Thuyết Thiên Tiền Sử · Màn thứ tư: Phong uyên lập quân ngầm đắp nền thành",163460114,226460808,[[1,163460114,163470113,"Hợp quân đẩy lui Thâm Uyên phong đường lập thủ"],[2,163560114,163570113,"Đánh lâu nhận biết ma mang tinh chống nhập"],[3,166460504,166460504,"Học viện bỏ ghế giữ vững trung lập"],[4,196450612,196450612,"Xây nơi trú ẩn tầng sâu phòng trọng pháo"],[5,196450617,199450616,"Bại trận lập ước xây dài giam thú"],[6,196460809,226460808,"Ba nghìn năm cùng xây thành ngầm"]]],["Long Vương Truyền Thuyết Thiên Tiền Sử · Màn thứ năm: Duyên cũ cô đảo dị tộc di cư",216441230,216490205,[[1,216441230,216441230,"Thất Quái thám đảo mất thân lưu hồn"],[2,216470714,216470714,"Thiếu nữ hái nấm cho khỉ nhỏ ăn"],[3,216470813,216470815,"Thiên thạch hủy nhà cự viên cứu cô nhi"],[4,216470813,216470912,"Nhà gỗ lưu chữ lầm biệt hủy nhà"],[5,216470918,216470918,"Sáu ngày về nhà một mình nuôi Tư Thái"],[6,216480105,216480105,"Các tộc hợp lực tạo Bảy Thần Châu"],[7,216490105,216490105,"Song tinh va chạm nứt giới mất quê"],[8,216490205,216490205,"Tìm nham giữ mạng ước giữ Hỏa Ngục"]]],["Long Vương Truyền Thuyết Thiên Tiền Sử · Màn thứ sáu: Ác đồng minh vực khe hở tình song phượng",225120217,225471202,[[1,225120217,225180217,"Trẻ bị bỏ rơi tỉnh Minh Vực tàn sát cô nhi viện"],[2,225180217,225180224,"Thành phòng chôn xác bảy ngày phục sinh"],[3,225180225,225370224,"Ẩn giết thôn biển tàn sát thành vượt cảnh"],[4,225200910,225320909,"Song phượng cùng lớn kế vị sinh hiềm khích"],[5,225271203,225471202,"Không cam lòng kém đệ bỏ đi xa cầu biến"],[6,225280826,225280826,"Giác hồn vẫn ở lại cứu người nghèo"],[7,225370225,225470224,"Ba cực hợp sát vẫn lưu họa Minh"],[8,225390104,225390104,"Huyết rồng nhập mực lưu uy khảo tâm"]]],["Long Vương Truyền Thuyết Thiên Tiền Sử · Màn thứ bảy: Kình Thiên thành danh Thánh Linh tế thế",225420910,225540909,[[1,225420910,225540909,"Thiếu niên vượt cảnh cuối cùng lâm Chuẩn Thần"],[2,225430826,225440909,"Đốt mạng cứu dịch tín ngưỡng quy về"],[3,225430910,225430910,"Một cái ôm nhìn nhầm cầu yêu thành oán"],[4,225440909,225440909,"Chị em mến Vân cuối cùng mỗi người đau lòng chia tay"],[5,225440910,225441009,"Mười sáu trận liên thắng hứa bảo vệ vợ"],[6,225440910,225440910,"Quang Ám tát Tháp chủ suýt nổi đại chiến"],[7,225441230,225441230,"Hai Quái ngã xuống dẫn tới sự báo thù nghiêm khắc của học viện"],[8,225460114,225470113,"Đổi máy dò chém Hoàng chặn đứng tai họa ngầm"]]],["Long Vương Truyền Thuyết Thiên Tiền Sử · Màn thứ tám: Trăm năm lầm yêu giữ bạn chẳng đổi",225461114,225640910,[[1,225461114,225461114,"Cố chấp lầm yêu đôi lứa chia lìa"],[2,225461115,225461115,"Đến muộn tiệc cưới một mình nuốt tình cũ"],[3,225461215,225461215,"Hải Thần Duyên ngày xưa quang ám kết đôi"],[4,225461216,225561215,"Nghe tin cưới bế quan mười năm đăng cực"],[5,225470220,225470220,"Tiên thảo Băng Hỏa hủy dây leo hiểm"],[6,225471202,225471202,"Về nhà thắng đệ lại bỏ chức Tháp"],[7,225471207,225471207,"Tinh luyện tụ biến chế đạn rồi phong nghiên cứu"],[8,225481202,225481202,"Gặp Hàn Vận định tình vượt cực hạn"],[9,225640910,225640910,"Khuyên thêm thê nối dõi Vân Minh từ chối phân tâm"]]],["Long Vương Truyền Thuyết Thiên Tiền Sử · Màn thứ chín: Song long đua tài song kiếm chia đường",225690106,226460201,[[1,225690106,225690106,"Song long tranh đua lập lời thề thợ rèn"],[2,225701212,225701229,"Mười tám ngày giữ cửa phá cách vào Quái Vật"],[3,225701229,226051228,"Viện trưởng thành muộn tự luyện giáp bốn chữ"],[4,225770220,225770220,"Gia tư cầu được U Minh bản mệnh"],[5,225770715,225960714,"Khắp lục cầu đạo thăng Cực Hạn"],[6,225850823,226460201,"Trường thủ Tuyết Lĩnh từ binh lĩnh quân"],[7,225860122,225860122,"Song kiếm sơ hợp lật bại đẩy lùi Quỷ"],[8,225860123,226460122,"Nhận vị Huyết Nhất tám lần thám Thâm Uyên"],[9,225860123,225860123,"Kiếm tình tương khắc tới doanh đi xa"]]],["Long Vương Truyền Thuyết Thiên Tiền Sử · Màn thứ mười: Kỳ Lân cầu mạnh Huyết Ma nuốt hồn",225870118,226480802,[[1,225870118,225940117,"Ngưỡng mộ bạn nhỏ khổ đuổi mất chừng mực"],[2,225890106,226090105,"Công độc thành thợ rèn phá cách nhập viện"],[3,225940118,225970117,"Sau độc Kỳ Lân tỉnh Quái viện thu nhận"],[4,225950612,225950612,"Kình Thiên áp côn lưu sợ hãi trì hoãn thăng cấp"],[5,225961114,225961116,"Thiên Hải bình chiến xung giới chung quy vô lộ"],[6,225980803,225980803,"Thọ ơn rời viện lòng thương chẳng đổi"],[7,225980803,226480802,"Tích tu lưu pháp đợi sát na thần cảnh"],[8,225990715,226010714,"Kết hôn muộn được con kế vị tộc"],[9,226020118,226100117,"Tám năm vượt cảnh giới hận cũ chẳng tiêu"],[10,226030803,226480802,"Nuốt hồn thành nghiện đồng tử theo tà"]]],["Long Vương Truyền Thuyết Thiên Tiền Sử · Màn thứ mười một: Tìm mẹ báo thù di họa ba đời",226060411,226470220,[[1,226060411,226460410,"Thiên Sứ chỉnh quân tinh binh giữ Nam"],[2,226060715,226200714,"Mãn hồn ấu tử nuôi làm người nối dõi"],[3,226070118,226100117,"Tìm con gãy chân mong về ba năm"],[4,226070119,226070119,"Trừ Huyết Ma chưa dứt huyết chú"],[5,226070410,226130409,"Pháp đao ngưng cô nhi sáu tuổi thức tỉnh"],[6,226070626,226070626,"Nhà họ Dư tư rèn kết giao Chấn Hoa"],[7,226080220,226470219,"Cơ giáp bạn thuở nhỏ thành trụ cột đế quốc"],[8,226100118,226100221,"Về muộn ba ngày mẹ mất tra thù"],[9,226100221,226100221,"Báo thù cho mẹ đánh gãy chân dẫn chết đầu thú"],[10,226100221,226470220,"Tiếc tài miễn chết giam giữ ba mươi bảy năm"],[11,226100222,226100222,"Ép dời tránh thù trái lại đứt tin tức"]]],["Long Vương Truyền Thuyết Thiên Tiền Sử · Màn thứ mười hai: Quân lữ cầu biến rèn đạo thành danh",226100226,226450611,[[1,226100226,226270225,"Giấu tên tòng quân lập công đoạt đích"],[2,226100904,226101001,"Mục Dã chịu cực huấn nhị giác"],[3,226120214,226120214,"Thất tình rời tông gia nhập Đường Môn"],[4,226120626,226310625,"Ngàn lần thử thiên rèn cuối cùng thành Thần Tượng"],[5,226130103,226130103,"Vân du nhặt trẻ mồ côi thu làm môn hạ"],[6,226140109,226140109,"Bạn cũ đồng đạo mỗi người chọn người mình yêu"],[7,226141204,226341203,"Ưu tiên huynh trưởng đệ trễ hồn đi đường lệch"],[8,226150612,226450611,"Tìm thần mấy chục năm sơ ngưng vị"],[9,226161115,226401114,"Phong Lâm khổ luyện đoạt hắc giáp"],[10,226170114,226170114,"Thánh ca lâm nạn cứu cả nhà họ Lý"]]],["Long Vương Truyền Thuyết Thiên Tiền Sử · Màn thứ mười ba: Hồn linh bị trói gia sự dần nổi",226170220,226471201,[[1,226170220,226170220,"Mười một cường giả bắt Lôi Đằng lập ước"],[2,226170220,226470219,"Khóa tu trái hẹn Lôi Đằng chờ thời cơ"],[3,226171202,226171202,"Nhận tài trợ của tháp kết duyên giảng dạy"],[4,226171202,226171202,"Mị hoặc đùa giỡn người bị trách thoái chức"],[5,226180105,226180105,"Sư huynh điểm ngộ bế thất chuyên thương"],[6,226200103,226260102,"Phụng mệnh nhập học lòng lạnh nảy tình"],[7,226200713,226200713,"Phân tách ma chủng ném về Đấu La"],[8,226200714,226220113,"Du lịch chưa mãn dắt người yêu về"],[9,226220113,226250112,"Ma biến bị ngăn giữ tình thành hôn"],[10,226221202,226471201,"Độc Giác song tử nhận tài trợ thành Phong Hào"],[11,226230719,226230719,"Sự cố dược vật đứt đường sinh nở"]]],["Long Vương Truyền Thuyết Thiên Tiền Sử · Màn thứ mười bốn: Thần Giới đưa con Ngạo Lai thu dưỡng",226240719,226310111,[[1,226240719,226250718,"Thiết kế bị dòm ngó dắt vợ lánh về Ngạo Lai"],[2,226241207,226241207,"Nguyên trận đời đầu mất khống mất thân nhân"],[3,226250103,226250103,"Long Băng bầu bạn hưởng cơm nhà"],[4,226250112,226310111,"Thủ hộ thành đạo trong nhà tạm yên"],[5,226250719,226250719,"Kim Vương lâm tử rót vào thân trẻ"],[6,226250719,226250719,"Mười tám phong ấn đưa con xuống nhân gian"],[7,226250719,226250719,"Tiếng sóng báo tên nhặt trẻ thơ"]]],["Long Vương Truyền Thuyết Thiên Tiền Sử · Màn thứ mười lăm: Thiên Băng bi duyên các nhà kế truyền",226260103,226480107,[[1,226260103,226260103,"Từ chối làm gián điệp Long Băng đỡ đòn chết"],[2,226260412,226460411,"Dược liệu trăm năm tích tụ luyện thể tiên thiên"],[3,226260719,226260719,"Cầu thần không ứng dời thú vào giới"],[4,226260901,226340831,"Mộ Hi cầm chùy tám năm phá nhị cấp"],[5,226270222,226270222,"Hứa hẹn hồi sinh chồng Ma Kình theo tà"],[6,226270718,226270718,"Vị diện sụp đổ cô nhi gánh đau"],[7,226270813,226270813,"Sa khách nhận tài trợ ký vào ước tháp"],[8,226280108,226480107,"Giấu thân lập công chịu áp lực hải quân"]]],["Long Vương Truyền Thuyết Thiên Tiền Sử · Màn thứ mười sáu: Thiếu niên mài nghệ họa cũ chưa tan",226280902,226401211,[[1,226280902,226400901,"Tiếng búa cha nghiêm rèn nên thiên tài"],[2,226281129,226401128,"Thiếu nữ không hồn lực học thành bình luận viên nổi tiếng"],[3,226290103,226290103,"Đấu khải thăng cấp khắc ghi người thương"],[4,226290105,226290105,"Thí nghiệm bắt thú làm sâu thêm suy vong"],[5,226290719,226290719,"Linh rèn thành công lưu ám thương"],[6,226300827,226300827,"Cưỡng ép hấp thu bất khuất trái lại mất mạng"],[7,226301212,226401211,"Kịch thống luyện Sơn Long lục hoàn dần chậm"]]]],"Chính truyện":[["Ngạo Lai Đồng Niên Thiên · Màn thứ nhất: Ngân thú phá hồ dẫn chúng ra rừng",226310101,226340721,[[1,226310101,226310101,"Ngân thú phá hồ dẫn chúng ra rừng"],[2,226310719,226310719,"Lam Ngân thức tỉnh vân vàng âm thầm biến đổi"],[3,226310720,226310720,"Tiết đầu bị lạnh nhạt chặn kẻ gian cứu Na Nhi"],[4,226310720,226310720,"Tra không ra tung tích giữ lại làm muội muội"],[5,226310720,226330719,"Muội không Võ Hồn được huynh bảo vệ đi học"],[6,226310721,226310722,"Ngàn búa qua thử thách thần lực tự lành"],[7,226310722,226340721,"Ba năm khổ luyện rèn đúc tích vốn hồn linh"],[8,226311203,226311203,"Mẹ Tạ Giải đợi chồng không tới ngậm lệ qua đời"],[9,226320715,226320715,"Ác Ma Chi Môn xâm lấn gia tộc Vân Minh phong lui"],[10,226320715,226320715,"Hỏi được con gái có thể phong ấn liền tự sát"]]],["Ngạo Lai Đồng Niên Thiên · Màn thứ hai: Đốt hạch tuẫn thê phong tu giữ mạng",226320715,226470720,[[1,226320715,226320715,"Đốt hạch tuẫn thê phong tu giữ mạng"],[2,226320721,226470720,"Võ Hồn cửa nhận sói mở đường triệu hồi"],[3,226321202,226351201,"Đao ý nhập hồn khiêm tốn giấu mũi nhọn"],[4,226330603,226371202,"Học sinh ưu tú vào nội viện ham giết bị đuổi"],[5,226330901,226340831,"Trái giáo án xung đột gãy chân điều xuống trung cấp"],[6,226340721,226340722,"Gom đủ vốn hồn đêm tu phá mười cấp"],[7,226340723,226340723,"Ba vạn rút trúng rắn cỏ thứ phẩm"],[8,226340723,226340723,"Đón nhận rắn cỏ vân vàng lại hóa hình"],[9,226340723,226340723,"Dây lam chịu kéo thầy thắp lại hy vọng"]]],["Ngạo Lai Đồng Niên Thiên · Màn thứ ba: Na Nhi để lại mặt dây rời nhà huynh tìm khắp",226340724,226470807,[[1,226340724,226340731,"Na Nhi để lại mặt dây rời nhà huynh tìm khắp"],[2,226340724,226360723,"Về tộc thức tỉnh Võ Hồn bái sư Các chủ"],[3,226340724,226340724,"Phong thân nhập nhân gian tách ra hồn Na Nhi"],[4,226340724,226340724,"Cược bỏ muội muội Na Nhi nhận lời hộ huynh"],[5,226340731,226340731,"Dây dài thắng đao lại đo lực ngàn cân"],[6,226340731,226340801,"Năm giờ rèn bạc huyết tế sơ thành"],[7,226340801,226340804,"Bạc máu thành búa tam điệp được đôi vòng"],[8,226340808,226470807,"Vạn đao chém biển luyện Phân Giới"],[9,226340830,226340830,"Cha vì tiền đồ con nhận lời người cũ"]]],["Đông Hải Nhập Học Thiên · Màn thứ nhất: Độc thân tới Đông Hải vào lớp năm",226340831,226340902,[[1,226340831,226340831,"Một mình tới Đông Hải lần theo giấy tìm xe trường"],[2,226340831,226340831,"Học tỷ dẫn đường một mình vào lớp năm"],[3,226340831,226340831,"Chăn thêu bị nhục hai quyền đánh bay bạn cùng phòng"],[4,226340831,226340831,"Bồi thường hẹn đấu bánh bao giải oán cũ"],[5,226340831,226340831,"Trầm Ngân song khảo chín tuổi lên nhị cấp"],[6,226340901,226340901,"Thầy lạnh lớp năm định chí cường giả sáu năm"],[7,226340901,226340901,"Chủy kích vảy vàng phản quyền lại thắng Tạ"],[8,226340902,226340902,"Tiết đầu liên thắng song chùy phá lao đá"],[9,226340902,226340902,"Song chủy phá chùy định đêm tập lên lớp"],[10,226340902,226340902,"Trao huy nhận sắt mượn nhẫn có máy liên lạc"]]],["Đông Hải Nhập Học Thiên · Màn thứ hai: Cổ Nguyệt vào lớp ba bạn hợp luyện",226340903,226341130,[[1,226340903,226340903,"Chặn cửa ép đấu Tạ rút chủy giải vây thành bạn"],[2,226340903,226340903,"Chạy mang tạ gặp Cổ Nguyệt sáu tố thắng Tạ"],[3,226340903,226340903,"Trường Không cúi mình làm học tịch cho tân sinh"],[4,226340903,226340903,"Cổ Nguyệt bảo vệ đội ba người cùng vào tập tối"],[5,226340903,226340903,"Điệp chùy gãy kiếm ba người định dự thi"],[6,226340904,226340910,"Đo tinh thần chia tập khổ luyện tròn một tuần"],[7,226340910,226340910,"Âm Mộng tỏ tình trước Mộc Tử nhận gắn bó"],[8,226340911,226340911,"Ngày nghỉ luyện điệp chùy giao đơn đầu tiên"],[9,226340912,226341126,"Ba bạn hợp luyện trưởng thành chuẩn bị lên lớp"],[10,226341130,226341130,"Làm lại nghề thiết kế để lại vốn đi xa"]]],["Đông Hải Nhập Học Thiên · Màn thứ ba: Quyền phá tiền phong trận đầu thắng lớp bốn",226341203,226341206,[[1,226341203,226341203,"Quyền phá tiền phong trận đầu thắng lớp bốn"],[2,226341203,226341203,"Tiệm thịt bò nghe chuyện buồn ba bạn bỏ ngăn cách"],[3,226341203,226341203,"Bảo vệ tiệm không địch lại vết thương chủy lại kích vảy vàng"],[4,226341203,226341203,"Thử chủy dẫn vảy vẫn khó biết bản nguyên"],[5,226341204,226341204,"Ném bạn mượn băng phá từng bước trận phi ưng"],[6,226341204,226341204,"Hai kiếm lui Quang Tiêu bảo vệ cổng trường"],[7,226341204,226341204,"Mơ thấy rồng phong ấn nhận hạn sinh tử nửa năm"],[8,226341205,226341205,"Hỏi giá quả lại thắng trận thứ ba"],[9,226341206,226341206,"Xem đồ đấu giá tra quả nhịn khiêu khích hai hoàn"],[10,226341206,226341206,"Chuẩn thi nhận thư cha bão hoãn thi đấu"]]],["Đông Hải Nhập Học Thiên · Màn thứ tư: Nửa giờ thiên rèn mượn vật liệu đón Long quan",226341206,226341213,[[1,226341206,226341206,"Nửa giờ thiên rèn mượn vật liệu đón Long quan"],[2,226341206,226341206,"Mưa gió uống ba vật nén đau mở phong ấn"],[3,226341206,226341212,"Phá phong đầu hút tinh hoa Kim Long"],[4,226341212,226341212,"Mất liên lạc trở về bổ sung chiến đội"],[5,226341212,226341212,"Kim trảo phá dung hợp gây trọng thương"],[6,226341212,226341212,"Sau khi cứu chữa tự kiểm điểm việc mất khống chế"],[7,226341212,226341212,"Mượn sự cố sân đấu đề xướng lớp đặc biệt"],[8,226341213,226341213,"Mười giây kim trảo thử ra giới hạn"],[9,226341213,226341213,"Chạy sáng quen Âu Dương Tử Hinh"]]],["Đông Hải Linh Ban Thiên · Màn thứ nhất: Lên lớp lập Linh Ban ký ở lại trường",226341213,226341224,[[1,226341213,226341213,"Lên lớp lập Linh Ban ký ở lại trường"],[2,226341214,226341214,"Đấu khải mở mắt roi dạy phá chiêu"],[3,226341214,226341223,"Mười ngày roi dạy mài nền tảng"],[4,226341223,226341223,"Quyền nát máy đo chấn động đồng môn"],[5,226341223,226341223,"Giải thích huyết mạch tạm nhận khảo hạch"],[6,226341223,226341223,"Thiên rèn thép tinh tích lũy trả nợ"],[7,226341223,226341223,"Hai thầy cùng dạy phá lệ cũ"],[8,226341223,226341223,"Sư tỷ hỏi rèn dần tan hiềm khích"],[9,226341223,226341223,"Long uy thiện ác chuyển thành tăng phúc"],[10,226341224,226341224,"Cộng tu hưởng lợi mọc vảy đen"],[11,226341224,226341224,"Lần đầu vào Thăng Linh Đài cảm thụ hơi thở cỏ"]]],["Đông Hải Linh Ban Thiên · Màn thứ hai: Ưng kích chọc đàn chim dẫn đầu rút lui",226341224,226401223,[[1,226341224,226341224,"Ưng kích chọc đàn chim dẫn đầu rút lui"],[2,226341224,226341224,"Ẩn dao giết chuột tránh ma thụ"],[3,226341224,226341224,"Ma Chu phục sát dẫn tới cấp cứu"],[4,226341224,226341224,"Mượn lá rụng thoát gấu tinh thể vồ đánh"],[5,226341224,226341224,"Long uy cứu bạn vuốt vàng phá sọ"],[6,226341224,226341224,"Ba người chặt cổ gấu bị kết tinh hóa"],[7,226341224,226341224,"Đẫm máu giữ bạn cùng nhau trở về"],[8,226341224,226341225,"Kim Quang lên trăm năm Quấn Quanh biến đổi"],[9,226341224,226401223,"Học phí bị cướp chuyển Hoàng Gia khổ đuổi Long"],[10,226341225,226341225,"Tổng kết hạ nhiệt kiêu ngạo học bù môn Hồn thú"]]],["Đông Hải Linh Ban Thiên · Màn thứ ba: Ba tháng hợp luyện mài thành tiểu đội",226341225,226470116,[[1,226341225,226350324,"Ba tháng hợp luyện mài thành tiểu đội"],[2,226341230,226341230,"Gia tộc ngầm hợp tác giữ đảo lưu tình"],[3,226350106,226390105,"Không chịu sắp xếp chọn bạn tới Sử cầu học"],[4,226350117,226470116,"Mười hai năm khổ nghiên cuối cùng bị diệt khẩu"],[5,226350324,226350324,"Cuối kỳ định thi Thăng Linh bạo động"],[6,226350325,226350327,"Ba ngày rèn giáp được tặng thẻ vào cửa"],[7,226350327,226350328,"Tinh Luân lộ diện lấy thêm suất vào"],[8,226350328,226350328,"Bạo động khai thi hợp kích đẩy lui địch"],[9,226350328,226350328,"Năm người khống trường phá Ma Chu"],[10,226350328,226350328,"Tơ độc thu linh ngộ ra đường mới"]]],["Đông Hải Linh Ban Thiên · Màn thứ tư: Cổ Nguyệt dụ mâu phá Băng Trượng",226350328,226350404,[[1,226350328,226350328,"Cổ Nguyệt dụ mâu phá Băng Trượng"],[2,226350328,226350328,"Dẫn chim chạy sư tử cuối cùng gặp Khủng Trảo"],[3,226350328,226350328,"Áo giáp giữ đầu nhận điểm cao"],[4,226350328,226350328,"Hỏi sức chứa mưu tính một hoàn thăng linh"],[5,226350329,226350329,"Tổng kết nhắc nhở bình an là trên hết"],[6,226350401,226350401,"Hợp kích thử kiếm dung hợp đột ngột mất"],[7,226350403,226350403,"Vì bạn cũ bỏ cộng tu rời trường"],[8,226350403,226350403,"Học tỷ an ủi nỗi sầu ly biệt gặp anh em nhà Hứa"],[9,226350403,226350403,"Ba người ôn thi Cổ Nguyệt hiện ánh tím"],[10,226350404,226350404,"Anh Hùng Điện gồng gánh qua hai ải"]]],["Đông Hải Linh Ban Thiên · Màn thứ năm: Hai người chọn Đường Môn Cổ Nguyệt từ chối lời mời",226350404,226350428,[[1,226350404,226350404,"Hai người chọn Đường Môn Cổ Nguyệt từ chối lời mời"],[2,226350405,226350405,"Kỳ nghỉ đồng hành truyền công trên tàu"],[3,226350405,226350411,"Hộ pháp sâu dời ghế vào tĩnh thất"],[4,226350411,226350411,"Thiên Đấu viếng mộ thấy nét dịu dàng"],[5,226350412,226350426,"Nửa tháng dẫn tử khí luyện mắt"],[6,226350426,226350426,"Chính thức nhập môn đo rõ sức chịu đựng"],[7,226350427,226350427,"Đấu giá thẻ được Long Quả thấy Đấu khải"],[8,226350428,226350428,"Thiên Sương chế Ma Hổ tích linh ngàn năm"],[9,226350428,226350428,"Chém Độc Trư diễn biến Sương Ngân"],[10,226350428,226350428,"Bị vây u ám chạm cỏ dò địch"]]],["Đông Hải Linh Ban Thiên · Màn thứ sáu: Bạch kiếm phá Ma Viên lỡ lấy linh",226350428,226350607,[[1,226350428,226350428,"Bạch kiếm phá Ma Viên lỡ lấy linh"],[2,226350428,226350428,"Kim Quang vá nứt canh đến khi tỉnh"],[3,226350428,226350504,"Một tuần điều dưỡng thật sự lên ngàn năm"],[4,226350505,226350507,"Về thành thiên rèn lại vào minh tưởng sâu"],[5,226350506,226350506,"Chuyển lớp được thử ở lại một tháng"],[6,226350507,226350507,"Hoàn tím hộ bạn mới thắng đôi"],[7,226350507,226350507,"Lam Đồng nhị phẩm được phong tứ cấp"],[8,226350507,226350507,"Tinh tỏa ban đêm lần đầu hiện uy"],[9,226350507,226350507,"Dụ trảo giấu chưởng thắng thầy hạn hoàn"],[10,226350508,226350607,"Một tháng rèn luyện trả nợ định giải song tuyến"]]],["Đông Hải Linh Ban Thiên · Màn thứ bảy: Tới Thiên Hải ngủ dậy phá mười bảy",226350608,226350610,[[1,226350608,226350608,"Tới Thiên Hải ngủ dậy phá mười bảy"],[2,226350608,226350608,"Hiệp hội rèn trước giải giảng ba ải"],[3,226350609,226350609,"Cá khô kết bạn với tiểu ham ăn"],[4,226350609,226350609,"Biểu diễn lôi quang mở chí nội viện"],[5,226350609,226350609,"Cùng ăn đại tiệc vì hóa đơn mà rạn nứt"],[6,226350609,226350609,"Không tiền ở lại quán rửa bát chờ chuộc"],[7,226350610,226350610,"Bách rèn nộp trước chấn động ban giám khảo"],[8,226350610,226350610,"Sân đấu tranh hóa đơn Diệp muốn dự thi"],[9,226350610,226350610,"Long uy áp sát giành thắng đầu"],[10,226350610,226350610,"Tỏ yếu tập kích bất ngờ thắng vòng đầu đồng đội"]]],["Đông Hải Linh Ban Thiên · Màn thứ tám: Không phục thua ăn tự sáng tạo đại ăn",226350610,226350612,[[1,226350610,226350610,"Không phục thua ăn tự sáng tạo đại ăn"],[2,226350611,226350611,"Cùng chùy cộng hưởng giúp Hi thiên rèn"],[3,226350611,226350611,"Tinh Kiếm phá trảo cá nhân bị loại"],[4,226350611,226350611,"Sau thương rút kinh nghiệm rút khỏi vòng rèn cuối"],[5,226350611,226350611,"Bánh bao thịt tạ lỗi nối lại tình bạn"],[6,226350612,226350612,"Khống Hạc dẫn lực bù cận chiến"],[7,226350612,226350612,"Bạn cũ khuyên về khó giải khúc mắc"],[8,226350612,226350612,"Trả giá cao chiêu mộ giữ vững sư môn"],[9,226350612,226350612,"Vượt qua ám khảo thầy trò bàn đường đi"],[10,226350612,226350612,"Ba đường hợp kích Long Trảo phá thuẫn"]]],["Đông Hải Linh Ban Thiên · Màn thứ chín: Liên thắng mài công cùng lập chí Đấu khải",226350612,226460131,[[1,226350612,226350615,"Liên thắng mài công cùng lập chí Đấu khải"],[2,226350616,226350616,"Mượn trận đấu đòi suất Nội viện"],[3,226350616,226350616,"Băng Sâm mất kiểm soát xả thân hộ bạn"],[4,226350616,226350616,"Kiếm giận áp đảo hai viện trưởng"],[5,226350616,226350616,"Thiên Băng hiện thân lâm trận tấn Thánh"],[6,226350616,226350616,"Đốt mệnh quang dũ hai thầy hộ về"],[7,226350616,226350618,"Ba ngày canh giường chờ song tỉnh"],[8,226350618,226350618,"Sau thương dừng thi xem lại phụ tải"],[9,226350618,226381225,"Ba năm khổ luyện lớp ẩn tích công"],[10,226360201,226460131,"Giả làm Tà thần bày cục Huyết Hà"]]],["Đông Hải Linh Ban Thiên · Màn thứ mười: Chiêu đao nhập quân thua mãi vẫn chiến",226360410,226460409,[[1,226360410,226460409,"Chiêu đao nhập quân thua mãi vẫn chiến"],[2,226370721,226370721,"Liên bang quét bắc thú băng suy tàn"],[3,226370928,226370928,"Vách kép nhà cũ nhặt huy hiệu lưu manh mối"],[4,226371123,226401122,"Sau sáu mươi bốn mạnh khổ tu lại dự giải"],[5,226371203,226381202,"Ở lâu Thăng Linh ngược sát gây thương tích"],[6,226371228,226371228,"Mộ cung cấp khoáng quý thử rèn lưu kỹ"],[7,226380105,226380105,"Bỏ cũ kế thừa giáp mở đường cường công"],[8,226381203,226381203,"Song rìu quét biển thành lợi khí của Tháp"],[9,226381225,226381225,"Tích công đổi thuốc thăng nhiệm cấp năm"],[10,226381225,226381225,"Viện trưởng cho đi hẹn về giảng bài"]]],["Đông Hải Linh Ban Thiên · Màn thứ mười một: Cầu giữ không thành biết phải buông tay",226381225,226381228,[[1,226381225,226381225,"Cầu giữ không thành biết phải buông tay"],[2,226381226,226381226,"Thi cuối kỳ dò sư tử chờ đêm đặt phục"],[3,226381226,226381226,"Liên khống diệt sư tử ngầm lấy linh lực"],[4,226381226,226381227,"Phá nỗi sợ cũ Khủng Trảo hợp lực giết gấu"],[5,226381227,226381227,"Chưởng cốt dung huyết Kim Trảo kéo dài mũi nhọn"],[6,226381227,226381227,"Ra khoang an ủi bạn thi cuối kỳ qua ải"],[7,226381227,226381227,"Phòng tối vuốt bạc xem tin các phương"],[8,226381228,226381228,"Ơn thầy lúc biệt chừa sẵn đường lui"],[9,226381228,226381228,"Từ biệt hai vị học tỷ"],[10,226381228,226381228,"Thầy Mang chỉ hướng thành lớn tìm người thân"]]],["Tân Sinh Đấu Khải Thiên · Màn thứ nhất: Rời biển đi xe lần đầu tới Sử Thành",226381229,226390104,[[1,226381229,226381229,"Rời biển đi xe lần đầu tới Sử Thành"],[2,226381229,226381229,"Tiếc tiền chênh lệch lấy vé chờ đấu giá"],[3,226390101,226390101,"Đấu giá vượt dự kiến mua đằng định hiểm"],[4,226390101,226390104,"Tắm thuốc tứ linh phá phong ấn thứ hai"],[5,226390103,226390104,"Thà bỏ thi giữ nhau cuối cùng được nới cơ hội"],[6,226390103,226390103,"Vì đồ đệ về viện quỳ dài thỉnh tội"],[7,226390104,226390104,"Tỉnh dậy vội ăn đi cửa bên chạy thi"],[8,226390104,226390104,"Huyết vàng hộ đội đè Hắc Long"],[9,226390104,226390104,"Trường sao gặp Tê Giác đầm lầy bị phá"],[10,226390104,226390104,"Hoàng Kim Long Thể phá giáp Tê Giác"]]],["Tân Sinh Đấu Khải Thiên · Màn thứ hai: Kim trảo đỡ lưỡi cõng bạn qua cửa",226390104,226390104,[[1,226390104,226390104,"Kim trảo đỡ lưỡi cõng bạn qua cửa"],[2,226390104,226390104,"Song chủy triển kỹ tinh trượng thuật dị"],[3,226390104,226390104,"Tam quyền thử lực kim trảo kinh lão"],[4,226390104,226390104,"Lục nguyên hoa hiện cự độc nhập viện"],[5,226390104,226390104,"Lưỡng quan phán linh án nộ tục khảo"],[6,226390104,226390104,"Nhất nhân đại cật tứ đội mãn phân"],[7,226390104,226390104,"Xả nhược thủ phân bảo tồn thể năng"],[8,226390104,226390104,"Hao tuyết tàng trảo cận thân chế thắng"],[9,226390104,226390104,"Phân thân hao tán bại cường địch"],[10,226390104,226390104,"Băng phong phân tập nhiễu quá Sư Ngao"]]],["Tân Sinh Đấu Khải Thiên · Màn thứ ba: Tinh tỏa hạ chùy khéo thắng thủy tinh",226390104,226390104,[[1,226390104,226390104,"Tinh tỏa hạ chùy khéo thắng thủy tinh"],[2,226390104,226390104,"Trưởng lão mật nghị nâng cao cửu khảo"],[3,226390104,226390104,"Dưỡng lực thám cốc nhận song cường"],[4,226390104,226390104,"Nhập động hợp kích chế ấu Thụy Thú"],[5,226390104,226390104,"Xả cốt lưu ấu đồng ngôn bất hối"],[6,226390104,226390104,"Sinh tồn giả đề tâm tính chân quan"],[7,226390104,226390104,"Ngũ thập cửu phân tái tranh đồng lưu"],[8,226390104,226390104,"Hồn kiệt huyết tục sơ xung Linh Rèn"],[9,226390104,226390104,"Huyết chú song chùy Linh Rèn công thành"],[10,226390104,226390104,"Nhận hạ đồ tôn sư đồ quy gia"]]],["Tân Sinh Đấu Khải Thiên · Màn thứ tư: Chịu hướng Thái Lão nhận lỗi",226390104,226390106,[[1,226390104,226390104,"Chịu hướng Thái Lão nhận lỗi"],[2,226390105,226390105,"Thập lục hắc màn bổ vượng khí huyết"],[3,226390105,226390105,"Công độc chú sách lạc cước phá túc"],[4,226390105,226390105,"Phong thủy tảo tràng phân công tu xá"],[5,226390105,226390105,"Miễn phí mạt xan cật kinh toàn viện"],[6,226390105,226390105,"Mãi ba sách hiệu phản ngộ chấp pháp"],[7,226390105,226390105,"Thiên Sứ thành hình xuất quan quy hiệu"],[8,226390105,226390105,"Thiên Phượng xuất diện cự tuyệt tranh đồ"],[9,226390106,226390106,"Viện trưởng thân đới tân sinh ban"],[10,226390106,226390106,"Thủ khóa minh quy cấp phó Đấu khải"]]],["Tân Sinh Đấu Khải Thiên · Màn thứ năm: Bán rèn đổi cơm kết giao Nguyên Ân",226390106,226390107,[[1,226390106,226390106,"Bán rèn đổi cơm kết giao Nguyên Ân"],[2,226390106,226390106,"Phong lão thử rèn cường yêu nhập hội"],[3,226390106,226390106,"Chuyên thất khai rèn thủ đơn giao ngân"],[4,226390106,226390106,"Cự Viên chàng thoái đổ môn Thiên Sứ"],[5,226390106,226390106,"Dao cáo sư môn Linh Rèn thành tựu"],[6,226390106,226390106,"Đính phiếu từ chức dục hộ ái đồ"],[7,226390106,226390106,"Tân công độc nhập tịch các định lộ"],[8,226390107,226390107,"Tiên nhiệm rèn ủy phân đội tranh ban"],[9,226390107,226390107,"Giả ngây dụ địch ám tuyến hợp sát"],[10,226390107,226390107,"Quan bình khán trọng lãnh tụ khí chất"]]],["Tân Sinh Đấu Khải Thiên · Màn thứ sáu: Ám liêm truy trảm lộ địch bốn hoàn",226390107,226390107,[[1,226390107,226390107,"Ám liêm truy trảm lộ địch bốn hoàn"],[2,226390107,226390107,"Mượn hỏi bảng xếp hạng để Dương dẫn đội"],[3,226390107,226390107,"Liên công đánh tan chiến trận không gian"],[4,226390107,226390107,"Bạch Hổ lui Dương mọi người hộ pháp"],[5,226390107,226390107,"Cận chiến ngàn cân chấn nát Ma Liêm"],[6,226390107,226390107,"Bão nguyên tố vây bại Bạch Hổ"],[7,226390107,226390107,"Bốn người kiêm nhiệm bảy chức vụ lớp"],[8,226390107,226390107,"Thiên sứ vào ở Nguyên Ân dọn đi"],[9,226390107,226390107,"Lấy lui làm tiến điều về Sử Thành"],[10,226390107,226390107,"Song thiết đổi thảo mỗi bên đều có mưu tính"]]],["Tân Sinh Đấu Khải Thiên · Màn thứ bảy: Bốn nghề hợp lớp chia nhóm cân bằng",226390108,226390112,[[1,226390108,226390108,"Bốn nghề hợp lớp chia nhóm cân bằng"],[2,226390108,226390108,"Từ chối lấy mười món rèn đổi lấy tăng cấp nhanh"],[3,226390108,226390108,"Nhìn trộm ban đêm hiểu lầm gây ra truy sát"],[4,226390108,226390108,"Làm rõ đánh nhau riêng phạt nặng lớp trưởng"],[5,226390109,226390109,"Bốn ủy viên lập mục tiêu Đấu khải"],[6,226390109,226390109,"Sư trưởng chuyển tới cho phép bái thầy mới"],[7,226390109,226390109,"Sửa cửa sổ xin lỗi vẫn bị từ chối"],[8,226390109,226390109,"Năm món rèn bao cơm chính thức bái sư"],[9,226390109,226390112,"Bản nguyên ôn dưỡng linh vật tấn tôn"],[10,226390110,226390110,"Xin nghỉ thay tu luyện sư tỷ vào lớp"]]],["Tân Sinh Đấu Khải Thiên · Màn thứ tám: Mượn thuốc phá mở phong ấn thứ ba",226390112,226390117,[[1,226390112,226390112,"Mượn thuốc phá mở phong ấn thứ ba"],[2,226390112,226390112,"Thực bổ phục nguyên làm kinh ngạc thầy mới"],[3,226390112,226390112,"Bên hồ giải tỏa học bù bài vắng"],[4,226390112,226390112,"Song Long cách không tranh giành sư môn"],[5,226390113,226390113,"Truyền chưởng Kinh Thiên thẻ cơm giải sầu"],[6,226390113,226390113,"Hợp chiến Trường Không lộ rõ ngăn cách"],[7,226390113,226390113,"Bắt tay cùng làm rèn đủ bốn vật liệu"],[8,226390113,226390113,"Nước sạch bị hắt giật mình từ chối giúp"],[9,226390113,226390117,"Vượt cấp học dung rèn khổ luyện hợp kim"],[10,226390117,226390117,"Ngọc Ngân khởi linh được tặng bí kíp"]]],["Tân Sinh Đấu Khải Thiên · Màn thứ chín: Đền sắt lộ huy hiệu dẫn tới giám ngân",226390117,226390125,[[1,226390117,226390117,"Đền sắt lộ huy hiệu dẫn tới giám ngân"],[2,226390117,226390117,"Truyền nhầm quan hệ chọc giận đồng bạn"],[3,226390118,226390118,"Đổi mua thành xông tháp gom bảy người"],[4,226390118,226390118,"Ngọc Ngân bắc cầu mời tới Thiên Sứ"],[5,226390120,226390120,"Tiêu điểm thử một lần tu luyện Sâm La"],[6,226390123,226390123,"Nguyên Ân đòi suất nhận lời mời"],[7,226390123,226390123,"Bạn ăn trùng phùng mì thuốc no bụng"],[8,226390123,226390124,"Nghịch huyết xông ải suýt nổ được cứu"],[9,226390124,226390125,"Bảy người cùng tới Tháp Hồn Linh"],[10,226390125,226390125,"Phân công thay phiên vượt liên tiếp tám ải"]]],["Tân Sinh Đấu Khải Thiên · Màn thứ mười: Phá tuyết đuổi gấu giữ địch nghỉ ngơi",226390125,226390125,[[1,226390125,226390125,"Phá tuyết đuổi gấu giữ địch nghỉ ngơi"],[2,226390125,226390125,"Băng Hùng sợ chết hóa linh quy Hứa"],[3,226390125,226390125,"Long uy rớt thằn lằn một trảo phản bộ"],[4,226390125,226390125,"Kim Quang nhập trận tước lôi giải nguy"],[5,226390125,226390125,"Song dực kéo dây treo đỉnh tránh cuồng"],[6,226390125,226390125,"Khỉ giả suy yếu suýt mất người cứu"],[7,226390125,226390125,"Song linh thành tựu ra tháp ghi nợ"],[8,226390125,226390125,"Tiền cọc gom nợ ngộ vật liệu thăng cấp"],[9,226390125,226390125,"Bất đồng hợp kim danh hợp thực chia"],[10,226390125,226390125,"Xe sang đặt liệu từ chối thầy làm thay giáp"]]],["Tân Sinh Đấu Khải Thiên · Màn thứ mười một: Tam dung cùng luyện bận tới trăng tròn",226390126,226390210,[[1,226390126,226390206,"Tam dung cùng luyện bận tới trăng tròn"],[2,226390206,226390206,"Trong cô lập sáu người kết đội lại"],[3,226390206,226390206,"Ngọc Ngân nền Thần dẫn tới thợ mới"],[4,226390206,226390206,"Thầy cô bàn định tăng thêm áp lực"],[5,226390207,226390207,"Thế khó cấm Diệp vẫn không nản lòng"],[6,226390207,226390207,"Thua mãi vẫn chiến cầu không tiếc tất cả"],[7,226390207,226390207,"Từ chối thành phẩm thắng cược xin sắt nguyên liệu"],[8,226390209,226390209,"Hai bánh bao nối kiếm tuyến sao đúc giáp"],[9,226390210,226390210,"Hai đội mạnh miễn đấu hội ngộ chung kết"]]],["Tân Sinh Đấu Khải Thiên · Màn thứ mười hai: Tạ Giải lấy thương đổi liêm đẩy lui địch",226390210,226390214,[[1,226390210,226390210,"Tạ Giải lấy thương đổi liêm đẩy lui địch"],[2,226390210,226390210,"Ép ra Bạch Hổ giáp sao hiện thân"],[3,226390210,226390210,"Kim Long Kinh Thiên đổi ngang Bạch Hổ"],[4,226390210,226390210,"Tuyết khóa bánh bao hợp lực định thắng"],[5,226390210,226390210,"Sáu người cùng mừng từ chối thêm địch cũ"],[6,226390210,226390210,"Năm cường giả thất bại chuyển sang đuổi theo"],[7,226390210,226390210,"Hàng xóm cầu giáp định trước phân công"],[8,226390211,226390211,"Chào hỏi trước cửa nhận dưới lớp trưởng"],[9,226390214,226390214,"Song Long cùng tới viện trưởng xem trận"]]],["Tân Sinh Đấu Khải Thiên · Màn thứ mười ba: Từ trong đúc titan sáng sinh giành thắng lợi",226390214,226390625,[[1,226390214,226390214,"Từ trong đúc titan sáng sinh giành thắng lợi"],[2,226390214,226390214,"Ba hạng mục so tài định đoàn sáu người"],[3,226390214,226390214,"Hai vương va chạm lộ hết át chủ bài"],[4,226390214,226390214,"Đổi vị trí dây dưa thắng bại lật liên tiếp"],[5,226390214,226390214,"Chân không bảy màu tuyệt cảnh lật kèo"],[6,226390214,226390217,"Bóng rồng kinh mộng ba ngày mới tỉnh"],[7,226390217,226390226,"Tái tạo hồn huyết tạm dừng mạo hiểm"],[8,226390226,226390625,"Rèn ăn thực chiến bận tới cuối kỳ"],[9,226390625,226390625,"Mười lăm ngày mười thành tự thử thách"]]],["Thập Thành Lịch Luyện Thiên · Màn thứ nhất: Vét sạch tài nguyên mỗi người ra cửa",226390626,226390626,[[1,226390626,226390626,"Vét sạch tài nguyên mỗi người ra cửa"],[2,226390626,226390626,"Kiếm chặn học trưởng cưỡng ép vay lộ phí"],[3,226390626,226390626,"Đường rèn bị chặn thả rắn trốn vé"],[4,226390626,226390626,"Tam hoàn lấy tín được giúp lộ phí"],[5,226390626,226390626,"Trưởng tàu xông hiểm bảo vệ hành khách"],[6,226390626,226390626,"Mặc Lam đổi con tin ngắt toa sau"],[7,226390626,226390626,"Ngắt toa đoạt khí chế đầu sỏ"],[8,226390626,226390626,"Lý Phong đỡ đạn hy sinh"],[9,226390626,226390626,"Tránh thưởng cầu công gặp không huy hiệu"],[10,226390626,226390626,"Trường Không hộ Mặc đẩy lui Ôn Tà"],[11,226390626,226390626,"Nghe chùy dung Tinh Ngân kinh động chúng nhân"]]],["Thập Thành Lịch Luyện Thiên · Màn thứ hai: Nhận ra sư bá xin quy ra tiền",226390626,226390627,[[1,226390626,226390626,"Nhận ra sư bá xin quy ra tiền"],[2,226390626,226390626,"Nguyên Bảo Nhi cắt ngang chuyện tranh đồ đệ"],[3,226390626,226390626,"Hồng Ngọc bổ huyết từ chối rời trường"],[4,226390626,226390626,"Phá Không chế Ưng xét tiền đồ"],[5,226390626,226390626,"Nhận quà trùng phùng đổi sang cùng thi"],[6,226390626,226390626,"Cầu giúp không thành chặn Vũ Vương"],[7,226390626,226390626,"Tập kích giáp giả lệnh thoát Thiên Đấu"],[8,226390626,226390626,"Tháp chủ ém tin chấn chỉnh chấp pháp"],[9,226390626,226390626,"Mua xe đồng hành bàn chí hướng"],[10,226390627,226390627,"Chọn nhầm toàn giáp khó phá phòng ngự"],[11,226390627,226390627,"Vu ngược dẫn chiến mượn kẽ hở trốn"]]],["Thập Thành Lịch Luyện Thiên · Màn thứ ba: Gánh trách nhiệm thầy mời cơm tỏ lòng",226390627,226390701,[[1,226390627,226390627,"Gánh trách nhiệm thầy mời cơm tỏ lòng"],[2,226390627,226390629,"Liên tiếp các thành mạo danh thi định đá quán"],[3,226390629,226390629,"Vung trảo cản giáp độn thổ chạy trốn"],[4,226390629,226390629,"Lại gom một triệu giương băng rôn"],[5,226390629,226390629,"Học trưởng nhận chiến mở Tinh Đài"],[6,226390629,226390629,"Ném trận chặn không tinh quang định"],[7,226390629,226390629,"Tinh Trượng rửa băng kiếm thăng cấp"],[8,226390629,226390701,"Cựu học sinh liên tiếp thi lập kèo cược"],[9,226390701,226390701,"Pháo hoa bỏ xe tránh kiểm tra giấy tờ"],[10,226390701,226390701,"Loa phóng thanh khiêu chiến dẫn phát sóng trực tiếp"],[11,226390701,226390701,"Lệnh từ xa bình an trọng hơn thắng thua"]]],["Thập Thành Lịch Luyện Thiên · Màn thứ tư: Nhét giấy triệt thế lập chiến trận",226390701,226390706,[[1,226390701,226390701,"Nhét giấy triệt thế lập chiến trận"],[2,226390701,226390701,"Long huyết ép Thánh Long rơi đất"],[3,226390701,226390701,"Lam Diễm gọt hổ Kim Long phá"],[4,226390701,226390701,"Thần Long sơ tỉnh nát Băng Thần"],[5,226390701,226390701,"Viện bại tra rồng xét chênh lệch"],[6,226390701,226390701,"Mộng hôn nghe hạn gấp phong ấn"],[7,226390701,226390701,"Về viện được điểm nhận quyền dự tuyển"],[8,226390702,226390706,"Năm ngày dưỡng thương tới Đường Môn"],[9,226390706,226390706,"Môn ban tuyệt học đặt trước linh vật"],[10,226390706,226390706,"Điện bàn dốc vốn nuôi tân tú"],[11,226390706,226390706,"Hỏi rồng giữ bí mỗi người giấu lòng"]]],["Thập Thành Lịch Luyện Thiên · Màn thứ năm: Khỏi bệnh kiên trì quay lại đoàn tàu",226390706,226390719,[[1,226390706,226390706,"Khỏi bệnh kiên trì quay lại đoàn tàu"],[2,226390707,226390707,"Cả lớp ở lại trường kỳ nghỉ tan rã"],[3,226390707,226390707,"Trùng phùng tặng thẻ nhận tỷ đệ"],[4,226390707,226390707,"Tà hình bức cung cắt toa bảo vệ"],[5,226390707,226390707,"Kim văn lâm thân thương diệt tà"],[6,226390707,226390709,"Chấn Hoa tiếp cứu tỉnh linh hải"],[7,226390709,226390709,"Lập biên bản thăm bệnh lập nguyện thủ hộ"],[8,226390709,226390709,"Thánh Linh tu hồn giữ mạng Lam"],[9,226390709,226390718,"Mười ngày Thần Tượng truyền dung rèn"],[10,226390718,226390718,"Hắc giáp đưa về chuẩn bị tứ linh"],[11,226390718,226390719,"Tứ linh phá ấn sinh song kim"]]],["Thập Thành Lịch Luyện Thiên · Màn thứ sáu: Xung đột riêng tư làm tổn thương Ân Tạ",226390719,226390804,[[1,226390719,226390719,"Xung đột riêng tư làm tổn thương Ân Tạ"],[2,226390719,226390719,"Giặt đồ tỏ tình bị ném ra ngoài"],[3,226390719,226390719,"Thua cược cây chổi ngộ ra Mẫn Công"],[4,226390719,226390719,"Lên đảo thử quyền nghi ngờ kỹ năng gương"],[5,226390719,226390719,"Song long tranh cỗ làm kinh động xích đu"],[6,226390719,226390719,"Mắt bạc nhận lại muội muội thất lạc"],[7,226390720,226390803,"Vào Mẫn Đường khổ luyện mũi nhọn"],[8,226390720,226390720,"Cùng ăn gặp du côn ngân thương ngăn lại"],[9,226390724,226390724,"Ngân thương thử ra Kim Long Bá"],[10,226390724,226390804,"Khổ tu Hám Địa từ biệt muội trên đảo"]]],["Vượt Cấp Bị Giáp Thiên · Màn thứ nhất: Nghe Lam tỉnh lại đền ơn hộ mệnh",226390804,226390821,[[1,226390804,226390804,"Nghe Lam tỉnh lại đền ơn hộ mệnh"],[2,226390804,226390804,"Cổ Nguyệt mang cơm về dưới ánh trăng"],[3,226390805,226390805,"Khai giảng lại bàn chuyện chiến vượt cấp"],[4,226390805,226390805,"Bá Thể phá vây hợp lực giành thắng lợi"],[5,226390805,226390806,"Phòng chuyên biệt tu đêm thấy tăng ích"],[6,226390806,226390806,"Bán hợp kim tích vốn tu luyện"],[7,226390806,226390806,"Đặt giáp hoàng lấy bạc đổi sắt"],[8,226390806,226390820,"Ngày rèn đêm tu giao vật liệu giáp"],[9,226390820,226390821,"Muội tới lớp Cổ Nguyệt ghen"],[10,226390821,226390821,"Bạch giáp bước ra Quỷ Ảnh Bộ"]]],["Vượt Cấp Bị Giáp Thiên · Màn thứ hai: Nguyện ước thủ hộ bước vào Đấu Hồn",226390821,226441229,[[1,226390821,226390821,"Nguyện ước thủ hộ bước vào Đấu Hồn"],[2,226390821,226390821,"Mười hai giờ tu luyện biết đồng hóa"],[3,226390821,226400220,"Nửa năm khổ tu đón vượt cấp"],[4,226391128,226391128,"Long chống ngũ hoàn Hồ Vương thoái vị"],[5,226391230,226441229,"Từ thực tập bay tới cơ trưởng át chủ bài"],[6,226400220,226400220,"Tranh suất chạm nỗi đau lòng Tạ Giải"],[7,226400221,226400221,"Quét đất tiêu oán định tuyển chọn"],[8,226400223,226400223,"Quang ảnh hợp Tinh Tỏa đoạt chỗ"],[9,226400223,226400223,"Bá Thể hộ Nguyệt nộ diễm thắng"],[10,226400223,226400223,"Liên đội định người Kim Ngữ lớn lên"]]],["Vượt Cấp Bị Giáp Thiên · Màn thứ ba: Thánh Tượng thử tài kích trường cung",226400223,226400224,[[1,226400223,226400223,"Thánh Tượng thử tài kích trường cung"],[2,226400224,226400224,"Hoàng giáp lần đầu chở Cổ Nguyệt đi"],[3,226400224,226400224,"Bay tới Thiên Đấu thấy Hồng cơ"],[4,226400224,226400224,"Tiểu Hồng biến hình lộ thần công"],[5,226400224,226400224,"Nghe khuyên định tâm ưu tiên Đấu khải"],[6,226400224,226400224,"Linh khuẩn bổ thể dư lực dung hợp"],[7,226400224,226400224,"Tới cửa khiêu chiến Thần Tượng ứng chiến"],[8,226400224,226400224,"Lôi chùy thành trước Vũ Lân tiếp tục"],[9,226400224,226400224,"Sáng sinh phản bổ Thần Tượng nhường ván"]]],["Vượt Cấp Bị Giáp Thiên · Màn thứ tư: Huyết chùy trấn ác linh thắng trận",226400224,226400225,[[1,226400224,226400224,"Huyết chùy trấn ác linh thắng trận"],[2,226400224,226400224,"Dịch chuyển đỡ kiếm cứu Thần Tượng"],[3,226400224,226400224,"Hỏi lai lịch nghi Tà Hồn Sư"],[4,226400224,226400224,"Mục Dã mời truyền thừa Lân cự thoái môn"],[5,226400224,226400224,"Bán đồ rèn thành danh giữa phố gặp kiếp"],[6,226400224,226400224,"Bóp nát máy liên lạc chịu hình vẫn che chở đồng bạn"],[7,226400224,226400224,"Khủng Trảo đẩy lui Huyết Kiếm Nguyệt lệnh giữ địch"],[8,226400225,226400225,"Tỉnh lại về học viện nhận nhẫn nạp giáp"],[9,226400225,226400225,"Hội nghị Các tra tà định chuyến xuất hải"]]],["Vượt Cấp Bị Giáp Thiên · Màn thứ năm: Được phép toàn tài ngày đêm mưu chiến",226400225,226400827,[[1,226400225,226400227,"Được phép toàn tài ngày đêm mưu chiến"],[2,226400227,226400227,"Khối trên răn khinh địch bố trí song hạch"],[3,226400228,226400228,"Vạn năm Đọa Thiên phá Thiên Thư"],[4,226400228,226400228,"Nhiên Hổ chặn lửa hiểm thắng một đường"],[5,226400228,226400228,"Kiếm đâm khe giáp bại mà đổi cường địch"],[6,226400228,226400228,"Đánh đôi chia cắt ép khối trên bỏ đoàn"],[7,226400228,226400228,"Nghe viễn hành cùng hỏi Tinh La"],[8,226400228,226400827,"Tám người bị giáp nửa năm cùng tu"],[9,226400301,226400301,"Bỏ môn kiến theo đoàn tiếp tục cầu đồ"]]],["Vượt Cấp Bị Giáp Thiên · Màn thứ sáu: Lên đường lưu luyến Nguyệt hỏi thích",226400827,226400828,[[1,226400827,226400827,"Lên đường lưu luyến Nguyệt hỏi thích"],[2,226400827,226400827,"Trước khi đi phá cách nhận trước lục tinh"],[3,226400827,226400827,"Mang thư báo môn Nguyệt lạnh cùng đi"],[4,226400827,226400827,"Dây cỏ đu rừng tránh lợn rừng"],[5,226400827,226400827,"Long ngâm nhiếp Bá Vương nâng Lân tới gần"],[6,226400827,226400827,"Bá Vương hóa khói ẩn thân Lân"],[7,226400827,226400827,"Nhã Lị giám sát hộ Lân chịu kiểm tra"],[8,226400827,226400828,"Về trường đêm xét vẫn không dấu rồng"],[9,226400827,226400827,"Kiểm không Bá Vương đóng đài tự tra"]]],["Tinh La Hải Hành Thiên · Màn thứ nhất: Giao ca lưu luyến tới Hải Thành",226400828,226400904,[[1,226400828,226400830,"Giao ca lưu luyến tới Hải Thành"],[2,226400830,226400902,"Ăn hải sản nhớ thân nhân đợi đoàn tĩnh tu"],[3,226400902,226400902,"Cùng lên tàu Tinh La giữa trưa khởi hành"],[4,226400902,226400902,"Lễ phục gợi nhớ nhà cùng Nguyệt dự tiệc"],[5,226400902,226400902,"Nắm tay hộ đội khéo lui vòng vây"],[6,226400902,226400902,"Lâm mời cùng nhảy Nguyệt tiếp bản sau"],[7,226400902,226400902,"Vũ điệu bạc đoạt giải kèm theo ghen tuông"],[8,226400902,226400903,"Vùng vẫy biển sâu tự bơi lên mặt nước"],[9,226400903,226400904,"Cá linh bồi bổ lại chìm giả chết"]]],["Tinh La Hải Hành Thiên · Màn thứ hai: Bái sư khổ hải bốn mươi tám ngày",226400904,226401021,[[1,226400904,226401019,"Bái sư khổ hải bốn mươi tám ngày"],[2,226401020,226401020,"Khảo hạch cuối rắc máu dụ bầy cá mập"],[3,226401020,226401020,"Giả yếu vào bụng chém gục cá mập vương"],[4,226401020,226401020,"Kén tuyệt cảnh Lam Ngân tỉnh hoàng mạch"],[5,226401020,226401020,"Bá Vương nuốt hoàn tứ hoàn chung thành"],[6,226401020,226401021,"Mới tỉnh tân lực bỗng gặp vây tàu"],[7,226401021,226401021,"Song Vương đòi hung Ngân Nguyệt chiến bạch tuộc"],[8,226401021,226401021,"Hợp lực giữ mặt băng Bá Vương Biến sơ chiến"],[9,226401021,226401021,"Giáp khổng lồ mang đao đỏ uy hiếp lui triều thú"]]],["Tinh La Hải Hành Thiên · Màn thứ ba: Thăm tông chủ nói lạnh gửi ngân cầu",226401021,226401118,[[1,226401021,226401021,"Thăm tông chủ nói lạnh gửi ngân cầu"],[2,226401021,226401115,"Kéo biển luyện thể dung rèn chân thành"],[3,226401115,226401115,"Hồn cốt làm thưởng Thái nhận lời giải thanh niên"],[4,226401115,226401115,"Quân phản kháng mưu hủy sứ đoàn giá họa"],[5,226401116,226401116,"Báo động tập kích kéo dây cứu hai trường"],[6,226401116,226401116,"Tiếp sức toa tàn Thiên Sương chém đôi hắc giáp"],[7,226401116,226401116,"Mượn song chùy địch xuyên hắc giáp giết Phong"],[8,226401116,226401118,"Viện binh tới thu giáp đến thành ngủ say"],[9,226401118,226401118,"Vảy bạc rục rịch đắp chăn lưu tình"]]],["Tinh La Thiên Tài Thiên · Màn thứ nhất: Hỏi giết không tin cười đùa gặp Điện hạ",226401119,226401125,[[1,226401119,226401119,"Hỏi giết không tin cười đùa gặp Điện hạ"],[2,226401119,226401119,"Ngọc Ngân đổi tinh phát hiện chênh lệch giá"],[3,226401119,226401120,"Thăm Đường không lộ tên thâu đêm rèn kim"],[4,226401121,226401121,"Quốc lễ giật mình suýt chọc hộ vệ vây"],[5,226401121,226401121,"Cưng chiều miễn phạt ép định hôn quy"],[6,226401121,226401121,"Giẫm chân trả thù ngược thành tin đồn tình ái"],[7,226401122,226401123,"Nguyệt từ chối đơn đoàn vẫn đi cùng giải đôi"],[8,226401123,226401123,"Song kim sơ thí chấn chín hoàn Ngân Đao"],[9,226401123,226401123,"Liên kích khóa giáp ép Ngân Đao nhận thua"],[10,226401125,226401125,"Vai cánh tay nối liền thành giáp phải hoàn chỉnh"],[11,226401125,226401125,"Đêm trò chuyện tương lai hẹn nhau chậm già"]]],["Tinh La Thiên Tài Thiên · Màn thứ hai: Giả ngây đúp kích phá huynh muội",226401126,226401127,[[1,226401126,226401126,"Giả ngây đúp kích phá huynh muội"],[2,226401126,226401126,"Đơn độc phá băng hỏa độc điệp tiến giải đôi"],[3,226401126,226401126,"Từ chối ở lại Tinh La công chúa cầu huynh"],[4,226401126,226401126,"Huy hiệu trắng triệu tập vào nhà hát phục kích"],[5,226401126,226401126,"Nhổ pháo ném liên tiếp đưa đạn nổ lên trời"],[6,226401126,226401127,"Bảo vệ Bạch Tam trao một lần lệnh triệu tập"],[7,226401127,226401127,"Khách sạn từ chối cược không mắc mưu khích tướng"],[8,226401127,226401127,"Bắt tay ngầm tranh mới biết rồng nặng"],[9,226401127,226401127,"Xem bảy người thắng nhanh Cổ Nguyệt nguyện ra trận"],[10,226401127,226401127,"Thái Tản đập lốc bốn tiên phong xuyên trận"],[11,226401127,226401127,"Phong ấn thứ năm mở trảo trái xé rách"]]],["Tinh La Thiên Tài Thiên · Màn thứ ba: Bốc trúng Hồ Vương cược linh vật vạn năm",226401128,226401209,[[1,226401128,226401128,"Bốc trúng Hồ Vương cược linh vật vạn năm"],[2,226401128,226401128,"Xem Long Dược bất động chịu băng ngưng tụ lại chí hướng"],[3,226401128,226401128,"Mượn giải cũ nói rõ khảo nghiệm Thất Quái"],[4,226401128,226401128,"Hám Địa Khủng Trảo trọng thương năm đuôi cáo"],[5,226401128,226401128,"Huyết áp Cửu Vĩ phá vòng thắng Hồ Vương"],[6,226401128,226401128,"Hồ Vương gắng gượng Long Dược cảnh cáo khinh địch"],[7,226401128,226401128,"Quay chậm phân tích vết thương đuôi khuyên sân nhà bình tĩnh"],[8,226401128,226401128,"Sau cú sốc về phòng mài giũa át chủ bài"],[9,226401128,226401128,"Năm đuôi gần đứt Hổ Vương nổi giận"],[10,226401128,226401209,"Liên thắng mười ngày ba hạng mục vào vòng tròn"],[11,226401208,226401208,"Điều tra truyền thừa Sơn Long trước chớ đánh rắn động cỏ"]]],["Tinh La Thiên Tài Thiên · Màn thứ tư: Xích đu nhớ huynh vẫn cầu mạnh tự giữ",226401208,226401212,[[1,226401208,226401208,"Xích đu nhớ huynh vẫn cầu mạnh tự giữ"],[2,226401210,226401210,"Dời sói chặn giáp cắt phụ trợ thắng cặp bài trùng vàng"],[3,226401210,226401210,"Cánh đẩy vào khóa tán kiếm phá Song Lôi"],[4,226401210,226401210,"Phụ hoàng bàn địch nhắc nhở chớ làm bị thương sứ giả"],[5,226401210,226401210,"Cầu thầy chỉ điểm chỉ đợi chung kết"],[6,226401212,226401212,"Bốc trúng Long Vương vẫn không khiếp chiến"],[7,226401212,226401212,"Sơn Xuyên Hà Lưu ép Thiên Sứ gãy cánh"],[8,226401212,226401212,"Bí mật Sơn Long thay đổi kỳ vọng huyết áp"],[9,226401212,226401212,"Hộ thương về đội không chịu cúi đầu"],[10,226401212,226401212,"Bỏ đơn đôi tập trung sức thay đội trưởng chế giáp"]]],["Tinh La Thiên Tài Thiên · Màn thứ năm: Giảng bản nguyên kim ngân chỉ ép Sơn Long",226401212,226401225,[[1,226401212,226401212,"Giảng bản nguyên kim ngân chỉ ép Sơn Long"],[2,226401212,226401212,"Truy hỏi vì máu thân cận lại đóng cửa lòng"],[3,226401213,226401213,"Thái Lão ngăn thăm hỏi chỉ giữ lằn ranh sinh tử"],[4,226401213,226401222,"Giữ sức qua vòng tròn ba người tiến chung kết"],[5,226401216,226401216,"Cấm túc đập bình vẫn muốn trút giận"],[6,226401224,226401224,"Đêm trước chung kết nghiên cứu địch cho Nguyên Ân"],[7,226401224,226401224,"Bán giáp đen mười một vạn đổi ba linh vật"],[8,226401224,226401224,"Lão Đường cảnh báo chín phong ấn ngăn phá gấp"],[9,226401225,226401225,"Hám Địa nối Kinh Thiên quyền rơi Tư Mã"],[10,226401225,226401225,"Khí trường phá ảnh ám kiếm nứt toàn giáp"]]],["Tinh La Thiên Tài Thiên · Màn thứ sáu: Bỏ tích né lưng phá Ảnh Vương chung cục",226401225,226401229,[[1,226401225,226401225,"Bỏ tích né lưng phá Ảnh Vương chung cục"],[2,226401226,226401227,"Ba người cùng tiến vào lại đón mười sáu trận"],[3,226401227,226401227,"Khiêu khích ra lệnh trước Kim Ngữ bắt Linh Miêu"],[4,226401228,226401228,"Nghỉ đấu mua kim lại nhận suất Long Cốc"],[5,226401229,226401229,"Đẫm máu song huyễn long vẫn bại Phong Vương"],[6,226401229,226401229,"Ngộ tự do ngã vào lòng Nguyên Ân"],[7,226401229,226401229,"Trận dây leo ép hổ đổi linh mặc toàn giáp"],[8,226401229,226401229,"Song chùy liên nện trọng tài dừng hổ chiến"],[9,226401229,226401229,"Hai viện song tiến Nguyên ôm Tạ về"],[10,226401229,226401229,"Thức đêm nối giáp Diệp mệt báo món mới"]]],["Tinh La Thiên Tài Thiên · Màn thứ bảy: Nhường trận giữ sức liên tiếp tiến Song Long Quyết",226401230,226410106,[[1,226401230,226401231,"Nhường trận giữ sức liên tiếp tiến Song Long Quyết"],[2,226410101,226410101,"Chế giáp suy kiệt Từ canh giường bệnh Diệp"],[3,226410101,226410102,"Giả bệnh giữ người cuối cùng đổi chỗ canh giường"],[4,226410101,226410102,"Trước trận phong tâm bàn sáng vẫn cười ra sân"],[5,226410102,226410102,"Ba mươi tám trọng chùy rung chuyển Sơn Long"],[6,226410102,226410102,"Sơn hà liên hủy Cuồng Long giẫm trọng thương"],[7,226410102,226410102,"Mục phá lồng cứu đồ đệ Ân Từ cản đuổi"],[8,226410102,226410102,"Tạng phủ tự đẩy xương vỡ dược dục nối sinh cơ"],[9,226410102,226410103,"Toàn thành tìm đồ đệ chung kết đôi rút hết"],[10,226410102,226410106,"Ba bồn dược dục nối mạng vẫn chờ tỉnh"]]],["Tinh La Thiên Tài Thiên · Màn thứ tám: Đè nén một tuần bù đủ giáp Tinh Ngân",226410102,226410112,[[1,226410102,226410108,"Đè nén một tuần bù đủ giáp Tinh Ngân"],[2,226410103,226410103,"Trong thức hải bị trách vẫn nhận học viện là nhà"],[3,226410103,226410103,"Giấu đi bản thể tỉ mỉ truyền pháp bát mạch"],[4,226410106,226410106,"Cổ nhận chức đội trưởng từ chối dừng giải đoàn thể"],[5,226410108,226410108,"Tinh Kiếm toàn giáp vòng đầu năm không vào top tám"],[6,226410108,226410108,"Người thắng tự xét nhận lệnh tu tinh thần"],[7,226410109,226410110,"Ba trận năm không vẫn giữ ghế trống"],[8,226410111,226410112,"Bảy người bày quyết chiến bốn trọng tài hộ giải"],[9,226410111,226410111,"Mở hai mạch liều sáu phong ấn được Long Thương"],[10,226410112,226410112,"Mượn nghịch chuyển mưa kiếm lại bại toàn giáp hồ"]]],["Tinh La Thiên Tài Thiên · Màn thứ chín: Địa Ngục Ma Ảnh hợp Thái Tản quật hổ",226410112,226410112,[[1,226410112,226410112,"Địa Ngục Ma Ảnh hợp Thái Tản quật hổ"],[2,226410112,226410112,"Bánh bao thịt mời Long không ăn liền nhận thua"],[3,226410112,226410112,"Đội trưởng trở về ba vàng lại lên đài"],[4,226410112,226410112,"Bắt công chúa diễn giết ép Ân vào sân"],[5,226410112,226410112,"Nửa giờ chỉnh đội song chùy giao Thái Tản"],[6,226410112,226410112,"Không gian điều phối trận hình Kim Thương bước đầu ép Long"],[7,226410112,226410112,"Hoàng Kim Hống ngắt kỹ năng Thổ Cấm dọn sạch sơn hà"],[8,226410112,226410112,"Cuồng Long hai chữ bức ra sáu người cùng nối xích"],[9,226410112,226410112,"Thần Long hợp thân xuyên vai đoạt cúp đoàn thể"],[10,226410112,226410112,"Sân nhà im lặng ôm nhau mừng quán quân"]]],["Long Cốc Táng Cốt Thiên · Màn thứ nhất: Long Cốc kết bạn tìm mộ rồng",226410113,226410405,[[1,226410113,226410115,"Xin phép rời đi, chữ chờ vẫn chưa thốt nên lời với Cổ Nguyệt"],[2,226410204,226410204,"Thân phận Bạch Tam đã được xác minh, giữ bí mật Long Cốc"],[3,226410204,226410205,"Suốt đường chịu đói, nghỉ đêm bị từ chối ngoài cửa"],[4,226410205,226410205,"Vào rừng kiếm ăn, Hoàng Thảo thông cảm vạn vật thực vật"],[5,226410205,226410205,"Sáng sớm quét sạch thức ăn toàn trấn, chuẩn bị lương thực một tháng"],[6,226410205,226410205,"Mở cốc trên đỉnh núi, phong hồn lưu huyết mạch"],[7,226410206,226410206,"Tranh thức ăn rơi khỏi cây, hai người chia ngả"],[8,226410206,226410206,"Trên xe nhớ Vũ Lân, cuộc gọi rốt cuộc không bấm"],[9,226410206,226410405,"Chín lần hút Long Vân, chữa lành ẩn họa huyết mạch"],[10,226410405,226410405,"Một quyền nát Địa Long, bên đống lửa nhận ra công chúa"],[11,226410405,226410405,"Ký ước kim loại hiếm, kết lại giao kèo hộ tống đồng hành"],[12,226410405,226410405,"Sáu người chống khe nứt, Chủ thượng tóc bạc vào cốc"]]],["Long Cốc Táng Cốt Thiên · Màn thứ hai: Ngân Long nứt cốc giữ người chôn cốt",226410406,226440610,[[1,226410406,226410408,"Nhường hết Long Hồn, tiếng gọi Tam ca dần thân thiết"],[2,226410408,226410408,"Long Hống hạ Hỏa Long, mặt nạ cuối cùng cũng tháo"],[3,226410408,226410408,"Nghìn rồng phơi xương, khơi dậy tấm lòng chôn rồng"],[4,226410408,226410408,"Thương chạm Long Thần, huyễn tượng huyết kiếm giáng đau thấu thân"],[5,226410408,226410408,"Ngân Long chắn dòng bỏ ý định giết, để lại tinh thể vàng"],[6,226410408,226410408,"Hai mươi chín người trở về, duy chỉ thiếu Bạch Tam"],[7,226410409,226410411,"Tỉnh dậy thấy bốn hoàn, không lấy di cốt Long tộc"],[8,226410411,226440610,"Phát nguyện lớn chôn hết nghìn rồng, Long Hồn mỗi ngày tương trợ"],[9,226410411,226440410,"Đội trưởng chưa về, phần giáp nhất tự còn lại đã đủ bộ"],[10,226410610,226410610,"Ngân thương đại tỷ nội viện, đoạt danh hiệu Nữ Thần"],[11,226410908,226410908,"Lấy cái chết từ chối đính hôn, bị xóa tên khỏi hoàng thất"]]],["Long Cốc Táng Cốt Thiên · Màn thứ ba: Chôn rồng xong nhận quần hồn hồi tặng",226411015,226470220,[[1,226411015,226411114,"Gia hạn chờ tìm một tháng, vẫn phải nhổ neo về nước"],[2,226411202,226411202,"Võ Hồn Trần tiên thiên mãn hồn lực, cả trấn góp sức nuôi học"],[3,226411202,226441201,"Ba năm hai hoàn, chuyển trường chọn Tháp"],[4,226420214,226420214,"Kinh doanh tại Tinh La, thăng chức nắm giữ phân bộ"],[5,226420411,226430410,"Nuốt xương rồng có cánh, ngủ say một năm"],[6,226420908,226430907,"Bảy người vào viện, giữ vững danh hiệu Thất Quái"],[7,226421230,226421230,"Cử người dò xét đảo Ma Quỷ, bị cấp trên khiển trách nghiêm khắc"],[8,226430220,226460219,"Ép yêu liên chiến, đôi bên tự khổ tu"],[9,226430808,226430808,"Trượng Đình khuynh tâm, Lãnh sư cản hôn"],[10,226440221,226470220,"Cổ tộc trợ nghiên cứu, sản xuất hàng loạt Hắc Hồn linh"],[11,226440610,226440610,"Chôn xong được tặng Tinh Toản Khu Cán Cốt"]]],["Long Thương Nhân Duyên Thiên · Màn thứ nhất: Về trường kịp dự Hải Thần Duyên",226440611,226440910,[[1,226440611,226440910,"Dùng Long Châu về bờ, đi tàu hàng vượt biển về trường"],[2,226440903,226440903,"Lương Đường chủ giúp hợp song chủy, giấu chiêu chờ tỏ tình"],[3,226440907,226440907,"Bên hồ ước cược cũ vẫn còn, Cổ Nguyệt định ngày rời đi"],[4,226440907,226440907,"Chính Vũ khích dũng khí, béo báo tin khách tới"],[5,226440907,226440907,"Tin về báo hỉ, Vân Nhi giả nhận hôn ước"],[6,226440908,226440908,"Vân Nhi và Long Dược từ xa tới vào viện chờ cố nhân"],[7,226440910,226440910,"Huynh muội trùng phùng, cánh giáp nhị tự chở về đảo"],[8,226440910,226440910,"Song Long thấy người trở về, vội kéo đi kiểm tra rèn"],[9,226440910,226440910,"Mặc lễ phục ra hồ, Tạ Giải vẫn sợ Nguyên Ân giận"],[10,226440910,226440910,"Các lão tới hồ, Hải Thần Duyên chính thức khai mạc"],[11,226440910,226440910,"Thiên Sứ giả yếu, khuyên tám nữ sinh tháo nón"]]],["Long Thương Nhân Duyên Thiên · Màn thứ hai: Ảnh phân bốn hái vẫn chưa thấy Nguyên Ân",226440910,226440910,[[1,226440910,226440910,"Ảnh phân bốn hái vẫn chưa thấy Nguyên Ân"],[2,226440910,226440910,"Sơn Long vẩy nước gặp pháo hủy diệt đẩy lui"],[3,226440910,226440910,"Màn nước Khổng Tước che tên tám nón rơi"],[4,226440910,226440910,"Giữ đèn nhận người về mười tám ngọn chiếu Vũ"],[5,226440910,226440910,"Âm Mộng báo tin vui Mộc Tử mừng ngắt quy trình"],[6,226440910,226440910,"Béo gào yêu muốn rút đội trưởng kéo về"],[7,226440910,226440910,"Long Vương thẳng thắn nỗi đau cầu được đón nhận"],[8,226440910,226440910,"Hứa hẹn hoa mỹ bị từ chối hai người rời sân"],[9,226440910,226440910,"Tiếng Vũ dứt cười Tạ Giải dốc lòng cầu đáp"]]],["Long Thương Nhân Duyên Thiên · Màn thứ ba: Hai bạn cầu ái Vũ Ti Đóa đều từ chối",226440910,226440910,[[1,226440910,226440910,"Hai bạn cầu ái Vũ Ti Đóa đều từ chối"],[2,226440910,226440910,"Bỏ qua câu hỏi huyết mạch cũ vẫn nguyện theo đuổi tình yêu"],[3,226440910,226440910,"Na Nhi vòng qua Sơn Long chọn trúng ca ca"],[4,226440910,226440910,"Tinh Lan chọn Béo rơi xuống nước cũng thành đôi"],[5,226440910,226440910,"Cơ giáp ép Sơn Long Kình Thiên dừng tử đấu"],[6,226440910,226440910,"Hai nữ liên tiếp chọn Vũ bị vây giữa lá"],[7,226440910,226440910,"Song Long phá Ma Nhãn Nguyên Ân nhận thua"],[8,226440910,226440910,"Sau mạng che mặt lắc đầu lòng người về chùng xuống"],[9,226440910,226440910,"Pháo hoa chúc Tạ Nguyên lá vàng đưa lên bờ"]]],["Long Thương Nhân Duyên Thiên · Màn thứ tư: Hai nữ tỏ tình đều từ chối Na Nhi mở lời",226440910,226441218,[[1,226440910,226440910,"Hai nữ tỏ tình đều từ chối Na Nhi mở lời"],[2,226440910,226440910,"Từ chối Na chọn mười bảy Cổ Nguyệt lệ tháo mặt nạ"],[3,226440910,226440910,"Trảo hỏi chân tâm Bá Vương chở hai người"],[4,226440910,226440911,"Trong rừng giãi bày ôm nhau ngủ yên một đêm"],[5,226440910,226441218,"Xấu hổ đóng cửa nửa năm không chịu xin lỗi trước"],[6,226440911,226440911,"Bên hồ quy nhất Cổ Nguyệt Na rời đi"],[7,226440912,226440914,"Từ biệt kép ba ngày lục tung thành không thấy dấu vết"],[8,226440914,226440914,"Khuyên tỉnh thấy vảy bạc quyết tâm tự cường trước"],[9,226440914,226440914,"Vảy vàng dán tim Cổ Nguyệt chọn đường trong Tháp"]]],["Bắc Hải Ma Đảo Thiên · Màn thứ nhất: Huyết vụ thu toàn giáp nhất tự cuối cùng thành bộ",226440914,226471206,[[1,226440914,226440914,"Huyết vụ thu toàn giáp nhất tự cuối cùng thành bộ"],[2,226440914,226440914,"Song quyền đẩy lui chùy vạn cân Nguyên Ân trật tay"],[3,226440914,226440914,"Kể chuyện chôn rồng giải thích thể phách"],[4,226440914,226440914,"Đo ra Linh Uyên quyền phải vượt mười vạn"],[5,226440914,226440914,"Trường Không tạm từ giã dạy học thúc nâng cấp"],[6,226440914,226440914,"Thiên Không Long Ngâm đánh giá giáp đen đặt tên Long"],[7,226440914,226440914,"Trước khi bế quan gặp Mộ Thần nhận Hồn Đoán Lục"],[8,226440915,226441214,"Đội trưởng về vị trí khổ tu chuẩn bị đủ vật liệu Nhị tự"],[9,226441207,226471206,"Ba năm tuần hoàn ngưng thành Thần Cơ"]]],["Bắc Hải Ma Đảo Thiên · Màn thứ hai: Hoàng Thảo thông đảo Kim Lão ban tạo hóa",226441214,226441219,[[1,226441214,226441214,"Hoàng Thảo thông đảo Kim Lão ban tạo hóa"],[2,226441214,226441214,"Hoàng Thụ song ảnh hợp thành ngũ hoàn lục kim"],[3,226441214,226441214,"Mượn lực mở Tự Nhiên Vực mười ba giây ngất lịm"],[4,226441214,226441219,"Quân huấn làm phạt đường vàng hạn mười lăm ngày"],[5,226441219,226441219,"Mượn rèn gom lộ phí trùng phùng Mộ Hi"],[6,226441219,226441219,"Chùy cổ tay cực chí Trầm Ngân dừng nửa bước Hồn rèn"],[7,226441219,226441219,"Long Lân bán năm triệu sư tỷ vẫy tay từ biệt"],[8,226441219,226441219,"Xin lỗi muộn màng lại tranh cãi đoàn tàu đêm văng ngang"],[9,226441219,226441219,"Thoát tàu dò trước hung thủ rồi chặn thảm sát"],[10,226441219,226441219,"Dơi sương du đấu Phi Tường ép lộ nhị giáp"]]],["Bắc Hải Ma Đảo Thiên · Màn thứ ba: Trọng áp trói dơi Bá Vương Viêm đốt sạch",226441219,226470212,[[1,226441219,226441219,"Trọng áp trói dơi Bá Vương Viêm đốt sạch"],[2,226441219,226441219,"Tinh khống một giây hợp đội diệt quần tà"],[3,226441219,226441219,"Dây lam chống toa bánh bao thịt ổn định người bị thương"],[4,226441219,226441219,"Chí âm đánh lén Tôn Phòng ép toàn đội"],[5,226441219,226441219,"Cuồng Bạo chia sẻ thương rùa ngược lại khốn Tiểu Ngôn"],[6,226441219,226441219,"Hy Sinh đốt cánh hộ Tiểu Ngôn viện binh giải vực"],[7,226441219,226441219,"Học trưởng giảng Thánh Linh khuyên giấu tên Thất Quái"],[8,226441219,226441220,"Giường bệnh cùng sám hối hai trái tim hòa làm một"],[9,226441219,226441219,"Vân Nhi đau lòng trở về Long Dược hộ tống"],[10,226441219,226470212,"Theo Long tới Tinh La giảng dạy"]]],["Bắc Hải Ma Đảo Thiên · Màn thứ tư: Bốn ngày đi xe bàn lại Thất Quái hợp luyện",226441220,226441230,[[1,226441220,226441223,"Bốn ngày đi xe bàn lại Thất Quái hợp luyện"],[2,226441223,226441223,"Không cảng tường dày chặn đường đổi mưu chiến cơ"],[3,226441223,226441223,"Cửa chính xin huấn lại bị song cấm giam giữ"],[4,226441223,226441229,"Huyết hộ phá cấm ngầm học bay bảy ngày"],[5,226441230,226441230,"Đánh ngất tổ bay ba người buộc cánh khởi động máy bay"],[6,226441230,226441230,"Bảy trăm mét cưỡng ép cất cánh lộ tên lệnh hộ tống"],[7,226441230,226441230,"Bá Vương chống lưới mượn trọng lượng phá vây không chiến"],[8,226441230,226441230,"Xuyên bình phong tăng trọng dây leo chống rơi xuống Đảo Đen"],[9,226441230,226441230,"Nước đen vô nguyên cắt đường lui cấm không"]]],["Bắc Hải Ma Đảo Thiên · Màn thứ năm: Đơn độc xông toái khí vào trước Sinh Mệnh Cốc",226441230,226450123,[[1,226441230,226441230,"Đơn độc xông toái khí vào trước Sinh Mệnh Cốc"],[2,226441230,226441230,"Cõng lão bị đánh ngất tỉnh lại trù bị cả đội vào cốc"],[3,226441230,226441230,"Hợp lực xông vào Ma Quỷ Sơn Cốc"],[4,226441230,226441230,"Đau đớn độc thần kinh ép tỉnh cảnh giác"],[5,226441230,226441230,"Thuốc ngứa vạch trần lừa dối cự ăn luân phiên canh giữ"],[6,226441230,226441230,"Tin tưởng Na Nhi thật đập tan ác mộng"],[7,226441230,226450106,"Bị uy hiếp học bay luyện thành cơ động"],[8,226450106,226450106,"Mượn không bắt cướp máy bay về đảo"],[9,226450106,226450106,"Lại bị uy hiếp vượt biển vô công"],[10,226450106,226450123,"Hút khí hủy diệt lặp lại thử biển"]]],["Bắc Hải Ma Đảo Thiên · Màn thứ sáu: Vượt biển ngầm đào địa đạo quân đoàn",226450123,226450214,[[1,226450123,226450123,"Vượt biển ngầm đào địa đạo quân đoàn"],[2,226450123,226450123,"Lẻn kho khống chế tham mưu phá cửa kiểm soát"],[3,226450123,226450123,"Ép buộc Thẩm Tinh đòi chiến cơ"],[4,226450123,226450123,"Thả Thẩm Tinh mang nguyên máy bay về đảo"],[5,226450123,226450214,"Ải ăn Thôn Phệ bù sinh mệnh"],[6,226450214,226450214,"Hình phạt ngược lại thúc đẩy huyết hồn giao hòa"],[7,226450214,226450214,"Sương thật xâm thân nước lạnh ngăn nguy"],[8,226450214,226450214,"Vảy bạc bỏng tỉnh phá Cổ Nguyệt giả"],[9,226450214,226450214,"Nhìn thấu tâm ý phá huyễn Nhạc chịu trọng thương"]]],["Bắc Hải Ma Đảo Thiên · Màn thứ bảy: Lão ma vén sử giải thích quy củ",226450214,226450506,[[1,226450214,226450214,"Lão ma vén sử giải thích quy củ"],[2,226450214,226450308,"Ngũ ma truyền thụ khóa học toàn năng"],[3,226450308,226450308,"Nhà cây an nhàn không bỏ tu luyện"],[4,226450308,226450330,"Minh tưởng sâu ngưng thành xoáy hồn lỏng"],[5,226450330,226450330,"Triều sinh mệnh đến sớm lần nữa"],[6,226450330,226450330,"Song triều tẩy lễ xoáy hồn lưu điểm"],[7,226450330,226450330,"Nhìn thấu Lãn Đọa tỉnh về hiện thực"],[8,226450330,226450506,"Chờ đợi toàn viên tốt nghiệp từ biệt"]]],["Thánh Thành Vẫn Lạc Thiên · Màn thứ nhất: Thánh Linh nổ thành Mặc Vũ tuẫn chức",226450428,226460504,[[1,226450428,226450428,"Thánh Linh nổ thành Mặc Vũ tuẫn chức"],[2,226450428,226450428,"Nén bi thương vỗ về dân ổn định Thiên Đấu"],[3,226450429,226450429,"Tiếc tài ngầm hộ phe bồ câu Mặc Lam"],[4,226450506,226450506,"Theo mộng tra kho kinh hãi phá nội gián"],[5,226450506,226450506,"Lẻn kho thật cứu Thẩm đổi trang phục"],[6,226450506,226450506,"Dịch dung thoát doanh bỏ xe đi tàu"],[7,226450506,226450506,"Hai chị em chấn chỉnh truy tra đạn mất"],[8,226450507,226460504,"Ác mộng mất ngủ dần mượn rượu ngủ"],[9,226450508,226450508,"Bình an về thành tạm biệt hợp luyện"],[10,226450508,226450508,"Thăng Hoàng Đấu nhận nhiệm vụ dò tà"]]],["Thánh Thành Vẫn Lạc Thiên · Màn thứ hai: Rống đứt oán lưu phá Khô Lâu",226450508,226450510,[[1,226450508,226450508,"Rống đứt oán lưu phá Khô Lâu"],[2,226450508,226450509,"Báo tế đàn nhận thưởng trở lại học viện"],[3,226450509,226450509,"Vân Minh chỉ xoáy ngầm định dự bị"],[4,226450509,226450509,"Trọc Thế giải đáp gửi gắm giữ thế gian"],[5,226450510,226450510,"Mua xe dự hội nhận ra kẻ kích động dẹp loạn"],[6,226450510,226450510,"Sáu cường giả hội mặt nhận Ấn Băng Hỏa"],[7,226450510,226450510,"Thử sức trong bếp bàn chuyện thân thể nghe lời mật"]]],["Thánh Thành Vẫn Lạc Thiên · Màn thứ ba: Long huyết tửu phá chín phong song tuần",226450510,226450612,[[1,226450510,226450510,"Long huyết tửu phá chín phong song tuần"],[2,226450510,226450609,"Tỉ mỉ dung rèn thực sự thành Thánh Tượng"],[3,226450609,226450609,"Trở về tụ họp định trận thử sức song nhân"],[4,226450609,226450609,"Không giáp song kích thắng Tạ Nhạc"],[5,226450609,226450609,"Mượn búa thắng song nữ báo Thánh Tượng"],[6,226450609,226450609,"Hai chọi năm lỡ thời cơ cuối cùng nhận thua"],[7,226450612,226450612,"Nội gián thả xe huyết tế tích đạn"],[8,226450612,226450612,"Tâm triệu khó phân trước truyền cảnh báo"],[9,226450612,226450612,"Vòng tay báo động đêm triệu đồng đội"]]],["Thánh Thành Vẫn Lạc Thiên · Màn thứ tư: Cổ Nguyệt chấn thuộc hạ từ chối hợp mưu",226450612,226451211,[[1,226450612,226450612,"Cổ Nguyệt chấn thuộc hạ từ chối hợp mưu"],[2,226450612,226450612,"Trăm đạn chặn không ngoại thành nổ liên tiếp"],[3,226450612,226450612,"Thí Thần song lâm bảo vệ hạt giống"],[4,226450612,226450612,"Vân Minh nát thần ngã xuống hộ toàn thành"],[5,226450612,226450612,"Xả thân chắn đạn cánh bạc tới cứu"],[6,226450612,226450612,"Diệp Tinh Lan dẫn lục quái bế Nhã Lị rút lui"],[7,226450612,226450612,"Nghị trưởng kinh hoàng truy tra Thí Thần"],[8,226450612,226450612,"Lãnh Dao Thù trách Tháp chủ ngầm tranh ghế"],[9,226450612,226451211,"Phái diều hâu tái tổ Đường Môn chuyển ẩn"],[10,226450612,226450612,"Thầy cô đốt mạng một phút cứu học trò"]]],["Thánh Thành Vẫn Lạc Thiên · Màn thứ năm: Dưới đất giữ học một năm không rời",226450612,226470214,[[1,226450612,226460611,"Dưới đất giữ học một năm không rời"],[2,226450612,226450612,"Túc lão hộ truyền Long Dạ Nguyệt mang bảo bị thương"],[3,226450613,226450614,"Tự chữa trong rừng hộ tỉnh người mất trí"],[4,226450613,226450613,"Nghe nhầm ái nhân mất tới nơi thề thù"],[5,226450613,226470214,"Sau tin dữ bế tu từ chối hôn sự"],[6,226450614,226450614,"Thực thị nhận khỉ hộ Cổ Nguyệt lui địch"],[7,226450614,226450614,"Thần Long hợp thể chế ngự chim giết khỉ"],[8,226450614,226450614,"Ngân phù thu chim tạm lập ràng buộc"],[9,226450614,226450614,"Hiến dây kích hoạt Long Thần che chở"],[10,226450614,226450614,"Bốn hung nghiệm chủ lưu lại quan sát Long Ý"]]],["Thánh Thành Vẫn Lạc Thiên · Màn thứ sáu: Long mộng thấy tai tỉnh tạ di tặng",226450614,226451218,[[1,226450614,226450614,"Long mộng thấy tai tỉnh tạ di tặng"],[2,226450614,226450617,"Tới tường định kế hồn giới tặng Cổ Nguyệt"],[3,226450617,226450617,"Từ giả bại lộ kẹp Cổ Nguyệt phá tường"],[4,226450617,226450617,"Phá tường thực ẩn đào sông thoát vây"],[5,226450617,226450617,"Thành nhỏ nghe tai nạn định tâm mưu hậu sự"],[6,226450617,226450618,"Đêm liên lạc bạn cũ về thành trùng phùng"],[7,226450618,226450618,"Ngầm liên lạc hai thầy biết tin trọng thương"],[8,226450619,226450619,"Thánh quang nhổ tà Thần Tượng tỉnh lại"],[9,226450619,226451218,"Ẩn thân rèn giáp mưu đoạt binh quyền"]]],["Thánh Thành Vẫn Lạc Thiên · Màn thứ bảy: Trà lâu mật hội lại thăm Băng Hỏa",226450912,226451218,[[1,226450912,226450912,"Thẩm Nguyệt vào nghị viện muội muội nhớ cố nhân"],[2,226451028,226451028,"Dân cử Mặc Lam bước vào nghị viện"],[3,226451218,226451218,"Trà lâu mật hội lại mở bí cảnh"],[4,226451218,226451218,"Tám giáp dang cánh xuyên chướng vào cốc"],[5,226451218,226451218,"Cầu dược bất hòa song long vây khách"],[6,226451218,226451218,"Kim ngân thuần long lập lại ước dược"]]],["Thánh Thành Vẫn Lạc Thiên · Màn thứ tám: Song Long hộ Cúc cùng chia dược lực",226451218,226451222,[[1,226451218,226451218,"Song Long hộ Cúc cùng chia dược lực"],[2,226451218,226451218,"Tinh quang đoạt châu giữ quả tiếp sinh"],[3,226451218,226451218,"Hủy diệt ép thảo ăn trước một lá"],[4,226451218,226451218,"Tự Nhiên Chi Tử dẫn sáu hung thú tranh theo"],[5,226451218,226451218,"Huyết thệ Băng Hỏa hoa tím tạm gửi"],[6,226451218,226451218,"Hỗn Nguyên thành linh năm hung thú cùng gửi"],[7,226451218,226451218,"Tâm huyết hái hồng sáu linh về giống"],[8,226451218,226451218,"Thuốc tỉnh giấu ký ức tặng hoa xuất cốc"],[9,226451218,226451222,"Tái khám bàn việc quân chia bốn ngả"]]],["Huyết Thần Tòng Quân Thiên · Màn thứ nhất: Vạn dặm tây hành đêm cát nương tựa",226451222,226460405,[[1,226451222,226460101,"Vạn dặm tây hành đêm cát nương tựa"],[2,226460103,226460103,"Hương phá trùng độc truy sát sinh nghi"],[3,226460104,226460106,"Bồn địa khuyên ở lại hai ngày thu xếp"],[4,226460105,226460105,"Dịch dung ứng thi chia chức Đông Hải"],[5,226460106,226460106,"Khóc gọi quay về ngậm lệ chia tay lần nữa"],[6,226460106,226460106,"Theo định vị đi bộ bước vào núi tuyết"],[7,226460106,226460113,"Đi bộ leo đỉnh tuyết tới doanh trại Huyết Thần"],[8,226460106,226460405,"Liên tiếp vô địch liều kiếm thăng Trung tá hải quân"],[9,226460106,226460405,"Ngắm mây ngộ quyền Bắc Cương thăng Tá"],[10,226460106,226460405,"Nam quân tẩy lễ sau bại lại gắng"],[11,226460113,226460113,"Trạm gác kiểm thư chọn côn vào thi"],[12,226460113,226460113,"Cấm hồn hộ khảo thương giết Ba An"],[13,226460113,226460113,"Đứt tay hộ quan ngăn chú kết thúc thi"],[14,226460113,226460113,"Đăng ký nhập doanh nghe quy củ nhớ ngày về"],[15,226460113,226460113,"Đấu tay thắng cơm đầy bàn kinh ngạc"],[16,226460113,226460113,"Tướng tá xem băng cùng đánh giá dị tài"]]],["Huyết Thần Tòng Quân Thiên · Màn thứ hai: Phá cách phong Úy nhập chức Đặc Cần",226460114,226460122,[[1,226460114,226460114,"Phá cách phong Úy nhập chức Đặc Cần"],[2,226460114,226460114,"Lần đầu nghe về Thâm Uyên thề giữ sứ mệnh"],[3,226460114,226460120,"Một tuần học về Thâm Uyên lập chí tự cường"],[4,226460120,226460120,"Bỏ công góp vốn dựng xưởng Long Đường"],[5,226460120,226460120,"Quyền áp Bá Vương mở lĩnh vực giải hiềm khích"],[6,226460120,226460120,"Luyện lại nòng pháo Thánh Tượng lộ tài"],[7,226460120,226460120,"Vén thân phận khuyên con gái đổi luật giới hạn công"],[8,226460120,226460121,"Đơn lớn gặp cấm chuyển sang chiến đấu tích công"],[9,226460122,226460122,"Mua đồ trượt tuyết lần đầu tới Thâm Uyên thật"],[10,226460122,226460122,"Bắn tỉa thằn lằn vào trận Long Thương nghiệm năng lượng"],[11,226460122,226460122,"Kim Ngữ dọn hang Long Thương tụ năng lượng"]]],["Huyết Thần Tòng Quân Thiên · Màn thứ ba: Nghe triều gấp rút Huyết Tâm tiếp phòng",226460122,226460128,[[1,226460122,226460122,"Nghe triều gấp rút Huyết Tâm tiếp phòng"],[2,226460122,226460122,"Mở vực hiệp quân trọng thương Hắc Hoàng"],[3,226460122,226460122,"Huyết xoáy sụp ngưng thành Long Hạch"],[4,226460122,226460122,"Huyết đao chắn ngón song doanh mượn vực"],[5,226460122,226460122,"Mị Hoàng tập kích giết Huyết Bát lại cứu"],[6,226460122,226460122,"Hỏi thương nhận thân Huyết Doanh cùng bi thương"],[7,226460122,226460122,"Nhận Vô Tình nhậm biên ngoại giữ trách"],[8,226460122,226460122,"Thâm Uyên trăm đế tiền lộ chưa tỏ"],[9,226460122,226460128,"Bảy ngày ổn hạch tạm tránh tái chiến"],[10,226460128,226460128,"Công thành chờ hàm Huyết Cửu dạy liên lạc"],[11,226460128,226460128,"Lại thám triều lui chuẩn bị củng cố phòng tuyến"]]],["Chiến Võng Phá Uyên Thiên · Màn thứ nhất: Tháp nghị giải mới mở rộng thanh thế",226460128,226460131,[[1,226460128,226460128,"Tháp nghị giải mới mở rộng thanh thế"],[2,226460128,226460128,"Vào mạng ghi thật đăng ký song hạng"],[3,226460128,226460128,"Long Hạch ép Bá Vương thắng trận thử đầu"],[4,226460128,226460128,"Đoạt kiếm phong tiến giáp xa giành thắng"],[5,226460128,226460128,"Sáu lần gọi nghe tiếng hẹn nhau chờ đợi"],[6,226460128,226460128,"Từ chối thi đấu xin bế quan thầy cho phép đột phá"],[7,226460128,226460128,"Xin thanh toán bị từ chối mưu chế hắc giáp"],[8,226460128,226460128,"Thương sạch giáp tàn đôi bên thuận lợi"],[9,226460128,226460130,"Chuyển xưởng bị chiến đằng thắng vòng đầu"],[10,226460130,226460130,"Lão Đường tỉnh lại khẳng định Long Hạch"],[11,226460130,226460131,"Biết hiểm phong sau được truyền Vương Thương"]]],["Chiến Võng Phá Uyên Thiên · Màn thứ hai: Đứng yên thử thương phá giáp thắng đầu",226460131,226460218,[[1,226460131,226460131,"Đứng yên thử thương phá giáp thắng đầu"],[2,226460131,226460131,"Cầm thương cùng ăn mừng bạn thăng Tá"],[3,226460131,226460131,"Giáo chủ vào Uyên mưu tế Thần Quốc"],[4,226460201,226460201,"Băng vực thử thương dung huyết thắng bạn"],[5,226460201,226460201,"Gấp thăm ném nhầm Quân trưởng giải nghi"],[6,226460201,226460201,"Tranh tài định sách cùng hộ ánh bình minh"],[7,226460201,226460201,"Sống chết chia lợi liên thủ mở giới"],[8,226460202,226460202,"Thương ý xuyên khoang lại thắng đao giáp"],[9,226460202,226460216,"Song tuyến tám thắng được chuẩn thăm thân"],[10,226460216,226460217,"Hai ngày về nhà ôm nhau lại biệt"],[11,226460218,226460218,"Tuần hoàn đầu gặp cố hữu nhường thắng"]]],["Chiến Võng Phá Uyên Thiên · Màn thứ ba: Tam tiêu khốn giáp triệu rồng giành thắng",226460219,226460307,[[1,226460219,226460219,"Tam tiêu khốn giáp triệu rồng giành thắng"],[2,226460219,226460219,"Tắt nhẫn luyện đâm hẹn dưới tái chiến"],[3,226460219,226460219,"Lam Hoàng Thăng Thiên chặn tiêu phục mạnh"],[4,226460219,226460305,"Rèn vật liệu đổi dạy học giáp nửa tháng"],[5,226460228,226460228,"Bay bánh tăng hạm diễn tập lập công"],[6,226460301,226460301,"Trước giải cùng bàn hứa hộ phục trường"],[7,226460302,226460302,"Sau song quyết mật nghị khả thi"],[8,226460305,226460306,"Tụ nguyên một đêm lam hạch ngưng thành"],[9,226460306,226460306,"Bảy lá nảy sinh sườn tuyết nảy xanh"],[10,226460306,226460306,"Khỉ La thành linh hoàn đỏ thăng Đế"],[11,226460307,226460307,"Nói rõ giữ giống dựng lại tâm cây"]]],["Chiến Võng Phá Uyên Thiên · Màn thứ tư: Hứa thăng Thượng tá thử Bạch Kim Thương",226460307,226460311,[[1,226460307,226460307,"Hứa thăng Thượng tá thử Bạch Kim Thương"],[2,226460307,226460307,"Liên thắng thử thương chạm ý Thiên Phu"],[3,226460308,226460308,"Phong hàm Tá xin đấu Huyết Cửu"],[4,226460308,226460308,"Một trảo Tịch Diệt ép xuất tam giáp"],[5,226460308,226460308,"Tam linh hợp kích thắng Huyết Cửu"],[6,226460309,226460309,"Phong sao Tướng gánh trọng trách giải đấu"],[7,226460309,226460309,"Nhầm hàm sinh cãi kiểm vòng giải hiềm"],[8,226460309,226460309,"Định hồn rèn hẹn trăm trận luyện cùng"],[9,226460309,226460311,"Phá mười phong mọc cánh bắc cầu trời"],[10,226460311,226460311,"Thử cánh mất khống chấn nổ thua đầu"]]],["Chiến Võng Phá Uyên Thiên · Màn thứ năm: Mượn quyền rèn thân liên thắng vào vòng trong",226460313,226460322,[[1,226460313,226460313,"Hỏi Bản Thể được phép rèn thân"],[2,226460314,226460314,"Long dực phanh gấp song quyền thắng đầu"],[3,226460314,226460314,"Phân biệt nguyên tố hỏi lối Linh Vực"],[4,226460314,226460314,"Gọi Cổ giải hiềm mượn quyền rèn thân"],[5,226460315,226460315,"Song thuẫn hồi hoàn chấn bạo phá giáp"],[6,226460315,226460315,"Cổ Na tranh chấp giữ tình từ chối hợp"],[7,226460315,226460316,"Bên sông trùng phùng hai ngày ở bên"],[8,226460316,226460322,"Rèn xong giáp nền liên thắng vào vòng tròn"],[9,226460322,226460322,"Long Hống Chấn Bạo chặn Thúy Ma độn"]]],["Chiến Võng Phá Uyên Thiên · Màn thứ sáu: Cà phê tỏ tình từ chối giữ mộng sai",226460322,226460406,[[1,226460322,226460322,"Cà phê tỏ tình từ chối giữ mộng sai"],[2,226460322,226460322,"Thám đạo nuốt bóng tinh thần được lợi"],[3,226460322,226460322,"Nhận ma báo công tạm cấm đi lẻ"],[4,226460323,226460323,"Ngầm lệnh thâm nhập Tháp dự thi sứ giả"],[5,226460323,226460405,"Song thương phá băng Thiên Phu tiểu thành"],[6,226460323,226460323,"Cửu Đế hứa ước mưu nuốt thế giới"],[7,226460326,226460326,"Thi đạt dự bị ẩn mình xem giải"],[8,226460326,226460326,"Minh Đô nhận bóng Đế lệnh tìm người"],[9,226460406,226460406,"Dương huyết khống trường phá U Linh Vương"],[10,226460406,226460406,"Kiếm Hồn chém đao tuy bại đắc lộ"],[11,226460406,226460406,"Vân Qua mượn thế lực phá Tu La"]]],["Chiến Võng Phá Uyên Thiên · Màn thứ bảy: Xem phim nhận mạnh cà phê hẹn địch",226460407,226460410,[[1,226460407,226460407,"Xem phim nhận mạnh cà phê hẹn địch"],[2,226460407,226460407,"Hỏa truyền vào giáp treo thương thắng hiểm"],[3,226460407,226460407,"Vẽ dung nhan cũ tỏ tình đau nỗi mất nhà"],[4,226460408,226460408,"Ác Ma trọng quyền nát giáp thắng hiểm"],[5,226460408,226460408,"Phá cửa thăm thương kịp thời đỡ lấy"],[6,226460408,226460409,"Khổ chiến ngẫm đường tạm quy chỉnh hợp"],[7,226460408,226460410,"Buông bỏ mộng sai cược giải mời hẹn"],[8,226460409,226460409,"Giấu linh vướng giáp chia kim giành thắng"],[9,226460409,226460409,"Bên cửa sổ nhớ Cổ lắng chí phục trường"],[10,226460410,226460410,"Đao thương cộng hưởng bỏ giải vào chung kết"],[11,226460410,226460410,"Ngộ cơ từ quân thẳng hướng Tuyết Lĩnh"]]],["Chiến Võng Phá Uyên Thiên · Màn thứ tám: Đền vé dừng mạng gia cố đổi khoang",226460410,226460416,[[1,226460410,226460414,"Đền vé dừng mạng gia cố đổi khoang"],[2,226460411,226460411,"Nhận biết bong bóng sợ nhiễu đồng tử tím phá cục"],[3,226460411,226460412,"Hạ chùy tĩnh tâm nhận ra thương khai phong"],[4,226460411,226460411,"Đường hầm trống nghe tiếng vang nghiêm lệnh trực chiến"],[5,226460412,226460412,"Tim vang phá tinh quyền áp Phỉ Thúy"],[6,226460413,226460415,"Đổi khoang hỏi cục diện ngưng chí đón sư huynh"],[7,226460415,226460415,"Bỏ tay dụ thương trí thắng sư huynh"],[8,226460415,226460415,"Đoạt quán chấn quân cầu được tiên thiên"],[9,226460415,226460415,"Giục giết bị từ chối phái Hùng sang tây tìm"],[10,226460416,226460416,"Khe phong ấn thấm sương bóng tối vượt giới"],[11,226460416,226460416,"Trường thương nghênh chiến đao thuẫn Khô Lâu"]]],["Chiến Võng Phá Uyên Thiên · Màn thứ chín: Tam linh hợp trận đoạt song quán",226460416,226460416,[[1,226460416,226460416,"Tam linh hợp trận đoạt song quán"],[2,226460416,226460416,"Ma Hoàng vượt phong máu nhuộm đường hầm chính"],[3,226460416,226460416,"Tiết kiệm năng lượng ổn định quân chờ cơ hội bắt Hoàng"],[4,226460416,226460416,"Song cực hạn lập vực bắt Ma Hoàng"],[5,226460416,226460416,"Sinh Mệnh Chủng khóa hạch hủy tầng đầu tiên"],[6,226460416,226460416,"Thánh Quân tỉnh lệnh chư vương hiến tế"],[7,226460416,226460416,"Đuổi khóa hạch kiến lại diệt một tầng"],[8,226460416,226460416,"Chín thần dẫn linh mở lại trận phong ấn"],[9,226460416,226460416,"Cự long quá tải kinh động Hắc Đế"],[10,226460416,226460416,"Tự Nhiên Chi Tử nhập trận chưởng triều"]]],["Chiến Võng Phá Uyên Thiên · Màn thứ mười: Cửu tà bạo khởi tập kích Huyết Thần",226460416,226460416,[[1,226460416,226460416,"Cửu tà bạo khởi tập kích Huyết Thần"],[2,226460416,226460416,"Cửu cũ đốt mạng giữ vững vị trí trận"],[3,226460416,226460416,"Sáu thảo mở vực dẫn chín linh"],[4,226460416,226460416,"Vương Giả Chi Lộ xuyên giết một vương"],[5,226460416,226460416,"Ánh sáng xanh tắt lửa cứu về Cửu cũ"],[6,226460416,226460416,"Thánh Quân lâm phong vạn quân mượn linh"],[7,226460416,226460416,"Đao Ma sư huynh lên đỉnh thấy trận"],[8,226460416,226460416,"Đốt mạng phá phong liều chết một phen"],[9,226460416,226460416,"Ngân Long hợp thân trấn lui Thánh Quân"],[10,226460416,226460416,"Na Nhi từ chối để Cổ Nguyệt ra đi một mình"]]],["Chiến Võng Phá Uyên Thiên · Màn thứ mười một: Giả hình tuyết trói ép tiếng cầu cứu",226460416,226460503,[[1,226460416,226460417,"Giả hình tuyết trói ép tiếng cầu cứu"],[2,226460416,226460416,"Thánh Quân sau bại lại mưu liên minh nhân loại"],[3,226460417,226460417,"Tỉnh dậy thấy sắc xanh tàn được phong Huyết Long"],[4,226460417,226460417,"Đề nghị xuất ngũ đổi thành phái đi ngoài"],[5,226460417,226460417,"Linh Vực thông suốt sơ sinh Long Uy"],[6,226460417,226460417,"Long Cương chắn đạn cứu song hùng"],[7,226460417,226460503,"Ổn định cảnh giới rèn vật liệu chuẩn bị tốt cho viễn hành"],[8,226460503,226460503,"Biên đội Huyết Long từ biệt núi tuyết"],[9,226460503,226460503,"Hợp đội kinh lui Khủng Trảo Hùng Quân"],[10,226460503,226460503,"Nghỉ doanh giải thích đao nhận biết tia sáng mới"]]],["Minh Đô Quy Tụ Thiên · Màn thứ nhất: Long Nguyệt đổi xe lẻn vào Minh Đô",226460503,226460506,[[1,226460503,226460504,"Long Nguyệt đổi xe lẻn vào Minh Đô"],[2,226460504,226460504,"Vũ Tuyết nhận chức đội phó"],[3,226460504,226460504,"Huệ Nhân Đường kiểm lệnh hỏi chính cục"],[4,226460504,226460504,"Hóa danh Cổ Nguyệt hồn rèn đổi vàng"],[5,226460504,226460504,"Hẹn tỷ đêm đi nhớ trường xưa"],[6,226460504,226460504,"Đêm cứu Thẩm Tinh ép tỉnh rượu"],[7,226460505,226460505,"Cà phê trùng phùng tỷ đệ khóc kể"],[8,226460505,226460505,"Không lệnh lục soát bốn giáp đều gục"],[9,226460505,226460505,"Quân cảnh tranh người Thẩm Tinh nhận điều động"],[10,226460505,226460505,"Mật đàm chính cục tạm hoãn dựng cờ"],[11,226460506,226460506,"Chia toa rời Minh trở lại Thiên Đấu"],[12,226460506,226460506,"Truy hỏi lộ tin sống chị gái gấp triệu"]]],["Minh Đô Quy Tụ Thiên · Màn thứ hai: Trở về gặp hai thầy hứa hẹn kế nghiệp thợ rèn",226460506,226460805,[[1,226460506,226460506,"Trở về gặp hai thầy hứa hẹn kế nghiệp thợ rèn"],[2,226460506,226460506,"Huyết tế kim thủy hồn rèn nhập giáp"],[3,226460506,226460805,"Ba tháng quán thể dung thành sáu kim"],[4,226460516,226460516,"Hao nguồn khôi phục tầng tộc dơi tiếp sinh"],[5,226460621,226460621,"Tinh tế tẩy lễ Chính Vũ lại tiến"],[6,226460621,226460621,"Tinh kiếm cắt thác hủy quang nuốt dòng"],[7,226460621,226460621,"Thời Không Long Ảnh lặng đối Vân Qua"],[8,226460621,226460621,"Tinh Linh nhập thể quan đài tấn Thánh"],[9,226460622,226460622,"Ông nội vạch ranh giới hứa điều kiện viện trợ"],[10,226460706,226460706,"Thăm dò hồ cũ trước mang về hình ảnh"],[11,226460708,226460708,"Nghiên cứu lập công phá cách thăng vị"],[12,226460708,226460708,"Mật điện báo nghiên cứu giới hạn giữ bí mật"],[13,226460718,226460718,"Mượn long tâm đổi minh mở rộng Thú Đài"]]],["Minh Đô Quy Tụ Thiên · Màn thứ ba: Đao hồn tỉnh Kim chín hoàn tôn chủ",226460805,226460808,[[1,226460805,226460805,"Đao hồn tỉnh Kim chín hoàn tôn chủ"],[2,226460805,226460805,"Thẳng thắn nói rõ đao hồn vẫn làm đồng bạn"],[3,226460805,226460805,"Ký ức trong đao báo cho trận chiến cũ"],[4,226460805,226460805,"Thăm dò hồ thấy bức xạ cứu cấp phó"],[5,226460805,226460805,"Đáy hồ trồng cây tặng lại sinh mệnh"],[6,226460805,226460805,"Mèo hổ chiến xong nhận ra Ti Đóa"],[7,226460805,226460805,"Khóc ôm người cũ nghe tin mọi người còn sống"],[8,226460805,226460805,"Lặn cửa vào nơi trú ẩn gặp lại áo trắng"],[9,226460805,226460805,"Thầy trò định kế chia đợt nhập thế"],[10,226460805,226460805,"Vương Lộ chặt sương thầy trò thử mũi nhọn"],[11,226460805,226460808,"Ngũ Cường bàn giáp tiếp nối vật liệu rèn"]]],["Minh Đô Quy Tụ Thiên · Màn thứ tư: Vô Tình từ chủ cùng đẩy Vũ Lân",226460805,226460808,[[1,226460805,226460805,"Vô Tình từ chủ cùng đẩy Vũ Lân"],[2,226460808,226460808,"Ẩn hơi qua dò xét thấy sâu Đường Môn"],[3,226460808,226460808,"Vén tài sản bàn liên minh định sứ hai nước"],[4,226460808,226460808,"Đương nhiên tiếp nhận chức chủ Đường Môn"],[5,226460808,226460808,"Dưới lòng đất gặp lại Long Lão nội viện"],[6,226460808,226460808,"Long Lão dạy bài học vị diện chọn người"],[7,226460808,226460808,"Song vị kế nhiệm nhận thương tiếp bảo"],[8,226460808,226460808,"Đón về Chính Vũ gặp lại sư trưởng"],[9,226460808,226460808,"Thánh Dung tam kỹ chém rồng lưu tình"],[10,226460808,226460808,"Cô chú tích thế Long Lão thành toàn"],[11,226460808,226460808,"Cách gang tấc nhẫn nhịn gặp lặng chờ Băng Tâm"]]],["Minh Đô Quy Tụ Thiên · Màn thứ năm: Bảy mươi ức đấu giá được Băng Tâm",226460808,226460810,[[1,226460808,226460808,"Bảy mươi ức đấu giá được Băng Tâm"],[2,226460808,226460808,"Hãn Hải nhập trán xa kết phương kia"],[3,226460808,226460810,"Hỏi thầy biết tin gấp tra thành cao"],[4,226460809,226460809,"Ngân Long soi màn xa ngắm ca ca"],[5,226460809,226460809,"Lấy kỹ thuật đổi tài nguyên nghị hội phủ quyết"],[6,226460810,226460810,"Quang ám truyền vực chân không thử áp"],[7,226460810,226460810,"Nhà ga thử vai Thất Quái trùng phùng"],[8,226460810,226460810,"Áo trắng đón về cả môn rơi lệ mừng vui"],[9,226460810,226460810,"Bàn giáp định chiến dẫn huynh nhập môn"],[10,226460810,226460810,"Tam hung giấu chủ lại mưu chặn giết"]]],["Minh Đô Quy Tụ Thiên · Màn thứ sáu: Nhịp tim giải vây kim ngân phản khống",226460810,226461109,[[1,226460810,226460810,"Nhịp tim giải vây kim ngân phản khống"],[2,226460810,226460810,"Long Lão quở kiêu ngạo mặc giáp tái chiến"],[3,226460810,226460810,"Dụ màn kéo về lại rơi Tinh Vực"],[4,226460810,226460810,"Vương Lộ phá vây Kình Thiên nát sao"],[5,226460810,226460810,"Hủy chưởng đánh lén lồng hấp cản viện"],[6,226460810,226460810,"Sinh mệnh giải thương pháp đao định cục"],[7,226460810,226461109,"Ba tháng hợp luyện song chế song giáp"],[8,226460810,226460810,"Hai điện định chí đắp nền kháng Thánh Quân"],[9,226461109,226461109,"Mượn bạn học ngụy trang vượt kiểm tra gắt"],[10,226461109,226461109,"Trước lúc ra khơi định cân bằng lấy viện trợ ngăn chiến tranh"]]],["Thiên Hải Phong Bạo Thiên · Màn thứ nhất: Gió biển thoái thác thẳng thắn mong nhà",226461109,226461114,[[1,226461109,226461109,"Gió biển thoái thác thẳng thắn mong nhà"],[2,226461109,226461109,"Sóng thần hộ người khoan đất thoát truy kích"],[3,226461109,226461109,"Ẩn mình tránh tra mưu chuyển luận chiến"],[4,226461109,226461109,"Hãn Hải hỏi tội tra ra-đa trước"],[5,226461109,226461109,"Anh hỏi Huyết Long em đảm bảo tin cậy"],[6,226461109,226461109,"Giám sát giả lộ tẩy bí mật thật thuyết phục"],[7,226461109,226461109,"Hải Thần Lệnh xuống mưu mồi dụ tà"],[8,226461114,226461114,"Sụp đường cướp xe Thần Thoa thu hàng"],[9,226461114,226461114,"Đa Tình vây Phượng tiếng chuông tới cứu"],[10,226461114,226461114,"Pháp Đao nứt chuông cường địch trốn thoát"],[11,226461114,226461114,"Xác độc không khai Hãn Hải chiêu hiền"]]],["Thiên Hải Phong Bạo Thiên · Màn thứ hai: Tiếc tài thúc nghị hai quân luân phiên",226461114,226461115,[[1,226461114,226461114,"Tiếc tài thúc nghị hai quân luân phiên"],[2,226461114,226461114,"Tình cũ làm chìa giục về mời Long"],[3,226461114,226461114,"Trên tàu bị khống chế vảy bạc phá mê hoặc"],[4,226461114,226461114,"Cổ Nguyệt bày đòn đoạt lại đường sống"],[5,226461114,226461114,"Xuống đất giải nghi trùng phùng ân sư"],[6,226461114,226461114,"Mời Long ra biển xóa dấu trân trọng tình yêu"],[7,226461114,226461114,"Trên sườn núi một tiếng gọi Hãn Hải hiện thân"],[8,226461114,226461114,"Lệ ôm hối yêu Long từ chối đền bù muộn màng"],[9,226461114,226461114,"Giữ thoi một năm hẹn đổi hồn Vân"],[10,226461114,226461115,"Truyền lời được hứa dư luận chuyển tà"]]],["Đấu Linh Cứu Thân Thiên · Màn thứ nhất: Ngàn linh lặn biển bí mật tới Đấu Linh",226461115,226470116,[[1,226461115,226461115,"Ngàn linh lặn biển bí mật tới Đấu Linh"],[2,226461115,226461115,"Hãn Hải sơ kết nối tiếng gọi xa xăm"],[3,226461115,226470114,"Ngàn năm nhập tâm hai tháng ngộ thời gian"],[4,226461215,226461215,"Hồn rèn đặt làm Lam Hoàng thành giáp"],[5,226470114,226470114,"Trước tới Linh Ba Thánh Linh áp ngạo"],[6,226470114,226470116,"Triển vực tìm thân mượn tuyến giả tiềm"],[7,226470114,226470114,"Tháp nghị giấu tà bí mật thanh lọc nghiên cứu viên"],[8,226470116,226470116,"Mượn áo thông quan kinh hoàng nghe tiếng cha gọi"],[9,226470116,226470116,"Giành cha giết tà Thời Vực sơ thành"],[10,226470116,226470116,"Lục Thảo hộ thân phá đất cầu y"]]],["Đấu Linh Cứu Thân Thiên · Màn thứ hai: Huyết Long mất khống Trấn Ngục hủy tháp",226470116,226470119,[[1,226470116,226470116,"Huyết Long mất khống Trấn Ngục hủy tháp"],[2,226470116,226470116,"Ngân Long quấn huyết nhổ vảy trấn hồn"],[3,226470116,226470116,"Na kể song tâm Cổ vẫn ngủ say"],[4,226470116,226470116,"Băng châu nhập lân răn dè cuồng sát"],[5,226470116,226470118,"Thu dọn bảo vệ mọi người hoàng thất im tiếng"],[6,226470116,226470116,"Tiên linh hộ mệnh thánh quang nối sống"],[7,226470118,226470118,"Vực ổn trở về hơi thở cha vẫn còn"],[8,226470119,226470119,"Sáng ôm mẹ vui chuẩn bị bữa cơm gia đình"],[9,226470119,226470119,"Huyết chú lại cướp đoàn tụ sắp tận"]]],["Đấu Linh Cứu Thân Thiên · Màn thứ ba: Lúc biệt để phương vén không phải con ruột",226470119,226470221,[[1,226470119,226470119,"Lúc biệt để phương vén không phải con ruột"],[2,226470119,226470119,"Cha con nhận nhau truyền Vô Định"],[3,226470119,226470119,"Xuyên giới đón ngọc hứa cứu thân nhân"],[4,226470119,226470119,"Sau khi tỉnh giấu đau hỏi huyết thù"],[5,226470119,226470119,"Thông báo hủy Tháp thúc đẩy hoàng đế chọn Đường Môn"],[6,226470120,226470120,"Chủ động tới cung hồi tố lập uy"],[7,226470120,226470120,"Ký kết toàn bộ phương án vật tư nhập kho"],[8,226470121,226470214,"Đi biển ngưng tám hoàn luyện Tiên Thiên"],[9,226470122,226470221,"Chứng cứ phản kích video phản tác dụng"]]],["Ngũ Thần Chi Quyết Thiên · Màn thứ nhất: Mặt cười đón chủ hẹn đêm thử tay",226470214,226470216,[[1,226470214,226470214,"Mặt cười đón chủ hẹn đêm thử tay"],[2,226470214,226470214,"Bụng vàng mông bạc vây khốn tân tám hoàn"],[3,226470214,226470214,"Bạch Vân Thiên Tải làm kinh động Tiếu Diện"],[4,226470215,226470215,"Thất Quái sống sót bạn cũ hẹn chiến"],[5,226470215,226470215,"Vân Nhi thăm Long Dược cầu giúp trùng phùng"],[6,226470215,226470215,"Thái tử sơ hội ngược lại bị mời xem vũ khí"],[7,226470215,226470215,"Ion nặng xuyên giáp làm chấn động Thái tử"],[8,226470215,226470215,"Giấu giới hạn bàn hỗ trợ răn đe lẫn nhau"],[9,226470216,226470216,"Vào triều gặp cố nhân chờ nghị quốc sự"]]],["Ngũ Thần Chi Quyết Thiên · Màn thứ hai: Từ chối liên hôn khó lấy tình đổi nước",226470216,226470219,[[1,226470216,226470216,"Từ chối liên hôn khó lấy tình đổi nước"],[2,226470216,226470216,"Ngũ Thần không giới hạn tuổi vẫn nguyện nghênh chiến"],[3,226470216,226470216,"Vượt biển xin chỉ thị nhận được trao quyền thật sự"],[4,226470216,226470216,"Vân bảo vệ trận chiến chọc giận cha không lùi bước"],[5,226470216,226470218,"Công khai Ngũ Thần bội ước trói Đường"],[6,226470216,226470216,"Địch cũ mời chiến hai đội đều thiếu thủ lĩnh"],[7,226470216,226470219,"Bế quan viên mãn chờ Ngũ Thần"],[8,226470217,226470217,"Học tỷ rơi lệ đón hai đội bày trận"],[9,226470217,226470217,"Đoạn tháp hợp kích Lục Quái thắng Thiên Vương"],[10,226470217,226470218,"Rượu gạo tan hiềm khích kề vai có thể kỳ vọng"],[11,226470219,226470219,"Mượn công cắt liêm Lam Hoàng thắng trận đầu"]]],["Ngũ Thần Chi Quyết Thiên · Màn thứ ba: Kẻ bại giữ ước lật kèo thắng kính trọng",226470219,226470224,[[1,226470219,226470219,"Kẻ bại giữ ước lật kèo thắng kính trọng"],[2,226470219,226470219,"Bình luận thấy toan tính chúc thắng cảnh báo mạnh"],[3,226470219,226470219,"Thắng trận đầu mang đơn hàng danh vọng tăng"],[4,226470219,226470219,"Tà niệm lại cầu xin cuối cùng bị quở trách"],[5,226470219,226470224,"Ẩn trận rượu thuốc mưu ép hôn"],[6,226470220,226470220,"Lời chào yên lòng người tới trận Hồn linh"],[7,226470220,226470220,"Long Tinh cược tiên thảo tháp địch xuất trận"],[8,226470220,226470220,"Bản mệnh tranh thắng Lôi Ngục vây Kim Long"],[9,226470220,226470220,"Lôi Đằng phản chiến Tứ Linh tan rã"],[10,226470220,226470220,"Phá khế ước quy thân chắn tập kích lại thắng"],[11,226470220,226470220,"Hỏi duyên cớ Lôi Đằng rời bỏ khế ước"],[12,226470220,226470220,"Na vào tháp giấu nỗi lo gặp chủ oán hận"]]],["Ngũ Thần Chi Quyết Thiên · Màn thứ tư: Nhã cùng đi bộ Tinh cược giữ lời",226470221,226470222,[[1,226470221,226470221,"Nhã cùng đi bộ Tinh cược giữ lời"],[2,226470221,226470221,"Chín hoàn đỏ ra sân Ngũ Hành ép rồng"],[3,226470221,226470221,"Song Chân chia chiến Hồi Tố tránh châm"],[4,226470221,226470221,"Long Hoàng Trấn Ngục ép Ngũ Hành Tráo"],[5,226470221,226470221,"Lồng vỡ xuyên ngực cản Hồi Tố"],[6,226470221,226470221,"Màn sáng lâm chung kể nỗi oan của mẹ"],[7,226470221,226470221,"Giữ hồn trả châu cứu lại Kỳ Lân"],[8,226470221,226470221,"Tháp lệnh dò xét gần Na nhân cơ hội ứng phó"],[9,226470222,226470222,"Thánh Quang dưỡng mệt đế ưng thuận toàn án"],[10,226470222,226470222,"Kim Cương thu thương Kình Thiên phản thắng"],[11,226470222,226470222,"Kình Thiên di quang nhận mẹ hồi tâm"]]],["Ngũ Thần Chi Quyết Thiên · Màn thứ năm: Thánh Linh vượt hạn một đời chúc con",226470222,226470224,[[1,226470222,226470222,"Thánh Linh vượt hạn một đời chúc con"],[2,226470222,226470222,"Na tới cảnh báo tháp ôm nhau lại biệt ly"],[3,226470222,226470222,"Cực Hạn biến đổi mới đế đổi kế hoạch hòa"],[4,226470222,226470222,"Thuốc khống chế Ma Hoàng mật lệnh giết Vũ"],[5,226470222,226470222,"Ba mẫu hạm ngầm hành quân ép Tinh La"],[6,226470222,226470222,"Cực Hạn Hồn rèn đúc Long Nguyệt Ngữ"],[7,226470223,226470223,"Trước trận cuối định ngày về buông bỏ thắng thua"],[8,226470223,226470223,"Hai mươi tám kích khó lay chuyển bốn chữ"],[9,226470223,226470223,"Huyết vực kinh lui bốn chữ lại chịu oanh kích"],[10,226470223,226470223,"Pháp Đao phá vực Ngũ Thần toàn thắng"],[11,226470223,226470223,"Mừng năm thắng Tiên Thiên cuối cùng đại thành"],[12,226470224,226470224,"Cha ưng thuận viện khoa học giúp giữ người"]]],["Ngũ Thần Chi Quyết Thiên · Màn thứ sáu: Giữ ước giao hàng vào cung tiễn biệt",226470224,226470225,[[1,226470224,226470224,"Giữ ước giao hàng vào cung tiễn biệt"],[2,226470224,226470224,"Phố nổ Minh Vực thương Tiếu Diện"],[3,226470224,226470224,"Thánh Long viện giá thần cách chấn Minh"],[4,226470224,226470224,"Ném thương nuốt kỵ chọc giận Minh Vương"],[5,226470224,226470224,"Thần Thánh Thế Thân đón mẹ lui Minh"],[6,226470224,226470224,"Mẹ giải Chuẩn Thần lo thế lực tà"],[7,226470224,226470224,"Thuốc dời tẩm cung cự tuyệt ép gần"],[8,226470224,226470225,"Một đêm giao dung cửu thải tẩy thân"],[9,226470225,226470225,"Công viên tái biệt hồn hạch sơ song"],[10,226470225,226470225,"Thẳng thắn thưa mẹ giải nghi tình"]]],["Quy Hải Phục Viện Thiên · Màn thứ nhất: Sớm từ biệt Tinh La tàu ngầm trở về",226470225,226470225,[[1,226470225,226470225,"Sớm từ biệt Tinh La tàu ngầm trở về"],[2,226470225,226470225,"Kế bại Đế nữ thả người đi xa"],[3,226470225,226470225,"Về bến khổ tu chợt nghe báo động"],[4,226470225,226470225,"Giấu tàu phái Tạ dò hạm báo nước"],[5,226470225,226470225,"Mượn địa hình đáy biển lặn bùn sâu"],[6,226470225,226470225,"Tam xoa dẫn biển dò xa ba hạm"],[7,226470225,226470225,"Truyền tin lộ dấu chấn động rơi biển"],[8,226470225,226470225,"Băng tuyết vây bắt mượn sóng thoát hiểm"],[9,226470225,226470225,"Biển cự Hãn Hải ngược giục tiến quân"],[10,226470225,226470225,"Tiếc biển bỏ nổ dẫn động phong vân"],[11,226470225,226470225,"Thánh Linh báo nguy thúc Đế gấp bị"],[12,226470225,226470225,"Lôi Đằng nuốt mây hạm trận khổ chống"]]],["Quy Hải Phục Viện Thiên · Màn thứ hai: Hoàn cha phong lôi chín hoàn thành thật",226470225,226470430,[[1,226470225,226470225,"Hoàn cha phong lôi chín hoàn thành thật"],[2,226470225,226470226,"Mượn sóng về tàu tỉnh định phong hào"],[3,226470225,226470225,"Đế giữ bờ cự thử biển đốc bị"],[4,226470301,226470301,"Ra biển thử đầu Sâm La Lôi Ngục"],[5,226470301,226470301,"Lôi tiên phá không đánh tỉnh Tạ Giải"],[6,226470301,226470301,"Chỉ thủ liên công mỗi người ngộ chân thân"],[7,226470301,226470430,"Hành trình dài hợp luyện giáp dần thành"],[8,226470302,226470302,"Một đạn Truy Hồn lui Liên trăm dặm"],[9,226470402,226470402,"Minh Kính báo trước Tào rút Huyết Thần"]]],["Quy Hải Phục Viện Thiên · Màn thứ ba: Nghị hội định tội phong cửa chặn cảng",226470403,226470603,[[1,226470403,226470502,"Nghị hội định tội phong cửa chặn cảng"],[2,226470430,226470430,"Nghe đình chiến càng nghe danh phản quốc"],[3,226470503,226470503,"Về môn nhận lệnh nghịch áp bàn phục viện"],[4,226470503,226470602,"Bí mật trù bị hơn tháng tinh nuôi hạt hồ"],[5,226470504,226470504,"Thần Thoa đổi tàn hồn dạy cải trang"],[6,226470603,226470603,"Giả Vân giơ thương phục viện an ủi thân nhân"],[7,226470603,226470603,"Danh Vân lui Tháp quần sinh thấy trời"],[8,226470603,226470603,"Quỷ Tháp mật liên muốn lại hủy viện"],[9,226470603,226470603,"Vật tư tới hồ Trung tá chặn cản"],[10,226470603,226470603,"Đốt khế ước rơi ống kính lui quân"]]],["Quy Hải Phục Viện Thiên · Màn thứ tư: Nửa tháng dựng lồng cựu học sinh tụ lực",226470603,226470703,[[1,226470603,226470618,"Nửa tháng dựng lồng cựu học sinh tụ lực"],[2,226470618,226470618,"Đêm cung chín lá hoãn mầm khô"],[3,226470619,226470619,"Quỷ từ chối giúp tháp chọn viện trợ mạnh hơn"],[4,226470619,226470619,"Lẻn rừng tìm tinh lọt vòng vây bốn hung thú"],[5,226470619,226470619,"Tinh di hợp công tạm ép ba thú"],[6,226470619,226470619,"Đế chỉ phá đao cả đội tan tác"],[7,226470619,226470619,"Kích động bạch vân phá không rời rừng"],[8,226470619,226470619,"Ngân trảo hộ bạn trấn phục bốn hung thú"],[9,226470619,226470620,"Bảy người báo mất tích Tứ Cực tạm chờ"],[10,226470619,226470703,"Thân phàm đường dài vượt ải khảo đầu"]]],["Ngân Long Chiêu Thân Thiên · Màn thứ nhất: Mượn nghi thức trao kế chiêu thân",226470625,226470726,[[1,226470625,226470625,"Mượn nghi thức trao kế chiêu thân"],[2,226470626,226470626,"Trượng Đình hiến kế ngầm thêm sát cục"],[3,226470627,226470627,"Tháp cho quyền hạn Na thuận đặt cửa"],[4,226470627,226470726,"Thưởng lớn Minh Đô chiêu tập quần anh"],[5,226470703,226470703,"Về viện hiểu cục vẫn định dự hội"],[6,226470703,226470703,"Minh Quỷ mượn đại hội khóa người bí mật"],[7,226470707,226470707,"Huyết Long từ biệt môn trở về quân đoàn"],[8,226470708,226470708,"Thiếu chủ Lam Điện cải trang vào Minh"],[9,226470708,226470708,"Tránh ôm Trượng Đình một mình ngắm vảy vàng"],[10,226470708,226470708,"Được phép ở Minh thầy truyền Thiên Rèn"]]],["Ngân Long Chiêu Thân Thiên · Màn thứ hai: Ba chùy thị phạm độ kiếp thiếu một",226470708,226470718,[[1,226470708,226470708,"Ba chùy thị phạm độ kiếp thiếu một"],[2,226470708,226470708,"Lần đầu thử Trầm Ngân tự dẫn bảy nguyên tố"],[3,226470708,226470708,"Ba kim độ sét lần đầu thành Thần Tượng"],[4,226470708,226470708,"Mạng lưới quan hệ ngầm xếp chín người vào vòng"],[5,226470718,226470718,"Ngọc Long Nguyệt vào sân chờ Ngân Long"],[6,226470718,226470718,"Thưởng Thăng Linh Dịch củng cố lệ thuộc tháp"],[7,226470718,226470718,"Ba cửa điểm tuyệt đối biết Lam Phật Tử"],[8,226470718,226470718,"Giấu vực giấu rèn nhường Lam dẫn trước"],[9,226470718,226470718,"Lôi thiểm tam giác nổ giáp lưu danh"],[10,226470718,226470718,"Vào Vạn Thú Đài kinh chim không giết"]]],["Ngân Long Chiêu Thân Thiên · Màn thứ ba: Hộ vượn chấn búa nghiệm đài sinh tử",226470718,226470718,[[1,226470718,226470718,"Hộ vượn chấn búa nghiệm đài sinh tử"],[2,226470718,226470718,"Độc hoa mộng phát hắc vực phản phệ"],[3,226470718,226470718,"Hùng bá liên vỗ lôi tiên giải nguy"],[4,226470718,226470718,"Cứu Lam giải độc mới biết thân nữ"],[5,226470718,226470718,"Đánh nhầm giải thích lại giữ ba canh"],[6,226470718,226470718,"Hồ cấm Song Vương phá Lôi Ngục"],[7,226470718,226470718,"Lam cứu phá không hai người cùng kẹt"],[8,226470718,226470718,"Báo tên thật ngân trảo lại cướp người"],[9,226470718,226470718,"Song Vương nghi thân chia nhau giữ và tìm người"],[10,226470718,226470718,"Ngoài đài giả quên cứu nhau mỗi người đi một ngả"]]],["Ngân Long Chiêu Thân Thiên · Màn thứ tư: Hắc giáp diễn lại nhận chứng chỉ bát cấp",226470718,226470802,[[1,226470718,226470718,"Hắc giáp diễn lại nhận chứng chỉ bát cấp"],[2,226470718,226470718,"Màn bạc rút đi vẫn khuyên rời"],[3,226470719,226470719,"Vân Qua cận thân bại Bá Hỏa"],[4,226470721,226470721,"Lôi ngục áp sói thắng trận đầu"],[5,226470721,226470721,"Thung lũng bắc ẩn trận mượn giải che mắt"],[6,226470721,226470801,"Hợp kim dẫn kiếp bốn thắng thăng cấp"],[7,226470801,226470801,"Đông Phong cầu sửa cường địch cùng bảng"],[8,226470802,226470802,"Bốc thăm trăm mạnh cường địch sóng đôi"],[9,226470802,226470802,"Song qua lôi quyền xung đột bên sân"],[10,226470802,226470802,"Tam kim thành thần vẫn đuổi thất kim"]]],["Ngân Long Chiêu Thân Thiên · Màn thứ năm: Tuần hoàn khai chiến thú đài thu khách",226470803,226470804,[[1,226470803,226470803,"Tuần hoàn khai chiến thú đài thu khách"],[2,226470803,226470803,"Thịt nướng chưa nếm vội tới hẹn bên hồ"],[3,226470803,226470803,"Thân tộc ép buộc đồng đội che chở"],[4,226470803,226470803,"Ba chiêu hộ bạn giáp nứt không lùi"],[5,226470803,226470803,"Chấn Thiên nhận thua thu dư lực quyền"],[6,226470803,226470803,"Ông cháu cách âm vén Ma Môn"],[7,226470803,226470803,"Hoãn phong nửa năm hẹn về thăm cha"],[8,226470804,226470804,"Trong sương đốn ngộ Long Hoàng Phá"],[9,226470804,226470804,"Tặng nước hộ thương từ mẫu trị nguyên"],[10,226470804,226470804,"Trong xe bàn con tìm lại hy vọng"]]],["Ngân Long Chiêu Thân Thiên · Màn thứ sáu: Ba ngày trầm tư thất thải nhập hải",226470804,226470813,[[1,226470804,226470806,"Ba ngày trầm tư thất thải nhập hải"],[2,226470807,226470807,"Thú linh có thể thu ngầm dệt khống chế"],[3,226470808,226470808,"Phòng nghỉ tranh phong giận đuổi Trượng Đình"],[4,226470808,226470808,"Roi sét hóa tay quật bay Hắc giáp"],[5,226470808,226470808,"Chỉ đao xem côn chiêu mộ nhân tài quân đội"],[6,226470808,226470808,"Cùng địch khó chung đường lệ biệt"],[7,226470808,226470810,"Ký ức buồn cụ tượng phản phác quy chân"],[8,226470813,226470813,"Lời cảnh báo thiện ý bị khước từ xoáy giận lại vỡ"],[9,226470813,226470813,"Hồi tố Cấm pháp chớp mắt bắt gọn cát vàng"],[10,226470813,226470813,"Đầu phố ép hỏi xuyên giới bắt người"]]],["Ngân Long Chiêu Thân Thiên · Màn thứ bảy: Thần Kích nhớ bóng chứng thân nhận nhau",226470813,226470919,[[1,226470813,226470813,"Thần Kích nhớ bóng chứng thân nhận nhau"],[2,226470813,226470813,"Chú cháu kể nhau chuyện Thần Giới mất liên lạc"],[3,226470813,226470813,"Họ Nguyên Ân dẫn lối cách mới cắt ma"],[4,226470813,226470813,"Hình ảnh mẹ chị khắc cốt quay về"],[5,226470813,226470813,"Giữa hai quả cầu nổ ngộ lực áp thắng"],[6,226470813,226470813,"Trong xe vén tổ huyết mạch nhận nhau"],[7,226470813,226470813,"Chấp nhận người yêu hẹn về tộc chữa cha"],[8,226470813,226470919,"Hơn tháng khổ rèn tám thắng chờ quyết định"],[9,226470815,226470815,"Tháp chủ trù học tranh giành nguồn học sinh"]]],["Ngân Long Chiêu Thân Thiên · Màn thứ tám: Vòng cuối phá bài Long Hoàng thương địch",226470913,226470920,[[1,226470913,226470913,"Mượn cường giả hệ Lôi mô phỏng chuẩn bị chiến đấu"],[2,226470919,226470919,"Mượn Nhiếp Hồn Bài làm chuẩn bị sát chiêu"],[3,226470920,226470920,"Vòng cuối hội tụ ngầm chứa phản kích"],[4,226470920,226470920,"Chịu côn hút pháp mặc giáp tiếp chiến"],[5,226470920,226470920,"Ngàn rồng ứng triệu Phá Tà mất phụ linh"],[6,226470920,226470920,"Nhiếp Hồn sát bài Thần Kích chém diệt"],[7,226470920,226470920,"Thế giới vàng cô tịch một năm thành khảo"],[8,226470920,226470920,"Long Hoàng Trảm phá côn thương ông cháu"],[9,226470920,226470920,"Song Cực đón xe bảo vệ tinh thần hao tổn"],[10,226470920,226470920,"Bên giường bệnh an ủi lòng vương chuyện táng long"]]],["Ngân Long Chiêu Thân Thiên · Màn thứ chín: Long lệ thông linh nhận thác phục tộc",226470920,226470925,[[1,226470920,226470921,"Long lệ thông linh nhận thác phục tộc"],[2,226470921,226470923,"Truy vết không kết quả giăng lưới đoạt kích"],[3,226470924,226470924,"Lộ mặt vào sân châu xanh cầu chọn"],[4,226470924,226470924,"Tám người rút lui lộ rõ Sử Đường"],[5,226470924,226470924,"Tặng thần giáp vén mặt cầu hôn"],[6,226470924,226470924,"Thất nguyên phong không chiến vì yêu thất bại"],[7,226470924,226470924,"Ngân Long chọn Lam cắt sóng thành vây"],[8,226470924,226470924,"Cựu học sinh đồng loạt hưởng ứng Trần lệnh cho đi"],[9,226470925,226470925,"Tỉnh dậy biết tâm ý vẫn lo sứ mệnh"],[10,226470925,226470925,"Ba bên lên tiếng ủng hộ tội danh chưa gỡ"]]],["Thái Tản Ma Tai Thiên · Màn thứ nhất: Trù bị phòng hồ chia đường rời Minh",226470925,226470930,[[1,226470925,226470925,"Trù bị phòng hồ chia đường rời Minh"],[2,226470926,226470926,"Về quê vào từ đường Cự Viên nhận tổ"],[3,226470926,226470926,"Gia phả giải hiểu lầm cùng bàn dụ ma"],[4,226470926,226470927,"Tinh huyết kích tiềm Chấn Thiên tấn Chuẩn Thần"],[5,226470927,226470927,"Giải phong giúp cha cốt nhục trùng phùng"],[6,226470930,226470930,"Hai bạn hợp kích bại giữa phong ba"],[7,226470930,226470930,"Thần Tượng nhận tên lấy giáp mời thầy"],[8,226470930,226470930,"Quyền ý nhập kim lọc kiếp tặng tổ"],[9,226470930,226470930,"Cả tộc dời về Sử cùng dựng viện mới"]]],["Thái Tản Ma Tai Thiên · Màn thứ hai: Huyết chủng hộ linh đặt trước dụ giết",226470930,226471001,[[1,226470930,226470930,"Huyết chủng hộ linh đặt trước dụ giết"],[2,226471001,226471001,"Chín hoàn dụ cửa đón Ác Ma Quân"],[3,226471001,226471001,"Thánh Huy Kim Bạo trọng thương Ma Quân"],[4,226471001,226471001,"Kim thương dẫn sinh mệnh liều hộ Cổ Thụ"],[5,226471001,226471001,"Đóng hồ đón dòng Cổ Thụ tái sinh"],[6,226471001,226471001,"Cắt đuôi phá trận Ma Quân cứu mạng"],[7,226471001,226471001,"Ba vượn hợp kích tru diệt Ma Quân"],[8,226471001,226471001,"Mười bốn phong ấn phá Kim Vương đoạt thân"],[9,226471001,226471001,"Kích cha trấn cuồng củng cố lại phong ấn"]]],["Thái Tản Ma Tai Thiên · Màn thứ ba: Bản nguyên long văn thăng cấp Siêu Đấu",226471001,226471109,[[1,226471001,226471001,"Bản nguyên long văn thăng cấp Siêu Đấu"],[2,226471004,226471004,"Đoạn ma chia đuôi từ biệt gia tộc về viện"],[3,226471004,226471103,"Rèn đài vững cảnh chuẩn bị giáp đón thầy"],[4,226471004,226471005,"Mắt tím tạo giả xoa dịu nghi ngờ của Tháp"],[5,226471005,226471005,"Chuyển nhà vào Các Cổ Thụ kéo dài tuổi thọ"],[6,226471008,226471008,"Bàn việc dời Lão Ma bổ sung lực lượng giảng dạy"],[7,226471009,226471009,"Bảy hạt giống trồng xuống hồ được phép mở giới"],[8,226471009,226471009,"Tám cường giả tạo giới Thất Thánh nhập uyên"],[9,226471107,226471107,"Lấy thân nối lõi cứu nghìn nhà nghiên cứu"],[10,226471108,226471108,"Bạn cũ huyễn huấn kết tình lưu sẹo"],[11,226471109,226471109,"Mời Ma vào Các định kế sách đối đầu trực diện"]]],["Song Viện Tranh Phong Thiên · Màn thứ nhất: Hậu thưởng chiêu tân ngầm đặt phong áp",226471116,226471202,[[1,226471116,226471116,"Hậu thưởng chiêu tân ngầm đặt phong áp"],[2,226471122,226471122,"Lần dấu cũ hỏi thầy tìm Tư Nhiên"],[3,226471125,226471125,"Thù tổ nhận thân ngăn chết giữ ở lại viện"],[4,226471129,226471129,"Nghị hội thị uy mời Thanh Phong ra mặt"],[5,226471202,226471202,"Kéo khách trước cửa truyền thông gây áp lực"],[6,226471202,226471202,"Cửa sàng lọc giả chọn trước quái vật"],[7,226471202,226471202,"Lưới sét hạ thần cơ tước trang bị đuổi khách"],[8,226471202,226471202,"Quyền giáp bốn chữ chấn lui bầy giáp"],[9,226471202,226471202,"Tháp chủ ép cổng bàn tám trận đánh cược"]]],["Song Viện Tranh Phong Thiên · Màn thứ hai: Dương Mộc Tam Điệp Trảm thắng Thị Huyết",226471202,226471202,[[1,226471202,226471202,"Dương Mộc Tam Điệp Trảm thắng Thị Huyết"],[2,226471202,226471202,"Tiếng huân áp sát bại tại não vực"],[3,226471202,226471202,"Song Cực Hạn mỗi bên lấy điểm nhường trận"],[4,226471202,226471202,"Giáp sống ôm địch hấp thắng Quyền Hoàng"],[5,226471202,226471202,"Tinh Hà khốn ma bại bởi Thần Bồng"],[6,226471202,226471202,"Ông gác cổng nhường trận đổi mất Tháp chủ"],[7,226471202,226471202,"Cấm sáng sắp thắng kinh lùi lật kèo"],[8,226471202,226471202,"Thương xuyên hàn vận ép chồng nhận thua"],[9,226471202,226471202,"Bỏ trận đôi định đoàn chiến hai bên bay lên"]]],["Song Viện Tranh Phong Thiên · Màn thứ ba: Cứng chống Chuẩn Thần Cổ Thụ hộ hoàn",226471202,226471204,[[1,226471202,226471202,"Cứng chống Chuẩn Thần Cổ Thụ hộ hoàn"],[2,226471202,226471202,"Năm Cực Hạn lộ diện ép Tháp rút lui"],[3,226471202,226471202,"Huyễn sử rèn tâm chuyển sang thi Sử Lai Khắc"],[4,226471202,226471202,"Tâm khảo thấy hiệu quả thu sàng lọc dỡ cửa"],[5,226471202,226471202,"Trăm người nhập học tiệc mừng trút nặng"],[6,226471202,226471202,"Ép hồn tích hạch gia cố bốn phong"],[7,226471203,226471203,"Chín tiếng chuông khai giảng tuyên giáo hộ sinh"],[8,226471204,226471204,"Đơn xin phục danh dẫn tới áp lực tái chiến"]]],["Chiến Điện Thủ Pháo Thiên · Màn thứ nhất: Quyết lấy Thiên Quốc liên Đường trù viện",226471204,226471228,[[1,226471204,226471204,"Quyết lấy Thiên Quốc liên Đường trù viện"],[2,226471205,226471207,"Tình báo hội tụ luyện lại kỹ năng lẻn nhập"],[3,226471205,226471205,"Quan tinh tấn phong Long Lão nghiệm khống"],[4,226471207,226471207,"Chủ nhiệm nghe đạn chuyển giận xin đi cùng"],[5,226471207,226471207,"Thần Cơ thử chiến ôm mâu hộ học trò"],[6,226471207,226471207,"Chiến ước truyền về mới biết hy sinh"],[7,226471207,226471228,"Hai mươi mốt ngày chờ tin Long Lão khởi hành"],[8,226471209,226471209,"Thiếu vắng nhân tài Tháp chủ phong khẩu"],[9,226471227,226471227,"Giá cao mười lần thúc giục Minh Đế phục kích trên đường"],[10,226471228,226471228,"Đưa Lăng thăm Tào mật nghị xông điện"],[11,226471228,226471228,"Minh vực vây đường Lăng xả thân cứu"]]],["Chiến Điện Thủ Pháo Thiên · Màn thứ hai: Kiếp lôi rửa chết kích khống thoát vây",226471228,226480105,[[1,226471228,226471228,"Kiếp lôi rửa chết kích khống thoát vây"],[2,226471228,226471228,"Mượn thân Thần Kích xem cha nghênh thần"],[3,226471228,226480103,"Ấn ký trở về Tây Sơn lập doanh"],[4,226471229,226471229,"Trên tàu cầu tin vén hận mang thai xưa"],[5,226471230,226471230,"Nghe con hối ước tới Sử phản kế"],[6,226471231,226471231,"Sàng lọc quân vụ chọn trúng Thẩm Tinh"],[7,226480102,226480102,"Dung hội bí pháp Kim Thân tấn giai"],[8,226480103,226480103,"Tỷ tỷ thúc hẹn Thẩm Tinh dự tiệc"],[9,226480103,226480103,"Thế tiệc gây áp lực đổi ba lần nhân tình"],[10,226480103,226480105,"Nghe lén hai ngày đổi trang phục vào doanh"],[11,226480104,226480104,"Trước chế Thủ Tinh bảo vệ Hồn sư hệ thực vật"]]],["Chiến Điện Thủ Pháo Thiên · Màn thứ ba: Quyền lui binh lính càn mượn loạn thoát thân",226480105,226480105,[[1,226480105,226480105,"Quyền lui binh lính càn mượn loạn thoát thân"],[2,226480105,226480105,"Lôi chặn máy đuổi đẩy cửa vào điện"],[3,226480105,226480105,"Thời không xuyên thứ thắng đầu Lôi Viêm"],[4,226480105,226480105,"Toàn giáp phong nhảy lồng hấp thắng tiếp"],[5,226480105,226480105,"Quyết tuyệt tinh vẫn hóa kén cầu kiếm"],[6,226480105,226480105,"Cánh trốn chùy nặng thánh hỏa chế độc"],[7,226480105,226480105,"Kim Thân ép nhật giữ thể diện xử hòa"],[8,226480105,226480105,"Ba lời cầu hôn Hải Đường nhận lời"],[9,226480105,226480105,"Hẹn chiến năm người lên đài đi xuống"],[10,226480105,226480105,"Dò sân giết rắn ghi trận truyền tống"]]],["Chiến Điện Thủ Pháo Thiên · Màn thứ tư: Bốn giáp đối cược hai trăm tấn vàng",226480105,226480105,[[1,226480105,226480105,"Bốn giáp đối cược hai trăm tấn vàng"],[2,226480105,226480105,"Song linh quét rừng pháp đao trảm rồng"],[3,226480105,226480105,"Ma cầm phá phòng Tử Thần ra khỏi cuộc"],[4,226480105,226480105,"Việt Thiên ép thương ngộ thần sáng tạo lại"],[5,226480105,226480105,"Tinh di dời tách kiếm Thái Tản hộ doanh"],[6,226480105,226480105,"Hòa cục thu trận rơi xuống sông ngầm"],[7,226480105,226480105,"Thần Kích chia xoáy vịn bậc vượt nước"],[8,226480105,226480105,"Người lửa bãi chiến xin tìm cố hương"],[9,226480105,226480105,"Hỏa Thiên kể nạn người xa quê cùng bi thương"],[10,226480105,226480105,"Nhận sen hứa nguyện hỏa tộc nhường đường"]]],["Chiến Điện Thủ Pháo Thiên · Màn thứ năm: Mười tám Động Thiên tháp địch đặt phục",226480105,226480407,[[1,226480105,226480105,"Mười tám Động Thiên tháp địch đặt phục"],[2,226480105,226480105,"Phá cục đoạt đạn Hãn Hải từ điện"],[3,226480105,226480105,"Đạn thật vào tay Song Cực lâm tháp"],[4,226480105,226480105,"Kiếm Thần phá kén ôm sao đường về"],[5,226480105,226480404,"Cắt liên lạc về viện ba tháng quét sân"],[6,226480105,226480204,"Bế quan dung pháp ngũ cấm thành khung"],[7,226480105,226480204,"Nghiên đạn giải kết sách mới trợ giáp"],[8,226480108,226480407,"Từ soái đình chiến bầu lại phục danh"],[9,226480108,226480108,"Từ chức giao nhà lại hộ con nắm quân"],[10,226480204,226480403,"Hỏa tịnh thất kim đổi tự dung rèn"],[11,226480403,226480403,"Chị em ngửa bài trả em lựa chọn"]]],["Chiến Điện Thủ Pháo Thiên · Màn thứ sáu: Vạn chùy tự nhiên thiên rèn sinh linh",226480403,226480704,[[1,226480403,226480403,"Vạn chùy tự nhiên thiên rèn sinh linh"],[2,226480403,226480403,"Ngũ cấm độ kiếp thần giáp nhận chủ"],[3,226480403,226480403,"Xuất quan rời tháp nghe báo Thú Đài"],[4,226480403,226480403,"Mặc Lam hỏi thù Các chủ hoãn hứa"],[5,226480403,226480403,"Báo khống quân bị đè nén ly tâm"],[6,226480403,226480403,"Quỷ Đế mời hàng Tháp chủ kinh nghi"],[7,226480403,226480403,"Huyết tế che trời đất Bắc mở khe"],[8,226480403,226480704,"Tiềm tu thành giáp hồ thành hồi sinh"],[9,226480404,226480404,"Tập sáng khuyên hòa tình cũ chưa nguôi"],[10,226480404,226480404,"Trà thanh bàn oán Long cầu vô kế"],[11,226480413,226480413,"Lục Đế hộ trận mỗi kẻ giấu mưu tạo thần"]]],["Chiến Điện Thủ Pháo Thiên · Màn thứ bảy: Con gái khuyên dừng giết Ma Hoàng tát mặt",226480413,226480707,[[1,226480413,226480413,"Con gái khuyên dừng giết Ma Hoàng tát mặt"],[2,226480503,226480503,"Hợp lập viện nghiên cứu mở đường văn khoa mới"],[3,226480518,226480518,"Bản Thể dời thành giữ nhau nối truyền"],[4,226480606,226480705,"Bói được một tia đuổi con giữ mạch"],[5,226480703,226480703,"Kháng uyên tính toán Thanh Phong cự ẩn"],[6,226480704,226480704,"Giơ thương làm chứng Các nghị báo thù"],[7,226480704,226480704,"Tình cũ giải oán hẹn nhau tiền tuyến"],[8,226480705,226480707,"Hịch truyền toàn lục cự sứ xuất thành"]]],["Cực Bắc Khổ Chiến Thiên · Màn thứ nhất: Uy áp mở đường hai cấm phá Đông",226480707,226480717,[[1,226480707,226480707,"Uy áp mở đường hai cấm phá Đông"],[2,226480707,226480707,"Thiên Cổ nhận thua cầu giữ hậu nhân"],[3,226480707,226480707,"Bắc Uyên báo gấp tạm gác tư thù"],[4,226480707,226480707,"Nén lệ rút quân Tháp hứa bắc viện"],[5,226480707,226480707,"Các nghị xuất viện Tứ Cực hộ thương"],[6,226480708,226480708,"Thủ sư diệt vong ngũ tuyến gấp giữ"],[7,226480708,226480717,"Hai nước ứng viện hạm biển kiêm trình"],[8,226480709,226480709,"Búa nứt núi địch chuông tập kích quân trưởng"],[9,226480709,226480709,"Năm viện cứu Quách thánh quang giữ trận"],[10,226480709,226480709,"Sinh mệnh phân thụ dụ triều phản nuốt"],[11,226480709,226480710,"Không vận xây trận Hắc Đế khuyên hàng"]]],["Cực Bắc Khổ Chiến Thiên · Màn thứ hai: Thánh Vũ phủ trận tam chuẩn lui triều",226480710,226480716,[[1,226480710,226480710,"Thánh Vũ phủ trận tam chuẩn lui triều"],[2,226480710,226480711,"Pháo đuổi bại quân cây con phục lực"],[3,226480711,226480711,"Dư soái thử quyền cự quân nghị thương"],[4,226480711,226480711,"Long thương nuốt tán nghị giáp bồi thường"],[5,226480711,226480711,"Nghị phong cửa mới thúc quân mau tụ"],[6,226480711,226480711,"Bắc hành cự khuyên Ngân Vương tự quyết"],[7,226480715,226480715,"Ngân thương nuốt uyên dò rõ miệng lớn"],[8,226480716,226480716,"Bảy quân tụ hội khen thưởng Bắc quân"],[9,226480716,226480716,"Song thương tranh hạch Trần ép quân nghị"],[10,226480716,226480716,"Song thương chia đường mỗi bên mang nghi kỵ"],[11,226480716,226480716,"Huyết Long quy đội chia giữ cây con"],[12,226480716,226480716,"Ôm biệt thầm thương vẫn khó buông"]]],["Cực Bắc Khổ Chiến Thiên · Màn thứ ba: Át chủ bài hỏa trinh tử trận bầy ong",226480717,226480718,[[1,226480717,226480717,"Át chủ bài hỏa trinh tử trận bầy ong"],[2,226480717,226480717,"Kim thân xuyên ong dẫn thương khai pháo"],[3,226480717,226480717,"Huyết Hà trùm lên song hùng mắc kẹt"],[4,226480717,226480717,"Ngầm viện mở khe song hùng thoát trận"],[5,226480717,226480717,"Chân tướng oán trận khơi dậy hận cũ"],[6,226480717,226480717,"Xả bỏ Vĩnh Hằng về hồ thấy sinh cơ mới"],[7,226480717,226480717,"Tiếc đạn khóc thảm đổi máu đồng hành"],[8,226480717,226480717,"Ngầm giấu nhân bản lắp lại mang đạn"],[9,226480717,226480717,"Đổi đạn khống uy mật tiết hiểm tình"],[10,226480718,226480718,"Pháo ép một ngày Tháp quân mưu lợi"],[11,226480718,226480718,"Huyết Hà dời hướng Tây trận thúc chiến"]]],["Cực Bắc Khổ Chiến Thiên · Màn thứ tư: Lôi thương Thánh Vũ chỉ đổi tạm hoãn",226480718,226480718,[[1,226480718,226480718,"Lôi thương Thánh Vũ chỉ đổi tạm hoãn"],[2,226480718,226480718,"Giả lui ép cung lại mở kẽ hở địch"],[3,226480718,226480718,"Ngân Long trấn quân Điệt Đình nghênh Quỷ"],[4,226480718,226480718,"Ám vệ lui Liêm khóa không gian vỡ"],[5,226480718,226480718,"Linh Đế nhiếp hồn vảy bạc phản chế"],[6,226480718,226480718,"Song Long hội viện lui địch tình thương"],[7,226480718,226480718,"Thiên Cổ thoái vị Ngân Long nắm Tháp"],[8,226480718,226480718,"Nhận trách tử thủ mật bị phản công"],[9,226480718,226480718,"Hình người Vĩnh Hằng một pháo phá Huyết Hà"],[10,226480718,226480718,"Phá trận cứu Lăng tiếp pháo dọn trường"],[11,226480718,226480718,"Kể rõ mạch lạc cường giả nhân tạo"]]],["Cực Bắc Khổ Chiến Thiên · Màn thứ năm: Ngân kim ôm nhau tam hạch phá cực",226480718,226480802,[[1,226480718,226480718,"Ngân kim ôm nhau tam hạch phá cực"],[2,226480718,226480720,"Thông đạo ẩn mất ba ngày tìm không thấy dấu vết"],[3,226480720,226480802,"Xây phòng tái nghiên cứu thưởng phạt định đoạt"],[4,226480801,226480801,"Ghi hình gửi con tương tư mong về"],[5,226480802,226480802,"Giữ cường trả thầy hộ Lăng dưỡng mệnh"],[6,226480802,226480802,"Giảm nửa chấn chỉnh gọi điện hứa tương lai"],[7,226480802,226480802,"Từ chối Trượng Đình gọi Đế tiếp mưu thú tộc"],[8,226480802,226480802,"Trọng lực chìm biển bước qua Hoàn phong"],[9,226480802,226480802,"Tứ cửu triều rèn tinh khống thân tâm"],[10,226480802,226480802,"Kim Long Phục Tô vây giết Kình Vương"]]],["Cực Bắc Khổ Chiến Thiên · Màn thứ sáu: Hoàn thăng nhận cốt cầu băng lưu ước",226480802,226480802,[[1,226480802,226480802,"Hoàn thăng nhận cốt cầu băng lưu ước"],[2,226480802,226480802,"Về biển kinh hoàng thấy mẫu tộc diệt vong"],[3,226480802,226480802,"Thần huyết tỉnh phong ấn thứ mười lăm mở Thần Nguyên"],[4,226480802,226480802,"Ngân Long cảnh báo liên quân chuẩn bị chiến đấu"],[5,226480802,226480802,"Kim Điện gặp ảnh thân nghe lời dặn giữ tâm"],[6,226480802,226480802,"Nhiều lần chiến ngộ giản cha ôm biệt mở chung khảo"],[7,226480802,226480802,"Cự kình oán vũ ép hạm Hãn Hải tới cứu"],[8,226480802,226480802,"Song tuyến tập kích bất ngờ Sử Đường hợp quân"],[9,226480802,226480802,"Giấu đi tuổi thọ còn lại tiếp tục lưu giữ nghiên cứu khoa học"],[10,226480802,226480802,"Linh khiếu phá trận Quan Nguyệt chia địch"]]],["Cực Bắc Khổ Chiến Thiên · Màn thứ bảy: Tam Long nuốt quân phá kế hao chiến",226480802,226480802,[[1,226480802,226480802,"Tam Long nuốt quân phá kế hao chiến"],[2,226480802,226480802,"Giáp đen cứu núi tinh quang loạn địch"],[3,226480802,226480802,"Thử nghiệm hạ âm quét ong ổn định ngoại phòng"],[4,226480802,226480802,"Hải Thần đốt mệnh đơn độc chống Chân Thần kình"],[5,226480802,226480802,"Thánh quang ổn định hạch tâm Lục Quái khóa tam long"],[6,226480802,226480802,"Suy yếu nhuộm máy bay Ma Khôi cướp không phận"],[7,226480802,226480802,"Gương hộ song pháo hợp quân lui Ma Khôi"],[8,226480802,226480802,"Hãn Hải thương kình Quang Ám tuẫn ái"],[9,226480802,226480802,"Rút kích về trận đơn độc nghênh Ma Hoàng"],[10,226480802,226480802,"Ngân Long đoạt giới diệt toàn tộc Linh Long"]]],["Cực Bắc Khổ Chiến Thiên · Màn thứ tám: Ma kiếm giết chị song phượng cùng rơi",226480802,226480802,[[1,226480802,226480802,"Ma kiếm giết chị song phượng cùng rơi"],[2,226480802,226480802,"Thương bạc chặt Minh lại nuốt sáu vương"],[3,226480802,226480802,"Sương Ngữ phong thích chém ong giải uất"],[4,226480802,226480802,"Tình vực loạn hồn Băng Tâm cự quỷ"],[5,226480802,226480802,"Ma Hoàng đình chiến Thần tử nhận cha"],[6,226480802,226480802,"Ba trận cược chết ép quân nghị quyết"],[7,226480802,226480802,"Tử Thụ bàn cược mật chứng định tâm"],[8,226480802,226480802,"Tăng người thành ước Song Cực giữ trận"],[9,226480802,226480802,"Nhã Lị bỏ hiềm ba đội định người"],[10,226480802,226480802,"Sửa tuyến bị pháo đổ chiến lâm trận"]]],["Quần Hùng Đổ Chiến Thiên · Màn thứ nhất: Phong miệng thành ước Song Long dắt tay",226480802,226480802,[[1,226480802,226480802,"Phong miệng thành ước Song Long dắt tay"],[2,226480802,226480802,"Đứt tay giữ trận Thiên Cầm dẫn sát"],[3,226480802,226480802,"Sát na thần thích giết Hắc tặng thương"],[4,226480802,226480802,"Hung lang khóa mệnh cùng nổ Ma Đế"],[5,226480802,226480802,"Đế Kiếm diệt ong bảy thần viếng thắng"],[6,226480802,226480802,"Cổ thụ ra khỏi nước thất ma lo đảo"],[7,226480802,226480802,"Hỗn đội ép địch Trí cách chia chiến"],[8,226480802,226480802,"Ba lần đốt tịnh Quỷ hồn lá về thương"],[9,226480802,226480802,"Kim Thân Thái Tản liên tiếp giết ba vương"]]],["Quần Hùng Đổ Chiến Thiên · Màn thứ hai: Dương Mộc đao truyền cảnh trí mưu chưa tan",226480802,226480802,[[1,226480802,226480802,"Dương Mộc đao truyền cảnh trí mưu chưa tan"],[2,226480802,226480802,"Huyết chú cùng diệt Đông Phong hộ cô"],[3,226480802,226480802,"Trường Không bỏ cảnh băng phong Hóa Đế"],[4,226480802,226480802,"Khắc băng viếng thầy đao tin vén mưu"],[5,226480802,226480802,"Thân tàn chém Minh hai thắng chưa dứt"],[6,226480802,226480802,"Tinh liên hợp chín chuyển trận tru vương"],[7,226480802,226480802,"Tinh phản mượn kích phá eo thần"],[8,226480802,226480802,"Song long lâm thần chém Liệt chịu kiếp"],[9,226480802,226480802,"Long Thần giáng lâm cầm hoàn đuổi Ma"]]],["Thần Vương Thu Võng Thiên · Màn thứ nhất: Long Hoàng diệu hủy ma nữ đỡ lưỡi",226480802,226480804,[[1,226480802,226480802,"Long Hoàng diệu hủy ma nữ đỡ lưỡi"],[2,226480802,226480802,"Đoạt xác giết con Thánh Quân giáng thế"],[3,226480802,226480802,"Thánh Quân khoe cục thú triều mở lại"],[4,226480802,226480802,"Long Thần tái chiến gọi quân xương rồng"],[5,226480802,226480802,"Mổ tim quét quân Tử Thụ khô héo"],[6,226480802,226480802,"Song Cực hiến mệnh xếp không phong uyên"],[7,226480802,226480802,"Đoạn Trường Hồng tái tạo long tâm"],[8,226480803,226480803,"Mặc Lam chặn vỡ nghị hội ngưng tâm"],[9,226480803,226480804,"Ái định long tâm lại giải mười sáu phong"],[10,226480804,226480804,"Chiếu công khai chiến sự cả nước trợ uy"],[11,226480804,226480804,"Tiếng gọi vạn dân Cổ Thụ tiếp viện"]]],["Thần Vương Thu Võng Thiên · Màn thứ hai: Ngân Vương nói rõ cấm mở phong cuối",226480804,226480903,[[1,226480804,226480804,"Ngân Vương nói rõ cấm mở phong cuối"],[2,226480804,226480804,"Pháo nhân gian Tử Thần tuẫn thân"],[3,226480804,226480804,"Cổ Thụ hộ rồng lửa sen thương thần"],[4,226480804,226480804,"Chư Đế tái lâm Bích Xà tuẫn khẩu"],[5,226480804,226480804,"Dời hạm Cực Bắc pháo viện giải nguy"],[6,226480804,226480804,"Thánh Quân mưu xác Hải Thần lưu hồn hiện"],[7,226480804,226480804,"Hạo chùy nát Thánh tổ tôn nhận nhau"],[8,226480804,226480804,"Quần anh phục sinh nguyện cũ khác nhau"],[9,226480804,226480804,"Mưa bảy màu biệt tổ Tử Thần về phàm"],[10,226480804,226480903,"Tán cây Vĩnh Hằng xây lại Thiên Không Thành"]]],["Thần Vương Thu Võng Thiên · Màn thứ ba: Lục Quái nghiên trận định kháng thần địch",226480804,226480904,[[1,226480804,226480903,"Lục Quái nghiên trận định kháng thần địch"],[2,226480819,226480819,"Mất pháo thương tình lại lập nghiên cứu"],[3,226480819,226480819,"Viện hạm chở lễ Vân Nhi biệt tình"],[4,226480903,226480903,"Đôi bạn quét sân lấy lại thanh xuân"],[5,226480903,226480903,"Song Cực tỉ thí lại Vô Tình tâm vỡ"],[6,226480903,226480903,"Giam lỏng Trượng Đình quét sạch hệ Tháp cũ"],[7,226480903,226480903,"Thú Vương từ tuẫn Chủ thượng định mưu"],[8,226480903,226480903,"Đỉnh cây bàn cưới đặt áo viếng thầy"],[9,226480904,226480904,"Mặc Lam cầm trượng đề xuất tân chính"]]],["Kim Ngân Vĩnh Đông Thiên · Màn thứ nhất: Sáng từ biệt Lão Trần đơn độc tới cầu hôn",226480904,226480904,[[1,226480904,226480904,"Sáng từ biệt Lão Trần đơn độc tới cầu hôn"],[2,226480904,226480904,"Nhẫn sao Thiên Sứ ánh sớm hẹn ước"],[3,226480904,226480904,"Kiếm nhỏ luyện nhẫn Tinh Lan nhận lời"],[4,226480904,226480904,"Giả chết song nhẫn Nguyên Ân nhìn thấu màn kịch"],[5,226480904,226480904,"Tán cây chúc hôn cha cuối cùng nhượng bộ"],[6,226480904,226480904,"Biển hoa cầu hôn đeo nhẫn lại đẩy ra"],[7,226480904,226480904,"Ngân thương đoạn hoa vạn thú lâm thế"],[8,226480904,226480904,"Ngân Vương kể thù vạch trần hạt giống khống hồn"],[9,226480904,226480904,"Triệu hồi sứ mệnh quần hùng mất tâm trí"],[10,226480904,226480904,"Kiểm tra hạt giống vô giải sát niệm ép tim"]]],["Kim Ngân Vĩnh Đông Thiên · Màn thứ hai: Mặc Lam điều quân Tử Thần xây phòng",226480904,226480909,[[1,226480904,226480907,"Mặc Lam điều quân Tử Thần xây phòng"],[2,226480906,226480906,"Dưới thế thắng bàn tương lai nhân thú"],[3,226480906,226480906,"Chị em ôm nhau dũng cảm đứng dậy"],[4,226480909,226480909,"Hai quân dàn trận nghị trưởng đơn độc tới"],[5,226480909,226480909,"Năm điều kiện khắc nghiệt cho một giờ bàn bạc"],[6,226480909,226480909,"Ba vòng giảm ước chiến trước bạn cũ"],[7,226480909,226480909,"Tám bạn hợp trận Long Hoàng nương tay"],[8,226480909,226480909,"Roi sấm cứu bạn rút lệnh giết hồn sư"],[9,226480909,226480909,"Huyền Viên hóa giải vòng vây bắt trước Thần Thương"],[10,226480909,226480909,"Tứ linh phá họa quyển lại rút lệnh hủy kỹ thuật"],[11,226480909,226480909,"Song thương giao phong tình cũ chiếu trời"]]],["Kim Ngân Vĩnh Đông Thiên · Màn thứ ba: Đánh cược ký ức rõ hết vẫn nói chẳng hối",226480909,226581009,[[1,226480909,226480909,"Đánh cược ký ức rõ hết vẫn nói chẳng hối"],[2,226480909,226480909,"Long Tâm phá định Kim Thương nhường mạng"],[3,226480909,226480909,"Huyễn sát Song Cực dụ thương xuyên tim"],[4,226480909,226480909,"Ngân Long gửi giống cầu hai tộc sống"],[5,226480909,226480909,"Song tâm cùng xuyên vĩnh đông bắc cảnh"],[6,226480909,226480909,"Nhân thú giải binh liên minh bàn hòa"],[7,226480909,226580908,"Vị diện thăng cấp bốn lão phá trăm"],[8,226481009,226481009,"Ba nước lập ước mở lại Tinh Đấu"],[9,226581009,226581009,"Thiên Không Thành thành công ba bậc hiền lưu tượng"]]]]}]};

/* Biến số Đấu La · Cấu trúc biến số ZOD
 * Phụ thuộc: Dùng chung/quy tắc.js (cùng phạm vi), ACT_INDEX (mục lục màn do build.py chèn), z toàn cục (zod 4 có sẵn của trợ lý tửu quán).
 * Nguyên tắc: Khi AI viết sai kiểu dữ liệu thì lùi về giá trị mặc định thay vì làm thất bại cả lượt cập nhật; các trường dẫn xuất đều tính lại trong finishRoot, AI có viết cũng bị ghi đè.
 * Hình dạng đầu ra = stat của mỗi bối cảnh trong Bản nháp/Dữ liệu minh họa.js (thanh trạng thái đọc trực tiếp).
 */

const NULL_WORD = /^(Không có|Không|Tạm thời không|null|undefined|none|—|-)?$/iu;
const YES = /^(true|Phải|Có|Đúng|Mở|Kích hoạt|1)$/iu;
const NO = /^(false|Không|Không có|Tắt|0)?$/iu;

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
function renameOver(v, map) {
  if (!isObj(v)) return v;
  const out = { ...v };
  for (const [from, to] of Object.entries(map)) {
    if (!(from in out)) continue;
    if (out[from] != null && out[from] !== '') out[to] = out[from];
    delete out[from];
  }
  return out;
}

function arrToRecord(v, keyNames) {
  if (!Array.isArray(v)) return v;
  const out = {};
  v.forEach((item, i) => {
    if (!isObj(item)) return;
    const k = keyNames.map((n) => item[n]).find((x) => typeof x === 'string' && x.trim()) || String(i + 1);
    out[k] = item;
  });
  return out;
}

/* eslint-disable no-shadow */
function buildSchema(z) {
  const pre = (fn, s) => z.preprocess(fn, s);

  const S = (def = '') => pre((v) => (v == null ? def : typeof v === 'number' || typeof v === 'boolean' ? String(v) : v), z.string()).catch(def);
  const SN = () => pre((v) => {
    if (v == null) return null;
    if (typeof v === 'number') return String(v);
    if (typeof v === 'string' && NULL_WORD.test(v.trim())) return null;
    return v;
  }, z.string().nullable()).catch(null);
  const N = (def, lo = -Infinity, hi = Infinity, round = false) => pre((v) => (v == null || v === '' ? def : parseAmount(v)), z.number())
    .transform((n) => clampN(round ? Math.round(n) : n, lo, hi)).catch(def);
  const NN = (lo = -Infinity, hi = Infinity, round = false) => pre((v) => {
    if (v == null || (typeof v === 'string' && NULL_WORD.test(v.trim()))) return null;
    return parseAmount(v);
  }, z.number().nullable()).transform((n) => (n == null ? null : clampN(round ? Math.round(n) : n, lo, hi))).catch(null);
  const B = (def = false) => pre((v) => {
    if (typeof v === 'boolean') return v;
    if (v == null) return def;
    const s = String(v).trim();
    if (YES.test(s)) return true;
    if (NO.test(s)) return false;
    return def;
  }, z.boolean()).catch(def);
  const E = (list, def, table) => pre((v) => (v == null || v === '' ? def : table ? aliasOf(table, v) : String(v).trim()), z.enum(list)).catch(def);
  const EN = (list, table) => pre((v) => (v == null || (typeof v === 'string' && NULL_WORD.test(v.trim())) ? null : table ? aliasOf(table, v) : String(v).trim()), z.enum(list).nullable()).catch(null);
  // Mảng chuỗi; khi có split thì tách cả chuỗi theo dấu phân cách
  const SA = (split) => pre((v) => {
    if (v == null) return [];
    if (Array.isArray(v)) return v.filter((x) => x != null && x !== '').map((x) => (isObj(x) ? x['Tên gọi'] || JSON.stringify(x) : String(x)));
    if (typeof v === 'string') { const s = v.trim(); if (!s || NULL_WORD.test(s)) return []; return split ? s.split(split).map((x) => x.trim()).filter(Boolean) : [s]; }
    if (isObj(v)) return Object.keys(v);
    return [String(v)];
  }, z.array(z.string())).catch([]);
  // Mảng đối tượng; khi single(v) đúng thì coi đối tượng đơn lẻ là một mục; coerce chuyển chuỗi v.v. thành đối tượng
  const A = (item, { single = () => false, coerce = null } = {}) => pre((v) => {
    if (v == null) return [];
    let list = Array.isArray(v) ? v : isObj(v) ? (single(v) ? [v] : Object.values(v)) : [v];
    if (coerce) list = list.map((x) => (isObj(x) ? x : coerce(x)));
    return list.filter(isObj);
  }, z.array(item)).catch([]);
  // Từ điển lấy tên làm khóa
  const R = (item, { keys = ['Tên gọi', 'Họ tên', 'Tên'], coerce = null } = {}) => pre((v) => {
    if (v == null || typeof v === 'string') return {};
    const o = arrToRecord(v, keys);
    if (!isObj(o)) return {};
    const out = {};
    for (const [k, x] of Object.entries(o)) {
      const y = isObj(x) ? x : coerce ? coerce(x) : null;
      if (isObj(y)) out[String(k).trim()] = y;
    }
    return out;
  }, z.record(z.string(), item)).catch({});
  const RN = (lo = -Infinity, hi = Infinity) => pre((v) => {
    if (!isObj(v)) return {};
    const out = {};
    for (const [k, x] of Object.entries(v)) { const n = parseAmount(x); if (n != null) out[k] = n; }
    return out;
  }, z.record(z.string(), z.number().transform((n) => clampN(n, lo, hi)))).catch({});
  const O = (shape, rename) => pre((v) => (isObj(v) ? (rename ? renameKeys(v, rename) : v) : {}), z.object(shape));
  const ON = (shape, coerce) => pre((v) => {
    if (isObj(v)) return v;
    if (coerce && v != null && !(typeof v === 'string' && NULL_WORD.test(v.trim()))) return coerce(v);
    return null;
  }, z.object(shape).nullable()).catch(null);
  const DV = () => pre(() => null, z.any()); // Chỗ giữ chỗ trường dẫn xuất: đặt trống trước, tính lại trong finishRoot

  // ── Cấu trúc nhỏ ──
  const Skill = O({ "Tên gọi": S(), "Loại hình": SA(/[、，,/]/u), "Hiệu quả": S(), "Tiêu hao": S() });
  const Ring = O({
    "Niên hạn": NN(0, 1e8, true), "Nguồn gốc": S('Săn giết'), "Hồn thú nguồn gốc": SN(), "Hung thú": B(), "Màu đặc biệt": SN(), "Thần cấp": B(),
    "Màu sắc": DV(), "Vân vàng": DV(),
    "Hồn linh": ON({ "Tên gọi": S() }, (v) => ({ "Tên gọi": String(v) })),
    "Hồn kỹ": A(Skill, { single: (v) => 'Tên gọi' in v || 'Hiệu quả' in v }),
  });
  const Attr = O({ "Tên gọi": S(), "Cực chí": B() });
  const coerceAttr = (v) => {
    const s = String(v).trim();
    const m = s.match(/^(?:cực chí(?: chi)?|cực hạn|cực trí)\s*(.+)$/iu);
    return m ? { "Tên gọi": m[1].trim(), "Cực chí": true } : { "Tên gọi": s, "Cực chí": false };
  };
  const Soul = O({
    "Hình thái": E(['Khí Võ Hồn', 'Thú Võ Hồn', 'Thực Vật Võ Hồn', 'Nguyên Tố Võ Hồn', 'Bản Thể Võ Hồn', 'Thần Tứ Võ Hồn', 'Huyết mạch'], 'Khí Võ Hồn', ALIAS['Hình thái Võ Hồn']),
    "Nhãn": SA(/[、，,]/u),
    "Thuộc tính": A(Attr, { single: (v) => 'Tên gọi' in v, coerce: coerceAttr }),
    "Phẩm chất": E(['Phế', 'Phổ thông', 'Ưu tú', 'Đỉnh cấp', 'Thần cấp', 'Siêu Thần cấp'], 'Phổ thông', ALIAS['Phẩm chất']),
    "Nhận được": O({ "Phương thức": S('Tiên thiên thức tỉnh'), "Ngày tháng": SN() }),
    "Hệ": S(),
    "Võ Hồn Chân Thân": E(['Chưa sở hữu', 'Có thể dùng', 'Đang triển khai'], 'Chưa sở hữu', ALIAS['Chân thân']),
    "Đang sử dụng": B(),
    "Tiến hóa": ON({ "Từ": S() }, (v) => ({ "Từ": String(v) })),
    "Hồn hoàn": A(Ring, { single: (v) => 'Niên hạn' in v && 'Hồn kỹ' in v }),
    "Hồn linh": R(O({
      "Niên hạn": NN(0, 1e8, true),
      "Chủng tộc": S(),
      "Hung thú": B(),
      "Năng lực thiên phú": pre((v) => {
        if (v == null) return '';
        if (typeof v === 'string') { const s = v.trim(); return !s || NULL_WORD.test(s) ? '' : s; }
        if (Array.isArray(v)) return v.map((x) => (isObj(x) ? [x['Tên gọi'] || x.名称, x['Hiệu quả'] || x.效果].filter(Boolean).join(': ') : String(x ?? '').trim())).filter(Boolean).join('; ');
        if (isObj(v)) return Object.entries(v).map(([k, x]) => `${k}: ${isObj(x) ? (x['Hiệu quả'] || x.效果 || JSON.stringify(x)) : String(x ?? '')}`).join('; ');
        return String(v);
      }, z.string()).catch(''),
      "Cung cấp Hồn hoàn": SA(/[、，,；;]/u),
      "Chiến lực bản thể": SN(),
      "Kỹ năng": A(Skill, { single: (v) => 'Tên gọi' in v || 'Hiệu quả' in v }),
    }), { keys: ['Tên gọi', 'Tên', 'Họ tên', '名称', '名', '姓名'] }),
  });
  const Ability = O({ "Loại hình": SA(/[、，,/]/u), "Hiệu quả": S(), "Tiêu hao": S() });
  const Bone = O({ "Tên gọi": S(), "Niên hạn": NN(0, 1e8, true), "Hồn thú nguồn gốc": SN(), "Kỹ năng": A(O({ "Tên gọi": S(), "Hiệu quả": S() }), { single: (v) => 'Tên gọi' in v }) });
  const Domain = O({
    "Nguồn gốc": S(), "Con đường nhận được": S(), "Tầng bậc": E(['Phổ thông', 'Thần cấp'], 'Phổ thông', ALIAS['Tầng bậc']), "Hiệu quả": S(), "Gia thành môi trường": SN(),
    "Tiến hóa": ON({ "Từ": S() }, (v) => ({ "Từ": String(v) })),
    "Trạng thái": E(['Thu lại', 'Đang triển khai'], 'Thu lại', ALIAS['Trạng thái lĩnh vực']),
    "Phần trăm gia thành": NN(0, 1000),
  });
  const ART_ALIAS = {
    'Cảnh giới': 'Độ thuần thục', 'Tầng bậc': 'Độ thuần thục', 'Cảnh': 'Độ thuần thục', 'Mức độ': 'Độ thuần thục', 'Trình độ': 'Độ thuần thục',
    'Tầng': 'Số tầng', 'Trọng': 'Số tầng', 'Số trọng': 'Số tầng', 'Cấp độ': 'Số tầng', 'Cấp': 'Số tầng',
    'Loại hình': 'Hạng mục', 'Phân loại': 'Hạng mục', 'Loại': 'Hạng mục',
    '境界': 'Độ thuần thục', '层次': 'Độ thuần thục', '境': 'Độ thuần thục', '程度': 'Độ thuần thục',
    '层': 'Số tầng', '重数': 'Số tầng', '等级': 'Số tầng', '层数': 'Số tầng', '熟练度': 'Độ thuần thục', '类别': 'Hạng mục',
    '效果': 'Hiệu quả', '触发条件': 'Điều kiện kích hoạt', '消耗与限制': 'Tiêu hao và hạn chế', '来源': 'Nguồn gốc',
  };
  const Art = pre((v) => renameOver(v, ART_ALIAS), O({
    "Hạng mục": S(), "Độ thuần thục": SN(), "Số tầng": SN(),
    "Hiệu quả": SN(), "Điều kiện kích hoạt": SN(), "Tiêu hao và hạn chế": SN(), "Nguồn gốc": SN(),
  }));
  const artOf = (v) => {
    if (typeof v === 'number' && Number.isFinite(v)) return { "Số tầng": String(v) };
    if (typeof v !== 'string' || !v.trim()) return null;
    const s = v.trim();
    return /(?:tầng|trọng|层|重$)|^\d+$/iu.test(s) ? { "Số tầng": s } : { "Độ thuần thục": s };
  };
  const artName = (x) => (typeof x === 'string' ? x : isObj(x) ? [x['Tên gọi'], x['Tên'], x['名称'], x['名字']].find((s) => typeof s === 'string' && s.trim()) : null);
  const Arts = pre((v) => {
    if (typeof v === 'string') v = v.split(/[、，,]/u).map((s) => s.trim()).filter(Boolean);
    if (Array.isArray(v)) return v.map((x) => (typeof x === 'string' ? { "Tên gọi": x } : x));
    if (isObj(v) && '-' in v) {
      const { '-': x, ...rest } = v;
      const name = artName(x);
      if (name) rest[name.trim()] = isObj(x) ? x : {};
      return rest;
    }
    return v;
  }, R(Art, { coerce: artOf }));
  const Core = O({ "Tên gọi": S(), "Thuộc tính": S(), "Hình thái": S('Đơn hồn hạch'), "Giai đoạn": S('Ngưng thành'), "Hiệu quả": S() });
  const LimitTier = pre((v) => {
    if (v == null) return null;
    const s = String(v).trim();
    if (!s || NULL_WORD.test(s)) return null;
    if (/Chuẩn Bán Thần/iu.test(s)) return 'Chuẩn Bán Thần';
    if (/Chuẩn Thần/iu.test(s)) return 'Chuẩn Thần';
    if (/Bán Thần/iu.test(s)) return 'Bán Thần';
    return null;
  }, z.enum(['Chuẩn Bán Thần', 'Bán Thần', 'Chuẩn Thần']).nullable()).catch(null);
  const Fusion = O({ "Cộng sự": SA(/[、，,]/u), "Độ ăn ý": NN(0, 100, true), "Hiệu quả": S() });
  const Effect = O({
    "Loại hình": E(['Gia thành', 'Hạn chế', 'Bảo đáy', 'Giới hạn trên'], 'Gia thành', ALIAS['Loại hiệu quả']), "Trị số": N(0, -500, 500), "Còn lại": S(), "Nguồn gốc": S(), "Tự động": B().optional(),
  });
  const Armor = ON({
    "Tên gọi": S(), "Số chữ": N(1, 1, 6, true), "Hình thái": S('Hoàn chỉnh'), "Độ ăn ý": NN(0, 100, true), "Lĩnh vực": SN(),
    "Trạng thái": E(['Thu lại', 'Đang trang bị'], 'Thu lại', ALIAS['Trạng thái Đấu khải']),
    "Bộ phận": R(O({ "Hoàn thành": B(), "Kim loại": SN() }), { coerce: (v) => ({ "Hoàn thành": !!v, "Kim loại": null }) }),
  });
  const Mech = ON({ "Tên gọi": S(), "Màu sắc": S('Trắng'), "Liên kết": B(), "Trạng thái": S('Thu lại') });
  const SHELL_ALIAS = ['Đạn pháo hồn đạo định trang', 'Hồn đạo pháo định trang', 'Đạn pháo hồn đạo', 'Định trang hồn đạo pháo', '定装魂导炮弹', '魂导炮弹'];
  const Gear = pre((v) => {
    if (!isObj(v)) return v;
    const out = { ...v };
    for (const k of SHELL_ALIAS) {
      if (!(k in out)) continue;
      if (isObj(out[k])) out['Đạn pháo định trang'] = { ...(isObj(out['Đạn pháo định trang']) ? out['Đạn pháo định trang'] : {}), ...out[k] };
      delete out[k];
    }
    return out;
  }, O({
    "Đấu khải": Armor, "Cơ giáp": Mech,
    "Hồn đạo khí": R(O({ "Cấp độ": N(1, 1, 12, true), "Nhóm lớn": S(), "Công dụng": S() })),
    "Đạn pháo định trang": R(O({ "Cấp độ": N(1, 1, 12, true), "Số lượng": N(1, 0, 1e6, true) })),
  }));
  const Seat = ON({ "Thần danh": S(), "Thần giai": S('Thần cấp ba'), "Cách thức đạt được": S(), "Quyền bính": SA(/[、，,]/u) });
  const Trial = ON({
    "Thần danh": S(), "Tổng số khảo hạch": N(9, 1, 99, true), "Độ thân hòa": N(0, 0, 100), "Hậu quả thất bại": S(),
    "Khảo hạch": A(O({ "Thứ tự": N(1, 1, 99, true), "Nội dung": S(), "Thời hạn": SN(), "Trạng thái": E(['Chưa bắt đầu', 'Đang tiến hành', 'Đã thông qua', 'Đã thất bại'], 'Chưa bắt đầu'), "Phần thưởng": SN() }), { single: (v) => 'Nội dung' in v }),
  });
  const Artifact = O({
    "Độ thân hòa": N(0, 0, 100), "Giải thích": S(),
    "Khảo hạch": ON({ "Tên gọi": S('Khảo hạch thân hòa Thần khí'), "Tổng số": N(1, 1, 99, true), "Đã qua": N(0, 0, 99, true), "Hiện tại": S(), "Phần thưởng": S() }),
  });
  const Path = O({ "Thần vị": Seat, "Dã thần": B(), "Thần khảo": Trial, "Thần khí": R(Artifact) });

  // ── Khí vận (chỉ Nhân vật chính có; bảo toàn giới hạn ký tự rộng cho tiếng Việt) ──
  const Cut = (n) => S().transform((x) => { const a = [...x]; return a.length > n ? a.slice(0, n).join('') : x; });
  const CutN = (n) => SN().transform((x) => { if (x == null) return null; const a = [...x]; return a.length > n ? a.slice(0, n).join('') : x; });
  const LuckEntry = O({
    "Phẩm cấp": E(['Thải', 'Kim', 'Đỏ', 'Tím', 'Vàng', 'Trắng', 'Ách', 'Tuyệt'], 'Trắng', ALIAS['Phẩm cấp khí vận']),
    "Hạng mục": E(['Mệnh cách', 'Thể chất', 'Huyết mạch', 'Cơ duyên', 'Tâm tính'], 'Mệnh cách', ALIAS['Hạng mục từ khóa']),
    "Hiệu quả": Cut(450),
    "Cái giá": CutN(320),
    "Trạng thái": E(['Đang hiệu lực', 'Áp chế'], 'Đang hiệu lực', ALIAS['Trạng thái từ khóa']),
    "Tấn giai": pre((v) => (isObj(v) ? renameKeys(v, LUCK_PROMO_KEYS) : v), ON({
      "Điều kiện": Cut(240),
      "Tiến độ": Cut(100),
      "Tên sau tấn giai": CutN(45),
      "Hiệu quả sau tấn giai": Cut(450),
    })),
    "Hóa giải": pre((v) => (isObj(v) ? renameKeys(v, LUCK_RES_KEYS) : v), ON({ "Điều kiện": Cut(240) }, (v) => ({ "Điều kiện": String(v) }))),
    "Tử kiếp": pre((v) => (isObj(v) ? renameKeys(v, LUCK_DOOM_KEYS) : v), ON({
      "Điều kiện": Cut(240),
      "Triệu chứng": E(['Chưa hiện', 'Sắp tới', 'Giáng lâm'], 'Chưa hiện', ALIAS['Triệu chứng']),
      "Thời hạn": SN().transform((x) => (x == null ? null : normDate(x))),
    })),
    "Đếm ngược": DV(),
    "Nguồn gốc": E(['Khai cuộc', 'Tấn giai', 'Quay thưởng', 'Điểm danh', 'Nhiệm vụ', 'Lì xì', 'Cơ duyên'], 'Cơ duyên', ALIAS['Nguồn gốc từ khóa']),
    "Ngày nhận": SN(),
  }, LUCK_ENTRY_KEYS);
  const Luck = O({
    "Từ khóa": R(LuckEntry, { keys: ['Tên gọi', 'Tên từ khóa', 'Tên', '名称', '词条名', '名字'] }),
    "Kết cục": pre((v) => (isObj(v) ? renameKeys(v, LUCK_END_KEYS) : v), ON({
      "Đã kết thúc": B(true),
      "Nguyên nhân tử vong": S(),
      "Kẻ ra tay": S(),
      "Ngày tháng": SN(),
      "Từ khóa": S(),
    })),
  }, LUCK_ROOT_KEYS);

  // ── Hồ sơ nhân vật (Nhân vật chính và NPC đồng cấu trúc; NPC có thêm có mặt, quan hệ v.v.) ──
  const base = {
    "Họ tên": S(), "Xưng hô": SN(), "Giới tính": E(['Nam', 'Nữ', 'Khác'], 'Nam', ALIAS['Giới tính']), "Tuổi": NN(0, 1e7, true),
    "Xuất thân": E(['Nhân loại', 'Hồn thú'], 'Nhân loại', ALIAS['Xuất thân']), "Chủng tộc": SN(), "Hình thái": E(['Hình người', 'Thân thú'], 'Hình người', ALIAS['Hình thái']),
    "Thân phận nguyên tác": SN(), "Thủ đoạn trường tồn": SN(), "Thân phận": S(), "Thế lực": S('Không'), "Ngoại hình": S(),
    "Cấp bậc Hồn lực": NN(0, 300, true), "Cực hạn giai vị": LimitTier, "Hồn lực tiên thiên": NN(0, 30, true), "Danh hiệu": DV(), "Niên hạn tu vi": NN(0, 1e8, true), "Hung thú": B(), "Thần giai": SN(),
    "Cấp bậc tương đương": DV(), "Ngưỡng tiếp theo": DV(),
    "Tài nguyên": O({ "Khí huyết": N(100, 0, 100, true), "Hồn lực": N(100, 0, 1e9, true), "Hồn lực tối đa": NN(1, 1e9, true), "Tinh thần": N(100, 0, 100, true), "Khí huyết hình chiếu": NN(0, 100, true) }),
    "Trạng thái tự động": DV(),
    "Thương thế": SA(),
    "Tinh thần lực": pre((v) => (isNum(v) || typeof v === 'string' ? { "Điểm số": v } : v), O({ "Điểm số": NN(0, 1e9, true), "Cảnh giới": DV(), "Thần thức": SN() })),
    "Võ Hồn": R(Soul),
    "Năng lực thiên phú": R(Ability),
    "Hồn cốt": R(Bone, { keys: ['Bộ phận', 'Tên gọi'] }),
    "Hồn hạch": R(Core, { keys: ['Vị trí', 'Bộ phận', 'Tên gọi', '位置', '部位', '名称'] }),
    "Lĩnh vực": R(Domain),
    "Công pháp": Arts,
    "Dung hợp kỹ": R(Fusion),
    "Trạng thái hiệu lực": R(Effect),
    "Trang bị": Gear,
    "Nghề phụ trợ": RN(0, 10),
    "Thần đồ": Path,
  };
  const npcExtra = {
    "Có mặt": B(false), "Vị trí": S(), "Hành động": S(), "Cảm xúc": S(), "Tiếng lòng": S(),
    "Nhãn quan hệ": SA(/[、，,]/u), "Độ hảo cảm": N(0, -200, 200, true), "Giai đoạn hảo cảm": DV(), "Tình ý": NN(0, 100, true), "Chênh lệch cấp bậc": DV(),
    "Phương thức liên lạc": B(false),
    "Căn cứ thiết lập": E(['Nguyên văn', 'Suy định', 'Quy tắc thẻ này'], 'Suy định', ALIAS['Căn cứ thiết lập']),
  };
  // Nhân vật chính có thêm Lai lịch (đặt sau Thân phận nguyên tác) và Tiến độ tu vi % (đặt sau Cấp bậc Hồn lực); NPC không có hai trường này
  const heroShape = Object.fromEntries(Object.entries(base).flatMap(([k, v]) => (
    k === 'Thân phận nguyên tác' ? [[k, v], ['Lai lịch', E(['Thổ dân', 'Người xuyên không'], 'Thổ dân', ALIAS['Lai lịch'])]] :
    k === 'Cấp bậc Hồn lực' ? [[k, v], ['Tiến độ tu vi', NN(0, 10000, true)]] :
    [[k, v]]
  )));
  const Hero = O({ ...heroShape, "Khí vận": Luck }, HERO_KEYS);
  const Npc = O({ ...npcExtra, ...base }, PERSON_KEYS);

  const Opponent = O({
    "Xuất thân": E(['Nhân loại', 'Hồn thú'], 'Nhân loại', ALIAS['Xuất thân']), "Cấp bậc Hồn lực": NN(0, 300, true), "Niên hạn tu vi": NN(0, 1e8, true), "Hung thú": B(), "Thần giai": SN(), "Thần vị": B(),
    "Cấp bậc tương đương": DV(), "Chênh lệch cấp bậc": DV(),
    "Tài nguyên": O({ "Khí huyết": N(100, 0, 100, true) }),
    "Trạng thái hiệu lực": R(Effect), "Giải thích": S(), "Hồ sơ": SN(),
  }, PERSON_KEYS);

  const Root = z.object({
    "Thời không": O({
      "Ngày giới ngoại": pre((v) => (v == null ? '' : typeof v === 'string' ? normDate(v) : String(v)), z.string()).catch(''),
      "Ngày bối cảnh": SN(),
      "Tầng thời gian": E(LAYERS, 'Lịch sử thực tế', ALIAS['Tầng thời gian']),
      "Địa điểm": S(),
      "Phần hiện tại": pre((v) => (PARTS.includes(v) ? v : null), z.any()),
      "Thiên hiện tại": DV(), "Màn hiện tại": DV(), "Màn tiếp theo": DV(),
      "Tổng kết nhảy thời gian": SN(),
    }),
    "Chỉ dẫn nguyên tác": O({
      "Màn": pre((v) => (typeof v === 'string' ? v : null), z.any()),
      "Nguồn gốc": DV(),
      "Sự kiện hiện tại": SN(),
      "Sự kiện": R(O({ "Ngày tháng": S(), "Tiêu đề": S(), "Trạng thái": E(['Chưa xảy ra', 'Đã xảy ra', 'Đã sửa đổi', 'Không thể xảy ra'], 'Chưa xảy ra', ALIAS['Trạng thái sự kiện']), "Nguyên nhân": S(), "Hiệu ứng hồ điệp liên quan": SA(/[、，,]/u) })),
    }),
    "Hiệu ứng hồ điệp": R(O({
      "Tên gọi": S(), "Hướng đi nguyên tác": S(), "Hướng đi thực tế": S(),
      "Xảy ra tại": O({ "Ngày tháng": S(), "Màn": S() }),
      "Lan rộng": SA(), "Trạng thái": E(['Khuếch tán', 'Thu hẹp'], 'Khuếch tán', ALIAS['Trạng thái hồ điệp']),
    }), { keys: ['Mã số'] }),
    "Viết lại vĩnh viễn": R(O({ "Nội dung": S(), "Phạm vi ảnh hưởng": E(['Bản thiên', 'Bản phần', 'Xuyên phần'], 'Bản phần', ALIAS['Phạm vi ảnh hưởng']) }), { keys: ['Mã số'], coerce: (v) => ({ "Nội dung": String(v) }) }),
    "Lưu trữ nhân vật": R(O({ "Kết cục": S(), "Quan hệ": S() }), { keys: ['Họ tên'] }),
    "Nhân vật chính": Hero,
    "Nhân vật": R(Npc, { keys: ['Họ tên', 'Tên gọi'] }),
    "Danh vọng thế lực": R(O({ "Danh vọng": N(0, -100, 100, true), "Thân phận": S(), "Điểm tích lũy": RN() })),
    "Ví tiền": pre((v) => (isObj(v) ? v : {}), z.record(z.string(), z.any())).catch({}),
    "Hành trang": R(O({
      "Hạng mục": S('Tạp vật'), "Số lượng": N(1, 0, 1e9, true), "Giải thích": S(),
      "Niên hạn": NN(0, 1e8, true).optional(), "Tầng bậc": SN().optional(), "Phẩm cấp": SN().optional(), "Độ thân hòa": NN(0, 100).optional(),
    })),
    "Chiến đấu": O({
      "Đang giao chiến": B(false), "Địa điểm": SN(), "Cục diện": SN(), "Định mức sát thương": DV(),
      "Phe ta": SA(/[、，,]/u), "Đối thủ": R(Opponent), "Điều kiện vượt cấp đã dùng": SA(),
    }),
  });
  return Root.transform(finishRoot);
}

// ───────── Ngày tháng ─────────
// Chỉ khi viết đủ năm tháng ngày mới đổi sang cách viết chuẩn (Ngày 11 tháng 03 năm 2644 Đấu La lịch); chỉ viết tới năm hoặc tháng thì giữ nguyên
function normDate(s) {
  const t = String(s).trim();
  const p = parseViDate(t);
  if (!p || !p.m || !p.d) return t;
  const k = dateKey(t);
  return k == null ? t : fmtDate(k);
}
function fullDateKey(s) {
  if (typeof s !== 'string') return null;
  const p = parseViDate(s);
  return p && p.m && p.d ? dateKey(s) : null;
}
// Ngày sự kiện lấy từ mục lục màn
const eventDate = (a, b) => fmtRange(a, b);

// ───────── Chỉ dẫn nguyên tác ─────────
function rebuildGuide(g, loc) {
  const old = g['Sự kiện'] || {};
  const sameName = g['Màn'] === loc['Tên chỉ dẫn'] && loc['Tên chỉ dẫn'] != null;
  const hasTitleMismatch = loc['Sự kiện'].some(([id, , , title]) => old[id] && old[id]['Tiêu đề'] && old[id]['Tiêu đề'] !== title);
  const sameAct = sameName && !hasTitleMismatch;
  const events = {};
  for (const [id, a, b, title] of loc['Sự kiện']) {
    const prev = old[id];
    const keep = prev && (
      sameAct
        ? (!prev['Tiêu đề'] || prev['Tiêu đề'] === title)
        : (sameName || loc['Nguồn gốc'] === 'Thiên Tiền Sử') && prev['Tiêu đề'] === title
    );
    const o = keep ? prev : null;
    events[id] = {
      "Ngày tháng": eventDate(a, b), "Tiêu đề": title,
      "Trạng thái": o ? o['Trạng thái'] : 'Chưa xảy ra',
      "Nguyên nhân": o ? o['Nguyên nhân'] : '',
      "Hiệu ứng hồ điệp liên quan": o ? o['Hiệu ứng hồ điệp liên quan'] : [],
    };
  }
  g['Màn'] = loc['Tên chỉ dẫn'];
  g['Nguồn gốc'] = loc['Nguồn gốc'];
  g['Sự kiện'] = events;
  if (!sameAct || !g['Sự kiện hiện tại'] || !events[g['Sự kiện hiện tại']]) {
    const first = Object.entries(events).find(([, e]) => e['Trạng thái'] === 'Chưa xảy ra');
    g['Sự kiện hiện tại'] = first ? first[0] : null;
  }
}

// ───────── Dẫn xuất nhân vật ─────────
const ARMOR_FLOOR = 99;
const MECH_FLOOR = Object.freeze({ "Vàng": 35, "Tím": 55, "Đen": 75, "Đỏ": 90 });
const MECH_ACTIVE = /lái|điều khiển|xuất chiến|khởi động|kích hoạt|tác chiến/iu;
const AUTO_KIND = Object.freeze({
  "Đấu khải": /Đấu khải/iu, "Cơ giáp": /Cơ giáp/iu, "Song Giáp Lưu": /Song Giáp/iu, "Võ Hồn Chân Thân": /Chân Thân/iu, "Cạn kiệt Hồn lực": /Cạn kiệt Hồn lực|Hồn lực cạn kiệt/iu, "Hồn hạch nứt tổn": /Hồn hạch.*(?:nứt|tổn|vỡ)/iu,
});

function armorEffect(a, normal, isGod = false) {
  if (!a || a['Trạng thái'] !== 'Đang trang bị') return null;
  const core = /Hạch tâm|Cốt lõi/iu.test(a['Hình thái']);
  const n = a['Số chữ'];
  let v = armorBonus(n, normal, a['Độ ăn ý'], core);
  if (n === 4 && !isGod && normal < 110) v = Math.min(v, Math.max(0, 110 - Math.round(normal)));
  const tag = core ? 'Bộ phận cốt lõi' : 'Hoàn chỉnh';
  const fitTxt = isNum(a['Độ ăn ý']) ? `, độ ăn ý ${a['Độ ăn ý']}%` : '';
  return { "Loại hình": 'Gia thành', "Trị số": v, "Còn lại": 'Đang trang bị', "Nguồn gốc": `Đấu khải ${cnSmall(n)} chữ·${a['Tên gọi'] || 'Đấu khải'} (${tag}${fitTxt})` };
}
function mechEffect(m) {
  if (!m || !MECH_ACTIVE.test(m['Trạng thái']) || !MECH_FLOOR[m['Màu sắc']]) return null;
  return { "Loại hình": 'Bảo đáy', "Trị số": MECH_FLOOR[m['Màu sắc']], "Còn lại": m['Trạng thái'], "Nguồn gốc": `Cơ giáp cấp ${m['Màu sắc']} ${m['Tên gọi']}` };
}

// Tính lại trạng thái hiệu lực tự động: xóa bỏ các mục do script thêm ở lượt trước, rồi tạo lại theo trang bị, lĩnh vực, chân thân, tài nguyên
function autoEffects(p, normal) {
  const manual = {};
  for (const [k, e] of entriesOf(p['Trạng thái hiệu lực'])) if (!e['Tự động']) manual[k] = { ...e };
  const auto = {};
  const add = (name, e) => { if (e) auto[name] = { ...e, "Tự động": true }; };
  const g = p['Trang bị'] || {};
  const ae = armorEffect(g['Đấu khải'], normal, isTrueGod(p)), me = mechEffect(g['Cơ giáp']);
  if (ae && me) {
    const armorLv = normal + ae['Trị số'];
    const dualPlus = normal >= 100 ? 1 : normal >= 95 ? 2 : normal >= 85 ? 3 : 4;
    let dualLv = Math.max(armorLv, me['Trị số']) + dualPlus;
    if (g['Đấu khải'] && g['Đấu khải']['Số chữ'] <= 3 && normal < 100) dualLv = Math.min(dualLv, 99);
    if (normal < 140 && dualLv >= 140) dualLv = 139;
    add('Song Giáp Lưu', { "Loại hình": 'Bảo đáy', "Trị số": dualLv, "Còn lại": 'Đấu khải và Cơ giáp cùng trên thân', "Nguồn gốc": `${ae['Nguồn gốc']}＋${me['Nguồn gốc']}, Song Giáp tăng +${dualPlus}` });
  } else {
    add('Đấu khải·' + (g['Đấu khải'] && g['Đấu khải']['Tên gọi'] || 'Đấu khải'), ae);
    add('Cơ giáp·' + (g['Cơ giáp'] && g['Cơ giáp']['Tên gọi'] || 'Cơ giáp'), me);
  }
  for (const [n, d] of entriesOf(p['Lĩnh vực'])) {
    if (d['Trạng thái'] !== 'Đang triển khai' || !isNum(d['Phần trăm gia thành']) || d['Phần trăm gia thành'] <= 0) continue;
    add(n + '·Triển khai', { "Loại hình": 'Gia thành', "Trị số": Math.floor(d['Phần trăm gia thành'] / 10) * 3, "Còn lại": 'Đang triển khai', "Nguồn gốc": `${n} (${d['Phần trăm gia thành']}%)` });
  }
  for (const [n, w] of entriesOf(p['Võ Hồn'])) if (w['Võ Hồn Chân Thân'] === 'Đang triển khai') add('Võ Hồn Chân Thân·' + n, { "Loại hình": 'Gia thành', "Trị số": 5, "Còn lại": 'Đang triển khai', "Nguồn gốc": `${n} Võ Hồn Chân Thân` });
  if (p['Tài nguyên'] && p['Tài nguyên']['Hồn lực'] <= 0) add('Cạn kiệt Hồn lực', { "Loại hình": 'Hạn chế', "Trị số": 20, "Còn lại": 'Trước khi hồi phục Hồn lực', "Nguồn gốc": 'Hồn lực cạn kiệt, không thể thi triển Hồn kỹ' });
  if (soulCoreCalc(p).damaged) add('Hồn hạch nứt tổn', { "Loại hình": 'Hạn chế', "Trị số": 3, "Còn lại": 'Trước khi sửa chữa Hồn hạch', "Nguồn gốc": 'Hồn hạch nứt tổn, vận chuyển bị cản trở' });
  // Các mục cùng loại do AI viết tay sẽ bị mục của script thay thế để tránh tính trùng
  const kinds = new Set();
  for (const k of Object.keys(auto)) for (const [kind, re] of Object.entries(AUTO_KIND)) if (re.test(k)) kinds.add(kind);
  const domains = Object.keys(auto).filter((k) => k.endsWith('·Triển khai')).map((k) => k.slice(0, -11));
  for (const [k, e] of Object.entries(manual)) {
    const text = k + ' ' + (e['Nguồn gốc'] || '');
    const dup = [...kinds].some((kind) => AUTO_KIND[kind].test(text)) || domains.some((d) => text.includes(d) && /Triển khai/iu.test(text));
    if (dup) delete manual[k];
  }
  // Hạn chế viết thành số âm thì thống nhất thành số dương
  for (const e of Object.values(manual)) if (e['Loại hình'] === 'Hạn chế' && e['Trị số'] < 0) e['Trị số'] = -e['Trị số'];
  return { ...manual, ...auto };
}

function enforceRings(p) {
  for (const [, w] of entriesOf(p['Võ Hồn'])) {
    let plain = 0;
    for (const r of w['Hồn hoàn']) {
      if (!r['Thần cấp']) { plain += 1; if (plain > 9) r['Thần cấp'] = true; }
      r['Màu sắc'] = r['Màu đặc biệt'] || ringColor(r);
      r['Vân vàng'] = goldLines(r, ringColor(r));
    }
  }
  // Khi chỉ có một Võ Hồn thì mặc định nó đang sử dụng; khi nhiều cái đều đánh dấu đang sử dụng thì chỉ giữ cái đầu tiên
  const souls = entriesOf(p['Võ Hồn']).filter(([, w]) => w['Hình thái'] !== 'Huyết mạch');
  const on = souls.filter(([, w]) => w['Đang sử dụng']);
  if (!on.length && souls.length) souls[0][1]['Đang sử dụng'] = true;
  else on.slice(1).forEach(([, w]) => { w['Đang sử dụng'] = false; });
}

function enforceLevel(p, part, isHero) {
  if (!isNum(p['Cấp bậc Hồn lực'])) {
    if (isHero) p['Tiến độ tu vi'] = null;
    return;
  }
  // v1.4: Không ép cứng trần cấp Hồn lực theo số Hồn hoàn (chỉ nhắc nhở bình cảnh ở Ngưỡng tiếp theo để tránh kẹt cấp khi chưa ghi đủ hoàn)
  if (!isTrueGod(p)) p['Cấp bậc Hồn lực'] = Math.min(p['Cấp bậc Hồn lực'], 99);
  if (!isHero) return;
  if (isTrueGod(p)) { p['Tiến độ tu vi'] = null; return; }
  let L = p['Cấp bậc Hồn lực'];
  let prog = isNum(p['Tiến độ tu vi']) ? Math.max(0, Math.round(p['Tiến độ tu vi'])) : 0;
  if (L >= 99) {
    p['Tiến độ tu vi'] = 100;
    return;
  }
  const cap = heroBottleneck(p);
  if (prog >= 100 && L < cap) {
    const gain = Math.min(Math.floor(prog / 100), cap - L);
    L += gain;
    prog -= gain * 100;
    p['Cấp bậc Hồn lực'] = L;
  }
  if (L >= 99) {
    p['Tiến độ tu vi'] = 100;
  } else if (L >= cap) {
    // Đang chạm bình cảnh (10, 20... 90): cho phép nén bình cảnh tối đa 300%, hấp thụ Hồn hoàn mới sẽ tự xả lên cấp
    p['Tiến độ tu vi'] = clampN(prog, 0, 300);
  } else {
    p['Tiến độ tu vi'] = clampN(prog, 0, 99);
  }
}

const BAD_CALL_PREFIX = /^(?:cậu|tớ|mình|tôi|ta|ngươi|hắn|gã|mụ|nàng|chàng|cô|chú|bác|dì|dượng|mợ|thím|ông|bà|anh|chị|em|bé|ả|thầy|bạn|cha|mẹ|bố|má|con|vợ|chồng|lão sư|sư phụ|sư tôn|sư mẫu|sư bá|sư thúc|sư tổ|sư huynh|sư tỷ|sư đệ|sư muội|đại sư huynh|đại sư tỷ|nhị sư huynh|nhị sư tỷ|tam sư huynh|tam sư tỷ|tiểu sư đệ|tiểu sư muội|huynh trưởng|tiền bối|hậu bối|vãn bối|tiểu bối|lão nhân|lão giả|lão đầu|lão phu|lão hủ|lão gia|lão thái|đại thúc|đại thẩm|thúc thúc|bá phụ|bá mẫu|phụ thân|mẫu thân|dưỡng phụ|dưỡng mẫu|nghĩa phụ|nghĩa mẫu|nhi tử|nữ nhi|phu quân|thê tử|nương tử|trượng phu|chủ thượng|chủ nhân|điện hạ|bệ hạ|giáo viên|thầy giáo|cô giáo|giảng viên|chủ nhiệm|lớp trưởng|đồng học|bạn học|học sinh|học viên|tân sinh|thiếu niên|thiếu nữ|thanh niên|cậu bé|cô bé|đứa bé|đứa trẻ|nhóc|nha đầu|tiểu nha đầu|tiểu cô nương|tiểu gia hỏa|tiểu quái vật)(?=$|[\s,./|()\-–—:;=])/iu;
const BAD_CALL_EXACT = /^(?:y|ba|lão|nhỏ|huynh|đệ|tỷ|muội|ca|ca ca|đại ca|nhị ca|tam ca|tứ ca|tỷ tỷ|đại tỷ|nhị tỷ|tam tỷ|đệ đệ|tiểu đệ|muội muội|tiểu muội|thúc|bá|con trai|con gái|con nuôi|cha nuôi|mẹ nuôi|thái tử|hoàng tử|công chúa|giáo hoàng|tông chủ|môn chủ|viện trưởng|phó viện trưởng|trưởng lão|cung phụng|đội trưởng|phó đội trưởng|đoàn trưởng|tháp chủ|phó tháp chủ|điện chủ|thành chủ|các chủ)$/iu;
const BAD_CALL_SUFFIX = /\s+(?:lão sư|sư phụ|sư tôn|sư huynh|sư tỷ|sư đệ|sư muội|tiền bối|thúc thúc|đại thúc|đại thẩm|ca ca|tỷ tỷ|đệ đệ|muội muội|phụ thân|mẫu thân|giáo viên|chủ nhiệm|ca|đệ|muội|huynh|thúc)$/iu;
function cleanCallName(call, fullName) {
  const s = String(call == null ? '' : call).trim();
  if (!s) return null;
  if (fullName && s.toLowerCase() === String(fullName).trim().toLowerCase()) return null;
  if (/[\/|↔→←]|(?:\s+-\s+)/u.test(s)) return null;
  if (BAD_CALL_PREFIX.test(s) || BAD_CALL_EXACT.test(s) || BAD_CALL_SUFFIX.test(s)) return null;
  return s;
}
function finishPerson(p, part, isHero) {
  if ('Xưng hô' in p) p['Xưng hô'] = cleanCallName(p['Xưng hô'], p['Họ tên']);
  enforceRings(p);
  enforceLevel(p, part, isHero);
  if (p['Cấp bậc Hồn lực'] !== 99 || isTrueGod(p)) p['Cực hạn giai vị'] = null;
  const a = p['Trang bị']['Đấu khải'];
  if (a) a['Số chữ'] = Math.min(a['Số chữ'], part === 'Thần Giới' ? 6 : 4);
  const maxSp = maxSoulPower(p, part);
  const hadMax = isNum(p['Tài nguyên']['Hồn lực tối đa']);
  if (!hadMax && p['Tài nguyên']['Hồn lực'] <= 100) {
    p['Tài nguyên']['Hồn lực'] = Math.round(clampN(p['Tài nguyên']['Hồn lực'], 0, 100) / 100 * maxSp);
  } else {
    p['Tài nguyên']['Hồn lực'] = clampN(Math.round(p['Tài nguyên']['Hồn lực']), 0, maxSp);
  }
  p['Tài nguyên']['Hồn lực tối đa'] = maxSp;
  const normal = normalLevel(p, part);
  p['Trạng thái hiệu lực'] = autoEffects(p, normal);
  p['Cấp bậc tương đương'] = { "Trạng thái thường": normal, "Hiện tại": currentLevel(normal, p['Trạng thái hiệu lực']) };
  p['Danh hiệu'] = titleOf(p, part);
  p['Ngưỡng tiếp theo'] = nextHurdle(p, part);
  p['Tinh thần lực']['Cảnh giới'] = p['Tinh thần lực']['Thần thức'] ? null : spiritRealm(p['Tinh thần lực']['Điểm số'], part);
  const auto = [];
  if (p['Tài nguyên']['Hồn lực'] <= 0) auto.push('Cạn kiệt Hồn lực');
  if (p['Tài nguyên']['Tinh thần'] <= 0) auto.push('Tinh thần suy sụp');
  if (p['Tài nguyên']['Khí huyết'] <= 0) auto.push('Hấp hối');
  p['Trạng thái tự động'] = auto;
}

// ───────── Khí vận (phần không trạng thái; đối chiếu trước/sau nằm trong guardLuck bên dưới) ─────────
const LUCK_MAX = 9, RAINBOW_MAX = 2;
const LUCK_BAD = (e) => !!e && (e['Phẩm cấp'] === 'Ách' || e['Phẩm cấp'] === 'Tuyệt');
function finishLuck(L, today) {
  if (!L || !isObj(L['Từ khóa'])) return;
  for (const e of Object.values(L['Từ khóa'])) {
    const bad = LUCK_BAD(e);
    if (bad || e['Phẩm cấp'] === 'Thải' || e['Nguồn gốc'] === 'Tấn giai') e['Tấn giai'] = null;
    if (!bad) e['Hóa giải'] = null;
    if (e['Phẩm cấp'] !== 'Tuyệt') e['Tử kiếp'] = null;
    else if (!e['Tử kiếp']) e['Tử kiếp'] = { "Điều kiện": 'Điều kiện chưa rõ', "Triệu chứng": 'Chưa hiện', "Thời hạn": null };
    const end = e['Tử kiếp'] ? fullDateKey(e['Tử kiếp']['Thời hạn']) : null;
    e['Đếm ngược'] = end != null && today != null ? dayNo(end) - dayNo(today) : null;
  }
}

// ───────── Chiến đấu ─────────
function finishBattle(b, r, H, part) {
  b['Định mức sát thương'] = b['Đang giao chiến'] ? DAMAGE_MODE[r['Thời không']['Tầng thời gian']] || 'Chân thực' : null;
  for (const [oppName, o] of entriesOf(b['Đối thủ'])) {
    const linked = o['Hồ sơ'] && r['Nhân vật'][o['Hồ sơ']];
    if (linked) {
      o['Cấp bậc tương đương'] = { "Hiện tại": linked['Cấp bậc tương đương']['Hiện tại'] };
      o['Chênh lệch cấp bậc'] = linked['Chênh lệch cấp bậc'];
      continue;
    }
    let normal = isNum(o['Cấp bậc Hồn lực']) ? o['Cấp bậc Hồn lực'] : isNum(o['Niên hạn tu vi']) ? beastLevel(o['Niên hạn tu vi'], o['Hung thú']) : 0;
    if (!isNum(o['Cấp bậc Hồn lực']) && isNum(o['Niên hạn tu vi']) && isNonCombatBeast({ "Họ tên": oppName, "Giải thích": o['Giải thích'] })) normal = Math.min(normal, 65);
    if (o['Thần giai'] && GOD_LEVEL[o['Thần giai']]) normal = Math.max(normal, GOD_LEVEL[o['Thần giai']]);
    normal = Math.round(normal);
    const eff = {};
    for (const [k, e] of entriesOf(o['Trạng thái hiệu lực'])) eff[k] = e['Loại hình'] === 'Hạn chế' && e['Trị số'] < 0 ? { ...e, "Trị số": -e['Trị số'] } : e;
    o['Trạng thái hiệu lực'] = eff;
    o['Cấp bậc tương đương'] = { "Hiện tại": currentLevel(normal, eff) };
    const oppGod = !!(o['Thần vị'] || (o['Thần giai'] && GOD_LEVEL[o['Thần giai']] >= 100) || (part === 'Thần Giới' && normal >= 100));
    o['Chênh lệch cấp bậc'] = gapOf(H, { "Hiện tại": o['Cấp bậc tương đương']['Hiện tại'], "Trạng thái thường": normal, "Thần vị": oppGod }, part);
  }
}

// ───────── Gốc ─────────
function finishRoot(r) {
  const t = r['Thời không'], g = r['Chỉ dẫn nguyên tác'];
  const key = fullDateKey(t['Ngày giới ngoại']);
  const part = key != null ? contentPart(ACT_INDEX, key) : t['Phần hiện tại'];
  const loc = locateAct(ACT_INDEX, key, { "Màn": g['Màn'], "Sự kiện": g['Sự kiện'] });
  t['Phần hiện tại'] = part || null;
  t['Thiên hiện tại'] = loc['Thiên'];
  t['Màn hiện tại'] = loc['Màn'];
  t['Màn tiếp theo'] = loc['Màn tiếp theo'];
  rebuildGuide(g, loc);
  if (key == null) g['Nguồn gốc'] = 'Không';

  const P = part || 'Đấu 1';
  const hero = r['Nhân vật chính'];
  finishPerson(hero, P, true);
  finishLuck(hero['Khí vận'], key);
  if (hero['Họ tên'] && r['Nhân vật'][hero['Họ tên']]) delete r['Nhân vật'][hero['Họ tên']]; // Khi đóng vai nhân vật nguyên tác thì bản thân không vào hồ sơ NPC
  const H = { ...hero['Cấp bậc tương đương'], "Thần vị": isTrueGod(hero) };
  for (const [n, p] of entriesOf(r['Nhân vật'])) {
    if (!p['Họ tên']) p['Họ tên'] = n;
    finishPerson(p, P, false);
    p['Giai đoạn hảo cảm'] = affectionStage(p['Độ hảo cảm']);
    p['Chênh lệch cấp bậc'] = gapOf(H, { ...p['Cấp bậc tương đương'], "Thần vị": isTrueGod(p) }, P);
  }
  finishBattle(r['Chiến đấu'], r, H, P);
  for (const [n, it] of entriesOf(r['Hành trang'])) if (it['Số lượng'] <= 0) delete r['Hành trang'][n];
  r['Ví tiền'] = normalizeWallet(r['Ví tiền'], part);
  return r;
}

// ───────── Kiểm soát Khí vận (chạy trong sự kiện kết thúc cập nhật MVU, đối chiếu dữ liệu trước và sau) ─────────
const OMEN_NO = Object.freeze({ "Chưa hiện": 0, "Sắp tới": 1, "Giáng lâm": 2 });
function guardLuck(prev, next) {
  const N = next && isObj(next['Nhân vật chính']) ? next['Nhân vật chính']['Khí vận'] : null;
  if (!isObj(N) || !isObj(N['Từ khóa'])) return null;
  const P = prev && isObj(prev['Nhân vật chính']) && isObj(prev['Nhân vật chính']['Khí vận']) ? prev['Nhân vật chính']['Khí vận'] : {};
  const pe = isObj(P['Từ khóa']) ? P['Từ khóa'] : {};
  const copy = (x) => JSON.parse(JSON.stringify(x));
  const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
  const log = [];
  if (isObj(P['Kết cục']) && P['Kết cục']['Đã kết thúc'] && !same(N['Kết cục'], P['Kết cục'])) {
    N['Kết cục'] = copy(P['Kết cục']);
    log.push('Kết cục đã ghi, không thể rút lại hay sửa đổi');
  }

  const ne = N['Từ khóa'];
  for (const [k, e] of Object.entries(ne)) {
    const o = pe[k];
    if (!LUCK_BAD(o)) continue;
    if (!same(e['Hóa giải'], o['Hóa giải'])) { e['Hóa giải'] = copy(o['Hóa giải']); log.push(`${k}: Điều kiện hóa giải đã khóa, khôi phục lại`); }
    if (!o['Tử kiếp']) continue;
    if (!e['Tử kiếp'] || (e['Tử kiếp']['Điều kiện'] === 'Điều kiện chưa rõ' && o['Tử kiếp']['Điều kiện'] !== 'Điều kiện chưa rõ')) {
      e['Tử kiếp'] = copy(o['Tử kiếp']);
      log.push(`${k}: Tử kiếp không thể bị xóa, khôi phục lại`);
      continue;
    }
    if (e['Tử kiếp']['Điều kiện'] !== o['Tử kiếp']['Điều kiện']) {
      e['Tử kiếp']['Điều kiện'] = o['Tử kiếp']['Điều kiện'];
      log.push(`${k}: Điều kiện tử kiếp đã khóa, khôi phục lại`);
    }
    const a = OMEN_NO[o['Tử kiếp']['Triệu chứng']], b = OMEN_NO[e['Tử kiếp']['Triệu chứng']];
    if (b < a && !(b === 0 && e['Trạng thái'] === 'Áp chế')) {
      e['Tử kiếp']['Triệu chứng'] = o['Tử kiếp']['Triệu chứng'];
      log.push(`${k}: Triệu chứng chỉ đi tới, muốn lùi về Chưa hiện phải Áp chế thành công trước, khôi phục về ${o['Tử kiếp']['Triệu chứng']}`);
    }
  }

  const back = {};
  const fresh = Object.keys(ne).filter((k) => ne[k]['Phẩm cấp'] === 'Thải' && !(pe[k] && pe[k]['Phẩm cấp'] === 'Thải'));
  let rainbow = Object.values(ne).filter((e) => e['Phẩm cấp'] === 'Thải').length;
  for (let i = fresh.length - 1; i >= 0 && rainbow > RAINBOW_MAX; i -= 1) {
    const y = fresh[i];
    delete ne[y];
    rainbow -= 1;
    const gone = (k) => !(k in ne) && !(k in back) && pe[k] && pe[k]['Phẩm cấp'] === 'Kim' && pe[k]['Tấn giai'];
    let x = pe[y] && pe[y]['Phẩm cấp'] === 'Kim' ? y : null;
    if (!x) x = Object.keys(pe).find((k) => gone(k) && pe[k]['Tấn giai']['Tên sau tấn giai'] === y) || null;
    if (!x) x = Object.keys(pe).find((k) => gone(k) && !pe[k]['Tấn giai']['Tên sau tấn giai']) || null;
    if (x) {
      back[x] = copy(pe[x]);
      back[x]['Tấn giai']['Tiến độ'] = 'Đã đầy suất Thải';
      log.push(`Bậc Thải đã đủ ${RAINBOW_MAX} từ khóa: thu hồi “${y}”, “${x}” dừng ở bậc Kim`);
    } else log.push(`Bậc Thải đã đủ ${RAINBOW_MAX} từ khóa: thu hồi “${y}” mới thêm`);
  }

  const merged = { ...ne, ...back };
  const order = [...Object.keys(pe).filter((k) => k in merged), ...Object.keys(merged).filter((k) => !(k in pe))];
  const out = {};
  for (const k of order) {
    if (Object.keys(out).length >= LUCK_MAX) { log.push(`Từ khóa đã đủ ${LUCK_MAX} mục: thu hồi “${k}”`); continue; }
    out[k] = merged[k];
  }
  N['Từ khóa'] = out;
  finishLuck(N, next['Thời không'] ? fullDateKey(next['Thời không']['Ngày giới ngoại']) : null);
  return log.length ? log : null;
}

// Hậu xử lý chuyển màn sau khi toàn bộ JSONPatch của lượt đã chạy xong:
// Nếu trong lượt này đã đổi từ màn cũ sang màn mới, mọi thao tác patch Sự kiện / Sự kiện hiện tại
// chạy sau lệnh đổi ngày vốn nhắm vào màn cũ nên không được rò sang màn mới.
function reconcileActTransition(prev, next) {
  if (!isObj(prev) || !isObj(next)) return false;
  const pg = prev['Chỉ dẫn nguyên tác'], ng = next['Chỉ dẫn nguyên tác'];
  if (!isObj(pg) || !isObj(ng)) return false;
  const beforeAct = pg['Màn'];
  const afterAct = ng['Màn'];
  if (!beforeAct || !afterAct || beforeAct === afterAct) return false;
  const t = next['Thời không'];
  const key = t ? fullDateKey(t['Ngày giới ngoại']) : null;
  const loc = locateAct(ACT_INDEX, key, { "Màn": afterAct, "Sự kiện": {} });
  if (t) {
    t['Thiên hiện tại'] = loc['Thiên'];
    t['Màn hiện tại'] = loc['Màn'];
    t['Màn tiếp theo'] = loc['Màn tiếp theo'];
  }
  ng['Màn'] = null;
  ng['Sự kiện'] = {};
  ng['Sự kiện hiện tại'] = null;
  rebuildGuide(ng, loc);
  if (key == null) ng['Nguồn gốc'] = 'Không';
  return true;
}

// ───────── Chuyển cảnh xuyên phần (chạy trong sự kiện kết thúc cập nhật MVU, cần dữ liệu trước và sau cập nhật) ─────────
// Trả về giải thích thay đổi (dùng cho kiểm thử và nhật ký); sửa trực tiếp next
function crossPart(prev, next) {
  const before = prev && prev['Thời không'] ? fullDateKey(prev['Thời không']['Ngày giới ngoại']) : null;
  const after = next && next['Thời không'] ? fullDateKey(next['Thời không']['Ngày giới ngoại']) : null;
  if (before == null || after == null) return null;
  const from = contentPart(ACT_INDEX, before), to = contentPart(ACT_INDEX, after);
  if (partNo(to) <= partNo(from)) return null;
  const log = { "Từ": from, "Đến": to, "Lưu trữ": [], "Thu hẹp": [], "Xóa sạch": [] };
  const oldPeople = (prev['Nhân vật'] && Object.keys(prev['Nhân vật'])) || [];
  next['Lưu trữ nhân vật'] = isObj(next['Lưu trữ nhân vật']) ? next['Lưu trữ nhân vật'] : {};
  for (const name of oldPeople) {
    const p = next['Nhân vật'] && next['Nhân vật'][name];
    if (!p || p['Thủ đoạn trường tồn']) continue;
    if (!next['Lưu trữ nhân vật'][name]) {
      const labels = Array.isArray(p['Nhãn quan hệ']) && p['Nhãn quan hệ'].length ? p['Nhãn quan hệ'].join('、') : affectionStage(p['Độ hảo cảm']);
      next['Lưu trữ nhân vật'][name] = { "Kết cục": `Kết cục sau khi kết thúc ${from} chưa viết rõ`, "Quan hệ": labels };
    }
    delete next['Nhân vật'][name];
    log['Lưu trữ'].push(name);
  }
  // Hiệu ứng hồ điệp còn đang diễn ra thu hẹp thành Viết lại vĩnh viễn xuyên phần
  next['Viết lại vĩnh viễn'] = isObj(next['Viết lại vĩnh viễn']) ? next['Viết lại vĩnh viễn'] : {};
  for (const [id, b] of entriesOf(next['Hiệu ứng hồ điệp'])) {
    let n = 1;
    while (next['Viết lại vĩnh viễn']['P' + n]) n += 1;
    next['Viết lại vĩnh viễn']['P' + n] = { "Nội dung": `${b['Tên gọi'] || id}: ${b['Hướng đi thực tế'] || '(Hướng đi thực tế chưa viết)'}`, "Phạm vi ảnh hưởng": 'Xuyên phần' };
    log['Thu hẹp'].push(id);
  }
  next['Hiệu ứng hồ điệp'] = {};
  for (const [id, m] of entriesOf(next['Viết lại vĩnh viễn'])) {
    if (m['Phạm vi ảnh hưởng'] !== 'Xuyên phần') { delete next['Viết lại vĩnh viễn'][id]; log['Xóa sạch'].push(id); }
  }
  // Sắp xếp lại mã số thành P1, P2……
  next['Viết lại vĩnh viễn'] = Object.fromEntries(Object.values(next['Viết lại vĩnh viễn']).map((m, i) => ['P' + (i + 1), m]));
  if (next['Chiến đấu']) next['Chiến đấu'] = { ...next['Chiến đấu'], "Đang giao chiến": false, "Đối thủ": {}, "Phe ta": [], "Điều kiện vượt cấp đã dùng": [], "Cục diện": null, "Địa điểm": null, "Định mức sát thương": null };
  return log;
}

const installDLExt = (() => {
// ── Cốt lõi tự sự · Quy tắc dùng chung ──
const CORES = Object.freeze(['Vạn Niên Hắc Mạc', 'Toàn Viên Gia Hào', 'Thần Giới Ô Nhiễm', 'Tố Giảm Cầu Không', 'Chư Thần Vây Xem', 'Y Quan Tu La', 'Chư Thiên Liệp Trường']);
const NO_CORE = 'Không có cốt lõi';
const CORE_CN_ALIAS = Object.freeze({
  '万年黑幕': 'Vạn Niên Hắc Mạc',
  '全员嘉豪': 'Toàn Viên Gia Hào',
  '神界污染': 'Thần Giới Ô Nhiễm',
  '做减求空': 'Tố Giảm Cầu Không',
  '诸神围观': 'Chư Thần Vây Xem',
  '衣冠修罗': 'Y Quan Tu La',
  '诸天猎场': 'Chư Thiên Liệp Trường',
  '无核心': 'Không có cốt lõi',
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
  return !!n && CORE_ID_RE.test(n) && n !== NO_CORE && n !== NO_GF && n !== '无金手指';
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
  return id && id !== NO_CORE && id !== NO_GF ? id : null;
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

// ── Bàn tay vàng · Quy tắc dùng chung ──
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
    "Giải thích": 'Mỗi ngày giới ngoại bổ sung một vé miễn phí, làm nhiệm vụ nhận thêm. Sáu phẩm cấp ra đồ, 10 lượt bảo hiểm bậc Đỏ, 50 lượt bảo hiểm bậc Kim; bậc Thải không bảo hiểm, sau 60 lượt chưa ra Thải thì mỗi lượt tăng 0.5% tỷ lệ Thải.',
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
const GF_REWARD_SOURCES = Object.freeze(['Điểm danh', 'Quay thưởng', 'Cộng điểm', 'Nhiệm vụ', 'Lì xì', 'Đánh thuê', 'Suy diễn']);
const GF_SOURCE_ALIAS = Object.freeze({
  '签到': 'Điểm danh', '抽奖': 'Quay thưởng', '加点': 'Cộng điểm', '任务': 'Nhiệm vụ',
  '红包': 'Lì xì', '代打': 'Đánh thuê', '推演': 'Suy diễn',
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

const GF_POOL = [{"Tên gọi":"Thư Tiến Cử Ngoại Viện Sử Lai Khắc","Phẩm cấp":"Trắng","Xuất xứ":"Đấu La","Giải thích":"Thư tiến cử của học phủ hàng đầu, dựa vào đó được miễn sơ khảo nhập học và tăng nhẹ danh vọng thế lực tương ứng; ở Thần Giới quy đổi thành thiếp tiến cử Tuần Liệp.","Điểm rơi":"Khác","Khoảng cường độ":[1,2],"Giới hạn":"Chỉ có hiệu lực với học phủ chủ lưu đương thời hoặc tổ chức Thần Giới"},{"Tên gọi":"Thiết Tinh Phi Hoàng Thạch (một túi)","Phẩm cấp":"Trắng","Xuất xứ":"Đấu La","Giải thích":"Ba mươi viên ám khí thủ pháp Đường Môn đúc bằng tinh thiết, thủ pháp thuần thục có thể phá Hồn lực hộ thể và ngắt chiêu thức đang tụ lực của địch.","Điểm rơi":"Hành trang","Khoảng cường độ":[1,2],"Giới hạn":"Vật phẩm tiêu hao, sau khi ném ra cần tự thu hồi"},{"Tên gọi":"Hàm Sa Xạ Ảnh","Phẩm cấp":"Trắng","Xuất xứ":"Đấu La","Giải thích":"Ám khí cơ quan đeo cổ tay, bất ngờ phóng ba mươi sáu cây kim mảnh ở cự ly gần, kỳ binh phòng thân cho Hồn sư sơ cấp, nạp đạn đơn giản.","Điểm rơi":"Hành trang","Khoảng cường độ":[1,2],"Giới hạn":"Hết kim thép phải tự nạp lại, khó xuyên thủng hộ tráo Hồn lực cao giai"},{"Tên gọi":"Bạch Hổ Chủy","Phẩm cấp":"Trắng","Xuất xứ":"Đấu La","Giải thích":"Đoản chủy thủ sắc bén chất liệu cứng cáp, chém sắt cắt gỗ, thích hợp để Hồn sư sơ cấp phòng thân cận chiến và thu thập vật liệu Hồn thú.","Điểm rơi":"Hành trang","Khoảng cường độ":[1,2],"Giới hạn":null},{"Tên gọi":"Bình Sữa Tụ Năng Cấp Một","Phẩm cấp":"Trắng","Xuất xứ":"Đấu La","Giải thích":"Hồn đạo khí trữ Hồn cơ bản, bên trong chứa một ít Hồn lực tinh thuần, lúc giao chiến khẩn cấp hấp thu có thể giải nguy cạn kiệt Hồn lực.","Điểm rơi":"Hành trang","Khoảng cường độ":[1,2],"Giới hạn":"Dùng hết phải tự nạp lại Hồn lực; ở Đấu 1 quy đổi thành Ngọc Bội Trữ Hồn"},{"Tên gọi":"Phôi Trầm Ngân Bách Rèn","Phẩm cấp":"Trắng","Xuất xứ":"Đấu La","Giải thích":"Phôi kim loại rèn đúc nhập môn, chất liệu đều đặn đặc chắc, dùng để luyện tay nâng cao trình độ rèn đúc hoặc chế tạo linh kiện binh khí cơ bản.","Điểm rơi":"Hành trang","Khoảng cường độ":[1,2,3],"Giới hạn":null},{"Tên gọi":"Bột Tắm Dược Hồn Sư","Phẩm cấp":"Trắng","Xuất xứ":"Đấu La","Giải thích":"Bột thuốc cố bản thường dùng trong học viện, ngâm nước ấm giúp xoa dịu ám thương do rèn luyện thể lực và cường hóa nhẹ gân cốt Hồn sư sơ cấp.","Điểm rơi":"Hành trang","Khoảng cường độ":[1,2],"Giới hạn":"Chỉ có hiệu quả rõ rệt ở bậc 1 đến bậc 2, gồm ba gói"},{"Tên gọi":"Túi Tiền Thời Đại · Tiền Lẻ","Phẩm cấp":"Trắng","Xuất xứ":"Đấu La","Giải thích":"Quy đổi theo phần hiện tại thành một trăm Kim Hồn Tệ (Đấu 1–2) hoặc Liên Bang Tệ / Tinh La Tệ / Đấu Linh Tệ tương đương (Đấu 3); ở Thần Giới quy đổi thành Thần Lực Vi Trần đưa vào Hành trang.","Điểm rơi":"Ví tiền","Khoảng cường độ":[1,2,3,4,5],"Giới hạn":"Nghiêm cấm dùng lẫn tiền tệ giữa các phần; ở Thần Giới không đưa vào Ví tiền"},{"Tên gọi":"Trà Thanh Tâm Ninh Thần (hũ)","Phẩm cấp":"Trắng","Xuất xứ":"Đấu La","Giải thích":"Linh trà thảo mộc ôn nhuần, sau khi uống trong ba ngày minh tưởng ít bị tạp niệm quấy nhiễu, dịu bớt mệt mỏi tinh thần, thích hợp dùng hằng ngày ở mọi giai đoạn.","Điểm rơi":"Trạng thái hiệu lực","Khoảng cường độ":[1,2,3,4,5],"Giới hạn":"Không chống được công kích tinh thần cao giai, không thể cộng dồn nhiều lớp"},{"Tên gọi":"Sổ Tay Tâm Đắc Kỹ Nghệ Cơ Bản","Phẩm cấp":"Trắng","Xuất xứ":"Đấu La","Giải thích":"Sổ tay tạp học bách công, tăng một ít tiến độ cho một mục kỹ nghệ bất kỳ trên bảng Thâm Lam; nếu không có bảng thì quy đổi thành tăng nhẹ nền tảng Nghề phụ trợ.","Điểm rơi":"Bảng","Khoảng cường độ":[1,2,3,4,5],"Giới hạn":"Không phá bình cảnh Hồn hoàn hay ngưỡng cao giai của nghề nghiệp"},{"Tên gọi":"Phù Vi Quang Khí Vận","Phẩm cấp":"Trắng","Xuất xứ":"Đấu La","Giải thích":"Mang theo bên mình thì ba ngày tới có tiểu cát nhẹ hiện; nếu từ khóa Khí vận của nhân vật chính chưa đủ 9 từ khóa, có thể nhân cơ hội thêm một từ khóa tích cực bậc Trắng.","Điểm rơi":"Khí vận","Khoảng cường độ":[1,2,3,4,5],"Giới hạn":"Tuân thủ nghiêm ngặt giới hạn tối đa 9 từ khóa và 2 Thải, không sửa từ khóa vận rủi"},{"Tên gọi":"Bộ Sửa Chữa Hồn Đạo Cao Giai","Phẩm cấp":"Trắng","Xuất xứ":"Đấu La","Giải thích":"Bên trong chứa sợi tinh thiết và chất hàn Hồn lực, có thể sửa chữa khẩn cấp các bộ phận không phải cốt lõi của Hồn đạo khí, Cơ giáp hoặc Đấu khải bị hư hại.","Điểm rơi":"Hành trang","Khoảng cường độ":[3,4,5],"Giới hạn":"Ở Đấu 1 quy đổi thành Hộp Sửa Ám Khí Tinh Xảo, không thể sửa chữa Thần khí"},{"Tên gọi":"Tiên Linh Lộ Nhạt","Phẩm cấp":"Trắng","Xuất xứ":"Đấu La","Giải thích":"Sương trong ngưng tụ từ tiên linh khí cực mỏng, cường giả cao giai uống vào giúp nhuận dưỡng kinh mạch, xoa dịu ám thương và mệt mỏi sau đại chiến.","Điểm rơi":"Hành trang","Khoảng cường độ":[4,5],"Giới hạn":"Chỉ dùng điều dưỡng hằng ngày, không tăng cấp bậc Hồn lực cũng không phá Thần giai"},{"Tên gọi":"Hồi Khí Đan (một lọ)","Phẩm cấp":"Trắng","Xuất xứ":"Đấu Phá Thương Khung","Giải thích":"Đan hồi hồn tốc hiệu gồm ba viên; tại Đấu La sau khi uống lập tức hồi phục ba phần giới hạn Hồn lực tối đa, tiếp sức chiến đấu khẩn cấp rất tốt.","Điểm rơi":"Hành trang","Khoảng cường độ":[1,2,3],"Giới hạn":"Uống nhiều viên trong nửa ngày dược hiệu giảm nửa, không vượt quá giới hạn Hồn lực hiện tại"},{"Tên gọi":"Túi Trữ Vật","Phẩm cấp":"Trắng","Xuất xứ":"Phàm Nhân Tu Tiên Truyện","Giải thích":"Túi vải không gian chế thức giới tu chân; tại Đấu La tương đương Hồn đạo khí trữ vật mười mét khối, gọn nhẹ lại không hao Hồn lực.","Điểm rơi":"Hành trang","Khoảng cường độ":[1,2,3,4],"Giới hạn":"Không thể chứa sinh vật sống, khóa chặt theo người chống thất lạc"},{"Tên gọi":"Bách Thảo Dịch","Phẩm cấp":"Trắng","Xuất xứ":"Già Thiên","Giải thích":"Dược dịch tinh hoa thảo mộc từ Linh Khư Động Thiên; tại Đấu La dùng làm linh tễ tôi thể cấp thấp, từ từ hồi phục khí huyết và mài giũa thể phách sơ kỳ.","Điểm rơi":"Hành trang","Khoảng cường độ":[1,2],"Giới hạn":"Từ cấp 30 trở lên hiệu quả rất yếu, gồm hai lọ nhỏ"},{"Tên gọi":"Long Huyết (lọ nhỏ)","Phẩm cấp":"Trắng","Xuất xứ":"Thôn Phệ Tinh Không","Giải thích":"Dược tễ tôi thể loại rồng thời đại quái thú; tại Đấu La có thể cường kiện cơ bắp gân cốt một cách ôn hòa, giúp Hồn sư sơ cấp củng cố căn cơ.","Điểm rơi":"Hành trang","Khoảng cường độ":[1,2],"Giới hạn":"Bản pha loãng dùng một lần, không mang uy áp huyết mạch Long Thần"},{"Tên gọi":"Dương Nguyên Đan (một lọ)","Phẩm cấp":"Trắng","Xuất xứ":"Vũ Động Càn Khôn","Giải thích":"Mười viên đan nguyên khí thuần dương; tại Đấu La vừa có thể uống để bổ sung Hồn lực và ôn dưỡng kinh mạch, vừa làm vật phẩm giao dịch dị bảo.","Điểm rơi":"Hành trang","Khoảng cường độ":[1,2,3,4],"Giới hạn":"Hồn sư hệ Băng cực hàn phải luyện hóa chậm rãi để tránh xung đột nhẹ giữa băng và hỏa"},{"Tên gọi":"Ngưng Khí Đan (ba viên)","Phẩm cấp":"Trắng","Xuất xứ":"Tiên Nghịch","Giải thích":"Đan dược tụ linh sơ cấp; tại Đấu La sau khi uống trong nửa tháng tốc độ minh tưởng nạp Hồn tăng nhẹ, cực kỳ thích hợp để Hồn Sĩ và Hồn Sư đắp nền.","Điểm rơi":"Hành trang","Khoảng cường độ":[1,2],"Giới hạn":"Chỉ hiệu nghiệm ở bậc 1 đến bậc 2, không phá bình cảnh bội số mười"},{"Tên gọi":"Đại Hoàng Đan","Phẩm cấp":"Trắng","Xuất xứ":"Tru Tiên","Giải thích":"Linh đan bồi nguyên trị thương thường dùng của Thanh Vân Môn; tại Đấu La sau khi uống giúp cầm máu ngoại thương nhanh chóng và bình ổn chấn động nội phủ.","Điểm rơi":"Hành trang","Khoảng cường độ":[1,2,3,4,5],"Giới hạn":"Với đứt tay chân, kỳ độc và trọng thương do Thần lực chỉ có tác dụng làm dịu"},{"Tên gọi":"Rượu Lục Nghĩ Bắc Lương","Phẩm cấp":"Trắng","Xuất xứ":"Tuyết Trung Hãn Đao Hành","Giải thích":"Một bầu rượu đục giang hồ nồng đượm, uống vào giúp tráng đảm đề khí, xua tan hàn ý và mệt mỏi, dùng kết giao hào kiệt cực kỳ tăng hảo cảm.","Điểm rơi":"Trạng thái hiệu lực","Khoảng cường độ":[1,2,3,4,5],"Giới hạn":"Không tăng cấp bậc tương đương, chỉ nâng cao khí thế và lợi ích giao tế"},{"Tên gọi":"Chú Phù An Hồn","Phẩm cấp":"Trắng","Xuất xứ":"Quỷ Bí Chi Chủ","Giải thích":"Phù chú bạc thuần khắc văn; tại Đấu La khi kích hoạt giúp an ủi tinh thần xao động và chấn nhiếp oán hồn âm tà, khắc chế Tà Hồn Sư cấp thấp.","Điểm rơi":"Hành trang","Khoảng cường độ":[1,2,3,4,5],"Giới hạn":"Tiêu hao một lần, vô hiệu trước áp chế Thần thức cao giai"},{"Tên gọi":"Tụ Linh Đan (một lọ)","Phẩm cấp":"Trắng","Xuất xứ":"Nhất Niệm Vĩnh Hằng","Giải thích":"Viên ngưng linh cơ bản của Linh Khê Tông; tại Đấu La giúp Hồn sư sơ cấp gom tụ Hồn lực thiên địa xung quanh, mười ngày tu luyện tiến triển vững vàng.","Điểm rơi":"Hành trang","Khoảng cường độ":[1,2],"Giới hạn":"Chỉ có hiệu lực ở bậc 1 đến bậc 2, tuyệt đối không phá bình cảnh Hồn hoàn"},{"Tên gọi":"Khí Huyết Đan (ba viên)","Phẩm cấp":"Trắng","Xuất xứ":"Đại Phụng Đả Canh Nhân","Giải thích":"Viên bổ máu thường dùng của võ phu; tại Đấu La sau khi uống nhanh chóng hồi phục khí huyết và dịu bớt kiệt sức nhục thân, hệ Cường Công và Hồn thú đều dùng được.","Điểm rơi":"Hành trang","Khoảng cường độ":[1,2,3],"Giới hạn":"Không bù tinh thần và Hồn lực, mỗi ngày chỉ dùng tối đa một viên"},{"Tên gọi":"Gia Cát Thần Nỏ","Phẩm cấp":"Vàng","Xuất xứ":"Đấu La","Giải thích":"Nỏ cơ quan tinh xảo của Đường Môn, một lần phóng loạt mười sáu mũi tên kình lực phá giáp, Hồn sư sơ cấp cũng có thể dựa vào nó uy hiếp Hồn Tôn.","Điểm rơi":"Hành trang","Khoảng cường độ":[1,2],"Giới hạn":"Lắp sẵn bốn mươi tám mũi tên, dùng hết phải tự tìm thợ rèn chế tạo bổ sung"},{"Tên gọi":"Nhị Thập Tứ Kiều Minh Nguyệt Dạ","Phẩm cấp":"Vàng","Xuất xứ":"Đấu La","Giải thích":"Hồn đạo khí dạng thắt lưng khảm hai mươi bốn viên ngọc, mỗi viên ẩn chứa không gian độc lập một mét khối, tiện cho việc phân loại cất giữ đồ vật.","Điểm rơi":"Hành trang","Khoảng cường độ":[1,2,3],"Giới hạn":"Không thể chứa sinh vật sống"},{"Tên gọi":"Bí Tịch Huyền Ngọc Thủ","Phẩm cấp":"Vàng","Xuất xứ":"Đấu La","Giải thích":"Tuyệt học luyện tay của Đường Môn, tu thành song chưởng bóng mượt như ngọc, chống chịu được kịch độc thông thường và tay không đỡ đòn chém từ lợi khí.","Điểm rơi":"Công pháp","Khoảng cường độ":[1,2,3],"Giới hạn":"Từ Sơ học tới Nhập vi cần khổ luyện tuần tự"},{"Tên gọi":"Bộ Pháp Quỷ Ảnh Mê Tung","Phẩm cấp":"Vàng","Xuất xứ":"Đấu La","Giải thích":"Thân pháp tinh diệu của Đường Môn, bước chân hư thực khó lường, trong thực chiến tăng mạnh khả năng né tránh lướt mình và du đấu cận chiến.","Điểm rơi":"Công pháp","Khoảng cường độ":[1,2,3],"Giới hạn":null},{"Tên gọi":"Huyền Thủy Đan","Phẩm cấp":"Vàng","Xuất xứ":"Đấu La","Giải thích":"Linh đan tẩy tủy trân tàng của Sử Lai Khắc, bài trừ tạp chất trong cơ thể và giúp Hồn sư cấp thấp tăng vững một cấp Hồn lực, đắp chắc căn cơ.","Điểm rơi":"Cấp bậc Hồn lực","Khoảng cường độ":[1,2],"Giới hạn":"Từ cấp 30 trở lên hiệu quả yếu; nếu kẹt bình cảnh thì tích trữ Tiến độ tu vi (%) chờ hấp thu Hồn hoàn rồi giải phóng"},{"Tên gọi":"Võ Hồn Tỉnh Mạch Lộ","Phẩm cấp":"Vàng","Xuất xứ":"Đấu La","Giải thích":"Linh dịch tinh thuần hóa bản nguyên Võ Hồn một cách ôn hòa, giúp Võ Hồn Phế hoặc Phổ thông cải thiện phẩm chất theo hướng tốt, tối đa đạt tới Võ Hồn Ưu tú.","Điểm rơi":"Võ Hồn","Khoảng cường độ":[1,2],"Giới hạn":"Không thêm mới Võ Hồn, Võ Hồn từ Ưu tú trở lên dùng chỉ củng cố căn cơ"},{"Tên gọi":"Kình Giao Nghìn Năm","Phẩm cấp":"Vàng","Xuất xứ":"Đấu La","Giải thích":"Não giao của hải Hồn thú nghìn năm, hơ lửa ăn vào giúp cường kiện kinh mạch thể phách, mở rộng rõ rệt sức chịu đựng niên hạn khi hấp thu Hồn hoàn.","Điểm rơi":"Hành trang","Khoảng cường độ":[1,2,3],"Giới hạn":"Dược tính thiên về táo nhiệt, cần vận công hóa giải tránh khí huyết bạo động"},{"Tên gọi":"Trầm Ngân Thiên Rèn Nhất Phẩm","Phẩm cấp":"Vàng","Xuất xứ":"Đấu La","Giải thích":"Vật liệu kim loại thượng đẳng thiên rèn có linh, có thể dùng để rèn phôi cốt lõi Đấu khải nhất tự hoặc vỏ chính Hồn đạo khí cao giai.","Điểm rơi":"Hành trang","Khoảng cường độ":[2,3,4],"Giới hạn":"Ở Đấu 1 quy đổi thành vật liệu Tinh Ngân Bách Luyện thượng hạng, lợi cho việc rèn ám khí và trọng binh"},{"Tên gọi":"Khế Ước Vào Bạo Động Thăng Linh Đài","Phẩm cấp":"Vàng","Xuất xứ":"Đấu La","Giải thích":"Chứng thư đặc cách của Truyền Linh Tháp, miễn phí vào Thăng Linh Đài ảo mài giũa niên hạn Hồn linh; ở Đấu 1 và Đấu 2 quy đổi thành bản đồ săn thú bí cảnh.","Điểm rơi":"Khác","Khoảng cường độ":[2,3,4],"Giới hạn":"Sát thương trong Thăng Linh Đài tính theo khí huyết hình chiếu, thu hoạch là thật"},{"Tên gọi":"Tôi Luyện Niên Hạn Hồn Hoàn Trăm Năm","Phẩm cấp":"Vàng","Xuất xứ":"Đấu La","Giải thích":"Quang đoàn bản nguyên Hồn thú tinh thuần, giúp tăng niên hạn cho một Hồn hoàn có sẵn của nhân vật chính thêm năm trăm năm, cường hóa uy năng Hồn kỹ của hoàn đó.","Điểm rơi":"Hồn hoàn","Khoảng cường độ":[1,2,3,4],"Giới hạn":"Không tăng thêm số hoàn, tổng niên hạn không vượt quá giới hạn chịu đựng thể phách hiện tại"},{"Tên gọi":"Túi Tiền Thời Đại · Hậu Hĩnh","Phẩm cấp":"Vàng","Xuất xứ":"Đấu La","Giải thích":"Quy đổi theo phần hiện tại thành ba nghìn Kim Hồn Tệ (Đấu 1–2) hoặc Liên Bang Tệ / Tinh La Tệ / Đấu Linh Tệ tương đương (Đấu 3); ở Thần Giới quy đổi thành Thần Tinh tinh thuần đưa vào Hành trang.","Điểm rơi":"Ví tiền","Khoảng cường độ":[2,3,4,5],"Giới hạn":"Tuân thủ nghiêm ngặt tiền tệ của phần hiện tại; ở Thần Giới không đưa vào Ví tiền"},{"Tên gọi":"Ấn Thuần Thục Thân Pháp Bách Chiến","Phẩm cấp":"Vàng","Xuất xứ":"Đấu La","Giải thích":"Tăng mạnh tiến độ cho một mục Hồn kỹ hoặc thể phách bất kỳ trên bảng Thâm Lam; nếu không có bảng thì quy đổi thành nâng độ thuần thục một bậc cho thân pháp hoặc một Hồn kỹ sẵn có.","Điểm rơi":"Bảng","Khoảng cường độ":[1,2,3,4,5],"Giới hạn":"Không trực tiếp phá bình cảnh Hồn hoàn và đại tầng bậc"},{"Tên gọi":"Sổ Tay Tuần Giới Của Thần Quan","Phẩm cấp":"Vàng","Xuất xứ":"Đấu La","Giải thích":"Ghi chép kiến văn tuần du Thần Giới và bí quyết khống thần, nghiên đọc giúp tăng một ít điểm số Tinh thần lực và mở mang nhận thức về vị cách Thần chỉ.","Điểm rơi":"Tinh thần lực","Khoảng cường độ":[4,5],"Giới hạn":"Tuyệt đối không ban Thần vị hay Thần khảo, chỉ giúp ngưng luyện biển tinh thần"},{"Tên gọi":"Phôi Đáy Thần Rèn Lam Dựng Đồng","Phẩm cấp":"Vàng","Xuất xứ":"Đấu La","Giải thích":"Phôi kim loại hiếm có từ ngoại vực, thích hợp chế tạo Đấu khải và Hồn đạo khí cao giai; từ Đấu 1 đến Đấu 3 quy đổi thành khối Thâm Hải Trầm Ngân.","Điểm rơi":"Hành trang","Khoảng cường độ":[4,5],"Giới hạn":"Phải qua rèn đúc mới thành khí, bản thân không cộng chiến lực"},{"Tên gọi":"Trúc Cơ Linh Dịch","Phẩm cấp":"Vàng","Xuất xứ":"Đấu Phá Thương Khung","Giải thích":"Dược dịch tẩy tủy do Tiêu Viêm luyện chế; tại Đấu La ngâm bảy ngày giúp củng cố kinh mạch sơ cấp, tăng tốc tu luyện và nâng sức chịu đựng Hồn hoàn.","Điểm rơi":"Trạng thái hiệu lực","Khoảng cường độ":[1,2],"Giới hạn":"Từ cấp 30 trở lên hiệu quả yếu, giới hạn dùng một lần"},{"Tên gọi":"Trúc Cơ Đan","Phẩm cấp":"Vàng","Xuất xứ":"Phàm Nhân Tu Tiên Truyện","Giải thích":"Linh đan phá cảnh; tại Đấu La giúp Hồn Sĩ đến Hồn Vương phá vỡ tiểu cảnh giới và bổ sung một đến hai cấp Hồn lực, căn cơ thêm vững chắc.","Điểm rơi":"Cấp bậc Hồn lực","Khoảng cường độ":[1,2,3],"Giới hạn":"Nếu kẹt bình cảnh bội số mười thì tích trữ Tiến độ tu vi (%) chờ hấp thu Hồn hoàn rồi giải phóng, không vượt đại tầng bậc"},{"Tên gọi":"Nguyên Thạch (mảnh nhỏ)","Phẩm cấp":"Vàng","Xuất xứ":"Già Thiên","Giải thích":"Nguyên thạch ẩn chứa tinh khí thiên địa; tại Đấu La có thể quy đổi thành lượng tiền tệ hậu hĩnh của phần hiện tại, hoặc trực tiếp hấp thu tăng tốc hồi phục Hồn lực.","Điểm rơi":"Ví tiền","Khoảng cường độ":[1,2,3,4,5],"Giới hạn":"Ở Thần Giới không đưa vào Ví tiền, chuyển vào Hành trang làm Tinh Khí Tinh"},{"Tên gọi":"Chân Huyết Hung Thú (pha loãng)","Phẩm cấp":"Vàng","Xuất xứ":"Thế Giới Hoàn Mỹ","Giải thích":"Bảo huyết thái cổ di chủng đã pha loãng; tại Đấu La dùng làm huyết dục tôi thể Hồn thú cao giai giúp cường kiện khí huyết, Hồn thú dùng cũng tráng đại huyết mạch.","Điểm rơi":"Hành trang","Khoảng cường độ":[1,2,3],"Giới hạn":"Phải đun lửa nhỏ pha loãng tắm dược, tuyệt đối cấm cao giai nuốt sống tránh bạo huyết"},{"Tên gọi":"Cửu Trọng Lôi Đao (ba tầng đầu)","Phẩm cấp":"Vàng","Xuất xứ":"Thôn Phệ Tinh Không","Giải thích":"Ba tầng đầu đao pháp phát kình chồng lực của Cực Hạn Võ Quán; tại Đấu La là võ kỹ phát lực ám kình cận chiến, tăng bùng nổ mà không tốn thêm Hồn lực.","Điểm rơi":"Công pháp","Khoảng cường độ":[1,2,3],"Giới hạn":"Uy lực chịu giới hạn bởi sức chịu đựng của nhục thân và binh khí, không thể vượt bậc chém giết bừa bãi"},{"Tên gọi":"Thái Cực Huyền Thanh Đạo (Quyển Ngọc Thanh)","Phẩm cấp":"Vàng","Xuất xứ":"Tru Tiên","Giải thích":"Quyển nội công chính thống sơ kỳ của Thanh Vân Môn; tại Đấu La dùng làm pháp minh tưởng trung chính bình hòa, ổn định vận chuyển Hồn lực và thông hiểu sơ lược ngự vật.","Điểm rơi":"Công pháp","Khoảng cường độ":[1,2,3],"Giới hạn":"Chỉ gồm bốn tầng đầu Ngọc Thanh, gặp bình cảnh vẫn phải hấp thu Hồn hoàn"},{"Tên gọi":"Tú Đông Xuân Lôi (song đao)","Phẩm cấp":"Vàng","Xuất xứ":"Tuyết Trung Hãn Đao Hành","Giải thích":"Danh đao Bắc Lương một thanh nhẹ nhàng một thanh trầm trọng; tại Đấu La tương đương binh khí tinh lương bậc thiên rèn, sắc bén và cực kỳ dễ dẫn truyền Hồn lực.","Điểm rơi":"Hành trang","Khoảng cường độ":[1,2,3],"Giới hạn":"Thuộc hàng danh đao phàm binh, không kèm sẵn Hồn kỹ"},{"Tên gọi":"Trâm Cài Mặt Trời","Phẩm cấp":"Vàng","Xuất xứ":"Quỷ Bí Chi Chủ","Giải thích":"Trâm cài chim mặt trời màu vàng sẫm; tại Đấu La khi đeo tỏa ra hơi ấm quang minh, khắc chế âm độc của Tà Võ Hồn và hộ trì biển tinh thần thanh minh.","Điểm rơi":"Hành trang","Khoảng cường độ":[1,2,3],"Giới hạn":"Người sở hữu Tà Võ Hồn hoặc Võ Hồn hắc ám đeo vào sẽ chịu hạn chế đau rát thiêu đốt"},{"Tên gọi":"Tử Khí Ngự Đỉnh Công","Phẩm cấp":"Vàng","Xuất xứ":"Nhất Niệm Vĩnh Hằng","Giải thích":"Công pháp thổ nạp của Hương Vân Sơn; tại Đấu La dẫn tử khí thiên địa mở rộng nội tình kinh mạch, chăm chỉ tu luyện lâu dài tăng nhẹ tốc độ hồi phục Hồn lực.","Điểm rơi":"Công pháp","Khoảng cường độ":[1,2,3],"Giới hạn":"Kiến hiệu tuần tự, không trực tiếp phá bình cảnh Hồn hoàn"},{"Tên gọi":"Vọng Khí Thuật (quyển sơ giai)","Phẩm cấp":"Vàng","Xuất xứ":"Đại Phụng Đả Canh Nhân","Giải thích":"Pháp môn quan khí của thuật sĩ Khâm Thiên Giám; tại Đấu La có thể xem sắc mặt phân biệt thật giả, thu liễm khí cơ và phán đoán sơ bộ cường nhược Hồn lực cùng hung cát của mục tiêu.","Điểm rơi":"Năng lực thiên phú","Khoảng cường độ":[1,2,3,4],"Giới hạn":"Không thể nhìn thấu kẻ cao hơn bản thân một đại tầng bậc hoặc bị Thần thức che giấu"},{"Tên gọi":"Long Tu Châm (Bản Tinh Phát Kim)","Phẩm cấp":"Tím","Xuất xứ":"Đấu La","Giải thích":"Ba cây kỳ châm phát kim mảnh như sợi tóc, gặp Hồn lực liền cuộn tròn xoắn vào cơ thể, là kỳ môn ám khí cực khó đề phòng của Đường Môn.","Điểm rơi":"Hành trang","Khoảng cường độ":[1,2,3],"Giới hạn":"Vật phẩm tiêu hao một lần, khó xuyên thủng Hồn lực hộ thể của Phong Hào Đấu La"},{"Tên gọi":"Như Ý Bách Bảo Nang","Phẩm cấp":"Tím","Xuất xứ":"Đấu La","Giải thích":"Hồn đạo khí trữ vật bảo quản thực vật đỉnh cấp, bên trong không gian rộng rãi, có thể cất giữ tiên thảo kỳ dược mà dược tính không thất thoát mảy may.","Điểm rơi":"Hành trang","Khoảng cường độ":[1,2,3,4,5],"Giới hạn":"Chứa được thảo mộc kỳ trân và khí vật, không thể chứa Hồn thú sống và người"},{"Tên gọi":"Ám Khí Bách Giải Toàn Quyển","Phẩm cấp":"Tím","Xuất xứ":"Đấu La","Giải thích":"Tổng cương về cơ quan ám khí và thủ pháp của Đường Môn, nghiên tập giúp tăng mạnh trình độ chế tạo ám khí và thiết kế cơ quan Hồn đạo.","Điểm rơi":"Nghề phụ trợ","Khoảng cường độ":[1,2,3,4],"Giới hạn":"Chế tạo ám khí cao giai vẫn phải chuẩn bị đủ vật liệu kim loại tương ứng"},{"Tên gọi":"Huyền Thiên Công (thiên Nội Môn)","Phẩm cấp":"Tím","Xuất xứ":"Đấu La","Giải thích":"Nội công cốt lõi của Đường Môn, Hồn lực tinh thuần miên trường, hồi phục tăng tốc và kinh mạch rộng rãi dẻo dai, mang lại lợi ích lâu dài cho việc tu luyện ở mọi tầng bậc.","Điểm rơi":"Công pháp","Khoảng cường độ":[1,2,3,4],"Giới hạn":"Kẹt bình cảnh bội số mười vẫn phải hấp thu Hồn hoàn trước mới có thể thăng tiếp"},{"Tên gọi":"Tử Cực Ma Đồng (cảnh giới Giới Tử)","Phẩm cấp":"Tím","Xuất xứ":"Đấu La","Giải thích":"Pháp môn đồng thuật của Đường Môn, tăng mạnh điểm số Tinh thần lực, nhìn thấu sơ hở tinh vi và kèm theo công kích chấn nhiếp tinh thần cơ bản.","Điểm rơi":"Tinh thần lực","Khoảng cường độ":[1,2,3,4,5],"Giới hạn":"Phải chăm chỉ hấp thu tử khí phương đông mỗi sáng, không vượt giới hạn tinh thần của phần hiện tại"},{"Tên gọi":"Bát Biện Tiên Lan","Phẩm cấp":"Tím","Xuất xứ":"Đấu La","Giải thích":"Tiên phẩm ôn hòa ở Băng Hỏa Lưỡng Nghi Nhãn, cố bản bồi nguyên trừ tạp chất, giúp hiệu suất minh tưởng tu luyện của nhân vật chính trong nửa năm sau tăng lên rõ rệt.","Điểm rơi":"Trạng thái hiệu lực","Khoảng cường độ":[1,2,3],"Giới hạn":"Dược tính phát huy từ từ, không trực tiếp phá vỡ bình cảnh Hồn hoàn"},{"Tên gọi":"Cửu Phẩm Tử Chi","Phẩm cấp":"Tím","Xuất xứ":"Đấu La","Giải thích":"Linh chi bậc dược vương ở Băng Hỏa Lưỡng Nghi Nhãn, cố bản bồi nguyên, sau khi uống trực tiếp tăng hai đến ba cấp Hồn lực và tư dưỡng khí huyết.","Điểm rơi":"Cấp bậc Hồn lực","Khoảng cường độ":[1,2,3],"Giới hạn":"Nếu kẹt bình cảnh thì tích trữ Tiến độ tu vi (%) trước chờ hấp thu Hồn hoàn rồi giải phóng, từ cấp 60 trở lên hiệu quả giảm dần"},{"Tên gọi":"Thăng Hồn Đan","Phẩm cấp":"Tím","Xuất xứ":"Đấu La","Giải thích":"Linh đan phá giai trân hiếm của Sử Lai Khắc, luyện chế riêng cho Hồn sư trung giai, sau khi uống Hồn lực tinh thuần ngưng thực và tăng vững một cấp.","Điểm rơi":"Cấp bậc Hồn lực","Khoảng cường độ":[2,3],"Giới hạn":"Hồn Tôn đến Hồn Vương hiệu quả tốt; nếu kẹt bình cảnh thì tích trữ Tiến độ tu vi (%) chờ hấp thu Hồn hoàn rồi giải phóng"},{"Tên gọi":"Vô Địch Hộ Tráo (cấp sáu)","Phẩm cấp":"Tím","Xuất xứ":"Đấu La","Giải thích":"Hồn đạo khí phòng ngự cấp sáu, kích hoạt trong ba hơi thở có thể cứng rắn chống đỡ toàn lực một kích của cấp Hồn Đế đến Hồn Thánh, bảo vật thoát hiểm nơi tuyệt cảnh.","Điểm rơi":"Hành trang","Khoảng cường độ":[2,3,4],"Giới hạn":"Thời gian nạp năng lượng mất ba ngày, không thể cứng đỡ sát chiêu từ Phong Hào Đấu La trở lên"},{"Tên gọi":"Loạn Phi Phong Chùy Pháp","Phẩm cấp":"Tím","Xuất xứ":"Đấu La","Giải thích":"Tuyệt kỹ mượn lực chồng kích của Hạo Thiên Tông, vung chùy liên hoàn mượn thế tăng phúc lực đạo từng tầng một, cực thích hợp với Võ Hồn hệ sức mạnh và trọng binh cường công.","Điểm rơi":"Công pháp","Khoảng cường độ":[2,3,4],"Giới hạn":"Liên kích bị gián đoạn phải tụ thế lại từ đầu, tiêu hao khí huyết khá lớn"},{"Tên gọi":"Ấn Khế Ước Hồn Linh Nghìn Năm","Phẩm cấp":"Tím","Xuất xứ":"Đấu La","Giải thích":"Khế ấn linh thức Hồn thú nghìn năm ôn hòa, từ cuối Đấu 2 trở đi có thể dung hợp thành Hồn linh thay hoàn; ở Đấu 1 quy đổi thành Hồn hoàn nghìn năm tự nguyện.","Điểm rơi":"Hồn hoàn","Khoảng cường độ":[1,2,3],"Giới hạn":"Phải đợi Hồn lực chạm bình cảnh mới được hấp thu, không vượt giới hạn tối đa 9 hoàn phổ thông"},{"Tên gọi":"Tôi Luyện Niên Hạn Hồn Hoàn Vạn Năm","Phẩm cấp":"Tím","Xuất xứ":"Đấu La","Giải thích":"Tinh hoa Hồn linh ngưng tụ, giúp tăng niên hạn cho một Hồn hoàn có sẵn của nhân vật chính thêm ba nghìn năm, tăng cường rõ rệt uy năng Hồn kỹ của hoàn đó.","Điểm rơi":"Hồn hoàn","Khoảng cường độ":[2,3,4,5],"Giới hạn":"Không tăng thêm số hoàn, sau khi nâng không vượt quá giới hạn chịu đựng nhục thân"},{"Tên gọi":"Cốt Phù Thông Hành Long Cốc","Phẩm cấp":"Tím","Xuất xứ":"Đấu La","Giải thích":"Cốt phù chứa tàn tức cổ long, có thể mở ra cơ duyên tầm bảo vùng ngoại vi Long Cốc và tăng nhẹ độ thân thiện của Long tộc; ở Đấu 1/2 quy đổi thành phù dẫn đường hải đảo.","Điểm rơi":"Khác","Khoảng cường độ":[3,4,5],"Giới hạn":"Chỉ làm tín vật nhập cảnh và cơ duyên, không trực tiếp cộng chiến lực"},{"Tên gọi":"Dẫn Từ Khóa Cơ Duyên (Tím)","Phẩm cấp":"Tím","Xuất xứ":"Đấu La","Giải thích":"Khí cơ âm thầm dẫn dắt, ban cho nhân vật chính một từ khóa Khí vận tích cực bậc Tím, giúp những tao ngộ về sau thêm phần trợ lực.","Điểm rơi":"Khí vận","Khoảng cường độ":[1,2,3,4,5],"Giới hạn":"Tuân thủ nghiêm ngặt giới hạn tối đa 9 từ khóa và 2 Thải, nếu đầy chỉ thay thế vận tốt chứ không đè vận rủi"},{"Tên gọi":"Huyền Trọng Xích","Phẩm cấp":"Tím","Xuất xứ":"Đấu Phá Thương Khung","Giải thích":"Trọng xích đá địa linh; tại Đấu La mang nặng giúp rèn giũa thể phách và mài giũa khống chế Hồn lực, tháo bỏ áp chế thì bùng nổ cận chiến tăng mạnh.","Điểm rơi":"Hành trang","Khoảng cường độ":[1,2,3],"Giới hạn":"Nặng hơn ngàn cân, sơ cấp phải lượng sức mà đeo tránh tổn thương gân cốt"},{"Tên gọi":"Đại Diễn Quyết (thiên đầu)","Phẩm cấp":"Tím","Xuất xứ":"Phàm Nhân Tu Tiên Truyện","Giải thích":"Hai tầng đầu kỳ công luyện thần; tại Đấu La giúp tăng mạnh điểm số Tinh thần lực và phân tâm đa dụng, cực có lợi cho việc điều khiển nhiều Hồn đạo khí.","Điểm rơi":"Công pháp","Khoảng cường độ":[2,3,4,5],"Giới hạn":"Tu tập khá hao tâm thần, mức tăng Tinh thần lực vẫn chịu giới hạn trần của phần hiện tại"},{"Tên gọi":"Nguyên Thiên Thư (tàn thiên)","Phẩm cấp":"Tím","Xuất xứ":"Già Thiên","Giải thích":"Tàn quyển bí lục tầm nguyên khán mạch; tại Đấu La hóa thành tuyệt học tìm mỏ thám bảo và nhận biết địa thế, giúp tìm kiếm tiên thảo, khoáng mạch và di tàng.","Điểm rơi":"Nghề phụ trợ","Khoảng cường độ":[2,3,4,5],"Giới hạn":"Thiên về thăm dò tìm kiếm kỳ trân, không trực tiếp cung cấp uy năng chiến đấu chính diện"},{"Tên gọi":"Đả Thần Thạch (mảnh vỡ)","Phẩm cấp":"Tím","Xuất xứ":"Thế Giới Hoàn Mỹ","Giải thích":"Mảnh vỡ kỳ thạch; tại Đấu La ném ra mang kỳ hiệu phá giáp chấn hồn lại thông hiểu trận văn suy diễn, có thể kiêm dùng làm ám khí và đá phụ trợ khắc trận.","Điểm rơi":"Hành trang","Khoảng cường độ":[2,3,4],"Giới hạn":"Mảnh vỡ không phải Thập Hung sống, uy lực công phạt bị giới hạn trần theo cấp bậc tương đương của người giữ"},{"Tên gọi":"Độn Thiên Thoa","Phẩm cấp":"Tím","Xuất xứ":"Thôn Phệ Tinh Không","Giải thích":"Phi thoa tổ hợp bằng niệm lực; tại Đấu La dùng làm Hồn đạo khí tinh thần cao giai, dựa vào Tinh thần lực điều khiển kiêm luôn phi hành, đâm xuyên và hộ thuẫn.","Điểm rơi":"Hành trang","Khoảng cường độ":[2,3,4],"Giới hạn":"Cần Tinh thần lực cảnh giới Linh Thông trở lên để điều khiển, uy lực bị giới hạn trần theo bậc hiện tại"},{"Tên gọi":"Thiên Lân Cổ Kích","Phẩm cấp":"Tím","Xuất xứ":"Vũ Động Càn Khôn","Giải thích":"Cổ kích nặng nề từ cổ mộ mang theo kích thế thiên lân; tại Đấu La là trọng binh khí cường công cao giai, vung đánh mang sát khí vảy rồng và mũi nhọn phá giáp.","Điểm rơi":"Hành trang","Khoảng cường độ":[2,3,4],"Giới hạn":"Uy lực bị giới hạn trần theo Hồn lực và thể phách người cầm, không vượt đại tầng bậc"},{"Tên gọi":"Pháp Quán Tưởng Ma Bàn Tinh Thần","Phẩm cấp":"Tím","Xuất xứ":"Vũ Động Càn Khôn","Giải thích":"Pháp môn ngưng cối xay trong thức hải rèn giũa niệm lực; tại Đấu La làm tinh thuần điểm số biển tinh thần và tăng rõ rệt khả năng kháng mê hoặc tinh thần.","Điểm rơi":"Tinh thần lực","Khoảng cường độ":[2,3,4,5],"Giới hạn":"Mỗi ngày tĩnh tu giới hạn một nén nhang, kỵ vắt kiệt quá độ làm tổn thương thức hải"},{"Tên gọi":"Thương Tâm Hoa","Phẩm cấp":"Tím","Xuất xứ":"Tru Tiên","Giải thích":"Bí bảo hoa ngọc trắng muốt; tại Đấu La tung cánh hoa đầy trời làm mê loạn tâm thần kiêm ẩn kịch độc, dùng làm Hồn đạo khí hệ khống chế và độc cao giai.","Điểm rơi":"Hành trang","Khoảng cường độ":[2,3,4],"Giới hạn":"Uy năng bị giới hạn trần theo cấp bậc tương đương của nhân vật chính, không phá được miễn dịch tinh thần cực cao"},{"Tên gọi":"Kiếm Quyết Lưỡng Tụ Thanh Xà","Phẩm cấp":"Tím","Xuất xứ":"Tuyết Trung Hãn Đao Hành","Giải thích":"Chiêu kiếm trứ danh của Kiếm Thần; tại Đấu La hóa thành tự sáng tuyệt kỹ kiếm khí sắc bén, hai tay áo ánh xanh cuộn trào, cực giỏi tập kích cự ly trung cận.","Điểm rơi":"Công pháp","Khoảng cường độ":[2,3,4],"Giới hạn":"Khí Võ Hồn hoặc người tu kiếm đạo càng hợp, tiêu hao Hồn lực tính theo Hồn kỹ đồng giai"},{"Tên gọi":"Chú Phù Dương Viêm","Phẩm cấp":"Tím","Xuất xứ":"Quỷ Bí Chi Chủ","Giải thích":"Ba tấm chú phù Liệt Dương đúc từ hoàng kim; tại Đấu La thôi động bùng phát quang diễm thần thánh rực lửa, chuyên khắc Tà Võ Hồn hắc ám và vong linh.","Điểm rơi":"Hành trang","Khoảng cường độ":[2,3,4],"Giới hạn":"Gồm ba tấm vật phẩm tiêu hao, uy lực tối đa ngang sát chiêu cường công cùng bậc"},{"Tên gọi":"Hàn Môn Dưỡng Niệm Quyết","Phẩm cấp":"Tím","Xuất xứ":"Nhất Niệm Vĩnh Hằng","Giải thích":"Bí pháp lấy hàn ngưng niệm; tại Đấu La tăng mạnh điểm số Tinh thần lực và cường hóa khống trường băng hàn, người tu hệ Băng làm một công đôi việc.","Điểm rơi":"Tinh thần lực","Khoảng cường độ":[2,3,4],"Giới hạn":"Người tu hệ Hỏa khi tu tập phải tiến hành chậm rãi tránh băng hỏa xung kích"},{"Tên gọi":"Mảnh Địa Thư (gương đơn)","Phẩm cấp":"Tím","Xuất xứ":"Đại Phụng Đả Canh Nhân","Giải thích":"Gương ngọc nhỏ; tại Đấu La dùng làm Hồn đạo khí trữ vật tiện dụng năm mươi mét khối, lại có thể khắc ghi thư tín gửi một chiều truyền tin cho thân hữu.","Điểm rơi":"Hành trang","Khoảng cường độ":[1,2,3,4,5],"Giới hạn":"Chỉ gồm trữ vật và nhắn tin cự ly ngắn, không kèm sẵn chức năng nhóm chat xuyên thời không"},{"Tên gọi":"Bạo Vũ Lê Hoa Châm","Phẩm cấp":"Đỏ","Xuất xứ":"Đấu La","Giải thích":"Đứng thứ hai trong ám khí cơ quan Đường Môn, bên trong lắp hai mươi bảy cây kim Thâm Hải Trầm Ngân, bất ngờ phóng ra uy thế đủ trọng thương Hồn Thánh thậm chí Phong Hào.","Điểm rơi":"Hành trang","Khoảng cường độ":[2,3,4],"Giới hạn":"Một hộp cơ quan chứa hai mươi bảy kim, bắn hết phải tìm Thần Tượng chế lại kim bạc"},{"Tên gọi":"Kê Quan Phượng Hoàng Quỳ","Phẩm cấp":"Đỏ","Xuất xứ":"Đấu La","Giải thích":"Tiên phẩm thuần dương ở Băng Hỏa Lưỡng Nghi Nhãn, giúp Võ Hồn hệ Hỏa hoặc loài chim loại bỏ tạp chất tà hỏa, tinh thuần bản nguyên và thăng cấp phẩm chất Võ Hồn.","Điểm rơi":"Võ Hồn","Khoảng cường độ":[1,2,3,4],"Giới hạn":"Nếu đã đủ Tam sinh thì chỉ đi theo hướng tiến hóa chứ không thêm Võ Hồn thứ tư, tối đa đạt Thần cấp"},{"Tên gọi":"Thủy Tiên Ngọc Cơ Cốt","Phẩm cấp":"Đỏ","Xuất xứ":"Đấu La","Giải thích":"Tiên phẩm ở Băng Hỏa Lưỡng Nghi Nhãn, nhuận gân bổ xương, khí tức thông suốt, sau khi ăn Hồn lực trực tiếp tăng tiến và cải thiện rõ rệt tốc độ tu luyện cùng thể phách về sau.","Điểm rơi":"Cấp bậc Hồn lực","Khoảng cường độ":[1,2,3,4],"Giới hạn":"Nếu kẹt bình cảnh thì tích trữ Tiến độ tu vi (%) chờ hấp thu Hồn hoàn rồi giải phóng, tuyệt đối không phá trần của phần hiện tại"},{"Tên gọi":"U Hương Khỉ La Tiên Phẩm","Phẩm cấp":"Đỏ","Xuất xứ":"Đấu La","Giải thích":"Dược vương trong hàng tiên phẩm, mang theo bên mình khắc được bách độc thế gian và trung hòa sương độc, hộ tâm thần khỏi độc chướng xâm thực, chí bảo kháng độc trong quần chiến.","Điểm rơi":"Hành trang","Khoảng cường độ":[1,2,3,4],"Giới hạn":"Chỉ khắc kỳ độc chướng khí, không chống được áp chế Hồn lực và Thần lực thuần túy"},{"Tên gọi":"Lam Ngân Lĩnh Vực (Hạt Giống Thảo Mộc)","Phẩm cấp":"Đỏ","Xuất xứ":"Đấu La","Giải thích":"Hình thái sơ khai của Lĩnh vực thiên phú thân hòa thực vật, nơi thảo mộc sum suê thì cảm nhận và hồi lưu Hồn lực tăng vọt, có thể tiến hóa dần theo thực lực.","Điểm rơi":"Lĩnh vực","Khoảng cường độ":[2,3,4],"Giới hạn":"Thuộc Lĩnh vực phổ thông, chịu ảnh hưởng của môi trường và không thể áp chế Lĩnh vực thần cấp"},{"Tên gọi":"Hồn Cốt Chân Trái Truy Phong Cấp Tốc Tiền Hành","Phẩm cấp":"Đỏ","Xuất xứ":"Đấu La","Giải thích":"Hồn cốt chân trái hệ Phong vạn năm, ban cho kỹ năng đạp không cực tốc và bùng nổ tàn ảnh, nâng cao mạnh mẽ khả năng truy đuổi chạy trốn của Mẫn Công và né tránh vượt cấp.","Điểm rơi":"Hồn cốt","Khoảng cường độ":[2,3,4],"Giới hạn":"Nếu vị trí chân trái đã có thì quy đổi thành tăng năm nghìn năm niên hạn cho cốt cũ hoặc cất vào Hành trang"},{"Tên gọi":"Hồn Cốt Đầu Trí Tuệ Ngưng Tụ Tinh Thần","Phẩm cấp":"Đỏ","Xuất xứ":"Đấu La","Giải thích":"Hồn cốt đầu năm vạn năm hiếm có, tăng mạnh điểm số Tinh thần lực và kèm theo kỹ năng Hồn cốt tia sáng tinh thần khống chế mạnh, mở màn quần chiến cực mạnh.","Điểm rơi":"Hồn cốt","Khoảng cường độ":[2,3,4,5],"Giới hạn":"Nếu vị trí đầu đã có thì quy đổi thành tăng mạnh điểm số Tinh thần lực hoặc cất vào Hành trang"},{"Tên gọi":"Hồng Trần Tí Hựu (Hồn đạo khí hộ thân)","Phẩm cấp":"Đỏ","Xuất xứ":"Đấu La","Giải thích":"Thiết bị kích hoạt hộ thân đỉnh cao của Minh Đức Đường, gặp sát chiêu trí mạng tự động mở ra hộ tráo cao giai đỡ giùm một kiếp, đổi lấy cơ hội thoát hiểm.","Điểm rơi":"Trạng thái hiệu lực","Khoảng cường độ":[3,4,5],"Giới hạn":"Sau khi kích hoạt phải hồi chiêu bảy ngày, không thể cứng rắn chống đỡ thần uy vượt đại tầng bậc"},{"Tên gọi":"Bản Đồ Cốt Lõi Cơ Giáp Cấp Hắc","Phẩm cấp":"Đỏ","Xuất xứ":"Đấu La","Giải thích":"Toàn đồ thiết kế và chế tạo Siêu cấp Cơ giáp, tăng mạnh trình độ thiết kế chế tạo; ở Đấu 1/2 quy đổi thành bản đồ chiến xa Hồn đạo cỡ lớn cao giai.","Điểm rơi":"Nghề phụ trợ","Khoảng cường độ":[3,4,5],"Giới hạn":"Điều khiển Cơ giáp cấp Hắc cần Hồn Đế và Tinh thần lực Linh Hải Cảnh trở lên"},{"Tên gọi":"Hoàng Kim Long Thể (Huyết Mạch Sơ Giai)","Phẩm cấp":"Đỏ","Xuất xứ":"Đấu La","Giải thích":"Thôi động khí huyết hóa vảy vàng hộ thể tăng lực, cường công chống đòn ngắn hạn sánh ngang cự thú đồng giai, Hồn thú nhận được cũng tráng đại uy áp huyết mạch.","Điểm rơi":"Năng lực thiên phú","Khoảng cường độ":[2,3,4],"Giới hạn":"Tiêu hao khí huyết chứ không hao Hồn lực, uy năng bị giới hạn trần theo cấp bậc tương đương"},{"Tên gọi":"Tủy Tôi Luyện Hồn Hoàn Mười Vạn Năm","Phẩm cấp":"Đỏ","Xuất xứ":"Đấu La","Giải thích":"Tủy bản nguyên Hồn thú mười vạn năm tinh thuần, giúp tăng niên hạn cho một Hồn hoàn cao giai thêm một vạn năm nghìn năm, có thể giúp bước vào hoàn đỏ mười vạn năm.","Điểm rơi":"Hồn hoàn","Khoảng cường độ":[3,4,5],"Giới hạn":"Không tăng thêm số hoàn, tổng niên hạn không vượt quá sức chịu đựng nhục thân hiện tại của nhân vật chính"},{"Tên gọi":"Hộp Thiên Dưỡng Tinh Thạch","Phẩm cấp":"Đỏ","Xuất xứ":"Đấu La","Giải thích":"Tinh thạch thiên dưỡng hiếm có ẩn chứa sinh cơ dồi dào, quy đổi theo phần hiện tại thành khoản tiền tệ thời đại khổng lồ (Kim Hồn Tệ ở Đấu 1–2 hoặc Liên Bang Tệ / Tinh La Tệ / Đấu Linh Tệ ở Đấu 3); ở Thần Giới quy đổi thành Thần Tinh độ thuần cao đưa vào Hành trang.","Điểm rơi":"Ví tiền","Khoảng cường độ":[3,4,5],"Giới hạn":"Tuân thủ nghiêm ngặt tiền tệ của phần hiện tại; ở Thần Giới không đưa vào Ví tiền"},{"Tên gọi":"Dẫn Thí Luyện Hải Thần Chi Quang","Phẩm cấp":"Đỏ","Xuất xứ":"Đấu La","Giải thích":"Mượn uy áp bậc thang Hải Thần Chi Quang tôi thể ngộ đạo mười ngày, đắp chắc mạnh mẽ căn cơ Hồn lực và tăng kháng áp tinh thần, khai mở tiềm năng vững vàng.","Điểm rơi":"Khác","Khoảng cường độ":[3,4,5],"Giới hạn":"Chỉ mượn uy áp bậc thang để mài giũa, tuyệt đối không trực tiếp ban Thần khảo hay Thần vị"},{"Tên gọi":"Tinh Thạch Ngộ Đạo Phá Cảnh Thâm Lam","Phẩm cấp":"Đỏ","Xuất xứ":"Đấu La","Giải thích":"Một mục không kẹt bình cảnh bất kỳ trên bảng Thâm Lam trực tiếp tiến lên một tầng; nếu không có bảng thì quy đổi thành một môn công pháp cốt lõi hoặc Hồn kỹ tự sáng nhảy vọt lên Tinh thông.","Điểm rơi":"Bảng","Khoảng cường độ":[1,2,3,4,5],"Giới hạn":"Tuân thủ nghiêm ngặt bình cảnh Hồn hoàn, không thể vượt hoàn ép tăng cấp bậc Hồn lực"},{"Tên gọi":"Phù Áp Chế Vận Rủi","Phẩm cấp":"Đỏ","Xuất xứ":"Đấu La","Giải thích":"Khiến một từ khóa vận rủi đang có hiệu lực của nhân vật chính chuyển sang trạng thái bị áp chế để dịu bớt phản phệ; nếu không có vận rủi thì tặng một từ khóa tích cực bậc Đỏ.","Điểm rơi":"Khí vận","Khoảng cường độ":[1,2,3,4,5],"Giới hạn":"Không thể xóa thẳng tử kiếp tuyệt mệnh, đồng thời không vượt quá giới hạn tối đa 9 từ khóa và 2 Thải"},{"Tên gọi":"Bồ Đề Hóa Thể Tiên","Phẩm cấp":"Đỏ","Xuất xứ":"Đấu Phá Thương Khung","Giải thích":"Linh dịch lục phẩm hiếm có trên đời; tại Đấu La có thể tẩy trừ kỳ độc bá đạo, gột rửa thân thể và giúp xung kích tiểu cảnh giới cao giai, căn cơ không chút tì vết.","Điểm rơi":"Hành trang","Khoảng cường độ":[3,4,5],"Giới hạn":"Nếu kẹt bình cảnh thì tích trữ Tiến độ tu vi (%) trước chờ hấp thu Hồn hoàn, tuyệt đối không vượt đại tầng bậc"},{"Tên gọi":"Phong Lôi Sí","Phẩm cấp":"Đỏ","Xuất xứ":"Phàm Nhân Tu Tiên Truyện","Giải thích":"Bí bảo độn tốc phong lôi; tại Đấu La tương đương Hồn đạo khí phi hành phong lôi cao giai, truy địch cực tốc và độn thoát nơi tuyệt cảnh vô song.","Điểm rơi":"Hành trang","Khoảng cường độ":[3,4,5],"Giới hạn":"Tốc độ độn hành bị giới hạn trần theo cấp bậc tương đương của nhân vật chính, không phá không vượt đại tầng bậc"},{"Tên gọi":"Bồ Đề Tử","Phẩm cấp":"Đỏ","Xuất xứ":"Già Thiên","Giải thích":"Phật bảo ngộ đạo nơi cổ tự; tại Đấu La mang sát người bế quan có thể tăng mạnh điểm số Tinh thần lực, và đẩy nhanh cực đại tốc độ lĩnh ngộ Lĩnh vực cùng kỹ năng tự sáng.","Điểm rơi":"Tinh thần lực","Khoảng cường độ":[3,4,5],"Giới hạn":"Giúp ngộ đạo chứ không cộng thẳng cấp bậc Hồn lực, chịu ràng buộc bởi giới hạn tinh thần của phần hiện tại"},{"Tên gọi":"Huyết Lạc Tinh (một viên)","Phẩm cấp":"Đỏ","Xuất xứ":"Thôn Phệ Tinh Không","Giải thích":"Kỳ tinh của thế giới Huyết Lạc; tại Đấu La nén đau đớn luyện hóa có thể cường hóa mạnh mẽ gien nhục thân và độ thân hòa không gian, nội tình chiến lực tăng vọt.","Điểm rơi":"Năng lực thiên phú","Khoảng cường độ":[3,4,5],"Giới hạn":"Dung hợp cực đau đớn và cả đời tối đa dung hợp ba viên, tuân thủ nghiêm ngặt mức trần của phần hiện tại"},{"Tên gọi":"Đại Hoang Tù Thiên Chỉ (quyển Tứ Chỉ)","Phẩm cấp":"Đỏ","Xuất xứ":"Vũ Động Càn Khôn","Giải thích":"Võ học tạo hóa của Đại Hoang Cổ Tông; tại Đấu La hóa thành tuyệt kỹ tự sáng bốn tầng tiến dần, uy thế chỉ ấn trấn áp có thể phá phòng ngự đồng giai.","Điểm rơi":"Công pháp","Khoảng cường độ":[3,4,5],"Giới hạn":"Tầng cao tiêu hao cực lớn Hồn lực, uy năng bị giới hạn trần theo cấp bậc tương đương"},{"Tên gọi":"Cảm Ngộ Linh Thức Cực Cảnh","Phẩm cấp":"Đỏ","Xuất xứ":"Tiên Nghịch","Giải thích":"Một tia duệ ý hủy diệt cực cảnh; tại Đấu La khiến công kích tinh thần và độ xuyên thấu công phạt trong ba trận thực chiến tăng vọt, đồng giai cực khó chống đỡ.","Điểm rơi":"Trạng thái hiệu lực","Khoảng cường độ":[1,2,3,4],"Giới hạn":"Giới hạn ba trận kịch chiến, quá cứng dễ gãy và không thể vượt cấp chém giết Thần chỉ"},{"Tên gọi":"Thiên Gia Thần Kiếm","Phẩm cấp":"Đỏ","Xuất xứ":"Tru Tiên","Giải thích":"Linh kiếm chính đạo cửu thiên; tại Đấu La tương đương khí binh cao giai hệ Quang Lôi thần thánh, kiếm khí hạo nhiên chuyên khắc Tà Võ Hồn và âm sát.","Điểm rơi":"Hành trang","Khoảng cường độ":[3,4,5],"Giới hạn":"Người tu Tà Võ Hồn khó lòng điều khiển, uy năng bị giới hạn trần theo phân khúc của người cầm"},{"Tên gọi":"Đại Hoàng Đình (quán đỉnh ba tầng)","Phẩm cấp":"Đỏ","Xuất xứ":"Tuyết Trung Hãn Đao Hành","Giải thích":"Nội lực đạo môn hạo nhiên của Võ Đương; tại Đấu La hóa thành Hồn lực tinh thuần giúp thăng tiểu cảnh giới và mở rộng kinh mạch, dư âm miên trường hộ thân.","Điểm rơi":"Cấp bậc Hồn lực","Khoảng cường độ":[2,3,4],"Giới hạn":"Nếu kẹt bình cảnh bội số mười thì tích trữ Tiến độ tu vi (%) chờ hấp thu Hồn hoàn rồi giải phóng, tuyệt đối không vượt đại tầng bậc"},{"Tên gọi":"Vương Miện Trăng Đỏ Thẫm","Phẩm cấp":"Đỏ","Xuất xứ":"Quỷ Bí Chi Chủ","Giải thích":"Kỳ sức đỏ thẫm; tại Đấu La khi kích hoạt có thể triển khai Lĩnh vực Trăng Tròn Đỏ Thẫm, tăng phúc mạnh mẽ độn tốc, tự hồi phục và ổn định thức hải chống điên loạn.","Điểm rơi":"Lĩnh vực","Khoảng cường độ":[3,4,5],"Giới hạn":"Thuộc Lĩnh vực cao giai phổ thông, không thể áp chế Lĩnh vực thần cấp"},{"Tên gọi":"Ô Vĩnh Dạ","Phẩm cấp":"Đỏ","Xuất xứ":"Nhất Niệm Vĩnh Hằng","Giải thích":"Linh tán ánh đen hộ thể; tại Đấu La bung ra tạo thành kết giới phòng hộ phạm vi lớn và hấp thu xung kích năng lượng, phòng ngự quần chiến cực tốt.","Điểm rơi":"Hành trang","Khoảng cường độ":[3,4,5],"Giới hạn":"Cường độ phòng ngự bị giới hạn trần theo Hồn lực người cầm, không đỡ được thần kích vượt đại tầng bậc"},{"Tên gọi":"Thiên Địa Nhất Đao Trảm (thiên Đao Ý)","Phẩm cấp":"Đỏ","Xuất xứ":"Đại Phụng Đả Canh Nhân","Giải thích":"Đao pháp võ phu ẩn chứa đạo vận tiến không lùi; tại Đấu La hóa thành tuyệt kỹ tự sáng bùng nổ cao, tụ thế một đao cực giỏi phá phòng chém trận.","Điểm rơi":"Công pháp","Khoảng cường độ":[3,4,5],"Giới hạn":"Sau khi vung ra khí huyết và Hồn lực tiêu hao đột ngột, uy lực bị giới hạn trần theo cấp bậc tương đương"},{"Tên gọi":"Vọng Xuyên Thu Thủy Lộ","Phẩm cấp":"Kim","Xuất xứ":"Đấu La","Giải thích":"Tiên phẩm ở Băng Hỏa Lưỡng Nghi Nhãn, trợ tu đồng thuật và tăng vọt điểm số Tinh thần lực, nhìn thấu ẩn thân cùng sơ hở ảo ảnh, chí bảo hệ tinh thần.","Điểm rơi":"Tinh thần lực","Khoảng cường độ":[1,2,3,4],"Giới hạn":"Phải tĩnh tâm minh tưởng ba ngày để luyện hóa, không vượt giới hạn Tinh thần lực tối đa của phần hiện tại"},{"Tên gọi":"Kỳ Nhung Thông Thiên Cúc","Phẩm cấp":"Kim","Xuất xứ":"Đấu La","Giải thích":"Tiên phẩm trung tính ở Băng Hỏa Lưỡng Nghi Nhãn, ăn vào khí vận tứ chi huyết thông bát mạch, luyện thành thể phách kim cương bất hoại, sức chịu đựng Hồn hoàn tăng mạnh.","Điểm rơi":"Năng lực thiên phú","Khoảng cường độ":[1,2,3,4],"Giới hạn":"Không phá bình cảnh Hồn hoàn, mức tăng thể phách bị giới hạn trần hợp lý theo phân khúc hiện tại"},{"Tên gọi":"Khỉ La Uất Kim Hương","Phẩm cấp":"Kim","Xuất xứ":"Đấu La","Giải thích":"Tiên phẩm hoa quý ở Băng Hỏa Lưỡng Nghi Nhãn, dẫn linh khí thiên địa giúp Khí Võ Hồn hoặc Thực Vật Võ Hồn tiến hóa lương tính thăng phẩm, phá vỡ hạn chế tiên thiên.","Điểm rơi":"Võ Hồn","Khoảng cường độ":[1,2,3,4],"Giới hạn":"Nếu đã đủ Tam sinh thì chỉ đi theo hướng tiến hóa không thêm Võ Hồn thứ tư, tối đa đạt Thần cấp"},{"Tên gọi":"Bí Tuyền Băng Hỏa Luyện Kim Thân","Phẩm cấp":"Kim","Xuất xứ":"Đấu La","Giải thích":"Mượn Liệt Hỏa Hạnh Kiều Sơ và Bát Giác Huyền Băng Thảo điều hòa tuyền lực tôi thể, đạt được song kháng băng hỏa cùng nội tình nhục thân cường hoành.","Điểm rơi":"Trạng thái hiệu lực","Khoảng cường độ":[1,2,3,4],"Giới hạn":"Phải nghiến răng cùng lúc chống chịu dược lực băng hỏa, tuân thủ nghiêm ngặt giới hạn trần phân khúc hiện tại"},{"Tên gọi":"Bát Chu Mâu (Ngoại Phụ Cốt dạng ấu thái)","Phẩm cấp":"Kim","Xuất xứ":"Đấu La","Giải thích":"Ngoại phụ Hồn cốt cực kỳ hiếm có có thể trưởng thành, mang mũi nhọn kịch độc và tiềm chất thôn phệ, tiến hóa dần theo cấp bậc Hồn lực của nhân vật chính.","Điểm rơi":"Hồn cốt","Khoảng cường độ":[1,2,3,4],"Giới hạn":"Nếu vị trí Ngoại phụ đã có thì quy đổi thành tôi luyện Ngoại phụ cốt cũ hoặc cất vào Hành trang"},{"Tên gọi":"Phật Nộ Đường Liên (một đóa)","Phẩm cấp":"Kim","Xuất xứ":"Đấu La","Giải thích":"Đỉnh cao ám khí cơ quan Đường Môn, một đóa bùng nổ uy năng đủ trọng thương thậm chí tiêu diệt Phong Hào Đấu La, sức răn đe chiến lược cực mạnh.","Điểm rơi":"Hành trang","Khoảng cường độ":[3,4,5],"Giới hạn":"Tiêu hao một lần, không thể xuyên thủng đại tầng bậc của Thần chỉ mang Thần vị"},{"Tên gọi":"Đại Tu Di Chùy Bí Truyền","Phẩm cấp":"Kim","Xuất xứ":"Đấu La","Giải thích":"Bí pháp chí cao của Hạo Thiên Tông, nổ tung Hồn hoàn hóa thành bùng nổ thuần lực, đổi lấy uy năng vượt cấp cực lớn trong thời gian ngắn để phá địch nơi tuyệt cảnh.","Điểm rơi":"Công pháp","Khoảng cường độ":[3,4,5],"Giới hạn":"Nổ hoàn xong lập tức rơi vào trạng thái cạn kiệt Hồn lực và trọng hư, không vượt đại tầng bậc"},{"Tên gọi":"Sát Thần Lĩnh Vực (Tàn Ấn)","Phẩm cấp":"Kim","Xuất xứ":"Đấu La","Giải thích":"Ngưng tụ sát khí chí liệt của Sát Lục Chi Đô, triển khai giúp suy yếu thuộc tính đối thủ và tăng phúc sát thế bản thân, có thể tiến hóa qua những trận huyết chiến thực tế.","Điểm rơi":"Lĩnh vực","Khoảng cường độ":[3,4,5],"Giới hạn":"Thuộc Lĩnh vực thiên phú phổ thông, không thể áp chế Lĩnh vực thần cấp"},{"Tên gọi":"Hồn Cốt Chân Phải Lam Ngân Hoàng","Phẩm cấp":"Kim","Xuất xứ":"Đấu La","Giải thích":"Hồn cốt chân phải hệ Sinh Mệnh mười vạn năm, kèm song kỹ năng Lăng Không Phi Hành và Xuân Phong Xuy Hựu Sinh tự hồi phục đứt chi siêu mạnh, tiếp sức đứng đầu đồng giai.","Điểm rơi":"Hồn cốt","Khoảng cường độ":[3,4,5],"Giới hạn":"Nếu vị trí chân phải đã có thì quy đổi thành tăng mạnh niên hạn cho cốt cũ hoặc cất vào Hành trang"},{"Tên gọi":"Hồn Cốt Tay Trái Thái Thản Cự Viên","Phẩm cấp":"Kim","Xuất xứ":"Đấu La","Giải thích":"Hồn cốt tay trái hệ Sức Mạnh mười vạn năm, kèm song tuyệt kỹ Thái Thản Thương Khung Phá và Trọng Lực Nê Chiểu, khống trường lẫn cường công đều có bùng nổ kinh hoàng.","Điểm rơi":"Hồn cốt","Khoảng cường độ":[4,5],"Giới hạn":"Nếu vị trí tay trái đã có thì quy đổi thành tăng ba vạn năm niên hạn cho cốt cũ hoặc cất vào Hành trang"},{"Tên gọi":"Hồn Cốt Bàn Tay Phải Ám Kim Khủng Trảo Hùng","Phẩm cấp":"Kim","Xuất xứ":"Đấu La","Giải thích":"Hồn cốt tay phải cường công hiếm có trên đời, kèm tuyệt kỹ xé rách Ám Kim Khủng Trảo, sắc bén vô song có thể phá giáp cứng và có tiềm năng trưởng thành.","Điểm rơi":"Hồn cốt","Khoảng cường độ":[2,3,4,5],"Giới hạn":"Nếu vị trí tay phải đã có thì quy đổi thành nâng niên hạn cho cốt cũ hoặc cất vào Hành trang"},{"Tên gọi":"Sinh Linh Thủ Vọng Chi Nhận (Dao Khắc)","Phẩm cấp":"Kim","Xuất xứ":"Đấu La","Giải thích":"Thần đao lừng danh trên bảng khắc đao, hóa thành từ Phệ Linh Khắc Đao dung hợp Sinh Linh Chi Kim, tăng mạnh tỷ lệ thành công khắc lõi Hồn đạo và pháp trận Đấu khải lại mang theo sinh cơ.","Điểm rơi":"Nghề phụ trợ","Khoảng cường độ":[2,3,4,5],"Giới hạn":"Không có phản phệ phệ linh, giai vị thành khí vẫn bị giới hạn trần theo phân khúc hiện tại của nhân vật chính"},{"Tên gọi":"Cực Trí Huyền Băng Tủy","Phẩm cấp":"Kim","Xuất xứ":"Đấu La","Giải thích":"Hàn tủy hóa thành từ Băng Cực Thần Tinh Cực Bắc, có thể khiến Võ Hồn hệ Băng sinh ra thuộc tính Cực Trí Chi Băng, có sự áp chế mạnh mẽ đối với băng hỏa thông thường.","Điểm rơi":"Võ Hồn","Khoảng cường độ":[2,3,4,5],"Giới hạn":"Nếu đã đủ Tam sinh thì chỉ đi theo hướng tiến hóa không thêm Võ Hồn thứ tư, không phải hệ Băng thì chuyển vào Hành trang"},{"Tên gọi":"Càn Khôn Tạo Hóa Đan","Phẩm cấp":"Kim","Xuất xứ":"Đấu La","Giải thích":"Tiên đan vô thượng luyện từ dược linh băng hỏa, giúp Phong Hào Đấu La tăng mạnh Hồn lực và đắp chắc nội tình cực hạn, tẩy trừ ám tật cao giai.","Điểm rơi":"Cấp bậc Hồn lực","Khoảng cường độ":[4,5],"Giới hạn":"Ở Đấu 1 đến Đấu 3 phàm gian chạm trần phàm nhân cấp 99, tuyệt đối không trực tiếp thành thần"},{"Tên gọi":"Sổ Tay Thần Tượng Thiên Rèn Và Búa Trầm Ngân","Phẩm cấp":"Kim","Xuất xứ":"Đấu La","Giải thích":"Bí điển rèn đúc và bảo chùy ẩn chứa áo nghĩa dẫn lôi ban mệnh, tăng mạnh trình độ rèn đúc, giúp từ Tông Tượng từng bước xung kích cảnh giới Thần Tượng.","Điểm rơi":"Nghề phụ trợ","Khoảng cường độ":[3,4,5],"Giới hạn":"Thành tựu Thần Tượng Thiên Rèn vẫn cần Hồn lực và Tinh thần lực bản thân đạt chuẩn"},{"Tên gọi":"Thẻ Thăng Bậc Vận Tốt","Phẩm cấp":"Kim","Xuất xứ":"Đấu La","Giải thích":"Giúp một từ khóa Khí vận tích cực bậc Đỏ trở xuống của nhân vật chính trực tiếp thăng cấp một bậc; nếu không có từ khóa nào để nâng thì đổi thành tặng cơ duyên bậc Kim.","Điểm rơi":"Khí vận","Khoảng cường độ":[1,2,3,4,5],"Giới hạn":"Tuân thủ nghiêm ngặt giới hạn tối đa 9 từ khóa và 2 Thải, không thay đổi từ khóa vận rủi"},{"Tên gọi":"Tinh Thạch Ngộ Đạo Vạn Pháp Thông Minh","Phẩm cấp":"Kim","Xuất xứ":"Đấu La","Giải thích":"Chọn tùy ý hai mục kỹ nghệ hoặc Hồn kỹ không kẹt bình cảnh trên bảng Thâm Lam thăng thẳng một tầng; nếu không có bảng thì quy đổi thành nhảy vọt độ thuần thục cho hai môn công pháp.","Điểm rơi":"Bảng","Khoảng cường độ":[1,2,3,4,5],"Giới hạn":"Tuân thủ nghiêm ngặt bình cảnh Hồn hoàn, không thể vượt hoàn ép cộng cấp bậc Hồn lực"},{"Tên gọi":"Côn Bằng Bảo Thuật (tàn văn)","Phẩm cấp":"Kim","Xuất xứ":"Thế Giới Hoàn Mỹ","Giải thích":"Tàn thiên bảo thuật cực tốc âm dương của Thập Hung; tại Đấu La hóa thành bí năng bùng nổ song cực cương nhu và độn tốc, thân thú hóa thành kỹ năng bản mệnh.","Điểm rơi":"Năng lực thiên phú","Khoảng cường độ":[3,4,5],"Giới hạn":"Uy năng bị giới hạn trần theo cấp bậc tương đương của nhân vật chính, nghiêm cấm vượt đại tầng bậc"},{"Tên gọi":"Liễu Thần Pháp (chồi non)","Phẩm cấp":"Kim","Xuất xứ":"Thế Giới Hoàn Mỹ","Giải thích":"Tàn vận Liễu Thần Pháp ẩn chứa sinh cơ khô vinh; tại Đấu La hóa thành hình thái sơ khai của Lĩnh vực trị liệu kiêm trói buộc địch, trưởng thành theo cảnh giới nhân vật chính.","Điểm rơi":"Lĩnh vực","Khoảng cường độ":[2,3,4,5],"Giới hạn":"Thuộc Lĩnh vực phổ thông dạng trưởng thành, không thể áp chế Lĩnh vực thần cấp"},{"Tên gọi":"Ma Vân Đằng (cây non)","Phẩm cấp":"Kim","Xuất xứ":"Thôn Phệ Tinh Không","Giải thích":"Dây leo non sinh mệnh thực vật vũ trụ; tại Đấu La nhỏ máu nhận chủ làm linh thực cộng sinh hộ thể, được bồi dưỡng bằng linh tài sẽ trưởng thành dần.","Điểm rơi":"Hành trang","Khoảng cường độ":[1,2,3,4,5],"Giới hạn":"Cả đời nhận một chủ duy nhất, chiến lực vĩnh viễn không vượt quá phân khúc hiện tại của nhân vật chính"},{"Tên gọi":"Cổ Thần Quyết (thiên Luyện Thể Nhất Tinh)","Phẩm cấp":"Kim","Xuất xứ":"Tiên Nghịch","Giải thích":"Công pháp luyện thể chính thống của Cổ Thần; tại Đấu La giữa trán ngưng tụ ngôi sao tôi luyện khí huyết nhục thân và khả năng tự hồi phục, tăng mạnh sức chịu đựng vượt hoàn.","Điểm rơi":"Công pháp","Khoảng cường độ":[2,3,4,5],"Giới hạn":"Chỉ gồm thiên tinh điểm sơ kỳ, tu tập cần lượng khổng lồ linh tài khí huyết cung dưỡng"},{"Tên gọi":"Xạ Thần Xa (trạng thái Phong Linh)","Phẩm cấp":"Kim","Xuất xứ":"Tiên Nghịch","Giải thích":"Cổ chiến xa phong ấn thú hồn Lôi Thú; tại Đấu La có thể bắn ra lôi kích tương đương đạn pháo Hồn đạo định trang cấp chín, lay động Phong Hào Đấu La.","Điểm rơi":"Hành trang","Khoảng cường độ":[4,5],"Giới hạn":"Mỗi lần bắn phải nạp năng lượng ba mươi ngày, không xuyên thủng đại tầng bậc Thần Vương"},{"Tên gọi":"Huyền Hỏa Giám","Phẩm cấp":"Kim","Xuất xứ":"Tru Tiên","Giải thích":"Cổ kính vạn hỏa chi tổ của Phần Hương Cốc; tại Đấu La tăng phúc mạnh mẽ Hồn kỹ hệ Hỏa và chống ngự cực hàn, có thể dẫn Hỏa Long thuần dương phá trận.","Điểm rơi":"Hành trang","Khoảng cường độ":[3,4,5],"Giới hạn":"Uy lực bị giới hạn trần theo cấp bậc tương đương của nhân vật chính, tuyệt đối không ban Thần vị"},{"Tên gọi":"Kiếm Ý Nhất Kiếm Khai Thiên Môn","Phẩm cấp":"Kim","Xuất xứ":"Tuyết Trung Hãn Đao Hành","Giải thích":"Phong tồn một tia kiếm ý tuyệt đỉnh của Lục Địa Thần Tiên; tại Đấu La lúc nguy cấp có thể mượn thế chém ra một kiếm kinh thiên, phá trận xoay chuyển chiến cục.","Điểm rơi":"Trạng thái hiệu lực","Khoảng cường độ":[4,5],"Giới hạn":"Sát chiêu dùng một lần, uy lực tối đa ngang đại tầng bậc hiện tại, không chém Thần Vương"},{"Tên gọi":"Thái Bình Đao (trạng thái phong ấn)","Phẩm cấp":"Kim","Xuất xứ":"Đại Phụng Đả Canh Nhân","Giải thích":"Thần binh phá pháp do Giám Chính tặng; tại Đấu La mũi nhọn có thể chém nát Lĩnh vực đồng giai và trói buộc Hồn kỹ, giải phong dần theo cảnh giới.","Điểm rơi":"Hành trang","Khoảng cường độ":[2,3,4,5],"Giới hạn":"Trạng thái phong ấn chỉ phá quy tắc đồng bậc, tuyệt đối không vượt đại tầng bậc chém thần"},{"Tên gọi":"Tương Tư Đoạn Trường Hồng","Phẩm cấp":"Thải","Xuất xứ":"Đấu La","Giải thích":"Vua của các loài tiên phẩm, phải thành tâm nhỏ máu nhận chủ, mang theo bên mình hộ tâm mạch tránh kỳ ách, che giấu khí tức Hồn thú và giúp thoát thai hoán cốt.","Điểm rơi":"Hành trang","Khoảng cường độ":[1,2,3,4,5],"Giới hạn":"Tâm niệm không thành thì hoa rụng từ chối nhận chủ; giới hạn trần theo bậc, không trực tiếp phá bình cảnh"},{"Tên gọi":"Sinh Linh Chi Kim (khối bản nguyên)","Phẩm cấp":"Thải","Xuất xứ":"Đấu La","Giải thích":"Bản nguyên kim loại sinh mệnh hiếm có trên đời, tráng đại biển tinh thần và tư dưỡng sinh cơ miên trường, luyện hóa hấp thu dần theo cảnh giới nhân vật chính.","Điểm rơi":"Tinh thần lực","Khoảng cường độ":[1,2,3,4,5],"Giới hạn":"Giải phóng công dụng dần theo phân khúc hiện tại, tuyệt đối không vượt quá đại tầng bậc của phần hiện tại"},{"Tên gọi":"Hạt Giống Tự Nhiên (Chồi Vĩnh Hằng Chi Thụ)","Phẩm cấp":"Thải","Xuất xứ":"Đấu La","Giải thích":"Hạt giống non sinh mệnh của Vĩnh Hằng Chi Thụ, nhuận dưỡng khí huyết Hồn hạch và thân hòa năng lượng sinh mệnh thiên địa, Hồn sư nhân loại lẫn Hồn thú đều dùng tốt.","Điểm rơi":"Năng lực thiên phú","Khoảng cường độ":[1,2,3,4,5],"Giới hạn":"Bản nguyên dạng trưởng thành, bị giới hạn trần theo phần hiện tại và tuyệt đối không ban Thần vị"},{"Tên gọi":"Hãn Hải Càn Khôn Tráo (đã nhận chủ)","Phẩm cấp":"Thải","Xuất xứ":"Đấu La","Giải thích":"Mang theo hiệu quả ẩn thân, phòng hộ và Càn Khôn Định Thần, bên trong ẩn chứa ánh sáng thân hòa Hải Thần, hộ thân khống địch nơi nguy cấp đều thuộc hàng tuyệt phẩm.","Điểm rơi":"Hành trang","Khoảng cường độ":[2,3,4,5],"Giới hạn":"Giới hạn trần theo phân khúc hiện tại, chỉ dùng dẫn đường thân hòa tuyệt đối không trực tiếp ban Thần vị"},{"Tên gọi":"Hoàng Kim Long Thương (Cửu Trọng Phong Ấn)","Phẩm cấp":"Thải","Xuất xứ":"Đấu La","Giải thích":"Thần thương bản nguyên Kim Long Vương, đâm trúng địch có thể thôn phệ năng lượng phản bổ khí huyết người cầm, giải phong từng tầng theo cấp bậc tương đương của nhân vật chính.","Điểm rơi":"Hành trang","Khoảng cường độ":[2,3,4,5],"Giới hạn":"Trạng thái phong ấn bị giới hạn trần theo bậc hiện tại, tuyệt đối không vượt đại tầng bậc thôn phệ Thần chỉ"},{"Tên gọi":"Hồn Cốt Thân Mình Băng Bích Đế Hoàng Hạt","Phẩm cấp":"Thải","Xuất xứ":"Đấu La","Giải thích":"Hồn cốt thân mình Cực Trí Chi Băng do Hung thú Cực Bắc để lại, kèm song tuyệt kỹ và tăng mạnh kháng áp hệ Băng, đỉnh cao của trân bảo thân mình.","Điểm rơi":"Hồn cốt","Khoảng cường độ":[3,4,5],"Giới hạn":"Nếu vị trí thân mình đã có thì quy đổi thành nâng niên hạn cho cốt thân mình cũ hoặc cất vào Hành trang"},{"Tên gọi":"Hồn Hoàn Thần Ban (Chí Tôn)","Phẩm cấp":"Thải","Xuất xứ":"Đấu La","Giải thích":"Ngưng kết ra Hồn hoàn chạm nóc phù hợp nhất dựa theo cực hạn thể phách người hấp thu, bỏ qua giới hạn niên hạn săn giết và chắc chắn phối kèm Hồn kỹ cực phẩm.","Điểm rơi":"Hồn hoàn","Khoảng cường độ":[3,4,5],"Giới hạn":"Phải chạm bình cảnh Hồn hoàn bội số mười mới được hấp thu, không vượt giới hạn tối đa 9 hoàn phổ thông, chưa thành thần tuyệt đối không ban Hồn hoàn Thần cấp"},{"Tên gọi":"Tàn Lân Hạt Nhân Long Thần","Phẩm cấp":"Thải","Xuất xứ":"Đấu La","Giải thích":"Ẩn chứa uy áp bản nguyên Long Thần, giúp Võ Hồn loài rồng hoặc đỉnh cấp tiến hóa lương tính thăng phẩm; cơ duyên Thần Vương bậc 5 có thể dẫn dắt tiến hóa Siêu Thần.","Điểm rơi":"Võ Hồn","Khoảng cường độ":[3,4,5],"Giới hạn":"Nếu đã đủ Tam sinh thì chỉ đi theo hướng tiến hóa không thêm Võ Hồn thứ tư; từ bậc 4 trở xuống tối đa đạt Thần cấp"},{"Tên gọi":"Hạt Nhân Cực Băng Thiên Vực (tàn)","Phẩm cấp":"Thải","Xuất xứ":"Đấu La","Giải thích":"Lĩnh vực hàn băng ngưng tụ từ mảnh vỡ Băng Thần Chi Tâm, triển khai đóng băng áp chế cường địch đồng giai và tăng phúc cực đại uy năng thuộc tính Băng.","Điểm rơi":"Lĩnh vực","Khoảng cường độ":[4,5],"Giới hạn":"Giới hạn trần theo phân khúc hiện tại, bậc 4 thuộc Lĩnh vực tuyệt đỉnh phàm gian không ban Thần vị"},{"Tên gọi":"Sổ Tay Song Hồn Hạch Âm Dương Hỗ Bổ","Phẩm cấp":"Thải","Xuất xứ":"Đấu La","Giải thích":"Bí điển ngưng kết Song Hồn Hạch chí cao, tu thành khiến Hồn lực sinh sôi bất tận, nội tình chiến lực tăng vọt, sánh ngang căn cơ cực hạn tuyệt đỉnh.","Điểm rơi":"Công pháp","Khoảng cường độ":[4,5],"Giới hạn":"Phải từ Phong Hào Đấu La trở lên mới bắt đầu tu được, tuyệt đối không tự dưng phá cấp 100 thành thần"},{"Tên gọi":"Tàn Ngân Kiếm Ý Tam Giới Thẩm Phán","Phẩm cấp":"Thải","Xuất xứ":"Đấu La","Giải thích":"Phong tồn một tia kiếm vận do quyền trượng Ngũ Đại Thần Vương hợp đúc, lúc nguy cấp có thể hóa thành sát chiêu phá trận tuyệt thế, quét sạch cường địch đồng giai.","Điểm rơi":"Trạng thái hiệu lực","Khoảng cường độ":[4,5],"Giới hạn":"Chỉ được kích hoạt một lần, uy lực tối đa ngang đại tầng bậc hiện tại không ban Thần vị"},{"Tên gọi":"Kim Giản Nghịch Mệnh Đổi Vận","Phẩm cấp":"Thải","Xuất xứ":"Đấu La","Giải thích":"Giúp một từ khóa vận tốt bậc Kim của nhân vật chính thăng lên bậc Thải, hoặc áp chế mạnh một từ khóa vận rủi; nếu đã đủ 2 Thải thì đổi thành tặng cơ duyên bậc Kim.","Điểm rơi":"Khí vận","Khoảng cường độ":[1,2,3,4,5],"Giới hạn":"Tuân thủ nghiêm ngặt giới hạn tối đa 9 từ khóa và 2 Thải, tử kiếp tuyệt mệnh vẫn phải tự trả giá để hóa giải"},{"Tên gọi":"Phần Quyết","Phẩm cấp":"Thải","Xuất xứ":"Đấu Phá Thương Khung","Giải thích":"Kỳ công dạng trưởng thành; tại Đấu La giai đoạn đầu chỉ tăng nhẹ Hồn lực hệ Hỏa, thôn phệ kỳ trân hệ Hỏa có thể tiến hóa từng bậc, tiềm năng vô tận.","Điểm rơi":"Công pháp","Khoảng cường độ":[1,2,3,4,5],"Giới hạn":"Phải tuần tự thôn luyện kỳ trân hệ Hỏa, tuân thủ nghiêm ngặt giới hạn phần hiện tại và bình cảnh Hồn hoàn"},{"Tên gọi":"Chưởng Thiên Bình","Phẩm cấp":"Thải","Xuất xứ":"Phàm Nhân Tu Tiên Truyện","Giải thích":"Chiếc bình nhỏ thần bí ngưng tụ ánh trăng sinh ra dịch lục; tại Đấu La có thể thúc chín tiên thảo linh dược, giải quyết cực lớn nỗi lo khan hiếm kỳ trân.","Điểm rơi":"Hành trang","Khoảng cường độ":[1,2,3,4,5],"Giới hạn":"Tuổi dược được thúc đẩy bị giới hạn trần theo phân khúc hiện tại, tuyệt đối không thúc ra thần dược vượt bậc"},{"Tên gọi":"Cửu Bí · Giả Tự Bí (tàn ấn)","Phẩm cấp":"Thải","Xuất xứ":"Già Thiên","Giải thích":"Cổ bí trị thương cực tận; tại Đấu La tiêu hao Hồn lực có thể hồi phục cực nhanh trọng thương gãy xương, lĩnh ngộ dần áo nghĩa theo cảnh giới nhân vật chính.","Điểm rơi":"Năng lực thiên phú","Khoảng cường độ":[2,3,4,5],"Giới hạn":"Hồi phục trọng thương cực kỳ hao Hồn lực, không thể khiến người đã chết sống lại hay vượt đại tầng bậc"},{"Tên gọi":"Nguyên Thủy Chân Giải (thiên Thần Dẫn)","Phẩm cấp":"Thải","Xuất xứ":"Thế Giới Hoàn Mỹ","Giải thích":"Thiên đầu phù văn vạn pháp; tại Đấu La giúp nhiều mục lĩnh ngộ và kỹ nghệ trên bảng Thâm Lam cùng lúc tăng tiến; nếu không có bảng thì quy đổi thành tăng mạnh khả năng thấu hiểu công pháp.","Điểm rơi":"Bảng","Khoảng cường độ":[1,2,3,4,5],"Giới hạn":"Chỉ gồm thiên đầu Thần Dẫn, không phá bình cảnh Hồn hoàn và không ban Thần vị"},{"Tên gọi":"Thạch Phù Thần Bí (Tổ Thạch)","Phẩm cấp":"Thải","Xuất xứ":"Vũ Động Càn Khôn","Giải thích":"Bên trong ẩn chứa tĩnh thất diễn võ và năng lực tinh thuần linh dịch; tại Đấu La giúp suy diễn Hồn kỹ, tư dưỡng thức hải và giải phong dần dần.","Điểm rơi":"Hành trang","Khoảng cường độ":[1,2,3,4],"Giới hạn":"Chỉ làm vật phụ trợ diễn võ và tinh thuần, tuân thủ nghiêm ngặt trần đại tầng bậc của phần hiện tại"},{"Tên gọi":"Thiên Nghịch Châu (Ngũ Hành Sơ Phong)","Phẩm cấp":"Thải","Xuất xứ":"Tiên Nghịch","Giải thích":"Bí bảo tụ linh khí ngũ hành và tĩnh thất bế quan; tại Đấu La ở bậc thấp giúp tinh thuần Hồn lực và điều chỉnh nhẹ nhịp độ tu luyện, giải phong theo cảnh giới.","Điểm rơi":"Hành trang","Khoảng cường độ":[1,2,3,4,5],"Giới hạn":"Tốc độ dòng thời gian và uy năng bị giới hạn trần theo phân khúc, tuyệt đối không phá bình cảnh thành thần"},{"Tên gọi":"Mảnh Vỡ Sương Xám Nguyên Bảo","Phẩm cấp":"Thải","Xuất xứ":"Quỷ Bí Chi Chủ","Giải thích":"Ấn ký che chở quỷ dị của Linh Giới; tại Đấu La ngăn cách kẻ địch bên ngoài dòm ngó, chống lại xâm thực tinh thần và ổn định biển tinh thần.","Điểm rơi":"Tinh thần lực","Khoảng cường độ":[2,3,4,5],"Giới hạn":"Cường độ che chở giải phong theo cảnh giới Tinh thần lực, không dính dáng đến Thần vị và công phạt"},{"Tên gọi":"Nồi Quy Văn","Phẩm cấp":"Thải","Xuất xứ":"Nhất Niệm Vĩnh Hằng","Giải thích":"Chiếc nồi đen luyện linh kỳ dị; tại Đấu La có thể luyện linh nâng chất từng lần cho binh khí, Hồn đạo khí hoặc bộ phận Đấu khải, diệu dụng vô cùng.","Điểm rơi":"Nghề phụ trợ","Khoảng cường độ":[1,2,3,4],"Giới hạn":"Số lần luyện linh và giới hạn thành khí bị giới hạn trần nghiêm ngặt theo phân khúc hiện tại của nhân vật chính"}];

const LUCK_LIB = {"Từ khóa":[{"Tên gọi":"Vị Diện Chung Linh","Phẩm cấp":"Thải","Hạng mục":"Mệnh cách","Phù hợp":["Dùng chung"],"Giới thiệu":"Được trời đất ưu ái, gặp hiểm cảnh tự có khí số vị diện âm thầm che chở","Hiệu quả":"Mỗi phần truyện khi gặp tuyệt cảnh hoặc dị tượng có thể kích hoạt một lần vị diện che chở, nguyên tố thiên địa thiên vị giúp nhân vật chính đỡ một đòn tuyệt sát cùng đại tầng bậc; bế quan phá cảnh hấp thu gấp đôi, dễ dẫn động manh mối Thần khảo (không trực tiếp nhận Thần vị).","Cái giá":null,"Tấn giai":null,"Hóa giải":null,"Tử kiếp":null,"Tương khắc":["Vị Diện Yếm Khí","Thiên Sát Cô Tinh","Thần Vẫn Thiên Phạt","Túc Địch Sách Mệnh"],"Văn phong":"Sông núi hữu linh, trời xanh riêng thiên vị một người nơi cõi này."},{"Tên gọi":"Thụy Thú Lâm Thế","Phẩm cấp":"Thải","Hạng mục":"Huyết mạch","Phù hợp":["Hồn thú"],"Giới thiệu":"Tường thụy tụ thân, tư dưỡng bách thú và dẫn động khí số tiếp dẫn","Hiệu quả":"Tường thụy quanh thân tư dưỡng đồng tộc, Hồn thú thân cận tu vi đại tăng và tự nguyện hộ đạo; bản thân khi độ Thiên kiếp uy lực lôi kiếp giảm mạnh, sau khi kết nhân quả sâu đậm với cường giả có thể kích hoạt tiếp dẫn thuộc tính, khiến căn cơ đôi bên cùng tăng.","Cái giá":null,"Tấn giai":null,"Hóa giải":null,"Tử kiếp":null,"Tương khắc":["Thú Huyết Chiêu Thú","Thiên Kiếp Bội Chí","Thiên Sát Cô Tinh"],"Văn phong":"Một thú gánh khí vận, vạn rừng tắm kim huy."},{"Tên gọi":"Chúng Niệm Quy Tông","Phẩm cấp":"Thải","Hạng mục":"Mệnh cách","Phù hợp":["Thần chỉ"],"Giới thiệu":"Ức triệu hương hỏa niệm lực hồi lưu, củng cố căn cơ Thần vị","Hiệu quả":"Lòng kính ngưỡng chốn phàm gian có thể vượt giới ngưng tụ thành niệm lực hồi lưu, trong kịch chiến hồi phục Thần lực và Thần thức tăng vọt; thúc đẩy quyền bính Thần vị tiêu hao giảm nửa, có thể mượn lời cầu nguyện của tín đồ cách giới hiển thánh hộ mệnh một người, không vượt quá đại tầng bậc Thần giai hiện tại.","Cái giá":null,"Tấn giai":null,"Hóa giải":null,"Tử kiếp":null,"Tương khắc":["Thần Vẫn Thiên Phạt","Thần Vị Sinh Liệt","Chúng Bội Thân Ly"],"Văn phong":"Nơi chúng sinh khởi niệm, thần tọa vĩnh viễn chẳng nghiêng."},{"Tên gọi":"Vạn Kiếp Bất Ma","Phẩm cấp":"Thải","Hạng mục":"Thể chất","Phù hợp":["Hồn sư nhân loại","Hồn thú"],"Giới thiệu":"Gân cốt trăm rèn không sụp, gánh chịu phản phệ cực hạn mà bất hoại","Hiệu quả":"Khi hấp thu hoàn vượt giới hạn, dung hợp nhiều Hồn cốt, ngưng tụ Song Hồn Hạch hoặc độ Thiên kiếp, nguy cơ nổ thể tẩu hỏa giảm xuống cực thấp; mỗi lần trọng thương lành hẳn, thể phách và căn cơ Hồn lực vĩnh viễn tinh tiến, lại cực khó bị kịch độc hay băng hỏa phi Thần cấp xâm thực.","Cái giá":null,"Tấn giai":null,"Hóa giải":null,"Tử kiếp":null,"Tương khắc":["Bệnh Cốt Chi Ly","Hoàn Phệ Chi Khu","Độc Mạch Phản Phệ","Tàn Khu Tảo Yêu","Võ Hồn Băng Giải"],"Văn phong":"Nghìn búa rèn ngọc cốt, vạn kiếp hiện chân thân."},{"Tên gọi":"Cơ Duyên Thiên Thành","Phẩm cấp":"Thải","Hạng mục":"Cơ duyên","Phù hợp":["Dùng chung"],"Giới thiệu":"Vào hiểm địa ắt gặp kỳ ngộ, nhanh chân hơn người đoạt trước bí tàng","Hiệu quả":"Mỗi khi thám hiểm bí cảnh, hiểm địa hoặc nút thắt đại thế, ắt phát hiện thêm một cơ duyên ẩn giấu (Tiên thảo, cổ tịch, manh mối Hồn cốt hoặc kỳ tài), nhìn thấu trước sơ hở bí bảo của kẻ khác; ngoại vật thu được đều phù hợp bản thân và tuân theo giới hạn phong đỉnh.","Cái giá":null,"Tấn giai":null,"Hóa giải":null,"Tử kiếp":null,"Tương khắc":["Xui Xẻo Quấn Thân","Tán Tài Đồng Tử"],"Văn phong":"Kẻ khác chín chết tìm chẳng thấy lối, dưới chân ngươi chính là cửa bí tàng."},{"Tên gọi":"Nghịch Mệnh Tranh Phong","Phẩm cấp":"Thải","Hạng mục":"Tâm tính","Phù hợp":["Dùng chung"],"Giới thiệu":"Chiến ý áp đảo tuyệt cảnh, tử chiến vượt cấp luôn có thể phá hạn","Hiệu quả":"Khi đối mặt cường địch cao giai cùng đại tầng bậc, chiến ý trong sáng, miễn nhiễm sợ hãi và quấy nhiễu tinh thần thông thường, điều kiện vượt cấp được khuếch đại toàn diện; mỗi trận huyết chiến sinh tử có thể lâm trận ngộ ra sơ hình Hồn kỹ tự sáng tạo hoặc làm lung lay một tầng bình cảnh tu vi.","Cái giá":null,"Tấn giai":null,"Hóa giải":null,"Tử kiếp":null,"Tương khắc":["Tâm Ma Phệ Hồn"],"Văn phong":"Vách trời dẫu cao, vẫn dám xuất một kiếm."},{"Tên gọi":"Hồng Vận Tề Thiên","Phẩm cấp":"Kim","Hạng mục":"Cơ duyên","Phù hợp":["Dùng chung"],"Giới thiệu":"Đường cùng thường hóa kỳ ngộ, chọn bảo tầm bí luôn chiếm tiên cơ","Hiệu quả":"Khi đặt chân vào hiểm địa hoặc rơi xuống tuyệt cảnh, rất dễ vô tình phát hiện động phủ cổ nhân, di chỉ bí cảnh hoặc manh mối mạch khoáng Tiên thảo; khi đấu giá, bốc thăm hay chọn bảo vật luôn nhờ trực giác chọn trúng món giá trị cao nhất và hợp bản thân nhất.","Cái giá":null,"Tấn giai":{"Điều kiện":"Nhờ kỳ ngộ viết lại ít nhất hai cục diện trọng đại trong phần truyện này và danh chấn đại lục","Tên sau tấn giai":"Khí Vận Sở Chung","Hiệu quả sau tấn giai":"Mỗi phần truyện khi chủ động thám bí hoặc cuốn vào đại thế đều nhận được một lần kỳ duyên xoay chuyển cục diện, Thần khảo và manh mối bí tàng gặp phải ắt chừa đường lui; dưới nguy cục cùng đại tầng bậc, môi trường thiên địa và thiên tượng ngẫu nhiên có thể âm thầm giúp thoát hiểm một lần."},"Hóa giải":null,"Tử kiếp":null,"Tương khắc":["Xui Xẻo Quấn Thân"],"Văn phong":"Nơi sơn cùng thủy tận, lại có tiên quang dẫn lối tiền đồ."},{"Tên gọi":"Tuyệt Xứ Phùng Sinh","Phẩm cấp":"Kim","Hạng mục":"Mệnh cách","Phù hợp":["Dùng chung"],"Giới thiệu":"Tử cục ắt chừa sinh môn, mỗi phần truyện vào thời khắc nguy nan đều thoát chết trong gang tấc","Hiệu quả":"Khi gặp phục kích, vây giết trí mạng hoặc hiểm họa mất kiểm soát, mỗi phần truyện tối đa hai lần ắt sinh biến cố ngoài ý muốn (sụt đất, viện quân tình cờ tới hoặc chiêu thức địch hơi lệch), giúp nhân vật chính giữ mạng thoát thân, nhưng khó cản đòn nghiền ép trực diện vượt đại tầng bậc.","Cái giá":null,"Tấn giai":{"Điều kiện":"Ba lần phản sát kình địch hoặc lật ngược thế cờ ngay trong cảnh trọng thương hấp hối","Tên sau tấn giai":null,"Hiệu quả sau tấn giai":"Lúc cận tử ắt kích hoạt một lần hồi quang tiềm năng và dẫn dắt sinh cơ, sát chiêu cùng đại tầng bậc khó khiến bỏ mạng tại chỗ; sau khi trọng thương thoát hiểm thường trong họa được phúc, ngộ ra tuyệt chiêu giữ mạng hoặc bắt gặp kỳ trân trị thương."},"Hóa giải":null,"Tử kiếp":null,"Tương khắc":["Xui Xẻo Quấn Thân","Tàn Khu Tảo Yêu"],"Văn phong":"Thế cục thập tử vô sinh, luôn chừa cho ngươi một tia thiên quang."},{"Tên gọi":"Thiên Mệnh Quy Tâm","Phẩm cấp":"Kim","Hạng mục":"Mệnh cách","Phù hợp":["Dùng chung"],"Giới thiệu":"Mang sẵn khí tượng thủ lĩnh, dễ thu phục hào kiệt đương thời và được các thế lực ủng hộ","Hiệu quả":"Khi lập tông, thống lĩnh quân đội hoặc chiêu mộ kỳ tài, lòng đề phòng ban đầu của đối phương giảm mạnh và dễ khuất phục quy phụ; thuộc hạ cùng đồng bạn đồng hành khi nghe lệnh nhân vật chính đều tăng sĩ khí và phối hợp, tốc độ bành trướng lẫn sức gắn kết của thế lực dựng nên vượt xa người thường.","Cái giá":null,"Tấn giai":{"Điều kiện":"Thống lĩnh một phương thế lực đỉnh cấp hoặc liên quân xoay chuyển thắng bại đại chiến của phần truyện này","Tên sau tấn giai":"Nhân Hoàng Khí Tượng","Hiệu quả sau tấn giai":"Ngọn cờ đại nghĩa hay thực lợi chỉ hướng nào, sức hiệu triệu xuyên thế lực tăng gấp bội; quyết chiến trong tuyệt cảnh khiến chiến ý toàn quân ngưng tụ bất tán, thậm chí khiến cường giả trung lập và Phong Hào Đấu La du tán chủ động đầu quân nghe điều động."},"Hóa giải":null,"Tử kiếp":null,"Tương khắc":["Thiên Sát Cô Tinh","Chúng Bội Thân Ly","Chúng Nộ Công Địch"],"Văn phong":"Vung tay hô một tiếng, tự có phong vân tùy hành."},{"Tên gọi":"Võ Hồn Thông Huyền","Phẩm cấp":"Kim","Hạng mục":"Huyết mạch","Phù hợp":["Hồn sư nhân loại"],"Giới thiệu":"Võ Hồn ẩn chứa tiềm năng lột xác sâu xa, dễ dẫn động thức tỉnh lần hai và cộng hưởng","Hiệu quả":"Khi tu luyện tới nút thắt then chốt, luyện hóa Tiên thảo cao giai hoặc dung hợp Hồn linh phù hợp, tăng mạnh cơ hội biến dị lương tính hoặc thức tỉnh lần hai cho Võ Hồn; mang cộng hưởng thiên nhiên với Võ Hồn bổ trợ, giảm rõ rệt ngưỡng mài giũa Võ Hồn Dung Hợp Kỹ.","Cái giá":null,"Tấn giai":{"Điều kiện":"Thúc đẩy thành công một lần Võ Hồn tiến hóa hoặc sáng tạo nên Võ Hồn Dung Hợp Kỹ cao giai","Tên sau tấn giai":"Bản Nguyên Thông Thần","Hiệu quả sau tấn giai":"Căn cơ Võ Hồn viên dung không tì vết, độ ăn khớp với Hồn hoàn và Hồn cốt cao giai gần như hoàn mỹ; Võ Hồn Chân Thân bảy hoàn không bị phản phệ suy yếu, uy lực Võ Hồn Dung Hợp Kỹ vượt trội hơn hẳn tổ hợp thông thường."},"Hóa giải":null,"Tử kiếp":null,"Tương khắc":["Huyết Mạch Bài Xích","Võ Hồn Băng Giải"],"Văn phong":"Phàm thai giấu chân long, chỉ đợi phong vân hóa vực sâu."},{"Tên gọi":"Song Hạch Thiên Thành","Phẩm cấp":"Kim","Hạng mục":"Thể chất","Phù hợp":["Hồn sư nhân loại"],"Giới thiệu":"Hồn lực tự thành khí toàn, ngưng tụ Song Hồn Hạch giảm mạnh phản phệ","Hiệu quả":"Hồn lực vận chuyển mang sẵn thế xoáy hấp thu, tu luyện và hồi khí ở trung hạ giai tăng tốc rõ rệt; khi xung kích Phong Hào cùng Cực Hạn Đấu La để ngưng tụ đơn Hồn Hạch và Song Hồn Hạch (âm dương hỗ bổ hoặc đồng vị cộng chấn), nguy cơ nổ thể giảm đột ngột.","Cái giá":null,"Tấn giai":{"Điều kiện":"Ngưng tụ thành công Song Hồn Hạch hoặc chín hoàn viên mãn củng cố vững chắc hồn hải","Tên sau tấn giai":"Hỗn Nguyên Hồn Hạch","Hiệu quả sau tấn giai":"Song Hồn Hạch sinh sôi bất tận, chiến đấu lâu dài chỉ cần không chịu trọng thương mang tính hủy diệt thì Hồn lực gần như cuồn cuộn không dứt; thi triển Hồn kỹ tiêu hao cao và Lĩnh vực giảm nửa gánh nặng, lại có thể tùy thời bình ổn chấn động Hồn lực."},"Hóa giải":null,"Tử kiếp":null,"Tương khắc":["Hồn Lực Lậu Đẩu"],"Văn phong":"Đan điền xoáy thương hải, một hơi thu bát hoang."},{"Tên gọi":"Hung Thú Chân Thân","Phẩm cấp":"Kim","Hạng mục":"Huyết mạch","Phù hợp":["Hồn thú"],"Giới thiệu":"Trong thân ẩn bá huyết Hung thú viễn cổ, độ kiếp lẫn Hóa hình đều mang kỳ uy","Hiệu quả":"Cùng niên hạn tu vi, Khí huyết, lân giáp và uy thế kỹ năng Hồn thú vượt xa đồng tộc, đối diện uy áp Phong Hào nhân loại chẳng hề nao núng; khi độ Thiên kiếp độ dẻo dai thú khu tăng mạnh, sau khi Hóa hình trùng tu vẫn lưu giữ một tia thái cổ thú uy và căn cơ thể phách.","Cái giá":null,"Tấn giai":{"Điều kiện":"Chính diện vượt qua một lần Thiên kiếp mười vạn năm hoặc đánh bại cường giả đỉnh cấp đồng giai","Tên sau tấn giai":"Thái Cổ Thú Hoàng","Hiệu quả sau tấn giai":"Nhất cử nhất động mang sẵn thú áp thái cổ, Hồn thú vạn năm bình thường thoáng thấy liền cúi đầu; uy năng thú kỹ bản mệnh và Lĩnh vực tăng vọt, thú khu tự lành kinh người, khi độ đại kiếp kế tiếp căn cơ sinh cơ càng dày dặn."},"Hóa giải":null,"Tử kiếp":null,"Tương khắc":["Thú Huyết Chiêu Thú","Huyết Mạch Bài Xích"],"Văn phong":"Huyết mạch mười vạn năm chưa nguội, một tiếng trường khiếu chấn sơn lâm."},{"Tên gọi":"Thần Giáng Vô Ngại","Phẩm cấp":"Kim","Hạng mục":"Mệnh cách","Phù hợp":["Thần chỉ"],"Giới thiệu":"Thấu hiểu trật tự hạ giới, hành tẩu phàm trần ít chịu bài xích của vị diện","Hiệu quả":"Khi chân thân hạ giới hoặc cách giới phóng chiếu, áp chế trật tự vị diện và truy cứu quy củ Thần Giới giảm nhẹ đáng kể, có thể ung dung thu liễm Thần lực can thiệp cục diện phàm gian hơn; phân thân phóng chiếu giảm mạnh tổn hao, khó tan rã sớm.","Cái giá":null,"Tấn giai":{"Điều kiện":"Âm thầm viết lại đại thế một giới dưới tiền đề không chạm phải phán quyết của Thần Giới","Tên sau tấn giai":"Đạp Trần Thần Tôn","Hiệu quả sau tấn giai":"Ra vào phàm trần như đi trên đất bằng, vừa có thể thu liễm triệt để thần uy né tránh giám sát thông thường, vừa có thể dùng cái giá cực nhỏ quy đổi Thần lực thành vĩ lực khống chế được nơi phàm gian, trường trú nhân gian mà chẳng tổn thương bản nguyên."},"Hóa giải":null,"Tử kiếp":null,"Tương khắc":["Thần Vẫn Thiên Phạt","Thần Vị Sinh Liệt"],"Văn phong":"Ngự chốn chín tầng trời cao, cũng có thể đặt chân hồng trần."},{"Tên gọi":"Thần Khảo Thùy Thanh","Phẩm cấp":"Kim","Hạng mục":"Cơ duyên","Phù hợp":["Hồn sư nhân loại","Hồn thú"],"Giới thiệu":"Khí tức phù hợp tàn ý cổ thần, cực dễ dẫn động Thần khảo cao giai","Hiệu quả":"Khi đặt chân vào di tích cổ thần, bí đảo hay nơi lưu dấu tích hoặc bộc lộ ý chí cực hạn, rất dễ thu hút sự ưu ái của tiền bối Thần chỉ mà mở ra Thần khảo cao giai; lĩnh ngộ chân ý đề khảo nhanh hơn, tôi luyện khi qua khảo hạch dày dặn hơn (không trực tiếp ban Thần vị).","Cái giá":null,"Tấn giai":{"Điều kiện":"Liên tiếp vượt qua ba hạng mục Thần khảo cao giai hoặc giành được sự công nhận sâu sắc của Thần khí","Tên sau tấn giai":"Thần Tuyển Chi Tử","Hiệu quả sau tấn giai":"Độ thân hòa với Thần khảo và Thần khí tăng trưởng cực nhanh, lúc cận kề thất bại khảo hạch cấp độ xóa sổ có thể nhận thêm một cơ hội chỉnh đốn lại; Hồn hoàn Thần ban hoặc hồi đáp từ Thần khí thu được luôn bù đắp đúng điểm yếu lớn nhất của bản thân."},"Hóa giải":null,"Tử kiếp":null,"Tương khắc":["Vị Diện Yếm Khí","Thần Vẫn Thiên Phạt","Tuyệt Mệnh Tử Khế"],"Văn phong":"Chư thần rủ mắt nhìn xuống vạn năm, duy chỉ ngươi ứng triệu mà đến."},{"Tên gọi":"Dĩ Chiến Dưỡng Đạo","Phẩm cấp":"Kim","Hạng mục":"Tâm tính","Phù hợp":["Dùng chung"],"Giới thiệu":"Càng đánh càng hăng, trong huyết chiến kỳ phùng địch thủ phá cảnh thần tốc","Hiệu quả":"Mỗi khi trải qua một trận thực chiến ngang tài ngang sức hoặc hơi lép vế, sau trận độ ngưng thực Hồn lực và khống chế chiêu thức tinh tiến mạnh mẽ, dễ làm lung lay bình cảnh ngay trong khổ chiến; chém giết cường độ cao liên hồi không lộ vẻ mệt mỏi, càng về sau phong mang càng sắc bén.","Cái giá":"Khi sống lâu trong an nhàn và nhiều tháng liền không có thực chiến giao đấu, tĩnh tọa bế quan tiến cảnh chậm lại, tâm tình dễ sinh bức bối.","Tấn giai":{"Điều kiện":"Lấy yếu thắng mạnh đánh bại từ mười danh kình địch thành danh trở lên ở cùng đại tầng bậc","Tên sau tấn giai":null,"Hiệu quả sau tấn giai":"Trong chiến đấu chịu thương tổn chỉ cần chưa mất chiến lực, khí thế và độ sắc bén chiêu thức không giảm mà còn tăng, có thể nhanh chóng nhìn thấu tuần hoàn chiêu thức cùng kẽ hở nối tiếp Hồn kỹ của cường địch, ép chín tuyệt kỹ ngay giữa tuyệt chiến."},"Hóa giải":null,"Tử kiếp":null,"Tương khắc":["Minh Tưởng Tĩnh Tâm"],"Văn phong":"Tĩnh thất chẳng tu ra được chân phong, chỉ có huyết chiến mới chứng đạo đồ."},{"Tên gọi":"Khí Đạo Thần Tượng","Phẩm cấp":"Kim","Hạng mục":"Cơ duyên","Phù hợp":["Hồn sư nhân loại"],"Giới thiệu":"Rèn đúc ám khí và Hồn đạo khí vừa điểm đã thông, thành khí dễ sinh linh tính","Hiệu quả":"Nghiên tập rèn đúc, ám khí, Hồn đạo khí hoặc pháp trận Đấu khải làm ít công nhiều, phẩm chất thành phẩm và độ dung hợp vượt xa người thường; khí vật bản mệnh tự tay đúc nên hay ôn dưỡng cực dễ thông linh, xung kích rèn đúc cao giai khó nổ lò hỏng vật liệu.","Cái giá":null,"Tấn giai":{"Điều kiện":"Tự tay đúc thành một món khí vật tuyệt phẩm chấn động đương thời hoặc Đấu khải chữ cao","Tên sau tấn giai":"Tạo Hóa Thần Công","Hiệu quả sau tấn giai":"Ám khí, Hồn đạo khí hoặc bộ phận Đấu khải qua tay luyện chế đều hồn nhiên thiên thành, khi dẫn động Nguyên Tố Chi Kiếp tỷ lệ thành công tăng vọt và ít tổn thương Khí huyết; cầm khí vật tự chế lâm địch độ ăn khớp đạt tới cảnh giới xuất thần nhập hóa."},"Hóa giải":null,"Tử kiếp":null,"Tương khắc":["Tán Tài Đồng Tử"],"Văn phong":"Trăm tôi nghìn búa giáng xuống, sắt đá vô tri cũng có hồn."},{"Tên gọi":"Linh Đài Minh Kính","Phẩm cấp":"Kim","Hạng mục":"Tâm tính","Phù hợp":["Dùng chung"],"Giới thiệu":"Thức hải trong trẻo như gương, muôn vàn huyễn mị khó xâm và nhìn thấu hư vọng","Hiệu quả":"Biển tinh thần vững chãi không tì vết, công kích tinh thần, huyễn cảnh, mị hoặc và tà hồn xâm thực cùng đại tầng bậc cực khó lay động tâm thần; giao thiệp với người khác đặc biệt nhạy bén trước sự ngụy trang, tốc độ phá giải cổ trận và ngưng tụ Lĩnh vực tinh thần tăng gấp bội.","Cái giá":null,"Tấn giai":{"Điều kiện":"Chính diện nhìn thấu Lĩnh vực tinh thần của cường địch hoặc phát giác ám cục đủ sức lật đổ thế lực","Tên sau tấn giai":"Thái Hư Thần Kính","Hiệu quả sau tấn giai":"Phòng ngự tinh thần kiên cố bất khả phá, có thể phản chấn dò xét tinh thần đồng giai và lập tức khóa chặt phương vị địch; khi đối quyết có thể trong khoảnh khắc điện quang hỏa thạch đoán trước quỹ đạo xuất chiêu cùng sơ hở Hồn kỹ của đối thủ."},"Hóa giải":null,"Tử kiếp":null,"Tương khắc":["Tâm Ma Phệ Hồn","Tà Niệm Đoạt Xá"],"Văn phong":"Gương sáng soi vực thẳm, vạn tà chẳng thể lay."},{"Tên gọi":"Tiên Thảo Thánh Thể","Phẩm cấp":"Kim","Hạng mục":"Thể chất","Phù hợp":["Hồn sư nhân loại","Hồn thú"],"Giới thiệu":"Trăm cỏ thân hòa, dùng thiên tài địa bảo dược lực đều hóa thành căn cơ","Hiệu quả":"Khi nuốt Tiên thảo, đan dược kỳ trân hoặc hấp thu năng lượng thực vật trân quý không lo bài xích cuồng bạo, chuyển hóa dược lực gần như viên mãn lại cố bản bồi nguyên thêm; khi tu luyện ở linh địa bí cảnh, linh khí thiên địa tụ hội tăng gấp bội.","Cái giá":null,"Tấn giai":{"Điều kiện":"Luyện hóa ít nhất ba gốc Tiên thảo hiếm có hoặc kỳ trân đỉnh cấp và tiêu hóa viên mãn","Tên sau tấn giai":"Vạn Mộc Triều Tông","Hiệu quả sau tấn giai":"Phàm dùng kỳ trân đều có thể kích phát dược tính tiềm ẩn, thúc đẩy thể phách và Võ Hồn lột xác tầng sâu; miễn nhiễm tự nhiên với mọi chướng độc và ký sinh từ thực vật phàm tục, đến gần bí cảnh dược thảo tự có cảm ứng."},"Hóa giải":null,"Tử kiếp":null,"Tương khắc":["Bệnh Cốt Chi Ly","Độc Mạch Phản Phệ"],"Văn phong":"Cỏ cây vốn vô tình, riêng vì ngọc cốt mà nở rộ."},{"Tên gọi":"Vượt Hạn Thừa Hoàn","Phẩm cấp":"Đỏ","Hạng mục":"Thể chất","Phù hợp":["Hồn sư nhân loại"],"Giới thiệu":"Kinh mạch cứng cỏi phi thường, giới hạn trên niên hạn hấp thu Hồn hoàn tăng vọt","Hiệu quả":"Khi hấp thu Hồn hoàn thông thường, niên hạn chịu đựng an toàn cao hơn người thường đồng giai khoảng năm thành (như hoàn thứ nhất có thể đạt hơn sáu trăm năm, tăng dần theo từng hoàn), nguy cơ nổ thể khi vượt giới hạn giảm mạnh, Hồn kỹ thành hình càng ngưng thực.","Cái giá":null,"Tấn giai":{"Điều kiện":"Ba lần liên tiếp hấp thu thành công Hồn hoàn vượt xa giới hạn thông thường","Tên sau tấn giai":"Vạn Hoàn Quy Tông","Hiệu quả sau tấn giai":"Giới hạn chịu đựng khi hấp thu hoàn và dung hợp Hồn linh cao giai gần như tăng gấp đôi, có thể thuần hóa thuộc tính Hồn thú hơi xung khắc, đồng thời Hồn hoàn hiện có chậm rãi tăng trưởng niên hạn theo tu vi nhân vật chính."},"Hóa giải":null,"Tử kiếp":null,"Tương khắc":["Hoàn Phệ Chi Khu","Bệnh Cốt Chi Ly"],"Văn phong":"Nơi người thường dừng bước, chính là lúc ta khởi hành."},{"Tên gọi":"Hồn Cốt Duyên Thâm","Phẩm cấp":"Đỏ","Hạng mục":"Cơ duyên","Phù hợp":["Hồn sư nhân loại"],"Giới thiệu":"Săn hồn thám bí dễ gặp kỳ cốt, dung hợp thuận lợi trưởng thành càng nhanh","Hiệu quả":"Khi đánh bại Hồn thú cao giai hoặc thám hiểm di tích cổ cường giả, xác suất rơi ra Hồn cốt và Ngoại phụ Hồn cốt vượt xa người thường, lại càng dễ khớp thuộc tính Võ Hồn bản thân; bài xích khi dung hợp cốt rất nhẹ, trưởng thành nhanh hơn (vẫn giữ quy tắc bảy vị trí duy nhất).","Cái giá":null,"Tấn giai":{"Điều kiện":"Thu thập đủ ít nhất ba khối Hồn cốt niên hạn cao hoặc một khối Ngoại phụ Hồn cốt","Tên sau tấn giai":"Thần Cốt Thiên Thành","Hiệu quả sau tấn giai":"Giữa nhiều khối Hồn cốt trong cơ thể sản sinh cộng hưởng ngầm, khi liên động thúc giục kỹ năng Hồn cốt thì hao tổn Hồn lực giảm mạnh mà uy lực tương hỗ tăng cao, giới hạn Hồn cốt trưởng thành theo tu vi chủ nhân được mở rộng đáng kể."},"Hóa giải":null,"Tử kiếp":null,"Tương khắc":["Xui Xẻo Quấn Thân"],"Văn phong":"Cốt quý vạn phần hiếm, lại tự tìm vào lòng."},{"Tên gọi":"Lĩnh Vực Tiên Giác","Phẩm cấp":"Đỏ","Hạng mục":"Tâm tính","Phù hợp":["Hồn sư nhân loại","Hồn thú"],"Giới thiệu":"Thấu tỏ vận luật Lĩnh vực, từ sớm đã chạm được ngưỡng cửa Lĩnh vực","Hiệu quả":"Khi rơi vào Lĩnh vực phe địch mức độ bị áp chế giảm nửa, nhanh chóng nắm rõ sơ hở lưu chuyển của Lĩnh vực đối phương; bản thân trong cơ duyên, Hồn hoàn cao giai hoặc thí luyện cực dễ ngộ ra Lĩnh vực thiên phú hoặc sớm thai nghén sơ hình Lĩnh vực.","Cái giá":null,"Tấn giai":{"Điều kiện":"Chính diện đánh vỡ một Lĩnh vực cấp Phong Hào và tu thành Lĩnh vực hoàn chỉnh của bản thân","Tên sau tấn giai":"Vạn Vực Độc Tôn","Hiệu quả sau tấn giai":"Lĩnh vực bản thân triển khai nhanh gọn lại mượn sâu địa lợi môi trường, va chạm với Lĩnh vực đồng giai tự nhiên chiếm ưu thế, giữa song Lĩnh vực hoặc chuyển đổi Lĩnh vực với Hồn kỹ gần như không chừa kẽ hở."},"Hóa giải":null,"Tử kiếp":null,"Tương khắc":["Tâm Ma Phệ Hồn"],"Văn phong":"Một niệm mở giới vực, trời đất thu trong lòng bàn tay."},{"Tên gọi":"Huyết Mạch Áp Chế","Phẩm cấp":"Đỏ","Hạng mục":"Huyết mạch","Phù hợp":["Hồn sư nhân loại","Hồn thú"],"Giới thiệu":"Thân ẩn uy áp huyết mạch thượng vị, chấn nhiếp Thú Võ Hồn cùng nguồn và Hồn thú","Hiệu quả":"Khi đối địch Thú Võ Hồn hạ vị cùng nguồn hoặc Hồn thú cấp thấp, có thể phóng thích uy áp huyết mạch vô hình khiến chúng vận chuyển Hồn lực trì trệ, uy năng chiêu thức sụt giảm một hai thành; đối mặt huyết mạch cao giai áp ngược lại cũng giữ vững được Khí huyết không tan.","Cái giá":null,"Tấn giai":{"Điều kiện":"Trong giao phong trực diện dùng uy thế huyết mạch áp phục ba đối thủ Thú Võ Hồn đỉnh cấp hoặc Hung thú","Tên sau tấn giai":"Hoàng Huyết Trấn Thế","Hiệu quả sau tấn giai":"Uy áp huyết mạch có thể hóa thành trường khí thế thực chất, đè nặng Hồn sư cùng nguồn và Hồn thú đồng thời đánh tan quấy nhiễu tinh thần thông thường, lúc nguy cấp dẫn động Khí huyết sôi trào nâng vọt chiến lực thể phách trong thời gian ngắn."},"Hóa giải":null,"Tử kiếp":null,"Tương khắc":["Huyết Mạch Bài Xích"],"Văn phong":"Huyết mạch phân tôn ti, gặp Hoàng há dám chẳng cúi đầu."},{"Tên gọi":"Đại Khí Vãn Thành","Phẩm cấp":"Đỏ","Hạng mục":"Mệnh cách","Phù hợp":["Dùng chung"],"Giới thiệu":"Nửa chặng đầu tích lũy dày dặn, bước vào cao giai liền phá cảnh như thủy triều","Hiệu quả":"Trước cấp năm mươi (hoặc tu vi vạn năm) tu luyện tuy không quá kinh diễm nhưng căn cơ cực vững; vượt qua ngưỡng phân thủy trung giai rồi, lúc xung kích Chân Thân cấp bảy mươi, Phong Hào cấp chín mươi và ranh giới cấp chín lăm thì lĩnh ngộ tăng vọt, rất hiếm khi kẹt cứng bình cảnh.","Cái giá":null,"Tấn giai":{"Điều kiện":"Bước vào Phong Hào cấp chín mươi hoặc vượt qua đại hạn mười vạn năm mà căn cơ viên mãn","Tên sau tấn giai":null,"Hiệu quả sau tấn giai":"Từ cấp chín lăm trở lên thời gian lĩnh ngộ mỗi cấp rút ngắn hơn phân nửa so với người thường, căn cơ Hồn lực hùng hậu miên trường, trong trường chiến đồng cấp cả sức bền lẫn trần bộc phát đều vững vàng đè ép kình địch một bậc."},"Hóa giải":null,"Tử kiếp":null,"Tương khắc":["Tảo Tuệ Tảo Chiết"],"Văn phong":"Ẩn mình mười năm chẳng ai hay, một sớm phá mây thiên hạ kinh."},{"Tên gọi":"Dĩ Sát Chứng Đạo","Phẩm cấp":"Đỏ","Hạng mục":"Tâm tính","Phù hợp":["Dùng chung"],"Giới thiệu":"Sát khí ngưng tụ bất tán, trăm trận máu lửa tôi luyện sát ý lạnh lẽo","Hiệu quả":"Sau khi chém giết cường địch hoặc trải qua chém giết thảm liệt, sát khí không ăn mòn lý trí mà ngược lại ngưng tụ thành phong mang thực chất; trong chiến đấu phóng thích sát ý có thể chấn nhiếp kẻ yếu, làm suy giảm phản ứng của chúng, lại cực dễ mượn thí luyện sát phạt để tu thành Lĩnh vực sát khí hoặc tuyệt kỹ.","Cái giá":"Ngày thường giữa chân mày mang sẵn hàn ý lẫm liệt, bách tính và chính phái ôn hòa mới gặp dễ sinh lòng sợ hãi đề phòng.","Tấn giai":{"Điều kiện":"Trải qua trăm trận chẳng đánh mất bản tâm và tự tay chém chết một túc địch đồng giai","Tên sau tấn giai":"Tu La Kiếm Tâm","Hiệu quả sau tấn giai":"Sát ý thu phóng tùy tâm, ẩn tức như người thường, khi bộc phát có thể khiến đối thủ đồng giai tâm thần chấn động, ra tay Hồn kỹ chậm nửa nhịp, đồng thời miễn nhiễm xâm thực tâm trí dạng cuồng bạo khát máu."},"Hóa giải":null,"Tử kiếp":null,"Tương khắc":["Diện Thiện Vô Hại","Hồn Thú Thân Hòa","Mèo Chó Thân Cận"],"Văn phong":"Sát khí nhập cốt chẳng nhập ma, mũi kiếm chỉ đâu thảy sương lạnh."},{"Tên gọi":"Đào Hoa Chiếu Mệnh","Phẩm cấp":"Đỏ","Hạng mục":"Mệnh cách","Phù hợp":["Dùng chung"],"Giới thiệu":"Phong nghi xuất chúng hồng trần duyên sâu, dễ kết túc duyên cùng tuấn kiệt đương thời","Hiệu quả":"Khi thâm giao với nhân vật có dung mạo, tài tình hoặc địa vị xuất chúng, đối phương tự nhiên dễ sinh hảo cảm và tò mò, trở lực tăng Tình ý giảm mạnh; lúc nguy nan thường có người ngưỡng mộ nhân vật chính âm thầm báo tin, tặng bảo vật hoặc ra mặt dàn xếp.","Cái giá":null,"Tấn giai":{"Điều kiện":"Kết giao Tình ý sâu đậm sinh tử bất du với ít nhất hai nhân vật cốt lõi đương thời","Tên sau tấn giai":"Hồng Trần Tuyệt Luyến","Hiệu quả sau tấn giai":"Cùng người có Tình ý sâu đậm kề vai chiến đấu tâm ý tương thông, độ ăn khớp Võ Hồn Dung Hợp Kỹ và hợp kích tăng vọt; khi nhân vật chính lâm nguy, người thân cận bên cạnh luôn cảm ứng được ngay lập tức."},"Hóa giải":null,"Tử kiếp":null,"Tương khắc":["Thiên Sát Cô Tinh","Tình Kiếp Phệ Tâm"],"Văn phong":"Nhất kiến khuynh tâm dễ, đồng hành bạc đầu khó, riêng ngươi vẹn cả đôi."},{"Tên gọi":"Vạn Thú Cộng Tôn","Phẩm cấp":"Đỏ","Hạng mục":"Huyết mạch","Phù hợp":["Hồn thú"],"Giới thiệu":"Trời sinh uy nghi vương giả rừng hoang, bách thú nghe điều động chẳng phạm lãnh địa","Hiệu quả":"Khi ở khu tụ cư của Hồn thú, trừ túc địch ra thì Hồn thú dưới vạn năm thông thường tuyệt đối không chủ động quấy phá, còn có thể sai khiến Hồn thú trung hạ giai cảnh giới, dò đường hoặc cản bước truy binh; lúc nguy cấp có thể gọi tộc đàn lân cận trợ trận ngắn hạn.","Cái giá":null,"Tấn giai":{"Điều kiện":"Thống ngự một phương lãnh địa Hồn thú và chính diện đánh tan đội săn hồn cấp Phong Hào của nhân loại","Tên sau tấn giai":"Bách Thú Chi Vương","Hiệu quả sau tấn giai":"Uy danh vang xa khắp cả vùng núi rừng hoặc hải vực, ngay cả Hồn thú vạn năm cao giai cũng nguyện vâng lệnh nghe điều khiển, nhất cử nhất động trong lãnh địa thu trọn vào tai mắt, gặp cường địch vây tiễu có thể dẫn động thú triều quy mô nhỏ phá vây."},"Hóa giải":null,"Tử kiếp":null,"Tương khắc":["Thú Huyết Chiêu Thú"],"Văn phong":"Rừng sâu muôn thú đều cúi đầu, đất này ai dám động đao binh."},{"Tên gọi":"Kiếp Lôi Đoán Cốt","Phẩm cấp":"Đỏ","Hạng mục":"Huyết mạch","Phù hợp":["Hồn thú"],"Giới thiệu":"Dẫn lôi đình Thiên kiếp tẩy luyện gân cốt, hóa kiếp sinh tử thành đại tạo hóa","Hiệu quả":"Khi đối mặt thế công thuộc tính lôi hoặc độ Thiên kiếp tu vi, khả năng kháng thương vượt xa đồng tộc, càng có thể nuốt dẫn lôi đình tàn dư tôi luyện gân cốt; sau mỗi lần cứng rắn đỡ sét đánh hoặc độ kiếp, niên hạn tu vi tăng vọt thêm và nhục thân càng mạnh hơn.","Cái giá":null,"Tấn giai":{"Điều kiện":"Cứng rắn chống đỡ một lần Thiên kiếp hoàn chỉnh hoặc tuyệt kỹ Phong Hào thuộc tính lôi mà chẳng ngã","Tên sau tấn giai":"Lôi Kiếp Hóa Long","Hiệu quả sau tấn giai":"Thế công mang sẵn một tia lôi vận phá ma của Thiên kiếp, có sức xuyên thấu phụ trội đối với Hồn kỹ phòng ngự và Lĩnh vực; về sau khi đón đại kiếp càng có thể dẫn lôi tôi hồn, khiến tu vi liên tiếp bước qua các bậc thềm."},"Hóa giải":null,"Tử kiếp":null,"Tương khắc":["Thiên Kiếp Bội Chí","Bệnh Cốt Chi Ly"],"Văn phong":"Thiên lôi vốn muốn dứt mạng ta, ngược lại giúp thân ta đúc vảy vàng."},{"Tên gọi":"Quyền Bính Dư Vận","Phẩm cấp":"Đỏ","Hạng mục":"Mệnh cách","Phù hợp":["Thần chỉ"],"Giới thiệu":"Dấu ấn quyền bính Thần vị lưu lại miên trường, ban phúc và phong ấn lập ra khó tan","Hiệu quả":"Sau khi vận dụng quyền bính Thần vị lập ban phúc, phong ấn hoặc cải tạo một vùng địa giới, thời hạn hiệu lực và phạm vi tăng gấp đôi; thần khế và ấn ký lập nên cực khó bị ngoại lực chưa đạt cấp Thần Vương xóa bỏ, lại có thể tùy thời mượn ấn ký cách không cảm ứng dị động.","Cái giá":null,"Tấn giai":{"Điều kiện":"Lưu lại nơi phàm gian một thần tích hoặc đạo thống trải qua năm tháng mà chẳng suy tàn","Tên sau tấn giai":"Thần Trạch Vạn Cổ","Hiệu quả sau tấn giai":"Ân trạch quyền bính có thể hóa thành giới vực thường trú, che chở tín đồ và thân quyến khỏi tà ma quấy nhiễu; khi nhân vật chính giao chiến trong phạm vi thần tích của bản thân, Thần lực hồi lưu nhanh hơn và uy năng quyền bính tăng thêm một thành."},"Hóa giải":null,"Tử kiếp":null,"Tương khắc":["Thần Vị Sinh Liệt","Thần Vẫn Thiên Phạt"],"Văn phong":"Bước thần dẫu đi xa, dư uy trấn sơn hà."},{"Tên gọi":"Thần Trang Tự Dựng","Phẩm cấp":"Đỏ","Hạng mục":"Cơ duyên","Phù hợp":["Thần chỉ"],"Giới thiệu":"Thần trang, Thần khí tương dung cùng Thần thức, tổn hại tự lành và dần sinh diệu dụng","Hiệu quả":"Sau khi Thần khí, Thần trang hoặc Đấu khải chữ cao tùy thân bị hư tổn trong kịch chiến, đưa vào Thần thức ôn dưỡng vài ngày là có thể tự phục hồi, chẳng cần chạy khắp nơi tìm kiếm kỳ tài; ôn dưỡng lâu dài còn liên tục nâng cao độ thân hòa và kích phát vi hiệu hộ thân.","Cái giá":null,"Tấn giai":{"Điều kiện":"Dùng Thần thức ôn dưỡng một bộ Thần trang hoặc một món Thần khí đạt tới viên dung hoàn toàn","Tên sau tấn giai":"Thần Binh Hóa Nhất","Hiệu quả sau tấn giai":"Thần khí, Thần trang sai khiến như cánh tay, triệu hồi chuyển đổi gần như tức thì mà tiêu hao giảm mạnh, khi chiến đấu có thể gánh thay bản thể một lần phản chấn trọng kích đồng giai, giữ cho cốt lõi Thần khu vô sự."},"Hóa giải":null,"Tử kiếp":null,"Tương khắc":["Thần Vị Sinh Liệt"],"Văn phong":"Thần thức sớm tối nuôi, giáp vàng tự có linh."},{"Tên gọi":"Nhiên Huyết Phần Khu","Phẩm cấp":"Đỏ","Hạng mục":"Thể chất","Phù hợp":["Hồn sư nhân loại","Hồn thú"],"Giới thiệu":"Trong tuyệt cảnh chủ động đốt máu đổi lực, bộc phát chiến lực kinh thế trong chốc lát","Hiệu quả":"Lúc lâm vào tử chiến sinh tử có thể chủ động thiêu đốt Khí huyết, trong vài hơi thở đến một nén nhang tiếp theo Hồn lực bộc phát, lực và tốc tăng vọt một bậc (kích hoạt trạng thái bộc phát mạnh), đủ sức cưỡng ép định đoạt thắng bại chỉ bằng một đòn trong hiểm cục cùng đại tầng bậc.","Cái giá":"Sau trận Khí huyết hao hụt, suy nhược liền ba đến năm ngày, trong thời gian đó rơi vào hạn chế suy yếu và hồi lưu Hồn lực giảm mạnh.","Tấn giai":{"Điều kiện":"Nhờ bộc phát đốt máu ba lần nghịch trảm cường địch mà không để lại ám thương vĩnh viễn","Tên sau tấn giai":"Dục Huyết Tu La","Hiệu quả sau tấn giai":"Thời hạn bộc phát đốt máu kéo dài và suy yếu sau trận giảm mạnh, trong lúc đốt máu miễn nhiễm đau đớn thông thường cùng khống chế làm chậm, còn có thể cưỡng ép phá vỡ một lần Hồn kỹ dạng giam cầm đồng giai."},"Hóa giải":null,"Tử kiếp":null,"Tương khắc":["Bệnh Cốt Chi Ly","Tàn Khu Tảo Yêu","Hỏa Hầu Lão Lạt"],"Văn phong":"Thà làm ngọn lửa thiêu thân ba nhịp thở, chẳng làm kẻ sống mòn dưới bậc thềm."},{"Tên gọi":"Danh Sư Dẫn Lộ","Phẩm cấp":"Đỏ","Hạng mục":"Cơ duyên","Phù hợp":["Dùng chung"],"Giới thiệu":"Duyên quý nhân sâu nặng, nơi ngã rẽ thường gặp cao nhân ẩn thế dốc lòng chỉ điểm","Hiệu quả":"Khi rơi vào bình cảnh tu vi, khốn cảnh Võ Hồn hay lưu lạc dị hương, rất dễ ngẫu nhiên gặp Phong Hào Đấu La ẩn thế, thái đẩu học viện hoặc truyền nhân tuyệt học thưởng thức, chẳng những sẵn lòng chỉ điểm bí quyết tu hành, lúc nguy cấp còn có thể ra mặt che chở đôi phần.","Cái giá":null,"Tấn giai":{"Điều kiện":"Được ít nhất hai vị cao nhân ẩn thế truyền chân truyền và trò giỏi hơn thầy","Tên sau tấn giai":"Tân Hỏa Truyền Nhân","Hiệu quả sau tấn giai":"Rất dễ được phép xem bí tàng cốt lõi của tông môn hay học viện đỉnh cấp, nghiên tập Hồn kỹ tự sáng tạo, bí pháp và lý luận cao giai làm ít công nhiều, hành tẩu thiên hạ tự mang thể diện sư môn tôn quý."},"Hóa giải":null,"Tử kiếp":null,"Tương khắc":["Thiên Sát Cô Tinh","Chúng Bội Thân Ly"],"Văn phong":"Thiên lý mã thường có, riêng ngươi bước nào cũng gặp Bá Nhạc."},{"Tên gọi":"Tinh Thần Hải Khoát","Phẩm cấp":"Đỏ","Hạng mục":"Thể chất","Phù hợp":["Hồn sư nhân loại","Hồn thú"],"Giới thiệu":"Thức hải rộng lớn hùng hậu, gánh chịu Hồn linh và lột xác Thần thức cực nhanh","Hiệu quả":"Tốc độ tu luyện Tinh thần lực tăng rõ rệt, sức chứa Hồn linh cao giai, Hồn cốt hệ tinh thần và khả năng chống dò xét tinh thần vượt xa Hồn sư cùng tu vi; uy áp tinh thần đồng giai dày dặn hơn, cực khó bị cường địch hệ tinh thần chấn thương Thức hải.","Cái giá":null,"Tấn giai":{"Điều kiện":"Tinh thần lực bước vào cấp Phong Hào hoặc Linh Vực Cảnh và dùng uy áp nhiếp phục đồng giai","Tên sau tấn giai":"Thương Minh Thức Hải","Hiệu quả sau tấn giai":"Thức hải mênh mông vô tận, có thể phân tâm điều khiển tinh vi nhiều khí vật hoặc thi triển song hành nhiều Hồn kỹ, rào cản khi tiến tới Thần Nguyên Cảnh hay linh thức hóa thần mỏng đi đáng kể."},"Hóa giải":null,"Tử kiếp":null,"Tương khắc":["Tâm Ma Phệ Hồn","Tà Niệm Đoạt Xá"],"Văn phong":"Một niệm thu biển lớn, Thức hải rộng tựa trời."},{"Tên gọi":"Cơ Quan Toán Tận","Phẩm cấp":"Đỏ","Hạng mục":"Tâm tính","Phù hợp":["Dùng chung"],"Giới thiệu":"Thành phủ mưu lược thâm trầm, giỏi bày ám cục mượn thế kiềm chế quần hùng","Hiệu quả":"Khi trù tính mai phục, dụ địch vào sâu hay ứng xử giữa hoàng thất tông môn, luôn sớm nhìn ra mối họa ngầm và chuẩn bị sẵn hậu chiêu; bày cục thành thế thường lấy quân bài yếu bẩy các thế lực lớn tự tiêu hao lẫn nhau, mượn đao phá cục mà chẳng vướng nhân quả.","Cái giá":null,"Tấn giai":{"Điều kiện":"Không dựa vũ lực nghiền ép, chỉ bằng trí mưu làm tan rã một đại cục của cường địch","Tên sau tấn giai":"Chấp Kỳ Thiên Hạ","Hiệu quả sau tấn giai":"Nhìn thấu điểm yếu lòng người cùng lợi hại thế lực rõ như xem chỉ tay, mỗi nước cờ hạ xuống đều ép đối thủ vào tử địa tiến thoái lưỡng nan; đối mặt liên hoàn âm mưu của kẻ khác cũng cực khó bị che mắt hoàn toàn."},"Hóa giải":null,"Tử kiếp":null,"Tương khắc":[],"Văn phong":"Thiên hạ thảy bàn cờ, chúng sinh phần lớn bước trong tính toán."},{"Tên gọi":"Thương Hải Thông Thần","Phẩm cấp":"Đỏ","Hạng mục":"Cơ duyên","Phù hợp":["Dùng chung"],"Giới thiệu":"Giám bảo sinh tài bách chiến bách thắng, lấy tài lực hùng hậu khuấy động tài nguyên","Hiệu quả":"Trực giác về giá cả kỳ trân, kim loại hiếm và Hồn cốt cực chuẩn, thường mua hời được trân tài ở chợ đen và đấu giá hội; tuyến buôn qua tay lời lãi hậu hĩnh, lo liệu tài nguyên tu luyện, chế tạo khí vật và mua chuộc tình báo tuyệt mật chưa từng túng thiếu.","Cái giá":null,"Tấn giai":{"Điều kiện":"Nhờ tài phú và thương mạch chi phối huyết mạch tài nguyên chiến lược của một thành hoặc một tông môn","Tên sau tấn giai":"Phú Khả Địch Quốc","Hiệu quả sau tấn giai":"Mạng lưới thương nghiệp trải khắp yếu xung đại lục, bất kỳ kỳ dược, kim loại hiếm hay tình báo tuyệt mật nào đều có thể vung tiền mở đường mua được, còn có thể lấy tài lực tài trợ thế lực đỉnh cấp hoặc mời cường giả ra tay."},"Hóa giải":null,"Tử kiếp":null,"Tương khắc":["Tán Tài Đồng Tử"],"Văn phong":"Dòng vàng chảy tới đâu, kỳ trân tự gõ cửa."},{"Tên gọi":"Tá Thế Hóa Lực","Phẩm cấp":"Đỏ","Hạng mục":"Tâm tính","Phù hợp":["Hồn sư nhân loại"],"Giới thiệu":"Chiêu thức tròn chuyển như nước, giỏi triệt kình lực thô bạo và dẫn chiêu địch phản phệ","Hiệu quả":"Khi đối mặt thế công mãnh liệt hay trọng khí giáng xuống, có thể trút bỏ chuẩn xác hơn ba thành xung kích và thuận thế dẫn lệch chiêu địch; trong giao đấu dây dưa liên miên, mỗi lần hóa giải một đòn trọng kích thì độ xuyên thấu và chuẩn xác của đòn phản kích kế tiếp lại tăng theo.","Cái giá":null,"Tấn giai":{"Điều kiện":"Lấy nhu thắng cương chính diện đánh bại kình địch hệ Cường Công cao hơn một hoàn trở lên","Tên sau tấn giai":"Tứ Lượng Bạt Thiên Cân","Hiệu quả sau tấn giai":"Triệt lực phản kích xuất thần nhập hóa, thậm chí có thể làm chệch hướng Hồn kỹ tầm xa hoặc tia xạ đồng giai dội ngược về trận địch, khiến kình địch hệ Cường Công ném chuột sợ vỡ bình, càng đánh càng túng."},"Hóa giải":null,"Tử kiếp":null,"Tương khắc":[],"Văn phong":"Mặc ngươi sức nặng ngàn cân, vào thái cực của ta thảy hóa thành gió."},{"Tên gọi":"Tiềm Ảnh Vô Tung","Phẩm cấp":"Đỏ","Hạng mục":"Thể chất","Phù hợp":["Dùng chung"],"Giới thiệu":"Thu liễm hơi thở giấu hình trời ban, ẩn nấp thám thính và độn tẩu xứng danh tuyệt kỹ","Hiệu quả":"Khi chủ động thu liễm Hồn lực và sát khí, cường giả cao hơn một hai tiểu giai cùng đại tầng bậc cũng khó phát giác tung tích; mượn bóng tối, cây cỏ hoặc đám đông thoát thân cực khó bị khóa định truy tung, đòn đầu tập kích ngầm ắt mang ưu thế bất ngờ phá phòng.","Cái giá":null,"Tấn giai":{"Điều kiện":"Lẻn vào trọng địa cốt lõi ngay dưới mí mắt cường địch cấp Phong Hào hoặc đồng giai rồi toàn thân rút lui","Tên sau tấn giai":"Vô Ảnh Vô Tướng","Hiệu quả sau tấn giai":"Thân hình khí tức hòa làm một với môi trường, quét dò tinh thần thông thường và pháp trận cảnh giới khó phát báo động; thoát chiến vài hơi thở là xóa sạch dấu vết, hệ Mẫn Công đỉnh cấp cũng khó lần ra hướng đi."},"Hóa giải":null,"Tử kiếp":null,"Tương khắc":["Sát Khí Ngoại Lộ","Chúng Tinh Phủng Nguyệt"],"Văn phong":"Đến vô ảnh, đi vô trần, chỉ lưu bóng rỗng kinh hồn địch."},{"Tên gọi":"Hóa Hình Ẩn Tức","Phẩm cấp":"Tím","Hạng mục":"Huyết mạch","Phù hợp":["Hồn thú"],"Giới thiệu":"Hóa hình trùng tu thú khí thu liễm sạch sẽ, khó bị Phong Hào Đấu La liếc mắt nhìn thấu","Hiệu quả":"Khi Hồn thú Hóa hình hành tẩu nhân thế, Phong Hào Đấu La thông thường nếu không áp sát dò xét sâu cực khó phát hiện chân thân Hồn thú; giai đoạn trùng tu tự ngưng Hồn hoàn có căn cơ dày dặn hơn, lại khó kích động bản năng cảnh giác của kẻ săn hồn nhân loại.","Cái giá":null,"Tấn giai":{"Điều kiện":"Trong trạng thái Hóa hình bình yên đột phá kỳ thành thục bảy hoàn mà chưa từng lộ chân thân","Tên sau tấn giai":"Nhân Thú Vô Gian","Hiệu quả sau tấn giai":"Trừ Cực Hạn Đấu La cầm bí bảo áp sát kiểm nghiệm hoặc Thần chỉ ra, thế gian chẳng ai phân biệt được xuất thân Hồn thú; khi trùng tu cận kề kỳ hóa thần cấp chín mươi có thể sớm gọi về một phần căn cơ bản thể."},"Hóa giải":null,"Tử kiếp":null,"Tương khắc":["Thú Huyết Chiêu Thú","Sát Khí Ngoại Lộ"],"Văn phong":"Trút sạch vảy lông vào hồng trần, ai hay chúa tể rừng sâu thuở xưa."},{"Tên gọi":"Thú Vực Thiên Thành","Phẩm cấp":"Tím","Hạng mục":"Huyết mạch","Phù hợp":["Hồn thú"],"Giới thiệu":"Thân hợp địa lợi núi biển nguyên sinh, tác chiến sân nhà uy thế đại tăng","Hiệu quả":"Khi ở trong môi trường nguyên sinh phù hợp thuộc tính bản thân (rừng rậm, Cực Bắc, biển sâu, núi lửa...), hồi phục Hồn lực và tốc độ đại tăng, uy lực kỹ năng Hồn thú bản mệnh tăng khoảng hai thành, lại dễ sớm chạm tới ngưỡng cửa Lĩnh vực Hồn thú hơn.","Cái giá":null,"Tấn giai":{"Điều kiện":"Đánh lui hoặc chém giết một cường địch cấp Phong Hào xông vào lãnh địa ngay tại sân nhà nguyên sinh","Tên sau tấn giai":"Thương Hải Tang Điền","Hiệu quả sau tấn giai":"Có thể dẫn dắt nguyên khí địa mạch trong chu vi trăm trượng để tinh chỉnh cục bộ môi trường, dẫu rời khỏi sào huyệt nguyên sinh tác chiến vẫn có thể giữa không trung tạo nên một sân nhà phiên bản rút gọn có lợi cho bản thân."},"Hóa giải":null,"Tử kiếp":null,"Tương khắc":[],"Văn phong":"Một cỏ một cây thảy cánh tay ta, nghìn dặm sơn hà làm khiên chắn ta."},{"Tên gọi":"Thần Thức Động Vi","Phẩm cấp":"Tím","Hạng mục":"Tâm tính","Phù hợp":["Thần chỉ"],"Giới thiệu":"Thần thức ngưng tơ dò xét kín đáo, khó chọc giận cường giả đồng giai","Hiệu quả":"Thần thức trinh sát từ xa mảnh mai không tiếng động, Thần chỉ hoặc Chuẩn Thần đồng giai cực khó phát giác sự dò xét mà coi là khiêu khích; đặc biệt nhạy bén với khe nứt không gian, sát trận ẩn giấu và sự bất hợp lý nhỏ nhặt của thân phận ngụy trang, thường phòng bị ám toán trước một bước.","Cái giá":null,"Tấn giai":{"Điều kiện":"Nhờ Thần thức dò xét ngầm hóa giải trước một lần mai phục tuyệt sát do cường địch đồng giai bày ra","Tên sau tấn giai":"Minh Sát Thu Hào","Hiệu quả sau tấn giai":"Thần thức như sợi tơ xuyên thấu tầng tầng che chắn, vừa có thể khóa chặt chuẩn xác điểm yếu cùng hư thực Hồn Hạch phe địch, vừa có thể truyền tin không tiếng động ngoài trăm dặm mà không bị kẻ khác nghe trộm."},"Hóa giải":null,"Tử kiếp":null,"Tương khắc":["Sát Khí Ngoại Lộ"],"Văn phong":"Sợi tơ lướt nghìn dặm, lặng lẽ thấu chân tướng."},{"Tên gọi":"Bách Độc Bất Xâm","Phẩm cấp":"Tím","Hạng mục":"Thể chất","Phù hợp":["Dùng chung"],"Giới thiệu":"Kinh mạch kỳ dị, kịch độc và mê yên phàm tục khó lòng tổn thương phế phủ","Hiệu quả":"Khi gặp kịch độc, mê yên, dược tề tê liệt hoặc hồn kỹ hệ độc không phải cấp Thần, độc tính suy giảm mạnh và dễ tự bức xuất ra ngoài; thường ngày tiếp xúc độc thảo hay luyện chế độc khí không tự thương tổn bản thân, thậm chí có thể mượn vi độc tôi luyện khí huyết.","Cái giá":null,"Tấn giai":{"Điều kiện":"Nuốt vào hoặc trực diện gánh chịu một loại kịch độc cấp Phong Hào rồi luyện hóa thành công cho bản thân sử dụng","Tên sau tấn giai":null,"Hiệu quả sau tấn giai":"Chí độc phàm tục ngược lại hóa thành thuốc bổ; khi trúng kịch độc không những vô thương mà còn có thể tạm gắn dư độc lên hồn kỹ hoặc khí vật của bản thân để đáp trả đối thủ, khiến Phong Hào Đấu La hệ độc bó tay hết cách."},"Hóa giải":null,"Tử kiếp":null,"Tương khắc":["Độc Mạch Phản Phệ"],"Văn phong":"Rượu độc vào họng tựa sương thanh, ngũ độc gặp ta tự tiêu tan."},{"Tên gọi":"Thiên Sinh Thần Lực","Phẩm cấp":"Tím","Hạng mục":"Thể chất","Phù hợp":["Hồn sư nhân loại","Hồn thú"],"Giới thiệu":"Gân cốt trầm hùng, chưa vận hồn lực đã mang vĩ lực nứt đá lở non","Hiệu quả":"Khí lực thuần túy và sức bùng nổ của nhục thân vượt xa đồng giai; cận chiến chém giết, vung trọng khí hay ngạnh kháng Hồn sư cường công đều nắm chắc thượng phong; dẫu rơi vào cảnh hồn lực cạn kiệt hoặc bị cấm kỹ, vẫn có thể dựa vào man lực xé toạc khe hở huyết chiến phá vây.","Cái giá":null,"Tấn giai":{"Điều kiện":"Không dựa tăng phúc hồn kỹ, chỉ dùng khí lực nhục thân chính diện áp chế Hồn sư cường công cao hơn một hoàn","Tên sau tấn giai":null,"Hiệu quả sau tấn giai":"Giơ tay nhấc chân ẩn chứa kình lực ngàn cân sụp đổ, vòng bảo hộ hồn lực và giáp cứng thông thường khó lòng đỡ nổi; khi giáp lá cà đọ sức có thể trực tiếp chấn tán hồn kỹ cường công đang tụ lực của đối thủ."},"Hóa giải":null,"Tử kiếp":null,"Tương khắc":["Bệnh Cốt Chi Ly"],"Văn phong":"Một lực phá mười khéo, vạn xảo khó địch sức ngàn cân."},{"Tên gọi":"Hồn Kỹ Tinh Vi","Phẩm cấp":"Tím","Hạng mục":"Tâm tính","Phù hợp":["Hồn sư nhân loại"],"Giới thiệu":"Thu phóng hồn kỹ cực kỳ tinh tế, tiết kiệm sức, tăng hiệu quả và giỏi phân tâm biến hóa","Hiệu quả":"Khi thi triển hồn kỹ tiêu hao hồn lực giảm khoảng hai thành, ra chiêu nhanh hơn và có thể vi chỉnh quỹ đạo giữa chừng; tu tập phân tâm khống chế, nối chiêu hồn kỹ và tự sáng tạo hồn kỹ tiến bộ thần tốc, thực chiến hiếm khi phí phạm hồn lực dư thừa.","Cái giá":null,"Tấn giai":{"Điều kiện":"Trong trận đối quyết chính thức sáng tạo và tung thành công một thức hồn kỹ tự sáng tạo khiến đồng giai kinh diễm","Tên sau tấn giai":"Kỹ Cận Hồ Đạo","Hiệu quả sau tấn giai":"Có thể dung hợp vô thanh hai thức hồn kỹ hoàn thấp để phát tức thì, tạo nên kỳ hiệu phức hợp ngoài sức tưởng tượng; hồn kỹ từ hồn hoàn niên hạn thấp sau khi được phân giải tinh vi thì đến giai đoạn Phong Hào vẫn hữu dụng."},"Hóa giải":null,"Tử kiếp":null,"Tương khắc":["Hồn Lực Lậu Đẩu"],"Văn phong":"Trong khoảng hào ly thấy càn khôn, một phần hồn lực dùng thành hai."},{"Tên gọi":"Đoán Thể Như Cương","Phẩm cấp":"Tím","Hạng mục":"Thể chất","Phù hợp":["Hồn sư nhân loại","Hồn thú"],"Giới thiệu":"Da màng gân cốt tựa huyền thiết, sở trường chịu đòn nặng và huyết chiến trường kỳ","Hiệu quả":"Phòng ngự vật lý và khả năng kháng chấn động tăng mạnh, hứng chịu đòn cường công đồng giai hoặc dư ba oanh kích rất khó tổn thương tạng phủ; sau trọng thương tốc độ cầm máu nối xương vượt xa người thường, cực kỳ thích hợp làm tuyến đầu gánh hỏa lực chính diện.","Cái giá":null,"Tấn giai":{"Điều kiện":"Chính diện hứng trọn ba chiêu tuyệt kỹ đồng giai mà vẫn sừng sững không ngã rồi lật ngược đánh bại đối thủ","Tên sau tấn giai":"Kim Cương Bất Hoại","Hiệu quả sau tấn giai":"Khoảnh khắc trúng đòn, hồn lực ngoài da tự động ngưng thuẫn triệt lực, lợi nhận xuyên giáp thông thường khó lòng phá phòng; mang ngoại thương nhẹ hoặc vừa thì động tác và chiến lực hầu như không bị ảnh hưởng."},"Hóa giải":null,"Tử kiếp":null,"Tương khắc":["Bệnh Cốt Chi Ly"],"Văn phong":"Đao kiếm chạm thân vang tiếng thép, một thân thiết cốt ngạo giữa mênh mông."},{"Tên gọi":"Khí Trận Kỳ Tài","Phẩm cấp":"Tím","Hạng mục":"Tâm tính","Phù hợp":["Hồn sư nhân loại"],"Giới thiệu":"Tinh thông cơ quan trận văn, tu tập ám khí, hồn đạo khí và đấu khải hiệu quả gấp bội","Hiệu quả":"Khi khắc họa pháp trận cốt lõi, cải tạo hồn đạo khí, chế tạo lắp ráp ám khí hoặc rèn giũa linh kiện đấu khải, cơ giáp, tỷ lệ hư hỏng thất bại giảm mạnh còn hiệu suất tăng gấp đôi; thực chiến điều khiển nhiều khí vật cùng lúc vô cùng thuần thục, dễ nhìn thấu điểm yếu khí vật của địch.","Cái giá":null,"Tấn giai":{"Điều kiện":"Tự tay chế tạo được khí vật hoặc linh kiện tinh lương vượt cấp số hoàn hiện tại của bản thân một bậc","Tên sau tấn giai":"Trận Văn Thông Linh","Hiệu quả sau tấn giai":"Tiện tay điều chỉnh liền khiến uy năng ám khí, hồn đạo khí hay cơ giáp trong tay tạm thời tăng lên một bậc; đối mặt phòng tuyến khí trận của địch chỉ liếc mắt đã khóa chặt tiết điểm cốt lõi để phá giải."},"Hóa giải":null,"Tử kiếp":null,"Tương khắc":[],"Văn phong":"Một nét khắc linh văn, tử vật hóa thần phong."},{"Tên gọi":"Xảo Thiệt Như Hoàng","Phẩm cấp":"Tím","Hạng mục":"Tâm tính","Phù hợp":["Dùng chung"],"Giới thiệu":"Ngôn từ sắc bén viên dung, đàm phán, ly gián hay thoát thân đều nhờ tài ăn nói","Hiệu quả":"Khi giao thiệp với quyền quý, tông chủ hay thế lực đối địch, rất dễ đánh trúng tử huyệt lợi ích buộc đối phương nhượng bộ; rơi vào vòng vây thẩm vấn vẫn dựa vào lời lẽ kín kẽ không kẽ hở để câu giờ, chuyển hướng nghi kỵ, thậm chí kích động nội bộ địch xâu xé nhau.","Cái giá":null,"Tấn giai":{"Điều kiện":"Chỉ bằng khẩu tài sắc bén làm tan rã một cuộc vây tiễu liên thủ của nhiều thế lực nhắm vào phe mình","Tên sau tấn giai":null,"Hiệu quả sau tấn giai":"Lên tiếng nơi công khai tự mang sức thuyết phục nhiếp người, chỉ dăm ba câu đã có thể xoay chuyển dư luận, làm rã sĩ khí phe địch, trong các cuộc điều đình giữa những đại thế lực luôn giành được phần lợi béo bở nhất."},"Hóa giải":null,"Tử kiếp":null,"Tương khắc":["Chúng Bội Thân Ly"],"Văn phong":"Ba tấc lưỡi không sờn, thắng cả mười vạn binh."},{"Tên gọi":"Lâm Nguy Bất Loạn","Phẩm cấp":"Tím","Hạng mục":"Tâm tính","Phù hợp":["Dùng chung"],"Giới thiệu":"Núi sập trước mặt sắc không đổi, giữa tử cục đầu óc càng thêm thanh minh","Hiệu quả":"Khi bất ngờ bị đánh lén, thú triều bao vây hoặc địch đông ta ít tuyệt đối không hoảng loạn, giác quan lập tức trầm tĩnh, trong chớp mắt chọn ra lộ tuyến né tránh và phá cục ổn thỏa nhất; các nhiễu loạn tinh thần dạng hù dọa uy áp mất phần lớn tác dụng với nhân vật chính.","Cái giá":null,"Tấn giai":{"Điều kiện":"Trong hiểm cục toàn đội rối loạn, một mình giữ vững trận tuyến và dẫn đội phá vây","Tên sau tấn giai":null,"Hiệu quả sau tấn giai":"Trong tuyệt cảnh tốc độ phản ứng của bản thân tăng vọt rõ rệt, khí độ trầm ổn còn giúp đồng đội bên cạnh không tan rã, khiến đòn gây áp lực tâm lý và chiến thuật dương đông kích tây của cường địch hoàn toàn vô hiệu."},"Hóa giải":null,"Tử kiếp":null,"Tương khắc":[],"Văn phong":"Khi sóng dữ vỗ bờ, chỉ đèn tâm ta chẳng lay."},{"Tên gọi":"Đan Dược Lương Tướng","Phẩm cấp":"Tím","Hạng mục":"Cơ duyên","Phù hợp":["Dùng chung"],"Giới thiệu":"Nhìn cỏ biết tính, dùng thuốc hay thực bổ đều khử tạp tăng hiệu","Hiệu quả":"Liếc mắt nhận ra tuổi thuốc và dược tính tương khắc của thảo dược, tuyệt đối không uống nhầm độc thảo hay mua phải thuốc giả; khi dùng đan dược trị thương hồi khí hoặc hồn kỹ hệ thực phẩm, thời gian phát huy rút ngắn một nửa và lượng hồi phục tăng thêm khoảng ba thành.","Cái giá":null,"Tấn giai":{"Điều kiện":"Dùng dược thạch hoặc thuật thực bổ cứu sống tính mạng một cường giả đang hấp hối","Tên sau tấn giai":"Dược Vương Thánh Thủ","Hiệu quả sau tấn giai":"Có thể tùy địa lấy nguyên liệu điều chế bí dược giải độc, cố bản và trị thương hiệu quả cao, ngay cả nội thương ám tật mà y sư thường bó tay cũng nhổ bỏ dần được, khiến cường giả khắp nơi cam lòng mang ân tình."},"Hóa giải":null,"Tử kiếp":null,"Tương khắc":["Độc Mạch Phản Phệ"],"Văn phong":"Thuốc hay vốn đắng miệng, vào bụng người hết thảy hóa xuân."},{"Tên gọi":"Tật Phong Lược Ảnh","Phẩm cấp":"Tím","Hạng mục":"Thể chất","Phù hợp":["Dùng chung"],"Giới thiệu":"Thân pháp linh động mau lẹ, đoạt tiên cơ và bôn tập vạn dặm đều xuất chúng","Hiệu quả":"Tốc độ di chuyển, bùng nổ đổi hướng và đằng na trên không nhanh hơn hẳn đồng giai, khai chiến phần lớn đoạt được tiên thủ; bôn tập đường dài hay rút lui khẩn cấp tốn ít sức hơn, hồn kỹ khống chế phạm vi thông thường rất khó vây khốn chặt nhân vật chính.","Cái giá":null,"Tấn giai":{"Điều kiện":"Không mượn ngoại vật, chính diện cắt đuôi cuộc truy sát của cường giả hệ mẫn công cao hơn mình một hoàn","Tên sau tấn giai":"Súc Địa Thành Thốn","Hiệu quả sau tấn giai":"Né tránh cự ly ngắn gần như chỉ còn tàn ảnh, giao phong rất dễ vòng ra điểm mù thị giác của cường địch để tập kích bất ngờ; chiến cục bất lợi chỉ cần không gian chưa bị phong tỏa hoàn toàn thì có tám phần nắm chắc toàn thân rút lui."},"Hóa giải":null,"Tử kiếp":null,"Tương khắc":["Bệnh Cốt Chi Ly"],"Văn phong":"Gió vừa nổi nơi ngọn bèo xanh, thân đã vượt qua trùng non."},{"Tên gọi":"Thế Gia Để Uẩn","Phẩm cấp":"Tím","Hạng mục":"Cơ duyên","Phù hợp":["Hồn sư nhân loại"],"Giới thiệu":"Thừa hưởng di trạch ẩn mạch cổ tộc, thông hiểu bí văn và giữ lại ám tuyến năm xưa","Hiệu quả":"Thông thuộc quy củ các đại tông môn, điểm yếu bí mật của thế lực và truyền thuyết cổ bí cảnh, chu toàn với tầng lớp cao không dễ lộ sơ hở; mỗi khi nguy cấp hoặc khan hiếm vật tư quý, có thể tìm lại nhân mạch cũ ở đại thành để ngầm móc nối thu xếp.","Cái giá":null,"Tấn giai":{"Điều kiện":"Chỉnh hợp mạch cũ dệt nên mạng lưới tình báo bí mật đủ sức ảnh hưởng cả một quốc gia","Tên sau tấn giai":"Quyền Khuynh Ám Mạc","Hiệu quả sau tấn giai":"Gió lay cỏ động trong thiên hạ phần lớn đều lọt tai trước ba ngày, giao dịch ngầm và động tĩnh phục binh của các thế lực khó thoát tai mắt, hành sự hạ cờ luôn đi trước người một bước."},"Hóa giải":null,"Tử kiếp":null,"Tương khắc":["Chúng Bội Thân Ly"],"Văn phong":"Bóng xưa trăm năm chung đỉnh phú quý, hóa thành vài quân cờ ngầm trong tay áo."},{"Tên gọi":"Linh Mâu Đỗng Sát","Phẩm cấp":"Tím","Hạng mục":"Thể chất","Phù hợp":["Dùng chung"],"Giới thiệu":"Thị lực thanh minh nhạy bén, giỏi quan sát quỹ tích hồn lực và sơ hở ngụy trang","Hiệu quả":"Ban đêm nhìn vật rõ ràng, bắt cực chuẩn quỹ đạo tốc độ cao, đường bay ám khí và thần sắc nhỏ nhặt; giao đấu vài hiệp đã nắm rõ thói quen vận chuyển hồn lực cùng tiết điểm tụ lực của đối thủ, nâng cao mạnh độ chuẩn xác khi né tránh và phản kích.","Cái giá":null,"Tấn giai":{"Điều kiện":"Không có phụ trợ hệ tinh thần, chỉ dựa vào nhãn lực khám phá tuyệt mệnh sát chiêu của cường địch ẩn nấp","Tên sau tấn giai":"Phá Vọng Kim Đồng","Hiệu quả sau tấn giai":"Có thể nhìn xuyên huyễn tượng thông thường, sương mù và dịch dung ngụy trang, nhìn thẳng hư thực hồn hạch cùng chỗ mỏng yếu trên hộ tráo của cường địch, bắn tỉa tầm xa hay điểm huyệt phá phòng chuẩn xác kinh người."},"Hóa giải":null,"Tử kiếp":null,"Tương khắc":[],"Văn phong":"Đôi mắt tựa nước thu, một ánh nhìn thấu mười tầng sa."},{"Tên gọi":"Nguyên Tố Thân Hòa","Phẩm cấp":"Tím","Hạng mục":"Huyết mạch","Phù hợp":["Dùng chung"],"Giới thiệu":"Được nguyên tố thiên địa ưu ái sâu sắc, công thủ đồng thuộc tính như cá gặp nước","Hiệu quả":"Khi thi triển công thủ nguyên tố thuộc tính chính có thể dẫn dụ nguyên tố tự do trong thiên địa tăng phúc uy năng khoảng hai thành, đồng thời sát thương chịu từ chiêu thức đồng thuộc tính của địch giảm rõ rệt; tại khí hậu hay địa hình phù hợp, hồn lực hồi phục đặc biệt nhanh chóng.","Cái giá":null,"Tấn giai":{"Điều kiện":"Đẩy ngộ tính thuộc tính chính của bản thân lên ngưỡng cửa cận kề thuộc tính cực hạn","Tên sau tấn giai":"Nguyên Tố Chi Chủ","Hiệu quả sau tấn giai":"Khi giao chiến có thể cướp đoạt năng lượng tự do đồng thuộc tính do địch phóng thích trên chiến trường để phản bổ bản thân; hồn kỹ của cường địch đồng thuộc tính chưa đạt cực hạn trước mặt nhân vật chính đều bị giảm mạnh uy năng."},"Hóa giải":null,"Tử kiếp":null,"Tương khắc":["Vị Diện Yếm Khí","Huyết Mạch Bài Xích"],"Văn phong":"Thiên địa vạn tượng tự hô ứng, giơ tay đều là linh khí đồng nguyên."},{"Tên gọi":"Chúng Tinh Phủng Nguyệt","Phẩm cấp":"Tím","Hạng mục":"Mệnh cách","Phù hợp":["Dùng chung"],"Giới thiệu":"Phong thái rạng ngời, sức hút tự nhiên tốt, nơi công khai rất dễ nổi bật xuất chúng","Hiệu quả":"Khi tham gia đại tỉ, khảo hạch, yến tiệc hoặc mới bước vào vòng giao tế mới, lời nói việc làm rất dễ chiếm thiện cảm của sư trưởng, giám khảo và đồng bối; mọi người thường suy đoán nhân vật chính theo chiều hướng tốt, danh vọng thế lực tăng cực nhanh, lỗi nhỏ thường được khoan dung.","Cái giá":null,"Tấn giai":{"Điều kiện":"Đoạt giải nhất tại thịnh hội hoặc đại tái được toàn đại lục chú mục, giành trọn sự kính ngưỡng của vạn người","Tên sau tấn giai":"Vạn Chúng Quy Vọng","Hiệu quả sau tấn giai":"Thanh danh truyền khắp đại lục, đi tới đâu cũng được lễ ngộ, tiểu nhân tầm thường chẳng dám làm khó ra mặt; khi lên tiếng hiệu triệu, tuấn kiệt đồng bối và hào cường địa phương phần nhiều đều nể vài phần mặt mũi."},"Hóa giải":null,"Tử kiếp":null,"Tương khắc":["Chúng Bội Thân Ly","Sát Khí Ngoại Lộ","Chúng Nộ Công Địch","Huyết Trái Nan Thường","Tiềm Ảnh Vô Tung","Thần Uy Liễm Trần"],"Văn phong":"Nơi quần anh hội tụ, ánh nhìn luôn bất giác đổ dồn lên một thân ngươi."},{"Tên gọi":"Tá Hoa Hiến Phật","Phẩm cấp":"Tím","Hạng mục":"Cơ duyên","Phù hợp":["Dùng chung"],"Giới thiệu":"Giỏi quan sát cường địch tranh đấu, giữa hỗn chiến luôn khéo tay ngư ông đắc lợi","Hiệu quả":"Khi bị cuốn vào hỗn chiến nhiều thế lực hoặc cuộc tranh đấu giữa hồn thú, rất dễ liếc thấy trọng bảo không người trông coi, con mồi trọng thương hay mật đạo rút lui; sau khi tiện tay ngư ông đắc lợi hiếm khi bị hai bên thắng bại phát hiện ghi hận ngay lập tức.","Cái giá":null,"Tấn giai":{"Điều kiện":"Ba lần toàn thân rút lui khỏi hỗn chiến giữa nhiều cường địch và mang đi chiến lợi phẩm cốt lõi","Tên sau tấn giai":"Duật Bạng Đắc Lợi","Hiệu quả sau tấn giai":"Bẩm sinh đánh hơi được khe hở trong cuộc đấu trí giữa các thế lực, thường dùng cái giá cực nhỏ kích động các phe đối địch sớm khai chiến, còn mình đứng sau màn ung dung thu tài nguyên và ân tình."},"Hóa giải":null,"Tử kiếp":null,"Tương khắc":["Sát Khí Ngoại Lộ"],"Văn phong":"Hai hổ tranh núi máu chưa khô, đã có người cười nhận tàn trân."},{"Tên gọi":"Nghịch Cảnh Thối Hồn","Phẩm cấp":"Tím","Hạng mục":"Tâm tính","Phù hợp":["Hồn sư nhân loại","Hồn thú"],"Giới thiệu":"Ở trong tuyệt địa áp lực cao càng gặp trắc trở càng dũng mãnh, hiệu suất khổ tu vượt hơn ngày thường","Hiệu quả":"Khi tu luyện trong trọng lực trường, nơi cực hàn nắng gắt, uy áp cao giai hay tuyệt địa khổ tu, chẳng những sức chịu đựng tăng gấp đôi mà hiệu suất tinh lọc và mài giũa hồn lực còn cao hơn ngày thường năm thành; sau khi chịu đả kích thảm bại tâm khí không suy mà ngược lại tăng lên.","Cái giá":null,"Tấn giai":{"Điều kiện":"Khổ tu nơi tuyệt địa cực đoan hơn một năm rồi liên tiếp phá bình cảnh xuất quan","Tên sau tấn giai":"Bách Luyện Thành Cương","Hiệu quả sau tấn giai":"Mọi hoàn cảnh chuyển xấu, ngoại lực áp chế hay thí luyện phong cấm tu vi đều khó khuất phục ý chí chiến đấu của nhân vật chính, trái lại không ngừng hóa thành nền tảng hùng hậu; ngày phá phong xuất quan chiến lực ắt tăng vọt."},"Hóa giải":null,"Tử kiếp":null,"Tương khắc":["Tâm Ma Phệ Hồn"],"Văn phong":"Gió tuyết đè tùng xanh, càng bị ép cong sống lưng càng sừng sững."},{"Tên gọi":"Linh Dược Tầm Tung","Phẩm cấp":"Vàng","Hạng mục":"Cơ duyên","Phù hợp":["Hồn thú"],"Giới thiệu":"Khứu giác nhạy bén, rừng rậm khe sâu dễ tìm kỳ hoa dị thảo và linh tuyền","Hiệu quả":"Khi băng qua hoang dã, rừng rậm hay biển sâu, trong vòng trăm trượng hễ có linh thảo từ trăm năm trở lên, thiên tài địa bảo hoặc mắt linh tuyền liền sinh cảm ứng rõ rệt; lúc hái lượm cũng đánh hơi trước được hồn thú thủ hộ và độc chướng thiên nhiên.","Cái giá":null,"Tấn giai":{"Điều kiện":"Dựa vào bản năng tìm được rồi thủ hộ hoặc luyện hóa một gốc tiên thảo hiếm thế vạn năm","Tên sau tấn giai":"Bách Thảo Linh Tị","Hiệu quả sau tấn giai":"Phạm vi cảm ứng mở rộng tới vài dặm, phân biệt được độ chín của dược thảo và vật cộng sinh tương sinh, ngay cả khi lẻn vào vườn thuốc nhân loại hay sâu trong bí tàng cũng chỉ thẳng được gốc trân quý nhất."},"Hóa giải":null,"Tử kiếp":null,"Tương khắc":["Xui Xẻo Quấn Thân"],"Văn phong":"U lan thung sâu chẳng ai hay, một làn gió mát sớm vào mũi."},{"Tên gọi":"Hương Hỏa Thường Tục","Phẩm cấp":"Vàng","Hạng mục":"Cơ duyên","Phù hợp":["Thần chỉ"],"Giới thiệu":"Hạ giới còn lưu miếu cũ di dân, hương hỏa mỏng manh kéo dài không dứt","Hiệu quả":"Dẫu ẩn thế hay bị bài xích, nhân gian vẫn còn lác đác tín đồ và cổ tộc ngầm thờ phụng; cách vài ngày lại có một tia niệm lực hương hỏa mỏng manh hồi lưu, giúp nhân vật chính giữ vững căn cơ thần lực và giảm bớt tiêu hao khi lưu lại nhân gian lâu dài.","Cái giá":null,"Tấn giai":{"Điều kiện":"Chấn hưng lại một tòa thần điện hiển hách nơi hạ giới và khiến muôn dân thành tâm kính phụng","Tên sau tấn giai":"Hương Hỏa Đỉnh Thịnh","Hiệu quả sau tấn giai":"Tín ngưỡng hồi lưu tăng vọt gấp bội, ngày thường thần lực dồi dào không lo, lúc nguy cấp còn có thể thấu chi hương hỏa tích lũy để lập tức bù lại ba thành thần lực, giải nguy cấp bách."},"Hóa giải":null,"Tử kiếp":null,"Tương khắc":["Thần Vị Sinh Liệt","Chúng Bội Thân Ly"],"Văn phong":"Miếu nát non hoang một nén hương, vẫn vấn vương muôn sợi tình nhân gian."},{"Tên gọi":"Minh Tưởng Tĩnh Tâm","Phẩm cấp":"Vàng","Hạng mục":"Tâm tính","Phù hợp":["Hồn sư nhân loại","Hồn thú"],"Giới thiệu":"Nhập định cực nhanh, chợ ồn hay hoang dã đều có thể yên ổn tu tập hồn lực","Hiệu quả":"Bất kể đang ở nơi xe ngựa ồn ã hay màn trời chiếu đất nơi hoang dã đều có thể lập tức nhập định; hiệu suất tu luyện hồn lực thường ngày hoặc tích lũy niên hạn tu vi tăng khoảng hai thành, lại thêm điều tức ban đêm thay thế giấc ngủ hồi phục tinh lực tốt hơn.","Cái giá":null,"Tấn giai":{"Điều kiện":"Tĩnh tâm khổ tu liên tiếp vượt qua hai cửa ải lớn mười cấp hoặc ngưỡng lớn vạn năm","Tên sau tấn giai":"Tâm Như Chỉ Thủy","Hiệu quả sau tấn giai":"Giữa lúc đi đứng nằm ngồi hồn lực đều âm thầm tự chuyển tăng nhẹ, hầu như chẳng kén tĩnh thất vẫn bế quan hiệu quả cao, khi xung kích đại bình cảnh tâm thần vững vàng khó bị rối loạn khí tức."},"Hóa giải":null,"Tử kiếp":null,"Tương khắc":["Dĩ Chiến Dưỡng Đạo"],"Văn phong":"Dựng am giữa chốn nhân gian, lòng tĩnh tự chẳng nghe tiếng xe ngựa ồn."},{"Tên gọi":"Đao Đầu Thiểm Huyết","Phẩm cấp":"Vàng","Hạng mục":"Tâm tính","Phù hợp":["Dùng chung"],"Giới thiệu":"Quen chốn giang hồ hiểm ác, đánh hơi sát ý và ám toán cực kỳ nhạy bén","Hiệu quả":"Khi xung quanh có kẻ giấu sát ý, ngầm nhắm bắn hoặc giở trò vào đồ ăn thức uống, sau gáy tất sinh cảm giác lạnh lẽo cảnh báo, rất khó bị một kích lấy mạng khi hoàn toàn không phòng bị; lúc phản sát phục binh quyết đoán gọn lẹ, tuyệt không nương tay.","Cái giá":null,"Tấn giai":{"Điều kiện":"Năm lần liên tiếp nhìn thấu và phản chế các vụ ám sát chí mạng hoặc phục kích hiểm ác","Tên sau tấn giai":"Ưng Chuẩn Cảnh Giác","Hiệu quả sau tấn giai":"Trong vòng mười trượng mọi khóa chặt ác ý, tiếng động lạ từ bẫy rập hay bắn tỉa cao giai đều khiến trong lòng sớm vang chuông báo động trước vài nhịp thở, thích khách giỏi ẩn nấp cũng khó kiếm chác."},"Hóa giải":null,"Tử kiếp":null,"Tương khắc":[],"Văn phong":"Kẻ từng sống sót qua mười mũi tên lạnh, nghe gió cũng phân biệt được sát cơ."},{"Tên gọi":"Tính Toán Tỉ Mỉ","Phẩm cấp":"Vàng","Hạng mục":"Tâm tính","Phù hợp":["Dùng chung"],"Giới thiệu":"Nhãn quan quản tài kinh thương độc đáo, mua bán huy động vốn tuyệt không chịu thiệt ngầm","Hiệu quả":"Khi thu mua hồn đạo khí, dược liệu, trang bị hoặc mua tình báo, có thể nhìn thấu giá ảo để mặc cả giảm khoảng hai thành; bán ra chiến lợi phẩm và nguyên liệu hiếm cũng tìm được khách trả giá cao, tiền bạc tích lũy tăng đều đặn.","Cái giá":null,"Tấn giai":{"Điều kiện":"Nhờ giao dịch điều phối tích góp được gia sản phong hậu đủ sức mua hồn cốt vạn năm","Tên sau tấn giai":"Điểm Thạch Thành Kim","Hiệu quả sau tấn giai":"Con mắt giao dịch càng thêm sắc sảo, liếc mắt nhìn thấu giá trị ẩn giấu của khoáng liệu ít người biết và tàn khí cổ xưa, thường mua rẻ được kỳ vật chuyển tay lãi gấp đôi."},"Hóa giải":null,"Tử kiếp":null,"Tương khắc":["Tán Tài Đồng Tử"],"Văn phong":"Một đồng Kim Hồn Tệ bẻ làm đôi mà tiêu, nửa đồng mua đao, nửa đồng mua đường."},{"Tên gọi":"Thể Kiện Như Ngưu","Phẩm cấp":"Vàng","Hạng mục":"Thể chất","Phù hợp":["Dùng chung"],"Giới thiệu":"Tinh lực dồi dào, sức bền dẻo dai, bôn ba đường dài hay đánh lâu khó mệt","Hiệu quả":"Khí huyết dày dặn, thể lực sung mãn, khi gấp rút lên đường liên tục, đặc huấn hà khắc hay ác chiến giằng co rất khó kiệt sức rã rời; phong hàn bệnh vặt thông thường khó xâm phạm, vết thương nhẹ nghỉ một đêm liền hồi phục quá nửa nguyên khí.","Cái giá":null,"Tấn giai":{"Điều kiện":"Trải qua khổ huấn cực đoan hoặc huyết chiến liên ngày mà chưa từng kiệt sức ngã gục","Tên sau tấn giai":null,"Hiệu quả sau tấn giai":"Trong trường kỳ chiến, thể năng và hồn lực nối kết trơn tru; dẫu hồn lực tiêu hao quá nửa vẫn giữ vững tiết tấu công thủ cường độ cao, thời gian nghỉ ngơi hồi phục sau trận giảm một nửa so với người thường."},"Hóa giải":null,"Tử kiếp":null,"Tương khắc":["Bệnh Cốt Chi Ly","Tàn Khu Tảo Yêu"],"Văn phong":"Người ta thở dốc như ống bễ rách, ngươi mới chỉ vừa khởi động gân cốt."},{"Tên gọi":"Trưởng Bối Thiên Ái","Phẩm cấp":"Vàng","Hạng mục":"Mệnh cách","Phù hợp":["Hồn sư nhân loại"],"Giới thiệu":"Hiểu lễ nghĩa hợp nhãn duyên, tại tông môn học viện rất dễ được tiền bối chiếu cố","Hiệu quả":"Khi ở học viện, tông môn hay quân ngũ, rất dễ được đạo sư, trưởng lão và tiền bối thiên vị chăm sóc; phân bổ tài nguyên, dẫn đội săn hồn hay tiến cử lịch luyện thường nhớ đến nhân vật chính trước tiên; lỡ phạm lỗi nhỏ cũng thường được giơ cao đánh khẽ.","Cái giá":null,"Tấn giai":{"Điều kiện":"Được trưởng lão nắm thực quyền của một đại thế lực thu làm thân truyền và dốc sức bồi dưỡng","Tên sau tấn giai":"Chưởng Thượng Minh Châu","Hiệu quả sau tấn giai":"Bí tịch cốt lõi, trường tu luyện nghĩ thái và tài nguyên hộ đạo của thế lực sở tại đều nghiêng về nhân vật chính; khi ra ngoài gặp hiểm, tiền bối phía sau càng sẵn lòng đích thân ra mặt chống lưng."},"Hóa giải":null,"Tử kiếp":null,"Tương khắc":["Chúng Bội Thân Ly","Sát Khí Ngoại Lộ"],"Văn phong":"Trước mặt ngoan ngoãn ba phần cười, vật tốt trong tay áo trưởng lão tự nhiên để dành."},{"Tên gọi":"Hồn Thú Thân Hòa","Phẩm cấp":"Vàng","Hạng mục":"Mệnh cách","Phù hợp":["Hồn sư nhân loại"],"Giới thiệu":"Khí tức ôn hòa thuần tịnh, hồn thú không bạo lệ khó lòng chủ động thù địch","Hiệu quả":"Đặt chân vào nơi hồn thú tụ cư chỉ cần không tỏa sát ý, hồn thú trung hạ giai thông thường phần nhiều tự tránh đường; khi giao tiếp với hồn thú ôn thuần, ký kết khế ước hồn linh hoặc vỗ về hồn thú nóng nảy, tỷ lệ thành công và độ ăn ý tăng mạnh.","Cái giá":null,"Tấn giai":{"Điều kiện":"Lập ước thề sinh tử tin cậy lẫn nhau với một con hồn thú từ vạn năm trở lên","Tên sau tấn giai":"Vạn Linh Chi Hữu","Hiệu quả sau tấn giai":"Hồn thú theo bản năng tin tưởng thiện ý của nhân vật chính, thu nạp hồn linh cường lực hoặc cầu viện hồn thú cao giai gặp ít trở ngại hẳn, ngay cả hồn thú mười vạn năm lần đầu gặp cũng chịu nghe trước một lời."},"Hóa giải":null,"Tử kiếp":null,"Tương khắc":["Sát Khí Ngoại Lộ","Dĩ Sát Chứng Đạo"],"Văn phong":"Chẳng mang lòng săn giết, muôn linh chốn rừng tự thân gần."},{"Tên gọi":"Thủ Xảo Tâm Tế","Phẩm cấp":"Vàng","Hạng mục":"Thể chất","Phù hợp":["Hồn sư nhân loại"],"Giới thiệu":"Mười ngón cực vững, rèn đúc minh khắc và sửa lắp khí vật tinh vi ít sai sót","Hiệu quả":"Khi rèn đúc tinh luyện, khắc pháp trận cốt lõi tinh vi, tháo lắp ám khí hay sửa gấp linh kiện đấu khải, cơ giáp, tay vững lòng tỉ mỉ nên tỷ lệ phế phẩm giảm mạnh; tốc độ tăng độ thuần thục nghề phụ trợ thường ngày nhanh hơn hẳn người thường.","Cái giá":null,"Tấn giai":{"Điều kiện":"Tu luyện một nghề phụ trợ bất kỳ đạt tới trình độ cấp Đại Sư hoặc từ cấp bốn trở lên","Tên sau tấn giai":"Xảo Đoạt Thiên Công","Hiệu quả sau tấn giai":"Khí vật do tự tay sửa chữa hoặc vi chỉnh có độ bền và độ mượt mà tăng rõ rệt, ngay giữa kẽ hở chiến đấu cũng có thể sửa gấp linh kiện hư hại, thao tác tinh vi gần như không sai sót."},"Hóa giải":null,"Tử kiếp":null,"Tương khắc":[],"Văn phong":"Sai một ly tay vẫn vững, nơi nhỏ nhặt thấy chân công."},{"Tên gọi":"Thuận Đằng Sờ Dưa","Phẩm cấp":"Vàng","Hạng mục":"Cơ duyên","Phù hợp":["Dùng chung"],"Giới thiệu":"Trực giác tra án truy hung nhạy bén, luôn lần ra được dấu vết bí ẩn","Hiệu quả":"Khi truy tìm người mất tích, dò tìm cứ điểm bí mật hoặc rà soát nội gián, luôn lôi ra được manh mối then chốt từ những chi tiết không đáng chú ý, giảm hẳn đường vòng; ngầm bám đuôi mục tiêu cũng dễ đoán trúng nơi đối phương đặt chân.","Cái giá":null,"Tấn giai":{"Điều kiện":"Lần theo manh mối rời rạc vạch trần một đại âm mưu ngầm bày bố nhiều năm","Tên sau tấn giai":"Đỗng Nhược Quan Hỏa","Hiệu quả sau tấn giai":"Chỉ dựa vào hai ba tin tức rời rạc đã ghép ra được tám phần chân tướng, manh mối giả và thuật chướng nhãn thế thân do địch bày ra rất khó qua mắt nhân vật chính."},"Hóa giải":null,"Tử kiếp":null,"Tương khắc":[],"Văn phong":"Vệt tro dấu cỏ giấu ngàn dặm, lại để ngươi liếc mắt túm trúng đầu dây."},{"Tên gọi":"Nghĩa Bạc Vân Thiên","Phẩm cấp":"Vàng","Hạng mục":"Tâm tính","Phù hợp":["Dùng chung"],"Giới thiệu":"Trọng lời hứa giữ chữ tín, kết giao hào khách chiến hữu phần nhiều sẵn sàng vào sinh ra tử","Hiệu quả":"Khi kết giao với người trọng tình nghĩa, hãn tướng quân ngũ hay du hiệp giang hồ thiện cảm tăng cực nhanh, dễ thành tri giao sinh tử; chỉ cần nhân vật chính giữ chữ tín với người, xác suất đồng đội bị uy hiếp dụ dỗ mà phản bội giảm mạnh, lúc nguy nan phần nhiều đều sẵn lòng che chở.","Cái giá":null,"Tấn giai":{"Điều kiện":"Vì cứu chí hữu mà thập tử nhất sinh, giành được tấm lòng ủng hộ chân thành","Tên sau tấn giai":"Can Đảm Tương Chiếu","Hiệu quả sau tấn giai":"Khi kết nghĩa cùng chí hữu kề vai tử chiến, yểm trợ phối hợp ăn khớp như trời sinh, sĩ khí toàn đội tuyệt không sụp đổ vì thế yếu, lại có thể dựa danh tiếng trong giới giang hồ khắp nơi mà mượn được viện thủ."},"Hóa giải":null,"Tử kiếp":null,"Tương khắc":["Thiên Sát Cô Tinh","Chúng Bội Thân Ly"],"Văn phong":"Một lời nặng ngàn vàng, sinh tử cùng gánh chẳng từng đổi thay."},{"Tên gọi":"Binh Pháp Thông Hiểu","Phẩm cấp":"Vàng","Hạng mục":"Tâm tính","Phù hợp":["Dùng chung"],"Giới thiệu":"Giỏi quan sát chiến cục địa hình, dẫn đội đoàn chiến và bày trận vô cùng thuần thục","Hiệu quả":"Khi đoàn chiến bảy người, tiểu đội săn hồn hay giao phong chiến trận, có thể nhanh chóng nhìn thấu lợi hại địa thế và sơ hở trận địch, điều phối vị trí cường công, mẫn công cùng phụ trợ, khiến chiến lực phối hợp toàn đội tăng vọt thêm một bậc.","Cái giá":null,"Tấn giai":{"Điều kiện":"Chỉ huy ba trận đánh ác liệt lấy ít thắng nhiều và đại thắng toàn diện","Tên sau tấn giai":"Vận Trù Duy Ác","Hiệu quả sau tấn giai":"Chẳng những chiến trận tiểu đội kín kẽ không kẽ hở, thống lĩnh điều động đại quân cũng đánh thẳng vào tiếp tế và trận nhãn quân địch, thường dùng kỳ binh một kích xé toạc phòng tuyến cường địch."},"Hóa giải":null,"Tử kiếp":null,"Tương khắc":[],"Văn phong":"Hình binh tựa nước theo đất biến, thắng bại sớm định tự trước trận."},{"Tên gọi":"Bách Bộ Xuyên Dương","Phẩm cấp":"Vàng","Hạng mục":"Thể chất","Phù hợp":["Dùng chung"],"Giới thiệu":"Tay mắt phối hợp chuẩn kỳ lạ, hồn kỹ tầm xa và ám khí chỉ đâu trúng đó","Hiệu quả":"Khi thi triển hồn kỹ tầm xa, phóng ám khí hoặc điều khiển tia xạ hồn đạo, dự đoán hướng gió, khoảng cách và di chuyển cực chuẩn, trong vòng trăm trượng phát nào trúng phát đó; nhắm vào mắt, khớp xương hoặc lõi khí vật tỷ lệ trúng tăng mạnh.","Cái giá":null,"Tấn giai":{"Điều kiện":"Giữa hỗn chiến từ khoảng cách xa một kích bắn tỉa trúng chuẩn yếu hại cường địch cao giai","Tên sau tấn giai":null,"Hiệu quả sau tấn giai":"Đòn công tầm xa có thể mượn góc nảy bật hoặc lách chướng ngại đánh thẳng góc chết, cường địch mẫn công đằng na tốc độ cao cũng khó dựa vào thân pháp thường để né trọn khóa định của nhân vật chính."},"Hóa giải":null,"Tử kiếp":null,"Tương khắc":[],"Văn phong":"Tiếng dây cung vừa vang tên chưa tới, giữa trán đã thấy lạnh toát."},{"Tên gọi":"Hỏa Hầu Lão Lạt","Phẩm cấp":"Vàng","Hạng mục":"Tâm tính","Phù hợp":["Dùng chung"],"Giới thiệu":"Lâm trận giữ chắc lá bài tẩy, giỏi nắm kẽ hở, rất ít mạo tiến phạm sai lầm","Hiệu quả":"Giao đấu thực chiến luôn chừa ba thành dư lực phòng biến cố, rất khó bị dụ địch thâm nhập hay dứt điểm trong một lượt; canh chuẩn thời gian hồi hồn kỹ và kẽ hở đổi hơi của đối thủ để phản kích, chiêu nào cũng đánh trúng điểm khó chịu nhất của địch.","Cái giá":null,"Tấn giai":{"Điều kiện":"Dùng lối đánh tiêu hao trầm ổn kéo sập rồi đánh bại ba kình địch nóng nảy","Tên sau tấn giai":"Tích Thủy Bất Lậu","Hiệu quả sau tấn giai":"Nhịp độ công thủ nằm gọn trong tầm kiểm soát, rất khó rơi vào cảnh hồn lực cạn kiệt; đối mặt đối thủ cao hơn một tiểu giai vẫn dựa vào sự lão luyện chu toàn giữ vững cục diện chờ thời cơ xoay chuyển."},"Hóa giải":null,"Tử kiếp":null,"Tương khắc":["Nhiên Huyết Phần Khu"],"Văn phong":"Mũi nhọn vội dễ gãy, chỉ kẻ vững vàng cười nhìn địch suy."},{"Tên gọi":"Dạ Đồng Di Mạch","Phẩm cấp":"Vàng","Hạng mục":"Huyết mạch","Phù hợp":["Dùng chung"],"Giới thiệu":"Đôi đồng tử mang huyết vận dạ hành mỏng manh, vào đêm ám chiến thị thính thanh minh","Hiệu quả":"Khi màn đêm buông, bước vào hang động hay ở nơi sương dày bóng tối, đôi mắt ánh lên tia sáng nhẹ khiến thị thính càng thêm rõ nét, thân pháp và ẩn nấp đều được cộng thêm nhẹ; tập kích ban đêm hay đề phòng tập kích đêm đều nắm chắc địa lợi.","Cái giá":null,"Tấn giai":{"Điều kiện":"Trong trận ám chiến tuyệt cảnh tối đen đưa tay không thấy năm ngón, liên tiếp trảm cường địch","Tên sau tấn giai":"Ám Dạ Hành Giả","Hiệu quả sau tấn giai":"Bóng tối màn đêm tựa áo choàng thiên nhiên, thi triển hồn kỹ trong bóng tối động tĩnh thu liễm rõ rệt, ngay cả khí vật chiếu sáng thông thường cũng khó lập tức soi thấu nơi ẩn thân của nhân vật chính."},"Hóa giải":null,"Tử kiếp":null,"Tương khắc":[],"Văn phong":"Đêm đen che mắt muôn người, lại thắp sáng đèn cho riêng ta."},{"Tên gọi":"Huyết Khí Sung Doanh","Phẩm cấp":"Vàng","Hạng mục":"Huyết mạch","Phù hợp":["Hồn sư nhân loại","Hồn thú"],"Giới thiệu":"Huyết mạch khí huyết nóng rực hùng hậu, kháng hàn kháng tà và lành thương nhanh chóng","Hiệu quả":"Khí huyết ngoài da vượng thịnh tựa lò ấm, kháng tính trước hoàn cảnh cực hàn, độc vụ âm hàn hay tà kỹ hút máu tăng rõ rệt; khi hấp thu hồn hoàn hoặc kỳ trân thuộc tính cương mãnh, nhục thân càng dễ trụ vững trước xung kích khí huyết.","Cái giá":null,"Tấn giai":{"Điều kiện":"Dùng khí huyết cường hoành ngạnh kháng một lần hàn độc hoặc bão khí huyết mà không tổn căn cơ","Tên sau tấn giai":"Khí Huyết Như Lô","Hiệu quả sau tấn giai":"Khí huyết tự vang tựa lò nung, giảm mạnh xâm thực của băng sương, tử khí và âm tà; lúc nguy cấp có thể chấn tán khống chế vụn vặt, quyền cước cận chiến ẩn chứa cương kình nóng rực."},"Hóa giải":null,"Tử kiếp":null,"Tương khắc":["Bệnh Cốt Chi Ly","Tàn Khu Tảo Yêu"],"Văn phong":"Máu ấm tựa nắng xuân, băng tuyết lại gần tự tan."},{"Tên gọi":"Phùng Đổ Tất Doanh","Phẩm cấp":"Vàng","Hạng mục":"Cơ duyên","Phù hợp":["Dùng chung"],"Giới thiệu":"Vận hoạnh tài và tay may cực vượng, rút thăm, cá cược hay đặt cược hiểm thường chiếm thế thượng phong","Hiệu quả":"Khi bốc thăm xếp cặp, đổ thạch đãi khoáng, chọn mù hồn linh hay đánh cược nơi tửu quán, luôn né được thẻ xấu và thường xuyên bốc trúng thẻ tốt; khi liều một phen đánh cược xác suất trong hiểm cục, phần thắng thường nghiêng về phía nhân vật chính (không phá vỡ chênh lệch đẳng cấp chiến lực).","Cái giá":null,"Tấn giai":{"Điều kiện":"Dựa bản lĩnh và vận may tay đỏ thu hoạch đầy tay trong ba ván cược rủi ro cao hoặc chọn mù","Tên sau tấn giai":null,"Hiệu quả sau tấn giai":"Càng vào những lượt bốc thăm then chốt, chọn mù bảo khố hay đánh cược tuyệt cảnh càng dễ trúng giải lớn; mỗi khi đánh cược tất tay luôn đụng phải cơ duyên nhỏ bất ngờ giúp lật ngược tình thế."},"Hóa giải":null,"Tử kiếp":null,"Tương khắc":["Xui Xẻo Quấn Thân","Tán Tài Đồng Tử"],"Văn phong":"Xúc xắc còn chưa ngừng lăn, thế thắng đã nghiêng về phía ta."},{"Tên gọi":"Danh Môn Phong Phạm","Phẩm cấp":"Vàng","Hạng mục":"Mệnh cách","Phù hợp":["Dùng chung"],"Giới thiệu":"Cử chỉ quý khí thong dong, mới bước vào giới quyền quý đã tự có thể diện","Hiệu quả":"Ra vào hoàng cung, sảnh nghị sự đại tông môn, sàn đấu giá quý tân hay yến tiệc tầng lớp cao, lễ nghi không chút sơ hở, thủ vệ chấp sự khó lòng khinh mạn làm khó; càng dễ dựa vào khí độ giành được sự tôn trọng ban đầu và chỗ ngồi thể diện từ nhân vật thượng tầng.","Cái giá":null,"Tấn giai":{"Điều kiện":"Giành được một ghế tiếng nói trong cuộc đấu trí của hoàng thất đế quốc hoặc tầng lớp cao Liên Bang","Tên sau tấn giai":"Vương Hầu Khí Độ","Hiệu quả sau tấn giai":"Chẳng giận mà uy, quan viên tầm thường và tông chủ vừa nhỏ gặp mặt khí thế tự hụt ba phần; khi đứng ra điều đình tranh chấp hay xin thông hành thuận tiện, tầng lớp cao các phe phần nhiều đều nể đủ thể diện."},"Hóa giải":null,"Tử kiếp":null,"Tương khắc":["Sát Khí Ngoại Lộ","Chúng Nộ Công Địch"],"Văn phong":"Y quan tuy mộc mạc, giữa đôi mày tự mang khí độ non cao."},{"Tên gọi":"Thú Ngữ Thông Tâm","Phẩm cấp":"Trắng","Hạng mục":"Tâm tính","Phù hợp":["Hồn thú"],"Giới thiệu":"Hiểu thấu tiếng gầm và cảm xúc bách thú, giao thiệp dị tộc ít sinh hiểu lầm","Hiệu quả":"Nghe hiểu tiếng rít gầm sơ đẳng và cảnh báo lãnh địa của phần lớn hồn thú dị tộc, băng qua thú vực xa lạ khó giẫm nhầm ranh giới mà vô cớ khai chiến; thỉnh thoảng còn nghe ra được động tĩnh Hồn sư nhân loại quanh đó từ miệng chim thú trong rừng.","Cái giá":null,"Tấn giai":{"Điều kiện":"Mượn thú ngữ hóa giải một cuộc tranh chấp đẫm máu giữa hồn thú cao giai hai tộc","Tên sau tấn giai":"Bách Thú Thông Ngôn","Hiệu quả sau tấn giai":"Có thể thông ý trôi chảy với các loại hồn thú cao giai vạn năm, vừa mượn được chim bay thú chạy nơi rừng hoang dò la động tĩnh mười dặm, vừa dễ dàng hơn nhiều khi đàm phán mượn đường hay trao đổi linh quả."},"Hóa giải":null,"Tử kiếp":null,"Tương khắc":[],"Văn phong":"Nơi rừng sâu gió động, từng tiếng đều là lời hữu tình."},{"Tên gọi":"Thần Uy Liễm Trần","Phẩm cấp":"Trắng","Hạng mục":"Tâm tính","Phù hợp":["Thần chỉ"],"Giới thiệu":"Thu liễm trọn vẹn thần nghi cửu thiên, lẫn giữa chốn thị tỉnh chẳng chút lộ liễu","Hiệu quả":"Khi thu liễm thần lực giả làm du hiệp, tiểu thương hay Hồn sư hạ giai, thần thái thư giãn tự nhiên, dưới cấp Phong Hào Đấu La tuyệt đối không nghi ngờ lai lịch của nhân vật chính; ăn uống du ngoạn nơi phàm gian càng dễ hòa vào chốn khói lửa thị tỉnh.","Cái giá":null,"Tấn giai":{"Điều kiện":"Ẩn giấu thân phận Thần sống yên ổn tròn một năm nơi thị tỉnh phàm gian hoặc học viện","Tên sau tấn giai":"Đại Ẩn Vu Thị","Hiệu quả sau tấn giai":"Ngay cả Phong Hào Đấu La và hồn đạo khí dò xét thông thường đều khó nhận ra thần vận trên người, có thể lặng lẽ đứng nhìn ở cự ly gần các hào kiệt đương thế cùng dòng chảy ngầm sau màn."},"Hóa giải":null,"Tử kiếp":null,"Tương khắc":["Sát Khí Ngoại Lộ","Chúng Tinh Phủng Nguyệt"],"Văn phong":"Trút bỏ kim quang ngồi quán trà, một chén trà thô ngắm chúng sinh."},{"Tên gọi":"Trù Nghệ Tuyệt Giai","Phẩm cấp":"Trắng","Hạng mục":"Cơ duyên","Phù hợp":["Dùng chung"],"Giới thiệu":"Tay nghề bếp núc bậc nhất, một bữa cơm ngon liền kéo gần lòng người","Hiệu quả":"Nguyên liệu tầm thường qua tay nhân vật chính nấu nướng đều thơm nức mũi, cùng dùng một bữa rất dễ kéo gần khoảng cách với người lạ hay đồng đội; món ngon chế biến từ thịt hồn thú và dược thiện có thể tăng nhẹ tốc độ hồi phục thể lực và hồn lực sau bữa ăn.","Cái giá":null,"Tấn giai":{"Điều kiện":"Dựa vào trù nghệ chinh phục vị giác của ít nhất ba nhân vật lớn đương thế và kết thiện duyên","Tên sau tấn giai":null,"Hiệu quả sau tấn giai":"Tinh thông dược thiện thực bổ, đại tiệc hồn thú tự tay nấu có thể khiến cả đội nửa ngày tinh lực sung mãn, tu luyện tăng nhẹ; cường giả kén chọn ngồi trước bàn ăn cũng sẵn lòng tiết lộ thêm vài câu bí văn."},"Hóa giải":null,"Tử kiếp":null,"Tương khắc":[],"Văn phong":"Thế gian muôn chuyện khó gỡ, chẳng bằng nếm trước một thìa ngon."},{"Tên gọi":"Tửu Lượng Kinh Nhân","Phẩm cấp":"Trắng","Hạng mục":"Thể chất","Phù hợp":["Dùng chung"],"Giới thiệu":"Ngàn chén chẳng say, trên bàn rượu dễ moi ra lời thật từ hào khách và thủ vệ nhất","Hiệu quả":"Uống rượu mạnh rất khó say gục thất thố, kháng tính với mê dược gây ngủ tăng nhẹ; đọ tửu lượng nơi tửu quán, quân doanh hay tiệc mừng công luôn đứng vững đến cuối cùng, nhân lúc đối phương ngà ngà say rất dễ moi được tin tức bí mật.","Cái giá":null,"Tấn giai":{"Điều kiện":"Trên bàn rượu uống gục một hào kiệt cấp Phong Hào hoặc moi ra được một tin tình báo tuyệt mật","Tên sau tấn giai":null,"Hiệu quả sau tấn giai":"Mê hồn tán và túy độc thông thường khó làm ngã nhân vật chính, trái lại có thể giả say làm lỏng phòng bị của cường địch; kết giao hào hiệp trên bàn rượu và dò la mật văn chợ đen đều thuận buồm xuôi gió."},"Hóa giải":null,"Tử kiếp":null,"Tương khắc":[],"Văn phong":"Đáy chén lắng trăng sao, mọi người đều say riêng ta tỉnh."},{"Tên gọi":"Thị Tỉnh Bách Hiểu","Phẩm cấp":"Trắng","Hạng mục":"Cơ duyên","Phù hợp":["Dùng chung"],"Giới thiệu":"Lăn lộn trà lâu ngõ nhỏ như cá gặp nước, tin đồn phong thanh luôn lọt tai trước tiên","Hiệu quả":"Mỗi khi tới thành mới thị trấn, dạo quán trà nửa ngày đã nắm rõ lối vào chợ đen địa phương, cục diện thế lực sáng tối cùng kỳ văn; khi bắt chuyện hỏi thăm tin tức với dân thường thị tỉnh, đối phương phần nhiều đều vui lòng kể thêm vài câu.","Cái giá":null,"Tấn giai":{"Điều kiện":"Xây dựng được kênh tai mắt thị tỉnh cố định tại từ ba đại thành trở lên","Tên sau tấn giai":"Tam Giáo Cửu Lưu","Hiệu quả sau tấn giai":"Động tĩnh truy nã, bí văn vật phẩm chốt màn sàn đấu giá và chuyện kín hào môn luôn qua tay thương buôn lọt tai ngay lập tức; ẩn náu thoát thân trong thành cũng quen đường thuộc lối."},"Hóa giải":null,"Tử kiếp":null,"Tương khắc":[],"Văn phong":"Chớ bảo trà quán lắm kẻ nhàn, nửa thành cơ mật nằm trong ấm."},{"Tên gọi":"Biện Thức Khoáng Thạch","Phẩm cấp":"Trắng","Hạng mục":"Tâm tính","Phù hợp":["Hồn sư nhân loại"],"Giới thiệu":"Hiểu rõ vân sắc kim thạch, mua sắt đãi quặng khó lòng nhìn lầm","Hiệu quả":"Khi xem xét khoáng thạch, sắt rèn và nguyên liệu Hồn đạo khí, liếc mắt liền phân biệt được tốt xấu hay pha tạp, tránh bị tiệm gian lừa gạt; tình cờ qua thung lũng khoáng sản hay sạp phế liệu cũng dễ bắt gặp kỳ kim hiếm có lẫn bên trong.","Cái giá":null,"Tấn giai":{"Điều kiện":"Giữa đống đá lộn xộn và hàng tạp nham dùng tuệ nhãn nhận ra rồi đãi được một khối kim loại quý hiếm đỉnh cấp","Tên sau tấn giai":"Điểm Thiết Thức Kim","Hiệu quả sau tấn giai":"Nhìn thấu ngay tạp vân bên trong kim loại Thiên đoán, Linh đoán, thu mua phôi rèn hay kiểm tra ám thương binh khí chưa từng sai sót, tiện tay còn có thể chỉ điểm thợ rèn vá lỗi."},"Hóa giải":null,"Tử kiếp":null,"Tương khắc":[],"Văn phong":"Bụi trần vùi lấp vàng ròng, duy chỉ mắt sáng nhận ra hàn quang."},{"Tên gọi":"Tảo Khởi Tinh Thần","Phẩm cấp":"Trắng","Hạng mục":"Thể chất","Phù hợp":["Dùng chung"],"Giới thiệu":"Rạng đông tỉnh giấc tinh thần sảng khoái, tu hành buổi sớm đặc biệt chuyên tâm","Hiệu quả":"Mỗi ngày hừng đông tỉnh dậy tuyệt đối không buồn ngủ, trong một canh giờ buổi sớm tinh thần đặc biệt trong trẻo tập trung, hiệu quả tu tập công pháp tinh thần, luyện nhãn lực hoặc rèn thể buổi sáng vượt trội người thường từ một đến hai thành.","Cái giá":null,"Tấn giai":{"Điều kiện":"Kiên trì luyện tập buổi sớm suốt trăm ngày không dứt và nhờ đó tu thành một môn bí kỹ tinh tiến","Tên sau tấn giai":null,"Hiệu quả sau tấn giai":"Mỗi ngày rạng đông tự động gột sạch mệt mỏi và uất khí đêm qua, trận đầu buổi sớm hoặc trạng thái bế quan đạt mức tuyệt hảo, tinh thần lực ngưng luyện vững vàng dẫn trước đồng trang lứa."},"Hóa giải":null,"Tử kiếp":null,"Tương khắc":[],"Văn phong":"Tử khí phương đông vừa hé rạng, toàn thân thanh sảng hơn hẳn người nhàn."},{"Tên gọi":"Khắc Tinh Mù Đường","Phẩm cấp":"Trắng","Hạng mục":"Tâm tính","Phù hợp":["Dùng chung"],"Giới thiệu":"Cảm giác phương hướng chuẩn xác lạ thường, rừng rậm mật đạo đi qua một lần liền không quên","Hiệu quả":"Ngã rẽ, địa đạo ngầm hay lối mòn xuyên rừng từng đi qua đều khắc ghi trong lòng, đặt chân vào rừng sâu, gió tuyết Cực Bắc hay thành trại phức tạp khó lòng lạc lối; lúc rút lui đi đường tắt luôn chọn đúng phương hướng.","Cái giá":null,"Tấn giai":{"Điều kiện":"Dựa vào cảm giác phương hướng chuẩn xác dẫn cả đội bình an thoát khỏi một vùng sương mù tuyệt địa hung hiểm","Tên sau tấn giai":"Sơn Hà Tại Hung","Hiệu quả sau tấn giai":"Dù rơi vào huyễn trận hay bí cảnh biến đổi địa hình cũng có thể dựa vào dấu hiệu nhỏ nhặt của đất trời mà định rõ phương vị, truy kích địch hay hoạch định hành quân đường dài rất ít khi sai lệch."},"Hóa giải":null,"Tử kiếp":null,"Tương khắc":[],"Văn phong":"Dẫu cho sương đặc khóa ngàn non, đáy lòng tự có kim chỉ nam."},{"Tên gọi":"Diện Thiện Vô Hại","Phẩm cấp":"Trắng","Hạng mục":"Mệnh cách","Phù hợp":["Dùng chung"],"Giới thiệu":"Mày mắt hiền hòa vẻ chất phác, lần đầu gặp mặt rất dễ khiến người khác buông lỏng đề phòng","Hiệu quả":"Khi kiểm tra ở cổng thành, mới gặp Hồn sư lạ mặt hay một mình xin ngủ nhờ, đối phương thường thấy nhân vật chính thật thà vô hại mà nới lỏng cảnh giác; giả ngây nghe lén, ngấm ngầm dò xét hay giả heo ăn thịt hổ đặc biệt trôi chảy.","Cái giá":null,"Tấn giai":{"Điều kiện":"Dựa vào vẻ ngoài vô hại qua mặt liên tiếp ba lần dò xét của cường địch và bí mật hành sự thành công","Tên sau tấn giai":"Tiếu Diện Tàng Phong","Hiệu quả sau tấn giai":"Dẫu mang trọng bảo trong người hay ngấm ngầm sát cơ, trên mặt vẫn giữ được nụ cười chân thành bình thản như mây gió, cường địch tầm thường khó nhìn thấu nông sâu thật sự qua thần sắc."},"Hóa giải":null,"Tử kiếp":null,"Tương khắc":["Sát Khí Ngoại Lộ","Dĩ Sát Chứng Đạo"],"Văn phong":"Mắt cười cong tựa gió xuân sang, nào hay tay áo giấu mũi hàn."},{"Tên gọi":"Trả Giá Mặc Cả","Phẩm cấp":"Trắng","Hạng mục":"Tâm tính","Phù hợp":["Dùng chung"],"Giới thiệu":"Khéo miệng giỏi kỳ kèo, đi chợ mua sắm luôn tiết kiệm được tiền và xin thêm phần bù","Hiệu quả":"Khi mua đồ tiếp tế thường ngày hay vật dụng nhỏ ở chợ phiên, tiệm thuốc, tạp hóa, luôn mặc cả khiến chưởng quầy xóa số lẻ bớt giá, lại tiện tay biếu thêm ít lương khô, băng vải hoặc bản đồ địa phương.","Cái giá":null,"Tấn giai":{"Điều kiện":"Dựa vào tài ăn nói ép giảm được một khoản chênh lệch kinh người trong giao dịch của thương hội lớn","Tên sau tấn giai":"Thương Đàm Diệu Thủ","Hiệu quả sau tấn giai":"Không chỉ mua lẻ luôn chiếm hết phần hời, lúc thương nghị thù lao ủy thác, chia chác chiến lợi phẩm và khế ước thu mua tông môn cũng thường giành thêm được hai ba thành thực lợi."},"Hóa giải":null,"Tử kiếp":null,"Tương khắc":["Tán Tài Đồng Tử"],"Văn phong":"Chưởng quầy khoan xua tay, bớt thêm hai đồng Đồng Hồn Tệ là ta chốt giá ngay."},{"Tên gọi":"Bút Mặc Truyền Thần","Phẩm cấp":"Trắng","Hạng mục":"Tâm tính","Phù hợp":["Dùng chung"],"Giới thiệu":"Nét chữ thanh tú vẽ đồ họa chỉnh tề, thư từ bái thiếp rất mực thể diện","Hiệu quả":"Khi vẽ bản đồ địa hình, bản phác khí vật hoặc viết bái thiếp, thư cầu viện đều mạch lạc rõ ràng, chữ nghĩa tuấn nhã khiến nhân vật lớn càng sẵn lòng dành thời gian đọc kỹ; sao chép làm giả văn thư, giấy thông hành thông thường cũng khó lộ sơ hở.","Cái giá":null,"Tấn giai":{"Điều kiện":"Dùng một bức thư hoặc một tấm chiến đồ thúc đẩy hai thế lực lớn kết minh hay đình chiến","Tên sau tấn giai":"Diệu Bút Sinh Hoa","Hiệu quả sau tấn giai":"Thư từ chữ chữ thấu tâm, gửi thư từ xa có thể lay động cao nhân ẩn thế hoặc kích động địch trận sinh nghi; chiến đồ và bản vẽ khí vật độ chính xác cực cao, người khác nhìn theo liền hiểu."},"Hóa giải":null,"Tử kiếp":null,"Tương khắc":[],"Văn phong":"Hạ bút mây khói dậy, một lá thư sánh ngàn lời."},{"Tên gọi":"Nhĩ Thông Mục Minh","Phẩm cấp":"Trắng","Hạng mục":"Thể chất","Phù hợp":["Dùng chung"],"Giới thiệu":"Ngũ giác hơi nhạy, tiếng nói khẽ cách vách cùng âm thanh nhỏ trong rừng dễ lọt vào tai","Hiệu quả":"Ở nơi tĩnh lặng có thể nghe loáng thoáng tiếng thì thầm ở phòng bao bên cạnh hay bước chân nhẹ ngoài trăm bước, mắt tìm ngăn bí mật, cơ quan và vật nhỏ rơi rớt nhỉnh hơn người thường, canh gác tuần đêm rất ít khi bỏ sót dị động.","Cái giá":null,"Tấn giai":{"Điều kiện":"Nhờ ngũ giác nhạy bén nghe thấu trước một âm mưu trong mật thất hoặc một trận phục kích chí mạng","Tên sau tấn giai":"Thuận Phong Linh Nhĩ","Hiệu quả sau tấn giai":"Trong vòng trăm trượng, gió lay cỏ động, tiếng tụ lực khẽ khàng và lời bàn mưu nhỏ giọng đều lọt hết vào tai; dẫu tầm nhìn bị che khuất vẫn nghe gió định vị, đỡ được phần lớn ám khí quấy nhiễu."},"Hóa giải":null,"Tử kiếp":null,"Tương khắc":[],"Văn phong":"Góc tường tiếng gió nhỏ, vô tâm vẫn nghe tường."},{"Tên gọi":"Da Thô Thịt Dày","Phẩm cấp":"Trắng","Hạng mục":"Thể chất","Phù hợp":["Hồn sư nhân loại","Hồn thú"],"Giới thiệu":"Từ nhỏ chịu đòn giỏi, giao đấu va chạm phần lớn chỉ bầm tím ngoài da","Hiệu quả":"Lúc đối luyện hằng ngày, ngã từ trên cao hay bị vật tù sượt qua thường chỉ tụ máu bầm ngoài da, rất ít tổn thương gân cốt; khổ luyện thể năng chịu đau giỏi, cơ bắp đau nhức hồi phục nhanh hơn đồng trang lứa khá nhiều.","Cái giá":null,"Tấn giai":{"Điều kiện":"Trải qua trăm trận khổ luyện cận chiến cường độ cao mà gân cốt càng đánh càng dẻo dai","Tên sau tấn giai":"Đồng Bì Thiết Cốt","Hiệu quả sau tấn giai":"Khả năng chịu đòn bước vào hàng thượng thừa, cận chiến đôi công có thể hứng trọn Hồn kỹ quyền cước thông thường mà không mất trọng tâm, nhân cơ hội áp sát phản chế đối thủ."},"Hóa giải":null,"Tử kiếp":null,"Tương khắc":["Bệnh Cốt Chi Ly"],"Văn phong":"Ngã xuống phủi bụi đất, ngày mai tái chiến ba trăm hiệp."},{"Tên gọi":"Tiểu Tài Thường Lâm","Phẩm cấp":"Trắng","Hạng mục":"Cơ duyên","Phù hợp":["Dùng chung"],"Giới thiệu":"Hay gặp món hời vụn vặt, túi tiền luôn chẳng đến nỗi rỗng không","Hiệu quả":"Khi lên đường, thu dọn chiến trường hay tiện tay giải vây, thường nhặt được Kim Hồn Tệ, Liên Bang Tệ rơi vãi, gói thuốc trị thương nhỏ hoặc món đồ đáp lễ của người khác, ăn ở quán trọ hằng ngày chưa bao giờ phải lo lắng.","Cái giá":null,"Tấn giai":{"Điều kiện":"Tích tiểu thành đại từ những món lợi lặt vặt gom góp nên cơ ngơi đáng kể đầu tiên","Tên sau tấn giai":"Tài Tinh Cao Chiếu","Hiệu quả sau tấn giai":"Vô tình lại gặp việc tiện đường thù lao hậu hĩnh hoặc hộp báu vô chủ sót lại, túi tiền luôn kịp thời bù đắp khoản chi cấp bách."},"Hóa giải":null,"Tử kiếp":null,"Tương khắc":["Tán Tài Đồng Tử"],"Văn phong":"Tuy chẳng có núi vàng rơi trúng đầu, nhưng trong túi luôn có dư."},{"Tên gọi":"Thủy Tính Cực Giai","Phẩm cấp":"Trắng","Hạng mục":"Thể chất","Phù hợp":["Dùng chung"],"Giới thiệu":"Xuống nước như cá, vượt sông lội biển nín thở lặn ngầm vượt xa người thường","Hiệu quả":"Nín thở dưới nước vượt xa cùng cấp, bơi lội nhẹ nhàng khó bị dòng chảy ngầm cuốn trôi, tác chiến ở sông hồ biển cả và đầm lầy giảm hẳn lực cản di chuyển, lỡ chân rơi xuống nước hầu như tuyệt đối không lo sặc chết đuối.","Cái giá":null,"Tấn giai":{"Điều kiện":"Kịch chiến thắng đối thủ hệ Thủy giữa biển lớn sóng to gió gấp hoặc đầm sâu","Tên sau tấn giai":null,"Hiệu quả sau tấn giai":"Áp suất nước sâu và dòng ngầm khó cản thân hình, giao đấu dưới nước chẳng yếu đi mà còn tăng thêm ba phần linh hoạt, ngay cả Hải Hồn thú và Hồn sư hệ Thủy cũng khó dựa vào thủy vực để dễ dàng vây khốn nhân vật chính."},"Hóa giải":null,"Tử kiếp":null,"Tương khắc":[],"Văn phong":"Sóng dữ cuộn bọt tuyết, lật mình giỡn nước biếc."},{"Tên gọi":"Huyết Mạch Ôn Thuận","Phẩm cấp":"Trắng","Hạng mục":"Huyết mạch","Phù hợp":["Hồn sư nhân loại","Hồn thú"],"Giới thiệu":"Huyết khí Hồn lực bình hòa thông suốt, rất ít khi sinh bài xích với ngoại lực","Hiệu quả":"Khi tu tập công pháp ôn hòa, tiếp nhận tăng phúc từ Hồn kỹ phụ trợ hay người khác truyền khí trị thương đều không chút trệ tắc, thời hiệu tăng phúc phụ trợ nhận được tăng nhẹ, ngày thường luyện công hầu như không bao giờ lạc khí tẩu hỏa.","Cái giá":null,"Tấn giai":{"Điều kiện":"Trong đoàn chiến tiếp nhận trọn vẹn luồng phụ trợ cực hạn từ nhiều người rót vào mà không loạn","Tên sau tấn giai":"Bách Xuyên Nạp Hải","Hiệu quả sau tấn giai":"Sức dung nạp của kinh mạch tăng mạnh, hiệu quả phụ trợ và trị liệu nhận từ đồng minh tăng thêm khoảng một thành, luyện hóa kỳ trân dị thuộc tính cũng bình ổn suôn sẻ hơn."},"Hóa giải":null,"Tử kiếp":null,"Tương khắc":["Huyết Mạch Bài Xích","Hoàn Phệ Chi Khu"],"Văn phong":"Nước chảy êm đềm không dậy sóng, muôn sông về biển tự an nhiên."},{"Tên gọi":"Băng Bó Gọn Gàng","Phẩm cấp":"Trắng","Hạng mục":"Cơ duyên","Phù hợp":["Dùng chung"],"Giới thiệu":"Thông thạo cấp cứu ngoại thương, lúc nguy cấp có thể giữ trước một hơi cho người bị thương","Hiệu quả":"Thủ pháp xử lý vết chém gãy xương mau lẹ, sau trận chiến có thể nhanh chóng cầm máu chống nhiễm trùng cho bản thân hoặc đồng đội; khi thiếu Hồn sư hệ Trị Liệu cũng giữ ổn định thương thế cầm cự tới lúc tìm được thầy thuốc.","Cái giá":null,"Tấn giai":{"Điều kiện":"Trong tuyệt cảnh dựa vào tay nghề cấp cứu ngoại thương cứu sống ba đồng đội hấp hối","Tên sau tấn giai":"Hạnh Lâm Xảo Thủ","Hiệu quả sau tấn giai":"Thủ pháp cấp cứu dung hội bí quyết điểm mạch cầm máu, người trọng thương thoi thóp qua tay nhân vật chính cứu chữa có thể giữ vững tâm mạch nửa ngày không dứt, lại liếc mắt nhận ra ngay vết thương cũ ám tật của đối thủ."},"Hóa giải":null,"Tử kiếp":null,"Tương khắc":[],"Văn phong":"Một cuộn vải trắng nửa lọ thuốc, thường từ quỷ môn kéo người về."},{"Tên gọi":"Mèo Chó Thân Cận","Phẩm cấp":"Trắng","Hạng mục":"Mệnh cách","Phù hợp":["Dùng chung"],"Giới thiệu":"Chim thú sủng vật thông thường gặp liền hoan hỉ, hay dẫn đường báo vài tin khéo","Hiệu quả":"Mèo chó trong thành, bồ câu đưa thư và thú nhỏ vô hại trong rừng hễ thấy liền thích sáp lại cọ tay, thỉnh thoảng còn tha về đồ vật rơi rớt; khi gần đó có động tĩnh bất thường, thú nhỏ nôn nóng khác thường hay vô tình báo động trúng phóc.","Cái giá":null,"Tấn giai":{"Điều kiện":"Cảm hóa hoặc thuần dưỡng một con kỳ thú thông linh làm tai mắt trung thành đi theo bên mình","Tên sau tấn giai":"Linh Thú Tùy Hành","Hiệu quả sau tấn giai":"Chim bay thú chạy chốn rừng hoang sẵn lòng thay nhân vật chính ngậm thư dò đường, dựng trại nơi hoang dã rất ít khi bị độc trùng mãnh thú tập kích ban đêm, tìm vật lần dấu càng thêm trợ thủ lanh lợi."},"Hóa giải":null,"Tử kiếp":null,"Tương khắc":["Sát Khí Ngoại Lộ","Dĩ Sát Chứng Đạo"],"Văn phong":"Góc phố chó vàng vẫy đuôi đón, đầu cành chim xanh báo bình an."},{"Tên gọi":"Thiên Sát Cô Tinh","Phẩm cấp":"Ách","Hạng mục":"Mệnh cách","Phù hợp":["Dùng chung"],"Giới thiệu":"Khắc thân khắc hữu khắc lương duyên, người thân cận liên tiếp gặp tai họa bất ngờ không dứt","Hiệu quả":"Phàm nhân vật quan trọng có tình cảm sâu đậm với nhân vật chính hoặc kết làm chí thân, sư đồ, bạn tri kỷ, thời gian gần liền liên tiếp gặp tai họa bất ngờ trọng thương hay bị kẻ thù liên lụy; khi áp chế thì mức độ tai họa giảm nửa, phần nhiều chỉ dừng ở vết thương nhẹ đầy hiểm nguy.","Cái giá":"Người thân cận ách nạn nối tiếp, rất dễ sinh ly tử biệt hoặc bị ép rời xa, khó bề yên ổn duy trì tình thân ấm áp cùng đồng minh sâu nặng.","Tấn giai":null,"Hóa giải":{"Điều kiện":"Vứt bỏ vật trân quý nhất thay người thân cận gánh trọn đại kiếp tất tử, hoặc tích đại công đức xoay chuyển mệnh cô độc"},"Tử kiếp":null,"Tương khắc":["Vị Diện Chung Linh","Thụy Thú Lâm Thế","Thiên Mệnh Quy Tâm","Đào Hoa Chiếu Mệnh","Danh Sư Dẫn Lộ","Nghĩa Bạc Vân Thiên"],"Văn phong":"Cô tinh soi đêm lạnh, phàm kẻ lại gần đều nhiễm sương."},{"Tên gọi":"Hoàn Phệ Chi Khu","Phẩm cấp":"Ách","Hạng mục":"Thể chất","Phù hợp":["Hồn sư nhân loại"],"Giới thiệu":"Mỗi lần nạp thêm Hồn hoàn mới tất sinh oán niệm phản phệ, tu vi càng cao đau đớn càng dữ dội","Hiệu quả":"Mỗi lần hấp thụ một Hồn hoàn hoặc dung hợp Hồn linh mới đều lưu lại một tia oán niệm phản phệ kinh mạch dài lâu; lúc giao chiến kéo dài hoặc tâm tình kích động, Hồn lực bỗng nhiễu loạn đau buốt khó nhẫn; khi áp chế chỉ còn đau âm ỉ, không đến mức ngắt quãng Hồn kỹ.","Cái giá":"Mỗi lần thêm một hoàn phản phệ lại nặng thêm một phần, không thể dễ dàng vượt giới hạn hấp thụ Hồn hoàn, đột phá cảnh giới cao rất dễ mất kiểm soát làm chấn thương gân mạch bản thân.","Tấn giai":null,"Hóa giải":{"Điều kiện":"Tìm được tiên thảo chí thuần hoặc kỳ trân cấp Thần tái tạo kinh mạch, đồng thời vượt qua nỗi đau cạo xương lột hồn tẩy oán suốt ba ngày"},"Tử kiếp":null,"Tương khắc":["Vạn Kiếp Bất Ma","Vượt Hạn Thừa Hoàn","Huyết Mạch Ôn Thuận"],"Văn phong":"Ánh hoàn càng thịnh, gặm xương càng sâu."},{"Tên gọi":"Độc Mạch Phản Phệ","Phẩm cấp":"Ách","Hạng mục":"Thể chất","Phù hợp":["Hồn sư nhân loại","Hồn thú"],"Giới thiệu":"Kịch độc trào ngược phế phủ, mỗi độ trời âm u giờ Tý Ngọ thấu tim gặm xương","Hiệu quả":"Cách vài ngày hoặc gặp lúc mưa dầm giá rét, tích độc trong cơ thể tất phản phệ hai sườn và tạng phủ; khi phát tác đau dữ dội khó kìm, chiến lực tụt dốc lại phải tiêu hao Hồn lực liều mạng đè nén; khi áp chế kỳ phát tác kéo giãn ra hơn tháng, cơn đau dịu bớt.","Cái giá":"Tích độc ngày đêm ăn mòn khí huyết cùng nội hàm tu vi, giữa trận ác chiến nếu đúng lúc độc phát rất dễ bại trận tại chỗ và bị bắt sống.","Tấn giai":null,"Hóa giải":{"Điều kiện":"Gom đủ tiên thảo kỳ bảo tương khắc ép sạch kịch độc vào Hồn cốt, hoặc tiêu hao nhiều năm tu vi quyết liệt bài độc"},"Tử kiếp":null,"Tương khắc":["Vạn Kiếp Bất Ma","Tiên Thảo Thánh Thể","Bách Độc Bất Xâm","Đan Dược Lương Tướng"],"Văn phong":"Mỗi đêm gió lạnh mưa phùn tới, hai sườn như bị vạn kiến gặm."},{"Tên gọi":"Chúng Bội Thân Ly","Phẩm cấp":"Ách","Hạng mục":"Mệnh cách","Phù hợp":["Dùng chung"],"Giới thiệu":"Trời sinh dễ chuốc nghi kỵ bị đâm sau lưng, khó được đại thế lực tín nhiệm lâu dài","Hiệu quả":"Mới gia nhập thế lực hay kết minh cùng ai rất dễ vô cớ bị nghi ngờ, sai sót nhỏ bị phóng đại gấp bội; một khi lộ tài sản hoặc tỏ vẻ suy yếu, xác suất đồng liêu, đồng minh phản bội bán đứng tăng vọt; khi áp chế chỉ còn thái độ lạnh nhạt đề phòng.","Cái giá":"Danh vọng thế lực tiến thoái lưỡng nan, khó dựa vào tài nguyên đại tông môn hay đế quốc để yên ổn phát triển, đi đâu cũng phải đề phòng dao lạnh sau lưng.","Tấn giai":null,"Hóa giải":{"Điều kiện":"Không chấp hiềm khích cũ xoay chuyển càn khôn cứu một phương đại thế lực thoát cảnh diệt vong, dùng thực tích thiết huyết gột sạch nghi kỵ"},"Tử kiếp":null,"Tương khắc":["Chúng Niệm Quy Tông","Thiên Mệnh Quy Tâm","Danh Sư Dẫn Lộ","Xảo Thiệt Như Hoàng","Thế Gia Để Uẩn","Chúng Tinh Phủng Nguyệt","Hương Hỏa Thường Tục","Trưởng Bối Thiên Ái","Nghĩa Bạc Vân Thiên"],"Văn phong":"Kẻ cười tươi trao chén rượu, xoay lưng liền thành khách rút đao."},{"Tên gọi":"Vị Diện Yếm Khí","Phẩm cấp":"Ách","Hạng mục":"Mệnh cách","Phù hợp":["Dùng chung"],"Giới thiệu":"Hồn lực trời đất bài xích thân này, khổ tu cực chậm lại dễ chọc giận thiên uy","Hiệu quả":"Lúc minh tưởng, Hồn lực du ly cực kỳ khó tụ hội, tốc độ tu luyện thông thường chậm hơn người thường bốn thành, bình cảnh đột phá dày đặc dị thường; cơ quan hiểm địa và thiên tượng khắc nghiệt luôn ưu tiên nhắm vào nhân vật chính; khi áp chế lực cản trở giảm một nửa.","Cái giá":"Chỉ dựa vào tĩnh tọa khổ tu hoàn toàn không theo kịp bước tiến thời đại, duy chỉ liên tục liều mạng đoạt lấy kỳ trân dị bảo mới gượng phá được cục diện.","Tấn giai":null,"Hóa giải":{"Điều kiện":"Hoàn thành một đại công lao mang lại lợi ích cho cả đại lục hoặc hộ trì căn cơ vị diện, giành lại sự công nhận của khí số trời đất"},"Tử kiếp":null,"Tương khắc":["Vị Diện Chung Linh","Thần Khảo Thùy Thanh","Nguyên Tố Thân Hòa"],"Văn phong":"Trời đất rộng lớn là thế, lại chẳng chịu ban thêm cho ngươi một làn gió mát."},{"Tên gọi":"Thú Huyết Chiêu Thú","Phẩm cấp":"Ách","Hạng mục":"Huyết mạch","Phù hợp":["Hồn thú"],"Giới thiệu":"Quanh thân ẩn tỏa dị hương Hồn cốt cực phẩm, hóa thành bia sống cho Hồn sư thiên hạ","Hiệu quả":"Bất kể ẩn sâu trong rừng rậm hay hóa hình vào thành, quanh thân vẫn thoang thoảng mùi hương huyết mạch quý hiếm khiến Hồn sư cao giai thèm thuồng, liên tục chiêu mời đội săn hồn, Tà Hồn Sư cùng Phong Hào Đấu La vây săn; khi áp chế dị hương chỉ kề sát mới nhận ra.","Cái giá":"Mãi không có chốn yên ổn lâu dài, một khi hành tung bại lộ liền bị truy sát không dứt, sau khi hóa hình cũng rất dễ bị vạch trần tại chỗ.","Tấn giai":null,"Hóa giải":{"Điều kiện":"Lột xác thay máu hoặc luyện hóa tiên thảo ẩn tức tuyệt thế gột sạch dị hương, đồng thời liên tiếp trảm sát đầu sỏ săn đuổi để lập uy"},"Tử kiếp":null,"Tương khắc":["Thụy Thú Lâm Thế","Hung Thú Chân Thân","Vạn Thú Cộng Tôn","Hóa Hình Ẩn Tức"],"Văn phong":"Ôm ngọc còn có thể giấu, đằng này đầy mình huyết hương gọi bầy sói."},{"Tên gọi":"Thần Vị Sinh Liệt","Phẩm cấp":"Ách","Hạng mục":"Mệnh cách","Phù hợp":["Thần chỉ"],"Giới thiệu":"Thần vị ẩn giấu vết nứt thương tích cũ, hễ vận dụng quyền bính liền rò rỉ thần lực và phản phệ","Hiệu quả":"Mỗi lần toàn lực vận dụng quyền bính Thần vị hoặc triển khai lĩnh vực cấp Thần, vết nứt ngầm liền chấn động dữ dội, phản phệ thần hồn và làm thất thoát mảng lớn Thần lực; khả năng hấp thụ hương hỏa phàm trần giảm nửa; khi áp chế nếu không động thần uy thì tạm không rò lực.","Cái giá":"Tuyệt đối không được phung phí Thần lực đánh dai với kẻ cùng cấp, bằng không chiến lực Thần giai tụt dốc liên tục, chân thân cũng khó trụ lâu.","Tấn giai":null,"Hóa giải":{"Điều kiện":"Tìm được kỳ trân bản nguyên cấp sáng thế hoặc tụ hợp thuần niệm của hàng triệu tín đồ, bế quan năm tháng dài dằng dặc để hàn gắn vết nứt ngầm của Thần vị"},"Tử kiếp":null,"Tương khắc":["Chúng Niệm Quy Tông","Thần Giáng Vô Ngại","Quyền Bính Dư Vận","Thần Trang Tự Dựng","Hương Hỏa Thường Tục"],"Văn phong":"Ngai vàng dẫu cao, chân đế sớm đã rạn nứt dọc ngang."},{"Tên gọi":"Tâm Ma Phệ Hồn","Phẩm cấp":"Ách","Hạng mục":"Tâm tính","Phù hợp":["Dùng chung"],"Giới thiệu":"Thức hải ẩn náu chấp niệm tâm ma, phá cảnh huyết chiến bất cứ lúc nào cũng làm loạn thần trí","Hiệu quả":"Mỗi độ đột phá bình cảnh mỗi mười cấp, gặp phản bội hoặc huyết chiến sát khí đỏ mắt, tâm ma tất thì thầm dậy sóng trong Thức hải, khiến nhân vật chính ảo tượng trùng trùng, Hồn kỹ mất kiểm soát thậm chí ngộ thương đồng đội; khi áp chế chỉ còn tạp âm không quấy nhiễu lúc ra tay.","Cái giá":"Phòng tuyến tinh thần giấu khe nứt chí mạng, cực kỳ e ngại cường địch hệ Tinh Thần và Mị Hoặc, hễ thất thủ e rằng gây nên đại họa suốt đời.","Tấn giai":null,"Hóa giải":{"Điều kiện":"Đối diện nỗi sợ hãi hoặc hối hận sâu thẳm nhất đáy lòng, một mình tử chiến trong Thức hải không ai trợ giúp để chém diệt chân thân tâm ma"},"Tử kiếp":null,"Tương khắc":["Nghịch Mệnh Tranh Phong","Linh Đài Minh Kính","Lĩnh Vực Tiên Giác","Tinh Thần Hải Khoát","Nghịch Cảnh Thối Hồn"],"Văn phong":"Cường địch khó thắng nhất ngày đêm vẫn ngồi ngay nơi sâu thẳm Thức hải của ngươi."},{"Tên gọi":"Bệnh Cốt Chi Ly","Phẩm cấp":"Ách","Hạng mục":"Thể chất","Phù hợp":["Dùng chung"],"Giới thiệu":"Khí huyết hư tổn thể phách cực yếu, sợ đòn nặng lại kỵ đánh lâu cưỡng công","Hiệu quả":"Khả năng chịu đựng của nhục thân cực thấp, một đòn nặng từ kẻ cùng cấp dễ làm chấn thương phế phủ, giới hạn chịu đựng của cơ thể khi hấp thụ Hồn hoàn kém xa người thường; kịch chiến cường độ cao quá một nén nhang liền thở dốc nôn máu; khi áp chế sinh hoạt thường ngày vô ngại nhưng vẫn sợ trọng thương.","Cái giá":"Khoảng dung sai thấp chạm đáy, tuyệt đối không thể đổi thương lấy thương với người khác, tiến độ săn hoàn và khổ tu thông thường đều bị thân thể yếu ớt khóa chặt.","Tấn giai":null,"Hóa giải":{"Điều kiện":"Dùng tiên thảo tẩy tủy đỉnh cấp phối hợp bí pháp rèn thể cao giai đúc lại gân cốt, vượt qua cơn đau kịch liệt khi thoát thai hoán cốt"},"Tử kiếp":null,"Tương khắc":["Vạn Kiếp Bất Ma","Tiên Thảo Thánh Thể","Vượt Hạn Thừa Hoàn","Kiếp Lôi Đoán Cốt","Nhiên Huyết Phần Khu","Thiên Sinh Thần Lực","Đoán Thể Như Cương","Tật Phong Lược Ảnh","Thể Kiện Như Ngưu","Huyết Khí Sung Doanh","Da Thô Thịt Dày"],"Văn phong":"Một bước ba hồi thở sương thấm xương, vậy mà cứ phải giành đường sống giữa chốn Tu La."},{"Tên gọi":"Xui Xẻo Quấn Thân","Phẩm cấp":"Ách","Hạng mục":"Cơ duyên","Phù hợp":["Dùng chung"],"Giới thiệu":"Trăm việc ngang nhiên sinh biến, việc tốt lắm trắc trở còn hiểm họa tất đâm sầm trúng đích","Hiệu quả":"Lên đường hay gặp mưa bão sạt lở hoặc cường đạo chặn đường, thám hiểm thường giẫm trúng bẫy cơ quan trước nhất, lúc then chốt khí vật thỉnh thoảng trục trặc, viện quân trễ một nhịp, hay bị ép gánh mớ hỗn độn hóc búa; khi áp chế chỉ còn những xui xẻo vặt vãnh.","Cái giá":"Kế hoạch kín kẽ liên tục bị biến số vô cớ phá hỏng, thời gian, Hồn lực và tài nguyên tiêu hao phần lớn vào việc dọn dẹp tai bay vạ gió.","Tấn giai":null,"Hóa giải":{"Điều kiện":"Chủ động gánh thay người khác một đại ách nạn tày trời mà không hối tiếc, hoặc được kỳ thú tường thụy ban phúc xua tan vận rủi"},"Tử kiếp":null,"Tương khắc":["Cơ Duyên Thiên Thành","Hồng Vận Tề Thiên","Tuyệt Xứ Phùng Sinh","Hồn Cốt Duyên Thâm","Linh Dược Tầm Tung","Phùng Đổ Tất Doanh"],"Văn phong":"Uống nước dắt kẽ răng còn là chuyện nhỏ, nhấc chân bước hụt mới thật sự thường tình."},{"Tên gọi":"Hồn Lực Lậu Đẩu","Phẩm cấp":"Ách","Hạng mục":"Thể chất","Phù hợp":["Hồn sư nhân loại"],"Giới thiệu":"Kinh mạch giữ khí không bền, thi triển kỹ năng tiêu hao Hồn lực tăng vọt rất dễ cạn kiệt","Hiệu quả":"Khi thi triển Hồn kỹ, duy trì Võ Hồn chân thân hoặc mở ra lĩnh vực, mức tiêu hao Hồn lực nhiều hơn người thường từ năm thành trở lên; ngày thường không chiến đấu cũng có thất thoát li ti khiến minh tưởng tốn công gấp bội mà hiệu quả giảm nửa; khi áp chế mức hao tổn thêm giảm xuống hai thành.","Cái giá":"Cực kỳ e ngại ác chiến giằng co và tung liên tiếp Hồn kỹ hao tổn cao, sơ sẩy tính toán liền rơi vào cảnh Hồn lực cạn kiệt mặc người xâu xé.","Tấn giai":null,"Hóa giải":{"Điều kiện":"Ngưng tụ thành Hồn hạch vững chắc khóa chặt hoàn toàn lỗ hổng kinh mạch, hoặc tìm kỳ trân cố bản đúc lại đan điền khí hải"},"Tử kiếp":null,"Tương khắc":["Song Hạch Thiên Thành","Hồn Kỹ Tinh Vi"],"Văn phong":"Mười phần khổ tu nhập đan điền, ra tay đã rò mất nửa sông."},{"Tên gọi":"Sát Khí Ngoại Lộ","Phẩm cấp":"Ách","Hạng mục":"Mệnh cách","Phù hợp":["Dùng chung"],"Giới thiệu":"Giữa mày toát ra khí hung sát, đi tới nơi đâu cũng dễ rước đại họa","Hiệu quả":"Hễ bước vào thành trì, tông môn hay bí cảnh, thủ vệ, cường giả chính đạo cùng Hồn thú hung hãn đều bản năng đề phòng thậm chí chủ động gây sự; địa bàn nếu xảy ra án mạng mất cắp, nhân vật chính thường bị liệt làm nghi phạm hàng đầu tra hỏi ngay tức khắc; khi áp chế hung thế tạm thu liễm.","Cái giá":"Hầu như không thể an ổn khiêm tốn ẩn tu, lời qua tiếng lại nhỏ nhặt cũng dễ biến thành ác chiến không chết không thôi, phiền phức bám theo như hình với bóng.","Tấn giai":null,"Hóa giải":{"Điều kiện":"Tại nơi thanh tu thu liễm mũi nhọn giữ giới trọn trăm ngày không dính máu tanh, hoặc mượn trọng bảo quang minh chí chính rửa sạch hung sát"},"Tử kiếp":null,"Tương khắc":["Tiềm Ảnh Vô Tung","Hóa Hình Ẩn Tức","Thần Thức Động Vi","Chúng Tinh Phủng Nguyệt","Tá Hoa Hiến Phật","Trưởng Bối Thiên Ái","Hồn Thú Thân Hòa","Danh Môn Phong Phạm","Thần Uy Liễm Trần","Diện Thiện Vô Hại","Mèo Chó Thân Cận"],"Văn phong":"Đao còn chưa ra khỏi vỏ, ánh mắt cả phố đã coi ngươi là ác đồ."},{"Tên gọi":"Huyết Mạch Bài Xích","Phẩm cấp":"Ách","Hạng mục":"Huyết mạch","Phù hợp":["Hồn sư nhân loại","Hồn thú"],"Giới thiệu":"Huyết mạch trong thân cô ngạo bài ngoại, khó dung nạp Hồn hoàn khác nguồn cùng phụ trợ","Hiệu quả":"Khi hấp thụ Hồn hoàn, Hồn cốt hơi lệch thuộc tính hoặc tiếp nhận tăng phúc phụ trợ của người khác, huyết mạch chống đối kịch liệt khiến hiệu dụng giảm nửa thậm chí khí huyết trào ngược; thi triển Võ Hồn dung hợp kỹ gần như vô vọng; khi áp chế có thể miễn cưỡng nhận trị thương thông thường.","Cái giá":"Chọn hoàn chọn cốt khắt khe gấp mười lần, đoàn chiến khó hưởng trọn tăng phúc từ đồng đội phụ trợ, hầu như chỉ có thể đơn độc đối đầu trực diện cường địch.","Tấn giai":null,"Hóa giải":{"Điều kiện":"Tìm được một gốc tiên thảo tuyệt thế điều hòa âm dương bách mạch, luyện hóa triệt để dòng cô huyết bạo liệt trong cơ thể trở nên viên dung"},"Tử kiếp":null,"Tương khắc":["Võ Hồn Thông Huyền","Hung Thú Chân Thân","Huyết Mạch Áp Chế","Nguyên Tố Thân Hòa","Huyết Mạch Ôn Thuận"],"Văn phong":"Huyết mạch thân này quá cô cao, ngoại lực đất trời thảy khó dung."},{"Tên gọi":"Tình Kiếp Phệ Tâm","Phẩm cấp":"Ách","Hạng mục":"Mệnh cách","Phù hợp":["Dùng chung"],"Giới thiệu":"Động tình liền chiêu mời thảm biến, người chí ái tất thành tử địch lập trường hoặc trở mặt thành thù","Hiệu quả":"Một khi nhân vật chính động tình hoặc đối phương tình ý sâu dần, cục diện tất sinh tử địch lập trường, hiểu lầm huyết thù hoặc cường quyền ép chia lìa; mỗi độ tình thương phát tác tâm thần chấn động mạnh, tu vi đình trệ nhiều ngày; khi áp chế chỉ sinh xa cách chứ chưa đến mức lập tức rút đao.","Cái giá":"Mỗi một sợi ôn tình đều dễ hóa thành lưỡi dao xuyên tim, càng dốc lòng phó thác càng dễ kích nổ kịch biến khó lòng vãn hồi.","Tấn giai":null,"Hóa giải":{"Điều kiện":"Cùng người mang tình kiếp định mệnh chung tay đạp nát tử cục đối địch và giao phó sinh tử cho nhau, hoặc nhẫn tâm chặt đứt đoạn chấp niệm hồng trần này"},"Tử kiếp":null,"Tương khắc":["Đào Hoa Chiếu Mệnh"],"Văn phong":"Ngặt nỗi nơi tình sâu đậm nhất, lại dễ thấy ánh đao nhất."},{"Tên gọi":"Tán Tài Đồng Tử","Phẩm cấp":"Ách","Hạng mục":"Cơ duyên","Phù hợp":["Dùng chung"],"Giới thiệu":"Tiền bạc không tụ tay, tài sản kỳ trân vào tay tất gặp tai họa bất ngờ hao tán","Hiệu quả":"Mỗi khi túi tiền rủng rỉnh dần hoặc có được kỳ trân đáng giá, trong thời gian ngắn tất gặp chuyện hao tài bất ngờ như cần dốc tiền lớn cứu nguy, khí vật bỗng hư hỏng, bị trộm cắp hay bị cường quyền tống tiền, tuyệt khó tích cóp khoản tiền lớn; khi áp chế số tiền hao tổn giảm nửa.","Cái giá":"Quanh năm túi rỗng tiền thưa, đấu giá tranh bảo, rèn đúc cao giai cùng thu mua tài nguyên cực phẩm đâu đâu cũng trắc trở, khó dựa vào tài lực mở đường.","Tấn giai":null,"Hóa giải":{"Điều kiện":"Chủ động tán hết một khoản tiền lớn đủ mua Hồn cốt trân hiếm để tế thế cứu dân, lấy đại xả phá trừ ách nạn tán tài"},"Tử kiếp":null,"Tương khắc":["Cơ Duyên Thiên Thành","Khí Đạo Thần Tượng","Thương Hải Thông Thần","Tính Toán Tỉ Mỉ","Phùng Đổ Tất Doanh","Trả Giá Mặc Cả","Tiểu Tài Thường Lâm"],"Văn phong":"Kim Hồn Tệ vào túi còn chưa kịp ấm tay, chủ nợ cùng tai họa đã gõ cửa."},{"Tên gọi":"Tàn Khu Tảo Yêu","Phẩm cấp":"Tuyệt","Hạng mục":"Thể chất","Phù hợp":["Hồn sư nhân loại"],"Giới thiệu":"Thọ nguyên tiên thiên đoạn tuyệt, sinh thần hai mươi bốn tuổi khí huyết khô cạn","Hiệu quả":"Sinh cơ tiên thiên khiếm khuyết, ngày thường tu hồn tuy không bị khóa chết nhưng cứ tăng thêm một tuổi lại thấy tinh huyết âm thầm hao mòn, hàn nhiệt bức bách; khi áp chế sự khô kiệt tạm hoãn, có thể đẩy lùi kỳ phát tác tuyệt mệnh vào ngày sinh thần vài tháng để tranh cơ hội tìm thuốc.","Cái giá":"Sinh cơ liên tục trôi ngược, trọng thương lành cực chậm lại kiêng kỵ đốt máu liều mạng, bằng không Tử kiếp sẽ ập tới sớm hơn rất nhiều.","Tấn giai":null,"Hóa giải":{"Điều kiện":"Trước thời hạn luyện hóa một gốc tiên thảo tuyệt thế kéo dài tuổi thọ bổ sung căn bản, hoặc tu tới bảy hoàn dùng Võ Hồn chân thân tái tạo sinh cơ"},"Tử kiếp":{"Điều kiện":"Đúng ngày sinh thần tròn hai mươi bốn tuổi, sinh cơ sót lại cạn kiệt hoàn toàn, tâm mạch chợt đứt mà chết","Cảnh báo":["Thỉnh thoảng cảm thấy ngực tức nghẹn, sáng dậy đầu ngón tay lạnh buốt, tựa như có bệnh nặng ẩn sâu nơi tâm mạch.","Sắc mặt dần hiện vẻ trắng bệch bệnh hoạn, vận công quá sức thỉnh thoảng ho ra tia máu, ngày sinh thần càng gần hàn ý càng thấu xương.","Khoảnh khắc chuông sinh thần hai mươi bốn tuổi vang lên, Hồn lực đan điền cuộn ngược khô kiệt, tâm mạch như sợi tơ sắp đứt, chỉ còn một hơi cứu vãn sinh cơ."],"Quy tắc thời hạn":{"Loại hình":"Tuổi","Giá trị":24}},"Tương khắc":["Vạn Kiếp Bất Ma","Tuyệt Xứ Phùng Sinh","Nhiên Huyết Phần Khu","Thể Kiện Như Ngưu","Huyết Khí Sung Doanh","Tảo Tuệ Tảo Chiết"],"Văn phong":"Tuổi đôi mươi chưa tròn đã thấy sương, hai mươi bốn năm là cửa ải sinh tử."},{"Tên gọi":"Tảo Tuệ Tảo Chiết","Phẩm cấp":"Tuyệt","Hạng mục":"Mệnh cách","Phù hợp":["Hồn sư nhân loại"],"Giới thiệu":"Sắc bén quá mức bị trời đố kỵ, ba mươi tuổi chưa bước lên Phong Hào thì Hồn hải sụp đổ","Hiệu quả":"Trước ba mươi tuổi thỉnh thoảng ngộ được linh quang phá cảnh, nhưng lại lấy bản nguyên Hồn hải thấu chi làm củi đốt, cứ qua một tuổi cơn đau nhói trong Thức hải càng sâu thêm; khi áp chế chấn động Thức hải tạm lắng, song đại hạn cận kề vẫn phải đúng kỳ bước lên đỉnh cao mới khỏi vỡ hồn.","Cái giá":"Ép nhân vật chính ngày đêm liều mạng điên cuồng tu luyện, hơi chững lại liền trơ mắt nhìn đại hạn áp sát, vĩnh viễn chẳng có lấy một khắc an nhàn.","Tấn giai":null,"Hóa giải":{"Điều kiện":"Trước sinh thần ba mươi tuổi đột phá cấp chín mươi Phong Hào để ổn định Hồn hải, hoặc tự phế nửa phần tu vi tán đi mũi nhọn quá thịnh"},"Tử kiếp":{"Điều kiện":"Tròn sinh thần ba mươi tuổi vẫn chưa bước vào Phong Hào, Hồn hải đã thấu chi cạn kiệt ầm ầm nứt vỡ, thần hồn câu tán","Cảnh báo":["Đêm khuya minh tưởng thỉnh thoảng nghe thấy tiếng nứt vỡ khẽ khàng trong đầu, hôm sau tỉnh dậy thái dương giật đau âm ỉ.","Vết nứt trong Thức hải lúc ẩn lúc hiện, thôi động Hồn kỹ cao giai dễ kéo theo cơn choáng váng dữ dội cùng ù tai.","Đêm Tý sinh thần ba mươi tuổi, Hồn hải nứt toác sụp đổ như đồ sứ, Hồn lực cuồng bạo sắp làm nổ tung Thức hải đoạt mạng."],"Quy tắc thời hạn":{"Loại hình":"Tuổi","Giá trị":30}},"Tương khắc":["Đại Khí Vãn Thành","Tàn Khu Tảo Yêu"],"Văn phong":"Tuổi ba mươi chẳng thành Phong Hào, liền hóa một làn khói giữa khung trời."},{"Tên gọi":"Túc Địch Sách Mệnh","Phẩm cấp":"Tuyệt","Hạng mục":"Mệnh cách","Phù hợp":["Dùng chung"],"Giới thiệu":"Số mệnh trêu phải đại địch tuyệt thế, mãn hạn ba năm bị vây săn tất sát","Hiệu quả":"Ngay lúc khai cuộc đã ngấm ngầm gánh một mối huyết thù tày trời, dọc đường liên tục bị ám tiếu thần bí thăm dò cùng phục binh truy thưởng quấn lấy; khi áp chế manh mối truy tung tạm đứt, đổi lấy vài tháng thở dốc chuẩn bị chiến đấu và cơ hội tra rõ thân phận túc địch.","Cái giá":"Quanh năm sống dưới bóng ám sát của cường địch, hành tung một khi bại lộ liền có sát thủ kéo tới không dứt, một mình đi xa hung hiểm vạn phần.","Tấn giai":null,"Hóa giải":{"Điều kiện":"Trước kỳ kiếp tra rõ lai lịch túc địch, chính diện phản sát đối phương hoặc mượn uy áp thế lực tuyệt đỉnh ép hắn lập thệ xóa thù"},"Tử kiếp":{"Điều kiện":"Đúng lúc khai cuộc tròn ba năm, túc địch định mệnh có thực lực vượt xa ngày trước đích thân dẫn đầu đại cục tuyệt sát vây săn lấy mạng","Cảnh báo":["Trong bóng tối thỉnh thoảng cảm thấy ánh mắt lạnh băng rình rập, chợ đen lờ mờ lan truyền lệnh truy nã ngầm nhắm vào nhân vật chính.","Tinh nhuệ dưới trướng túc địch bắt đầu liên tục chặn giết thăm dò, một phong thư đòi mạng thấm máu đã gửi tới trước cửa.","Kỳ kiếp ba năm đã mãn, túc địch đích thân hiện thân khóa chặt đường lui bốn phía, tuyệt chiêu tất sát nhắm thẳng thủ cấp nhân vật chính."],"Quy tắc thời hạn":{"Loại hình":"Sau khai cuộc","Giá trị":1095}},"Tương khắc":["Vị Diện Chung Linh"],"Văn phong":"Ngoài ngàn dặm có kẻ mài đao suốt ba năm, chỉ để đợi ngươi bước tới trước mặt."},{"Tên gọi":"Huyết Trái Nan Thường","Phẩm cấp":"Tuyệt","Hạng mục":"Mệnh cách","Phù hợp":["Dùng chung"],"Giới thiệu":"Mang trên mình nợ máu cũ cấp tông môn, mãn hạn hai năm bị tử sĩ tuyệt sát","Hiệu quả":"Xuất thân hoặc quá khứ lún sâu vào nhân quả huyết án cấp diệt môn, dọc đường nhiều lần đụng độ cựu bộ của khổ chủ cùng tử sĩ bất chấp sinh tử tập kích; khi áp chế có thể mượn dịch dung đổi tên tạm tránh tai mắt, nhưng manh mối nợ máu sớm muộn cũng cắn chặt trở lại.","Cái giá":"Thanh danh và đồng minh liên tục bị vụ án cũ liên lụy, chiến hữu bên cạnh có thể vì kiêng dè vạ lây mà lâm trận phản bội bỏ rơi.","Tấn giai":null,"Hóa giải":{"Điều kiện":"Dâng lên trọng bảo tuyệt thế đền bù nợ máu đồng thời tự tay giết chân hung, hoặc dùng thực lực thiết huyết san phẳng đồng minh đòi nợ"},"Tử kiếp":{"Điều kiện":"Đúng ngày khai cuộc tròn hai năm, nhiều mũi tử sĩ mang theo kỳ khí oanh nổ hoặc cấm thuật hiến tế cùng chết tập kích đoạt mạng nhân vật chính","Cảnh báo":["Trên phố tình cờ gặp kẻ lạ mặt sắc mặt oán độc theo dõi, lời đồn về huyết án năm xưa bắt đầu lan truyền khắp phố phường.","Liên tiếp hai tốp tử sĩ tự bạo chặn giết, đồng minh huyết thù đã khóa chặt tòa thành nhân vật chính thường xuyên dừng chân.","Kỳ kiếp hai năm đã tới, vài tên tử sĩ ẩn trong đám đông bất ngờ kích nổ tuyệt trận tất sát, lửa dữ sát cơ khép kín bốn bề."],"Quy tắc thời hạn":{"Loại hình":"Sau khai cuộc","Giá trị":730}},"Tương khắc":["Chúng Tinh Phủng Nguyệt"],"Văn phong":"Máu cũ chưa nguội, kẻ đòi nợ xưa nay chỉ cần mạng của ngươi."},{"Tên gọi":"Võ Hồn Băng Giải","Phẩm cấp":"Tuyệt","Hạng mục":"Huyết mạch","Phù hợp":["Hồn sư nhân loại"],"Giới thiệu":"Bản nguyên Võ Hồn ẩn giấu vết nứt chí tử, xông qua đại quan bất cứ lúc nào cũng phản phệ nổ tung thân thể","Hiệu quả":"Lõi Võ Hồn tiềm ẩn nguy cơ mất cân bằng nổ vỡ, toàn lực thôi động Võ Hồn chân thân hay tử chiến vượt cấp đều làm vết nứt ngầm sâu thêm; khi áp chế có thể mượn bí bảo tạm ổn định khe nứt, nhưng mỗi khi xung kích đại quan vẫn chấn động dữ dội.","Cái giá":"Tu vi càng áp sát đại quan cấp bảy mươi hoặc cấp chín mươi, nguy cơ Võ Hồn mất kiểm soát càng cao, sai một ly liền nổ tung thân thể mà chết.","Tấn giai":null,"Hóa giải":{"Điều kiện":"Tìm được tiên thảo tuyệt thế cực kỳ tương hợp Võ Hồn, Hồn cốt đỉnh cấp hoặc Hồn hoàn mười vạn năm tái tạo bản nguyên Võ Hồn"},"Tử kiếp":{"Điều kiện":"Khi xung kích đại quan Võ Hồn chân thân cấp bảy mươi hoặc Phong Hào cấp chín mươi, bản nguyên Võ Hồn triệt để sụp nứt phản phệ nổ xác","Cảnh báo":["Lúc phóng thích Võ Hồn, hư ảnh thỉnh thoảng run nhẹ, Hồn lực xuất ra lúc mạnh lúc yếu tựa như ẩn chứa ngưng trệ.","Bề mặt Võ Hồn nổi lên vết nứt dày đặc li ti, khi áp sát bình cảnh đại quan kinh mạch đau rát như dao cắt.","Hơi thở cuối cùng khi xung kích đại quan, Võ Hồn ầm ầm chấn động dữ dội cuộn ngược toàn bộ Hồn lực, nhục thân sắp nổ tan rã."],"Quy tắc thời hạn":null},"Tương khắc":["Vạn Kiếp Bất Ma","Võ Hồn Thông Huyền"],"Văn phong":"Lưỡi dao sắc ngươi lấy làm chỗ dựa đang từng tấc từng tấc nứt hướng về tim ngực."},{"Tên gọi":"Thiên Kiếp Bội Chí","Phẩm cấp":"Tuyệt","Hạng mục":"Mệnh cách","Phù hợp":["Hồn thú"],"Giới thiệu":"Đại hạn Hồn thú đến sớm lại thêm Lôi kiếp nhân đôi, độ kiếp thông thường tất hóa tro bụi","Hiệu quả":"Khi tu vi cận kề đại hạn mười vạn năm hoặc tầng mười vạn năm kế tiếp, sát ý trời đất khóa chặt quanh thân trước vài năm, mây sấm không tan; khi áp chế có thể mượn linh địa tránh kiếp trì hoãn nửa năm, song rốt cuộc khó thoát kiếp lôi cửu tiêu.","Cái giá":"Uy thế Thiên kiếp mạnh gấp đôi Hồn thú bình thường trở lên, nếu không có kỳ bảo nghịch thiên cùng cường viện hộ pháp thì độ kiếp chẳng khác nào tự tìm cái chết.","Tấn giai":null,"Hóa giải":{"Điều kiện":"Gom đủ kỳ trân phòng ngự tránh sét cực phẩm cùng lượng lớn bản nguyên sinh mệnh, hoặc dưới sự hộ pháp của cường viện Hung thú cứng rắn vượt qua chín tầng kiếp lôi"},"Tử kiếp":{"Điều kiện":"Thiên kiếp đại hạn giáng xuống đầu, lôi đình diệt thế uy thế gấp đôi giáng liền chín tầng, toan đánh nhân vật chính hình thần câu diệt","Cảnh báo":["Trời quang vô cớ vang lên tiếng sấm trầm đục, tu vi niên hạn trong thân thỉnh thoảng dấy lên xao động khó hiểu cùng uy áp ngạt thở.","Lãnh địa trú ngụ suốt ngày mây đen đè đỉnh, tia chớp tím vờn quanh, Hồn thú xung quanh kinh hãi tháo chạy chẳng dám lại gần.","Kiếp vân cửu tiêu ầm ầm khép lại, kiếp lôi tử kim diệt thế xé toạc màn trời giáng thẳng thiên linh, chỉ chừa lại một tia sinh lộ độ kiếp."],"Quy tắc thời hạn":null},"Tương khắc":["Thụy Thú Lâm Thế","Kiếp Lôi Đoán Cốt"],"Văn phong":"Mười vạn năm một kiếp đã chín phần chết, trời còn cố ý thêm cho ngươi một tầng thiên uy."},{"Tên gọi":"Thần Vẫn Thiên Phạt","Phẩm cấp":"Tuyệt","Hạng mục":"Mệnh cách","Phù hợp":["Thần chỉ"],"Giới thiệu":"Phạm điều kiêng kỵ của Thần giới hoặc bị vị diện cưỡng chế bài xích, trong một năm rưỡi giáng thiên phạt diệt thần","Hiệu quả":"Ven Thần vị quấn quanh ấn phạt đen kịt, mỗi lần thúc đẩy thần uy vượt mức đều chiêu mời lôi phạt thiêu đốt thần hồn, thần thức thường nghe hồi chuông cảnh báo túc sát; khi áp chế ấn phạt tạm ẩn, trong lúc đó tuyệt đối không được tùy tiện hiển lộ vĩ lực Thần giai.","Cái giá":"Hành tẩu hạ giới đâu đâu cũng bị ấn phạt kiềm chế, ưu thế Thần giai giảm sút nặng nề, vượt quy củ hoặc mãn hạn liền chiêu mời huyết lôi diệt thần.","Tấn giai":null,"Hóa giải":{"Điều kiện":"Hiến tế một kiện Thần khí thế thân chịu tội, tự giảm Thần giai bảo mạng, hoặc lập công đức tày trời tiêu trừ ấn phạt trên Thần vị"},"Tử kiếp":{"Điều kiện":"Khai cuộc tròn năm trăm bốn mươi ngày, phán quyết của Thần giới hoặc phản phệ của vị diện bùng phát triệt để, nghiền nát Thần vị xóa sổ thần hồn","Cảnh báo":["Nơi sâu trong Thần vị hiện lên một vệt ấn nứt đen tối, thỉnh thoảng có sát ý lạnh lẽo từ nơi cao tít trong hư không quét qua.","Thần lực lưu chuyển liên tục bị xiềng xích vô hình níu kéo, khung trời lờ mờ hiện dị tượng phán quyết khóa chết chân thân.","Kỳ kiếp năm trăm bốn mươi ngày đã mãn, hư không nứt toác giáng xuống huyết lôi diệt thần, Thần vị chấn động dữ dội sắp vỡ nát hoàn toàn."],"Quy tắc thời hạn":{"Loại hình":"Sau khai cuộc","Giá trị":540}},"Tương khắc":["Vị Diện Chung Linh","Chúng Niệm Quy Tông","Thần Giáng Vô Ngại","Thần Khảo Thùy Thanh","Quyền Bính Dư Vận"],"Văn phong":"Chớ bảo ngồi cao trên thần tọa là không có tử kỳ, thiên phạt giáng xuống Thần cũng hóa tro."},{"Tên gọi":"Tà Niệm Đoạt Xá","Phẩm cấp":"Tuyệt","Hạng mục":"Tâm tính","Phù hợp":["Dùng chung"],"Giới thiệu":"Trong Thức hải ẩn nấp tàn hồn hung tàn viễn cổ, mãn hạn một năm cưỡng đoạt nhục thân","Hiệu quả":"Góc tối Thức hải ẩn phục một tia tàn hồn âm độc, ngày đêm hút trộm tinh thần lực tràn ra của nhân vật chính, hễ trọng thương hôn mê hoặc tinh thần cạn kiệt liền mưu toan cướp đoạt thân xác; khi áp chế tàn hồn tạm bị phong ấn, vẫn rình cơ hội gặm lồng phá ra.","Cái giá":"Tuyệt đối không được để tinh thần lực thấu chi dẫn đến hôn mê, lại thường bị lời thì thầm tà niệm bên tai mê hoặc trượt vào con đường cực đoan giết chóc.","Tấn giai":null,"Hóa giải":{"Điều kiện":"Tìm được bí bảo tinh thần chí dương hoặc mời cường giả tinh thần đỉnh cấp bày trận, tử chiến trong Thức hải luyện hóa triệt để tàn hồn"},"Tử kiếp":{"Điều kiện":"Khai cuộc tròn ba trăm sáu mươi lăm ngày, tàn hồn tích đủ hung uy toàn diện phản công, toan nuốt chửng thần hồn đoạt xá hoàn toàn","Cảnh báo":["Trong mơ liên tục hiện lên mảnh ký ức đẫm máu xa lạ, tỉnh dậy thỉnh thoảng cảm thấy tay chân chốc lát không nghe theo sai khiến của mình.","Lời thì thầm âm lãnh bên tai ngày đêm không dứt, lúc trọng thương mệt mỏi đáy mắt chợt lóe qua tia hung quang quỷ dị.","Kỳ kiếp một năm sắp mãn, tàn hồn xé toạc vách ngăn Thức hải hóa thành sương đen nuốt trời, ý thức bản ngã sắp bị xóa bỏ hoàn toàn."],"Quy tắc thời hạn":{"Loại hình":"Sau khai cuộc","Giá trị":365}},"Tương khắc":["Linh Đài Minh Kính","Tinh Thần Hải Khoát"],"Văn phong":"Trong lớp da thịt này, từ lâu đã chẳng chỉ trú ngụ một mình linh hồn ngươi."},{"Tên gọi":"Tuyệt Mệnh Tử Khế","Phẩm cấp":"Tuyệt","Hạng mục":"Mệnh cách","Phù hợp":["Hồn sư nhân loại","Hồn thú"],"Giới thiệu":"Thân trói buộc huyết khế cổ xưa bị cấm, trốn tránh hay bội ước liền thiêu hồn xóa sổ","Hiệu quả":"Khai cuộc đã kết tử khế với một cuộc thí luyện cực hiểm, tổ chức ẩn mật hoặc tàn ấn cổ thần, hễ có ý đồ trốn tránh hay làm trái cấm ước liền bị huyết ấn thiêu đốt tâm can; khi áp chế cơn đau rát nhẹ bớt, nhưng tuyệt đối không thể tự ý xé khế ước.","Cái giá":"Hành tung bị xiềng xích tử khế trói chặt, buộc phải từng bước thực hiện giao ước hoàn thành mục tiêu hà khắc, chùn bước hay quá hạn liền kích hoạt tuyệt sát.","Tấn giai":null,"Hóa giải":{"Điều kiện":"Chín chết một sống hoàn thành thí luyện chung cực của tử khế, hoặc trả cái giá nặng nề tìm được bí pháp cưỡng chế phản phệ hủy khế ước"},"Tử kiếp":{"Điều kiện":"Làm trái thiết luật tử khế, mưu toan bỏ trốn hoặc đến hạn chót không hoàn thành giao ước, huyết khế kích nổ thiêu rụi Hồn lực và thần hồn","Cảnh báo":["Ấn văn khế ước đỏ sẫm trước ngực lúc ẩn lúc nóng rát, tựa như có một ánh nhìn lạnh băng ngày đêm dõi sát từng lời ăn tiếng nói.","Ấn văn lan tới bên cổ bắt đầu ngấm ngầm rút cạn sinh cơ, cảnh báo thí luyện hà khắc cùng hạn chót cuối cùng đã cận kề trước mắt.","Huyết quang tử khế vút trời kích nổ, xiềng máu xuyên thấu kinh mạch xoắn giết sinh cơ, duy chỉ liều chết phá khế hoặc giữ trọn giao ước mới mong giữ mạng."],"Quy tắc thời hạn":null},"Tương khắc":["Thần Khảo Thùy Thanh"],"Văn phong":"Khoảnh khắc ký xuống cái tên bằng máu, tính mạng đã nằm gọn trong lòng bàn tay khế ước."},{"Tên gọi":"Chúng Nộ Công Địch","Phẩm cấp":"Tuyệt","Hạng mục":"Mệnh cách","Phù hợp":["Dùng chung"],"Giới thiệu":"Nhân quả rước họa cả đời đều là địch, đại thế giao hội bị chính tà hợp vây tất sát","Hiệu quả":"Bất kể bản tâm thiện ác, hễ gặp tranh đoạt di tích, tà án bùng phát hay kịch biến tranh quyền, tội vạ vu oan tất đổ dồn lên nhân vật chính, cường địch các phương ngấm ngầm liên kết quyết trừ khử cho hả dạ; khi áp chế lời đồn và lệnh truy nã tạm lắng.","Cái giá":"Chốn dung thân ngày càng thu hẹp, tứ bề thọ địch, hơi lộ sơ hở yếu mềm liền chiêu mời quần hùng liên thủ xâu xé.","Tấn giai":null,"Hóa giải":{"Điều kiện":"Công khai vạch trần kẻ giật dây sau màn và liên tiếp trảm sát đầu sỏ vây tiễu để lập huyết uy, hoặc giả chết dịch dung triệt để vứt bỏ tên cũ"},"Tử kiếp":{"Điều kiện":"Đúng lúc phong vân trọng đại giao hội, nhiều thế lực đỉnh cấp mượn danh đại nghĩa bày ra đại trận vây tiễu tuyệt sát lấy thủ cấp","Cảnh báo":["Phố phường dần nổi lên lời đồn ác độc bôi nhọ nhân vật chính, những thế lực vốn trung lập đột ngột lạnh nhạt ngấm ngầm sát ý.","Truy nã lệnh của nhiều phương cùng treo thưởng hậu hĩnh dán khắp các thành lớn, tai mắt bốn bề đã bắt đầu phong tỏa yếu đạo ra khỏi thành.","Đêm phong vân đột biến, mấy vị cường địch Phong Hào cả chính lẫn tà đồng loạt kéo tới hợp vây, đại trận tuyệt sát dâng lên không trung chặt đứt mọi đường lui."],"Quy tắc thời hạn":null},"Tương khắc":["Thiên Mệnh Quy Tâm","Chúng Tinh Phủng Nguyệt","Danh Môn Phong Phạm"],"Văn phong":"Thiên hạ đều bảo ngươi đáng chết, vậy hãy xem đao của ai gãy trước."}]};

const LUCK_NOTES = {"Vị Diện Chung Linh":{"Giới thiệu":"Được trời đất ưu ái, gặp hiểm cảnh tự có khí số vị diện âm thầm che chở"},"Thụy Thú Lâm Thế":{"Giới thiệu":"Tường thụy tụ thân, tư dưỡng bách thú và dẫn động khí số tiếp dẫn"},"Chúng Niệm Quy Tông":{"Giới thiệu":"Ức triệu hương hỏa niệm lực hồi lưu, củng cố căn cơ Thần vị"},"Vạn Kiếp Bất Ma":{"Giới thiệu":"Gân cốt trăm rèn không sụp, gánh chịu phản phệ cực hạn mà bất hoại"},"Cơ Duyên Thiên Thành":{"Giới thiệu":"Vào hiểm địa ắt gặp kỳ ngộ, nhanh chân hơn người đoạt trước bí tàng"},"Nghịch Mệnh Tranh Phong":{"Giới thiệu":"Chiến ý áp đảo tuyệt cảnh, tử chiến vượt cấp luôn có thể phá hạn"},"Hồng Vận Tề Thiên":{"Giới thiệu":"Đường cùng thường hóa kỳ ngộ, chọn bảo tầm bí luôn chiếm tiên cơ"},"Tuyệt Xứ Phùng Sinh":{"Giới thiệu":"Tử cục ắt chừa sinh môn, mỗi phần truyện vào thời khắc nguy nan đều thoát chết trong gang tấc"},"Thiên Mệnh Quy Tâm":{"Giới thiệu":"Mang sẵn khí tượng thủ lĩnh, dễ thu phục hào kiệt đương thời và được các thế lực ủng hộ"},"Võ Hồn Thông Huyền":{"Giới thiệu":"Võ Hồn ẩn chứa tiềm năng lột xác sâu xa, dễ dẫn động thức tỉnh lần hai và cộng hưởng"},"Song Hạch Thiên Thành":{"Giới thiệu":"Hồn lực tự thành khí toàn, ngưng tụ Song Hồn Hạch giảm mạnh phản phệ"},"Hung Thú Chân Thân":{"Giới thiệu":"Trong thân ẩn bá huyết Hung thú viễn cổ, độ kiếp lẫn Hóa hình đều mang kỳ uy"},"Thần Giáng Vô Ngại":{"Giới thiệu":"Thấu hiểu trật tự hạ giới, hành tẩu phàm trần ít chịu bài xích của vị diện"},"Thần Khảo Thùy Thanh":{"Giới thiệu":"Khí tức phù hợp tàn ý cổ thần, cực dễ dẫn động Thần khảo cao giai"},"Dĩ Chiến Dưỡng Đạo":{"Giới thiệu":"Càng đánh càng hăng, trong huyết chiến kỳ phùng địch thủ phá cảnh thần tốc"},"Khí Đạo Thần Tượng":{"Giới thiệu":"Rèn đúc ám khí và Hồn đạo khí vừa điểm đã thông, thành khí dễ sinh linh tính"},"Linh Đài Minh Kính":{"Giới thiệu":"Thức hải trong trẻo như gương, muôn vàn huyễn mị khó xâm và nhìn thấu hư vọng"},"Tiên Thảo Thánh Thể":{"Giới thiệu":"Trăm cỏ thân hòa, dùng thiên tài địa bảo dược lực đều hóa thành căn cơ"},"Vượt Hạn Thừa Hoàn":{"Giới thiệu":"Kinh mạch cứng cỏi phi thường, giới hạn trên niên hạn hấp thu Hồn hoàn tăng vọt"},"Hồn Cốt Duyên Thâm":{"Giới thiệu":"Săn hồn thám bí dễ gặp kỳ cốt, dung hợp thuận lợi trưởng thành càng nhanh"},"Lĩnh Vực Tiên Giác":{"Giới thiệu":"Thấu tỏ vận luật Lĩnh vực, từ sớm đã chạm được ngưỡng cửa Lĩnh vực"},"Huyết Mạch Áp Chế":{"Giới thiệu":"Thân ẩn uy áp huyết mạch thượng vị, chấn nhiếp Thú Võ Hồn cùng nguồn và Hồn thú"},"Đại Khí Vãn Thành":{"Giới thiệu":"Nửa chặng đầu tích lũy dày dặn, bước vào cao giai liền phá cảnh như thủy triều"},"Dĩ Sát Chứng Đạo":{"Giới thiệu":"Sát khí ngưng tụ bất tán, trăm trận máu lửa tôi luyện sát ý lạnh lẽo"},"Đào Hoa Chiếu Mệnh":{"Giới thiệu":"Phong nghi xuất chúng hồng trần duyên sâu, dễ kết túc duyên cùng tuấn kiệt đương thời"},"Vạn Thú Cộng Tôn":{"Giới thiệu":"Trời sinh uy nghi vương giả rừng hoang, bách thú nghe điều động chẳng phạm lãnh địa"},"Kiếp Lôi Đoán Cốt":{"Giới thiệu":"Dẫn lôi đình Thiên kiếp tẩy luyện gân cốt, hóa kiếp sinh tử thành đại tạo hóa"},"Quyền Bính Dư Vận":{"Giới thiệu":"Dấu ấn quyền bính Thần vị lưu lại miên trường, ban phúc và phong ấn lập ra khó tan"},"Thần Trang Tự Dựng":{"Giới thiệu":"Thần trang, Thần khí tương dung cùng Thần thức, tổn hại tự lành và dần sinh diệu dụng"},"Nhiên Huyết Phần Khu":{"Giới thiệu":"Trong tuyệt cảnh chủ động đốt máu đổi lực, bộc phát chiến lực kinh thế trong chốc lát"},"Danh Sư Dẫn Lộ":{"Giới thiệu":"Duyên quý nhân sâu nặng, nơi ngã rẽ thường gặp cao nhân ẩn thế dốc lòng chỉ điểm"},"Tinh Thần Hải Khoát":{"Giới thiệu":"Thức hải rộng lớn hùng hậu, gánh chịu Hồn linh và lột xác Thần thức cực nhanh"},"Cơ Quan Toán Tận":{"Giới thiệu":"Thành phủ mưu lược thâm trầm, giỏi bày ám cục mượn thế kiềm chế quần hùng"},"Thương Hải Thông Thần":{"Giới thiệu":"Giám bảo sinh tài bách chiến bách thắng, lấy tài lực hùng hậu khuấy động tài nguyên"},"Tá Thế Hóa Lực":{"Giới thiệu":"Chiêu thức tròn chuyển như nước, giỏi triệt kình lực thô bạo và dẫn chiêu địch phản phệ"},"Tiềm Ảnh Vô Tung":{"Giới thiệu":"Thu liễm hơi thở giấu hình trời ban, ẩn nấp thám thính và độn tẩu xứng danh tuyệt kỹ"},"Hóa Hình Ẩn Tức":{"Giới thiệu":"Hóa hình trùng tu thú khí thu liễm sạch sẽ, khó bị Phong Hào Đấu La liếc mắt nhìn thấu"},"Thú Vực Thiên Thành":{"Giới thiệu":"Thân hợp địa lợi núi biển nguyên sinh, tác chiến sân nhà uy thế đại tăng"},"Thần Thức Động Vi":{"Giới thiệu":"Thần thức ngưng tơ dò xét kín đáo, khó chọc giận cường giả đồng giai"},"Bách Độc Bất Xâm":{"Giới thiệu":"Kinh mạch kỳ dị, kịch độc và mê yên phàm tục khó lòng tổn thương phế phủ"},"Thiên Sinh Thần Lực":{"Giới thiệu":"Gân cốt trầm hùng, chưa vận hồn lực đã mang vĩ lực nứt đá lở non"},"Hồn Kỹ Tinh Vi":{"Giới thiệu":"Thu phóng hồn kỹ cực kỳ tinh tế, tiết kiệm sức, tăng hiệu quả và giỏi phân tâm biến hóa"},"Đoán Thể Như Cương":{"Giới thiệu":"Da màng gân cốt tựa huyền thiết, sở trường chịu đòn nặng và huyết chiến trường kỳ"},"Khí Trận Kỳ Tài":{"Giới thiệu":"Tinh thông cơ quan trận văn, tu tập ám khí, hồn đạo khí và đấu khải hiệu quả gấp bội"},"Xảo Thiệt Như Hoàng":{"Giới thiệu":"Ngôn từ sắc bén viên dung, đàm phán, ly gián hay thoát thân đều nhờ tài ăn nói"},"Lâm Nguy Bất Loạn":{"Giới thiệu":"Núi sập trước mặt sắc không đổi, giữa tử cục đầu óc càng thêm thanh minh"},"Đan Dược Lương Tướng":{"Giới thiệu":"Nhìn cỏ biết tính, dùng thuốc hay thực bổ đều khử tạp tăng hiệu"},"Tật Phong Lược Ảnh":{"Giới thiệu":"Thân pháp linh động mau lẹ, đoạt tiên cơ và bôn tập vạn dặm đều xuất chúng"},"Thế Gia Để Uẩn":{"Giới thiệu":"Thừa hưởng di trạch ẩn mạch cổ tộc, thông hiểu bí văn và giữ lại ám tuyến năm xưa"},"Linh Mâu Đỗng Sát":{"Giới thiệu":"Thị lực thanh minh nhạy bén, giỏi quan sát quỹ tích hồn lực và sơ hở ngụy trang"},"Nguyên Tố Thân Hòa":{"Giới thiệu":"Được nguyên tố thiên địa ưu ái sâu sắc, công thủ đồng thuộc tính như cá gặp nước"},"Chúng Tinh Phủng Nguyệt":{"Giới thiệu":"Phong thái rạng ngời, sức hút tự nhiên tốt, nơi công khai rất dễ nổi bật xuất chúng"},"Tá Hoa Hiến Phật":{"Giới thiệu":"Giỏi quan sát cường địch tranh đấu, giữa hỗn chiến luôn khéo tay ngư ông đắc lợi"},"Nghịch Cảnh Thối Hồn":{"Giới thiệu":"Ở trong tuyệt địa áp lực cao càng gặp trắc trở càng dũng mãnh, hiệu suất khổ tu vượt hơn ngày thường"},"Linh Dược Tầm Tung":{"Giới thiệu":"Khứu giác nhạy bén, rừng rậm khe sâu dễ tìm kỳ hoa dị thảo và linh tuyền"},"Hương Hỏa Thường Tục":{"Giới thiệu":"Hạ giới còn lưu miếu cũ di dân, hương hỏa mỏng manh kéo dài không dứt"},"Minh Tưởng Tĩnh Tâm":{"Giới thiệu":"Nhập định cực nhanh, chợ ồn hay hoang dã đều có thể yên ổn tu tập hồn lực"},"Đao Đầu Thiểm Huyết":{"Giới thiệu":"Quen chốn giang hồ hiểm ác, đánh hơi sát ý và ám toán cực kỳ nhạy bén"},"Tính Toán Tỉ Mỉ":{"Giới thiệu":"Nhãn quan quản tài kinh thương độc đáo, mua bán huy động vốn tuyệt không chịu thiệt ngầm"},"Thể Kiện Như Ngưu":{"Giới thiệu":"Tinh lực dồi dào, sức bền dẻo dai, bôn ba đường dài hay đánh lâu khó mệt"},"Trưởng Bối Thiên Ái":{"Giới thiệu":"Hiểu lễ nghĩa hợp nhãn duyên, tại tông môn học viện rất dễ được tiền bối chiếu cố"},"Hồn Thú Thân Hòa":{"Giới thiệu":"Khí tức ôn hòa thuần tịnh, hồn thú không bạo lệ khó lòng chủ động thù địch"},"Thủ Xảo Tâm Tế":{"Giới thiệu":"Mười ngón cực vững, rèn đúc minh khắc và sửa lắp khí vật tinh vi ít sai sót"},"Thuận Đằng Sờ Dưa":{"Giới thiệu":"Trực giác tra án truy hung nhạy bén, luôn lần ra được dấu vết bí ẩn"},"Nghĩa Bạc Vân Thiên":{"Giới thiệu":"Trọng lời hứa giữ chữ tín, kết giao hào khách chiến hữu phần nhiều sẵn sàng vào sinh ra tử"},"Binh Pháp Thông Hiểu":{"Giới thiệu":"Giỏi quan sát chiến cục địa hình, dẫn đội đoàn chiến và bày trận vô cùng thuần thục"},"Bách Bộ Xuyên Dương":{"Giới thiệu":"Tay mắt phối hợp chuẩn kỳ lạ, hồn kỹ tầm xa và ám khí chỉ đâu trúng đó"},"Hỏa Hầu Lão Lạt":{"Giới thiệu":"Lâm trận giữ chắc lá bài tẩy, giỏi nắm kẽ hở, rất ít mạo tiến phạm sai lầm"},"Dạ Đồng Di Mạch":{"Giới thiệu":"Đôi đồng tử mang huyết vận dạ hành mỏng manh, vào đêm ám chiến thị thính thanh minh"},"Huyết Khí Sung Doanh":{"Giới thiệu":"Huyết mạch khí huyết nóng rực hùng hậu, kháng hàn kháng tà và lành thương nhanh chóng"},"Phùng Đổ Tất Doanh":{"Giới thiệu":"Vận hoạnh tài và tay may cực vượng, rút thăm, cá cược hay đặt cược hiểm thường chiếm thế thượng phong"},"Danh Môn Phong Phạm":{"Giới thiệu":"Cử chỉ quý khí thong dong, mới bước vào giới quyền quý đã tự có thể diện"},"Thú Ngữ Thông Tâm":{"Giới thiệu":"Hiểu thấu tiếng gầm và cảm xúc bách thú, giao thiệp dị tộc ít sinh hiểu lầm"},"Thần Uy Liễm Trần":{"Giới thiệu":"Thu liễm trọn vẹn thần nghi cửu thiên, lẫn giữa chốn thị tỉnh chẳng chút lộ liễu"},"Trù Nghệ Tuyệt Giai":{"Giới thiệu":"Tay nghề bếp núc bậc nhất, một bữa cơm ngon liền kéo gần lòng người"},"Tửu Lượng Kinh Nhân":{"Giới thiệu":"Ngàn chén chẳng say, trên bàn rượu dễ moi ra lời thật từ hào khách và thủ vệ nhất"},"Thị Tỉnh Bách Hiểu":{"Giới thiệu":"Lăn lộn trà lâu ngõ nhỏ như cá gặp nước, tin đồn phong thanh luôn lọt tai trước tiên"},"Biện Thức Khoáng Thạch":{"Giới thiệu":"Hiểu rõ vân sắc kim thạch, mua sắt đãi quặng khó lòng nhìn lầm"},"Tảo Khởi Tinh Thần":{"Giới thiệu":"Rạng đông tỉnh giấc tinh thần sảng khoái, tu hành buổi sớm đặc biệt chuyên tâm"},"Khắc Tinh Mù Đường":{"Giới thiệu":"Cảm giác phương hướng chuẩn xác lạ thường, rừng rậm mật đạo đi qua một lần liền không quên"},"Diện Thiện Vô Hại":{"Giới thiệu":"Mày mắt hiền hòa vẻ chất phác, lần đầu gặp mặt rất dễ khiến người khác buông lỏng đề phòng"},"Trả Giá Mặc Cả":{"Giới thiệu":"Khéo miệng giỏi kỳ kèo, đi chợ mua sắm luôn tiết kiệm được tiền và xin thêm phần bù"},"Bút Mặc Truyền Thần":{"Giới thiệu":"Nét chữ thanh tú vẽ đồ họa chỉnh tề, thư từ bái thiếp rất mực thể diện"},"Nhĩ Thông Mục Minh":{"Giới thiệu":"Ngũ giác hơi nhạy, tiếng nói khẽ cách vách cùng âm thanh nhỏ trong rừng dễ lọt vào tai"},"Da Thô Thịt Dày":{"Giới thiệu":"Từ nhỏ chịu đòn giỏi, giao đấu va chạm phần lớn chỉ bầm tím ngoài da"},"Tiểu Tài Thường Lâm":{"Giới thiệu":"Hay gặp món hời vụn vặt, túi tiền luôn chẳng đến nỗi rỗng không"},"Thủy Tính Cực Giai":{"Giới thiệu":"Xuống nước như cá, vượt sông lội biển nín thở lặn ngầm vượt xa người thường"},"Huyết Mạch Ôn Thuận":{"Giới thiệu":"Huyết khí Hồn lực bình hòa thông suốt, rất ít khi sinh bài xích với ngoại lực"},"Băng Bó Gọn Gàng":{"Giới thiệu":"Thông thạo cấp cứu ngoại thương, lúc nguy cấp có thể giữ trước một hơi cho người bị thương"},"Mèo Chó Thân Cận":{"Giới thiệu":"Chim thú sủng vật thông thường gặp liền hoan hỉ, hay dẫn đường báo vài tin khéo"},"Thiên Sát Cô Tinh":{"Giới thiệu":"Khắc thân khắc hữu khắc lương duyên, người thân cận liên tiếp gặp tai họa bất ngờ không dứt"},"Hoàn Phệ Chi Khu":{"Giới thiệu":"Mỗi lần nạp thêm Hồn hoàn mới tất sinh oán niệm phản phệ, tu vi càng cao đau đớn càng dữ dội"},"Độc Mạch Phản Phệ":{"Giới thiệu":"Kịch độc trào ngược phế phủ, mỗi độ trời âm u giờ Tý Ngọ thấu tim gặm xương"},"Chúng Bội Thân Ly":{"Giới thiệu":"Trời sinh dễ chuốc nghi kỵ bị đâm sau lưng, khó được đại thế lực tín nhiệm lâu dài"},"Vị Diện Yếm Khí":{"Giới thiệu":"Hồn lực trời đất bài xích thân này, khổ tu cực chậm lại dễ chọc giận thiên uy"},"Thú Huyết Chiêu Thú":{"Giới thiệu":"Quanh thân ẩn tỏa dị hương Hồn cốt cực phẩm, hóa thành bia sống cho Hồn sư thiên hạ"},"Thần Vị Sinh Liệt":{"Giới thiệu":"Thần vị ẩn giấu vết nứt thương tích cũ, hễ vận dụng quyền bính liền rò rỉ thần lực và phản phệ"},"Tâm Ma Phệ Hồn":{"Giới thiệu":"Thức hải ẩn náu chấp niệm tâm ma, phá cảnh huyết chiến bất cứ lúc nào cũng làm loạn thần trí"},"Bệnh Cốt Chi Ly":{"Giới thiệu":"Khí huyết hư tổn thể phách cực yếu, sợ đòn nặng lại kỵ đánh lâu cưỡng công"},"Xui Xẻo Quấn Thân":{"Giới thiệu":"Trăm việc ngang nhiên sinh biến, việc tốt lắm trắc trở còn hiểm họa tất đâm sầm trúng đích"},"Hồn Lực Lậu Đẩu":{"Giới thiệu":"Kinh mạch giữ khí không bền, thi triển kỹ năng tiêu hao Hồn lực tăng vọt rất dễ cạn kiệt"},"Sát Khí Ngoại Lộ":{"Giới thiệu":"Giữa mày toát ra khí hung sát, đi tới nơi đâu cũng dễ rước đại họa"},"Huyết Mạch Bài Xích":{"Giới thiệu":"Huyết mạch trong thân cô ngạo bài ngoại, khó dung nạp Hồn hoàn khác nguồn cùng phụ trợ"},"Tình Kiếp Phệ Tâm":{"Giới thiệu":"Động tình liền chiêu mời thảm biến, người chí ái tất thành tử địch lập trường hoặc trở mặt thành thù"},"Tán Tài Đồng Tử":{"Giới thiệu":"Tiền bạc không tụ tay, tài sản kỳ trân vào tay tất gặp tai họa bất ngờ hao tán"},"Tàn Khu Tảo Yêu":{"Giới thiệu":"Thọ nguyên tiên thiên đoạn tuyệt, sinh thần hai mươi bốn tuổi khí huyết khô cạn","Cảnh báo":["Thỉnh thoảng cảm thấy ngực tức nghẹn, sáng dậy đầu ngón tay lạnh buốt, tựa như có bệnh nặng ẩn sâu nơi tâm mạch.","Sắc mặt dần hiện vẻ trắng bệch bệnh hoạn, vận công quá sức thỉnh thoảng ho ra tia máu, ngày sinh thần càng gần hàn ý càng thấu xương.","Khoảnh khắc chuông sinh thần hai mươi bốn tuổi vang lên, Hồn lực đan điền cuộn ngược khô kiệt, tâm mạch như sợi tơ sắp đứt, chỉ còn một hơi cứu vãn sinh cơ."]},"Tảo Tuệ Tảo Chiết":{"Giới thiệu":"Sắc bén quá mức bị trời đố kỵ, ba mươi tuổi chưa bước lên Phong Hào thì Hồn hải sụp đổ","Cảnh báo":["Đêm khuya minh tưởng thỉnh thoảng nghe thấy tiếng nứt vỡ khẽ khàng trong đầu, hôm sau tỉnh dậy thái dương giật đau âm ỉ.","Vết nứt trong Thức hải lúc ẩn lúc hiện, thôi động Hồn kỹ cao giai dễ kéo theo cơn choáng váng dữ dội cùng ù tai.","Đêm Tý sinh thần ba mươi tuổi, Hồn hải nứt toác sụp đổ như đồ sứ, Hồn lực cuồng bạo sắp làm nổ tung Thức hải đoạt mạng."]},"Túc Địch Sách Mệnh":{"Giới thiệu":"Số mệnh trêu phải đại địch tuyệt thế, mãn hạn ba năm bị vây săn tất sát","Cảnh báo":["Trong bóng tối thỉnh thoảng cảm thấy ánh mắt lạnh băng rình rập, chợ đen lờ mờ lan truyền lệnh truy nã ngầm nhắm vào nhân vật chính.","Tinh nhuệ dưới trướng túc địch bắt đầu liên tục chặn giết thăm dò, một phong thư đòi mạng thấm máu đã gửi tới trước cửa.","Kỳ kiếp ba năm đã mãn, túc địch đích thân hiện thân khóa chặt đường lui bốn phía, tuyệt chiêu tất sát nhắm thẳng thủ cấp nhân vật chính."]},"Huyết Trái Nan Thường":{"Giới thiệu":"Mang trên mình nợ máu cũ cấp tông môn, mãn hạn hai năm bị tử sĩ tuyệt sát","Cảnh báo":["Trên phố tình cờ gặp kẻ lạ mặt sắc mặt oán độc theo dõi, lời đồn về huyết án năm xưa bắt đầu lan truyền khắp phố phường.","Liên tiếp hai tốp tử sĩ tự bạo chặn giết, đồng minh huyết thù đã khóa chặt tòa thành nhân vật chính thường xuyên dừng chân.","Kỳ kiếp hai năm đã tới, vài tên tử sĩ ẩn trong đám đông bất ngờ kích nổ tuyệt trận tất sát, lửa dữ sát cơ khép kín bốn bề."]},"Võ Hồn Băng Giải":{"Giới thiệu":"Bản nguyên Võ Hồn ẩn giấu vết nứt chí tử, xông qua đại quan bất cứ lúc nào cũng phản phệ nổ tung thân thể","Cảnh báo":["Lúc phóng thích Võ Hồn, hư ảnh thỉnh thoảng run nhẹ, Hồn lực xuất ra lúc mạnh lúc yếu tựa như ẩn chứa ngưng trệ.","Bề mặt Võ Hồn nổi lên vết nứt dày đặc li ti, khi áp sát bình cảnh đại quan kinh mạch đau rát như dao cắt.","Hơi thở cuối cùng khi xung kích đại quan, Võ Hồn ầm ầm chấn động dữ dội cuộn ngược toàn bộ Hồn lực, nhục thân sắp nổ tan rã."]},"Thiên Kiếp Bội Chí":{"Giới thiệu":"Đại hạn Hồn thú đến sớm lại thêm Lôi kiếp nhân đôi, độ kiếp thông thường tất hóa tro bụi","Cảnh báo":["Trời quang vô cớ vang lên tiếng sấm trầm đục, tu vi niên hạn trong thân thỉnh thoảng dấy lên xao động khó hiểu cùng uy áp ngạt thở.","Lãnh địa trú ngụ suốt ngày mây đen đè đỉnh, tia chớp tím vờn quanh, Hồn thú xung quanh kinh hãi tháo chạy chẳng dám lại gần.","Kiếp vân cửu tiêu ầm ầm khép lại, kiếp lôi tử kim diệt thế xé toạc màn trời giáng thẳng thiên linh, chỉ chừa lại một tia sinh lộ độ kiếp."]},"Thần Vẫn Thiên Phạt":{"Giới thiệu":"Phạm điều kiêng kỵ của Thần giới hoặc bị vị diện cưỡng chế bài xích, trong một năm rưỡi giáng thiên phạt diệt thần","Cảnh báo":["Nơi sâu trong Thần vị hiện lên một vệt ấn nứt đen tối, thỉnh thoảng có sát ý lạnh lẽo từ nơi cao tít trong hư không quét qua.","Thần lực lưu chuyển liên tục bị xiềng xích vô hình níu kéo, khung trời lờ mờ hiện dị tượng phán quyết khóa chết chân thân.","Kỳ kiếp năm trăm bốn mươi ngày đã mãn, hư không nứt toác giáng xuống huyết lôi diệt thần, Thần vị chấn động dữ dội sắp vỡ nát hoàn toàn."]},"Tà Niệm Đoạt Xá":{"Giới thiệu":"Trong Thức hải ẩn nấp tàn hồn hung tàn viễn cổ, mãn hạn một năm cưỡng đoạt nhục thân","Cảnh báo":["Trong mơ liên tục hiện lên mảnh ký ức đẫm máu xa lạ, tỉnh dậy thỉnh thoảng cảm thấy tay chân chốc lát không nghe theo sai khiến của mình.","Lời thì thầm âm lãnh bên tai ngày đêm không dứt, lúc trọng thương mệt mỏi đáy mắt chợt lóe qua tia hung quang quỷ dị.","Kỳ kiếp một năm sắp mãn, tàn hồn xé toạc vách ngăn Thức hải hóa thành sương đen nuốt trời, ý thức bản ngã sắp bị xóa bỏ hoàn toàn."]},"Tuyệt Mệnh Tử Khế":{"Giới thiệu":"Thân trói buộc huyết khế cổ xưa bị cấm, trốn tránh hay bội ước liền thiêu hồn xóa sổ","Cảnh báo":["Ấn văn khế ước đỏ sẫm trước ngực lúc ẩn lúc nóng rát, tựa như có một ánh nhìn lạnh băng ngày đêm dõi sát từng lời ăn tiếng nói.","Ấn văn lan tới bên cổ bắt đầu ngấm ngầm rút cạn sinh cơ, cảnh báo thí luyện hà khắc cùng hạn chót cuối cùng đã cận kề trước mắt.","Huyết quang tử khế vút trời kích nổ, xiềng máu xuyên thấu kinh mạch xoắn giết sinh cơ, duy chỉ liều chết phá khế hoặc giữ trọn giao ước mới mong giữ mạng."]},"Chúng Nộ Công Địch":{"Giới thiệu":"Nhân quả rước họa cả đời đều là địch, đại thế giao hội bị chính tà hợp vây tất sát","Cảnh báo":["Phố phường dần nổi lên lời đồn ác độc bôi nhọ nhân vật chính, những thế lực vốn trung lập đột ngột lạnh nhạt ngấm ngầm sát ý.","Truy nã lệnh của nhiều phương cùng treo thưởng hậu hĩnh dán khắp các thành lớn, tai mắt bốn bề đã bắt đầu phong tỏa yếu đạo ra khỏi thành.","Đêm phong vân đột biến, mấy vị cường địch Phong Hào cả chính lẫn tà đồng loạt kéo tới hợp vây, đại trận tuyệt sát dâng lên không trung chặt đứt mọi đường lui."]}};

const CN_BUILTIN_LUCK_NAMES = new Set(["位面钟灵","瑞兽临世","众念归宗","万劫不磨","机缘天成","逆命争锋","鸿运齐天","气运所钟","绝处逢生","天命归心","人皇气象","武魂通玄","本源通神","双核天成","混元魂核","凶兽真身","太古兽皇","神降无碍","踏尘神尊","神考垂青","神选之子","以战养道","器道神匠","造化神工","灵台明镜","太虚神镜","仙草圣体","万木朝宗","越限承环","万环归宗","魂骨缘深","神骨天成","领域先觉","万域独尊","血脉压制","皇血镇世","大器晚成","以杀证道","修罗剑心","桃花照命","红尘绝恋","万兽共尊","百兽之王","劫雷锻骨","雷劫化龙","权柄余韵","神泽万古","神装自孕","神兵化一","燃血焚躯","浴血修罗","名师引路","薪火传人","精神海阔","沧溟识海","机关算尽","执棋天下","商海通神","富可敌国","借势化力","四两拨千斤","潜影无踪","无影无相","化形隐息","人兽无间","兽域天成","沧海桑田","神识洞微","明察秋毫","百毒不侵","天生神力","魂技精微","技近乎道","锻体如钢","金刚不坏","器阵奇才","阵纹通灵","巧舌如簧","临危不乱","丹药良相","药王圣手","疾风掠影","缩地成寸","世家底蕴","权倾暗幕","灵眸洞察","破妄金瞳","元素亲和","元素之主","众星捧月","万众归望","借花献佛","鹬蚌得利","逆境淬魂","百炼成钢","灵药寻踪","百草灵鼻","香火常续","香火鼎盛","冥想静心","心如止水","刀头舔血","鹰隼警觉","精打细算","点石成金","体健如牛","长辈偏爱","掌上明珠","魂兽亲和","万灵之友","手巧心细","巧夺天工","顺藤摸瓜","洞若观火","义薄云天","肝胆相照","兵法通晓","运筹帷幄","百步穿杨","火候老辣","滴水不漏","夜瞳遗脉","暗夜行者","血气充盈","气血如炉","逢赌必赢","名门风范","王侯气度","兽语通心","百兽通言","神威敛尘","大隐于市","厨艺绝佳","酒量惊人","市井百晓","三教九流","辨识矿石","点铁识金","早起精神","路痴克星","山河在胸","面善无害","笑面藏锋","讨价还价","商谈妙手","笔墨传神","妙笔生花","耳聪目明","顺风灵耳","皮糙肉厚","铜皮铁骨","小财常临","财星高照","水性极佳","血脉温顺","百川纳海","包扎利落","杏林巧手","猫狗亲近","灵兽随行","天煞孤星","环噬之躯","毒脉反噬","众叛亲离","位面厌弃","兽血招狩","神位生裂","心魔噬魂","病骨支离","霉运缠身","魂力漏斗","煞气外露","血脉排斥","情劫噬心","散财童子","残躯早夭","早慧早折","宿敌索命","血债难偿","武魂崩解","天劫倍至","神陨天罚","邪念夺舍","绝命死契","众怒公敌"]);

// ── Khí vận · Hằng số, kiểm định & trộn gói Xưởng Sáng Tạo ──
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

// ── Cấu trúc ngoại gắn Cốt lõi tự sự ──
const isPlainObj = (x) => !!x && typeof x === 'object' && !Array.isArray(x);
const isEnded = (x) => isPlainObj(x) && (x['Đã kết thúc'] === true || x['已终结'] === true);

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
function coreDateKey(text) {
  const k = dateKey(text);
  return k != null ? k : null;
}
const CORE_ERA = Object.freeze({ "Đấu 1": 1, "Đấu 2": 2, "Thần Giới": 3, "Đấu 3": 4 });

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
    const said = v['Đã kết thúc'] === true || v['Đã kết thúc'] === 'true' || v['已终结'] === true || v['已终结'] === 'true';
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

function DLC_SHARED(CORE, INFO) {
  const coreOf = (st) => (st && st['Cốt lõi tự sự'] && typeof st['Cốt lõi tự sự'] === 'object' ? st['Cốt lõi tự sự'] : null);
  const mine = (st) => { const c = coreOf(st); return !!c && normCoreId(c['Cốt lõi']) === CORE; };
  const num = (v, d = 0) => (typeof v === 'number' && Number.isFinite(v) ? v : d);
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const list = (v) => (Array.isArray(v) ? v.filter((x) => x && typeof x === 'object') : []);
  const tierOf = (table, v) => { for (let i = 0; i < table.length; i += 1) if (v >= table[i][0]) return { i: table.length - 1 - i, name: table[i][1] }; return { i: 0, name: table[table.length - 1][1] }; };
  const META = /^[ \t]*(Góc nhìn|Nguồn gốc|Nhân vật chính|Lời thoại|Nguyên nhân tử vong|Kẻ ra tay|Thứ đã chém|Loại hình|Cái giá|Thu được|Thần chỉ|Người phát|Cảnh tượng|Nội dung|Thời hạn|Phần thưởng|Trừng phạt|Trạng thái|Tặng thưởng|Điểm rơi|Nhân vật|Bề ngoài|Mưu đồ|Quân bài|Lợi hại|Tư thế|Kẻ chủ mưu|Mục tiêu|Mặt nạ|Đối tượng|Tiêu đề|Bản nguyên|Bất hòa|Phán định|Mật danh|Chức năng|视角|来源|主角|台词|死因|下手|所斩|类型|代价|所得|神祇|发布者|场面|内容|期限|奖励|惩罚|状态|赏赐|落点|人物|表面|图谋|筹码|利弊|姿态|主谋|目标|面具|对象|标题|本源|违和|判定|代号|职能)[ \t]*[｜|][ \t]*(.*)$/u;
  function parseBlock(inner, inlineTags) {
    const meta = {}, tags = {};
    let text = String(inner == null ? '' : inner);
    for (const t of inlineTags || []) {
      tags[t] = [];
      text = text.replace(new RegExp(`<${t}>([\\s\\S]*?)(?:</${t}>|$)`, 'gu'), (_, x) => { tags[t].push(x.trim()); return ''; });
    }
    const lines = text.replace(/^\n+/u, '').split('\n');
    while (lines.length) {
      const m = META.exec(lines[0]);
      if (!m) { if (!lines[0].trim()) { lines.shift(); continue; } break; }
      if (!(m[1] in meta)) meta[m[1]] = m[2].trim();
      lines.shift();
    }
    return { meta, tags, body: lines.join('\n').trim() };
  }
  function play(kit) {
    const t = kit && typeof kit.playAt === 'function' ? kit.playAt() : null;
    return t == null ? {} : { 'data-play': true, style: { '--dlc-t': `-${t.toFixed(2)}s` } };
  }
  const part = (st) => (st && st['Thời không'] && st['Thời không']['Phần hiện tại']) || null;
  const date = (st) => String((st && st['Thời không'] && st['Thời không']['Ngày giới ngoại']) || '').replace(/\s*Đấu La lịch$/u, '');
  const endingOf = (inner) => parseBlock(inner, []);
  const ended = (c) => !!(c && c['Kết cục'] && c['Kết cục']['Đã kết thúc'] === true);
  return { CORE, INFO, coreOf, mine, num, clamp, list, tierOf, parseBlock, play, part, date, endingOf, ended };
}

// ── Khóa kết cục dùng chung qua window.__DL_END_LOCK__ ──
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
    if (!D || !D.documentElement) return;
    const m = table(), root = D.documentElement, ta = D.getElementById && D.getElementById('send_textarea');
    const first = m.size ? m.keys().next().value : null;
    if (first) {
      if (root.getAttribute(LOCK_ATTR) !== first) root.setAttribute(LOCK_ATTR, first);
      let st = D.getElementById(LOCK_STYLE);
      if (!st && D.head) { st = D.createElement('style'); st.id = LOCK_STYLE; D.head.appendChild(st); }
      const css = `html[${LOCK_ATTR}] :is(${LOCK_BTNS.join(',')}){display:none !important}`;
      if (st && st.textContent !== css) st.textContent = css;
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
    if (ending) { mine = { "Nguyên nhân tử vong": ending['Nguyên nhân tử vong'] || ending['死因'] || '' }; m.set(owner, mine); }
    else { mine = null; m.delete(owner); }
    paint();
  }
  function note() {
    try {
      const why = mine && mine['Nguyên nhân tử vong'] ? ` (${String(mine['Nguyên nhân tử vong']).slice(0, 60)})` : '';
      if (W.toastr && W.toastr.warning) W.toastr.warning(`Ván này đã kết thúc${why}, trò chuyện sẽ không tiếp tục tiến lên nữa. Muốn chơi lại, hãy xóa tầng kết cục trước.`, label, { preventDuplicates: true, timeOut: 6000 });
    } catch (_) { /* không có toastr */ }
  }
  function blockKeys(e) {
    if (!mine || e.key !== 'Enter' || e.isComposing) return;
    const ta = D && D.getElementById && D.getElementById('send_textarea');
    if (e.ctrlKey && D && D.querySelector('#chat .mes_edit_done, #chat .mes_reasoning_edit_done')) {
      const btn = D.querySelector('#chat .mes_edit_done, #chat .mes_reasoning_edit_done');
      if (btn && btn.offsetParent) return;
    }
    if (e.ctrlKey || e.altKey || (ta && D.activeElement === ta && !e.shiftKey)) { e.preventDefault(); e.stopImmediatePropagation(); note(); }
  }
  function blockClicks(e) {
    if (!mine || !e.target || !e.target.closest) return;
    if (e.target.closest(LOCK_BTNS.join(','))) { e.preventDefault(); e.stopImmediatePropagation(); note(); }
  }
  const stopper = (isEndedFn) => (type, _opt, dry) => {
    if (dry || type === 'quiet' || !isEndedFn()) return;
    try { const c = ctx(); if (c && typeof c.stopGeneration === 'function') c.stopGeneration(); } catch (e) { console.warn(`[${label}] Không thể dừng lượt tạo`, e); }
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
    "Điểm rơi": K.pick(GF_DROP_TARGETS, 'Khác', GF_DROP_ALIAS),
    "Ngày tháng": K.str('', 60),
    "Trạng thái": K.pick(['Chờ nhập sổ', 'Đã nhập sổ'], 'Chờ nhập sổ', { '待入账': 'Chờ nhập sổ', '已入账': 'Đã nhập sổ' }),
    "Từ khóa": K.pre((v) => (gfIsPlainObj(v) ? normalizeLuckRaw(v) : undefined), luckObj.optional()).catch(undefined),
  }).transform((r) => {
    if (!r['Từ khóa']) { const o = { ...r }; delete o['Từ khóa']; return o; }
    return r;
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
  const eq = h['Cấp bậc tương đương'];
  if (eq && typeof eq === 'object') {
    if (Number.isFinite(eq['Trạng thái thường'])) return eq['Trạng thái thường'];
    if (Number.isFinite(eq['Hiện tại'])) return eq['Hiện tại'];
  }
  return Number.isFinite(h['Cấp bậc Hồn lực']) ? h['Cấp bậc Hồn lực'] : 1;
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

function gfRollPoolReward({ pool, luckLib: lib, stat, gfType, tier, source, rand = Math.random, luckChance = 0.1 }) {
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
  const picked = cand.length ? cand[Math.floor(rand() * cand.length)] : null;
  const highTier = GF_TIER_UP.indexOf(tier) >= GF_TIER_UP.indexOf('Tím');
  if (highTier && (!picked || picked['Điểm rơi'] !== 'Khí vận') && rand() < luckChance) {
    const lr = gfPickLuckReward(lib, stat, tier, source, today, rand);
    if (lr) return lr;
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
  return {
    "Tên gọi": picked['Tên gọi'],
    "Phẩm cấp": picked['Phẩm cấp'],
    "Nguồn gốc": source,
    "Xuất xứ": picked['Xuất xứ'] || 'Đấu La',
    "Giải thích": picked['Giải thích'] || '',
    "Điểm rơi": gfFixDropTarget(picked['Điểm rơi'] || 'Hành trang', part),
    "Ngày tháng": today,
    "Trạng thái": 'Chờ nhập sổ',
  };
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
  const eqObj = h['Cấp bậc tương đương'];
  const eq = eqObj && typeof eqObj === 'object' ? (eqObj['Hiện tại'] ?? eqObj['Trạng thái thường'] ?? h['Cấp bậc Hồn lực']) : h['Cấp bậc Hồn lực'];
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
    eq != null ? `Cấp bậc tương đương: ${eq}` : '',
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

// ── Dùng chung giao diện Bàn tay vàng trên Thanh trạng thái & Chính văn ──
function DLGF_SHARED(GF, INFO, BRIDGE) {
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const TIER = ['Thải', 'Kim', 'Đỏ', 'Tím', 'Vàng', 'Trắng'];
  const SYS_KEY = {
    'Mô Phỏng Tương Lai': 'sim', 'Thâm Lam Cộng Điểm': 'pts', 'Chư Thiên Đánh Thuê': 'hero',
    'Điểm Danh Check-in': 'sign', 'Quay Thưởng': 'gacha', 'Nhóm Chat Xuyên Thời Đại': 'chat',
  };
  const gfOf = (st) => (st && st['Bàn tay vàng'] && typeof st['Bàn tay vàng'] === 'object' ? st['Bàn tay vàng'] : null);
  const mine = (st) => { const g = gfOf(st); return !!g && normGfId(g['Loại hình']) === GF; };

  function dayNoText(s) {
    const k = dateKey(s);
    return k == null ? null : dayNo(k);
  }
  const daysTo = (from, to) => { const a = dayNoText(from), b = dayNoText(to); return a == null || b == null ? null : b - a; };
  const short = (s) => { const k = dateKey(s); if (k == null) return '—'; const [, m, d] = splitKey(k); return `${String(d).padStart(2, '0')}.${String(m).padStart(2, '0')}`; };
  const year = (s) => { const k = dateKey(s); if (k == null) return '—'; const [y] = splitKey(k); return y < 0 ? 'Tr.' + -y : String(y); };
  const tierIn = (text) => { const m = /(Thải|Kim|Đỏ|Tím|Vàng|Trắng|彩|金|红|紫|黄|白)/iu.exec(String(text || '')); return m ? m[1] : null; };

  function motionOf(kit) {
    const raw = (kit && kit.motion) || (typeof document !== 'undefined' && document.documentElement && document.documentElement.dataset.dlMotion) || 'full';
    if (raw === 'off') return 'off';
    try { if (typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return 'off'; } catch (_) { /* ignore */ }
    return raw === 'reduced' || raw === 'lite' ? 'lite' : 'full';
  }
  const still = (kit) => motionOf(kit) !== 'full';

  function frag(html) {
    const t = document.createElement('template');
    t.innerHTML = String(html || '').trim();
    return t.content.firstElementChild;
  }

  function typeIn(el, text, kit, speed = 26) {
    if (!el) return;
    if (el._typing) { clearInterval(el._typing); el._typing = null; }
    const s = String(text || '');
    if (still(kit)) { el.innerHTML = `<q>${esc(s)}</q>`; return; }
    let i = 0;
    const q = document.createElement('q');
    const cur = document.createElement('i');
    cur.className = 'cur';
    el.replaceChildren(q, cur);
    el._typing = setInterval(() => {
      if (!el.isConnected) { clearInterval(el._typing); el._typing = null; return; }
      i += 1;
      q.textContent = s.slice(0, i);
      if (i >= s.length) {
        clearInterval(el._typing); el._typing = null;
        setTimeout(() => { if (cur.isConnected) cur.remove(); }, 1600);
      }
    }, speed);
  }

  function roll(el, to, kit, ms = 700) {
    if (!el) return;
    let tn = [...el.childNodes].find((n) => n.nodeType === 3);
    if (!tn) tn = el.insertBefore(document.createTextNode(''), el.firstChild);
    const from = Number(el.dataset.v != null ? el.dataset.v : parseFloat(tn.textContent)) || 0;
    el.dataset.v = String(to);
    if (still(kit) || from === to) { tn.textContent = String(to); return; }
    const t0 = performance.now();
    const step = () => {
      if (!el.isConnected) return;
      const p = Math.min(1, (performance.now() - t0) / ms);
      tn.textContent = String(Math.round(from + (to - from) * (1 - Math.pow(1 - p, 3))));
      if (p < 1) setTimeout(step, 16);
    };
    step();
  }

  function burst(host, x, y, colors, kit, n = 18, spread = 90) {
    if (still(kit) || !host || !host.isConnected) return;
    const cols = colors && colors.length ? colors : ['#fff'];
    for (let i = 0; i < n; i += 1) {
      const s = document.createElement('i');
      s.className = 'jp-spark';
      s.style.left = x + 'px';
      s.style.top = y + 'px';
      s.style.setProperty('--c', cols[i % cols.length]);
      host.appendChild(s);
      const a = Math.random() * Math.PI * 2;
      const r = spread * (0.4 + Math.random() * 0.8);
      if (s.animate) {
        s.animate([
          { transform: 'translate(-50%,-50%) scale(1)', opacity: 1 },
          { transform: `translate(calc(-50% + ${Math.cos(a) * r}px), calc(-50% + ${Math.sin(a) * r}px)) scale(.2)`, opacity: 0 },
        ], { duration: 700 + Math.random() * 500, easing: 'cubic-bezier(.2,.7,.2,1)' }).onfinish = () => s.remove();
      } else {
        setTimeout(() => s.remove(), 400);
      }
    }
  }

  function toast(root, msg) {
    if (!root) return;
    root.querySelectorAll('.jp-toast').forEach((t) => t.remove());
    const t = document.createElement('div');
    t.className = 'jp-toast';
    t.setAttribute('role', 'status');
    t.textContent = String(msg || '');
    root.appendChild(t);
    setTimeout(() => { if (t.isConnected) t.remove(); }, 2700);
  }

  const disabled = (kit) => (BRIDGE && typeof BRIDGE.disabled === 'function' ? BRIDGE.disabled(kit) : '');
  const act = (action, payload, opts) => (BRIDGE && typeof BRIDGE.act === 'function'
    ? BRIDGE.act(action, payload, opts)
    : Promise.resolve({ ok: false, why: 'Cầu ghi Bàn tay vàng chưa sẵn sàng' }));
  const syncBar = () => { if (BRIDGE && typeof BRIDGE.syncBar === 'function') BRIDGE.syncBar(); };

  function lockBanner(reason) {
    return reason ? `<div class="jp-lock" role="note">${esc(reason)}</div>` : '';
  }

  function caveat(extra) {
    const text = extra || 'Thao tác trên bảng sẽ ghi vào tầng AI mới nhất; khi tạo lại hoặc lướt sang phương án khác ở tầng đó, các thao tác điểm danh, quay thưởng, cộng điểm đã làm ở tầng này sẽ hoàn tác cùng lúc.';
    return `<p class="jp-caveat">${esc(text)}</p>`;
  }

  function head(G, o, kit) {
    const tone = (G && G['Khẩu vị']) || {};
    const lock = disabled(kit);
    const nameStr = tone['Tên gọi'] || o['Tên gọi'] || INFO['Tên mặc định'] || 'Hệ thống';
    const presetStr = tone['Thiết lập'] ? ' · ' + esc(tone['Thiết lập']) : ' · Tự đặt khẩu vị';
    return `<header class="jp-hd">
      <div class="jp-mark" aria-hidden="true">${o.mark || ''}</div>
      <div class="jp-nm"><b>${esc(nameStr)}</b><span>${esc(G['Loại hình'])}${presetStr}</span><button type="button" class="jp-tone-btn" data-tone-toggle ${lock ? 'disabled' : ''}>Đổi khẩu vị</button></div>
      <div class="jp-hs">${(o.stats || []).map((s) => `<div><b data-k="${esc(s.k)}">${esc(s.v)}${s.u ? `<small>${esc(s.u)}</small>` : ''}</b><span>${esc(s.label)}</span></div>`).join('')}</div>
      <p class="jp-say" aria-live="polite"></p>
    </header><div class="jp-tone" data-part="tone" hidden></div>`;
  }

  function bindToneEditor(root, G, kit) {
    const btn = root.querySelector('[data-tone-toggle]');
    const box = root.querySelector('[data-part="tone"]');
    if (!btn || !box) return;
    const customPresets = INFO && (INFO['Khẩu vị thiết lập'] || INFO['口吻预设']);
    const isChat = G['Loại hình'] === 'Nhóm Chat Xuyên Thời Đại' || customPresets === 'Bot Quản Nhóm' || customPresets === '群主机器人';
    const rawPresets = Array.isArray(customPresets)
      ? customPresets
      : ((BRIDGE && BRIDGE.tones && (isChat ? (BRIDGE.tones['Bot Quản Nhóm'] || BRIDGE.tones['群主机器人']) : (BRIDGE.tones['Hệ thống'] || BRIDGE.tones['系统']))) || []);
    const presets = normalizeGfToneList(rawPresets, INFO);
    let open = false;
    function renderBox() {
      if (!open) { box.hidden = true; box.replaceChildren(); return; }
      const tone = G['Khẩu vị'] || {};
      box.hidden = false;
      box.innerHTML = `<div class="jp-tone-in">
        <div class="jp-tone-row">
          <label><span>${isChat ? 'Tên bot' : 'Tên hệ thống'}</span><input type="text" data-tk="Tên gọi" maxlength="40" value="${esc(tone['Tên gọi'] || '')}"></label>
          <label><span>Xưng hô ${isChat ? 'bạn nhóm' : 'với bạn'}</span><input type="text" data-tk="Xưng hô" maxlength="40" value="${esc(tone['Xưng hô'] || '')}"></label>
        </div>
        ${presets.length ? `<div class="jp-tone-pre">${presets.map((p, i) => `<button type="button" data-tp="${i}" aria-pressed="${String(tone['Thiết lập'] === p['Thiết lập'])}">${esc(p['Thiết lập'])}</button>`).join('')}</div>` : ''}
        <label class="jp-tone-desc"><span>Tính cách & giọng điệu</span><textarea data-tk="Mô tả" maxlength="300" rows="2">${esc(tone['Mô tả'] || '')}</textarea></label>
        <div class="jp-tone-acts">
          <button type="button" class="jp-btn" data-tone-cancel>Hủy</button>
          <button type="button" class="jp-btn pri" data-tone-save>Lưu khẩu vị</button>
        </div>
      </div>`;
      let curPreset = tone['Thiết lập'] || null;
      const nmIn = box.querySelector('[data-tk="Tên gọi"]');
      const callIn = box.querySelector('[data-tk="Xưng hô"]');
      const descIn = box.querySelector('[data-tk="Mô tả"]');
      box.querySelectorAll('[data-tp]').forEach((b) => b.addEventListener('click', () => {
        const p = presets[Number(b.dataset.tp)];
        if (!p) return;
        curPreset = p['Thiết lập'];
        nmIn.value = (isChat ? p['Tên gọi'] : (p['Tự xưng'] || p['Tên gọi'])) || nmIn.value;
        callIn.value = p['Xưng hô'] || callIn.value;
        descIn.value = p['Mô tả'] || '';
        box.querySelectorAll('[data-tp]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      }));
      descIn.addEventListener('input', () => {
        curPreset = null;
        box.querySelectorAll('[data-tp]').forEach((x) => x.setAttribute('aria-pressed', 'false'));
      });
      box.querySelector('[data-tone-cancel]').addEventListener('click', () => { open = false; renderBox(); });
      box.querySelector('[data-tone-save]').addEventListener('click', async () => {
        const r = await act('Đổi khẩu vị', { "Tên gọi": nmIn.value, "Xưng hô": callIn.value, "Thiết lập": curPreset, "Mô tả": descIn.value });
        if (!r.ok) { toast(root, r.why || 'Chưa lưu được'); return; }
        open = false;
        toast(root, 'Đã cập nhật khẩu vị, có hiệu lực từ lượt chính văn tiếp theo');
      });
    }
    btn.addEventListener('click', () => {
      if (btn.disabled) return;
      open = !open;
      renderBox();
    });
  }

  function tasks(G, S) {
    const list = Array.isArray(G['Nhiệm vụ']) ? G['Nhiệm vụ'] : [];
    const on = list.filter((t) => t['Trạng thái'] === 'Đang tiến hành').length;
    const today = S && S['Thời không'] && S['Thời không']['Ngày giới ngoại'];
    const sysName = (G['Khẩu vị'] && G['Khẩu vị']['Tên gọi']) || 'Hệ thống';
    return `<section class="jp-sec" data-part="tasks"><h5 class="jp-st">Nhiệm vụ<em>Đang tiến hành ${on}/3</em></h5>
      ${list.length ? `<div class="jp-tks">${list.map((t) => {
        const isUnlimited = !t['Thời hạn'] || t['Thời hạn'] === 'Không hạn' || t['Thời hạn'] === '不限';
        const d = isUnlimited ? null : daysTo(today, t['Thời hạn']);
        const due = isUnlimited ? 'Không hạn' : d == null ? short(t['Thời hạn']) : d < 0 ? 'Đã quá hạn' : d === 0 ? 'Hết hạn hôm nay' : `Còn ${d} ngày`;
        const tier = tierIn(t['Phần thưởng']);
        return `<article class="jp-tk" data-c="${esc(t['Hạng mục'])}" data-s="${esc(t['Trạng thái'])}">
          <span class="jp-tk-k">${esc(t['Hạng mục'])}</span>
          <div class="jp-tk-b">
            <div class="jp-tk-t"><b>${esc(t['Tiêu đề'])}</b>${t['Trạng thái'] === 'Đang tiến hành' ? `<time data-k="${d != null && d <= 1 ? 'soon' : ''}">${esc(due)}</time>` : ''}</div>
            <p class="jp-tk-c">${esc(t['Nội dung'])}</p>
            <div class="jp-tk-f"><span class="g"${tier ? ` data-tier="${tier}" style="color:var(--c1)"` : ''}>${esc(t['Phần thưởng'])}</span>${t['Thất bại'] && t['Thất bại'] !== 'Không' && t['Thất bại'] !== '无' ? `<span class="l">${esc(t['Thất bại'])}</span>` : ''}</div>
          </div>
          ${t['Trạng thái'] !== 'Đang tiến hành' ? `<span class="jp-tk-stamp">${t['Trạng thái'] === 'Đã hoàn thành' ? 'Xong' : 'Hỏng'}</span>` : ''}
        </article>`;
      }).join('')}</div>` : `<p class="jp-none">${esc(sysName)} chưa giao nhiệm vụ.</p>`}
    </section>`;
  }

  function rewardCard(r, cls = '') {
    const cross = r['Xuất xứ'] && r['Xuất xứ'] !== 'Đấu La';
    return `<article class="jp-rw ${cls}"${r['Phẩm cấp'] ? ` data-tier="${esc(r['Phẩm cấp'])}"` : ''}>
      <div class="jp-rw-h">${r['Phẩm cấp'] ? `<span class="jp-rw-t">${esc(r['Phẩm cấp'])}</span>` : ''}<b>${esc(r['Tên gọi'])}</b>${cross ? `<span class="jp-rw-x">Xuyên giới · ${esc(r['Xuất xứ'])}</span>` : ''}</div>
      ${r['Giải thích'] ? `<p>${esc(r['Giải thích'])}</p>` : ''}
      <div class="jp-rw-f"><span class="to">${esc(r['Điểm rơi'] || 'Khác')}</span><span>${esc(r['Nguồn gốc'] || '')} · ${short(r['Ngày tháng'])}</span>${r['Trạng thái'] === 'Chờ nhập sổ' ? '<span class="wait">Chờ nhập sổ chính văn</span>' : ''}</div>
    </article>`;
  }

  function ledger(G, freshCount = 0) {
    const list = (Array.isArray(G['Chờ nhập sổ']) ? G['Chờ nhập sổ'] : []).filter((r) => r['Trạng thái'] === 'Chờ nhập sổ').slice().reverse();
    const log = Array.isArray(G['Nhật ký nhập sổ']) ? G['Nhật ký nhập sổ'] : [];
    return `<section class="jp-sec" data-part="ledger"><h5 class="jp-st">Chờ nhập sổ<em>${list.length} mục · Sẽ vào sổ ở lượt chính văn tiếp theo</em></h5>
      ${list.length ? `<div class="jp-lg">${list.map((r, i) => rewardCard(r, i < freshCount ? 'new' : '')).join('')}</div>` : '<p class="jp-none">Không có phần thưởng đang chờ nhập sổ.</p>'}
      ${log.length ? `<ol class="jp-log">${log.slice(0, 4).map((x) => `<li><b>${esc(x['Tên gọi'])}</b><span>→ ${esc(x['Điểm rơi'])}</span><time>${short(x['Ngày tháng'])}</time></li>`).join('')}</ol>` : ''}
    </section>`;
  }

  function swap(root, part, html) {
    const old = root.querySelector(`[data-part="${part}"]`);
    const nu = frag(html);
    if (old && nu) old.replaceWith(nu);
    return nu;
  }

  function dockMark(sys, iconPath, inner, k, title, kit, tab) {
    const el = frag(`<button type="button" class="jp-dk" data-sys="${esc(sys)}" data-k="${esc(k || '')}" title="${esc(title || '')}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="square" aria-hidden="true">${iconPath}</svg>${inner}</button>`);
    if (kit && typeof kit.open === 'function' && tab) el.addEventListener('click', () => kit.open(tab));
    return el;
  }

  const BLOCK_META_KEYS = new Set(['Hạng mục', 'Tiêu đề', 'Nhân vật', 'Xuất xứ', 'Giai đoạn', '类别', '标题', '人物', '出处', '阶段']);
  function parseBlock(inner) {
    const lines = String(inner == null ? '' : inner).replace(/^\n+|\n+$/gu, '').split('\n');
    const meta = {};
    let i = 0;
    for (; i < lines.length; i += 1) {
      const m = /^\s*([^｜|\s]{1,12})[｜|](.*)$/u.exec(lines[i]);
      if (!m || !BLOCK_META_KEYS.has(m[1])) break;
      meta[m[1]] = m[2].trim();
    }
    return { meta, body: lines.slice(i).join('\n').trim() };
  }

  const systemBlock = {
    render(seg, kit) {
      const { meta, body } = parseBlock(seg.inner);
      const st = kit && kit.env && kit.env.stat;
      const G = (st && st['Bàn tay vàng']) || { "Loại hình": GF, "Khẩu vị": { "Tên gọi": INFO['Tên mặc định'] } };
      const key = (INFO && INFO.key) || SYS_KEY[normGfId(G['Loại hình'])] || 'sim';
      const tone = G['Khẩu vị'] || {};
      const cat = meta['Hạng mục'] || meta['类别'] || 'Nhắc nhở';
      const title = meta['Tiêu đề'] || meta['标题'];
      const t = kit && typeof kit.playAt === 'function' ? kit.playAt() : null;
      const attrs = {
        class: 'sx qt-sx' + (t != null ? ' in' : ''),
        'data-sys': key,
        'data-cat': cat,
        style: t != null ? { '--gf-t': `-${t.toFixed(2)}s` } : null,
      };
      const lines = body ? body.split('\n').filter((l) => l.trim()) : [];
      return kit.h('section', attrs,
        kit.h('div', { class: 'sx-hd' },
          kit.h('span', { class: 'sx-ding', text: key === 'chat' ? 'Thông báo nhóm' : 'Đinh' }),
          kit.h('span', { class: 'sx-nm', text: tone['Tên gọi'] || G['Loại hình'] || 'Hệ thống' }),
          kit.h('span', { class: 'sx-k', text: cat })),
        title ? kit.h('h5', { class: 'qt-sx-t', text: title }) : null,
        lines.map((l) => kit.h('p', { class: 'sx-line' }, kit.sub ? kit.sub(l) : l)));
    },
  };

  const extraSysColor = INFO && INFO.key && !SYS_KEY[GF] && Array.isArray(INFO['Màu'])
    ? `:is(.jp,.jp-dk,.sx)[data-sys="${String(INFO.key).replace(/[^a-z0-9-]/g, '')}"]{--s1:${INFO['Màu'][0] || '#5FE3F0'};--s2:${INFO['Màu'][1] || '#04141c'};--sg:color-mix(in srgb,${INFO['Màu'][0] || '#5FE3F0'} 45%,transparent);--s3:${INFO['Màu'][2] || '#FFD36B'}}`
    : '';

  const CSS = `
@property --qa{syntax:'<angle>';inherits:false;initial-value:0deg}
@keyframes qyHue{to{--qa:360deg}}
@keyframes qyShine{0%{background-position:130% 0}55%,100%{background-position:-130% 0}}
@keyframes sxBlink{50%{opacity:0}}
@keyframes sxIn{from{opacity:0;transform:translateY(8px)}}
@keyframes sxScan{to{top:110%}}
@keyframes sxGlitch{0%{opacity:0;clip-path:inset(40% 0 52% 0);transform:translateX(-6px)}20%{opacity:1;clip-path:inset(10% 0 70% 0);transform:translateX(5px)}40%{clip-path:inset(60% 0 10% 0);transform:translateX(-3px)}60%{clip-path:inset(0 0 30% 0)}80%,100%{clip-path:inset(0);transform:none}}
@keyframes sxFlowY{to{background-position:0 14px}}
@keyframes sxRoll{from{transform:translateY(70%);opacity:0}}
@keyframes sxTurn{to{transform:rotate(405deg)}}
@keyframes sxStamp{0%{transform:rotate(-10deg) scale(2.4);opacity:0}60%{transform:rotate(-10deg) scale(.92);opacity:1}100%{transform:rotate(-10deg) scale(1)}}
@keyframes sxSweep{40%,100%{transform:translateX(100%)}}
@keyframes jpRise{from{opacity:0;transform:translateY(10px)}}
@keyframes jpPulse{50%{opacity:.2}}
@keyframes jpDrop{0%{opacity:0;transform:translateY(-16px) scale(1.04);filter:brightness(2.2)}60%{opacity:1}100%{filter:none}}
@keyframes jpToast{0%{opacity:0;transform:translate(-50%,10px)}12%,82%{opacity:1;transform:translate(-50%,0)}100%{opacity:0;transform:translate(-50%,-6px)}}
@keyframes jpSpin{to{transform:rotate(360deg)}}

:is(.jp,.jp-dk,.sx)[data-sys="sim"]{--s1:#5FE3F0;--s2:#04141c;--sg:rgba(95,227,240,.45);--s3:#FF4D6A}
:is(.jp,.jp-dk,.sx)[data-sys="pts"]{--s1:#4C9BFF;--s2:#030b1c;--sg:rgba(76,155,255,.45);--s3:#9FF3FF}
:is(.jp,.jp-dk,.sx)[data-sys="hero"]{--s1:#B994FF;--s2:#0b0718;--sg:rgba(185,148,255,.45);--s3:#FFD36B}
:is(.jp,.jp-dk,.sx)[data-sys="sign"]{--s1:#E6B562;--s2:#140c04;--sg:rgba(230,181,98,.45);--s3:#FFF0C2}
:is(.jp,.jp-dk,.sx)[data-sys="gacha"]{--s1:#FFB341;--s2:#0d0a12;--sg:rgba(255,179,65,.42);--s3:#D96BFF}
:is(.jp,.jp-dk,.sx)[data-sys="chat"]{--s1:#7CF5C8;--s2:#061412;--sg:rgba(124,245,200,.4);--s3:#D8C39A}
${extraSysColor}

#dl-root .jp :is([data-tier="Trắng"],[data-tier="白"]){--c1:#F4F1EA;--c2:#A9A291;--cg:rgba(244,241,234,.28)}
#dl-root .jp :is([data-tier="Vàng"],[data-tier="黄"]){--c1:#F2D46B;--c2:#C08A17;--cg:rgba(242,212,107,.36)}
#dl-root .jp :is([data-tier="Tím"],[data-tier="紫"]){--c1:#C3A2F2;--c2:#4E2585;--cg:rgba(176,138,224,.44)}
#dl-root .jp :is([data-tier="Đỏ"],[data-tier="红"]){--c1:#F0565E;--c2:#7A111B;--cg:rgba(224,71,79,.5)}
#dl-root .jp :is([data-tier="Kim"],[data-tier="金"]){--c1:#F6D877;--c2:#B8891F;--cg:rgba(240,207,106,.55)}
#dl-root .jp :is([data-tier="Thải"],[data-tier="彩"]){--c1:#FFE45C;--c2:#6C7BFF;--cg:rgba(255,228,92,.45)}
#dl-root .jp :is([data-tier="Ách"],[data-tier="厄"]){--c1:#A49FB1;--c2:#0A090D;--cg:rgba(0,0,0,.9)}
#dl-root .jp :is([data-tier="Tuyệt"],[data-tier="绝"]){--c1:#E0263B;--c2:#060509;--cg:rgba(150,10,26,.6)}

#dl-root .jp{--tx:#E8ECF2;--tx2:#A9B0BF;--tx3:#687084;--ln:color-mix(in srgb,var(--s1) 16%,transparent);--ln2:color-mix(in srgb,var(--s1) 32%,transparent);--ok:#7BE0A6;--bad:#FF7A86;--warn:#FFC15A;--serif:"Playfair Display","Noto Serif",Georgia,serif;--sans:"Be Vietnam Pro","Inter",system-ui,-apple-system,sans-serif;--mono:"JetBrains Mono","Cascadia Mono",Consolas,ui-monospace,monospace;--ease:cubic-bezier(.2,.7,.2,1);--snap:cubic-bezier(.7,0,.2,1);container:jp/inline-size;position:relative;isolation:isolate;min-height:100%;color:var(--tx);background:var(--s2);font:13.5px/1.65 var(--sans);overflow-x:clip;border:1px solid var(--ln)}
#dl-root .jp *,#dl-root .jp *::before,#dl-root .jp *::after{box-sizing:border-box}
#dl-root .jp button{font:inherit;color:inherit;background:none;border:0;padding:0;cursor:pointer}
#dl-root .jp :focus-visible{outline:1px solid var(--s1);outline-offset:2px}
#dl-root .jp p{margin:0}#dl-root .jp h4,#dl-root .jp h5{margin:0}
#dl-root .jp-in>*{animation:jpRise .55s var(--ease) both;animation-delay:calc(var(--i,0) * 60ms)}

#dl-root .jp-lock{padding:8px 16px;font:600 12px/1.5 var(--sans);color:var(--warn);background:rgba(255,193,90,.09);border-bottom:1px solid rgba(255,193,90,.28)}
#dl-root .jp-caveat{padding:10px 20px 14px;font:11.5px/1.55 var(--sans);color:var(--tx3);border-top:1px solid var(--ln)}

#dl-root .jp-hd{position:relative;display:grid;grid-template-columns:auto minmax(0,1fr) auto;gap:4px 16px;align-items:center;padding:18px 20px 16px;border-bottom:1px solid var(--ln);overflow:hidden}
#dl-root .jp-hd::before{content:"";position:absolute;inset:0;z-index:-1;background:radial-gradient(80% 140% at 0% 0%,color-mix(in srgb,var(--s1) 18%,transparent),transparent 60%)}
#dl-root .jp-mark{grid-row:span 2;width:54px;height:54px;color:var(--s1);filter:drop-shadow(0 0 10px var(--sg))}
#dl-root .jp-mark svg{width:100%;height:100%;overflow:visible}
#dl-root .jp-nm{display:flex;align-items:baseline;flex-wrap:wrap;gap:4px 10px;min-width:0}
#dl-root .jp-nm b{font:900 22px/1.1 var(--serif);letter-spacing:.08em;color:#fff;text-shadow:0 0 18px var(--sg)}
#dl-root .jp-nm span{font:600 10.5px/1 var(--mono);letter-spacing:.12em;color:color-mix(in srgb,var(--s1) 75%,#fff)}
#dl-root .jp .jp-tone-btn{padding:2px 8px;font:600 11px/1.5 var(--sans);color:var(--s1);border:1px solid var(--ln2);background:color-mix(in srgb,var(--s1) 8%,transparent)}
#dl-root .jp .jp-tone-btn:hover:not([disabled]){border-color:var(--s1)}
#dl-root .jp .jp-tone-btn[disabled]{opacity:.38;cursor:not-allowed}
#dl-root .jp-say{grid-column:2/4;min-height:1.65em;color:var(--tx2);font-size:13px}
#dl-root .jp-say q{quotes:"\u201c" "\u201d";color:var(--tx)}
#dl-root .jp-say .cur{display:inline-block;width:.45em;height:1em;margin-left:2px;vertical-align:-.12em;background:var(--s1);animation:sxBlink 1s steps(1) infinite}
#dl-root .jp-hs{grid-row:1;grid-column:3;display:flex;gap:18px}
#dl-root .jp-hs div{text-align:right}
#dl-root .jp-hs b{display:block;font:700 22px/1 var(--mono);color:var(--s1);text-shadow:0 0 12px var(--sg);font-variant-numeric:tabular-nums}
#dl-root .jp-hs b small{font-size:12px;color:var(--tx3);margin-left:2px}
#dl-root .jp-hs span{font:600 10px/1.9 var(--mono);letter-spacing:.12em;color:var(--tx3)}

#dl-root .jp-tone{padding:12px 20px 14px;background:rgba(0,0,0,.32);border-bottom:1px solid var(--ln)}
#dl-root .jp-tone-in{display:flex;flex-direction:column;gap:10px}
#dl-root .jp-tone-row{display:grid;grid-template-columns:1fr 1fr;gap:10px}
#dl-root .jp-tone label{display:flex;flex-direction:column;gap:4px;font-size:12px;color:var(--tx2)}
#dl-root .jp-tone input,#dl-root .jp-tone textarea{width:100%;padding:7px 10px;font:13px/1.5 var(--sans);color:var(--tx);background:#05060a;border:1px solid var(--ln2);outline:none;border-radius:0}
#dl-root .jp-tone input:focus,#dl-root .jp-tone textarea:focus{border-color:var(--s1)}
#dl-root .jp-tone-pre{display:flex;flex-wrap:wrap;gap:6px}
#dl-root .jp .jp-tone-pre button{padding:4px 10px;font:600 12px/1.4 var(--serif);color:var(--tx2);border:1px solid var(--ln2);background:rgba(255,255,255,.02)}
#dl-root .jp .jp-tone-pre button[aria-pressed="true"]{color:var(--s2);background:var(--s1);border-color:var(--s1)}
#dl-root .jp-tone-acts{display:flex;justify-content:flex-end;gap:8px}
#dl-root .jp .jp-tone-acts .jp-btn{min-height:34px;padding:0 14px;font-size:12px}

#dl-root .jp-sec{position:relative;padding:16px 20px}
#dl-root .jp-sec+.jp-sec{border-top:1px solid var(--ln)}
#dl-root .jp-st{display:flex;align-items:center;gap:10px;margin:0 0 12px;font:700 11px/1 var(--mono);letter-spacing:.18em;color:color-mix(in srgb,var(--s1) 80%,#fff)}
#dl-root .jp-st::before{content:"";width:14px;height:2px;background:var(--s1);box-shadow:0 0 6px var(--s1)}
#dl-root .jp-st::after{content:"";flex:1;height:1px;background:linear-gradient(90deg,var(--ln2),transparent)}
#dl-root .jp-st em{order:2;font-style:normal;font-weight:500;letter-spacing:.08em;color:var(--tx3)}
#dl-root .jp-none{color:var(--tx3);font-size:12.5px}

#dl-root .jp .jp-btn{position:relative;display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:40px;padding:0 18px;font:700 13px/1 var(--serif);letter-spacing:.12em;color:var(--s1);border:1px solid var(--ln2);background:color-mix(in srgb,var(--s1) 6%,transparent);clip-path:polygon(7px 0,100% 0,100% calc(100% - 7px),calc(100% - 7px) 100%,0 100%,0 7px);transition:background .25s,border-color .25s,color .25s,transform .15s}
#dl-root .jp .jp-btn:hover:not([disabled]){border-color:var(--s1);background:color-mix(in srgb,var(--s1) 14%,transparent)}
#dl-root .jp .jp-btn:active:not([disabled]){transform:translateY(1px)}
#dl-root .jp .jp-btn.pri{color:var(--s2);background:linear-gradient(100deg,color-mix(in srgb,var(--s1) 80%,#fff),var(--s1));border-color:transparent;box-shadow:0 0 18px var(--sg)}
#dl-root .jp .jp-btn[disabled]{opacity:.38;cursor:not-allowed;filter:saturate(.3)}
#dl-root .jp .jp-btn svg{width:15px;height:15px}
#dl-root .jp .jp-seg{display:inline-flex;border:1px solid var(--ln2)}
#dl-root .jp .jp-seg button{padding:7px 14px;font:600 12px/1 var(--serif);letter-spacing:.1em;color:var(--tx2);transition:background .25s,color .25s}
#dl-root .jp .jp-seg button[aria-pressed="true"]{color:var(--s2);background:var(--s1)}
#dl-root .jp-chip{display:inline-flex;align-items:center;gap:5px;padding:2px 7px;font:600 11px/1.5 var(--mono);letter-spacing:.06em;color:var(--tx2);border:1px solid var(--ln2)}
#dl-root .jp-chip[data-tier]{color:var(--c1);border-color:color-mix(in srgb,var(--c1) 45%,transparent);background:color-mix(in srgb,var(--c1) 8%,transparent)}

#dl-root .jp-tks{display:grid;gap:8px}
#dl-root .jp-tk{--kc:var(--tx3);position:relative;display:grid;grid-template-columns:28px minmax(0,1fr);background:rgba(255,255,255,.025);border:1px solid var(--ln);overflow:hidden;transition:border-color .3s,background .3s}
#dl-root .jp-tk:is([data-c="Chính tuyến"],[data-c="主线"]){--kc:var(--s1)}
#dl-root .jp-tk:is([data-c="Đột xuất"],[data-c="突发"]){--kc:#FF9A3D}
#dl-root .jp-tk:hover{border-color:var(--ln2);background:rgba(255,255,255,.04)}
#dl-root .jp-tk-k{display:grid;place-items:center;writing-mode:vertical-rl;font:800 10.5px/1 var(--serif);letter-spacing:.12em;color:var(--s2);background:var(--kc)}
#dl-root .jp-tk:is([data-c="Thường nhật"],[data-c="日常"]) .jp-tk-k{color:var(--tx2);background:rgba(255,255,255,.06)}
#dl-root .jp-tk:is([data-c="Đột xuất"],[data-c="突发"]) .jp-tk-k{background:repeating-linear-gradient(-45deg,#FF9A3D 0 6px,#E07A1C 6px 12px)}
#dl-root .jp-tk-b{padding:9px 12px 10px;min-width:0}
#dl-root .jp-tk-t{display:flex;align-items:baseline;gap:10px}
#dl-root .jp-tk-t b{font:700 14px/1.4 var(--serif);letter-spacing:.04em}
#dl-root .jp-tk-t time{margin-left:auto;flex:none;font:600 11px/1 var(--mono);color:var(--tx3)}
#dl-root .jp-tk-t time[data-k="soon"]{color:var(--warn)}
#dl-root .jp-tk-c{margin-top:3px;color:var(--tx2);font-size:12.5px}
#dl-root .jp-tk-f{display:flex;flex-wrap:wrap;gap:6px 14px;margin-top:7px;font-size:11.5px;color:var(--tx3)}
#dl-root .jp-tk-f .g{color:var(--tx)}#dl-root .jp-tk-f .g::before{content:"Thưởng ";color:var(--kc);font-family:var(--mono)}
#dl-root .jp-tk-f .l::before{content:"Phạt ";color:var(--bad);font-family:var(--mono)}
#dl-root .jp-tk:is([data-s="Đã hoàn thành"],[data-s="已完成"],[data-s="Đã thất bại"],[data-s="已失败"]){opacity:.55}
#dl-root .jp-tk:is([data-s="Đã hoàn thành"],[data-s="已完成"]) .jp-tk-t b{text-decoration:line-through;text-decoration-color:color-mix(in srgb,var(--ok) 70%,transparent)}
#dl-root .jp-tk:is([data-s="Đã thất bại"],[data-s="已失败"]) .jp-tk-t b{text-decoration:line-through;text-decoration-color:var(--bad)}
#dl-root .jp-tk-stamp{position:absolute;right:12px;bottom:6px;padding:1px 6px;font:900 13px/1.3 var(--serif);letter-spacing:.15em;border:2px solid;transform:rotate(-8deg);opacity:.9}
#dl-root .jp-tk:is([data-s="Đã hoàn thành"],[data-s="已完成"]) .jp-tk-stamp{color:var(--ok)}
#dl-root .jp-tk:is([data-s="Đã thất bại"],[data-s="已失败"]) .jp-tk-stamp{color:var(--bad)}

#dl-root .jp-lg{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:8px}
#dl-root .jp-rw{position:relative;padding:10px 12px 10px 15px;border:1px solid color-mix(in srgb,var(--c1,#888) 30%,transparent);background:linear-gradient(100deg,color-mix(in srgb,var(--c1,#888) 13%,transparent),transparent 70%),rgba(0,0,0,.25);overflow:hidden}
#dl-root .jp-rw::before{content:"";position:absolute;left:0;top:0;bottom:0;width:3px;background:var(--c1,#888);box-shadow:0 0 10px var(--c1,#888)}
#dl-root .jp-rw:is([data-tier="Thải"],[data-tier="彩"])::before{background:linear-gradient(180deg,#FF5A5F,#FFE45C,#5FD88A,#3FC1F0,#D96BFF)}
#dl-root .jp-rw:is([data-tier="Kim"],[data-tier="金"])::after,#dl-root .jp-rw:is([data-tier="Thải"],[data-tier="彩"])::after{content:"";position:absolute;inset:0;background:linear-gradient(110deg,transparent 40%,rgba(255,240,190,.16) 50%,transparent 60%);background-size:250% 100%;animation:qyShine 4.4s var(--ease) infinite;pointer-events:none}
#dl-root .jp-rw-h{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
#dl-root .jp-rw-h b{font:700 14.5px/1.35 var(--serif);color:#fff}
#dl-root .jp-rw-t{flex:none;padding:1px 5px;font:800 10.5px/1.4 var(--mono);color:#0b0c10;background:var(--c1,#888)}
#dl-root .jp-rw:is([data-tier="Thải"],[data-tier="彩"]) .jp-rw-t{background:linear-gradient(90deg,#FF5A5F,#FFE45C,#3FC1F0,#D96BFF)}
#dl-root .jp-rw-x{margin-left:auto;flex:none;padding:1px 6px;font:700 10.5px/1.4 var(--mono);letter-spacing:.06em;color:var(--s3);border:1px solid color-mix(in srgb,var(--s3) 55%,transparent);text-shadow:0 0 6px var(--s3)}
#dl-root .jp-rw p{margin-top:4px;color:var(--tx2);font-size:12px}
#dl-root .jp-rw-f{display:flex;align-items:center;gap:10px;margin-top:7px;font:600 10.5px/1 var(--mono);color:var(--tx3);letter-spacing:.05em;flex-wrap:wrap}
#dl-root .jp-rw-f .to{color:var(--tx)}#dl-root .jp-rw-f .to::before{content:"→ ";color:var(--c1,#888)}
#dl-root .jp-rw-f .wait{margin-left:auto;display:inline-flex;align-items:center;gap:5px;color:var(--warn)}
#dl-root .jp-rw-f .wait::before{content:"";width:5px;height:5px;background:var(--warn);animation:jpPulse 1.4s ease-in-out infinite}
#dl-root .jp-rw.new{animation:jpDrop .7s var(--snap) both}
#dl-root .jp-log{display:grid;gap:2px;margin-top:10px;padding:0;margin-bottom:0;font-size:12px;color:var(--tx3)}
#dl-root .jp-log li{display:flex;gap:10px;list-style:none}
#dl-root .jp-log b{font-weight:500;color:var(--tx2)}#dl-root .jp-log time{margin-left:auto;font-family:var(--mono)}

#dl-root .jp-toast{position:absolute;left:50%;bottom:14px;z-index:30;max-width:calc(100% - 32px);padding:9px 16px;font:600 13px/1.4 var(--serif);letter-spacing:.04em;color:var(--s2);background:var(--s1);box-shadow:0 0 24px var(--sg);transform:translateX(-50%);animation:jpToast 2.6s var(--ease) both;pointer-events:none}
#dl-root .jp-spark{position:absolute;z-index:25;width:4px;height:4px;background:var(--c,#fff);box-shadow:0 0 6px var(--c,#fff);pointer-events:none}

#dl-root .jp-dk{display:inline-flex;align-items:center;gap:5px;padding:2px 6px;font:700 12px/1 ui-monospace,Consolas,monospace;color:var(--s1);font-variant-numeric:tabular-nums;background:transparent;border:0;cursor:pointer;white-space:nowrap}
#dl-root .jp-dk svg{width:15px;height:15px;flex:none;filter:drop-shadow(0 0 4px var(--sg))}
#dl-root .jp-dk small{font-weight:500;color:var(--dl-ink3,#7a8090)}
#dl-root .jp-dk[data-k="dim"]{color:var(--dl-ink3,#7a8090)}
#dl-root .jp-dk[data-k="hot"] svg{animation:jpPulse 1.6s ease-in-out infinite}
#dl-root .jp-dk .dot{width:6px;height:6px;background:var(--s3);box-shadow:0 0 6px var(--s3)}

[data-dlp-theme] .sx{position:relative;max-width:560px;margin:16px auto;padding:14px 18px 16px;font:14.5px/1.75 var(--dlp-sans,system-ui,sans-serif);color:#E8ECF2;background:var(--s2);border:1px solid color-mix(in srgb,var(--s1) 45%,transparent);isolation:isolate;overflow:hidden;--dlp-on:#E8ECF2;--dlp-on2:#A9B0BF}
[data-dlp-theme] .sx-hd{display:flex;align-items:center;gap:10px;margin-bottom:8px}
[data-dlp-theme] .sx-ding{font:900 15px/1 var(--dlp-serif,serif);letter-spacing:.18em;color:var(--s1)}
[data-dlp-theme] .sx-nm{font:700 13px/1 var(--dlp-serif,serif);letter-spacing:.12em;color:#fff}
[data-dlp-theme] .sx-k{margin-left:auto;padding:4px 8px;font:600 11px/1 ui-monospace,Consolas,monospace;letter-spacing:.12em;color:var(--s2);background:var(--s1)}
[data-dlp-theme] .qt-sx-t{margin:0 0 4px;font:800 15px/1.4 var(--dlp-serif,serif);letter-spacing:.06em;color:#fff}
[data-dlp-theme] .qt-sx:is([data-cat="Cảnh báo"],[data-cat="警告"]) .sx-k{background:#FF7A86!important;color:#1a0508!important}
[data-dlp-theme] .qt-sx:is([data-cat="Nhiệm vụ thất bại"],[data-cat="任务失败"]) .sx-k{background:#6f7689!important;color:#fff!important}
[data-dlp-theme] .sx-line{margin:4px 0 0;min-height:1.5em}
[data-dlp-theme] .sx.in{animation:sxIn .7s var(--gf-t,0s) cubic-bezier(.7,0,.2,1) both}
[data-dlp-theme] .sx[data-sys="sim"]{background:linear-gradient(180deg,rgba(8,40,52,.9),rgba(3,16,22,.94)),var(--s2);border-color:rgba(95,227,240,.55);box-shadow:0 0 24px rgba(95,227,240,.16),inset 0 0 30px rgba(95,227,240,.08)}
[data-dlp-theme] .sx[data-sys="sim"]::before{content:"";position:absolute;inset:0;z-index:-1;background:repeating-linear-gradient(0deg,rgba(95,227,240,.06) 0 1px,transparent 1px 3px)}
[data-dlp-theme] .sx[data-sys="sim"]::after{content:"";position:absolute;left:0;right:0;top:-30%;height:30%;background:linear-gradient(180deg,transparent,rgba(95,227,240,.14),transparent);animation:sxScan 3.2s linear infinite;pointer-events:none}
[data-dlp-theme] .sx[data-sys="sim"] .sx-nm::before{content:"◇ ";color:var(--s1)}
[data-dlp-theme] .sx[data-sys="sim"].in{animation:sxGlitch .6s var(--gf-t,0s) steps(6) both}
[data-dlp-theme] .sx[data-sys="pts"]{padding-left:26px;background:linear-gradient(100deg,rgba(10,36,84,.95),rgba(3,11,28,.96));border-color:rgba(76,155,255,.5);font-family:ui-monospace,Consolas,monospace;font-size:13.5px}
[data-dlp-theme] .sx[data-sys="pts"]::before{content:"";position:absolute;left:9px;top:12px;bottom:12px;width:4px;background:repeating-linear-gradient(180deg,var(--s1) 0 3px,transparent 3px 7px);opacity:.7;animation:sxFlowY 1.2s linear infinite}
[data-dlp-theme] .sx[data-sys="pts"] .sx-ding{font-family:ui-monospace,Consolas,monospace;letter-spacing:.08em}
[data-dlp-theme] .sx[data-sys="hero"]{background:radial-gradient(60% 90% at 85% 0%,rgba(185,148,255,.28),transparent 70%),radial-gradient(1px 1px at 20% 30%,#fff8,transparent),radial-gradient(1px 1px at 70% 60%,#fff6,transparent),radial-gradient(1px 1px at 40% 80%,#fff7,transparent),linear-gradient(180deg,#120b26,#07040f);border:1px solid rgba(255,211,107,.45);border-top:2px solid var(--s3)}
[data-dlp-theme] .sx[data-sys="hero"] .sx-ding{color:var(--s3)}
[data-dlp-theme] .sx[data-sys="hero"] .sx-k{background:linear-gradient(90deg,var(--s3),var(--s1))}
[data-dlp-theme] .sx[data-sys="hero"]::after{content:"";position:absolute;right:-40px;top:-40px;width:120px;height:120px;border:1px solid rgba(255,211,107,.25);transform:rotate(45deg);box-shadow:0 0 0 10px rgba(185,148,255,.06),0 0 0 22px rgba(185,148,255,.04);animation:sxTurn 18s linear infinite;z-index:-1}
[data-dlp-theme] .sx[data-sys="sign"]{background:linear-gradient(135deg,rgba(230,181,98,.10),transparent 40%),linear-gradient(180deg,#24160a,#130b04);border:1px solid #8a6328;box-shadow:inset 0 0 0 3px #130b04,inset 0 0 0 4px rgba(230,181,98,.5)}
[data-dlp-theme] .sx[data-sys="sign"] .sx-ding,[data-dlp-theme] .sx[data-sys="sign"] .sx-nm{color:var(--s3)}
[data-dlp-theme] .sx[data-sys="sign"] .sx-k{color:#2a1808;background:linear-gradient(180deg,#F4D28E,#B9852F)}
[data-dlp-theme] .sx[data-sys="sign"]::after{content:"KÝ";position:absolute;right:14px;bottom:10px;z-index:-1;display:grid;place-items:center;width:46px;height:46px;font:900 20px/1 var(--dlp-serif,serif);color:rgba(230,181,98,.22);border:2px solid rgba(230,181,98,.22);transform:rotate(-10deg)}
[data-dlp-theme] .sx[data-sys="sign"].in::after{animation:sxStamp .7s .25s cubic-bezier(.7,0,.2,1) both}
[data-dlp-theme] .sx[data-sys="gacha"]{padding-top:18px;background:linear-gradient(180deg,#1a1222,#0b0810);border-color:rgba(255,179,65,.4)}
[data-dlp-theme] .sx[data-sys="gacha"]::before{content:"";position:absolute;left:0;right:0;top:0;height:4px;background:linear-gradient(90deg,#F4F1EA 0 16.6%,#F2D46B 0 33.3%,#C3A2F2 0 50%,#F0565E 0 66.6%,#F6D877 0 83.3%,transparent 0),conic-gradient(from var(--qa,0deg),#FF5A5F,#FFE45C,#3FC1F0,#D96BFF,#FF5A5F);animation:qyHue 4s linear infinite}
[data-dlp-theme] .sx[data-sys="gacha"]::after{content:"";position:absolute;inset:0;z-index:-1;background:linear-gradient(100deg,transparent 35%,rgba(255,236,190,.12),transparent 65%);transform:translateX(-100%);animation:sxSweep 3.4s cubic-bezier(.2,.7,.2,1) infinite}
[data-dlp-theme] .sx[data-sys="chat"]{background:linear-gradient(180deg,#0c201d,#061210);border-color:rgba(124,245,200,.4);border-left:3px solid var(--s1)}
[data-dlp-theme] .sx[data-sys="chat"] .sx-ding{font-size:13px;letter-spacing:.08em}

@container jp (max-width:560px){
  #dl-root .jp-hd{grid-template-columns:auto minmax(0,1fr);padding:14px 16px 12px}
  #dl-root .jp-hs{grid-column:1/-1;grid-row:auto;justify-content:flex-start;gap:22px;padding-top:6px}
  #dl-root .jp-hs div{text-align:left}
  #dl-root .jp-say{grid-column:1/-1}
  #dl-root .jp-mark{width:44px;height:44px;grid-row:span 1}
  #dl-root .jp-nm b{font-size:19px}
  #dl-root .jp-sec{padding:14px 16px}
  #dl-root .jp-lg{grid-template-columns:1fr}
  #dl-root .jp-st{flex-wrap:wrap;row-gap:5px;white-space:nowrap}
  #dl-root .jp-st em{order:3;flex:1 0 100%;padding-left:24px;font-size:10px;letter-spacing:.06em;white-space:normal}
  #dl-root .jp-tone-row{grid-template-columns:1fr}
}
#dl-root[data-motion="off"] .jp *,#dl-root[data-motion="off"] .jp *::before,#dl-root[data-motion="off"] .jp *::after,#dl-root[data-motion="off"] .jp-dk svg,[data-dlp-motion="off"] .sx,[data-dlp-motion="off"] .sx *,[data-dlp-motion="off"] .sx::before,[data-dlp-motion="off"] .sx::after{animation:none!important;transition:none!important}
#dl-root[data-motion="reduced"] .jp-rw::after,#dl-root[data-motion="reduced"] .jp-say .cur,#dl-root[data-motion="reduced"] .jp-dk[data-k="hot"] svg,[data-dlp-motion="reduced"] .sx::before,[data-dlp-motion="reduced"] .sx::after{animation:none!important}
@media (prefers-reduced-motion:reduce){#dl-root .jp *,#dl-root .jp *::before,#dl-root .jp *::after,#dl-root .jp-dk svg,[data-dlp-theme] .sx,[data-dlp-theme] .sx *,[data-dlp-theme] .sx::before,[data-dlp-theme] .sx::after{animation:none!important;transition:none!important}}
`;
  return {
    GF, INFO, BRIDGE, CSS, TIER, esc, gfOf, mine, dayNo: dayNoText, daysTo, short, year, tierIn,
    motionOf, still, frag, typeIn, roll, burst, toast, disabled, act, syncBar,
    lockBanner, caveat, head, bindToneEditor, tasks, rewardCard, ledger, swap, dockMark,
    parseBlock, systemBlock,
  };
}

// ── Máy chủ mở rộng chính thức (window.DLExt / window.__DL_EXT__ / window.registerDLExt) ──
function createDLExtHost(hostDeps) {
  const {
    hostZ, hostEventOn, hostRegisterMvuSchema, hostWaitGlobalInitialized,
    hostGetVariables, hostReplaceVariables, hostGenerateRaw,
  } = hostDeps;

  const W = (() => {
    try {
      if (typeof window !== 'undefined' && window.parent && window.parent !== window && window.parent.document) return window.parent;
    } catch (_) { /* khác domain */ }
    return typeof window !== 'undefined' ? window : globalThis;
  })();
  const D = W && W.document ? W.document : null;
  const MapCtor = (W && W.Map) || Map;

  const EVENTS = {
    CHAT_CHANGED: 'chat_id_changed', MESSAGE_RECEIVED: 'message_received', MESSAGE_SENT: 'message_sent',
    MESSAGE_SWIPED: 'message_swiped', MESSAGE_EDITED: 'message_edited', MESSAGE_UPDATED: 'message_updated',
    MESSAGE_DELETED: 'message_deleted', GENERATION_STARTED: 'generation_started',
    GENERATION_ENDED: 'generation_ended', GENERATION_STOPPED: 'generation_stopped',
  };
  const OPENING_KEYS = ['Mở đầu Đấu La', '斗罗开局'];
  const BUILTIN_GF_KEYS = new Set(GFS.map((g) => GF_INFO[g].key));

  function ensureMap(obj, key) {
    const cur = obj && obj[key];
    if (cur && typeof cur.get === 'function' && typeof cur.set === 'function') return cur;
    const m = new MapCtor();
    if (obj) obj[key] = m;
    return m;
  }
  function emit(win, name, detail) {
    if (!win || typeof win.dispatchEvent !== 'function') return;
    try {
      const CEv = win.CustomEvent || (typeof CustomEvent === 'function' ? CustomEvent : null);
      if (detail !== undefined && typeof CEv === 'function') { win.dispatchEvent(new CEv(name, { detail })); return; }
      const Ev = CEv || win.Event || (typeof Event === 'function' ? Event : null);
      if (typeof Ev === 'function') win.dispatchEvent(new Ev(name));
    } catch (_) { /* trang chính đã đóng */ }
  }
  function registry(key) {
    const m = W && W[key];
    if (m && typeof m.get === 'function' && typeof m.set === 'function') return m;
    const created = new MapCtor();
    if (W) W[key] = created;
    return created;
  }
  function sanitizeSvg(raw) {
    const s = typeof raw === 'string' ? raw.trim() : '';
    if (!s) return '';
    return s.replace(/<script[\s\S]*?<\/script>/giu, '')
      .replace(/\son[a-z]+\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/giu, '')
      .replace(/javascript\s*:/giu, '');
  }
  function isFrameDead(sw) {
    if (!sw || sw === W || (typeof window !== 'undefined' && sw === window)) return false;
    try {
      if (sw.closed === true) return true;
      if (sw.frameElement && sw.frameElement.isConnected === false) return true;
    } catch (_) { return true; }
    return false;
  }
  function ctxOf() {
    try { return W && W.SillyTavern && W.SillyTavern.getContext ? W.SillyTavern.getContext() : null; } catch (_) { return null; }
  }
  function callGetVars(sw, opt) {
    const fns = [sw && sw.getVariables, hostGetVariables, W && W.getVariables];
    for (const fn of fns) {
      if (typeof fn !== 'function') continue;
      try { return fn(opt); } catch (_) { /* thử tiếp */ }
    }
    return {};
  }
  function openingRecord(sw) {
    try {
      const v = callGetVars(sw, { type: 'chat' });
      for (const k of OPENING_KEYS) {
        if (v && v[k] && typeof v[k] === 'object') return v[k];
      }
      return null;
    } catch (_) { return null; }
  }
  function mvuOf(sw) {
    return (sw && sw.Mvu) || (typeof window !== 'undefined' && window.Mvu) || (W && W.Mvu) || null;
  }
  function latestStatAny(sw) {
    const c = ctxOf(), n = c && Array.isArray(c.chat) ? c.chat.length : 0;
    for (let i = n - 1; i >= 0; i -= 1) {
      try {
        const M = mvuOf(sw);
        const v = M && typeof M.getMvuData === 'function'
          ? M.getMvuData({ type: 'message', message_id: i })
          : callGetVars(sw, { type: 'message', message_id: i });
        if (v && v.stat_data && typeof v.stat_data === 'object' && Object.keys(v.stat_data).length) return v.stat_data;
      } catch (_) { /* bỏ qua */ }
    }
    return null;
  }
  function latestAiFloor(sw) {
    const c = ctxOf(), list = c && Array.isArray(c.chat) ? c.chat : [];
    for (let i = list.length - 1; i >= 0; i -= 1) {
      const m = list[i];
      if (!m || m.is_user || m.is_system) continue;
      try {
        const M = mvuOf(sw);
        const v = M && typeof M.getMvuData === 'function'
          ? M.getMvuData({ type: 'message', message_id: i })
          : callGetVars(sw, { type: 'message', message_id: i });
        if (v && v.stat_data && typeof v.stat_data === 'object' && Object.keys(v.stat_data).length) {
          return { floor: i, data: v, stat: v.stat_data };
        }
      } catch (_) { /* bỏ qua */ }
    }
    return null;
  }
  async function writeFloor(sw, floor, data) {
    const M = mvuOf(sw);
    if (M && typeof M.replaceMvuData === 'function') { await M.replaceMvuData(data, { type: 'message', message_id: floor }); return; }
    const rep = (sw && sw.replaceVariables) || hostReplaceVariables || (W && W.replaceVariables);
    if (typeof rep === 'function') { await rep(data, { type: 'message', message_id: floor }); return; }
    throw new Error('Không tìm thấy Mvu.replaceMvuData hoặc replaceVariables');
  }
  async function backgroundGenerate(sw, messages, opts = {}) {
    try {
      const ph = W && W.__DL_PHONE__;
      if (ph && typeof ph.generate === 'function') return await ph.generate(messages, opts);
    } catch (e) { if (e && e.fromPhoneApi) throw e; }
    const gen = (sw && sw.generateRaw) || hostGenerateRaw || (W && W.generateRaw);
    if (typeof gen === 'function') {
      const out = await gen({ ordered_prompts: messages, should_stream: false, ...(opts.max_tokens ? { max_tokens: opts.max_tokens } : {}) });
      return { text: String(out || ''), via: 'tavern' };
    }
    throw new Error('Môi trường hiện tại không có API tạo nền khả dụng (chưa bật Tiểu Điện Thoại Đấu La và không thấy generateRaw)');
  }
  function disabledReason(kit, statHint) {
    if (kit && kit.floor != null) return 'Đang xem bản chụp lịch sử, hãy quay về tầng mới nhất để thao tác';
    try {
      if (W && W.DLStatusBar && W.DLStatusBar.state && W.DLStatusBar.state.floor != null) {
        return 'Đang xem bản chụp lịch sử, hãy quay về tầng mới nhất để thao tác';
      }
    } catch (_) { /* bỏ qua */ }
    if (D && D.body && D.body.dataset && D.body.dataset.generating === 'true') return 'AI đang viết, hãy đợi lượt này xong rồi thao tác';
    if (D && D.documentElement && D.documentElement.hasAttribute && D.documentElement.hasAttribute('data-dlc-ended')) {
      return 'Ván này đã kết thúc, không thể thao tác thêm';
    }
    if (statHint && typeof statHint === 'object') {
      const lEnd = statHint['Nhân vật chính'] && statHint['Nhân vật chính']['Khí vận'] && statHint['Nhân vật chính']['Khí vận']['Kết cục'];
      const cEnd = statHint['Cốt lõi tự sự'] && statHint['Cốt lõi tự sự']['Kết cục'];
      if ((lEnd && lEnd['Đã kết thúc'] === true) || (cEnd && cEnd['Đã kết thúc'] === true)) return 'Ván này đã kết thúc, không thể thao tác thêm';
    }
    return '';
  }
  function syncBar() {
    try { if (W && W.__DL_BAR__ && typeof W.__DL_BAR__.refresh === 'function') W.__DL_BAR__.refresh(0); } catch (_) { /* ignore */ }
  }
  function makeListen(sw, stops, tag) {
    const evOn = (sw && typeof sw.eventOn === 'function') ? sw.eventOn : hostEventOn;
    return function listen(name, fn) {
      if (!name || typeof evOn !== 'function') return;
      try {
        const r = evOn(name, fn);
        stops.push(typeof r === 'function' ? r : r && typeof r.stop === 'function' ? () => r.stop() : () => {});
      } catch (e) { console.warn(`[${tag}] Lỗi đăng ký lắng nghe ${name}`, e); }
    };
  }
  function registerExtSchema(sw, extRegMvu, buildRoot, tag) {
    const useExtBus = !!(sw && typeof extRegMvu === 'function' && typeof sw.eventOn === 'function');
    const evOn = useExtBus ? sw.eventOn : hostEventOn;
    const regFn = useExtBus ? extRegMvu : hostRegisterMvuSchema;
    if (typeof evOn !== 'function' || typeof regFn !== 'function') return;
    let liveVars = null;
    const rootSchema = buildRoot(() => (liveVars && liveVars.stat_data) || null);
    if (useExtBus) {
      try { sw.registerVariableSchema = undefined; } catch (_) { /* ignore */ }
      evOn('mag_variable_initialized', (vars) => { liveVars = vars; });
      evOn('mag_command_parsed_for_zod', (vars) => { liveVars = vars; });
      regFn(rootSchema);
      evOn('mag_variable_initialized', () => { liveVars = null; });
      evOn('mag_command_parsed_for_zod', () => { liveVars = null; });
    } else {
      const hostWin = typeof window !== 'undefined' ? window : null;
      const saved = hostWin ? hostWin.registerVariableSchema : undefined;
      try {
        if (hostWin) hostWin.registerVariableSchema = undefined;
        evOn('mag_variable_initialized', (vars) => { liveVars = vars; });
        evOn('mag_command_parsed_for_zod', (vars) => { liveVars = vars; });
        regFn(rootSchema);
        evOn('mag_variable_initialized', () => { liveVars = null; });
        evOn('mag_command_parsed_for_zod', () => { liveVars = null; });
      } catch (e) { console.error(`[${tag}] Đăng ký cấu trúc biến thất bại`, e); }
      finally { try { if (hostWin && saved !== undefined) hostWin.registerVariableSchema = saved; } catch (_) { /* ignore */ } }
    }
  }
  function attachAutoUnload(sw, destroy) {
    if (!sw || sw === W || (typeof window !== 'undefined' && sw === window)) return;
    try {
      if (typeof sw.addEventListener === 'function') {
        sw.addEventListener('pagehide', () => destroy(), { once: true });
        sw.addEventListener('unload', () => destroy(), { once: true });
      }
    } catch (_) { /* ignore */ }
  }

  function validateCoreDef(raw) {
    if (!raw || typeof raw !== 'object') return { ok: false, why: 'Định nghĩa Cốt lõi tự sự phải là đối tượng' };
    const id = typeof raw.id === 'string' ? raw.id.trim() : '';
    if (!isValidCoreId(id)) return { ok: false, why: `ID Cốt lõi không hợp lệ (dài 1~36 ký tự, không chứa · hay /): ${id}` };
    if (CORES.includes(id)) return { ok: false, why: `Cốt lõi “${id}” trùng tên với 7 cốt lõi gốc` };
    const fullName = String(raw['Tên đầy đủ'] || raw['全名'] || '').trim();
    const quote = String(raw['Dẫn nhập'] || raw['引'] || '').trim();
    const desc = String(raw['Mô tả'] || raw['述'] || '').trim();
    if (!fullName || !quote || !desc) return { ok: false, why: `Cốt lõi “${id}” thiếu Tên đầy đủ / Dẫn nhập / Mô tả` };
    const rawTags = raw['Thẻ'] || raw['签'];
    if (!Array.isArray(rawTags) || rawTags.length < 1 || rawTags.length > 3) {
      return { ok: false, why: `Cốt lõi “${id}” Thẻ phải gồm 1~3 từ ngắn` };
    }
    const tags = rawTags.map((x) => String(x == null ? '' : x).trim()).filter(Boolean);
    if (!tags.length) return { ok: false, why: `Cốt lõi “${id}” Thẻ không được rỗng` };
    const col = raw['Màu'] || raw['色'];
    if (!col || typeof col !== 'object' || !col.k1 || !col.k2 || !col.k3) return { ok: false, why: `Cốt lõi “${id}” Màu phải gồm { k1, k2, k3 }` };
    if (typeof raw.schema !== 'function') return { ok: false, why: `Cốt lõi “${id}” thiếu hàm schema` };
    if (typeof raw.page !== 'function' && (!raw.page || typeof raw.page !== 'object')) {
      return { ok: false, why: `Cốt lõi “${id}” thiếu định nghĩa page` };
    }
    const rawSub = String(raw['Tiêu đề'] || raw['题'] || '').trim();
    const subTitle = rawSub || (fullName.includes('·') ? fullName.split('·').slice(1).join('·').trim() : id);
    const def = {
      ...raw,
      id,
      "Tên đầy đủ": fullName,
      "Tiêu đề": subTitle,
      "Dẫn nhập": quote,
      "Mô tả": desc,
      "Thẻ": tags,
      "Màu": { k1: String(col.k1).trim(), k2: String(col.k2).trim(), k3: String(col.k3).trim() },
      "Hoa văn": sanitizeSvg(raw['Hoa văn'] || raw['纹样']),
      "Xưởng": true,
    };
    return { ok: true, id, def };
  }

  function validateGfDef(raw, existingGfs) {
    if (!raw || typeof raw !== 'object') return { ok: false, why: 'Định nghĩa Bàn tay vàng phải là đối tượng' };
    const id = typeof raw.id === 'string' ? raw.id.trim() : '';
    if (!isValidGfId(id)) return { ok: false, why: `ID Bàn tay vàng không hợp lệ (dài 1~40 ký tự, không chứa · hay /): ${id}` };
    if (GFS.includes(id)) return { ok: false, why: `Bàn tay vàng “${id}” trùng tên với 6 hệ thống gốc` };
    const key = typeof raw.key === 'string' ? raw.key.trim() : '';
    if (!GF_KEY_RE.test(key)) return { ok: false, why: `Bàn tay vàng “${id}” key phải khớp /^[a-z0-9-]{2,16}$/` };
    if (BUILTIN_GF_KEYS.has(key)) return { ok: false, why: `Bàn tay vàng “${id}” key “${key}” xung đột với hệ thống gốc` };
    if (existingGfs) {
      for (const [otherId, rec] of existingGfs.entries()) {
        if (otherId !== id && rec && !rec.destroyed && rec.def && rec.def.key === key) {
          return { ok: false, why: `Bàn tay vàng “${id}” key “${key}” xung đột với bản mở rộng “${otherId}”` };
        }
      }
    }
    const plaque = String(raw['Biển'] || raw['匾'] || '').trim();
    const tab = String(raw['Thẻ tab'] || raw['页签'] || '').trim();
    const defName = String(raw['Tên mặc định'] || raw['默认名'] || '').trim();
    const defCall = String(raw['Xưng hô mặc định'] || raw['默认称呼'] || '').trim();
    const motto = String(raw['Lời đề'] || raw['语'] || '').trim();
    const desc = String(raw['Giải thích'] || raw['说明'] || '').trim();
    if (!plaque || !tab || !defName || !defCall || !motto || !desc) {
      return { ok: false, why: `Bàn tay vàng “${id}” thiếu Biển / Thẻ tab / Tên mặc định / Xưng hô mặc định / Lời đề / Giải thích` };
    }
    const sees = raw['Khí vận tri tình'] !== undefined ? raw['Khí vận tri tình'] : raw['气运知情'];
    if (typeof sees !== 'boolean') return { ok: false, why: `Bàn tay vàng “${id}” Khí vận tri tình phải là boolean` };
    const colors = raw['Màu'] || raw['色'];
    if (!Array.isArray(colors) || colors.length < 2 || !colors[0] || !colors[1]) {
      return { ok: false, why: `Bàn tay vàng “${id}” Màu phải là [màu chính, màu nền]` };
    }
    if (typeof raw.schema !== 'function') return { ok: false, why: `Bàn tay vàng “${id}” thiếu hàm schema` };
    if (typeof raw.page !== 'function' && (!raw.page || typeof raw.page !== 'object')) {
      return { ok: false, why: `Bàn tay vàng “${id}” thiếu định nghĩa page` };
    }
    if (raw.phoneApp != null) {
      const pa = raw.phoneApp;
      if (!pa || typeof pa !== 'object' || !pa.id || !pa.name || typeof pa.render !== 'function') {
        return { ok: false, why: `Bàn tay vàng “${id}” phoneApp phải có { id, name, render }` };
      }
    }
    const rawTonePreset = raw['Khẩu vị thiết lập'] !== undefined ? raw['Khẩu vị thiết lập'] : raw['口吻预设'];
    const def = {
      ...raw,
      id,
      key,
      "Biển": plaque,
      "Thẻ tab": tab,
      "Tên mặc định": defName,
      "Xưng hô mặc định": defCall,
      "Lời đề": motto,
      "Giải thích": desc,
      "Khí vận tri tình": sees,
      "Màu": colors.map((x) => String(x).trim()),
      "Khẩu vị thiết lập": Array.isArray(rawTonePreset)
        ? normalizeGfToneList(rawTonePreset, { "Tên mặc định": defName, "Xưng hô mặc định": defCall })
        : (rawTonePreset || 'Hệ thống'),
      "Cánh cửa": sanitizeSvg(raw['Cánh cửa'] || raw['门叶']),
      "Khe cửa": sanitizeSvg(raw['Khe cửa'] || raw['门缝']),
      "Xưởng": true,
    };
    return { ok: true, id, def };
  }

  const extRoot = W.__DL_EXT__ && typeof W.__DL_EXT__ === 'object' ? W.__DL_EXT__ : {};
  extRoot.version = 1;
  ensureMap(extRoot, 'cores');
  ensureMap(extRoot, 'gfs');
  ensureMap(extRoot, 'luck');
  ensureMap(extRoot, 'phoneApps');
  W.__DL_EXT__ = extRoot;

  if (typeof LUCK_LIB !== 'undefined') {
    installLuckRuntime(W, LUCK_LIB, typeof LUCK_NOTES !== 'undefined' ? LUCK_NOTES : {});
  }

  function notifyRegistryChanged(detail) {
    emit(W, 'dl-ext-registry-changed', detail);
    emit(W, 'dl-ext-changed', detail);
    try { if (W.DLOpening && typeof W.DLOpening.refresh === 'function') W.DLOpening.refresh(); } catch (_) { /* ignore */ }
    syncBar();
  }

  function mountCoreInstance(def, opts = {}) {
    const id = def.id;
    const NAME = `Đấu La Cốt Lõi·${id}`;
    const sw = opts.scriptWin || null;
    const zInst = (sw && sw.z) || hostZ;
    const stops = [];
    const listen = makeListen(sw, stops, NAME);
    const on = (key, fn) => {
      const tev = (sw && sw.tavern_events) || (W && W.tavern_events) || {};
      listen(tev[key] || EVENTS[key], fn);
    };

    const baseCoreKit = coreKit(zInst);
    const K = {
      ...baseCoreKit,
      block: (coreOrShape, maybeShape, maybeFinish) => {
        if (typeof coreOrShape === 'string') {
          const fin = typeof maybeFinish === 'function' ? maybeFinish : (x) => x;
          return baseCoreKit.block(id, maybeShape || {}, fin);
        }
        const fin = typeof maybeShape === 'function' ? maybeShape : (x) => x;
        return baseCoreKit.block(id, coreOrShape || {}, fin);
      },
    };
    const rawCoreSchema = def.schema(zInst, K);
    const coreSchema = zInst.preprocess(
      (v) => (isPlainObj(v) ? v : {}),
      rawCoreSchema,
    ).transform((out) => (isPlainObj(out) ? { ...out, "Cốt lõi": id } : { "Cốt lõi": id }));

    let destroyed = false;
    let mounted = null;
    let timer = 0;
    const lock = D ? createEndingLock(W, id, NAME) : { set() {}, attach() {}, detach() {} };

    registerExtSchema(sw, opts.registerMvuSchema, (live) => {
      const inner = coreRootSchema(zInst, id, coreSchema, live);
      return zInst.any().transform((input) => {
        if (destroyed) {
          let now = null;
          try { now = live(); } catch (_) { now = null; }
          return isPlainObj(now) ? { ...now } : {};
        }
        return inner.parse(input);
      });
    }, NAME);

    function guard(vars, before) {
      if (destroyed) return;
      const after = vars && vars.stat_data;
      if (!after || typeof after !== 'object') return;
      const beforeStat = before && before.stat_data;
      const r = guardCore(id, coreSchema, after, beforeStat);
      if (r) {
        after['Cốt lõi tự sự'] = r.value;
        if (r.note) console.warn(`[${NAME}] ${r.note}`);
      }
      if (typeof def.onUpdated === 'function' && after['Cốt lõi tự sự'] && after['Cốt lõi tự sự']['Cốt lõi'] === id) {
        const keep = JSON.parse(JSON.stringify(after['Cốt lõi tự sự']));
        try {
          const ret = def.onUpdated(after['Cốt lõi tự sự'], after, beforeStat);
          if (isPlainObj(ret)) after['Cốt lõi tự sự'] = { ...ret, "Cốt lõi": id };
          const r2 = coreSchema.safeParse(after['Cốt lõi tự sự']);
          after['Cốt lõi tự sự'] = r2.success ? r2.data : keep;
        } catch (e) {
          after['Cốt lõi tự sự'] = keep;
          console.error(`[${NAME}] Lỗi xử lý cập nhật cốt lõi, giữ nguyên biến số`, e);
        }
      }
    }

    const active = () => !destroyed && chatCore(openingRecord(sw), latestStatAny(sw)) === id;
    const endingOf = (stat) => {
      const c = stat && stat['Cốt lõi tự sự'];
      return c && c['Cốt lõi'] === id && c['Kết cục'] && typeof c['Kết cục'] === 'object' && c['Kết cục']['Đã kết thúc'] === true ? c['Kết cục'] : null;
    };

    function mount() {
      if (!D || mounted || destroyed) return;
      const shared = DLC_SHARED(id, def);
      const spec = (typeof def.page === 'function'
        ? def.page({ W, D, K: shared, shared, CORE: id, INFO: def })
        : def.page) || {};
      const style = D.createElement('style');
      style.id = 'dl-core-style-' + id;
      style.textContent = spec.css || '';
      const old = D.getElementById ? D.getElementById(style.id) : null;
      if (old && typeof old.remove === 'function') old.remove();
      if (D.head && typeof D.head.appendChild === 'function') D.head.appendChild(style);
      const blocks = registry('__DL_PROSE_BLOCKS__');
      const bar = registry('__DL_BAR_EXT__');
      const tags = [];
      for (const [tag, renderer] of Object.entries(spec.blocks || {})) {
        blocks.set(tag, renderer);
        tags.push([tag, renderer]);
      }
      let barSpec = null;
      if (spec.bar && typeof spec.bar === 'object') {
        barSpec = {
          tab: spec.bar.tab || id,
          when: typeof spec.bar.when === 'function' ? spec.bar.when : (st) => !!(st && st['Cốt lõi tự sự'] && normCoreId(st['Cốt lõi tự sự']['Cốt lõi']) === id),
          ...spec.bar,
        };
        if (!barSpec.tab) barSpec.tab = id;
        bar.set('core:' + id, barSpec);
      }
      mounted = { spec, barSpec, tags, style };
      emit(W, 'dl-ext-changed');
    }

    function apply(stat, spec) {
      const sp = spec || (mounted && mounted.spec);
      if (!sp || typeof sp.apply !== 'function') return;
      try { sp.apply(stat, D); } catch (e) { console.error(`[${NAME}] Lỗi cập nhật trạng thái trang`, e); }
    }

    function unmount() {
      if (!mounted) return;
      const { spec, barSpec, tags, style } = mounted;
      mounted = null;
      apply(null, spec);
      try {
        const blocks = W.__DL_PROSE_BLOCKS__;
        const bar = W.__DL_BAR_EXT__;
        for (const [tag, r] of tags) if (blocks && blocks.get(tag) === r) blocks.delete(tag);
        if (bar && barSpec && bar.get('core:' + id) === barSpec) bar.delete('core:' + id);
        if (style && typeof style.remove === 'function') style.remove();
      } catch (_) { /* ignore */ }
      emit(W, 'dl-ext-changed');
    }

    function refreshNow() {
      if (destroyed) return;
      const want = active();
      if (want && !mounted) mount();
      else if (!want && mounted) unmount();
      const stat = mounted ? latestStatAny(sw) : null;
      apply(stat);
      try { lock.set(mounted ? endingOf(stat) : null); } catch (_) { /* ignore */ }
    }

    function refresh(immediate) {
      if (destroyed) return;
      if (immediate || !W || typeof W.setTimeout !== 'function') { refreshNow(); return; }
      if (typeof W.clearTimeout === 'function') W.clearTimeout(timer);
      timer = W.setTimeout(refreshNow, 80);
    }

    function destroy(dOpts = {}) {
      if (destroyed) return;
      destroyed = true;
      if (W && typeof W.clearTimeout === 'function') W.clearTimeout(timer);
      for (const s of stops.splice(0)) { try { s(); } catch (_) { /* ignore */ } }
      try { lock.detach(); } catch (_) { /* ignore */ }
      unmount();
      if (extRoot.cores.get(id) === rec) extRoot.cores.delete(id);
      if (!dOpts.silent) notifyRegistryChanged({ kind: 'core', id });
    }

    for (const k of Object.keys(EVENTS)) {
      if (k === 'GENERATION_STARTED' || k === 'GENERATION_STOPPED') continue;
      on(k, () => refresh(false));
    }
    try {
      if (D && typeof W.addEventListener === 'function') {
        lock.attach(listen, () => !!mounted && !!endingOf(latestStatAny(sw)));
      }
    } catch (_) { /* ignore */ }

    const waitFn = (sw && typeof sw.waitGlobalInitialized === 'function') ? sw.waitGlobalInitialized : hostWaitGlobalInitialized;
    Promise.resolve(typeof waitFn === 'function' ? waitFn('Mvu') : null).then(() => {
      const M = mvuOf(sw);
      if (destroyed || !M || !M.events) return;
      listen(M.events.VARIABLE_UPDATE_ENDED, (vars, before) => { guard(vars, before); refresh(false); });
    }, () => {});

    attachAutoUnload(sw, destroy);

    const rec = {
      type: 'core', id, def, scriptWin: sw,
      get destroyed() { return destroyed; },
      get mounted() { return !!mounted; },
      refresh: () => refresh(true),
      destroy,
    };
    extRoot.cores.set(id, rec);
    refresh(true);
    notifyRegistryChanged({ kind: 'core', id });
    return rec;
  }

  function mountGfInstance(def, opts = {}) {
    const id = def.id;
    const NAME = `Đấu La Bàn Tay Vàng·${id}`;
    const sw = opts.scriptWin || null;
    const zInst = (sw && sw.z) || hostZ;
    const stops = [];
    const listen = makeListen(sw, stops, NAME);
    const on = (key, fn) => {
      const tev = (sw && sw.tavern_events) || (W && W.tavern_events) || {};
      listen(tev[key] || EVENTS[key], fn);
    };

    const K = gfKit(zInst);
    K.block = (extraShape, finish) => gfBlockSchema(
      zInst, id, extraShape, finish,
      typeof GF_TONES !== 'undefined' ? GF_TONES : null,
      { win: W, "Khí vận tri tình": def['Khí vận tri tình'] },
    );
    const commonSchema = K.pre(
      (v) => (gfIsPlainObj(v) ? v : {}),
      zInst.object(gfCommonShape(zInst, K, id, typeof GF_TONES !== 'undefined' ? GF_TONES : null, { win: W, "Khí vận tri tình": def['Khí vận tri tình'] })),
    );
    const rawExtra = def.schema(zInst, K);
    const extraZod = rawExtra && typeof rawExtra.safeParse === 'function'
      ? K.pre((v) => (gfIsPlainObj(v) ? v : {}), rawExtra)
      : (gfIsPlainObj(rawExtra) ? K.pre((v) => (gfIsPlainObj(v) ? v : {}), zInst.object(rawExtra)) : null);
    const gfSchema = zInst.any().transform((v) => {
      const src = gfIsPlainObj(v) ? v : {};
      const cRes = commonSchema.safeParse(src);
      const cData = cRes.success ? cRes.data : commonSchema.parse({});
      if (!extraZod) return cData;
      const eRes = extraZod.safeParse(src);
      const eData = eRes.success && gfIsPlainObj(eRes.data) ? eRes.data : {};
      return { ...eData, ...cData };
    });

    function syncRemind(stat) {
      if (typeof def.remind !== 'function' || !stat || !gfIsPlainObj(stat['Bàn tay vàng']) || normGfId(stat['Bàn tay vàng']['Loại hình']) !== id) return;
      try {
        const txt = def.remind(stat['Bàn tay vàng'], stat);
        stat['Bàn tay vàng']['Nhắc nhở'] = typeof txt === 'string' ? [...txt.trim()].slice(0, 320).join('') : '';
      } catch (e) { console.warn(`[${NAME}] Lỗi tính nhắc nhở`, e); }
    }

    let destroyed = false;
    let mounted = null;
    let writing = false;
    let timer = 0;

    registerExtSchema(sw, opts.registerMvuSchema, (live) => {
      const inner = gfRootSchema(zInst, id, gfSchema, live);
      return zInst.any().transform((input) => {
        if (destroyed) {
          let now = null;
          try { now = live(); } catch (_) { now = null; }
          return isPlainObj(now) ? { ...now } : {};
        }
        return inner.parse(input);
      });
    }, NAME);

    function guard(vars, before) {
      if (destroyed) return;
      const after = vars && vars.stat_data;
      if (!after || typeof after !== 'object') return;
      const beforeStat = before && before.stat_data;
      const r = guardGf(id, gfSchema, after, beforeStat);
      if (r) {
        after['Bàn tay vàng'] = r.value;
        if (r.note) console.warn(`[${NAME}] ${r.note}`);
      }
      if (after['Bàn tay vàng'] && normGfId(after['Bàn tay vàng']['Loại hình']) === id) {
        const keep = JSON.parse(JSON.stringify(after['Bàn tay vàng']));
        try {
          gfOnUpdatedCommon(id, after, beforeStat);
          if (typeof def.onUpdated === 'function') {
            const ret = def.onUpdated(after['Bàn tay vàng'], after, beforeStat);
            if (gfIsPlainObj(ret)) after['Bàn tay vàng'] = { ...after['Bàn tay vàng'], ...ret, "Loại hình": id };
          }
          syncRemind(after);
          const r2 = gfSchema.safeParse(after['Bàn tay vàng']);
          after['Bàn tay vàng'] = r2.success ? r2.data : keep;
        } catch (e) {
          after['Bàn tay vàng'] = keep;
          console.error(`[${NAME}] Lỗi xử lý cập nhật Bàn tay vàng, giữ nguyên biến số`, e);
        }
      }
    }

    const latestStat = () => {
      const hit = latestAiFloor(sw);
      return hit ? hit.stat : latestStatAny(sw);
    };
    const active = () => !destroyed && chatGf(openingRecord(sw), latestStat()) === id;

    async function act(action, payload, actOpts = {}) {
      if (destroyed) return { ok: false, why: 'Bàn tay vàng mở rộng đã gỡ bỏ' };
      if (!active()) return { ok: false, why: 'Cuộc trò chuyện này không bật Bàn tay vàng này' };
      const hit = latestAiFloor(sw);
      const why = disabledReason(undefined, hit && hit.stat);
      if (why) return { ok: false, why };
      if (writing) return { ok: false, why: 'Thao tác trước vẫn đang ghi, xin chờ một chút' };
      if (!hit || !hit.stat || !hit.stat['Bàn tay vàng'] || normGfId(hit.stat['Bàn tay vàng']['Loại hình']) !== id) {
        return { ok: false, why: 'Không tìm thấy biến số Bàn tay vàng hiện tại ở tầng AI mới nhất' };
      }
      writing = true;
      try {
        const next = JSON.parse(JSON.stringify(hit.data));
        const stat = next.stat_data;
        let res;
        if (action === 'Đổi khẩu vị' || action === '改口吻') {
          res = gfApplyTone(stat['Bàn tay vàng'], id, payload, W);
        } else if (typeof def.act === 'function') {
          const rewardZod = gfRewardSchema(zInst, K);
          const helpers = {
            stat,
            gfData: stat['Bàn tay vàng'],
            getStat: () => stat,
            today: () => (stat['Thời không'] && stat['Thời không']['Ngày giới ngoại']) || '',
            updateGf(fnOrPatch) {
              if (typeof fnOrPatch === 'function') {
                const ret = fnOrPatch(stat['Bàn tay vàng'], stat);
                if (gfIsPlainObj(ret)) Object.assign(stat['Bàn tay vàng'], ret, { "Loại hình": id });
              } else if (gfIsPlainObj(fnOrPatch)) {
                Object.assign(stat['Bàn tay vàng'], fnOrPatch, { "Loại hình": id });
              }
              return stat['Bàn tay vàng'];
            },
            addPendingReward(reward) {
              const todayStr = (stat['Thời không'] && stat['Thời không']['Ngày giới ngoại']) || '';
              const part = (stat['Thời không'] && stat['Thời không']['Phần hiện tại']) || null;
              const rawRw = { "Ngày tháng": todayStr, "Trạng thái": 'Chờ nhập sổ', ...(reward || {}) };
              const parsedRw = rewardZod.safeParse(rawRw);
              return gfPushPending(stat['Bàn tay vàng'], parsedRw.success ? parsedRw.data : rawRw, part);
            },
            pickLuckReward(tier, source, rand) {
              const lib = typeof LUCK_LIB !== 'undefined' ? getLuckLib(LUCK_LIB, W) : null;
              const todayStr = (stat['Thời không'] && stat['Thời không']['Ngày giới ngoại']) || '';
              return gfPickLuckReward(lib, stat, tier, source || 'Nhiệm vụ', todayStr, rand || Math.random);
            },
            rollPoolReward(rOpts = {}) {
              const pool = typeof GF_POOL !== 'undefined' ? GF_POOL : [];
              const lib = typeof LUCK_LIB !== 'undefined' ? getLuckLib(LUCK_LIB, W) : null;
              return gfRollPoolReward({ pool, luckLib: lib, stat, gfType: id, ...rOpts });
            },
            backgroundGenerate: (messages, gOpts) => backgroundGenerate(sw, messages, gOpts),
            generate: (messages, gOpts) => backgroundGenerate(sw, messages, gOpts),
            chat: () => { const c = ctxOf(); return c && Array.isArray(c.chat) ? c.chat : []; },
            record: () => openingRecord(sw),
            W, D,
          };
          const rawRes = await def.act(action, payload || {}, helpers);
          if (rawRes && typeof rawRes === 'object' && rawRes.ok === false) return rawRes;
          res = rawRes && typeof rawRes === 'object' ? { ok: true, ...rawRes } : { ok: true };
        } else {
          return { ok: false, why: `Thao tác không được hỗ trợ: ${action}` };
        }
        if (!res || !res.ok) return res || { ok: false, why: 'Thao tác chưa có hiệu lực' };
        syncRemind(stat);
        const parsed = gfSchema.safeParse(stat['Bàn tay vàng']);
        if (!parsed.success) return { ok: false, why: 'Kết quả ghi không vượt qua kiểm định cấu trúc' };
        stat['Bàn tay vàng'] = parsed.data;
        await writeFloor(sw, hit.floor, next);
        if (!actOpts.deferRefresh) syncBar();
        return { ...res, ok: true, stat, floor: hit.floor };
      } catch (e) {
        console.error(`[${NAME}] Thao tác ${action} thất bại`, e);
        return { ok: false, why: `Thao tác thất bại: ${(e && e.message) || e}` };
      } finally {
        writing = false;
      }
    }

    function makeBridge() {
      return {
        act, syncBar,
        disabled: disabledReason,
        tones: typeof GF_TONES !== 'undefined' ? GF_TONES : null,
        openPhone(app, pOpts) {
          try {
            if (W && W.__DL_PHONE__ && typeof W.__DL_PHONE__.openApp === 'function') { W.__DL_PHONE__.openApp(app, pOpts); return true; }
            if (W && W.DLPhone && typeof W.DLPhone.open === 'function') { W.DLPhone.open(); return true; }
          } catch (_) { /* ignore */ }
          return false;
        },
        hasPhoneApi() { return !!(W && W.__DL_PHONE__ && typeof W.__DL_PHONE__.generate === 'function'); },
      };
    }

    function mount() {
      if (mounted || destroyed) return;
      const bridge = makeBridge();
      const shared = DLGF_SHARED(id, def, bridge);
      const spec = (typeof def.page === 'function'
        ? def.page({ W, D, GF: id, INFO: def, BRIDGE: bridge, shared, act, disabledReason, syncBar })
        : def.page) || {};
      let style = null;
      if (D) {
        style = D.createElement('style');
        style.id = 'dl-gf-style-' + id;
        const ownCss = String(spec.css || '');
        style.textContent = ownCss.includes('#dl-root .jp{') ? ownCss : (shared.CSS + '\n' + ownCss);
        const old = D.getElementById ? D.getElementById(style.id) : null;
        if (old && typeof old.remove === 'function') old.remove();
        if (D.head && typeof D.head.appendChild === 'function') D.head.appendChild(style);
      }
      const blocks = registry('__DL_PROSE_BLOCKS__');
      const bar = registry('__DL_BAR_EXT__');
      const tags = [];
      const blockMap = spec.blocks === false
        ? {}
        : { "Hệ thống": shared.systemBlock, ...(spec.blocks || {}) };
      for (const [tag, renderer] of Object.entries(blockMap)) {
        if (!renderer) continue;
        blocks.set(tag, renderer);
        tags.push([tag, renderer]);
      }
      let barSpec = null;
      if (spec.bar && typeof spec.bar === 'object') {
        barSpec = {
          tab: spec.bar.tab || def['Thẻ tab'] || id,
          ...spec.bar,
        };
        bar.set('gf:' + id, barSpec);
      }
      let phoneKey = null;
      if (def.phoneApp && def.phoneApp.id) {
        phoneKey = String(def.phoneApp.id).trim();
        extRoot.phoneApps.set(phoneKey, {
          ...def.phoneApp, id: phoneKey, gf: id, act, disabledReason, latestStat,
        });
      }
      mounted = { spec, barSpec, tags, style, phoneKey };
      emit(W, 'dl-ext-changed');
    }

    function apply(stat, spec) {
      const sp = spec || (mounted && mounted.spec);
      if (sp && typeof sp.apply === 'function') {
        try { sp.apply(stat, D); } catch (e) { console.error(`[${NAME}] Lỗi cập nhật trạng thái trang`, e); }
      }
    }

    function unmount() {
      if (!mounted) return;
      const { spec, barSpec, tags, style, phoneKey } = mounted;
      mounted = null;
      apply(null, spec);
      try {
        const blocks = W && W.__DL_PROSE_BLOCKS__;
        const bar = W && W.__DL_BAR_EXT__;
        for (const [tag, r] of tags) if (blocks && blocks.get(tag) === r) blocks.delete(tag);
        if (bar && barSpec && bar.get('gf:' + id) === barSpec) bar.delete('gf:' + id);
        if (phoneKey && extRoot.phoneApps.get(phoneKey) && extRoot.phoneApps.get(phoneKey).gf === id) {
          extRoot.phoneApps.delete(phoneKey);
        }
        if (style && typeof style.remove === 'function') style.remove();
      } catch (_) { /* ignore */ }
      emit(W, 'dl-ext-changed');
    }

    function refreshNow() {
      if (destroyed) return;
      const want = active();
      if (want && !mounted) mount();
      else if (!want && mounted) unmount();
      const stat = mounted ? latestStat() : null;
      apply(stat);
    }

    function refresh(immediate) {
      if (destroyed) return;
      if (immediate || !W || typeof W.setTimeout !== 'function') { refreshNow(); return; }
      if (typeof W.clearTimeout === 'function') W.clearTimeout(timer);
      timer = W.setTimeout(refreshNow, 80);
    }

    function destroy(dOpts = {}) {
      if (destroyed) return;
      destroyed = true;
      if (W && typeof W.clearTimeout === 'function') W.clearTimeout(timer);
      for (const s of stops.splice(0)) { try { s(); } catch (_) { /* ignore */ } }
      unmount();
      if (extRoot.gfs.get(id) === rec) extRoot.gfs.delete(id);
      if (!dOpts.silent) notifyRegistryChanged({ kind: 'gf', id });
    }

    for (const k of Object.keys(EVENTS)) {
      on(k, () => {
        refresh(false);
        if ((k === 'GENERATION_STARTED' || k === 'GENERATION_STOPPED') && mounted && W && typeof W.setTimeout === 'function') {
          W.setTimeout(() => {
            try {
              const sb = W.DLStatusBar;
              const tabName = (mounted && mounted.barSpec && mounted.barSpec.tab) || def['Thẻ tab'];
              if (sb && sb.state && sb.state.open && sb.state.page === tabName) sb.render();
            } catch (_) { /* ignore */ }
          }, 60);
        }
      });
    }

    const waitFn = (sw && typeof sw.waitGlobalInitialized === 'function') ? sw.waitGlobalInitialized : hostWaitGlobalInitialized;
    Promise.resolve(typeof waitFn === 'function' ? waitFn('Mvu') : null).then(() => {
      const M = mvuOf(sw);
      if (destroyed || !M || !M.events) return;
      listen(M.events.VARIABLE_UPDATE_ENDED, (vars, before) => { guard(vars, before); refresh(false); });
    }, () => {});

    attachAutoUnload(sw, destroy);

    const rec = {
      type: 'gf', id, def, scriptWin: sw, act,
      get destroyed() { return destroyed; },
      get mounted() { return !!mounted; },
      refresh: () => refresh(true),
      destroy,
    };
    extRoot.gfs.set(id, rec);
    refresh(true);
    notifyRegistryChanged({ kind: 'gf', id });
    return rec;
  }

  function mountLuckInstance(rawDef, opts = {}) {
    const builtinNames = typeof LUCK_LIB !== 'undefined' && Array.isArray(LUCK_LIB['Từ khóa'])
      ? new Set(LUCK_LIB['Từ khóa'].map((e) => e['Tên gọi']))
      : new Set();
    const v = validateLuckPack(rawDef, builtinNames);
    if (!v.ok) {
      console.error(`[DLExt] Kiểm định gói Khí vận thất bại: ${v.why}`);
      return { ok: false, why: v.why, errors: v.errors };
    }
    const key = v.pack.key;
    const prev = extRoot.luck.get(key);
    if (prev && typeof prev.destroy === 'function') prev.destroy({ silent: true });
    let destroyed = false;
    const sw = opts.scriptWin || null;
    function destroy(dOpts = {}) {
      if (destroyed) return;
      destroyed = true;
      if (extRoot.luck.get(key) === rec) extRoot.luck.delete(key);
      if (!dOpts.silent) {
        try { if (typeof W.DLLuckRebuild === 'function') W.DLLuckRebuild(); } catch (_) { /* ignore */ }
        notifyRegistryChanged({ kind: 'luck', id: key });
      }
    }
    attachAutoUnload(sw, destroy);
    const rec = {
      ok: true, type: 'luck', id: key, pack: v.pack, scriptWin: sw,
      get destroyed() { return destroyed; },
      destroy,
    };
    extRoot.luck.set(key, rec);
    try { if (typeof W.DLLuckRebuild === 'function') W.DLLuckRebuild(); } catch (_) { /* ignore */ }
    notifyRegistryChanged({ kind: 'luck', id: key });
    return rec;
  }

  function register(typeOrPayload, maybeDef, maybeOpts) {
    let type = typeOrPayload;
    let def = maybeDef;
    let opts = maybeOpts || {};
    if (typeOrPayload && typeof typeOrPayload === 'object') {
      type = typeOrPayload.type;
      def = typeOrPayload.def;
      opts = typeOrPayload;
    }
    if (type === 'core') {
      const v = validateCoreDef(def);
      if (!v.ok) { console.error(`[DLExt] ${v.why}`); return { ok: false, why: v.why }; }
      const prev = extRoot.cores.get(v.id);
      if (prev && typeof prev.destroy === 'function') prev.destroy({ silent: true });
      const rec = mountCoreInstance(v.def, opts);
      return { ok: true, id: v.id, destroy: rec.destroy, instance: rec };
    }
    if (type === 'gf') {
      const v = validateGfDef(def, extRoot.gfs);
      if (!v.ok) { console.error(`[DLExt] ${v.why}`); return { ok: false, why: v.why }; }
      const prev = extRoot.gfs.get(v.id);
      if (prev && typeof prev.destroy === 'function') prev.destroy({ silent: true });
      const rec = mountGfInstance(v.def, opts);
      return { ok: true, id: v.id, destroy: rec.destroy, act: rec.act, instance: rec };
    }
    if (type === 'luck') return mountLuckInstance(def, opts);
    return { ok: false, why: `Loại mở rộng không xác định: ${type}` };
  }

  function unregister(typeOrId, maybeId) {
    if (maybeId !== undefined) {
      const map = typeOrId === 'core' ? extRoot.cores : typeOrId === 'gf' ? extRoot.gfs : typeOrId === 'luck' ? extRoot.luck : null;
      const rec = map && map.get(maybeId);
      if (rec && typeof rec.destroy === 'function') { rec.destroy(); return true; }
      return false;
    }
    let hit = false;
    for (const m of [extRoot.cores, extRoot.gfs, extRoot.luck]) {
      const rec = m.get(typeOrId);
      if (rec && typeof rec.destroy === 'function') { rec.destroy(); hit = true; }
    }
    return hit;
  }

  function prune() {
    let removed = 0;
    for (const m of [extRoot.cores, extRoot.gfs, extRoot.luck]) {
      for (const [, rec] of [...m.entries()]) {
        if (rec && !rec.destroyed && isFrameDead(rec.scriptWin)) {
          rec.destroy({ silent: true });
          removed += 1;
        }
      }
    }
    if (removed > 0) {
      try { if (typeof W.DLLuckRebuild === 'function') W.DLLuckRebuild(); } catch (_) { /* ignore */ }
      notifyRegistryChanged();
    }
    return removed;
  }

  if (W.__DL_EXT_HOST_CLEANUP__ && typeof W.__DL_EXT_HOST_CLEANUP__ === 'function') {
    try { W.__DL_EXT_HOST_CLEANUP__(); } catch (_) { /* ignore */ }
  }
  const onWorkshopChanged = () => {
    prune();
    try { if (typeof W.DLLuckRebuild === 'function') W.DLLuckRebuild(); } catch (_) { /* ignore */ }
    for (const rec of extRoot.cores.values()) if (rec && !rec.destroyed) rec.refresh();
    for (const rec of extRoot.gfs.values()) if (rec && !rec.destroyed) rec.refresh();
  };
  try { if (W && typeof W.addEventListener === 'function') W.addEventListener('dl-workshop-changed', onWorkshopChanged); } catch (_) { /* ignore */ }
  W.__DL_EXT_HOST_CLEANUP__ = () => {
    try { if (W && typeof W.removeEventListener === 'function') W.removeEventListener('dl-workshop-changed', onWorkshopChanged); } catch (_) { /* ignore */ }
  };

  const api = {
    version: 1,
    register,
    registerCore: (def, opts) => register('core', def, opts),
    registerGf: (def, opts) => register('gf', def, opts),
    registerLuck: (def, opts) => register('luck', def, opts),
    unregister,
    prune,
  };
  W.DLExt = api;
  W.registerDLExt = api.register;

  const prevQueue = Array.isArray(W.__DL_EXT_QUEUE__) ? W.__DL_EXT_QUEUE__.splice(0) : [];
  const liveQueue = [];
  liveQueue.push = function pushExt(...items) {
    for (const item of items) {
      try { register(item); } catch (e) { console.error('[DLExt] Đăng ký mở rộng trong hàng đợi thất bại', e); }
    }
    return 0;
  };
  W.__DL_EXT_QUEUE__ = liveQueue;
  for (const item of prevQueue) {
    try { register(item); } catch (e) { console.error('[DLExt] Đăng ký mở rộng chờ trước thất bại', e); }
  }

  return api;
}

return () => createDLExtHost({
  hostZ: z,
  hostEventOn: typeof eventOn === 'function' ? eventOn : null,
  hostRegisterMvuSchema: registerMvuSchema,
  hostWaitGlobalInitialized: typeof waitGlobalInitialized === 'function' ? waitGlobalInitialized : null,
  hostGetVariables: typeof getVariables === 'function' ? getVariables : null,
  hostReplaceVariables: typeof replaceVariables === 'function' ? replaceVariables : null,
  hostGenerateRaw: typeof generateRaw === 'function' ? generateRaw : null,
});
})();

/* Biến số Đấu La · Điểm vào script ZOD (build['py ghép dòng import'], Dùng chung/quy tắc.js, mục lục màn, zod/cấu trúc.js vào trước đoạn này)
 * Môi trường chạy: Script trợ lý tửu quán (tải theo kiểu module). z dùng zod 4 toàn cục có sẵn của trợ lý tửu quán, không kéo thêm zod ngoài.
 */
const Schema = buildSchema(z);

// Chuyển cảnh xuyên phần, dọn sạch bảng chuyển màn và kiểm soát Khí vận đều phải đối chiếu dữ liệu trước và sau cập nhật, nên đặt trong sự kiện kết thúc cập nhật MVU
async function watchCrossPart() {
  await waitGlobalInitialized('Mvu');
  eventOn(Mvu.events.VARIABLE_UPDATE_ENDED, (variables, before) => {
    const prev = before && before.stat_data, next = variables && variables.stat_data;
    try {
      if (reconcileActTransition(prev, next)) console.info('[Đấu La ZOD] Đã dọn sạch bảng màn mới sau chuyển màn', next['Chỉ dẫn nguyên tác']['Màn']);
      const log = crossPart(prev, next);
      if (log) console.info('[Đấu La ZOD] Chuyển cảnh xuyên phần', log);
    } catch (e) {
      console.error('[Đấu La ZOD] Xử lý hậu cập nhật thất bại, biến số giữ nguyên như AI viết', e);
    }
    try {
      const log = guardLuck(prev, next);
      if (log) console.warn('[Đấu La ZOD] Kiểm soát Khí vận', log);
    } catch (e) {
      console.error('[Đấu La ZOD] Kiểm soát Khí vận thất bại, Khí vận giữ nguyên như AI viết', e);
    }
  });
}

$(() => {
  if (typeof installDLExt === 'function') {
    try { installDLExt(); } catch (e) { console.error('[Đấu La ZOD] Gắn máy chủ mở rộng thất bại', e); }
  }
  registerMvuSchema(Schema);
  watchCrossPart();
});
// DL-VN-REMOTE-END
