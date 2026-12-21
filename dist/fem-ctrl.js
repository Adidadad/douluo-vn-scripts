// DL-VN-REMOTE fem-ctrl.js 2.3.31
/**
 * @name Bộ điều khiển Nữ Hóa & Thế Giới Thư Đấu La Đại Lục
 * @description Sleek Dark Scrollbar + Compact Data-Driven Rules + Shadow DOM Isolation + Context-Key Guard + Epoch Race-Guard (Hologram V7.5.2)
 * @version 7.5.2
 */
;(function mountDouluoGenderbendRuntime() {
  'use strict';

  const getTopWin = () => {
    try { if (window.parent && window.parent !== window && window.parent.document) return window.parent; } catch (_) {}
    return window.top || window;
  };

  const hostWin = getTopWin();
  const hostDoc = hostWin.document;
  const RUNTIME_SLOT = '__DL_GENDERBEND_RUNTIME_V7__';
  if (hostWin[RUNTIME_SLOT]?.destroy) try { hostWin[RUNTIME_SLOT].destroy(); } catch (_) {}

  let runtimeActive = true;
  let epoch = 0;
  const activeTimers = new Set();
  const lockSettleTimers = new Set();
  const yieldWaiters = new Set();
  const eventUnsubscribers = new Map();
  const uiDisposers = [];

  const isCurrentEpoch = (v) => runtimeActive && v === epoch;
  const scheduleTimer = (fn, delay, group = null) => {
    const id = window.setTimeout(() => {
      activeTimers.delete(id);
      if (group) group.delete(id);
      if (runtimeActive) fn();
    }, delay);
    activeTimers.add(id);
    if (group) group.add(id);
    return id;
  };
  const clearTimerGroup = (group) => {
    for (const id of group) { window.clearTimeout(id); activeTimers.delete(id); }
    group.clear();
  };
  const yieldToBrowser = () => new Promise(r => {
    yieldWaiters.add(r);
    scheduleTimer(() => { yieldWaiters.delete(r); r(); }, 0);
  });

  function getContextKey() {
    try {
      const ctx = hostWin.SillyTavern?.getContext?.() || window.SillyTavern?.getContext?.();
      if (!ctx) return 'default';
      const isGroup = ctx.groupId !== null && ctx.groupId !== undefined;
      const entityId = isGroup ? ctx.groupId : ctx.characterId;
      const chatId = ctx.getCurrentChatId?.() ?? ctx.chatId;
      if (entityId == null || !chatId) return null;
      return `${isGroup ? 'g' : 'c'}:${entityId}:${chatId}`;
    } catch (_) { return 'default'; }
  }

  /* ===== Cấu hình ===== */
  const DOULUO_CFG = {
    btnName: '🌸 Điều khiển Nữ Hóa & Thế Giới Thư',
    legacyBtnName: '🌍Bộ điều khiển Đấu La Đại Lục của Lạc Lạc',
    activeTab: 'dou1',
    filterMode: 'all',
    searchQuery: '',
    autoPromptReplace: true,
    autoDisableBase: true,
    c: { success: '#10b981', pink: '#ec4899' },
  };
  const STORAGE_KEY_CFG = '__DL_GENDERBEND_CFG_V7__';
  const STORAGE_KEY_RULES = '__DL_GENDERBEND_ACTIVE_RULES_V7__';

  /* ===== Bảng Dữ Liệu Siêu Gọn (1 dòng / nhân vật -> tự biên dịch đầy đủ rule) ===== */
  const RAW_RULES = [
    ['duong_tam', 'Đấu 1', '[Tự chọn]-[Đấu 1]-Nhân vật-Đường San (nữ hóa của Đường Tam)', 'Đường Tam', 'Đường San',
      ['Đường Tam'],
      [['Đường Tam (Tam Ca, Tiểu Tam; biệt danh Đường Ngân)｜Nam', 'Đường San (San Tỷ, Tiểu San; biệt danh Đường Ngân)｜Nữ'], ['“muội muội” của Đường Tam', '“muội muội” của Đường San'], ['cùng Đường Tam từ huynh muội', 'cùng Đường San từ tỷ muội'], ['Cha của Vũ', 'Mẹ/Phụ mẫu của Vũ'], ['Thanh niên tóc lam', 'Thiếu nữ tóc lam'], ['con trai Đường Tam', 'con của Đường San'], ['Con trai Đường Tam', 'Con của Đường San'], ['kết bái huynh muội', 'kết bái tỷ muội'], ['huynh muội nhận nhau', 'tỷ muội nhận nhau'], ['Hải Thần Đường Tam', 'Hải Thần Đường San'], ['Tu La Thần Đường Tam', 'Tu La Thần Đường San'], ['Tiểu Tam', 'Tiểu San'], ['Tam Ca', 'San Tỷ'], ['Tam ca', 'San tỷ'], ['Tam Đệ', 'San Muội'], ['Tam đệ', 'San muội'], ['唐三', '唐珊'], ['小三', '小珊'], ['三哥', '珊姐']]
    ],
    ['ma_hong_tuan', 'Đấu 1', '[Tự chọn]-[Đấu 1]-Nhân vật-Mã Hồng Linh (nữ hóa của Mã Hồng Tuấn)', 'Mã Hồng Tuấn', 'Mã Hồng Linh',
      ['Mã Hồng Tuấn'],
      [['Mã Hồng Tuấn (Béo)｜Nam', 'Mã Hồng Linh (Tiểu Linh)｜Nữ'], ['Hồng Tuấn ca', 'Hồng Linh tỷ'], ['Hồng Tuấn Ca', 'Hồng Linh Tỷ'], ['Hồng Tuấn đệ', 'Hồng Linh muội'], ['Hồng Tuấn', 'Hồng Linh'], ['Mã Béo', 'Mã Hồng Linh'], ['马红俊', '马红灵']]
    ],
    ['ao_tu_tap', 'Đấu 1', '[Tự chọn]-[Đấu 1]-Nhân vật-Áo Đại Lệ (nữ hóa của Áo Tư Tạp)', 'Áo Tư Tạp', 'Áo Đại Lệ',
      ['Áo Tư Tạp'],
      [['Áo Tư Tạp (Tiểu Áo)｜Nam', 'Áo Đại Lệ (Tiểu Lệ)｜Nữ'], ['Tư Tạp', 'Đại Lệ'], ['Tiểu Áo', 'Tiểu Lệ'], ['Áo Ca', 'Lệ Tỷ'], ['Áo ca', 'Lệ tỷ'], ['奥斯卡', '奥黛丽'], ['小奥', '小丽']]
    ],
    ['dai_moc_bach', 'Đấu 1', '[Tự chọn]-[Đấu 1]-Nhân vật-Đới Mộc Tuyết (nữ hóa của Đới Mộc Bạch)', 'Đới Mộc Bạch / Đái Mộc Bạch', 'Đới Mộc Tuyết',
      ['Đái Mộc Bạch', 'Đới Mộc Bạch'],
      [['Đái Mộc Bạch (Đái lão đại)｜Nam', 'Đới Mộc Tuyết (Đới Đại Tỷ)｜Nữ'], ['Đới Mộc Bạch (Đới lão đại)｜Nam', 'Đới Mộc Tuyết (Đới Đại Tỷ)｜Nữ'], ['Đới Mộc Bạch｜Nam', 'Đới Mộc Tuyết｜Nữ'], ['Đái Mộc Bạch｜Nam', 'Đới Mộc Tuyết｜Nữ'], ['Tà Mâu Bạch Hổ Đới Mộc Bạch', 'Tà Mâu Bạch Hổ Đới Mộc Tuyết'], ['Tà Mâu Bạch Hổ Đái Mộc Bạch', 'Tà Mâu Bạch Hổ Đới Mộc Tuyết'], ['Tam hoàng tử Tinh La', 'Hoàng nữ Tinh La'], ['Tam hoàng tử', 'Tam hoàng nữ'], ['Đái Mộc Bạch', 'Đới Mộc Tuyết'], ['Đới Mộc Bạch', 'Đới Mộc Tuyết'], ['Đái Lão Đại', 'Đới Đại Tỷ'], ['Đái lão đại', 'Đới Đại Tỷ'], ['Đới Lão Đại', 'Đới Đại Tỷ'], ['Đới lão đại', 'Đới Đại Tỷ'], ['Đái Thiếu', 'Đới Tiểu Thư'], ['Đới Thiếu', 'Đới Tiểu Thư'], ['Đới ca', 'Đới tỷ'], ['Đái ca', 'Đới tỷ'], ['Mộc Bạch huynh', 'Mộc Tuyết tỷ'], ['Mộc Bạch ca', 'Mộc Tuyết tỷ'], ['Mộc Bạch Ca', 'Mộc Tuyết Tỷ'], ['Mộc Bạch', 'Mộc Tuyết'], ['戴沐白', '戴沐雪'], ['戴老大', '戴大姐'], ['沐白', '沐雪']]
    ],
    ['ngoc_tieu_cuong', 'Đấu 1', '[Tự chọn]-[Đấu 1]-Nhân vật-Ngọc Tiểu Đường (nữ hóa của Ngọc Tiểu Cương)', 'Ngọc Tiểu Cương', 'Ngọc Tiểu Đường',
      ['Ngọc Tiểu Cương', 'Ngọc Tiểu Cương (Đại Sư)'],
      [['Ngọc Tiểu Cương (Đại Sư)｜Nam', 'Ngọc Tiểu Đường (Đại Sư)｜Nữ'], ['Ngọc Tiểu Cương｜Nam', 'Ngọc Tiểu Đường｜Nữ'], ['Tiểu Cương', 'Tiểu Đường'], ['玉小刚', '玉小棠'], ['小刚', '小棠']]
    ],
    ['hoac_vu_hao', 'Đấu 2', '[Tự chọn]-[Đấu 2]-Nhân vật-Hoắc Vũ Đồng (nữ giả nam trang)', 'Hoắc Vũ Hạo', 'Hoắc Vũ Đồng',
      ['Hoắc Vũ Hạo', 'Đới Vũ Hạo'], [], { uid: 13, base_uids: [621], keep_original_name: true }
    ],
    ['hoac_vu_hao', 'Đấu 2', '[Tự chọn]-[Đấu 2]-Nhân vật-Hoắc Vũ Nhi (Thú nương · Thiên Hồ khai cuộc)', 'Hoắc Vũ Hạo', 'Hoắc Vũ Nhi',
      ['Hoắc Vũ Hạo', 'Đới Vũ Hạo', 'Đới Lạc Lê', 'Đái Lạc Lê', 'Đới Thược Hành', 'Đái Thược Hành', 'Đới Hoa Bân', 'Đái Hoa Bân', 'Đới Hạo', 'Đái Hạo', 'Hoắc Vân Nhi', 'Chu Lộ'],
      [],
      {
        uid: 2200,
        keep_original_name: true,
        base_uids: [621, 754, 733, 745, 729, 783, 765],
        primary_base_uids: [621],
        companion_uids: [2201, 2202, 2203, 2204, 2205, 2206],
        companion_comments: [
          '[AU Thiên Hồ]-Đới Lạc Lê (Đấu 2)',
          '[AU Thiên Hồ]-Đới Thược Hành (Đấu 2)',
          '[AU Thiên Hồ]-Đới Hoa Bân (Đấu 2)',
          '[AU Thiên Hồ]-Đới Hạo (Đấu 2)',
          '[AU Thiên Hồ]-Hoắc Vân Nhi (Đấu 2)',
          '[AU Thiên Hồ]-Chu Lộ (Đấu 2)',
        ],
        badge_note: 'AU Thiên Hồ · Tự động thay 7 mục nhà họ Đới/Hoắc/Chu · Giả nam trang: Hoắc Vũ Hạo',
      }
    ],
    ['hoa_thai_dau', 'Đấu 2', '[Tự chọn]-[Đấu 2]-Nhân vật-Hòa Thái Hà (nữ hóa của Hòa Thái Đầu)', 'Hòa Thái Đầu', 'Hòa Thái Hà',
      ['Hòa Thái Đầu'],
      [['Hòa Thái Đầu (Thái Đầu, tên thật Từ Hòa; hóa danh Đường Tứ)｜Nam', 'Hòa Thái Hà (Thái Hà, tên thật Từ Hà; hóa danh Đường Tứ)｜Nữ'], ['Thái Đầu sư huynh', 'Thái Hà sư tỷ'], ['Hòa sư huynh', 'Hòa sư tỷ'], ['Thái Đầu ca', 'Thái Hà tỷ'], ['Hòa Đại Ca', 'Hòa Đại Tỷ'], ['Hòa đại ca', 'Hòa đại tỷ'], ['Thái Đầu', 'Thái Hà'], ['Từ Hòa', 'Từ Hà'], ['和菜头', '和彩霞'], ['菜头', '彩霞'], ['徐和', '徐霞']]
    ],
    ['tu_tam_thach', 'Đấu 2', '[Tự chọn]-[Đấu 2]-Nhân vật-Từ Miểu (nữ hóa của Từ Tam Thạch)', 'Từ Tam Thạch', 'Từ Miểu',
      ['Từ Tam Thạch'],
      [['Từ Tam Thạch (Tam Thạch; hóa danh Đường Tam)｜Nam', 'Từ Miểu (Tiểu Miểu)｜Nữ'], ['Từ Tam Thạch｜Nam', 'Từ Miểu｜Nữ'], ['Tam Thạch sư huynh', 'Từ Miểu sư tỷ'], ['Tam Thạch Ca', 'Miểu Tỷ'], ['Tam Thạch ca', 'Miểu tỷ'], ['Tam Thạch', 'Từ Miểu'], ['徐三石', '徐渺'], ['三石', '渺渺']]
    ],
    ['thien_mong', 'Đấu 2', '[Tự chọn]-[Đấu 2]-Nhân vật-Thiên Mộng Băng Tàm (nữ hóa)', 'Thiên Mộng ca', 'Thiên Mộng tỷ',
      ['Thiên Mộng Băng Tàm', 'Thiên Mộng Băng Tằm'],
      [['Thiên Mộng Băng Tàm (Thiên Mộng, Thiên Mộng ca)｜Đực', 'Thiên Mộng Băng Tàm (Thiên Mộng, Thiên Mộng tỷ)｜Cái (Nữ)'], ['Giống đực (tự xưng là “ca”)', 'Giống cái (tự xưng là “tỷ”)'], ['tự xưng “Thiên Mộng ca”', 'tự xưng “Thiên Mộng tỷ”'], ['Thiên Mộng Ca', 'Thiên Mộng Tỷ'], ['Mộng Ca', 'Mộng Tỷ'], ['Mộng ca', 'Mộng tỷ'], ['天梦哥', '天梦姐']]
    ],
    ['boi_boi', 'Đấu 2', '[Tự chọn]-[Đấu 2]-Nhân vật-Bối Bối (nữ hóa)', 'Bối Bối', 'Bối Bối',
      ['Bối Bối'],
      [
        ['Bối Bối (Đại sư huynh)｜Nam', 'Bối Bối (Đại sư tỷ)｜Nữ'],
        ['Bối Bối｜Nam', 'Bối Bối｜Nữ'],
        ['Bối Bối (Nữ)', 'Bối Bối'],
        ['Bối Bối (nữ)', 'Bối Bối'],
        ['Bối Bối(Nữ)', 'Bối Bối'],
        ['Bối Bối(nữ)', 'Bối Bối'],
        ['Bối Bối（女）', 'Bối Bối'],
        ['Bối Bối(女)', 'Bối Bối'],
        ['Đường Môn Đại Sư Huynh', 'Đường Môn Đại Sư Tỷ'],
        ['Đường Môn đại sư huynh', 'Đường Môn đại sư tỷ'],
        ['Đại sư huynh Bối Bối', 'Đại sư tỷ Bối Bối'],
        ['Bối Bối sư huynh', 'Bối Bối sư tỷ'],
        ['Bối sư huynh', 'Bối sư tỷ'],
        ['Bối Ca', 'Bối Tỷ'],
        ['Bối ca', 'Bối tỷ']
      ],
      { same_name: true }
    ],
    ['duong_vu_lan', 'Đấu 3', '[Tự chọn]-[Đấu 3]-Nhân vật-Đường Vũ Lâm (Lam Ngân Thảo + Kim Long Vương) (chọn 1 trong 3)', 'Đường Vũ Lân', 'Đường Vũ Lâm',
      ['Đường Vũ Lân'],
      [['Đường Vũ Lân (Vũ Lân; hóa danh Bạch Tam, Tiểu Đường, Long Nguyệt, Ngọc Long Nguyệt; mật danh trong quân Huyết Cửu)｜Nam', 'Đường Vũ Lâm (Vũ Lâm; hóa danh Bạch Tam, Tiểu Đường, Long Nguyệt, Ngọc Long Nguyệt; mật danh trong quân Huyết Cửu)｜Nữ'], ['Con trai thợ sửa chữa', 'Con gái thợ sửa chữa'], ['Con trai Đường Tam và Tiểu Vũ, em trai Đường Vũ Đồng', 'Con gái Đường Tam và Tiểu Vũ, em gái Đường Vũ Đồng'], ['Lân ca', 'Lâm tỷ'], ['Tiểu Lân', 'Tiểu Lâm'], ['Vũ Lân', 'Vũ Lâm'], ['唐舞麟', '唐舞琳'], ['舞麟', '舞琳']],
      { uid: 440 }
    ],
    ['duong_vu_lan', 'Đấu 3', '[Tự chọn]-[Đấu 3]-Nhân vật-Đường Vũ Lâm (Nhu Cốt Thỏ + Kim Long Vương) (chọn 1 trong 3)', 'Đường Vũ Lân', 'Đường Vũ Lâm',
      ['Đường Vũ Lân'],
      [['Đường Vũ Lân (Vũ Lân; hóa danh Bạch Tam, Tiểu Đường, Long Nguyệt, Ngọc Long Nguyệt; mật danh trong quân Huyết Cửu)｜Nam', 'Đường Vũ Lâm (Vũ Lâm; hóa danh Bạch Tam, Tiểu Đường, Long Nguyệt, Ngọc Long Nguyệt; mật danh trong quân Huyết Cửu)｜Nữ'], ['Con trai thợ sửa chữa', 'Con gái thợ sửa chữa'], ['Con trai Đường Tam và Tiểu Vũ, em trai Đường Vũ Đồng', 'Con gái Đường Tam và Tiểu Vũ, em gái Đường Vũ Đồng'], ['Lân ca', 'Lâm tỷ'], ['Tiểu Lân', 'Tiểu Lâm'], ['Vũ Lân', 'Vũ Lâm'], ['唐舞麟', '唐舞琳'], ['舞麟', '舞琳']],
      { uid: 441 }
    ],
    ['duong_vu_lan', 'Đấu 3', '[Tự chọn]-[Đấu 3]-Nhân vật-Đường Vũ Linh (Lam Ngân Hoàng + Hạo Thiên Chùy) (chọn 1 trong 3)', 'Đường Vũ Lân', 'Đường Vũ Linh',
      ['Đường Vũ Lân'],
      [['Đường Vũ Lân (Vũ Lân; hóa danh Bạch Tam, Tiểu Đường, Long Nguyệt, Ngọc Long Nguyệt; mật danh trong quân Huyết Cửu)｜Nam', 'Đường Vũ Linh (Vũ Linh; hóa danh Bạch Tam, Tiểu Đường, Long Nguyệt, Ngọc Long Nguyệt; mật danh trong quân Huyết Cửu)｜Nữ'], ['Con trai thợ sửa chữa', 'Con gái thợ sửa chữa'], ['Con trai Đường Tam và Tiểu Vũ, em trai Đường Vũ Đồng', 'Con gái Đường Tam và Tiểu Vũ, em gái Đường Vũ Đồng'], ['Lân ca', 'Linh tỷ'], ['Tiểu Lân', 'Tiểu Linh'], ['Vũ Lân', 'Vũ Linh'], ['唐舞麟', '唐舞灵'], ['舞麟', '舞灵']],
      { uid: 451 }
    ],
  ];

  const normalizeBaseKey = (s) => String(s || '').toLowerCase().replace(/[\s·・•‧∙\-\–\—\_]+/g, '').trim();

  const GENDERBEND_RULES = RAW_RULES.map(([char_group, era, comment, male_name, female_name, baseNames, extraReps, flags = {}]) => {
    const base_comments = [];
    for (const bn of baseNames) {
      for (const ep of ['Đấu 1', 'Đấu 2', 'Đấu 3']) {
        base_comments.push(`${bn} · ${ep}`, `[${ep}]-Nhân vật-${bn}`, `[${ep}]-Nhân vật-${bn} (${ep})`);
      }
    }
    const replacements = [...extraReps];
    if (!flags.keep_original_name && !male_name.includes('/') && !male_name.includes('(') && male_name !== female_name) {
      replacements.push([male_name, female_name]);
    }
    return {
      uid: flags.uid ?? null,
      base_uids: flags.base_uids ?? [],
      primary_base_uids: flags.primary_base_uids ?? [],
      companion_uids: flags.companion_uids ?? [],
      companion_comments: flags.companion_comments ?? [],
      badge_note: flags.badge_note || '',
      comment, era, is_genderbend: true, char_group, male_name, female_name,
      base_comments, replacements,
      keep_original_name: Boolean(flags.keep_original_name),
      same_name: Boolean(flags.same_name || male_name === female_name),
    };
  });

  /* ===== Chỉ Mục Tra Cứu O(1) ===== */
  const RULE_BY_UID = new Map();
  const RULE_BY_NORM_COMMENT = new Map();
  const BASE_RULES_BY_UID = new Map();
  const BASE_RULES_BY_NORM_NAME = new Map();
  const COMPANION_RULES_BY_UID = new Map();
  const COMPANION_RULES_BY_NORM_NAME = new Map();

  for (const r of GENDERBEND_RULES) {
    if (r.uid != null && r.uid !== '') RULE_BY_UID.set(String(r.uid), r);
    RULE_BY_NORM_COMMENT.set(normalizeBaseKey(r.comment), r);
    for (const buid of r.base_uids) {
      const k = String(buid);
      if (!BASE_RULES_BY_UID.has(k)) BASE_RULES_BY_UID.set(k, []);
      BASE_RULES_BY_UID.get(k).push(r);
    }
    for (const bn of r.base_comments) {
      const nk = normalizeBaseKey(bn);
      if (!BASE_RULES_BY_NORM_NAME.has(nk)) BASE_RULES_BY_NORM_NAME.set(nk, []);
      BASE_RULES_BY_NORM_NAME.get(nk).push(r);
    }
    for (const cuid of r.companion_uids) {
      const k = String(cuid);
      if (!COMPANION_RULES_BY_UID.has(k)) COMPANION_RULES_BY_UID.set(k, []);
      COMPANION_RULES_BY_UID.get(k).push(r);
    }
    for (const cn of r.companion_comments) {
      const nk = normalizeBaseKey(cn);
      if (!COMPANION_RULES_BY_NORM_NAME.has(nk)) COMPANION_RULES_BY_NORM_NAME.set(nk, []);
      COMPANION_RULES_BY_NORM_NAME.get(nk).push(r);
    }
  }

  /* ===== Tiện ích Lưu trữ & Nhận diện ===== */
  function loadSavedCfg() {
    try {
      const parsed = JSON.parse(hostWin.localStorage?.getItem(STORAGE_KEY_CFG) || 'null');
      if (!parsed) return;
      if (typeof parsed.autoPromptReplace === 'boolean') DOULUO_CFG.autoPromptReplace = parsed.autoPromptReplace;
      if (typeof parsed.autoDisableBase === 'boolean') DOULUO_CFG.autoDisableBase = parsed.autoDisableBase;
      if (parsed.filterMode) DOULUO_CFG.filterMode = parsed.filterMode;
    } catch (_) {}
  }
  function saveCfg() {
    try {
      hostWin.localStorage?.setItem(STORAGE_KEY_CFG, JSON.stringify({
        autoPromptReplace: DOULUO_CFG.autoPromptReplace,
        autoDisableBase: DOULUO_CFG.autoDisableBase,
        filterMode: DOULUO_CFG.filterMode,
      }));
    } catch (_) {}
  }

  const escapeHtml = (s) => String(s || '').replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
  const entryTitle = (e) => String(e?.name || e?.comment || e?.title || '').trim();
  const isEntryEnabled = (e) => !e ? false : typeof e.enabled === 'boolean' ? e.enabled : typeof e.disable === 'boolean' ? !e.disable : true;

  function findRuleForEntry(e) {
    if (!e) return null;
    if (e.uid != null && RULE_BY_UID.has(String(e.uid))) return RULE_BY_UID.get(String(e.uid));
    const nt = normalizeBaseKey(entryTitle(e));
    if (!nt) return null;
    if (RULE_BY_NORM_COMMENT.has(nt)) return RULE_BY_NORM_COMMENT.get(nt);
    for (const r of GENDERBEND_RULES) {
      const rc = normalizeBaseKey(r.comment);
      if (rc && nt.includes(rc)) return r;
    }
    if (nt.includes('đớimộctuyết') || nt.includes('đáimộctuyết')) return GENDERBEND_RULES.find(r => r.char_group === 'dai_moc_bach') || null;
    return null;
  }

  const isGenderbendEntry = (e) => Boolean(findRuleForEntry(e)?.is_genderbend);
  const isEntryMatchedAsCompanion = (entry, rule) => {
    if (!entry || !rule) return false;
    if (COMPANION_RULES_BY_UID.get(String(entry.uid))?.includes(rule)) return true;
    const title = entryTitle(entry);
    if (!title || title.includes('[Tự chọn]')) return false;
    return Boolean(COMPANION_RULES_BY_NORM_NAME.get(normalizeBaseKey(title))?.includes(rule));
  };
  const isEntryMatchedAsBase = (entry, rule) => {
    if (!entry || !rule) return false;
    if (BASE_RULES_BY_UID.get(String(entry.uid))?.includes(rule)) return true;
    const title = entryTitle(entry);
    if (!title || title.includes('[Tự chọn]') || title.includes('[AU Thiên Hồ]')) return false;
    return Boolean(BASE_RULES_BY_NORM_NAME.get(normalizeBaseKey(title))?.includes(rule));
  };
  const isAnyBaseEntryEnabled = (rule, list = wbEntries) => {
    if (!rule) return false;
    if (rule.primary_base_uids?.length) {
      const pSet = new Set(rule.primary_base_uids.map(String));
      const matchedPrimary = list.filter(e => pSet.has(String(e.uid)));
      if (matchedPrimary.length) return matchedPrimary.some(isEntryEnabled);
    }
    return list.some(e => isEntryMatchedAsBase(e, rule) && isEntryEnabled(e));
  };
  const isBaseEntryOfEra = (entry, era) => {
    const title = entryTitle(entry);
    return normalizeBaseKey(title).endsWith(normalizeBaseKey(era)) || title.startsWith(`[${era}]`);
  };

  /* ===== Engine Đổi Tên Nữ Hóa Tự Động ===== */
  let cachedActiveRules = [];
  function updateActiveRulesFromEntries(entries) {
    cachedActiveRules = (entries || []).filter(isEntryEnabled).map(findRuleForEntry).filter(r => r && (r.is_genderbend || r.replacements?.length));
    try {
      hostWin.__DL_GENDERBEND_ACTIVE_RULES__ = cachedActiveRules;
      hostWin.localStorage?.setItem(STORAGE_KEY_RULES, JSON.stringify(cachedActiveRules));
      hostWin.dispatchEvent(new hostWin.CustomEvent('dl-genderbend-changed', { detail: cachedActiveRules }));
    } catch (_) {}
    return cachedActiveRules;
  }
  function getActiveRules() {
    if (cachedActiveRules.length) return cachedActiveRules;
    try {
      if (Array.isArray(hostWin.__DL_GENDERBEND_ACTIVE_RULES__) && hostWin.__DL_GENDERBEND_ACTIVE_RULES__.length) {
        return (cachedActiveRules = hostWin.__DL_GENDERBEND_ACTIVE_RULES__);
      }
      const raw = hostWin.localStorage?.getItem(STORAGE_KEY_RULES);
      if (raw) return (cachedActiveRules = JSON.parse(raw) || []);
    } catch (_) {}
    return [];
  }

  const escapeRegExpGb = (s) => String(s).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  function replaceSafeGb(text, src, dst) {
    if (!text.includes(src)) return text;
    const lStart = /^[\p{L}\p{N}_]/u.test(src) && !/^[\u4e00-\u9fff]/u.test(src);
    const lEnd = /[\p{L}\p{N}_]$/u.test(src) && !/[\u4e00-\u9fff]$/u.test(src);
    if (!lStart && !lEnd) return text.split(src).join(dst);
    return text.replace(new RegExp(`${lStart ? '(?<![\\p{L}\\p{N}_])' : ''}${escapeRegExpGb(src)}${lEnd ? '(?![\\p{L}\\p{N}_])' : ''}`, 'gu'), dst);
  }

  const protectedGenderbendBlocks = new Set();
  const registerProtectedGenderbendBlock = (raw) => { if (typeof raw === 'string' && raw.trim().length >= 12) protectedGenderbendBlocks.add(raw.trim()); };

  function applyGenderbendToText(text, rulesOverride = null) {
    if (!text || typeof text !== 'string' || (!DOULUO_CFG.autoPromptReplace && !rulesOverride)) return text;
    const rules = rulesOverride || getActiveRules();
    if (!rules?.length) return text;

    let out = text;
    const pBlocks = [];
    for (const blk of protectedGenderbendBlocks) {
      if (blk && out.includes(blk)) { out = out.split(blk).join(`__DL_GB_BLK_${pBlocks.length}__`); pBlocks.push(blk); }
    }
    out = out.replace(/<Hoắc Vũ (?:Đồng|Nhi)[^\n>]*>[\s\S]*?<\/Hoắc Vũ (?:Đồng|Nhi)[^\n>]*>/g, m => `__DL_GB_BLK_${pBlocks.push(m) - 1}__`);

    const pLines = [];
    out = out.replace(/^(?:【Thiết lập Nữ Hóa|<Quy tắc Ánh Xạ Nữ Hóa|Họ tên: Hoắc Vũ (?:Đồng|Nhi)[^\n]*|[^\n]*nguyên tác, trong thế giới tuyến này là nữ)[^\n]*/gmu, m => `__DL_GB_LN_${pLines.push(m) - 1}__`);

    for (const r of rules) {
      for (const [src, dst] of r.replacements || []) {
        if (src && dst && src !== dst) out = replaceSafeGb(out, src, dst);
      }
    }

    for (let i = 0; i < pLines.length; i++) out = out.split(`__DL_GB_LN_${i}__`).join(pLines[i]);
    for (let i = pBlocks.length - 1; i >= 0; i--) out = out.split(`__DL_GB_BLK_${i}__`).join(pBlocks[i]);
    return out;
  }

  function buildGenderbendSystemDirective(rulesOverride = null) {
    if (!DOULUO_CFG.autoPromptReplace && !rulesOverride) return '';
    const rules = (rulesOverride || getActiveRules()).filter(r => r.is_genderbend);
    if (!rules.length) return '';
    const lines = rules.map(r => {
      if (r.char_group === 'boi_boi' || r.same_name || r.male_name === r.female_name) {
        return `- Nguyên tác "${r.male_name}" ➔ Đã Nữ Hóa (Giới tính: Nữ; luôn dùng đúng tên gọi "${r.female_name}", đối thoại {${r.female_name}}, tuyệt đối KHÔNG thêm chữ "(Nữ)" hay "(nữ)" vào sau tên để hệ thống nhận diện đúng ảnh đại diện; xưng hô là Đại sư tỷ/Bối tỷ, dùng đại từ nữ nàng/cô/thiếu nữ/tỷ/muội thay cho hắn/chàng/anh/cậu/Bối ca).`;
      }
      return r.keep_original_name
        ? `- Nguyên tác "${r.male_name}" ➔ Đã Nữ Hóa thành "${r.female_name}" (Giới tính: Nữ nhưng giả nam trang, giữ nguyên tên gọi "${r.male_name}" theo thiết lập trong entry, không tự động đổi tên thành "${r.female_name}").`
        : `- Nguyên tác "${r.male_name}" ➔ Đã Nữ Hóa thành "${r.female_name}" (Giới tính: Nữ; bắt buộc dùng tên "${r.female_name}" và đại từ nữ như nàng/cô/thiếu nữ/tỷ/muội trong <content>, <story>, đối thoại {${r.female_name}} và <UpdateVariable>; tuyệt đối không gọi tên nam gốc hay dùng đại từ hắn/chàng/anh/cậu).`;
    });
    return `<Quy tắc Ánh Xạ Nữ Hóa Đang Bật>\nTrong thế giới tuyến hiện tại, các nhân vật sau đây đã được cố định hoàn toàn là NỮ GIỚI. Mọi dữ liệu cốt truyện, niên biểu, màn kịch hay thiết lập nhắc tới họ đều phải hiểu và xuất ra theo tên Nữ Hóa:\n${lines.join('\n')}\n</Quy tắc Ánh Xạ Nữ Hóa Đang Bật>`;
  }

  try {
    hostWin.__DL_GENDERBEND_APPLY__ = applyGenderbendToText;
    hostWin.__DL_GENDERBEND_DIRECTIVE__ = buildGenderbendSystemDirective;
  } catch (_) {}

  /* ===== MVU Reader & Sync ===== */
  let cachedCurEra = 'Đấu 1';
  const normalizeEra = (s) => !s ? 'Đấu 1' : String(s).includes('Đấu 3') || String(s).includes('Long Vương') ? 'Đấu 3' : String(s).includes('Đấu 2') || String(s).includes('Tuyệt Thế') ? 'Đấu 2' : 'Đấu 1';
  const eraToTabKey = (e) => ({ 'Đấu 1': 'dou1', 'Đấu 2': 'dou2', 'Đấu 3': 'dou3' }[e] || 'dou1');

  async function findLatestMvuFloor(getVars, getLast, ver = epoch) {
    if (typeof getLast !== 'function') return 'latest';
    const last = await getLast();
    if (!isCurrentEpoch(ver) || !Number.isInteger(last) || last < 0) return 'latest';
    for (let floor = last; floor >= 0; floor -= 1) {
      if (!isCurrentEpoch(ver)) return 'latest';
      try {
        const v = await getVars({ type: 'message', message_id: floor });
        if (v?.stat_data && typeof v.stat_data === 'object' && Object.keys(v.stat_data).length) return floor;
      } catch (_) {}
      if ((last - floor + 1) % 32 === 0) await yieldToBrowser();
    }
    return 'latest';
  }

  async function readAllVars(ver = epoch) {
    try {
      const getVars = typeof getVariables === 'function' ? getVariables : hostWin.getVariables;
      const getLast = typeof getLastMessageId === 'function' ? getLastMessageId : hostWin.getLastMessageId;
      if (typeof getVars === 'function') {
        const floor = await findLatestMvuFloor(getVars, getLast, ver);
        if (!isCurrentEpoch(ver)) return {};
        const v = await getVars({ type: 'message', message_id: floor });
        if (v?.stat_data) return v.stat_data;
      }
      if (typeof hostWin.getAllVariables === 'function') return hostWin.getAllVariables()?.stat_data || {};
      if (hostWin.Mvu?.getMvuData) return hostWin.Mvu.getMvuData({ type: 'message', message_id: 'latest' })?.stat_data || {};
    } catch (_) {}
    return {};
  }

  function detectCurrentEraFromVars(vars) {
    const raw = vars?.['Thời không']?.['Phần hiện tại'] || vars?.['Trạng Thái Thế Giới']?.['Thời Đại Hiện Tại'];
    return normalizeEra(raw);
  }

  function transformVarsDeep(node, rules, state) {
    if (typeof node === 'string') {
      const next = applyGenderbendToText(node, rules);
      if (next !== node) state.changed++;
      return next;
    }
    if (Array.isArray(node)) return node.map(item => transformVarsDeep(item, rules, state));
    if (node && typeof node === 'object') {
      const out = {};
      for (const [k, v] of Object.entries(node)) {
        const newKey = applyGenderbendToText(k, rules);
        if (newKey !== k) state.changed++;
        const nextVal = transformVarsDeep(v, rules, state);
        const matchedRule = rules.find(r => !r.keep_original_name && (newKey.includes(r.female_name) || k.includes(r.male_name) || (r.char_group === 'boi_boi' && newKey === 'Bối Bối')));
        if (matchedRule && nextVal && typeof nextVal === 'object' && !Array.isArray(nextVal)) {
          for (const gk of ['Giới tính', 'Giới Tính', 'gender', 'Gender']) {
            if (nextVal[gk] === 'Nam') { nextVal[gk] = 'Nữ'; state.changed++; }
            else if (nextVal[gk] === 'Đực') { nextVal[gk] = 'Cái (Nữ)'; state.changed++; }
          }
        }
        out[newKey] = nextVal;
      }
      return out;
    }
    return node;
  }

  async function syncGenderbendIntoMvuVars() {
    try {
      const activeRules = getActiveRules().filter(r => r.is_genderbend);
      if (!activeRules.length) return toastr?.warning('Chưa có nhân vật Nữ Hóa nào được bật để đồng bộ biến MVU!');
      const state = { changed: 0 };
      const getVars = typeof getVariables === 'function' ? getVariables : hostWin.getVariables;
      const repVars = typeof replaceVariables === 'function' ? replaceVariables : hostWin.replaceVariables;
      const getLast = typeof getLastMessageId === 'function' ? getLastMessageId : hostWin.getLastMessageId;

      if (typeof getVars === 'function' && typeof repVars === 'function') {
        const floor = await findLatestMvuFloor(getVars, getLast);
        const fullVars = await getVars({ type: 'message', message_id: floor });
        if (!fullVars?.stat_data) return toastr?.warning('Không tìm thấy dữ liệu biến MVU trong đoạn chat hiện tại.');
        const nextStat = transformVarsDeep(fullVars.stat_data, activeRules, state);
        if (state.changed > 0) {
          await repVars({ ...fullVars, stat_data: nextStat }, { type: 'message', message_id: floor });
          toastr?.success(`Đã đồng bộ ${state.changed} trường tên & giới tính trong Biến MVU!`);
        } else toastr?.info('Toàn bộ biến MVU hiện tại đã khớp chuẩn Nữ Hóa rồi!');
        return;
      }
      if (hostWin.Mvu?.getMvuData && hostWin.Mvu?.replaceMvuData) {
        const mvuData = hostWin.Mvu.getMvuData({ type: 'message', message_id: 'latest' });
        if (!mvuData?.stat_data) return toastr?.warning('Không tìm thấy dữ liệu MVU ở tin nhắn hiện tại.');
        const nextStat = transformVarsDeep(mvuData.stat_data, activeRules, state);
        if (state.changed > 0) {
          await hostWin.Mvu.replaceMvuData({ ...mvuData, stat_data: nextStat }, { type: 'message', message_id: 'latest' });
          toastr?.success(`Đã đồng bộ ${state.changed} trường tên & giới tính trong Biến MVU!`);
        } else toastr?.info('Toàn bộ biến MVU hiện tại đã khớp chuẩn Nữ Hóa rồi!');
      }
    } catch (err) {
      console.error('[Bảng Đấu La] Lỗi đồng bộ biến MVU:', err);
      toastr?.error('Đồng bộ biến MVU thất bại');
    }
  }

  /* ===== Quản lý Worldbook & Unified Mutator ===== */
  let wbEntries = [];
  let wbBookName = '';
  let isWbSyncing = false;
  let wbDirty = true;

  const extractEntriesArr = (entries) => Array.isArray(entries) ? entries : entries?.entries ? Object.values(entries.entries) : Object.values(entries || {});

  async function scanWorldbook() {
    try {
      const getNames = typeof getCharWorldbookNames === 'function' ? getCharWorldbookNames : hostWin.TavernHelper?.getCharWorldbookNames;
      const getWb = typeof getWorldbook === 'function' ? getWorldbook : hostWin.TavernHelper?.getWorldbook;
      const charBooks = getNames?.('current');
      const name = charBooks?.primary || (Array.isArray(charBooks) && charBooks[0]);
      if (!name) return false;
      const entries = getWb ? await getWb(name) : [];
      const arr = extractEntriesArr(entries);
      if (!arr.length) return false;
      wbBookName = name;
      wbEntries = arr;
      wbDirty = false;
      updateActiveRulesFromEntries(wbEntries);
      return true;
    } catch (_) { return false; }
  }

  function entryCategory(e) {
    const t = entryTitle(e);
    if (!t.includes('[Tự chọn]')) return null;
    if (t.includes('[Đấu 1]')) return 'dou1';
    if (t.includes('[Đấu 2]')) return 'dou2';
    if (t.includes('[Đấu 3]')) return 'dou3';
    return 'common';
  }

  function applyActiveBaseLocks(arr, newlyDisabledRules = []) {
    const activeRules = arr.filter(isEntryEnabled).map(findRuleForEntry).filter(Boolean);
    const activeSet = new Set(activeRules);
    const disabledArr = Array.isArray(newlyDisabledRules) ? newlyDisabledRules : [];
    const rulesWithCompanions = GENDERBEND_RULES.filter(r => r.companion_uids.length || r.companion_comments.length);

    return arr.map(e => {
      for (const r of rulesWithCompanions) {
        if (isEntryMatchedAsCompanion(e, r)) {
          const wantOn = activeSet.has(r);
          if (isEntryEnabled(e) !== wantOn) return { ...e, enabled: wantOn, disable: !wantOn };
          return e;
        }
      }
      if (!DOULUO_CFG.autoDisableBase) return e;
      if (activeRules.some(r => isEntryMatchedAsBase(e, r))) {
        return isEntryEnabled(e) ? { ...e, enabled: false, disable: true } : e;
      }
      if (disabledArr.length) {
        const prevRule = disabledArr.find(dr => isEntryMatchedAsBase(e, dr));
        if (prevRule) {
          const restore = isBaseEntryOfEra(e, cachedCurEra) || isBaseEntryOfEra(e, prevRule.era || cachedCurEra);
          if (restore && !isEntryEnabled(e)) return { ...e, enabled: true, disable: false };
        }
      }
      return e;
    });
  }

  async function commitWorldbookMutation(mutatorFn, successMsg = '') {
    if (!wbBookName || !runtimeActive) return;
    const ctxKey = getContextKey();
    if (!ctxKey) return toastr?.warning('Chưa vào cuộc trò chuyện nhân vật');

    epoch += 1;
    const ver = epoch;

    try {
      const updateWb = typeof updateWorldbookWith === 'function' ? updateWorldbookWith : hostWin.TavernHelper?.updateWorldbookWith;
      if (!updateWb) return;

      const nextLocal = mutatorFn(wbEntries);
      if (!nextLocal) return;

      wbEntries = nextLocal;
      updateActiveRulesFromEntries(wbEntries);
      patchRenderedCardsInPlace();
      if (successMsg) toastr?.success(successMsg);

      isWbSyncing = true;
      await updateWb(wbBookName, entries => {
        if (!isCurrentEpoch(ver) || getContextKey() !== ctxKey) return entries;
        return mutatorFn(extractEntriesArr(entries)) || entries;
      });
    } catch (err) {
      if (isCurrentEpoch(ver)) {
        console.error('[Bảng Đấu La] Lỗi cập nhật Worldbook:', err);
        toastr?.error('Thao tác thất bại');
      }
    } finally {
      if (isCurrentEpoch(ver)) isWbSyncing = false;
    }
  }

  function toggleEntry(uid, enable) {
    return commitWorldbookMutation(arr => {
      const prevActiveRules = arr.filter(isEntryEnabled).map(findRuleForEntry).filter(Boolean);
      const targetRule = findRuleForEntry(arr.find(e => String(e.uid) === String(uid)));
      const siblingUids = new Set();
      if (enable && targetRule?.char_group) {
        for (const e of arr) {
          if (String(e.uid) !== String(uid) && findRuleForEntry(e)?.char_group === targetRule.char_group) siblingUids.add(String(e.uid));
        }
      }
      const updated = arr.map(e => {
        const idStr = String(e.uid);
        if (idStr === String(uid)) return { ...e, enabled: enable, disable: !enable };
        if (siblingUids.has(idStr)) return { ...e, enabled: false, disable: true };
        return e;
      });
      const nextActiveRules = updated.filter(isEntryEnabled).map(findRuleForEntry).filter(Boolean);
      const nextSet = new Set(nextActiveRules);
      const newlyDisabledRules = prevActiveRules.filter(r => !nextSet.has(r));
      return applyActiveBaseLocks(updated, newlyDisabledRules);
    });
  }

  function toggleBaseForEntry(uid, enableBase) {
    const targetRule = findRuleForEntry(wbEntries.find(e => String(e.uid) === String(uid)));
    if (!targetRule) return toastr?.warning('Mục này chưa có ánh xạ Entry Gốc');
    if (!wbEntries.some(e => isEntryMatchedAsBase(e, targetRule))) {
      return toastr?.warning(`Không tìm thấy Entry Gốc (${targetRule.base_comments[0] || ''}) trong Worldbook`);
    }
    return commitWorldbookMutation(arr => {
      const targetEra = targetRule.era || cachedCurEra;
      const groupRules = targetRule.char_group ? GENDERBEND_RULES.filter(r => r.char_group === targetRule.char_group) : [targetRule];
      const disableVariants = new Set(enableBase && targetRule.char_group
        ? arr.filter(e => findRuleForEntry(e)?.char_group === targetRule.char_group).map(e => String(e.uid))
        : []);
      const bases = arr.filter(e => groupRules.some(r => isEntryMatchedAsBase(e, r)));
      const eraBases = bases.filter(e => isBaseEntryOfEra(e, targetEra));
      const activeUids = new Set((eraBases.length ? eraBases : bases).map(e => String(e.uid)));

      const updated = arr.map(e => {
        const idStr = String(e.uid);
        if (enableBase && disableVariants.has(idStr)) return { ...e, enabled: false, disable: true };
        if (groupRules.some(r => isEntryMatchedAsBase(e, r))) {
          const on = enableBase && activeUids.has(idStr);
          return { ...e, enabled: on, disable: !on };
        }
        return e;
      });
      return applyActiveBaseLocks(updated);
    });
  }

  function batchToggleGenderbendInTab(enable) {
    const tab = DOULUO_CFG.activeTab;
    return commitWorldbookMutation(arr => {
      const prevActiveRules = arr.filter(isEntryEnabled).map(findRuleForEntry).filter(Boolean);
      const chosenGroups = new Set();
      const updated = arr.map(e => {
        if (entryCategory(e) !== tab || !isGenderbendEntry(e)) return e;
        const r = findRuleForEntry(e);
        if (enable) {
          if (r?.char_group && chosenGroups.has(r.char_group)) return { ...e, enabled: false, disable: true };
          if (r?.char_group) chosenGroups.add(r.char_group);
          return { ...e, enabled: true, disable: false };
        }
        return { ...e, enabled: false, disable: true };
      });
      const nextActiveRules = updated.filter(isEntryEnabled).map(findRuleForEntry).filter(Boolean);
      const nextSet = new Set(nextActiveRules);
      const newlyDisabledRules = prevActiveRules.filter(r => !nextSet.has(r));
      return applyActiveBaseLocks(updated, newlyDisabledRules);
    }, enable ? 'Đã bật toàn bộ nhân vật Nữ Hóa của nhánh này!' : 'Đã tắt toàn bộ nhân vật Nữ Hóa của nhánh này!');
  }

  /* ===== Giao Diện Shadow DOM ===== */
  let shadowHost = null;
  let shadowRoot = null;
  const qS = (sel) => shadowRoot?.querySelector(sel) || null;
  const qSA = (sel) => shadowRoot ? Array.from(shadowRoot.querySelectorAll(sel)) : [];

  function closePanel() {
    if (shadowHost) { shadowHost.remove(); shadowHost = null; shadowRoot = null; }
    while (uiDisposers.length) try { uiDisposers.pop()(); } catch (_) {}
  }
  function addUiListener(target, type, handler, options) {
    target?.addEventListener?.(type, handler, options);
    uiDisposers.push(() => target?.removeEventListener?.(type, handler, options));
  }

  function openEntryPreview(uid) {
    const item = wbEntries.find(e => String(e.uid) === String(uid));
    if (!item || !shadowRoot) return;
    qS('#dl-preview-modal')?.remove();
    const isOn = isEntryEnabled(item);
    const modal = hostDoc.createElement('div');
    modal.id = 'dl-preview-modal';
    modal.className = 'dl-prev-overlay';
    modal.innerHTML = `
      <div class="dl-prev-card">
        <div class="dl-prev-hdr">
          <div class="dl-prev-title">
            👁️ ${escapeHtml(entryTitle(item))}
            <span class="dl-prev-meta" style="color:${isOn ? '#34d399' : '#94a3b8'}">[${isOn ? 'ĐANG BẬT' : 'ĐANG TẮT'} · UID: ${escapeHtml(item.uid)}]</span>
          </div>
          <span role="button" tabindex="0" id="dl-prev-close" class="dl-prev-close">Đóng</span>
        </div>
        <div class="dl-prev-body">${escapeHtml(item.content || '(Trống)')}</div>
      </div>`;
    qS('#dl-panel')?.appendChild(modal);
    modal.querySelector('#dl-prev-close')?.addEventListener('click', () => modal.remove());
    modal.addEventListener('click', e => { if (e.target === modal) modal.remove(); });
  }

  function updateThemeColor() {
    const p = qS('#dl-panel'), t = qS(`.dl-tab[data-t="${DOULUO_CFG.activeTab}"]`);
    if (p && t) p.style.setProperty('--dl-era-color', t.getAttribute('data-color') || '#3b82f6');
  }

  function updateTabCounters() {
    for (const c of ['dou1', 'dou2', 'dou3', 'common']) {
      const items = wbEntries.filter(e => entryCategory(e) === c);
      const badge = qS(`.dl-tab[data-t="${c}"] .dl-tab-cnt`);
      if (!badge) continue;
      if (items.length) { badge.textContent = `${items.filter(isEntryEnabled).length}/${items.length}`; badge.style.display = 'inline-block'; }
      else badge.style.display = 'none';
    }
  }

  function updateActiveSummaryBanner() {
    const active = getActiveRules().filter(r => r.is_genderbend);
    const sumEl = qS('#dl-active-summary');
    if (!sumEl) return;
    if (active.length) {
      sumEl.innerHTML = `🌸 <b>Đang bật ${active.length} nhân vật Nữ Hóa</b> (${DOULUO_CFG.autoPromptReplace ? 'Đang tự động đổi tên khi gửi AI' : 'Tự động đổi tên đang tắt'}): ${active.map(r => r.char_group === 'boi_boi' || r.same_name || r.male_name === r.female_name ? `<b>${escapeHtml(r.female_name)} (Nữ)</b>` : `<b>${escapeHtml(r.male_name)}</b> ➔ <b>${escapeHtml(r.female_name)}</b>`).join(' · ')}`;
      sumEl.style.display = 'block';
    } else sumEl.style.display = 'none';
  }

  function refreshTabs() {
    for (const t of qSA('.dl-tab')) t.classList.toggle('on', t.getAttribute('data-t') === DOULUO_CFG.activeTab);
    updateTabCounters();
  }

  function patchRenderedCardsInPlace() {
    if (!shadowRoot) return;
    updateTabCounters();
    updateActiveSummaryBanner();
    const cards = qSA('.dl-eitem');
    if (!cards.length) return renderEntries();

    for (const card of cards) {
      const item = wbEntries.find(e => String(e.uid) === card.getAttribute('data-card-uid'));
      if (!item) continue;
      const isGb = isGenderbendEntry(item), isOn = isEntryEnabled(item);
      const color = isGb ? DOULUO_CFG.c.pink : DOULUO_CFG.c.success;
      const titleEl = card.querySelector('.dl-card-title');
      if (titleEl) titleEl.style.color = isOn ? '#fff' : '#94a3b8';

      const tog = card.querySelector('.dl-tog');
      if (tog && tog.getAttribute('data-state') !== String(isOn)) {
        tog.setAttribute('data-state', String(isOn));
        tog.style.background = isOn ? color : 'rgba(255,255,255,.08)';
        tog.style.border = `1px solid ${isOn ? color : 'rgba(255,255,255,.1)'}`;
        const k = tog.querySelector('.dl-tog-k');
        if (k) k.style.left = isOn ? 'calc(100% - 20px)' : '2px';
      }
      const baseBtn = card.querySelector('.dl-base-btn');
      if (baseBtn) {
        const isBaseOn = isAnyBaseEntryEnabled(findRuleForEntry(item), wbEntries);
        if (baseBtn.getAttribute('data-base-state') !== String(isBaseOn)) {
          baseBtn.setAttribute('data-base-state', String(isBaseOn));
          baseBtn.classList.toggle('on', isBaseOn);
        }
      }
    }
  }

  const PANEL_CSS = `
    :host{color-scheme:dark}*,*::before,*::after{box-sizing:border-box}
    .dl-body,.dl-elist,.dl-prev-body{scrollbar-width:thin;scrollbar-color:rgba(148,163,184,.28) transparent}
    .dl-body::-webkit-scrollbar,.dl-elist::-webkit-scrollbar,.dl-prev-body::-webkit-scrollbar{width:5px;height:5px}
    .dl-body::-webkit-scrollbar-track,.dl-elist::-webkit-scrollbar-track,.dl-prev-body::-webkit-scrollbar-track{background:transparent}
    .dl-body::-webkit-scrollbar-thumb,.dl-elist::-webkit-scrollbar-thumb,.dl-prev-body::-webkit-scrollbar-thumb{background:rgba(148,163,184,.25);border-radius:99px}
    .dl-body::-webkit-scrollbar-thumb:hover,.dl-elist::-webkit-scrollbar-thumb:hover,.dl-prev-body::-webkit-scrollbar-thumb:hover{background:rgba(244,114,182,.65)}
    .dl-body::-webkit-scrollbar-button,.dl-elist::-webkit-scrollbar-button,.dl-prev-body::-webkit-scrollbar-button{display:none;width:0;height:0}

    #dl-panel{--dl-bg:#090b10;--dl-era-color:#3b82f6;position:fixed;top:50px;left:50%;transform:translateX(-50%);width:94%;max-width:940px;max-height:88vh;display:flex;flex-direction:column;background:var(--dl-bg);color:#e5e7eb;border:1px solid rgba(255,255,255,.15);border-radius:24px;box-shadow:0 40px 100px rgba(0,0,0,.95),0 0 0 1px inset rgba(255,255,255,.08);overflow:hidden;font:14px/1.4 'Inter','Be Vietnam Pro','Segoe UI',system-ui,sans-serif;pointer-events:auto}
    .dl-hdr{height:62px;display:flex;align-items:center;justify-content:space-between;padding:0 22px;position:relative;background:#0f121a;border-bottom:1px solid rgba(255,255,255,.1);flex-shrink:0}
    .dl-hdr::after{content:'';position:absolute;bottom:-1px;left:0;width:45%;height:2px;background:linear-gradient(90deg,transparent,var(--dl-era-color),transparent)}
    .dl-hdr-t{font-size:16px;font-weight:800;display:flex;align-items:center;gap:10px;color:#f8fafc}
    .dl-hdr-sub{font-size:11px;color:#f472b6;font-weight:700;text-transform:uppercase;letter-spacing:.8px;padding:4px 8px;background:rgba(236,72,153,.12);border:1px solid rgba(236,72,153,.3);border-radius:6px}
    .dl-close{background:#1a1e2b;border:1px solid rgba(255,255,255,.1);color:#94a3b8;padding:8px 14px;border-radius:12px;cursor:pointer;font:700 12px inherit;transition:.2s}
    .dl-close:hover{background:#ef4444;color:#fff;border-color:#ef4444}
    .dl-body{padding:18px 22px;overflow-y:auto;flex:1}
    .dl-sec{font-size:13px;font-weight:800;color:#fff;text-transform:uppercase;letter-spacing:.5px;display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:12px;flex-wrap:wrap}
    .dl-sec-left{display:flex;align-items:center;gap:8px}
    .dl-sec-left::before{content:'';display:block;width:6px;height:14px;background:var(--dl-era-color);border-radius:3px}
    .dl-sec-sub{font-size:11px;color:#64748b;font-weight:500;text-transform:none;letter-spacing:0}
    .dl-tabs{display:flex;background:#000;border-radius:14px;padding:6px;gap:4px;box-shadow:inset 0 2px 10px rgba(0,0,0,.8);min-height:44px;margin-bottom:16px}
    .dl-tab{flex:1;padding:10px;font-size:13px;font-weight:700;border-radius:10px;color:#94a3b8;cursor:pointer;transition:.2s;text-align:center;position:relative;z-index:1;user-select:none}
    .dl-tab::before{content:'';position:absolute;inset:0;background:var(--tc);opacity:0;z-index:-1;border-radius:10px;transition:.2s}
    .dl-tab:hover{color:#fff}.dl-tab:hover::before{opacity:.15}
    .dl-tab.on{color:#fff;text-shadow:0 0 10px var(--tc)}.dl-tab.on::before{opacity:.3;box-shadow:inset 0 0 0 1px var(--tc)}
    .dl-tab-cnt{display:inline-block;margin-left:5px;font-size:11px;padding:1px 6px;border-radius:99px;background:rgba(255,255,255,.08);color:#cbd5e1}
    .dl-tab.on .dl-tab-cnt{background:rgba(255,255,255,.18);color:#fff}
    .dl-search-wrap{position:relative;min-width:170px;max-width:220px}
    #dl-search-input{width:100%;padding:6px 10px 6px 28px;border-radius:8px;font:11.5px inherit;background:#07090e;border:1px solid rgba(255,255,255,.12);color:#e5e7eb;outline:none}
    #dl-search-input:focus{border-color:var(--dl-era-color)}
    .dl-search-icon{position:absolute;left:8px;top:50%;transform:translateY(-50%);font-size:11px;color:#64748b;pointer-events:none}
    .dl-gb-bar{display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:space-between;padding:12px 14px;background:#121622;border:1px solid rgba(236,72,153,.25);border-radius:14px;margin-bottom:12px}
    .dl-gb-switches,.dl-gb-actions{display:flex;flex-wrap:wrap;gap:8px;align-items:center}
    .dl-gb-sw{display:inline-flex;align-items:center;gap:8px;cursor:pointer;font-size:12px;font-weight:600;color:#e2e8f0;user-select:none}
    .dl-mini-btn{padding:6px 10px;border-radius:8px;font:700 11px inherit;cursor:pointer;border:1px solid rgba(255,255,255,.12);background:#1a1e2b;color:#cbd5e1;transition:.15s}
    .dl-mini-btn:hover{background:#262c3f;color:#fff;border-color:rgba(255,255,255,.3)}
    .dl-mini-btn.pink{background:rgba(236,72,153,.15);border-color:rgba(236,72,153,.4);color:#f9a8d4}.dl-mini-btn.pink:hover{background:#ec4899;color:#fff}
    .dl-mini-btn.emerald{background:rgba(16,185,129,.14);border-color:rgba(16,185,129,.4);color:#6ee7b7}.dl-mini-btn.emerald:hover{background:#10b981;color:#fff}
    .dl-mini-btn.active-flt{background:var(--dl-era-color);color:#fff;border-color:var(--dl-era-color)}
    .dl-elist{display:grid;grid-template-columns:repeat(auto-fill,minmax(285px,1fr));gap:10px;max-height:310px;overflow-y:auto;padding-right:6px}
    .dl-eitem{display:flex;justify-content:space-between;align-items:center;padding:11px 14px;background:#161a26;border:1px solid rgba(255,255,255,.06);border-radius:14px;transition:.15s}
    .dl-eitem.gb-item{border-left:3px solid #ec4899}
    .dl-eitem:hover{background:#1e2436;border-color:rgba(255,255,255,.2)}
    .dl-gb-badge{display:inline-block;font-size:10px;font-weight:800;padding:2px 6px;border-radius:5px;background:rgba(236,72,153,.18);color:#f472b6;border:1px solid rgba(236,72,153,.35);margin-bottom:3px}
    .dl-gb-map{display:block;font-size:11px;color:#f9a8d4;font-weight:600;margin-top:2px}
    .dl-ctrl-group{display:flex;align-items:center;gap:6px;flex-shrink:0}
    .dl-prev-btn,.dl-base-btn{display:inline-flex;align-items:center;justify-content:center;border-radius:9px;font-weight:700;cursor:pointer;transition:.15s;user-select:none;background:#0d111a;border:1px solid rgba(255,255,255,.1)}
    .dl-prev-btn{width:26px;height:26px;font-size:12px;color:#94a3b8}.dl-prev-btn:hover{background:#1e293b;color:#fff}
    .dl-base-btn{gap:4px;padding:5px 8px;font-size:11px;color:#64748b}.dl-base-btn:hover{background:#161d2e;border-color:rgba(59,130,246,.45);color:#94a3b8}
    .dl-base-btn.on{background:#10203a;border-color:rgba(59,130,246,.75);color:#60a5fa;box-shadow:0 0 10px rgba(59,130,246,.2)}
    .dl-tog{position:relative;width:42px;height:24px;border-radius:20px;cursor:pointer;transition:.15s;flex-shrink:0}
    .dl-tog-k{position:absolute;top:2px;width:18px;height:18px;background:#fff;border-radius:50%;transition:left .15s;pointer-events:none}
    .dl-empty{text-align:center;color:#64748b;font-size:13px;font-style:italic;padding:20px;grid-column:1/-1}

    /* Modal Xem Nhanh Nội Dung Entry */
    .dl-prev-overlay{position:absolute;inset:0;background:rgba(5,7,12,.88);backdrop-filter:blur(6px);z-index:100;display:flex;align-items:center;justify-content:center;padding:18px}
    .dl-prev-card{width:100%;max-width:680px;max-height:82vh;background:#0f131e;border:1px solid rgba(236,72,153,.4);border-radius:18px;display:flex;flex-direction:column;overflow:hidden;box-shadow:0 25px 60px rgba(0,0,0,.9)}
    .dl-prev-hdr{padding:14px 18px;background:#151a28;border-bottom:1px solid rgba(255,255,255,.08);display:flex;justify-content:space-between;align-items:center;gap:10px;flex-shrink:0}
    .dl-prev-title{font-size:13px;font-weight:800;color:#f9a8d4;word-break:break-word}
    .dl-prev-meta{font-size:11px;margin-left:6px}
    .dl-prev-close{padding:5px 12px;border-radius:8px;background:#1f2638;color:#cbd5e1;font-size:11px;font-weight:700;cursor:pointer;border:1px solid rgba(255,255,255,.12);flex-shrink:0;transition:.15s}
    .dl-prev-close:hover{background:#ef4444;color:#fff;border-color:#ef4444}
    .dl-prev-body{padding:16px 18px;overflow-y:auto;font-size:12.5px;line-height:1.65;color:#e2e8f0;white-space:pre-wrap;font-family:ui-monospace,SFMono-Regular,Menlo,monospace}

    @media(max-width:768px){#dl-panel{top:44px;width:96%;max-height:90vh}.dl-hdr{padding:0 12px;height:54px}.dl-hdr-t{font-size:14px}.dl-tabs{overflow-x:auto;padding:4px}.dl-tab{flex:0 0 auto;white-space:nowrap;padding:8px 12px;font-size:12px}.dl-body{padding:12px}.dl-elist{grid-template-columns:1fr;max-height:260px}.dl-gb-bar{flex-direction:column;align-items:stretch}.dl-search-wrap{max-width:100%;flex:1}}
  `;

  function createPanel() {
    loadSavedCfg();
    DOULUO_CFG.searchQuery = '';
    closePanel();

    shadowHost = hostDoc.createElement('div');
    shadowHost.id = 'dl-gb-shadow-host';
    shadowHost.style.cssText = 'all:initial!important;position:fixed!important;inset:0!important;display:block!important;z-index:2147483000!important;pointer-events:none!important;overflow:visible!important';
    shadowRoot = shadowHost.attachShadow({ mode: 'open' });

    const styleEl = hostDoc.createElement('style');
    styleEl.textContent = PANEL_CSS;
    const wrapper = hostDoc.createElement('div');
    wrapper.innerHTML = `
      <div id="dl-panel">
        <div class="dl-hdr">
          <div class="dl-hdr-t"><span>🌸 Bộ Điều Khiển Nữ Hóa & Thế Giới Thư</span><span class="dl-hdr-sub">Hologram V7.5.2</span></div>
          <button type="button" class="dl-close" id="dl-close">ĐÓNG [ESC]</button>
        </div>
        <div class="dl-body">
          <div class="dl-tabs" id="dl-tabs">
            <div class="dl-tab" data-t="dou1" data-color="#60a5fa" style="--tc:#60a5fa">Đấu La I <span class="dl-tab-cnt" style="display:none"></span></div>
            <div class="dl-tab" data-t="dou2" data-color="#34d399" style="--tc:#34d399">Đấu La II <span class="dl-tab-cnt" style="display:none"></span></div>
            <div class="dl-tab" data-t="dou3" data-color="#f472b6" style="--tc:#f472b6">Đấu La III <span class="dl-tab-cnt" style="display:none"></span></div>
            <div class="dl-tab" data-t="common" data-color="#a78bfa" style="--tc:#a78bfa">Tự Chọn Khác <span class="dl-tab-cnt" style="display:none"></span></div>
          </div>
          <div>
            <div class="dl-sec">
              <div class="dl-sec-left">Thiết Lập Nữ Hóa & Tự Chọn <span class="dl-sec-sub">// Compact & Shadow Isolated</span></div>
              <div class="dl-gb-actions">
                <div class="dl-search-wrap"><span class="dl-search-icon">🔍</span><input type="text" id="dl-search-input" placeholder="Tìm nhanh nhân vật..." /></div>
                <button type="button" class="dl-mini-btn flt-btn" data-flt="all">Tất cả</button>
                <button type="button" class="dl-mini-btn flt-btn" data-flt="genderbend">🌸 Chỉ Nữ Hóa</button>
                <button type="button" class="dl-mini-btn flt-btn" data-flt="other">✨ Tự chọn khác</button>
              </div>
            </div>
            <div class="dl-gb-bar">
              <div class="dl-gb-switches">
                <label class="dl-gb-sw"><input type="checkbox" id="dl-chk-autoreplace" ${DOULUO_CFG.autoPromptReplace ? 'checked' : ''} style="accent-color:#ec4899;width:16px;height:16px;cursor:pointer" /><span>⚡ Tự động đổi tên Nữ Hóa ở các entry khác khi gửi AI</span></label>
                <label class="dl-gb-sw"><input type="checkbox" id="dl-chk-autobase" ${DOULUO_CFG.autoDisableBase ? 'checked' : ''} style="accent-color:#10b981;width:16px;height:16px;cursor:pointer" /><span>🔒 Tự tắt Entry Nam gốc tương ứng</span></label>
              </div>
              <div class="dl-gb-actions">
                <button type="button" class="dl-mini-btn pink" id="dl-btn-gbon">🌸 Bật hết Nữ Hóa nhánh này</button>
                <button type="button" class="dl-mini-btn" id="dl-btn-gboff">🔄 Tắt hết Nữ Hóa nhánh này</button>
                <button type="button" class="dl-mini-btn emerald" id="dl-btn-sync-mvu">🧬 Đồng bộ Biến MVU</button>
              </div>
            </div>
            <div id="dl-active-summary" style="margin-bottom:10px;font-size:12px;color:#f9a8d4;padding:8px 12px;background:rgba(236,72,153,.08);border:1px solid rgba(236,72,153,.2);border-radius:10px;display:none"></div>
            <div class="dl-elist" id="dl-elist"><div class="dl-empty">Đang quét liên kết Worldbook...</div></div>
          </div>
        </div>
      </div>
    `;
    shadowRoot.append(styleEl, wrapper);
    hostDoc.body.appendChild(shadowHost);

    const panelEl = qS('#dl-panel');
    for (const ev of ['click', 'pointerdown', 'pointerup', 'dblclick', 'contextmenu', 'keydown', 'keyup']) {
      panelEl.addEventListener(ev, e => e.stopPropagation());
    }
    addUiListener(hostDoc, 'pointerdown', e => { if (shadowHost && !e.composedPath().includes(shadowHost)) closePanel(); }, true);
    addUiListener(hostDoc, 'keydown', e => {
      if (e.key === 'Escape' && shadowHost) {
        e.preventDefault(); e.stopPropagation();
        const modal = qS('#dl-preview-modal');
        if (modal) modal.remove(); else closePanel();
      }
    }, true);

    qS('#dl-close').addEventListener('click', closePanel);
    qS('#dl-tabs').addEventListener('click', e => {
      const t = e.target.closest('.dl-tab');
      if (t) { DOULUO_CFG.activeTab = t.getAttribute('data-t'); updateThemeColor(); refreshTabs(); renderEntries(); }
    });
    panelEl.addEventListener('click', e => {
      const flt = e.target.closest('.flt-btn');
      if (flt) { DOULUO_CFG.filterMode = flt.getAttribute('data-flt'); saveCfg(); return renderEntries(); }
      const tog = e.target.closest('.dl-tog');
      if (tog) { e.stopPropagation(); return toggleEntry(tog.getAttribute('data-uid'), tog.getAttribute('data-state') !== 'true'); }
      const base = e.target.closest('.dl-base-btn');
      if (base) { e.stopPropagation(); return toggleBaseForEntry(base.getAttribute('data-uid'), base.getAttribute('data-base-state') !== 'true'); }
      const prev = e.target.closest('.dl-prev-btn');
      if (prev) { e.stopPropagation(); return openEntryPreview(prev.getAttribute('data-uid')); }
    });
    qS('#dl-search-input').addEventListener('input', e => { DOULUO_CFG.searchQuery = String(e.target.value || '').trim().toLowerCase(); renderEntries(); });
    qS('#dl-chk-autoreplace').addEventListener('change', e => { DOULUO_CFG.autoPromptReplace = Boolean(e.target.checked); saveCfg(); updateActiveSummaryBanner(); });
    qS('#dl-chk-autobase').addEventListener('change', e => { DOULUO_CFG.autoDisableBase = Boolean(e.target.checked); saveCfg(); });
    qS('#dl-btn-gbon').addEventListener('click', () => batchToggleGenderbendInTab(true));
    qS('#dl-btn-gboff').addEventListener('click', () => batchToggleGenderbendInTab(false));
    qS('#dl-btn-sync-mvu').addEventListener('click', syncGenderbendIntoMvuVars);

    initPanel();
  }

  async function initPanel() {
    epoch += 1;
    const ver = epoch;
    const vars = await readAllVars(ver);
    if (!isCurrentEpoch(ver) || !shadowRoot) return;
    cachedCurEra = detectCurrentEraFromVars(vars);
    DOULUO_CFG.activeTab = eraToTabKey(cachedCurEra);
    updateThemeColor();
    refreshTabs();

    if (!(await scanWorldbook()) || !isCurrentEpoch(ver) || !shadowRoot) {
      const el = qS('#dl-elist');
      if (el) el.innerHTML = '<div class="dl-empty" style="color:#ef4444">Không phát hiện thế giới thư liên kết với nhân vật</div>';
      return;
    }

    if (DOULUO_CFG.autoDisableBase && wbBookName) {
      const updateWb = typeof updateWorldbookWith === 'function' ? updateWorldbookWith : hostWin.TavernHelper?.updateWorldbookWith;
      const locked = applyActiveBaseLocks(wbEntries);
      if (locked.some((e, i) => isEntryEnabled(e) !== isEntryEnabled(wbEntries[i])) && updateWb) {
        wbEntries = locked;
        updateWb(wbBookName, entries => applyActiveBaseLocks(extractEntriesArr(entries))).catch(() => {});
      }
    }
    renderEntries();
  }

  function renderEntries() {
    if (!shadowRoot) return;
    updateTabCounters();
    updateActiveSummaryBanner();
    const el = qS('#dl-elist');
    if (!el) return;

    const { activeTab: tab, filterMode: flt, searchQuery: q } = DOULUO_CFG;
    for (const btn of qSA('.flt-btn')) btn.classList.toggle('active-flt', btn.getAttribute('data-flt') === flt);

    let list = wbEntries.filter(e => entryCategory(e) === tab);
    if (flt === 'genderbend') list = list.filter(isGenderbendEntry);
    else if (flt === 'other') list = list.filter(e => !isGenderbendEntry(e));
    if (q) {
      list = list.filter(e => {
        const r = findRuleForEntry(e);
        return `${entryTitle(e)} ${r?.male_name || ''} ${r?.female_name || ''}`.toLowerCase().includes(q);
      });
    }
    if (!list.length) { el.innerHTML = '<div class="dl-empty">Không có mục nào khớp với bộ lọc hoặc từ khóa tìm kiếm.</div>'; return; }

    el.innerHTML = list
      .sort((a, b) => (isGenderbendEntry(a) ? 0 : 1) - (isGenderbendEntry(b) ? 0 : 1) || entryTitle(a).localeCompare(entryTitle(b), 'vi-VN'))
      .map(item => {
        const name = entryTitle(item).replace(/\[Tự chọn\]-?|\[Đấu .\]-?|^Nhân vật-?/g, '').trim();
        const rule = findRuleForEntry(item), isGb = isGenderbendEntry(item), isOn = isEntryEnabled(item);
        const color = isGb ? DOULUO_CFG.c.pink : DOULUO_CFG.c.success;
        const isBaseOn = rule ? isAnyBaseEntryEnabled(rule, wbEntries) : false;
        const badge = isGb
          ? '<span class="dl-gb-badge">🌸 NỮ HÓA</span>'
          : '<span class="dl-gb-badge" style="background:rgba(59,130,246,.15);color:#93c5fd;border-color:rgba(59,130,246,.3)">✨ TỰ CHỌN</span>';
        const mapHtml = rule?.is_genderbend
          ? `<span class="dl-gb-map">${rule.badge_note ? escapeHtml(rule.badge_note) : (rule.char_group === 'boi_boi' || rule.same_name || rule.male_name === rule.female_name ? `Giữ tên: ${escapeHtml(rule.female_name)} (giới tính Nữ)` : rule.keep_original_name ? `Giữ tên: ${escapeHtml(rule.male_name)} (giả nam trang)` : `Đổi tên: ${escapeHtml(rule.male_name)} ➔ ${escapeHtml(rule.female_name)}`)}</span>`
          : '';
        const baseBtn = rule
          ? `<span role="button" tabindex="0" class="dl-base-btn ${isBaseOn ? 'on' : ''}" data-uid="${item.uid}" data-base-state="${isBaseOn}">👤 Gốc</span>`
          : '';
        return `<div class="dl-eitem ${isGb ? 'gb-item' : ''}" data-card-uid="${item.uid}"><div style="flex:1;margin-right:8px;line-height:1.35;word-break:break-word">${badge}<div class="dl-card-title" style="font-size:12.5px;font-weight:700;color:${isOn ? '#fff' : '#94a3b8'}">${escapeHtml(name)}</div>${mapHtml}</div><div class="dl-ctrl-group"><span role="button" tabindex="0" class="dl-prev-btn" data-uid="${item.uid}">👁️</span>${baseBtn}<div class="dl-tog" data-uid="${item.uid}" data-state="${isOn}" style="background:${isOn ? color : 'rgba(255,255,255,.08)'};border:1px solid ${isOn ? color : 'rgba(255,255,255,.1)'}"><div class="dl-tog-k" style="left:${isOn ? 'calc(100% - 20px)' : '2px'}"></div></div></div></div>`;
      }).join('');
  }

  /* ===== Hooks & Lifecycle ===== */
  function registerTrackedEvent(evOn, evRemove, eventName, handler) {
    if (!eventName || typeof evOn !== 'function' || eventUnsubscribers.has(eventName)) return;
    try {
      const h = evOn(eventName, handler);
      eventUnsubscribers.set(eventName, () => typeof h?.stop === 'function' ? h.stop() : typeof h === 'function' ? h() : evRemove?.(eventName, handler));
    } catch (_) {}
  }

  function setupPromptInterceptors() {
    const evOn = typeof eventOn === 'function' ? eventOn : hostWin.TavernHelper?.eventOn;
    const evRemove = typeof eventRemoveListener === 'function' ? eventRemoveListener : hostWin.TavernHelper?.eventRemoveListener;
    if (!evOn) return;
    const evs = window.tavern_events || hostWin.tavern_events || {};

    registerTrackedEvent(evOn, evRemove, evs.CHAT_CHANGED || 'chat_changed', async () => {
      if (!runtimeActive) return;
      wbEntries = []; wbBookName = ''; wbDirty = true;
      await scanWorldbook();
      if (shadowRoot) initPanel();
    });

    let isEnforcingBaseLock = false;
    async function enforceBaseLocksPass() {
      if (!runtimeActive || isWbSyncing || isEnforcingBaseLock || !DOULUO_CFG.autoDisableBase || !wbBookName) return;
      if (!shadowRoot && !getActiveRules().length) return;
      isEnforcingBaseLock = true;
      try {
        await scanWorldbook();
        if (!runtimeActive) return;
        const locked = applyActiveBaseLocks(wbEntries);
        if (locked.some((e, i) => isEntryEnabled(e) !== isEntryEnabled(wbEntries[i]))) {
          const updateWb = typeof updateWorldbookWith === 'function' ? updateWorldbookWith : hostWin.TavernHelper?.updateWorldbookWith;
          if (updateWb) {
            wbEntries = locked;
            await updateWb(wbBookName, entries => applyActiveBaseLocks(extractEntriesArr(entries)));
            if (shadowRoot) patchRenderedCardsInPlace();
          }
        } else if (shadowRoot) patchRenderedCardsInPlace();
      } finally { isEnforcingBaseLock = false; }
    }

    registerTrackedEvent(evOn, evRemove, evs.WORLDINFO_UPDATED || 'worldinfo_updated', () => {
      if (!runtimeActive || isWbSyncing) return;
      wbDirty = true;
      clearTimerGroup(lockSettleTimers);
      scheduleTimer(enforceBaseLocksPass, 600, lockSettleTimers);
    });

    registerTrackedEvent(evOn, evRemove, evs.GENERATION_STARTED || 'generation_started', async () => {
      if (runtimeActive) {
        protectedGenderbendBlocks.clear();
        if (wbDirty || !wbEntries.length) await scanWorldbook();
      }
    });

    registerTrackedEvent(evOn, evRemove, evs.WORLD_INFO_ACTIVATED || 'world_info_activated', entries => {
      if (!runtimeActive || !DOULUO_CFG.autoPromptReplace || !Array.isArray(entries)) return;
      const rules = getActiveRules();
      if (!rules.length) return;
      for (const e of entries) {
        if (typeof e?.content !== 'string') continue;
        if (entryTitle(e).includes('[Tự chọn]') || entryTitle(e).includes('[AU Thiên Hồ]') || isGenderbendEntry(e) || GENDERBEND_RULES.some(r => isEntryMatchedAsCompanion(e, r))) registerProtectedGenderbendBlock(e.content);
        else e.content = applyGenderbendToText(e.content, rules);
      }
    });

    registerTrackedEvent(evOn, evRemove, evs.CHAT_COMPLETION_PROMPT_READY || 'chat_completion_prompt_ready', data => {
      if (!runtimeActive || !DOULUO_CFG.autoPromptReplace || !Array.isArray(data?.chat)) return;
      const rules = getActiveRules();
      if (!rules.length) return;
      for (const m of data.chat) {
        if (!m) continue;
        if (typeof m.content === 'string') m.content = applyGenderbendToText(m.content, rules);
        else if (Array.isArray(m.content)) m.content.forEach(p => { if (p?.type === 'text' && typeof p.text === 'string') p.text = applyGenderbendToText(p.text, rules); });
      }
      const dir = buildGenderbendSystemDirective(rules);
      if (dir && !data.chat.some(m => typeof m?.content === 'string' && m.content.includes('<Quy tắc Ánh Xạ Nữ Hóa Đang Bật>'))) {
        const sys = data.chat.find(m => m?.role === 'system' && typeof m.content === 'string');
        if (sys) sys.content = `${dir}\n\n${sys.content}`;
        else data.chat.unshift({ role: 'system', content: dir });
      }
    });

    registerTrackedEvent(evOn, evRemove, evs.GENERATE_AFTER_COMBINE_PROMPTS || 'generate_after_combine_prompts', data => {
      if (!runtimeActive || !DOULUO_CFG.autoPromptReplace || typeof data?.prompt !== 'string') return;
      const rules = getActiveRules();
      if (!rules.length) return;
      data.prompt = applyGenderbendToText(data.prompt, rules);
      const dir = buildGenderbendSystemDirective(rules);
      if (dir && !data.prompt.includes('<Quy tắc Ánh Xạ Nữ Hóa Đang Bật>')) data.prompt = `${dir}\n\n${data.prompt}`;
    });
  }

  function destroyRuntime() {
    if (!runtimeActive) return;
    runtimeActive = false;
    epoch += 1;
    clearTimerGroup(lockSettleTimers);
    for (const id of activeTimers) window.clearTimeout(id);
    activeTimers.clear();
    for (const r of yieldWaiters) try { r(); } catch (_) {}
    yieldWaiters.clear();
    for (const stop of eventUnsubscribers.values()) try { stop(); } catch (_) {}
    eventUnsubscribers.clear();
    closePanel();
    try { if (hostWin[RUNTIME_SLOT] === runtimeInstance) delete hostWin[RUNTIME_SLOT]; } catch (_) {}
  }

  const runtimeInstance = { destroy: destroyRuntime, open: createPanel, refresh: () => { if (shadowRoot) initPanel(); } };
  hostWin[RUNTIME_SLOT] = runtimeInstance;
  window.addEventListener('pagehide', destroyRuntime);

  $(() => {
    if (!runtimeActive) return;
    loadSavedCfg();
    setupPromptInterceptors();
    window.setTimeout(() => { if (runtimeActive) scanWorldbook(); }, 2500);

    const evOn = typeof eventOn === 'function' ? eventOn : hostWin.TavernHelper?.eventOn;
    const evRemove = typeof eventRemoveListener === 'function' ? eventRemoveListener : hostWin.TavernHelper?.eventRemoveListener;
    const getBtnEv = typeof getButtonEvent === 'function' ? getButtonEvent : hostWin.TavernHelper?.getButtonEvent;
    const addBtn = typeof appendInexistentScriptButtons === 'function' ? appendInexistentScriptButtons : hostWin.TavernHelper?.appendInexistentScriptButtons;

    if (typeof addBtn === 'function' && typeof evOn === 'function' && typeof getBtnEv === 'function') {
      addBtn([{ name: DOULUO_CFG.btnName, visible: true }]);
      const toggleFn = () => { if (runtimeActive) shadowHost ? closePanel() : createPanel(); };
      registerTrackedEvent(evOn, evRemove, getBtnEv(DOULUO_CFG.btnName), toggleFn);
      try { registerTrackedEvent(evOn, evRemove, getBtnEv(DOULUO_CFG.legacyBtnName), toggleFn); } catch (_) {}
    }
  });
})();
// DL-VN-REMOTE-END
