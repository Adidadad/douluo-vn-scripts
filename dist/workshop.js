// DL-VN-REMOTE workshop.js 2.5.0
(() => {
'use strict';
// shared/douluo.js
const m_shared_douluo = (() => {
const ENTRY_SCRIPT = 'Workshop Sáng Tạo Đấu La';
const ENTRY_SCRIPTS = [ENTRY_SCRIPT, 'Xưởng sáng tạo Đấu La', '斗罗创意工坊'];
const CORE_SCRIPTS = [
  'mvu',
  'Đấu La ZOD',
  'Khai cuộc Đấu La',
  'Cửa sổ cốt truyện Đấu La',
  'Tầng Đấu La',
  'Thanh trạng thái Đấu La',
  'Tiểu Điện Thoại Đấu La',
  '斗罗ZOD',
  '斗罗开局',
  '斗罗剧情窗口',
  '斗罗楼层',
  '斗罗状态栏',
  '斗罗小手机',
];

const BUILTIN_CORES = [
  'Vạn Niên Hắc Mạc',
  'Toàn Viên Gia Hào',
  'Thần Giới Ô Nhiễm',
  'Tố Giảm Cầu Không',
  'Chư Thần Vây Xem',
  'Y Quan Tu La',
  'Chư Thiên Liệp Trường',
  'Tiền Trần Hồi Hưởng',
];
const BUILTIN_CORES_CN = ['万年黑幕', '全员嘉豪', '神界污染', '做减求空', '诸神围观', '衣冠修罗', '诸天猎场', '前尘回响'];
const NO_CORE = 'Không có cốt lõi';
const RESERVED_CORE_NAMES = new Set([NO_CORE, '无核心', ...BUILTIN_CORES, ...BUILTIN_CORES_CN]);

const BUILTIN_GFS = [
  'Mô Phỏng Tương Lai',
  'Thâm Lam Cộng Điểm',
  'Chư Thiên Đánh Thuê',
  'Điểm Danh Check-in',
  'Quay Thưởng',
  'Nhóm Chat Xuyên Thời Đại',
];
const BUILTIN_GFS_CN = ['未来模拟器', '深蓝加点', '诸天代打', '签到打卡', '抽奖', '跨时代聊天群'];
const NO_GF = 'Không có bàn tay vàng';
const RESERVED_GF_NAMES = new Set([NO_GF, '无金手指', ...BUILTIN_GFS, ...BUILTIN_GFS_CN]);
const BUILTIN_GF_KEYS = new Set(['sim', 'pts', 'hero', 'sign', 'gacha', 'chat', 'none']);

const BUILTIN_LUCK_LIST = ["Vị Diện Chung Linh","Thụy Thú Lâm Thế","Chúng Niệm Quy Tông","Vạn Kiếp Bất Ma","Cơ Duyên Thiên Thành","Nghịch Mệnh Tranh Phong","Hồng Vận Tề Thiên","Tuyệt Xứ Phùng Sinh","Thiên Mệnh Quy Tâm","Võ Hồn Thông Huyền","Song Hạch Thiên Thành","Hung Thú Chân Thân","Thần Giáng Vô Ngại","Thần Khảo Thùy Thanh","Dĩ Chiến Dưỡng Đạo","Khí Đạo Thần Tượng","Linh Đài Minh Kính","Tiên Thảo Thánh Thể","Vượt Hạn Thừa Hoàn","Hồn Cốt Duyên Thâm","Lĩnh Vực Tiên Giác","Huyết Mạch Áp Chế","Đại Khí Vãn Thành","Dĩ Sát Chứng Đạo","Đào Hoa Chiếu Mệnh","Vạn Thú Cộng Tôn","Kiếp Lôi Đoán Cốt","Quyền Bính Dư Vận","Thần Trang Tự Dựng","Nhiên Huyết Phần Khu","Danh Sư Dẫn Lộ","Tinh Thần Hải Khoát","Cơ Quan Toán Tận","Thương Hải Thông Thần","Tá Thế Hóa Lực","Tiềm Ảnh Vô Tung","Hóa Hình Ẩn Tức","Thú Vực Thiên Thành","Thần Thức Động Vi","Bách Độc Bất Xâm","Thiên Sinh Thần Lực","Hồn Kỹ Tinh Vi","Đoán Thể Như Cương","Khí Trận Kỳ Tài","Xảo Thiệt Như Hoàng","Lâm Nguy Bất Loạn","Đan Dược Lương Tướng","Tật Phong Lược Ảnh","Thế Gia Để Uẩn","Linh Mâu Đỗng Sát","Nguyên Tố Thân Hòa","Chúng Tinh Phủng Nguyệt","Tá Hoa Hiến Phật","Nghịch Cảnh Thối Hồn","Linh Dược Tầm Tung","Hương Hỏa Thường Tục","Minh Tưởng Tĩnh Tâm","Đao Đầu Thiểm Huyết","Tính Toán Tỉ Mỉ","Thể Kiện Như Ngưu","Trưởng Bối Thiên Ái","Hồn Thú Thân Hòa","Thủ Xảo Tâm Tế","Thuận Đằng Sờ Dưa","Nghĩa Bạc Vân Thiên","Binh Pháp Thông Hiểu","Bách Bộ Xuyên Dương","Hỏa Hầu Lão Lạt","Dạ Đồng Di Mạch","Huyết Khí Sung Doanh","Phùng Đổ Tất Doanh","Danh Môn Phong Phạm","Thú Ngữ Thông Tâm","Thần Uy Liễm Trần","Trù Nghệ Tuyệt Giai","Tửu Lượng Kinh Nhân","Thị Tỉnh Bách Hiểu","Biện Thức Khoáng Thạch","Tảo Khởi Tinh Thần","Khắc Tinh Mù Đường","Diện Thiện Vô Hại","Trả Giá Mặc Cả","Bút Mặc Truyền Thần","Nhĩ Thông Mục Minh","Da Thô Thịt Dày","Tiểu Tài Thường Lâm","Thủy Tính Cực Giai","Huyết Mạch Ôn Thuận","Băng Bó Gọn Gàng","Mèo Chó Thân Cận","Thiên Sát Cô Tinh","Hoàn Phệ Chi Khu","Độc Mạch Phản Phệ","Chúng Bội Thân Ly","Vị Diện Yếm Khí","Thú Huyết Chiêu Thú","Thần Vị Sinh Liệt","Tâm Ma Phệ Hồn","Bệnh Cốt Chi Ly","Xui Xẻo Quấn Thân","Hồn Lực Lậu Đẩu","Sát Khí Ngoại Lộ","Huyết Mạch Bài Xích","Tình Kiếp Phệ Tâm","Tán Tài Đồng Tử","Tàn Khu Tảo Yêu","Tảo Tuệ Tảo Chiết","Túc Địch Sách Mệnh","Huyết Trái Nan Thường","Võ Hồn Băng Giải","Thiên Kiếp Bội Chí","Thần Vẫn Thiên Phạt","Tà Niệm Đoạt Xá","Tuyệt Mệnh Tử Khế","Chúng Nộ Công Địch"];
const BUILTIN_LUCK_CN_LIST = ["位面钟灵","瑞兽临世","众念归宗","万劫不磨","机缘天成","逆命争锋","鸿运齐天","绝处逢生","天命归心","武魂通玄","双核天成","凶兽真身","神降无碍","神考垂青","以战养道","器道神匠","灵台明镜","仙草圣体","越限承环","魂骨缘深","领域先觉","血脉压制","大器晚成","以杀证道","桃花照命","万兽共尊","劫雷锻骨","权柄余韵","神装自孕","燃血焚躯","名师引路","精神海阔","机关算尽","商海通神","借势化力","潜影无踪","化形隐息","兽域天成","神识洞微","百毒不侵","天生神力","魂技精微","锻体如钢","器阵奇才","巧舌如簧","临危不乱","丹药良相","疾风掠影","世家底蕴","灵眸洞察","元素亲和","众星捧月","借花献佛","逆境淬魂","灵药寻踪","香火常续","冥想静心","刀头舔血","精打细算","体健如牛","长辈偏爱","魂兽亲和","手巧心细","顺藤摸瓜","义薄云天","兵法通晓","百步穿杨","火候老辣","夜瞳遗脉","血气充盈","逢赌必赢","名门风范","兽语通心","神威敛尘","厨艺绝佳","酒量惊人","市井百晓","辨识矿石","早起精神","路痴克星","面善无害","讨价还价","笔墨传神","耳聪目明","皮糙肉厚","小财常临","水性极佳","血脉温顺","包扎利落","猫狗亲近","天煞孤星","环噬之躯","毒脉反噬","众叛亲离","位面厌弃","兽血招狩","神位生裂","心魔噬魂","病骨支离","霉运缠身","魂力漏斗","煞气外露","血脉排斥","情劫噬心","散财童子","残躯早夭","早慧早折","宿敌索命","血债难偿","武魂崩解","天劫倍至","神陨天罚","邪念夺舍","绝命死契","众怒公敌","气运所钟","人皇气象","本源通神","混元魂核","太古兽皇","踏尘神尊","神选之子","造化神工","太虚神镜","万木朝宗","万环归宗","神骨天成","万域独尊","皇血镇世","修罗剑心","红尘绝恋","百兽之王","雷劫化龙","神泽万古","神兵化一","浴血修罗","薪火传人","沧溟识海","执棋天下","富可敌国","四两拨千斤","无影无相","人兽无间","沧海桑田","明察秋毫","技近乎道","金刚不坏","阵纹通灵","药王圣手","缩地成寸","权倾暗幕","破妄金瞳","元素之主","万众归望","鹬蚌得利","百炼成钢","百草灵鼻","香火鼎盛","心如止水","鹰隼警觉","点石成金","掌上明珠","万灵之友","巧夺天工","洞若观火","肝胆相照","运筹帷幄","滴水不漏","暗夜行者","气血如炉","王侯气度","百兽通言","大隐于市","三教九流","点铁识金","山河在胸","笑面藏锋","商谈妙手","妙笔生花","顺风灵耳","铜皮铁骨","财星高照","百川纳海","杏林巧手","灵兽随行"];
const BUILTIN_LUCK_NAMES = new Set([...BUILTIN_LUCK_LIST, ...BUILTIN_LUCK_CN_LIST]);

const LUCK_FORMAT = 'Gói từ khóa Khí vận Đấu La';
const LUCK_TIERS = ['Thải', 'Kim', 'Đỏ', 'Tím', 'Vàng', 'Trắng', 'Ách', 'Tuyệt'];
const LUCK_TIERS_CN = ['彩', '金', '红', '紫', '黄', '白', '厄', '绝'];
const LUCK_BAD_TIERS = new Set(['Ách', 'Tuyệt']);
const LUCK_BAD_TIERS_CN = new Set(['厄', '绝']);
const LUCK_CATEGORIES = ['Mệnh cách', 'Thể chất', 'Huyết mạch', 'Cơ duyên', 'Tâm tính'];
const LUCK_CATEGORIES_CN = ['命格', '体质', '血脉', '机缘', '心性'];
const LUCK_TARGETS = ['Dùng chung', 'Hồn sư nhân loại', 'Hồn Sư Nhân Loại', 'Hồn thú', 'Thần chỉ'];
const LUCK_TARGETS_CN = ['通用', '人类魂师', '魂兽', '神祇'];
const LUCK_DEADLINE_TYPES = ['Tuổi', 'Sau khai cuộc'];
const LUCK_DEADLINE_TYPES_CN = ['年龄', '开局后'];
const LUCK_TIER_CN_TO_VN = { '彩': 'Thải', '金': 'Kim', '红': 'Đỏ', '紫': 'Tím', '黄': 'Vàng', '白': 'Trắng', '厄': 'Ách', '绝': 'Tuyệt' };
const LUCK_CAT_CN_TO_VN = { '命格': 'Mệnh cách', '体质': 'Thể chất', '血脉': 'Huyết mạch', '机缘': 'Cơ duyên', '心性': 'Tâm tính' };

const SOUL_FORMAT = 'douluo-soul-pack/v1';
const SOUL_FORMAT_VN = 'Gói Võ Hồn Đấu La';
const SOUL_FORMAT_CN = '斗罗武魂包';
const SOUL_FORMS = ['Khí Võ Hồn', 'Thú Võ Hồn', 'Thực Vật Võ Hồn', 'Nguyên Tố Võ Hồn', 'Bản Thể Võ Hồn', 'Thần Tứ Võ Hồn'];
const SOUL_QUALITIES = ['Phế', 'Phổ thông', 'Ưu tú', 'Đỉnh cấp', 'Thần cấp', 'Siêu Thần cấp'];
const SOUL_SCHOOLS = ['Cường công', 'Mẫn công', 'Phòng ngự', 'Khống chế', 'Phụ trợ', 'Trị liệu', 'Thực vật', 'Tinh thần'];
const SOUL_THEMES = ['Nguyên tác Đấu La', 'Thần thoại Tiên hiệp phương Đông', 'Thần thoại Kỳ ảo phương Tây', 'Anime / Game', 'Chư thiên võng văn', 'Vạn vật thường nhật'];
const SOUL_PRESET_ATTRS = ['Kim', 'Mộc', 'Thủy', 'Hỏa', 'Thổ', 'Băng', 'Phong', 'Lôi điện', 'Quang minh', 'Hắc ám', 'Thần thánh', 'Tà ác', 'Hủy diệt', 'Sinh mệnh', 'Tử vong', 'Không gian', 'Thời gian', 'Tinh thần', 'Sức mạnh', 'Độc'];
const SOUL_PRESET_TAGS = ['Biến dị', 'Tà', 'Thuộc tính tinh thần', 'Nhị thứ thức tỉnh'];
const SOUL_FORM_CN_TO_VN = { '器武魂': 'Khí Võ Hồn', '兽武魂': 'Thú Võ Hồn', '植物武魂': 'Thực Vật Võ Hồn', '元素武魂': 'Nguyên Tố Võ Hồn', '本体武魂': 'Bản Thể Võ Hồn', '神赐武魂': 'Thần Tứ Võ Hồn', '器': 'Khí Võ Hồn', '兽': 'Thú Võ Hồn', '植物': 'Thực Vật Võ Hồn', '草木': 'Thực Vật Võ Hồn', '元素': 'Nguyên Tố Võ Hồn', '本体': 'Bản Thể Võ Hồn', '神赐': 'Thần Tứ Võ Hồn' };
const SOUL_QUAL_CN_TO_VN = { '废': 'Phế', '废武魂': 'Phế', '普通': 'Phổ thông', '一般': 'Phổ thông', '优秀': 'Ưu tú', '良好': 'Ưu tú', '顶级': 'Đỉnh cấp', '顶尖': 'Đỉnh cấp', '顶级武魂': 'Đỉnh cấp', '神级': 'Thần cấp', '神': 'Thần cấp', '神品': 'Thần cấp', '超神级': 'Siêu Thần cấp', '超神': 'Siêu Thần cấp', '超神品': 'Siêu Thần cấp', 'Bình thường': 'Phổ thông', 'Thường': 'Phổ thông', 'Xuất sắc': 'Ưu tú' };
const SOUL_SCHOOL_CN_TO_VN = { '强攻': 'Cường công', '敏攻': 'Mẫn công', '防御': 'Phòng ngự', '控制': 'Khống chế', '辅助': 'Phụ trợ', '治疗': 'Trị liệu', '食物': 'Thực vật', '精神': 'Tinh thần', 'Khí hồn sư': 'Cường công', 'Thực hệ': 'Thực vật', 'Hồn thú hệ': 'Cường công' };
const SOUL_THEME_CN_TO_VN = { '斗罗原著': 'Nguyên tác Đấu La', '东方神话仙侠': 'Thần thoại Tiên hiệp phương Đông', '西方神话奇幻': 'Thần thoại Kỳ ảo phương Tây', '动漫游戏': 'Anime / Game', '网文诸天': 'Chư thiên võng văn', '万物日常': 'Vạn vật thường nhật' };
const SOUL_ATTR_CN_TO_VN = { '金': 'Kim', '木': 'Mộc', '水': 'Thủy', '火': 'Hỏa', '土': 'Thổ', '冰': 'Băng', '风': 'Phong', '雷电': 'Lôi điện', '光明': 'Quang minh', '黑暗': 'Hắc ám', '神圣': 'Thần thánh', '邪恶': 'Tà ác', '毁灭': 'Hủy diệt', '生命': 'Sinh mệnh', '死亡': 'Tử vong', '空间': 'Không gian', '时间': 'Thời gian', '精神': 'Tinh thần', '力量': 'Sức mạnh', '毒': 'Độc' };
const SOUL_TAG_CN_TO_VN = { '变异': 'Biến dị', '邪': 'Tà', '精神属性': 'Thuộc tính tinh thần', '二次觉醒': 'Nhị thứ thức tỉnh' };

const PERSON = /·\s*(?:Đấu [1-3]|Thần Giới)$/u;
const PERSON_INDEX = /^Tổng quan nhân vật\s+(?:Đấu [1-3]|Thần Giới)$/iu;
const ACT = /·\s*Màn\s/u;
const PLOT_INDEX = /^(?:Đấu [1-3]|Thần Giới) Chương hồi cốt truyện$/u;
const PLOT_NAMES = new Set(['Bắt đầu chỉ mục cốt truyện', 'Kết thúc chỉ mục cốt truyện', 'Bắt đầu chỉ dẫn nguyên tác', 'Kết thúc chỉ dẫn nguyên tác']);

const CORE_ENTRY_RE = /^(\[mvu_update\])?\s*(?:Cốt lõi tự sự\s*·\s*|叙事核心·)([^·\r\n]+?)\s*·\s*(.+)$/u;
const GF_ENTRY_RE = /^(\[mvu_update\])?\s*(?:Bàn tay vàng\s*·\s*|金手指·)([^·\r\n]+?)\s*·\s*(.+)$/u;
const EXT_ID_RE = /^[^·\r\n/]{1,28}$/u;

function parseCoreEntryName(name) {
  const m = CORE_ENTRY_RE.exec(String(name ?? '').trim());
  if (!m) return null;
  return { id: m[2].trim(), slot: m[3].trim(), mvu: Boolean(m[1]) };
}

function parseGfEntryName(name) {
  const m = GF_ENTRY_RE.exec(String(name ?? '').trim());
  if (!m) return null;
  return { id: m[2].trim(), slot: m[3].trim(), mvu: Boolean(m[1]) };
}

function isManagedExtEntry(name) {
  return Boolean(parseCoreEntryName(name) || parseGfEntryName(name));
}

const CATEGORIES = ['Nhân vật', 'Cốt truyện', 'Khác'];

function categorize(name) {
  const n = String(name ?? '');
  if (PERSON.test(n) || PERSON_INDEX.test(n)) return 'Nhân vật';
  if (ACT.test(n) || PLOT_INDEX.test(n) || PLOT_NAMES.has(n)) return 'Cốt truyện';
  return 'Khác';
}

function replaceOnly(entryName) {
  const n = String(entryName ?? '');
  return ACT.test(n) || PLOT_INDEX.test(n) || isManagedExtEntry(n);
}

function isCoreScript(name) {
  const n = String(name ?? '');
  return (
    CORE_SCRIPTS.includes(n) ||
    BUILTIN_CORES.some(c => n === `Đấu La Cốt Lõi · ${c}`) ||
    BUILTIN_CORES_CN.some(c => n === `斗罗核心·${c}`) ||
    BUILTIN_GFS.some(g => n === `Đấu La Bàn Tay Vàng · ${g}`) ||
    BUILTIN_GFS_CN.some(g => n === `斗罗金手指·${g}`)
  );
}
const SPOOF_CHARS = /[\u0000-\u001F\u007F-\u009F\u00AD\u061C\u180E\u200B-\u200F\u202A-\u202E\u2060-\u206F\uFEFF]+/gu;
const cleanProtectedName = name => String(name ?? '').replace(SPOOF_CHARS, '').replace(/[\s\u3000]+/g, ' ').trim();
const isEntryScript = name => ENTRY_SCRIPTS.includes(cleanProtectedName(name));

const avatarKey = (HọTên, BiếnThể) => `${String(HọTên ?? '').trim()}|${String(BiếnThể ?? '').trim()}`;

const SAVE_FORMAT = 'Lưu trữ mở đầu Đấu La';
const SAVE_DRAFT_MAX = 65536;
function checkDraft(d) {
  if (!d || typeof d !== 'object' || Array.isArray(d)) return 'Trong bản lưu không có nội dung tạo hồ sơ';
  let text;
  try {
    text = JSON.stringify(d);
  } catch {
    return 'Không đọc được nội dung bản lưu';
  }
  if (text.length > SAVE_DRAFT_MAX) return 'Bản lưu quá lớn (vượt quá 64KB), không giống nội dung tạo hồ sơ';
  if (d['Phần'] != null && d['Phần'] !== '' && !/^(?:Đấu [1-3]|Thần Giới)$/u.test(String(d['Phần']))) return `"Phần" trong bản lưu không đúng: ${String(d['Phần']).slice(0, 12)}`;
  return null;
}

const PART_TITLE = { "Đấu 1": 'Đấu La Đại Lục', "Đấu 2": 'Tuyệt Thế Đường Môn', "Thần Giới": 'Thần Giới Truyền Thuyết', "Đấu 3": 'Long Vương Truyền Thuyết' };

function saveSummary(d) {
  const s = d && typeof d === 'object' ? d : {};
  const type = typeof s['Loại hình'] === 'string' ? s['Loại hình'] : 'Hồn Sư Nhân Loại';
  const name = String((type === 'Nhân vật nguyên tác' ? s['Thân phận nguyên tác'] : s['Họ tên']) || '').slice(0, 40) || 'Chưa đặt tên';
  const soul = Array.isArray(s['Võ Hồn']) && s['Võ Hồn'][0] && typeof s['Võ Hồn'][0] === 'object' ? s['Võ Hồn'][0] : null;
  const beast = type === 'Hồn thú' && s['Hồn thú'] && s['Hồn thú']['Hình thái'] === 'Thân thú';
  const deity = type === 'Thần chỉ';
  const god = s['Thần chỉ'] && typeof s['Thần chỉ'] === 'object' ? s['Thần chỉ'] : {};
  const rings = !beast && !deity && type !== 'Nhân vật nguyên tác' && soul && Array.isArray(soul['Hồn hoàn']) ? soul['Hồn hoàn'].map(r => Number(r && r['Niên hạn']) || 0).slice(0, 12) : [];
  const level = Number(s['Cấp bậc Hồn lực']);
  const wuhunText = deity
    ? [String(god['Thần danh'] || 'Chưa định Thần vị').slice(0, 40), String(god['Thần giai'] || 'Thần cấp ba').slice(0, 24)].filter(Boolean).join(' · ')
    : (soul && soul['Tên gọi'] ? `${String(soul['Tên gọi']).slice(0, 40)} (${String(soul['Phẩm chất'] || '').slice(0, 20)})` : '');
  return {
    "Phần": PART_TITLE[s['Phần']] ? s['Phần'] : '',
    "Tên phần": PART_TITLE[s['Phần']] || 'Chưa chọn phần',
    "Họ tên": name,
    "Loại hình": type,
    "Lai lịch": typeof s['Lai lịch'] === 'string' ? s['Lai lịch'] : '',
    "Võ Hồn": wuhunText,
    "Cấp độ": type === 'Nhân vật nguyên tác' || beast || deity || !Number.isFinite(level) ? null : level,
    "Thân thú": beast,
    "Hồn Hoàn": rings,
  };
}

function luckSummary(data) {
  const d = data && typeof data === 'object' ? data : {};
  const list = Array.isArray(d['Từ khóa']) ? d['Từ khóa'] : (Array.isArray(d.词条) ? d.词条 : []);
  const tiers = {};
  for (const t of LUCK_TIERS) tiers[t] = 0;
  for (const it of list) {
    if (!it || typeof it !== 'object') continue;
    const rawTier = String(it['Phẩm cấp'] ?? it.品阶 ?? '');
    const t = LUCK_TIER_CN_TO_VN[rawTier] || rawTier;
    if (tiers[t] !== undefined) tiers[t]++;
  }
  return {
    "Tên gói": String(d['Tên gói'] ?? d.包名 ?? '').slice(0, 40) || 'Gói Khí vận chưa đặt tên',
    count: list.length,
    tiers,
    preview: list.slice(0, 8).map(it => {
      const rawTier = String(it?.['Phẩm cấp'] ?? it?.品阶 ?? 'Trắng');
      const rawCat = String(it?.['Hạng mục'] ?? it?.类别 ?? 'Mệnh cách');
      return {
        "Tên gọi": String(it?.['Tên gọi'] ?? it?.名称 ?? ''),
        "Phẩm cấp": LUCK_TIER_CN_TO_VN[rawTier] || rawTier,
        "Hạng mục": LUCK_CAT_CN_TO_VN[rawCat] || rawCat,
        "Giới thiệu": String(it?.['Giới thiệu'] ?? it?.简介 ?? ''),
      };
    }),
  };
}
function soulSummary(data) {
  const d = data && typeof data === 'object' ? data : {};
  const list = Array.isArray(d['Võ hồn']) ? d['Võ hồn'] : Array.isArray(d.武魂) ? d.武魂 : [];
  const qualities = {};
  for (const q of SOUL_QUALITIES) qualities[q] = 0;
  for (const it of list) {
    const qRaw = String(it?.['Phẩm chất'] ?? it?.品质 ?? '');
    const q = SOUL_QUALITIES.includes(qRaw) ? qRaw : SOUL_QUAL_CN_TO_VN[qRaw];
    if (q && qualities[q] !== undefined) qualities[q]++;
  }
  return {
    "Tên gói": String(d['Tên gói'] ?? d.包名 ?? '').slice(0, 36) || 'Gói Võ Hồn chưa đặt tên',
    count: list.length,
    qualities,
    preview: list.slice(0, 8).map(it => {
      const f = String(it?.['Hình thái'] ?? it?.形态 ?? 'Khí Võ Hồn');
      const q = String(it?.['Phẩm chất'] ?? it?.品质 ?? 'Phổ thông');
      const s = String(it?.['Hệ phái'] ?? it?.系别 ?? 'Cường công');
      const th = String(it?.['Đề tài'] ?? it?.题材 ?? 'Vạn vật thường nhật');
      const attrs = Array.isArray(it?.['Thuộc tính']) ? it['Thuộc tính'] : Array.isArray(it?.属性) ? it.属性 : [];
      return {
        "Tên gọi": String(it?.['Tên gọi'] ?? it?.名称 ?? ''),
        "Hình thái": SOUL_FORM_CN_TO_VN[f] || f,
        "Phẩm chất": SOUL_QUAL_CN_TO_VN[q] || q,
        "Hệ phái": SOUL_SCHOOL_CN_TO_VN[s] || s,
        "Đề tài": SOUL_THEME_CN_TO_VN[th] || th,
        "Thuộc tính": attrs.slice(0, 4).map(a => {
          const nm = String(a?.['Tên gọi'] ?? a?.名称 ?? a?.name ?? '');
          return { "Tên gọi": SOUL_ATTR_CN_TO_VN[nm] || nm, "Cực trí": Boolean(a?.['Cực trí'] ?? a?.极致 ?? a?.extreme) };
        }).filter(a => a['Tên gọi']),
        "Giới thiệu": String(it?.['Giới thiệu'] ?? it?.简介 ?? '').slice(0, 90),
      };
    }),
  };
}
const BOOK_STAMP = 'Dấu phiên bản Sổ Thế Giới';
const isBookStamp = name => {
  const cleaned = cleanProtectedName(name);
  return cleaned === BOOK_STAMP || cleaned === '斗罗世界书版本';
};
return {
  BOOK_STAMP, isBookStamp,
  ENTRY_SCRIPT, ENTRY_SCRIPTS, CORE_SCRIPTS, BUILTIN_CORES, BUILTIN_CORES_CN, NO_CORE, RESERVED_CORE_NAMES,
  BUILTIN_GFS, BUILTIN_GFS_CN, NO_GF, RESERVED_GF_NAMES, BUILTIN_GF_KEYS, BUILTIN_LUCK_LIST, BUILTIN_LUCK_CN_LIST, BUILTIN_LUCK_NAMES,
  LUCK_FORMAT, LUCK_TIERS, LUCK_TIERS_CN, LUCK_BAD_TIERS, LUCK_BAD_TIERS_CN, LUCK_CATEGORIES, LUCK_CATEGORIES_CN,
  LUCK_TARGETS, LUCK_TARGETS_CN, LUCK_DEADLINE_TYPES, LUCK_DEADLINE_TYPES_CN, EXT_ID_RE,
  parseCoreEntryName, parseGfEntryName, isManagedExtEntry, CATEGORIES, categorize, replaceOnly, isCoreScript, isEntryScript,
  SOUL_FORMAT, SOUL_FORMAT_VN, SOUL_FORMAT_CN, SOUL_FORMS, SOUL_QUALITIES, SOUL_SCHOOLS, SOUL_THEMES, SOUL_PRESET_ATTRS, SOUL_PRESET_TAGS,
  SOUL_FORM_CN_TO_VN, SOUL_QUAL_CN_TO_VN, SOUL_SCHOOL_CN_TO_VN, SOUL_THEME_CN_TO_VN, SOUL_ATTR_CN_TO_VN, SOUL_TAG_CN_TO_VN, soulSummary,
  avatarKey, SAVE_FORMAT, SAVE_DRAFT_MAX, checkDraft, PART_TITLE, saveSummary, luckSummary,
};
})();

// shared/parts.js
const m_shared_parts = (() => {
const {
  BUILTIN_LUCK_NAMES, LUCK_BAD_TIERS, LUCK_BAD_TIERS_CN, LUCK_CATEGORIES, LUCK_CATEGORIES_CN,
  LUCK_DEADLINE_TYPES, LUCK_DEADLINE_TYPES_CN, LUCK_TARGETS, LUCK_TARGETS_CN, LUCK_TIERS, LUCK_TIERS_CN,
  SOUL_FORMS, SOUL_QUALITIES, SOUL_SCHOOLS, SOUL_THEMES,
  SOUL_FORM_CN_TO_VN, SOUL_QUAL_CN_TO_VN, SOUL_SCHOOL_CN_TO_VN, SOUL_THEME_CN_TO_VN, SOUL_ATTR_CN_TO_VN, SOUL_TAG_CN_TO_VN,
  avatarKey, checkDraft,
} = m_shared_douluo;
const LOGIC = ['and_any', 'not_all', 'not_any', 'and_all'];
const POSITION = [
  'before_character_definition',
  'after_character_definition',
  'before_author_note',
  'after_author_note',
  'at_depth',
  'before_example_messages',
  'after_example_messages',
  'outlet',
];
const ROLE = ['system', 'user', 'assistant'];
const KINDS = ['entry', 'regex', 'script', 'avatar', 'save', 'luck', 'soul'];
const OPS = ['add', 'replace', 'disable'];
const KIND_OPS = { entry: OPS, regex: OPS, script: OPS, avatar: ['add', 'replace'], save: ['add'], luck: ['add'], soul: ['add'] };

const LIMITS = {
  name: 200,
  keys: 500,
  entryContent: 2_000_000,
  regexFind: 200_000,
  regexReplace: 4_000_000,
  scriptContent: 16_000_000,
  scriptData: 1_000_000,
  greeting: 1_000_000,
  luckItems: 100,
  soulItems: 500,
  soulIntro: 500_000,
};

const CN_TO_VN_NAME = {
  '唐三': 'Đường Tam', '唐珊': 'Đường San', '小舞': 'Tiểu Vũ', '玉小刚': 'Ngọc Tiểu Cương', '玉小棠': 'Ngọc Tiểu Đường', '弗兰德': 'Phất Lan Đức',
  '柳二龙': 'Liễu Nhị Long', '戴沐白': 'Đới Mộc Bạch', '戴沐雪': 'Đới Mộc Tuyết', '奥斯卡': 'Áo Tư Tạp', '奥黛丽': 'Áo Đại Lệ',
  '马红俊': 'Mã Hồng Tuấn', '马红翎': 'Mã Hồng Linh',
  '宁荣荣': 'Ninh Vinh Vinh', '朱竹清': 'Chu Trúc Thanh', '独孤博': 'Độc Cô Bác', '独孤雁': 'Độc Cô Nhạn',
  '尘心': 'Trần Tâm', '鬼魅': 'Quỷ Mị', '月关': 'Nguyệt Quan', '比比东': 'Bỉ Bỉ Đông',
  '千仞雪': 'Thiên Nhận Tuyết', '雪清河': 'Tuyết Thanh Hà', '千道流': 'Thiên Đạo Lưu', '胡列娜': 'Hồ Liệt Na',
  '霍雨浩': 'Hoắc Vũ Hạo', '霍雨瞳': 'Hoắc Vũ Đồng', '霍雨儿': 'Hoắc Vũ Nhi', '戴雨瞳': 'Đới Vũ Đồng',
  '戴雨浩': 'Đới Vũ Hạo', '霍云儿': 'Hoắc Vân Nhi', '戴浩': 'Đới Hạo', '戴洛黎': 'Đới Lạc Lê', '戴维斯': 'Đới Duy Tư',
  '戴天灵': 'Đới Thiên Linh', '戴云儿': 'Đới Vân Nhi', '戴月炎': 'Đới Nguyệt Viêm',
  '唐五': 'Đường Ngũ', '唐冬': 'Đường Đông',
  '王冬': 'Vương Đông', '王冬儿': 'Vương Đông Nhi', '王秋儿': 'Vương Thu Nhi', '唐舞桐': 'Đường Vũ Đồng',
  '贝贝': 'Bối Bối', '徐三石': 'Từ Tam Thạch', '徐淼': 'Từ Miểu', '和菜头': 'Hòa Thái Đầu',
  '和彩荷': 'Hòa Thái Hà', '江楠楠': 'Giang Nam Nam', '萧萧': 'Tiêu Tiêu', '戴华斌': 'Đới Hoa Bân',
  '季绝尘': 'Quý Tuyệt Trần', '橘子': 'Quất Tử', '笑红尘': 'Tiếu Hồng Trần', '梦红尘': 'Mộng Hồng Trần',
  '徐天然': 'Từ Thiên Nhiên', '冰帝': 'Băng Đế', '雪帝': 'Tuyết Đế', '伊莱克斯': 'Y Lai Khắc Tư',
  '唐雅': 'Đường Nhã', '马小桃': 'Mã Tiểu Đào', '张乐萱': 'Trương Nhạc Huyên', '凌落宸': 'Lăng Lạc Thần',
  '宁天': 'Ninh Thiên', '巫风': 'Vu Phong', '叶骨衣': 'Diệp Cốt Y', '帝天': 'Đế Thiên',
  '小白': 'Tiểu Bạch', '丽雅': 'Lệ Nhã', '穆恩': 'Mục Ân', '玄子': 'Huyền Tử',
  '帆羽': 'Phàm Vũ', '周漪': 'Chu Y', '王言': 'Vương Ngôn', '轩梓文': 'Hiên Tử Văn',
  '叶夕水': 'Diệp Tịch Thủy', '龙逍遥': 'Long Tiêu Dao', '融念冰': 'Dung Niệm Băng',
  '唐舞麟': 'Đường Vũ Lân', '唐舞琳': 'Đường Vũ Lâm', '古月': 'Cổ Nguyệt', '古月娜': 'Cổ Nguyệt Na', '娜儿': 'Na Nhi',
  '谢邂': 'Tạ Giải', '谢翎': 'Tạ Linh', '许小言': 'Hứa Tiểu Ngôn', '乐正宇': 'Nhạc Chính Vũ',
  '乐正羽': 'Nhạc Chính Vũ', '徐笠智': 'Từ Lạp Trí', '徐莉芝': 'Từ Lị Chi', '原恩夜辉': 'Nguyên Ân Dạ Huy',
  '叶星澜': 'Diệp Tinh Lan', '舞长空': 'Vũ Trường Không', '云冥': 'Vân Minh', '雅莉': 'Nhã Lị',
  '冷遥茱': 'Lãnh Diêu Châu', '唐雨格': 'Đường Vũ Cách',
  '钱磊': 'Tiền Lỗi', '刘锋': 'Lưu Phong', '蓝梦琴': 'Lam Mộng Cầm', '原恩辉辉': 'Nguyên Ân Huy Huy',
  '阿银': 'A Ngân', '唐昊': 'Đường Hạo', '波塞西': 'Ba Tắc Tây', '水冰儿': 'Thủy Băng Nhi', '火舞': 'Hỏa Vũ',
  '天梦': 'Thiên Mộng', '天梦冰蚕': 'Thiên Mộng', '幽幽': 'U U', '幽香绮罗仙品': 'U U',
  '八角': 'Bát Giác', '八角玄冰草': 'Bát Giác', '娇娇': 'Kiều Kiều', '烈火杏娇疏': 'Kiều Kiều',
  '周维清': 'Chu Duy Thanh', '姬动': 'Cơ Động', '烈焰': 'Liệt Diễm', '毁灭之神': 'Hủy Diệt Chi Thần', '生命女神': 'Sinh Mệnh Nữ Thần', '善良之神': 'Thiện Lương Chi Thần', '邪恶之神': 'Tà Ác Chi Thần', '金龙王': 'Kim Long Vương'
};

const CN_TO_VN_VARIANT = {
  '默认': 'Mặc định',
  '女1': 'Nữ 1',
  '女2': 'Nữ 2',
  '女3': 'Nữ 3',
  '圣女': 'Thánh Nữ',
  '白虎': 'Bạch Hổ',
  '小白虎': 'Tiểu Bạch Hổ',
  '小白虎2': 'Tiểu Bạch Hổ 2',
  '女扮男装校服': 'Đồng phục nữ cải nam trang',
  '内院校服': 'Đồng phục Nội viện',
  '外院校服': 'Đồng phục Ngoại viện',
  '校服': 'Đồng phục',
  '便装': 'Thường phục',
  '常服': 'Thường phục',
  '礼服': 'Lễ phục',
  '战斗服': 'Chiến phục',
  '泳装': 'Đồ bơi',
  '睡衣': 'Đồ ngủ',
  '婚纱': 'Váy cưới',
  '旗袍': 'Sườn xám',
  '女仆装': 'Đồ hầu gái',
  '黑化': 'Hắc hóa',
  '青年': 'Thanh niên',
  '少年': 'Thiếu niên',
  '少女': 'Thiếu nữ',
  '幼年': 'Ấu niên',
  '成年': 'Trưởng thành',
  '神王': 'Thần Vương',
  '火神': 'Hỏa Thần',
  '海神': 'Hải Thần',
  '情绪之神': 'Cảm Xúc Chi Thần',
  '天使神': 'Thiên Sứ Thần',
  '罗刹神': 'La Sát Thần',
  '龙神': 'Long Thần',
  '修罗神': 'Tu La Thần',
  '黄金圣龙': 'Hoàng Kim Thánh Long',
  '大师': 'Đại Sư',
  '娘化': 'Nữ hóa',
  '性转': 'Chuyển giới',
  '其一': '1',
  '其二': '2',
  '其三': '3'
};

class PartError extends Error {}

const isObj = v => v !== null && typeof v === 'object' && !Array.isArray(v);
const charLen = s => [...String(s ?? '')].length;

function cleanBoundedLine(v, min, max, what) {
  if (typeof v !== 'string' && typeof v !== 'number') {
    if (min > 0) throw new PartError(`${what} không được để trống`);
    return '';
  }
  const s = String(v)
    .replace(/[\u0000-\u001f\u007f\u200b-\u200f\u202a-\u202e\u2066-\u2069]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  const len = charLen(s);
  if (len < min) throw new PartError(`${what} không được để trống`);
  if (len > max) throw new PartError(`${what} quá dài (${len} ký tự, tối đa ${max} ký tự)`);
  return s;
}

function int(v, min, max, fallback) {
  const n = typeof v === 'number' ? v : typeof v === 'string' && v.trim() !== '' ? Number(v) : NaN;
  return Number.isFinite(n) ? Math.min(max, Math.max(min, Math.round(n))) : fallback;
}

const positiveOrNull = v => {
  const n = int(v, 0, 1_000_000, 0);
  return n > 0 ? n : null;
};

function text(v, max, what) {
  const s = v == null ? '' : typeof v === 'string' ? v : String(v);
  if (s.length > max) throw new PartError(`${what} quá dài rồi (${s.length} ký tự, giới hạn ${max})`);
  return s;
}

function oneLine(v, max) {
  return String(v ?? '')
    .replace(/[\u0000-\u001f\u007f​-‏‪-‮⁦-⁩]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, max);
}

function getAvatarFields(a, fallbackKey = '') {
  if (!isObj(a)) return { rawName: '', rawVar: '', imgHash: '' };
  const entries = Object.entries(a);
  let imgHash = '';
  let rawName = '';
  let rawVar = '';
  for (const [k, v] of entries) {
    const s = String(v ?? '').trim();
    if (/^[0-9a-f]{64}$/i.test(s)) {
      imgHash = s.toLowerCase();
    } else if (/变体|Biến thể|variant/i.test(k)) {
      rawVar = oneLine(s, 40);
    } else if (/姓名|人物|角色|Họ tên|name/i.test(k) && s) {
      rawName = oneLine(s, 40);
    }
  }
  if (!rawName) {
    for (const [k, v] of entries) {
      const s = String(v ?? '').trim();
      if (s && !/^[0-9a-f]{64}$/i.test(s) && !/变体|Biến thể|variant/i.test(k)) {
        rawName = oneLine(s, 40);
        break;
      }
    }
  }
  if (!rawName && fallbackKey) {
    const [fn, vr] = String(fallbackKey).split('|');
    rawName = oneLine(fn, 40);
    if (!rawVar && vr) rawVar = oneLine(vr, 40);
  }
  return { rawName, rawVar, imgHash };
}

const _sharedTrCache = (() => {
  try {
    const w = (window.parent && window.parent !== window) ? window.parent : window;
    w.__DL_AVATAR_TR_CACHE__ = w.__DL_AVATAR_TR_CACHE__ || {};
    return w.__DL_AVATAR_TR_CACHE__;
  } catch (_) {
    return {};
  }
})();
const hasCJK = s => /[\u4e00-\u9fff]/.test(String(s ?? ''));
const toTitleCase = s => String(s ?? '').trim().replace(/(^|\s)\S/g, c => c.toUpperCase());

async function autoTranslateZh(text, isProperName = false) {
  const clean = String(text ?? '').trim();
  if (!clean || !hasCJK(clean)) return clean;
  if (_sharedTrCache[clean]) return _sharedTrCache[clean];
  try {
    const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=zh-CN&tl=vi&dt=t&q=${encodeURIComponent(clean)}`;
    const res = await fetch(url);
    if (res.ok) {
      const data = await res.json();
      let translated = Array.isArray(data?.[0]) ? data[0].map(x => x?.[0] || '').join('').trim() : '';
      if (translated) {
        translated = isProperName ? toTitleCase(translated) : translated.charAt(0).toUpperCase() + translated.slice(1);
        _sharedTrCache[clean] = translated;
        return translated;
      }
    }
  } catch (_) {}
  return clean;
}

function translateAvatarMeta(rawName, rawVariant) {
  const n = oneLine(rawName, 40);
  const v = oneLine(rawVariant, 40);
  const vnName = CN_TO_VN_NAME[n] || _sharedTrCache[n] || n;
  const vnVariant = CN_TO_VN_VARIANT[v] || _sharedTrCache[v] || v;
  return { name: vnName, variant: vnVariant, key: avatarKey(vnName, vnVariant) };
}

async function translateAvatarMetaAsync(rawName, rawVariant) {
  const n = oneLine(rawName, 40);
  const v = oneLine(rawVariant, 40);
  const vnName = CN_TO_VN_NAME[n] || (hasCJK(n) ? await autoTranslateZh(n, true) : n);
  const vnVariant = CN_TO_VN_VARIANT[v] || (hasCJK(v) ? await autoTranslateZh(v, false) : v);
  return { name: vnName, variant: vnVariant, key: avatarKey(vnName, vnVariant) };
}

function parseRegexKey(input) {
  const match = input.match(/^\/([\w\W]+?)\/([gimsuy]*)$/);
  if (!match) return null;
  let [, pattern, flags] = match;
  if (pattern.match(/(^|[^\\])\//)) return null;
  pattern = pattern.replace('\\/', '/');
  try {
    return new RegExp(pattern, flags);
  } catch {
    return null;
  }
}

const keyList = v =>
  (Array.isArray(v) ? v : [])
    .map(k => {
      if (k instanceof RegExp) return String(k);
      const s = String(k ?? '');
      const re = parseRegexKey(s);
      return re ? String(re) : s;
    })
    .filter(k => k.trim())
    .slice(0, LIMITS.keys);

const ENTRY_EXTRA_DEFAULTS = {
  addMemo: true,
  matchPersonaDescription: false,
  matchCharacterDescription: false,
  matchCharacterPersonality: false,
  matchCharacterDepthPrompt: false,
  matchScenario: false,
  matchCreatorNotes: false,
  group: '',
  groupOverride: false,
  groupWeight: 100,
  caseSensitive: null,
  matchWholeWords: null,
  useGroupScoring: null,
  automationId: '',
  ignoreBudget: false,
  outletName: '',
  triggers: [],
  characterFilter: { isExclude: false, names: [], tags: [] },
};

const strList = (v, max) => (Array.isArray(v) ? v : []).map(x => String(x ?? '')).filter(Boolean).slice(0, max);

function normalizeExtras(e) {
  const out = {};
  for (const [k, d] of Object.entries(ENTRY_EXTRA_DEFAULTS)) {
    const v = e[k];
    if (k === 'characterFilter') {
      const cf = isObj(v) ? v : {};
      out[k] = { isExclude: !!cf.isExclude, names: strList(cf.names, 200), tags: strList(cf.tags, 200) };
    } else if (k === 'triggers') {
      out[k] = strList(v, 20);
    } else if (k === 'groupWeight') {
      out[k] = int(v, 0, 1_000_000, d);
    } else if (typeof d === 'string') {
      out[k] = v == null ? d : String(v).slice(0, 1000);
    } else if (d === null) {
      out[k] = v === true ? true : v === false ? false : null;
    } else {
      out[k] = v == null ? d : !!v;
    }
  }
  return out;
}

function advancedSettingsUsed(entry) {
  return Object.entries(ENTRY_EXTRA_DEFAULTS)
    .filter(([k, d]) => {
      if (k === 'addMemo') return false;
      if (d === null) return entry[k] === true;
      return stableStringify(entry[k]) !== stableStringify(d);
    })
    .map(([k]) => k);
}

function normalizeEntry(e) {
  if (!isObj(e)) throw new PartError('Định dạng mục không đúng');
  const s = isObj(e.strategy) ? e.strategy : {};
  const second = isObj(s.keys_secondary) ? s.keys_secondary : {};
  const p = isObj(e.position) ? e.position : {};
  const r = isObj(e.recursion) ? e.recursion : {};
  const f = isObj(e.effect) ? e.effect : {};
  const content = text(e.content, LIMITS.entryContent, 'Nội dung mục');
  return {
    ...normalizeExtras(e),
    name: oneLine(e.name, LIMITS.name) || oneLine(content, 24) || 'Mục chưa đặt tên',
    enabled: e.enabled !== false,
    strategy: {
      type: ['constant', 'selective', 'vectorized'].includes(s.type) ? s.type : 'selective',
      keys: keyList(s.keys),
      keys_secondary: { logic: LOGIC.includes(second.logic) ? second.logic : 'and_any', keys: keyList(second.keys) },
      scan_depth: s.scan_depth == null || s.scan_depth === 'same_as_global' ? 'same_as_global' : int(s.scan_depth, 0, 1000, 'same_as_global'),
    },
    position: {
      type: POSITION.includes(p.type) ? p.type : 'before_character_definition',
      role: ROLE.includes(p.role) ? p.role : 'system',
      depth: int(p.depth, 0, 10_000, 4),
      order: int(p.order, -1_000_000, 1_000_000, 100),
    },
    content,
    probability: int(e.probability, 0, 100, 100),
    recursion: {
      prevent_incoming: !!r.prevent_incoming,
      prevent_outgoing: !!r.prevent_outgoing,
      delay_until: r.delay_until == null || r.delay_until === false ? null : int(r.delay_until, 1, 100, 1),
    },
    effect: { sticky: positiveOrNull(f.sticky), cooldown: positiveOrNull(f.cooldown), delay: positiveOrNull(f.delay) },
  };
}

function normalizeRegex(r) {
  if (!isObj(r)) throw new PartError('Định dạng regex không đúng');
  const src = isObj(r.source) ? r.source : { ai_output: true };
  const dst = isObj(r.destination) ? r.destination : { display: false, prompt: false };
  const depth = v => (v == null || v === '' ? null : int(v, -1, 1_000_000, null));
  return {
    id: typeof r.id === 'string' && r.id.trim() ? oneLine(r.id, 100) : null,
    script_name: oneLine(r.script_name, LIMITS.name) || 'Regex chưa đặt tên',
    enabled: r.enabled !== false,
    find_regex: text(r.find_regex, LIMITS.regexFind, 'Regex tìm kiếm'),
    replace_string: text(r.replace_string, LIMITS.regexReplace, 'Nội dung thay thế'),
    trim_strings: (Array.isArray(r.trim_strings) ? r.trim_strings : []).map(String).filter(Boolean).slice(0, 100),
    source: {
      user_input: !!src.user_input,
      ai_output: !!src.ai_output,
      slash_command: !!src.slash_command,
      world_info: !!src.world_info,
      reasoning: !!src.reasoning,
    },
    destination: { display: !!dst.display, prompt: !!dst.prompt },
    run_on_edit: !!r.run_on_edit,
    min_depth: depth(r.min_depth),
    max_depth: depth(r.max_depth),
  };
}

function normalizeScript(s) {
  if (!isObj(s)) throw new PartError('Định dạng kịch bản không đúng');
  const button = isObj(s.button) ? s.button : {};
  const data = isObj(s.data) ? s.data : {};
  if (JSON.stringify(data).length > LIMITS.scriptData) throw new PartError('Dữ liệu đi kèm kịch bản quá lớn');
  return {
    type: 'script',
    enabled: s.enabled !== false,
    name: oneLine(s.name, LIMITS.name) || 'Kịch bản chưa đặt tên',
    id: typeof s.id === 'string' && s.id.trim() ? oneLine(s.id, 100) : null,
    content: text(s.content, LIMITS.scriptContent, 'Nội dung kịch bản'),
    info: text(s.info, 50_000, 'Mô tả kịch bản'),
    button: {
      enabled: button.enabled !== false,
      buttons: (Array.isArray(button.buttons) ? button.buttons : [])
        .filter(isObj)
        .map(b => ({ name: oneLine(b.name, 100), visible: b.visible !== false }))
        .filter(b => b.name)
        .slice(0, 50),
    },
    data,
    export_with: { data: s.export_with?.data !== false, button: s.export_with?.button !== false },
  };
}

function normalizeGreeting(g) {
  return text(typeof g === 'string' ? g : g?.text, LIMITS.greeting, 'Lời mở đầu');
}

function normalizeAvatar(a, fallbackKey = '') {
  if (!isObj(a)) throw new PartError('Định dạng ảnh đại diện không đúng');
  const { rawName, rawVar, imgHash } = getAvatarFields(a, fallbackKey);
  if (!rawName) throw new PartError('Ảnh đại diện cần ghi họ tên nhân vật');
  if (!/^[0-9a-f]{64}$/.test(imgHash)) throw new PartError(`Ảnh của "${rawName}" chưa được tải lên`);
  // Giữ nguyên toàn bộ các khóa gốc của object ảnh đại diện từ server để hash SHA-256 luôn khớp tuyệt đối
  const out = {};
  for (const [k, v] of Object.entries(a)) {
    const s = String(v ?? '').trim();
    if (/^[0-9a-f]{64}$/i.test(s)) out[k] = s.toLowerCase();
    else if (/变体|Biến thể|variant/i.test(k)) out[k] = oneLine(s, 40);
    else out[k] = oneLine(s, 40);
  }
  return out;
}

function normalizeSave(s) {
  if (!isObj(s)) throw new PartError('Định dạng bản lưu không đúng');
  const bad = checkDraft(s['Bản nháp']);
  if (bad) throw new PartError(bad);
  return { "Tên": oneLine(s['Tên'], 40) || 'Bản lưu chưa đặt tên', "Bản nháp": JSON.parse(JSON.stringify(s['Bản nháp'])) };
}

function cleanLuckWord(v, what, allowSpaces = false, maxLen = 8) {
  if (typeof v !== 'string') throw new PartError(`${what} phải là văn bản`);
  const cleaned = v.replace(/[\u0000-\u001f\u007f\u200b-\u200f\u202a-\u202e\u2066-\u2069]/g, '').trim();
  if (!cleaned) throw new PartError(`${what} không được để trống`);
  if (allowSpaces ? /[\/\r\n]/u.test(cleaned) : /[\s/]/u.test(cleaned)) {
    throw new PartError(`${what} "${cleaned}" không được chứa ${allowSpaces ? 'dấu "/" hoặc xuống dòng' : 'khoảng trắng hoặc dấu "/"'}`);
  }
  const len = charLen(cleaned);
  if (len > maxLen) throw new PartError(`${what} "${cleaned}" vượt quá ${maxLen} ký tự (hiện tại ${len} ký tự)`);
  return cleaned;
}

function normalizeLuckItemCN(raw, idx = 0) {
  const where = `Từ khóa Khí vận thứ ${idx + 1}`;
  if (!isObj(raw)) throw new PartError(`${where} sai định dạng`);
  const 名称 = cleanLuckWord(raw.名称, `Tên gọi của ${where}`, false, 8);
  const label = `Từ khóa Khí vận "${名称}"`;
  if (BUILTIN_LUCK_NAMES.has(名称)) {
    throw new PartError(`${label} trùng tên với từ khóa bản gốc Đấu La, vui lòng đổi tên khác`);
  }
  const 品阶 = String(raw.品阶 ?? '').trim();
  if (!LUCK_TIERS_CN.includes(品阶)) {
    throw new PartError(`Phẩm cấp "${品阶 || 'rỗng'}" của ${label} không hợp lệ`);
  }
  const isBad = LUCK_BAD_TIERS_CN.has(品阶);
  const isJue = 品阶 === '绝';
  const isCai = 品阶 === '彩';

  const 类别 = String(raw.类别 ?? '').trim();
  if (!LUCK_CATEGORIES_CN.includes(类别)) {
    throw new PartError(`Hạng mục "${类别 || 'rỗng'}" của ${label} không hợp lệ`);
  }
  if (!Array.isArray(raw.适用) || !raw.适用.length) {
    throw new PartError(`${label} phải điền mảng "Phù hợp" không rỗng`);
  }
  const 适用 = [];
  for (const t of raw.适用) {
    const s = String(t ?? '').trim();
    if (!LUCK_TARGETS_CN.includes(s)) throw new PartError(`Đối tượng phù hợp "${s}" của ${label} không hợp lệ`);
    if (!适用.includes(s)) 适用.push(s);
  }
  const 简介 = cleanBoundedLine(raw.简介, 1, 28, `Giới thiệu của ${label}`);
  const 效果 = cleanBoundedLine(raw.效果, 1, 80, `Hiệu quả của ${label}`);

  let 代价 = null;
  if (raw.代价 != null && String(raw.代价).trim() !== '') {
    代价 = cleanBoundedLine(raw.代价, 1, 60, `Cái giá của ${label}`);
  } else if (isBad) {
    throw new PartError(`${label} là từ khóa bất lợi bậc ${品阶}, bắt buộc điền Cái giá`);
  }

  let 晋阶 = null;
  if (raw.晋阶 != null) {
    if (isCai || isBad) throw new PartError(`${label} (bậc ${品阶}) không thể thiết lập Tấn giai`);
    if (!isObj(raw.晋阶)) throw new PartError(`Tấn giai của ${label} phải là đối tượng hoặc null`);
    const 条件 = cleanBoundedLine(raw.晋阶.条件, 1, 40, `Điều kiện tấn giai của ${label}`);
    let 晋阶后名称 = null;
    if (raw.晋阶.晋阶后名称 != null && String(raw.晋阶.晋阶后名称).trim() !== '') {
      晋阶后名称 = cleanLuckWord(String(raw.晋阶.晋阶后名称), `Tên sau tấn giai của ${label}`, false, 8);
    }
    const 晋阶后效果 = cleanBoundedLine(raw.晋阶.晋阶后效果, 1, 80, `Hiệu quả sau tấn giai của ${label}`);
    晋阶 = { 条件, 晋阶后名称, 晋阶后效果 };
  }

  let 化解 = null;
  if (isBad) {
    if (!isObj(raw.化解)) throw new PartError(`${label} là từ khóa bậc ${品阶}, bắt buộc điền điều kiện Hóa giải`);
    化解 = { 条件: cleanBoundedLine(raw.化解.条件, 1, 40, `Điều kiện hóa giải của ${label}`) };
  } else if (raw.化解 != null) {
    throw new PartError(`${label} là từ khóa chính diện, không thể thiết lập Hóa giải`);
  }

  let 死劫 = null;
  if (isJue) {
    if (!isObj(raw.死劫)) throw new PartError(`${label} là từ khóa bậc Tuyệt, bắt buộc điền đầy đủ Tử kiếp`);
    const 条件 = cleanBoundedLine(raw.死劫.条件, 1, 40, `Điều kiện tử kiếp của ${label}`);
    if (!Array.isArray(raw.死劫.预警) || raw.死劫.预警.length !== 3) {
      throw new PartError(`Cảnh báo tử kiếp của ${label} phải là mảng đúng 3 đoạn`);
    }
    const 预警 = [
      cleanBoundedLine(raw.死劫.预警[0], 1, 40, `Cảnh báo[0] của ${label}`),
      cleanBoundedLine(raw.死劫.预警[1], 1, 40, `Cảnh báo[1] của ${label}`),
      cleanBoundedLine(raw.死劫.预警[2], 1, 40, `Cảnh báo[2] của ${label}`),
    ];
    let 期限规则 = null;
    if (raw.死劫.期限规则 != null) {
      if (!isObj(raw.死劫.期限规则)) throw new PartError(`Quy tắc thời hạn của ${label} phải là đối tượng hoặc null`);
      const 类型 = String(raw.死劫.期限规则.类型 ?? '').trim();
      if (!LUCK_DEADLINE_TYPES_CN.includes(类型)) throw new PartError(`Loại thời hạn của ${label} không hợp lệ`);
      const 值 = Number(raw.死劫.期限规则.值);
      if (!Number.isInteger(值) || 值 < 1 || 值 > 100_000) throw new PartError(`Giá trị thời hạn của ${label} phải là số nguyên dương`);
      期限规则 = { 类型, 值 };
    }
    死劫 = { 条件, 预警, 期限规则 };
  } else if (raw.死劫 != null) {
    throw new PartError(`${label} không phải bậc Tuyệt, không thể thiết lập Tử kiếp`);
  }

  if (raw.互斥 != null && !Array.isArray(raw.互斥)) throw new PartError(`Tương khắc của ${label} phải là mảng chuỗi`);
  const rawMutex = Array.isArray(raw.互斥) ? raw.互斥 : [];
  if (rawMutex.length > 8) throw new PartError(`Tương khắc của ${label} tối đa 8 mục`);
  const 互斥 = [];
  for (const m of rawMutex) {
    const w = cleanLuckWord(String(m ?? ''), `Tên mục tương khắc của ${label}`, false, 8);
    if (w !== 名称 && !互斥.includes(w)) 互斥.push(w);
  }
  const 风味 = raw.风味 == null || String(raw.风味).trim() === '' ? '' : cleanBoundedLine(raw.风味, 0, 40, `Văn phong của ${label}`);
  return { 名称, 品阶, 类别, 适用, 简介, 效果, 代价, 晋阶, 化解, 死劫, 互斥, 风味 };
}

function normalizeLuckItemVN(raw, idx = 0) {
  const where = `Từ khóa Khí vận thứ ${idx + 1}`;
  if (!isObj(raw)) throw new PartError(`${where} sai định dạng`);
  const TênGọi = cleanLuckWord(raw['Tên gọi'], `Tên gọi của ${where}`, true, 40);
  const label = `Từ khóa Khí vận "${TênGọi}"`;
  if (BUILTIN_LUCK_NAMES.has(TênGọi)) {
    throw new PartError(`${label} trùng tên với từ khóa bản gốc Đấu La, vui lòng đổi tên khác`);
  }
  const PhẩmCấp = String(raw['Phẩm cấp'] ?? '').trim();
  if (!LUCK_TIERS.includes(PhẩmCấp)) throw new PartError(`Phẩm cấp "${PhẩmCấp || 'rỗng'}" của ${label} không hợp lệ`);
  const isBad = LUCK_BAD_TIERS.has(PhẩmCấp);
  const isJue = PhẩmCấp === 'Tuyệt';
  const isCai = PhẩmCấp === 'Thải';

  const HạngMục = String(raw['Hạng mục'] ?? '').trim();
  if (!LUCK_CATEGORIES.includes(HạngMục)) throw new PartError(`Hạng mục "${HạngMục || 'rỗng'}" của ${label} không hợp lệ`);
  if (!Array.isArray(raw['Phù hợp']) || !raw['Phù hợp'].length) throw new PartError(`${label} phải điền mảng "Phù hợp" không rỗng`);
  const PhùHợp = [];
  for (const t of raw['Phù hợp']) {
    const s = String(t ?? '').trim();
    if (!LUCK_TARGETS.includes(s)) throw new PartError(`Mục Phù hợp "${s}" của ${label} không hợp lệ`);
    if (!PhùHợp.includes(s)) PhùHợp.push(s);
  }
  const GiớiThiệu = cleanBoundedLine(raw['Giới thiệu'], 1, 140, `Giới thiệu của ${label}`);
  const HiệuQuả = cleanBoundedLine(raw['Hiệu quả'], 1, 420, `Hiệu quả của ${label}`);

  let CáiGiá = null;
  if (raw['Cái giá'] != null && String(raw['Cái giá']).trim() !== '') {
    CáiGiá = cleanBoundedLine(raw['Cái giá'], 1, 300, `Cái giá của ${label}`);
  } else if (isBad) {
    throw new PartError(`${label} thuộc bậc ${PhẩmCấp}, bắt buộc điền Cái giá`);
  }

  let TấnGiai = null;
  if (raw['Tấn giai'] != null) {
    if (isCai || isBad) throw new PartError(`${label} (bậc ${PhẩmCấp}) không thể thiết lập Tấn giai`);
    if (!isObj(raw['Tấn giai'])) throw new PartError(`Tấn giai của ${label} phải là đối tượng hoặc null`);
    const ĐiềuKiện = cleanBoundedLine(raw['Tấn giai']['Điều kiện'], 1, 220, `Điều kiện tấn giai của ${label}`);
    let TênSauTấnGiai = null;
    if (raw['Tấn giai']['Tên sau tấn giai'] != null && String(raw['Tấn giai']['Tên sau tấn giai']).trim() !== '') {
      TênSauTấnGiai = cleanLuckWord(String(raw['Tấn giai']['Tên sau tấn giai']), `Tên sau tấn giai của ${label}`, true, 40);
    }
    const HiệuQuảSauTấnGiai = cleanBoundedLine(raw['Tấn giai']['Hiệu quả sau tấn giai'], 1, 420, `Hiệu quả sau tấn giai của ${label}`);
    TấnGiai = { "Điều kiện": ĐiềuKiện, "Tên sau tấn giai": TênSauTấnGiai, "Hiệu quả sau tấn giai": HiệuQuảSauTấnGiai };
  }

  let HóaGiải = null;
  if (isBad) {
    if (!isObj(raw['Hóa giải'])) throw new PartError(`${label} bậc ${PhẩmCấp} bắt buộc điền điều kiện Hóa giải`);
    HóaGiải = { "Điều kiện": cleanBoundedLine(raw['Hóa giải']['Điều kiện'], 1, 220, `Điều kiện hóa giải của ${label}`) };
  } else if (raw['Hóa giải'] != null) {
    throw new PartError(`${label} là từ khóa chính diện, không thể thiết lập Hóa giải`);
  }

  let TửKiếp = null;
  if (isJue) {
    if (!isObj(raw['Tử kiếp'])) throw new PartError(`${label} bậc Tuyệt bắt buộc có Tử kiếp`);
    const ĐiềuKiện = cleanBoundedLine(raw['Tử kiếp']['Điều kiện'], 1, 220, `Điều kiện tử kiếp của ${label}`);
    if (!Array.isArray(raw['Tử kiếp']['Cảnh báo']) || raw['Tử kiếp']['Cảnh báo'].length !== 3) {
      throw new PartError(`Cảnh báo tử kiếp của ${label} phải gồm đúng 3 đoạn chữ`);
    }
    const CảnhBáo = [
      cleanBoundedLine(raw['Tử kiếp']['Cảnh báo'][0], 1, 220, `Cảnh báo[0] của ${label}`),
      cleanBoundedLine(raw['Tử kiếp']['Cảnh báo'][1], 1, 220, `Cảnh báo[1] của ${label}`),
      cleanBoundedLine(raw['Tử kiếp']['Cảnh báo'][2], 1, 220, `Cảnh báo[2] của ${label}`),
    ];
    let QuyTắcThờiHạn = null;
    if (raw['Tử kiếp']['Quy tắc thời hạn'] != null) {
      if (!isObj(raw['Tử kiếp']['Quy tắc thời hạn'])) throw new PartError(`Quy tắc thời hạn của ${label} phải là đối tượng hoặc null`);
      const LoạiHình = String(raw['Tử kiếp']['Quy tắc thời hạn']['Loại hình'] ?? '').trim();
      if (!LUCK_DEADLINE_TYPES.includes(LoạiHình)) throw new PartError(`Loại thời hạn của ${label} không hợp lệ`);
      const GiáTrị = Number(raw['Tử kiếp']['Quy tắc thời hạn']['Giá trị']);
      if (!Number.isInteger(GiáTrị) || GiáTrị < 1 || GiáTrị > 100_000) throw new PartError(`Giá trị thời hạn của ${label} phải là số nguyên dương`);
      QuyTắcThờiHạn = { "Loại hình": LoạiHình, "Giá trị": GiáTrị };
    }
    TửKiếp = { "Điều kiện": ĐiềuKiện, "Cảnh báo": CảnhBáo, "Quy tắc thời hạn": QuyTắcThờiHạn };
  } else if (raw['Tử kiếp'] != null) {
    throw new PartError(`${label} không phải bậc Tuyệt nên Tử kiếp phải là null`);
  }

  if (raw['Tương khắc'] != null && !Array.isArray(raw['Tương khắc'])) throw new PartError(`Tương khắc của ${label} phải là mảng chuỗi`);
  const rawMutex = Array.isArray(raw['Tương khắc']) ? raw['Tương khắc'] : [];
  if (rawMutex.length > 8) throw new PartError(`Tương khắc của ${label} tối đa 8 mục`);
  const TươngKhắc = [];
  for (const m of rawMutex) {
    const w = cleanLuckWord(String(m ?? ''), `Tên mục tương khắc của ${label}`, true, 40);
    if (w !== TênGọi && !TươngKhắc.includes(w)) TươngKhắc.push(w);
  }
  const VănPhong = raw['Văn phong'] == null || String(raw['Văn phong']).trim() === '' ? '' : cleanBoundedLine(raw['Văn phong'], 0, 180, `Văn phong của ${label}`);
  return {
    "Tên gọi": TênGọi, "Phẩm cấp": PhẩmCấp, "Hạng mục": HạngMục, "Phù hợp": PhùHợp,
    "Giới thiệu": GiớiThiệu, "Hiệu quả": HiệuQuả, "Cái giá": CáiGiá,
    "Tấn giai": TấnGiai, "Hóa giải": HóaGiải, "Tử kiếp": TửKiếp, "Tương khắc": TươngKhắc, "Văn phong": VănPhong,
  };
}

function normalizeLuckItem(raw, idx = 0) {
  if (isObj(raw) && raw.名称 !== undefined && raw['Tên gọi'] === undefined) return normalizeLuckItemCN(raw, idx);
  return normalizeLuckItemVN(raw, idx);
}

function normalizeLuck(raw) {
  if (!isObj(raw)) throw new PartError('Gói từ khóa Khí vận sai định dạng');
  const isCN = (typeof raw.包名 === 'string' || typeof raw.名 === 'string' || Array.isArray(raw.词条))
    && typeof raw['Tên gói'] !== 'string' && !Array.isArray(raw['Từ khóa']);
  if (isCN) {
    const 包名 = cleanBoundedLine(raw.包名 ?? raw.名, 1, 24, 'Tên gói của gói Khí vận');
    if (!Array.isArray(raw.词条) || !raw.词条.length) throw new PartError(`Gói Khí vận "${包名}" phải có ít nhất 1 từ khóa`);
    if (raw.词条.length > LIMITS.luckItems) throw new PartError(`Gói Khí vận "${包名}" chứa tối đa ${LIMITS.luckItems} từ khóa (hiện ${raw.词条.length})`);
    const seen = new Set();
    const 词条 = raw.词条.map((item, i) => {
      const norm = normalizeLuckItemCN(item, i);
      if (seen.has(norm.名称)) throw new PartError(`Từ khóa "${norm.名称}" bị lặp hai lần trong gói "${包名}"`);
      seen.add(norm.名称);
      return norm;
    });
    return { 包名, 词条 };
  }
  const TênGọiGói = cleanBoundedLine(raw['Tên gói'] ?? raw['Tên'], 1, 48, 'Tên gói của gói Khí vận');
  const rawItems = raw['Từ khóa'];
  if (!Array.isArray(rawItems) || !rawItems.length) throw new PartError(`Gói Khí vận "${TênGọiGói}" phải có ít nhất 1 từ khóa`);
  if (rawItems.length > LIMITS.luckItems) throw new PartError(`Gói Khí vận "${TênGọiGói}" chứa tối đa ${LIMITS.luckItems} từ khóa (hiện ${rawItems.length})`);
  const seen = new Set();
  const TừKhóa = rawItems.map((item, i) => {
    const norm = normalizeLuckItemVN(item, i);
    if (seen.has(norm['Tên gọi'])) throw new PartError(`Từ khóa "${norm['Tên gọi']}" bị lặp hai lần trong gói "${TênGọiGói}"`);
    seen.add(norm['Tên gọi']);
    return norm;
  });
  return { "Tên gói": TênGọiGói, "Từ khóa": TừKhóa };
}

function normalizeSoulItem(raw, idx = 0) {
  const where = `Võ Hồn thứ ${idx + 1}`;
  if (!isObj(raw)) throw new PartError(`${where} sai định dạng`);
  const TênGọi = cleanBoundedLine(raw['Tên gọi'] ?? raw.名称 ?? raw.name, 1, 36, `Tên gọi của ${where}`);
  if (TênGọi.includes('/')) throw new PartError(`Võ Hồn "${TênGọi}" không được chứa dấu gạch chéo "/"`);
  const label = `Võ Hồn "${TênGọi}"`;

  const fRaw = String(raw['Hình thái'] ?? raw.形态 ?? '').trim();
  const HìnhThái = SOUL_FORMS.includes(fRaw) ? fRaw : SOUL_FORM_CN_TO_VN[fRaw];
  if (!HìnhThái) {
    throw new PartError(`Hình thái "${fRaw || 'trống'}" của ${label} không hợp lệ, chỉ nhận: ${SOUL_FORMS.join(', ')}`);
  }

  const qRaw = String(raw['Phẩm chất'] ?? raw.品质 ?? '').trim();
  const PhẩmChất = SOUL_QUALITIES.includes(qRaw) ? qRaw : SOUL_QUAL_CN_TO_VN[qRaw];
  if (!PhẩmChất) {
    throw new PartError(`Phẩm chất "${qRaw || 'trống'}" của ${label} không hợp lệ, chỉ nhận: ${SOUL_QUALITIES.join(', ')}`);
  }

  const sRaw = String(raw['Hệ phái'] ?? raw.系别 ?? '').trim().replace(/(?:系|hệ)$/iu, '').trim();
  const HệPhái = SOUL_SCHOOLS.includes(sRaw) ? sRaw : SOUL_SCHOOL_CN_TO_VN[sRaw];
  if (!HệPhái) {
    throw new PartError(`Hệ phái "${raw['Hệ phái'] ?? raw.系别 ?? 'trống'}" của ${label} không hợp lệ, chỉ nhận: ${SOUL_SCHOOLS.join(', ')}`);
  }

  const thRaw = String(raw['Đề tài'] ?? raw.题材 ?? '').trim();
  const ĐềTài = !thRaw ? 'Vạn vật thường nhật' : (SOUL_THEME_CN_TO_VN[thRaw] || cleanBoundedLine(thRaw, 1, 48, `Đề tài của ${label}`));

  let rawAttrs = raw['Thuộc tính'] ?? raw.属性;
  if (Array.isArray(rawAttrs)) { /* ok */ }
  else if (typeof rawAttrs === 'string' && rawAttrs.trim()) rawAttrs = rawAttrs.split(/[,，、]/u);
  else if (rawAttrs != null && rawAttrs !== '') throw new PartError(`Thuộc tính của ${label} phải là mảng hoặc chuỗi phân cách bởi dấu phẩy`);
  else rawAttrs = [];
  if (rawAttrs.length > 12) throw new PartError(`Thuộc tính của ${label} tối đa 12 mục`);
  const ThuộcTính = [];
  const seenAttr = new Set();
  for (const a of rawAttrs) {
    let aName = '';
    let ext = false;
    if (typeof a === 'string') {
      const t = a.trim();
      if (!t) continue;
      ext = t.endsWith('*');
      const base = cleanBoundedLine(ext ? t.slice(0, -1) : t, 1, 24, `Tên thuộc tính của ${label}`);
      aName = SOUL_ATTR_CN_TO_VN[base] || base;
    } else if (isObj(a)) {
      let t = String(a['Tên gọi'] ?? a.名称 ?? a.name ?? '').trim();
      ext = Boolean(a['Cực trí'] ?? a.极致 ?? a.extreme);
      if (t.endsWith('*')) {
        ext = true;
        t = t.slice(0, -1).trim();
      }
      const base = cleanBoundedLine(t, 1, 24, `Tên thuộc tính của ${label}`);
      aName = SOUL_ATTR_CN_TO_VN[base] || base;
    } else {
      throw new PartError(`Mục thuộc tính của ${label} sai định dạng`);
    }
    if (!seenAttr.has(aName)) {
      seenAttr.add(aName);
      ThuộcTính.push({ "Tên gọi": aName, "Cực trí": ext });
    }
  }

  let rawTags = raw['Nhãn'] ?? raw.标签;
  if (Array.isArray(rawTags)) { /* ok */ }
  else if (typeof rawTags === 'string' && rawTags.trim()) rawTags = rawTags.split(/[,，、]/u);
  else if (rawTags != null && rawTags !== '') throw new PartError(`Nhãn của ${label} phải là mảng chuỗi`);
  else rawTags = [];
  if (rawTags.length > 12) throw new PartError(`Nhãn của ${label} tối đa 12 mục`);
  const Nhãn = [];
  for (const tg of rawTags) {
    const s = String(tg ?? '').trim();
    if (!s) continue;
    const cleanTg = SOUL_TAG_CN_TO_VN[s] || cleanBoundedLine(s, 1, 24, `Nhãn của ${label}`);
    if (!Nhãn.includes(cleanTg)) Nhãn.push(cleanTg);
  }

  const rawIntro = text(raw['Giới thiệu'] ?? raw.简介 ?? raw.intro ?? '', LIMITS.soulIntro, `Giới thiệu của ${label}`)
    .replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f\u200b-\u200f\u202a-\u202e\u2066-\u2069]/g, '')
    .trim();
  if (!rawIntro) throw new PartError(`Giới thiệu của ${label} không được để trống`);

  return {
    "Tên gọi": TênGọi,
    "Hình thái": HìnhThái,
    "Phẩm chất": PhẩmChất,
    "Hệ phái": HệPhái,
    "Đề tài": ĐềTài,
    "Thuộc tính": ThuộcTính,
    "Nhãn": Nhãn,
    "Giới thiệu": rawIntro,
  };
}

function normalizeSoul(raw) {
  if (!isObj(raw)) throw new PartError('Gói Võ Hồn sai định dạng');
  const TênGói = cleanBoundedLine(raw['Tên gói'] ?? raw.包名 ?? raw.名 ?? raw.name, 1, 48, 'Tên gói của Gói Võ Hồn');
  const list = Array.isArray(raw['Võ hồn']) ? raw['Võ hồn']
    : Array.isArray(raw.武魂) ? raw.武魂
    : Array.isArray(raw.entries) ? raw.entries
    : Array.isArray(raw.items) ? raw.items
    : null;
  if (!list || !list.length) throw new PartError(`Gói Võ Hồn "${TênGói}" phải có ít nhất 1 Võ Hồn`);
  if (list.length > LIMITS.soulItems) throw new PartError(`Gói Võ Hồn "${TênGói}" tối đa ${LIMITS.soulItems} Võ Hồn (hiện ${list.length})`);
  const seen = new Set();
  const VõHồn = list.map((item, i) => {
    const norm = normalizeSoulItem(item, i);
    if (seen.has(norm['Tên gọi'])) throw new PartError(`Võ Hồn "${norm['Tên gọi']}" bị lặp hai lần trong gói "${TênGói}"`);
    seen.add(norm['Tên gọi']);
    return norm;
  });
  return { "Tên gói": TênGói, "Võ hồn": VõHồn };
}

function normalizePart(kind, data, fallbackKey = '') {
  switch (kind) {
    case 'entry':
      return normalizeEntry(data);
    case 'regex':
      return normalizeRegex(data);
    case 'script':
      return normalizeScript(data);
    case 'avatar':
      return normalizeAvatar(data, fallbackKey);
    case 'save':
      return normalizeSave(data);
    case 'luck':
      return normalizeLuck(data);
    case 'soul':
      return normalizeSoul(data);
    default:
      throw new PartError(`Loại thành phần không nhận diện được: ${kind}`);
  }
}

function partName(kind, data, key) {
  if (kind === 'entry') return data.name;
  if (kind === 'regex') return data.script_name;
  if (kind === 'script') return data.name;
  if (kind === 'avatar') {
    const { rawName, rawVar } = getAvatarFields(data, key);
    return rawVar ? `${rawName}·${rawVar}` : rawName;
  }
  if (kind === 'save') return data['Tên'] ?? data.名;
  if (kind === 'luck') return data['Tên gói'] ?? data.包名;
  if (kind === 'soul') return data['Tên gói'] ?? data.包名;
  return greetingLabel(key);
}

function greetingLabel(key) {
  const i = Number(String(key ?? '').replace(/^g/, ''));
  return i === 0 ? 'Lời mở đầu chính' : Number.isFinite(i) && i > 0 ? `Lời mở đầu thay thế ${i}` : 'Lời mở đầu mới';
}

function contentOf(kind, data) {
  if (kind === 'entry') {
    const { enabled, addMemo, ...rest } = data;
    return rest;
  }
  if (kind === 'regex') {
    const { id, enabled, ...rest } = data;
    return rest;
  }
  if (kind === 'script') {
    const { id, enabled, data: _data, export_with, info, ...rest } = data;
    return rest;
  }
  return data;
}

function stableStringify(value) {
  if (value === null || typeof value !== 'object') return JSON.stringify(value) ?? 'null';
  if (Array.isArray(value)) return `[${value.map(stableStringify).join(',')}]`;
  const keys = Object.keys(value).filter(k => value[k] !== undefined).sort();
  return `{${keys.map(k => `${JSON.stringify(k)}:${stableStringify(value[k])}`).join(',')}}`;
}

function hashInput(kind, data) {
  return `${kind}:${stableStringify(contentOf(kind, data))}`;
}
return { LOGIC, POSITION, ROLE, KINDS, OPS, KIND_OPS, LIMITS, PartError, oneLine, getAvatarFields, translateAvatarMeta, translateAvatarMetaAsync, ENTRY_EXTRA_DEFAULTS, advancedSettingsUsed, normalizeEntry, normalizeRegex, normalizeScript, normalizeGreeting, normalizeAvatar, normalizeSave, normalizeLuckItem, normalizeLuck, normalizeSoulItem, normalizeSoul, normalizePart, partName, greetingLabel, contentOf, stableStringify, hashInput };
})();

// shared/codeflags.js
const m_shared_codeflags = (() => {
const REMOTE_PATTERNS = [
  /\bimport\s*(?:[\w*{}\s,$]+?\s*from\s*)?['"`](https?:\/\/[^'"`\s]+)['"`]/g,
  /\bimport\s*\(\s*['"`](https?:\/\/[^'"`\s]+)['"`]\s*\)/g,
  /<script\b[^>]*?\bsrc\s*=\s*['"]?(https?:\/\/[^'"\s>]+)/gi,
  /\$\.getScript\s*\(\s*['"`](https?:\/\/[^'"`\s]+)/g,
  /\bimportScripts\s*\(\s*['"`](https?:\/\/[^'"`\s]+)/g,
  /<link\b[^>]*?\bhref\s*=\s*['"]?(https?:\/\/[^'"\s>]+\.m?js\b[^'"\s>]*)/gi,
];

const DYNAMIC_EXEC = /\beval\b|\bFunction\s*\(|\bimport\s*\(\s*[^'"`\s)]/;
const ANY_URL = /['"`](https?:\/\/[^'"`\s]+)['"`]/g;

const CODE_PATTERNS = [
  /<script\b/i,
  /<%[\s\S]*?%>/,
  /<[a-z][^>]*\son[a-z]+\s*=/i,
  /\bjavascript\s*:/i,
];

const BIDI = /[‪-‮⁦-⁩]/;

function textsOf(kind, data) {
  if (kind === 'script') return [data.content];
  if (kind === 'regex') return [data.replace_string];
  if (kind === 'entry') return [data.content];
  if (kind === 'greeting') return [data];
  return [];
}

const BUILTIN_RUNTIME_URLS = new Set([
  'https://testingcf.jsdelivr.net/gh/StageDog/tavern_resource/dist/util/mvu_zod.js',
  'https://fastly.jsdelivr.net/gh/StageDog/tavern_resource/dist/util/mvu_zod.js',
  'https://cdn.jsdelivr.net/gh/StageDog/tavern_resource/dist/util/mvu_zod.js',
]);

function remoteUrls(text) {
  const urls = new Set();
  for (const re of REMOTE_PATTERNS) {
    re.lastIndex = 0;
    for (const m of text.matchAll(re)) if (!BUILTIN_RUNTIME_URLS.has(m[1])) urls.add(m[1]);
  }
  if (DYNAMIC_EXEC.test(text)) {
    for (const m of text.matchAll(ANY_URL)) if (!BUILTIN_RUNTIME_URLS.has(m[1])) urls.add(m[1]);
  }
  return [...urls].slice(0, 30);
}

function analyzeCode(kind, data) {
  const texts = textsOf(kind, data).filter(t => typeof t === 'string' && t);
  const urls = texts.flatMap(remoteUrls);
  const isCode = kind === 'script' || urls.length > 0 || texts.some(t => CODE_PATTERNS.some(re => re.test(t)));
  return {
    flag: urls.length ? 'remote' : isCode ? 'code' : 'none',
    urls: [...new Set(urls)],
    hiddenChars: texts.some(t => BIDI.test(t)),
  };
}
return { remoteUrls, analyzeCode };
})();

// shared/extensions.js
const m_shared_extensions = (() => {
const {
  BUILTIN_CORES, BUILTIN_CORES_CN, BUILTIN_GFS, BUILTIN_GFS_CN, BUILTIN_GF_KEYS, BUILTIN_LUCK_NAMES,
  EXT_ID_RE, RESERVED_CORE_NAMES, RESERVED_GF_NAMES, isManagedExtEntry, parseCoreEntryName, parseGfEntryName,
} = m_shared_douluo;
const { PartError, normalizeLuck, normalizeSoul } = m_shared_parts;
const EXT_SECTIONS = ['core', 'luck', 'soul', 'gf'];
const ALL_SECTIONS = ['core', 'luck', 'soul', 'gf', 'worldbook', 'regex', 'script', 'avatar', 'save'];
const EXT_SECTION_LABEL = { core: 'Cốt lõi tự sự', luck: 'Khí vận', soul: 'Võ Hồn', gf: 'Bàn tay vàng' };
const KIND_BASE_SECTION = { entry: 'worldbook', regex: 'regex', script: 'script', avatar: 'avatar', save: 'save', luck: 'luck', soul: 'soul' };

const CORE_SCRIPT_RE = /^(?:Đấu La Cốt Lõi\s*·\s*|斗罗核心·)(.+)$/u;
const GF_SCRIPT_RE = /^(?:Đấu La Bàn Tay Vàng\s*·\s*|斗罗金手指·)(.+)$/u;

const REGISTER_CORE_RE = /\bregisterDLExt\s*\(\s*['"`]core['"`]|\bDLExt\s*\.\s*registerCore\s*\(|\bDLExt\s*\.\s*register\s*\(\s*['"`]core['"`]/;
const REGISTER_GF_RE = /\bregisterDLExt\s*\(\s*['"`]gf['"`]|\bDLExt\s*\.\s*registerGf\s*\(|\bDLExt\s*\.\s*register\s*\(\s*['"`]gf['"`]/;
const MVU_IMPORT_RE = /\bregisterMvuSchema\b/;

function getPartName(p) {
  if (!p || typeof p !== 'object') return '';
  if (p.op === 'disable') return String(p.target?.name ?? p.target_name ?? p.name ?? '');
  if (p.data && typeof p.data === 'object') {
    if (p.kind === 'entry') return String(p.data.name ?? p.name ?? '');
    if (p.kind === 'script') return String(p.data.name ?? p.name ?? '');
    if (p.kind === 'regex') return String(p.data.script_name ?? p.name ?? '');
    if (p.kind === 'luck') return String(p.data['Tên gói'] ?? p.data.包名 ?? p.name ?? '');
    if (p.kind === 'save') return String(p.data['Tên'] ?? p.data.名 ?? p.name ?? '');
  }
  return String(p.name ?? '');
}

function skipStringOrComment(s, i) {
  const ch = s[i];
  const next = s[i + 1];
  if (ch === '/' && next === '/') {
    let k = i + 2;
    while (k < s.length && s[k] !== '\n') k++;
    return k;
  }
  if (ch === '/' && next === '*') {
    const end = s.indexOf('*/', i + 2);
    return end < 0 ? s.length : end + 2;
  }
  if (ch === "'" || ch === '"') {
    let k = i + 1;
    while (k < s.length) {
      if (s[k] === '\\') k += 2;
      else if (s[k] === ch) return k + 1;
      else k++;
    }
    return s.length;
  }
  if (ch === '`') {
    let k = i + 1;
    while (k < s.length) {
      if (s[k] === '\\') k += 2;
      else if (s[k] === '`') return k + 1;
      else if (s[k] === '$' && s[k + 1] === '{') {
        const close = findClosingBrace(s, k + 1);
        k = close < 0 ? s.length : close + 1;
      } else k++;
    }
    return s.length;
  }
  return i;
}

function skipWsAndComments(s, start, limit = s.length) {
  let i = start;
  while (i < limit) {
    if (/\s/.test(s[i])) {
      i++;
      continue;
    }
    if (s[i] === '/' && (s[i + 1] === '/' || s[i + 1] === '*')) {
      i = skipStringOrComment(s, i);
      continue;
    }
    break;
  }
  return i;
}

function findClosingBrace(s, openIdx) {
  if (s[openIdx] !== '{') return -1;
  let depth = 1;
  let i = openIdx + 1;
  while (i < s.length) {
    const jumped = skipStringOrComment(s, i);
    if (jumped !== i) {
      i = jumped;
      continue;
    }
    const ch = s[i];
    if (ch === '{') depth++;
    else if (ch === '}') {
      depth--;
      if (depth === 0) return i;
    }
    i++;
  }
  return -1;
}

function unwrapObjectStart(s, idx) {
  let i = skipWsAndComments(s, idx);
  const freeze = /^Object\s*\.\s*freeze\s*\(/.exec(s.slice(i));
  if (freeze) i = skipWsAndComments(s, i + freeze[0].length);
  while (s[i] === '(') i = skipWsAndComments(s, i + 1);
  return s[i] === '{' ? i : -1;
}

function resolveConstString(s, ident) {
  const escIdent = ident.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const re = new RegExp(`\\b(?:const|let|var)\\s+${escIdent}\\s*=\\s*(['"\`])([^'"\`\\r\\n$]+)\\1`, 'u');
  const m = re.exec(s);
  return m ? m[2].trim() : null;
}

function locateDefObject(s, type) {
  const patterns =
    type === 'core'
      ? [/\bregisterDLExt\s*\(\s*['"`]core['"`]\s*,/g, /\bDLExt\s*\.\s*registerCore\s*\(/g, /\bDLExt\s*\.\s*register\s*\(\s*['"`]core['"`]\s*,/g]
      : [/\bregisterDLExt\s*\(\s*['"`]gf['"`]\s*,/g, /\bDLExt\s*\.\s*registerGf\s*\(/g, /\bDLExt\s*\.\s*register\s*\(\s*['"`]gf['"`]\s*,/g];

  for (const re of patterns) {
    re.lastIndex = 0;
    let m;
    while ((m = re.exec(s)) !== null) {
      const argIdx = skipWsAndComments(s, m.index + m[0].length);
      const inlineOpen = unwrapObjectStart(s, argIdx);
      if (inlineOpen >= 0) {
        const close = findClosingBrace(s, inlineOpen);
        if (close > inlineOpen) return [inlineOpen, close];
      }
      const idMatch = /^([\p{ID_Start}$_][\p{ID_Continue}$_]*)/u.exec(s.slice(argIdx));
      if (idMatch) {
        const varName = idMatch[1];
        const escVar = varName.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        const declRe = new RegExp(`\\b(?:const|let|var)\\s+${escVar}\\s*=`, 'gu');
        let dm;
        let best = null;
        while ((dm = declRe.exec(s)) !== null) {
          const rhsIdx = dm.index + dm[0].length;
          const objOpen = unwrapObjectStart(s, rhsIdx);
          if (objOpen >= 0) {
            const close = findClosingBrace(s, objOpen);
            if (close > objOpen) best = [objOpen, close];
          }
        }
        if (best) return best;
      }
    }
  }
  return null;
}

function readSimpleStringAt(s, idx) {
  const q = s[idx];
  if (q !== "'" && q !== '"' && q !== '`') return null;
  const end = skipStringOrComment(s, idx);
  const raw = s.slice(idx + 1, end - 1);
  if (q === '`' && raw.includes('${')) return null;
  return raw;
}

function extractDefInfo(code, type) {
  const s = String(code ?? '');
  const range = locateDefObject(s, type);
  if (!range) return null;
  const [openIdx, closeIdx] = range;
  const keys = new Set();
  const values = new Map();
  let brace = 0, paren = 0, bracket = 0, atMember = true;
  let i = openIdx + 1;

  const readPropToken = pos => {
    if (s[pos] === "'" || s[pos] === '"') {
      const end = skipStringOrComment(s, pos);
      return { name: s.slice(pos + 1, end - 1), end };
    }
    const m = /^([\p{ID_Start}$_][\p{ID_Continue}$_]*)/u.exec(s.slice(pos));
    return m ? { name: m[1], end: pos + m[0].length } : null;
  };

  while (i < closeIdx) {
    i = skipWsAndComments(s, i, closeIdx);
    if (i >= closeIdx) break;
    if (brace === 0 && paren === 0 && bracket === 0 && atMember) {
      if (s.startsWith('...', i)) {
        atMember = false;
        i += 3;
        continue;
      }
      let tok = readPropToken(i);
      if (tok) {
        let afterKey = skipWsAndComments(s, tok.end, closeIdx);
        if ((tok.name === 'async' || tok.name === 'get' || tok.name === 'set') && s[afterKey] !== ':' && s[afterKey] !== '(' && s[afterKey] !== ',') {
          if (s[afterKey] === '*') afterKey = skipWsAndComments(s, afterKey + 1, closeIdx);
          const nextTok = readPropToken(afterKey);
          if (nextTok) {
            tok = nextTok;
            afterKey = skipWsAndComments(s, tok.end, closeIdx);
          }
        }
        keys.add(tok.name);
        if (s[afterKey] === ':') {
          const valIdx = skipWsAndComments(s, afterKey + 1, closeIdx);
          const lit = readSimpleStringAt(s, valIdx);
          if (lit !== null) values.set(tok.name, lit.trim());
          else {
            const ref = /^([\p{ID_Start}$_][\p{ID_Continue}$_]*)/u.exec(s.slice(valIdx));
            if (ref) {
              const resolved = resolveConstString(s, ref[1]);
              if (resolved !== null) values.set(tok.name, resolved);
            }
          }
          atMember = false;
          i = valIdx;
          continue;
        }
        if (s[afterKey] === '(') {
          atMember = false;
          i = afterKey;
          continue;
        }
        if (s[afterKey] === ',') {
          if (!values.has(tok.name)) {
            const resolved = resolveConstString(s, tok.name);
            if (resolved !== null) values.set(tok.name, resolved);
          }
          atMember = true;
          i = afterKey + 1;
          continue;
        }
        atMember = false;
        i = afterKey;
        continue;
      }
      atMember = false;
    }

    const jumped = skipStringOrComment(s, i);
    if (jumped !== i) {
      i = jumped;
      continue;
    }
    const ch = s[i];
    if (ch === '{') brace++;
    else if (ch === '}') brace = Math.max(0, brace - 1);
    else if (ch === '(') paren++;
    else if (ch === ')') paren = Math.max(0, paren - 1);
    else if (ch === '[') bracket++;
    else if (ch === ']') bracket = Math.max(0, bracket - 1);
    else if (ch === ',' && brace === 0 && paren === 0 && bracket === 0) atMember = true;
    i++;
  }
  return { keys, values };
}

function extractRegisteredId(code, type) {
  const info = extractDefInfo(code, type);
  return info?.values.get('id') ?? null;
}

function hasFieldToken(code, key) {
  const escaped = key.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return new RegExp(`(?:^|[^\\w$])${escaped}\\s*(?::|\\()`, 'u').test(code);
}

function checkEntrySlot(entryPart, label, wantPos) {
  if (!entryPart) return { ok: false, label, detail: 'Thiếu: vui lòng bổ sung mục Sổ Thế Giới này' };
  const d = entryPart.data;
  if (!d && entryPart.brief) {
    const b = entryPart.brief;
    const probs = [];
    if (b.type !== 'constant') probs.push('Kiểu kích hoạt phải đặt là Thường trực (đèn xanh)');
    if (b.enabled !== false) probs.push('Công tắc ban đầu phải đặt là Tắt');
    if (!b.chars) probs.push('Nội dung mục trống');
    return probs.length ? { ok: false, label, detail: probs.join('; ') } : { ok: true, label, detail: 'Đã sẵn sàng' };
  }
  if (!d || typeof d !== 'object') return { ok: true, label, detail: 'Đã sẵn sàng' };
  const probs = [];
  if (!String(d.content ?? '').trim()) probs.push('Nội dung không được để trống');
  if (d.strategy?.type !== 'constant') probs.push('Kiểu kích hoạt phải đặt là "Thường trực (constant)"');
  if (d.enabled !== false) probs.push('Công tắc ban đầu phải đặt là "Tắt (enabled: false)" để Khai cuộc và Cửa sổ cốt truyện tự động bật/tắt');
  if (wantPos.type && d.position?.type !== wantPos.type) {
    const posText = wantPos.type === 'at_depth' ? 'Chèn theo độ sâu (@depth 0)' : 'Trước định nghĩa nhân vật';
    probs.push(`Vị trí chèn phải đặt là "${posText}"`);
  }
  if (wantPos.type === 'at_depth') {
    if (Number(d.position?.depth) !== wantPos.depth) probs.push(`Độ sâu phải đặt là ${wantPos.depth}`);
    if (d.position?.role && d.position.role !== wantPos.role) probs.push(`Vai trò phải đặt là ${wantPos.role}`);
  }
  if (wantPos.order != null && Number(d.position?.order) !== wantPos.order) {
    probs.push(`Thứ tự (order) phải đặt là ${wantPos.order}`);
  }
  return probs.length ? { ok: false, label, detail: probs.join('; ') } : { ok: true, label, detail: 'Đã sẵn sàng' };
}

function inspectCoreGroup(id, group) {
  const checks = [];
  const isBuiltinMod = (BUILTIN_CORES.includes(id) || BUILTIN_CORES_CN.includes(id)) && group.allReplace;
  if (isBuiltinMod) {
    return {
      type: 'core',
      label: 'Cốt lõi tự sự',
      id,
      builtinMod: true,
      ok: true,
      checks: [{ key: 'builtin-mod', label: `Sửa đổi Cốt lõi tự sự tích hợp "${id}"`, ok: true, detail: `Đã sửa tổng cộng ${group.indices.size} mục` }],
      partIndices: [...group.indices].sort((a, b) => a - b),
      partIds: [...group.partIds],
    };
  }
  const idOk = EXT_ID_RE.test(id) && !RESERVED_CORE_NAMES.has(id);
  checks.push({
    key: 'id',
    label: `Tên định danh cốt lõi "${id}" hợp lệ`,
    ok: idOk,
    detail: !EXT_ID_RE.test(id)
      ? 'Tên cốt lõi dài 1~28 ký tự, không chứa dấu chấm lửng giữa hay dấu "/"'
      : RESERVED_CORE_NAMES.has(id)
        ? `"${id}" trùng tên cốt lõi bản gốc (nếu sửa bản gốc, hãy chọn "Thay thế")`
        : 'Đạt chuẩn đặt tên, không trùng 7 cốt lõi gốc',
  });
  const setCheck = checkEntrySlot(group.entries.get('set'), `Mục "Cốt lõi tự sự · ${id} · Thiết lập"`, { type: 'at_depth', depth: 0, role: 'system', order: 10 });
  checks.push({ key: 'entry:set', ...setCheck });

  const revEntry = group.entries.get('review');
  const revCheck = checkEntrySlot(revEntry, `Mục "Cốt lõi tự sự · ${id} · Thẩm tra"`, { type: 'at_depth', depth: 0, role: 'system', order: 11 });
  if (revCheck.ok && revEntry?.data?.content && !revEntry.data.content.includes('<Thẩm tra cốt lõi>') && !revEntry.data.content.includes('<核心审查>')) {
    revCheck.ok = false;
    revCheck.detail = 'Nội dung mục Thẩm tra phải chứa thẻ quy tắc <Thẩm tra cốt lõi>';
  }
  checks.push({ key: 'entry:review', ...revCheck });

  const mvuCheck = checkEntrySlot(group.mvuEntries.get('mvu'), `Mục "[mvu_update]Cốt lõi tự sự · ${id} · Quy tắc cập nhật biến số"`, { type: 'before_character_definition', order: 9996 });
  checks.push({ key: 'entry:mvu', ...mvuCheck });

  for (const extra of group.extraEntries) {
    checks.push({ key: `entry:extra:${extra.name}`, label: `Mục bổ sung "${extra.name}"`, ok: extra.ok, detail: extra.detail });
  }

  const sc = group.script;
  if (!sc) {
    checks.push({
      key: 'script',
      label: `Kịch bản nhân vật "Đấu La Cốt Lõi · ${id}"`,
      ok: false,
      detail: `Thiếu kịch bản "Đấu La Cốt Lõi · ${id}" gọi registerDLExt('core', ...)`,
    });
  } else if (!sc.data) {
    const enabledOk = sc.brief ? sc.brief.enabled !== false : true;
    checks.push({
      key: 'script',
      label: `Kịch bản nhân vật "Đấu La Cốt Lõi · ${id}"`,
      ok: enabledOk,
      detail: enabledOk ? 'Đã sẵn sàng' : 'Kịch bản cốt lõi phải được bật (enabled: true)',
    });
  } else {
    const code = String(sc.data.content ?? '');
    const probs = [];
    if (sc.data.enabled === false) probs.push('Kịch bản cốt lõi phải được bật (enabled: true)');
    if (!REGISTER_CORE_RE.test(code)) probs.push("Chưa thấy lệnh đăng ký registerDLExt('core', ...)");
    if (!MVU_IMPORT_RE.test(code)) probs.push('Kịch bản phải truyền registerMvuSchema cho registerDLExt');
    const defInfo = extractDefInfo(code, 'core');
    const regId = defInfo?.values.get('id') ?? null;
    if (regId && regId !== id) probs.push(`id đăng ký "${regId}" không khớp tên "${id}"`);
    const reqPairs = [
      ['Tên đầy đủ', '全名'],
      ['Lời dẫn', '引'],
      ['Mô tả', '述'],
      ['Thẻ', '签'],
      ['Màu', '色'],
      ['schema', 'schema'],
      ['page', 'page'],
    ];
    const missFields = reqPairs
      .filter(([vn, cn]) => (defInfo ? !defInfo.keys.has(vn) && !defInfo.keys.has(cn) : !hasFieldToken(code, vn) && !hasFieldToken(code, cn)))
      .map(([vn]) => vn);
    if (missFields.length) probs.push(`registerDLExt('core', def) thiếu trường bắt buộc: ${missFields.join(', ')}`);
    checks.push({
      key: 'script',
      label: `Kịch bản nhân vật "Đấu La Cốt Lõi · ${id}"`,
      ok: !probs.length,
      detail: probs.length ? probs.join('; ') : 'Đã chứa registerDLExt("core", ...) và đủ trường bắt buộc',
    });
  }
  return {
    type: 'core',
    label: 'Cốt lõi tự sự',
    id,
    ok: checks.every(c => c.ok),
    checks,
    partIndices: [...group.indices].sort((a, b) => a - b),
    partIds: [...group.partIds],
  };
}

function inspectGfGroup(id, group) {
  const checks = [];
  const isBuiltinMod = (BUILTIN_GFS.includes(id) || BUILTIN_GFS_CN.includes(id)) && group.allReplace;
  if (isBuiltinMod) {
    return {
      type: 'gf',
      label: 'Bàn tay vàng',
      id,
      builtinMod: true,
      ok: true,
      checks: [{ key: 'builtin-mod', label: `Sửa đổi Bàn tay vàng tích hợp "${id}"`, ok: true, detail: `Đã sửa tổng cộng ${group.indices.size} mục` }],
      partIndices: [...group.indices].sort((a, b) => a - b),
      partIds: [...group.partIds],
    };
  }
  const idOk = EXT_ID_RE.test(id) && !RESERVED_GF_NAMES.has(id);
  checks.push({
    key: 'id',
    label: `Tên định danh Bàn tay vàng "${id}" hợp lệ`,
    ok: idOk,
    detail: !EXT_ID_RE.test(id)
      ? 'Tên Bàn tay vàng dài 1~28 ký tự, không chứa dấu "/"'
      : RESERVED_GF_NAMES.has(id)
        ? `"${id}" trùng tên bản gốc (nếu sửa bản gốc, hãy chọn "Thay thế")`
        : 'Đạt chuẩn đặt tên, không trùng 6 Bàn tay vàng gốc',
  });
  const setCheck = checkEntrySlot(group.entries.get('set'), `Mục "Bàn tay vàng · ${id} · Thiết lập"`, { type: 'at_depth', depth: 0, role: 'system', order: 12 });
  checks.push({ key: 'entry:set', ...setCheck });

  const mvuCheck = checkEntrySlot(group.mvuEntries.get('mvu'), `Mục "[mvu_update]Bàn tay vàng · ${id} · Quy tắc cập nhật biến số"`, { type: 'before_character_definition', order: 9997 });
  checks.push({ key: 'entry:mvu', ...mvuCheck });

  for (const extra of group.extraEntries) {
    checks.push({ key: `entry:extra:${extra.name}`, label: `Mục bổ sung "${extra.name}"`, ok: extra.ok, detail: extra.detail });
  }

  const sc = group.script;
  if (!sc) {
    checks.push({
      key: 'script',
      label: `Kịch bản nhân vật "Đấu La Bàn Tay Vàng · ${id}"`,
      ok: false,
      detail: `Thiếu kịch bản "Đấu La Bàn Tay Vàng · ${id}" gọi registerDLExt('gf', ...)`,
    });
  } else if (!sc.data) {
    const enabledOk = sc.brief ? sc.brief.enabled !== false : true;
    checks.push({
      key: 'script',
      label: `Kịch bản nhân vật "Đấu La Bàn Tay Vàng · ${id}"`,
      ok: enabledOk,
      detail: enabledOk ? 'Đã sẵn sàng' : 'Kịch bản Bàn tay vàng phải được bật (enabled: true)',
    });
  } else {
    const code = String(sc.data.content ?? '');
    const probs = [];
    if (sc.data.enabled === false) probs.push('Kịch bản Bàn tay vàng phải được bật (enabled: true)');
    if (!REGISTER_GF_RE.test(code)) probs.push("Chưa thấy lệnh đăng ký registerDLExt('gf', ...)");
    if (!MVU_IMPORT_RE.test(code)) probs.push('Kịch bản phải truyền registerMvuSchema cho registerDLExt');
    const defInfo = extractDefInfo(code, 'gf');
    const regId = defInfo?.values.get('id') ?? null;
    if (regId && regId !== id) probs.push(`id đăng ký "${regId}" không khớp tên "${id}"`);
    const regKey = defInfo?.values.get('key') ?? null;
    if (regKey !== null) {
      if (!/^[a-z0-9-]{2,16}$/.test(regKey)) probs.push(`Khóa ngắn key "${regKey}" phải khớp ^[a-z0-9-]{2,16}$`);
      else if (BUILTIN_GF_KEYS.has(regKey)) probs.push(`Khóa ngắn key "${regKey}" trùng với bản gốc`);
    }
    const reqPairs = [
      ['key', 'key'],
      ['Biển hiệu', '匾'],
      ['Thẻ tab', '页签'],
      ['Tên mặc định', '默认名'],
      ['Cách xưng hô mặc định', '默认称呼'],
      ['Câu dẫn', '语'],
      ['Mô tả', '说明'],
      ['Biết khí vận', '气运知情'],
      ['Màu', '色'],
      ['schema', 'schema'],
      ['page', 'page'],
    ];
    const missFields = reqPairs
      .filter(([vn, cn]) => (defInfo ? !defInfo.keys.has(vn) && !defInfo.keys.has(cn) : !hasFieldToken(code, vn) && !hasFieldToken(code, cn)))
      .map(([vn]) => vn);
    if (missFields.length) probs.push(`registerDLExt('gf', def) thiếu trường bắt buộc: ${missFields.join(', ')}`);
    checks.push({
      key: 'script',
      label: `Kịch bản nhân vật "Đấu La Bàn Tay Vàng · ${id}"`,
      ok: !probs.length,
      detail: probs.length ? probs.join('; ') : 'Đã chứa registerDLExt("gf", ...) và đủ trường bắt buộc',
    });
  }
  return {
    type: 'gf',
    label: 'Bàn tay vàng',
    id,
    ok: checks.every(c => c.ok),
    checks,
    partIndices: [...group.indices].sort((a, b) => a - b),
    partIds: [...group.partIds],
  };
}

function inspectExtensionPack(parts, requestedSections = []) {
  const list = Array.isArray(parts) ? parts : [];
  const req = new Set((Array.isArray(requestedSections) ? requestedSections : []).filter(s => EXT_SECTIONS.includes(s)));
  const coreGroups = new Map();
  const gfGroups = new Map();
  const luckIndices = [];
  const soulIndices = [];
  let forceMergeWb = false;

  const ensureGroup = (map, id) => {
    if (!map.has(id)) {
      map.set(id, { entries: new Map(), mvuEntries: new Map(), extraEntries: [], script: null, indices: new Set(), partIds: new Set(), allReplace: true });
    }
    return map.get(id);
  };
  const orphanErrors = [];

  list.forEach((p, idx) => {
    if (!p || typeof p !== 'object' || p.op === 'disable') {
      if (p?.kind === 'entry' && isManagedExtEntry(getPartName(p))) forceMergeWb = true;
      return;
    }
    const name = getPartName(p);
    if (p.kind === 'entry') {
      const ce = parseCoreEntryName(name);
      if (ce) {
        forceMergeWb = true;
        const g = ensureGroup(coreGroups, ce.id);
        g.indices.add(idx);
        if (p.id != null) g.partIds.add(p.id);
        if (p.op !== 'replace') g.allReplace = false;
        if (ce.mvu && (ce.slot === 'Quy tắc cập nhật biến số' || ce.slot === '变量更新规则')) g.mvuEntries.set('mvu', p);
        else if (!ce.mvu && (ce.slot === 'Thiết lập' || ce.slot === '设定')) g.entries.set('set', p);
        else if (!ce.mvu && (ce.slot === 'Thẩm tra' || ce.slot === '审查')) g.entries.set('review', p);
        else {
          const ok = p.data ? p.data.strategy?.type === 'constant' && p.data.enabled === false : p.brief ? p.brief.type === 'constant' && p.brief.enabled === false : true;
          g.extraEntries.push({
            name,
            ok,
            detail: ok ? 'Thường trực và mặc định tắt' : 'Mục bổ sung thuộc Cốt lõi tự sự cũng phải đặt thường trực (constant) và tắt ban đầu',
          });
        }
        return;
      }
      const ge = parseGfEntryName(name);
      if (ge) {
        forceMergeWb = true;
        const g = ensureGroup(gfGroups, ge.id);
        g.indices.add(idx);
        if (p.id != null) g.partIds.add(p.id);
        if (p.op !== 'replace') g.allReplace = false;
        if (ge.mvu && (ge.slot === 'Quy tắc cập nhật biến số' || ge.slot === '变量更新规则')) g.mvuEntries.set('mvu', p);
        else if (!ge.mvu && (ge.slot === 'Thiết lập' || ge.slot === '设定')) g.entries.set('set', p);
        else {
          const ok = p.data ? p.data.strategy?.type === 'constant' && p.data.enabled === false : p.brief ? p.brief.type === 'constant' && p.brief.enabled === false : true;
          g.extraEntries.push({
            name,
            ok,
            detail: ok ? 'Thường trực và mặc định tắt' : 'Mục bổ sung thuộc Bàn tay vàng cũng phải đặt thường trực (constant) và tắt ban đầu',
          });
        }
        return;
      }
    }

    if (p.kind === 'script') {
      const cm = CORE_SCRIPT_RE.exec(name);
      const code = String(p.data?.content ?? '');
      if (cm) {
        const id = cm[1].trim();
        const g = ensureGroup(coreGroups, id);
        g.script = p;
        g.indices.add(idx);
        if (p.id != null) g.partIds.add(p.id);
        if (p.op !== 'replace') g.allReplace = false;
        return;
      }
      if (REGISTER_CORE_RE.test(code)) {
        const guess = extractRegisteredId(code, 'core');
        if (guess) {
          const g = ensureGroup(coreGroups, guess);
          g.indices.add(idx);
          if (p.id != null) g.partIds.add(p.id);
          g.allReplace = false;
          orphanErrors.push(`Kịch bản "${name}" gọi registerDLExt('core', ...), phải đặt tên theo quy chuẩn "Đấu La Cốt Lõi · ${guess}"`);
        } else {
          orphanErrors.push(`Kịch bản "${name}" gọi registerDLExt('core', ...), phải đặt tên theo quy chuẩn "Đấu La Cốt Lõi · <Tên cốt lõi>"`);
        }
        return;
      }

      const gm = GF_SCRIPT_RE.exec(name);
      if (gm) {
        const id = gm[1].trim();
        const g = ensureGroup(gfGroups, id);
        g.script = p;
        g.indices.add(idx);
        if (p.id != null) g.partIds.add(p.id);
        if (p.op !== 'replace') g.allReplace = false;
        return;
      }
      if (REGISTER_GF_RE.test(code)) {
        const guess = extractRegisteredId(code, 'gf');
        if (guess) {
          const g = ensureGroup(gfGroups, guess);
          g.indices.add(idx);
          if (p.id != null) g.partIds.add(p.id);
          g.allReplace = false;
          orphanErrors.push(`Kịch bản "${name}" gọi registerDLExt('gf', ...), phải đặt tên theo quy chuẩn "Đấu La Bàn Tay Vàng · ${guess}"`);
        } else {
          orphanErrors.push(`Kịch bản "${name}" gọi registerDLExt('gf', ...), phải đặt tên theo quy chuẩn "Đấu La Bàn Tay Vàng · <Tên>"`);
        }
        return;
      }
    }

    if (p.kind === 'luck') luckIndices.push(idx);
    if (p.kind === 'soul') soulIndices.push(idx);
  });

  const packs = [];
  for (const [id, g] of coreGroups) packs.push(inspectCoreGroup(id, g));
  for (const [id, g] of gfGroups) packs.push(inspectGfGroup(id, g));

  const seenLuckNames = new Map();
  const seenPackNames = new Set();
  for (const idx of luckIndices) {
    const p = list[idx];
    const packTitle = getPartName(p) || `Gói Khí vận #${idx + 1}`;
    const checks = [];
    if (p.data) {
      try {
        const norm = normalizeLuck(p.data);
        const normPackName = norm['Tên gói'] ?? norm.包名;
        const normItems = norm['Từ khóa'] ?? norm.词条 ?? [];
        if (seenPackNames.has(normPackName)) {
          checks.push({ key: 'dup-pack', label: `Tên gói Khí vận "${normPackName}" duy nhất`, ok: false, detail: 'Trong cùng tác phẩm có hai gói Khí vận trùng tên' });
        } else {
          seenPackNames.add(normPackName);
          checks.push({ key: 'schema', label: `Gói Khí vận "${normPackName}" (${normItems.length} từ khóa) hợp lệ`, ok: true, detail: 'Tất cả từ khóa đúng quy chuẩn Thiên Thư Mệnh Bàn và không trùng 115 từ khóa gốc' });
        }
        const crossDups = [];
        for (const item of normItems) {
          const nm = item['Tên gọi'] ?? item.名称;
          if (BUILTIN_LUCK_NAMES.has(nm)) crossDups.push(`${nm} (trùng bản gốc)`);
          else if (seenLuckNames.has(nm)) crossDups.push(`${nm} (trùng với gói "${seenLuckNames.get(nm)}")`);
          else seenLuckNames.set(nm, normPackName);
        }
        if (crossDups.length) {
          checks.push({ key: 'cross-dup', label: 'Tên từ khóa không trùng lặp giữa các gói', ok: false, detail: `Có từ khóa trùng tên: ${crossDups.join(', ')}` });
        }
      } catch (err) {
        checks.push({ key: 'schema', label: `Kiểm tra gói Khí vận "${packTitle}"`, ok: false, detail: err instanceof PartError ? err.message : String(err?.message ?? err) });
      }
    } else {
      checks.push({ key: 'schema', label: `Gói Khí vận "${packTitle}"`, ok: true, detail: 'Đã đạt chuẩn Thiên Thư Mệnh Bàn' });
    }
    packs.push({ type: 'luck', label: 'Khí vận', id: packTitle, ok: checks.every(c => c.ok), checks, partIndices: [idx], partIds: p.id != null ? [p.id] : [] });
  }

  const seenSoulPackNames = new Set();
  for (const idx of soulIndices) {
    const p = list[idx];
    const packTitle = getPartName(p) || `Gói Võ Hồn #${idx + 1}`;
    const checks = [];
    if (p.data) {
      try {
        const norm = normalizeSoul(p.data);
        const pName = norm['Tên gói'];
        if (seenSoulPackNames.has(pName)) {
          checks.push({ key: 'dup-pack', label: `Tên gói Võ Hồn "${pName}" là duy nhất`, ok: false, detail: 'Có hai gói Võ Hồn trùng tên trong cùng tác phẩm' });
        } else {
          seenSoulPackNames.add(pName);
          checks.push({
            key: 'schema',
            label: `Gói Võ Hồn "${pName}" (${norm['Võ hồn'].length} Võ Hồn) hợp lệ`,
            ok: true,
            detail: 'Tất cả Võ Hồn đạt chuẩn Đồ Giám & Điện Thức Tỉnh (gắn nhãn Workshop và giữ trọn vẹn Giới thiệu)',
          });
        }
      } catch (err) {
        checks.push({ key: 'schema', label: `Kiểm tra Gói Võ Hồn "${packTitle}"`, ok: false, detail: err instanceof PartError ? err.message : String(err?.message ?? err) });
      }
    } else {
      const cnt = p.brief?.count ?? 0;
      checks.push({ key: 'schema', label: `Gói Võ Hồn "${packTitle}"${cnt ? ` (${cnt} Võ Hồn)` : ''}`, ok: true, detail: 'Đã đạt chuẩn Đồ Giám Võ Hồn' });
    }
    packs.push({ type: 'soul', label: 'Võ Hồn', id: packTitle, ok: checks.every(c => c.ok), checks, partIndices: [idx], partIds: p.id != null ? [p.id] : [] });
  }

  const errors = [...orphanErrors];
  for (const pk of packs) {
    for (const c of pk.checks) if (!c.ok) errors.push(`[${pk.label}·${pk.id}] ${c.label}: ${c.detail}`);
  }
  if (req.has('core') && !packs.some(p => p.type === 'core')) {
    errors.push('Đã chọn phân khu Cốt lõi tự sự nhưng thiếu thành phần cốt lõi (3 mục Sổ Thế Giới + 1 kịch bản Đấu La Cốt Lõi)');
  }
  if (req.has('gf') && !packs.some(p => p.type === 'gf')) {
    errors.push('Đã chọn phân khu Bàn tay vàng nhưng thiếu thành phần Bàn tay vàng (2 mục Sổ Thế Giới + 1 kịch bản Đấu La Bàn Tay Vàng)');
  }
  if (req.has('luck') && !packs.some(p => p.type === 'luck')) {
    errors.push('Đã chọn phân khu Khí vận nhưng thiếu gói từ khóa Khí vận');
  }
  if (req.has('soul') && !packs.some(p => p.type === 'soul')) {
    errors.push('Đã chọn phân khu Võ Hồn nhưng thiếu Gói Võ Hồn Đấu La');
  }

  const detectedSections = EXT_SECTIONS.filter(s => packs.some(p => p.type === s && p.ok) || req.has(s));
  const claimedIndices = new Set(packs.flatMap(p => p.partIndices));
  return { ok: errors.length === 0, forceMergeWb, detectedSections, claimedIndices: [...claimedIndices], packs, errors };
}

function resolveSections(parts, requestedSections = []) {
  const list = Array.isArray(parts) ? parts : [];
  const req = Array.isArray(requestedSections) ? requestedSections.filter(s => EXT_SECTIONS.includes(s)) : [];
  const pack = inspectExtensionPack(list, req);
  const claimed = new Set(pack.claimedIndices);
  const extSecs = EXT_SECTIONS.filter(s => pack.detectedSections.includes(s));
  const baseSecs = new Set();
  const counts = {};

  for (const pk of pack.packs) counts[pk.type] = (counts[pk.type] ?? 0) + Math.max(1, pk.partIndices.length);
  list.forEach((p, idx) => {
    if (!p || claimed.has(idx)) return;
    const bs = KIND_BASE_SECTION[p.kind];
    if (!bs) return;
    baseSecs.add(bs);
    counts[bs] = (counts[bs] ?? 0) + 1;
  });

  let sections = ALL_SECTIONS.filter(s => extSecs.includes(s) || baseSecs.has(s));
  if (!sections.length) sections = ALL_SECTIONS.filter(s => list.some(p => KIND_BASE_SECTION[p?.kind] === s));

  let main = null;
  if (extSecs.length) {
    const pref = req.find(s => extSecs.includes(s));
    if (pref) main = pref;
    else for (const s of extSecs) if (!main || (counts[s] ?? 0) > (counts[main] ?? 0)) main = s;
  } else {
    for (const s of sections) if (!main || (counts[s] ?? 0) > (counts[main] ?? 0)) main = s;
  }
  const unclaimedEntries = list.filter((p, idx) => p?.kind === 'entry' && !claimed.has(idx));
  return { section: main ?? sections[0] ?? 'worldbook', sections, pack, unclaimedEntries };
}
return { EXT_SECTIONS, ALL_SECTIONS, EXT_SECTION_LABEL, KIND_BASE_SECTION, inspectExtensionPack, resolveSections };
})();

// entry/src/sha256.js
const m_entry_src_sha256 = (() => {
const K = new Uint32Array([
  0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5, 0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3,
  0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174, 0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
  0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967, 0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13,
  0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85, 0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
  0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3, 0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208,
  0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2,
]);

function sha256Bytes(bytes) {
  const h = new Uint32Array([0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a, 0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19]);
  const len = bytes.length;
  const total = (((len + 9 + 63) >> 6) << 6) >>> 0;
  const buf = new Uint8Array(total);
  buf.set(bytes);
  buf[len] = 0x80;
  const view = new DataView(buf.buffer);
  view.setUint32(total - 8, Math.floor(len / 0x20000000));
  view.setUint32(total - 4, (len << 3) >>> 0);
  const w = new Uint32Array(64);
  for (let off = 0; off < total; off += 64) {
    for (let i = 0; i < 16; i++) w[i] = view.getUint32(off + i * 4);
    for (let i = 16; i < 64; i++) {
      const a = w[i - 15];
      const b = w[i - 2];
      const s0 = ((a >>> 7) | (a << 25)) ^ ((a >>> 18) | (a << 14)) ^ (a >>> 3);
      const s1 = ((b >>> 17) | (b << 15)) ^ ((b >>> 19) | (b << 13)) ^ (b >>> 10);
      w[i] = (w[i - 16] + s0 + w[i - 7] + s1) | 0;
    }
    let [a, b, c, d, e, f, g, hh] = h;
    for (let i = 0; i < 64; i++) {
      const S1 = ((e >>> 6) | (e << 26)) ^ ((e >>> 11) | (e << 21)) ^ ((e >>> 25) | (e << 7));
      const ch = (e & f) ^ (~e & g);
      const t1 = (hh + S1 + ch + K[i] + w[i]) | 0;
      const S0 = ((a >>> 2) | (a << 30)) ^ ((a >>> 13) | (a << 19)) ^ ((a >>> 22) | (a << 10));
      const maj = (a & b) ^ (a & c) ^ (b & c);
      const t2 = (S0 + maj) | 0;
      hh = g;
      g = f;
      f = e;
      e = (d + t1) | 0;
      d = c;
      c = b;
      b = a;
      a = (t1 + t2) | 0;
    }
    h[0] += a;
    h[1] += b;
    h[2] += c;
    h[3] += d;
    h[4] += e;
    h[5] += f;
    h[6] += g;
    h[7] += hh;
  }
  const out = new Uint8Array(32);
  const ov = new DataView(out.buffer);
  for (let i = 0; i < 8; i++) ov.setUint32(i * 4, h[i]);
  return out;
}

const hex = bytes => Array.from(bytes, b => b.toString(16).padStart(2, '0')).join('');

async function sha256Hex(text, cryptoObj = globalThis.crypto) {
  const bytes = new TextEncoder().encode(text);
  if (cryptoObj?.subtle) {
    try {
      return hex(new Uint8Array(await cryptoObj.subtle.digest('SHA-256', bytes)));
    } catch {
    }
  }
  return hex(sha256Bytes(bytes));
}
return { sha256Bytes, sha256Hex };
})();

// entry/src/host.js
const m_entry_src_host = (() => {
class EntryError extends Error {
  constructor(message, code) {
    super(message);
    this.code = code;
  }
}

function resolveHostWindow(scriptWindow) {
  try {
    const parent = scriptWindow.parent;
    if (parent && parent !== scriptWindow && parent.document?.documentElement) return parent;
  } catch {
  }
  return scriptWindow;
}

function helperApi(scriptWindow, hostWindow) {
  return name => {
    const local = scriptWindow[name];
    if (typeof local === 'function') return local.bind(scriptWindow);
    try {
      const helper = hostWindow.TavernHelper?.[name];
      if (typeof helper === 'function') return helper.bind(hostWindow.TavernHelper);
    } catch {
    }
    return null;
  };
}

function eventBinder(api) {
  const stops = [];
  const on = (name, handler) => {
    const eventOn = api('eventOn');
    if (!eventOn || !name) return;
    try {
      const result = eventOn(name, handler);
      stops.push(typeof result === 'function' ? result : typeof result?.stop === 'function' ? () => result.stop() : () => {});
    } catch {
    }
  };
  const stopAll = () => {
    for (const stop of stops.splice(0)) {
      try {
        stop();
      } catch {
      }
    }
  };
  return { on, stopAll };
}

const REQUIRED = [
  'getCurrentCharacterId',
  'getCurrentCharacterName',
  'getCharWorldbookNames',
  'rebindCharWorldbooks',
  'getWorldbookNames',
  'getWorldbook',
  'createWorldbook',
  'deleteWorldbook',
  'updateWorldbookWith',
  'createWorldbookEntries',
  'deleteWorldbookEntries',
  'getTavernRegexes',
  'updateTavernRegexesWith',
  'getScriptTrees',
  'updateScriptTreesWith',
  'getVariables',
  'updateVariablesWith',
];

const ST_REQUIRED = ['loadWorldInfo', 'saveWorldInfo', 'getRequestHeaders'];

function stContext(win) {
  try {
    return win.SillyTavern?.getContext?.() ?? null;
  } catch {
    return null;
  }
}

function builtinSaveSettings(scriptWindow, hostWindow) {
  for (const get of [() => scriptWindow.builtin, () => hostWindow.TavernHelper?.builtin]) {
    try {
      const fn = get()?.saveSettings;
      if (typeof fn === 'function') return fn;
    } catch {
    }
  }
  return null;
}

function createTavern(scriptWindow) {
  const win = resolveHostWindow(scriptWindow);
  const api = helperApi(scriptWindow, win);
  const missing = [...REQUIRED.filter(n => !api(n)), ...ST_REQUIRED.filter(n => typeof stContext(win)?.[n] !== 'function').map(n => `SillyTavern.${n}`)];
  const need = name => {
    const fn = api(name);
    if (!fn) throw new EntryError(`Trợ Lý Tửu Quán thiếu giao diện ${name}: vui lòng cập nhật Trợ Lý Tửu Quán lên 4.11 trở lên`);
    return fn;
  };
  const needSt = name => {
    const fn = stContext(win)?.[name];
    if (typeof fn !== 'function') throw new EntryError(`Tửu Quán thiếu giao diện ${name}: vui lòng cập nhật Tửu Quán`);
    return fn;
  };
  const persisted = async (name, result) => {
    const data = await needSt('loadWorldInfo')(name);
    if (!data) throw new EntryError(`Không đọc được Sổ Thế Giới "${name}", chưa thể lưu đĩa`, 'save-failed');
    await needSt('saveWorldInfo')(name, data, true);
    return result;
  };
  const CHAR = { type: 'character' };
  const post = (p, body, init = {}) => win.fetch(new URL(p, win.location.href).href, {
    method: 'POST',
    headers: needSt('getRequestHeaders')(),
    body: JSON.stringify(body),
    ...init,
  });
  const isPage = res => /html/i.test(String(res.headers?.get?.('content-type') ?? ''));
  const readJson = async (res, what, code) => {
    if (isPage(res)) throw new EntryError(`${what}: Tửu Quán không tiếp nhận yêu cầu này (trả về trang web chứ không phải dữ liệu)`, code);
    try {
      return await res.json();
    } catch (err) {
      throw new EntryError(`${what}: Dữ liệu Tửu Quán trả về không hợp lệ (${err?.message ?? err})`, code);
    }
  };
  return {
    win,
    api,
    missing,
    version: () => ({ st: safe(() => api('getTavernVersion')?.()), th: safe(() => api('getTavernHelperVersion')?.()) }),
    charId: () => need('getCurrentCharacterId')(),
    charName: () => need('getCurrentCharacterName')(),
    cardVersion: () => {
      const v = safe(() => {
        const c = stContext(win);
        const ch = c?.characters?.[c?.characterId];
        return ch?.data?.character_version ?? ch?.character_version;
      });
      return typeof v === 'string' && v.trim() ? v.trim().slice(0, 40) : null;
    },
    charIds: () => {
      const list = safe(() => api('getCharacterIds')?.());
      return Array.isArray(list) ? list.map(String) : null;
    },
    charBooks: () => need('getCharWorldbookNames')('current'),
    rebindBooks: books => need('rebindCharWorldbooks')('current', books),
    bookNames: () => need('getWorldbookNames')(),
    getBook: name => need('getWorldbook')(name),
    createBook: name => need('createWorldbook')(name),
    deleteBook: name => need('deleteWorldbook')(name),
    updateBook: async (name, updater) => persisted(name, await need('updateWorldbookWith')(name, updater, { render: 'debounced' })),
    addEntries: async (name, entries) => persisted(name, await need('createWorldbookEntries')(name, entries, { render: 'debounced' })),
    deleteEntries: async (name, predicate) => persisted(name, await need('deleteWorldbookEntries')(name, predicate, { render: 'debounced' })),
    savedEntries: async name => {
      const res = await post('/api/worldinfo/get', { name }, { cache: 'no-cache' });
      if (!res.ok) throw new EntryError(`Không đọc được dữ liệu lưu của Sổ Thế Giới "${name}" (${res.status})`, 'save-failed');
      const data = await readJson(res, `Đọc dữ liệu lưu Sổ Thế Giới "${name}"`, 'save-failed');
      return Object.values(data?.entries ?? {}).map(e => ({ name: String(e?.comment ?? ''), content: String(e?.content ?? '') }));
    },
    regexes: () => need('getTavernRegexes')(CHAR),
    updateRegexes: updater => need('updateTavernRegexesWith')(updater, CHAR),
    scripts: () => need('getScriptTrees')(CHAR),
    updateScripts: async updater => need('updateScriptTreesWith')(updater, CHAR),
    uploadImage: async (dir, name, base64) => {
      const res = await post('/api/images/upload', { image: base64, format: 'webp', ch_name: dir, filename: name });
      if (!res.ok) throw new EntryError(`Tửu Quán không nhận hình ảnh (${res.status})`, 'image-failed');
      const raw = String((await readJson(res, 'Lưu hình ảnh', 'image-failed'))?.path ?? '').trim().replace(/^\/+/, '');
      const path = raw ? `/${raw}` : '';
      if (!path.startsWith('/user/images/') || path.includes('..')) throw new EntryError('Địa chỉ Tửu Quán trả về sau khi lưu hình ảnh không đúng', 'image-failed');
      return path;
    },
    deleteImage: async path => {
      const res = await post('/api/images/delete', { path });
      if (isPage(res)) throw new EntryError('Xóa hình ảnh: Tửu Quán không tiếp nhận yêu cầu này (trả về trang web)', 'image-failed');
      if (!res.ok && res.status !== 404) throw new EntryError(`Tửu Quán chưa xóa được hình ảnh (${res.status})`, 'image-failed');
    },
    getGlobal: () => need('getVariables')({ type: 'global' }),
    updateGlobal: updater => need('updateVariablesWith')(updater, { type: 'global' }),
    saveSettings: async () => {
      const fn = builtinSaveSettings(scriptWindow, win);
      if (fn) await fn();
    },
    scriptId: () => safe(() => api('getScriptId')?.()) ?? null,
  };
}

function safe(fn) {
  try {
    return fn();
  } catch {
    return null;
  }
}
return { EntryError, resolveHostWindow, eventBinder, createTavern };
})();

// entry/src/avatars.js
const m_entry_src_avatars = (() => {
const AVATAR_KEY = 'Ảnh đại diện Xưởng Đấu La';
const AVATAR_DIR = 'dl-workshop-avatars';

const isObj = v => v !== null && typeof v === 'object' && !Array.isArray(v);

function readAvatarRows(tv) {
  let raw = null;
  try {
    raw = tv.getGlobal()?.[AVATAR_KEY] ?? null;
  } catch {
  }
  if (!isObj(raw) || !Array.isArray(raw['Danh sách'])) return [];
  return JSON.parse(JSON.stringify(raw['Danh sách'].filter(r => isObj(r) && typeof r.key === 'string' && typeof r.src === 'string')));
}

async function writeAvatarRows(tv, fn) {
  let out = null;
  await tv.updateGlobal(vars => {
    const cur = isObj(vars?.[AVATAR_KEY]) && Array.isArray(vars[AVATAR_KEY]['Danh sách']) ? vars[AVATAR_KEY]['Danh sách'] : [];
    out = fn(JSON.parse(JSON.stringify(cur)));
    return { ...vars, [AVATAR_KEY]: { "Phiên bản": 1, "Danh sách": out } };
  });
  await tv.saveSettings();
  return out;
}

function avatarOwner(rows, key, skip) {
  for (let i = rows.length - 1; i >= 0; i--) {
    const r = rows[i];
    if (r.key !== key) continue;
    if (skip && r['Tác phẩm'] === skip.workId && r['Nhân vật'] === skip.charId) continue;
    return r;
  }
  return null;
}

function bytesOf(b64) {
  const bin = globalThis.atob(String(b64 ?? ''));
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}
return { AVATAR_KEY, AVATAR_DIR, readAvatarRows, writeAvatarRows, avatarOwner, bytesOf };
})();

// entry/src/luck.js
const m_entry_src_luck = (() => {
const LUCK_KEY = 'Đấu La Xưởng Khí Vận';
const LUCK_KEY_CN = '斗罗工坊气运';
const LUCK_BACKUP = 'dl-workshop-luck:v1';

const isObj = v => v !== null && typeof v === 'object' && !Array.isArray(v);
const rowPack = r => (typeof r?.['Tên gói'] === 'string' ? r['Tên gói'] : typeof r?.包名 === 'string' ? r.包名 : '');
const rowItems = r => (Array.isArray(r?.['Từ khóa']) ? r['Từ khóa'] : Array.isArray(r?.词条) ? r.词条 : null);
const itemName = it => String(it?.['Tên gọi'] ?? it?.名称 ?? '');
const isValidRow = r => isObj(r) && Boolean(rowPack(r) || typeof r?.['Tên gói'] === 'string' || typeof r?.包名 === 'string') && Array.isArray(rowItems(r));

function readLuckRows(tv) {
  let raw = null;
  try {
    const g = tv.getGlobal();
    raw = (Array.isArray(g?.[LUCK_KEY]) && g[LUCK_KEY].length) ? g[LUCK_KEY]
      : (Array.isArray(g?.[LUCK_KEY_CN]) && g[LUCK_KEY_CN].length) ? g[LUCK_KEY_CN]
      : (g?.[LUCK_KEY] ?? g?.[LUCK_KEY_CN] ?? null);
  } catch {
  }
  if (!Array.isArray(raw) || !raw.length) {
    try {
      const ls = tv.win?.localStorage?.getItem(LUCK_BACKUP);
      const parsed = ls ? JSON.parse(ls) : null;
      if (Array.isArray(parsed)) raw = parsed;
    } catch {
    }
  }
  if (!Array.isArray(raw)) return [];
  return JSON.parse(JSON.stringify(raw.filter(isValidRow)));
}

async function writeLuckRows(tv, fn) {
  let out = [];
  await tv.updateGlobal(vars => {
    const srcArr = Array.isArray(vars?.[LUCK_KEY]) ? vars[LUCK_KEY] : Array.isArray(vars?.[LUCK_KEY_CN]) ? vars[LUCK_KEY_CN] : [];
    const cur = srcArr.filter(isValidRow);
    out = fn(JSON.parse(JSON.stringify(cur)));
    return { ...vars, [LUCK_KEY]: out };
  });
  await tv.saveSettings();
  try {
    tv.win?.localStorage?.setItem(LUCK_BACKUP, JSON.stringify(out));
  } catch {
  }
  return out;
}

function luckClashWithInstalled(rows, packName, items, skip) {
  const names = new Set(Array.isArray(items) ? items.map(itemName).filter(Boolean) : []);
  const dupTraits = [];
  let samePackOwner = null;
  for (const r of rows) {
    if (!isValidRow(r)) continue;
    const ch = r['Nhân vật'] ?? r.角色;
    const wk = r['Tác phẩm'] ?? r.作品;
    const title = r['Tên tác phẩm'] ?? r.作品名;
    if (ch && skip?.charId && ch !== skip.charId) continue;
    if (skip?.workId && wk === skip.workId) continue;
    if (!samePackOwner && packName && rowPack(r) === packName) samePackOwner = r;
    if (names.size) {
      for (const it of rowItems(r) || []) {
        const nm = itemName(it);
        if (nm && names.has(nm)) dupTraits.push({ name: nm, owner: title || wk });
      }
    }
  }
  return { samePackOwner, dupTraits };
}
return { LUCK_KEY, LUCK_KEY_CN, LUCK_BACKUP, readLuckRows, writeLuckRows, luckClashWithInstalled };
})();

// entry/src/soul.js
const m_entry_src_soul = (() => {
const SOUL_KEY = 'Võ Hồn Xưởng Đấu La';
const SOUL_KEY_CN = '斗罗工坊武魂';
const SOUL_BACKUP = 'dl-workshop-soul:v1';

const isObj = v => v !== null && typeof v === 'object' && !Array.isArray(v);
const rowPack = r => (typeof r?.['Tên gói'] === 'string' ? r['Tên gói'] : typeof r?.包名 === 'string' ? r.包名 : '');
const rowItems = r => (Array.isArray(r?.['Võ hồn']) ? r['Võ hồn'] : Array.isArray(r?.武魂) ? r.武魂 : null);
const isValidRow = r => isObj(r) && Boolean(rowPack(r) || typeof r?.['Tên gói'] === 'string' || typeof r?.包名 === 'string') && Array.isArray(rowItems(r));

function readSoulRows(tv) {
  let raw = null;
  try {
    const g = tv.getGlobal();
    raw = (Array.isArray(g?.[SOUL_KEY]) && g[SOUL_KEY].length) ? g[SOUL_KEY]
      : (Array.isArray(g?.[SOUL_KEY_CN]) && g[SOUL_KEY_CN].length) ? g[SOUL_KEY_CN]
      : (g?.[SOUL_KEY] ?? g?.[SOUL_KEY_CN] ?? null);
  } catch {
  }
  if (!Array.isArray(raw) || !raw.length) {
    try {
      const ls = tv.win?.localStorage?.getItem(SOUL_BACKUP);
      const parsed = ls ? JSON.parse(ls) : null;
      if (Array.isArray(parsed)) raw = parsed;
    } catch {
    }
  }
  if (!Array.isArray(raw)) return [];
  return JSON.parse(JSON.stringify(raw.filter(isValidRow)));
}

async function writeSoulRows(tv, fn) {
  let out = [];
  await tv.updateGlobal(vars => {
    const srcArr = Array.isArray(vars?.[SOUL_KEY]) ? vars[SOUL_KEY] : Array.isArray(vars?.[SOUL_KEY_CN]) ? vars[SOUL_KEY_CN] : [];
    const cur = srcArr.filter(isValidRow);
    out = fn(JSON.parse(JSON.stringify(cur)));
    return { ...vars, [SOUL_KEY]: out };
  });
  await tv.saveSettings();
  try {
    tv.win?.localStorage?.setItem(SOUL_BACKUP, JSON.stringify(out));
  } catch {
  }
  return out;
}

function soulClashWithInstalled(rows, packName, skip) {
  let samePackOwner = null;
  for (const r of rows) {
    if (!isValidRow(r)) continue;
    const ch = r['Nhân vật'] ?? r.角色;
    const wk = r['Tác phẩm'] ?? r.作品;
    if (ch && skip?.charId && ch !== skip.charId) continue;
    if (skip?.workId && wk === skip.workId) continue;
    if (!samePackOwner && packName && rowPack(r) === packName) {
      samePackOwner = r;
      break;
    }
  }
  return { samePackOwner };
}
return { SOUL_KEY, SOUL_KEY_CN, SOUL_BACKUP, readSoulRows, writeSoulRows, soulClashWithInstalled };
})();

// entry/src/saves.js
const m_entry_src_saves = (() => {
const DL_SAVE = Object.freeze({ KEY: 'Lưu trữ Đấu La', BACKUP: 'dl-saves-backup:v1', LIMIT: 30, AUTO: 'Lần mở đầu trước', FORMAT: 'Lưu trữ mở đầu Đấu La', NAME_MAX: 40, DRAFT_MAX: 65536 });

function createSaveStore(io) {
  const K = DL_SAVE;
  const now = io.now || (() => new Date());
  const plainObj = (v) => !!v && typeof v === 'object' && !Array.isArray(v);
  const copy = (v) => JSON.parse(JSON.stringify(v));

  function cleanName(name) {
    return String(name == null ? '' : name).replace(/[\u0000-\u001f\u007f]/gu, '').replace(/\s+/gu, ' ').trim().slice(0, K.NAME_MAX);
  }
  function checkDraft(d) {
    if (!plainObj(d)) return 'Trong bản lưu không có nội dung tạo hồ sơ';
    let text;
    try { text = JSON.stringify(d); } catch (_) { return 'Không đọc được nội dung bản lưu'; }
    if (text.length > K.DRAFT_MAX) return 'Bản lưu quá lớn (vượt quá 64KB), không giống nội dung tạo hồ sơ';
    if (d['Phần'] != null && d['Phần'] !== '' && !/^(?:Đấu [1-3]|Thần Giới)$/u.test(String(d['Phần']))) return `"Phần" trong bản lưu không đúng: ${String(d['Phần']).slice(0, 12)}`;
    return null;
  }
  function cleanItem(x) {
    if (!plainObj(x) || checkDraft(x['Bản nháp'])) return null;
    const out = { id: String(x.id || newId()), "Tên": cleanName(x['Tên']) || 'Chưa đặt tên', "Thời gian": String(x['Thời gian'] || now().toISOString()), "Bản nháp": copy(x['Bản nháp']) };
    if (x['Tự động']) out['Tự động'] = true;
    if (plainObj(x['Nguồn gốc']) && x['Nguồn gốc']['Tác phẩm'] != null) out['Nguồn gốc'] = { "Tác phẩm": String(x['Nguồn gốc']['Tác phẩm']), "Tên tác phẩm": cleanName(x['Nguồn gốc']['Tên tác phẩm']) || '', "Phiên bản": Number(x['Nguồn gốc']['Phiên bản']) || 1 };
    return out;
  }
  function newId() { return 's' + now().getTime().toString(36) + Math.random().toString(36).slice(2, 7); }

  function readBackup() {
    try { const t = io.storage && io.storage.getItem(K.BACKUP); const v = t ? JSON.parse(t) : null; return Array.isArray(v) ? v.map(cleanItem).filter(Boolean) : []; } catch (_) { return []; }
  }
  function writeBackup(list) { try { if (io.storage) io.storage.setItem(K.BACKUP, JSON.stringify(list)); } catch (_) {} }

  let lastRestored = 0;
  function readRaw() {
    let vars = null;
    try { vars = io.getGlobal(); } catch (_) { vars = null; }
    if (!plainObj(vars)) return { list: readBackup(), fromBackup: true, missing: true };
    const v = vars[K.KEY];
    if (!plainObj(v) || !Array.isArray(v['Danh sách'])) return { list: [], missing: true };
    return { list: v['Danh sách'].map(cleanItem).filter(Boolean), missing: false };
  }
  const order = (list) => list.slice().sort((a, b) => (b['Tự động'] ? 1 : 0) - (a['Tự động'] ? 1 : 0) || String(b['Thời gian']).localeCompare(String(a['Thời gian'])));
  function list() {
    const r = readRaw();
    if (r.missing && !r.fromBackup) {
      const b = readBackup();
      if (b.length) return order(b);
    }
    return order(r.list);
  }
  async function restoreIfNeeded() {
    const r = readRaw();
    if (!r.missing || r.fromBackup) return 0;
    const b = readBackup();
    if (!b.length) return 0;
    await write(() => b);
    lastRestored = b.length;
    return b.length;
  }

  async function write(fn) {
    let result;
    await io.updateGlobal((vars) => {
      if (!plainObj(vars)) vars = {};
      const v = plainObj(vars[K.KEY]) && Array.isArray(vars[K.KEY]['Danh sách']) ? vars[K.KEY]['Danh sách'].map(cleanItem).filter(Boolean) : [];
      const next = fn(v);
      if (next && next.error) { result = next; return vars; }
      const out = Array.isArray(next) ? next : next.list;
      result = Array.isArray(next) ? { ok: true } : next;
      vars[K.KEY] = { "Phiên bản": 1, "Danh sách": out };
      return vars;
    });
    if (!result || !result.error) writeBackup(readRaw().list);
    return result && result.error ? { ok: false, ...result } : { ok: true, ...(result || {}) };
  }

  function put(name, draft, opts = {}) {
    const Tên = cleanName(name);
    if (!Tên) return Promise.resolve({ ok: false, error: 'Tên bản lưu không được để trống' });
    if (Tên === K.AUTO) return Promise.resolve({ ok: false, error: `"${K.AUTO}" dành cho lưu tự động, đổi tên khác nhé` });
    const bad = checkDraft(draft);
    if (bad) return Promise.resolve({ ok: false, error: bad });
    return write((v) => {
      const same = v.find((x) => !x['Tự động'] && !x['Nguồn gốc'] && x['Tên'] === Tên);
      if (same && !opts.overwrite) return { error: 'Đã có bản lưu trùng tên', conflict: { id: same.id, "Tên": Tên } };
      if (!same && v.length >= K.LIMIT) return { error: `Bản lưu đầy rồi (${K.LIMIT} bản): vào "Đọc bản lưu" xóa bớt vài bản trước nhé` };
      const item = { id: same ? same.id : newId(), "Tên": Tên, "Thời gian": now().toISOString(), "Bản nháp": copy(draft) };
      return { list: same ? v.map((x) => (x === same ? item : x)) : v.concat(item), id: item.id, count: same ? v.length : v.length + 1 };
    });
  }
  function auto(draft) {
    if (checkDraft(draft)) return Promise.resolve({ ok: false, error: 'Bản nháp không đúng' });
    return write((v) => {
      const old = v.find((x) => x['Tự động']);
      if (!old && v.length >= K.LIMIT) return { error: `Bản lưu đầy rồi (${K.LIMIT} bản), lần này chưa tự động lưu "${K.AUTO}"` };
      const item = { id: old ? old.id : newId(), "Tên": K.AUTO, "Thời gian": now().toISOString(), "Bản nháp": copy(draft), "Tự động": true };
      return { list: old ? v.map((x) => (x === old ? item : x)) : v.concat(item), id: item.id };
    });
  }
  function rename(id, name) {
    const Tên = cleanName(name);
    if (!Tên) return Promise.resolve({ ok: false, error: 'Tên bản lưu không được để trống' });
    if (Tên === K.AUTO) return Promise.resolve({ ok: false, error: `"${K.AUTO}" dành cho lưu tự động, đổi tên khác nhé` });
    return write((v) => {
      const it = v.find((x) => x.id === id);
      if (!it) return { error: 'Bản lưu này không còn nữa' };
      if (it['Tự động'] || it['Nguồn gốc']) return { error: 'Bản lưu tự động và bản lưu xưởng không thể đổi tên' };
      if (v.some((x) => x !== it && !x['Tự động'] && !x['Nguồn gốc'] && x['Tên'] === Tên)) return { error: 'Đã có bản lưu trùng tên' };
      return v.map((x) => (x === it ? { ...x, "Tên": Tên } : x));
    });
  }
  function remove(id) {
    return write((v) => (v.some((x) => x.id === id) ? v.filter((x) => x.id !== id) : { error: 'Bản lưu này không còn nữa' }));
  }
  const get = (id) => list().find((x) => x.id === id) || null;

  function uniqueName(v, name) {
    const base = cleanName(name) || 'Chưa đặt tên';
    const taken = new Set(v.map((x) => x['Tên']));
    if (!taken.has(base) && base !== K.AUTO) return base;
    for (let i = 2; ; i += 1) { const n = cleanName(`${base.slice(0, K.NAME_MAX - 5)} (${i})`); if (!taken.has(n)) return n; }
  }
  function exportOf(item) {
    return { "Định dạng": K.FORMAT, "Phiên bản": 1, "Tên": item['Tên'], "Thời gian": item['Thời gian'], "Bản nháp": copy(item['Bản nháp']) };
  }
  function parseFile(text) {
    let o;
    try { o = JSON.parse(String(text).replace(/^﻿/u, '')); } catch (_) { return { ok: false, error: 'Không phải tệp JSON' }; }
    if (!plainObj(o) || o['Định dạng'] !== K.FORMAT) return { ok: false, error: 'Đây không phải tệp bản lưu của Khai cuộc Đấu La' };
    if (Number(o['Phiên bản']) > 1) return { ok: false, error: 'Bản lưu này đến từ phiên bản mới hơn, hãy cập nhật thẻ trước' };
    const bad = checkDraft(o['Bản nháp']);
    if (bad) return { ok: false, error: bad };
    return { ok: true, item: { "Tên": cleanName(o['Tên']) || 'Bản lưu đã nhập', "Thời gian": String(o['Thời gian'] || ''), "Bản nháp": copy(o['Bản nháp']) } };
  }
  function importFile(text) {
    const p = parseFile(text);
    if (!p.ok) return Promise.resolve(p);
    return write((v) => {
      if (v.length >= K.LIMIT) return { error: `Bản lưu đầy rồi (${K.LIMIT} bản): xóa bớt vài bản rồi nhập lại nhé` };
      const item = { id: newId(), "Tên": uniqueName(v, p.item['Tên']), "Thời gian": now().toISOString(), "Bản nháp": p.item['Bản nháp'] };
      return { list: v.concat(item), id: item.id, "Tên": item['Tên'] };
    });
  }

  function addFromWork(work, items) {
    const src = { "Tác phẩm": String(work.id), "Tên tác phẩm": cleanName(work['Tên'] || work.title) || '', "Phiên bản": Number(work['Phiên bản'] || work.version) || 1 };
    for (const it of items) { const bad = checkDraft(it && it['Bản nháp']); if (bad) return Promise.resolve({ ok: false, error: `“${cleanName(it && it['Tên']) || 'Chưa đặt tên'}”: ${bad}` }); }
    return write((v) => {
      const rest = v.filter((x) => !(x['Nguồn gốc'] && x['Nguồn gốc']['Tác phẩm'] === src['Tác phẩm']));
      if (rest.length + items.length > K.LIMIT) return { error: `Bản lưu sẽ vượt quá ${K.LIMIT} bản (hiện có ${rest.length}, định thêm ${items.length}): vào "Đọc bản lưu" xóa bớt vài bản trước nhé` };
      const added = [];
      const out = rest.slice();
      for (const it of items) {
        const item = { id: newId() + added.length, "Tên": uniqueName(out, it['Tên']), "Thời gian": now().toISOString(), "Bản nháp": copy(it['Bản nháp']), "Nguồn gốc": src };
        out.push(item); added.push(item.id);
      }
      return { list: out, ids: added };
    });
  }
  function removeByWork(workId) {
    const w = String(workId);
    return write((v) => {
      const out = v.filter((x) => !(x['Nguồn gốc'] && x['Nguồn gốc']['Tác phẩm'] === w));
      return { list: out, removed: v.length - out.length };
    });
  }

  return { list, get, put, auto, rename, remove, exportOf, parseFile, importFile, addFromWork, removeByWork, restoreIfNeeded, restored: () => lastRestored, checkDraft, cleanName, LIMIT: K.LIMIT, AUTO: K.AUTO };
}
return { DL_SAVE, createSaveStore };
})();

// entry/src/store.js
const m_entry_src_store = (() => {
const { EntryError } = m_entry_src_host;
const STATE_KEY = 'dl_workshop';
const BACKUP_BOOK = 'Workshop Sáng Tạo Đấu La · Sao lưu (không xóa)';
const KEEP_PREFIX = '【Lưu trữ khi gỡ】';

const KIND_LABEL = { entry: 'Mục', regex: 'Regex', script: 'Kịch bản' };
const BACKUP_NAME = /^bk-([a-z0-9]+)/;

const blank = () => ({ v: 1, records: [], lastCheck: 0 });

function readState(tv) {
  let raw = null;
  try {
    raw = tv.getGlobal()?.[STATE_KEY] ?? null;
  } catch {
  }
  if (!raw || typeof raw !== 'object' || raw.v !== 1 || !Array.isArray(raw.records)) return blank();
  const copy = JSON.parse(JSON.stringify(raw));
  return {
    v: 1,
    records: copy.records.filter(r => r && typeof r === 'object' && typeof r.workId === 'string' && Array.isArray(r.items)),
    lastCheck: Number(copy.lastCheck) || 0,
  };
}

async function writeState(tv, state) {
  const value = JSON.parse(JSON.stringify(state));
  await tv.updateGlobal(vars => ({ ...vars, [STATE_KEY]: value }));
  await tv.saveSettings();
}

function touchLastCheck(tv, time) {
  return tv.updateGlobal(vars => {
    const cur = vars?.[STATE_KEY];
    return cur && typeof cur === 'object' ? { ...vars, [STATE_KEY]: { ...cur, lastCheck: time } } : vars;
  });
}

const backupId = name => BACKUP_NAME.exec(String(name ?? ''))?.[1] ?? null;

async function writeBackups(tv, list) {
  if (!list.length) return;
  if (!tv.bookNames().includes(BACKUP_BOOK)) await tv.createBook(BACKUP_BOOK);
  const rows = list.map(b => ({
    name: `bk-${b.id}｜${KIND_LABEL[b.kind] ?? b.kind}｜${b.name}`.slice(0, 200),
    enabled: false,
    strategy: { type: 'constant', keys: [] },
    content: JSON.stringify({ v: 1, kind: b.kind, data: b.data }),
  }));
  await tv.addEntries(BACKUP_BOOK, rows);
  let saved = null;
  try {
    saved = new Map((await tv.savedEntries(BACKUP_BOOK)).map(e => [e.name, e.content]));
  } catch {
  }
  if (!saved || rows.some(r => saved.get(r.name) !== r.content)) {
    const ids = new Set(list.map(b => b.id));
    try {
      await tv.deleteEntries(BACKUP_BOOK, e => ids.has(backupId(e.name)));
    } catch {
    }
    throw new EntryError('Bản sao lưu của bản gốc không lưu được vào tệp của Tửu Quán, đã dừng nhập, chưa thay đổi gì cả', 'backup-failed');
  }
}

async function readBackups(tv, ids) {
  const out = new Map();
  if (!ids.size || !tv.bookNames().includes(BACKUP_BOOK)) return out;
  for (const e of await tv.getBook(BACKUP_BOOK)) {
    const id = backupId(e.name);
    if (!id || !ids.has(id)) continue;
    try {
      const parsed = JSON.parse(e.content);
      if (parsed?.v === 1) out.set(id, { kind: parsed.kind, data: parsed.data });
    } catch {
    }
  }
  return out;
}

async function deleteBackups(tv, ids) {
  if (!ids.size || !tv.bookNames().includes(BACKUP_BOOK)) return;
  const { worldbook } = (await tv.deleteEntries(BACKUP_BOOK, e => ids.has(backupId(e.name)))) ?? {};
  if (Array.isArray(worldbook) && !worldbook.length) await tv.deleteBook(BACKUP_BOOK);
}
return { STATE_KEY, BACKUP_BOOK, KEEP_PREFIX, readState, writeState, touchLastCheck, writeBackups, readBackups, deleteBackups };
})();

// entry/src/core.js
const m_entry_src_core = (() => {
const { analyzeCode } = m_shared_codeflags;
const { isBookStamp, isCoreScript, isManagedExtEntry } = m_shared_douluo;
const { KINDS, KIND_OPS, LIMITS, PartError, hashInput, normalizePart, oneLine, getAvatarFields, translateAvatarMeta, translateAvatarMetaAsync } = m_shared_parts;
const { AVATAR_DIR, avatarOwner, bytesOf, readAvatarRows, writeAvatarRows } = m_entry_src_avatars;
const { EntryError } = m_entry_src_host;
const { luckClashWithInstalled, readLuckRows, writeLuckRows } = m_entry_src_luck;
const { readSoulRows, soulClashWithInstalled, writeSoulRows } = m_entry_src_soul;
const { sha256Bytes, sha256Hex } = m_entry_src_sha256;
const { BACKUP_BOOK, KEEP_PREFIX, deleteBackups, readBackups, readState, writeBackups, writeState } = m_entry_src_store;
const ENTRY_VERSION = '1.1.0';
const KIND_LABEL = { entry: 'Mục', regex: 'Regex', script: 'Kịch bản', avatar: 'Ảnh đại diện', save: 'Bản lưu', luck: 'Khí vận', soul: 'Gói Võ Hồn' };
const OP_LABEL = { add: 'Thêm mới', replace: 'Thay thế', disable: 'Vô hiệu hóa' };

const HASH = /^[0-9a-f]{64}$/;
const WORK_ID = /^[A-Za-z0-9_-]{1,40}$/;
const MAX_PARTS = 3000;
const MAX_BATCH = 30;
const TARGET_MARK = 'Hệ thống sức mạnh Đấu La';
const NO_BOOK_NOTE = name => `Sổ Thế Giới chính "${name}" chưa được cài: hãy nhấn "Tải và cài đặt" ở trang khai cuộc trước rồi mới nhập; mục này sẽ bỏ qua`;
const BOOK_VER = /^[0-9a-f]{12}$/;
const CHANGED = 'Trong lúc nhập, mục này đã bị thay đổi nên chưa ghi';
const hexOf = bytes => Array.from(bytes, b => b.toString(16).padStart(2, '0')).join('');

function randomHex(bytes) {
  const a = new Uint8Array(bytes);
  globalThis.crypto.getRandomValues(a);
  return Array.from(a, b => b.toString(16).padStart(2, '0')).join('');
}

function uuid() {
  const h = randomHex(16);
  const variant = ((parseInt(h[16], 16) & 3) | 8).toString(16);
  return `${h.slice(0, 8)}-${h.slice(8, 12)}-4${h.slice(13, 16)}-${variant}${h.slice(17, 20)}-${h.slice(20, 32)}`;
}

async function hashOf(kind, obj) {
  try {
    return await sha256Hex(hashInput(kind, normalizePart(kind, obj)));
  } catch (err) {
    if (err instanceof PartError) return null;
    throw err;
  }
}

const isRegExp = v => Object.prototype.toString.call(v) === '[object RegExp]';
const plain = v => JSON.parse(JSON.stringify(v, (_k, x) => (isRegExp(x) ? String(x) : x)));

const flatScripts = trees =>
  (Array.isArray(trees) ? trees : [])
    .flatMap(t => (t?.type === 'folder' ? (Array.isArray(t.scripts) ? t.scripts : []) : [t]))
    .filter(s => s && typeof s === 'object');

function scriptSlot(trees, id) {
  for (const t of trees) {
    if (t?.type === 'folder' && Array.isArray(t.scripts)) {
      const i = t.scripts.findIndex(s => s?.id === id);
      if (i >= 0) return { list: t.scripts, i };
    } else if (t?.id === id) {
      return { list: trees, i: trees.indexOf(t) };
    }
  }
  return null;
}

const entryKey = (book, uid) => `entry:${book}#${uid}`;
const charKey = (charId, kind, id) => `${charId}|${kind}:${id}`;
const nameOf = (kind, obj) => String((kind === 'regex' ? obj?.script_name : obj?.name) ?? '');
const sameName = (kind, obj, name) => oneLine(nameOf(kind, obj), LIMITS.name) === name;
const retireName = name => `${KEEP_PREFIX}${name}`.slice(0, LIMITS.name);

class Local {
  constructor(tv) {
    this.tv = tv;
    this.charId = tv.charId();
    if (!this.charId) throw new EntryError('Hãy mở một nhân vật trong Tửu Quán trước', 'no-character');
    this.charName = tv.charName() ?? '';
    this.cardVer = tv.cardVersion?.() ?? null;
    const books = tv.charBooks() ?? {};
    const named = books.primary || null;
    this.primary = named && this.tv.bookNames().includes(named) ? named : null;
    this.primaryMissing = named && !this.primary ? named : null;
    this.books = new Map();
    this.memo = new WeakMap();
  }
  async version() {
    if (this._ver !== undefined) return this._ver;
    let book = null;
    try {
      const stamp = (await this.book(this.primary)).find(e => isBookStamp(e.name));
      const parsed = stamp ? JSON.parse(stamp.content) : null;
      const v = parsed?.['Phiên bản sách'] ?? parsed?.['书版本'] ?? null;
      if (BOOK_VER.test(String(v))) book = v;
    } catch {
    }
    this._ver = book ? `${this.cardVer ?? ''}|${book}` : this.cardVer;
    return this._ver;
  }

  async book(name) {
    if (!name) return [];
    if (!this.books.has(name)) this.books.set(name, this.tv.bookNames().includes(name) ? await this.tv.getBook(name) : []);
    return this.books.get(name);
  }

  regexes() {
    return (this._regexes ??= this.tv.regexes() ?? []);
  }

  scripts() {
    return (this._scripts ??= flatScripts(this.tv.scripts()));
  }

  avatarRows() {
    return (this._avatars ??= readAvatarRows(this.tv));
  }

  luckRows() {
    return (this._lucks ??= readLuckRows(this.tv));
  }

  soulRows() {
    return (this._souls ??= readSoulRows(this.tv));
  }

  async hash(kind, obj) {
    if (!this.memo.has(obj)) this.memo.set(obj, await hashOf(kind, obj));
    return this.memo.get(obj);
  }
}

async function locate(local, kind, target) {
  if (kind === 'entry') {
    const book = local.primary;
    if (!book) return null;
    const entries = await local.book(book);
    const named = entries.filter(e => sameName('entry', e, target.key));
    let hit = named[0] ?? null;
    let how = 'name';
    if (named.length > 1) {
      for (const e of named) {
        if ((await local.hash('entry', e)) === target.hash) {
          hit = e;
          break;
        }
      }
    }
    if (!hit && target.alt != null) {
      hit = entries.find(e => String(e.uid) === String(target.alt)) ?? null;
      how = 'uid';
    }
    if (!hit) return null;
    return { obj: hit, how, loc: { book, uid: hit.uid }, locKey: entryKey(book, hit.uid), hash: await local.hash('entry', hit) };
  }
  if (kind === 'regex' || kind === 'script') {
    const list = kind === 'regex' ? local.regexes() : local.scripts();
    let hit = list.find(x => x.id === target.key) ?? null;
    let how = 'id';
    if (!hit && target.alt != null) {
      const named = list.filter(x => sameName(kind, x, target.alt));
      if (named.length === 1) [hit, how] = [named[0], 'name'];
    }
    if (!hit) return null;
    return { obj: hit, how, loc: { id: hit.id }, locKey: charKey(local.charId, kind, hit.id), hash: await local.hash(kind, hit) };
  }
  return null;
}

async function liveAt(local, it) {
  const { loc } = it;
  if (!loc) return null;
  let obj;
  if (it.kind === 'entry') obj = (await local.book(loc.book)).find(e => e.uid === loc.uid);
  else if (it.kind === 'regex') obj = local.regexes().find(r => r.id === loc.id);
  else if (it.kind === 'script') obj = local.scripts().find(s => s.id === loc.id);
  if (obj == null) return null;
  return { obj, hash: await local.hash(it.kind, obj) };
}

const TRACKED = new Set(['entry', 'regex', 'script']);

async function itemHealth(local, it) {
  if (!TRACKED.has(it.kind) || !it.loc) return 'ok';
  const live = await liveAt(local, it);
  if (!live) return 'lost';
  if (live.hash === it.hash) return 'ok';
  const mine = sameName(it.kind, live.obj, it.name) || (it.target?.name != null && sameName(it.kind, live.obj, it.target.name));
  return mine ? 'changed' : 'lost';
}

async function recordHealth(local, rec) {
  const h = { tracked: 0, ok: 0, changed: 0, lost: 0, of: new Map() };
  for (const it of rec.items) {
    if (!TRACKED.has(it.kind) || !it.loc) continue;
    const s = await itemHealth(local, it);
    h.tracked++;
    h[s]++;
    h.of.set(it, s);
  }
  const ver = await local.version();
  const verMoved = Boolean(ver) && (rec.cardVer ?? null) !== ver;
  h.stale = h.tracked > 0 && ((verMoved && h.ok < h.tracked) || (h.lost > 0 && h.ok === 0));
  return h;
}

const skipOf = (h, repair) => new Set([...h.of].filter(([, s]) => s === 'lost' || (s === 'changed' && (repair || h.stale))).map(([it]) => it));

const findRecord = (state, workId, charId) => state.records.find(r => r.workId === workId && r.charId === charId) ?? null;

function topOwner(records, locKey) {
  for (let i = records.length - 1; i >= 0; i--) {
    const item = records[i].items.find(it => it.locKey === locKey);
    if (item) return { record: records[i], item };
  }
  return null;
}

async function isTarget(local) {
  if (/Đấu La/.test(local.charName)) return true;
  return (await local.book(local.primary)).some(e => e.name === TARGET_MARK);
}

async function hasTwin(local, p, mineKeys) {
  const list = p.kind === 'entry' ? await local.book(local.primary) : p.kind === 'regex' ? local.regexes() : local.scripts();
  for (const x of list) {
    const key = p.kind === 'entry' ? entryKey(local.primary, x.uid) : charKey(local.charId, p.kind, x.id);
    if (!mineKeys.has(key) && sameName(p.kind, x, p.name) && (await local.hash(p.kind, x)) === p.hash) return true;
  }
  return false;
}

async function avatarState(local, work, p) {
  const [rawName, rawVar] = String(p.key ?? '').split('|');
  const vn = await translateAvatarMetaAsync(rawName, rawVar);
  const other = avatarOwner(local.avatarRows(), vn.key, { workId: work.id, charId: local.charId });
  if (other) return { state: 'taken', note: `《${other['Tên tác phẩm'] || other['Tác phẩm']}》 cũng đã đổi ảnh đại diện này: sau khi nhập sẽ hiển thị bản này, sau khi gỡ sẽ quay về bản kia` };
  return { state: 'ready', note: p.op === 'replace' ? 'Thay thế ảnh đại diện có sẵn này (phải bật kịch bản "Ảnh đại diện Đấu La" mới hiển thị)' : 'Ảnh đại diện mới thêm (phải bật kịch bản "Ảnh đại diện Đấu La" mới hiển thị)' };
}

function soulState(local, work, p) {
  const { samePackOwner } = soulClashWithInstalled(local.soulRows(), p.name, { workId: work.id, charId: local.charId });
  if (samePackOwner) {
    return {
      state: 'taken',
      note: `《${samePackOwner['Tên tác phẩm'] || samePackOwner.作品名 || samePackOwner['Tác phẩm'] || samePackOwner.作品}》 cũng đã cài gói Võ Hồn trùng tên, cả hai gói sẽ cùng hiển thị kèm nhãn nguồn`,
    };
  }
  return { state: 'ready', note: 'Sẽ ghim lên đầu vào Đồ Giám Võ Hồn & Điện Thức Tỉnh ở trang khai cuộc (thuần dữ liệu, không chứa mã)' };
}

function luckState(local, work, p) {
  const items = p.data?.['Từ khóa'] ?? p.data?.词条;
  const { samePackOwner, dupTraits } = luckClashWithInstalled(local.luckRows(), p.name, items, { workId: work.id, charId: local.charId });
  if (dupTraits.length) {
    const sample = dupTraits.slice(0, 3).map(d => `"${d.name}"`).join(', ');
    return {
      state: 'taken',
      note: `Trùng ${dupTraits.length} từ khóa Khí vận (${sample}) với tác phẩm đã cài: từ khóa trùng sẽ ưu tiên bản cài trước, các từ khóa còn lại vẫn nhập vào Thiên Thư Mệnh Bàn bình thường`,
    };
  }
  if (samePackOwner) {
    return {
      state: 'taken',
      note: `《${samePackOwner['Tên tác phẩm'] || samePackOwner.作品名 || samePackOwner['Tác phẩm'] || samePackOwner.作品}》 cũng đã cài gói Khí vận trùng tên, nếu có từ khóa trùng tên sẽ ưu tiên bản cài trước`,
    };
  }
  return { state: 'ready', note: 'Sẽ gộp vào kho "Thiên Thư Mệnh Bàn" ở trang khai cuộc (thuần dữ liệu, không chứa mã)' };
}

async function partState(local, state, work, mineKeys, ownScriptId, p) {
  if (p.kind === 'avatar') return await avatarState(local, work, p);
  if (p.kind === 'luck') return luckState(local, work, p);
  if (p.kind === 'soul') return soulState(local, work, p);
  if (p.op === 'add') {
    if (p.kind === 'entry') {
      if (work.wbMode === 'separate') return { state: 'ready' };
      if (!local.primary) return { state: 'missing', note: local.primaryMissing ? NO_BOOK_NOTE(local.primaryMissing) : 'Nhân vật này chưa gắn Sổ Thế Giới chính, mục không có chỗ đặt, sẽ bỏ qua' };
      if (isBookStamp(p.name)) return { state: 'missing', note: 'Dấu phiên bản Sổ Thế Giới do trang khai cuộc quản lý, tác phẩm không thể thêm mới trùng tên, sẽ bỏ qua' };
    }
    return (await hasTwin(local, p, mineKeys)) ? { state: 'same', note: 'Ở máy bạn đã có một cái giống hệt, sẽ bỏ qua' } : { state: 'ready' };
  }
  const hit = await locate(local, p.kind, p.target);
  if (!hit) return p.kind === 'entry' && local.primaryMissing ? { state: 'missing', note: NO_BOOK_NOTE(local.primaryMissing) } : { state: 'missing' };
  if (p.kind === 'entry' && isBookStamp(hit.obj.name)) return { state: 'missing', note: 'Đây là dấu phiên bản Sổ Thế Giới để trang khai cuộc nhận diện phiên bản, tác phẩm không thể thay thế hoặc tắt, sẽ bỏ qua' };
  if (p.kind === 'script' && ownScriptId && hit.obj.id === ownScriptId) {
    return { state: 'missing', note: 'Đây là chính kịch bản "Workshop Sáng Tạo Đấu La": để luôn gỡ được, nó không thể bị tác phẩm thay thế hoặc vô hiệu hóa, sẽ bỏ qua' };
  }
  const owner = topOwner(state.records, hit.locKey);
  if (owner && owner.record.workId !== work.id) {
    return { state: 'taken', note: `Đã bị 《${owner.record.title}》 ${OP_LABEL[owner.item.op] ?? 'sửa'}, nhập vào sẽ đè lên trên nó; khi gỡ sẽ khôi phục theo thứ tự trước sau`, hit };
  }
  if (owner) return { state: 'ready', note: 'Bản cũ bạn đã cài từng sửa mục này, sẽ gỡ bản cũ trước rồi mới cài', hit };
  if (p.op === 'disable') {
    if (hit.obj.enabled === false) return { state: 'same', note: 'Ở máy bạn đã vô hiệu hóa rồi, sẽ bỏ qua', hit };
  } else if (hit.hash === p.hash) {
    return { state: 'same', note: 'Giống với bản ở máy bạn, sẽ bỏ qua', hit };
  }
  if (hit.hash !== p.target.hash) {
    if (hit.how === 'uid') return { state: 'modified', note: `Tìm theo mã số mục được "${nameOf('entry', hit.obj)}", không giống bản gốc; nhập vào sẽ ghi đè lên nó (khi gỡ sẽ khôi phục)`, hit };
    return { state: 'modified', hit };
  }
  return { state: 'ready', hit };
}

function checkWork(w) {
  if (!w || typeof w !== 'object' || !WORK_ID.test(String(w.id ?? ''))) throw new EntryError('Dữ liệu tác phẩm không đúng', 'bad-payload');
  const version = Number(w.version);
  if (!Number.isInteger(version) || version < 1) throw new EntryError('Số phiên bản tác phẩm không đúng', 'bad-payload');
  return {
    id: String(w.id),
    title: oneLine(w.title, 80) || 'Tác phẩm chưa đặt tên',
    author: { id: oneLine(w.author?.id, 40), name: oneLine(w.author?.name, 60) },
    version,
    wbMode: w.wbMode === 'separate' ? 'separate' : 'merge',
    bookName: oneLine(w.bookName, 60) || null,
  };
}

function checkParts(list) {
  if (!Array.isArray(list) || !list.length || list.length > MAX_PARTS) throw new EntryError('Nội dung tác phẩm không đúng', 'bad-payload');
  const ids = new Set();
  return list.map(p => {
    if (!p || typeof p !== 'object' || !Number.isInteger(p.id) || ids.has(p.id) || !KINDS.includes(p.kind) || !KIND_OPS[p.kind].includes(p.op)) {
      throw new EntryError('Có một mục trong tác phẩm sai định dạng', 'bad-payload');
    }
    if (p.op !== 'disable' && !HASH.test(String(p.hash))) throw new EntryError('Có một mục trong tác phẩm thiếu mã kiểm tra', 'bad-payload');
    if (p.kind === 'avatar' && (typeof p.key !== 'string' || !p.key.includes('|'))) throw new EntryError('Có một ảnh đại diện trong tác phẩm thiếu tên nhân vật', 'bad-payload');
    ids.add(p.id);
    let target = null;
    if (p.op !== 'add') {
      const t = p.target;
      if (!t || typeof t !== 'object' || typeof t.key !== 'string' || !t.key) throw new EntryError('Có một mục trong tác phẩm thiếu mục tiêu thay thế', 'bad-payload');
      target = { key: t.key, alt: t.alt == null ? null : String(t.alt), name: oneLine(t.name, LIMITS.name) || t.key, hash: HASH.test(String(t.hash)) ? t.hash : null };
    }
    return {
      id: p.id,
      kind: p.kind,
      op: p.op,
      name: oneLine(p.name, LIMITS.name) || KIND_LABEL[p.kind],
      target,
      hash: p.op === 'disable' ? null : p.hash,
      ...(p.kind === 'avatar' ? { key: oneLine(p.key, 80) } : {}),
    };
  });
}

function uniqueBookName(existing, base) {
  const clean = oneLine(base, 60).replace(/[\\/:*?"<>|]/g, '_') || 'Tác phẩm Workshop Sáng Tạo';
  const taken = new Set([...existing, BACKUP_BOOK]);
  if (!taken.has(clean)) return clean;
  for (let i = 2; i < 1000; i++) {
    const name = `${clean} (${i})`;
    if (!taken.has(name)) return name;
  }
  return `${clean} ${randomHex(3)}`;
}

async function dropEmptyBook(tv, name) {
  if (!tv.bookNames().includes(name)) return true;
  if ((await tv.getBook(name)).length) return false;
  const cb = tv.charBooks() ?? {};
  if ((cb.additional ?? []).includes(name)) await tv.rebindBooks({ primary: cb.primary ?? null, additional: cb.additional.filter(n => n !== name) });
  await tv.deleteBook(name);
  return true;
}

const groupBy = (list, keyOf) => {
  const m = new Map();
  for (const x of list) {
    const k = keyOf(x);
    if (!m.has(k)) m.set(k, []);
    m.get(k).push(x);
  }
  return m;
};

async function guard(steps, write) {
  try {
    await write();
  } catch (err) {
    for (const s of steps) {
      s.ok = false;
      s.it.fail ??= `Ghi thất bại: ${err?.message || err}`;
    }
  }
}

async function removeAvatars(tv, rec) {
  if (!rec.items.some(it => it.kind === 'avatar')) return [];
  const mine = r => r['Tác phẩm'] === rec.workId && r['Nhân vật'] === rec.charId;
  let gone = [];
  const left = await writeAvatarRows(tv, rows => {
    gone = rows.filter(mine);
    return rows.filter(r => !mine(r));
  });
  const still = new Set(left.map(r => r.src));
  const problems = [];
  for (const src of new Set(gone.map(r => r.src))) {
    if (still.has(src)) continue;
    try {
      await tv.deleteImage(src);
    } catch {
      problems.push(`Ảnh đại diện ${src.split('/').pop()} không xóa được khỏi Tửu Quán (không ảnh hưởng việc sử dụng, có thể vào user/images/${AVATAR_DIR} của Tửu Quán để xóa thủ công)`);
    }
  }
  return problems;
}

async function removeLucks(tv, rec) {
  if (!rec.items.some(it => it.kind === 'luck')) return [];
  const mine = r => (r['Tác phẩm'] ?? r.作品) === rec.workId && (r['Nhân vật'] ?? r.角色) === rec.charId;
  await writeLuckRows(tv, rows => rows.filter(r => !mine(r)));
  return [];
}

async function removeSouls(tv, rec) {
  if (!rec.items.some(it => it.kind === 'soul')) return [];
  const mine = r => (r['Tác phẩm'] ?? r.作品) === rec.workId && (r['Nhân vật'] ?? r.角色) === rec.charId;
  await writeSoulRows(tv, rows => rows.filter(r => !mine(r)));
  return [];
}

const keepSwitch = (data, from) => (from && typeof from.enabled === 'boolean' ? { ...data, enabled: from.enabled } : data);

function mergeRestore(lower, upper) {
  if (lower === 'remove') return 'remove';
  const content = [lower, upper].some(r => r === 'content' || r === 'all');
  const sw = [lower, upper].some(r => r === 'enabled' || r === 'all');
  return content && sw ? 'all' : content ? 'content' : 'enabled';
}

async function decide(kind, it, cur, bk) {
  const curHash = cur == null ? null : await hashOf(kind, cur);
  const label = it.target?.name ?? it.name;
  if (it.restore === 'remove') {
    if (cur == null) return { act: 'keep' };
    if (curHash === it.hash) return { act: 'remove' };
    return { act: 'retire', note: `“${it.name}” sau khi cài bạn đã sửa nên không xóa: đã đổi tên thành “${retireName(it.name)}” và tắt đi` };
  }
  if (!bk) return { act: 'keep', note: `Không tìm thấy bản sao lưu của “${label}”, chưa khôi phục được` };
  const switchBack = () => ({ ...cur, enabled: bk.data?.enabled !== false });
  if (it.restore === 'enabled') {
    if (cur == null) return { act: 'keep' };
    return { act: 'set', value: switchBack() };
  }
  const all = it.restore === 'all';
  if (cur == null) return { act: 'add', value: bk.data, note: `Bản gốc “${label}” trước đó đã bị xóa, đã thêm lại nguyên vẹn` };
  if (curHash === (await hashOf(kind, bk.data))) return all ? { act: 'set', value: switchBack() } : { act: 'keep' };
  const value = all ? bk.data : keepSwitch(bk.data, cur);
  if (curHash === it.hash) return { act: 'set', value };
  return { act: 'set', value, copy: true, note: `“${label}” sau khi cài bạn đã sửa: phiên bản của bạn đã được lưu riêng thành “${retireName(nameOf(kind, cur))}” (đã tắt), bản gốc đã được khôi phục` };
}

function createCore({ tv, confirm, saves = null, changed = () => {} }) {
  let busy = false;
  const exclusive = async fn => {
    if (busy) throw new EntryError('Lần nhập hoặc gỡ trước chưa làm xong, vui lòng đợi một chút', 'busy');
    busy = true;
    try {
      return await fn();
    } finally {
      busy = false;
    }
  };
  const ownScriptId = () => tv.scriptId();

  async function statesFor(local, state, work, parts) {
    const mine = findRecord(state, work.id, local.charId);
    const mineKeys = new Set(mine ? mine.items.map(it => it.locKey).filter(Boolean) : []);
    const own = ownScriptId();
    const out = new Map();
    const saveParts = parts.filter(p => p.kind === 'save');
    const savesNote = saveParts.length ? saveRoom(work, saveParts.length) : null;
    for (const p of parts) out.set(p.id, p.kind === 'save' ? savesNote : await partState(local, state, work, mineKeys, own, p));
    return { mine, states: out };
  }

  function saveRoom(work, count) {
    if (!saves) return { state: 'missing', note: 'Không tìm thấy tính năng bản lưu khai cuộc, bản lưu sẽ bỏ qua' };
    const rest = saves.list().filter(x => !(x['Nguồn gốc'] && x['Nguồn gốc']['Tác phẩm'] === work.id)).length;
    if (rest + count > saves.LIMIT) return { state: 'missing', note: `Bản lưu đầy rồi (hiện có ${rest} bản, tối đa ${saves.LIMIT} bản): vào "Đọc bản lưu" ở trang khai cuộc xóa bớt vài bản trước, lần này bản lưu sẽ bỏ qua` };
    return { state: 'ready', note: 'Sẽ xuất hiện trong "Đọc bản lưu" ở trang khai cuộc' };
  }

  async function hello() {
    const v = tv.version();
    let character = null;
    let target = false;
    try {
      const local = new Local(tv);
      character = { name: local.charName };
      target = await isTarget(local);
    } catch {
    }
    return { entryVersion: ENTRY_VERSION, st: v.st, th: v.th, character, isTarget: target, records: readState(tv).records.length };
  }

  async function preflight(input) {
    const work = checkWork(input?.work);
    const parts = checkParts(input?.parts);
    const local = new Local(tv);
    const state = readState(tv);
    const { mine, states } = await statesFor(local, state, work, parts);
    const out = {};
    for (const [id, s] of states) out[id] = s.note ? { state: s.state, note: s.note } : { state: s.state };
    return { character: { name: local.charName }, record: mine ? { version: mine.version } : null, parts: out, primaryBook: local.primary, isTarget: await isTarget(local) };
  }

  const recordRow = r => ({
    workId: r.workId,
    title: r.title,
    author: r.author?.name ?? '',
    version: r.version,
    importedAt: r.importedAt,
    character: r.charName,
    parts: r.items.length,
    failed: r.failed?.length ?? 0,
    status: r.status,
    partIds: r.items.map(it => it.partId).filter(Number.isInteger),
    picks: r.items.map(it => ({ kind: it.kind, name: it.name })),
  });

  function records() {
    return { items: readState(tv).records.map(recordRow) };
  }

  async function recordsHealth() {
    const state = readState(tv);
    let local = null;
    try {
      local = new Local(tv);
    } catch {
    }
    const ids = tv.charIds?.() ?? null;
    const items = [];
    for (const r of state.records) {
      const here = Boolean(local && r.charId === local.charId);
      let health = null;
      if (here) {
        const h = await recordHealth(local, r);
        health = { tracked: h.tracked, ok: h.ok, changed: h.changed, lost: h.lost, stale: h.stale };
      }
      items.push({ ...recordRow(r), here, health, orphan: !here && Array.isArray(ids) && !ids.includes(r.charId) });
    }
    return { items, character: local ? { name: local.charName, isTarget: await isTarget(local) } : null };
  }

  async function forgetOrphan(rec, state) {
    const problems = [];
    problems.push(...(await removeAvatars(tv, rec)));
    problems.push(...(await removeLucks(tv, rec)));
    problems.push(...(await removeSouls(tv, rec)));
    const shared = state.records.some(r => r !== rec && r.workId === rec.workId);
    if (rec.items.some(it => it.kind === 'save') && saves && !shared) {
      const r = await saves.removeByWork(rec.workId);
      if (!r.ok) problems.push(`Bản lưu chưa xóa được: ${r.error}`);
    }
    state.records = state.records.filter(r => r !== rec);
    await writeState(tv, state);
    const still = new Set(state.records.flatMap(r => r.items.map(it => it.backup)).filter(Boolean));
    try {
      await deleteBackups(tv, new Set(rec.items.map(it => it.backup).filter(b => b && !still.has(b))));
    } catch (err) {
      console.warn('[Công Xưởng Sáng Tạo Đấu La] Dọn dẹp bản sao lưu thất bại', err);
    }
    return problems;
  }

  async function uninstallRecord(workId, charId, { repair = false } = {}) {
    const local = new Local(tv);
    if (charId !== local.charId) throw new EntryError('Hãy chuyển sang nhân vật đã cài tác phẩm này rồi mới gỡ', 'other-character');
    const state = readState(tv);
    const idx = state.records.findIndex(r => r.workId === workId && r.charId === charId);
    if (idx < 0) return { problems: [] };
    const rec = state.records[idx];
    const later = state.records.slice(idx + 1);
    const problems = [];
    const dropBackups = new Set();
    const own = [];
    const health = await recordHealth(local, rec);
    const skip = skipOf(health, repair);
    const gone = [];

    for (const it of rec.items) {
      let upper = null;
      if (it.locKey) {
        for (const r of later) {
          upper = r.items.find(x => x.locKey === it.locKey) ?? null;
          if (upper) break;
        }
      }
      if (upper) {
        if (upper.backup) dropBackups.add(upper.backup);
        upper.backup = it.backup;
        upper.restore = mergeRestore(it.restore, upper.restore);
        continue;
      }
      if (skip.has(it)) {
        gone.push(it);
        if (it.backup) dropBackups.add(it.backup);
        continue;
      }
      own.push(it);
      if (it.backup) dropBackups.add(it.backup);
    }
    if (gone.length) {
      const names = gone.slice(0, 4).map(it => `"${it.name}"`).join(', ') + (gone.length > 4 ? ` v.v. (${gone.length} mục)` : '');
      problems.push(
        health.stale || repair
          ? `${names} đã bị thẻ mới ghi đè: giữ nguyên bản mới, không khôi phục bản cũ đè lên`
          : `${names} không còn tìm thấy trong Tửu Quán (hoặc vị trí đó đã đổi sang mục khác), giữ nguyên không đụng tới`,
      );
    }
    const backups = await readBackups(tv, new Set(own.map(it => it.backup).filter(Boolean)));

    problems.push(...(await removeAvatars(tv, rec)));
    problems.push(...(await removeLucks(tv, rec)));
    problems.push(...(await removeSouls(tv, rec)));
    if (rec.items.some(it => it.kind === 'save')) {
      if (!saves) problems.push('Không tìm thấy tính năng bản lưu khai cuộc, bản lưu do tác phẩm này cài chưa xóa được');
      else {
        const r = await saves.removeByWork(rec.workId);
        if (!r.ok) problems.push(`Bản lưu chưa xóa được: ${r.error}`);
      }
    }
    for (const [book, items] of groupBy(own.filter(it => it.kind === 'entry' && it.loc), it => it.loc.book)) {
      if (!tv.bookNames().includes(book)) {
        problems.push(`Sổ Thế Giới "${book}" đã biến mất, ${items.length} mục bên trong không thể khôi phục`);
        continue;
      }
      await tv.updateBook(book, async entries => {
        const drop = new Set();
        const extra = [];
        for (const it of items) {
          const i = entries.findIndex(e => e.uid === it.loc.uid);
          const cur = i >= 0 ? entries[i] : null;
          const d = await decide('entry', it, cur, backups.get(it.backup));
          if (d.note) problems.push(d.note);
          if (d.act === 'remove') drop.add(cur);
          else if (d.act === 'retire') entries[i] = { ...cur, name: retireName(cur.name), enabled: false };
          else if (d.act === 'add') extra.push({ ...d.value });
          else if (d.act === 'set') {
            if (d.copy) extra.push({ ...cur, uid: undefined, name: retireName(cur.name), enabled: false });
            entries[i] = { ...d.value, uid: cur.uid };
          }
        }
        return entries.filter(e => !drop.has(e)).concat(extra);
      });
    }

    if (rec.createdBook && rec.book && !(await dropEmptyBook(tv, rec.book))) {
      problems.push(`Trong Sổ Thế Giới "${rec.book}" vẫn còn mục bạn tự thêm hoặc tự sửa, nên giữ lại không xóa`);
    }

    const regexItems = own.filter(it => it.kind === 'regex' && it.loc);
    if (regexItems.length) {
      await tv.updateRegexes(async list => {
        const drop = new Set();
        const extra = [];
        const ids = new Set(list.map(r => r.id));
        for (const it of regexItems) {
          const i = list.findIndex(r => r.id === it.loc.id);
          const cur = i >= 0 ? list[i] : null;
          const d = await decide('regex', it, cur, backups.get(it.backup));
          if (d.note) problems.push(d.note);
          if (d.act === 'remove') drop.add(cur);
          else if (d.act === 'retire') list[i] = { ...cur, script_name: retireName(cur.script_name), enabled: false };
          else if (d.act === 'add') extra.push({ ...d.value, id: ids.has(d.value.id) ? uuid() : d.value.id });
          else if (d.act === 'set') {
            if (d.copy) extra.push({ ...cur, id: uuid(), script_name: retireName(cur.script_name), enabled: false });
            list[i] = { ...d.value, id: cur.id };
          }
        }
        return list.filter(r => !drop.has(r)).concat(extra);
      });
    }

    const scriptItems = own.filter(it => it.kind === 'script' && it.loc);
    if (scriptItems.length) {
      await tv.updateScripts(async trees => {
        const drop = new Set();
        const extra = [];
        const ids = new Set(flatScripts(trees).map(s => s.id));
        for (const it of scriptItems) {
          const slot = scriptSlot(trees, it.loc.id);
          const cur = slot ? slot.list[slot.i] : null;
          const d = await decide('script', it, cur, backups.get(it.backup));
          if (d.note) problems.push(d.note);
          if (d.act === 'remove') drop.add(cur);
          else if (d.act === 'retire') slot.list[slot.i] = { ...cur, name: retireName(cur.name), enabled: false };
          else if (d.act === 'add') extra.push({ ...d.value, id: ids.has(d.value.id) ? uuid() : d.value.id });
          else if (d.act === 'set') {
            if (d.copy) extra.push({ ...cur, id: uuid(), name: retireName(cur.name), enabled: false });
            slot.list[slot.i] = { ...d.value, id: cur.id };
          }
        }
        const prune = list => list.filter(s => !drop.has(s)).map(t => (t?.type === 'folder' && Array.isArray(t.scripts) ? { ...t, scripts: prune(t.scripts) } : t));
        return prune(trees).concat(extra);
      });
    }

    state.records.splice(idx, 1);
    await writeState(tv, state);
    try {
      await deleteBackups(tv, dropBackups);
    } catch (err) {
      console.warn('[Công Xưởng Sáng Tạo Đấu La] Dọn dẹp bản sao lưu thất bại', err);
    }
    return { problems };
  }

  async function prepareImport(input) {
    const work = checkWork(input?.payload?.work);
    const parts = checkParts(input?.payload?.parts);
    const raw = new Map(input.payload.parts.map(p => [p.id, p]));
    const chosen = new Set((Array.isArray(input.selected) ? input.selected : []).map(Number).filter(Number.isInteger));
    const picked = parts.filter(p => chosen.has(p.id));
    if (!picked.length) throw new EntryError('Chưa chọn mục nào', 'empty');

    const images = input.payload.images && typeof input.payload.images === 'object' ? input.payload.images : {};
    for (const p of picked) {
      if (p.op === 'disable') continue;
      let data;
      try {
        data = normalizePart(p.kind, raw.get(p.id).data, p.key);
      } catch (err) {
        if (err instanceof PartError) throw new EntryError(`"${p.name}" sai định dạng: ${err.message}`, 'bad-payload');
        throw err;
      }
      if (p.kind !== 'avatar' && (await sha256Hex(hashInput(p.kind, data))) !== p.hash) {
        throw new EntryError(`Nội dung và mã kiểm tra của "${p.name}" không khớp, đã dừng nhập, chưa thay đổi gì`, 'bad-payload');
      }
      if (p.kind === 'avatar') {
        const { rawName, rawVar, imgHash } = getAvatarFields(data, p.key);
        if (`${rawName}|${rawVar}` !== p.key) throw new EntryError(`Tên nhân vật của ảnh đại diện "${p.name}" không khớp, đã dừng nhập`, 'bad-payload');
        let bytes;
        try {
          bytes = bytesOf(images[imgHash]);
        } catch {
          bytes = null;
        }
        if (!bytes?.length || hexOf(sha256Bytes(bytes)) !== imgHash) throw new EntryError(`Hình ảnh của ảnh đại diện "${p.name}" bị thiếu hoặc không khớp, đã dừng nhập, chưa thay đổi gì`, 'bad-payload');
      }
      p.data = data;
      p.code = analyzeCode(p.kind, data);
      if (p.kind === 'script') p.core = isCoreScript(data.name) || isCoreScript(p.target?.name);
    }
    for (const p of picked) if (p.kind === 'script' && p.op === 'disable') p.core = isCoreScript(p.target?.name);
    if (picked.some(p => p.kind === 'entry' && isManagedExtEntry(p.data?.name ?? p.name))) {
      work.wbMode = 'merge';
      work.bookName = null;
    }
    return { work, picked, images };
  }

  const bookOf = (work, local) => (work.wbMode === 'separate' ? { mode: 'separate', name: work.bookName || work.title } : { mode: 'merge', name: local.primary });
  const importItems = (picked, states) =>
    picked.map(p => ({
      name: p.name,
      kind: p.kind,
      op: p.op,
      target: p.target?.name ?? null,
      state: states.get(p.id).state,
      note: states.get(p.id).note ?? null,
      code: p.code ?? { flag: 'none', urls: [], hiddenChars: false },
      core: !!p.core,
    }));

  async function importWork(input, progress = () => {}) {
    return exclusive(async () => {
      const prep = await prepareImport(input);
      const local = new Local(tv);
      const { mine, states } = await statesFor(local, readState(tv), prep.work, prep.picked);
      const ok = await confirm({
        type: 'import',
        work: prep.work,
        character: local.charName,
        book: bookOf(prep.work, local),
        existing: mine ? { version: mine.version } : null,
        items: importItems(prep.picked, states),
      });
      if (!ok) throw new EntryError('Đã hủy nhập trong Tửu Quán', 'cancelled');
      progress('writing');
      return applyImport(prep, { repair: input?.repair === true });
    });
  }

  async function applyImport({ work, picked, images }, { repair = false, orphans = [] } = {}) {
    const problems = [];
    let local = new Local(tv);
    let state;
    for (const rec of orphans) {
      const cur = readState(tv);
      const same = cur.records.find(r => r.workId === rec.workId && r.charId === rec.charId);
      if (same) problems.push(...(await forgetOrphan(same, cur)));
    }
    state = readState(tv);
    const mine = findRecord(state, work.id, local.charId);
    if (mine) {
      problems.push(...(await uninstallRecord(mine.workId, mine.charId, { repair })).problems);
      local = new Local(tv);
      state = readState(tv);
    }
    const { states } = await statesFor(local, state, work, picked);

    const steps = [];
    let skipped = 0;
    for (const p of picked) {
      const s = states.get(p.id);
      if (s.state === 'missing' || s.state === 'same') skipped++;
      else steps.push({ p, hit: s.hit ?? null });
    }
    if (!steps.length) {
      if (mine) notify(mine.items.map(it => it.kind));
      return { applied: 0, skipped, failed: [], record: null, problems };
    }

    const backups = [];
    const record = {
      workId: work.id,
      title: work.title,
      author: work.author,
      version: work.version,
      importedAt: Date.now(),
      charId: local.charId,
      charName: local.charName,
      cardVer: await local.version(),
      wbMode: work.wbMode,
      book: null,
      createdBook: false,
      status: 'applying',
      items: [],
      failed: [],
    };
      for (const s of steps) {
        const { p, hit } = s;
        const backup = hit ? randomHex(6) : null;
        if (backup) backups.push({ id: backup, kind: p.kind, name: p.target.name, data: plain(hit.obj) });
        s.it = {
          partId: p.id,
          kind: p.kind,
          op: p.op,
          name: p.name,
          target: p.target ? { key: p.target.key, name: p.target.name } : null,
          loc: hit ? hit.loc : null,
          locKey: hit ? hit.locKey : null,
          hash: p.op === 'disable' ? hit.hash : p.hash,
          backup,
          restore: p.op === 'add' ? 'remove' : p.op === 'replace' ? 'content' : 'enabled',
          done: false,
        };
        record.items.push(s.it);
      }
      await writeBackups(tv, backups);
      state.records.push(record);
      await writeState(tv, state);

      const entryMods = steps.filter(s => s.p.kind === 'entry' && s.p.op !== 'add');
      if (entryMods.length) {
        await guard(entryMods, () =>
          tv.updateBook(local.primary, async entries => {
            for (const s of entryMods) {
              const i = entries.findIndex(e => e.uid === s.hit.loc.uid);
              if (i < 0 || (await hashOf('entry', entries[i])) !== s.hit.hash) {
                s.it.fail = CHANGED;
                continue;
              }
              const cur = entries[i];
              entries[i] = s.p.op === 'replace' ? keepSwitch({ ...s.p.data, uid: cur.uid, ...(cur.extra ? { extra: cur.extra } : {}) }, cur) : { ...cur, enabled: false };
              s.ok = true;
            }
            return entries;
          }),
        );
      }

      const entryAdds = steps.filter(s => s.p.kind === 'entry' && s.p.op === 'add');
      if (entryAdds.length) {
        await guard(entryAdds, async () => {
          let book = local.primary;
          if (work.wbMode === 'separate') {
            book = uniqueBookName(tv.bookNames(), work.bookName || work.title);
            await tv.createBook(book);
            record.createdBook = true;
          }
          record.book = book;
          await writeState(tv, state);
          const { new_entries: added } = await tv.addEntries(
            book,
            entryAdds.map(s => s.p.data),
          );
          entryAdds.forEach((s, k) => {
            const uid = added?.[k]?.uid;
            if (uid == null) return;
            s.it.loc = { book, uid };
            s.it.locKey = entryKey(book, uid);
            s.ok = true;
          });
        });
        if (record.createdBook && entryAdds.some(s => s.ok)) {
          try {
            const cb = tv.charBooks() ?? {};
            await tv.rebindBooks({ primary: cb.primary ?? null, additional: [...(cb.additional ?? []).filter(n => n !== record.book), record.book] });
          } catch (err) {
            problems.push(`Sổ Thế Giới mới "${record.book}" chưa gắn được vào nhân vật (${err?.message || err}), vui lòng tự thêm trong cài đặt Sổ Thế Giới của nhân vật`);
          }
        } else if (record.createdBook) {
          await dropEmptyBook(tv, record.book);
          record.createdBook = false;
        }
      }

      const regexSteps = steps.filter(s => s.p.kind === 'regex');
      if (regexSteps.length) {
        await guard(regexSteps, () =>
          tv.updateRegexes(async list => {
            const ids = new Set(list.map(r => r.id));
            for (const s of regexSteps) {
              if (s.p.op === 'add') {
                const id = !s.p.data.id || ids.has(s.p.data.id) ? uuid() : s.p.data.id;
                ids.add(id);
                list.push({ ...s.p.data, id });
                s.it.loc = { id };
                s.it.locKey = charKey(local.charId, 'regex', id);
                s.ok = true;
                continue;
              }
              const i = list.findIndex(r => r.id === s.hit.loc.id);
              if (i < 0 || (await hashOf('regex', list[i])) !== s.hit.hash) {
                s.it.fail = CHANGED;
                continue;
              }
              list[i] = s.p.op === 'replace' ? keepSwitch({ ...s.p.data, id: list[i].id }, list[i]) : { ...list[i], enabled: false };
              s.ok = true;
            }
            return list;
          }),
        );
      }

      const avatarSteps = steps.filter(s => s.p.kind === 'avatar');
      if (avatarSteps.length) {
        const srcOf = new Map();
        const hashOfAvatar = s => getAvatarFields(s.p.data, s.p.key).imgHash;
        for (const hash of new Set(avatarSteps.map(hashOfAvatar))) {
          try {
            srcOf.set(hash, await tv.uploadImage(AVATAR_DIR, hash, images[hash]));
          } catch (err) {
            for (const s of avatarSteps) if (hashOfAvatar(s) === hash) s.it.fail = `Không lưu được hình ảnh vào Tửu Quán: ${err?.message || err}`;
          }
        }
        const ready = avatarSteps.filter(s => srcOf.has(hashOfAvatar(s)));
        if (ready.length) {
          const translatedMap = new Map();
          for (const s of ready) {
            const { rawName, rawVar } = getAvatarFields(s.p.data, s.p.key);
            translatedMap.set(s, await translateAvatarMetaAsync(rawName, rawVar));
          }
          await guard(ready, () =>
            writeAvatarRows(tv, rows => {
              const keep = rows.filter(r => !(r['Tác phẩm'] === work.id && r['Nhân vật'] === local.charId));
              const add = ready.map(s => {
                const { imgHash } = getAvatarFields(s.p.data, s.p.key);
                const vn = translatedMap.get(s);
                s.it.loc = { key: vn.key };
                s.it.src = srcOf.get(imgHash);
                s.ok = true;
                return {
                  key: vn.key,
                  "Họ tên đầy đủ": vn.name,
                  "Biến thể": vn.variant,
                  "Ảnh": imgHash,
                  src: srcOf.get(imgHash),
                  "Tác phẩm": work.id,
                  "Tên tác phẩm": work.title,
                  "Nhân vật": local.charId,
                };
              });
              return keep.concat(add);
            }),
          );
        }
      }

      const luckSteps = steps.filter(s => s.p.kind === 'luck');
      if (luckSteps.length) {
        await guard(luckSteps, () =>
          writeLuckRows(tv, rows => {
            const keep = rows.filter(r => !((r['Tác phẩm'] ?? r.作品) === work.id && (r['Nhân vật'] ?? r.角色) === local.charId));
            const add = luckSteps.map((s, ord) => {
              const key = `${work.id}:${ord}`;
              s.it.loc = { key };
              s.ok = true;
              return {
                key,
                "Tên gói": s.p.data['Tên gói'] ?? s.p.data.包名,
                "Từ khóa": s.p.data['Từ khóa'] ?? s.p.data.词条,
                "Tác phẩm": work.id,
                "Tên tác phẩm": work.title,
                "Phiên bản": work.version,
                "Nhân vật": local.charId,
              };
            });
            return keep.concat(add);
          }),
        );
      }

      const soulSteps = steps.filter(s => s.p.kind === 'soul');
      if (soulSteps.length) {
        await guard(soulSteps, () =>
          writeSoulRows(tv, rows => {
            const keep = rows.filter(r => !((r['Tác phẩm'] ?? r.作品) === work.id && (r['Nhân vật'] ?? r.角色) === local.charId));
            const add = soulSteps.map((s, ord) => {
              const key = `${work.id}:soul:${ord}`;
              s.it.loc = { key };
              s.ok = true;
              return {
                key,
                "Tên gói": s.p.data['Tên gói'] ?? s.p.data.包名,
                "Võ hồn": s.p.data['Võ hồn'] ?? s.p.data.武魂,
                "Tác phẩm": work.id,
                "Tên tác phẩm": work.title,
                "Phiên bản": work.version,
                "Nhân vật": local.charId,
              };
            });
            return keep.concat(add);
          }),
        );
      }

      const saveSteps = steps.filter(s => s.p.kind === 'save');
      if (saveSteps.length) {
        await guard(saveSteps, async () => {
          const r = await saves.addFromWork(
            { id: work.id, title: work.title, version: work.version },
            saveSteps.map(s => ({ "Tên": s.p.data['Tên'], "Bản nháp": s.p.data['Bản nháp'] })),
          );
          if (!r.ok) throw new Error(r.error);
          saveSteps.forEach((s, k) => {
            s.it.loc = { id: r.ids[k] };
            s.ok = true;
          });
        });
      }

      const scriptSteps = steps.filter(s => s.p.kind === 'script');
      if (scriptSteps.length) {
        await guard(scriptSteps, () =>
          tv.updateScripts(async trees => {
            const ids = new Set(flatScripts(trees).map(x => x.id));
            for (const s of scriptSteps) {
              if (s.p.op === 'add') {
                const id = !s.p.data.id || ids.has(s.p.data.id) ? uuid() : s.p.data.id;
                ids.add(id);
                trees.push({ ...s.p.data, id });
                s.it.loc = { id };
                s.it.locKey = charKey(local.charId, 'script', id);
                s.ok = true;
                continue;
              }
              const slot = scriptSlot(trees, s.hit.loc.id);
              if (!slot || (await hashOf('script', slot.list[slot.i])) !== s.hit.hash) {
                s.it.fail = CHANGED;
                continue;
              }
              const cur = slot.list[slot.i];
              slot.list[slot.i] = s.p.op === 'replace' ? keepSwitch({ ...s.p.data, id: cur.id }, cur) : { ...cur, enabled: false };
              s.ok = true;
            }
            return trees;
          }),
        );
      }

      const after = new Local(tv);
      const savedIds = saveSteps.length && saves ? new Set(saves.list().filter(x => x['Nguồn gốc']?.['Tác phẩm'] === work.id).map(x => x.id)) : new Set();
      for (const s of steps) {
        if (!s.ok || s.it.fail) continue;
        if (s.p.kind === 'avatar' || s.p.kind === 'save' || s.p.kind === 'luck' || s.p.kind === 'soul') {
          const there =
            s.p.kind === 'avatar'
              ? after.avatarRows().some(r => r.key === s.it.loc.key && r['Tác phẩm'] === work.id && r['Nhân vật'] === local.charId)
              : s.p.kind === 'luck'
                ? after.luckRows().some(r => r.key === s.it.loc.key && (r['Tác phẩm'] ?? r.作品) === work.id && (r['Nhân vật'] ?? r.角色) === local.charId)
                : s.p.kind === 'soul'
                  ? after.soulRows().some(r => r.key === s.it.loc.key && (r['Tác phẩm'] ?? r.作品) === work.id && (r['Nhân vật'] ?? r.角色) === local.charId)
                  : savedIds.has(s.it.loc.id);
          if (there) s.it.done = true;
          else s.it.fail = 'Sau khi ghi không tìm thấy, có thể ghi chưa thành công';
          continue;
        }
        const live = await liveAt(after, s.it);
        if (!live) {
          s.it.fail = 'Sau khi ghi không tìm thấy, có thể ghi chưa thành công';
          continue;
        }
        s.it.hash = live.hash;
        s.it.done = true;
      }

      const failed = record.items.filter(it => !it.done).map(it => ({ name: it.name, reason: it.fail || 'Chưa ghi được vào' }));
      const unused = new Set(record.items.filter(it => !it.done && it.backup).map(it => it.backup));
      record.items = record.items.filter(it => it.done);
      for (const it of record.items) delete it.fail;
      record.failed = failed;
      if (record.items.length) {
        record.status = 'ok';
      } else {
        state.records = state.records.filter(r => r !== record);
        if (record.createdBook) await dropEmptyBook(tv, record.book);
        if (avatarSteps.some(s => s.ok)) problems.push(...(await removeAvatars(tv, { workId: work.id, charId: local.charId, items: [{ kind: 'avatar' }] })));
        if (luckSteps.some(s => s.ok)) await removeLucks(tv, { workId: work.id, charId: local.charId, items: [{ kind: 'luck' }] });
        if (soulSteps.some(s => s.ok)) await removeSouls(tv, { workId: work.id, charId: local.charId, items: [{ kind: 'soul' }] });
        if (saveSteps.some(s => s.ok)) await saves.removeByWork(work.id);
      }
      await writeState(tv, state);
      try {
        await deleteBackups(tv, unused);
      } catch (err) {
        console.warn('[Công Xưởng Sáng Tạo Đấu La] Dọn dẹp bản sao lưu thất bại', err);
      }
      notify(record.items.map(it => it.kind).concat(mine ? mine.items.map(it => it.kind) : []));
      return { applied: record.items.length, skipped, failed, record: record.items.length ? { version: record.version } : null, problems };
  }

  async function importMany(input, progress = () => {}) {
    return exclusive(async () => {
      const list = Array.isArray(input?.list) ? input.list : [];
      const title = oneLine(input?.title, 60) || '';
      if (!list.length || list.length > MAX_BATCH) throw new EntryError(`Mỗi lần chỉ cài lại tối đa 1~${MAX_BATCH} tác phẩm`, 'bad-payload');
      const preps = [];
      const seen = new Set();
      for (const one of list) {
        const prep = await prepareImport(one);
        if (seen.has(prep.work.id)) throw new EntryError('Cùng một tác phẩm xuất hiện hai lần', 'bad-payload');
        seen.add(prep.work.id);
        preps.push({ prep, repair: one?.repair === true });
      }
      const local = new Local(tv);
      const state = readState(tv);
      const ids = tv.charIds?.() ?? null;
      const works = [];
      for (const x of preps) {
        const { mine, states } = await statesFor(local, state, x.prep.work, x.prep.picked);
        const orphans = Array.isArray(ids) ? state.records.filter(r => r.workId === x.prep.work.id && r.charId !== local.charId && !ids.includes(r.charId)) : [];
        works.push({
          ...x,
          orphans,
          spec: {
            work: x.prep.work,
            book: bookOf(x.prep.work, local),
            existing: mine ? { version: mine.version } : null,
            repair: x.repair,
            orphans: orphans.map(r => r.charName),
            items: importItems(x.prep.picked, states),
          },
        });
      }
      const ok = await confirm({ type: 'batch', ...(title ? { title } : {}), character: local.charName, works: works.map(w => w.spec) });
      if (!ok) throw new EntryError(title ? 'Đã hủy nhập trong Tửu Quán' : 'Đã hủy cài đặt lại trong Tửu Quán', 'cancelled');
      progress('writing');
      const results = [];
      for (const w of works) {
        const head = { workId: w.prep.work.id, title: w.prep.work.title, version: w.prep.work.version };
        try {
          results.push({ ...head, ok: true, ...(await applyImport(w.prep, { repair: w.repair, orphans: w.orphans })) });
        } catch (err) {
          results.push({ ...head, ok: false, error: err?.message || String(err) });
        }
      }
      return { results };
    });
  }

  function notify(kinds) {
    const set = new Set(kinds);
    if (!set.size) return;
    try {
      changed(set);
    } catch (err) {
      console.warn('[Công Xưởng Sáng Tạo Đấu La] Thông báo cho script khác thất bại', err);
    }
  }

  async function uninstall(input, progress = () => {}) {
    return exclusive(async () => {
      const workId = String(input?.workId ?? '');
      const state = readState(tv);
      const charId = tv.charId();
      const candidates = state.records.filter(r => r.workId === workId);
      if (!candidates.length) throw new EntryError('Không tìm thấy bản ghi nhập của tác phẩm này', 'no-record');
      const rec = candidates.find(r => r.charId === charId) ?? candidates[0];
      if (rec.charId !== charId) throw new EntryError(`Tác phẩm này được cài trên nhân vật "${rec.charName}", vui lòng chuyển sang nhân vật đó rồi mới gỡ cài đặt`, 'other-character');
      const counts = {};
      const kinds = {};
      const allKinds = new Set();
      for (const it of rec.items) {
        allKinds.add(it.kind);
        if (it.kind === 'avatar' || it.kind === 'save' || it.kind === 'luck' || it.kind === 'soul') kinds[it.kind] = (kinds[it.kind] ?? 0) + 1;
        else counts[it.op] = (counts[it.op] ?? 0) + 1;
      }
      const ok = await confirm({
        type: 'uninstall',
        record: { title: rec.title, version: rec.version, author: rec.author?.name ?? '', character: rec.charName, counts, kinds, book: rec.createdBook ? rec.book : null },
      });
      if (!ok) throw new EntryError('Đã hủy gỡ cài đặt trong Tửu Quán', 'cancelled');
      progress('writing');
      const out = await uninstallRecord(rec.workId, rec.charId);
      notify([...allKinds]);
      return out;
    });
  }

  return { hello, preflight, importWork, importMany, uninstall, records, recordsHealth };
}
return { ENTRY_VERSION, KIND_LABEL, OP_LABEL, uuid, hashOf, createCore };
})();

// entry/src/ui.js
const m_entry_src_ui = (() => {
const { KIND_LABEL, OP_LABEL } = m_entry_src_core;
const CSS = `
:host{all:initial}
*{box-sizing:border-box;margin:0;padding:0}
button{font:inherit;color:inherit;background:none;border:0;cursor:pointer}
button:disabled{cursor:not-allowed}
:focus-visible{outline:2px solid var(--navy);outline-offset:2px}
.ov{--paper:#EFE8D6;--paper2:#F6F1E2;--paper3:#E6DEC8;--ink:#1D1B18;--ink2:#4A463E;--ink3:#7D776A;--navy:#1F3C63;--navy2:#2C5187;
  --rule:rgba(29,27,24,.85);--rule2:rgba(29,27,24,.28);--rule3:rgba(29,27,24,.14);--ok:#2E7D5B;--bad:#A3322B;--badbg:#F2DDD6;--warn:#94580A;--warnbg:#F3E6C8;
  --serif:"Noto Serif SC","Source Han Serif SC","Songti SC","STSong","SimSun",serif;--kai:"LXGW WenKai","KaiTi","STKaiti","Kaiti SC",var(--serif);
  --sans:system-ui,-apple-system,"PingFang SC","Microsoft YaHei","Noto Sans SC",sans-serif;--mono:ui-monospace,"SFMono-Regular",Consolas,monospace;--ease:cubic-bezier(.2,.7,.2,1);
  position:fixed;inset:0;height:100dvh;background:var(--paper);color:var(--ink);font:14.5px/1.7 var(--sans);-webkit-font-smoothing:antialiased;
  opacity:0;transition:opacity .3s var(--ease);overflow:hidden}
.ov.on{opacity:1}
.ov:not(.on){pointer-events:none}
iframe{position:absolute;inset:0;width:100%;height:100%;border:0;display:block;background:var(--paper);opacity:0;transition:opacity .45s var(--ease)}
.ov.live iframe{opacity:1}
.x{position:absolute;top:12px;right:14px;z-index:6;width:38px;height:38px;display:grid;place-items:center;border:1px solid var(--rule);background:var(--paper2);
  color:var(--ink2);font:400 22px/1 var(--serif);transition:color .2s,background-color .2s,transform .3s var(--ease)}
.x:hover{color:var(--paper2);background:var(--ink);transform:rotate(90deg)}
.ov.live .x{display:none}
.boot{position:absolute;inset:0;display:grid;place-items:center;text-align:center;transition:opacity .35s var(--ease)}
.ov.live .boot{opacity:0;pointer-events:none}
.boot .core{display:grid;justify-items:center;gap:16px}
.ring{width:112px;height:112px;position:relative}
.ring i{position:absolute;border-radius:50%;border:1px solid var(--rule2)}
.ring i:nth-child(1){inset:0}
.ring i:nth-child(2){inset:12px;border-color:var(--rule3)}
.ring i:nth-child(3){inset:0;border:2px solid transparent;border-top-color:var(--navy);animation:spin 1.4s linear infinite}
.ring i:nth-child(4){inset:12px;border:1px solid transparent;border-bottom-color:#A26E0C;animation:spin 2.2s linear infinite reverse}
.ring b{position:absolute;inset:40px;display:grid;place-items:center;background:var(--navy);color:var(--paper2);font:900 18px/1 var(--serif)}
.ring b::after{content:"Xưởng"}
@keyframes spin{to{transform:rotate(360deg)}}
.tag{font:600 12px/1 var(--serif);letter-spacing:.4em;color:var(--navy)}
.tag.dim{color:var(--ink3)}
.boot p{color:var(--ink2);font:15px/1.6 var(--kai);letter-spacing:.08em}
.caret::after{content:"……";animation:blink 1.2s steps(1) infinite;color:var(--navy)}
@keyframes blink{50%{opacity:0}}
.bar{width:200px;height:2px;background:var(--rule3);overflow:hidden}
.bar span{display:block;height:100%;width:40%;background:var(--navy);animation:slide 1.4s var(--ease) infinite}
@keyframes slide{from{transform:translateX(-110%)}to{transform:translateX(280%)}}

.local{position:absolute;inset:0;overflow:auto;padding:max(56px,8dvh) 16px 32px;display:none}
.ov.offline .local{display:block}
.ov.offline .boot{display:none}
.sheet{width:min(760px,100%);margin:0 auto}
.sheet h2{font:900 28px/1.3 var(--serif);letter-spacing:.12em;margin:10px 0 8px}
.sheet .lead{color:var(--ink2);font:15px/1.8 var(--kai);max-width:36em}
.sheet .row{display:flex;gap:10px;flex-wrap:wrap;margin:18px 0 30px}
.btn{min-height:38px;padding:0 16px;border:1px solid var(--rule);background:var(--paper2);font:600 14px/1 var(--serif);letter-spacing:.14em;transition:color .2s,background-color .2s,border-color .2s,transform .2s var(--ease)}
.btn:hover:not(:disabled){background:var(--ink);color:var(--paper2)}
.btn.primary{border-color:var(--navy);color:var(--paper2);background:var(--navy);box-shadow:3px 3px 0 var(--rule2)}
.btn.primary:hover:not(:disabled){background:var(--navy2);transform:translate(-1px,-1px)}
.btn.danger{border-color:var(--bad);color:var(--bad);background:var(--paper2)}
.btn.danger:hover:not(:disabled){background:var(--bad);color:var(--paper2)}
.btn:disabled{opacity:.45}
.recs{border-top:3px double var(--rule)}
.rec{display:flex;align-items:center;gap:14px;padding:14px 2px;border-bottom:1px solid var(--rule2);animation:rise .5s var(--ease) both;animation-delay:calc(var(--i,0) * 45ms)}
.rec div{flex:1;min-width:0}
.rec h4{font:600 16px/1.4 var(--serif);letter-spacing:.06em;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.rec h4 small{font:400 12px var(--mono);color:var(--ink3);margin-left:8px;letter-spacing:0}
.rec p{font:13.5px/1.6 var(--kai);color:var(--ink3)}
.empty{padding:22px 2px;color:var(--ink3);font:14px var(--kai)}
@keyframes rise{from{opacity:0;transform:translateY(8px)}}

.layer{position:absolute;inset:0;z-index:8;display:grid;place-items:center;padding:12px;background:rgba(29,27,24,.42);animation:fade .25s var(--ease) both}
@keyframes fade{from{opacity:0}}
.dlg{position:relative;width:min(760px,100%);max-height:calc(100dvh - 24px);display:flex;flex-direction:column;background:var(--paper);border:1px solid var(--rule);
  outline:1px solid var(--rule);outline-offset:3px;box-shadow:8px 8px 0 rgba(29,27,24,.18);animation:open .4s var(--ease) both}
@keyframes open{from{opacity:0;transform:translateY(-8px)}}
.dlg header{padding:20px 22px 14px;border-bottom:3px double var(--rule)}
.dlg h3{font:900 22px/1.35 var(--serif);letter-spacing:.06em;margin-top:8px;word-break:break-word}
.dlg h3 small{font:400 12.5px var(--mono);color:var(--ink3);margin-left:8px;letter-spacing:0;white-space:nowrap}
.meta{margin-top:6px;font:14px/1.7 var(--kai);color:var(--ink2)}
.meta b{color:var(--navy);font:600 14px var(--serif)}
.body{padding:14px 22px;overflow:auto;display:grid;gap:10px}
.note{padding:9px 12px;border-left:3px solid var(--rule2);background:var(--paper2);font:14px/1.7 var(--kai);color:var(--ink2)}
.note.warn{border-color:var(--warn);color:var(--warn);background:var(--warnbg)}
.note.danger{border-color:var(--bad);color:var(--bad);background:var(--badbg)}
.note b{color:inherit;font-weight:700}
.items{border:1px solid var(--rule2);background:var(--paper2)}
.it{display:grid;grid-template-columns:auto minmax(0,1fr);gap:4px 12px;padding:10px 12px;border-bottom:1px solid var(--rule3);animation:rise .4s var(--ease) both;animation-delay:calc(var(--i,0) * 28ms)}
.it:last-child{border-bottom:0}
.it .k{font:600 12px/22px var(--serif);letter-spacing:.12em;color:var(--ink3);white-space:nowrap}
.it .n{min-width:0;word-break:break-word}
.it .n b{font:600 15px/1.5 var(--serif)}
.it .n .to{color:var(--ink3);font:13px var(--kai)}
.it .s{grid-column:2;font:13px/1.6 var(--kai);color:var(--ink3)}
.it.skip{opacity:.55}
.it.skip .n b{text-decoration:line-through;text-decoration-color:var(--ink3)}
.it.red{background:var(--badbg);box-shadow:inset 3px 0 var(--bad)}
.it .s.amber{color:var(--warn)}.it .s.red{color:var(--bad)}.it .s.g{color:var(--ok)}
.chip{display:inline-block;margin-left:6px;padding:0 6px;border:1px solid var(--bad);color:var(--bad);font:600 11px/18px var(--serif);letter-spacing:.08em;vertical-align:1px}
.chip.core{border-color:var(--warn);color:var(--warn)}
.urls{grid-column:2;font:400 12px/1.5 var(--mono);color:var(--bad);word-break:break-all}
.bw{margin:12px 0;border:1px solid var(--rule2)}
.bw>summary{cursor:pointer;padding:10px 12px;font:15px/1.6 var(--serif);list-style-position:inside}
.bw>summary .to{color:var(--ink3);font:13px var(--kai)}
.bw>summary .chip{margin-left:6px}
.bw>.note{margin:0 12px 8px}
.bw>.items{border-width:1px 0 0}
.dlg footer{display:flex;justify-content:space-between;align-items:center;gap:12px;padding:14px 22px;border-top:1px solid var(--rule2)}
.dlg footer small{color:var(--ink3);font:13px var(--kai)}
.dlg footer .btns{display:flex;gap:10px;margin-left:auto}
.arm{position:relative;overflow:hidden}
.arm::after{content:"";position:absolute;left:0;bottom:0;height:2px;width:100%;background:rgba(246,241,226,.6);transform-origin:left;animation:arm var(--arm,900ms) linear both}
@keyframes arm{from{transform:scaleX(1)}to{transform:scaleX(0)}}
@media (max-width:560px){
  .dlg header,.body,.dlg footer{padding-left:14px;padding-right:14px}
  .dlg h3{font-size:19px}
  .dlg footer{flex-direction:column;align-items:stretch}
  .dlg footer .btns{margin-left:0}
  .dlg footer .btns .btn{flex:1}
  .x{top:8px;right:8px}
}
@media (prefers-reduced-motion:reduce){*,*::before,*::after{animation-duration:.01ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important}}
`;

const ARM_MS = 900;
const STATE_TEXT = {
  ready: ['Sẽ ghi vào', ''],
  same: ['Giống với bản cục bộ của bạn, sẽ bỏ qua', ''],
  modified: ['Bạn đã tự sửa mục bản gốc này ở cục bộ, nhập vào sẽ ghi đè (khi gỡ cài đặt sẽ khôi phục)', 'amber'],
  taken: ['Đã bị tác phẩm khác sửa qua: sẽ ghi đè lên trên', 'red'],
  missing: ['Không tìm thấy mục này trong Tửu Quán của bạn, sẽ bỏ qua', ''],
};

function esc(value) {
  return String(value ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
}

const fmtTime = t => {
  const d = new Date(t);
  if (!Number.isFinite(d.getTime())) return '';
  const p = n => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}`;
};

function itemRow(i, n) {
  const skip = i.state === 'missing' || i.state === 'same';
  const [label, tone] = STATE_TEXT[i.state] ?? STATE_TEXT.ready;
  const red = i.code.flag !== 'none' && !skip;
  const chip =
    (i.code.flag === 'remote' ? '<span class="chip">Mã từ xa</span>' : i.code.flag === 'code' ? '<span class="chip">Có mã</span>' : '') +
    (i.core ? '<span class="chip core">Script cốt lõi</span>' : '');
  const urls = red && i.code.urls.length ? `<div class="urls">${i.code.urls.map(esc).join('<br>')}</div>` : '';
  return `<div class="it${skip ? ' skip' : ''}${red ? ' red' : ''}" style="--i:${Math.min(n, 30)}">
        <span class="k">${esc(KIND_LABEL[i.kind])}·${esc(OP_LABEL[i.op])}</span>
        <span class="n"><b>${esc(i.name)}</b>${chip}${i.target ? ` <span class="to">→ Bản gốc "${esc(i.target)}"</span>` : ''}</span>
        <span class="s ${tone}">${esc(i.note || label)}</span>${urls}</div>`;
}

function batchBody(spec) {
  const live = i => !['missing', 'same'].includes(i.state);
  const sum = { code: 0, remote: 0, core: 0, hidden: 0 };
  const blocks = spec.works.map(w => {
    const code = w.items.filter(i => i.code.flag !== 'none' && live(i));
    const remote = code.filter(i => i.code.flag === 'remote');
    const core = w.items.filter(i => i.core && live(i));
    const hidden = w.items.filter(i => i.code.hiddenChars);
    sum.code += code.length;
    sum.remote += remote.length;
    sum.core += core.length;
    sum.hidden += hidden.length;
    const writes = w.items.filter(live).length;
    const how = w.existing ? (w.existing.version === w.work.version ? `Cài lại v${w.work.version}` : `v${w.existing.version} → v${w.work.version}`) : `Cài đặt v${w.work.version}`;
    const flag = (code.length ? `<span class="chip">${remote.length ? 'Mã từ xa' : 'Có mã'}</span>` : '') + (core.length ? '<span class="chip core">Script cốt lõi</span>' : '');
    return `<details class="bw"${code.length || core.length || hidden.length ? ' open' : ''}>
        <summary><b>«${esc(w.work.title)}»</b>${flag} <span class="to">${esc(how)} · Ghi ${writes} mục${w.items.length > writes ? `, bỏ qua ${w.items.length - writes} mục` : ''}</span></summary>
        ${w.repair ? '<p class="note">Các mục không còn sau khi cập nhật thẻ sẽ được cài lại trực tiếp, không khôi phục bản gốc cũ đè lên.</p>' : ''}
        ${w.orphans?.length ? `<p class="note">Sẽ dọn bản ghi cũ còn sót lại trên nhân vật đã xóa (${w.orphans.map(esc).join(', ')}).</p>` : ''}
        <div class="items">${w.items.map(itemRow).join('')}</div></details>`;
  });
  const tagText = spec.title ? 'Đăng ký trọn bộ sưu tập · Xác nhận ghi vào Tửu Quán' : 'Cài lại hàng loạt · Xác nhận ghi vào Tửu Quán';
  const headText = spec.title ? `«${esc(spec.title)}» · ${spec.works.length} tác phẩm` : `${spec.works.length} tác phẩm`;
  return `<header><span class="tag">${tagText}</span>
      <h3>${headText}</h3>
      <p class="meta">Ghi vào nhân vật: <b>${esc(spec.character || '(Không rõ)')}</b></p></header>
    <div class="body">
      ${sum.code ? `<div class="note danger"><b>Tổng cộng ${sum.code} mục chứa mã</b> (bôi đỏ): sau khi nhập sẽ chạy trong Tửu Quán của bạn. Công Xưởng Sáng Tạo không kiểm duyệt tác phẩm, chỉ nên nhập khi bạn tin tưởng tác giả.${sum.remote ? ` Trong đó <b>${sum.remote} mục tải mã từ web ngoài</b>, địa chỉ được liệt kê bên dưới từng tác phẩm.` : ''}</div>` : ''}
      ${sum.core ? `<div class="note warn"><b>Đã tác động tới ${sum.core} script cốt lõi</b>: biến số, mở đầu hoặc cửa sổ cốt truyện có thể hỏng hoàn toàn. Nếu gặp sự cố, chỉ cần gỡ tác phẩm tương ứng trong Lịch sử nhập để khôi phục.</div>` : ''}
      ${sum.hidden ? `<div class="note danger"><b>${sum.hidden} mục chứa ký tự điều khiển hướng chữ ẩn</b>: nội dung hiển thị có thể khác thực tế, hãy hết sức thận trọng.</div>` : ''}
      ${blocks.join('')}
      <p class="note">Mỗi tác phẩm sẽ lưu một bản ghi nhập riêng để bạn gỡ cài đặt lẻ sau này; một tác phẩm thất bại sẽ không ảnh hưởng các tác phẩm khác.</p>
    </div>
    <footer><small>Khung xác nhận này do script "Công Xưởng Sáng Tạo Đấu La" trong thẻ bật lên, trang web không thể bấm vào nó.</small>
      <span class="btns"><button class="btn" type="button" data-no>Hủy</button><button class="btn ${sum.remote ? 'danger' : 'primary'} arm" type="button" data-yes disabled>Xác nhận ghi ${spec.works.length} tác phẩm</button></span></footer>`;
}

function importBody(spec) {
  const { work, items } = spec;
  const live = i => !['missing', 'same'].includes(i.state);
  const code = items.filter(i => i.code.flag !== 'none' && live(i));
  const remote = code.filter(i => i.code.flag === 'remote');
  const hidden = items.filter(i => i.code.hiddenChars);
  const core = items.filter(i => i.core && live(i));
  const avatars = items.filter(i => i.kind === 'avatar' && live(i)).length;
  const lucks = items.filter(i => i.kind === 'luck' && live(i)).length;
  const souls = items.filter(i => i.kind === 'soul' && live(i)).length;
  const saves = items.filter(i => i.kind === 'save' && live(i)).length;
  const entries = items.some(i => i.kind === 'entry');
  const book = spec.book.mode === 'separate' ? `Tạo Sổ Thế Giới độc lập mới "${esc(spec.book.name)}" và gắn vào nhân vật` : `Gộp vào Sổ Thế Giới chính "${esc(spec.book.name ?? '(Nhân vật chưa liên kết Sổ Thế Giới chính)')}"`;
  const rows = items
    .map((i, n) => {
      const skip = i.state === 'missing' || i.state === 'same';
      const [label, tone] = STATE_TEXT[i.state] ?? STATE_TEXT.ready;
      const red = i.code.flag !== 'none' && !skip;
      const chip =
        (i.code.flag === 'remote' ? '<span class="chip">Mã từ xa</span>' : i.code.flag === 'code' ? '<span class="chip">Có mã</span>' : '') +
        (i.core ? '<span class="chip core">Script cốt lõi</span>' : '');
      const urls = red && i.code.urls.length ? `<div class="urls">${i.code.urls.map(esc).join('<br>')}</div>` : '';
      return `<div class="it${skip ? ' skip' : ''}${red ? ' red' : ''}" style="--i:${Math.min(n, 30)}">
        <span class="k">${esc(KIND_LABEL[i.kind])}·${esc(OP_LABEL[i.op])}</span>
        <span class="n"><b>${esc(i.name)}</b>${chip}${i.target ? ` <span class="to">→ Bản gốc "${esc(i.target)}"</span>` : ''}</span>
        <span class="s ${tone}">${esc(i.note || label)}</span>${urls}</div>`;
    })
    .join('');
  return `<header><span class="tag">Nhập · Xác nhận ghi vào Tửu Quán (v3)</span>
      <h3>«${esc(work.title)}»<small>v${esc(work.version)}${work.author?.name ? ` · ${esc(work.author.name)}` : ''}</small></h3>
      <p class="meta">Ghi vào nhân vật: <b>${esc(spec.character || '(Không rõ)')}</b>${entries ? `<br>Nơi lưu mục: ${book}` : ''}</p></header>
    <div class="body">
      ${spec.existing ? `<div class="note warn">Bạn đã cài sẵn v${esc(spec.existing.version)}: sẽ gỡ bản cũ trước rồi mới cài bản này.</div>` : ''}
      ${code.length ? `<div class="note danger"><b>${code.length} mục có chứa mã</b> (bôi đỏ): sau khi nhập sẽ chạy trong Tửu Quán của bạn. Công Xưởng Sáng Tạo không kiểm duyệt tác phẩm, chỉ nên nhập khi bạn tin tưởng tác giả.${remote.length ? ` Trong đó có <b>${remote.length} mục sẽ tải mã từ địa chỉ web bên ngoài</b>, địa chỉ được liệt kê bên dưới.` : ''}</div>` : ''}
      ${core.length ? `<div class="note warn"><b>Đã tác động đến ${core.length} script cốt lõi</b> (${core.map(i => esc(i.target || i.name)).join(', ')}): biến số, mở đầu hoặc cửa sổ cốt truyện có thể hỏng hoàn toàn. Nếu gặp sự cố, chỉ cần gỡ cài đặt trong lịch sử nhập để khôi phục.</div>` : ''}
      ${hidden.length ? `<div class="note danger"><b>${hidden.length} mục có chứa ký tự điều khiển hướng chữ ẩn</b>: nội dung hiển thị có thể khác với thực tế, hãy hết sức cẩn thận.</div>` : ''}
      ${avatars ? `<div class="note">${avatars} ảnh đại diện sẽ được lưu vào thư mục hình ảnh của Tửu Quán và hiển thị bởi script "Ảnh Đại Diện Đấu La" (nếu chưa bật script đó sẽ không thấy). Ảnh đại diện tích hợp sẵn của bản gốc sẽ không bị sửa đổi, sau khi gỡ cài đặt sẽ tự động trở về như cũ.</div>` : ''}
      ${lucks ? `<div class="note">${lucks} gói từ khóa Khí vận (thuần dữ liệu, không chứa mã) sẽ được gộp vào kho "Thiên Thư Mệnh Bàn" ở trang khai cuộc; khi gỡ cài đặt tác phẩm sẽ tự động xóa theo.</div>` : ''}
      ${souls ? `<div class="note">${souls} Gói Võ Hồn (thuần dữ liệu, không chứa mã) sẽ được ghim lên đầu trong "Đồ Giám Võ Hồn" & "Điện Thức Tỉnh" (kèm nhãn Workshop); khi gỡ cài đặt tác phẩm sẽ tự động xóa theo.</div>` : ''}
      ${saves ? `<div class="note">${saves} bản lưu sẽ xuất hiện trong mục "Đọc bản lưu" ở trang mở đầu, có ghi chú đến từ tác phẩm này; khi gỡ cài đặt tác phẩm sẽ bị xóa cùng lúc.</div>` : ''}
      <div class="items">${rows}</div>
      <p class="note">Những thứ đã nhập sẽ được ghi vào "Lịch sử nhập"; khi gỡ cài đặt sẽ thu hồi các mục mới thêm, còn các mục bản gốc đã thay thế hoặc vô hiệu hóa sẽ được khôi phục từ bản sao lưu (Sổ Thế Giới "Công Xưởng Sáng Tạo Đấu La · Sao Lưu (Không Xóa)").</p>
    </div>
    <footer><small>Khung xác nhận này do script "Công Xưởng Sáng Tạo Đấu La" trong thẻ bật lên, trang web không thể bấm vào nó.</small>
      <span class="btns"><button class="btn" type="button" data-no>Hủy</button><button class="btn ${remote.length ? 'danger' : 'primary'} arm" type="button" data-yes disabled>Xác nhận ghi</button></span></footer>`;
}

function uninstallBody(spec) {
  const { record } = spec;
  const c = record.counts ?? {};
  const k = record.kinds ?? {};
  const parts = [
    c.add ? `thu hồi ${c.add} mục mới thêm` : '',
    c.replace ? `khôi phục ${c.replace} mục bản gốc đã bị thay thế` : '',
    c.disable ? `bật lại ${c.disable} mục bản gốc đã bị vô hiệu hóa` : '',
    k.avatar ? `thu hồi ${k.avatar} ảnh đại diện (quay về ảnh tích hợp sẵn)` : '',
    k.luck ? `gỡ bỏ ${k.luck} gói từ khóa Khí vận từ tác phẩm này` : '',
    k.soul ? `gỡ bỏ ${k.soul} Gói Võ Hồn từ tác phẩm này` : '',
    k.save ? `xóa ${k.save} bản lưu đến từ tác phẩm này` : '',
  ].filter(Boolean);
  return `<header><span class="tag">Gỡ cài đặt · Xác nhận</span>
      <h3>«${esc(record.title)}»<small>v${esc(record.version)}${record.author ? ` · ${esc(record.author)}` : ''}</small></h3>
      <p class="meta">Đang cài trên nhân vật: <b>${esc(record.character)}</b></p></header>
    <div class="body">
      <div class="note">Sẽ ${parts.join(', ') || 'xóa sạch bản ghi nhập này'}.${record.book ? ` Sổ Thế Giới đi kèm tác phẩm "${esc(record.book)}" sẽ được gỡ liên kết và xóa bỏ (nếu bên trong có mục bạn tự thêm thì vẫn giữ lại).` : ''}</div>
      <div class="note">Nội dung bạn đã tự sửa sau khi cài sẽ không bị xóa trực tiếp: chúng sẽ được đổi tên thành "【Lưu trữ khi gỡ】…" và tắt đi, để lại cho bạn tự xử lý.</div>
    </div>
    <footer><small>Khung xác nhận này do script "Công Xưởng Sáng Tạo Đấu La" trong thẻ bật lên.</small>
      <span class="btns"><button class="btn" type="button" data-no>Hủy</button><button class="btn danger arm" type="button" data-yes disabled>Gỡ cài đặt</button></span></footer>`;
}

function createOverlay(win, { siteOrigin, onClose }) {
  const doc = win.document;
  const host = doc.createElement('div');
  host.setAttribute('data-dl-workshop', '');
  const topLayer = typeof host.showPopover === 'function';
  host.style.cssText =
    'position:fixed;inset:0;width:100vw;height:100dvh;max-width:none;max-height:none;margin:0;padding:0;border:0;background:transparent;overflow:hidden;z-index:2147483647';
  if (topLayer) host.popover = 'manual';
  const setDisplay = value => host.style.setProperty('display', value, 'important');
  setDisplay('none');
  const reveal = () => {
    setDisplay('block');
    if (topLayer && !host.matches(':popover-open')) host.showPopover();
  };
  const conceal = () => {
    if (topLayer && host.matches(':popover-open')) host.hidePopover();
    setDisplay('none');
  };
  const root = host.attachShadow({ mode: 'closed' });
  root.innerHTML = `<style>${CSS}</style>
    <div class="ov" role="dialog" aria-modal="true" aria-label="Công Xưởng Sáng Tạo Đấu La">
      <div class="boot"><div class="core">
        <div class="ring"><i></i><i></i><i></i><i></i><b></b></div>
        <span class="tag">Công Xưởng Sáng Tạo Đấu La</span><p class="caret">Đang mở sổ tay</p><div class="bar"><span></span></div></div></div>
      <div class="local"></div>
      <button class="x" type="button" aria-label="Đóng Công Xưởng Sáng Tạo">×</button>
    </div>`;
  doc.body.appendChild(host);
  const ov = root.querySelector('.ov');
  const local = root.querySelector('.local');
  let frame = null;
  let shown = false;
  let pending = null;

  const close = () => {
    if (!shown) return;
    if (pending) pending.finish(false);
    shown = false;
    ov.classList.remove('on');
    setTimeout(() => {
      if (!shown) conceal();
    }, 300);
    onClose?.();
  };
  root.querySelector('.x').addEventListener('click', close);
  const onKey = e => {
    if (!shown || e.key !== 'Escape') return;
    e.stopPropagation();
    if (pending) pending.finish(false);
    else close();
  };
  doc.addEventListener('keydown', onKey, true);return {
    get open() {
      return shown;
    },
    frameWindow: () => frame?.contentWindow ?? null,
    show(url) {
      if (url) {
        frame?.remove();
        ov.classList.remove('live', 'offline');
        frame = doc.createElement('iframe');
        frame.title = 'Công xưởng sáng tạo';
        frame.referrerPolicy = 'no-referrer';
        frame.allow = 'clipboard-write';
        frame.setAttribute('sandbox', 'allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox allow-downloads');
        frame.src = url;
        ov.insertBefore(frame, ov.firstChild);
      }
      reveal();
      shown = true;
      requestAnimationFrame(() => ov.classList.add('on'));
    },
    close,
    connected() {
      ov.classList.remove('offline');
      ov.classList.add('live');
    },
    get isLive() {
      return ov.classList.contains('live');
    },
    showOffline({ items, onUninstall, onRetry, message = null }) {
      ov.classList.remove('live');
      ov.classList.add('offline');
      const list = items.length
        ? items
            .map(
              (r, n) => `<div class="rec" style="--i:${n}"><div><h4>${esc(r.title)}<small>v${esc(r.version)}</small></h4>
              <p>${r.author ? `${esc(r.author)} · ` : ''}Cài trên "${esc(r.character)}" · ${esc(fmtTime(r.importedAt))} · ${esc(r.parts)} mục</p></div>
              <button class="btn danger" type="button" data-un="${esc(r.workId)}">Gỡ cài đặt</button></div>`,
            )
            .join('')
        : '<p class="empty">Vẫn chưa nhập tác phẩm nào.</p>';
      local.innerHTML = `<div class="sheet"><span class="tag">Ngoại tuyến · ${esc(siteOrigin.replace(/^https?:\/\//, ''))}</span>
        <h2>Không thể kết nối tới trang web Công xưởng sáng tạo</h2>
        <p class="lead">Có thể do vấn đề mạng, hoặc trang web đang bảo trì. Việc duyệt và nhập cần đợi kết nối lại; các tác phẩm đã nhập có thể gỡ cài đặt trực tiếp tại đây.</p>
        <div class="row"><button class="btn primary" type="button" data-retry>Kết nối lại</button><button class="btn" type="button" data-close>Đóng</button></div>
        ${message ? `<p class="note ${esc(message.tone)}" style="margin-bottom:18px">${esc(message.text)}</p>` : ''}
        <span class="tag dim">Lịch sử nhập cục bộ</span><div class="recs">${list}</div></div>`;
      local.onclick = async e => {
        const t = e.target.closest('button');
        if (!t) return;
        if (t.matches('[data-retry]')) onRetry();
        else if (t.matches('[data-close]')) close();
        else if (t.dataset.un) {
          t.disabled = true;
          try {
            await onUninstall(t.dataset.un);
          } finally {
            t.disabled = false;
          }
        }
      };
    },
    confirm(spec) {
      if (pending) pending.finish(false);
      if (!shown) this.show();
      const layer = doc.createElement('div');
      layer.className = 'layer';
      layer.innerHTML = `<div class="dlg" role="alertdialog" aria-modal="true">${spec.type === 'import' ? importBody(spec) : spec.type === 'batch' ? batchBody(spec) : uninstallBody(spec)}</div>`;
      ov.appendChild(layer);
      const yes = layer.querySelector('[data-yes]');
      const no = layer.querySelector('[data-no]');
      yes.style.setProperty('--arm', `${ARM_MS}ms`);
      no.focus();
      const armTimer = setTimeout(() => (yes.disabled = false), ARM_MS);
      return new Promise(resolve => {
        const finish = ok => {
          clearTimeout(armTimer);
          pending = null;
          layer.remove();
          resolve(ok);
        };
        pending = { finish };
        yes.addEventListener('click', () => finish(true));
        no.addEventListener('click', () => finish(false));
      });
    },
    destroy() {
      if (pending) pending.finish(false);
      doc.removeEventListener('keydown', onKey, true);
      host.remove();
    },
  };
}
return { esc, createOverlay };
})();

// entry/src/bridge.js
const m_entry_src_bridge = (() => {
function createBridge({ win, siteOrigin, frameWindow, handlers }) {
  const onMessage = async e => {
    const w = frameWindow();
    if (!w || e.source !== w || e.origin !== siteOrigin) return;
    const d = e.data;
    if (!d || typeof d !== 'object' || d.cygf !== 1 || typeof d.action !== 'string' || !Number.isSafeInteger(d.id)) return;
    const reply = msg => {
      try {
        w.postMessage({ cygf: 1, re: d.id, ...msg }, siteOrigin);
      } catch (err) {
        console.warn('[Công Xưởng Sáng Tạo Đấu La] Phản hồi trang web thất bại', err);
      }
    };
    const progress = stage => {
      try {
        w.postMessage({ cygf: 1, event: 'progress', data: { re: d.id, stage } }, siteOrigin);
      } catch {
      }
    };
    const handler = Object.prototype.hasOwnProperty.call(handlers, d.action) ? handlers[d.action] : null;
    if (!handler) {
      reply({ ok: false, error: `Lối vào không nhận ra yêu cầu này: ${d.action}`, code: 'unknown-action' });
      return;
    }
    try {
      reply({ ok: true, result: (await handler(d.payload ?? {}, progress)) ?? null });
    } catch (err) {
      reply({ ok: false, error: err?.message || String(err), code: err?.code || 'error' });
    }
  };
  win.addEventListener('message', onMessage);
  return { destroy: () => win.removeEventListener('message', onMessage) };
}
return { createBridge };
})();

// entry/src/main.js
const m_entry_src_main = (() => {
const { createBridge } = m_entry_src_bridge;
const { createCore } = m_entry_src_core;
const { EntryError, createTavern, eventBinder, resolveHostWindow } = m_entry_src_host;
const { createSaveStore } = m_entry_src_saves;
const { readState, touchLastCheck } = m_entry_src_store;
const { createOverlay } = m_entry_src_ui;
const SITE = "https://douluo.730107129.xyz";
const GLOBAL_KEY = '__DL_WORKSHOP__';
const BUTTON = 'Công xưởng sáng tạo';
const LINK_TIMEOUT = 15_000;
const CHECK_EVERY = 20 * 3_600_000;
const WORK_ID = /^[a-z0-9]{6,20}$/;
const REPAIR_NAG = 'dl-workshop-repair-nag';
const NAG_EVERY = 3 * 24 * 3_600_000;

function hostOrigin(win) {
  const raw = String(win?.location?.origin ?? '').trim();
  if (raw && raw !== 'null') return raw;
  const href = String(win?.location?.href ?? '').trim();
  const m = /^(https?|tauri|app):\/\/([^/?#]+)/i.exec(href);
  return m ? `${m[1].toLowerCase()}://${m[2].toLowerCase()}` : raw;
}

function isDelegateOpenHost(win) {
  try {
    return Boolean(win?.__TAURITAVERN_MOBILE_WINDOW_OPEN_COMPAT__ || win?.__TAURITAVERN_HOST__?.kind === 'mobile');
  } catch {
    return false;
  }
}

function resolveAuthUrl(payload, site = SITE) {
  const rawUrl = String(payload?.path ?? payload?.url ?? '').trim();
  if (!rawUrl) throw new EntryError('Thiếu địa chỉ đăng nhập', 'bad-url');
  let siteUrl;
  let resolved;
  try {
    siteUrl = new URL(site);
    resolved = new URL(rawUrl, siteUrl.origin);
  } catch {
    throw new EntryError('Định dạng địa chỉ đăng nhập không đúng', 'bad-url');
  }
  if (resolved.origin !== siteUrl.origin || resolved.username || resolved.password || !resolved.pathname.startsWith('/auth/')) {
    throw new EntryError('Chỉ cho phép mở địa chỉ đăng nhập của chính Công Xưởng Sáng Tạo', 'forbidden-url');
  }
  return resolved.href;
}

function createEntry(scriptWindow) {
  const tv = createTavern(scriptWindow);
  const siteOrigin = new URL(SITE).origin;
  const events = eventBinder(tv.api);
  let overlay = null;
  let bridge = null;
  let watchdog = null;
  let checkTimer = null;
  let pendingSave = null;

  const toast = (type, text, options = {}) => {
    try {
      tv.win.toastr?.[type]?.(text, 'Công Xưởng Sáng Tạo Đấu La', { escapeHtml: true, ...options });
    } catch {
    }
  };

  let storage = null;
  try {
    storage = tv.win.localStorage;
  } catch {
  }
  const saves = createSaveStore({
    getGlobal: () => tv.getGlobal(),
    updateGlobal: async fn => {
      const out = await tv.updateGlobal(fn);
      await tv.saveSettings();
      return out;
    },
    storage,
  });

  const changed = kinds => {
    if (kinds.has('avatar')) {
      try {
        tv.win.DLAvatarsRebuild?.();
      } catch (err) {
        console.warn('[Công Xưởng Sáng Tạo Đấu La] Thư viện ảnh đại diện không thể dựng lại', err);
      }
    }
    if (kinds.has('luck')) {
      try {
        tv.win.DLLuckRebuild?.();
      } catch (err) {
        console.warn('[Công Xưởng Sáng Tạo Đấu La] Kho Khí vận không thể dựng lại', err);
      }
    }
    if (kinds.has('soul')) {
      try {
        tv.win.DLSoulRebuild?.();
      } catch (err) {
        console.warn('[Công Xưởng Sáng Tạo Đấu La] Kho Võ Hồn không thể dựng lại', err);
      }
      try {
        const Ev = tv.win.CustomEvent || CustomEvent;
        tv.win.dispatchEvent(new Ev('dl-soul-changed'));
      } catch (err) {
        console.warn('[Công Xưởng Sáng Tạo Đấu La] Phát sự kiện thay đổi Võ Hồn thất bại', err);
      }
    }
    if (kinds.has('save') || kinds.has('luck') || kinds.has('soul') || kinds.has('entry') || kinds.has('script')) {
      try {
        tv.win.DLOpening?.refresh?.();
      } catch (err) {
        console.warn('[Công Xưởng Sáng Tạo Đấu La] Trang khởi đầu không thể làm mới', err);
      }
    }
    try {
      const Ev = tv.win.CustomEvent || CustomEvent;
      tv.win.dispatchEvent(new Ev('dl-workshop-changed', { detail: { kinds: [...kinds] } }));
    } catch (err) {
      console.warn('[Công Xưởng Sáng Tạo Đấu La] Phát sự kiện thay đổi thất bại', err);
    }
  };

  const core = createCore({ tv, confirm: spec => ensureOverlay().confirm(spec), saves, changed });

  const urlFor = path => {
    const u = new URL(path || '/', SITE);
    u.searchParams.set('embed', '1');
    const st = hostOrigin(tv.win);
    if (st) u.searchParams.set('st', st);
    return u.href;
  };

  function ensureOverlay() {
    if (overlay) return overlay;
    overlay = createOverlay(tv.win, { siteOrigin, onClose: () => clearTimeout(watchdog) });
    bridge = createBridge({
      win: tv.win,
      siteOrigin,
      frameWindow: () => overlay.frameWindow(),
      handlers: {
        hello: async () => {
          clearTimeout(watchdog);
          overlay.connected();
          return { ...(await core.hello()), delegateOpen: isDelegateOpenHost(tv.win) };
        },
        openAuth: payload => {
          const href = resolveAuthUrl(payload, SITE);
          tv.win.open?.(href, '_blank', 'noopener');
          return { opened: true, url: href };
        },
        preflight: p => core.preflight(p),
        import: (p, progress) => core.importWork(p, progress),
        importMany: (p, progress) => core.importMany(p, progress),
        records: () => core.records(),
        recordsHealth: () => core.recordsHealth(),
        uninstall: (p, progress) => core.uninstall(p, progress),
        pendingSave: () => {
          const out = pendingSave;
          pendingSave = null;
          return out;
        },
        close: () => {
          overlay.close();
          return null;
        },
      },
    });
    return overlay;
  }

  function offline(message = null) {
    overlay.showOffline({
      items: core.records().items,
      message,
      onRetry: () => open('/', true),
      onUninstall: async workId => {
        let next = null;
        try {
          const out = await core.uninstall({ workId });
          next = out.problems.length ? { tone: 'warn', text: `Đã gỡ cài đặt, có ${out.problems.length} chỗ cần lưu ý: ${out.problems.join('; ')}` } : { tone: '', text: 'Đã gỡ cài đặt.' };
        } catch (err) {
          if (err?.code !== 'cancelled') next = { tone: 'danger', text: err?.message || String(err) };
        }
        if (overlay.open && !overlay.isLive) offline(next);
      },
    });
  }

  function open(path, reload = false) {
    if (tv.missing.length) {
      toast('error', `Trợ lý Tửu quán thiếu giao diện (${tv.missing.join(', ')}), vui lòng cập nhật Trợ lý Tửu quán lên phiên bản 4.11 trở lên`);
      return false;
    }
    const o = ensureOverlay();
    const fresh = reload || Boolean(path) || !o.frameWindow() || !o.isLive;
    o.show(fresh ? urlFor(path) : undefined);
    if (fresh) {
      clearTimeout(watchdog);
      watchdog = setTimeout(() => {
        if (o.open && !o.isLive) offline();
      }, LINK_TIMEOUT);
    }
    return true;
  }

  function openFromCard(opts = {}) {
    if (opts && opts.publishSave && typeof opts.publishSave === 'object') {
      pendingSave = JSON.parse(JSON.stringify(opts.publishSave));
      return open('/publish?from=card-save');
    }
    if (opts && WORK_ID.test(String(opts.manage ?? ''))) return open(`/me?tab=imports&work=${opts.manage}`);
    return open('/');
  }

  async function checkUpdates() {
    const state = readState(tv);
    const pairs = [...new Set(state.records.filter(r => WORK_ID.test(r.workId)).map(r => `${r.workId}.${r.version}`))].slice(0, 100);
    if (!pairs.length || Date.now() - state.lastCheck < CHECK_EVERY) return;
    touchLastCheck(tv, Date.now());
    const res = await fetch(`${SITE}/api/updates/check?w=${encodeURIComponent(pairs.join(','))}`, { credentials: 'omit', referrerPolicy: 'no-referrer', cache: 'no-store' });
    if (!res.ok) return;
    const items = ((await res.json())?.items ?? []).filter(x => x?.status === 'update');
    if (!items.length) return;
    const text = items.length === 1 ? `«${String(items[0].title ?? '').slice(0, 40)}» đã ra phiên bản mới v${Number(items[0].latest) || ''}` : `${items.length} tác phẩm bạn đã nhập đã ra phiên bản mới`;
    toast('info', `${text}. Nhấn vào đây để xem`, { timeOut: 15_000, extendedTimeOut: 5_000, onclick: () => open('/me?tab=imports') });
  }

  async function checkRepair() {
    const r = await core.recordsHealth();
    if (!r.character?.isTarget) return;
    const hereIds = new Set(r.items.filter(x => x.here).map(x => x.workId));
    const need = new Set(r.items.filter(x => (x.here && x.health?.stale) || (x.orphan && !hereIds.has(x.workId))).map(x => x.workId));
    if (!need.size) return;
    const sig = [...need].sort().join(',');
    try {
      const last = JSON.parse(storage?.getItem(REPAIR_NAG) || 'null');
      if (last && last.sig === sig && Date.now() - last.at < NAG_EVERY) return;
      storage?.setItem(REPAIR_NAG, JSON.stringify({ sig, at: Date.now() }));
    } catch {
    }
    toast('warning', `Sau khi cập nhật thẻ, có ${need.size} tác phẩm Công Xưởng Sáng Tạo bạn đã cài không còn nữa. Nhấn vào đây để cài lại 1 chạm`, {
      timeOut: 20_000,
      extendedTimeOut: 8_000,
      onclick: () => open('/me?tab=imports&repair=1'),
    });
  }

  events.on(tv.api('getButtonEvent')?.(BUTTON), () => open());
  checkTimer = setTimeout(async () => {
    await checkRepair().catch(err => console.warn('[Công Xưởng Sáng Tạo Đấu La] Kiểm tra tác phẩm lỗi thời thất bại', err));
    await checkUpdates().catch(err => console.warn('[Công Xưởng Sáng Tạo Đấu La] Kiểm tra cập nhật thất bại', err));
  }, 5_000);

  return {
    open,
    openFromCard,
    destroy() {
      clearTimeout(watchdog);
      clearTimeout(checkTimer);
      events.stopAll();
      bridge?.destroy();
      overlay?.destroy();
    },
  };
}

function startEntry(scriptWindow) {
  const hostWin = resolveHostWindow(scriptWindow);
  try {
    hostWin[GLOBAL_KEY]?.destroy?.();
  } catch {
  }
  const entry = createEntry(scriptWindow);
  const handle = { destroy: () => entry.destroy(), open: path => entry.open(path) };
  const door = Object.freeze({ open: opts => entry.openFromCard(opts), version: 1 });
  hostWin[GLOBAL_KEY] = handle;
  hostWin.DLWorkshop = door;
  try {
    hostWin.DLOpening?.refresh?.();
  } catch {
  }
  const stop = () => {
    entry.destroy();
    try {
      if (hostWin[GLOBAL_KEY] === handle) delete hostWin[GLOBAL_KEY];
      if (hostWin.DLWorkshop === door) delete hostWin.DLWorkshop;
    } catch {
    }
  };
  scriptWindow.addEventListener('pagehide', stop, { once: true });
  scriptWindow.addEventListener('unload', stop, { once: true });
  return entry;
}
return { resolveAuthUrl, startEntry };
})();

try {
  m_entry_src_main.startEntry(window);
} catch (error) {
  console.error('[Công Xưởng Sáng Tạo Đấu La] Khởi động thất bại', error);
}
})();
// DL-VN-REMOTE-END
