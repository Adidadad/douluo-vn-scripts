// DL-VN-REMOTE floor.js 2.5.2
;(function(){try{var D=(window.parent&&window.parent!==window&&window.parent.document)||document;if(!D.getElementById('dl-font-opensans')){var l=D.createElement('link');l.id='dl-font-opensans';l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Open+Sans:wght@400;500;600;700&display=swap&subset=vietnamese';D.head.append(l);}if(!D.getElementById('dl-font-prose')){var f=D.createElement('link');f.id='dl-font-prose';f.rel='stylesheet';f.href='https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;500;600;700&family=JetBrains+Mono:wght@400;600&family=Lora:ital,wght@0,400;0,500;0,600;0,700;1,400&family=Noto+Serif:ital,wght@0,400;0,500;0,600;0,700;1,400&display=swap';D.head.append(f);}}catch(e){}})();
const PROSE_CSS = "/* ═══════════════ Cuộn Tranh Chính Văn Đấu La: Giấy Ngà Ấm / Trắng Tối Giản / Lăng Kính Quang Học (Tách biệt khỏi thanh trạng thái; tiền tố dlp-) ═══════════════ */\n[data-dlp-theme]:not(html){\n  container-type:inline-size;container-name:dlp;\n  position:relative;isolation:isolate;overflow:visible;\n  box-sizing:border-box;margin:.35em 0 .6em;\n  padding:28px 26px 26px;\n  border-radius:6px;\n  font-size:var(--dlp-fs,15px);\n  --dlp-av:64px;\n  line-height:1.86;\n  text-align:left;\n  letter-spacing:0;\n  font-variant-numeric:tabular-nums;\n  --dlp-serif:\"Noto Serif\",\"Source Serif 4\",\"Georgia\",\"Times New Roman\",\"Noto Serif SC\",serif;\n  --dlp-sans:\"Be Vietnam Pro\",\"Open Sans\",\"Segoe UI\",system-ui,sans-serif;\n  --dlp-kai:\"Lora\",\"Noto Serif\",\"Georgia\",serif;\n  --dlp-mono:\"JetBrains Mono\",\"Cascadia Mono\",\"SFMono-Regular\",Consolas,monospace;\n  --dlp-title:var(--dlp-serif);\n  --dlp-num:var(--dlp-serif);\n  --dlp-body-font:var(--dlp-serif);\n  --dlp-ease:cubic-bezier(.22,1,.36,1);\n  --dlp-grain:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='.55'/%3E%3C/svg%3E\");\n  color:var(--dlp-ink);\n  background:var(--dlp-sheet);\n  border:1px solid var(--dlp-sheet-edge);\n  box-shadow:var(--dlp-sheet-shadow);\n  font-family:var(--dlp-body-font);\n}\n/* Tô màu sẵn không nhấp nháy khi stream: ngay từ 0ms khi Tửu Quán chèn [data-dl-content] thô trước lúc JS gắn thuộc tính (hoặc bản sao .TH-streaming),\n   khóa nền giấy và viền trùng khớp với trạng thái đã render theo html[data-dlp-root], tắt transition nền thường ngày để triệt tiêu nhấp nháy đen→ngà 0.28s */\nhtml:not([data-dlp-bg=\"native\"])[data-dlp-root=\"ivory\"] :is(.mes_text,.TH-streaming) [data-dl-content]:not([data-dlp-theme]){\n  box-sizing:border-box;margin:.35em 0 .6em;padding:28px 26px 26px;border-radius:6px;\n  background:#F4EFE4;color:#201B16;border:1px solid rgba(184,151,98,.38);box-shadow:0 8px 26px rgba(46,36,22,.08);\n}\nhtml:not([data-dlp-bg=\"native\"])[data-dlp-root=\"minimal\"] :is(.mes_text,.TH-streaming) [data-dl-content]:not([data-dlp-theme]){\n  box-sizing:border-box;margin:.35em 0 .6em;padding:28px 26px 26px;border-radius:3px;\n  background:#F7F5EF;color:#141414;border:1px solid rgba(20,20,20,.16);border-top:3px solid #161616;box-shadow:0 6px 22px rgba(20,20,20,.06);\n}\nhtml:not([data-dlp-bg=\"native\"]):not([data-dlp-host=\"dark\"])[data-dlp-root=\"prism\"] :is(.mes_text,.TH-streaming) [data-dl-content]:not([data-dlp-theme]){\n  box-sizing:border-box;margin:.35em 0 .6em;padding:28px 26px 26px;border-radius:6px;\n  background:#0B0E14;color:#ECEEF4;border:1px solid rgba(255,255,255,.12);box-shadow:0 14px 40px rgba(0,0,0,.55);\n}\nhtml[data-dlp-root=\"classic\"] :is(.mes_text,.TH-streaming) [data-dl-content]:not([data-dlp-theme]){\n  box-sizing:border-box;margin:.2em 0 .45em;padding:24px 0 4px;border-radius:0;\n  background:transparent;color:inherit;border:0;box-shadow:none;\n}\n[data-dlp-theme][data-dlp-font=\"native\"]{--dlp-body-font:inherit}\n[data-dlp-theme][data-dlp-font=\"sans\"]{--dlp-body-font:var(--dlp-sans)}\n[data-dlp-theme][data-dlp-font=\"kai\"]{--dlp-body-font:var(--dlp-kai)}\n[data-dlp-theme] *,[data-dlp-theme] *::before,[data-dlp-theme] *::after{box-sizing:border-box}\n[data-dlp-theme][data-dlp-open=\"1\"]:not(html),\n[data-dlp-theme]:not(html):has(> .dlp-ctrl.open){z-index:40}\n/* Tương thích plugin vẽ ảnh/frontend bên thứ ba (như st-chatu8 & iframe HTML nhúng): giữ giao diện nút bấm và nền iframe trong suốt, tránh xung đột color-scheme nền tối */\n[data-dlp-theme] .TH-render,[data-dlp-theme] iframe{color-scheme:light;background:transparent}\n[data-dlp-theme] .dlp-flow :is(.image-tag-button,.st-chatu8-image-button){\n  font-family:var(--dlp-sans);vertical-align:middle;margin:3px 6px 3px 0;pointer-events:auto;\n}\n[data-dlp-theme] .dlp-flow :is(.st-chatu8-image-span,.st-chatu8-image-container,.st-chatu8-collapse-wrapper){\n  max-width:100%;\n}\n[data-dlp-theme] .dlp-flow .st-chatu8-image-container img,\n[data-dlp-theme] .dlp-flow .st-chatu8-image-container video{\n  max-width:100%;height:auto;\n}\n[data-dlp-theme] .dlp-flow{position:relative;z-index:2}\n[data-dlp-theme] .dlp-flow > p{margin:.72em 0;color:var(--dlp-ink);line-height:1.88;overflow-wrap:anywhere}\n[data-dlp-theme] .dlp-flow > p:first-child{margin-top:0}\n[data-dlp-theme] .dlp-flow > p:last-child{margin-bottom:0}\n[data-dlp-theme] .dlp-flow > p.dlp-lead::first-letter{\n  font-family:var(--dlp-serif);font-size:1.68em;font-weight:700;line-height:1;\n  color:var(--dlp-lead-ink,var(--dlp-ink));padding-right:.12em;\n}\n[data-dlp-theme] .dlp{position:relative;margin:.95em 0;font-family:var(--dlp-body-font);font-style:normal;text-align:left;line-height:1.68;font-variant-numeric:tabular-nums}\n[data-dlp-theme] .dlp p{margin:0}\n[data-dlp-theme] .dlp strong,[data-dlp-theme] .dlp small,[data-dlp-theme] .dlp b,[data-dlp-theme] .dlp i{font-style:normal;text-decoration:none}\n[data-dlp-theme] .dlp:first-child{margin-top:0}\n.dlp-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}\n\n/* ══ Chủ đề 1: Giấy Ngà Ấm (ivory · Mặc định) ══ */\n[data-dlp-theme=\"ivory\"]{\n  color-scheme:light;\n  --dlp-sheet:#F4EFE4;\n  --dlp-sheet-edge:rgba(184,151,98,.38);\n  --dlp-sheet-shadow:0 8px 26px rgba(46,36,22,.08);\n  --dlp-bg:#F9F5EB;\n  --dlp-bg2:#EFE8D8;\n  --dlp-ink:#201B16;\n  --dlp-ink2:#5E5548;\n  --dlp-ink3:#8B806E;\n  --dlp-on:#201B16;\n  --dlp-on2:#62584A;\n  --dlp-on-line:rgba(184,151,98,.36);\n  --dlp-line:rgba(184,151,98,.34);\n  --dlp-line2:#B89558;\n  --dlp-acc:#C66E4B;\n  --dlp-acc-ink:#FCF9F2;\n  --dlp-gold:#B89352;\n  --dlp-ring-edge:rgba(160,126,72,.58);\n  --dlp-speech-bar:rgba(184,151,98,.75);\n  --dlp-speech-ul:rgba(198,110,75,.72);\n  --dlp-card-bg:rgba(252,248,239,.72);\n  --dlp-card-edge:rgba(184,151,98,.34);\n  --dlp-lead-ink:#1A1510;\n  --dlp-ctrl-bg:rgba(249,245,235,.92);\n  --dlp-ctrl-pop:#FCF9F2;\n}\n[data-dlp-theme=\"ivory\"]::before{\n  content:\"\";position:absolute;inset:0;border-radius:inherit;pointer-events:none;z-index:0;\n  background:radial-gradient(62% 38% at 100% 0%,rgba(220,194,142,.22),transparent 62%),\n             radial-gradient(56% 36% at 0% 100%,rgba(216,188,136,.20),transparent 60%);\n}\n[data-dlp-theme=\"ivory\"]::after{\n  content:\"\";position:absolute;inset:0;border-radius:inherit;pointer-events:none;z-index:0;\n  background-image:var(--dlp-grain);opacity:.035;\n}\n\n/* ══ Chủ đề 2: Trắng Tối Giản (minimal) ══ */\n[data-dlp-theme=\"minimal\"]{\n  color-scheme:light;\n  --dlp-sheet:#F7F5EF;\n  --dlp-sheet-edge:rgba(20,20,20,.16);\n  --dlp-sheet-shadow:0 6px 22px rgba(20,20,20,.06);\n  --dlp-bg:#FCFBF7;\n  --dlp-bg2:#EFECE4;\n  --dlp-ink:#141414;\n  --dlp-ink2:#4E4E4E;\n  --dlp-ink3:#7A7872;\n  --dlp-on:#141414;\n  --dlp-on2:#555555;\n  --dlp-on-line:rgba(20,20,20,.22);\n  --dlp-line:rgba(20,20,20,.18);\n  --dlp-line2:#181818;\n  --dlp-acc:#C02E2E;\n  --dlp-acc-ink:#FFFFFF;\n  --dlp-gold:#9F7B24;\n  --dlp-ring-edge:rgba(20,20,20,.45);\n  --dlp-speech-bar:#181818;\n  --dlp-speech-ul:#C02E2E;\n  --dlp-card-bg:rgba(255,254,250,.76);\n  --dlp-card-edge:rgba(20,20,20,.22);\n  --dlp-lead-ink:#0D0D0D;\n  --dlp-ctrl-bg:rgba(252,251,247,.94);\n  --dlp-ctrl-pop:#FFFFFF;\n  border-top:3px solid #161616;\n  border-radius:3px;\n}\n[data-dlp-theme=\"minimal\"]::before{\n  content:\"\";position:absolute;inset:0;border-radius:inherit;pointer-events:none;z-index:0;\n  background-image:linear-gradient(90deg,rgba(20,20,20,.048) 1px,transparent 1px);\n  background-size:20% 100%;background-position:10% 0;\n}\n[data-dlp-theme=\"minimal\"]::after{\n  content:\"\";position:absolute;left:16px;right:16px;top:3px;height:1px;pointer-events:none;z-index:1;\n  background:rgba(20,20,20,.72);\n}\n\n/* ══ Chủ đề 3: Lăng Kính Quang Học / Chế Độ Đêm (prism; hòa nền Tửu Quán khi nền tối, giữ nền đá hắc diệu khi nền sáng) ══ */\n[data-dlp-theme=\"prism\"]{\n  --dlp-sheet:#0B0E14;\n  --dlp-sheet-edge:rgba(255,255,255,.12);\n  --dlp-sheet-shadow:0 14px 40px rgba(0,0,0,.55);\n  --dlp-bg:#111622;\n  --dlp-bg2:#181F2F;\n  --dlp-ink:#ECEEF4;\n  --dlp-ink2:#A2ABC0;\n  --dlp-ink3:#727C92;\n  --dlp-on:#ECEEF4;\n  --dlp-on2:#A2ABC0;\n  --dlp-on-line:rgba(255,255,255,.18);\n  --dlp-line:rgba(255,255,255,.13);\n  --dlp-line2:rgba(255,255,255,.32);\n  --dlp-acc:#78C6FF;\n  --dlp-acc-ink:#08101A;\n  --dlp-gold:#E7C36A;\n  --dlp-ring-edge:rgba(255,255,255,.35);\n  --dlp-speech-bar:rgba(255,255,255,.38);\n  --dlp-speech-ul:linear-gradient(90deg,#DF6982,#8B78E8,#5CC8FF);\n  --dlp-card-bg:color-mix(in srgb,var(--SmartThemeBlurTintColor,#121826) 58%,rgba(255,255,255,.05));\n  --dlp-card-edge:rgba(255,255,255,.14);\n  --dlp-lead-ink:#F7F9FD;\n  --dlp-ctrl-bg:rgba(20,26,38,.88);\n  --dlp-ctrl-pop:#141A26;\n  --dlp-spec:linear-gradient(90deg,rgba(255,255,255,.06) 0%,#5EC8FF 18%,#A682FF 38%,#F278A8 56%,#F2C66D 76%,#5FE4C4 92%,rgba(255,255,255,.06) 100%);\n}\n[data-dlp-theme=\"prism\"]::before{\n  content:\"\";position:absolute;inset:0;border-radius:inherit;pointer-events:none;z-index:0;\n  background:radial-gradient(60% 42% at 95% 4%,rgba(116,184,255,.13),transparent 62%),\n             radial-gradient(48% 36% at 5% 96%,rgba(176,120,255,.10),transparent 64%),\n             linear-gradient(180deg,rgba(255,255,255,.025) 0%,transparent 28%);\n}\n[data-dlp-theme=\"prism\"]::after{\n  content:\"\";position:absolute;left:18px;right:18px;top:0;height:1.5px;pointer-events:none;z-index:3;\n  background:var(--dlp-spec);opacity:.92;\n}\n[data-dlp-theme=\"prism\"][data-dlp-host=\"dark\"]:not(html){\n  background:transparent;\n  border:0;\n  border-radius:0;\n  box-shadow:none;\n  padding:26px 2px 6px;\n  margin:.2em 0 .45em;\n  --dlp-sheet:transparent;\n  --dlp-bg:rgba(255,255,255,.06);\n  --dlp-bg2:rgba(255,255,255,.09);\n  --dlp-ink:var(--SmartThemeBodyColor,#ECEEF4);\n  --dlp-ink2:color-mix(in srgb,var(--SmartThemeBodyColor,#ECEEF4) 74%,transparent);\n  --dlp-ink3:color-mix(in srgb,var(--SmartThemeBodyColor,#ECEEF4) 52%,transparent);\n  --dlp-on:var(--SmartThemeBodyColor,#ECEEF4);\n  --dlp-on2:color-mix(in srgb,var(--SmartThemeBodyColor,#ECEEF4) 72%,transparent);\n  --dlp-lead-ink:var(--SmartThemeBodyColor,#F7F9FD);\n}\n[data-dlp-theme=\"prism\"][data-dlp-host=\"dark\"]::before,\n[data-dlp-theme=\"prism\"][data-dlp-host=\"dark\"]::after,\n[data-dlp-theme=\"prism\"][data-dlp-host=\"dark\"] > .dlp-orn{\n  display:none;\n}\n[data-dlp-theme=\"prism\"][data-dlp-host=\"dark\"] > .dlp-ctrl{top:0;right:0}\n\n/* ══ Chế độ nền gốc (tắt nền giấy/lăng kính ngoài, dùng nền gốc của Tửu Quán; giữ nguyên bố cục thẻ, ảnh đại diện và đối thoại) ══ */\n[data-dlp-theme][data-dlp-bg=\"native\"]:not(html){\n  background:transparent !important;\n  border:0 !important;\n  border-top:0 !important;\n  border-radius:0 !important;\n  box-shadow:none !important;\n  padding:26px 0 4px !important;\n  margin:.2em 0 .45em;\n}\n[data-dlp-theme][data-dlp-bg=\"native\"]::before,\n[data-dlp-theme][data-dlp-bg=\"native\"]::after,\n[data-dlp-theme][data-dlp-bg=\"native\"] > .dlp-orn{\n  display:none !important;\n}\n[data-dlp-theme][data-dlp-bg=\"native\"] > .dlp-ctrl{top:0;right:0}\n[data-dlp-theme][data-dlp-bg=\"native\"][data-dlp-surface=\"dark\"]{\n  --dlp-sheet:transparent;\n  --dlp-bg:rgba(255,255,255,.06);\n  --dlp-bg2:rgba(255,255,255,.09);\n  --dlp-ink:var(--SmartThemeBodyColor,#E6E9F0);\n  --dlp-ink2:color-mix(in srgb,var(--SmartThemeBodyColor,#E6E9F0) 74%,transparent);\n  --dlp-ink3:color-mix(in srgb,var(--SmartThemeBodyColor,#E6E9F0) 54%,transparent);\n  --dlp-on:var(--SmartThemeBodyColor,#E6E9F0);\n  --dlp-on2:color-mix(in srgb,var(--SmartThemeBodyColor,#E6E9F0) 72%,transparent);\n  --dlp-on-line:rgba(255,255,255,.20);\n  --dlp-line:rgba(255,255,255,.18);\n  --dlp-line2:rgba(255,255,255,.34);\n  --dlp-ring-edge:rgba(255,255,255,.36);\n  --dlp-speech-bar:rgba(255,255,255,.36);\n  --dlp-card-bg:color-mix(in srgb,var(--SmartThemeBlurTintColor,#141822) 56%,rgba(255,255,255,.05));\n  --dlp-card-edge:rgba(255,255,255,.16);\n  --dlp-lead-ink:var(--SmartThemeBodyColor,#F4F6FA);\n  --dlp-ctrl-bg:rgba(22,26,36,.82);\n  --dlp-ctrl-pop:#171B24;\n}\n[data-dlp-theme=\"prism\"] .dlp-ctrl-pop,\n[data-dlp-theme][data-dlp-bg=\"native\"][data-dlp-surface=\"dark\"] .dlp-ctrl-pop{color-scheme:dark}\n[data-dlp-theme][data-dlp-bg=\"native\"][data-dlp-surface=\"light\"]{\n  color-scheme:light;\n  --dlp-sheet:transparent;\n  --dlp-bg:rgba(0,0,0,.04);\n  --dlp-bg2:rgba(0,0,0,.07);\n  --dlp-ink:var(--SmartThemeBodyColor,#1E1B18);\n  --dlp-ink2:color-mix(in srgb,var(--SmartThemeBodyColor,#1E1B18) 72%,transparent);\n  --dlp-ink3:color-mix(in srgb,var(--SmartThemeBodyColor,#1E1B18) 54%,transparent);\n  --dlp-on:var(--SmartThemeBodyColor,#1E1B18);\n  --dlp-on2:color-mix(in srgb,var(--SmartThemeBodyColor,#1E1B18) 70%,transparent);\n  --dlp-on-line:rgba(24,22,20,.20);\n  --dlp-line:rgba(24,22,20,.18);\n  --dlp-line2:rgba(24,22,20,.36);\n  --dlp-ring-edge:rgba(24,22,20,.36);\n  --dlp-speech-bar:rgba(24,22,20,.36);\n  --dlp-card-bg:rgba(255,255,255,.52);\n  --dlp-card-edge:rgba(24,22,20,.16);\n  --dlp-lead-ink:var(--SmartThemeBodyColor,#12100E);\n  --dlp-ctrl-bg:rgba(252,250,246,.88);\n  --dlp-ctrl-pop:#FCFBF8;\n}\n/* ── Nền gốc: tự đồng bộ bảng màu viền, đường kẻ, gạch chân và thẻ theo 17 chủ đề Thanh trạng thái (html[data-dl-theme]) ── */\nhtml[data-dl-theme=\"xingqiong\"] [data-dlp-theme][data-dlp-bg=\"native\"]{--dlp-sb-acc:#63D8D0;--dlp-sb-gold:#E8BE62;--dlp-sb-line:rgba(160,185,220,.22);--dlp-sb-line2:rgba(232,190,98,.48);--dlp-sb-bg:#151C2A}\nhtml[data-dl-theme=\"yuge\"] [data-dlp-theme][data-dlp-bg=\"native\"]{--dlp-sb-acc:#187E7A;--dlp-sb-gold:#B6791E;--dlp-sb-line:rgba(34,90,98,.24);--dlp-sb-line2:rgba(182,121,30,.46);--dlp-sb-bg:#162225}\nhtml[data-dl-theme=\"shouzha\"] [data-dlp-theme][data-dlp-bg=\"native\"]{--dlp-sb-acc:#3D7CB4;--dlp-sb-gold:#C49238;--dlp-sb-line:rgba(184,173,149,.28);--dlp-sb-line2:rgba(196,146,56,.52);--dlp-sb-bg:#1E1C19}\nhtml[data-dl-theme=\"zhongduan\"] [data-dlp-theme][data-dlp-bg=\"native\"]{--dlp-sb-acc:#55C7DC;--dlp-sb-gold:#E2A63F;--dlp-sb-line:#2F3C46;--dlp-sb-line2:#4B5C68;--dlp-sb-bg:#1A2025}\nhtml[data-dl-theme=\"senlin\"] [data-dlp-theme][data-dlp-bg=\"native\"]{--dlp-sb-acc:#6FE3C4;--dlp-sb-gold:#D9A441;--dlp-sb-line:#2B3D31;--dlp-sb-line2:#4E6A4B;--dlp-sb-bg:#15231C}\nhtml[data-dl-theme=\"hai\"] [data-dlp-theme][data-dlp-bg=\"native\"]{--dlp-sb-acc:#F1CB6C;--dlp-sb-gold:#58DED3;--dlp-sb-line:rgba(150,228,216,.24);--dlp-sb-line2:rgba(150,228,216,.44);--dlp-sb-bg:#05222D}\nhtml[data-dl-theme=\"xing\"] [data-dlp-theme][data-dlp-bg=\"native\"]{--dlp-sb-acc:#FFD08F;--dlp-sb-gold:#A4EAFF;--dlp-sb-line:rgba(176,192,255,.24);--dlp-sb-line2:rgba(176,192,255,.42);--dlp-sb-bg:#0B0D1C}\nhtml[data-dl-theme=\"liu\"] [data-dlp-theme][data-dlp-bg=\"native\"]{--dlp-sb-acc:#E3B04B;--dlp-sb-gold:#6FC3E6;--dlp-sb-line:rgba(214,190,130,.28);--dlp-sb-line2:#8A7442;--dlp-sb-bg:#1B1726}\nhtml[data-dl-theme=\"bing\"] [data-dlp-theme][data-dlp-bg=\"native\"]{--dlp-sb-acc:#7E5CE6;--dlp-sb-gold:#28A8D8;--dlp-sb-line:rgba(106,162,214,.28);--dlp-sb-line2:rgba(40,168,216,.50);--dlp-sb-bg:#112233}\nhtml[data-dl-theme=\"lei\"] [data-dlp-theme][data-dlp-bg=\"native\"]{--dlp-sb-acc:#F4FF58;--dlp-sb-gold:#8FE9FF;--dlp-sb-line:rgba(170,192,255,.26);--dlp-sb-line2:rgba(143,233,255,.48);--dlp-sb-bg:#12102A}\nhtml[data-dl-theme=\"sheng\"] [data-dlp-theme][data-dlp-bg=\"native\"]{--dlp-sb-acc:#D9A63A;--dlp-sb-gold:#5D95E0;--dlp-sb-line:rgba(217,166,58,.30);--dlp-sb-line2:rgba(217,166,58,.56);--dlp-sb-bg:#221B10}\nhtml[data-dl-theme=\"haishen\"] [data-dlp-theme][data-dlp-bg=\"native\"]{--dlp-sb-acc:#83D9D7;--dlp-sb-gold:#EAC47E;--dlp-sb-line:#325468;--dlp-sb-line2:#577D87;--dlp-sb-bg:#173447}\nhtml[data-dl-theme=\"liuli\"] [data-dlp-theme][data-dlp-bg=\"native\"]{--dlp-sb-acc:#36A898;--dlp-sb-gold:#A67AC4;--dlp-sb-line:rgba(131,165,151,.30);--dlp-sb-line2:rgba(54,168,152,.52);--dlp-sb-bg:#162624}\nhtml[data-dl-theme=\"huangjin\"] [data-dlp-theme][data-dlp-bg=\"native\"]{--dlp-sb-acc:#F0C877;--dlp-sb-gold:#EAA39A;--dlp-sb-line:#51434A;--dlp-sb-line2:#8D7458;--dlp-sb-bg:#241F28}\nhtml[data-dl-theme=\"yuexuan\"] [data-dlp-theme][data-dlp-bg=\"native\"]{--dlp-sb-acc:#C486BF;--dlp-sb-gold:#C79A66;--dlp-sb-line:rgba(171,145,175,.30);--dlp-sb-line2:rgba(196,134,191,.50);--dlp-sb-bg:#221926}\nhtml[data-dl-theme=\"eclipse\"] [data-dlp-theme][data-dlp-bg=\"native\"]{--dlp-sb-acc:#E4D9C6;--dlp-sb-gold:#DFA18A;--dlp-sb-line:#403839;--dlp-sb-line2:#75635F;--dlp-sb-bg:#1C191A}\nhtml[data-dl-theme=\"platinum\"] [data-dlp-theme][data-dlp-bg=\"native\"]{--dlp-sb-acc:#C9A76A;--dlp-sb-gold:#B88F6E;--dlp-sb-line:rgba(171,149,107,.30);--dlp-sb-line2:rgba(201,167,106,.52);--dlp-sb-bg:#221E18}\nhtml[data-dl-theme] [data-dlp-theme][data-dlp-bg=\"native\"]{\n  --dlp-acc:var(--dlp-sb-acc);\n  --dlp-gold:var(--dlp-sb-gold);\n  --dlp-line:var(--dlp-sb-line);\n  --dlp-line2:var(--dlp-sb-line2);\n  --dlp-ring-edge:var(--dlp-sb-line2);\n  --dlp-speech-bar:color-mix(in srgb,var(--dlp-sb-acc) 72%,transparent);\n  --dlp-speech-ul:linear-gradient(90deg,var(--dlp-sb-acc),var(--dlp-sb-gold));\n}\nhtml[data-dl-theme] [data-dlp-theme][data-dlp-bg=\"native\"][data-dlp-surface=\"dark\"]{\n  --dlp-card-bg:color-mix(in srgb,var(--dlp-sb-bg,#141822) 66%,transparent);\n  --dlp-card-edge:var(--dlp-sb-line);\n  --dlp-ctrl-bg:color-mix(in srgb,var(--dlp-sb-bg,#161A24) 86%,transparent);\n  --dlp-ctrl-pop:color-mix(in srgb,var(--dlp-sb-bg,#171B24) 94%,#0B0D12);\n}\nhtml[data-dl-theme] [data-dlp-theme][data-dlp-bg=\"native\"][data-dlp-surface=\"light\"]{\n  --dlp-card-bg:color-mix(in srgb,#FFFFFF 74%,var(--dlp-sb-acc) 7%);\n  --dlp-card-edge:color-mix(in srgb,var(--dlp-sb-acc) 32%,transparent);\n  --dlp-ctrl-bg:color-mix(in srgb,#FCFBF8 90%,var(--dlp-sb-acc) 6%);\n  --dlp-ctrl-pop:#FCFBF8;\n}\nhtml[data-dl-theme] [data-dlp-theme][data-dlp-bg=\"native\"] .dlp-st-div{\n  background:linear-gradient(90deg,transparent,var(--dlp-sb-acc) 22%,var(--dlp-sb-gold) 78%,transparent);\n  border-color:var(--dlp-sb-line2);\n}\nhtml[data-dl-theme] [data-dlp-theme][data-dlp-bg=\"native\"] .dlp-sk-rule{\n  background:linear-gradient(90deg,transparent,var(--dlp-sb-acc) 25%,var(--dlp-sb-gold) 75%,transparent);\n  border-color:var(--dlp-sb-line2);\n}\nhtml[data-dl-theme] [data-dlp-theme][data-dlp-bg=\"native\"] .dlp-sc-rule:first-child{\n  background:linear-gradient(90deg,transparent,var(--dlp-sb-acc));\n}\nhtml[data-dl-theme] [data-dlp-theme][data-dlp-bg=\"native\"] .dlp-sc-rule:last-child{\n  background:linear-gradient(90deg,var(--dlp-sb-gold),transparent);\n}\nhtml[data-dl-theme] [data-dlp-theme][data-dlp-bg=\"native\"] .dlp-say[data-side=\"me\"] .dlp-say-ul{\n  background:linear-gradient(90deg,var(--dlp-sb-gold),var(--dlp-sb-acc));\n}\nhtml[data-dl-theme] [data-dlp-theme][data-dlp-bg=\"native\"][data-dlp-surface=\"dark\"] .dlp-sk-box{\n  border-color:var(--dlp-sb-line2);\n  box-shadow:0 0 18px -6px color-mix(in srgb,var(--dlp-sb-acc) 40%,transparent);\n}\nhtml[data-dl-theme] [data-dlp-theme][data-dlp-bg=\"native\"][data-dlp-surface=\"dark\"] .dlp-sk-kind{\n  border-color:color-mix(in srgb,var(--dlp-sb-acc) 45%,transparent);\n}\n\n[data-dlp-theme][data-dlp-bg=\"native\"] .dlp-cp-seg button[aria-pressed=\"true\"],\n[data-dlp-theme=\"prism\"][data-dlp-host=\"dark\"] .dlp-cp-seg button[aria-pressed=\"true\"]{\n  background:var(--dlp-ink);color:var(--dlp-ctrl-pop);border-color:var(--dlp-ink);\n}\n[data-dlp-theme][data-dlp-bg=\"native\"][data-dlp-surface=\"dark\"] .dlp-name{--nc:var(--d)}\n[data-dlp-theme][data-dlp-bg=\"native\"][data-dlp-surface=\"light\"] .dlp-name{--nc:var(--l)}\n[data-dlp-theme=\"minimal\"][data-dlp-bg=\"native\"][data-dlp-surface=\"dark\"] .dlp-st-mark,\n[data-dlp-theme=\"ivory\"][data-dlp-bg=\"native\"][data-dlp-surface=\"dark\"] .dlp-st-mark{\n  background:rgba(255,255,255,.06);border:1.5px solid var(--dlp-line2);color:var(--dlp-ink);\n  box-shadow:inset 0 0 0 3px rgba(0,0,0,.35),inset 0 0 0 4px var(--dlp-line);\n}\n[data-dlp-theme=\"minimal\"][data-dlp-bg=\"native\"][data-dlp-surface=\"dark\"] .dlp-st-div{border-top-color:var(--dlp-line2);border-bottom-color:var(--dlp-line)}\n[data-dlp-theme=\"minimal\"][data-dlp-bg=\"native\"][data-dlp-surface=\"dark\"] .dlp-face{\n  background:rgba(255,255,255,.06);border-color:var(--dlp-rim,var(--dlp-line2));\n  box-shadow:0 0 0 1px var(--dlp-line2),inset 0 0 0 1px var(--dlp-line);\n}\n[data-dlp-theme=\"minimal\"][data-dlp-bg=\"native\"][data-dlp-surface=\"dark\"] .dlp-face-ring{border-color:var(--dlp-rim,var(--dlp-line2));opacity:.65}\n[data-dlp-theme=\"ivory\"][data-dlp-bg=\"native\"][data-dlp-surface=\"dark\"] .dlp-face{\n  background:rgba(255,255,255,.06);\n  box-shadow:0 0 0 1px rgba(212,175,98,.48),inset 0 0 0 1px rgba(212,175,98,.32);\n}\n[data-dlp-theme=\"ivory\"][data-dlp-bg=\"native\"][data-dlp-surface=\"dark\"] .dlp-skill{background:var(--dlp-card-bg)}\n[data-dlp-theme=\"ivory\"][data-dlp-bg=\"native\"][data-dlp-surface=\"dark\"] .dlp-sk-box{\n  background:rgba(255,255,255,.06);box-shadow:inset 0 0 0 3px rgba(0,0,0,.35),inset 0 0 0 4px rgba(212,175,98,.42);\n}\n[data-dlp-theme=\"ivory\"][data-dlp-bg=\"native\"][data-dlp-surface=\"dark\"] .dlp-sk-kind{background:rgba(255,255,255,.06);border-color:rgba(212,175,98,.45)}\n[data-dlp-theme=\"minimal\"][data-dlp-bg=\"native\"][data-dlp-surface=\"dark\"] .dlp-skill{border-bottom-color:var(--dlp-line2);background:var(--dlp-card-bg)}\n[data-dlp-theme=\"minimal\"][data-dlp-bg=\"native\"][data-dlp-surface=\"dark\"] .dlp-sk-rule{border-top-color:var(--dlp-line2);border-bottom-color:var(--dlp-line)}\n[data-dlp-theme=\"minimal\"][data-dlp-bg=\"native\"][data-dlp-surface=\"dark\"] .dlp-sk-box{border-color:var(--dlp-line2);background:rgba(255,255,255,.06)}\n[data-dlp-theme=\"minimal\"][data-dlp-bg=\"native\"][data-dlp-surface=\"dark\"] .dlp-sc-rule{background:var(--dlp-line2)}\n[data-dlp-theme][data-dlp-bg=\"native\"][data-dlp-surface=\"dark\"] .dlp-qy-line > b,\n[data-dlp-theme][data-dlp-bg=\"native\"][data-dlp-surface=\"dark\"] .dlp-qy-k,\n[data-dlp-theme][data-dlp-bg=\"native\"][data-dlp-surface=\"dark\"] .dlp-qy-chip.to,\n[data-dlp-theme][data-dlp-bg=\"native\"][data-dlp-surface=\"dark\"] .dlp-qy-warn{color:var(--q2)}\n[data-dlp-theme][data-dlp-bg=\"native\"][data-dlp-surface=\"dark\"] .dlp-qy-k{border-color:color-mix(in srgb,var(--q2) 50%,transparent)}\n[data-dlp-theme][data-dlp-bg=\"native\"][data-dlp-surface=\"dark\"] .dlp-qy-chip.to{border-color:var(--q2)}\n\n/* ── Lớp trang trí nền cuộn tranh (quỹ đạo sao đồng cổ & triện đỏ / tam giác pha lê lăng kính) ══ */\n.dlp-orn{position:absolute;inset:0;overflow:hidden;border-radius:inherit;pointer-events:none;z-index:1}\n.dlp-orn-ivory,.dlp-orn-prism{display:none;position:absolute;inset:0}\n[data-dlp-theme=\"ivory\"] .dlp-orn-ivory{display:block}\n[data-dlp-theme=\"prism\"] .dlp-orn-prism{display:block}\n.dlp-orn-tr{position:absolute;top:-14px;right:-14px;width:142px;height:142px;opacity:.52}\n.dlp-orn-bl{position:absolute;bottom:-18px;left:-18px;width:128px;height:128px;opacity:.46}\n.dlp-orn-seal{position:absolute;left:54px;bottom:10px;width:22px;height:22px;opacity:.68}\n.dlp-orn-p1{position:absolute;top:-8px;right:-8px;width:290px;height:210px;opacity:.75}\n.dlp-orn-p2{position:absolute;bottom:-10px;right:-10px;width:240px;height:190px;opacity:.62}\n.dlp-orn-p3{position:absolute;top:24%;left:-18px;width:110px;height:160px;opacity:.48}\n\n/* ── Bảng điều khiển đọc góc trên phải (nút Aa + bảng nổi, ủy quyền sự kiện pha capture tương thích .TH-streaming) ── */\n.dlp-ctrl{position:absolute;top:7px;right:10px;z-index:60;font-family:var(--dlp-sans);pointer-events:auto}\n.dlp-ctrl-btn{\n  display:inline-flex;align-items:center;gap:5px;height:24px;padding:0 9px;\n  border-radius:999px;border:1px solid var(--dlp-line);\n  background:var(--dlp-ctrl-bg);color:var(--dlp-ink2);\n  font:600 11px/1 var(--dlp-sans);letter-spacing:.04em;cursor:pointer;\n  opacity:.46;backdrop-filter:blur(6px);pointer-events:auto;touch-action:manipulation;\n  transition:opacity .2s ease,border-color .2s ease,color .2s ease,transform .18s var(--dlp-ease);\n}\n.dlp-ctrl-btn > *,.dlp-ctrl-pop button > *{pointer-events:none}\n[data-dlp-theme]:hover .dlp-ctrl-btn,.dlp-ctrl.open .dlp-ctrl-btn,.dlp-ctrl-btn:hover,.dlp-ctrl-btn:focus-visible{\n  opacity:1;border-color:var(--dlp-acc);color:var(--dlp-ink);outline:none;\n}\n.dlp-ctrl-btn:active{transform:scale(.96)}\n.dlp-ctrl-dot{width:6px;height:6px;border-radius:50%;background:var(--dlp-acc);flex:none}\n[data-dlp-theme=\"prism\"] .dlp-ctrl-dot{background:conic-gradient(#5EC8FF,#A682FF,#F278A8,#F2C66D,#5EC8FF)}\n.dlp-ctrl-pop{\n  position:absolute;top:calc(100% + 6px);right:0;z-index:65;width:248px;max-width:calc(100cqw - 16px);\n  padding:12px 13px;border-radius:10px;border:1px solid var(--dlp-line2);\n  background:var(--dlp-ctrl-pop);color:var(--dlp-ink);\n  box-shadow:0 14px 36px rgba(0,0,0,.24);pointer-events:auto;\n  display:none;flex-direction:column;gap:10px;\n}\n.dlp-ctrl.open .dlp-ctrl-pop{display:flex;animation:dlpPopIn .18s var(--dlp-ease) both}\n@keyframes dlpPopIn{from{opacity:0;transform:translateY(-4px) scale(.98)}to{opacity:1;transform:none}}\n.dlp-cp-row{display:flex;flex-direction:column;gap:5px}\n.dlp-cp-hd{display:flex;align-items:center;justify-content:space-between;font-size:11px;color:var(--dlp-ink2);letter-spacing:.04em}\n.dlp-cp-hd b{font-family:var(--dlp-mono);color:var(--dlp-ink);font-weight:600}\n.dlp-cp-seg{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:5px}\n.dlp-cp-seg.dlp-cp-seg--2{grid-template-columns:repeat(2,minmax(0,1fr))}\n.dlp-cp-seg.dlp-cp-seg--4{grid-template-columns:repeat(2,minmax(0,1fr))}\n.dlp-cp-seg button{\n  display:inline-flex;align-items:center;justify-content:center;gap:4px;\n  height:28px;padding:0 4px;border-radius:6px;border:1px solid var(--dlp-line);\n  background:transparent;color:var(--dlp-ink2);font:500 11px/1 var(--dlp-sans);\n  cursor:pointer;white-space:nowrap;transition:all .16s ease;\n}\n.dlp-cp-seg button:hover{border-color:var(--dlp-line2);color:var(--dlp-ink)}\n.dlp-cp-seg button[aria-pressed=\"true\"]{background:var(--dlp-ink);color:var(--dlp-sheet);border-color:var(--dlp-ink);font-weight:600}\n.dlp-cp-sw{width:8px;height:8px;border-radius:50%;border:1px solid rgba(128,128,128,.35);flex:none}\n.dlp-cp-size{display:flex;align-items:center;gap:6px}\n.dlp-cp-size button{\n  min-width:32px;height:26px;padding:0 5px;white-space:nowrap;border-radius:6px;border:1px solid var(--dlp-line);\n  background:transparent;color:var(--dlp-ink);font:600 13px/1 var(--dlp-mono);cursor:pointer;flex:none;\n}\n.dlp-cp-size button:hover{border-color:var(--dlp-acc);color:var(--dlp-acc)}\n.dlp-cp-size input[type=\"range\"]{\n  flex:1;min-width:0;height:4px;accent-color:var(--dlp-acc);cursor:pointer;margin:0;\n}\n@media (hover:none){.dlp-ctrl-btn{opacity:.76}}\n\n/* ── Bảng màu tên nhân vật (8 màu phụ + vàng nhân vật chính, tự đổi theo nền sáng/tối) ══ */\n[data-dlp-tone=\"0\"]{--d:#6EC8E8;--l:#1C647E}\n[data-dlp-tone=\"1\"]{--d:#C4D268;--l:#5B6816}\n[data-dlp-tone=\"2\"]{--d:#E87F95;--l:#A93450}\n[data-dlp-tone=\"3\"]{--d:#74D196;--l:#276E44}\n[data-dlp-tone=\"4\"]{--d:#A694F2;--l:#5B43A0}\n[data-dlp-tone=\"5\"]{--d:#EB9E6B;--l:#9E4E20}\n[data-dlp-tone=\"6\"]{--d:#7EA8F4;--l:#2B509E}\n[data-dlp-tone=\"7\"]{--d:#A8B8C2;--l:#4A5D68}\n[data-dlp-tone=\"hero\"]{--d:#EBC668;--l:#8F641A}\n[data-dlp-theme=\"ivory\"] .dlp-name,[data-dlp-theme=\"minimal\"] .dlp-name{--nc:var(--l)}\n[data-dlp-theme=\"prism\"] .dlp-name{--nc:var(--d)}\n.dlp-name{color:inherit;font-weight:500;white-space:nowrap}\n.dlp-name b{font-weight:600;color:var(--nc,inherit)}\n/* Tên nhân vật đầu dòng đối thoại */\n[data-dlp-theme] .dlp-say > .dlp-col > .dlp-name{\n  display:inline-flex;align-items:baseline;gap:.05em;\n  font:500 1.02em/1.15 var(--dlp-title);letter-spacing:.08em;color:var(--dlp-ink2);\n}\n[data-dlp-theme] .dlp-say > .dlp-col > .dlp-name b{\n  font-size:1.58em;font-weight:700;line-height:1;color:var(--nc);\n}\n\n/* ════════ 1. Thẻ màn <story> ════════ */\n.dlp-story{\n  display:grid;grid-template-columns:auto minmax(0,1fr) auto;align-items:center;\n  gap:4px 16px;padding:4px 2px 14px;margin:0 0 18px !important;\n  position:relative;color:var(--dlp-ink);\n}\n.dlp-st-mark{\n  position:relative;display:grid;place-items:center;flex:none;\n  width:42px;height:42px;font:700 20px/1 var(--dlp-serif);color:var(--dlp-ink);\n  white-space:nowrap;text-align:center;\n}\n.dlp-st-mark[data-word=\"1\"]{font-size:13px;letter-spacing:-.02em}\n.dlp-st-main{display:flex;flex-direction:column;gap:3px;min-width:0}\n.dlp-st-top{display:flex;flex-wrap:wrap;align-items:baseline;gap:2px 12px;font-size:.78em;color:var(--dlp-ink2);letter-spacing:.04em}\n.dlp-st-date{font-family:var(--dlp-sans)}\n.dlp-st-title{\n  display:block;font:700 clamp(20px,3.4cqw,29px)/1.2 var(--dlp-title);\n  letter-spacing:.06em;color:var(--dlp-ink);overflow-wrap:anywhere;\n}\n.dlp-st-no{\n  display:flex;align-items:flex-end;gap:8px;text-align:right;white-space:nowrap;padding-top:4px;\n}\n.dlp-st-no-lbl{display:flex;flex-direction:column;align-items:flex-end;gap:1px;line-height:1.25}\n.dlp-st-no-lbl b{font:700 .9em/1.2 var(--dlp-serif);color:var(--dlp-ink)}\n.dlp-st-no-lbl small{font:400 .72em/1.1 var(--dlp-sans);color:var(--dlp-ink3)}\n.dlp-st-no-dig{display:inline-flex;align-items:baseline;gap:2px;font-family:var(--dlp-serif);line-height:.88}\n.dlp-st-no-dig em{font-style:normal;font-size:2.35em;font-weight:400;letter-spacing:-.03em;color:var(--dlp-ink)}\n.dlp-st-no-dig span{font-size:.82em;color:var(--dlp-ink3)}\n.dlp-story[data-known=\"false\"] .dlp-st-no-dig{display:none}\n.dlp-story[data-known=\"false\"] .dlp-st-no-lbl small{display:none}\n\n/* Đường kẻ & khung ấn riêng theo 3 chủ đề */\n.dlp-st-div{\n  position:absolute;left:0;right:0;bottom:0;height:1px;pointer-events:none;\n}\n[data-dlp-theme=\"ivory\"] .dlp-st-mark{\n  border:0;color:var(--dlp-ink2);\n  background-color:var(--dlp-bg);\n  background-image:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 42 42'%3E%3Cpolygon points='7,1 35,1 41,7 41,35 35,41 7,41 1,35 1,7' fill='none' stroke='%23B89352' stroke-width='1.1'/%3E%3Cpolygon points='9.5,4.2 32.5,4.2 37.8,9.5 37.8,32.5 32.5,37.8 9.5,37.8 4.2,32.5 4.2,9.5' fill='none' stroke='%23B89352' stroke-opacity='.55' stroke-width='.75'/%3E%3C/svg%3E\");\n  background-position:center;background-size:100% 100%;background-repeat:no-repeat;\n  clip-path:polygon(16.5% 2%,83.5% 2%,98% 16.5%,98% 83.5%,83.5% 98%,16.5% 98%,2% 83.5%,2% 16.5%);\n}\n[data-dlp-theme=\"ivory\"] .dlp-st-div{\n  background:linear-gradient(90deg,rgba(184,147,82,.18),rgba(184,147,82,.68) 25%,rgba(184,147,82,.68) 75%,rgba(184,147,82,.18));\n}\n[data-dlp-theme=\"ivory\"] .dlp-st-div::after{\n  content:\"\";position:absolute;left:50%;top:50%;width:6px;height:6px;\n  background:var(--dlp-gold);transform:translate(-50%,-50%) rotate(45deg);\n}\n[data-dlp-theme=\"minimal\"] .dlp-st-mark{\n  border:1.5px solid #181818;background:var(--dlp-bg);color:#141414;\n  box-shadow:inset 0 0 0 3px var(--dlp-bg),inset 0 0 0 4px #181818;\n}\n[data-dlp-theme=\"minimal\"] .dlp-st-div{\n  height:5px;border-top:2px solid #161616;border-bottom:1px solid #161616;\n}\n[data-dlp-theme=\"prism\"] .dlp-st-mark{\n  border:1px solid rgba(164,210,255,.55);\n  background:linear-gradient(145deg,rgba(44,58,84,.8),rgba(14,19,30,.92));\n  color:#F2F6FC;\n  box-shadow:inset 0 0 0 2px rgba(12,16,26,.85),inset 0 0 0 3px rgba(255,255,255,.22),0 0 16px -4px rgba(112,190,255,.45);\n}\n[data-dlp-theme=\"prism\"] .dlp-st-div{\n  height:1.5px;background:var(--dlp-spec);box-shadow:0 0 12px rgba(114,194,255,.32);\n}\n\n/* ════════ 2. Đối thoại {Tên}「…」: ảnh đại diện vuông viền màu Hồn hoàn cao nhất + kiểu tạp chí (chính trái/phải & 3 mức ngoặc) ════════ */\n.dlp-say{\n  display:flex;align-items:flex-start;gap:clamp(10px,calc(var(--dlp-av,64px) * .22),18px);margin:1.05em 0 !important;\n  --dlp-face:var(--dlp-av,64px);\n}\n[data-dlp-theme][data-dlp-hero=\"right\"] .dlp-say[data-side=\"me\"]{flex-direction:row-reverse}\n[data-dlp-theme] .dlp-say[data-cont]{margin-top:-.32em !important}\n.dlp-face,.dlp-gap{flex:none;width:var(--dlp-face)}\n.dlp-face{\n  position:relative;display:grid;place-items:center;\n  width:var(--dlp-face);height:var(--dlp-face);\n  background:var(--dlp-bg2);\n  border:2px solid var(--dlp-rim,var(--dlp-line2));\n  overflow:visible;\n  transition:transform .24s var(--dlp-ease),box-shadow .24s ease;\n}\n.dlp-face-in{\n  position:relative;width:100%;height:100%;display:grid;place-items:center;overflow:hidden;\n}\n.dlp-face img{display:block;width:100%;height:100%;object-fit:cover}\n.dlp-face b{\n  position:relative;z-index:2;\n  font:700 calc(var(--dlp-face) * .46)/1 var(--dlp-serif);\n  color:var(--dlp-ink);\n}\n.dlp-face-ring{\n  position:absolute;inset:5px;border-radius:50%;\n  border:1.5px solid var(--dlp-rim,var(--dlp-line2));opacity:.48;pointer-events:none;\n}\n.dlp-face-ticks{position:absolute;inset:3px;pointer-events:none;z-index:3}\n.dlp-face-ticks i{position:absolute;width:7px;height:7px;border-color:var(--dlp-rim,var(--dlp-acc));border-style:solid;border-width:0}\n.dlp-face-ticks i:nth-child(1){top:0;left:0;border-top-width:1.4px;border-left-width:1.4px}\n.dlp-face-ticks i:nth-child(2){top:0;right:0;border-top-width:1.4px;border-right-width:1.4px}\n.dlp-face-ticks i:nth-child(3){bottom:0;left:0;border-bottom-width:1.4px;border-left-width:1.4px}\n.dlp-face-ticks i:nth-child(4){bottom:0;right:0;border-bottom-width:1.4px;border-right-width:1.4px}\n/* Tinh chỉnh ảnh đại diện vuông theo 3 chủ đề */\n[data-dlp-theme=\"ivory\"] .dlp-face{\n  padding:3px;background:var(--dlp-bg);border-radius:2px;\n  box-shadow:0 0 0 1px rgba(184,147,82,.42),inset 0 0 0 1px rgba(184,147,82,.35);\n}\n[data-dlp-theme=\"ivory\"] .dlp-face-ticks{inset:5px;opacity:.65}\n[data-dlp-theme=\"minimal\"] .dlp-face{\n  padding:3px;background:var(--dlp-bg);border-radius:0;\n  border-color:var(--dlp-rim,#181818);\n  box-shadow:0 0 0 1px #181818,inset 0 0 0 1px #181818;\n}\n[data-dlp-theme=\"minimal\"] .dlp-face-ring{border-color:#181818;opacity:.75;inset:6px}\n[data-dlp-theme=\"prism\"] .dlp-face{\n  padding:3px;border-radius:3px;background:linear-gradient(145deg,#1A2234,#0C101A);\n  box-shadow:0 0 0 1px rgba(255,255,255,.16),0 0 18px -4px var(--dlp-rim,rgba(120,198,255,.45));\n}\n[data-dlp-theme=\"prism\"] .dlp-face b{color:#F2F6FC;text-shadow:0 0 10px var(--dlp-rim,rgba(120,198,255,.4))}\n[data-dlp-theme=\"prism\"] .dlp-face-ring{opacity:.68;box-shadow:0 0 10px -2px var(--dlp-rim,rgba(120,198,255,.35))}\n.dlp-say:hover .dlp-face{transform:translateY(-1px)}\n[data-dlp-theme=\"prism\"] .dlp-say:hover .dlp-face{box-shadow:0 0 0 1px rgba(255,255,255,.28),0 0 24px -2px var(--dlp-rim,rgba(120,198,255,.72))}\n\n.dlp-col{display:flex;flex-direction:column;align-items:flex-start;gap:6px;min-width:0;max-width:min(38em,calc(100% - var(--dlp-face) - 16px))}\n[data-dlp-theme][data-dlp-hero=\"right\"] .dlp-say[data-side=\"me\"] .dlp-col{align-items:flex-end}\n[data-dlp-theme] .dlp-bubble{\n  position:relative;padding:2px 0 8px 12px;\n  background:transparent;color:var(--dlp-ink);\n  font-size:1em;line-height:1.72;white-space:pre-wrap;overflow-wrap:anywhere;\n}\n[data-dlp-theme]:not([data-dlp-theme=\"classic\"])[data-dlp-hero=\"right\"] .dlp-say[data-side=\"me\"] .dlp-bubble{\n  padding:2px 12px 8px 0;text-align:right;\n}\n.dlp-say-bar{\n  position:absolute;left:0;top:4px;bottom:10px;width:1.5px;\n  background:var(--dlp-speech-bar);pointer-events:none;\n}\n[data-dlp-theme][data-dlp-hero=\"right\"] .dlp-say[data-side=\"me\"] .dlp-say-bar{\n  left:auto;right:0;\n}\n/* Ba chế độ dấu ngoặc đối thoại: single (mặc định ngoặc đơn) / double (ngoặc kép) / off (tắt); tự động ẩn ngoặc lớn ở chế độ bong bóng cổ điển */\n[data-dlp-theme]:not([data-dlp-theme=\"classic\"]):not([data-dlp-say=\"classic\"]):not([data-dlp-quote=\"off\"]):not([data-dlp-quote=\"double\"]) .dlp-say[data-side=\"them\"] .dlp-bubble::after,\n[data-dlp-theme]:not([data-dlp-theme=\"classic\"]):not([data-dlp-say=\"classic\"]):not([data-dlp-quote=\"off\"]):not([data-dlp-quote=\"double\"]):not([data-dlp-hero=\"right\"]) .dlp-say[data-side=\"me\"] .dlp-bubble::after,\n[data-dlp-theme]:not([data-dlp-theme=\"classic\"]):not([data-dlp-say=\"classic\"])[data-dlp-quote=\"double\"] .dlp-say .dlp-bubble::after{\n  content:\"\\2060”\";display:inline;margin-left:.22em;white-space:nowrap;\n  font:700 1.2em/.8 var(--dlp-serif);color:var(--dlp-ink2);vertical-align:.08em;\n}\n[data-dlp-theme]:not([data-dlp-theme=\"classic\"]):not([data-dlp-say=\"classic\"]):not([data-dlp-quote=\"off\"]):not([data-dlp-quote=\"double\"])[data-dlp-hero=\"right\"] .dlp-say[data-side=\"me\"] .dlp-bubble::before,\n[data-dlp-theme]:not([data-dlp-theme=\"classic\"]):not([data-dlp-say=\"classic\"])[data-dlp-quote=\"double\"] .dlp-say .dlp-bubble::before{\n  content:\"“\\2060\";display:inline;margin-right:.22em;white-space:nowrap;\n  font:700 1.2em/.8 var(--dlp-serif);color:var(--dlp-ink2);vertical-align:.08em;\n}\n.dlp-say-ul{\n  position:absolute;left:0;right:0;bottom:0;height:1.5px;pointer-events:none;\n  background:var(--dlp-speech-ul);\n}\n[data-dlp-theme=\"minimal\"] .dlp-say-ul{height:2px}\n[data-dlp-theme=\"prism\"] .dlp-say[data-side=\"me\"] .dlp-say-ul{\n  background:linear-gradient(90deg,#5CC8FF,#A682FF,#E7B866);\n}\n.dlp-caret{\n  display:inline-block;width:.42em;height:1em;margin-left:.18em;vertical-align:-.12em;\n  background:var(--dlp-acc);opacity:.72;animation:dlpBlink 1s steps(2,jump-none) infinite;\n}\n@keyframes dlpBlink{50%{opacity:.12}}\n\n/* ── 2b. Chế độ bong bóng cổ điển (data-dlp-say=\"classic\": ảnh tròn + bong bóng đóng kín đồng bộ 17 chủ đề Thanh trạng thái, tách biệt khỏi theme classic riêng) ── */\n[data-dlp-theme]:not([data-dlp-theme=\"classic\"])[data-dlp-say=\"classic\"] .dlp-say{\n  --dlp-bub-bg:#F2EDE1;--dlp-bub-bg2:#EBE4D3;--dlp-bub-ink:#1E1C19;\n  --dlp-bub-line:#C9BFA8;--dlp-bub-line2:#2B2924;--dlp-bub-acc:#1F4E79;\n  --dlp-bub-ring-edge:rgba(30,28,25,.42);--dlp-bub-tone:var(--l);--dlp-bub-nc:var(--l);\n}\n[data-dlp-theme]:not([data-dlp-theme=\"classic\"])[data-dlp-say=\"classic\"] .dlp-say :is(.dlp-face-ticks,.dlp-say-bar,.dlp-say-ul){display:none !important}\n[data-dlp-theme]:not([data-dlp-theme=\"classic\"])[data-dlp-say=\"classic\"] .dlp-say .dlp-face{\n  padding:0;border-radius:50%;overflow:hidden;\n  background:var(--dlp-bub-bg2);\n  border:3px solid var(--dlp-rim,var(--dlp-bub-line2));\n  box-shadow:0 0 0 1px var(--dlp-bub-ring-edge);\n}\n[data-dlp-theme]:not([data-dlp-theme=\"classic\"])[data-dlp-say=\"classic\"] .dlp-say .dlp-face-in,\n[data-dlp-theme]:not([data-dlp-theme=\"classic\"])[data-dlp-say=\"classic\"] .dlp-say .dlp-face img{border-radius:50%;clip-path:none}\n[data-dlp-theme]:not([data-dlp-theme=\"classic\"])[data-dlp-say=\"classic\"] .dlp-say .dlp-face b{color:var(--dlp-bub-tone);text-shadow:none}\n[data-dlp-theme]:not([data-dlp-theme=\"classic\"])[data-dlp-say=\"classic\"] .dlp-say .dlp-face-ring{inset:4px;border-color:var(--dlp-rim,var(--dlp-bub-line2));opacity:.52;box-shadow:none}\n[data-dlp-theme]:not([data-dlp-theme=\"classic\"])[data-dlp-say=\"classic\"] .dlp-say .dlp-bubble{\n  z-index:0;padding:.58em .96em;text-align:left;\n  background:var(--dlp-bub-bg);color:var(--dlp-bub-ink);\n  line-height:1.75;border-radius:2px;\n}\n[data-dlp-theme]:not([data-dlp-theme=\"classic\"])[data-dlp-say=\"classic\"] .dlp-say .dlp-bubble :is(.dlp-name,.dlp-n){--nc:var(--dlp-bub-nc);color:var(--dlp-bub-ink)}\n[data-dlp-theme]:not([data-dlp-theme=\"classic\"])[data-dlp-say=\"classic\"] .dlp-say .dlp-bubble :is(a,.dlp-item){color:var(--dlp-bub-acc)}\n[data-dlp-theme]:not([data-dlp-theme=\"classic\"])[data-dlp-say=\"classic\"] .dlp-say .dlp-bubble code{color:var(--dlp-bub-ink);background:color-mix(in srgb,var(--dlp-bub-ink) 10%,transparent)}\n[data-dlp-theme]:not([data-dlp-theme=\"classic\"])[data-dlp-say=\"classic\"] .dlp-say .dlp-bubble .dlp-caret{background:var(--dlp-bub-acc)}\n\n/* ① Thủ Trát Hồn Sư (shouzha, sáng, cũng là dự phòng mặc định cho Đấu 1/Đấu 2/Thần Giới) */\nhtml[data-dl-theme=\"shouzha\"] [data-dlp-theme]:not([data-dlp-theme=\"classic\"])[data-dlp-say=\"classic\"] .dlp-say .dlp-bubble,\nhtml:not([data-dl-theme=\"zhongduan\"]):not([data-dl-theme=\"senlin\"]):not([data-dl-theme=\"hai\"]):not([data-dl-theme=\"xing\"]):not([data-dl-theme=\"liu\"]):not([data-dl-theme=\"bing\"]):not([data-dl-theme=\"lei\"]):not([data-dl-theme=\"sheng\"]):not([data-dl-theme=\"xingqiong\"]):not([data-dl-theme=\"yuge\"]):not([data-dl-theme=\"haishen\"]):not([data-dl-theme=\"liuli\"]):not([data-dl-theme=\"huangjin\"]):not([data-dl-theme=\"yuexuan\"]):not([data-dl-theme=\"eclipse\"]):not([data-dl-theme=\"platinum\"]) [data-dlp-theme]:not([data-dlp-theme=\"classic\"])[data-dlp-say=\"classic\"]:not([data-dlp-fb=\"zhongduan\"]) .dlp-say .dlp-bubble{\n  border:1px solid var(--dlp-bub-line2);border-radius:0;\n  box-shadow:inset 0 0 0 3px var(--dlp-bub-bg),inset 0 0 0 4px var(--dlp-bub-line);\n  padding:.64em 1.02em;\n}\nhtml[data-dl-theme=\"shouzha\"] [data-dlp-theme]:not([data-dlp-theme=\"classic\"])[data-dlp-say=\"classic\"] .dlp-say .dlp-bubble::before,\nhtml:not([data-dl-theme=\"zhongduan\"]):not([data-dl-theme=\"senlin\"]):not([data-dl-theme=\"hai\"]):not([data-dl-theme=\"xing\"]):not([data-dl-theme=\"liu\"]):not([data-dl-theme=\"bing\"]):not([data-dl-theme=\"lei\"]):not([data-dl-theme=\"sheng\"]):not([data-dl-theme=\"xingqiong\"]):not([data-dl-theme=\"yuge\"]):not([data-dl-theme=\"haishen\"]):not([data-dl-theme=\"liuli\"]):not([data-dl-theme=\"huangjin\"]):not([data-dl-theme=\"yuexuan\"]):not([data-dl-theme=\"eclipse\"]):not([data-dl-theme=\"platinum\"]) [data-dlp-theme]:not([data-dlp-theme=\"classic\"])[data-dlp-say=\"classic\"]:not([data-dlp-fb=\"zhongduan\"]) .dlp-say .dlp-bubble::before{\n  content:\"\";position:absolute;top:-1px;left:-1px;width:9px;height:9px;background:var(--dlp-bub-tone);pointer-events:none;\n}\nhtml[data-dl-theme=\"shouzha\"] [data-dlp-theme]:not([data-dlp-theme=\"classic\"])[data-dlp-say=\"classic\"][data-dlp-hero=\"right\"] .dlp-say[data-side=\"me\"] .dlp-bubble::before,\nhtml:not([data-dl-theme=\"zhongduan\"]):not([data-dl-theme=\"senlin\"]):not([data-dl-theme=\"hai\"]):not([data-dl-theme=\"xing\"]):not([data-dl-theme=\"liu\"]):not([data-dl-theme=\"bing\"]):not([data-dl-theme=\"lei\"]):not([data-dl-theme=\"sheng\"]):not([data-dl-theme=\"xingqiong\"]):not([data-dl-theme=\"yuge\"]):not([data-dl-theme=\"haishen\"]):not([data-dl-theme=\"liuli\"]):not([data-dl-theme=\"huangjin\"]):not([data-dl-theme=\"yuexuan\"]):not([data-dl-theme=\"eclipse\"]):not([data-dl-theme=\"platinum\"]) [data-dlp-theme]:not([data-dlp-theme=\"classic\"])[data-dlp-say=\"classic\"]:not([data-dlp-fb=\"zhongduan\"])[data-dlp-hero=\"right\"] .dlp-say[data-side=\"me\"] .dlp-bubble::before{\n  left:auto;right:-1px;\n}\n\n/* ② Đầu Cuối Liên Bang (zhongduan, tối, cũng là dự phòng mặc định cho Đấu 3) */\nhtml[data-dl-theme=\"zhongduan\"] [data-dlp-theme]:not([data-dlp-theme=\"classic\"])[data-dlp-say=\"classic\"] .dlp-say,\nhtml:not([data-dl-theme=\"shouzha\"]):not([data-dl-theme=\"senlin\"]):not([data-dl-theme=\"hai\"]):not([data-dl-theme=\"xing\"]):not([data-dl-theme=\"liu\"]):not([data-dl-theme=\"bing\"]):not([data-dl-theme=\"lei\"]):not([data-dl-theme=\"sheng\"]):not([data-dl-theme=\"xingqiong\"]):not([data-dl-theme=\"yuge\"]):not([data-dl-theme=\"haishen\"]):not([data-dl-theme=\"liuli\"]):not([data-dl-theme=\"huangjin\"]):not([data-dl-theme=\"yuexuan\"]):not([data-dl-theme=\"eclipse\"]):not([data-dl-theme=\"platinum\"]) [data-dlp-theme]:not([data-dlp-theme=\"classic\"])[data-dlp-say=\"classic\"][data-dlp-fb=\"zhongduan\"] .dlp-say{\n  --dlp-bub-bg:#14181B;--dlp-bub-bg2:#1A2025;--dlp-bub-ink:#D5DDE2;\n  --dlp-bub-line:#2F3C46;--dlp-bub-line2:#4B5C68;--dlp-bub-acc:#55C7DC;\n  --dlp-bub-ring-edge:#8FA3B0;--dlp-bub-tone:var(--d);--dlp-bub-nc:var(--d);\n  --dlp-bub-cut:polygon(0 0,calc(100% - 10px) 0,100% 10px,100% 100%,10px 100%,0 calc(100% - 10px));\n}\nhtml[data-dl-theme=\"zhongduan\"] [data-dlp-theme]:not([data-dlp-theme=\"classic\"])[data-dlp-say=\"classic\"] .dlp-say .dlp-bubble,\nhtml:not([data-dl-theme=\"shouzha\"]):not([data-dl-theme=\"senlin\"]):not([data-dl-theme=\"hai\"]):not([data-dl-theme=\"xing\"]):not([data-dl-theme=\"liu\"]):not([data-dl-theme=\"bing\"]):not([data-dl-theme=\"lei\"]):not([data-dl-theme=\"sheng\"]):not([data-dl-theme=\"xingqiong\"]):not([data-dl-theme=\"yuge\"]):not([data-dl-theme=\"haishen\"]):not([data-dl-theme=\"liuli\"]):not([data-dl-theme=\"huangjin\"]):not([data-dl-theme=\"yuexuan\"]):not([data-dl-theme=\"eclipse\"]):not([data-dl-theme=\"platinum\"]) [data-dlp-theme]:not([data-dlp-theme=\"classic\"])[data-dlp-say=\"classic\"][data-dlp-fb=\"zhongduan\"] .dlp-say .dlp-bubble{\n  border-radius:0;background:var(--dlp-bub-line2);clip-path:var(--dlp-bub-cut);padding:.58em .96em .58em 1.12em;\n}\nhtml[data-dl-theme=\"zhongduan\"] [data-dlp-theme]:not([data-dlp-theme=\"classic\"])[data-dlp-say=\"classic\"] .dlp-say .dlp-bubble::before,\nhtml:not([data-dl-theme=\"shouzha\"]):not([data-dl-theme=\"senlin\"]):not([data-dl-theme=\"hai\"]):not([data-dl-theme=\"xing\"]):not([data-dl-theme=\"liu\"]):not([data-dl-theme=\"bing\"]):not([data-dl-theme=\"lei\"]):not([data-dl-theme=\"sheng\"]):not([data-dl-theme=\"xingqiong\"]):not([data-dl-theme=\"yuge\"]):not([data-dl-theme=\"haishen\"]):not([data-dl-theme=\"liuli\"]):not([data-dl-theme=\"huangjin\"]):not([data-dl-theme=\"yuexuan\"]):not([data-dl-theme=\"eclipse\"]):not([data-dl-theme=\"platinum\"]) [data-dlp-theme]:not([data-dlp-theme=\"classic\"])[data-dlp-say=\"classic\"][data-dlp-fb=\"zhongduan\"] .dlp-say .dlp-bubble::before{\n  content:\"\";position:absolute;inset:1px;z-index:-1;clip-path:var(--dlp-bub-cut);\n  background:var(--dlp-bub-bg) linear-gradient(rgba(85,199,220,.05) 1px,transparent 1px) 0 0/100% 4px;pointer-events:none;\n}\nhtml[data-dl-theme=\"zhongduan\"] [data-dlp-theme]:not([data-dlp-theme=\"classic\"])[data-dlp-say=\"classic\"] .dlp-say .dlp-bubble::after,\nhtml:not([data-dl-theme=\"shouzha\"]):not([data-dl-theme=\"senlin\"]):not([data-dl-theme=\"hai\"]):not([data-dl-theme=\"xing\"]):not([data-dl-theme=\"liu\"]):not([data-dl-theme=\"bing\"]):not([data-dl-theme=\"lei\"]):not([data-dl-theme=\"sheng\"]):not([data-dl-theme=\"xingqiong\"]):not([data-dl-theme=\"yuge\"]):not([data-dl-theme=\"haishen\"]):not([data-dl-theme=\"liuli\"]):not([data-dl-theme=\"huangjin\"]):not([data-dl-theme=\"yuexuan\"]):not([data-dl-theme=\"eclipse\"]):not([data-dl-theme=\"platinum\"]) [data-dlp-theme]:not([data-dlp-theme=\"classic\"])[data-dlp-say=\"classic\"][data-dlp-fb=\"zhongduan\"] .dlp-say .dlp-bubble::after{\n  content:\"\";position:absolute;left:0;top:0;bottom:0;width:3px;background:var(--dlp-bub-tone);pointer-events:none;\n}\nhtml[data-dl-theme=\"zhongduan\"] [data-dlp-theme]:not([data-dlp-theme=\"classic\"])[data-dlp-say=\"classic\"][data-dlp-hero=\"right\"] .dlp-say[data-side=\"me\"] .dlp-bubble,\nhtml:not([data-dl-theme=\"shouzha\"]):not([data-dl-theme=\"senlin\"]):not([data-dl-theme=\"hai\"]):not([data-dl-theme=\"xing\"]):not([data-dl-theme=\"liu\"]):not([data-dl-theme=\"bing\"]):not([data-dl-theme=\"lei\"]):not([data-dl-theme=\"sheng\"]):not([data-dl-theme=\"xingqiong\"]):not([data-dl-theme=\"yuge\"]):not([data-dl-theme=\"haishen\"]):not([data-dl-theme=\"liuli\"]):not([data-dl-theme=\"huangjin\"]):not([data-dl-theme=\"yuexuan\"]):not([data-dl-theme=\"eclipse\"]):not([data-dl-theme=\"platinum\"]) [data-dlp-theme]:not([data-dlp-theme=\"classic\"])[data-dlp-say=\"classic\"][data-dlp-fb=\"zhongduan\"][data-dlp-hero=\"right\"] .dlp-say[data-side=\"me\"] .dlp-bubble{\n  padding-left:.96em;padding-right:1.12em;\n}\nhtml[data-dl-theme=\"zhongduan\"] [data-dlp-theme]:not([data-dlp-theme=\"classic\"])[data-dlp-say=\"classic\"][data-dlp-hero=\"right\"] .dlp-say[data-side=\"me\"] .dlp-bubble::after,\nhtml:not([data-dl-theme=\"shouzha\"]):not([data-dl-theme=\"senlin\"]):not([data-dl-theme=\"hai\"]):not([data-dl-theme=\"xing\"]):not([data-dl-theme=\"liu\"]):not([data-dl-theme=\"bing\"]):not([data-dl-theme=\"lei\"]):not([data-dl-theme=\"sheng\"]):not([data-dl-theme=\"xingqiong\"]):not([data-dl-theme=\"yuge\"]):not([data-dl-theme=\"haishen\"]):not([data-dl-theme=\"liuli\"]):not([data-dl-theme=\"huangjin\"]):not([data-dl-theme=\"yuexuan\"]):not([data-dl-theme=\"eclipse\"]):not([data-dl-theme=\"platinum\"]) [data-dlp-theme]:not([data-dlp-theme=\"classic\"])[data-dlp-say=\"classic\"][data-dlp-fb=\"zhongduan\"][data-dlp-hero=\"right\"] .dlp-say[data-side=\"me\"] .dlp-bubble::after{\n  left:auto;right:0;\n}\n\n/* ③ Tinh Đấu Sâm Lâm (senlin, tối) */\nhtml[data-dl-theme=\"senlin\"] [data-dlp-theme]:not([data-dlp-theme=\"classic\"])[data-dlp-say=\"classic\"] .dlp-say{\n  --dlp-bub-bg:#0F1A15;--dlp-bub-bg2:#15231C;--dlp-bub-ink:#E6E0CF;\n  --dlp-bub-line:#2B3D31;--dlp-bub-line2:#4E6A4B;--dlp-bub-acc:#6FE3C4;\n  --dlp-bub-ring-edge:#9DB3A0;--dlp-bub-tone:var(--d);--dlp-bub-nc:var(--d);\n}\nhtml[data-dl-theme=\"senlin\"] [data-dlp-theme]:not([data-dlp-theme=\"classic\"])[data-dlp-say=\"classic\"] .dlp-say .dlp-face{\n  box-shadow:0 0 0 1px var(--dlp-bub-ring-edge),0 0 14px -3px var(--dlp-rim,transparent);\n}\nhtml[data-dl-theme=\"senlin\"] [data-dlp-theme]:not([data-dlp-theme=\"classic\"])[data-dlp-say=\"classic\"] .dlp-say .dlp-bubble{\n  background:var(--dlp-bub-bg2);border:1px solid var(--dlp-bub-line);border-radius:2px;\n  box-shadow:0 8px 20px -14px var(--dlp-bub-tone);\n}\nhtml[data-dl-theme=\"senlin\"] [data-dlp-theme]:not([data-dlp-theme=\"classic\"])[data-dlp-say=\"classic\"] .dlp-say .dlp-bubble::before{\n  content:\"\";position:absolute;top:-3px;left:12px;width:5px;height:5px;border-radius:50%;\n  background:var(--dlp-bub-tone);box-shadow:0 0 8px 1px var(--dlp-bub-tone);pointer-events:none;\n}\nhtml[data-dl-theme=\"senlin\"] [data-dlp-theme]:not([data-dlp-theme=\"classic\"])[data-dlp-say=\"classic\"][data-dlp-hero=\"right\"] .dlp-say[data-side=\"me\"] .dlp-bubble::before{\n  left:auto;right:12px;\n}\n\n/* ④ Hải Thần (hai, tối) */\nhtml[data-dl-theme=\"hai\"] [data-dlp-theme]:not([data-dlp-theme=\"classic\"])[data-dlp-say=\"classic\"] .dlp-say,\nhtml[data-dl-theme=\"haishen\"] [data-dlp-theme]:not([data-dlp-theme=\"classic\"])[data-dlp-say=\"classic\"] .dlp-say{\n  --dlp-bub-bg:#082D38;--dlp-bub-bg2:#0B3C48;--dlp-bub-ink:#E4F4F1;\n  --dlp-bub-line:rgba(88,222,211,.26);--dlp-bub-line2:#1F6A73;--dlp-bub-acc:#58DED3;\n  --dlp-bub-ring-edge:#9FD9D2;--dlp-bub-tone:var(--d);--dlp-bub-nc:var(--d);\n}\nhtml[data-dl-theme=\"hai\"] [data-dlp-theme]:not([data-dlp-theme=\"classic\"])[data-dlp-say=\"classic\"] .dlp-say .dlp-face,\nhtml[data-dl-theme=\"haishen\"] [data-dlp-theme]:not([data-dlp-theme=\"classic\"])[data-dlp-say=\"classic\"] .dlp-say .dlp-face{\n  box-shadow:0 0 0 1px var(--dlp-bub-ring-edge),0 0 16px -4px var(--dlp-rim,var(--dlp-bub-acc));\n}\nhtml[data-dl-theme=\"hai\"] [data-dlp-theme]:not([data-dlp-theme=\"classic\"])[data-dlp-say=\"classic\"] .dlp-say .dlp-bubble,\nhtml[data-dl-theme=\"haishen\"] [data-dlp-theme]:not([data-dlp-theme=\"classic\"])[data-dlp-say=\"classic\"] .dlp-say .dlp-bubble{\n  background:radial-gradient(80% 120% at 0 0,rgba(88,222,211,.12),transparent 60%),linear-gradient(180deg,#0c4250,#082e3a);\n  border:1px solid var(--dlp-bub-line);box-shadow:inset 3px 0 0 var(--dlp-bub-tone);\n}\nhtml[data-dl-theme=\"hai\"] [data-dlp-theme]:not([data-dlp-theme=\"classic\"])[data-dlp-say=\"classic\"][data-dlp-hero=\"right\"] .dlp-say[data-side=\"me\"] .dlp-bubble,\nhtml[data-dl-theme=\"haishen\"] [data-dlp-theme]:not([data-dlp-theme=\"classic\"])[data-dlp-say=\"classic\"][data-dlp-hero=\"right\"] .dlp-say[data-side=\"me\"] .dlp-bubble{\n  box-shadow:inset -3px 0 0 var(--dlp-bub-tone);\n}\n\n/* ⑤ Tinh Khung (xing & xingqiong, tối) */\nhtml[data-dl-theme=\"xing\"] [data-dlp-theme]:not([data-dlp-theme=\"classic\"])[data-dlp-say=\"classic\"] .dlp-say{\n  --dlp-bub-bg:#080A14;--dlp-bub-bg2:#0E1222;--dlp-bub-ink:#EEF1FB;\n  --dlp-bub-line:rgba(164,234,255,.2);--dlp-bub-line2:#2C3A5A;--dlp-bub-acc:#A4EAFF;\n  --dlp-bub-ring-edge:#A2B6D2;--dlp-bub-tone:var(--d);--dlp-bub-nc:var(--d);\n}\nhtml[data-dl-theme=\"xingqiong\"] [data-dlp-theme]:not([data-dlp-theme=\"classic\"])[data-dlp-say=\"classic\"] .dlp-say{\n  --dlp-bub-bg:#0E131D;--dlp-bub-bg2:#151C2A;--dlp-bub-ink:#F1ECE0;\n  --dlp-bub-line:rgba(160,185,220,.22);--dlp-bub-line2:rgba(232,190,98,.48);--dlp-bub-acc:#63D8D0;\n  --dlp-bub-ring-edge:rgba(232,190,98,.55);--dlp-bub-tone:var(--d);--dlp-bub-nc:var(--d);\n}\nhtml:is([data-dl-theme=\"xing\"],[data-dl-theme=\"xingqiong\"]) [data-dlp-theme]:not([data-dlp-theme=\"classic\"])[data-dlp-say=\"classic\"] .dlp-say .dlp-face{\n  border-width:1.5px;\n  box-shadow:0 0 0 2.5px var(--dlp-bub-bg),0 0 0 3.8px var(--dlp-rim,var(--dlp-bub-line2)),0 0 16px -4px var(--dlp-rim,var(--dlp-bub-acc));\n}\nhtml:is([data-dl-theme=\"xing\"],[data-dl-theme=\"xingqiong\"]) [data-dlp-theme]:not([data-dlp-theme=\"classic\"])[data-dlp-say=\"classic\"] .dlp-say .dlp-bubble{\n  border-radius:0;background:linear-gradient(180deg,var(--dlp-bub-bg2),var(--dlp-bub-bg));border:1px solid var(--dlp-bub-line);\n}\nhtml:is([data-dl-theme=\"xing\"],[data-dl-theme=\"xingqiong\"]) [data-dlp-theme]:not([data-dlp-theme=\"classic\"])[data-dlp-say=\"classic\"] .dlp-say .dlp-bubble::before{\n  content:\"\";position:absolute;left:0;top:0;width:10px;height:10px;\n  border-left:1px solid var(--dlp-bub-acc);border-top:1px solid var(--dlp-bub-acc);pointer-events:none;\n}\nhtml:is([data-dl-theme=\"xing\"],[data-dl-theme=\"xingqiong\"]) [data-dlp-theme]:not([data-dlp-theme=\"classic\"])[data-dlp-say=\"classic\"] .dlp-say .dlp-bubble::after{\n  content:\"\";position:absolute;right:0;bottom:0;width:10px;height:10px;\n  border-right:1px solid var(--dlp-bub-tone);border-bottom:1px solid var(--dlp-bub-tone);pointer-events:none;\n}\n\n/* ⑥ Lưu Ly (liu, tối) & các chủ đề tối cũ VN (huangjin, eclipse) */\nhtml[data-dl-theme=\"liu\"] [data-dlp-theme]:not([data-dlp-theme=\"classic\"])[data-dlp-say=\"classic\"] .dlp-say{\n  --dlp-bub-bg:#17121F;--dlp-bub-bg2:#1F1929;--dlp-bub-ink:#F1EAD9;\n  --dlp-bub-line:rgba(214,190,130,.28);--dlp-bub-line2:#6B5A35;--dlp-bub-acc:#E3B04B;\n  --dlp-bub-ring-edge:#C8B98E;--dlp-bub-tone:var(--d);--dlp-bub-nc:var(--d);\n  --dlp-bub-arch:polygon(0 100%,0 34%,14% 14%,50% 0,86% 14%,100% 34%,100% 100%);\n}\nhtml[data-dl-theme=\"huangjin\"] [data-dlp-theme]:not([data-dlp-theme=\"classic\"])[data-dlp-say=\"classic\"] .dlp-say{\n  --dlp-bub-bg:#241F28;--dlp-bub-bg2:#302932;--dlp-bub-ink:#F6E9D6;\n  --dlp-bub-line:#51434A;--dlp-bub-line2:#8D7458;--dlp-bub-acc:#F0C877;\n  --dlp-bub-ring-edge:#BDA992;--dlp-bub-tone:var(--d);--dlp-bub-nc:var(--d);\n  --dlp-bub-arch:polygon(0 100%,0 34%,14% 14%,50% 0,86% 14%,100% 34%,100% 100%);\n}\nhtml[data-dl-theme=\"eclipse\"] [data-dlp-theme]:not([data-dlp-theme=\"classic\"])[data-dlp-say=\"classic\"] .dlp-say{\n  --dlp-bub-bg:#100F10;--dlp-bub-bg2:#1C191A;--dlp-bub-ink:#F2ECE2;\n  --dlp-bub-line:#403839;--dlp-bub-line2:#75635F;--dlp-bub-acc:#E4D9C6;\n  --dlp-bub-ring-edge:#A99D95;--dlp-bub-tone:var(--d);--dlp-bub-nc:var(--d);\n  --dlp-bub-arch:polygon(0 100%,0 34%,14% 14%,50% 0,86% 14%,100% 34%,100% 100%);\n}\nhtml:is([data-dl-theme=\"liu\"],[data-dl-theme=\"huangjin\"],[data-dl-theme=\"eclipse\"]) [data-dlp-theme]:not([data-dlp-theme=\"classic\"])[data-dlp-say=\"classic\"] .dlp-say .dlp-face{\n  box-shadow:0 0 0 1.5px rgba(227,176,75,.58),0 4px 10px -4px rgba(0,0,0,.45);\n}\nhtml:is([data-dl-theme=\"liu\"],[data-dl-theme=\"huangjin\"],[data-dl-theme=\"eclipse\"]) [data-dlp-theme]:not([data-dlp-theme=\"classic\"])[data-dlp-say=\"classic\"] .dlp-say .dlp-bubble{\n  border-radius:0;background:var(--dlp-bub-bg2);padding:.68em 1.02em;\n  box-shadow:inset 0 0 0 1px var(--dlp-bub-line2),inset 0 0 0 3px var(--dlp-bub-bg2),inset 0 0 0 4px rgba(227,176,75,.32);\n}\nhtml:is([data-dl-theme=\"liu\"],[data-dl-theme=\"huangjin\"],[data-dl-theme=\"eclipse\"]) [data-dlp-theme]:not([data-dlp-theme=\"classic\"])[data-dlp-say=\"classic\"] .dlp-say .dlp-bubble::before{\n  content:\"\";position:absolute;top:-5px;left:10px;width:12px;height:9px;\n  background:var(--dlp-bub-tone);clip-path:var(--dlp-bub-arch);pointer-events:none;\n}\nhtml:is([data-dl-theme=\"liu\"],[data-dl-theme=\"huangjin\"],[data-dl-theme=\"eclipse\"]) [data-dlp-theme]:not([data-dlp-theme=\"classic\"])[data-dlp-say=\"classic\"][data-dlp-hero=\"right\"] .dlp-say[data-side=\"me\"] .dlp-bubble::before{\n  left:auto;right:10px;\n}\n\n/* ⑦ Băng Tinh (bing, sáng) & Vũ Ca (yuge, sáng) & chủ đề sáng cũ VN (liuli, yuexuan, platinum) */\nhtml[data-dl-theme=\"bing\"] [data-dlp-theme]:not([data-dlp-theme=\"classic\"])[data-dlp-say=\"classic\"] .dlp-say{\n  --dlp-bub-bg:#F7FBFE;--dlp-bub-bg2:#E4F1F9;--dlp-bub-ink:#0F2C44;\n  --dlp-bub-line:rgba(26,92,134,.24);--dlp-bub-line2:rgba(26,92,134,.5);--dlp-bub-acc:#0F7EA8;\n  --dlp-bub-ring-edge:rgba(15,44,68,.45);--dlp-bub-tone:var(--l);--dlp-bub-nc:var(--l);\n  --dlp-bub-cut:polygon(0 8px,8px 0,calc(100% - 16px) 0,100% 16px,100% calc(100% - 8px),calc(100% - 8px) 100%,0 100%);\n  --dlp-bub-fill:linear-gradient(155deg,#ffffff 0 34%,#eef7fc 34% 61%,#f7fbfe 61% 78%,#e6f2f9 78%);\n}\nhtml[data-dl-theme=\"yuge\"] [data-dlp-theme]:not([data-dlp-theme=\"classic\"])[data-dlp-say=\"classic\"] .dlp-say{\n  --dlp-bub-bg:#EEF3F2;--dlp-bub-bg2:#E4ECEA;--dlp-bub-ink:#172328;\n  --dlp-bub-line:rgba(34,90,98,.24);--dlp-bub-line2:rgba(182,121,30,.46);--dlp-bub-acc:#187E7A;\n  --dlp-bub-ring-edge:rgba(23,35,40,.42);--dlp-bub-tone:var(--l);--dlp-bub-nc:var(--l);\n  --dlp-bub-cut:polygon(0 8px,8px 0,calc(100% - 16px) 0,100% 16px,100% calc(100% - 8px),calc(100% - 8px) 100%,0 100%);\n  --dlp-bub-fill:linear-gradient(155deg,#f6faf9 0 34%,#e8f1ef 34% 61%,#eff5f4 61% 78%,#dfeae8 78%);\n}\nhtml[data-dl-theme=\"liuli\"] [data-dlp-theme]:not([data-dlp-theme=\"classic\"])[data-dlp-say=\"classic\"] .dlp-say{\n  --dlp-bub-bg:#F1F5EE;--dlp-bub-bg2:#E8F0E9;--dlp-bub-ink:#203B39;\n  --dlp-bub-line:#B2C7BB;--dlp-bub-line2:#83A597;--dlp-bub-acc:#18655C;\n  --dlp-bub-ring-edge:rgba(32,59,57,.42);--dlp-bub-tone:var(--l);--dlp-bub-nc:var(--l);\n  --dlp-bub-cut:polygon(0 8px,8px 0,calc(100% - 16px) 0,100% 16px,100% calc(100% - 8px),calc(100% - 8px) 100%,0 100%);\n  --dlp-bub-fill:linear-gradient(155deg,#f8fbf6 0 34%,#e8f0e9 34% 61%,#f1f5ee 61% 78%,#dce9df 78%);\n}\nhtml[data-dl-theme=\"yuexuan\"] [data-dlp-theme]:not([data-dlp-theme=\"classic\"])[data-dlp-say=\"classic\"] .dlp-say{\n  --dlp-bub-bg:#F7F0F5;--dlp-bub-bg2:#F0E7EF;--dlp-bub-ink:#3E3047;\n  --dlp-bub-line:#CFBCCF;--dlp-bub-line2:#AB91AF;--dlp-bub-acc:#784975;\n  --dlp-bub-ring-edge:rgba(62,48,71,.42);--dlp-bub-tone:var(--l);--dlp-bub-nc:var(--l);\n  --dlp-bub-cut:polygon(0 8px,8px 0,calc(100% - 16px) 0,100% 16px,100% calc(100% - 8px),calc(100% - 8px) 100%,0 100%);\n  --dlp-bub-fill:linear-gradient(155deg,#fcf8fb 0 34%,#f0e7ef 34% 61%,#f7f0f5 61% 78%,#e8dde9 78%);\n}\nhtml[data-dl-theme=\"platinum\"] [data-dlp-theme]:not([data-dlp-theme=\"classic\"])[data-dlp-say=\"classic\"] .dlp-say{\n  --dlp-bub-bg:#FAF8F2;--dlp-bub-bg2:#FFFDF7;--dlp-bub-ink:#302C25;\n  --dlp-bub-line:#D6CCB8;--dlp-bub-line2:#AB956B;--dlp-bub-acc:#796032;\n  --dlp-bub-ring-edge:rgba(48,44,37,.42);--dlp-bub-tone:var(--l);--dlp-bub-nc:var(--l);\n  --dlp-bub-cut:polygon(0 8px,8px 0,calc(100% - 16px) 0,100% 16px,100% calc(100% - 8px),calc(100% - 8px) 100%,0 100%);\n  --dlp-bub-fill:linear-gradient(155deg,#fffdf7 0 34%,#f4efe2 34% 61%,#faf8f2 61% 78%,#efeadf 78%);\n}\nhtml:is([data-dl-theme=\"bing\"],[data-dl-theme=\"yuge\"],[data-dl-theme=\"liuli\"],[data-dl-theme=\"yuexuan\"],[data-dl-theme=\"platinum\"]) [data-dlp-theme]:not([data-dlp-theme=\"classic\"])[data-dlp-say=\"classic\"] .dlp-say .dlp-face{\n  border-color:var(--dlp-rim,var(--dlp-bub-line2));\n  box-shadow:0 0 0 1px var(--dlp-bub-ring-edge),0 4px 12px -6px rgba(15,44,68,.45);\n}\nhtml:is([data-dl-theme=\"bing\"],[data-dl-theme=\"yuge\"],[data-dl-theme=\"liuli\"],[data-dl-theme=\"yuexuan\"],[data-dl-theme=\"platinum\"]) [data-dlp-theme]:not([data-dlp-theme=\"classic\"])[data-dlp-say=\"classic\"] .dlp-say .dlp-bubble{\n  border-radius:0;background:var(--dlp-bub-line2);clip-path:var(--dlp-bub-cut);padding:.6em 1.25em .6em 1.05em;\n}\nhtml:is([data-dl-theme=\"bing\"],[data-dl-theme=\"yuge\"],[data-dl-theme=\"liuli\"],[data-dl-theme=\"yuexuan\"],[data-dl-theme=\"platinum\"]) [data-dlp-theme]:not([data-dlp-theme=\"classic\"])[data-dlp-say=\"classic\"] .dlp-say .dlp-bubble::before{\n  content:\"\";position:absolute;inset:1px;z-index:-1;clip-path:var(--dlp-bub-cut);background:var(--dlp-bub-fill);pointer-events:none;\n}\nhtml:is([data-dl-theme=\"bing\"],[data-dl-theme=\"yuge\"],[data-dl-theme=\"liuli\"],[data-dl-theme=\"yuexuan\"],[data-dl-theme=\"platinum\"]) [data-dlp-theme]:not([data-dlp-theme=\"classic\"])[data-dlp-say=\"classic\"] .dlp-say .dlp-bubble::after{\n  content:\"\";position:absolute;left:0;top:8px;bottom:0;width:3px;background:var(--dlp-bub-tone);pointer-events:none;\n}\nhtml:is([data-dl-theme=\"bing\"],[data-dl-theme=\"yuge\"],[data-dl-theme=\"liuli\"],[data-dl-theme=\"yuexuan\"],[data-dl-theme=\"platinum\"]) [data-dlp-theme]:not([data-dlp-theme=\"classic\"])[data-dlp-say=\"classic\"][data-dlp-hero=\"right\"] .dlp-say[data-side=\"me\"] .dlp-bubble::after{\n  left:auto;right:0;top:16px;\n}\n\n/* ⑧ Lôi Đình (lei, tối; ảnh đại diện giữ hình tròn đồng bộ) */\nhtml[data-dl-theme=\"lei\"] [data-dlp-theme]:not([data-dlp-theme=\"classic\"])[data-dlp-say=\"classic\"] .dlp-say{\n  --dlp-bub-bg:#0E0C20;--dlp-bub-bg2:#15122E;--dlp-bub-ink:#EEF4FF;\n  --dlp-bub-line:rgba(170,192,255,.22);--dlp-bub-line2:#3B3C78;--dlp-bub-acc:#F4FF58;\n  --dlp-bub-ring-edge:#AAB8E8;--dlp-bub-tone:var(--d);--dlp-bub-nc:var(--d);\n  --dlp-bub-cut:polygon(12px 0,100% 0,calc(100% - 12px) 100%,0 100%);\n  --dlp-bub-fill:linear-gradient(100deg,#15122e,#0e0c20 60%);\n}\nhtml[data-dl-theme=\"lei\"] [data-dlp-theme]:not([data-dlp-theme=\"classic\"])[data-dlp-say=\"classic\"] .dlp-say .dlp-face{\n  box-shadow:0 0 0 1px var(--dlp-bub-ring-edge),0 0 14px -3px var(--dlp-rim,rgba(143,233,255,.45));\n}\nhtml[data-dl-theme=\"lei\"] [data-dlp-theme]:not([data-dlp-theme=\"classic\"])[data-dlp-say=\"classic\"] .dlp-say .dlp-bubble{\n  border-radius:0;background:var(--dlp-bub-line2);clip-path:var(--dlp-bub-cut);padding:.56em 1.45em .56em 1.35em;\n}\nhtml[data-dl-theme=\"lei\"] [data-dlp-theme]:not([data-dlp-theme=\"classic\"])[data-dlp-say=\"classic\"] .dlp-say .dlp-bubble::before{\n  content:\"\";position:absolute;inset:1px;z-index:-1;clip-path:var(--dlp-bub-cut);background:var(--dlp-bub-fill);pointer-events:none;\n}\nhtml[data-dl-theme=\"lei\"] [data-dlp-theme]:not([data-dlp-theme=\"classic\"])[data-dlp-say=\"classic\"] .dlp-say .dlp-bubble::after{\n  content:\"\";position:absolute;left:3px;top:0;bottom:0;width:9px;\n  background:var(--dlp-bub-tone);clip-path:polygon(66% 0,100% 0,34% 100%,0 100%);pointer-events:none;\n}\nhtml[data-dl-theme=\"lei\"] [data-dlp-theme]:not([data-dlp-theme=\"classic\"])[data-dlp-say=\"classic\"][data-dlp-hero=\"right\"] .dlp-say[data-side=\"me\"] .dlp-bubble::after{\n  left:auto;right:3px;\n}\n\n/* ⑨ Lục Dực Thánh Huy (sheng, sáng; ảnh đại diện giữ hình tròn đồng bộ) */\nhtml[data-dl-theme=\"sheng\"] [data-dlp-theme]:not([data-dlp-theme=\"classic\"])[data-dlp-say=\"classic\"] .dlp-say{\n  --dlp-bub-bg:#FFFDF4;--dlp-bub-bg2:#F6ECD0;--dlp-bub-ink:#2A2110;\n  --dlp-bub-line:rgba(150,112,34,.32);--dlp-bub-line2:#B8923A;--dlp-bub-acc:#9A6F12;\n  --dlp-bub-ring-edge:rgba(42,33,16,.45);--dlp-bub-tone:var(--l);--dlp-bub-nc:var(--l);\n  --dlp-bub-cut:polygon(0 0,100% 0,calc(100% - 12px) 100%,0 100%);\n  --dlp-bub-fill:linear-gradient(180deg,#fffdf4,#fbf4df);\n}\nhtml[data-dl-theme=\"sheng\"] [data-dlp-theme]:not([data-dlp-theme=\"classic\"])[data-dlp-say=\"classic\"] .dlp-say .dlp-face{\n  box-shadow:0 0 0 1.5px rgba(211,166,64,.55),0 3px 10px -4px rgba(84,58,12,.24);\n}\nhtml[data-dl-theme=\"sheng\"] [data-dlp-theme]:not([data-dlp-theme=\"classic\"])[data-dlp-say=\"classic\"] .dlp-say .dlp-bubble{\n  border-radius:0;background:linear-gradient(120deg,#e6c873,#b8923a 50%,#f1dc9a);\n  clip-path:var(--dlp-bub-cut);padding:.56em 1.55em .56em 1.08em;\n}\nhtml[data-dl-theme=\"sheng\"] [data-dlp-theme]:not([data-dlp-theme=\"classic\"])[data-dlp-say=\"classic\"] .dlp-say .dlp-bubble::before{\n  content:\"\";position:absolute;inset:1px;z-index:-1;clip-path:var(--dlp-bub-cut);background:var(--dlp-bub-fill);pointer-events:none;\n}\nhtml[data-dl-theme=\"sheng\"] [data-dlp-theme]:not([data-dlp-theme=\"classic\"])[data-dlp-say=\"classic\"] .dlp-say .dlp-bubble::after{\n  content:\"\";position:absolute;left:0;top:0;bottom:0;width:3px;background:var(--dlp-bub-tone);pointer-events:none;\n}\nhtml[data-dl-theme=\"sheng\"] [data-dlp-theme]:not([data-dlp-theme=\"classic\"])[data-dlp-say=\"classic\"][data-dlp-hero=\"right\"] .dlp-say[data-side=\"me\"] .dlp-bubble{\n  clip-path:polygon(12px 0,100% 0,100% 100%,0 100%);padding:.56em 1.08em .56em 1.55em;\n}\nhtml[data-dl-theme=\"sheng\"] [data-dlp-theme]:not([data-dlp-theme=\"classic\"])[data-dlp-say=\"classic\"][data-dlp-hero=\"right\"] .dlp-say[data-side=\"me\"] .dlp-bubble::before{\n  clip-path:polygon(12px 0,100% 0,100% 100%,0 100%);\n}\nhtml[data-dl-theme=\"sheng\"] [data-dlp-theme]:not([data-dlp-theme=\"classic\"])[data-dlp-say=\"classic\"][data-dlp-hero=\"right\"] .dlp-say[data-side=\"me\"] .dlp-bubble::after{\n  left:auto;right:0;\n}\n\n/* ════════ 3. Thẻ kỹ năng / Lĩnh vực <skill> ════════ */\n.dlp-skill{\n  position:relative;display:grid;grid-template-columns:auto minmax(0,1fr);align-items:center;\n  gap:6px 18px;padding:18px 18px 16px;margin:1.25em 0 !important;\n  background:var(--dlp-card-bg);color:var(--dlp-ink);\n  border:1px solid var(--dlp-card-edge);border-top:0;\n  --dlp-rc:var(--dlp-line2);--dlp-rcv:var(--dlp-rc);\n  overflow:visible;\n}\n.dlp-skill[data-dark]{--dlp-rcv:var(--dlp-ring-edge)}\n/* Đường kẻ trên của thẻ kỹ năng */\n.dlp-sk-rule{position:absolute;left:0;right:0;top:0;height:1px;pointer-events:none;z-index:2}\n[data-dlp-theme=\"ivory\"] .dlp-skill{\n  border-left:0;border-right:0;border-radius:0;\n  border-top:1px solid rgba(184,147,82,.42);border-bottom:1px solid rgba(184,147,82,.38);\n  padding:20px 10px 18px;\n  background-color:var(--dlp-card-bg);\n}\n[data-dlp-theme=\"ivory\"] .dlp-sk-rule{\n  top:-1px;height:1px;\n  background:linear-gradient(90deg,rgba(184,147,82,.18),rgba(184,147,82,.72) 20%,rgba(184,147,82,.72) 80%,rgba(184,147,82,.18));\n}\n[data-dlp-theme=\"ivory\"] .dlp-sk-rule::after{\n  content:\"\";position:absolute;left:50%;top:50%;width:6px;height:6px;\n  background:var(--dlp-gold);transform:translate(-50%,-50%) rotate(45deg);\n}\n[data-dlp-theme=\"minimal\"] .dlp-skill{border-radius:0;border-left:0;border-right:0;border-bottom:1px solid #161616;padding:20px 8px 16px;background:transparent}\n[data-dlp-theme=\"minimal\"] .dlp-sk-rule{height:5px;border-top:2.5px solid #161616;border-bottom:1px solid #161616}\n[data-dlp-theme=\"prism\"] .dlp-skill{\n  border-radius:3px;border:1px solid rgba(255,255,255,.12);\n  box-shadow:inset 0 1px 0 rgba(255,255,255,.06),0 10px 28px -14px rgba(0,0,0,.65);\n}\n[data-dlp-theme=\"prism\"] .dlp-sk-rule{height:1.5px;background:var(--dlp-spec)}\n\n/* Ấn vuông bên trái thẻ kỹ năng */\n.dlp-sk-em{\n  position:relative;flex:none;width:72px;height:72px;\n  display:grid;place-items:center;\n}\n.dlp-sk-box{\n  position:relative;width:100%;height:100%;display:grid;place-items:center;\n  border:1.5px solid var(--dlp-line2);background:var(--dlp-bg);\n}\n.dlp-sk-box svg{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;overflow:visible}\n.dlp-sk-glyph{\n  position:relative;z-index:2;font:700 34px/1 var(--dlp-serif);color:var(--dlp-ink);\n  letter-spacing:0;white-space:nowrap;text-align:center;\n}\n.dlp-sk-glyph[data-g=\"med\"]{font-size:21px}\n.dlp-sk-glyph[data-g=\"long\"]{font-size:15px;letter-spacing:-.02em}\n.dlp-sk-corners{position:absolute;inset:4px;pointer-events:none;z-index:3}\n.dlp-sk-corners i{position:absolute;width:8px;height:8px;border-style:solid;border-width:0;border-color:var(--dlp-rcv)}\n.dlp-sk-corners i:nth-child(1){top:0;left:0;border-top-width:1.6px;border-left-width:1.6px}\n.dlp-sk-corners i:nth-child(2){top:0;right:0;border-top-width:1.6px;border-right-width:1.6px}\n.dlp-sk-corners i:nth-child(3){bottom:0;left:0;border-bottom-width:1.6px;border-left-width:1.6px}\n.dlp-sk-corners i:nth-child(4){bottom:0;right:0;border-bottom-width:1.6px;border-right-width:1.6px}\n.dlp-sk-wreath{display:none}\n[data-dlp-theme=\"ivory\"] .dlp-sk-box{\n  border-color:rgba(184,147,82,.65);background:var(--dlp-bg);\n  box-shadow:inset 0 0 0 3px var(--dlp-sheet),inset 0 0 0 4px rgba(184,147,82,.42);\n}\n[data-dlp-theme=\"ivory\"] .dlp-sk-corners{display:none}\n[data-dlp-theme=\"ivory\"] .dlp-sk-wreath{display:block}\n[data-dlp-theme=\"minimal\"] .dlp-sk-box{\n  border:1.5px solid #181818;background:var(--dlp-bg);\n}\n[data-dlp-theme=\"prism\"] .dlp-sk-box{\n  border:1px solid color-mix(in srgb,var(--dlp-rcv) 55%,rgba(255,255,255,.22));\n  background:radial-gradient(circle at 50% 48%,color-mix(in srgb,var(--dlp-rcv) 22%,transparent),rgba(13,17,26,.94) 72%);\n  box-shadow:0 0 22px -6px color-mix(in srgb,var(--dlp-rcv) 55%,transparent),inset 0 0 12px color-mix(in srgb,var(--dlp-rcv) 18%,transparent);\n}\n[data-dlp-theme=\"prism\"] .dlp-sk-glyph{\n  color:color-mix(in srgb,var(--dlp-rcv) 52%,#F4F7FC);\n  text-shadow:0 0 14px color-mix(in srgb,var(--dlp-rcv) 55%,transparent);\n}\n[data-dlp-theme=\"prism\"] .dlp-skill[data-kind=\"domain\"] .dlp-sk-glyph{color:#DCE6F7;text-shadow:0 0 12px rgba(130,198,255,.45)}\n\n.dlp-sk-body{min-width:0;display:flex;flex-direction:column;gap:3px}\n.dlp-sk-top{display:flex;flex-wrap:wrap;align-items:baseline;gap:2px 8px;font-size:.82em;color:var(--dlp-ink2)}\n.dlp-sk-top .dlp-name{color:var(--dlp-ink);font-weight:600}\n.dlp-sk-kind{\n  margin-left:auto;font:500 .95em/1.2 var(--dlp-sans);color:var(--dlp-ink2);white-space:nowrap;letter-spacing:.04em;\n}\n.dlp-sk-kind::before{content:\"[ \";opacity:.65}\n.dlp-sk-kind::after{content:\" ]\";opacity:.65}\n[data-dlp-theme=\"ivory\"] .dlp-sk-kind{\n  padding:1px 7px;border:1px solid rgba(184,147,82,.42);border-radius:2px;background-color:var(--dlp-bg);\n}\n.dlp-sk-name{\n  display:block;font:700 1.42em/1.25 var(--dlp-title);letter-spacing:.06em;\n  color:var(--dlp-ink);overflow-wrap:anywhere;margin:1px 0 2px;\n}\n.dlp-sk-meta{\n  display:flex;flex-wrap:wrap;align-items:center;gap:2px 6px;\n  font-size:.82em;color:var(--dlp-ink2);line-height:1.5;\n}\n.dlp-sk-meta > span:not(.dlp-sk-dot):not(.dlp-sk-loose):not(:first-child)::before{\n  content:\"|\";margin-right:6px;opacity:.42;\n}\n.dlp-sk-dot{\n  flex:none;width:.74em;height:.74em;border-radius:1px;\n  background:var(--dlp-rc);box-shadow:0 0 0 1px var(--dlp-ring-edge);margin-right:2px;\n}\n.dlp-sk-meta b{font-weight:600;color:var(--dlp-ink)}\n.dlp-sk-loose{\n  padding:0 5px;font-size:.88em;color:var(--dlp-ink3);border:1px dashed var(--dlp-line2);border-radius:2px;\n}\n[data-dlp-theme] .dlp-sk-fx{\n  margin-top:2px !important;font-size:.88em;line-height:1.68;color:var(--dlp-ink2);\n}\n.dlp-sk-sweep{\n  position:absolute;inset:0;pointer-events:none;overflow:hidden;border-radius:inherit;\n}\n.dlp-sk-sweep::before{\n  content:\"\";position:absolute;inset:0;opacity:0;\n  background:linear-gradient(108deg,transparent 32%,rgba(255,255,255,.22) 50%,transparent 68%);\n  transform:translateX(-110%);\n}\n[data-dlp-theme=\"ivory\"] .dlp-sk-sweep::before{background:linear-gradient(108deg,transparent 32%,rgba(200,169,110,.22) 50%,transparent 68%)}\n[data-dlp-theme=\"minimal\"] .dlp-sk-sweep::before{background:linear-gradient(108deg,transparent 38%,rgba(192,46,46,.10) 50%,transparent 62%)}\n\n/* ════════ 4. Chuyển cảnh <scene> ════════ */\n.dlp-scene{display:flex;align-items:center;gap:14px;margin:1.3em 0 !important;color:var(--dlp-ink2)}\n.dlp-sc-rule{flex:1 1 0;height:1px;background:var(--dlp-line);position:relative}\n.dlp-sc-tag{display:flex;flex-wrap:wrap;justify-content:center;align-items:baseline;gap:2px 8px;max-width:76%;text-align:center}\n.dlp-sc-tag b{font:600 .94em/1.4 var(--dlp-title);letter-spacing:.08em;color:var(--dlp-ink)}\n.dlp-sc-tag small{font-size:.78em;color:var(--dlp-ink3);font-family:var(--dlp-sans)}\n[data-dlp-theme=\"ivory\"] .dlp-sc-rule:first-child{background:linear-gradient(90deg,transparent,rgba(184,147,82,.65))}\n[data-dlp-theme=\"ivory\"] .dlp-sc-rule:last-child{background:linear-gradient(90deg,rgba(184,147,82,.65),transparent)}\n[data-dlp-theme=\"ivory\"] .dlp-sc-tag::before,[data-dlp-theme=\"ivory\"] .dlp-sc-tag::after{\n  content:\"◆\";font-size:.6em;color:var(--dlp-gold);align-self:center;opacity:.85;\n}\n[data-dlp-theme=\"minimal\"] .dlp-sc-rule{height:1px;background:#181818;opacity:.45}\n[data-dlp-theme=\"minimal\"] .dlp-sc-tag b::before{content:\"〔 \";color:var(--dlp-acc)}\n[data-dlp-theme=\"minimal\"] .dlp-sc-tag b::after{content:\" 〕\";color:var(--dlp-acc)}\n[data-dlp-theme=\"prism\"] .dlp-sc-rule:first-child{background:linear-gradient(90deg,transparent,#5EC8FF,#A682FF)}\n[data-dlp-theme=\"prism\"] .dlp-sc-rule:last-child{background:linear-gradient(90deg,#A682FF,#F278A8,transparent)}\n[data-dlp-theme=\"prism\"] .dlp-sc-tag{padding:2px 12px;border:1px solid rgba(255,255,255,.16);background:rgba(18,24,36,.72);border-radius:2px}\n\n/* ════════ 5. Thẻ tâm thanh thu gọn <inner_voice> ════════ */\n[data-dlp-theme] .dlp-voice{\n  --dlp-face:clamp(30px,calc(var(--dlp-av,64px) * .56),48px);margin:.75em 0 !important;max-width:40em;\n  background:var(--dlp-card-bg);color:var(--dlp-ink2);\n  border:1px solid var(--dlp-card-edge);border-left:2.5px solid var(--dlp-acc);border-radius:3px;\n}\n[data-dlp-theme] .dlp-voice > summary{\n  display:flex;align-items:center;gap:10px;padding:7px 12px;cursor:pointer;list-style:none;color:var(--dlp-ink);min-width:0;\n}\n[data-dlp-theme] .dlp-voice > summary::-webkit-details-marker{display:none}\n[data-dlp-theme] .dlp-voice .dlp-face{border-width:1.5px;padding:2px}\n[data-dlp-theme] .dlp-voice .dlp-face-ticks{display:none}\n[data-dlp-theme] .dlp-vo-dots{display:inline-flex;gap:3px;align-items:center;flex:none}\n[data-dlp-theme] .dlp-vo-dots i{width:4.5px;height:4.5px;border-radius:50%;background:var(--dlp-acc);opacity:.55}\n[data-dlp-theme] .dlp-vo-t{display:flex;flex-wrap:wrap;align-items:baseline;gap:1px 3px;min-width:0;flex:1}\n[data-dlp-theme] .dlp-vo-t .dlp-name{white-space:normal;overflow-wrap:anywhere}\n[data-dlp-theme] .dlp-vo-t small{color:var(--dlp-ink3);white-space:nowrap}\n[data-dlp-theme] .dlp-vo-b{\n  padding:4px 14px 12px calc(var(--dlp-face) + 22px);font-style:italic;line-height:1.82;color:var(--dlp-ink2);overflow-wrap:anywhere;\n}\n[data-dlp-theme] .dlp-vo-b p{margin:.25em 0}\n[data-dlp-theme][data-dlp-motion=\"full\"] .dlp-voice:not([open]) .dlp-vo-dots i{animation:dlpVo 1.5s ease-in-out infinite}\n[data-dlp-theme][data-dlp-motion=\"full\"] .dlp-voice .dlp-vo-dots i:nth-child(2){animation-delay:.2s}\n[data-dlp-theme][data-dlp-motion=\"full\"] .dlp-voice .dlp-vo-dots i:nth-child(3){animation-delay:.4s}\n@keyframes dlpVo{50%{opacity:1;transform:translateY(-2px)}}\n\n/* ════════ 6. Khung thẻ khối & Khí vận <luck> / <ending> ════════ */\n.dlp-block{margin:1em 0;padding:.3em 0 .3em 1em;border-left:2px solid var(--dlp-line2)}\n.dlp-qy{--q:#8E867B;--q2:#C6BEB2}\n.dlp-qy[data-tier=\"Thải\"],.dlp-qy[data-tier=\"彩\"]{--q:#C96B8C;--q2:#82A8F4}\n.dlp-qy[data-tier=\"Kim\"],.dlp-qy[data-tier=\"金\"]{--q:#B88928;--q2:#E5C264}\n.dlp-qy[data-tier=\"Đỏ\"],.dlp-qy[data-tier=\"红\"]{--q:#BE3E34;--q2:#E87A6D}\n.dlp-qy[data-tier=\"Tím\"],.dlp-qy[data-tier=\"紫\"]{--q:#7D5BAE;--q2:#B696E8}\n.dlp-qy[data-tier=\"Vàng\"],.dlp-qy[data-tier=\"黄\"]{--q:#AE8A32;--q2:#DFBE68}\n.dlp-qy[data-tier=\"Trắng\"],.dlp-qy[data-tier=\"白\"]{--q:#8A8680;--q2:#BDB8B0}\n.dlp-qy[data-tier=\"Ách\"],.dlp-qy[data-tier=\"厄\"]{--q:#9B433E;--q2:#CF706A}\n.dlp-qy[data-tier=\"Tuyệt\"],.dlp-qy[data-tier=\"绝\"]{--q:#A82424;--q2:#E45A5A}\n.dlp-qy-line{\n  position:relative;display:flex;flex-wrap:wrap;align-items:baseline;gap:4px 10px;\n  padding:8px 14px;margin:.85em 0 !important;\n  background:var(--dlp-card-bg);border:1px solid var(--dlp-card-edge);border-left:3px solid var(--q);\n  border-radius:3px;color:var(--dlp-ink);line-height:1.72;\n}\n.dlp-qy-line > b{font-family:var(--dlp-title);font-weight:700;color:var(--q);letter-spacing:.06em;white-space:nowrap}\n[data-dlp-theme=\"prism\"] .dlp-qy-line > b{color:var(--q2)}\n.dlp-qy-line > span{color:var(--dlp-ink2)}\n.dlp-qy-blk{\n  position:relative;overflow:hidden;margin:1.1em 0 !important;padding:15px 18px 14px;\n  background:var(--dlp-card-bg);border:1px solid color-mix(in srgb,var(--q) 46%,var(--dlp-card-edge));\n  border-top:2px solid var(--q);border-radius:3px;color:var(--dlp-ink);\n}\n[data-dlp-theme=\"minimal\"] .dlp-qy-blk{border-radius:0;border-left:0;border-right:0;border-top:2.5px solid var(--q);border-bottom:1px solid var(--dlp-line2)}\n.dlp-qy-blk > header{display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:6px;font-size:.78em;color:var(--dlp-ink2);letter-spacing:.14em}\n.dlp-qy-k{padding:1px 7px;border:1px solid color-mix(in srgb,var(--q) 55%,transparent);color:var(--q);font-weight:600}\n[data-dlp-theme=\"prism\"] .dlp-qy-k{color:var(--q2);border-color:color-mix(in srgb,var(--q2) 50%,transparent)}\n.dlp-qy-t{margin:2px 0 4px;font:700 1.32em/1.3 var(--dlp-title);letter-spacing:.08em;color:var(--dlp-ink)}\n.dlp-qy-t small{font-size:.66em;margin-left:6px;color:var(--q);font-weight:500}\n.dlp-qy-tr{display:flex;align-items:center;gap:8px;margin:4px 0 6px}\n.dlp-qy-chip{padding:2px 8px;font-size:.76em;border:1px solid var(--dlp-line2);color:var(--dlp-ink2)}\n.dlp-qy-chip.to{border-color:var(--q);color:var(--q);font-weight:700}\n[data-dlp-theme=\"prism\"] .dlp-qy-chip.to{color:var(--q2);border-color:var(--q2)}\n.dlp-qy-arr{width:20px;height:1px;background:var(--q)}\n.dlp-qy-eff,.dlp-qy-who,.dlp-qy-warn,.dlp-qy-hint{margin:4px 0 !important;font-size:.86em;color:var(--dlp-ink2);line-height:1.6}\n.dlp-qy-warn{color:var(--q);font-weight:500}\n[data-dlp-theme=\"prism\"] .dlp-qy-warn{color:var(--q2)}\n.dlp-qy-body{margin-top:8px;padding-top:8px;border-top:1px dashed var(--dlp-line)}\n.dlp-qy-st{margin-left:auto;display:inline-flex;gap:4px}\n.dlp-qy-st i{padding:1px 6px;border:1px solid var(--dlp-line);font-size:.9em;color:var(--dlp-ink3)}\n.dlp-qy-st i.on{border-color:var(--q);color:var(--q)}\n.dlp-qy-st i.cur{background:var(--q);color:#fff;font-weight:700}\n.dlp-qy-crack,.dlp-qy-chain{position:absolute;right:10px;top:10px;width:120px;height:28px;opacity:.22;pointer-events:none;fill:none;stroke:var(--q);stroke-width:1.4}\n.dlp-qy-end dl{display:grid;grid-template-columns:52px minmax(0,1fr);gap:4px 10px;margin:8px 0;font-size:.88em}\n.dlp-qy-end dt{color:var(--dlp-ink3)}\n.dlp-qy-end dd{margin:0;color:var(--dlp-ink)}\n.dlp-qy-endf{margin-top:10px !important;font-size:.82em;color:var(--dlp-ink3);letter-spacing:.12em}\n\n/* ════════ 7. Hiệu ứng nhẹ (chỉ phát 1 lần ở tầng mới nhất [data-play], tầng cũ/ngoài màn hình tự dừng) ════════ */\n@keyframes dlpRise{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}\n@keyframes dlpRuleIn{from{transform:scaleX(.2);opacity:0}to{transform:scaleX(1);opacity:1}}\n@keyframes dlpSweep{0%{opacity:0;transform:translateX(-110%)}25%{opacity:1}100%{opacity:0;transform:translateX(115%)}}\n@keyframes dlpWreathSpin{to{transform:rotate(360deg)}}\n@keyframes dlpPrismGlow{0%,100%{opacity:.82}50%{opacity:1}}\n[data-dlp-theme][data-dlp-motion=\"full\"] .dlp-story[data-play]{animation:dlpRise .42s var(--dlp-ease) both;animation-delay:var(--dlp-t,0s)}\n[data-dlp-theme][data-dlp-motion=\"full\"] .dlp-story[data-play] .dlp-st-div{transform-origin:center;animation:dlpRuleIn .55s var(--dlp-ease) both;animation-delay:var(--dlp-t,0s)}\n[data-dlp-theme][data-dlp-motion=\"full\"] .dlp-skill[data-play]{animation:dlpRise .45s var(--dlp-ease) both;animation-delay:var(--dlp-t,0s)}\n[data-dlp-theme][data-dlp-motion=\"full\"] .dlp-skill[data-play] .dlp-sk-sweep::before{animation:dlpSweep 1.1s var(--dlp-ease) both;animation-delay:calc(var(--dlp-t,0s) + .12s)}\n[data-dlp-theme=\"ivory\"][data-dlp-motion=\"full\"] .dlp-sk-wreath{transform-origin:50% 50%;animation:dlpWreathSpin 34s linear infinite}\n[data-dlp-theme=\"ivory\"][data-dlp-motion=\"full\"] .dlp-orn-tr{transform-origin:50% 50%;animation:dlpWreathSpin 90s linear infinite}\n[data-dlp-theme=\"prism\"][data-dlp-motion=\"full\"]::after{animation:dlpPrismGlow 5s ease-in-out infinite}\n[data-dlp-theme][data-dlp-motion=\"reduced\"] [data-play]{animation:dlpFade .24s ease-out both}\n@keyframes dlpFade{from{opacity:0}to{opacity:1}}\n[data-dlp-theme][data-dlp-motion=\"off\"],\n[data-dlp-theme][data-dlp-motion=\"off\"]::before,\n[data-dlp-theme][data-dlp-motion=\"off\"]::after,\n[data-dlp-theme][data-dlp-motion=\"off\"] :is([class*=\"dlp-\"],.dlp-vo-dots i,.dlp-ctrl *),\n[data-dlp-theme][data-dlp-motion=\"off\"] [class*=\"dlp-\"]::before,\n[data-dlp-theme][data-dlp-motion=\"off\"] [class*=\"dlp-\"]::after{\n  animation:none !important;transition:none !important;\n}\n.mes[data-dl-offscreen=\"1\"] [data-dlp-theme],\n.mes[data-dl-offscreen=\"1\"] [data-dlp-theme]::before,\n.mes[data-dl-offscreen=\"1\"] [data-dlp-theme]::after,\n.mes[data-dl-offscreen=\"1\"] [data-dlp-theme] :is([class*=\"dlp-\"],.dlp-vo-dots i,.dlp-ctrl *),\n.mes[data-dl-offscreen=\"1\"] [data-dlp-theme] [class*=\"dlp-\"]::before,\n.mes[data-dl-offscreen=\"1\"] [data-dlp-theme] [class*=\"dlp-\"]::after{\n  animation-play-state:paused !important;\n}\n@media (prefers-reduced-motion:reduce){\n  [data-dlp-theme],[data-dlp-theme]::before,[data-dlp-theme]::after,\n  [data-dlp-theme] :is([class*=\"dlp-\"],.dlp-vo-dots i,.dlp-ctrl *),\n  [data-dlp-theme] [class*=\"dlp-\"]::before,[data-dlp-theme] [class*=\"dlp-\"]::after{animation:none !important;transition:none !important}\n}\n\n/* ════════ 8. Bố cục màn hình hẹp (điện thoại & khung chat nhỏ) ════════ */\n@container dlp (max-width:520px){\n  [data-dlp-theme]:not(html){padding:26px 14px 20px}\n  [data-dlp-theme][data-dlp-bg=\"native\"]:not(html){padding:24px 0 4px !important}\n  [data-dlp-theme=\"prism\"][data-dlp-host=\"dark\"]:not(html){padding:24px 0 4px}\n  .dlp-story{grid-template-columns:auto minmax(0,1fr);gap:4px 12px;padding-bottom:12px}\n  .dlp-st-mark{width:36px;height:36px;font-size:17px}\n  .dlp-st-mark[data-word=\"1\"]{font-size:11px}\n  .dlp-st-no{grid-column:1 / -1;justify-content:flex-end;padding-top:2px}\n  .dlp-st-no-dig em{font-size:1.85em}\n  .dlp-say{--dlp-face:clamp(36px,calc(var(--dlp-av,64px) * .8),72px);gap:10px}\n  .dlp-col{max-width:calc(100% - var(--dlp-face) - 10px)}\n  [data-dlp-theme] .dlp-say > .dlp-col > .dlp-name{flex-wrap:wrap;white-space:normal;overflow-wrap:anywhere;max-width:100%}\n  [data-dlp-theme] .dlp-vo-b{padding-left:14px}\n  .dlp-skill{gap:4px 12px;padding:15px 12px 14px}\n  .dlp-sk-em{width:56px;height:56px}\n  .dlp-sk-glyph{font-size:26px}\n  .dlp-sk-glyph[data-g=\"med\"]{font-size:17px}\n  .dlp-sk-glyph[data-g=\"long\"]{font-size:12.5px}\n  .dlp-sk-name{font-size:1.22em}\n  .dlp-sc-tag{max-width:84%}\n  .dlp-ctrl-pop{width:230px}\n}\n@container dlp (max-width:380px){\n  .dlp-say{--dlp-face:clamp(34px,calc(var(--dlp-av,64px) * .68),56px);gap:8px}\n  .dlp-col{max-width:calc(100% - var(--dlp-face) - 8px)}\n  [data-dlp-theme][data-dlp-say=\"classic\"] .dlp-say .dlp-bubble{padding-left:.76em !important;padding-right:.82em !important}\n  .dlp-skill{grid-template-columns:46px minmax(0,1fr);gap:4px 10px;padding:14px 10px 12px}\n  .dlp-sk-em{width:46px;height:46px}\n  .dlp-sk-glyph{font-size:22px}\n}\n\n/* ── Định dạng văn bản nâng cao (mã điều khiển §) ── */\n[data-dlp-theme] .dlp-fx{display:inline}\n[data-dlp-theme] .dlp-fx-h{font-size:1.38em;font-weight:700;line-height:1.35}\n[data-dlp-theme] .dlp-fx-b{font-size:1.16em;font-weight:600}\n[data-dlp-theme] .dlp-fx-s{font-size:.86em;opacity:.9}\n[data-dlp-theme] .dlp-fx-t{font-size:.75em;opacity:.78}\n[data-dlp-theme] .dlp-fx-i{font-style:italic}\n[data-dlp-theme] .dlp-fx-l{font-weight:700}\n[data-dlp-theme] .dlp-fx-m{text-decoration:line-through;opacity:.78}\n[data-dlp-theme] .dlp-fx-g{padding:.04em .32em;border-radius:3px;background:color-mix(in srgb,var(--dlp-gold,#E8C25A) 22%,transparent);box-shadow:0 0 8px -2px color-mix(in srgb,var(--dlp-gold,#E8C25A) 45%,transparent)}\n[data-dlp-theme] .dlp-fx-f{opacity:.52;filter:blur(.2px)}\n[data-dlp-theme] .dlp-fx-k{display:inline-block;animation:dlp-fx-shake .38s linear infinite}\n[data-dlp-theme] .dlp-fx-p{display:inline-block;animation:dlp-fx-pulse 1.3s ease-in-out infinite}\n[data-dlp-theme] .dlp-fx-w{display:inline}\n[data-dlp-theme] .dlp-fx-wc{display:inline-block;animation:dlp-fx-wave 1.6s ease-in-out infinite;animation-delay:calc(var(--wi,0) * .06s)}\n[data-dlp-theme] .dlp-fx-r{background:linear-gradient(90deg,#ff6b6b,#ffd93d,#6bcb77,#4d96ff,#b388ff,#ff6b6b);background-size:220% auto;-webkit-background-clip:text;background-clip:text;color:transparent;animation:dlp-fx-rainbow 4s linear infinite}\n[data-dlp-theme] .dlp-fx-o{display:inline;padding:.02em .28em;border-radius:3px;background:currentColor;color:transparent;cursor:pointer;transition:background .2s,color .2s;user-select:none}\n[data-dlp-theme] .dlp-fx-o:hover,[data-dlp-theme] .dlp-fx-o.is-open{background:color-mix(in srgb,currentColor 14%,transparent);color:inherit;user-select:auto}\n[data-dlp-theme] .dlp-fx-n{position:relative;display:inline;border-bottom:1px dashed currentColor;cursor:help}\n[data-dlp-theme] .dlp-fx-tip{display:none;position:absolute;left:50%;bottom:calc(100% + 6px);transform:translateX(-50%);z-index:40;min-width:12em;max-width:22em;width:max-content;padding:.5em .75em;border-radius:4px;background:var(--dlp-bg,#14181B);color:var(--dlp-ink,#D5DDE2);border:1px solid var(--dlp-line2,#4B5C68);box-shadow:0 6px 20px rgba(0,0,0,.45);font-size:.84em;font-style:normal;font-weight:400;line-height:1.55;white-space:pre-wrap;text-align:left;pointer-events:none}\n[data-dlp-theme] .dlp-fx-n:hover > .dlp-fx-tip,[data-dlp-theme] .dlp-fx-n:focus > .dlp-fx-tip,[data-dlp-theme] .dlp-fx-n.is-open > .dlp-fx-tip{display:block}\n@keyframes dlp-fx-shake{0%,100%{transform:translate(0,0)}25%{transform:translate(-.7px,.5px)}50%{transform:translate(.7px,-.5px)}75%{transform:translate(-.5px,-.4px)}}\n@keyframes dlp-fx-pulse{0%,100%{opacity:1;transform:scale(1)}50%{opacity:.68;transform:scale(1.03)}}\n@keyframes dlp-fx-wave{0%,100%{transform:translateY(0)}50%{transform:translateY(-2.2px)}}\n@keyframes dlp-fx-rainbow{0%{background-position:0% 50%}100%{background-position:220% 50%}}\n[data-dlp-motion=\"reduced\"] .dlp-fx-k,[data-dlp-motion=\"reduced\"] .dlp-fx-p,[data-dlp-motion=\"reduced\"] .dlp-fx-wc,[data-dlp-motion=\"reduced\"] .dlp-fx-r,\n[data-dlp-motion=\"off\"] .dlp-fx-k,[data-dlp-motion=\"off\"] .dlp-fx-p,[data-dlp-motion=\"off\"] .dlp-fx-wc,[data-dlp-motion=\"off\"] .dlp-fx-r{animation:none !important}\n\n/* ═══════════════ Chế độ Cổ điển (Làm đẹp 17 chủ đề theo phong cách v2.1.4 · hòa nền Tửu Quán) ═══════════════ */\n[data-dlp-theme=\"classic\"]:not(html){\n  --dlp-on:#D9DDE1;--dlp-on2:#9AA5AE;--dlp-on-line:rgba(255,255,255,.24);\n  --dlp-lead-ink:var(--SmartThemeBodyColor,var(--dlp-on));\n  background:transparent !important;\n  border:0 !important;\n  border-top:0 !important;\n  border-radius:0 !important;\n  box-shadow:none !important;\n  padding:24px 0 4px !important;\n  margin:.2em 0 .45em;\n  color:var(--dlp-on);\n}\n[data-dlp-theme=\"classic\"][data-dlp-surface=\"light\"]:not(html){\n  --dlp-on:#24262A;--dlp-on2:#5F656D;--dlp-on-line:rgba(0,0,0,.30);\n  --dlp-lead-ink:var(--SmartThemeBodyColor,#1E1B18);\n}\n[data-dlp-theme=\"classic\"]::before,\n[data-dlp-theme=\"classic\"]::after,\n[data-dlp-theme=\"classic\"] > .dlp-orn{display:none !important}\n[data-dlp-theme=\"classic\"] .dlp-flow > p{margin:.82em 0;color:var(--dlp-on);line-height:1.78}\n[data-dlp-theme=\"classic\"] .dlp-flow > p:first-child{margin-top:0}\n[data-dlp-theme=\"classic\"] .dlp-flow > p:last-child{margin-bottom:0}\n[data-dlp-theme=\"classic\"] .dlp-flow > p.dlp-lead::first-letter{\n  font-family:inherit;font-size:inherit;font-weight:inherit;line-height:inherit;color:inherit;padding-right:0;\n}\n\n/* Nút Aa & bảng cài đặt đọc trong chế độ Cổ điển đi theo nền sáng/tối của Tửu Quán */\n[data-dlp-theme=\"classic\"] > .dlp-ctrl{top:0;right:0}\n[data-dlp-theme=\"classic\"] .dlp-ctrl-dot{background:conic-gradient(from 45deg,#F2EDE1 0 90deg,#55C7DC 90deg 180deg,#6FE3C4 180deg 270deg,#E6C873 270deg 360deg)}\n[data-dlp-theme=\"classic\"][data-dlp-surface=\"dark\"] > .dlp-ctrl{\n  --dlp-ink:#E6E9F0;--dlp-ink2:#A5AEBF;--dlp-line:rgba(255,255,255,.18);--dlp-line2:rgba(255,255,255,.32);\n  --dlp-sheet:#171B24;--dlp-ctrl-bg:rgba(22,26,36,.84);--dlp-ctrl-pop:#171B24;\n}\n[data-dlp-theme=\"classic\"][data-dlp-surface=\"dark\"] .dlp-ctrl-pop{color-scheme:dark}\n[data-dlp-theme=\"classic\"][data-dlp-surface=\"light\"] > .dlp-ctrl{\n  --dlp-ink:#1E1B18;--dlp-ink2:#5A534A;--dlp-line:rgba(24,22,20,.18);--dlp-line2:rgba(24,22,20,.34);\n  --dlp-sheet:#FCFBF8;--dlp-ctrl-bg:rgba(252,250,246,.90);--dlp-ctrl-pop:#FCFBF8;\n}\n[data-dlp-theme=\"classic\"][data-dlp-surface=\"light\"] .dlp-ctrl-pop{color-scheme:light}\n\n/* 9 bộ biến chủ đề cổ điển (ánh xạ đủ 17 chủ đề Thanh trạng thái) */\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"shouzha\"]{\n  --dlp-bg:#F2EDE1;--dlp-bg2:#EBE4D3;--dlp-ink:#1E1C19;--dlp-ink2:#4C473D;--dlp-ink3:#6B6558;\n  --dlp-line:#B8AD95;--dlp-line2:#2B2924;--dlp-acc:#1F4E79;--dlp-acc-ink:#F4EFE3;--dlp-gold:#B88A1E;\n  --dlp-title:var(--dlp-serif);--dlp-num:inherit;--dlp-ring-edge:rgba(30,28,25,.5);\n  --dlp-card-bg:var(--dlp-bg);--dlp-card-edge:var(--dlp-line2);\n}\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"zhongduan\"]{\n  --dlp-bg:#14181B;--dlp-bg2:#1A2025;--dlp-ink:#D5DDE2;--dlp-ink2:#9BA9B3;--dlp-ink3:#7C8A94;\n  --dlp-line:#2F3C46;--dlp-line2:#4B5C68;--dlp-acc:#55C7DC;--dlp-acc-ink:#0C1114;--dlp-gold:#E8C25A;\n  --dlp-title:var(--dlp-sans);--dlp-num:var(--dlp-mono);--dlp-ring-edge:#8FA3B0;\n  --dlp-cut:polygon(0 0,calc(100% - 10px) 0,100% 10px,100% 100%,10px 100%,0 calc(100% - 10px));\n  --dlp-card-bg:var(--dlp-bg);--dlp-card-edge:var(--dlp-line2);\n}\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"senlin\"]{\n  --dlp-bg:#0F1A15;--dlp-bg2:#15231C;--dlp-ink:#E6E0CF;--dlp-ink2:#AAB09A;--dlp-ink3:#8A957F;\n  --dlp-line:#2B3D31;--dlp-line2:#4E6A4B;--dlp-acc:#6FE3C4;--dlp-acc-ink:#0A130F;--dlp-gold:#E8C25A;\n  --dlp-title:var(--dlp-serif);--dlp-num:inherit;--dlp-ring-edge:#9DB3A0;\n  --dlp-card-bg:var(--dlp-bg);--dlp-card-edge:var(--dlp-line);\n}\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"hai\"]{\n  --dlp-bg:#082D38;--dlp-bg2:#0B3C48;--dlp-ink:#E4F4F1;--dlp-ink2:#A4C8C4;--dlp-ink3:#80A6A3;\n  --dlp-line:rgba(88,222,211,.24);--dlp-line2:#1F6A73;--dlp-acc:#58DED3;--dlp-acc-ink:#04212A;--dlp-gold:#F1CB6C;\n  --dlp-title:var(--dlp-serif);--dlp-num:inherit;--dlp-ring-edge:#9FD9D2;\n  --dlp-wave:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='5'%3E%3Cpath d='M0 3Q4 0 8 3T16 3' fill='none' stroke='%23000' stroke-width='1.3'/%3E%3C/svg%3E\");\n  --dlp-card-bg:var(--dlp-bg);--dlp-card-edge:var(--dlp-line);\n}\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"xing\"]{\n  --dlp-bg:#080A14;--dlp-bg2:#0E1222;--dlp-ink:#EEF1FB;--dlp-ink2:#A9B2CA;--dlp-ink3:#7F88A2;\n  --dlp-line:rgba(164,234,255,.18);--dlp-line2:#2C3A5A;--dlp-acc:#A4EAFF;--dlp-acc-ink:#05060D;--dlp-gold:#FFD08F;\n  --dlp-title:var(--dlp-sans);--dlp-num:var(--dlp-sans);--dlp-ring-edge:#A2B6D2;\n  --dlp-star:polygon(50% 0,62% 38%,100% 50%,62% 62%,50% 100%,38% 62%,0 50%,38% 38%);\n  --dlp-card-bg:var(--dlp-bg);--dlp-card-edge:var(--dlp-line);\n}\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"liu\"]{\n  --dlp-bg:#17121F;--dlp-bg2:#1F1929;--dlp-ink:#F1EAD9;--dlp-ink2:#B6AC92;--dlp-ink3:#8E866F;\n  --dlp-line:rgba(214,190,130,.26);--dlp-line2:#6B5A35;--dlp-acc:#E3B04B;--dlp-acc-ink:#1A1408;--dlp-gold:#E3B04B;\n  --dlp-title:var(--dlp-serif);--dlp-num:var(--dlp-serif);--dlp-ring-edge:#C8B98E;\n  --dlp-glass:conic-gradient(from 210deg at 50% 62%,#8f2d74,#1f63ad,#1f8f5e,#c98a1e,#b0486a,#5b3aa6,#8f2d74);\n  --dlp-arch:polygon(0 100%,0 34%,14% 14%,50% 0,86% 14%,100% 34%,100% 100%);\n  --dlp-card-bg:var(--dlp-bg);--dlp-card-edge:var(--dlp-line2);\n}\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"bing\"]{\n  --dlp-bg:#F7FBFE;--dlp-bg2:#E4F1F9;--dlp-ink:#0F2C44;--dlp-ink2:#49677D;--dlp-ink3:#6A8599;\n  --dlp-line:rgba(26,92,134,.24);--dlp-line2:rgba(26,92,134,.5);--dlp-acc:#0F7EA8;--dlp-acc-ink:#FFFFFF;--dlp-gold:#B8862B;\n  --dlp-title:var(--dlp-sans);--dlp-num:var(--dlp-sans);--dlp-ring-edge:rgba(15,44,68,.45);\n  --dlp-cut:polygon(0 8px,8px 0,calc(100% - 16px) 0,100% 16px,100% calc(100% - 8px),calc(100% - 8px) 100%,0 100%);\n  --dlp-fill:linear-gradient(155deg,#ffffff 0 34%,#eef7fc 34% 61%,#f7fbfe 61% 78%,#e6f2f9 78%);\n  --dlp-aurora:linear-gradient(90deg,#46e6b4,#5abeff,#a06eff,#ff82c8);\n  --dlp-hex:polygon(50% 0,93.3% 25%,93.3% 75%,50% 100%,6.7% 75%,6.7% 25%);\n  --dlp-card-bg:var(--dlp-bg);--dlp-card-edge:var(--dlp-line2);\n}\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"lei\"]{\n  --dlp-bg:#0E0C20;--dlp-bg2:#15122E;--dlp-ink:#EEF4FF;--dlp-ink2:#A8ADCD;--dlp-ink3:#7C81A5;\n  --dlp-line:rgba(170,192,255,.22);--dlp-line2:#3B3C78;--dlp-acc:#F4FF58;--dlp-acc-ink:#0A0912;--dlp-gold:#F4FF58;\n  --dlp-title:var(--dlp-sans);--dlp-num:var(--dlp-mono);--dlp-ring-edge:#AAB8E8;\n  --dlp-cut:polygon(12px 0,100% 0,calc(100% - 12px) 100%,0 100%);\n  --dlp-fill:linear-gradient(100deg,#15122e,#0e0c20 60%);\n  --dlp-hex:polygon(50% 0,93.3% 25%,93.3% 75%,50% 100%,6.7% 75%,6.7% 25%);\n  --dlp-card-bg:var(--dlp-bg);--dlp-card-edge:var(--dlp-line2);\n}\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"sheng\"]{\n  --dlp-bg:#FFFDF4;--dlp-bg2:#F6ECD0;--dlp-ink:#2A2110;--dlp-ink2:#6C5E40;--dlp-ink3:#8C7C58;\n  --dlp-line:rgba(150,112,34,.32);--dlp-line2:#B8923A;--dlp-acc:#9A6F12;--dlp-acc-ink:#FFFDF4;--dlp-gold:#D3A640;\n  --dlp-title:var(--dlp-serif);--dlp-num:var(--dlp-serif);--dlp-ring-edge:rgba(42,33,16,.45);\n  --dlp-cut:polygon(0 0,100% 0,calc(100% - 12px) 100%,0 100%);\n  --dlp-fill:linear-gradient(180deg,#fffdf4,#fbf4df);\n  --dlp-hex:polygon(50% 0,93.3% 25%,93.3% 75%,50% 100%,6.7% 75%,6.7% 25%);\n  --dlp-card-bg:var(--dlp-bg);--dlp-card-edge:var(--dlp-line2);\n}\n\n/* Màu tên nhân vật trong chính văn (theo nền Tửu Quán) vs trong bong bóng/thẻ (theo nền thẻ cổ điển) */\n[data-dlp-theme=\"classic\"] .dlp-name{--nc:var(--d)}\n[data-dlp-theme=\"classic\"][data-dlp-surface=\"light\"] .dlp-name{--nc:var(--l)}\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"shouzha\"] .dlp .dlp-name,\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"bing\"] .dlp .dlp-name,\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"sheng\"] .dlp .dlp-name{--nc:var(--l)}\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"zhongduan\"] .dlp .dlp-name,\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"senlin\"] .dlp .dlp-name,\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"hai\"] .dlp .dlp-name,\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"xing\"] .dlp .dlp-name,\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"liu\"] .dlp .dlp-name,\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"lei\"] .dlp .dlp-name{--nc:var(--d)}\n[data-dlp-theme=\"classic\"] .dlp-say > .dlp-col > .dlp-name{\n  display:inline-block;font:700 1.14em/1.3 var(--dlp-title);letter-spacing:.03em;color:var(--nc);\n}\n[data-dlp-theme=\"classic\"] .dlp-say > .dlp-col > .dlp-name b{font-size:1em;font-weight:700;color:var(--nc)}\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"lei\"] .dlp-say > .dlp-col > .dlp-name,\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"sheng\"] .dlp-say > .dlp-col > .dlp-name{font-style:italic}\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"xing\"] .dlp-say > .dlp-col > .dlp-name{letter-spacing:.16em}\n\n/* Lớp khung chung kiểu v2.1.4 và ẩn trang trí chỉ dành cho bản tạp chí */\n[data-dlp-theme=\"classic\"] .dlp{margin:.85em 0 !important;font-family:var(--dlp-body-font);line-height:1.6}\n[data-dlp-theme=\"classic\"] .dlp-say-bar,\n[data-dlp-theme=\"classic\"] .dlp-say-ul,\n[data-dlp-theme=\"classic\"] .dlp-face-ring,\n[data-dlp-theme=\"classic\"] .dlp-face-ticks,\n[data-dlp-theme=\"classic\"] .dlp-st-div,\n[data-dlp-theme=\"classic\"] .dlp-sk-rule,\n[data-dlp-theme=\"classic\"] .dlp-sk-wreath,\n[data-dlp-theme=\"classic\"] .dlp-sk-corners{display:none !important}\n\n/* Thẻ màn cổ điển */\n[data-dlp-theme=\"classic\"] .dlp-story{\n  grid-template-columns:auto minmax(0,1fr) auto;gap:.2em .9em;\n  padding:.68em .95em;margin:.85em 0 !important;background:var(--dlp-bg);color:var(--dlp-ink);border:0;\n}\n[data-dlp-theme=\"classic\"] .dlp-st-mark{width:auto;height:auto;color:var(--dlp-acc);white-space:nowrap;text-align:center}\n[data-dlp-theme=\"classic\"]:not([data-dlp-classic=\"zhongduan\"]):not([data-dlp-classic=\"lei\"]) .dlp-st-mark[data-word=\"1\"]{width:auto;min-width:2.55em;padding:0 .38em;letter-spacing:-.03em}\n[data-dlp-theme=\"classic\"] .dlp-st-top{gap:0 .85em;font-size:.8em;color:var(--dlp-ink2)}\n[data-dlp-theme=\"classic\"] .dlp-st-date{font-family:var(--dlp-num)}\n[data-dlp-theme=\"classic\"] .dlp-st-title{font:700 1.22em/1.4 var(--dlp-title);letter-spacing:.08em;color:var(--dlp-ink)}\n[data-dlp-theme=\"classic\"] .dlp-st-no{display:flex;flex-direction:column;align-items:flex-end;gap:1px;padding-top:0;text-align:right}\n[data-dlp-theme=\"classic\"] .dlp-st-no-lbl b{font:600 .98em/1.35 var(--dlp-title);color:var(--dlp-ink)}\n[data-dlp-theme=\"classic\"] .dlp-st-no-lbl small{font-size:.74em;color:var(--dlp-ink3);font-family:var(--dlp-num)}\n[data-dlp-theme=\"classic\"] .dlp-st-no-dig{font-size:.78em;color:var(--dlp-ink3)}\n[data-dlp-theme=\"classic\"] .dlp-st-no-dig em{font-size:1.35em;font-weight:700;color:var(--dlp-acc)}\n\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"shouzha\"] .dlp-story{border-top:3px double var(--dlp-line2);border-bottom:3px double var(--dlp-line2)}\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"shouzha\"] .dlp-st-mark{\n  width:2.1em;height:2.1em;background:var(--dlp-acc);color:var(--dlp-acc-ink);font:700 1.12em/1 var(--dlp-serif);\n  box-shadow:inset 0 0 0 2px var(--dlp-acc),inset 0 0 0 3px rgba(244,239,227,.72);\n}\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"zhongduan\"] .dlp-story{background:var(--dlp-line2);clip-path:var(--dlp-cut);padding-left:1.1em}\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"zhongduan\"] .dlp-story::before{\n  content:\"\";position:absolute;inset:1px;z-index:0;clip-path:var(--dlp-cut);\n  background:var(--dlp-bg) linear-gradient(rgba(85,199,220,.05) 1px,transparent 1px) 0 0/100% 4px;\n}\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"zhongduan\"] .dlp-story::after{content:\"\";position:absolute;left:0;top:0;bottom:0;width:3px;z-index:1;background:var(--dlp-acc)}\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"zhongduan\"] .dlp-story > *{position:relative;z-index:1}\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"zhongduan\"] .dlp-st-mark{font:600 .82em/1 var(--dlp-mono);letter-spacing:.08em;padding:.45em .55em;border:1px solid var(--dlp-acc)}\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"zhongduan\"] .dlp-st-title{letter-spacing:.05em}\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"senlin\"] .dlp-story{\n  border:1px solid var(--dlp-line);border-radius:2px;box-shadow:0 0 22px -10px var(--dlp-acc);\n  background:var(--dlp-bg) radial-gradient(circle at 1.9em 50%,rgba(111,227,196,.14),transparent 4.5em);\n}\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"senlin\"] .dlp-st-mark{\n  width:2.2em;height:2.2em;border-radius:50%;border:1px solid var(--dlp-acc);\n  box-shadow:inset 0 0 0 3px var(--dlp-bg),inset 0 0 0 4px rgba(111,227,196,.42),0 0 12px -4px var(--dlp-acc);\n  font:700 1.02em/1 var(--dlp-serif);color:var(--dlp-acc);\n}\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"hai\"] .dlp-story{\n  position:relative;background:radial-gradient(60% 140% at 12% 0,rgba(88,222,211,.16),transparent 70%),linear-gradient(180deg,#0b3c48,#072a35);\n  box-shadow:inset 0 1px 0 rgba(88,222,211,.45);padding-bottom:.95em;\n}\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"hai\"] .dlp-story::after{\n  content:\"\";position:absolute;left:0;right:0;bottom:0;height:5px;background:var(--dlp-gold);opacity:.72;\n  -webkit-mask:var(--dlp-wave) 0 0/16px 5px repeat-x;mask:var(--dlp-wave) 0 0/16px 5px repeat-x;\n}\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"hai\"] .dlp-st-mark{\n  width:2.3em;height:2.3em;border-radius:50%;border:1.5px solid var(--dlp-gold);\n  box-shadow:inset 0 0 0 3px var(--dlp-bg),inset 0 0 0 4px rgba(241,203,108,.45),0 0 14px -4px var(--dlp-acc);\n  color:var(--dlp-gold);font:700 1.05em/1 var(--dlp-serif);\n}\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"xing\"] .dlp-story{\n  position:relative;\n  background:radial-gradient(70% 160% at 0 0,rgba(18,104,128,.32),transparent 60%),radial-gradient(60% 140% at 100% 100%,rgba(150,44,92,.26),transparent 60%),var(--dlp-bg);\n}\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"xing\"] .dlp-story::before,\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"xing\"] .dlp-story::after{content:\"\";position:absolute;width:10px;height:10px;pointer-events:none}\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"xing\"] .dlp-story::before{left:0;top:0;border-left:1px solid var(--dlp-acc);border-top:1px solid var(--dlp-acc)}\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"xing\"] .dlp-story::after{right:0;bottom:0;border-right:1px solid var(--dlp-acc);border-bottom:1px solid var(--dlp-acc)}\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"xing\"] .dlp-st-mark{\n  width:2.3em;height:2.3em;color:var(--dlp-acc);font:700 .95em/1 var(--dlp-sans);\n  filter:drop-shadow(0 0 6px rgba(164,234,255,.55));\n  background:radial-gradient(circle,rgba(164,234,255,.18),transparent 68%);clip-path:var(--dlp-star);\n}\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"xing\"] .dlp-st-title{font-weight:400;letter-spacing:.14em}\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"liu\"] .dlp-story{\n  padding:.75em 1.05em;\n  background:radial-gradient(120% 160% at 100% 0,rgba(35,28,51,.9),transparent 70%),var(--dlp-bg);\n  box-shadow:inset 0 0 0 1px var(--dlp-line2),inset 0 0 0 3px var(--dlp-bg),inset 0 0 0 4px rgba(227,176,75,.38);\n}\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"liu\"] .dlp-st-mark{\n  align-items:end;padding-bottom:.28em;width:2.2em;height:2.65em;clip-path:var(--dlp-arch);\n  background:radial-gradient(circle at 50% 70%,rgba(255,240,200,.35),transparent 60%),var(--dlp-glass);\n  color:#FFF7E0;font:700 1.02em/1 var(--dlp-serif);text-shadow:0 0 3px #17121F,0 0 1px #17121F;\n}\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"liu\"] .dlp-st-title{color:#F3D58A}\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"bing\"] .dlp-story,\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"lei\"] .dlp-story,\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"sheng\"] .dlp-story{position:relative;background:var(--dlp-line2);clip-path:var(--dlp-cut)}\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"bing\"] .dlp-story::before,\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"lei\"] .dlp-story::before,\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"sheng\"] .dlp-story::before{\n  content:\"\";position:absolute;inset:1px;z-index:0;clip-path:var(--dlp-cut);background:var(--dlp-fill);\n}\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"bing\"] .dlp-story > *,\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"lei\"] .dlp-story > *,\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"sheng\"] .dlp-story > *{position:relative;z-index:1}\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"bing\"] .dlp-story::after{\n  content:\"\";position:absolute;left:8px;right:16px;top:1px;height:3px;z-index:1;background:var(--dlp-aurora);filter:blur(.6px);\n}\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"bing\"] .dlp-st-mark{\n  width:2.3em;height:2.55em;clip-path:var(--dlp-hex);\n  background:linear-gradient(135deg,#1d5a86,#0f2c44 55%,#4a3aa0);color:#fff;font:600 .98em/1 var(--dlp-sans);\n}\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"bing\"] .dlp-st-title{font-weight:600;letter-spacing:.1em}\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"lei\"] .dlp-story{padding-left:1.4em;padding-right:1.5em}\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"lei\"] .dlp-story::after{\n  content:\"\";position:absolute;left:4px;top:0;bottom:0;width:10px;z-index:1;\n  background:var(--dlp-acc);clip-path:polygon(60% 0,100% 0,40% 100%,0 100%);\n}\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"lei\"] .dlp-st-mark{\n  padding:.4em .85em .4em .7em;font:italic 700 .86em/1 var(--dlp-num);letter-spacing:.06em;\n  color:var(--dlp-acc-ink);background:var(--dlp-acc);clip-path:polygon(8px 0,100% 0,calc(100% - 8px) 100%,0 100%);\n  box-shadow:0 0 18px -4px var(--dlp-acc);\n}\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"lei\"] .dlp-st-title{\n  font-style:italic;letter-spacing:.06em;text-shadow:2px 0 0 rgba(143,233,255,.45),-1px 0 0 rgba(255,93,138,.4);\n}\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"lei\"] .dlp-st-no-lbl b{font-style:italic}\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"sheng\"] .dlp-story{\n  padding-right:1.6em;background:linear-gradient(120deg,#e6c873,#b8923a 50%,#f1dc9a);\n}\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"sheng\"] .dlp-story::before{\n  background:repeating-conic-gradient(from 0deg at 1.9em 50%,rgba(211,166,64,.09) 0 4deg,transparent 4deg 12deg),var(--dlp-fill);\n}\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"sheng\"] .dlp-st-mark{\n  width:2.3em;height:2.55em;clip-path:var(--dlp-hex);\n  background:linear-gradient(150deg,#f6dc8a,#d3a640 50%,#9a6f12);color:#2A2110;font:700 1.02em/1 var(--dlp-serif);\n}\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"sheng\"] .dlp-st-title{font-style:italic;color:#6B4A08;letter-spacing:.08em}\n\n/* Chuyển cảnh cổ điển */\n[data-dlp-theme=\"classic\"] .dlp-scene{gap:.85em;margin:1.15em 0 !important;color:var(--dlp-on)}\n[data-dlp-theme=\"classic\"] .dlp-sc-rule{height:1px;background:var(--dlp-on-line)}\n[data-dlp-theme=\"classic\"] .dlp-sc-tag{gap:0 .7em}\n[data-dlp-theme=\"classic\"] .dlp-sc-tag b{font:600 .95em/1.5 var(--dlp-title);letter-spacing:.02em;color:var(--dlp-on)}\n[data-dlp-theme=\"classic\"] .dlp-sc-tag small{font-size:.8em;color:var(--dlp-on2);font-family:var(--dlp-num)}\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"shouzha\"] .dlp-sc-rule{\n  height:3px;background:var(--dlp-on);opacity:.55;\n  clip-path:polygon(0 45%,6% 10%,24% 30%,52% 0,81% 34%,100% 18%,97% 80%,70% 100%,38% 72%,9% 100%);\n}\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"shouzha\"] .dlp-sc-tag b::before{content:\"〔\"}\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"shouzha\"] .dlp-sc-tag b::after{content:\"〕\"}\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"zhongduan\"] .dlp-sc-rule:first-child{background:linear-gradient(90deg,transparent,var(--dlp-acc))}\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"zhongduan\"] .dlp-sc-rule:last-child{background:linear-gradient(90deg,var(--dlp-acc),transparent)}\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"zhongduan\"] .dlp-sc-tag b::before{content:\"// \";font-family:var(--dlp-mono);opacity:.6}\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"senlin\"] .dlp-sc-rule:first-child{background:linear-gradient(90deg,transparent,var(--dlp-on-line))}\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"senlin\"] .dlp-sc-rule:last-child{background:linear-gradient(90deg,var(--dlp-on-line),transparent)}\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"senlin\"] .dlp-sc-rule::after{\n  content:\"\";position:absolute;top:-2px;width:5px;height:5px;border-radius:50%;\n  background:var(--dlp-acc);box-shadow:0 0 8px 1px var(--dlp-acc);\n}\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"senlin\"] .dlp-sc-rule:first-child::after{right:0}\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"senlin\"] .dlp-sc-rule:last-child::after{left:0}\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"hai\"] .dlp-sc-rule{\n  height:5px;background:var(--dlp-on-line);-webkit-mask:var(--dlp-wave) 0 0/16px 5px repeat-x;mask:var(--dlp-wave) 0 0/16px 5px repeat-x;\n}\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"xing\"] .dlp-sc-rule:first-child{background:linear-gradient(90deg,transparent,var(--dlp-on-line))}\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"xing\"] .dlp-sc-rule:last-child{background:linear-gradient(90deg,var(--dlp-on-line),transparent)}\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"xing\"] .dlp-sc-rule::after{\n  content:\"\";position:absolute;top:-4px;width:9px;height:9px;background:var(--dlp-acc);\n  clip-path:var(--dlp-star);filter:drop-shadow(0 0 4px var(--dlp-acc));\n}\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"xing\"] .dlp-sc-rule:first-child::after{right:-2px}\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"xing\"] .dlp-sc-rule:last-child::after{left:-2px}\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"xing\"] .dlp-sc-tag b{font-weight:400;letter-spacing:.24em}\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"liu\"] .dlp-sc-rule{height:1px;background:linear-gradient(90deg,transparent,var(--dlp-acc),transparent)}\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"liu\"] .dlp-sc-rule::after{\n  content:\"\";position:absolute;top:-4px;width:9px;height:9px;background:var(--dlp-glass);\n  transform:rotate(45deg);box-shadow:0 0 0 1px var(--dlp-acc);\n}\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"liu\"] .dlp-sc-rule:first-child::after{right:0}\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"liu\"] .dlp-sc-rule:last-child::after{left:0}\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"bing\"] .dlp-sc-rule:first-child{background:linear-gradient(90deg,transparent,var(--dlp-on-line))}\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"bing\"] .dlp-sc-rule:last-child{background:linear-gradient(90deg,var(--dlp-on-line),transparent)}\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"bing\"] .dlp-sc-rule::after{\n  content:\"\";position:absolute;top:-4px;width:8px;height:9px;clip-path:var(--dlp-hex);background:var(--dlp-aurora);\n}\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"bing\"] .dlp-sc-rule:first-child::after{right:0}\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"bing\"] .dlp-sc-rule:last-child::after{left:0}\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"lei\"] .dlp-sc-rule{\n  height:6px;background:repeating-linear-gradient(115deg,var(--dlp-on-line) 0 3px,transparent 3px 8px);\n}\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"lei\"] .dlp-sc-tag b{font-style:italic;letter-spacing:.1em}\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"lei\"] .dlp-sc-tag b::before{content:\"⚡\";font-style:normal;margin-right:.3em;color:var(--dlp-acc)}\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"sheng\"] .dlp-sc-rule{height:1px;background:linear-gradient(90deg,transparent,#d3a640,transparent)}\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"sheng\"] .dlp-sc-rule::after{\n  content:\"\";position:absolute;top:-4px;width:9px;height:9px;background:#d3a640;transform:rotate(45deg);\n}\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"sheng\"] .dlp-sc-rule:first-child::after{right:0}\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"sheng\"] .dlp-sc-rule:last-child::after{left:0}\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"sheng\"] .dlp-sc-tag b{font-style:italic;letter-spacing:.12em}\n\n/* Đối thoại & Ảnh đại diện cổ điển (tròn hoặc lục giác theo chủ đề, bong bóng tô nền & cắt góc) */\n[data-dlp-theme=\"classic\"] .dlp-say{\n  gap:.75em;margin:.9em 0 !important;--dlp-face:var(--dlp-av,64px);--dlp-tone:var(--d);\n}\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"shouzha\"] .dlp-say,\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"bing\"] .dlp-say,\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"sheng\"] .dlp-say{--dlp-tone:var(--l)}\n[data-dlp-theme=\"classic\"] .dlp-say[data-cont]{margin-top:-.45em !important}\n[data-dlp-theme=\"classic\"] .dlp-col{gap:.34em;max-width:min(36em,calc(100% - var(--dlp-face) - .75em))}\n[data-dlp-theme=\"classic\"] .dlp-face{\n  padding:0;border-radius:50%;background:var(--dlp-bg2);\n  border:3px solid var(--dlp-rim,var(--dlp-line2));box-shadow:0 0 0 1px var(--dlp-ring-edge);overflow:hidden;\n}\n[data-dlp-theme=\"classic\"] .dlp-face-in{border-radius:50%}\n[data-dlp-theme=\"classic\"] .dlp-face img{border-radius:inherit}\n[data-dlp-theme=\"classic\"] .dlp-face b{font:700 calc(var(--dlp-face) * .42)/1 var(--dlp-title);color:var(--dlp-tone)}\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"senlin\"] .dlp-face{\n  box-shadow:0 0 0 1px var(--dlp-ring-edge),0 0 14px -3px var(--dlp-rim,transparent);\n}\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"hai\"] .dlp-face{\n  border-color:var(--dlp-rim,var(--dlp-line2));\n  box-shadow:0 0 0 1px var(--dlp-ring-edge),0 0 16px -4px var(--dlp-rim,var(--dlp-acc));\n}\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"xing\"] .dlp-face{\n  border-width:1px;\n  box-shadow:0 0 0 3px var(--dlp-bg),0 0 0 4px var(--dlp-rim,var(--dlp-line2)),0 0 18px -4px var(--dlp-rim,var(--dlp-acc));\n}\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"liu\"] .dlp-face{\n  border-color:var(--dlp-rim,var(--dlp-line2));box-shadow:0 0 0 2px var(--dlp-bg),0 0 0 3px rgba(227,176,75,.55);\n}\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"bing\"] .dlp-face{\n  border-color:var(--dlp-rim,#7fc4e6);box-shadow:0 0 0 1px var(--dlp-ring-edge),0 4px 12px -6px rgba(15,44,68,.5);background:#e4f1f9;\n}\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"lei\"] .dlp-face,\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"sheng\"] .dlp-face{\n  border:0;border-radius:0;padding:3px;background:var(--dlp-rim,var(--dlp-line2));clip-path:var(--dlp-hex);box-shadow:none;overflow:visible;\n}\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"lei\"] .dlp-face-in,\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"sheng\"] .dlp-face-in{\n  border-radius:0;clip-path:var(--dlp-hex);background:var(--dlp-bg2);\n}\n\n/* Bong bóng thoại cổ điển (tôn trọng cả hướng Chính bên trái & Chính bên phải) */\n[data-dlp-theme=\"classic\"] .dlp-bubble{\n  position:relative;padding:.55em .9em;background:var(--dlp-bg);color:var(--dlp-ink);line-height:1.75;text-align:left;\n}\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"shouzha\"] .dlp-bubble{\n  border:1px solid var(--dlp-line2);box-shadow:inset 0 0 0 3px var(--dlp-bg),inset 0 0 0 4px var(--dlp-line);padding:.65em 1em;\n}\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"shouzha\"] .dlp-bubble::before{\n  content:\"\";position:absolute;top:-1px;left:-1px;width:9px;height:9px;background:var(--dlp-tone);\n}\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"shouzha\"][data-dlp-hero=\"right\"] .dlp-say[data-side=\"me\"] .dlp-bubble::before{left:auto;right:-1px}\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"zhongduan\"] .dlp-bubble{\n  z-index:0;background:var(--dlp-line2);clip-path:var(--dlp-cut);padding-left:1.1em;\n}\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"zhongduan\"] .dlp-bubble::before{\n  content:\"\";position:absolute;inset:1px;z-index:-1;clip-path:var(--dlp-cut);\n  background:var(--dlp-bg) linear-gradient(rgba(85,199,220,.045) 1px,transparent 1px) 0 0/100% 4px;\n}\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"zhongduan\"] .dlp-bubble::after{\n  content:\"\";position:absolute;left:0;top:0;bottom:0;width:3px;background:var(--dlp-tone);\n}\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"zhongduan\"][data-dlp-hero=\"right\"] .dlp-say[data-side=\"me\"] .dlp-bubble{padding-left:.9em;padding-right:1.1em}\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"zhongduan\"][data-dlp-hero=\"right\"] .dlp-say[data-side=\"me\"] .dlp-bubble::after{left:auto;right:0}\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"senlin\"] .dlp-bubble{\n  background:var(--dlp-bg2);border:1px solid var(--dlp-line);border-radius:2px;box-shadow:0 8px 20px -14px var(--dlp-tone);\n}\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"senlin\"] .dlp-bubble::before{\n  content:\"\";position:absolute;top:-3px;left:12px;width:5px;height:5px;border-radius:50%;\n  background:var(--dlp-tone);box-shadow:0 0 8px 1px var(--dlp-tone);\n}\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"senlin\"][data-dlp-hero=\"right\"] .dlp-say[data-side=\"me\"] .dlp-bubble::before{left:auto;right:12px}\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"hai\"] .dlp-bubble{\n  overflow:hidden;border-radius:3px 12px 12px 10px;padding-bottom:.78em;\n  background:radial-gradient(90% 130% at 14% 0,rgba(110,235,228,.24),transparent 58%),radial-gradient(70% 110% at 92% 100%,rgba(241,203,108,.12),transparent 55%),linear-gradient(168deg,#0f4d60 0%,#093646 56%,#062634 100%);\n  border:1px solid rgba(98,228,220,.34);\n  box-shadow:inset 3px 0 0 var(--dlp-tone),inset 0 1px 0 rgba(140,242,235,.42),0 4px 14px -6px rgba(4,28,40,.65);\n}\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"hai\"] .dlp-bubble::after{\n  content:\"\";position:absolute;left:0;right:0;bottom:0;height:5px;pointer-events:none;\n  background:linear-gradient(90deg,rgba(88,222,211,.82),rgba(241,203,108,.74) 55%,rgba(88,222,211,.5));\n  opacity:.78;-webkit-mask:var(--dlp-wave) 0 0/18px 5px repeat-x;mask:var(--dlp-wave) 0 0/18px 5px repeat-x;\n}\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"hai\"][data-dlp-hero=\"right\"] .dlp-say[data-side=\"me\"] .dlp-bubble{\n  border-radius:12px 3px 10px 12px;\n  box-shadow:inset -3px 0 0 var(--dlp-tone),inset 0 1px 0 rgba(140,242,235,.42),0 4px 14px -6px rgba(4,28,40,.65);\n}\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"xing\"] .dlp-bubble{\n  background:linear-gradient(180deg,#0e1222,#080a14);border:1px solid var(--dlp-line);\n}\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"xing\"] .dlp-bubble::before,\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"xing\"] .dlp-bubble::after{content:\"\";position:absolute;width:10px;height:10px;pointer-events:none}\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"xing\"] .dlp-bubble::before{left:0;top:0;border-left:1px solid var(--dlp-acc);border-top:1px solid var(--dlp-acc)}\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"xing\"] .dlp-bubble::after{right:0;bottom:0;border-right:1px solid var(--dlp-tone);border-bottom:1px solid var(--dlp-tone)}\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"liu\"] .dlp-bubble{\n  background:var(--dlp-bg2);box-shadow:inset 0 0 0 1px var(--dlp-line2),inset 0 0 0 3px var(--dlp-bg2),inset 0 0 0 4px rgba(227,176,75,.3);padding:.7em 1em;\n}\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"liu\"] .dlp-bubble::before{\n  content:\"\";position:absolute;top:-5px;left:10px;width:12px;height:9px;background:var(--dlp-tone);clip-path:var(--dlp-arch);\n}\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"liu\"][data-dlp-hero=\"right\"] .dlp-say[data-side=\"me\"] .dlp-bubble::before{left:auto;right:10px}\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"bing\"] .dlp-bubble{\n  z-index:0;background:var(--dlp-line2);clip-path:var(--dlp-cut);padding:.6em 1.25em .6em 1.05em;\n}\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"bing\"] .dlp-bubble::before{content:\"\";position:absolute;inset:1px;z-index:-1;clip-path:var(--dlp-cut);background:var(--dlp-fill)}\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"bing\"] .dlp-bubble::after{content:\"\";position:absolute;left:0;top:8px;bottom:0;width:3px;background:var(--dlp-tone)}\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"bing\"][data-dlp-hero=\"right\"] .dlp-say[data-side=\"me\"] .dlp-bubble::after{left:auto;right:0;top:16px}\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"lei\"] .dlp-bubble{\n  z-index:0;background:var(--dlp-line2);clip-path:var(--dlp-cut);padding:.55em 1.5em .55em 1.35em;\n}\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"lei\"] .dlp-bubble::before{content:\"\";position:absolute;inset:1px;z-index:-1;clip-path:var(--dlp-cut);background:var(--dlp-fill)}\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"lei\"] .dlp-bubble::after{\n  content:\"\";position:absolute;left:3px;top:0;bottom:0;width:9px;background:var(--dlp-tone);clip-path:polygon(66% 0,100% 0,34% 100%,0 100%);\n}\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"lei\"][data-dlp-hero=\"right\"] .dlp-say[data-side=\"me\"] .dlp-bubble::after{left:auto;right:3px}\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"sheng\"] .dlp-bubble{\n  z-index:0;background:linear-gradient(120deg,#e6c873,#b8923a 50%,#f1dc9a);clip-path:var(--dlp-cut);padding:.55em 1.6em .55em 1.1em;\n}\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"sheng\"] .dlp-bubble::before{content:\"\";position:absolute;inset:1px;z-index:-1;clip-path:var(--dlp-cut);background:var(--dlp-fill)}\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"sheng\"] .dlp-bubble::after{content:\"\";position:absolute;left:0;top:0;bottom:0;width:3px;background:var(--dlp-tone)}\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"sheng\"][data-dlp-hero=\"right\"] .dlp-say[data-side=\"me\"] .dlp-bubble{\n  clip-path:polygon(12px 0,100% 0,100% 100%,0 100%);padding:.55em 1.1em .55em 1.6em;\n}\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"sheng\"][data-dlp-hero=\"right\"] .dlp-say[data-side=\"me\"] .dlp-bubble::before{clip-path:polygon(12px 0,100% 0,100% 100%,0 100%)}\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"sheng\"][data-dlp-hero=\"right\"] .dlp-say[data-side=\"me\"] .dlp-bubble::after{left:auto;right:0}\n\n/* Thẻ tâm thanh cổ điển */\n[data-dlp-theme=\"classic\"] .dlp-voice{\n  --dlp-face:34px;margin:.5em 0 !important;max-width:36em;\n  background:var(--dlp-bg);color:var(--dlp-ink2);border:1px dashed var(--dlp-line);border-radius:0;\n}\n[data-dlp-theme=\"classic\"] .dlp-voice > summary{padding:.4em .75em;gap:.6em;color:var(--dlp-ink)}\n[data-dlp-theme=\"classic\"] .dlp-voice .dlp-face{border-width:2px;padding:0}\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"lei\"] .dlp-voice .dlp-face,\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"sheng\"] .dlp-voice .dlp-face{padding:2px}\n[data-dlp-theme=\"classic\"] .dlp-vo-b{padding:.1em 1em .75em calc(34px + 1.35em);line-height:1.8;color:var(--dlp-ink2)}\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"zhongduan\"] .dlp-voice{border-style:solid;border-color:var(--dlp-line2);clip-path:var(--dlp-cut)}\n\n/* Thẻ kỹ năng cổ điển */\n[data-dlp-theme=\"classic\"] .dlp-skill{\n  gap:.2em 1em;padding:.75em 1em;margin:.85em 0 !important;background:var(--dlp-bg);color:var(--dlp-ink);border:0;border-radius:0;overflow:hidden;\n}\n[data-dlp-theme=\"classic\"] .dlp-sk-em{width:5.4em;height:5.4em}\n[data-dlp-theme=\"classic\"] .dlp-sk-box{\n  border-radius:50%;border:2.5px solid var(--dlp-rcv);\n  background:radial-gradient(circle,color-mix(in srgb,var(--dlp-rcv) 20%,transparent),var(--dlp-bg) 70%);\n  box-shadow:inset 0 0 0 3px var(--dlp-bg),inset 0 0 0 4px var(--dlp-ring-edge),0 0 18px -6px var(--dlp-rcv);\n}\n[data-dlp-theme=\"classic\"] .dlp-sk-glyph{font:700 2em/1 var(--dlp-title);color:var(--dlp-ink);white-space:nowrap;text-align:center}\n[data-dlp-theme=\"classic\"] .dlp-sk-glyph[data-g=\"med\"]{font-size:1.28em}\n[data-dlp-theme=\"classic\"] .dlp-sk-glyph[data-g=\"long\"]{font-size:1.02em;letter-spacing:-.02em}\n[data-dlp-theme=\"classic\"] .dlp-sk-kind{\n  margin-left:auto;padding:0 .6em;font-weight:600;color:var(--dlp-ink);border:1px solid var(--dlp-line2);border-radius:0;background:transparent;\n}\n[data-dlp-theme=\"classic\"]:not([data-dlp-classic=\"xing\"]) .dlp-sk-kind::before,\n[data-dlp-theme=\"classic\"]:not([data-dlp-classic=\"xing\"]) .dlp-sk-kind::after{content:none}\n[data-dlp-theme=\"classic\"] .dlp-sk-name{font:700 1.32em/1.35 var(--dlp-title);letter-spacing:.07em;color:var(--dlp-ink)}\n[data-dlp-theme=\"classic\"] .dlp-sk-dot{border-radius:50%}\n\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"shouzha\"] .dlp-skill{\n  border:1px solid var(--dlp-line2);box-shadow:inset 0 0 0 3px var(--dlp-bg),inset 0 0 0 4px var(--dlp-line);padding:.9em 1.1em;\n}\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"shouzha\"] .dlp-sk-name{border-bottom:2px solid var(--dlp-rcv);display:inline-block;padding-bottom:.05em}\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"zhongduan\"] .dlp-skill{background:var(--dlp-line2);clip-path:var(--dlp-cut);padding-left:1.25em}\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"zhongduan\"] .dlp-skill::before{\n  content:\"\";position:absolute;inset:1px;z-index:0;clip-path:var(--dlp-cut);\n  background:var(--dlp-bg) linear-gradient(rgba(85,199,220,.05) 1px,transparent 1px) 0 0/100% 4px;\n}\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"zhongduan\"] .dlp-skill::after{content:\"\";position:absolute;left:0;top:0;bottom:0;width:4px;z-index:1;background:var(--dlp-rcv)}\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"zhongduan\"] .dlp-skill > :not(.dlp-sk-sweep){position:relative;z-index:1}\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"zhongduan\"] .dlp-sk-box{border-radius:4px;clip-path:var(--dlp-cut)}\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"zhongduan\"] .dlp-sk-kind{border-color:var(--dlp-acc);color:var(--dlp-acc);font-family:var(--dlp-mono)}\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"senlin\"] .dlp-skill{\n  border:1px solid var(--dlp-line);border-radius:2px;box-shadow:0 0 26px -12px var(--dlp-rcv);\n  background:var(--dlp-bg) radial-gradient(circle at 3.7em 50%,color-mix(in srgb,var(--dlp-rcv) 16%,transparent),transparent 6.5em);\n}\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"senlin\"] .dlp-sk-kind{border-radius:2px;border-color:var(--dlp-line2)}\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"hai\"] .dlp-skill{\n  background:radial-gradient(circle at 3.7em 50%,color-mix(in srgb,var(--dlp-rcv) 20%,transparent),transparent 6.5em),linear-gradient(180deg,#0b3c48,#072a35);\n  border:1px solid var(--dlp-line);box-shadow:inset 0 1px 0 rgba(88,222,211,.4);padding-bottom:1em;\n}\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"hai\"] .dlp-skill::after{\n  content:\"\";position:absolute;left:0;right:0;bottom:0;height:5px;background:var(--dlp-rcv);opacity:.75;\n  -webkit-mask:var(--dlp-wave) 0 0/16px 5px repeat-x;mask:var(--dlp-wave) 0 0/16px 5px repeat-x;\n}\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"hai\"] .dlp-sk-kind{border-color:var(--dlp-gold);color:var(--dlp-gold)}\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"xing\"] .dlp-skill{\n  background:radial-gradient(circle at 3.7em 50%,color-mix(in srgb,var(--dlp-rcv) 22%,transparent),transparent 6.5em),radial-gradient(60% 140% at 100% 100%,rgba(150,44,92,.22),transparent 60%),var(--dlp-bg);\n}\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"xing\"] .dlp-skill::before,\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"xing\"] .dlp-skill::after{content:\"\";position:absolute;width:10px;height:10px;pointer-events:none}\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"xing\"] .dlp-skill::before{left:0;top:0;border-left:1px solid var(--dlp-acc);border-top:1px solid var(--dlp-acc)}\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"xing\"] .dlp-skill::after{right:0;bottom:0;border-right:1px solid var(--dlp-rcv);border-bottom:1px solid var(--dlp-rcv)}\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"xing\"] .dlp-sk-name{font-weight:400;letter-spacing:.14em}\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"xing\"] .dlp-sk-kind{border:0;padding:0;color:var(--dlp-acc)}\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"liu\"] .dlp-skill{\n  background:radial-gradient(circle at 3.7em 50%,color-mix(in srgb,var(--dlp-rcv) 24%,transparent),transparent 6.5em),var(--dlp-bg);\n  box-shadow:inset 0 0 0 1px var(--dlp-line2),inset 0 0 0 3px var(--dlp-bg),inset 0 0 0 4px rgba(227,176,75,.38);padding:.9em 1.1em;\n}\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"liu\"] .dlp-sk-name{color:#F3D58A}\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"liu\"] .dlp-sk-kind{border-color:var(--dlp-line2);color:var(--dlp-acc)}\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"bing\"] .dlp-skill,\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"lei\"] .dlp-skill,\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"sheng\"] .dlp-skill{position:relative;background:var(--dlp-line2);clip-path:var(--dlp-cut)}\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"bing\"] .dlp-skill::before,\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"lei\"] .dlp-skill::before,\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"sheng\"] .dlp-skill::before{content:\"\";position:absolute;inset:1px;z-index:0;clip-path:var(--dlp-cut);background:var(--dlp-fill)}\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"bing\"] .dlp-skill > :not(.dlp-sk-sweep),\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"lei\"] .dlp-skill > :not(.dlp-sk-sweep),\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"sheng\"] .dlp-skill > :not(.dlp-sk-sweep){position:relative;z-index:1}\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"bing\"] .dlp-skill::before{\n  background:radial-gradient(circle at 3.7em 50%,color-mix(in srgb,var(--dlp-rcv) 18%,transparent),transparent 6.5em),var(--dlp-fill);\n}\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"bing\"] .dlp-skill::after{\n  content:\"\";position:absolute;left:8px;right:16px;top:1px;height:3px;z-index:1;background:var(--dlp-aurora);filter:blur(.6px);\n}\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"bing\"] .dlp-sk-box{border-radius:0;clip-path:var(--dlp-hex)}\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"bing\"] .dlp-sk-name{font-weight:600;letter-spacing:.1em}\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"bing\"] .dlp-sk-kind{border-color:var(--dlp-acc);color:var(--dlp-acc)}\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"lei\"] .dlp-skill{padding-left:1.4em;padding-right:1.5em}\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"lei\"] .dlp-skill::before{\n  background:radial-gradient(circle at 3.9em 50%,color-mix(in srgb,var(--dlp-rcv) 22%,transparent),transparent 6.5em),repeating-linear-gradient(115deg,rgba(255,255,255,.028) 0 6px,transparent 6px 12px),var(--dlp-fill);\n}\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"lei\"] .dlp-skill::after{\n  content:\"\";position:absolute;left:4px;top:0;bottom:0;width:10px;z-index:1;\n  background:var(--dlp-rcv);clip-path:polygon(60% 0,100% 0,40% 100%,0 100%);\n}\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"lei\"] .dlp-sk-box{border-radius:0;clip-path:var(--dlp-hex)}\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"lei\"] .dlp-sk-name{font-style:italic;letter-spacing:.06em}\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"lei\"] .dlp-sk-kind{\n  border:0;color:var(--dlp-acc-ink);background:var(--dlp-acc);clip-path:polygon(5px 0,100% 0,calc(100% - 5px) 100%,0 100%);padding:0 .9em;font-style:italic;\n}\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"sheng\"] .dlp-skill{\n  padding-right:1.6em;background:linear-gradient(120deg,#e6c873,#b8923a 50%,#f1dc9a);\n}\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"sheng\"] .dlp-skill::before{\n  background:radial-gradient(circle at 3.7em 50%,color-mix(in srgb,var(--dlp-rcv) 16%,transparent),transparent 6.5em),repeating-conic-gradient(from 0deg at 3.7em 50%,rgba(211,166,64,.08) 0 4deg,transparent 4deg 12deg),var(--dlp-fill);\n}\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"sheng\"] .dlp-sk-box{border-radius:0;clip-path:var(--dlp-hex)}\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"sheng\"] .dlp-sk-name{font-style:italic;color:#6B4A08;letter-spacing:.08em}\n[data-dlp-theme=\"classic\"][data-dlp-classic=\"sheng\"] .dlp-sk-kind{border-color:var(--dlp-line2);color:var(--dlp-acc);font-style:italic}\n\n/* Thẻ khối mặc định & Khí vận trên nền tối ở chế độ Cổ điển */\n[data-dlp-theme=\"classic\"] .dlp-block{border-left:2px solid var(--dlp-on-line);padding:.2em 0 .2em 1em}\n:is([data-dlp-theme=\"classic\"][data-dlp-classic=\"zhongduan\"],[data-dlp-theme=\"classic\"][data-dlp-classic=\"senlin\"],[data-dlp-theme=\"classic\"][data-dlp-classic=\"hai\"],[data-dlp-theme=\"classic\"][data-dlp-classic=\"xing\"],[data-dlp-theme=\"classic\"][data-dlp-classic=\"liu\"],[data-dlp-theme=\"classic\"][data-dlp-classic=\"lei\"]) :is(.dlp-qy-line>b,.dlp-qy-k,.dlp-qy-chip.to,.dlp-qy-warn,.dlp-qy-t small){color:var(--q2)}\n:is([data-dlp-theme=\"classic\"][data-dlp-classic=\"zhongduan\"],[data-dlp-theme=\"classic\"][data-dlp-classic=\"senlin\"],[data-dlp-theme=\"classic\"][data-dlp-classic=\"hai\"],[data-dlp-theme=\"classic\"][data-dlp-classic=\"xing\"],[data-dlp-theme=\"classic\"][data-dlp-classic=\"liu\"],[data-dlp-theme=\"classic\"][data-dlp-classic=\"lei\"]) .dlp-qy-k{border-color:color-mix(in srgb,var(--q2) 50%,transparent)}\n:is([data-dlp-theme=\"classic\"][data-dlp-classic=\"zhongduan\"],[data-dlp-theme=\"classic\"][data-dlp-classic=\"senlin\"],[data-dlp-theme=\"classic\"][data-dlp-classic=\"hai\"],[data-dlp-theme=\"classic\"][data-dlp-classic=\"xing\"],[data-dlp-theme=\"classic\"][data-dlp-classic=\"liu\"],[data-dlp-theme=\"classic\"][data-dlp-classic=\"lei\"]) .dlp-qy-chip.to{border-color:var(--q2)}\n\n@container dlp (max-width:520px){\n  [data-dlp-theme=\"classic\"]:not(html){padding:24px 0 4px !important}\n  [data-dlp-theme=\"classic\"] .dlp-story{grid-template-columns:auto minmax(0,1fr);padding:.6em .8em}\n  [data-dlp-theme=\"classic\"] .dlp-st-no{grid-column:2;align-items:flex-start;text-align:left;display:flex;flex-direction:row;gap:.6em}\n  [data-dlp-theme=\"classic\"] .dlp-say{--dlp-face:clamp(36px,calc(var(--dlp-av,64px) * .85),72px);gap:.6em}\n  [data-dlp-theme=\"classic\"] .dlp-skill{gap:.2em .75em;padding:.65em .8em}\n  [data-dlp-theme=\"classic\"] .dlp-sk-em{width:4.2em;height:4.2em}\n  [data-dlp-theme=\"classic\"] .dlp-sk-glyph{font-size:1.7em}\n  [data-dlp-theme=\"classic\"] .dlp-sk-glyph[data-g=\"med\"]{font-size:1.08em}\n  [data-dlp-theme=\"classic\"] .dlp-sk-glyph[data-g=\"long\"]{font-size:.86em}\n  [data-dlp-theme=\"classic\"][data-dlp-classic=\"lei\"] .dlp-st-mark{width:auto;height:auto;font-size:.82em}\n}"; const PROSE_CODE = "/* Thân chính văn Đấu La: vẽ thẻ màn, chuyển cảnh, đối thoại, thẻ kỹ năng trong một phản hồi AI thành các nút, và tô màu tên nhân vật.\n * Chỉ lo \"văn bản → nút\", không đụng tới Quán Rượu; máy chủ (script tầng) chịu trách nhiệm lấy chữ, lấy biến, đưa nút vào tầng.\n * Cách dùng: DLProse.build(text, env) → mảng nút; DLProse.look(vùng chứa, { theme, motion, surface }) gắn chủ đề cho vùng chứa.\n * env = {\n *   format(text) → html        Định dạng chính văn của Quán Rượu (đoạn văn, tô màu dấu ngoặc kép, v.v.)\n *   stat                       stat_data của tầng này, không có thì truyền null\n *   acts                       { resolve({ arc Tên thiên, no Màn thứ mấy, title Tên màn }) → { known, part, arc, no, title, at, of } | null }, có thể bỏ qua\n *   avatars                    Thư viện ảnh đại diện (window.DLAvatars), có thể bỏ qua\n *   chosen                     Ảnh đại diện lưu trong cài đặt thanh trạng thái { \"Tên đầy đủ\": { src } hoặc { pick } }, có thể bỏ qua\n *   persona                    Địa chỉ ảnh đại diện thiết lập nhân vật Quán Rượu, dùng khi nhân vật chính không có ảnh khác, có thể bỏ qua\n *   playAt(key) → giây | null  Hoạt ảnh của thẻ kỹ năng này đã phát được mấy giây; không nên phát trả về null\n *   floor                      Số tầng, chỉ dùng để đánh key cho thẻ kỹ năng\n * }\n */\n(function () {\n  'use strict';\n  const SVGNS = 'http://www.w3.org/2000/svg';\n  const PREFS_KEY = 'dl-prose:v1';\n  const THEMES = ['ivory', 'minimal', 'prism', 'classic'];\n  const STATUS_STORE_KEY = 'dl-statusbar:v1';\n  const CLASSIC_THEMES = ['shouzha', 'zhongduan', 'senlin', 'hai', 'xing', 'liu', 'bing', 'lei', 'sheng'];\n  const CLASSIC_MAP = { haishen: 'hai', liuli: 'liu', huangjin: 'sheng', yuexuan: 'shouzha', haotian: 'lei', platinum: 'shouzha', xingqiong: 'zhongduan', yuge: 'bing', eclipse: 'zhongduan' };\n  function resolveClassicTheme(explicit) {\n    let raw = typeof explicit === 'string' && explicit ? explicit : '';\n    if (!raw || raw === 'auto') {\n      try {\n        if (typeof localStorage !== 'undefined') {\n          const saved = localStorage.getItem(STATUS_STORE_KEY);\n          if (saved) {\n            const parsed = JSON.parse(saved);\n            if (parsed && typeof parsed.theme === 'string' && parsed.theme && parsed.theme !== 'auto') raw = parsed.theme;\n          }\n        }\n      } catch (_) {}\n    }\n    if ((!raw || raw === 'auto') && typeof document !== 'undefined' && document.documentElement && document.documentElement.dataset) {\n      raw = document.documentElement.dataset.dlTheme || '';\n    }\n    if (CLASSIC_THEMES.includes(raw)) return raw;\n    return CLASSIC_MAP[raw] || 'shouzha';\n  }\n  const FONTS = ['native', 'serif', 'sans', 'kai'];\n  const MOTIONS = ['full', 'reduced', 'off'];\n  const QUOTES = ['single', 'double', 'off'];\n  const HERO_ALIGNS = ['left', 'right'];\n  const SAY_STYLES = ['editorial', 'classic'];\n  const BUB_THEMES = ['shouzha', 'zhongduan', 'senlin', 'hai', 'xing', 'liu', 'bing', 'lei', 'sheng'];\n  const DEFAULT_PREFS = { theme: 'ivory', fontSize: 15, font: 'native', motion: 'full', nativeBg: false, avatarSize: 64, quote: 'single', heroAlign: 'left', sayStyle: 'editorial' };\n\n  function fallbackBubbleTheme(stat) {\n    const tk = stat && (stat['Thời không'] || stat['\\u65f6\\u7a7a']);\n    const part = tk && (tk['Phần hiện tại'] || tk['\\u5f53\\u524d\\u90e8']);\n    return part === 'Đấu 3' || part === '斗3' ? 'zhongduan' : 'shouzha';\n  }\n\n  function setAttrs(el, attrs) {\n    for (const k in attrs || {}) {\n      const v = attrs[k];\n      if (v == null || v === false) continue;\n      if (k === 'class') el.setAttribute('class', v);\n      else if (k === 'text') el.textContent = v;\n      else if (k === 'style') { for (const p in v) if (v[p] != null) el.style.setProperty(p, v[p]); }\n      else if (k.startsWith('on') && typeof v === 'function') el.addEventListener(k.slice(2), v);\n      else el.setAttribute(k, v === true ? '' : v);\n    }\n  }\n  function add(el, kids) {\n    for (const c of kids.flat(Infinity)) {\n      if (c == null || c === false || c === '') continue;\n      el.append(c.nodeType ? c : document.createTextNode(String(c)));\n    }\n    return el;\n  }\n  const h = (tag, attrs, ...kids) => { const el = document.createElement(tag); setAttrs(el, attrs); return add(el, kids); };\n  const sv = (tag, attrs, ...kids) => { const el = document.createElementNS(SVGNS, tag); setAttrs(el, attrs); return add(el, kids); };\n  const f1 = (v) => +v.toFixed(1);\n  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));\n  const entries = (o) => Object.entries(o && typeof o === 'object' ? o : {});\n  const SEP = /[\\s·•・.\\-_]/u;\n\n  /* ═══════════════ 0. Quản lý tùy chọn chính văn độc lập (tách khỏi thanh trạng thái) ═══════════════ */\n  function normPrefs(raw) {\n    const o = raw && typeof raw === 'object' ? raw : {};\n    const fs = Number(o.fontSize);\n    const av = Number(o.avatarSize);\n    const tMap = { shouzha: 'ivory', zhongduan: 'prism', senlin: 'prism', bing: 'minimal', sheng: 'ivory' };\n    const tRaw = THEMES.includes(o.theme) ? o.theme : (tMap[o.theme] || DEFAULT_PREFS.theme);\n    return {\n      theme: tRaw,\n      fontSize: Number.isFinite(fs) ? clamp(Math.round(fs), 13, 20) : DEFAULT_PREFS.fontSize,\n      font: FONTS.includes(o.font) ? o.font : DEFAULT_PREFS.font,\n      motion: MOTIONS.includes(o.motion) ? o.motion : DEFAULT_PREFS.motion,\n      nativeBg: Boolean(o.nativeBg),\n      avatarSize: Number.isFinite(av) ? clamp(Math.round(av), 40, 96) : DEFAULT_PREFS.avatarSize,\n      quote: QUOTES.includes(o.quote) ? o.quote : DEFAULT_PREFS.quote,\n      heroAlign: HERO_ALIGNS.includes(o.heroAlign) ? o.heroAlign : DEFAULT_PREFS.heroAlign,\n      sayStyle: SAY_STYLES.includes(o.sayStyle) ? o.sayStyle : DEFAULT_PREFS.sayStyle,\n    };\n  }\n  function detectNativeSurface() {\n    try {\n      if (typeof document === 'undefined' || typeof window === 'undefined' || !window.getComputedStyle) return 'dark';\n      const hostEl = document.querySelector('#chat .mes_text') || document.getElementById('chat') || document.getElementById('pv-app') || document.body;\n      if (!hostEl) return 'dark';\n      const pv = hostEl.closest && hostEl.closest('[data-chat]');\n      if (pv && (pv.dataset.chat === 'light' || pv.dataset.chat === 'dark')) return pv.dataset.chat;\n      const m = /rgba?\\(\\s*([\\d.]+)[\\s,]+([\\d.]+)[\\s,]+([\\d.]+)/u.exec(window.getComputedStyle(hostEl).color || '');\n      if (!m) return 'dark';\n      return (0.2126 * Number(m[1]) + 0.7152 * Number(m[2]) + 0.0722 * Number(m[3])) / 255 > 0.5 ? 'dark' : 'light';\n    } catch (_) { return 'dark'; }\n  }\n  let memPrefs = null;\n  let storageBroken = false;\n  try {\n    if (typeof window !== 'undefined' && typeof window.addEventListener === 'function') {\n      window.addEventListener('storage', (e) => {\n        if (!e || !e.key || e.key === PREFS_KEY) memPrefs = null;\n      });\n    }\n  } catch (_) {}\n  function getPrefs() {\n    if (memPrefs) return Object.assign({}, memPrefs);\n    if (!storageBroken) {\n      try {\n        if (typeof localStorage !== 'undefined') {\n          const s = localStorage.getItem(PREFS_KEY);\n          if (s) {\n            memPrefs = normPrefs(JSON.parse(s));\n            return Object.assign({}, memPrefs);\n          }\n        }\n      } catch (_) { storageBroken = true; }\n    }\n    memPrefs = Object.assign({}, DEFAULT_PREFS);\n    return Object.assign({}, memPrefs);\n  }\n  function syncToolbarDom(wrap, p) {\n    if (!wrap || !p) return;\n    const pop = wrap.querySelector(':scope > .dlp-ctrl-pop');\n    if (!pop) return;\n    for (const b of pop.querySelectorAll('button[data-dlp-act=\"theme\"]')) {\n      const v = String(b.dataset.k === p.theme);\n      if (b.getAttribute('aria-pressed') !== v) b.setAttribute('aria-pressed', v);\n    }\n    for (const b of pop.querySelectorAll('button[data-dlp-act=\"bg\"]')) {\n      const v = String((b.dataset.bg === 'native') === !!p.nativeBg);\n      if (b.getAttribute('aria-pressed') !== v) b.setAttribute('aria-pressed', v);\n    }\n    for (const b of pop.querySelectorAll('button[data-dlp-act=\"font\"]')) {\n      const v = String(b.dataset.k === p.font);\n      if (b.getAttribute('aria-pressed') !== v) b.setAttribute('aria-pressed', v);\n    }\n    for (const b of pop.querySelectorAll('button[data-dlp-act=\"motion\"]')) {\n      const v = String(b.dataset.k === p.motion);\n      if (b.getAttribute('aria-pressed') !== v) b.setAttribute('aria-pressed', v);\n    }\n    for (const b of pop.querySelectorAll('button[data-dlp-act=\"say-style\"]')) {\n      const v = String(b.dataset.k === p.sayStyle);\n      if (b.getAttribute('aria-pressed') !== v) b.setAttribute('aria-pressed', v);\n    }\n    for (const b of pop.querySelectorAll('button[data-dlp-act=\"quote\"]')) {\n      const v = String(b.dataset.k === p.quote);\n      if (b.getAttribute('aria-pressed') !== v) b.setAttribute('aria-pressed', v);\n    }\n    for (const b of pop.querySelectorAll('button[data-dlp-act=\"hero-align\"]')) {\n      const v = String(b.dataset.k === p.heroAlign);\n      if (b.getAttribute('aria-pressed') !== v) b.setAttribute('aria-pressed', v);\n    }\n    const fsLabel = pop.querySelector('[data-dlp-fs-lbl]');\n    const fsSlider = pop.querySelector('input[data-dlp-act=\"fs-range\"]');\n    const fsTxt = p.fontSize + 'px';\n    if (fsLabel && fsLabel.textContent !== fsTxt) fsLabel.textContent = fsTxt;\n    if (fsSlider && fsSlider.value !== String(p.fontSize)) fsSlider.value = String(p.fontSize);\n    const avLabel = pop.querySelector('[data-dlp-av-lbl]');\n    const avSlider = pop.querySelector('input[data-dlp-act=\"av-range\"]');\n    const avTxt = p.avatarSize + 'px';\n    if (avLabel && avLabel.textContent !== avTxt) avLabel.textContent = avTxt;\n    if (avSlider && avSlider.value !== String(p.avatarSize)) avSlider.value = String(p.avatarSize);\n  }\n  function syncAllControls(prefs) {\n    if (typeof document === 'undefined') return;\n    const isClassic = prefs.theme === 'classic';\n    const classicKey = isClassic ? resolveClassicTheme() : '';\n    if (document.documentElement.dataset.dlpRoot !== prefs.theme) document.documentElement.dataset.dlpRoot = prefs.theme;\n    if (isClassic) {\n      if (document.documentElement.dataset.dlpClassic !== classicKey) document.documentElement.dataset.dlpClassic = classicKey;\n    } else if (document.documentElement.dataset.dlpClassic != null) {\n      delete document.documentElement.dataset.dlpClassic;\n    }\n    if (!isClassic && prefs.nativeBg) {\n      if (document.documentElement.dataset.dlpBg !== 'native') document.documentElement.dataset.dlpBg = 'native';\n    } else if (document.documentElement.dataset.dlpBg != null) {\n      delete document.documentElement.dataset.dlpBg;\n    }\n    const hostSurf = detectNativeSurface();\n    if (document.documentElement.dataset.dlpHost !== hostSurf) document.documentElement.dataset.dlpHost = hostSurf;\n    const surf = (isClassic || prefs.nativeBg) ? hostSurf : (prefs.theme === 'prism' ? 'dark' : 'light');\n    const fsVal = prefs.fontSize + 'px', avVal = prefs.avatarSize + 'px';\n    for (const box of document.querySelectorAll('[data-dlp-theme]')) {\n      if (box === document.documentElement) continue;\n      if (box.dataset.dlpTheme !== prefs.theme) box.dataset.dlpTheme = prefs.theme;\n      if (isClassic) { if (box.dataset.dlpClassic !== classicKey) box.dataset.dlpClassic = classicKey; }\n      else if (box.dataset.dlpClassic != null) delete box.dataset.dlpClassic;\n      if (box.dataset.dlpFont !== prefs.font) box.dataset.dlpFont = prefs.font;\n      if (box.dataset.dlpMotion !== prefs.motion) box.dataset.dlpMotion = prefs.motion;\n      if (box.dataset.dlpQuote !== prefs.quote) box.dataset.dlpQuote = prefs.quote;\n      if (box.dataset.dlpHero !== prefs.heroAlign) box.dataset.dlpHero = prefs.heroAlign;\n      if (box.dataset.dlpSay !== prefs.sayStyle) box.dataset.dlpSay = prefs.sayStyle;\n      if (box.dataset.dlpSurface !== surf) box.dataset.dlpSurface = surf;\n      if (box.dataset.dlpHost !== hostSurf) box.dataset.dlpHost = hostSurf;\n      if (!isClassic && prefs.nativeBg) { if (box.dataset.dlpBg !== 'native') box.dataset.dlpBg = 'native'; }\n      else if (box.dataset.dlpBg != null) delete box.dataset.dlpBg;\n      if (box.style.getPropertyValue('--dlp-fs') !== fsVal) box.style.setProperty('--dlp-fs', fsVal);\n      if (box.style.getPropertyValue('--dlp-av') !== avVal) box.style.setProperty('--dlp-av', avVal);\n      const ctrl = box.querySelector(':scope > .dlp-ctrl');\n      if (ctrl) syncToolbarDom(ctrl, prefs);\n    }\n  }\n  function setPrefs(patch) {\n    const next = normPrefs(Object.assign(getPrefs(), patch || {}));\n    memPrefs = next;\n    try {\n      if (typeof localStorage !== 'undefined') {\n        localStorage.setItem(PREFS_KEY, JSON.stringify(next));\n        storageBroken = false;\n      }\n    } catch (_) { storageBroken = true; }\n    syncAllControls(next);\n    try {\n      if (typeof window !== 'undefined' && typeof window.dispatchEvent === 'function' && typeof CustomEvent === 'function') {\n        window.dispatchEvent(new CustomEvent('dl-prose-prefs-changed', { detail: next }));\n        window.dispatchEvent(new CustomEvent('dlp-prefs-changed', { detail: next }));\n      }\n    } catch (_) { /* ignore */ }\n    return next;\n  }\n\n  /* ═══════════════ 1. Chữ số, niên hạn, lấy màu hồn hoàn ═══════════════ */\n  const VI_DIGIT = { 'không': 0, 'linh': 0, 'lẻ': 0, 'một': 1, 'mốt': 1, 'hai': 2, 'lưỡng': 2, 'ba': 3, 'bốn': 4, 'tư': 4, 'năm': 5, 'lăm': 5, 'sáu': 6, 'bảy': 7, 'tám': 8, 'chín': 9, 'nhất': 1, 'nhị': 2, 'nhì': 2, 'tam': 3, 'tứ': 4, 'ngũ': 5, 'lục': 6, 'thất': 7, 'bát': 8, 'cửu': 9 };\n  const VI_NUM_WORD = 'không|linh|lẻ|một|mốt|hai|lưỡng|ba|bốn|tư|năm|lăm|sáu|bảy|tám|chín|nhất|nhị|nhì|tam|tứ|ngũ|lục|thất|bát|cửu|mười|mươi|thập|trăm|bách|nghìn|ngàn|vạn|triệu|ức';\n  // Một cụm chữ số: \"3\", \"4.3 vạn\", \"ba\", \"mười hai\", \"một vạn ba nghìn\"... (nguồn regex, không có neo)\n  const VI_NUM = '(?:[0-9][0-9.,]*(?:\\\\s*(?:mười vạn|nghìn vạn|vạn|triệu|nghìn|ngàn|trăm|ức))?|(?:' + VI_NUM_WORD + ')(?:\\\\s+(?:' + VI_NUM_WORD + '))*)';\n  const half = (t) => String(t == null ? '' : t).replace(/[０-９]/gu, (d) => String.fromCharCode(d.charCodeAt(0) - 0xfee0));\n  function viWordsToInt(text) {\n    const toks = String(text).toLowerCase().split(/\\s+/u).filter(Boolean);\n    let total = 0, section = 0, num = 0, seen = false;\n    for (const t of toks) {\n      if (t in VI_DIGIT) { num = VI_DIGIT[t]; seen = true; }\n      else if (t === 'mười' || t === 'mươi' || t === 'thập') { section += (num || 1) * 10; num = 0; seen = true; }\n      else if (t === 'trăm' || t === 'bách') { section += (num || 1) * 100; num = 0; seen = true; }\n      else if (t === 'nghìn' || t === 'ngàn') { section += (num || 1) * 1000; num = 0; seen = true; }\n      else if (t === 'vạn') { total += (section + num || 1) * 1e4; section = 0; num = 0; seen = true; }\n      else if (t === 'triệu') { total += (section + num || 1) * 1e6; section = 0; num = 0; seen = true; }\n      else if (t === 'ức') { total = (total + section + num || 1) * 1e8; section = 0; num = 0; seen = true; }\n      else return null;\n    }\n    return seen ? total + section + num : null;\n  }\n  // \"Ba\" \"Mười hai\" \"Hai mươi lăm\" \"Một vạn ba nghìn\" \"4.3 vạn\" \"13000\" → số; không nhận ra trả về null\n  function cnNumber(text) {\n    const s = half(text).replace(/[,，]/gu, '').replace(/\\s+/gu, ' ').trim();\n    if (!s) return null;\n    const m = /^(\\d+(?:\\.\\d+)?)\\s*(mười vạn|nghìn vạn|vạn|triệu|nghìn|ngàn|trăm|ức)?$/iu.exec(s);\n    if (m) return Math.round(parseFloat(m[1]) * ({ 'trăm': 100, 'nghìn': 1e3, 'ngàn': 1e3, 'vạn': 1e4, 'mười vạn': 1e5, 'triệu': 1e6, 'nghìn vạn': 1e7, 'ức': 1e8 }[(m[2] || '').toLowerCase()] || 1));\n    return viWordsToInt(s);\n  }\n  const CN = ['', 'Một', 'Hai', 'Ba', 'Bốn', 'Năm', 'Sáu', 'Bảy', 'Tám', 'Chín', 'Mười'];\n  const cnOrdinal = (n) => (n >= 1 && n <= 10 ? CN[n] : n > 10 && n < 20 ? 'Mười ' + CN[n - 10] : String(n));\n  // Niên hạn AI viết thêm: \"Nghìn năm\" \"Một vạn ba nghìn năm\" \"Khoảng năm vạn năm hồn hoàn\" \"Thần cấp\" → { years, god }\n  function yearsOf(text) {\n    const s = half(text).replace(/\\s+/gu, ' ').trim();\n    if (!s) return null;\n    if (/thần cấp|thần ban/iu.test(s)) return { years: null, god: true };\n    const m = new RegExp('^(?:khoảng|gần|hơn|vượt|sắp|ước chừng|xấp xỉ)?\\\\s*(' + VI_NUM + ')\\\\s*(?:dư|hơn|có thừa)?\\\\s*năm', 'iu').exec(s);\n    const n = m ? cnNumber(m[1]) : null;\n    return n ? { years: n, god: false } : null;\n  }\n  function fmtYears(n) {\n    if (n == null) return '';\n    if (n >= 1e4) return String(+(n / 1e4).toFixed(n % 1e4 ? 1 : 0)) + ' vạn năm';\n    return n.toLocaleString('en-US') + ' năm';\n  }\n\n  const hex2rgb = (x) => { const n = parseInt(x.slice(1), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; };\n  const rgb2hex = (a) => '#' + a.map((v) => Math.round(v).toString(16).padStart(2, '0')).join('');\n  const mix = (a, b, t) => { const A = hex2rgb(a), B = hex2rgb(b); return rgb2hex(A.map((v, i) => v + (B[i] - v) * t)); };\n  function luminance(x) {\n    const [r, g, b] = hex2rgb(x).map((v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); });\n    return 0.2126 * r + 0.7152 * g + 0.0722 * b;\n  }\n  // Dùng chung bộ lấy màu với thanh trạng thái: niên hạn định dải màu, trong dải làm đậm theo log10; Màu đặc biệt > Thần cấp > Hung thú > Triệu năm\n  const RING_BAND = { \"Trắng\": [10, '#F4F1EA', '#D6D0C2', 'Mười năm'], \"Vàng\": [100, '#F2D46B', '#C08A17', 'Trăm năm'], \"Tím\": [1000, '#B08AE0', '#4E2585', 'Nghìn năm'], \"Đen\": [10000, '#45434B', '#0D0C10', 'Vạn năm'], \"Đỏ\": [100000, '#C8323A', '#6E0F16', 'Mười vạn năm'] };\n  const RING_SPECIAL = {\"Trắng\":\"#F4F1EA\",\"Vàng\":\"#F2D46B\",\"Tím\":\"#B08AE0\",\"Đen\":\"#45434B\",\"Đỏ\":\"#C8323A\",\"Ngũ sắc\":\"#FF5A5F\",\"Vàng nhạt\":\"#F3E7BE\",\"Đỏ kim\":\"#C21F2E\",\"Lam kim\":\"#2B74C9\",\"Tím kim\":\"#6A34A8\",\"Lục\":\"#5ACB75\",\"Vàng hồng\":\"#E8A090\",\"Xám\":\"#A3A6AC\",\"Băng lam\":\"#C4EEFF\",\"Lục kim\":\"#5E9E3A\",\"Lam ngân\":\"#3576C8\",\"Kim ngân\":\"#E8C25A\",\"Băng hỏa\":\"#7FD3FF\",\"Lưu ly\":\"#A6EBFF\",\"Cực quang\":\"#3BF0C0\",\"Tinh không\":\"#232870\",\"Thần kim\":\"#FFF3C8\",\"Cam kim\":\"#F0A030\",\"Bạch kim\":\"#FAF6EA\",\"Đen kim\":\"#1A171D\",\"Đen đỏ\":\"#141116\",\"Ám kim\":\"#A9852F\",\"Ám xích kim\":\"#7A2A1C\",\"Bạc\":\"#E6EAEF\",\"Huyết hồng\":\"#A3101F\",\"Thanh\":\"#3CC4B3\",\"Bích\":\"#4FCB9F\",\"Hồng phấn\":\"#F9BCD5\",\"Lam\":\"#4A8BE0\",\"Vàng kim\":\"#F0CF6A\"};\n  const bandOf = (y) => (y >= 1e5 ? 'Đỏ' : y >= 1e4 ? 'Đen' : y >= 1000 ? 'Tím' : y >= 100 ? 'Vàng' : 'Trắng');\n  function ringLook(r) {\n    const y = r && typeof r['Niên hạn'] === 'number' ? r['Niên hạn'] : null;\n    let color, gold = 0, band;\n    if (!r || (y == null && !r['Màu đặc biệt'] && !r['Thần cấp'] && !r['Hung thú'])) return { color: null, gold: 0, band: '', dark: false, years: y };\n    if (r['Màu đặc biệt']) {\n      const sp = String(r['Màu đặc biệt']).trim();\n      const hm = sp.match(/#([0-9a-fA-F]{6}|[0-9a-fA-F]{3})\\b/);\n      const found = Object.entries(RING_SPECIAL).find(([k]) => k.toLowerCase() === sp.toLowerCase());\n      color = found ? found[1] : hm ? '#' + (hm[1].length === 3 ? hm[1][0]+hm[1][0]+hm[1][1]+hm[1][1]+hm[1][2]+hm[1][2] : hm[1]) : '#D9B95A';\n      band = hm ? 'Màu tùy chỉnh' : 'Màu ' + sp;\n      if (/kim/iu.test(sp) && !/^(vàng kim|thần kim|cam kim|bạch kim|ám kim)$/iu.test(sp)) gold = 3;\n    }\n    else if (r['Thần cấp']) { color = '#F3E2A6'; band = 'Thần cấp'; }\n    else if (r['Hung thú']) { color = mix('#F0A030', '#C8781A', y ? clamp(Math.log10(y) - 5, 0, 1) : 0.5); band = 'Hung thú'; }\n    else if (y >= 1e6) { color = '#E8C25A'; band = 'Triệu năm'; }\n    else {\n      const b = RING_BAND[bandOf(y || 10)];\n      color = mix(b[1], b[2], clamp(Math.log10(Math.max(y || 10, b[0])) - Math.log10(b[0]), 0, 1));\n      band = b[3];\n      if (y >= 1e5) gold = r['Vân vàng'] != null ? r['Vân vàng'] : Math.floor(y / 1e5);\n    }\n    return { color, gold, band, dark: luminance(color) < 0.06, years: y };\n  }\n  const topRing = (rings) => rings.reduce((best, r) => {\n    const rank = (x) => (x['Thần cấp'] ? 1e12 : x['Hung thú'] ? 1e10 : typeof x['Niên hạn'] === 'number' ? x['Niên hạn'] : x['Màu đặc biệt'] ? 1e9 : 0);\n    return !best || rank(r) >= rank(best) ? r : best;\n  }, null);\n\n  \nconst LUCK_NOTES = {\"Vị Diện Chung Linh\":{\"b\":\"Được trời đất ưu ái, gặp hiểm cảnh tự có khí số vị diện âm thầm che chở\"},\"Thụy Thú Lâm Thế\":{\"b\":\"Tường thụy tụ thân, tư dưỡng bách thú và dẫn động khí số tiếp dẫn\"},\"Chúng Niệm Quy Tông\":{\"b\":\"Ức triệu hương hỏa niệm lực hồi lưu, củng cố căn cơ Thần vị\"},\"Vạn Kiếp Bất Ma\":{\"b\":\"Gân cốt trăm rèn không sụp, gánh chịu phản phệ cực hạn mà bất hoại\"},\"Cơ Duyên Thiên Thành\":{\"b\":\"Vào hiểm địa ắt gặp kỳ ngộ, nhanh chân hơn người đoạt trước bí tàng\"},\"Nghịch Mệnh Tranh Phong\":{\"b\":\"Chiến ý áp đảo tuyệt cảnh, tử chiến vượt cấp luôn có thể phá hạn\"},\"Hồng Vận Tề Thiên\":{\"b\":\"Đường cùng thường hóa kỳ ngộ, chọn bảo tầm bí luôn chiếm tiên cơ\"},\"Tuyệt Xứ Phùng Sinh\":{\"b\":\"Tử cục ắt chừa sinh môn, mỗi phần truyện vào thời khắc nguy nan đều thoát chết trong gang tấc\"},\"Thiên Mệnh Quy Tâm\":{\"b\":\"Mang sẵn khí tượng thủ lĩnh, dễ thu phục hào kiệt đương thời và được các thế lực ủng hộ\"},\"Võ Hồn Thông Huyền\":{\"b\":\"Võ Hồn ẩn chứa tiềm năng lột xác sâu xa, dễ dẫn động thức tỉnh lần hai và cộng hưởng\"},\"Song Hạch Thiên Thành\":{\"b\":\"Hồn lực tự thành khí toàn, ngưng tụ Song Hồn Hạch giảm mạnh phản phệ\"},\"Hung Thú Chân Thân\":{\"b\":\"Trong thân ẩn bá huyết Hung thú viễn cổ, độ kiếp lẫn Hóa hình đều mang kỳ uy\"},\"Thần Giáng Vô Ngại\":{\"b\":\"Thấu hiểu trật tự hạ giới, hành tẩu phàm trần ít chịu bài xích của vị diện\"},\"Thần Khảo Thùy Thanh\":{\"b\":\"Khí tức phù hợp tàn ý cổ thần, cực dễ dẫn động Thần khảo cao giai\"},\"Dĩ Chiến Dưỡng Đạo\":{\"b\":\"Càng đánh càng hăng, trong huyết chiến kỳ phùng địch thủ phá cảnh thần tốc\"},\"Khí Đạo Thần Tượng\":{\"b\":\"Rèn đúc ám khí và Hồn đạo khí vừa điểm đã thông, thành khí dễ sinh linh tính\"},\"Linh Đài Minh Kính\":{\"b\":\"Thức hải trong trẻo như gương, muôn vàn huyễn mị khó xâm và nhìn thấu hư vọng\"},\"Tiên Thảo Thánh Thể\":{\"b\":\"Trăm cỏ thân hòa, dùng thiên tài địa bảo dược lực đều hóa thành căn cơ\"},\"Vượt Hạn Thừa Hoàn\":{\"b\":\"Kinh mạch cứng cỏi phi thường, giới hạn trên niên hạn hấp thu Hồn hoàn tăng vọt\"},\"Hồn Cốt Duyên Thâm\":{\"b\":\"Săn hồn thám bí dễ gặp kỳ cốt, dung hợp thuận lợi trưởng thành càng nhanh\"},\"Lĩnh Vực Tiên Giác\":{\"b\":\"Thấu tỏ vận luật Lĩnh vực, từ sớm đã chạm được ngưỡng cửa Lĩnh vực\"},\"Huyết Mạch Áp Chế\":{\"b\":\"Thân ẩn uy áp huyết mạch thượng vị, chấn nhiếp Thú Võ Hồn cùng nguồn và Hồn thú\"},\"Đại Khí Vãn Thành\":{\"b\":\"Nửa chặng đầu tích lũy dày dặn, bước vào cao giai liền phá cảnh như thủy triều\"},\"Dĩ Sát Chứng Đạo\":{\"b\":\"Sát khí ngưng tụ bất tán, trăm trận máu lửa tôi luyện sát ý lạnh lẽo\"},\"Đào Hoa Chiếu Mệnh\":{\"b\":\"Phong nghi xuất chúng hồng trần duyên sâu, dễ kết túc duyên cùng tuấn kiệt đương thời\"},\"Vạn Thú Cộng Tôn\":{\"b\":\"Trời sinh uy nghi vương giả rừng hoang, bách thú nghe điều động chẳng phạm lãnh địa\"},\"Kiếp Lôi Đoán Cốt\":{\"b\":\"Dẫn lôi đình Thiên kiếp tẩy luyện gân cốt, hóa kiếp sinh tử thành đại tạo hóa\"},\"Quyền Bính Dư Vận\":{\"b\":\"Dấu ấn quyền bính Thần vị lưu lại miên trường, ban phúc và phong ấn lập ra khó tan\"},\"Thần Trang Tự Dựng\":{\"b\":\"Thần trang, Thần khí tương dung cùng Thần thức, tổn hại tự lành và dần sinh diệu dụng\"},\"Nhiên Huyết Phần Khu\":{\"b\":\"Trong tuyệt cảnh chủ động đốt máu đổi lực, bộc phát chiến lực kinh thế trong chốc lát\"},\"Danh Sư Dẫn Lộ\":{\"b\":\"Duyên quý nhân sâu nặng, nơi ngã rẽ thường gặp cao nhân ẩn thế dốc lòng chỉ điểm\"},\"Tinh Thần Hải Khoát\":{\"b\":\"Thức hải rộng lớn hùng hậu, gánh chịu Hồn linh và lột xác Thần thức cực nhanh\"},\"Cơ Quan Toán Tận\":{\"b\":\"Thành phủ mưu lược thâm trầm, giỏi bày ám cục mượn thế kiềm chế quần hùng\"},\"Thương Hải Thông Thần\":{\"b\":\"Giám bảo sinh tài bách chiến bách thắng, lấy tài lực hùng hậu khuấy động tài nguyên\"},\"Tá Thế Hóa Lực\":{\"b\":\"Chiêu thức tròn chuyển như nước, giỏi triệt kình lực thô bạo và dẫn chiêu địch phản phệ\"},\"Tiềm Ảnh Vô Tung\":{\"b\":\"Thu liễm hơi thở giấu hình trời ban, ẩn nấp thám thính và độn tẩu xứng danh tuyệt kỹ\"},\"Hóa Hình Ẩn Tức\":{\"b\":\"Hóa hình trùng tu thú khí thu liễm sạch sẽ, khó bị Phong Hào Đấu La liếc mắt nhìn thấu\"},\"Thú Vực Thiên Thành\":{\"b\":\"Thân hợp địa lợi núi biển nguyên sinh, tác chiến sân nhà uy thế đại tăng\"},\"Thần Thức Động Vi\":{\"b\":\"Thần thức ngưng tơ dò xét kín đáo, khó chọc giận cường giả đồng giai\"},\"Bách Độc Bất Xâm\":{\"b\":\"Kinh mạch kỳ dị, kịch độc và mê yên phàm tục khó lòng tổn thương phế phủ\"},\"Thiên Sinh Thần Lực\":{\"b\":\"Gân cốt trầm hùng, chưa vận hồn lực đã mang vĩ lực nứt đá lở non\"},\"Hồn Kỹ Tinh Vi\":{\"b\":\"Thu phóng hồn kỹ cực kỳ tinh tế, tiết kiệm sức, tăng hiệu quả và giỏi phân tâm biến hóa\"},\"Đoán Thể Như Cương\":{\"b\":\"Da màng gân cốt tựa huyền thiết, sở trường chịu đòn nặng và huyết chiến trường kỳ\"},\"Khí Trận Kỳ Tài\":{\"b\":\"Tinh thông cơ quan trận văn, tu tập ám khí, hồn đạo khí và đấu khải hiệu quả gấp bội\"},\"Xảo Thiệt Như Hoàng\":{\"b\":\"Ngôn từ sắc bén viên dung, đàm phán, ly gián hay thoát thân đều nhờ tài ăn nói\"},\"Lâm Nguy Bất Loạn\":{\"b\":\"Núi sập trước mặt sắc không đổi, giữa tử cục đầu óc càng thêm thanh minh\"},\"Đan Dược Lương Tướng\":{\"b\":\"Nhìn cỏ biết tính, dùng thuốc hay thực bổ đều khử tạp tăng hiệu\"},\"Tật Phong Lược Ảnh\":{\"b\":\"Thân pháp linh động mau lẹ, đoạt tiên cơ và bôn tập vạn dặm đều xuất chúng\"},\"Thế Gia Để Uẩn\":{\"b\":\"Thừa hưởng di trạch ẩn mạch cổ tộc, thông hiểu bí văn và giữ lại ám tuyến năm xưa\"},\"Linh Mâu Đỗng Sát\":{\"b\":\"Thị lực thanh minh nhạy bén, giỏi quan sát quỹ tích hồn lực và sơ hở ngụy trang\"},\"Nguyên Tố Thân Hòa\":{\"b\":\"Được nguyên tố thiên địa ưu ái sâu sắc, công thủ đồng thuộc tính như cá gặp nước\"},\"Chúng Tinh Phủng Nguyệt\":{\"b\":\"Phong thái rạng ngời, sức hút tự nhiên tốt, nơi công khai rất dễ nổi bật xuất chúng\"},\"Tá Hoa Hiến Phật\":{\"b\":\"Giỏi quan sát cường địch tranh đấu, giữa hỗn chiến luôn khéo tay ngư ông đắc lợi\"},\"Nghịch Cảnh Thối Hồn\":{\"b\":\"Ở trong tuyệt địa áp lực cao càng gặp trắc trở càng dũng mãnh, hiệu suất khổ tu vượt hơn ngày thường\"},\"Linh Dược Tầm Tung\":{\"b\":\"Khứu giác nhạy bén, rừng rậm khe sâu dễ tìm kỳ hoa dị thảo và linh tuyền\"},\"Hương Hỏa Thường Tục\":{\"b\":\"Hạ giới còn lưu miếu cũ di dân, hương hỏa mỏng manh kéo dài không dứt\"},\"Minh Tưởng Tĩnh Tâm\":{\"b\":\"Nhập định cực nhanh, chợ ồn hay hoang dã đều có thể yên ổn tu tập hồn lực\"},\"Đao Đầu Thiểm Huyết\":{\"b\":\"Quen chốn giang hồ hiểm ác, đánh hơi sát ý và ám toán cực kỳ nhạy bén\"},\"Tính Toán Tỉ Mỉ\":{\"b\":\"Nhãn quan quản tài kinh thương độc đáo, mua bán huy động vốn tuyệt không chịu thiệt ngầm\"},\"Thể Kiện Như Ngưu\":{\"b\":\"Tinh lực dồi dào, sức bền dẻo dai, bôn ba đường dài hay đánh lâu khó mệt\"},\"Trưởng Bối Thiên Ái\":{\"b\":\"Hiểu lễ nghĩa hợp nhãn duyên, tại tông môn học viện rất dễ được tiền bối chiếu cố\"},\"Hồn Thú Thân Hòa\":{\"b\":\"Khí tức ôn hòa thuần tịnh, hồn thú không bạo lệ khó lòng chủ động thù địch\"},\"Thủ Xảo Tâm Tế\":{\"b\":\"Mười ngón cực vững, rèn đúc minh khắc và sửa lắp khí vật tinh vi ít sai sót\"},\"Thuận Đằng Sờ Dưa\":{\"b\":\"Trực giác tra án truy hung nhạy bén, luôn lần ra được dấu vết bí ẩn\"},\"Nghĩa Bạc Vân Thiên\":{\"b\":\"Trọng lời hứa giữ chữ tín, kết giao hào khách chiến hữu phần nhiều sẵn sàng vào sinh ra tử\"},\"Binh Pháp Thông Hiểu\":{\"b\":\"Giỏi quan sát chiến cục địa hình, dẫn đội đoàn chiến và bày trận vô cùng thuần thục\"},\"Bách Bộ Xuyên Dương\":{\"b\":\"Tay mắt phối hợp chuẩn kỳ lạ, hồn kỹ tầm xa và ám khí chỉ đâu trúng đó\"},\"Hỏa Hầu Lão Lạt\":{\"b\":\"Lâm trận giữ chắc lá bài tẩy, giỏi nắm kẽ hở, rất ít mạo tiến phạm sai lầm\"},\"Dạ Đồng Di Mạch\":{\"b\":\"Đôi đồng tử mang huyết vận dạ hành mỏng manh, vào đêm ám chiến thị thính thanh minh\"},\"Huyết Khí Sung Doanh\":{\"b\":\"Huyết mạch khí huyết nóng rực hùng hậu, kháng hàn kháng tà và lành thương nhanh chóng\"},\"Phùng Đổ Tất Doanh\":{\"b\":\"Vận hoạnh tài và tay may cực vượng, rút thăm, cá cược hay đặt cược hiểm thường chiếm thế thượng phong\"},\"Danh Môn Phong Phạm\":{\"b\":\"Cử chỉ quý khí thong dong, mới bước vào giới quyền quý đã tự có thể diện\"},\"Thú Ngữ Thông Tâm\":{\"b\":\"Hiểu thấu tiếng gầm và cảm xúc bách thú, giao thiệp dị tộc ít sinh hiểu lầm\"},\"Thần Uy Liễm Trần\":{\"b\":\"Thu liễm trọn vẹn thần nghi cửu thiên, lẫn giữa chốn thị tỉnh chẳng chút lộ liễu\"},\"Trù Nghệ Tuyệt Giai\":{\"b\":\"Tay nghề bếp núc bậc nhất, một bữa cơm ngon liền kéo gần lòng người\"},\"Tửu Lượng Kinh Nhân\":{\"b\":\"Ngàn chén chẳng say, trên bàn rượu dễ moi ra lời thật từ hào khách và thủ vệ nhất\"},\"Thị Tỉnh Bách Hiểu\":{\"b\":\"Lăn lộn trà lâu ngõ nhỏ như cá gặp nước, tin đồn phong thanh luôn lọt tai trước tiên\"},\"Biện Thức Khoáng Thạch\":{\"b\":\"Hiểu rõ vân sắc kim thạch, mua sắt đãi quặng khó lòng nhìn lầm\"},\"Tảo Khởi Tinh Thần\":{\"b\":\"Rạng đông tỉnh giấc tinh thần sảng khoái, tu hành buổi sớm đặc biệt chuyên tâm\"},\"Khắc Tinh Mù Đường\":{\"b\":\"Cảm giác phương hướng chuẩn xác lạ thường, rừng rậm mật đạo đi qua một lần liền không quên\"},\"Diện Thiện Vô Hại\":{\"b\":\"Mày mắt hiền hòa vẻ chất phác, lần đầu gặp mặt rất dễ khiến người khác buông lỏng đề phòng\"},\"Trả Giá Mặc Cả\":{\"b\":\"Khéo miệng giỏi kỳ kèo, đi chợ mua sắm luôn tiết kiệm được tiền và xin thêm phần bù\"},\"Bút Mặc Truyền Thần\":{\"b\":\"Nét chữ thanh tú vẽ đồ họa chỉnh tề, thư từ bái thiếp rất mực thể diện\"},\"Nhĩ Thông Mục Minh\":{\"b\":\"Ngũ giác hơi nhạy, tiếng nói khẽ cách vách cùng âm thanh nhỏ trong rừng dễ lọt vào tai\"},\"Da Thô Thịt Dày\":{\"b\":\"Từ nhỏ chịu đòn giỏi, giao đấu va chạm phần lớn chỉ bầm tím ngoài da\"},\"Tiểu Tài Thường Lâm\":{\"b\":\"Hay gặp món hời vụn vặt, túi tiền luôn chẳng đến nỗi rỗng không\"},\"Thủy Tính Cực Giai\":{\"b\":\"Xuống nước như cá, vượt sông lội biển nín thở lặn ngầm vượt xa người thường\"},\"Huyết Mạch Ôn Thuận\":{\"b\":\"Huyết khí Hồn lực bình hòa thông suốt, rất ít khi sinh bài xích với ngoại lực\"},\"Băng Bó Gọn Gàng\":{\"b\":\"Thông thạo cấp cứu ngoại thương, lúc nguy cấp có thể giữ trước một hơi cho người bị thương\"},\"Mèo Chó Thân Cận\":{\"b\":\"Chim thú sủng vật thông thường gặp liền hoan hỉ, hay dẫn đường báo vài tin khéo\"},\"Thiên Sát Cô Tinh\":{\"b\":\"Khắc thân khắc hữu khắc lương duyên, người thân cận liên tiếp gặp tai họa bất ngờ không dứt\"},\"Hoàn Phệ Chi Khu\":{\"b\":\"Mỗi lần nạp thêm Hồn hoàn mới tất sinh oán niệm phản phệ, tu vi càng cao đau đớn càng dữ dội\"},\"Độc Mạch Phản Phệ\":{\"b\":\"Kịch độc trào ngược phế phủ, mỗi độ trời âm u giờ Tý Ngọ thấu tim gặm xương\"},\"Chúng Bội Thân Ly\":{\"b\":\"Trời sinh dễ chuốc nghi kỵ bị đâm sau lưng, khó được đại thế lực tín nhiệm lâu dài\"},\"Vị Diện Yếm Khí\":{\"b\":\"Hồn lực trời đất bài xích thân này, khổ tu cực chậm lại dễ chọc giận thiên uy\"},\"Thú Huyết Chiêu Thú\":{\"b\":\"Quanh thân ẩn tỏa dị hương Hồn cốt cực phẩm, hóa thành bia sống cho Hồn sư thiên hạ\"},\"Thần Vị Sinh Liệt\":{\"b\":\"Thần vị ẩn giấu vết nứt thương tích cũ, hễ vận dụng quyền bính liền rò rỉ thần lực và phản phệ\"},\"Tâm Ma Phệ Hồn\":{\"b\":\"Thức hải ẩn náu chấp niệm tâm ma, phá cảnh huyết chiến bất cứ lúc nào cũng làm loạn thần trí\"},\"Bệnh Cốt Chi Ly\":{\"b\":\"Khí huyết hư tổn thể phách cực yếu, sợ đòn nặng lại kỵ đánh lâu cưỡng công\"},\"Xui Xẻo Quấn Thân\":{\"b\":\"Trăm việc ngang nhiên sinh biến, việc tốt lắm trắc trở còn hiểm họa tất đâm sầm trúng đích\"},\"Hồn Lực Lậu Đẩu\":{\"b\":\"Kinh mạch giữ khí không bền, thi triển kỹ năng tiêu hao Hồn lực tăng vọt rất dễ cạn kiệt\"},\"Sát Khí Ngoại Lộ\":{\"b\":\"Giữa mày toát ra khí hung sát, đi tới nơi đâu cũng dễ rước đại họa\"},\"Huyết Mạch Bài Xích\":{\"b\":\"Huyết mạch trong thân cô ngạo bài ngoại, khó dung nạp Hồn hoàn khác nguồn cùng phụ trợ\"},\"Tình Kiếp Phệ Tâm\":{\"b\":\"Động tình liền chiêu mời thảm biến, người chí ái tất thành tử địch lập trường hoặc trở mặt thành thù\"},\"Tán Tài Đồng Tử\":{\"b\":\"Tiền bạc không tụ tay, tài sản kỳ trân vào tay tất gặp tai họa bất ngờ hao tán\"},\"Tàn Khu Tảo Yêu\":{\"b\":\"Thọ nguyên tiên thiên đoạn tuyệt, sinh thần hai mươi bốn tuổi khí huyết khô cạn\"},\"Tảo Tuệ Tảo Chiết\":{\"b\":\"Sắc bén quá mức bị trời đố kỵ, ba mươi tuổi chưa bước lên Phong Hào thì Hồn hải sụp đổ\"},\"Túc Địch Sách Mệnh\":{\"b\":\"Số mệnh trêu phải đại địch tuyệt thế, mãn hạn ba năm bị vây săn tất sát\"},\"Huyết Trái Nan Thường\":{\"b\":\"Mang trên mình nợ máu cũ cấp tông môn, mãn hạn hai năm bị tử sĩ tuyệt sát\"},\"Võ Hồn Băng Giải\":{\"b\":\"Bản nguyên Võ Hồn ẩn giấu vết nứt chí tử, xông qua đại quan bất cứ lúc nào cũng phản phệ nổ tung thân thể\"},\"Thiên Kiếp Bội Chí\":{\"b\":\"Đại hạn Hồn thú đến sớm lại thêm Lôi kiếp nhân đôi, độ kiếp thông thường tất hóa tro bụi\"},\"Thần Vẫn Thiên Phạt\":{\"b\":\"Phạm điều kiêng kỵ của Thần giới hoặc bị vị diện cưỡng chế bài xích, trong một năm rưỡi giáng thiên phạt diệt thần\"},\"Tà Niệm Đoạt Xá\":{\"b\":\"Trong Thức hải ẩn nấp tàn hồn hung tàn viễn cổ, mãn hạn một năm cưỡng đoạt nhục thân\"},\"Tuyệt Mệnh Tử Khế\":{\"b\":\"Thân trói buộc huyết khế cổ xưa bị cấm, trốn tránh hay bội ước liền thiêu hồn xóa sổ\"},\"Chúng Nộ Công Địch\":{\"b\":\"Nhân quả rước họa cả đời đều là địch, đại thế giao hội bị chính tà hợp vây tất sát\"},\"Tiên Thiên Đạo Thai\":{\"b\":\"Bách mạch tự thông tương hợp chí lý trời đất, vạn pháp vừa chạm liền dung hội\"},\"Tử Khí Đông Lai\":{\"b\":\"Hồng Mông tử khí quấn quanh mệnh cung, gặp dữ hóa lành lại được đại thế quy tâm\"},\"Thái Sơ Long Tủy\":{\"b\":\"Trong tủy xương ẩn giấu một tia thần vận Tổ Long thái cổ, khí huyết trấn áp vạn linh\"},\"Vạn Cổ Thú Tổ\":{\"b\":\"Gánh vác khí số phục hưng của tộc Hồn thú, muôn thú cùng tôn phụng như thần minh\"},\"Sáng Thế Dư Trạch\":{\"b\":\"Thần hồn thấm nhuần ánh sáng bản nguyên sáng thế, thần lực sinh sôi bất tận\"},\"Chư Giới Đạo Tiêu\":{\"b\":\"Thần thức phản chiếu tọa độ tinh hải, tuần du xuyên vị diện mọi bề thuận lợi\"},\"Nhất Kiếm Phá Vạn Pháp\":{\"b\":\"Phong mang thuần túy vô song, lấy duệ ý tuyệt đối chém nát pháp tắc rườm rà\"},\"Luân Hồi Túc Tuệ\":{\"b\":\"Linh hồn ẩn sâu nội hàm trăm đời rèn giũa, ngộ đạo phá cục siêu phàm nhập thánh\"},\"Nhân Quả Bất Triêm\":{\"b\":\"Mệnh số siêu thoát ngoài lưới trần thế, suy diễn nguyền rủa và liên lụy đều hóa hư không\"},\"Hỗn Độn Thần Ma Khu\":{\"b\":\"Nhục thân dung nạp năng lượng dị chủng cuồng bạo, thôn thổ bách khí đều hóa thành của mình\"},\"Sinh Sinh Tạo Hóa Thể\":{\"b\":\"Trong cơ thể âm thầm cuộn trào nguồn sinh mệnh vô tận, gãy xương trọng thương khoảnh khắc hồi xuân\"},\"Âm Dương Tạo Hóa Mạch\":{\"b\":\"Huyết mạch tự thành tuần hoàn nhị khí âm dương, cực hàn rực cháy tương trợ hoàn mỹ\"},\"Thần Đình Chấp Luật\":{\"b\":\"Lời nói thầm hợp uy nghiêm thiên hiến, phán xét tà ma cùng kẻ phản nghịch thế như chẻ tre\"},\"Chư Thiên Kỳ Duyên Khách\":{\"b\":\"Mệnh cách ngẫu thông khí số vực ngoại, dễ gặp kỳ trân liên giới cùng dị pháp chỉ điểm\"},\"Vô Cấu Lưu Ly Tâm\":{\"b\":\"Đạo tâm trong suốt không vướng mảy bụi, muôn vàn tâm ma tà túy chạm vào tự thiêu\"},\"Đế Hoàng Tường Vân\":{\"b\":\"Khí huyết đan xen tường vân vận mệnh, tìm lành tránh dữ lại phản tổ huyết mạch bất tận\"},\"Tinh Hải Bá Chủ Mệnh\":{\"b\":\"Khí phách nuốt trọn tinh hà vạn dặm, thống suất hạm đội chinh phạt mở cõi mọi bề đắc thắng\"},\"Thái Hư Cổ Thần Thể\":{\"b\":\"Thể phách tương hợp bản nguyên hư không vũ trụ, hoành độ tuyệt vực nhục thân bất hủ\"},\"Kiếm Tâm Thông Minh\":{\"b\":\"Tâm ý trong vắt như thanh phong bách luyện, cảm ngộ công phạt binh khí một ngày ngàn dặm\"},\"Cửu Chuyển Huyền Công Thể\":{\"b\":\"Mỗi lần phá cảnh tựa như rèn lại gân cốt, thể phách khí huyết từng tầng bạo tăng\"},\"Đan Đạo Tông Sư\":{\"b\":\"Thông thạo huyền cơ dược lý hỏa hầu, luyện đan chế dược phẩm chất đứng đầu đương thế\"},\"Trận Tỏa Càn Khôn\":{\"b\":\"Trong lòng nắm rõ then chốt kỳ môn trận đạo, phá cấm vây địch đều ở giữa lúc đàm tiếu\"},\"Cổ Thú Phản Tổ\":{\"b\":\"Trong thân ẩn chứa di mạch thần thú viễn cổ mỏng manh, tu vi càng sâu chân huyết càng thức tỉnh\"},\"Sơn Hải Cộng Chủ\":{\"b\":\"Kiêm đủ khí độ bá chủ núi rừng và biển lớn, bách tộc thủy lục đều nguyện quy tâm\"},\"Bạn Sinh Linh Bảo\":{\"b\":\"Lúc giáng sinh hay thành đạo đi kèm phôi thai kỳ vật, theo chủ cùng tu cùng lớn\"},\"Thần Hỏa Chú Hồn\":{\"b\":\"Thần hồn trải qua thần hỏa thuần khiết ngàn lần tôi luyện, ngưng tụ kiên cố vượt xa đồng giai\"},\"Thần Giới Tinh Xu\":{\"b\":\"Mệnh số ẩn ẩn hô ứng với trung khu Thần giới, giỏi nhất điều phối đại cục và điều động nguyên lực\"},\"Khóa Giới Thần Du\":{\"b\":\"Giỏi mượn khe hở hư không phóng chiếu thần niệm, nhìn thấu phong vân vạn giới\"},\"Lôi Hỏa Kim Thân\":{\"b\":\"Gân cốt thân hòa lôi hỏa cuồng bạo, oanh kích càng khốc liệt càng có thể tôi luyện chân thân\"},\"Thiên Cơ Nhất Tuyến\":{\"b\":\"Trong sương mù nguy cục luôn hiện linh quang, chỉ thẳng một con đường sống phá cục duy nhất\"},\"Đấu Khải Thiên Thành\":{\"b\":\"Khí cơ huyết mạch và hợp kim hữu linh giao hòa tự nhiên, ôn dưỡng Đấu Khải nhanh như thần tốc\"},\"Hồn Linh Cộng Chủ\":{\"b\":\"Thức hải ôn hậu cực có sức cảm hóa, Hồn thú cao giai cam nguyện hóa linh sinh tử tương tùy\"},\"Thôn Thiên Phệ Nguyên\":{\"b\":\"Huyết mạch ẩn chứa tính chất kình thôn của quy khư, có thể hóa năng lượng tán dật của địch để bổ trợ mình\"},\"Hạo Nhiên Chính Khí\":{\"b\":\"Trong ngực nuôi dưỡng hạo nhiên chính khí chí cương của trời đất, chư tà lánh xa vạn quỷ chớ xâm\"},\"Thái Âm Băng Phách\":{\"b\":\"Huyết mạch tuôn chảy bản nguyên thanh lãnh của thái âm, băng hàn khống trường đạt ngưỡng cực hạn\"},\"Đại Nhật Kim Ô Mạch\":{\"b\":\"Trong cơ thể cuộn trào chân hỏa đại nhật chói lọi, đốt tà phá chướng bá liệt vô song\"},\"Quốc Sĩ Vô Song\":{\"b\":\"Tài lược khí độ khuất phục miếu đường, cực dễ được một nước hay liên bang dốc sức nâng đỡ\"},\"Hư Không Hành Giả\":{\"b\":\"Thể phách thân hòa gợn sóng không gian, thuấn di né tránh và phá không tiềm hành thiên thành\"},\"Huyết Hải Bất Khô\":{\"b\":\"Tạng phủ tạo huyết sinh cơ bàng bạc như biển, đánh lâu càng đánh càng thịnh\"},\"Tinh Hạm Thống Soái\":{\"b\":\"Bộ não tinh chiến lập thể thiên sinh, điều khiển chiến hạm thống lĩnh quần đội nhìn thấu góc chết toàn cục\"},\"Âm Luật Nhập Thánh\":{\"b\":\"Cầm tiêu ca vịnh đều chở thần vận, vừa có thể vỗ về đạo tâm lại có thể làm loạn thần hồn địch\"},\"Vạn Pháp Quy Tông Nhãn\":{\"b\":\"Song đồng nhìn thẳng bản chất lưu chuyển năng lượng, phá chiêu giải kỹ nhanh hơn một bước\"},\"Khí Thôn Vạn Lý\":{\"b\":\"Bá khí đế vương hồn nhiên thiên thành, đối quyết chính diện trước tiên đoạt ba phần đảm phách của địch\"},\"Phúc Địa Động Thiên Chủ\":{\"b\":\"Mệnh số dễ nắm giữ một phương bí cảnh bảo địa, ngồi hưởng tư lương tu hành tuôn chảy bất tận\"},\"Pháp Ngôn Thiên Hiến\":{\"b\":\"Thần niệm thốt lời thầm dẫn luật lệnh thiên địa, một lời vừa ra pháp tắc theo sau\"},\"Bất Khuất Chiến Hồn\":{\"b\":\"Thương thế càng nặng đấu chí càng rực cháy, tuyệt đối không quỳ rạp trước bất kỳ uy áp cường quyền nào\"},\"Thiên Đoán Lôi Cảm\":{\"b\":\"Nhát búa rơi xuống hợp sâu mạch đập kim loại, giao tiếp pháp tắc nguyên tố làm ít công to\"},\"Thâm Hải Bá Huyết\":{\"b\":\"Tuôn chảy huyết thống bá chủ đỉnh cấp viễn dương, biển rộng vực sâu đều là sân nhà\"},\"Tịnh Uyên Thánh Mang\":{\"b\":\"Khí huyết Hồn lực tự mang vi mang tẩy uế, chuyên khắc ma vật thôn phệ dị giới\"},\"Ngự Kiếm Thừa Phong\":{\"b\":\"Thấm nhuần diệu pháp ngự khí tu chân Thục Sơn, phi kiếm ngàn dặm lấy yếu hại quân địch\"},\"Song Giáp Kỳ Tài\":{\"b\":\"Tinh thông liên động giữa Đấu Khải và cơ giáp hạng nặng, thao túng lưu phái song giáp xuất thần nhập hóa\"},\"Ám Khí Bách Giải\":{\"b\":\"Thủ pháp ám khí và tháo lắp cơ quan lô hỏa thuần thanh, quỷ đạo tập kích phòng chẳng kịp phòng\"},\"Cổ Thụ Thân Quyến\":{\"b\":\"Khí tức được thần mộc cổ thụ hết mực yêu mến, tắm mình trong ân huệ hậu hĩnh của bản nguyên sinh mệnh\"},\"Long Uy Lẫm Nhiên\":{\"b\":\"Huyết mạch toát ra uy nghiêm chân long thuần chính, chiếm trọn tiên cơ nơi bí cảnh và đại tỷ long tộc\"},\"Thần Quan Tuần Thiên\":{\"b\":\"Tuân giữ thiên điều tuần thú tinh vực, truy bắt phản thần và chấn chỉnh vị diện lão luyện quả quyết\"},\"Thần Trù Bách Vị\":{\"b\":\"Lấy trù nhập đạo hòa thất tình vào lửa dao, một tiệc trân tu đủ làm rung động Phong Hào chư thần\"},\"Tử Cực Thần Đồng\":{\"b\":\"Hai mắt sớm thu tử khí ngưng luyện thần quang, nhìn thấu mê vọng kiêm tu đồng thuật tuyệt sát\"},\"Huyền Ngọc Bách Độc Thủ\":{\"b\":\"Song chưởng ôn nhuận như huyền ngọc kiên cố bất hoại, ngăn cách kịch độc hàn nhiệt xâm nhập\"},\"Đổ Thạch Thiên Nhãn\":{\"b\":\"Thần thức chạm đá liền cảm nhận bảo quang ẩn chứa bên trong, cắt nguyên thạch mở hộp mù mười phần chắc chín\"},\"Thái Thản Cự Lực Mạch\":{\"b\":\"Thừa hưởng huyết vận Thái Thản Thần Viên đại địa, chưởng khống trọng lực lại một quyền nát núi non\"},\"Phượng Hoàng Niết Bàn Huyết\":{\"b\":\"Trong huyết mạch ẩn tàng linh tính dục hỏa trùng sinh, tuyệt cảnh trọng thương trái lại dẫn chân hỏa lột xác\"},\"U Minh Quỷ Ảnh Bộ\":{\"b\":\"Xương cổ chân nhẹ lạ thường, thân hình phiêu hốt tựa quỷ mị, áp sát du đấu khó tìm chân thân\"},\"Tinh Tướng Chiêm Bốc Sư\":{\"b\":\"Ngẩng xem tinh tượng cúi xét khí cơ, giỏi dẫn sức mạnh ánh sao phụ trợ khống chế trận cục\"},\"Hồn Đạo Pháo Thần\":{\"b\":\"Tinh thông trận liệt hỏa pháo Hồn đạo hạng nặng, trút hỏa lực chuẩn xác mà cuồng bạo\"},\"Hoàng Tộc Quý Trụ\":{\"b\":\"Trời sinh khí phái long hổ đế vương tướng soái, thống ngự thuộc hạ và liên hôn kết minh cực thuận\"},\"Bách Chiến Túc Tướng\":{\"b\":\"Núi thây biển máu rèn ra mệnh thống soái thiết huyết, trị quân giữ thành vững như Thái Sơn\"},\"Thú Thần Tứ Ấn\":{\"b\":\"Mang ấn ký thiện ý của Hung Thú đỉnh cấp trên người, ra vào thú vực được đại lão che chở\"},\"Phù Lục Kỳ Môn\":{\"b\":\"Thông hiểu thuật phong tồn năng lượng vào ngọc phù linh chỉ, lâm địch át chủ bài tầng tầng lớp lớp\"},\"Băng Cơ Ngọc Cốt\":{\"b\":\"Cơ cốt óng ánh không tì vết chẳng lưu sẹo, giữ nhan kháng độc lại kinh mạch thông suốt\"},\"Cuồng Chiến Huyết Nộ\":{\"b\":\"Chiến huyết vừa sôi cảm giác đau liền tan, tốc đánh cùng lực xé rách theo huyết khí từng bước tăng vọt\"},\"Linh Thực Thôi Sinh\":{\"b\":\"Đầu ngón tay tràn ra sinh cơ ôn hòa, bồi dưỡng linh thảo tiên thực niên hạn tăng trưởng cực nhanh\"},\"Hải Hồn Thân Quyến\":{\"b\":\"Nhận sâu sắc sự quyến cố của khí số đại dương, viễn dương vượt biển sóng yên biển lặng kỳ ngộ liên tiếp\"},\"Thần Niệm Phân Thân\":{\"b\":\"Thức hải tinh thông thuật nhất niệm nhị phân, hành sự song tuyến thám hiểm vững vàng vô song\"},\"Cổ Mộ Tầm U\":{\"b\":\"Chuyên thông môn đạo di tích bí quật thượng cổ, né tránh cấm chế tuyệt sát mãn tải trở về\"},\"Trùng Đồng Phá Chướng\":{\"b\":\"Trời sinh dị tượng song đồng chồng ảnh, tự mang uy nhiếp tinh thần cùng thị giới làm chậm\"},\"Long Kỵ Hợp Khế\":{\"b\":\"Tâm linh tương thông với cự long hay tọa kỵ đỉnh cấp, hợp thể xung phong uy chấn tinh hải\"},\"Tinh Thần Đoán Cốt\":{\"b\":\"Xương cốt ngầm hợp tiết luật chu thiên tinh đẩu, tiếp dẫn tinh quang tôi thể kiên nhẫn phi phàm\"},\"Thất Tình Nhập Đạo\":{\"b\":\"Hỉ nộ ai cụ đều hóa mũi nhọn tinh thần, giỏi dẫn dắt cảm xúc đối thủ mất khống chế phá phòng\"},\"Hóa Hủ Vi Kỳ\":{\"b\":\"Giỏi ngộ ra diệu dụng từ tàn thiên phế khí, đồ cũ ít người chuộng vào tay liền tỏa sáng rực rỡ\"},\"Hung Uy Chấn Sát\":{\"b\":\"Trong mắt ẩn lệ sát Hung Thú thái cổ, một tiếng gầm giận chấn vỡ mật kẻ săn hồn\"},\"Tín Ngưỡng Kim Thân\":{\"b\":\"Thể phách có thể tụ nguyện lực kính ngưỡng của vạn dân, hóa thành hộ thuẫn kim huy chống đỡ trọng thương\"},\"Ẩn Tông Thiếu Chủ\":{\"b\":\"Thân mang y bát khí số bí tông ẩn thế, tuyệt học hộ đạo át chủ bài thâm hậu\"},\"Lôi Đình Cực Tốc\":{\"b\":\"Phản ứng thần kinh nhanh như sấm chạy chớp giật, ra tay tập kích trước chẳng ai sánh kịp\"},\"Nguyên Tố Bác Ly\":{\"b\":\"Trời sinh chưởng khống luật động bài xích nguyên tố, giỏi làm tan rã ngưng tụ thuộc tính của địch\"},\"Cơ Giáp Thông Linh\":{\"b\":\"Điều khiển cơ giáp Hồn đạo như sai khiến cánh tay ngón tay, vi thao quá tải thuận buồm xuôi gió\"},\"Tích Cốc Thanh Tu\":{\"b\":\"Ăn gió uống sương liền có thể duy trì sinh cơ, tuyệt cảnh bế quan chẳng lo đứt lương\"},\"Quan Khí Biện Nhân\":{\"b\":\"Giỏi quan sát khí huyết thiện ác hư thực của sinh linh, ngụy trang tà tu liếc mắt nhìn thấu\"},\"Liễm Hồn Giả Tử\":{\"b\":\"Thời khắc nguy cấp có thể khóa chặt tâm mạch sinh cơ, qua mặt cường địch mượn xác thoát thân\"},\"Hàn Thử Bất Xâm\":{\"b\":\"Thân nhiệt hằng định khí huyết tự điều hòa, giá rét cực bắc núi lửa đều như dạo đồng xuân\"},\"Nghĩ Thái Thân Hòa\":{\"b\":\"Cực giỏi mượn khu tu luyện nghĩ thái để tham ngộ, hiệu suất học tập tại học viện ngạo thị đồng lứa\"},\"Tinh Tế Lĩnh Hàng\":{\"b\":\"Thông thạo bước nhảy không gian cùng hải đạo loạn lưu, viễn dương tinh hải vững vàng né tránh thiên thạch xoáy ngầm\"},\"Thú Triều Thống Ngự\":{\"b\":\"Tiếng gầm hiệu lệnh mang sức uy nhiếp điều độ cực mạnh, thúc đẩy quần thú tiến thoái có chừng mực\"},\"Thoái Lân Hoán Vũ\":{\"b\":\"Cách vài năm có thể trút giáp cũ mọc vảy mới, trừ sạch bệnh cũ ám thương lại tăng thêm phòng ngự\"},\"Thần Vực Viên Đinh\":{\"b\":\"Chăm nom tiên thực linh tuyền trong Thần vực ngăn nắp đâu vào đấy, động phủ nhà mình nguyên lực nồng đậm\"},\"Thần Niệm Chức Võng\":{\"b\":\"Thần thức đan dệt tỉ mỉ như thiên la, phòng bị lẻn vào cùng truyền âm cách không cực kỳ xuất sắc\"},\"Lôi Âm Sất Sá\":{\"b\":\"Trung khí hồn hậu tiếng vang tựa sấm rền, thét lớn mở thanh có thể chấn vỡ huyễn thuật và mật địch\"},\"Kiếm Hoàn Ám Tàng\":{\"b\":\"Trong đan điền ôn dưỡng một viên kiếm hoàn kỳ kim cô đặc, thời khắc mấu chốt bạo khởi xuyên tâm\"},\"Ám Phách Hành Gia\":{\"b\":\"Quen thuộc quy củ các đại đấu giá trường chợ đen, đấu giá ẩn danh cùng tiêu thụ chiến lợi phẩm không kẽ hở\"},\"Long Huyết Phí Mạch\":{\"b\":\"Trong cơ thể chảy trôi một sợi tinh huyết Á Long xao động, bộc phát xung phong thế như chẻ tre\"},\"Thanh Phong Vũ Cốt\":{\"b\":\"Xương cốt rỗng ruột nhẹ dẻo tựa thần cầm, ngự phong lượn gió cùng chuyển hướng trên cao cực linh hoạt\"},\"Bách Thảo Y Tâm\":{\"b\":\"Nhân tâm tinh thâm thông hiểu kinh lạc y lý, điều dưỡng ám thương Võ Hồn diệu thủ hồi xuân\"},\"Thiết Bích Thủ Ngự\":{\"b\":\"Thế thủ trầm ổn kín kẽ không một kẽ hở, khi che chở đồng bạn tiềm năng phòng ngự tăng gấp bội\"},\"Phúc Trạch Đồng Bào\":{\"b\":\"Tự mang khí trường tường hòa vượng đội, lập đội cùng người rèn luyện thương vong ít thu hoạch nhiều\"},\"Tông Môn Trụ Thạch\":{\"b\":\"Cột trụ vững vàng trời sinh của tông môn, xử lý tông vụ cùng truyền công dạy đồ đệ trật tự ngăn nắp\"},\"Phá Cấm Linh Chỉ\":{\"b\":\"Xúc giác đầu ngón tay nhạy bén tuyệt luân, mở khóa phá trận tháo gỡ cơ quan chỉ trong một cái búng tay\"},\"Huyết Khế Cộng Sinh\":{\"b\":\"Cực giỏi ký kết huyết khế cộng sinh bình đẳng, cộng sự người thú đồng cam cộng khổ hỗ trợ lẫn nhau tu vi\"},\"Âm Ảnh Thân Hòa\":{\"b\":\"Huyết mạch thân cận góc tối u ám, dưỡng thương ẩn nấp trong bóng tối đều được gia thành\"},\"Lôi Đình Thối Mạch\":{\"b\":\"Thành trong kinh mạch phủ hồ quang điện yếu ớt, Hồn lực cuồn cuộn mau lẹ lại kháng tê liệt\"},\"Cổ Quyển Thông Dịch\":{\"b\":\"Bác cổ thông kim giỏi biện mật văn bia tàn, bí tân ít người biết đọc qua liền hiểu\"},\"Quân Đoàn Vinh Diệu\":{\"b\":\"Khí số quân lữ hanh thông, đầu quân biên quân hạm đội cực dễ lập công thụ huân\"},\"Thực Thiết Kỳ Vị\":{\"b\":\"Túi dạ dày có thể nấu chảy khoáng thạch kim loại hiếm, hóa tinh hoa kim thạch thành mũi nhọn vuốt vảy\"},\"Hải Uyên Tiềm Hành\":{\"b\":\"Thích nghi áp suất nước u tối biển sâu, dưới nước thu liễm hơi thở săn giết không tiếng không vết\"},\"Thanh Tâm Quả Dục\":{\"b\":\"Không màng tài sắc hư danh, mị hoặc lợi dụ cùng bẫy tham niệm đều vô hiệu\"},\"Tuyệt Lộ Kỳ Binh\":{\"b\":\"Tư duy thoát khỏi lối mòn thường quy, nghịch cảnh luôn tung kỳ chiêu quỷ khốc thần sầu\"},\"Đấu Thiên Liệp Thủ\":{\"b\":\"Khứu giác nhiệm vụ ngoại cần chuẩn xác, tiêu diệt mục tiêu nguy hiểm luôn thu chiến lợi phẩm hậu hĩnh\"},\"Phong Linh Thân Quyến\":{\"b\":\"Quanh thân thường có gió nhẹ linh động, nghe gió biện vị mà tiễn thuật cùng thân pháp đều tăng\"},\"Cổ Khí Cộng Minh\":{\"b\":\"Dễ được cổ khí phủ bụi nhận chủ, kích phát dư uy khí hồn tiền nhân lưu lại\"},\"Hồng Nhan Tri Kỷ\":{\"b\":\"Đối đãi chân thành ôn hòa, dễ được tài nữ giai nhân hoặc tuấn kiệt khuynh tâm tương trợ\"},\"Bách Mạch Câu Thông\":{\"b\":\"Kỳ kinh bát mạch trời sinh rộng mở thông suốt, tu luyện nội công như Huyền Thiên Công cực nhanh\"},\"Tuần Liệp Thần Vệ\":{\"b\":\"Trải qua thao diễn chiến trận Thần giới lâu năm, kết trận công phòng và truy tung bắt giữ lão luyện vững vàng\"},\"Đại Địa Mạch Động\":{\"b\":\"Hai chân đạp đất liền nối đại thế dày nặng của sơn nhạc, hạ bàn vững chắc lại mượn đất hồi khí\"},\"Ảo Vụ Mê Tung\":{\"b\":\"Giỏi mượn mây mù hơi nước bày ra mê chướng, khốn địch lẫn ẩn lui đều có kỳ hiệu\"},\"Thiên Đoán Hảo Thủ\":{\"b\":\"Cảm giác búa vững vàng chắc chắn, bách đoán thiên đoán tinh luyện kim loại hiếm ít khi thất thủ\"},\"Quân Trận Tiên Phong\":{\"b\":\"Xung phong sa trường dũng mãnh quả cảm, dẫn tiểu đội phá trận rất dễ phấn chấn sĩ khí\"},\"Tinh Võng Cao Thủ\":{\"b\":\"Ý thức đối chiến mạng chiến đấu ảo hạng nhất, mài giũa kinh nghiệm thực chiến không thương tích cực nhanh\"},\"Đông Miên Dưỡng Nguyên\":{\"b\":\"Giỏi mượn giấc ngủ sâu thu liễm tiêu hao, chữa lành trọng thương và tích lũy niên hạn vững vàng\"},\"Bộ Liệp Hảo Thủ\":{\"b\":\"Thông thạo đạo truy tung phục kích chốn hoang dã, ẩn nấp cuối gió một kích tất trúng\"},\"Thần Từ Thủ Miếu\":{\"b\":\"Có duyên cũ với miếu thờ Thần chỉ cổ xưa, thành kính lưu lại dễ được Thần quyến vi yếu\"},\"Cân Cốt Nhu Nhẫn\":{\"b\":\"Khớp xương dây chằng mềm tựa không xương, hóa giải lực và thoát trói cực kỳ linh xảo\"},\"Dược Dục Cố Bản\":{\"b\":\"Biết phối chế thang thuốc cường thân, ngày tháng tích lũy bồi đắp thể phách sơ trung giai\"},\"Hàng Hải Lộng Triều\":{\"b\":\"Thuộc hải đồ thông hải lưu hướng gió, đi thuyền viễn dương không say không lạc được nhà thuyền kính trọng\"},\"Ngạnh Giáp Hộ Bối\":{\"b\":\"Da xương sống lưng ẩn chứa huyết thống giáp cứng, phòng bị tập kích từ phía sau xuất chúng\"},\"Cấp Trí Thiện Biến\":{\"b\":\"Đầu óc xoay chuyển cực nhanh, bị tra hỏi hớ hênh hay gặp tình huống khó xử luôn gỡ gạc khéo léo\"},\"Trọng Nặc Khinh Tài\":{\"b\":\"Đãi bạn hào phóng chẳng bao giờ so đo tính toán, lúc nguy cấp luôn có người sẵn lòng trả ân tình\"},\"Hồn Đạo Xảo Tu\":{\"b\":\"Tinh thông sửa chữa gấp Hồn đạo khí cùng cơ giáp tại chiến địa, tiết kiệm bền bỉ cực ít hỏng vặt\"},\"Liệt Huyết Kháng Hàn\":{\"b\":\"Di truyền huyết thống chịu lạnh phương bắc, tác chiến ngày gió tuyết tay chân tuyệt không tê cóng\"},\"Thảo Mộc Ẩn Thân\":{\"b\":\"Khí tức hòa hợp hoa cỏ giữa rừng, nấp trong lùm cây gần như đồng sắc cùng thảo mộc\"},\"Nại Độc Vị Phủ\":{\"b\":\"Đường ruột tiêu hóa bá đạo cường kiện, đồ sống lạnh tạp thực cùng quả mọng hơi độc đều ăn lót dạ được\"},\"Thủ Khẩu Như Bình\":{\"b\":\"Kín miệng vững lòng trọng mật tín, tra tấn bức cung hay dò lời đều chẳng cạy nổi hàm răng\"},\"Thiện Kết Cước Phu\":{\"b\":\"Quen biết nhiều ở hiệu xe bang thuyền cùng dịch trạm, lên đường vận hàng nhanh gọn lại yên tâm\"},\"Khổ Tu Bất Xuyết\":{\"b\":\"Chịu được cảnh cô quạnh mười năm đèn sách, ngày qua ngày mài giũa công phu cơ bản\"},\"Thiện Thức Lương Câu\":{\"b\":\"Hiểu đạo xem ngựa thuần thú, chọn thú cưỡi thay chân cùng điều giáo chiến sủng rất thuận tay\"},\"Thần Giới Nhàn Vân\":{\"b\":\"Không ham đấu đá phe phái thần quyền, giữa chính tranh chư thần thường siêu nhiên tránh họa\"},\"Tuần Sơn Linh Giác\":{\"b\":\"Nhạy cảm với mùi lạ và hàn khí kim loại trong lãnh địa, sớm né tránh đội săn hồn\"},\"Đồng Môn Sư Huynh Duyên\":{\"b\":\"Mới nhập sư môn đã được sư huynh sư tỷ yêu mến, giao đấu dìu dắt dốc lòng truyền thụ\"},\"Thiện Tàng Tư Phòng\":{\"b\":\"Thỏ khôn ba hang quen chừa hậu thủ, gặp cướp bị bắt vẫn giữ được át chủ bài hạch tâm\"},\"Hô Hấp Miên Trường\":{\"b\":\"Dung tích phổi kinh người đổi hơi cực chậm, chịu đựng tốt môi trường cao nguyên thiếu khí và khói độc\"},\"Thẩm Thời Đạc Thế\":{\"b\":\"Nắm bắt chừng mực tiến thoái cực chuẩn, thấy thế chẳng ổn liền rút lui quyết đoán tuyệt không cố đấm\"},\"Lợi Trảo Phá Giáp\":{\"b\":\"Chất xương móng vuốt sắc bén cứng rắn, cận thân xé toạc giáp nhẹ khiên chắn khá có lực xuyên thấu\"},\"Vi Quang Trị Dũ\":{\"b\":\"Huyết mạch mang một tia hơi ấm dịu nhẹ, vết thương nhẹ trầy xước cùng thấu chi Hồn lực hồi phục nhanh\"},\"Quan Đạo Thông Hành\":{\"b\":\"Giấy tờ lộ dẫn đầy đủ hợp lệ, qua cửa vào thành ít bị quan thuế lính gác cố ý làm khó\"},\"Liệp Hoàn Cát Tinh\":{\"b\":\"Vào rừng săn hồn vận tay khá thuận, dễ gặp Hồn thú hợp thuộc tính lại đi lẻ đàn\"},\"Trầm Ổn Hạ Bàn\":{\"b\":\"Eo ngựa hợp nhất thung công cực vững, đỡ cứng va chạm khó bị loạng choạng té ngã\"},\"Ký Cừu Đốc Định\":{\"b\":\"Chịu thiệt bị ám toán ghi tạc đáy lòng, tái chiến cựu địch chiêu chiêu đánh thẳng chỗ đau đối phương\"},\"Thị Tập Đào Kim\":{\"b\":\"Thích dạo sạp hàng cũ phố tạp hóa, thỉnh thoảng dùng tiền đồng nhặt được món đồ thật\"},\"Thiện Giải Nhân Ý\":{\"b\":\"Quan sát sắc mặt ôn hòa chu đáo, an ủi đồng đội gặp trắc trở rất có bài bản\"},\"Bộ Lý Khinh Kiện\":{\"b\":\"Sức chân tốt không phồng rộp bàn chân, đi bộ trăm dặm đường núi vẫn nhanh nhẹn\"},\"Thụy Miên Hương Điềm\":{\"b\":\"Đặt đầu lên gối là ngủ ít gặp ác mộng, ngủ ngắn hai canh giờ liền hồi phục đầy máu\"},\"Thức Thảo Thái Cô\":{\"b\":\"Nhận biết nấm quả cỏ thuốc thường gặp nơi núi rừng, ngủ bụi hoang dã không lo đồ ăn tươi thuốc đắp\"},\"Tảng Âm Hồng Lượng\":{\"b\":\"Nói chuyện vang dội sức xuyên thấu mạnh, chợ búa ồn ào cùng chiến trường hô gọi từng chữ lọt tai\"},\"Châm Tuyến Tu Bổ\":{\"b\":\"Khéo tay giỏi vá áo giáp đồ da, kính trang áo choàng rách nát chớp mắt khâu lại gọn gàng\"},\"Thiện Điếu Ngư Hà\":{\"b\":\"Men nước buông câu chẳng bao giờ tay trắng, tĩnh tâm dưỡng tính kiêm thu thủy sản tươi ngon\"},\"Ký Tính Cực Giai\":{\"b\":\"Gương mặt từng gặp và tên tuổi từng nghe nhìn qua là nhớ mãi, rất ít khi nhận nhầm thất lễ\"},\"Sinh Hỏa Lộ Doanh\":{\"b\":\"Ngày mưa âm u vẫn nhóm được củi khô lửa vượng, chọn bãi cắm trại kín gió lại tránh côn trùng\"},\"Hài Đồng Duyên Giai\":{\"b\":\"Trẻ nhỏ thôn trấn trông thấy liền thân thiết chẳng sợ, thường nghe được tin thật từ lời trẻ thơ\"},\"Thiện Xuy Khẩu Tiếu\":{\"b\":\"Tiếng huýt sáo trong trẻo biến hóa đa dạng, làm ám hiệu liên lạc trong rừng cùng gọi thú cưng cực thuận tay\"},\"Bì Mao Quang Lượng\":{\"b\":\"Vảy lông da dẻ mượt mà sạch sẽ chẳng dính bùn nhơ, ngoại hình cực đẹp dễ lấy lòng\"},\"Trữ Thực Tập Tính\":{\"b\":\"Thích giấu linh quả trong hốc cây kẽ đá thuộc lãnh địa, mùa đói kém dưỡng thương không thiếu lương ăn\"},\"Thần Thị Cẩn Nghiêm\":{\"b\":\"Thông hiểu điển nghi lễ tiết Thần giới, trực điện truyền chỉ chưa từng sai sót\"},\"Vân Hải Thập Tinh\":{\"b\":\"Dạo bước bên rìa biển mây Thần giới, ngẫu nhiên nhặt được mảnh tinh thể niệm lực kết tụ\"},\"Thiện Ngao Dược Chúc\":{\"b\":\"Nấu cháo gạo thuốc lửa nhỏ cực kỳ dưỡng tỳ vị, rất hợp điều dưỡng sau khi vừa khỏi bệnh\"},\"Tự Chính Khang Viên\":{\"b\":\"Thông thạo phương ngôn quan thoại các nước cùng khẩu âm quý tộc, đi nơi đất khách không lộ vẻ xa lạ\"},\"Thủ Ổn Thiện Xạ\":{\"b\":\"Giương nỏ cầm súng cánh tay chẳng rung, bắn Gia Cát Thần Nỏ chế thức và súng tia chuẩn xác\"},\"Nại Sái Kháng Phong\":{\"b\":\"Chịu đựng gió táp nắng gắt da dẻ bền bỉ, sa mạc nắng cháy và gió biển chẳng hại làn da\"},\"Thiện Toán Trương Mục\":{\"b\":\"Tính nhẩm nhanh như chớp sổ sách rành mạch, lo liệu kinh phí tiểu đội và thu chi công phường không sai một ly\"},\"Nha Xỉ Kiên Lợi\":{\"b\":\"Hàm răng lực cắn mạnh lại cứng chắc khó mòn, gặm xương xé da chẳng tốn chút sức\"},\"Dạ Túc Cảnh Tỉnh\":{\"b\":\"Ngủ nông vẫn giữ ba phần tai mắt, cửa phòng khẽ cạy hay ngoài trướng có tiếng động lạ liền mở mắt ngay\"},\"Thuận Lộ Tiện Đường\":{\"b\":\"Đi xa thường gặp xe thuyền thuận gió hay thương đội đồng hành, đỡ tốn sức chân lại thêm người chiếu cố\"},\"Công Độc Kiên Nghị\":{\"b\":\"Xuất thân hàn vi tay chân lanh lẹ, vừa làm vừa học chẳng tự ti chẳng kiêu ngạo ngược lại khiến sư trưởng quý tài\"},\"Mao Phát Ngự Hàn\":{\"b\":\"Lông tơ dày mịn giữ nhiệt kín kẽ, ngâm nước băng lên bờ rũ nhẹ là ấm ngay\"},\"Thiện Biện Chân Ngụy\":{\"b\":\"Nhìn tiền bạc giả, thuốc bột kém chất và huy chương giả mắt tinh tay chuẩn, không mắc lừa vặt\"},\"Lân Lý Hòa Mục\":{\"b\":\"Dừng chân lập nghiệp cực kỳ được lòng người, hàng xóm bạn cùng phòng sẵn lòng giúp trông nhà canh chừng\"},\"Phàn Viên Linh Xảo\":{\"b\":\"Mười ngón bám giữ có lực, leo cây trèo tường vượt vách đá nhanh nhẹn vững vàng\"},\"Trà Đạo Tĩnh Thần\":{\"b\":\"Hiểu thú nhã nấu trà thưởng trà, một chén trà thanh giúp người tĩnh tâm đàm đạo\"},\"Vi Mạt Thiện Duyên\":{\"b\":\"Thuận tay thi ân chẳng mong báo đáp, ngày sau tình cờ gặp lại quả lành bất ngờ\"},\"Ôn Nhuận Thanh Âm\":{\"b\":\"Chất giọng thanh nhuận êm tai giàu sức truyền cảm, ca ngâm khuyên giải khiến người như tắm gió xuân\"},\"Kinh Mạch Ứ Tắc\":{\"b\":\"Mấy đường chính kinh trời sinh ngưng trệ chật hẹp, vận công tăng tốc tựa chèo thuyền ngược nước\"},\"Ách Nạn Tùy Hành\":{\"b\":\"Nơi đặt chân dễ sinh tai vạ loạn lạc, tiểu thành bình yên cũng chợt bùng phát đại kiếp\"},\"Thiên Cơ Mông Tế\":{\"b\":\"Linh giác u ám như phủ sương mù, chọn đường bí cảnh và đặt cược cục diện thường lạc lối\"},\"Huyết Mạch Khô Kiệt\":{\"b\":\"Tổ mạch loãng mỏng lại suy thoái qua từng năm, khí huyết hồi phục chậm chạp hậu lực chẳng đủ\"},\"Thần Thức Mông Trần\":{\"b\":\"Thức hải bao phủ lớp bụi xám ố, cảm tri tinh thần chậm chạp lại dễ bị huyễn thuật thừa cơ\"},\"Đạo Tâm Vi Hà\":{\"b\":\"Thảm bại năm xưa hay chuyện cũ thẹn lòng lưu vết, gặp uy áp đồng nguyên dễ sinh e ngại\"},\"Nhân Quả Triền Thân\":{\"b\":\"Nợ lại nhiều món nợ ân tình nặng nề, mỗi khi tới thời khắc mấu chốt ắt bị tìm đến đòi trả\"},\"Tẩu Hỏa Ẩn Hoạn\":{\"b\":\"Dòng ngầm Hồn lực dị chủng trong người xung đột, nóng giận cưỡng công dễ dẫn chân khí nghịch hành\"},\"Cuồng Thú Thất Trí\":{\"b\":\"Thú tính hung lệ lấn át linh trí, bị thương đổ máu cực dễ rơi vào cuồng bạo không phân địch ta\"},\"Khí Hủy Nhân Thương\":{\"b\":\"Mệnh cách khắc khí vật, binh đao Hồn đạo khí cùng Đấu Khải tùy thân cực dễ quá tải nứt vỡ\"},\"Hạ Giới Phản Phệ\":{\"b\":\"Pháp tắc vị diện bài xích cực đoan chân thân, khẽ động thần uy liền dẫn thiên lôi phản chấn\"},\"Hàn Độc Nhập Tủy\":{\"b\":\"Sâu trong xương tủy ẩn phục hàn độc âm lạnh vạn năm, đêm mưa gió tuyết thì tứ chi cứng buốt thấu xương\"},\"Tham Thực Bạo Ẩm\":{\"b\":\"Chuyển hóa khí huyết hưng phấn bất thường, nửa ngày không ăn đồ bổ béo liền hoa mắt rã rời\"},\"Hóa Hình Sơ Hở\":{\"b\":\"Hóa hình trùng tu khó giấu đồng tử thú và vết vảy, cảm xúc kích động liền lộ đuôi cáo Hồn thú\"},\"Hương Hỏa Đoạn Tuyệt\":{\"b\":\"Đạo thống hạ giới diệt vong tín đồ điêu tàn, chẳng còn nửa phần niệm lực phàm gian phụng dưỡng\"},\"Hoài Bích Chiêu Tặc\":{\"b\":\"Ánh báu tùy thân khó giấu tiếng gió dễ lọt, ngẫu nhiên đắc kỳ trân ắt rước sói đói dòm ngó\"},\"Cô Cao Chiêu Kỵ\":{\"b\":\"Phong mang thanh ngạo chẳng khéo nịnh hót, nơi học viện quan trường cực dễ bị quyền quý chèn ép\"},\"Sát Nghiệt Triền Tâm\":{\"b\":\"Oán khí vong hồn dưới tay uất kết nơi mi tâm, đêm sâu minh tưởng thường nghe tiếng khóc thảm thiết\"},\"Lĩnh Địa Chiêu Tai\":{\"b\":\"Hang ổ cư ngụ luôn đụng thiên tai nhân họa, khó giữ được một chốn yên thân suốt trăm năm\"},\"Oan Hồn Sách Trái\":{\"b\":\"Võ Hồn gia tộc truyền thừa gánh nợ máu tiền nhân, gặp thù tộc đặc định ắt bị liều chết truy sát\"},\"Thụy Miên Mộng Yểm\":{\"b\":\"Nhắm mắt ngủ ắt rơi vào ác mộng kỳ quái hung hiểm, tỉnh dậy tinh thần mỏi mệt mồ hôi lạnh đầm đìa\"},\"Thú Hạch Tự Hủy\":{\"b\":\"Thú hạch trong thân cuồng bạo mất cân bằng, trong vòng bốn năm ắt dẫn phát năng lượng sụp đổ nổ xác\"},\"Thần Cách Điêu Linh\":{\"b\":\"Bản nguyên Thần cách liên tục héo úa bong tróc, tròn hai năm rơi xuống phàm trần hồn phi phách tán\"},\"Thời Không Mê Thất\":{\"b\":\"Thân quấn khe nứt thời không hỗn loạn, đại hạn vừa tới sẽ bị loạn lưu cưỡng ép lôi vào hư vô\"},\"Ngũ Suy Lâm Thân\":{\"b\":\"Đại kiếp tu tiên Thiên Nhân Ngũ Suy quấn thể, sinh thần ba mươi lăm tuổi tinh khí thần cạn kiệt\"},\"Nguyên Tội Phản Phệ\":{\"b\":\"Thần hồn nhiễm ác niệm Nguyên Tội cuồng bạo, đến kỳ mất kiểm soát ắt hóa thành cuồng ma hủy diệt\"},\"Huyết Mạch Thạch Hóa\":{\"b\":\"Lời nguyền đá xám viễn cổ ẩn sâu huyết mạch, tứ chi cứng đờ từng tấc rốt cuộc hóa thành đá trơ\"},\"Hắc Động Phệ Thần\":{\"b\":\"Thần hạch đóng dấu ấn lực hút hố đen vũ trụ, thần lực thất thoát không ngừng cuối cùng bị nuốt chửng\"},\"Thâm Uyên Ký Túc\":{\"b\":\"Nơi tâm mạch ngầm gieo ma chủng vị diện Thâm Uyên, bước vào cao giai liền xé ngực đoạt xác\"},\"Thâm Hồng Đồng Hóa\":{\"b\":\"Máu thịt lẫn hạt tử Thâm Hồng bất tử, trong năm trăm ngày sẽ bị mẫu thể cưỡng ép thu hồi\"},\"Đan Điền Toái Liệt\":{\"b\":\"Khí hải đan điền từng chịu trọng thương trí mạng cận kề vỡ nát, trong hai năm không vá ắt phế vong\"},\"Băng Tộc Thiên Tàn\":{\"b\":\"Thừa hưởng lời nguyền huyết mạch cực hàn thê mỹ, hai mươi sáu tuổi bản nguyên đóng băng dứt tuyệt mà qua đời\"},\"Huyết Nguyệt Hiến Tế\":{\"b\":\"Sinh thần bát tự bị đại trận tà giáo khóa làm vật tế, một năm rưỡi đêm trăng máu bị rút hồn\"},\"Thiên Ma Giải Thể\":{\"b\":\"Tiên tổ từng thi triển cấm thuật lưu họa huyết mạch, bốn mươi tuổi khí huyết nổ ngược giải thể\"},\"Liệp Thần Tất Sát\":{\"b\":\"Tên tuổi lên đầu bảng tất săn của Truyền Linh hoặc Võ Hồn Điện, ngày đại thành cường giả hợp vây\"},\"Long Oán Thực Cốt\":{\"b\":\"Vô tình nhiễm tử oán ngập trời nơi Vạn Long Mộ Địa, ba năm không hóa giải thì xương tan hồn tiêu\"},\"Thần Khảo Mạt Sát\":{\"b\":\"Vô tình chạm phải hắc khảo hà khắc của cổ thần tàn khuyết, quá hạn chưa qua liền giáng thần lôi mạt sát\"},\"Tà Tháp Tỏa Hồn\":{\"b\":\"Một tia phân hồn từng rơi xuống đáy Tử Thần Tháp, đại kiếp phát tác chủ hồn bị lôi mạnh vào tháp\"}};\nconst LUCK_CN_MAP = {\"位面钟灵\":\"Vị Diện Chung Linh\",\"瑞兽临世\":\"Thụy Thú Lâm Thế\",\"众念归宗\":\"Chúng Niệm Quy Tông\",\"万劫不磨\":\"Vạn Kiếp Bất Ma\",\"机缘天成\":\"Cơ Duyên Thiên Thành\",\"逆命争锋\":\"Nghịch Mệnh Tranh Phong\",\"鸿运齐天\":\"Hồng Vận Tề Thiên\",\"气运所钟\":\"Khí Vận Sở Chung\",\"绝处逢生\":\"Tuyệt Xứ Phùng Sinh\",\"天命归心\":\"Thiên Mệnh Quy Tâm\",\"人皇气象\":\"Nhân Hoàng Khí Tượng\",\"武魂通玄\":\"Võ Hồn Thông Huyền\",\"本源通神\":\"Bản Nguyên Thông Thần\",\"双核天成\":\"Song Hạch Thiên Thành\",\"混元魂核\":\"Hỗn Nguyên Hồn Hạch\",\"凶兽真身\":\"Hung Thú Chân Thân\",\"太古兽皇\":\"Thái Cổ Thú Hoàng\",\"神降无碍\":\"Thần Giáng Vô Ngại\",\"踏尘神尊\":\"Đạp Trần Thần Tôn\",\"神考垂青\":\"Thần Khảo Thùy Thanh\",\"神选之子\":\"Thần Tuyển Chi Tử\",\"以战养道\":\"Dĩ Chiến Dưỡng Đạo\",\"器道神匠\":\"Khí Đạo Thần Tượng\",\"造化神工\":\"Tạo Hóa Thần Công\",\"灵台明镜\":\"Linh Đài Minh Kính\",\"太虚神镜\":\"Thái Hư Thần Kính\",\"仙草圣体\":\"Tiên Thảo Thánh Thể\",\"万木朝宗\":\"Vạn Mộc Triều Tông\",\"越限承环\":\"Vượt Hạn Thừa Hoàn\",\"万环归宗\":\"Vạn Hoàn Quy Tông\",\"魂骨缘深\":\"Hồn Cốt Duyên Thâm\",\"神骨天成\":\"Thần Cốt Thiên Thành\",\"领域先觉\":\"Lĩnh Vực Tiên Giác\",\"万域独尊\":\"Vạn Vực Độc Tôn\",\"血脉压制\":\"Huyết Mạch Áp Chế\",\"皇血镇世\":\"Hoàng Huyết Trấn Thế\",\"大器晚成\":\"Đại Khí Vãn Thành\",\"以杀证道\":\"Dĩ Sát Chứng Đạo\",\"修罗剑心\":\"Tu La Kiếm Tâm\",\"桃花照命\":\"Đào Hoa Chiếu Mệnh\",\"红尘绝恋\":\"Hồng Trần Tuyệt Luyến\",\"万兽共尊\":\"Vạn Thú Cộng Tôn\",\"百兽之王\":\"Bách Thú Chi Vương\",\"劫雷锻骨\":\"Kiếp Lôi Đoán Cốt\",\"雷劫化龙\":\"Lôi Kiếp Hóa Long\",\"权柄余韵\":\"Quyền Bính Dư Vận\",\"神泽万古\":\"Thần Trạch Vạn Cổ\",\"神装自孕\":\"Thần Trang Tự Dựng\",\"神兵化一\":\"Thần Binh Hóa Nhất\",\"燃血焚躯\":\"Nhiên Huyết Phần Khu\",\"浴血修罗\":\"Dục Huyết Tu La\",\"名师引路\":\"Danh Sư Dẫn Lộ\",\"薪火传人\":\"Tân Hỏa Truyền Nhân\",\"精神海阔\":\"Tinh Thần Hải Khoát\",\"沧溟识海\":\"Thương Minh Thức Hải\",\"机关算尽\":\"Cơ Quan Toán Tận\",\"执棋天下\":\"Chấp Kỳ Thiên Hạ\",\"商海通神\":\"Thương Hải Thông Thần\",\"富可敌国\":\"Phú Khả Địch Quốc\",\"借势化力\":\"Tá Thế Hóa Lực\",\"四两拨千斤\":\"Tứ Lượng Bạt Thiên Cân\",\"潜影无踪\":\"Tiềm Ảnh Vô Tung\",\"无影无相\":\"Vô Ảnh Vô Tướng\",\"化形隐息\":\"Hóa Hình Ẩn Tức\",\"人兽无间\":\"Nhân Thú Vô Gian\",\"兽域天成\":\"Thú Vực Thiên Thành\",\"沧海桑田\":\"Thương Hải Tang Điền\",\"神识洞微\":\"Thần Thức Động Vi\",\"明察秋毫\":\"Minh Sát Thu Hào\",\"百毒不侵\":\"Bách Độc Bất Xâm\",\"天生神力\":\"Thiên Sinh Thần Lực\",\"魂技精微\":\"Hồn Kỹ Tinh Vi\",\"技近乎道\":\"Kỹ Cận Hồ Đạo\",\"锻体如钢\":\"Đoán Thể Như Cương\",\"金刚不坏\":\"Kim Cương Bất Hoại\",\"器阵奇才\":\"Khí Trận Kỳ Tài\",\"阵纹通灵\":\"Trận Văn Thông Linh\",\"巧舌如簧\":\"Xảo Thiệt Như Hoàng\",\"临危不乱\":\"Lâm Nguy Bất Loạn\",\"丹药良相\":\"Đan Dược Lương Tướng\",\"药王圣手\":\"Dược Vương Thánh Thủ\",\"疾风掠影\":\"Tật Phong Lược Ảnh\",\"缩地成寸\":\"Súc Địa Thành Thốn\",\"世家底蕴\":\"Thế Gia Để Uẩn\",\"权倾暗幕\":\"Quyền Khuynh Ám Mạc\",\"灵眸洞察\":\"Linh Mâu Đỗng Sát\",\"破妄金瞳\":\"Phá Vọng Kim Đồng\",\"元素亲和\":\"Nguyên Tố Thân Hòa\",\"元素之主\":\"Nguyên Tố Chi Chủ\",\"众星捧月\":\"Chúng Tinh Phủng Nguyệt\",\"万众归望\":\"Vạn Chúng Quy Vọng\",\"借花献佛\":\"Tá Hoa Hiến Phật\",\"鹬蚌得利\":\"Duật Bạng Đắc Lợi\",\"逆境淬魂\":\"Nghịch Cảnh Thối Hồn\",\"百炼成钢\":\"Bách Luyện Thành Cương\",\"灵药寻踪\":\"Linh Dược Tầm Tung\",\"百草灵鼻\":\"Bách Thảo Linh Tị\",\"香火常续\":\"Hương Hỏa Thường Tục\",\"香火鼎盛\":\"Hương Hỏa Đỉnh Thịnh\",\"冥想静心\":\"Minh Tưởng Tĩnh Tâm\",\"心如止水\":\"Tâm Như Chỉ Thủy\",\"刀头舔血\":\"Đao Đầu Thiểm Huyết\",\"鹰隼警觉\":\"Ưng Chuẩn Cảnh Giác\",\"精打细算\":\"Tính Toán Tỉ Mỉ\",\"点石成金\":\"Điểm Thạch Thành Kim\",\"体健如牛\":\"Thể Kiện Như Ngưu\",\"长辈偏爱\":\"Trưởng Bối Thiên Ái\",\"掌上明珠\":\"Chưởng Thượng Minh Châu\",\"魂兽亲和\":\"Hồn Thú Thân Hòa\",\"万灵之友\":\"Vạn Linh Chi Hữu\",\"手巧心细\":\"Thủ Xảo Tâm Tế\",\"巧夺天工\":\"Xảo Đoạt Thiên Công\",\"顺藤摸瓜\":\"Thuận Đằng Sờ Dưa\",\"洞若观火\":\"Đỗng Nhược Quan Hỏa\",\"义薄云天\":\"Nghĩa Bạc Vân Thiên\",\"肝胆相照\":\"Can Đảm Tương Chiếu\",\"兵法通晓\":\"Binh Pháp Thông Hiểu\",\"运筹帷幄\":\"Vận Trù Duy Ác\",\"百步穿杨\":\"Bách Bộ Xuyên Dương\",\"火候老辣\":\"Hỏa Hầu Lão Lạt\",\"滴水不漏\":\"Tích Thủy Bất Lậu\",\"夜瞳遗脉\":\"Dạ Đồng Di Mạch\",\"暗夜行者\":\"Ám Dạ Hành Giả\",\"血气充盈\":\"Huyết Khí Sung Doanh\",\"气血如炉\":\"Khí Huyết Như Lô\",\"逢赌必赢\":\"Phùng Đổ Tất Doanh\",\"名门风范\":\"Danh Môn Phong Phạm\",\"王侯气度\":\"Vương Hầu Khí Độ\",\"兽语通心\":\"Thú Ngữ Thông Tâm\",\"百兽通言\":\"Bách Thú Thông Ngôn\",\"神威敛尘\":\"Thần Uy Liễm Trần\",\"大隐于市\":\"Đại Ẩn Vu Thị\",\"厨艺绝佳\":\"Trù Nghệ Tuyệt Giai\",\"酒量惊人\":\"Tửu Lượng Kinh Nhân\",\"市井百晓\":\"Thị Tỉnh Bách Hiểu\",\"三教九流\":\"Tam Giáo Cửu Lưu\",\"辨识矿石\":\"Biện Thức Khoáng Thạch\",\"点铁识金\":\"Điểm Thiết Thức Kim\",\"早起精神\":\"Tảo Khởi Tinh Thần\",\"路痴克星\":\"Khắc Tinh Mù Đường\",\"山河在胸\":\"Sơn Hà Tại Hung\",\"面善无害\":\"Diện Thiện Vô Hại\",\"笑面藏锋\":\"Tiếu Diện Tàng Phong\",\"讨价还价\":\"Trả Giá Mặc Cả\",\"商谈妙手\":\"Thương Đàm Diệu Thủ\",\"笔墨传神\":\"Bút Mặc Truyền Thần\",\"妙笔生花\":\"Diệu Bút Sinh Hoa\",\"耳聪目明\":\"Nhĩ Thông Mục Minh\",\"顺风灵耳\":\"Thuận Phong Linh Nhĩ\",\"皮糙肉厚\":\"Da Thô Thịt Dày\",\"铜皮铁骨\":\"Đồng Bì Thiết Cốt\",\"小财常临\":\"Tiểu Tài Thường Lâm\",\"财星高照\":\"Tài Tinh Cao Chiếu\",\"水性极佳\":\"Thủy Tính Cực Giai\",\"血脉温顺\":\"Huyết Mạch Ôn Thuận\",\"百川纳海\":\"Bách Xuyên Nạp Hải\",\"包扎利落\":\"Băng Bó Gọn Gàng\",\"杏林巧手\":\"Hạnh Lâm Xảo Thủ\",\"猫狗亲近\":\"Mèo Chó Thân Cận\",\"灵兽随行\":\"Linh Thú Tùy Hành\",\"天煞孤星\":\"Thiên Sát Cô Tinh\",\"环噬之躯\":\"Hoàn Phệ Chi Khu\",\"毒脉反噬\":\"Độc Mạch Phản Phệ\",\"众叛亲离\":\"Chúng Bội Thân Ly\",\"位面厌弃\":\"Vị Diện Yếm Khí\",\"兽血招狩\":\"Thú Huyết Chiêu Thú\",\"神位生裂\":\"Thần Vị Sinh Liệt\",\"心魔噬魂\":\"Tâm Ma Phệ Hồn\",\"病骨支离\":\"Bệnh Cốt Chi Ly\",\"霉运缠身\":\"Xui Xẻo Quấn Thân\",\"魂力漏斗\":\"Hồn Lực Lậu Đẩu\",\"煞气外露\":\"Sát Khí Ngoại Lộ\",\"血脉排斥\":\"Huyết Mạch Bài Xích\",\"情劫噬心\":\"Tình Kiếp Phệ Tâm\",\"散财童子\":\"Tán Tài Đồng Tử\",\"残躯早夭\":\"Tàn Khu Tảo Yêu\",\"早慧早折\":\"Tảo Tuệ Tảo Chiết\",\"宿敌索命\":\"Túc Địch Sách Mệnh\",\"血债难偿\":\"Huyết Trái Nan Thường\",\"武魂崩解\":\"Võ Hồn Băng Giải\",\"天劫倍至\":\"Thiên Kiếp Bội Chí\",\"神陨天罚\":\"Thần Vẫn Thiên Phạt\",\"邪念夺舍\":\"Tà Niệm Đoạt Xá\",\"绝命死契\":\"Tuyệt Mệnh Tử Khế\",\"众怒公敌\":\"Chúng Nộ Công Địch\",\"先天道胎\":\"Tiên Thiên Đạo Thai\",\"紫气东来\":\"Tử Khí Đông Lai\",\"太初龙髓\":\"Thái Sơ Long Tủy\",\"万古兽祖\":\"Vạn Cổ Thú Tổ\",\"创世余泽\":\"Sáng Thế Dư Trạch\",\"诸界道标\":\"Chư Giới Đạo Tiêu\",\"一剑破万法\":\"Nhất Kiếm Phá Vạn Pháp\",\"轮回宿慧\":\"Luân Hồi Túc Tuệ\",\"因果不沾\":\"Nhân Quả Bất Triêm\",\"混沌神魔躯\":\"Hỗn Độn Thần Ma Khu\",\"生生造化体\":\"Sinh Sinh Tạo Hóa Thể\",\"阴阳造化脉\":\"Âm Dương Tạo Hóa Mạch\",\"神庭执律\":\"Thần Đình Chấp Luật\",\"诸天奇缘客\":\"Chư Thiên Kỳ Duyên Khách\",\"无垢琉璃心\":\"Vô Cấu Lưu Ly Tâm\",\"帝皇祥云\":\"Đế Hoàng Tường Vân\",\"星海霸主命\":\"Tinh Hải Bá Chủ Mệnh\",\"太虚古神体\":\"Thái Hư Cổ Thần Thể\",\"剑心通明\":\"Kiếm Tâm Thông Minh\",\"无上剑意\":\"Vô Thượng Kiếm Ý\",\"九转玄功体\":\"Cửu Chuyển Huyền Công Thể\",\"八九玄躯\":\"Bát Cửu Huyền Khu\",\"丹道宗师\":\"Đan Đạo Tông Sư\",\"造化丹圣\":\"Tạo Hóa Đan Thánh\",\"阵锁乾坤\":\"Trận Tỏa Càn Khôn\",\"阵道天师\":\"Trận Đạo Thiên Sư\",\"古兽返祖\":\"Cổ Thú Phản Tổ\",\"荒古圣兽\":\"Hoang Cổ Thánh Thú\",\"山海共主\":\"Sơn Hải Cộng Chủ\",\"万泽兽尊\":\"Vạn Trạch Thú Tôn\",\"伴生灵宝\":\"Bạn Sinh Linh Bảo\",\"先天至宝主\":\"Tiên Thiên Chí Bảo Chủ\",\"神火铸魂\":\"Thần Hỏa Chú Hồn\",\"不灭神魂\":\"Bất Diệt Thần Hồn\",\"神界星枢\":\"Thần Giới Tinh Xu\",\"掌枢星尊\":\"Chưởng Xu Tinh Tôn\",\"跨界神游\":\"Khóa Giới Thần Du\",\"万界垂钓客\":\"Vạn Giới Thùy Điếu Khách\",\"雷火金身\":\"Lôi Hỏa Kim Thân\",\"雷火圣躯\":\"Lôi Hỏa Thánh Khu\",\"天机一线\":\"Thiên Cơ Nhất Tuyến\",\"洞悉天机\":\"Đỗng Tất Thiên Cơ\",\"斗铠天成\":\"Đấu Khải Thiên Thành\",\"神铠合一\":\"Thần Khải Hợp Nhất\",\"魂灵共主\":\"Hồn Linh Cộng Chủ\",\"万灵归契\":\"Vạn Linh Quy Khế\",\"吞天噬元\":\"Thôn Thiên Phệ Nguyên\",\"归墟鲸吞\":\"Quy Khư Kình Thôn\",\"浩然正气\":\"Hạo Nhiên Chính Khí\",\"正气长存\":\"Chính Khí Trường Tồn\",\"太阴冰魄\":\"Thái Âm Băng Phách\",\"广寒圣脉\":\"Quảng Hàn Thánh Mạch\",\"大日金乌脉\":\"Đại Nhật Kim Ô Mạch\",\"焚天圣脉\":\"Phần Thiên Thánh Mạch\",\"国士无双\":\"Quốc Sĩ Vô Song\",\"擎天白玉柱\":\"Kình Thiên Bạch Ngọc Trụ\",\"虚空行者\":\"Hư Không Hành Giả\",\"踏空神行\":\"Đạp Không Thần Hành\",\"血海不枯\":\"Huyết Hải Bất Khô\",\"不涸血渊\":\"Bất Hạc Huyết Uyên\",\"星舰统帅\":\"Tinh Hạm Thống Soái\",\"星河督军\":\"Tinh Hà Đốc Quân\",\"音律入圣\":\"Âm Luật Nhập Thánh\",\"天籁神音\":\"Thiên Lại Thần Âm\",\"万法归宗眼\":\"Vạn Pháp Quy Tông Nhãn\",\"气吞万里\":\"Khí Thôn Vạn Lý\",\"霸绝天下\":\"Bá Tuyệt Thiên Hạ\",\"福地洞天主\":\"Phúc Địa Động Thiên Chủ\",\"法言天宪\":\"Pháp Ngôn Thiên Hiến\",\"不屈战魂\":\"Bất Khuất Chiến Hồn\",\"战天斗地\":\"Chiến Thiên Đấu Địa\",\"天锻雷感\":\"Thiên Đoán Lôi Cảm\",\"金魂共鸣\":\"Kim Hồn Cộng Minh\",\"深海霸血\":\"Thâm Hải Bá Huyết\",\"瀚海皇脉\":\"Hãn Hải Hoàng Mạch\",\"净渊圣芒\":\"Tịnh Uyên Thánh Mang\",\"破魔神辉\":\"Phá Ma Thần Huy\",\"御剑乘风\":\"Ngự Kiếm Thừa Phong\",\"剑遁千里\":\"Kiếm Độn Thiên Lý\",\"双甲奇才\":\"Song Giáp Kỳ Tài\",\"双甲人皇\":\"Song Giáp Nhân Hoàng\",\"暗器百解\":\"Ám Khí Bách Giải\",\"漫天花雨\":\"Mạn Thiên Hoa Vũ\",\"古树亲眷\":\"Cổ Thụ Thân Quyến\",\"神木眷者\":\"Thần Mộc Quyến Giả\",\"龙威凛然\":\"Long Uy Lẫm Nhiên\",\"真龙天威\":\"Chân Long Thiên Uy\",\"神官巡天\":\"Thần Quan Tuần Thiên\",\"天巡神将\":\"Thiên Tuần Thần Tướng\",\"神厨百味\":\"Thần Trù Bách Vị\",\"食道通神\":\"Thực Đạo Thông Thần\",\"紫极神瞳\":\"Tử Cực Thần Đồng\",\"修罗魔瞳\":\"Tu La Ma Đồng\",\"玄玉百毒手\":\"Huyền Ngọc Bách Độc Thủ\",\"摘星神手\":\"Trích Tinh Thần Thủ\",\"赌石天眼\":\"Đổ Thạch Thiên Nhãn\",\"寻宝神瞳\":\"Tầm Bảo Thần Đồng\",\"泰坦巨力脉\":\"Thái Thản Cự Lực Mạch\",\"撼世泰坦\":\"Hám Thế Thái Thản\",\"凤凰涅槃血\":\"Phượng Hoàng Niết Bàn Huyết\",\"不死神凰脉\":\"Bất Tử Thần Hoàng Mạch\",\"幽冥鬼影步\":\"U Minh Quỷ Ảnh Bộ\",\"幻影分身步\":\"Huyễn Ảnh Phân Thân Bộ\",\"星相占卜师\":\"Tinh Tướng Chiêm Bốc Sư\",\"星辰司命\":\"Tinh Thần Tư Mệnh\",\"魂导炮神\":\"Hồn Đạo Pháo Thần\",\"毁灭炮皇\":\"Hủy Diệt Pháo Hoàng\",\"皇族贵胄\":\"Hoàng Tộc Quý Trụ\",\"紫微帝星\":\"Tử Vi Đế Tinh\",\"百战宿将\":\"Bách Chiến Túc Tướng\",\"不败军神\":\"Bất Bại Quân Thần\",\"兽神赐印\":\"Thú Thần Tứ Ấn\",\"兽域盟主\":\"Thú Vực Minh Chủ\",\"符箓奇门\":\"Phù Lục Kỳ Môn\",\"神符通天\":\"Thần Phù Thông Thiên\",\"冰肌玉骨\":\"Băng Cơ Ngọc Cốt\",\"无瑕仙肌\":\"Vô Hà Tiên Cơ\",\"狂战血怒\":\"Cuồng Chiến Huyết Nộ\",\"狂神战血\":\"Cuồng Thần Chiến Huyết\",\"灵植催生\":\"Linh Thực Thôi Sinh\",\"春风化雨手\":\"Xuân Phong Hóa Vũ Thủ\",\"海魂亲眷\":\"Hải Hồn Thân Quyến\",\"沧海宠儿\":\"Thương Hải Sủng Nhi\",\"神念分身\":\"Thần Niệm Phân Thân\",\"化身千万\":\"Hóa Thân Thiên Vạn\",\"古墓寻幽\":\"Cổ Mộ Tầm U\",\"摸金得道\":\"Mô Kim Đắc Đạo\",\"重瞳破障\":\"Trùng Đồng Phá Chướng\",\"神威重瞳\":\"Thần Uy Trùng Đồng\",\"龙骑合契\":\"Long Kỵ Hợp Khế\",\"苍穹龙骑士\":\"Thương Khung Long Kỵ Sĩ\",\"星辰锻骨\":\"Tinh Thần Đoán Cốt\",\"周天星骨\":\"Chu Thiên Tinh Cốt\",\"七情入道\":\"Thất Tình Nhập Đạo\",\"情绪主宰心\":\"Tình Tự Chủ Tể Tâm\",\"化腐为奇\":\"Hóa Hủ Vi Kỳ\",\"凶威震煞\":\"Hung Uy Chấn Sát\",\"凶煞兽君\":\"Hung Sát Thú Quân\",\"信仰金身\":\"Tín Ngưỡng Kim Thân\",\"万民金身\":\"Vạn Dân Kim Thân\",\"隐宗少主\":\"Ẩn Tông Thiếu Chủ\",\"雷霆极速\":\"Lôi Đình Cực Tốc\",\"电光火石\":\"Điện Quang Hỏa Thạch\",\"元素剥离\":\"Nguyên Tố Bác Ly\",\"机甲通灵\":\"Cơ Giáp Thông Linh\",\"王牌机师\":\"Vương Bài Cơ Sư\",\"辟谷清修\":\"Tích Cốc Thanh Tu\",\"餐霞饮露\":\"Xan Hà Ẩm Lộ\",\"观气辨人\":\"Quan Khí Biện Nhân\",\"望气真人\":\"Vọng Khí Chân Nhân\",\"敛魂假死\":\"Liễm Hồn Giả Tử\",\"蝉蜕重生\":\"Thiền Thoái Trùng Sinh\",\"寒暑不侵\":\"Hàn Thử Bất Xâm\",\"水火安然\":\"Thủy Hỏa An Nhiên\",\"拟态亲和\":\"Nghĩ Thái Thân Hòa\",\"天骄学首\":\"Thiên Kiêu Học Thủ\",\"星际领航\":\"Tinh Tế Lĩnh Hàng\",\"星海掌舵人\":\"Tinh Hải Chưởng Đà Nhân\",\"兽潮统御\":\"Thú Triều Thống Ngự\",\"兽军统帅\":\"Thú Quân Thống Soái\",\"蜕鳞换羽\":\"Thoái Lân Hoán Vũ\",\"金鳞宝甲\":\"Kim Lân Bảo Giáp\",\"神域园丁\":\"Thần Vực Viên Đinh\",\"仙苑之主\":\"Tiên Uyển Chi Chủ\",\"神念织网\":\"Thần Niệm Chức Võng\",\"天罗神识\":\"Thiên La Thần Thức\",\"雷音叱咤\":\"Lôi Âm Sất Sá\",\"狮吼惊神\":\"Sư Hống Kinh Thần\",\"剑丸暗藏\":\"Kiếm Hoàn Ám Tàng\",\"本命剑胎\":\"Bản Mệnh Kiếm Thai\",\"暗拍行家\":\"Ám Phách Hành Gia\",\"黑市巨擘\":\"Hắc Thị Cự Phách\",\"龙血沸脉\":\"Long Huyết Phí Mạch\",\"赤龙真血\":\"Xích Long Chân Huyết\",\"清风羽骨\":\"Thanh Phong Vũ Cốt\",\"扶摇鹏骨\":\"Phù Diêu Bằng Cốt\",\"百草医心\":\"Bách Thảo Y Tâm\",\"医道国手\":\"Y Đạo Quốc Thủ\",\"铁壁守御\":\"Thiết Bích Thủ Ngự\",\"不动明王心\":\"Bất Động Minh Vương Tâm\",\"福泽同袍\":\"Phúc Trạch Đồng Bào\",\"祥瑞福将\":\"Tường Thụy Phúc Tướng\",\"宗门柱石\":\"Tông Môn Trụ Thạch\",\"开派宗师\":\"Khai Phái Tông Sư\",\"破禁灵指\":\"Phá Cấm Linh Chỉ\",\"通玄截脉指\":\"Thông Huyền Tiệt Mạch Chỉ\",\"血契共生\":\"Huyết Khế Cộng Sinh\",\"同命双生契\":\"Đồng Mệnh Song Sinh Khế\",\"阴影亲和\":\"Âm Ảnh Thân Hòa\",\"暗影之子\":\"Ám Ảnh Chi Tử\",\"雷霆淬脉\":\"Lôi Đình Thối Mạch\",\"紫电神脉\":\"Tử Điện Thần Mạch\",\"古卷通译\":\"Cổ Quyển Thông Dịch\",\"万卷博通\":\"Vạn Quyển Bác Thông\",\"军团荣耀\":\"Quân Đoàn Vinh Diệu\",\"铁血将星\":\"Thiết Huyết Tướng Tinh\",\"食铁奇胃\":\"Thực Thiết Kỳ Vị\",\"吞金兽王躯\":\"Thôn Kim Thú Vương Khu\",\"海渊潜行\":\"Hải Uyên Tiềm Hành\",\"深渊幽鲨脉\":\"Thâm Uyên U Sa Mạch\",\"清心寡欲\":\"Thanh Tâm Quả Dục\",\"太上忘情心\":\"Thái Thượng Vong Tình Tâm\",\"绝路奇兵\":\"Tuyệt Lộ Kỳ Binh\",\"诡道奇才\":\"Quỷ Đạo Kỳ Tài\",\"斗天猎手\":\"Đấu Thiên Liệp Thủ\",\"金牌巡狩使\":\"Kim Bài Tuần Thú Sứ\",\"风灵亲眷\":\"Phong Linh Thân Quyến\",\"古器共鸣\":\"Cổ Khí Cộng Minh\",\"古宝之主\":\"Cổ Bảo Chi Chủ\",\"红颜知己\":\"Hồng Nhan Tri Kỷ\",\"百脉俱通\":\"Bách Mạch Câu Thông\",\"周天通泰体\":\"Chu Thiên Thông Thái Thể\",\"巡猎神卫\":\"Tuần Liệp Thần Vệ\",\"大地脉动\":\"Đại Địa Mạch Động\",\"厚土神脉\":\"Hậu Thổ Thần Mạch\",\"幻雾迷踪\":\"Ảo Vụ Mê Tung\",\"千锻好手\":\"Thiên Đoán Hảo Thủ\",\"灵锻名匠\":\"Linh Đoán Danh Tượng\",\"军阵先锋\":\"Quân Trận Tiên Phong\",\"破阵骁将\":\"Phá Trận Kiêu Tướng\",\"星网高手\":\"Tinh Võng Cao Thủ\",\"战网神话\":\"Chiến Võng Thần Thoại\",\"冬眠养元\":\"Đông Miên Dưỡng Nguyên\",\"蛰龙酣眠\":\"Chập Long Hàm Miên\",\"捕猎好手\":\"Bộ Liệp Hảo Thủ\",\"荒野猎王\":\"Hoang Dã Liệp Vương\",\"神祠守庙人\":\"Thần Từ Thủ Miếu\",\"奉神司祝\":\"Phụng Thần Tư Chúc\",\"筋骨柔韧\":\"Cân Cốt Nhu Nhẫn\",\"柔骨化绵\":\"Nhu Cốt Hóa Miên\",\"药浴固本\":\"Dược Dục Cố Bản\",\"百草淬体方\":\"Bách Thảo Thối Thể Phương\",\"航海弄潮\":\"Hàng Hải Lộng Triều\",\"远洋船长\":\"Viễn Dương Thuyền Trưởng\",\"硬甲护背\":\"Ngạnh Giáp Hộ Bối\",\"玄武背甲\":\"Huyền Vũ Bối Giáp\",\"急智善变\":\"Cấp Trí Thiện Biến\",\"七窍玲珑心\":\"Thất Khiếu Linh Lung Tâm\",\"重诺轻财\":\"Trọng Nặc Khinh Tài\",\"孟尝遗风\":\"Mạnh Thường Di Phong\",\"魂导巧修\":\"Hồn Đạo Xảo Tu\",\"战地神修\":\"Chiến Địa Thần Tu\",\"烈血抗寒\":\"Liệt Huyết Kháng Hàn\",\"草木隐身\":\"Thảo Mộc Ẩn Thân\",\"木遁无痕\":\"Mộc Độn Vô Ngân\",\"耐毒胃腑\":\"Nại Độc Vị Phủ\",\"饕餮铁胃\":\"Thao Thiết Thiết Vị\",\"守口如瓶\":\"Thủ Khẩu Như Bình\",\"铁齿铜牙心\":\"Thiết Xỉ Đồng Nha Tâm\",\"善结脚夫\":\"Thiện Kết Cước Phu\",\"苦修不辍\":\"Khổ Tu Bất Xuyết\",\"天道酬勤\":\"Thiên Đạo Thù Cần\",\"善识良驹\":\"Thiện Thức Lương Câu\",\"御兽良师\":\"Ngự Thú Lương Sư\",\"神界闲云\":\"Thần Giới Nhàn Vân\",\"逍遥上神\":\"Tiêu Dao Thượng Thần\",\"巡山灵觉\":\"Tuần Sơn Linh Giác\",\"护林灵卫\":\"Hộ Lâm Linh Vệ\",\"同门师兄缘\":\"Đồng Môn Sư Huynh Duyên\",\"一门魁首\":\"Nhất Môn Khôi Thủ\",\"善藏私房\":\"Thiện Tàng Tư Phòng\",\"乾坤暗袋\":\"Càn Khôn Ám Đại\",\"呼吸绵长\":\"Hô Hấp Miên Trường\",\"胎息内敛\":\"Thai Tức Nội Liễm\",\"审时度势\":\"Thẩm Thời Đạc Thế\",\"明哲知机\":\"Minh Triết Tri Cơ\",\"利爪破甲\":\"Lợi Trảo Phá Giáp\",\"裂金神爪\":\"Liệt Kim Thần Trảo\",\"微光治愈\":\"Vi Quang Trị Dũ\",\"暖阳生机脉\":\"Noãn Dương Sinh Cơ Mạch\",\"官道通行\":\"Quan Đạo Thông Hành\",\"猎环吉星\":\"Liệp Hoàn Cát Tinh\",\"天赐佳环\":\"Thiên Tứ Giai Hoàn\",\"沉稳下盘\":\"Trầm Ổn Hạ Bàn\",\"磐石桩功\":\"Bàn Thạch Thung Công\",\"记仇笃定\":\"Ký Cừu Đốc Định\",\"有仇必报\":\"Hữu Cừu Tất Báo\",\"市集淘金\":\"Thị Tập Đào Kim\",\"慧眼拾遗\":\"Tuệ Nhãn Thập Di\",\"善解人意\":\"Thiện Giải Nhân Ý\",\"步履轻健\":\"Bộ Lý Khinh Kiện\",\"神行健步\":\"Thần Hành Kiện Bộ\",\"睡眠香甜\":\"Thụy Miên Hương Điềm\",\"酣眠养神\":\"Hàm Miên Dưỡng Thần\",\"识草采菇\":\"Thức Thảo Thái Cô\",\"采药山客\":\"Thái Dược Sơn Khách\",\"嗓音洪亮\":\"Tảng Âm Hồng Lượng\",\"针线修补\":\"Châm Tuyến Tu Bổ\",\"巧手织造\":\"Xảo Thủ Chức Tạo\",\"善钓鱼虾\":\"Thiện Điếu Ngư Hà\",\"寒江独钓客\":\"Hàn Giang Độc Điếu Khách\",\"记性极佳\":\"Ký Tính Cực Giai\",\"过目成诵\":\"Quá Mục Thành Tụng\",\"生火露营\":\"Sinh Hỏa Lộ Doanh\",\"荒野营主\":\"Hoang Dã Doanh Chủ\",\"孩童缘佳\":\"Hài Đồng Duyên Giai\",\"善吹口哨\":\"Thiện Xuy Khẩu Tiếu\",\"百鸟传音哨\":\"Bách Điểu Truyền Âm Tiếu\",\"皮毛光亮\":\"Bì Mao Quang Lượng\",\"锦毛灵兽\":\"Cẩm Mao Linh Thú\",\"储食习性\":\"Trữ Thực Tập Tính\",\"猴儿酒窖主\":\"Hầu Nhi Tửu Diêu Chủ\",\"神侍谨严\":\"Thần Thị Cẩn Nghiêm\",\"神庭典仪官\":\"Thần Đình Điển Nghi Quan\",\"云海拾星\":\"Vân Hải Thập Tinh\",\"摘星拾遗客\":\"Trích Tinh Thập Di Khách\",\"善熬药粥\":\"Thiện Ngao Dược Chúc\",\"温养膳师\":\"Ôn Dưỡng Thiện Sư\",\"字正腔圆\":\"Tự Chính Khang Viên\",\"九州通译官\":\"Cửu Châu Thông Dịch Quan\",\"手稳善射\":\"Thủ Ổn Thiện Xạ\",\"神枪狙击手\":\"Thần Thương Thư Kích Thủ\",\"耐晒抗风\":\"Nại Sái Kháng Phong\",\"善算账目\":\"Thiện Toán Trương Mục\",\"铁算大掌柜\":\"Thiết Toán Đại Chưởng Quỹ\",\"牙齿坚利\":\"Nha Xỉ Kiên Lợi\",\"碎铁凶牙\":\"Toái Thiết Hung Nha\",\"夜宿警醒\":\"Dạ Túc Cảnh Tỉnh\",\"枕戈待旦\":\"Chẩm Qua Đãi Đán\",\"顺路捎带\":\"Thuận Lộ Tiện Đường\",\"工读生韧劲\":\"Công Độc Kiên Nghị\",\"寒门贵子\":\"Hàn Môn Quý Tử\",\"毛发御寒\":\"Mao Phát Ngự Hàn\",\"善辨真伪\":\"Thiện Biện Chân Ngụy\",\"明眼鉴真\":\"Minh Nhãn Giám Chân\",\"邻里和睦\":\"Lân Lý Hòa Mục\",\"攀援灵巧\":\"Phàn Viên Linh Xảo\",\"飞檐走壁\":\"Phi Thiềm Tẩu Bích\",\"茶道静神\":\"Trà Đạo Tĩnh Thần\",\"茶韵通禅\":\"Trà Vận Thông Thiền\",\"微末善缘\":\"Vi Mạt Thiện Duyên\",\"善因结善果\":\"Thiện Nhân Kết Thiện Quả\",\"温润嗓音\":\"Ôn Nhuận Thanh Âm\",\"盛世歌咏者\":\"Thịnh Thế Ca Vịnh Giả\",\"经脉淤塞\":\"Kinh Mạch Ứ Tắc\",\"厄难随行\":\"Ách Nạn Tùy Hành\",\"天机蒙蔽\":\"Thiên Cơ Mông Tế\",\"血脉枯竭\":\"Huyết Mạch Khô Kiệt\",\"神识蒙尘\":\"Thần Thức Mông Trần\",\"道心微瑕\":\"Đạo Tâm Vi Hà\",\"因果缠身\":\"Nhân Quả Triền Thân\",\"走火隐患\":\"Tẩu Hỏa Ẩn Hoạn\",\"狂兽失智\":\"Cuồng Thú Thất Trí\",\"器毁人伤\":\"Khí Hủy Nhân Thương\",\"下界反噬\":\"Hạ Giới Phản Phệ\",\"寒毒入髓\":\"Hàn Độc Nhập Tủy\",\"贪食暴饮\":\"Tham Thực Bạo Ẩm\",\"化形破绽\":\"Hóa Hình Sơ Hở\",\"香火断绝\":\"Hương Hỏa Đoạn Tuyệt\",\"怀璧招贼\":\"Hoài Bích Chiêu Tặc\",\"孤高招忌\":\"Cô Cao Chiêu Kỵ\",\"杀孽缠心\":\"Sát Nghiệt Triền Tâm\",\"领地招灾\":\"Lĩnh Địa Chiêu Tai\",\"冤魂索债\":\"Oan Hồn Sách Trái\",\"睡眠梦魇\":\"Thụy Miên Mộng Yểm\",\"兽核自毁\":\"Thú Hạch Tự Hủy\",\"神格凋零\":\"Thần Cách Điêu Linh\",\"时空迷失\":\"Thời Không Mê Thất\",\"五衰临身\":\"Ngũ Suy Lâm Thân\",\"原罪反噬\":\"Nguyên Tội Phản Phệ\",\"血脉石化\":\"Huyết Mạch Thạch Hóa\",\"黑洞噬神\":\"Hắc Động Phệ Thần\",\"深渊寄宿\":\"Thâm Uyên Ký Túc\",\"深红同化\":\"Thâm Hồng Đồng Hóa\",\"丹田碎裂\":\"Đan Điền Toái Liệt\",\"冰族天残\":\"Băng Tộc Thiên Tàn\",\"血月献祭\":\"Huyết Nguyệt Hiến Tế\",\"天魔解体\":\"Thiên Ma Giải Thể\",\"猎神必杀\":\"Liệp Thần Tất Sát\",\"龙怨蚀骨\":\"Long Oán Thực Cốt\",\"神考抹杀\":\"Thần Khảo Mạt Sát\",\"邪塔锁魂\":\"Tà Tháp Tỏa Hồn\"};\nfunction luckNoteLookup(name) {\n  const raw = String(name || '').trim();\n  const vn = LUCK_CN_MAP[raw] || raw;\n  let ext = null;\n  try {\n    const rt = window.__DL_LUCK__;\n    if (rt && typeof rt.notes === 'function') ext = rt.notes();\n  } catch (_) {}\n  const hit = (ext && (ext[raw] || ext[vn])) || LUCK_NOTES[vn] || LUCK_NOTES[raw];\n  if (!hit) return {};\n  return {\n    brief: hit['Giới thiệu'] || hit['简介'] || hit.b || '',\n    warns: Array.isArray(hit.w) ? hit.w : (hit['Cảnh báo'] ? [hit['Cảnh báo']['Chưa hiện'], hit['Cảnh báo']['Sắp tới'], hit['Cảnh báo']['Giáng lâm']] : hit['预警'] || []),\n  };\n}\n\n  /* ═══════════════ 2. Tách đoạn: văn bản → một chuỗi đoạn (chính văn, thẻ màn, chuyển cảnh, thẻ kỹ năng, đối thoại). Chỉ nhận chữ, không đụng nút ═══════════════ */\n  const TAGS = ['story', 'scene', 'skill'];\n  const TAG_OPEN = /<(story|scene|skill)\\s*>/giu;\n  // Ký tự không được có trong tên: ngoặc nhọn, xuống dòng, dấu ngoặc kép, hai chấm phẩy chấm hỏi chấm than, ngoặc góc bằng gạch chéo (mở rộng độ dài cho tên tiếng Việt)\n  const NAME_BODY = '[^{}｛｝\\\\n「」『』“”\"\\'：:，,。！？!?<>=;/\\\\\\\\]{1,60}?';\n  const OPEN_QUOTES = '「『“”\"«';\n  const MOOD_BODY = '[^()（）\\\\n「」『』“”\"\\'{}｛｝]{1,40}?';\n  const SAY_START = new RegExp(`^[ \\\\t\\\\u3000]*(?:\\\\*\\\\*|__)?[\\\\{｛]\\\\s*(${NAME_BODY})\\\\s*[\\\\}｝](?:\\\\*\\\\*|__)?[ \\\\t\\\\u3000]*(?:[(（]\\\\s*(${MOOD_BODY})\\\\s*[)）])?[ \\\\t\\\\u3000]*[：:]?[ \\\\t\\\\u3000]*(?=[${OPEN_QUOTES}])`, 'u');\n  const SAY_TOKEN = new RegExp(`(?:\\\\*\\\\*|__)?[\\\\{｛]\\\\s*(${NAME_BODY})\\\\s*[\\\\}｝](?:\\\\*\\\\*|__)?[ \\\\t\\\\u3000]*(?:[(（]\\\\s*(${MOOD_BODY})\\\\s*[)）])?[ \\\\t\\\\u3000]*[：:]?[ \\\\t\\\\u3000]*(?=[${OPEN_QUOTES}])`, 'gu');\n  const NAME_ONLY = new RegExp(`^[ \\\\t\\\\u3000*+>\\\\-–—•·]*(?:\\\\*\\\\*|__)?[\\\\{｛]\\\\s*(${NAME_BODY})\\\\s*[\\\\}｝](?:\\\\*\\\\*|__)?[ \\\\t\\\\u3000]*(?:[(（][^\\\\n)）]*[)）]?)?[ \\\\t\\\\u3000]*[：:]?[ \\\\t\\\\u3000]*$`, 'u');\n  const VOICE_OPEN = /<inner_voice\\b([^<>]*)>/giu;\n  const VOICE_HALF = /^<\\/?(?:i(?:n(?:n(?:e(?:r(?:_(?:v(?:o(?:i(?:c(?:e)?)?)?)?)?)?)?)?)?)?)?$|^<inner_voice\\b[^>\\n]*$/iu;\n  const INLINE_NAME = `(?<![\\\\{｛])[\\\\{｛]\\\\s*(${NAME_BODY})\\\\s*[\\\\}｝](?![\\\\}｝])`;\n  const INLINE_NAME_RE = new RegExp(INLINE_NAME, 'gu');\n  const CLOSE_OF = { '「': '」', '『': '』', '“': '”', '”': '”', '\"': '\"', '«': '»' };\n\n  /* ═══════════════ 2b. Khối mở rộng từ Cốt lõi tự sự & Khí vận (<luck>/<ending>/...) ═══════════════ */\n  const TIER_MAP = {\n    'trắng': 'Trắng', 'bạch': 'Trắng', '\\u767d': 'Trắng',\n    'vàng': 'Vàng', 'hoàng': 'Vàng', '\\u9ec4': 'Vàng',\n    'tím': 'Tím', 'tử': 'Tím', '\\u7d2b': 'Tím',\n    'đỏ': 'Đỏ', 'hồng': 'Đỏ', '\\u7ea2': 'Đỏ',\n    'kim': 'Kim', '\\u91d1': 'Kim',\n    'thải': 'Thải', 'thất thải': 'Thải', 'thất sắc': 'Thải', 'bảy màu': 'Thải', '\\u5f69': 'Thải',\n    'ách': 'Ách', 'tai ách': 'Ách', '\\u5384': 'Ách',\n    'tuyệt': 'Tuyệt', 'tuyệt mệnh': 'Tuyệt', '\\u7edd': 'Tuyệt',\n  };\n  const normTier = (t) => TIER_MAP[String(t || '').trim().toLowerCase()] || 'Vàng';\n  function qyEnded(stat) {\n    const h = stat && (stat['Nhân vật chính'] || stat['\\u4e3b\\u89d2']);\n    const q = h && (h['Khí vận'] || h['\\u6c14\\u8fd0']);\n    const e = q && (q['Kết cục'] || q['\\u7ed3\\u5c40']);\n    return e && typeof e === 'object' && (e['Đã kết thúc'] === true || e['\\u5df2\\u7ec8\\u7ed3'] === true) ? e : null;\n  }\n  function qyEntry(stat, name) {\n    const h = stat && (stat['Nhân vật chính'] || stat['\\u4e3b\\u89d2']);\n    const q = h && (h['Khí vận'] || h['\\u6c14\\u8fd0']);\n    const m = q && (q['Từ khóa'] || q['\\u8bcd\\u6761']);\n    if (!m || typeof m !== 'object') return null;\n    const raw = String(name || '').trim();\n    const vn = LUCK_CN_MAP[raw] || raw;\n    return m[raw] || m[vn] || null;\n  }\n  function qyHead(inner) {\n    const meta = {};\n    const body = [];\n    for (const rawLine of String(inner || '').split(/\\r?\\n/u)) {\n      const ln = rawLine.trim();\n      if (!ln) continue;\n      const m = /^([^|｜:：]{1,30})\\s*[|｜:：]\\s*(.+)$/u.exec(ln);\n      if (m && !body.length && !/^[\\{｛「『“\"]/u.test(ln)) {\n        meta[m[1].trim().toLowerCase()] = m[2].trim();\n      } else {\n        body.push(rawLine);\n      }\n    }\n    return { meta, body: body.join('\\n').trim() };\n  }\n  const qyMeta = (meta, ...keys) => {\n    for (const k of keys) {\n      const v = meta[k.toLowerCase()];\n      if (v) return v;\n    }\n    return '';\n  };\n  function qyBodyNodes(text, kit) {\n    if (!text) return [];\n    if (kit && typeof kit.sub === 'function') return kit.sub(text);\n    return formatTextPart(text, (kit && kit.env) || {}, kit && kit.ctx);\n  }\n  function qyBlock(part, kit) {\n    const { env, ctx, decorate } = kit;\n    const stat = env && env.stat;\n    const raw = String(part.inner || '').trim();\n    const play = kit && typeof kit.playAt === 'function' ? kit.playAt() : (env && env.playAt ? env.playAt(kit.key) : null);\n    const attrs = (cls, extra) => Object.assign({ class: 'dlp dlp-qy ' + cls }, extra || {}, play != null ? { 'data-play': '1', style: { '--dlp-t': (-play).toFixed(2) + 's' } } : {});\n    // 1. Dòng đơn: <luck>Tên từ khóa｜Một câu mô tả</luck>\n    if (!raw.includes('\\n')) {\n      const sep = /^([^|｜:：]+?)\\s*[|｜:：]\\s*(.+)$/u.exec(raw);\n      const name = (sep ? sep[1] : raw).trim();\n      const summary = sep ? sep[2].trim() : '';\n      const ent = qyEntry(stat, name);\n      const tier = normTier((ent && (ent['Phẩm cấp'] || ent['\\u54c1\\u9636'])) || 'Vàng');\n      const sumEl = h('span', { text: summary });\n      if (decorate && summary) decorate(sumEl);\n      return h('div', attrs('dlp-qy-line', { 'data-tier': tier }),\n        h('i', { class: 'dlp-qy-gl', 'aria-hidden': 'true' }),\n        h('b', { text: name }),\n        sumEl);\n    }\n    // 2. Cả khối: Tấn giai / Hóa giải / Áp chế / Triệu chứng\n    const { meta, body } = qyHead(raw);\n    const kindRaw = qyMeta(meta, 'sự kiện', 'loại', '\\u4e8b\\u4ef6', '\\u7c7b\\u578b');\n    const name = qyMeta(meta, 'từ khóa', 'tên từ khóa', 'tên', '\\u8bcd\\u6761', '\\u540d\\u5b57', '\\u540d\\u79f0') || 'Khí vận';\n    const ent = qyEntry(stat, name);\n    const tier = normTier(qyMeta(meta, 'phẩm cấp', 'bậc', '\\u54c1\\u9636') || (ent && (ent['Phẩm cấp'] || ent['\\u54c1\\u9636'])) || 'Vàng');\n    const writing = !part.closed ? '1' : null;\n    const bodyEl = body ? h('div', { class: 'dlp-qy-body' }, qyBodyNodes(body, kit)) : null;\n\n    if (/tấn giai|\\u664b\\u9636/iu.test(kindRaw)) {\n      const tierOrder = ['Trắng', 'Vàng', 'Tím', 'Đỏ', 'Kim', 'Thải'];\n      const toRaw = qyMeta(meta, 'đến', 'bậc mới', 'từ bậc', '\\u5230', '\\u65b0\\u54c1\\u9636');\n      const fromRaw = qyMeta(meta, 'từ', 'bậc cũ', '\\u4ece', '\\u539f\\u54c1\\u9636');\n      const idx = tierOrder.indexOf(tier);\n      const fromT = normTier(fromRaw || (idx > 0 ? tierOrder[idx - 1] : tier));\n      const toT = normTier(toRaw || (idx >= 0 && idx + 1 < tierOrder.length && !fromRaw ? tierOrder[idx + 1] : tier));\n      const newName = qyMeta(meta, 'tên mới', 'tên sau tấn giai', '\\u65b0\\u540d', '\\u664b\\u9636\\u540e\\u540d\\u79f0');\n      const eff = qyMeta(meta, 'hiệu quả', 'hiệu quả mới', '\\u6548\\u679c') || (ent && (ent['Hiệu quả'] || ent['\\u6548\\u679c'])) || '';\n      const colEls = [14, 28, 45, 63, 79, 91].map((x, i) => h('s', { style: { '--x': x + '%', '--d': (i * 0.35).toFixed(2) + 's' } }));\n      return h('div', attrs('dlp-qy-blk dlp-qy-up', { 'data-tier': toT, 'data-writing': writing }),\n        h('div', { class: 'dlp-qy-col', 'aria-hidden': 'true' }, colEls),\n        h('header', null,\n          h('span', { class: 'dlp-qy-k', text: 'THĂNG BẬC KHÍ VẬN · TẤN GIAI' }),\n          h('span', { class: 'dlp-qy-tr' },\n            h('span', { class: 'dlp-qy-chip', 'data-tier': fromT, text: fromT }),\n            h('i', { class: 'dlp-qy-arr', 'aria-hidden': 'true' }),\n            h('span', { class: 'dlp-qy-chip to', 'data-tier': toT, text: toT }),\n          ),\n        ),\n        h('h4', { class: 'dlp-qy-t', text: newName && newName !== name ? (name + ' → ' + newName) : name }),\n        eff ? h('p', { class: 'dlp-qy-eff', text: eff }) : null,\n        bodyEl,\n      );\n    }\n\n    if (/hóa giải|áp chế|\\u5316\\u89e3|\\u538b\\u5236/iu.test(kindRaw)) {\n      const press = /áp chế|\\u538b\\u5236/iu.test(kindRaw);\n      const chain = sv('svg', { class: 'dlp-qy-chain', viewBox: '0 0 280 28', 'aria-hidden': 'true' },\n        sv('g', { class: 'l' }, [4, 40, 76].map((x) => sv('rect', { x, y: 8, width: 44, height: 12, rx: 6 })), sv('rect', { x: 112, y: 8, width: 32, height: 12, rx: 6 })),\n        sv('g', { class: 'r' }, sv('rect', { x: 136, y: 8, width: 32, height: 12, rx: 6 }), [160, 196, 232].map((x) => sv('rect', { x, y: 8, width: 44, height: 12, rx: 6 }))),\n      );\n      const cost = qyMeta(meta, 'cái giá', '\\u4ee3\\u4ef7') || (ent && (ent['Cái giá'] || ent['\\u4ee3\\u4ef7'])) || '';\n      return h('div', attrs('dlp-qy-blk dlp-qy-fix', { 'data-tier': tier, 'data-kind': press ? 'press' : 'free', 'data-writing': writing }),\n        chain,\n        h('header', null, h('span', { class: 'dlp-qy-k', text: press ? 'ÁP CHẾ ÁC VẬN' : 'HÓA GIẢI ÁC VẬN · ĐOẠN TUYỆT' })),\n        h('h4', { class: 'dlp-qy-t' }, press ? name : h('s', { text: name })),\n        cost ? h('p', { class: 'dlp-qy-eff', text: 'Cái giá: ' + cost }) : null,\n        bodyEl,\n      );\n    }\n\n    // Mặc định: Triệu chứng tử kiếp (Điềm kiếp)\n    const stageTxt = qyMeta(meta, 'giai đoạn', 'triệu chứng', '\\u9636\\u6bb5', '\\u5146\\u5934') || (ent && ent['Tử kiếp'] && ent['Tử kiếp']['Triệu chứng']) || 'Sắp tới';\n    const isEndStage = /giáng lâm|ứng nghiệm|\\u964d\\u4e34|\\u5e94\\u9a8c|2/iu.test(stageTxt);\n    const stageIdx = isEndStage ? 2 : 1;\n    const notes = luckNoteLookup(name);\n    const warn = qyMeta(meta, 'cảnh báo', '\\u9884\\u8b66') || (notes.warns && notes.warns[stageIdx]) || '';\n    const doomCond = (ent && ent['Tử kiếp'] && (ent['Tử kiếp']['Điều kiện'] || ent['Tử kiếp']['\\u6761\\u4ef6'])) || qyMeta(meta, 'điều kiện', '\\u6761\\u4ef6') || '';\n    const ddl = (ent && ent['Tử kiếp'] && (ent['Tử kiếp']['Thời hạn'] || ent['Tử kiếp']['\\u671f\\u9650'])) || qyMeta(meta, 'thời hạn', '\\u671f\\u9650') || '';\n    const fixCond = (ent && ent['Hóa giải'] && (ent['Hóa giải']['Điều kiện'] || ent['Hóa giải']['\\u6761\\u4ef6'])) || qyMeta(meta, 'hóa giải', '\\u5316\\u89e3') || '';\n    const crack = sv('svg', { class: 'dlp-qy-crack', viewBox: '0 0 400 200', preserveAspectRatio: 'none', 'aria-hidden': 'true' },\n      sv('path', { d: 'M0,18 L78,48 L120,38 L195,88 L268,72 L345,126 L400,118' }),\n      sv('path', { d: 'M120,38 L142,96 L112,155' }),\n      sv('path', { d: 'M268,72 L248,136 L292,190' }),\n    );\n    const stTabs = [['Chưa hiện', 0], ['Sắp tới', 1], ['Giáng lâm', 2]].map(([lbl, idx]) =>\n      h('i', { class: idx <= stageIdx ? (idx === stageIdx ? 'on cur' : 'on') : '', text: lbl }));\n    return h('div', attrs('dlp-qy-blk dlp-qy-omen', { 'data-tier': tier, 'data-stage': String(stageIdx), 'data-writing': writing }),\n      crack,\n      h('header', null,\n        h('span', { class: 'dlp-qy-k', text: isEndStage ? 'TỬ KIẾP GIÁNG LÂM · NGUY CẤP' : 'TRIỆU CHỨNG TỬ KIẾP' }),\n        h('span', { class: 'dlp-qy-st' }, stTabs),\n      ),\n      h('h4', { class: 'dlp-qy-t', 'data-text': name, text: name }),\n      (doomCond || ddl) ? h('p', { class: 'dlp-qy-who' }, doomCond ? ['Điều kiện ứng kiếp: ', h('b', { text: doomCond })] : null, ddl ? (' · Thời hạn: ' + ddl) : '') : null,\n      warn ? h('blockquote', { class: 'dlp-qy-warn', text: warn }) : null,\n      bodyEl,\n      fixCond ? h('div', { class: 'dlp-qy-hint', text: 'Manh mối hóa giải: ' + fixCond }) : null,\n    );\n  }\n  function qyEnding(part, kit) {\n    const { env, ctx, key } = kit;\n    const { meta, body } = qyHead(part.inner);\n    const stat = env && env.stat;\n    const hObj = stat && (stat['Nhân vật chính'] || stat['\\u4e3b\\u89d2']);\n    const heroName = (hObj && (hObj['Họ tên'] || hObj['\\u59d3\\u540d'] || hObj['Tên'])) || (ctx && ctx.heroId) || 'Nhân vật chính';\n    const cause = qyMeta(meta, 'nguyên nhân tử vong', 'nguyên nhân', 'lý do', '\\u6b7b\\u56e0');\n    const killer = qyMeta(meta, 'kẻ ra tay', 'thủ phạm', 'hung thủ', '\\u6740\\u624b', '\\u4e0b\\u624b', '\\u51f6\\u624b');\n    const date = qyMeta(meta, 'ngày', 'thời gian', '\\u65e5\\u671f', '\\u65f6\\u95f4');\n    const play = kit && typeof kit.playAt === 'function' ? kit.playAt() : (env && env.playAt ? env.playAt(kit.key) : null);\n    const pairs = [];\n    if (cause) pairs.push(h('dt', { text: 'Nguyên nhân' }), h('dd', { text: cause }));\n    if (killer) pairs.push(h('dt', { text: 'Kẻ ra tay' }), h('dd', { text: killer }));\n    if (date) pairs.push(h('dt', { text: 'Ngày kết cục' }), h('dd', { text: date }));\n    return h('div', Object.assign({ class: 'dlp dlp-qy dlp-qy-blk dlp-qy-end', 'data-writing': !part.closed ? '1' : null }, play != null ? { 'data-play': '1', style: { '--dlp-t': (-play).toFixed(2) + 's' } } : {}),\n      h('i', { class: 'dlp-qy-endc', 'aria-hidden': 'true' }),\n      h('header', null, h('span', { class: 'dlp-qy-k', text: 'KHÍ VẬN TỬ KIẾP · ĐÃ CHUNG CỤC' })),\n      h('h4', { class: 'dlp-qy-t' }, heroName, h('small', { text: 'KẾT THÚC' })),\n      pairs.length ? h('dl', null, pairs) : null,\n      body ? h('div', { class: 'dlp-qy-body' }, qyBodyNodes(body, kit)) : null,\n      h('p', { class: 'dlp-qy-endf', text: 'VÁN NÀY ĐÃ KHÉP LẠI · XÓA TẦNG CUỐI ĐỂ CHƠI LẠI' }),\n    );\n  }\n  const OWN_BLOCKS = new Map([\n    ['luck', { render: qyBlock }],\n    ['khí_vận', { render: qyBlock }],\n    ['\\u6c14\\u8fd0', { render: qyBlock }],\n    ['ending', { render: qyEnding }],\n    ['kết_cục', { render: qyEnding }],\n    ['\\u7ed3\\u5c40', { render: qyEnding }],\n  ]);\n  const LUCK_PROTECTED = new Set(['luck', 'khí_vận', '\\u6c14\\u8fd0']);\n  const END_TAGS = new Set(['ending', 'kết_cục', '\\u7ed3\\u5c40']);\n  function mergeBlockSpec(all, rawTag, spec) {\n    const tag = String(rawTag || '').trim().toLowerCase();\n    if (!tag || TAGS.includes(tag) || LUCK_PROTECTED.has(tag)) return;\n    if (END_TAGS.has(tag) && spec && typeof spec.render === 'function') {\n      all.set(tag, {\n        render: (part, kit) => (qyEnded(kit.env && kit.env.stat) ? qyEnding(part, kit) : spec.render(part, kit)),\n      });\n    } else {\n      all.set(tag, spec);\n    }\n  }\n  function blockTable() {\n    const all = new Map(OWN_BLOCKS);\n    try {\n      const pb = window.__DL_PROSE_BLOCKS__;\n      if (pb && typeof pb.entries === 'function') {\n        for (const [rawTag, spec] of pb.entries()) mergeBlockSpec(all, rawTag, spec);\n      }\n      const m = window.__DL_EXT__ && window.__DL_EXT__.cores;\n      if (m && typeof m.values === 'function') {\n        for (const core of m.values()) {\n          if (!core || !core.blocks || typeof core.blocks !== 'object') continue;\n          for (const [rawTag, spec] of Object.entries(core.blocks)) mergeBlockSpec(all, rawTag, spec);\n        }\n      }\n    } catch (_) {}\n    return all;\n  }\n  function ownTagSet() {\n    const all = new Set(OWN_BLOCKS.keys());\n    const table = blockTable();\n    for (const k of table.keys()) all.add(k);\n    return all;\n  }\n  function parseTagAttrs(raw) {\n    if (!raw || !raw.trim()) return null;\n    const out = {};\n    let has = false;\n    const attrRe = /([\\p{L}\\w_-]+)\\s*=\\s*(?:\"([^\"]*)\"|'([^']*)'|([^\\s\"'>]+))/gu;\n    let am;\n    while ((am = attrRe.exec(raw)) !== null) {\n      out[am[1].toLowerCase()] = (am[2] != null ? am[2] : (am[3] != null ? am[3] : (am[4] || ''))).trim();\n      has = true;\n    }\n    return has ? out : null;\n  }\n  function blockRanges(masked) {\n    const tags = ownTagSet();\n    if (!tags.size) return [];\n    const list = [...tags].map((t) => escRe(t)).sort((a, b) => b.length - a.length);\n    const re = new RegExp('^[ \\\\t]*<(' + list.join('|') + ')((?:\\\\s+[^<>\\\\r\\\\n]*)?)\\\\s*>', 'gimu');\n    const out = [];\n    re.lastIndex = 0;\n    for (let m = re.exec(masked); m; m = re.exec(masked)) {\n      const tag = m[1].toLowerCase();\n      const attrs = parseTagAttrs(m[2]);\n      const from = m.index + m[0].length;\n      const closeRe = new RegExp('<\\\\/' + escRe(tag) + '\\\\s*>', 'iu');\n      const close = closeRe.exec(masked.slice(from));\n      const innerEnd = close ? from + close.index : masked.length;\n      const end = close ? innerEnd + close[0].length : masked.length;\n      out.push({ tag, attrs, start: m.index, from, innerEnd, end, closed: !!close });\n      re.lastIndex = end;\n    }\n    return out;\n  }\n\n  const TRAILING = /^[\\s\\u3000。．.，,、！!？?…—\\-~～）)*_]*$/u;\n  const LEADING_JUNK = /^[\\s\\u3000*+>\\-–—•·]*$/u;\n  const NAME_LIMIT = 64;\n  const cleanName = (s) => String(s == null ? '' : s).replace(/^[*_\\s\\u3000]+|[*_\\s\\u3000]+$/gu, '').trim();\n  const isName = (name) => /\\p{L}/u.test(cleanName(name));\n\n  // Xóa chú thích HTML <!--...--> (ngoài khối mã), giữ lại ngắt đoạn \\n\\n nếu chú thích nằm giữa các dòng để các đoạn văn không bị dính vào nhau\n  function stripHtmlComments(text) {\n    const s = String(text == null ? '' : text);\n    if (!s.includes('<!--')) return s;\n    return s.replace(/```[\\s\\S]*?(?:```|(?![\\s\\S]))|`[^`\\n]*`|<!--[\\s\\S]*?(?:-->|(?![\\s\\S]))/gu, (m, offset) => {\n      if (!m.startsWith('<!--')) return m;\n      const prev = offset > 0 ? s[offset - 1] : '';\n      const next = offset + m.length < s.length ? s[offset + m.length] : '';\n      if (m.includes('\\n') || prev === '\\n' || next === '\\n' || next === '\\r') return '\\n\\n';\n      return ' ';\n    });\n  }\n\n  const escMaskRe = (s) => String(s).replace(/[.*+?^${}()|[\\]\\\\]/gu, '\\\\$&');\n  function chatu8TagPattern() {\n    let startTag = 'image###', endTag = '###';\n    try {\n      if (typeof window !== 'undefined' && window) {\n        const ctxSettings = window.SillyTavern && typeof window.SillyTavern.getContext === 'function' && window.SillyTavern.getContext().extensionSettings;\n        const cfg = (ctxSettings && ctxSettings['st-chatu8']) || (window.extension_settings && window.extension_settings['st-chatu8']);\n        if (cfg && typeof cfg.startTag === 'string' && cfg.startTag) startTag = cfg.startTag;\n        if (cfg && typeof cfg.endTag === 'string' && cfg.endTag) endTag = cfg.endTag;\n      }\n    } catch (_) { /* Mặc định khi chưa có cấu hình st-chatu8 */ }\n    return new RegExp(`${escMaskRe(startTag)}[\\\\s\\\\S]*?${escMaskRe(endTag)}`, 'gu');\n  }\n  // Thay chữ trong khối mã, nhãn st-chatu8 và chú thích HTML <!--...--> thành khoảng trắng (giữ xuống dòng)\n  const maskCode = (text) => {\n    const s = String(text == null ? '' : text);\n    let coded = !s.includes('`') && !s.includes('<!--')\n      ? s\n      : s.replace(/```[\\s\\S]*?(?:```|(?![\\s\\S]))|`[^`\\n]*`|<!--[\\s\\S]*?(?:-->|(?![\\s\\S]))/gu, (m) => m.replace(/[^\\n]/gu, ' '));\n    const imgRe = chatu8TagPattern();\n    coded = coded.replace(imgRe, (m) => m.replace(/[^\\n]/gu, ' '));\n    return coded;\n  };\n\n  // Nửa chừng đang viết: <sto, <ski, <!-- chưa đóng, {tên ở đầu dòng, viết xong tên nhưng chưa viết tới dấu ngoặc kép; trả về vị trí cần giấu đi, không có trả về -1\n  function pendingCut(masked, rawText) {\n    let cut = -1;\n    if (typeof rawText === 'string' && rawText.includes('<!--')) {\n      const noCode = rawText.includes('`') ? rawText.replace(/```[\\s\\S]*?(?:```|(?![\\s\\S]))|`[^`\\n]*`/gu, (m) => ' '.repeat(m.length)) : rawText;\n      const cmt = noCode.lastIndexOf('<!--');\n      if (cmt !== -1 && noCode.indexOf('-->', cmt + 4) === -1) cut = cmt;\n    }\n    const lt = masked.lastIndexOf('<');\n    if (lt !== -1) {\n      const tail = masked.slice(lt).toLowerCase();\n      if (!tail.includes('>') && !/\\n/u.test(tail) && (tail === '<' || tail === '</' || tail === '<!' || tail === '<!-' || VOICE_HALF.test(tail) || [...ownTagSet(), ...TAGS].some((t) => `<${t}>`.startsWith(tail) || `</${t}>`.startsWith(tail)))) cut = cut === -1 ? lt : Math.min(cut, lt);\n    }\n    const brace = Math.max(masked.lastIndexOf('{'), masked.lastIndexOf('｛'));\n    if (brace !== -1 && !/[}｝\\n]/u.test(masked.slice(brace)) && masked.length - brace <= NAME_LIMIT) cut = cut === -1 ? brace : Math.min(cut, brace);\n    const lineStart = masked.lastIndexOf('\\n') + 1;\n    const only = NAME_ONLY.exec(masked.slice(lineStart));\n    if (only && isName(only[1])) cut = cut === -1 ? lineStart : Math.min(cut, lineStart);\n    return cut;\n  }\n  function closeQuote(text, at) {\n    const open = text[at], close = CLOSE_OF[open];\n    if (!close) return -1;\n    let depth = 0;\n    for (let i = at; i < text.length; i++) {\n      const ch = text[i];\n      if (open === '”' && i > at && (ch === '”' || ch === '“' || ch === '\"')) return i;\n      if (open === close) { if (i > at && ch === close) return i; }\n      else if (ch === open) depth++;\n      else if (ch === close && --depth === 0) return i;\n    }\n    if (open === '“') {\n      for (let i = at + 1; i < text.length; i++) if (text[i] === '“' || text[i] === '\"') return i;\n    }\n    return -1;\n  }\n  // Nhận diện đối thoại {Tên}「...」 ở cả đầu dòng lẫn giữa đoạn văn (bỏ qua trong <!--...--> và khối mã)\n  function textParts(text, masked, out) {\n    if (!masked.includes('{') && !masked.includes('｛')) {\n      if (text) out.push({ type: 'text', text });\n      return;\n    }\n    let cursor = 0;\n    SAY_TOKEN.lastIndex = 0;\n    for (let m = SAY_TOKEN.exec(masked); m; m = SAY_TOKEN.exec(masked)) {\n      const name = cleanName(m[1]);\n      if (!isName(name)) continue;\n      const before = text.slice(cursor, m.index);\n      if (before) {\n        const lastNl = before.lastIndexOf('\\n');\n        const prevLines = lastNl === -1 ? '' : before.slice(0, lastNl + 1);\n        const linePrefix = lastNl === -1 ? before : before.slice(lastNl + 1);\n        if (prevLines) out.push({ type: 'text', text: prevLines });\n        if (linePrefix && !LEADING_JUNK.test(linePrefix)) out.push({ type: 'text', text: linePrefix });\n      }\n      const quoteAt = m.index + m[0].length;\n      const end = closeQuote(masked, quoteAt);\n      let speechEnd, after;\n      if (end !== -1) {\n        speechEnd = end;\n        after = end + 1;\n        const nlAfter = masked.indexOf('\\n', after);\n        const lineTailEnd = nlAfter === -1 ? masked.length : nlAfter;\n        const lineTail = masked.slice(after, lineTailEnd);\n        if (lineTail && TRAILING.test(lineTail)) after = lineTailEnd;\n      } else {\n        const nl = masked.indexOf('\\n', quoteAt);\n        speechEnd = nl === -1 ? text.length : nl;\n        after = speechEnd;\n      }\n      out.push({ type: 'say', name, mood: (m[2] || '').trim(), speech: text.slice(quoteAt + 1, speechEnd).trim(), closed: end !== -1 });\n      cursor = after;\n      SAY_TOKEN.lastIndex = after;\n    }\n    if (cursor < text.length) out.push({ type: 'text', text: text.slice(cursor) });\n  }\n  const cells = (inner) => String(inner).split(/[｜|]/u).map((c) => c.trim());\n\n  // Ba cột trong <story>: ngày tháng｜thiên｜Màn thứ mấy Tên màn. Cũng nhận cả nhãn kiểu \"Thời gian hiện tại:\"\n  function storyFields(inner) {\n    const out = { date: '', arc: '', no: null, title: '' };\n    const raw = String(inner).replace(/(?:Thời gian hiện tại|Ngày hiện tại|Thiên hiện tại|Màn hiện tại)\\s*[:：]\\s*/gu, '｜').replace(/\\s{2,}/gu, '｜');\n    for (const cell of cells(raw)) {\n      if (!cell) continue;\n      const act = new RegExp('^Màn\\\\s*(?:thứ\\\\s*)?(' + VI_NUM + ')\\\\s*(?:[·:：、.\\\\-—]+\\\\s*|\\\\s+|$)(.*)$', 'iu').exec(cell);\n      if (act) { out.no = cnNumber(act[1]); out.title = act[2].trim(); continue; }\n      if (!out.date && /\\d+\\s*năm|năm\\s*\\d+|^\\d{1,6}[-/.]\\d{1,2}[-/.]\\d{1,2}$/iu.test(half(cell))) { out.date = cell; continue; }\n      const both = new RegExp('^(.+?thiên)[\\\\s·]*Màn\\\\s*(?:thứ\\\\s*)?(' + VI_NUM + ')\\\\s*(?:[·:：、.\\\\-—]+\\\\s*|\\\\s+|$)(.*)$', 'iu').exec(cell);\n      if (both) { out.arc = both[1]; out.no = cnNumber(both[2]); out.title = both[3].trim(); continue; }\n      if (!out.arc && /thiên$/iu.test(cell)) { out.arc = cell; continue; }\n      if (!out.title) out.title = cell;\n    }\n    return out;\n  }\n  function storyDate(text) {\n    const s = half(text).replace(/\\s+/gu, ' ').toLowerCase();\n    const bc = /trước/u.test(s);\n    let m = /ngày\\s*(\\d{1,2})\\s*tháng\\s*(\\d{1,2})\\s*năm\\s*(\\d{1,6})/u.exec(s);\n    if (m) return { bc, y: +m[3], m: +m[2], d: +m[1] };\n    m = /năm\\s*(\\d{1,6})\\s*tháng\\s*(\\d{1,2})\\s*ngày\\s*(\\d{1,2})/u.exec(s);\n    if (m) return { bc, y: +m[1], m: +m[2], d: +m[3] };\n    m = /năm\\s*(\\d{1,6})\\s*ngày\\s*(\\d{1,2})\\s*tháng\\s*(\\d{1,2})/u.exec(s);\n    if (m) return { bc, y: +m[1], m: +m[3], d: +m[2] };\n    m = /(\\d{1,6})\\s*(?:năm|[\\-/.])\\s*(\\d{1,2})\\s*(?:tháng|[\\-/.])\\s*(\\d{1,2})/u.exec(s);\n    return m ? { bc, y: +m[1], m: +m[2], d: +m[3] } : null;\n  }\n  function skillFields(inner) {\n    const c = cells(inner);\n    if (c.length < 2 || !c[0]) return null;\n    return c.length === 2 ? { who: c[0], kind: '', name: c[1], years: '', effect: '' } : { who: c[0], kind: c[1], name: c[2] || '', years: c[3] || '', effect: c.slice(4).join('｜') };\n  }\n\n  // Tách thành một chuỗi: text chính văn, story thẻ màn, scene chuyển cảnh, skill thẻ kỹ năng, say đối thoại; cùng một người nói liên tiếp mấy câu, phía sau cont là true\n  function flatParts(text, masked, parts) {\n    const marks = [];\n    TAG_OPEN.lastIndex = 0;\n    for (let m = TAG_OPEN.exec(masked); m; m = TAG_OPEN.exec(masked)) {\n      const tag = m[1].toLowerCase(), from = m.index + m[0].length;\n      const nl = masked.indexOf('\\n', from), lineEnd = nl === -1 ? masked.length : nl;\n      const close = new RegExp(`</${tag}\\\\s*>`, 'iu').exec(masked.slice(from, lineEnd));\n      // Dòng này chưa viết xong, cũng chưa kết thúc: đang viết, tạm giấu đi\n      if (!close && nl === -1) { marks.push({ start: m.index, end: masked.length, part: null }); break; }\n      const innerEnd = close ? from + close.index : lineEnd, end = close ? innerEnd + close[0].length : lineEnd;\n      const inner = text.slice(from, innerEnd).trim();\n      let part = null;\n      if (tag === 'story') { const f = storyFields(inner); if (f.date || f.arc || f.no || f.title) part = { type: 'story', fields: f }; }\n      else if (tag === 'scene') { const c = cells(inner); if (c[0] || c[1]) part = { type: 'scene', place: c[0] || '', time: c.slice(1).join(' ') }; }\n      else { const f = skillFields(inner); if (f) part = { type: 'skill', ...f }; }\n      marks.push({ start: m.index, end, part });\n      TAG_OPEN.lastIndex = end;\n    }\n    let cursor = 0;\n    for (const mark of marks) {\n      textParts(text.slice(cursor, mark.start), masked.slice(cursor, mark.start), parts);\n      if (mark.part) parts.push(mark.part);\n      cursor = mark.end;\n    }\n    textParts(text.slice(cursor), masked.slice(cursor), parts);\n  }\n  const moodKey = (m) => String(m == null ? '' : m).replace(/\\s+/gu, '').toLowerCase();\n  function voiceRanges(text, masked) {\n    const out = [];\n    VOICE_OPEN.lastIndex = 0;\n    for (let m = VOICE_OPEN.exec(masked); m; m = VOICE_OPEN.exec(masked)) {\n      const open = text.slice(m.index, m.index + m[0].length);\n      const attr = (k) => { const r = new RegExp(`\\\\b${k}\\\\s*=\\\\s*(?:\"([^\"]*)\"|'([^']*)'|([^\\\\s\"'>]+))`, 'iu').exec(open); return r ? [r[1], r[2], r[3]].find((x) => x != null).trim() : ''; };\n      const from = m.index + m[0].length;\n      const close = /<\\/inner_voice\\s*>/iu.exec(masked.slice(from));\n      const innerEnd = close ? from + close.index : masked.length, end = close ? innerEnd + close[0].length : masked.length;\n      out.push({ start: m.index, from, innerEnd, end, voice: true, name: attr('name') || attr('role'), mood: attr('mood'), closed: !!close });\n      VOICE_OPEN.lastIndex = end;\n    }\n    return out;\n  }\n  function parse(raw) {\n    const rawStr = String(raw == null ? '' : raw);\n    let text = stripHtmlComments(rawStr), masked = maskCode(text);\n    const cut = pendingCut(masked, rawStr);\n    if (cut !== -1) { text = text.slice(0, cut); masked = masked.slice(0, cut); }\n    const parts = [];\n    let at = 0;\n    const ranges = blockRanges(masked).concat(voiceRanges(text, masked)).sort((a, b) => a.start - b.start);\n    for (const b of ranges) {\n      if (b.start < at) continue;\n      flatParts(text.slice(at, b.start), masked.slice(at, b.start), parts);\n      const inner = text.slice(b.from, b.innerEnd).replace(/^[ \\t]*\\r?\\n/u, '').replace(/\\s+$/u, '');\n      if (!b.voice) {\n        parts.push({ type: 'block', tag: b.tag, attrs: b.attrs || null, inner, closed: b.closed });\n      } else {\n        const body = inner.replace(/^\\$\\{\\s*/u, '').replace(/\\s*\\}$/u, '').trim();\n        if (b.name && (body || !b.closed)) parts.push({ type: 'voice', name: b.name, mood: b.mood, body, closed: b.closed });\n        else flatParts(inner, maskCode(inner), parts);\n      }\n      at = b.end;\n    }\n    flatParts(text.slice(at), masked.slice(at), parts);\n    // Chính văn liền kề gộp thành một đoạn; cùng người nói đổi biểu cảm sẽ hiện lại ảnh đại diện\n    const merged = [];\n    let last = null, lastMood = '';\n    for (const part of parts) {\n      if (part.type === 'text') {\n        if (!part.text) continue;\n        const prev = merged[merged.length - 1];\n        if (prev && prev.type === 'text') prev.text += part.text; else merged.push({ ...part });\n        if (part.text.trim()) last = null;\n      } else if (part.type === 'say') {\n        const k = moodKey(part.mood), same = last === part.name;\n        merged.push({ ...part, cont: same && !(k && k !== lastMood) });\n        lastMood = k || (same ? lastMood : '');\n        last = part.name;\n      } else { merged.push(part); last = null; }\n    }\n    return { parts: merged, cut: cut !== -1 };\n  }\n  // Có tiếp nhận vẽ tầng này không: có thẻ màn, chuyển cảnh, thẻ kỹ năng, <inner_voice>, {tên}, hoặc đang viết dở nửa chừng\n  function has(text) {\n    const rawStr = String(text == null ? '' : text);\n    const value = maskCode(stripHtmlComments(rawStr));\n    if (/<\\/?(?:story|scene|skill)\\s*>/iu.test(value)) return true;\n    if (blockRanges(value).length || /<inner_voice\\b/iu.test(value)) return true;\n    if (value.includes('{') || value.includes('｛')) {\n      INLINE_NAME_RE.lastIndex = 0;\n      for (let m = INLINE_NAME_RE.exec(value); m; m = INLINE_NAME_RE.exec(value)) if (isName(m[1])) return true;\n    }\n    return pendingCut(value, rawStr) !== -1;\n  }\n\n  /* ═══════════════ 3. Nhận diện nhân vật: tên → cùng một người, màu sắc, ảnh đại diện, hồ sơ trong biến ═══════════════ */\n  let cachedFinderKey = '';\n  let cachedFinder = null;\n  const toneHashCache = new Map();\n  const escRe = (s) => s.replace(/[.*+?^${}()|[\\]\\\\]/gu, '\\\\$&');\n\n  function context(env) {\n    const stat = env.stat || null, lib = env.avatars || null;\n    const wk = (stat && (stat['Thời không'] || stat['\\u65f6\\u7a7a'])) || null;\n    const part = (wk && (wk['Phần hiện tại'] || wk['\\u5f53\\u524d\\u90e8'])) || null;\n    const hero = (stat && (stat['Nhân vật chính'] || stat['\\u4e3b\\u89d2'])) || null;\n    const idOf = (name) => (lib && typeof lib.identity === 'function' ? lib.identity(name, part) : String(name).trim());\n    const heroName = (hero && (hero['Họ tên'] || hero['\\u59d3\\u540d'] || hero['Tên'])) || env.userName || null;\n    const heroId = heroName ? idOf(heroName) : null;\n    const userId = env.userName ? idOf(env.userName) : null;\n    const isHeroId = (id) => (!!heroId && id === heroId) || (!!userId && id === userId);\n    const personCache = new Map();\n    const rimCache = new Map();\n    // Hồ sơ trong biến: chính văn viết tên đầy đủ, trong biến có thể ghi biệt danh, thử cả hai bên\n    function person(name) {\n      if (!stat) return null;\n      const key = String(name).trim();\n      if (personCache.has(key)) return personCache.get(key);\n      const tries = [key].concat(lib && typeof lib.alsoKnownAs === 'function' ? lib.alsoKnownAs(key, part) : []);\n      let found = null;\n      for (const n of tries) {\n        if (hero && (hero['Họ tên'] === n || hero['Tên'] === n)) { found = hero; break; }\n        if (stat['Nhân vật'] && stat['Nhân vật'][n]) { found = Object.assign({ \"Họ tên\": n }, stat['Nhân vật'][n]); break; }\n      }\n      personCache.set(key, found);\n      return found;\n    }\n    function tone(name) {\n      const id = idOf(name);\n      if (isHeroId(id)) return 'hero';\n      if (toneHashCache.has(id)) return toneHashCache.get(id);\n      let hash = 2166136261;\n      for (const ch of id) { hash ^= ch.codePointAt(0); hash = Math.imul(hash, 16777619); }\n      const res = String((hash >>> 0) % 8);\n      toneHashCache.set(id, res);\n      return res;\n    }\n    const chosen = env.chosen || {};\n    const avatarCache = new Map();\n    function avatar(name) {\n      /* v1.5.5 avatar guard */\n      const n = String(name).trim();\n      if (avatarCache.has(n)) return avatarCache.get(n);\n      const p = person(n);\n      let canon = null;\n      try { canon = lib && typeof lib.canon === 'function' ? lib.canon(n, part) : null; } catch (_) { canon = null; }\n      const mine = chosen[n] || (canon && chosen[canon]) || (p && chosen[p['Họ tên']]) || null;\n      if (mine && mine.src) { avatarCache.set(n, mine.src); return mine.src; }\n      let hit = null;\n      try {\n        if (lib && typeof lib.pick === 'function') {\n          hit = lib.pick(n, { part, age: p ? p['Tuổi'] : null, choice: mine && mine.pick }) || (p && p['Họ tên'] ? lib.pick(p['Họ tên'], { part, age: p['Tuổi'], choice: mine && mine.pick }) : null);\n        }\n      } catch (_) { hit = null; }\n      const res = (hit && hit.src) ? hit.src : (isHeroId(idOf(n)) ? env.persona || null : null);\n      avatarCache.set(n, res);\n      return res;\n    }\n    // Biểu cảm sai phân: chọn ảnh theo biểu cảm/trang phục, giữ trang phục đang mặc xuyên suốt câu sau\n    const dress = new Map();\n    function look(name, mood, salt) {\n      if (!mood || !lib || typeof lib.expr !== 'function') return null;\n      const n = String(name).trim(), p = person(n), id = idOf(n);\n      let canonName = null;\n      try { canonName = lib.canon ? lib.canon(n, part) : null; } catch (_) { canonName = null; }\n      const mine = chosen[n] || (canonName && chosen[canonName]) || (p && chosen[p['Họ tên']]) || null;\n      const ask = { part, age: p ? p['Tuổi'] : null, choice: mine && mine.pick, active: dress.has(id) ? dress.get(id) : undefined, mood, salt };\n      const hit = lib.expr(n, ask) || (p && p['Họ tên'] && p['Họ tên'] !== n ? lib.expr(p['Họ tên'], ask) : null);\n      if (hit && hit.outfit) dress.set(id, hit.outfit);\n      return hit;\n    }\n    // Vòng ngoài ảnh đại diện: màu hồn hoàn cao nhất của võ hồn người này đang sử dụng; hồn thú theo niên hạn tu vi\n    function rim(name) {\n      const key = String(name).trim();\n      if (rimCache.has(key)) return rimCache.get(key);\n      const p = person(key);\n      let c = null;\n      if (p) {\n        const souls = entries(p['Võ Hồn']).map(([, w]) => w).filter((w) => w && typeof w === 'object');\n        const hasRings = (w) => Array.isArray(w['Hồn hoàn']) && w['Hồn hoàn'].length;\n        const soul = souls.find((w) => w['Đang sử dụng'] && hasRings(w)) || souls.find((w) => hasRings(w));\n        if (soul) c = ringLook(topRing(soul['Hồn hoàn'])).color;\n        else if (p['Niên hạn tu vi']) c = ringLook({ \"Niên hạn\": p['Niên hạn tu vi'], \"Hung thú\": p['Hung thú'] }).color;\n      }\n      rimCache.set(key, c);\n      return c;\n    }\n    function validCall(c,n){const s=String(c==null?'':c).trim();if(!s)return null;if(n&&s.toLowerCase()===String(n).trim().toLowerCase())return null;if(/[|↔→←/]| - /u.test(s))return null;if(/^(?:cậu|tớ|mình|tôi|ta|ngươi|hắn|gã|mụ|nàng|chàng|cô|chú|bác|dì|dượng|mợ|thím|ông|bà|anh|chị|em|bé|ả|thầy|bạn|cha|mẹ|bố|má|con|vợ|chồng|lão sư|sư phụ|sư tôn|sư mẫu|sư bá|sư thúc|sư tổ|sư huynh|sư tỷ|sư đệ|sư muội|đại sư huynh|đại sư tỷ|nhị sư huynh|nhị sư tỷ|tam sư huynh|tam sư tỷ|tiểu sư đệ|tiểu sư muội|huynh trưởng|tiền bối|hậu bối|vãn bối|tiểu bối|lão nhân|lão giả|lão đầu|lão phu|lão hủ|lão gia|lão thái|đại thúc|đại thẩm|thúc thúc|bá phụ|bá mẫu|phụ thân|mẫu thân|dưỡng phụ|dưỡng mẫu|nghĩa phụ|nghĩa mẫu|nhi tử|nữ nhi|phu quân|thê tử|nương tử|trượng phu|chủ thượng|chủ nhân|điện hạ|bệ hạ|giáo viên|thầy giáo|cô giáo|giảng viên|chủ nhiệm|lớp trưởng|đồng học|bạn học|học sinh|học viên|tân sinh|thiếu niên|thiếu nữ|thanh niên|cậu bé|cô bé|đứa bé|đứa trẻ|nhóc|nha đầu|tiểu nha đầu|tiểu cô nương|tiểu gia hỏa|tiểu quái vật)(?=$|[ ,./|()–—:;=-])/iu.test(s))return null;if(/^(?:y|ba|lão|nhỏ|huynh|đệ|tỷ|muội|ca|ca ca|đại ca|nhị ca|tam ca|tứ ca|tỷ tỷ|đại tỷ|nhị tỷ|tam tỷ|đệ đệ|tiểu đệ|muội muội|tiểu muội|thúc|bá|con trai|con gái|con nuôi|cha nuôi|mẹ nuôi|thái tử|hoàng tử|công chúa|giáo hoàng|tông chủ|môn chủ|viện trưởng|phó viện trưởng|trưởng lão|cung phụng|đội trưởng|phó đội trưởng|đoàn trưởng|tháp chủ|phó tháp chủ|điện chủ|thành chủ|các chủ)$/iu.test(s))return null;if(/ (?:lão sư|sư phụ|sư tôn|sư huynh|sư tỷ|sư đệ|sư muội|tiền bối|thúc thúc|đại thúc|đại thẩm|ca ca|tỷ tỷ|đệ đệ|muội muội|phụ thân|mẫu thân|giáo viên|chủ nhiệm|ca|đệ|muội|huynh|thúc)$/iu.test(s))return null;return s;}\n    // Tên có thể tự động nhận diện trong lời kể: cache lại RegExp để không phải biên dịch lại ở mỗi lần render\n    const extraCalls = [];\n    for (const [n, p] of entries(stat && stat['Nhân vật'])) {\n      const c = p && validCall(p['Xưng hô'], n);\n      if (c) extraCalls.push(c);\n    }\n    const charKeys = stat && stat['Nhân vật'] ? Object.keys(stat['Nhân vật']).join('|') : '';\n    const callKeys = extraCalls.join('|');\n    const fKey = `${lib ? '1' : '0'}\\u0000${part || ''}\\u0000${heroName || ''}\\u0000${charKeys}\\u0000${callKeys}`;\n    const finderSig = faceSrcSig(fKey);\n    if (fKey !== cachedFinderKey || !cachedFinder) {\n      const known = new Set(lib && typeof lib.names === 'function' ? lib.names(part) : []);\n      if (heroName) known.add(heroName);\n      for (const [n] of entries(stat && stat['Nhân vật'])) known.add(n);\n      for (const c of extraCalls) known.add(c);\n      const list = [...known].filter((n) => [...n].length >= 2 && !(lib && typeof lib.ambiguous === 'function' && lib.ambiguous(n))).sort((a, b) => b.length - a.length);\n      cachedFinder = new RegExp(INLINE_NAME + (list.length ? '|(' + list.map(escRe).join('|') + ')' : ''), 'gu');\n      cachedFinderKey = fKey;\n    }\n    function shown(name) {\n      const n = String(name == null ? '' : name).trim(), p = person(n), c = p && validCall(p['Xưng hô'], n);\n      if (c && (p['Họ tên'] === n || p['Tên'] === n)) return c;\n      return n;\n    }\n    return { env, stat, lib, part, hero, heroId, isHeroId, idOf, person, shown, tone, avatar, rim, finder: cachedFinder, finderKey: fKey, finderSig, look };\n  }\n\n  // Tô màu toàn bộ tên nhân vật tiếng Việt thay vì chỉ 1 chữ cái đầu tiên, đồng thời giảm số node DOM tạo ra cho mỗi tên\n  function nameGlyphs(name) {\n    const chars = [...String(name == null ? '' : name)];\n    return chars.map((ch) => ({ ch, hi: true }));\n  }\n  function nameTag(name, ctx) {\n    const s = cleanName(name);\n    return h('span', { class: 'dlp-name', 'data-dlp-tone': ctx.tone(s), 'data-id': ctx.idOf(s) }, h('b', { text: s }));\n  }\n\n  /* ═══════════════ 4. Thẻ kỹ năng: tra biến trước, trong biến không có mới dùng phần chính văn viết thêm ═══════════════ */\n  function skillKind(raw) {\n    const s = String(raw || '').replace(/\\s+/gu, ' ').trim();\n    let m = new RegExp('^(?:(.+?)\\\\s*[·・\\\\-—:：]\\\\s*)?(?:hồn kỹ|hồn hoàn kỹ|hồn hoàn|hoàn)\\\\s*(?:thứ\\\\s*)?(' + VI_NUM + ')$', 'iu').exec(s);\n    if (m) { const n = cnNumber(m[2]); return { kind: 'ring', soul: m[1] || null, n, label: `Hồn kỹ thứ ${cnOrdinal(n)}` }; }\n    m = /^(?:(.+?)\\s*[·・\\-—:：]\\s*)?(?:v[õũ] hồn\\s*)?chân thân$/iu.exec(s);\n    if (m) return { kind: 'body', soul: m[1] || null, label: 'Võ Hồn Chân Thân' };\n    if (/hồn cốt/iu.test(s)) return { kind: 'bone', part: (s.replace(/\\s*hồn cốt.*$/iu, '').replace(/[·・\\s]+$/u, '') || s.replace(/^.*?hồn cốt\\s*[·・\\-—:：]?\\s*/iu, '')), label: s || 'Hồn cốt' };\n    if (/Lĩnh vực/iu.test(s)) return { kind: 'domain', label: 'Lĩnh vực' };\n    if (/Dung hợp/iu.test(s)) return { kind: 'fusion', label: 'Võ hồn dung hợp kỹ' };\n    if (/Hồn thú|Thiên phú|魂兽|天赋/iu.test(s)) return { kind: 'beast', label: /Hồn thú|魂兽/iu.test(s) ? 'Hồn thú kỹ' : 'Thiên phú' };\n    if (/Công pháp|Tâm pháp|功法|心法/iu.test(s)) return { kind: 'art', label: 'Công pháp' };\n    if (/Tự sáng tạo|Tuyệt học|Bí kỹ/iu.test(s)) return { kind: 'self', label: 'Tự sáng tạo Hồn kỹ' };\n    if (/Hồn kỹ/iu.test(s)) return { kind: 'ring', soul: null, n: null, label: 'Hồn kỹ' };\n    return { kind: 'other', label: s || 'Kỹ năng' };\n  }\n  const sameName = (a, b) => !!a && !!b && (a === b || a.includes(b) || b.includes(a));\n  function findRing(p, k, name) {\n    const souls = entries(p['Võ Hồn']).filter(([, w]) => w && Array.isArray(w['Hồn hoàn']));\n    const named = k.soul ? souls.filter(([n]) => sameName(n, k.soul)) : [];\n    const pool = named.length ? named : souls.slice().sort((a, b) => (b[1]['Đang sử dụng'] ? 1 : 0) - (a[1]['Đang sử dụng'] ? 1 : 0));\n    const hasSkill = (r, exact) => (r['Hồn kỹ'] || []).find((s) => (exact ? s['Tên gọi'] === name : sameName(s['Tên gọi'], name)));\n    // Tìm \"trên vòng thứ n đúng lúc có hồn kỹ này\" trước, rồi tìm \"trên vòng nào có hồn kỹ này\", cuối cùng mới chỉ lấy theo vòng thứ n\n    for (const exact of [true, false]) {\n      if (k.n) for (const [sn, w] of pool) { const r = w['Hồn hoàn'][k.n - 1]; if (r && hasSkill(r, exact)) return { soul: sn, rings: w['Hồn hoàn'], index: k.n - 1, skill: hasSkill(r, exact) }; }\n      if (name) for (const [sn, w] of pool) { const i = w['Hồn hoàn'].findIndex((r) => hasSkill(r, exact)); if (i !== -1) return { soul: sn, rings: w['Hồn hoàn'], index: i, skill: hasSkill(w['Hồn hoàn'][i], exact) }; }\n    }\n    if (k.n) for (const [sn, w] of pool) if (w['Hồn hoàn'][k.n - 1]) return { soul: sn, rings: w['Hồn hoàn'], index: k.n - 1, skill: null };\n    return null;\n  }\n  // Trả về toàn bộ nội dung cần để vẽ thẻ; loose là true nghĩa là niên hạn hoặc hiệu quả không đến từ biến\n  function resolveSkill(tag, ctx) {\n    const k = skillKind(tag.kind), p = ctx.person(tag.who);\n    const said = yearsOf(tag.years);\n    const out = { who: tag.who, kind: k.kind, label: k.label, name: tag.name, sub: '', look: null, rings: null, index: -1, gold: 0, years: null, beast: '', cost: '', effect: '', extra: '', loose: false, numeral: '' };\n    let hit = false;\n    if (p && k.kind === 'ring') {\n      const f = findRing(p, k, tag.name);\n      if (f) {\n        hit = true;\n        const r = f.rings[f.index];\n        Object.assign(out, { sub: f.soul, rings: f.rings.map(ringLook), index: f.index, look: ringLook(r), beast: r['Hồn thú nguồn gốc'] || (r['Hồn linh'] && r['Hồn linh']['Tên gọi']) || '', label: `Hồn kỹ thứ ${cnOrdinal(f.index + 1)}`, numeral: cnOrdinal(f.index + 1) });\n        if (f.skill) { out.effect = f.skill['Hiệu quả'] || ''; out.cost = f.skill['Tiêu hao'] || ''; if (!out.name) out.name = f.skill['Tên gọi']; }\n      }\n    } else if (p && k.kind === 'body') {\n      const souls = entries(p['Võ Hồn']).filter(([, w]) => w && (w['Hồn hoàn'] || []).length);\n      const f = souls.find(([n]) => k.soul && sameName(n, k.soul)) || souls.find(([n]) => sameName(n, tag.name)) || souls.find(([, w]) => w['Đang sử dụng']) || souls[0];\n      if (f) { hit = true; Object.assign(out, { sub: f[0], rings: f[1]['Hồn hoàn'].map(ringLook), look: ringLook(topRing(f[1]['Hồn hoàn'])) }); }\n    } else if (p && k.kind === 'bone') {\n      const f = entries(p['Hồn cốt']).find(([, b]) => b['Tên gọi'] === tag.name || (b['Kỹ năng'] || []).some((s) => s['Tên gọi'] === tag.name)) || entries(p['Hồn cốt']).find(([part]) => k.part && (sameName(part, k.part) || (k.part === 'Ngoại phụ' && part === 'Ngoại phụ 2')));\n      if (f) {\n        hit = true;\n        const [part, b] = f, sk = (b['Kỹ năng'] || []).find((s) => s['Tên gọi'] === tag.name) || (b['Kỹ năng'] || [])[0];\n        Object.assign(out, { sub: b['Tên gọi'] === out.name ? '' : b['Tên gọi'], label: ((part === 'Ngoại phụ' || part === 'Ngoại phụ 2') ? 'Ngoại phụ hồn cốt' : part + ' hồn cốt'), look: ringLook({ \"Niên hạn\": b['Niên hạn'] }), beast: b['Hồn thú nguồn gốc'] || '', effect: sk ? sk['Hiệu quả'] || '' : '' });\n      }\n    } else if (p && k.kind === 'domain') {\n      const f = entries(p['Lĩnh vực']).find(([n]) => sameName(n, tag.name));\n      if (f) { hit = true; Object.assign(out, { effect: f[1]['Hiệu quả'] || '', extra: f[1]['Tầng bậc'] === 'Thần cấp' ? 'Lĩnh vực thần cấp' : '', look: f[1]['Tầng bậc'] === 'Thần cấp' ? ringLook({ \"Thần cấp\": true }) : null, sub: f[1]['Gia thành môi trường'] || '' }); }\n    } else if (p && k.kind === 'fusion') {\n      const f = entries(p['Dung hợp kỹ']).find(([n]) => sameName(n, tag.name));\n      if (f) { hit = true; Object.assign(out, { effect: f[1]['Hiệu quả'] || '', partners: f[1]['Cộng sự'] || [], extra: f[1]['Độ ăn ý'] != null ? `Độ ăn ý ${f[1]['Độ ăn ý']}%` : '' }); }\n    } else if (p && k.kind === 'self') {\n      const list = entries(p['Tự sáng tạo Hồn kỹ']), f = list.find(([n]) => n === tag.name) || list.find(([n]) => sameName(n, tag.name));\n      if (f) {\n        hit = true;\n        const x = f[1];\n        Object.assign(out, {\n          effect: x['Hiệu quả'] || '',\n          cost: x['Tiêu hao'] || '',\n          sub: x['Chỗ dựa'] || '',\n          limit: x['Hạn chế'] || '',\n          extra: [x['Độ thuần thục'], x['Người sáng tạo'] ? x['Người sáng tạo'] + ' sáng tạo' : ''].filter(Boolean).join(' · '),\n        });\n        if (!out.name) out.name = f[0];\n      }\n    } else if (p && k.kind === 'beast') {\n      const tList = entries(p['Năng lực thiên phú'] || p['\\u5929\\u8d4b\\u80fd\\u529b']);\n      const f = tList.find(([n]) => n === tag.name) || tList.find(([n]) => sameName(n, tag.name));\n      const beastYears = p['Niên hạn tu vi'] || p['\\u4fee\\u4e3a\\u5e74\\u9650'];\n      const race = p['Chủng tộc'] || p['\\u79cd\\u65cf'] || '';\n      if (f) {\n        hit = true;\n        out.effect = f[1]['Hiệu quả'] || f[1]['\\u6548\\u679c'] || '';\n        out.cost = f[1]['Tiêu hao'] || f[1]['\\u6d88\\u8017'] || '';\n        if (!out.name) out.name = f[0];\n        const tArr = Array.isArray(f[1]['Loại hình']) ? f[1]['Loại hình'] : Array.isArray(f[1]['\\u7c7b\\u578b']) ? f[1]['\\u7c7b\\u578b'] : [];\n        if (!beastYears && tArr.length) out.extra = tArr.join(' · ');\n      }\n      if (beastYears) {\n        hit = true;\n        out.look = ringLook({ \"Niên hạn\": beastYears, \"Hung thú\": p['Hung thú'] || p['\\u51f6\\u517d'] });\n        out.sub = race;\n        out.label = 'Hồn thú kỹ';\n      } else {\n        out.label = 'Thiên phú';\n        out.sub = race;\n      }\n    } else if (p && k.kind === 'art') {\n      const aList = entries(p['Công pháp'] || p['\\u529f\\u6cd5']);\n      const f = aList.find(([n]) => n === tag.name) || aList.find(([n]) => sameName(n, tag.name));\n      if (f) {\n        hit = true;\n        const x = f[1] || {};\n        out.effect = x['Giới thiệu'] || x['Hiệu quả'] || x['\\u7b80\\u4ecb'] || x['\\u6548\\u679c'] || '';\n        out.sub = x['Hạng mục'] || x['Loại hình'] || x['\\u7c7b\\u522b'] || '';\n        const lv = x['Số tầng'] != null ? x['Số tầng'] : (x['Tầng số'] != null ? x['Tầng số'] : x['\\u5c42\\u6570']);\n        out.extra = [lv ? (typeof lv === 'number' ? 'Tầng ' + lv : String(lv)) : '', x['Độ thuần thục'] || x['\\u719f\\u7ec3\\u5ea6'] || ''].filter(Boolean).join(' · ');\n        if (!out.name) out.name = f[0];\n      }\n    }\n    if (p && !hit && (k.kind === 'other' || k.kind === 'self')) {\n      const aList = entries(p['Công pháp'] || p['\\u529f\\u6cd5']);\n      const fa = aList.find(([n]) => n === tag.name) || aList.find(([n]) => sameName(n, tag.name));\n      if (fa) {\n        hit = true;\n        const x = fa[1] || {};\n        out.kind = 'art';\n        out.label = 'Công pháp';\n        out.effect = x['Giới thiệu'] || x['Hiệu quả'] || x['\\u7b80\\u4ecb'] || x['\\u6548\\u679c'] || '';\n        out.sub = x['Hạng mục'] || x['Loại hình'] || x['\\u7c7b\\u522b'] || '';\n        const lv = x['Số tầng'] != null ? x['Số tầng'] : (x['Tầng số'] != null ? x['Tầng số'] : x['\\u5c42\\u6570']);\n        out.extra = [lv ? (typeof lv === 'number' ? 'Tầng ' + lv : String(lv)) : '', x['Độ thuần thục'] || x['\\u719f\\u7ec3\\u5ea6'] || ''].filter(Boolean).join(' · ');\n        if (!out.name) out.name = fa[0];\n      } else if (k.kind === 'other') {\n        const tList = entries(p['Năng lực thiên phú'] || p['\\u5929\\u8d4b\\u80fd\\u529b']);\n        const ft = tList.find(([n]) => n === tag.name) || tList.find(([n]) => sameName(n, tag.name));\n        if (ft) {\n          hit = true;\n          const beastYears = p['Niên hạn tu vi'] || p['\\u4fee\\u4e3a\\u5e74\\u9650'];\n          out.kind = 'beast';\n          out.label = beastYears ? 'Hồn thú kỹ' : 'Thiên phú';\n          out.effect = ft[1]['Hiệu quả'] || ft[1]['\\u6548\\u679c'] || '';\n          out.cost = ft[1]['Tiêu hao'] || ft[1]['\\u6d88\\u8017'] || '';\n          out.sub = p['Chủng tộc'] || p['\\u79cd\\u65cf'] || '';\n          if (beastYears) out.look = ringLook({ \"Niên hạn\": beastYears, \"Hung thú\": p['Hung thú'] || p['\\u51f6\\u517d'] });\n          else {\n            const tArr = Array.isArray(ft[1]['Loại hình']) ? ft[1]['Loại hình'] : Array.isArray(ft[1]['\\u7c7b\\u578b']) ? ft[1]['\\u7c7b\\u578b'] : [];\n            if (tArr.length) out.extra = tArr.join(' · ');\n          }\n          if (!out.name) out.name = ft[0];\n        }\n      }\n    }\n    // Những gì trong biến không có thì dùng niên hạn và hiệu quả viết thêm trong chính văn\n    if (!out.look && said) { out.look = ringLook({ \"Niên hạn\": said.years, \"Thần cấp\": said.god }); out.loose = true; }\n    if (!out.effect && tag.effect) { out.effect = tag.effect; out.loose = true; }\n    if (!hit && !out.loose && (tag.years || tag.effect)) out.loose = true;\n    if (out.kind === 'ring' && !out.numeral) { out.numeral = k.n ? cnOrdinal(k.n) : ''; if (!out.rings && out.look) { out.rings = [out.look]; out.index = 0; } }\n    if (out.look) { out.years = out.look.years; out.gold = out.look.gold; }\n    // Nửa còn lại của dung hợp kỹ: màu hồn hoàn cao nhất của võ hồn cộng sự đang sử dụng\n    if (out.kind === 'fusion') {\n      const mine = ctx.rim(tag.who), other = (out.partners || []).map((n) => ctx.rim(n)).find(Boolean);\n      out.pair = [mine, other || mine];\n    }\n    return out;\n  }\n\n  /* ═══════════════ 5. Vẽ: thẻ màn, chuyển cảnh, đối thoại, thẻ kỹ năng ═══════════════ */\n  const PART_MARK = { \"Đấu 1\": 'I', \"Đấu 2\": 'II', \"Thần Giới\": 'Thần', \"Đấu 3\": 'III' };\n  const two = (v) => String(v).padStart(2, '0');\n  function storyCard(fields, ctx, key) {\n    const act = ctx.env.acts && ctx.env.acts.resolve ? ctx.env.acts.resolve({ arc: fields.arc, no: fields.no, title: fields.title, part: ctx.part }) : null;\n    const known = !!(act && act.known);\n    const part = (act && act.part) || ctx.part;\n    const ymd = storyDate(fields.date);\n    const no = known ? act.no : fields.no;\n    const mark = PART_MARK[part] || 'Màn';\n    const t = ctx.env.playAt ? ctx.env.playAt(key) : null;\n    return h('div', { class: 'dlp dlp-story', 'data-known': String(known), 'data-play': t != null ? true : null, style: { '--dlp-t': t != null ? `-${t.toFixed(2)}s` : null } },\n      h('span', { class: 'dlp-st-mark', 'aria-hidden': 'true', 'data-word': mark.length >= 3 ? '1' : null, text: mark }),\n      h('span', { class: 'dlp-st-main' },\n        h('span', { class: 'dlp-st-top' },\n          fields.date ? h('span', { class: 'dlp-st-date', text: ymd ? `Ngày ${two(ymd.d)} tháng ${two(ymd.m)} năm ${ymd.y}${ymd.bc ? ' trước' : ''} Đấu La lịch` : fields.date }) : null,\n          (known ? act.arc : fields.arc) ? h('span', { text: known ? act.arc : fields.arc }) : null),\n        h('strong', { class: 'dlp-st-title', text: (known ? act.title : fields.title) || (no ? `Màn thứ ${cnOrdinal(no)}` : '') })),\n      no ? h('span', { class: 'dlp-st-no' },\n        h('span', { class: 'dlp-st-no-lbl' }, h('b', { text: `Màn thứ ${cnOrdinal(no)}` }), known ? h('small', { text: 'Thiên này' }) : null),\n        known ? h('span', { class: 'dlp-st-no-dig' }, h('em', { text: two(act.at) }), h('span', { text: '/' + two(act.of) })) : null) : null,\n      h('i', { class: 'dlp-st-div', 'aria-hidden': 'true' }));\n  }\n  function sceneLine(part) {\n    return h('div', { class: 'dlp dlp-scene' },\n      h('i', { class: 'dlp-sc-rule', 'aria-hidden': 'true' }),\n      h('span', { class: 'dlp-sc-tag' }, h('span', { class: 'dlp-sr', text: 'Chuyển cảnh: ' }), part.place ? h('b', { text: part.place }) : null, part.time ? h('small', { text: part.time }) : null),\n      h('i', { class: 'dlp-sc-rule', 'aria-hidden': 'true' }));\n  }\n  function faceSrcSig(src) {\n    if (!src) return '';\n    const s = String(src);\n    const n = s.length;\n    let h1 = 2166136261;\n    if (n <= 128) {\n      for (let i = 0; i < n; i += 1) { h1 ^= s.charCodeAt(i); h1 = Math.imul(h1, 16777619); }\n    } else {\n      for (let i = 0; i < 64; i += 1) { h1 ^= s.charCodeAt(i); h1 = Math.imul(h1, 16777619); }\n      const mid = n >> 1;\n      for (let i = mid - 32; i < mid + 32; i += 1) { h1 ^= s.charCodeAt(i); h1 = Math.imul(h1, 16777619); }\n      for (let i = n - 64; i < n; i += 1) { h1 ^= s.charCodeAt(i); h1 = Math.imul(h1, 16777619); }\n    }\n    return `${n}:${(h1 >>> 0).toString(36)}`;\n  }\n  function face(name, ctx, dispName, expr) {\n    const rawName = String(name || '').trim();\n    const label = String(dispName || rawName || '?').trim();\n    const p = typeof ctx.person === 'function' ? ctx.person(rawName) : null;\n    const canonName = ctx.lib && typeof ctx.lib.canon === 'function' ? ctx.lib.canon(rawName, ctx.part) : null;\n    const keyName = canonName || (p && p['Họ tên']) || (ctx.idOf ? ctx.idOf(rawName) : rawName) || label;\n    const src = (expr && expr.src) || ctx.avatar(name), rim = ctx.rim(name);\n    const glyph = () => [h('i', { class: 'dlp-face-ring', 'aria-hidden': 'true' }), h('b', { text: ([...label].find((ch) => !SEP.test(ch)) || '?').toUpperCase() })];\n    const inner = h('span', { class: 'dlp-face-in' });\n    if (!src) add(inner, glyph());\n    else {\n      const img = h('img', { src, alt: '', decoding: 'async', draggable: 'false' });\n      img.addEventListener('error', () => inner.replaceChildren(...glyph()), { once: true });\n      inner.append(img);\n    }\n    const el = h('span', {\n      class: 'dlp-face',\n      role: 'button',\n      tabindex: '0',\n      title: 'Bấm để xem ảnh nhân vật',\n      'aria-label': 'Xem ảnh ' + label,\n      'data-dl-face': '1',\n      'data-dl-face-name': label,\n      'data-dl-face-key': keyName,\n      'data-dl-face-raw': rawName,\n      'data-dl-face-part': ctx.part || '',\n      'data-dl-face-rim': rim || '',\n      'data-dl-face-tone': ctx.tone ? ctx.tone(rawName) : '',\n      'data-dl-face-expr': (expr && expr.src) || null,\n      style: { '--dlp-rim': rim },\n    },\n    inner,\n    h('span', { class: 'dlp-face-ticks', 'aria-hidden': 'true' }, h('i'), h('i'), h('i'), h('i')));\n    el.__dlFaceSig = faceSrcSig(src);\n    el.__dlFaceRim = rim || '';\n    return el;\n  }\n  function sayRow(part, ctx) {\n    const me = ctx.isHeroId ? ctx.isHeroId(ctx.idOf(part.name)) : (!!ctx.heroId && ctx.idOf(part.name) === ctx.heroId);\n    const disp = ctx.shown ? ctx.shown(part.name) : part.name;\n    const expr = part.mood && ctx.look ? ctx.look(part.name, part.mood, part.speech) : null;\n    const tone = ctx.tone(part.name);\n    const faceTarget = disp !== part.name && ctx.avatar(disp) ? disp : part.name;\n    const faceSrc = part.cont ? '' : ((expr && expr.src) || ctx.avatar(faceTarget) || '');\n    const faceSig = faceSrc ? faceSrcSig(faceSrc) : '';\n    const faceRim = part.cont ? '' : (ctx.rim(faceTarget) || '');\n    const sayKey = `${part.name}|${disp}|${me ? '1' : '0'}|${part.cont ? '1' : '0'}|${tone}|${faceRim}|${part.mood || ''}|${faceSig}`;\n    const dlKey = `say:p9:${sayKey}:${part.closed ? '1' : '0'}:${part.speech}`;\n    const reused = part.closed && ctx.env && ctx.env.reuse ? ctx.env.reuse.get(dlKey) : null;\n    if (reused) {\n      const stub = document.createElement('div');\n      stub.className = 'dlp dlp-say';\n      stub.__dlSayKey = sayKey;\n      stub.__dlKey = dlKey;\n      stub.__dlReuse = reused;\n      return stub;\n    }\n    const faceEl = part.cont ? h('span', { class: 'dlp-gap', 'aria-hidden': 'true' }) : face(faceTarget, ctx, disp, expr);\n    const bubble = h('p', { class: 'dlp-bubble' },\n      h('i', { class: 'dlp-say-bar', 'aria-hidden': 'true' }),\n      part.speech,\n      part.closed ? null : h('i', { class: 'dlp-caret', 'aria-hidden': 'true' }),\n      h('i', { class: 'dlp-say-ul', 'aria-hidden': 'true' }));\n    decorateNames(bubble, ctx);\n    const row = h('div', { class: 'dlp dlp-say', 'data-side': me ? 'me' : 'them', 'data-cont': part.cont || null, 'data-dlp-tone': tone, 'data-mood': part.mood || null },\n      faceEl,\n      h('div', { class: 'dlp-col' },\n        part.cont ? h('span', { class: 'dlp-sr', text: disp + ': ' }) : nameTag(disp, ctx),\n        bubble));\n    row.__dlSayKey = sayKey;\n    row.__dlKey = dlKey;\n    return row;\n  }\n  function voiceCard(part, ctx) {\n    const disp = ctx.shown ? ctx.shown(part.name) : part.name;\n    const expr = part.mood && ctx.look ? ctx.look(part.name, part.mood, part.body) : null;\n    const tone = ctx.tone(part.name);\n    const faceTarget = disp !== part.name && ctx.avatar(disp) ? disp : part.name;\n    const faceSrc = (expr && expr.src) || ctx.avatar(faceTarget) || '';\n    const faceSig = faceSrc ? faceSrcSig(faceSrc) : '';\n    const faceRim = ctx.rim(faceTarget) || '';\n    const vKey = `voice:p9:${part.name}|${disp}|${tone}|${faceRim}|${part.mood || ''}|${faceSig}|${part.closed ? '1' : '0'}:${part.body}`;\n    const reused = part.closed && ctx.env && ctx.env.reuse ? ctx.env.reuse.get(vKey) : null;\n    if (reused) {\n      const stub = document.createElement('details');\n      stub.className = 'dlp dlp-voice';\n      stub.__dlKey = vKey;\n      stub.__dlReuse = reused;\n      return stub;\n    }\n    const faceEl = face(faceTarget, ctx, disp, expr);\n    const paras = part.body.split(/\\n+/u).map((t) => t.trim()).filter(Boolean);\n    const bodyEl = h('div', { class: 'dlp-vo-b' }, paras.map((t) => { const p = h('p', { text: t }); decorateNames(p, ctx); return p; }), part.closed ? null : h('i', { class: 'dlp-caret', 'aria-hidden': 'true' }));\n    const el = h('details', { class: 'dlp dlp-voice', 'data-dlp-tone': tone, 'data-mood': part.mood || null },\n      h('summary', { class: 'dlp-vo-h' }, faceEl,\n        h('span', { class: 'dlp-vo-dots', 'aria-hidden': 'true' }, h('i'), h('i'), h('i')),\n        h('span', { class: 'dlp-vo-t' }, nameTag(disp, ctx), h('small', { text: ' · Tâm thanh' }))),\n      bodyEl);\n    el.__dlKey = vKey;\n    return el;\n  }\n\n  function ivoryWreathSvg() {\n    const s = sv('svg', { class: 'dlp-sk-wreath', viewBox: '0 0 80 80', 'aria-hidden': 'true' });\n    const g = sv('g', { fill: 'none', stroke: 'var(--dlp-rcv)', 'stroke-width': 1.25, opacity: .82 });\n    g.append(\n      sv('circle', { cx: 40, cy: 40, r: 30, opacity: .45 }),\n      sv('circle', { cx: 40, cy: 40, r: 25, 'stroke-dasharray': '3 3', opacity: .55 }),\n    );\n    for (let i = 0; i < 8; i++) {\n      g.appendChild(sv('ellipse', { cx: 40, cy: 40, rx: 31, ry: 21, transform: `rotate(${i * 22.5} 40 40)`, opacity: i % 2 ? .32 : .55 }));\n    }\n    s.appendChild(g);\n    return s;\n  }\n  const SKILL_GLYPH = { domain: 'Vực', bone: 'Cốt', body: 'Chân', fusion: 'Dung', self: 'Tự', beast: 'Thú', art: 'Công', other: 'Kỹ' };\n  function skillGlyphOf(info) {\n    if (info.kind === 'ring') {\n      const m = /\\d+/u.exec(String(info.numeral || ''));\n      if (m) return m[0];\n      return info.numeral ? String(info.numeral).slice(0, 4) : 'Kỹ';\n    }\n    if (info.kind === 'beast' && info.label === 'Thiên phú') return 'Phú';\n    return SKILL_GLYPH[info.kind] || 'Kỹ';\n  }\n  function skillCard(part, ctx, key) {\n    const info = resolveSkill(part, ctx);\n    const look = info.look;\n    const color = look && look.color ? look.color : info.kind === 'fusion' && info.pair && info.pair[0] ? info.pair[0] : (info.kind === 'self' || info.kind === 'art' || (info.kind === 'beast' && !look)) && typeof ctx.rim === 'function' ? ctx.rim(info.who) || null : null;\n    const t = ctx.env.playAt ? ctx.env.playAt(key) : null;\n    const meta = [];\n    if (info.kind === 'body' && info.rings) {\n      meta.push(h('span', { class: 'dlp-sk-dot', 'aria-hidden': 'true' }), h('b', { text: `${info.rings.length} hồn hoàn` }));\n      if (info.years != null) meta.push(h('span', { text: 'Cao nhất ' + fmtYears(info.years) }));\n    } else if (look && look.color) {\n      meta.push(h('span', { class: 'dlp-sk-dot', 'aria-hidden': 'true' }));\n      const what = info.kind === 'ring' ? ' hồn hoàn' : info.kind === 'bone' ? ' hồn cốt' : info.kind === 'beast' ? ' tu vi' : '';\n      meta.push(h('b', { text: look.band + what }));\n      if (info.years != null) meta.push(h('span', { text: fmtYears(info.years) }));\n    }\n    if (info.beast) meta.push(h('span', { text: info.beast }));\n    if (info.gold && info.kind !== 'body') meta.push(h('span', { text: `Vân vàng ${info.gold} đạo` }));\n    if (info.partners && info.partners.length) meta.push(h('span', {}, 'Cộng sự ', info.partners.map((n, i) => [i ? ', ' : '', nameTag(n, ctx)])));\n    if (info.extra) meta.push(h('span', { text: info.extra }));\n    if (info.cost) meta.push(h('span', { text: 'Tiêu hao ' + info.cost }));\n    if (info.limit) meta.push(h('span', { text: 'Hạn chế ' + info.limit }));\n    if (info.kind !== 'ring' && info.kind !== 'bone' && info.kind !== 'body' && info.sub && info.kind !== 'beast' && info.kind !== 'art') meta.push(h('span', { text: (info.kind === 'domain' ? 'Cộng thêm môi trường: ' : info.kind === 'self' ? 'Chỗ dựa: ' : '') + info.sub }));\n    if (info.loose) meta.push(h('span', { class: 'dlp-sk-loose', title: 'Niên hạn hoặc hiệu quả của thẻ này lấy từ chính văn, chưa được ghi lại trong biến', text: 'Chưa lưu hồ sơ' }));\n    return h('div', {\n      class: 'dlp dlp-skill', 'data-kind': info.kind, 'data-dark': look && look.dark ? true : null,\n      'data-play': t != null ? true : null, 'data-dlp-tone': ctx.tone(info.who),\n      style: { '--dlp-rc': color, '--dlp-t': t != null ? `-${t.toFixed(2)}s` : null },\n    },\n    h('i', { class: 'dlp-sk-rule', 'aria-hidden': 'true' }),\n    h('span', { class: 'dlp-sk-em', 'aria-hidden': 'true' },\n      h('span', { class: 'dlp-sk-box' },\n        ivoryWreathSvg(),\n        h('span', { class: 'dlp-sk-corners' }, h('i'), h('i'), h('i'), h('i')),\n        h('span', { class: 'dlp-sk-glyph', 'data-g': (() => { const g = skillGlyphOf(info); return /^\\d+$/u.test(g) ? null : g.length >= 3 ? 'long' : 'med'; })(), text: skillGlyphOf(info) }))),\n    h('div', { class: 'dlp-sk-body' },\n      h('div', { class: 'dlp-sk-top' }, nameTag(info.who, ctx),\n        (info.kind === 'ring' || info.kind === 'body' || info.kind === 'bone' || info.kind === 'beast' || info.kind === 'art') && info.sub ? h('span', { text: info.sub }) : null,\n        h('b', { class: 'dlp-sk-kind', text: info.label })),\n      h('strong', { class: 'dlp-sk-name', text: info.name || info.label }),\n      meta.length ? h('div', { class: 'dlp-sk-meta' }, meta) : null,\n      info.effect ? h('p', { class: 'dlp-sk-fx', text: info.effect }) : null),\n    h('i', { class: 'dlp-sk-sweep', 'aria-hidden': 'true' }));\n  }\n\n/* ── Định dạng mã điều khiển § (tương thích preset Liwe) ── */\n  const FX_CODES = new Set(['c', 'h', 'b', 's', 't', 'i', 'l', 'm', 'g', 'k', 'p', 'w', 'f', 'r', 'o', 'n']);\n  const FX_SKIP = 'code, pre, textarea, script, style, .dlp-fx-tip';\n  function renderFxSegment(text, allowSpecial) {\n    const str = String(text == null ? '' : text);\n    if (!str.includes('§')) return [document.createTextNode(str)];\n    const tokenRe = /§([a-zA-Z])(?:#([0-9a-fA-F]{6}|[0-9a-fA-F]{3}(?![0-9a-fA-F])))?/gu;\n    const stack = [{ code: null, color: null, nodes: [] }];\n    let cursor = 0;\n    const pushText = (s) => { if (s) stack[stack.length - 1].nodes.push(document.createTextNode(s)); };\n    const makeWave = (nodes) => {\n      let wi = 0;\n      const out = [];\n      for (const n of nodes) {\n        if (n.nodeType === 3) {\n          for (const ch of n.nodeValue) {\n            if (ch === ' ' || ch === '\\t' || ch === '\\n') out.push(document.createTextNode(ch));\n            else out.push(h('span', { class: 'dlp-fx-wc', style: { '--wi': String(wi++) }, text: ch }));\n          }\n        } else out.push(n);\n      }\n      return out;\n    };\n    const buildFrame = (fr) => {\n      const code = fr.code;\n      if (code === 'n' && allowSpecial) {\n        const rawText = fr.nodes.map((n) => n.textContent || '').join('');\n        const bar = rawText.indexOf('|');\n        if (bar !== -1) {\n          const labelStr = rawText.slice(0, bar);\n          const tipStr = rawText.slice(bar + 1).replace(/\\\\n/g, '\\n');\n          const tipEl = h('span', { class: 'dlp-fx-tip' }, ...renderFxSegment(tipStr, false));\n          const wrap = h('span', { class: 'dlp-fx dlp-fx-n', tabindex: '0', style: fr.color ? { color: '#' + fr.color } : null }, ...renderFxSegment(labelStr, false), tipEl);\n          wrap.addEventListener('click', (ev) => { ev.stopPropagation(); wrap.classList.toggle('is-open'); });\n          return wrap;\n        }\n      }\n      const cls = 'dlp-fx dlp-fx-' + code;\n      const attrs = { class: cls, style: fr.color ? { color: '#' + fr.color } : null };\n      const kids = code === 'w' ? makeWave(fr.nodes) : fr.nodes;\n      const el = h('span', attrs, ...kids);\n      if (code === 'o') {\n        el.addEventListener('click', (ev) => { ev.stopPropagation(); el.classList.toggle('is-open'); });\n      }\n      return el;\n    };\n    let m;\n    while ((m = tokenRe.exec(str))) {\n      const code = m[1].toLowerCase();\n      const color = m[2] || null;\n      if (!FX_CODES.has(code)) continue;\n      if (!allowSpecial && (code === 'o' || code === 'n')) continue;\n      pushText(str.slice(cursor, m.index));\n      cursor = tokenRe.lastIndex;\n      let matchIdx = -1;\n      if (!color) {\n        for (let i = stack.length - 1; i >= 1; i--) {\n          if (stack[i].code === code) { matchIdx = i; break; }\n        }\n      }\n      if (matchIdx !== -1) {\n        while (stack.length - 1 >= matchIdx) {\n          const fr = stack.pop();\n          stack[stack.length - 1].nodes.push(buildFrame(fr));\n        }\n      } else {\n        stack.push({ code, color, nodes: [] });\n      }\n    }\n    pushText(str.slice(cursor));\n    while (stack.length > 1) {\n      const fr = stack.pop();\n      stack[stack.length - 1].nodes.push(buildFrame(fr));\n    }\n    return stack[0].nodes;\n  }\n  function decorateSectionCodes(root) {\n    if (!root) return;\n    const walker = document.createTreeWalker(root, 4);\n    const hits = [];\n    for (let node = walker.nextNode(); node; node = walker.nextNode()) {\n      const val = node.nodeValue;\n      if (!val || !val.includes('§')) continue;\n      const p = node.parentElement;\n      if (p && p.closest && p.closest(FX_SKIP)) continue;\n      if (p && p.closest && p.closest('.dlp') && !p.closest('.dlp-bubble, .dlp-sk-fx')) continue;\n      hits.push(node);\n    }\n    for (const node of hits) {\n      const pieces = renderFxSegment(node.nodeValue, true);\n      if (pieces.length) node.replaceWith(...pieces);\n    }\n  }\n\n  // Tô màu tên người trong chính văn (bỏ qua nút bấm ngoài & vùng nhắc st-chatu8)\n  const EXT_SKIP_SEL = 'button, .TH-render, [class*=\"custom-\"], .image-tag-button, .st-chatu8-image-button, .st-chatu8-image-span, .st-chatu8-image-container, .st-chatu8-collapse-wrapper, [data-chatu8-managed]';\n  const NAME_SKIP = `code, pre, textarea, script, style, details, summary, ${EXT_SKIP_SEL}, .dlp-name, .dlp-fx-tip, .dlp-ctrl`;\n  function decorateNames(root, ctx) {\n    decorateSectionCodes(root);\n    const imgRe = chatu8TagPattern();\n    const walker = document.createTreeWalker(root, 4);\n    const hits = [];\n    for (let node = walker.nextNode(); node; node = walker.nextNode()) {\n      const val = node.nodeValue;\n      if (!val || !val.trim()) continue;\n      if (val.includes('DLPSLOT')) continue;\n      const p = node.parentElement;\n      if (p && p.closest) {\n        if (p.closest(NAME_SKIP)) continue;\n        if (p.closest('.dlp') && !p.closest('.dlp-bubble, .dlp-sk-fx')) continue;\n      }\n      hits.push(node);\n    }\n    for (const node of hits) {\n      const text = node.nodeValue;\n      const skipRanges = [];\n      imgRe.lastIndex = 0;\n      for (let im = imgRe.exec(text); im; im = imgRe.exec(text)) skipRanges.push([im.index, im.index + im[0].length]);\n      ctx.finder.lastIndex = 0;\n      let m = ctx.finder.exec(text);\n      if (!m) continue;\n      const pieces = [];\n      let cursor = 0;\n      for (; m; m = ctx.finder.exec(text)) {\n        const name = (m[1] != null ? m[1] : m[2] || '').trim();\n        if (!name || (m[1] != null && !isName(name))) continue;\n        const ms = m.index, me = ms + m[0].length;\n        if (skipRanges.some(([s, e]) => ms < e && me > s)) continue;\n        if (ms > cursor) pieces.push(text.slice(cursor, ms));\n        pieces.push(nameTag(name, ctx));\n        cursor = me;\n      }\n      if (!pieces.length) continue;\n      if (cursor < text.length) pieces.push(text.slice(cursor));\n      node.replaceWith(...pieces);\n    }\n  }\n  function markLeadParagraphs(holder) {\n    const imgRe = chatu8TagPattern();\n    let wantLead = true;\n    for (const node of [...holder.children]) {\n      if (node.classList && (node.classList.contains('dlp-story') || node.classList.contains('dlp-skill') || node.classList.contains('dlp-scene') || node.classList.contains('dlp-qy-blk') || node.classList.contains('dlp-block'))) {\n        wantLead = true;\n        continue;\n      }\n      if (node.classList && (node.classList.contains('dlp-say') || node.classList.contains('dlp-voice') || node.classList.contains('TH-render'))) {\n        wantLead = false;\n        continue;\n      }\n      if (wantLead && node.tagName === 'P' && !node.classList.contains('dlp') && !node.closest(EXT_SKIP_SEL) && !node.querySelector(EXT_SKIP_SEL)) {\n        const txt = (node.textContent || '').trim();\n        imgRe.lastIndex = 0;\n        if (txt.length >= 12 && /^\\p{L}/u.test(txt) && !imgRe.test(txt)) {\n          node.classList.add('dlp-lead');\n          if (node.__dlKey) node.__dlKey += ':lead';\n          wantLead = false;\n        }\n      }\n    }\n  }\n  const expandParas = (s) => String(s || '').replace(/```[\\s\\S]*?(?:```|(?![\\s\\S]))|(\\r?\\n)(?!\\r?\\n)(?![ \\t]*(?:[-*+>]|\\d+\\.|[|#`~]))/gu, (m, nl) => (nl ? '\\n\\n' : m));\n  // Cache đoạn văn đã định dạng + tô màu để khi streaming đoạn mới không phải chạy lại Showdown/DOMPurify cho các đoạn cũ phía trên\n  const textPartCache = new Map();\n  function formatTextPartRaw(expanded, env, ctx, noCache) {\n    if (!expanded.trim()) return [];\n    if (!noCache) {\n      const key = `${ctx.finderKey || ''}\\u0000${expanded}`;\n      const cached = textPartCache.get(key);\n      if (cached) return cached.map((n) => { const c = n.cloneNode(true); c.__dlKey = n.__dlKey; return c; });\n    }\n    const box = document.createElement('div');\n    box.innerHTML = env.format ? env.format(expanded, noCache) : expanded;\n    decorateNames(box, ctx);\n    const nodes = [...box.childNodes].filter((n) => n.nodeType !== 3 || n.nodeValue.trim());\n    nodes.forEach((n, idx) => { n.__dlKey = `txt:p9:${ctx.finderSig || ''}:${expanded}:${idx}`; });\n    if (!noCache) {\n      const key = `${ctx.finderKey || ''}\\u0000${expanded}`;\n      if (textPartCache.size > 250) {\n        const firstKey = textPartCache.keys().next().value;\n        textPartCache.delete(firstKey);\n      }\n      textPartCache.set(key, nodes.map((n) => { const c = n.cloneNode(true); c.__dlKey = n.__dlKey; return c; }));\n    }\n    return nodes;\n  }\n  function formatTextPart(rawText, env, ctx, noCache) {\n    const expanded = expandParas(rawText);\n    if (!expanded.trim()) return [];\n    if (noCache && !expanded.includes('```')) {\n      const m = /^([\\s\\S]*)\\r?\\n[ \\t]*\\r?\\n([\\s\\S]+)$/u.exec(expanded);\n      if (m && m[1].trim()) {\n        return formatTextPartRaw(m[1], env, ctx, false).concat(formatTextPartRaw(m[2], env, ctx, true));\n      }\n    }\n    return formatTextPartRaw(expanded, env, ctx, noCache);\n  }\n  // Một phản hồi → một nhóm nút. Tách riêng từng khối văn bản và phần tử Đấu La giúp cache từng đoạn O(1) khi đang streaming\n\n  function blockEl(part, env, ctx, key) {\n    const table = blockTable(), spec = table && table.get(part.tag);\n    const decorate = (node) => decorateNames(node, ctx);\n    const sub = (text) => build(String(text == null ? '' : text), env);\n    if (spec && typeof spec.render === 'function') {\n      try {\n        const res = spec.render(part, {\n          h, sv, sub, env, ctx, key, add, decorate,\n          playAt: env && env.playAt ? () => env.playAt(key) : () => null,\n          text: (s) => formatTextPart(s, env, ctx),\n          look: ringLook,\n          luckNote: luckNoteLookup,\n        });\n        const attrSig = part.attrs ? JSON.stringify(part.attrs) : '';\n        if (res && res.nodeType) {\n          res.__dlKey = `block:${key}:${part.closed ? '1' : '0'}:${attrSig}:${part.inner}`;\n          return res;\n        }\n      } catch (e) { console.error('[DLProse] render block error', part.tag, e); }\n    }\n    const attrSig = part.attrs ? JSON.stringify(part.attrs) : '';\n    const plain = h('div', { class: 'dlp dlp-block', 'data-tag': part.tag }, sub(part.inner));\n    plain.__dlKey = `block:${key}:${part.closed ? '1' : '0'}:${attrSig}:${part.inner}`;\n    return plain;\n  }\n\n  function build(text, env) {\n    const ctx = context(env || {});\n    const { parts } = parse(text);\n    const holder = document.createElement('div');\n    let skills = 0, stories = 0, blocksSeen = 0;\n    const floor = env && env.floor != null ? env.floor : '';\n    for (let pi = 0; pi < parts.length; pi += 1) {\n      const part = parts[pi];\n      const isTailStreaming = !!(env && env.streaming && pi === parts.length - 1);\n      if (part.type === 'text') {\n        if (part.text && part.text.trim()) holder.append(...formatTextPart(part.text, env, ctx, isTailStreaming));\n        continue;\n      }\n      let el;\n      if (part.type === 'story') {\n        el = storyCard(part.fields, ctx, `${floor}:st${stories++}`);\n        el.__dlKey = `story:${part.fields.date}|${part.fields.arc}|${part.fields.no}|${part.fields.title}`;\n      } else if (part.type === 'scene') {\n        el = sceneLine(part);\n        el.__dlKey = `scene:${part.place}|${part.time}`;\n      } else if (part.type === 'skill') {\n        const skKey = `${floor}:${skills++}:${part.who}:${part.name}`;\n        el = skillCard(part, ctx, skKey);\n        const fxEl = el.querySelector && el.querySelector('.dlp-sk-fx');\n        if (fxEl) decorateNames(fxEl, ctx);\n        el.__dlKey = `skill:${skKey}:${part.kind}:${part.years}:${part.effect}`;\n      } else if (part.type === 'block') {\n        el = blockEl(part, env, ctx, `${floor}:b${blocksSeen++}:${part.tag}`);\n      } else if (part.type === 'voice') {\n        el = voiceCard(part, ctx);\n      } else {\n        el = sayRow(part, ctx);\n      }\n      holder.append(el);\n    }\n    markLeadParagraphs(holder);\n    if (env && env.streaming) {\n      const last = holder.lastElementChild;\n      if (last && last.tagName === 'P' && !last.classList.contains('dlp') && !last.querySelector('.dlp-caret')) {\n        last.append(h('i', { class: 'dlp-caret', 'aria-hidden': 'true' }));\n        if (last.__dlKey) last.__dlKey += ':caret';\n      }\n    }\n    return [...holder.childNodes];\n  }\n\n  /* ═══════════════ 6. Trang trí nền cuộn tranh & Bảng Aa góc trên phải ═══════════════ */\n  let ornUid = 0;\n  function createOrnaments() {\n    const gid = 'dlp-pg-' + (++ornUid);\n    const ivoryAstro = (cls) => sv('svg', { class: cls, viewBox: '0 0 160 160', 'aria-hidden': 'true' },\n      sv('g', { fill: 'none', stroke: '#B89352', 'stroke-width': .9 },\n        sv('circle', { cx: 80, cy: 80, r: 66 }), sv('circle', { cx: 80, cy: 80, r: 52, 'stroke-dasharray': '2 4' }),\n        sv('circle', { cx: 80, cy: 80, r: 34 }),\n        sv('line', { x1: 80, y1: 6, x2: 80, y2: 154, opacity: .6 }),\n        sv('line', { x1: 6, y1: 80, x2: 154, y2: 80, opacity: .6 }),\n        sv('path', { d: 'M80 28 L85 75 L132 80 L85 85 L80 132 L75 85 L28 80 L75 75 Z', fill: 'rgba(184,147,82,.10)' })));\n    const seal = sv('svg', { class: 'dlp-orn-seal', viewBox: '0 0 36 36', 'aria-hidden': 'true' },\n      sv('rect', { x: 2, y: 2, width: 32, height: 32, rx: 3, fill: 'none', stroke: '#B8473C', 'stroke-width': 1.8 }),\n      sv('text', { x: 18, y: 22, 'text-anchor': 'middle', fill: '#B8473C', 'font-size': 11, 'font-family': 'Noto Serif, Georgia, serif', 'font-weight': 700, text: 'ĐL' }));\n    const p1 = sv('svg', { class: 'dlp-orn-p1', viewBox: '0 0 300 220', 'aria-hidden': 'true' },\n      sv('defs', null,\n        sv('linearGradient', { id: gid, x1: 0, y1: 0, x2: 1, y2: 1 },\n          sv('stop', { offset: '0%', 'stop-color': '#5EC8FF', 'stop-opacity': '.34' }),\n          sv('stop', { offset: '50%', 'stop-color': '#A682FF', 'stop-opacity': '.14' }),\n          sv('stop', { offset: '100%', 'stop-color': '#F278A8', 'stop-opacity': '.04' }))),\n      sv('polygon', { points: '120,0 300,0 240,128', fill: `url(#${gid})`, stroke: 'rgba(150,210,255,.26)', 'stroke-width': .8 }),\n      sv('polygon', { points: '220,30 300,90 265,215 170,130', fill: 'rgba(166,130,255,.07)', stroke: 'rgba(242,120,168,.24)', 'stroke-width': .8 }),\n      sv('polygon', { points: '250,0 300,0 300,82', fill: 'rgba(95,228,196,.12)', stroke: 'rgba(255,255,255,.2)', 'stroke-width': .6 }));\n    const p2 = sv('svg', { class: 'dlp-orn-p2', viewBox: '0 0 240 190', 'aria-hidden': 'true' },\n      sv('polygon', { points: '240,30 240,190 90,190 165,98', fill: 'rgba(94,200,255,.07)', stroke: 'rgba(140,210,255,.22)', 'stroke-width': .8 }),\n      sv('polygon', { points: '140,190 240,118 240,190', fill: 'rgba(242,198,109,.06)', stroke: 'rgba(242,198,109,.2)', 'stroke-width': .7 }));\n    const p3 = sv('svg', { class: 'dlp-orn-p3', viewBox: '0 0 110 160', 'aria-hidden': 'true' },\n      sv('polygon', { points: '0,16 74,78 0,144', fill: 'rgba(166,130,255,.06)', stroke: 'rgba(166,130,255,.22)', 'stroke-width': .8 }));\n    return h('div', { class: 'dlp-orn', 'aria-hidden': 'true' },\n      h('div', { class: 'dlp-orn-ivory' }, ivoryAstro('dlp-orn-tr'), ivoryAstro('dlp-orn-bl'), seal),\n      h('div', { class: 'dlp-orn-prism' }, p1, p2, p3));\n  }\n\n  const OWNER_TOKEN = {};\n  let openKey = null;\n  function createPopover() {\n    const themeBtns = [\n      ['ivory', 'Giấy Ngà', '#EFE5CE'],\n      ['minimal', 'Tối Giản', '#FFFFFF'],\n      ['prism', 'Lăng Kính', '#161E30'],\n      ['classic', 'Cổ điển', 'conic-gradient(from 45deg,#F2EDE1 0 90deg,#55C7DC 90deg 180deg,#6FE3C4 180deg 270deg,#E6C873 270deg 360deg)'],\n    ].map(([k, lbl, sw]) => h('button', { type: 'button', 'data-dlp-act': 'theme', 'data-k': k }, h('i', { class: 'dlp-cp-sw', style: { background: sw } }), lbl));\n\n    const bgBtns = [\n      ['card', 'Nền cuộn tranh'],\n      ['native', 'Nền gốc'],\n    ].map(([k, lbl]) => h('button', { type: 'button', 'data-dlp-act': 'bg', 'data-bg': k }, lbl));\n\n    const fsLabel = h('b', { 'data-dlp-fs-lbl': '1', text: '15px' });\n    const fsSlider = h('input', { type: 'range', 'data-dlp-act': 'fs-range', min: '13', max: '20', step: '1', value: '15', 'aria-label': 'Cỡ chữ chính văn' });\n    const fsMinus = h('button', { type: 'button', 'data-dlp-act': 'fs-dec', 'aria-label': 'Giảm cỡ chữ' }, 'A-');\n    const fsPlus = h('button', { type: 'button', 'data-dlp-act': 'fs-inc', 'aria-label': 'Tăng cỡ chữ' }, 'A+');\n\n    const avLabel = h('b', { 'data-dlp-av-lbl': '1', text: '64px' });\n    const avSlider = h('input', { type: 'range', 'data-dlp-act': 'av-range', min: '40', max: '96', step: '2', value: '64', 'aria-label': 'Cỡ ảnh đại diện' });\n    const avMinus = h('button', { type: 'button', 'data-dlp-act': 'av-dec', 'aria-label': 'Thu nhỏ ảnh đại diện' }, '−');\n    const avPlus = h('button', { type: 'button', 'data-dlp-act': 'av-inc', 'aria-label': 'Phóng to ảnh đại diện' }, '+');\n\n    const fontBtns = [\n      ['native', 'Mặc định'],\n      ['serif', 'Có chân'],\n      ['sans', 'Không chân'],\n      ['kai', 'Thư pháp'],\n    ].map(([k, lbl]) => h('button', { type: 'button', 'data-dlp-act': 'font', 'data-k': k }, lbl));\n\n    const motionBtns = [\n      ['full', 'Đầy đủ'],\n      ['reduced', 'Giảm nhẹ'],\n      ['off', 'Tắt'],\n    ].map(([k, lbl]) => h('button', { type: 'button', 'data-dlp-act': 'motion', 'data-k': k }, lbl));\n\n    const sayStyleBtns = [\n      ['editorial', 'Sách vở không khung'],\n      ['classic', 'Bong bóng cổ điển'],\n    ].map(([k, lbl]) => h('button', { type: 'button', 'data-dlp-act': 'say-style', 'data-k': k }, lbl));\n\n    const quoteBtns = [\n      ['single', 'Ngoặc đơn'],\n      ['double', 'Ngoặc kép'],\n      ['off', 'Tắt'],\n    ].map(([k, lbl]) => h('button', { type: 'button', 'data-dlp-act': 'quote', 'data-k': k }, lbl));\n\n    const heroBtns = [\n      ['left', 'Chính bên trái'],\n      ['right', 'Chính bên phải'],\n    ].map(([k, lbl]) => h('button', { type: 'button', 'data-dlp-act': 'hero-align', 'data-k': k }, lbl));\n\n    return h('div', { class: 'dlp-ctrl-pop', role: 'dialog', 'aria-label': 'Cài đặt giao diện chính văn' },\n      h('div', { class: 'dlp-cp-row' }, h('div', { class: 'dlp-cp-hd' }, h('span', { text: 'Chủ đề chính văn' })), h('div', { class: 'dlp-cp-seg dlp-cp-seg--4' }, themeBtns)),\n      h('div', { class: 'dlp-cp-row' }, h('div', { class: 'dlp-cp-hd' }, h('span', { text: 'Nền chính văn' })), h('div', { class: 'dlp-cp-seg dlp-cp-seg--2' }, bgBtns)),\n      h('div', { class: 'dlp-cp-row' }, h('div', { class: 'dlp-cp-hd' }, h('span', { text: 'Kiểu lời thoại' })), h('div', { class: 'dlp-cp-seg dlp-cp-seg--2' }, sayStyleBtns)),\n      h('div', { class: 'dlp-cp-row' }, h('div', { class: 'dlp-cp-hd' }, h('span', { text: 'Cỡ chữ đọc' }), fsLabel), h('div', { class: 'dlp-cp-size' }, fsMinus, fsSlider, fsPlus)),\n      h('div', { class: 'dlp-cp-row' }, h('div', { class: 'dlp-cp-hd' }, h('span', { text: 'Cỡ ảnh đại diện' }), avLabel), h('div', { class: 'dlp-cp-size' }, avMinus, avSlider, avPlus)),\n      h('div', { class: 'dlp-cp-row' }, h('div', { class: 'dlp-cp-hd' }, h('span', { text: 'Ngoặc lời thoại' })), h('div', { class: 'dlp-cp-seg' }, quoteBtns)),\n      h('div', { class: 'dlp-cp-row' }, h('div', { class: 'dlp-cp-hd' }, h('span', { text: 'Hướng đối thoại' })), h('div', { class: 'dlp-cp-seg dlp-cp-seg--2' }, heroBtns)),\n      h('div', { class: 'dlp-cp-row' }, h('div', { class: 'dlp-cp-hd' }, h('span', { text: 'Phông chữ' })), h('div', { class: 'dlp-cp-seg dlp-cp-seg--4' }, fontBtns)),\n      h('div', { class: 'dlp-cp-row' }, h('div', { class: 'dlp-cp-hd' }, h('span', { text: 'Hiệu ứng nhẹ' })), h('div', { class: 'dlp-cp-seg' }, motionBtns)));\n  }\n  function closeAllPopovers(except) {\n    if (!except) openKey = null;\n    if (typeof document === 'undefined') return;\n    for (const c of document.querySelectorAll('.dlp-ctrl.open')) {\n      if (c === except) continue;\n      c.classList.remove('open');\n      const b = c.querySelector('.dlp-ctrl-btn');\n      if (b) b.setAttribute('aria-expanded', 'false');\n      const pop = c.querySelector(':scope > .dlp-ctrl-pop');\n      if (pop) pop.remove();\n      const box = c.closest('[data-dlp-theme]');\n      if (box && box !== document.documentElement) delete box.dataset.dlpOpen;\n    }\n  }\n  function openToolbar(wrap, prefs) {\n    if (!wrap) return;\n    closeAllPopovers(wrap);\n    if (!wrap.querySelector(':scope > .dlp-ctrl-pop')) wrap.append(createPopover());\n    wrap.classList.add('open');\n    const b = wrap.querySelector('.dlp-ctrl-btn');\n    if (b) b.setAttribute('aria-expanded', 'true');\n    const box = wrap.closest('[data-dlp-theme]');\n    if (box && box !== document.documentElement) box.dataset.dlpOpen = '1';\n    openKey = box && box.dataset ? box.dataset.dlpKey || null : null;\n    syncToolbarDom(wrap, prefs || getPrefs());\n  }\n  function bindDocEvents() {\n    if (typeof document === 'undefined' || !document || typeof document.addEventListener !== 'function' || typeof window === 'undefined' || !window) return;\n    if (window.__DL_PROSE_CLOSE__) {\n      if (window.__DL_PROSE_CLOSE__.owner === OWNER_TOKEN) return;\n      try { if (typeof window.__DL_PROSE_CLOSE__.off === 'function') window.__DL_PROSE_CLOSE__.off(); } catch (_) { /* ignore */ }\n    }\n    const targetEl = (e) => (e && e.target ? (e.target.nodeType === 1 ? e.target : e.target.parentElement) : null);\n    const onClick = (e) => {\n      const t = targetEl(e);\n      if (!t || !t.closest) { closeAllPopovers(null); return; }\n      const toggleBtn = t.closest('.dlp-ctrl-btn');\n      if (toggleBtn) {\n        const wrap = toggleBtn.closest('.dlp-ctrl');\n        if (!wrap) return;\n        e.preventDefault();\n        e.stopPropagation();\n        if (wrap.classList.contains('open')) closeAllPopovers(null);\n        else openToolbar(wrap, getPrefs());\n        return;\n      }\n      const actBtn = t.closest('.dlp-ctrl-pop button[data-dlp-act]');\n      if (actBtn) {\n        e.preventDefault();\n        e.stopPropagation();\n        const act = actBtn.dataset.dlpAct;\n        if (act === 'theme' && actBtn.dataset.k) setPrefs({ theme: actBtn.dataset.k });\n        else if (act === 'bg') setPrefs({ nativeBg: actBtn.dataset.bg === 'native' });\n        else if (act === 'font' && actBtn.dataset.k) setPrefs({ font: actBtn.dataset.k });\n        else if (act === 'motion' && actBtn.dataset.k) setPrefs({ motion: actBtn.dataset.k });\n        else if (act === 'say-style' && actBtn.dataset.k) setPrefs({ sayStyle: actBtn.dataset.k });\n        else if (act === 'quote' && actBtn.dataset.k) setPrefs({ quote: actBtn.dataset.k });\n        else if (act === 'hero-align' && actBtn.dataset.k) setPrefs({ heroAlign: actBtn.dataset.k });\n        else if (act === 'fs-dec') setPrefs({ fontSize: getPrefs().fontSize - 1 });\n        else if (act === 'fs-inc') setPrefs({ fontSize: getPrefs().fontSize + 1 });\n        else if (act === 'av-dec') setPrefs({ avatarSize: getPrefs().avatarSize - 4 });\n        else if (act === 'av-inc') setPrefs({ avatarSize: getPrefs().avatarSize + 4 });\n        return;\n      }\n      if (t.closest('.dlp-ctrl')) return;\n      closeAllPopovers(null);\n    };\n    const onRange = (e) => {\n      const t = targetEl(e);\n      if (!t || !t.matches) return;\n      if (t.matches('.dlp-ctrl-pop input[data-dlp-act=\"fs-range\"]')) setPrefs({ fontSize: Number(t.value) });\n      else if (t.matches('.dlp-ctrl-pop input[data-dlp-act=\"av-range\"]')) setPrefs({ avatarSize: Number(t.value) });\n    };\n    const onKey = (e) => { if (e.key === 'Escape') closeAllPopovers(null); };\n    document.addEventListener('click', onClick, true);\n    document.addEventListener('input', onRange, true);\n    document.addEventListener('change', onRange, true);\n    document.addEventListener('keydown', onKey);\n    window.__DL_PROSE_CLOSE__ = {\n      owner: OWNER_TOKEN,\n      off() {\n        document.removeEventListener('click', onClick, true);\n        document.removeEventListener('input', onRange, true);\n        document.removeEventListener('change', onRange, true);\n        document.removeEventListener('keydown', onKey);\n        if (window.__DL_PROSE_CLOSE__ && window.__DL_PROSE_CLOSE__.owner === OWNER_TOKEN) delete window.__DL_PROSE_CLOSE__;\n      },\n    };\n  }\n  bindDocEvents();\n\n  function createToolbar() {\n    bindDocEvents();\n    return h('div', { class: 'dlp-ctrl' },\n      h('button', {\n        type: 'button', class: 'dlp-ctrl-btn', 'data-dlp-act': 'toggle', 'aria-haspopup': 'dialog', 'aria-expanded': 'false',\n        title: 'Cài đặt giao diện chính văn (Chủ đề · Nền · Cỡ chữ · Ảnh đại diện · Phông chữ · Hiệu ứng)',\n      }, h('i', { class: 'dlp-ctrl-dot', 'aria-hidden': 'true' }), 'Aa'));\n  }\n\n  function look(el, o) {\n    if (!el) return;\n    if (!o) {\n      delete el.__dlLookSig; delete el.__dlLookReady;\n      delete el.dataset.dlpTheme; delete el.dataset.dlpClassic; delete el.dataset.dlpMotion; delete el.dataset.dlpSurface; delete el.dataset.dlpHost; delete el.dataset.dlpFont; delete el.dataset.dlpBg; delete el.dataset.dlpOpen; delete el.dataset.dlpQuote; delete el.dataset.dlpHero; delete el.dataset.dlpSay; delete el.dataset.dlpFb;\n      el.style.removeProperty('--dlp-fs');\n      el.style.removeProperty('--dlp-av');\n      const orn = el.querySelector(':scope > .dlp-orn'); if (orn) orn.remove();\n      const ctrl = el.querySelector(':scope > .dlp-ctrl'); if (ctrl) ctrl.remove();\n      return;\n    }\n    const p = normPrefs(Object.assign(getPrefs(), o));\n    const isClassic = p.theme === 'classic';\n    const classicKey = isClassic ? resolveClassicTheme(o.classicTheme) : '';\n    const hostSurf = (o.hostSurface === 'dark' || o.hostSurface === 'light') ? o.hostSurface : detectNativeSurface();\n    const surf = (isClassic || p.nativeBg)\n      ? ((o.surface === 'dark' || o.surface === 'light') ? o.surface : hostSurf)\n      : (p.theme === 'prism' ? 'dark' : 'light');\n    const lookSig = `${p.theme}|${classicKey}|${p.font}|${p.motion}|${p.sayStyle}|${o.fbTheme || ''}|${p.quote}|${p.heroAlign}|${surf}|${hostSurf}|${p.nativeBg ? 1 : 0}|${p.fontSize}|${p.avatarSize}`;\n    if (\n      el.__dlLookSig === lookSig &&\n      el.dataset.dlpTheme === p.theme &&\n      el.__dlLookReady === true &&\n      (!openKey || el.dataset.dlpKey !== openKey) &&\n      typeof document !== 'undefined' &&\n      document.documentElement.dataset.dlpRoot === p.theme &&\n      el.firstElementChild &&\n      el.firstElementChild.classList.contains('dlp-orn')\n    ) {\n      return;\n    }\n    if (el.dataset.dlpTheme !== p.theme) el.dataset.dlpTheme = p.theme;\n    if (isClassic) { if (el.dataset.dlpClassic !== classicKey) el.dataset.dlpClassic = classicKey; }\n    else if (el.dataset.dlpClassic != null) delete el.dataset.dlpClassic;\n    if (el.dataset.dlpFont !== p.font) el.dataset.dlpFont = p.font;\n    if (el.dataset.dlpMotion !== p.motion) el.dataset.dlpMotion = p.motion;\n    if (el.dataset.dlpQuote !== p.quote) el.dataset.dlpQuote = p.quote;\n    if (el.dataset.dlpHero !== p.heroAlign) el.dataset.dlpHero = p.heroAlign;\n    if (el.dataset.dlpSay !== p.sayStyle) el.dataset.dlpSay = p.sayStyle;\n    if (o.fbTheme && el.dataset.dlpFb !== o.fbTheme) el.dataset.dlpFb = o.fbTheme;\n    if (el.dataset.dlpSurface !== surf) el.dataset.dlpSurface = surf;\n    if (el.dataset.dlpHost !== hostSurf) el.dataset.dlpHost = hostSurf;\n    if (!isClassic && p.nativeBg) { if (el.dataset.dlpBg !== 'native') el.dataset.dlpBg = 'native'; }\n    else if (el.dataset.dlpBg != null) delete el.dataset.dlpBg;\n    const fsVal = p.fontSize + 'px', avVal = p.avatarSize + 'px';\n    if (el.style.getPropertyValue('--dlp-fs') !== fsVal) el.style.setProperty('--dlp-fs', fsVal);\n    if (el.style.getPropertyValue('--dlp-av') !== avVal) el.style.setProperty('--dlp-av', avVal);\n    if (typeof document !== 'undefined') {\n      if (document.documentElement.dataset.dlpRoot !== p.theme) document.documentElement.dataset.dlpRoot = p.theme;\n      if (isClassic) { if (document.documentElement.dataset.dlpClassic !== classicKey) document.documentElement.dataset.dlpClassic = classicKey; }\n      else if (document.documentElement.dataset.dlpClassic != null) delete document.documentElement.dataset.dlpClassic;\n      if (document.documentElement.dataset.dlpHost !== hostSurf) document.documentElement.dataset.dlpHost = hostSurf;\n      if (!isClassic && p.nativeBg) { if (document.documentElement.dataset.dlpBg !== 'native') document.documentElement.dataset.dlpBg = 'native'; }\n      else if (document.documentElement.dataset.dlpBg != null) delete document.documentElement.dataset.dlpBg;\n      if (!el.querySelector(':scope > .dlp-orn')) el.prepend(createOrnaments());\n      let ctrl = el.querySelector(':scope > .dlp-ctrl');\n      if (!ctrl) {\n        ctrl = createToolbar();\n        el.append(ctrl);\n        if (openKey && el.dataset.dlpKey === openKey) openToolbar(ctrl, p);\n      } else if (ctrl.classList.contains('open')) syncToolbarDom(ctrl, p);\n      el.__dlLookSig = lookSig;\n      el.__dlLookReady = true;\n    }\n  }\n  const themeOf = () => getPrefs().theme;\n  function detach() {\n    if (typeof window !== 'undefined' && window.__DL_PROSE_CLOSE__ && typeof window.__DL_PROSE_CLOSE__.off === 'function') {\n      window.__DL_PROSE_CLOSE__.off();\n    }\n    openKey = null;\n  }\n\n  window.DLProse = {\n    build, has, look, getPrefs, setPrefs, detach, THEMES, SAY_STYLES, BUB_THEMES, fallbackBubbleTheme, themeOf,\n    pure: { parse, nameGlyphs, cnNumber, yearsOf, fmtYears, ringLook, skillKind, resolveSkill, context, storyFields, luckNote: luckNoteLookup, blockTable, qyEnded, normPrefs, resolveClassicTheme, CLASSIC_THEMES, fallbackBubbleTheme },\n  };\n})();";
const DL_ACTS = [["Đấu 1","Thánh Hồn Thôn Thiên",["Tuyệt nhai chuyển sinh gió mưa nhập thế","Giáo hoàng đổi ngôi bốn tộc lưu lạc","Oán cũ Phong Hào và ám độc hoàng thất","Thiếu niên thí luyện song hồn sơ tỉnh"]],["Đấu 1","Nặc Đinh Thiên",["Bái sư kết bạn cùng bước vào hồn đồ","Phụ thân gửi con huynh muội nhận nhau","Sáu năm học tập và dòng chảy ngầm các phương"]],["Đấu 1","Quái Vật Học Viện Thiên",["Tác Thác giao phong vượt ải nhập học","Kiêu ngạo chạm trán trận đấu hồn đầu tiên"]],["Đấu 1","Tinh Đấu Sâm Lâm Thiên",["Xúc xích thăng cấp tranh đoạt hoàn rắn","Đuổi muội săn nhện ngoại cốt sơ sinh"]],["Đấu 1","Tác Thác Đấu Hồn Thiên",["Mang nặng gánh chung cùng trải khổ luyện","Thất Quái đeo mặt nạ nghênh chiến Hoàng Đấu","Sư môn trùng phùng mưu tính viễn hành"]],["Đấu 1","Thiên Đấu Học Viện Thiên",["Biệt viện viễn hành hoàng thành bị đuổi","Độc cốc cầu sinh sư trưởng tới cứu","Nửa năm trị độc mang thảo trở về","Cửu Bảo kinh tông Lực Vương bại trận","Hắc chùy nhận chủ ám khí định ước","Đêm trăng gửi tình săn hồn khởi hành","Độc trận dụ thú vạn năm nhập hoàn"]],["Đấu 1","Tinh Anh Đại Sái Thiên",["Khai mạc dương oai kết giao Thái tử","Đoàn khống phá giáp Tàn Mộng bày phục","Hồn cốt giữ bí mật lại thắng Sí Hỏa","Nhìn thấu huyễn trận vòng loại xuất tuyến","Nhu kỹ khai ngộ trận đầu thăng cấp","Phượng Hoàng dương oai Lôi Đình khổ chiến","Hắc chùy phá phong tới thành gặp tập kích"]],["Đấu 1","Võ Hồn Thành Chung Kết Thiên",["Tử cục Tinh La Thất Quái cùng phá","Ba cường tranh tiên chân thân phá cục","Nghịch chuyển đoạt quán thân phận kinh biến"]],["Đấu 1","Sát Lục Chi Đô Thiên",["Ly biệt nhập cốc phong hồn rèn luyện","Thác đứt hoàng tỉnh bước vào Sát Đô","Trăm thắng kết minh lại xông huyết lộ","Huyết hồ trở về Nguyệt Hiên tẩy tâm","Săn hồn tái khởi về cốc biết thân thế"]],["Đấu 1","Hạo Thiên Quy Lai Thiên",["Trả cốt quy tông thiết tỏa lập ước","Năm năm trùng phùng tông môn kinh biến","Chôn cốt lập thệ đơn thân tìm Vũ","Song Vương mắc kẹt huyết tế cứu ái nhân","Phục sinh có vọng về trường gặp thầy"]],["Đấu 1","Dị Giới Đường Môn Thiên",["Nhận lại người yêu Đường Môn lập chí","Viễn phó bốn tộc Ngự tộc nhập Đường","Cậu ông nhận thân Phá thương hợp lưu","Bạn cũ tranh viện chỉnh bị thu mua","Thần Tượng nhập Đường mang bảo về thành","Bệnh đế nguy kịch nhìn thấu Thái tử","Hộ đế phá vây loạn quân diệt vong","Cùng ra hải đảo giao phó tông môn","Trước mẫu thân đính hôn bái sư nhận bảo","Tây hành gặp sói đặt chân Hải Thành"]],["Đấu 1","Hải Thần Đảo Thiên",["Thử nước chuẩn bị ra khơi hải tặc dẫn kình","Thất lạc được cứu hải đảo trùng phùng","Từ biệt Cát Tường lên đảo nhận khảo","Cửu Khảo giáng lâm sơ thám thần giai","Khổ tu thần hoàn đột phá sắp tới","Hợp lực lên đỉnh lại đón Hoàn Hải","Biển cá mập luyện chiến Phượng Hoàng thất thủ","Phá hải thông quan sóng dữ rèn thể","Cá mập kình huyết chiến Hải Quang sơ thành","Tích lực chuẩn bị chiến Thất Trụ khai cuộc","Thất Trụ liên chiến nhân ngư bày cục","Chùy rồng định ước tế tư sát cục","Mượn lực thoát thân Thần Kích nhận chủ"]],["Đấu 1","Phục Sinh Quy Lai Thiên",["Đế quốc biến cục Sát Vương nhận thân","Song Vương hiến tế Tiểu Vũ quy hồn","Hai nơi quyết biệt phụ mẫu phục sinh","Trở lại tông môn minh oan cho cha"]],["Đấu 1","Gia Lăng Quan Thánh Chiến Thiên",["Đế sư về quân mưu giữ lương đạo","Chặn lương phá địch đại quân thắng trận đầu","Bị thương đẩy lui địch lại mưu công quan","Phá cửa gặp viện chùy cha cứu quân","Đình binh cầu thần Thiên Sứ truyền thừa","Tổ tế thành thần trong rừng săn hoàn","Nuốt nhện săn kiến Thiên Sứ chặn đường","Nổ hoàn đánh cược Quan Âm phá thần","Nhật kiếm truy sát bờ biển trùng phùng","Khổ chiến Ma Kình hoàn thành Bát Khảo","Thương tiếc tổ tế bước vào thần điện","Thất tình trải hết Hải Thần tái hiện","Bờ biển thần chiến song phụ trợ được chọn","Chín hoàn quy tề Thiên Sứ giữ quan","Hải Thần lâm quân Thất Quái phá quan","Thần chiến phá địch mưa biển thu hàng","La Sát phản kích Hải Thần bỏ mình","Thần hồn bế tu song thần cùng tồn tại","Bốn ước đình chiến thôn cũ lưu danh"]],["Thần Giới","Thần Khu Ám Dũng Thiên",["Ủy viên tranh chấp Lân nhi báo hỷ","Cổ bảo mật mưu nửa năm tĩnh lặng","Nguyên Tội tập kích chư thần bị vây","Bạch Hổ phá phong giao chìa hộ thê"]],["Thần Giới","Thần Cấm Cầu Viện Thiên",["Thần khu khuếch trương lẻn vào cấm địa","Băng Hỏa phá chướng cha con trùng phùng","Tu La tỉnh thần sư tôn xuất sơn","Sinh Mệnh rơi lệ nguyên tố quy tâm"]],["Thần Giới","Cổ Bảo Thần Chiến Thiên",["Cổ bảo đối đầu phu thê quyết liệt","Nguyên Tội thần phạt hóa khải tử chiến","Hạo Đông tam tuyệt nhiên hồn nhất kích","Chuyện cũ ôn tồn Lân nhi phá phong"]],["Thần Giới","Thất Quái Quyết Thắng Thiên",["Thất Quái trùng tụ Sinh Mệnh chúc phúc","Tu La huyết kiếm Thực Thần kinh thế","Hải Thần trấn địch Phá Hoại phản công","Điểm xám thành kiếp chúng thần đồng chu"]],["Thần Giới","Sáng Thế Tống Tử Thiên",["Song Vương quy nguyên sáng thế hộ giới","Kim Long phá kén Tu La dụ địch","Tam Giới Thẩm Phán thần hạch rót nhi","Mười tám huyết phong Thần Giới viễn độn"]],["Đấu 3","Ngạo Lai Đồng Niên Thiên",["Ngân thú phá hồ dẫn chúng ra rừng","Đốt hạch tuẫn thê phong tu giữ mạng","Na Nhi để lại mặt dây rời nhà huynh tìm khắp"]],["Đấu 3","Đông Hải Nhập Học Thiên",["Độc thân tới Đông Hải vào lớp năm","Cổ Nguyệt vào lớp ba bạn hợp luyện","Quyền phá tiền phong trận đầu thắng lớp bốn","Nửa giờ thiên rèn mượn vật liệu đón Long quan"]],["Đấu 3","Đông Hải Linh Ban Thiên",["Lên lớp lập Linh Ban ký ở lại trường","Ưng kích chọc đàn chim dẫn đầu rút lui","Ba tháng hợp luyện mài thành tiểu đội","Cổ Nguyệt dụ mâu phá Băng Trượng","Hai người chọn Đường Môn Cổ Nguyệt từ chối lời mời","Bạch kiếm phá Ma Viên lỡ lấy linh","Tới Thiên Hải ngủ dậy phá mười bảy","Không phục thua ăn tự sáng tạo đại ăn","Liên thắng mài công cùng lập chí Đấu khải","Chiêu đao nhập quân thua mãi vẫn chiến","Cầu giữ không thành biết phải buông tay"]],["Đấu 3","Tân Sinh Đấu Khải Thiên",["Rời biển đi xe lần đầu tới Sử Thành","Kim trảo đỡ lưỡi cõng bạn qua cửa","Tinh tỏa hạ chùy khéo thắng thủy tinh","Chịu hướng Thái Lão nhận lỗi","Bán rèn đổi cơm kết giao Nguyên Ân","Ám liêm truy trảm lộ địch bốn hoàn","Bốn nghề hợp lớp chia nhóm cân bằng","Mượn thuốc phá mở phong ấn thứ ba","Đền sắt lộ huy hiệu dẫn tới giám ngân","Phá tuyết đuổi gấu giữ địch nghỉ ngơi","Tam dung cùng luyện bận tới trăng tròn","Tạ Giải lấy thương đổi liêm đẩy lui địch","Từ trong đúc titan sáng sinh giành thắng lợi"]],["Đấu 3","Thập Thành Lịch Luyện Thiên",["Vét sạch tài nguyên mỗi người ra cửa","Nhận ra sư bá xin quy ra tiền","Gánh trách nhiệm thầy mời cơm tỏ lòng","Nhét giấy triệt thế lập chiến trận","Khỏi bệnh kiên trì quay lại đoàn tàu","Xung đột riêng tư làm tổn thương Ân Tạ"]],["Đấu 3","Vượt Cấp Bị Giáp Thiên",["Nghe Lam tỉnh lại đền ơn hộ mệnh","Nguyện ước thủ hộ bước vào Đấu Hồn","Thánh Tượng thử tài kích trường cung","Huyết chùy trấn ác linh thắng trận","Được phép toàn tài ngày đêm mưu chiến","Lên đường lưu luyến Nguyệt hỏi thích"]],["Đấu 3","Tinh La Hải Hành Thiên",["Giao ca lưu luyến tới Hải Thành","Bái sư khổ hải bốn mươi tám ngày","Thăm tông chủ nói lạnh gửi ngân cầu"]],["Đấu 3","Tinh La Thiên Tài Thiên",["Hỏi giết không tin cười đùa gặp Điện hạ","Giả ngây đúp kích phá huynh muội","Bốc trúng Hồ Vương cược linh vật vạn năm","Xích đu nhớ huynh vẫn cầu mạnh tự giữ","Giảng bản nguyên kim ngân chỉ ép Sơn Long","Bỏ tích né lưng phá Ảnh Vương chung cục","Nhường trận giữ sức liên tiếp tiến Song Long Quyết","Đè nén một tuần bù đủ giáp Tinh Ngân","Địa Ngục Ma Ảnh hợp Thái Tản quật hổ"]],["Đấu 3","Long Cốc Táng Cốt Thiên",["Long Cốc kết bạn tìm mộ rồng","Ngân Long nứt cốc giữ người chôn cốt","Chôn rồng xong nhận quần hồn hồi tặng"]],["Đấu 3","Long Thương Nhân Duyên Thiên",["Về trường kịp dự Hải Thần Duyên","Ảnh phân bốn hái vẫn chưa thấy Nguyên Ân","Hai bạn cầu ái Vũ Ti Đóa đều từ chối","Hai nữ tỏ tình đều từ chối Na Nhi mở lời"]],["Đấu 3","Bắc Hải Ma Đảo Thiên",["Huyết vụ thu toàn giáp nhất tự cuối cùng thành bộ","Hoàng Thảo thông đảo Kim Lão ban tạo hóa","Trọng áp trói dơi Bá Vương Viêm đốt sạch","Bốn ngày đi xe bàn lại Thất Quái hợp luyện","Đơn độc xông toái khí vào trước Sinh Mệnh Cốc","Vượt biển ngầm đào địa đạo quân đoàn","Lão ma vén sử giải thích quy củ"]],["Đấu 3","Thánh Thành Vẫn Lạc Thiên",["Thánh Linh nổ thành Mặc Vũ tuẫn chức","Rống đứt oán lưu phá Khô Lâu","Long huyết tửu phá chín phong song tuần","Cổ Nguyệt chấn thuộc hạ từ chối hợp mưu","Dưới đất giữ học một năm không rời","Long mộng thấy tai tỉnh tạ di tặng","Trà lâu mật hội lại thăm Băng Hỏa","Song Long hộ Cúc cùng chia dược lực"]],["Đấu 3","Huyết Thần Tòng Quân Thiên",["Vạn dặm tây hành đêm cát nương tựa","Phá cách phong Úy nhập chức Đặc Cần","Nghe triều gấp rút Huyết Tâm tiếp phòng"]],["Đấu 3","Chiến Võng Phá Uyên Thiên",["Tháp nghị giải mới mở rộng thanh thế","Đứng yên thử thương phá giáp thắng đầu","Tam tiêu khốn giáp triệu rồng giành thắng","Hứa thăng Thượng tá thử Bạch Kim Thương","Mượn quyền rèn thân liên thắng vào vòng trong","Cà phê tỏ tình từ chối giữ mộng sai","Xem phim nhận mạnh cà phê hẹn địch","Đền vé dừng mạng gia cố đổi khoang","Tam linh hợp trận đoạt song quán","Cửu tà bạo khởi tập kích Huyết Thần","Giả hình tuyết trói ép tiếng cầu cứu"]],["Đấu 3","Minh Đô Quy Tụ Thiên",["Long Nguyệt đổi xe lẻn vào Minh Đô","Trở về gặp hai thầy hứa hẹn kế nghiệp thợ rèn","Đao hồn tỉnh Kim chín hoàn tôn chủ","Vô Tình từ chủ cùng đẩy Vũ Lân","Bảy mươi ức đấu giá được Băng Tâm","Nhịp tim giải vây kim ngân phản khống"]],["Đấu 3","Thiên Hải Phong Bạo Thiên",["Gió biển thoái thác thẳng thắn mong nhà","Tiếc tài thúc nghị hai quân luân phiên"]],["Đấu 3","Đấu Linh Cứu Thân Thiên",["Ngàn linh lặn biển bí mật tới Đấu Linh","Huyết Long mất khống Trấn Ngục hủy tháp","Lúc biệt để phương vén không phải con ruột"]],["Đấu 3","Ngũ Thần Chi Quyết Thiên",["Mặt cười đón chủ hẹn đêm thử tay","Từ chối liên hôn khó lấy tình đổi nước","Kẻ bại giữ ước lật kèo thắng kính trọng","Nhã cùng đi bộ Tinh cược giữ lời","Thánh Linh vượt hạn một đời chúc con","Giữ ước giao hàng vào cung tiễn biệt"]],["Đấu 3","Quy Hải Phục Viện Thiên",["Sớm từ biệt Tinh La tàu ngầm trở về","Hoàn cha phong lôi chín hoàn thành thật","Nghị hội định tội phong cửa chặn cảng","Nửa tháng dựng lồng cựu học sinh tụ lực"]],["Đấu 3","Ngân Long Chiêu Thân Thiên",["Mượn nghi thức trao kế chiêu thân","Ba chùy thị phạm độ kiếp thiếu một","Hộ vượn chấn búa nghiệm đài sinh tử","Hắc giáp diễn lại nhận chứng chỉ bát cấp","Tuần hoàn khai chiến thú đài thu khách","Ba ngày trầm tư thất thải nhập hải","Thần Kích nhớ bóng chứng thân nhận nhau","Vòng cuối phá bài Long Hoàng thương địch","Long lệ thông linh nhận thác phục tộc"]],["Đấu 3","Thái Tản Ma Tai Thiên",["Trù bị phòng hồ chia đường rời Minh","Huyết chủng hộ linh đặt trước dụ giết","Bản nguyên long văn thăng cấp Siêu Đấu"]],["Đấu 3","Song Viện Tranh Phong Thiên",["Hậu thưởng chiêu tân ngầm đặt phong áp","Dương Mộc Tam Điệp Trảm thắng Thị Huyết","Cứng chống Chuẩn Thần Cổ Thụ hộ hoàn"]],["Đấu 3","Chiến Điện Thủ Pháo Thiên",["Quyết lấy Thiên Quốc liên Đường trù viện","Kiếp lôi rửa chết kích khống thoát vây","Quyền lui binh lính càn mượn loạn thoát thân","Bốn giáp đối cược hai trăm tấn vàng","Mười tám Động Thiên tháp địch đặt phục","Vạn chùy tự nhiên thiên rèn sinh linh","Con gái khuyên dừng giết Ma Hoàng tát mặt"]],["Đấu 3","Cực Bắc Khổ Chiến Thiên",["Uy áp mở đường hai cấm phá Đông","Thánh Vũ phủ trận tam chuẩn lui triều","Át chủ bài hỏa trinh tử trận bầy ong","Lôi thương Thánh Vũ chỉ đổi tạm hoãn","Ngân kim ôm nhau tam hạch phá cực","Hoàn thăng nhận cốt cầu băng lưu ước","Tam Long nuốt quân phá kế hao chiến","Ma kiếm giết chị song phượng cùng rơi"]],["Đấu 3","Quần Hùng Đổ Chiến Thiên",["Phong miệng thành ước Song Long dắt tay","Dương Mộc đao truyền cảnh trí mưu chưa tan"]],["Đấu 3","Thần Vương Thu Võng Thiên",["Long Hoàng diệu hủy ma nữ đỡ lưỡi","Ngân Vương nói rõ cấm mở phong cuối","Lục Quái nghiên trận định kháng thần địch"]],["Đấu 3","Kim Ngân Vĩnh Đông Thiên",["Sáng từ biệt Lão Trần đơn độc tới cầu hôn","Mặc Lam điều quân Tử Thần xây phòng","Đánh cược ký ức rõ hết vẫn nói chẳng hối"]],["Đấu 2","Linh Mâu Thiếu Niên Thiên",["Thiếu niên rời phủ nhập Đường Môn"]],["Đấu 2","Sử Lai Khắc Tân Sinh Thiên",["Nhập học ở chung đấu hồn đầu tiên","Tẩy tủy lập đội vượt khảo hạch","Hồn lực thông nhau kết Hạo Đông","Hoàng kim sơ hiện tranh hồn cốt","Sư môn tranh tài chuẩn bị chung kết","Đoạt quán chia cốt nhập hồn đạo","Sơ học hồn đạo vượt qua oán cũ","Hồn đạo thành khí và kỳ nghỉ"]],["Đấu 2","Cực Bắc Chi Hành Thiên",["Băng Đế đổi cốt thành song hồn","Về muộn lại bái hai thầy","Mô phỏng hoàn đỏ kinh động trường thi","Cực Băng điểm tối đa tranh thuộc về"]],["Đấu 2","Sử Lai Khắc Dự Bị Đội Thiên",["Song hệ cùng nuôi gặp chặn giết","Tụ Bảo tôi thể thành dự bị","Hỗn biên đối kháng nắm chủ khống","Giám sát xuất chinh gặp cha ruột","Thi nổ gãy cánh tới Tinh La"]],["Đấu 2","Sơ Đại Đại Sái Thiên",["Đội hình tàn trận đầu dương danh Đường Môn","Cá nhân liên thắng mua hồn khí","Sinh Linh hung đao và cường địch","Chính Thiên nghịch chiến lộ Hạo Thiên","Sau hiểm cảnh bao che chuẩn bị đấu Đấu Linh","Đấu giá đỉnh cao trọng bảo dẫn tranh phong","Trọng bảo đổi khí thắng Đấu Linh","Sinh Linh mở mắt chiến Tinh La","Băng kim hộ tỷ đẩy lui Bản Thể","Chung kết vén cục chiến Nhật Nguyệt","Huyền Vũ huyết chiến phá Băng Thiềm","Hắc Hoàng nghê thường đoạt ngôi quán quân","Đường về quán quân dòng ngầm nổi lên"]],["Đấu 2","Tinh Đấu Lịch Luyện Thiên",["Thất Quái trọn đời Đường Nhã biến đổi","Bái sư giải độc mời Hồng Trần","Băng bạo săn gấu dung hợp Khủng Trảo","Người thú tương phùng mở rộng vận mệnh","Phong hoàn khai nhãn thử thách đơn binh","Trường tu từ biệt thầy nhận di mệnh","Bế quan lưu luyến tới giao lưu"]],["Đấu 2","Minh Đô Giao Lưu Thiên",["Kiểm tra thể chất lập ước thầy trò sơ ngộ","Thịt nướng tình cũ vòng sói sơ khởi","Ngân Lang lấy hoàn xả thân hộ bạn","Tư hình hoàng thất và Quất Tử từ hành","Địa tập Minh Đức đoạt Cự Nhân","Phong Tuyết bản nguyên trăm trận lập uy","Khổ chiến Kiếm Si vào sâu u minh","Tịnh hồn cứu Na nhập Hải Thần","Đông nhi trở về trùng phùng cứu doanh Quất Tử","Lành thương mang Đông xông Hạo Thiên","Đốt thức lưu hồn Tuyết Anh sinh","Tuyết vực thử Thái chế khí trăm ngày","Kỳ tác đổi vảy từ biệt Minh Đức"]],["Đấu 2","Hải Thần Duyên Thiên",["Long Hoàng chặn đường kinh ngạc thấy bóng Thu","Dưới đèn tháo nón kể chuyện thiếu niên","Duyên định Đông Nhi nghê thường trở về","Hồn khế nhập Các chuẩn bị săn hoàn"]],["Đấu 2","Đường Môn Tráng Đại Thiên",["Thất Quái tái tụ mài giũa chiến trận","Song Vương lấy hoàn gặp săn gấu","Thương đứt tam tà vận mệnh dung hợp","Cứu thương nuôi nhỏ mỗi người lấy hoàn","Kiếm sư nhập môn song đội thành","Kim thương phá trận tình lưu thủ","Thiên Mộng làm linh mở phong nang","Băng hỏa hiểm đồ thử chân tâm","Tuyết kiếm đoạt thư huyết trích hồng","Hai nữ hộ ái chịu thương hôn mê","Dẫn hàn phục hồn ngồi xe lăn xuất chinh"]],["Đấu 2","Minh Đô Đại Sái Thiên",["Xe lăn tới Minh lần đầu gặp Nhã","Thu mua song ước Nhiếp chính khai sái","Tuyết linh liên thắng thu Thu Thu","Thất thuẫn nghịch thời đổi tổ thăng cấp","Ngầm lập uy gặp túc địch","Băng tuyết phá đội cũ Nhật Nguyệt","Đổi trận phong rồng lại giành chiến thắng","Hắc sái kim loại thêm bạn mới","Kim Long Thương quyết tình Hồng Trần","Thần Lộ truyền pháp hoàn xám tỉnh","Bối trở về thử giới chia hai giải","Kiêu Dương mượn nhật lôi đài thắng","Song sinh long hợp đánh bại Tuyết Ma","Kho mưu phong thành tranh xuất tuyến","Gọi Nhã bỏ thắng cả đoàn phá tà","Đẩy lui tà hội minh cung biến nổi lên","Phân thần dự thi ngầm lẻn vào kho","Lấy vàng trộm kho sát giờ thành giáp","Tai nổ đoạt quán ra Tây Sơn"]],["Đấu 2","Càn Khôn Vấn Tình Thiên",["Hồ khóa vấn tình mổ xẻ niệm cũ","Sinh tử vấn ái cùng vượt ải","Bỏ ải cứu cha lại cứu huynh","Chân tâm đều rõ rèn luyện sinh tử","Xả thân cứu Đông mộng tạm chìm"]],["Đấu 2","Nhật Thăng Doanh Cứu Thiên",["Từ biệt Đông hồi phục chân lại mưu cứu tù","Dẫn đội đổi cánh hải lục vòng quanh","Thuê thuyền lẫn vào thành đêm nhận bóng tù","Tịnh oán cứu bạn gọi lại Tiểu Đào","Phối thuốc mở lao trận nam đoạt đường","Cứu mẫu gặp phục đốt niệm tru tà","Thụy Thú hiến tế vận chuyển quyết biệt"]],["Đấu 2","Thú Thần Truyền Linh Thiên",["Đơn độc tìm Tà Nhãn thú triều ép thành","Liên pháo giết hổ nổ thuẫn hộ thê","Vong linh lui thú bình sinh tồn tranh","Khế ước bình đẳng lần đầu thành Hồn linh","Dựng tháp ba tháng nghịch lân lưu thân"]],["Đấu 2","Bạch Hổ Quân Lữ Thiên",["Bát Giác thành linh Đông tỉnh mất trí nhớ","Đổi tên nhập ngũ hổ đệ khai huyết","Tây Cương vỡ tuyến huyễn quân cứu cha","Nhỏ máu nhận đệ lỡ trúng kiềm chế","Tử thần bạch quang thúc dựng tân quân"]],["Đấu 2","Hồn Hạch Minh Đấu Thiên",["Thông linh bỏ săn kim thuẫn hồi nhận","Bên suối nhận nhầm hương vị tình cũ","Không trung lạnh lẽo chạm ngộ trộm dò cao tầng","Liên sát Cuồng Ngưu đêm vuốt vết thương cũ","Nanh hổ từ biệt đệ lẻn vào Minh Đấu","Tử thần đè đỉnh bóng thú lui địch","Hiểm ngưng Hồn hạch bị trách độc hành","Cảm xúc kết hạch trù tính bắc hành"]],["Đấu 2","Băng Nguyên Kỳ Tập Thiên",["Long Thành lấy tủy Tuyết Đế tỉnh","Thử nhiệt biến hóa khéo thoát Hỏa Phượng","Soái doanh cự chiến bước lên băng nguyên","Truyền vị tụ thú tuyết tập kích mỏ","Hủy mỏ lẻn đô băng bạo báo thù","Long Hoàng chặn đường bắt giữ đồng bạn"]],["Đấu 2","Long Đan Cứu Nhã Thiên",["Chín đao chịu hết mượn Long Đan","Chế pháo được chuẩn tới Thiên Linh","Giả tà tìm Nhã nổ Nhị đoàn","Xả vai đón thương đưa Nhã về"]],["Đấu 2","Đông Ức Quy Nhất Thiên",["Treo thưởng nguồn thuốc Bạch Hùng độ kiếp","Tứ kỹ tái dung nhận người trở về","Cộng tu liên tình Thần Cốc lưu niệm","Thần đao thành lò luyện bảy đan"]],["Đấu 2","Phân Đan Tích Thế Thiên",["Chia đan trường tu ba đoàn chờ phát","Mười bảy cường giả lẻn vào Minh Đô","Độc đốt bỏ mình bắt con sinh tranh","Không đòi giá trả đưa con về cung"]],["Đấu 2","Bắc Hải Kỳ Binh Thiên",["Ba đoàn nhảy cóc Bắc Cương kinh động","Tịnh Đông Dương oán đồng môn thử kỹ","Thần ảnh dừng sát nhân ngư làm linh","Hải tu nam tập mưu lay động đế đô","Lệ Ca thanh thiên Thái A nổ cung","Thảo mộc dẫn đường Hoàng Thảo nguyện theo"]],["Đấu 2","Song Hạch Vi Thành Thiên",["Hoàng Thảo đánh thức Nhã sáu linh ngưng hạch","Song hạch nghênh đế đêm hỏi Quất Nặc"]],["Đấu 2","Đấu Linh Cứu Vong Thiên",["Chém đầu kinh thành pháo xa hao địch","Vong linh giá họa Từ nhiếp Đấu Linh","Ép giáo mười trận hồn diệt mây đen","Cứu Đào tịnh rồng băng bạo chém Liêu","Ma Khôi thương Vũ Hạo Thiên cầu cứu","Âm Dương song hạch định Đấu Linh"]],["Đấu 2","Diệt Thánh Linh Thiên",["Ép Hồng Trần hỏi quân thấy cốc tập kích","Liên huyết thúc quân nhập Hỏa Phượng","Long Diệp truyền công rốt cuộc tán tận","Thái A diệt giáo chém Tà Nhãn","Ám sát đế ám hải phản khống Tà Hồn"]],["Đấu 2","Tam Hạch Tĩnh Thế Thiên",["Ba năm tam hạch chiến vây Tinh La","Đổi cha diệt quân vén thân thế đình chiến"]],["Đấu 2","Cảm Xúc Thần Vị Thiên",["Trước mộ giải hận đánh bại thú thăng thần","Thất tình phá khảo đoàn tụ Thiên Đấu"]]];
// Làm sạch văn bản trước khi hiển thị tầng (chỉ ảnh hưởng hiển thị, không sửa nguyên văn trò chuyện, cũng không sửa nội dung gửi cho AI). Cách làm theo tầng Đạo Quỷ tham khảo.
// 1 excludeFloorText: thẻ bắt đầu và kết thúc mà người chơi điền vào "Loại trừ kết xuất", ẩn nội dung được bọc bên trong đi
// 2 cleanPresetTags: gỡ bỏ khối mã bọc thẻ giao thức, xóa các thẻ preset thường gặp như <thinking>/<think>, <Interleaving>, <type>, <safe-tail>, cùng cặp thẻ song ngữ <orig>/<latin> và chú thích đếm từ; các khối mã khác giữ nguyên

function unwrapProtocolFences(raw) {
  const text = String(raw == null ? '' : raw);
  const opening = /(^|\n)[ \t]{0,3}(`{3,}|~{3,})[^\n]*\n/gu;
  let out = '';
  let cursor = 0;
  let match;
  while ((match = opening.exec(text))) {
    const bodyStart = opening.lastIndex;
    const protocol = /^\s*<(content|UpdateVariable|Interleaving)\b[^>]*>/iu.exec(text.slice(bodyStart));
    const closeFence = new RegExp(`^[ \\t]{0,3}${match[2][0]}{${match[2].length},}[ \\t]*$`, 'gmu');
    if (protocol) {
      // Trong khối mã bọc thẻ giao thức: bỏ hàng rào, giữ nguyên cả đoạn nội dung trong thẻ cho đến hàng rào đóng ghép cặp
      const element = new RegExp(`<(content|UpdateVariable|Interleaving|thinking|think|type)\\b[^>]*>|^[ \\t]{0,3}${match[2][0]}{${match[2].length},}[ \\t]*$`, 'gimu');
      element.lastIndex = bodyStart;
      let item;
      let fence = null;
      while ((item = element.exec(text))) {
        if (!item[1]) { fence = item; break; }
        const closeTag = new RegExp(`<\\/${item[1]}\\s*>`, 'giu');
        closeTag.lastIndex = element.lastIndex;
        if (!closeTag.exec(text)) break;
        element.lastIndex = closeTag.lastIndex;
      }
      out += text.slice(cursor, match.index) + match[1] + text.slice(bodyStart, fence ? fence.index : text.length);
      cursor = fence ? fence.index + fence[0].length : text.length;
      opening.lastIndex = cursor;
      continue;
    }
    closeFence.lastIndex = bodyStart;
    const fence = closeFence.exec(text);
    const from = cursor;
    cursor = fence ? fence.index + fence[0].length : text.length;
    out += text.slice(from, cursor);
    opening.lastIndex = cursor;
  }
  return out + text.slice(cursor);
}


// Gỡ thẻ phối màu đối thoại <span data-char|data-speaker> của preset (như Liwe) và chuẩn hóa mã § đứng sát trước dấu ngoặc thoại
function unwrapDialogueColorSpans(raw) {
  const text = String(raw == null ? '' : raw);
  if (!text.includes('data-char') && !text.includes('data-speaker') && !text.includes('§')) return text;
  // Tách khối mã để không đụng vào nội dung trong ```...``` hoặc `...`
  return text.replace(/```[\s\S]*?(?:```|(?![\s\S]))|`[^`\n]*`|[^`]+/gu, (seg) => {
    if (seg.startsWith('`')) return seg;
    let s = seg;
    // 1. Gỡ bỏ vỏ <span data-char="...">...</span> và <span data-speaker="...">...</span> (giữ nguyên nội dung bên trong)
    //    Nếu cả dòng chỉ có <span data-char="Tên">「...」</span> mà thiếu {Tên} phía trước thì tự khôi phục {Tên} để dựng hộp thoại có ảnh
    if (s.includes('data-char') || s.includes('data-speaker')) {
      const tagRe = /<\/?span\b[^>]*>/giu;
      const attrRe = /\bdata-(?:char|speaker)\s*=\s*(?:"([^"\n]{1,60})"|'([^'\n]{1,60})')/iu;
      const stack = [];
      let out = '';
      let cursor = 0;
      let m;
      while ((m = tagRe.exec(s))) {
        out += s.slice(cursor, m.index);
        cursor = tagRe.lastIndex;
        const tag = m[0];
        if (tag[1] === '/') {
          const top = stack.pop();
          if (top === 'strip') continue;
          out += tag;
        } else {
          const am = attrRe.exec(tag);
          if (am) {
            stack.push('strip');
            const speaker = (am[1] || am[2] || '').trim();
            // Kiểm tra xem ngay trước thẻ này trên cùng dòng đã có {Tên} chưa; nếu đầu dòng trống và sau thẻ là dấu mở ngoặc thoại thì tự chèn {speaker}
            const lastNl = out.lastIndexOf('\n');
            const lineBefore = out.slice(lastNl + 1);
            const after = s.slice(cursor);
            if (speaker && !/[\}｝](?:\*\*|__)?[ \t\u3000]*[：:]?[ \t\u3000]*$/u.test(lineBefore) && /^[ \t\u3000]*(?:§[a-zA-Z](?:#(?:[0-9a-fA-F]{6}|[0-9a-fA-F]{3}(?![0-9a-fA-F])))?)*[「『“”"«]/u.test(after)) {
              out += '{' + speaker + '}';
            }
            continue;
          }
          stack.push('keep');
          out += tag;
        }
      }
      out += s.slice(cursor);
      s = out;
    }
    // 2. Nếu AI viết mã § chen giữa {Tên} và dấu mở ngoặc thoại (VD: {Bối Bối} §b「...」§b), đẩy cặp mã § vào trong ngoặc để SAY_TOKEN nhận diện chuẩn và không sót mã đóng ngoài ngoặc
    if (s.includes('§')) {
      s = s.replace(/((?:\*\*|__)?[\{｛][^{}｛｝\n]{1,60}[\}｝](?:\*\*|__)?[ \t\u3000]*[：:]?[ \t\u3000]*)((?:§[a-zA-Z](?:#(?:[0-9a-fA-F]{6}|[0-9a-fA-F]{3}(?![0-9a-fA-F])))?)+)([ \t\u3000]*)([「『“”"«])([^\n]*?)([」』“”"»])((?:§[a-zA-Z])+)/gu, '$1$4$2$5$7$6');
      s = s.replace(/((?:\*\*|__)?[\{｛][^{}｛｝\n]{1,60}[\}｝](?:\*\*|__)?[ \t\u3000]*[：:]?[ \t\u3000]*)((?:§[a-zA-Z](?:#(?:[0-9a-fA-F]{6}|[0-9a-fA-F]{3}(?![0-9a-fA-F])))?)+)([ \t\u3000]*)([「『“”"«])/gu, '$1$4$2');
    }
    return s;
  });
}

function cleanPresetTags(raw, keep) {
  const text = unwrapProtocolFences(raw);
  const token = /^[ \t]{0,3}(`{3,}|~{3,})[^\n]*$|<!--|<(think(?:ing)?|safe-tail)\b[^>]*>|<[ \t]*(orig|latin|zh|ja|wc)\b[^>\n]*>|<[ \t]*\/[ \t]*(?:orig|latin|zh|ja|wc)[ \t]*>|<\/?Interleaving\b[^>]*>|<type\b[^>]*>/gimu;
  let out = '';
  let cursor = 0;
  let protectedTail = false;
  let match;
  while ((match = token.exec(text))) {
    out += text.slice(cursor, match.index);
    if (match[1]) {
      // Khối mã thông thường: bỏ qua cả khối, các thẻ bên trong không tính
      const endFence = new RegExp(`^[ \\t]{0,3}${match[1][0]}{${match[1].length},}[ \\t]*$`, 'gmu');
      endFence.lastIndex = token.lastIndex + 1;
      const close = endFence.exec(text);
      cursor = close ? close.index + close[0].length : text.length;
      out += text.slice(match.index, cursor);
      protectedTail = !close;
    } else if (match[0] === '<!--') {
      const endIdx = text.indexOf('-->', token.lastIndex);
      cursor = endIdx !== -1 ? endIdx + 3 : text.length;
      const cmtBody = text.slice(match.index, cursor);
      const isCountCmt = /^<!--\s*(?:Đếm:|Số từ đầu ra|Main text output)/iu.test(cmtBody);
      if (isCountCmt) {
        const lineStart = out.lastIndexOf('\n') + 1;
        const onlyWsBefore = /^[ \t]*$/.test(out.slice(lineStart));
        const nlAfter = /^[ \t]*\r?\n/.exec(text.slice(cursor));
        if (onlyWsBefore && nlAfter) {
          out = out.slice(0, lineStart);
          cursor += nlAfter[0].length;
        }
      } else {
        const prev = match.index > 0 ? text[match.index - 1] : '';
        const next = cursor < text.length ? text[cursor] : '';
        if (cmtBody.includes('\n') || prev === '\n' || next === '\n' || next === '\r') {
          if (out && !out.endsWith('\n\n')) out += out.endsWith('\n') ? '\n' : '\n\n';
        }
      }
    } else if (match[2]) {
      const close = new RegExp(`<\\/${match[2]}\\s*>`, 'giu');
      close.lastIndex = token.lastIndex;
      const end = close.exec(text);
      cursor = end ? close.lastIndex : text.length;
      if (keep && keep.think && /^think/iu.test(match[2])) out += text.slice(match.index, cursor);
    } else if (match[3]) {
      // Thẻ song ngữ / đếm từ <orig>, <latin>, <zh>, <ja>, <wc> của các preset ngoài
      const close = new RegExp(`<[ \\t]*\\/[ \\t]*${match[3]}[ \\t]*>`, 'giu');
      close.lastIndex = token.lastIndex;
      const end = close.exec(text);
      cursor = end ? close.lastIndex : text.length;
      if (end) {
        const lineStart = out.lastIndexOf('\n') + 1;
        const onlyWsBefore = /^[ \t]*$/.test(out.slice(lineStart));
        const rest = text.slice(cursor);
        const nlAfter = /^[ \t]*\r?\n/.exec(rest);
        if (onlyWsBefore && nlAfter) {
          out = out.slice(0, lineStart);
          cursor += nlAfter[0].length;
        } else if (onlyWsBefore) {
          const wsAfter = /^[ \t]+/.exec(rest);
          if (wsAfter) cursor += wsAfter[0].length;
        }
      }
    } else if (/^<[ \t]*\/[ \t]*(?:orig|latin|zh|ja|wc)[ \t]*>$/iu.test(match[0])) {
      cursor = token.lastIndex;
      const lineStart = out.lastIndexOf('\n') + 1;
      const onlyWsBefore = /^[ \t]*$/.test(out.slice(lineStart));
      const nlAfter = /^[ \t]*\r?\n/.exec(text.slice(cursor));
      if (onlyWsBefore && nlAfter) {
        out = out.slice(0, lineStart);
        cursor += nlAfter[0].length;
      }
    } else if (/^<type\b/iu.test(match[0])) {
      const close = /<\/type\s*>/giu;
      close.lastIndex = token.lastIndex;
      const end = close.exec(text);
      cursor = end ? close.lastIndex : text.length;
      const value = text.slice(token.lastIndex, end ? end.index : text.length).trim();
      if ((keep && keep.type) || !/^(?:non|none|normal)$/iu.test(value)) out += text.slice(match.index, cursor);
    } else {
      cursor = token.lastIndex;
      if (keep && keep.interleave && /Interleaving/iu.test(match[0])) out += match[0];
    }
    token.lastIndex = cursor;
  }
  out += text.slice(cursor);
  if (!protectedTail) {
    const tags = ['<safe-tail>', '<orig>', '</orig>', '<latin>', '</latin>', '<zh>', '</zh>', '<ja>', '</ja>', '<wc>', '</wc>'];
    if (!(keep && keep.think)) tags.push('<thinking>', '<think>');
    if (!(keep && keep.interleave)) tags.push('<interleaving>', '</interleaving>');
    if (!(keep && keep.type)) tags.push('<type>');
    const at = out.lastIndexOf('<');
    if (at >= 0) {
      const tail = out.slice(at).toLowerCase();
      if ((tail.length >= 2 && '<!--'.startsWith(tail)) || (tail.length >= 3 && tags.some((tag) => tag.startsWith(tail)))) out = out.slice(0, at);
    }
  }
  return unwrapDialogueColorSpans(out);
}

// Người chơi điền là văn bản nguyên mẫu, không coi như regex
function excludeFloorText(raw, range) {
  const text = String(raw == null ? '' : raw);
  const start = (range && range.start) || '';
  const end = (range && range.end) || '';
  if (!end) return text;
  if (!start) {
    const at = text.indexOf(end);
    if (at !== -1) return text.slice(at + end.length);
    // Khi chỉ điền </thẻ>, nếu xuất luồng đã xuất hiện thẻ mở ghép cặp nhưng chưa viết tới thẻ đóng thì cũng ẩn đi trước
    const opening = end.startsWith('</') && end.endsWith('>') ? `<${end.slice(2)}` : '';
    return opening && text.includes(opening) ? '' : text;
  }
  let out = '';
  let cursor = 0;
  let at;
  while ((at = text.indexOf(start, cursor)) !== -1) {
    out += text.slice(cursor, at);
    const close = text.indexOf(end, at + start.length);
    if (close === -1) return out;
    cursor = close + end.length;
  }
  const tail = text.slice(cursor);
  // Khi xuất luồng đang viết dở một nửa thẻ mở thì không để lộ nửa thẻ
  for (let size = Math.min(start.length - 1, tail.length); size >= 2; size -= 1) {
    if (tail.endsWith(start.slice(0, size))) return out + tail.slice(0, -size);
  }
  return out + tail;
}

/* VN Combat Engine Prelude + 3.1.0 Combat Power & 2d10 Adversarial Dice Engine */
const isObj = (v) => v !== null && typeof v === 'object' && !Array.isArray(v);
const isNum = (v) => typeof v === 'number' && Number.isFinite(v);
const clampN = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
const entriesOf = (o) => (isObj(o) ? Object.entries(o) : []);
const GOD_LEVEL = Object.freeze({ "Thần quan": 99, "Thần cấp ba": 100, "Thần cấp hai": 110, "Thần cấp một": 120, "Chuẩn Thần Vương": 135, "Thần Vương": 150 });
const NON_COMBAT_BEAST = /(?:Thiên Mộng Băng Tàm|Thiên Mộng Băng Tằm|Thiên Mộng|phi chiến đấu|không giỏi chiến đấu|không có sức chiến đấu|không có lực công kích)/iu;
function isNonCombatBeast(p) {
  if (!p) return false;
  const text = [p['Họ tên'], p['Chủng tộc'], p['Thân phận'], p['Giải thích']].filter(Boolean).join(' ');
  return NON_COMBAT_BEAST.test(text);
}
function linInterp(points, x) {
  if (x <= points[0][0]) return points[0][1];
  for (let i = 1; i < points.length; i++) {
    const [x0, y0] = points[i - 1], [x1, y1] = points[i];
    if (x <= x1) return y0 + (x - x0) / (x1 - x0) * (y1 - y0);
  }
  return points[points.length - 1][1];
}
function activeSoul(p) {
  const list = entriesOf(p && p['Võ Hồn']).filter(([, w]) => w && w['Hình thái'] !== 'Huyết mạch');
  const on = list.find(([, w]) => w['Đang sử dụng']);
  return on ? on[1] : list[0] ? list[0][1] : null;
}
const hasSeat = (p) => !!(p && p['Thần đồ'] && p['Thần đồ']['Thần vị']);
const isTrueGod = (p) => hasSeat(p) || !!(p && p['Thần giai'] && GOD_LEVEL[p['Thần giai']] >= 100);
const SPIRIT_REALMS = ['Linh Nguyên Cảnh', 'Linh Thông Cảnh', 'Linh Hải Cảnh', 'Linh Uyên Cảnh', 'Linh Vực Cảnh', 'Thần Nguyên Cảnh'];
function spiritRealm(points, part) {
  if (!isNum(points)) return null;
  const cut = [100, 500, 5000, 20000, 50000];
  let i = 0;
  while (i < cut.length && points >= cut[i]) i += 1;
  return SPIRIT_REALMS[i];
}
const BLOOD_SOURCES = Object.freeze(['Thủy Nguyên', 'Đích Nguyên', 'Vương Mạch', 'Chân Mạch', 'Chi Mạch', 'Dư Mạch']);
const BLOOD_TIERS = Object.freeze(['Thái Sơ', 'Chí Tôn', 'Đế Hoàng', 'Chân Linh', 'Linh Huyết', 'Phàm Huyết']);
const srcNo = (s) => { const i = BLOOD_SOURCES.indexOf(s); return i < 0 ? 5 : i; };
function bloodTier(src, purity) {
  return BLOOD_TIERS[Math.min(5, srcNo(src) + (isNum(purity) && purity >= 30 ? 0 : 1))];
}
function coreListOf(p) {
  const hc = p && p['Hồn hạch'];
  if (!isObj(hc)) return [];
  if (Array.isArray(hc['Danh sách']) && hc['Danh sách'].length) return hc['Danh sách'].filter(isObj);
  if ('Tồn tại' in hc) return hc['Tồn tại'] ? [hc] : [];
  return Object.entries(hc).filter(([k, v]) => k !== 'Tổng số' && isObj(v)).map(([, v]) => v);
}
function coreBonusOf(p) {
  const list = coreListOf(p);
  if (!list.length) return 0;
  let b = 0;
  for (const c of list) {
    const st = String(c['Giai đoạn'] || '');
    if (/Song sinh|Tam trọng|Tam hạch|Cộng hưởng/iu.test(st)) b += 0.25;
    else if (/Hình thành|Ổn định|Ngưng tụ/iu.test(st)) b += 0.14;
    if (/Nứt|Tổn thương|Vỡ/iu.test(st)) b -= 0.16;
  }
  return b;
}
function godLevelOf(seat) {
  const rank = seat && seat['Thần giai'];
  return rank && GOD_LEVEL[rank] ? GOD_LEVEL[rank] : 100;
}
function bloodRank(b) {
  if (!isObj(b)) return 99;
  const i = BLOOD_TIERS.indexOf(b['Phẩm cấp'] || bloodTier(b['Nguồn vị'], b['Nồng độ']));
  return i < 0 ? 5 : i;
}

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


/* Tầng Đấu La (script Trợ lý Tửu Quán)
 * build.py chèn vào trước đoạn này:
 *   PROSE_CSS / PROSE_CODE  <style id="dlp-style"> và script "bản thể chính văn" của 样稿/正文样稿.html (định nghĩa window.DLProse)
 *   DL_ACTS                 [[Phần, Thiên, [Tên màn…]]…], dùng để đối chiếu thẻ màn
 *   cùng với excludeFloorText, cleanPresetTags của 楼层/清理.js
 * 1 Khối <UpdateVariable> trong phản hồi AI hiển thị thành một thẻ "Cập nhật biến" có thể thu gọn; khi khối chưa viết xong hiển thị "Đang cập nhật biến".
 * 2 Định dạng chính văn: thẻ màn <story>, đối thoại {Tên đầy đủ}「」, chuyển cảnh <scene>, thẻ kỹ năng <skill> giao cho bản thể chính văn vẽ; giao diện đều nằm trong bản thể, không sửa ở đây.
 * 3 Trước khi gửi cho AI, chỉ giữ lại khối cập nhật của N tầng gần nhất (N = biến script "Số tầng giữ khối cập nhật", mặc định 3), cũ hơn thì xóa đi để tiết kiệm độ dài.
 * 4 Xóa ký tự giữ chỗ <StatusPlaceHolderImpl/> của MVU; để lại một vị trí huy hiệu ảnh chụp nhanh [data-dl-snap] ở cuối mỗi tầng phản hồi AI, do script thanh trạng thái điền.
 * 5 Nút script "Loại trừ kết xuất": ẩn các thẻ như chuỗi tư duy do preset xuất ra; ngoài ra tự động xóa các thẻ preset thường gặp như <thinking>, <think>. Chỉ ảnh hưởng hiển thị.
 * Môi trường chạy: iframe script Trợ lý Tửu Quán; thao tác trên khu vực trò chuyện của trang chính Tửu Quán (window.parent).
 */
(function () {
  'use strict';
  const NAME = 'Tầng Đấu La';
  const GLOBAL = '__DL_FLOOR__';
  const KEEP_KEY = 'Số tầng giữ khối cập nhật';
  const DEFAULT_KEEP = 3;
  const OPEN = '<UpdateVariable>', CLOSE = '</UpdateVariable>';
  const BLOCKS = /<UpdateVariable>[\s\S]*?<\/UpdateVariable>/gu;
  const HAS_BLOCK = /<UpdateVariable>[\s\S]*?<\/UpdateVariable>/u; // Không có g, tránh sót lastIndex
  const UNCLOSED = /<UpdateVariable>(?:(?!<\/UpdateVariable>)[\s\S])*$/u; // Khối viết dở dang (MVU không nhận, khi gửi cho AI đều xóa)
  // Khu chính văn: <content>…</content>. Regex hiển thị "Khu chính văn Đấu La" trong thẻ thay thế nó và khối cập nhật thành ô giữ chỗ rỗng (ADR 0005),
  // ở đây chỉ điền vào ô giữ chỗ, không động vào bất kỳ một node nào của regex khác hay frontend do Trợ lý Tửu Quán vẽ trong cùng tầng.
  // Thẻ mở phải ở đầu dòng: những chỗ nhắc thoáng qua kiểu "`<content>` định dạng" trong chuỗi tư duy không tính. Khi có nhiều thẻ mở ở đầu dòng thì lấy thẻ gần thẻ đóng nhất.
  // Regex hiển thị trong thẻ (build.py 5b) dùng cùng cách viết, số đoạn cắt ra ở hai bên mới khớp nhau.
  // Khu chính văn (ADR 0022): chỉ nhận <content> đứng riêng một dòng ở cột 0, không nuốt nhắc thoáng qua trong suy nghĩ và không biến đổi toàn tầng khi không có <content>.
  const CONTENT_ALL = /^<content>[ \t]*(?:\r?\n|$)((?:(?!^<content>[ \t]*(?:\r?\n|$))[\s\S])*?)(?:(<\/content>[ \t]*(?=\r?\n|$))|(?=^<UpdateVariable>[ \t]*(?:\r?\n|$))|(?![\s\S]))/gimu;
  const HAS_CONTENT = /^<content>[ \t]*(?:\r?\n|$)/imu;
  const UPD_ALL = /^[ \t]*<UpdateVariable>((?:(?!^[ \t]*<UpdateVariable>)[\s\S])*?)(<\/UpdateVariable>|(?![\s\S]))/gimu;
  const SLOT_CONTENT = '[data-dl-content]', SLOT_UPD = '[data-dl-upd]';
  const EXT_LIVE_SEL = '.TH-render, .image-tag-button, .st-chatu8-image-button, .st-chatu8-image-span, .st-chatu8-image-container, .st-chatu8-collapse-wrapper, [data-chatu8-managed], button, iframe';
  const EXT_WIDGET_SEL = '.TH-render, .TH-streaming, .dlp-ctrl, .dlp-orn, .dl-first-guard, .image-tag-button, .st-chatu8-image-button, .st-chatu8-image-span, .st-chatu8-image-container, .st-chatu8-collapse-wrapper, [data-chatu8-managed]';
  const OWN_REGEX = /^(?:Khu (?:vực )?chính văn Đấu La|\u6597\u7f57\u6b63\u6587\u533a)/iu;
  const FMT_HOOK = '__DL_FMT_HOOK__';
  const IS_FRONTEND = /html>|<head>|<body/u;
  const PLACEHOLDER = /<StatusPlaceHolderImpl\s*\/?>/giu;
  const HAS_PLACEHOLDER = /<StatusPlaceHolderImpl\s*\/?>/iu;
  const STORE_KEY = 'dl-statusbar:v1';
  const PROSE_KEY = 'dl-prose:v1';
  const EX_START = 'Thẻ bắt đầu loại trừ kết xuất', EX_END = 'Thẻ kết thúc loại trừ kết xuất';
  const ITEMS = ['Thời không', 'Chỉ dẫn nguyên tác', 'Hiệu ứng hồ điệp', 'Nhân vật có mặt', 'Tu vi', 'Trạng thái hiệu lực', 'Tài nguyên và thương tích', 'Chiến đấu', 'Vật phẩm và túi tiền', 'Quan hệ', 'Thế lực', 'Cốt lõi tự sự', 'Khí vận', 'Bàn tay vàng'];
  const REVIEW_KEY = 'Hiển thị thẩm tra cốt lõi';
  const REVIEW_KEY_ALT = ['Hiển thị kiểm tra cốt lõi', '\u663e\u793a\u6838\u5fc3\u5ba1\u67e5'];
  const REVIEW_RE_BODY = '<(core_review|th\\u1ea9m_tra_c\\u1ed1t_l\\u00f5i|battle_review|th\\u1ea9m_tra_chi\\u1ebfn_\\u0111\\u1ea5u|\\u6838\\u5fc3\\u5ba1\\u67e5|\\u6218\\u6597\\u5ba1\\u67e5)>([\\s\\S]*?)(?:<\\/(?:core_review|th\\u1ea9m_tra_c\\u1ed1t_l\\u00f5i|battle_review|th\\u1ea9m_tra_chi\\u1ebfn_\\u0111\\u1ea5u|\\u6838\\u5fc3\\u5ba1\\u67e5|\\u6218\\u6597\\u5ba1\\u67e5)>|(?=^[ \\t]*<content>)|(?![\\s\\S]))';
  const REVIEW = new RegExp(REVIEW_RE_BODY, 'imu');
  const REVIEW_ALL = new RegExp(REVIEW_RE_BODY, 'gimu');

  const W = (() => { try { if (window.parent && window.parent !== window && window.parent.document) return window.parent; } catch (_) { /* Khi khác miền thì lùi về cửa sổ hiện tại */ } return window; })();
  const D = W.document;
  const ctx = () => { try { return W.SillyTavern && W.SillyTavern.getContext ? W.SillyTavern.getContext() : null; } catch (_) { return null; } };
  const chat = () => { const c = ctx(); return c && Array.isArray(c.chat) ? c.chat : []; };

  // ───────── Tách khối và phân tích (hàm thuần) ─────────
  function splitBlocks(text) {
    const s = String(text || '');
    const parts = [];
    let pos = 0;
    for (;;) {
      const i = s.indexOf(OPEN, pos);
      if (i < 0) { parts.push({ text: s.slice(pos) }); break; }
      parts.push({ text: s.slice(pos, i) });
      const j = s.indexOf(CLOSE, i);
      if (j < 0) { parts.push({ block: s.slice(i + OPEN.length), closed: false }); break; }
      parts.push({ block: s.slice(i + OPEN.length, j), closed: true });
      pos = j + CLOSE.length;
    }
    return parts;
  }
  function pickTag(body, tag) {
    const m = body.match(new RegExp(`<${tag}>([\\s\\S]*?)(?:</${tag}>|$)`, 'u'));
    return m ? m[1].trim() : '';
  }
  function parseBlock(body) {
    const analysis = pickTag(body, 'analysis');
    const patchText = pickTag(body, 'JSONPatch');
    const rows = analysis.split(/\r?\n/u).map((l) => l.trim()).filter(Boolean).map((l) => {
      const k = l.indexOf('｜');
      return k > 0 ? [l.slice(0, k).trim(), l.slice(k + 1).trim()] : ['', l];
    });
    let ops = null, error = '';
    if (patchText) {
      try {
        const v = JSON.parse(patchText);
        if (Array.isArray(v)) ops = v; else error = 'JSONPatch không phải là mảng';
      } catch (e) { error = 'JSONPatch không phải JSON hợp lệ: ' + e.message; }
    } else error = 'Không có JSONPatch';
    return { rows, ops, error };
  }
  const fullStr = (v) => { try { return typeof v === 'string' ? v : JSON.stringify(v); } catch (_) { return String(v); } };
  const short = (v, n = 240) => { const s = fullStr(v); return s && s.length > n ? s.slice(0, n) + '…' : s; };
  const decodePath = (p) => String(p || '').split('/').slice(1).map((x) => x.replace(/~1/gu, '/').replace(/~0/gu, '~')).join(' › ');
  const OP_NAME = { add: 'Thêm mới', replace: 'Đổi thành', remove: 'Xóa', move: 'Di chuyển' };

  // ───────── Thẻ ─────────
  function el(tag, attrs, ...kids) {
    const n = D.createElement(tag);
    for (const [k, v] of Object.entries(attrs || {})) {
      if (v == null || v === false) continue;
      if (k === 'text') n.textContent = v; else n.setAttribute(k, v === true ? '' : v);
    }
    for (const c of kids.flat()) if (c != null && c !== false) n.append(c.nodeType ? c : D.createTextNode(String(c)));
    return n;
  }
  function card(part) {
    if (!part.closed) {
      return el('div', { class: 'dl-upd', 'data-pending': true, role: 'status' },
        el('span', { class: 'dl-upd-dot', 'aria-hidden': 'true' }), 'Đang cập nhật biến…',
        el('small', { text: 'Sau khi tạo xong mà vẫn dừng ở đây, nghĩa là khối cập nhật viết chưa hoàn chỉnh (thiếu </UpdateVariable>), lượt này biến sẽ không cập nhật.' }));
    }
    const r = parseBlock(part.block);
    const changes = r.ops ? r.ops.length : 0;
    const kept = r.rows.filter(([, v]) => /^Giữ nguyên/u.test(v)).length;
    const sum = el('summary', null,
      el('b', { text: 'Cập nhật biến' }),
      el('span', { class: 'dl-upd-n', text: r.error ? r.error : changes ? `Sửa đổi ${changes} chỗ` : 'Không có sửa đổi' }),
      r.rows.length ? el('span', { class: 'dl-upd-n', text: `${r.rows.length - kept} mục có thay đổi` }) : null);
    const rows = r.rows.map(([k, v]) => el('div', { class: 'dl-upd-r', 'data-keep': /^Giữ nguyên/u.test(v) ? 'true' : null, 'data-unknown': k && !ITEMS.includes(k) ? 'true' : null },
      el('span', { class: 'dl-upd-k', text: k || '—' }), el('span', { text: v })));
    const ops = (r.ops || []).map((o) => el('li', null,
      el('code', { text: OP_NAME[o && o.op] || String(o && o.op) }), ' ', el('span', { class: 'dl-upd-p', text: decodePath(o && (o.path || o.from)) }),
      o && o.op === 'move' ? el('span', { text: ' → ' + decodePath(o.to || o.path) }) : null,
      o && 'value' in o ? el('span', { class: 'dl-upd-v', title: fullStr(o.value), text: ' ＝ ' + short(o.value) }) : null));
    return el('details', { class: 'dl-upd', 'data-error': r.error ? 'true' : null }, sum,
      el('div', { class: 'dl-upd-b' }, rows.length ? el('div', { class: 'dl-upd-rows' }, rows) : null, ops.length ? el('ol', { class: 'dl-upd-ops' }, ops) : null));
  }

  const CSS = `
:is(.mes_text,.TH-streaming) .dl-upd{margin:.6em 0;border:1px solid var(--SmartThemeBorderColor,#5557);border-left-width:3px;padding:0;font-size:.92em;line-height:1.55;background:color-mix(in srgb,var(--SmartThemeBlurTintColor,#000) 35%,transparent)}
:is(.mes_text,.TH-streaming) .dl-upd>summary{cursor:pointer;display:flex;flex-wrap:wrap;gap:.3em .9em;align-items:baseline;padding:.35em .7em;list-style:none}
:is(.mes_text,.TH-streaming) .dl-upd>summary::-webkit-details-marker{display:none}
:is(.mes_text,.TH-streaming) .dl-upd>summary::before{content:"▸";opacity:.7}
:is(.mes_text,.TH-streaming) .dl-upd[open]>summary::before{content:"▾"}
:is(.mes_text,.TH-streaming) .dl-upd-n{opacity:.75;font-size:.92em}
:is(.mes_text,.TH-streaming) .dl-upd[data-error] .dl-upd-n:first-of-type{color:var(--warning,#d98b3a);opacity:1}
:is(.mes_text,.TH-streaming) .dl-upd-b{padding:.2em .7em .6em;border-top:1px dashed var(--SmartThemeBorderColor,#5557)}
:is(.mes_text,.TH-streaming) .dl-upd-r{display:grid;grid-template-columns:6.5em minmax(0,1fr);gap:.6em;padding:.12em 0}
:is(.mes_text,.TH-streaming) .dl-upd-r[data-keep]{opacity:.55}
:is(.mes_text,.TH-streaming) .dl-upd-k{font-weight:600}
:is(.mes_text,.TH-streaming) .dl-upd-r[data-unknown] .dl-upd-k{text-decoration:underline dotted}
:is(.mes_text,.TH-streaming) .dl-upd-ops{margin:.4em 0 0;padding-left:1.6em;font-size:.92em}
:is(.mes_text,.TH-streaming) .dl-upd-ops code{font-size:.92em}
:is(.mes_text,.TH-streaming) .dl-upd-v{opacity:.8;word-break:break-all}
:is(.mes_text,.TH-streaming) .dl-review-b{white-space:pre-wrap;font-size:.92em;opacity:.85}
:is(.mes_text,.TH-streaming) .dl-upd[data-pending]{display:flex;flex-wrap:wrap;align-items:center;gap:.5em;padding:.35em .7em}
:is(.mes_text,.TH-streaming) .dl-upd[data-pending] small{flex-basis:100%;opacity:.6}
:is(.mes_text,.TH-streaming) .dl-upd-dot{width:.55em;height:.55em;border-radius:50%;background:currentColor;opacity:.6;animation:dl-upd-pulse 1.2s ease-in-out infinite}
@keyframes dl-upd-pulse{50%{opacity:.15}}
@media (prefers-reduced-motion:reduce){:is(.mes_text,.TH-streaming) .dl-upd-dot{animation:none}}
:is(.mes_text,.TH-streaming) .dl-snap-slot:empty{display:none}
:is(.mes_text,.TH-streaming) .dl-first-guard{display:none!important}
:is(.mes_text,.TH-streaming) .dl-verdict{margin:.55em 0;border:1px solid color-mix(in srgb,var(--SmartThemeQuoteColor,#d4af37) 48%,#5557);border-left:3px solid var(--SmartThemeQuoteColor,#d4af37);background:color-mix(in srgb,var(--SmartThemeBlurTintColor,#000) 42%,transparent);font-size:.9em;line-height:1.55;border-radius:4px}
:is(.mes_text,.TH-streaming) .dl-verdict>summary{cursor:pointer;display:flex;flex-wrap:wrap;gap:.3em .75em;align-items:center;padding:.38em .75em;list-style:none}
:is(.mes_text,.TH-streaming) .dl-verdict>summary::-webkit-details-marker{display:none}
:is(.mes_text,.TH-streaming) .dl-verdict-tag{padding:1px 7px;border-radius:2px;font-weight:700;font-size:.88em;background:color-mix(in srgb,var(--SmartThemeQuoteColor,#d4af37) 22%,transparent);border:1px solid color-mix(in srgb,var(--SmartThemeQuoteColor,#d4af37) 55%,transparent)}
:is(.mes_text,.TH-streaming) .dl-verdict[data-bad="1"]{border-left-color:#d9534f}
:is(.mes_text,.TH-streaming) .dl-verdict[data-bad="1"] .dl-verdict-tag{background:rgba(217,83,79,.2);border-color:rgba(217,83,79,.6);color:#ffb3b0}
:is(.mes_text,.TH-streaming) .dl-verdict-b{padding:.35em .8em .65em;border-top:1px dashed var(--SmartThemeBorderColor,#5557);font-size:.92em;display:grid;gap:.25em}
html:not([data-dlp-bg="native"])[data-dlp-root="ivory"] :is(.mes_text,.TH-streaming) .dl-upd{background:#F6F1E6;color:#28221B;border-color:rgba(184,151,98,.42);border-left-color:#B89352;border-radius:4px}
html:not([data-dlp-bg="native"])[data-dlp-root="ivory"] :is(.mes_text,.TH-streaming) .dl-upd-b{border-top-color:rgba(184,151,98,.35)}
html:not([data-dlp-bg="native"])[data-dlp-root="ivory"] :is(.mes_text,.TH-streaming) .dl-verdict{background:#F8F2E7;color:#28221B;border-color:rgba(184,151,98,.46);border-left-color:#C66E4B}
html:not([data-dlp-bg="native"])[data-dlp-root="ivory"] :is(.mes_text,.TH-streaming) .dl-verdict-tag{background:rgba(198,110,75,.12);border-color:rgba(198,110,75,.48);color:#9B4527}
html:not([data-dlp-bg="native"])[data-dlp-root="ivory"] :is(.mes_text,.TH-streaming) .dl-verdict[data-bad="1"] .dl-verdict-tag{background:rgba(192,46,46,.12);border-color:rgba(192,46,46,.5);color:#A82424}
html:not([data-dlp-bg="native"])[data-dlp-root="ivory"] :is(.mes_text,.TH-streaming) .dl-verdict-b{border-top-color:rgba(184,151,98,.35)}
html:not([data-dlp-bg="native"])[data-dlp-root="minimal"] :is(.mes_text,.TH-streaming) .dl-upd{background:#FAF9F5;color:#181818;border-color:rgba(24,24,24,.18);border-left-color:#181818;border-radius:2px}
html:not([data-dlp-bg="native"])[data-dlp-root="minimal"] :is(.mes_text,.TH-streaming) .dl-upd-b{border-top-color:rgba(24,24,24,.16)}
html:not([data-dlp-bg="native"])[data-dlp-root="minimal"] :is(.mes_text,.TH-streaming) .dl-verdict{background:#FAF9F5;color:#181818;border-color:rgba(24,24,24,.22);border-left-color:#C02E2E;border-radius:2px}
html:not([data-dlp-bg="native"])[data-dlp-root="minimal"] :is(.mes_text,.TH-streaming) .dl-verdict-tag{background:rgba(192,46,46,.08);border-color:rgba(192,46,46,.42);color:#A31F1F}
html:not([data-dlp-bg="native"])[data-dlp-root="minimal"] :is(.mes_text,.TH-streaming) .dl-verdict-b{border-top-color:rgba(24,24,24,.16)}
html:not([data-dlp-bg="native"])[data-dlp-root="prism"] :is(.mes_text,.TH-streaming) .dl-upd{background:color-mix(in srgb,var(--SmartThemeBlurTintColor,#0e131f) 72%,rgba(255,255,255,.04));color:var(--SmartThemeBodyColor,#E4E9F5);border-color:rgba(128,176,255,.26);border-left-color:#72B6FF;border-radius:5px}
html:not([data-dlp-bg="native"])[data-dlp-root="prism"] :is(.mes_text,.TH-streaming) .dl-upd-b{border-top-color:rgba(128,176,255,.2)}
html:not([data-dlp-bg="native"])[data-dlp-root="prism"] :is(.mes_text,.TH-streaming) .dl-verdict{background:color-mix(in srgb,var(--SmartThemeBlurTintColor,#101624) 74%,rgba(255,255,255,.04));color:var(--SmartThemeBodyColor,#E4E9F5);border-color:rgba(166,130,255,.32);border-left-color:#A682FF;border-radius:5px}
html:not([data-dlp-bg="native"])[data-dlp-root="prism"] :is(.mes_text,.TH-streaming) .dl-verdict-tag{background:rgba(114,182,255,.16);border-color:rgba(114,182,255,.48);color:#AEE0FF}
html:not([data-dlp-bg="native"])[data-dlp-root="prism"] :is(.mes_text,.TH-streaming) .dl-verdict[data-bad="1"]{border-left-color:#FF6E8A}
html:not([data-dlp-bg="native"])[data-dlp-root="prism"] :is(.mes_text,.TH-streaming) .dl-verdict[data-bad="1"] .dl-verdict-tag{background:rgba(255,110,138,.18);border-color:rgba(255,110,138,.55);color:#FFB3C1}
html:not([data-dlp-bg="native"])[data-dlp-root="prism"] :is(.mes_text,.TH-streaming) .dl-verdict-b{border-top-color:rgba(166,130,255,.22)}
#dl-ex{box-sizing:border-box;width:min(32rem,calc(100vw - 24px));max-width:none;max-height:calc(100dvh - 32px);margin:auto;padding:20px;overflow:auto;border:1px solid #6c6658;border-radius:2px;background:#191b1d;color:#e4dfd3;font:14px/1.65 "Open Sans",system-ui,"Microsoft YaHei",sans-serif;text-align:left}
#dl-ex::backdrop{background:rgba(0,0,0,.65)}
#dl-ex form{display:grid;gap:10px;margin:0}
#dl-ex h2{margin:0;color:inherit;font-size:18px}
#dl-ex p{margin:0;color:#c1bbaf;overflow-wrap:anywhere}
#dl-ex label{color:inherit;font-weight:600}
#dl-ex input{box-sizing:border-box;width:100%;min-width:0;min-height:44px;margin:0;padding:8px;border:1px solid #6c6658;border-radius:2px;background:#111315;color:#eee9df;font:14px/1.5 ui-monospace,Consolas,monospace}
#dl-ex footer{display:flex;flex-wrap:wrap;justify-content:flex-end;gap:8px}
#dl-ex button{min-height:40px;padding:6px 14px;border:1px solid #6c6658;border-radius:2px;background:#24272a;color:#eee9df;font:inherit;cursor:pointer}
#dl-ex button[type="submit"]{background:#e4dfd3;color:#191b1d;border-color:#e4dfd3}
#dl-portrait-backdrop{position:fixed;left:0;top:0;width:100vw;height:100vh;height:100dvh;z-index:10040;background:rgba(0,0,0,.58);backdrop-filter:blur(2px);opacity:0;pointer-events:none;transition:opacity .18s ease}
#dl-portrait-backdrop[data-open="1"]{opacity:1;pointer-events:auto}
#dl-portrait-panel{position:fixed;z-index:120;box-sizing:border-box;border-radius:12px;overflow:hidden;background:#0e1218;color:#eef2f7;font:13px/1.4 "Open Sans",system-ui,"Microsoft YaHei",sans-serif;border:0;box-shadow:0 10px 32px rgba(0,0,0,.58);display:flex;flex-direction:column;opacity:0;transform:translateX(-10px);transition:opacity .2s ease,transform .22s cubic-bezier(.2,.7,.2,1);pointer-events:none;user-select:none}
#dl-portrait-panel *{box-sizing:border-box}
#dl-portrait-panel button{margin:0;min-width:0;min-height:0;box-shadow:none;text-transform:none;letter-spacing:0}
#dl-portrait-panel[data-open="1"]{opacity:1;transform:none;pointer-events:auto}
#dl-portrait-panel[data-mode="overlay"]{z-index:10050;left:50vw;top:50vh;top:50dvh;transform:translate(-50%,-48%) scale(.96);max-width:calc(100vw - 28px);max-height:calc(100dvh - 48px)}
#dl-portrait-panel[data-mode="overlay"][data-open="1"]{transform:translate(-50%,-50%) scale(1)}
#dl-portrait-panel .dl-p-stage{position:relative;flex:1 1 auto;width:100%;height:100%;overflow:hidden;display:grid;place-items:center;background:radial-gradient(circle at 50% 35%,color-mix(in srgb,var(--dl-p-rim,#55C7DC) 18%,#121720),#0a0d12 75%)}
#dl-portrait-panel .dl-p-img{display:block;width:100%;height:100%;object-fit:contain;object-position:center center;transition:opacity .15s ease;margin:0;border:0;border-radius:0}
#dl-portrait-panel .dl-p-img[hidden],#dl-portrait-panel .dl-p-empty[hidden],#dl-portrait-panel .dl-p-nav[hidden],#dl-portrait-panel .dl-p-act[hidden],#dl-portrait-panel .dl-p-step[hidden]{display:none !important}
#dl-portrait-panel .dl-p-empty{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;padding:24px 16px;text-align:center}
#dl-portrait-panel .dl-p-emblem{width:76px;height:76px;border-radius:50%;display:grid;place-items:center;font:700 32px/1 "Open Sans",Georgia,serif;color:#eef2f7;background:radial-gradient(circle at 35% 30%,color-mix(in srgb,var(--dl-p-rim,#55C7DC) 36%,#1a2230),#11161f);border:2px solid var(--dl-p-rim,#55C7DC);box-shadow:0 0 24px -6px var(--dl-p-rim,#55C7DC)}
#dl-portrait-panel .dl-p-empty-txt{font-size:12.5px;color:#a7b2be}
#dl-portrait-panel .dl-p-empty-cta{padding:6px 12px;border-radius:8px;border:1px solid color-mix(in srgb,var(--dl-p-rim,#55C7DC) 65%,rgba(255,255,255,.25));background:rgba(255,255,255,.08);color:#eef2f7;font:600 12.5px/1.3 inherit;cursor:pointer;transition:background .15s,border-color .15s}
#dl-portrait-panel .dl-p-empty-cta:hover{background:rgba(255,255,255,.16);border-color:var(--dl-p-rim,#55C7DC)}
#dl-portrait-panel .dl-p-bar{position:absolute;left:0;right:0;bottom:0;z-index:2;padding:18px 8px 6px;background:linear-gradient(to top,rgba(6,8,12,.9) 0%,rgba(6,8,12,.58) 58%,transparent 100%);display:flex;flex-direction:column;gap:4px;opacity:0;pointer-events:none;transition:opacity .18s ease}
#dl-portrait-panel:hover .dl-p-bar,#dl-portrait-panel:focus-within .dl-p-bar,#dl-portrait-panel[data-empty="1"] .dl-p-bar,#dl-portrait-panel[data-mode="overlay"] .dl-p-bar{opacity:1;pointer-events:auto}
@media (hover:none){#dl-portrait-panel .dl-p-bar{opacity:1;pointer-events:auto}}
#dl-portrait-panel .dl-p-head{display:flex;align-items:center;justify-content:space-between;gap:6px;min-width:0}
#dl-portrait-panel .dl-p-name{flex:1 1 auto;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font:700 13px/1.25 inherit;color:#fff;padding-left:6px;border-left:3px solid var(--dl-p-rim,#55C7DC);text-shadow:0 1px 4px rgba(0,0,0,.85)}
#dl-portrait-panel .dl-p-actions{display:flex;align-items:center;gap:4px;flex:none}
#dl-portrait-panel .dl-p-act{flex:none;padding:2px 6px;border-radius:6px;border:1px solid rgba(255,255,255,.2);background:rgba(12,16,24,.68);backdrop-filter:blur(4px);color:#eef2f7;font:600 11px/1.3 inherit;cursor:pointer;white-space:nowrap;transition:background .15s,border-color .15s}
#dl-portrait-panel .dl-p-act:hover{background:rgba(22,30,44,.9);border-color:var(--dl-p-rim,#55C7DC)}
#dl-portrait-panel .dl-p-act[data-active="1"]{background:rgba(85,199,220,.22);border-color:var(--dl-p-rim,#55C7DC);color:#dff8ff}
#dl-portrait-panel .dl-p-nav{display:flex;align-items:center;gap:4px}
#dl-portrait-panel .dl-p-step{width:24px;height:22px;flex:none;display:grid;place-items:center;border-radius:6px;border:1px solid rgba(255,255,255,.18);background:rgba(12,16,24,.68);color:#eef2f7;font:700 13px/1 inherit;cursor:pointer;padding:0;transition:background .15s,border-color .15s}
#dl-portrait-panel .dl-p-step:hover{background:rgba(22,30,44,.9);border-color:var(--dl-p-rim,#55C7DC)}
#dl-portrait-panel .dl-p-label{flex:1 1 auto;min-width:0;text-align:center;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:11.5px;color:#d0d8e2;text-shadow:0 1px 3px rgba(0,0,0,.8)}
@media (prefers-reduced-motion:reduce){#dl-portrait-backdrop,#dl-portrait-panel,#dl-portrait-panel .dl-p-img,#dl-portrait-panel .dl-p-bar{transition:none}}
`;

  // ───────── Bản thể chính văn và tài liệu nó cần ─────────
  let Prose = null;
  function patchAvatarLib() {
    const lib = W.DLAvatars;
    if (!lib || lib.__dlSafeWrapped) return lib;
    const peopleSet = Array.isArray(lib.people) ? new Set(lib.people) : null;
    if (typeof lib.canon === 'function') {
      const origCanon = lib.canon;
      lib.canon = (name, part) => {
        try {
          const res = origCanon(name, part);
          if (!res) return null;
          return peopleSet && !peopleSet.has(res) ? null : res;
        } catch (_) { return null; }
      };
    }
    if (typeof lib.pick === 'function') {
      const origPick = lib.pick;
      lib.pick = (name, ctx) => { try { return origPick(name, ctx); } catch (_) { return null; } };
    }
    if (typeof lib.variants === 'function') {
      const origVars = lib.variants;
      lib.variants = (name, part) => { try { const r = origVars(name, part); return Array.isArray(r) ? r : []; } catch (_) { return []; } };
    }
    try { lib.__dlSafeWrapped = true; } catch (_) {}
    return lib;
  }
  function loadProse() {
    try { new W.Function(PROSE_CODE)(); Prose = W.DLProse || null; } catch (e) { console.error(`[${NAME}] Tải bản thể chính văn thất bại, chính văn hiển thị theo nguyên mẫu Tửu Quán`, e); Prose = null; }
  }
  // Đối chiếu thẻ màn: tìm theo "Thiên + Màn thứ mấy" trước, Thiên không khớp thì tìm theo tên màn; đều không tìm thấy thì trả về null, thẻ màn hiển thị theo AI viết
  const ACTS = (() => {
    const norm = (s) => String(s || '').replace(/\s+/gu, '').toLowerCase();
    const byArc = new Map(), byTitle = new Map();
    for (const [part, arc, titles] of DL_ACTS) {
      byArc.set(norm(arc), { part, arc, titles });
      titles.forEach((t, i) => { if (!byTitle.has(norm(t))) byTitle.set(norm(t), [norm(arc), i + 1]); });
    }
    return {
      resolve(q) {
        const arcKey = norm(q && q.arc);
        let hit = byArc.has(arcKey) && q.no >= 1 && q.no <= byArc.get(arcKey).titles.length ? [arcKey, q.no] : null;
        if (!hit && q && q.title && byTitle.has(norm(q.title))) hit = byTitle.get(norm(q.title));
        if (!hit) return null;
        const a = byArc.get(hit[0]);
        return { known: true, part: a.part, arc: a.arc, no: hit[1], title: a.titles[hit[1] - 1], at: hit[1], of: a.titles.length };
      },
    };
  })();
  // Biến của tầng này; tầng mà AI đang viết chưa có thì tìm ngược về tầng gần nhất trước đó hoặc biến chat
  const statCache = new Map();
  function statAt(id) {
    try {
      const v = getVariables({ type: 'message', message_id: id });
      const st = v && v.stat_data;
      return st && typeof st === 'object' && (st['Nhân vật chính'] || st['\u4e3b\u89d2']) && (st['Thời không'] || st['\u65f6\u7a7a']) ? st : null;
    } catch (_) { return null; }
  }
  function statFor(id) {
    if (statCache.has(id)) return statCache.get(id);
    let found = null;
    for (let i = id, n = 0; i >= 0 && n < 8 && !found; i -= 1, n += 1) found = statAt(i);
    if (!found) {
      try {
        const cv = getVariables({ type: 'chat' });
        const st = cv && cv.stat_data;
        if (st && typeof st === 'object' && (st['Nhân vật chính'] || st['\u4e3b\u89d2']) && (st['Thời không'] || st['\u65f6\u7a7a'])) found = st;
      } catch (_) { /* Bỏ qua */ }
    }
    statCache.set(id, found);
    return found;
  }
  let reducedMotionCached = null;
  let chosenCache = null;
  function chosen() {
    if (chosenCache) return chosenCache;
    try { chosenCache = (JSON.parse(W.localStorage.getItem(STORE_KEY) || '{}').avatars) || {}; } catch (_) { chosenCache = {}; }
    return chosenCache;
  }
  const persona = () => { try { return (typeof getPersonaAvatarPath === 'function' && getPersonaAvatarPath('current')) || null; } catch (_) { return null; } };
  // Cache độ sáng tối màu nền để tránh gọi getComputedStyle gây reflow liên tục khi cuộn hoặc stream
  let surfaceCache = null;
  function surface() {
    if (surfaceCache) return surfaceCache;
    try {
      const m = /rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)/u.exec(W.getComputedStyle(D.querySelector('#chat .mes_text') || D.getElementById('chat') || D.body).color || '');
      surfaceCache = !m ? 'dark' : ((0.2126 * m[1] + 0.7152 * m[2] + 0.0722 * m[3]) / 255 > 0.5 ? 'dark' : 'light');
    } catch (_) { surfaceCache = 'dark'; }
    return surfaceCache;
  }
  // Chủ đề, hiệu ứng động đi theo thanh trạng thái (nó ghi trên phần tử gốc của trang); khi thanh trạng thái chưa mở thì chọn chủ đề theo phần hiện tại, định hiệu ứng động theo cài đặt hệ thống
  const RENDER_REV = 'p9';
  let version = 0;
  let statVersion = 0;
  function currentLook() {
    const p = Prose && typeof Prose.getPrefs === 'function'
      ? Prose.getPrefs()
      : { theme: 'ivory', fontSize: 15, font: 'native', motion: 'full', nativeBg: false, avatarSize: 64, quote: 'single', heroAlign: 'left', sayStyle: 'editorial' };
    let motion = p.motion;
    if (motion === 'full') {
      if (reducedMotionCached == null) {
        try { reducedMotionCached = !!(W.matchMedia && W.matchMedia('(prefers-reduced-motion: reduce)').matches); } catch (_) { reducedMotionCached = false; }
      }
      if (reducedMotionCached) motion = 'reduced';
    }
    const nativeBg = !!p.nativeBg;
    const hostSurf = surface();
    const look = {
      theme: p.theme,
      fontSize: p.fontSize,
      font: p.font,
      motion,
      nativeBg,
      avatarSize: p.avatarSize || 64,
      quote: p.quote || 'single',
      heroAlign: p.heroAlign || 'left',
      sayStyle: p.sayStyle || 'editorial',
      classicTheme: p.theme === 'classic' && Prose && Prose.pure && typeof Prose.pure.resolveClassicTheme === 'function'
        ? Prose.pure.resolveClassicTheme()
        : undefined,
      hostSurface: hostSurf,
      surface: (p.theme === 'classic' || nativeBg) ? hostSurf : (p.theme === 'prism' ? 'dark' : 'light'),
    };
    look.key = `${version}|${RENDER_REV}`;
    return look;
  }
  const played = new Map();
  let generating = false, generatedAt = -1e9, streamGuardUntil = 0;
  const isHostGenerating = () => generating || !!(D.body && D.body.dataset && D.body.dataset.generating === 'true');
  const isStreamActive = () => isHostGenerating() || W.performance.now() < streamGuardUntil;
  const chatKey = () => { try { const c = ctx(); return String(c && c.getCurrentChatId ? c.getCurrentChatId() : ''); } catch (_) { return ''; } };
  function playAt(key, id) {
    const now = W.performance.now();
    if (played.has(key)) { const t = (now - played.get(key)) / 1000; return t < 3 ? t : null; }
    const live = (isHostGenerating() || now - generatedAt < 2500) && id === chat().length - 1;
    played.set(key, live ? now : -1e9);
    return live ? 0 : null;
  }

  // ───────── Loại trừ kết xuất (biến script, chỉ ảnh hưởng hiển thị) ─────────
  function readExclusion() {
    try {
      const v = getVariables({ type: 'script' }) || {};
      return { start: typeof v[EX_START] === 'string' ? v[EX_START].trim() : '', end: typeof v[EX_END] === 'string' ? v[EX_END].trim() : '' };
    } catch (_) { return { start: '', end: '' }; }
  }
  let exclusion = { start: '', end: '' };

  // ───────── Hiển thị: Diff DOM từng phần (patchFlow) + slotFlowCache trực tiếp ─────────
  const seen = new WeakMap(); // .mes_text → khóa nguyên văn khi xử lý lần trước
  let rendering = false;
  let flushMo = null; // MutationObserver của #chat: dùng takeRecords() để bỏ qua các thay đổi DOM do chính script này gây ra
  const fmtCache = new Map(); let fmtSize = 0; // Bộ nhớ đệm kết quả messageFormatting (rất nặng: showdown + regex + DOMPurify)
  const clearFmt = () => { fmtCache.clear(); fmtSize = 0; };

  // ───────── Bảo vệ chống giật cuộn / nhấp nháy TT SillyTavern & st-chatu8 & .TH-streaming ─────────
  const slotFlowCache = new WeakMap();
  let streamFloor = { textEl: null, maxH: 0, timer: 0 };
  function releaseStreamFloor(immediate) {
    if (streamFloor.timer) { W.clearTimeout(streamFloor.timer); streamFloor.timer = 0; }
    const clear = () => {
      if (streamFloor.textEl) {
        try { streamFloor.textEl.style.removeProperty('min-height'); delete streamFloor.textEl.dataset.dlStreamLock; } catch (_) {}
      }
      streamFloor.textEl = null;
      streamFloor.maxH = 0;
      streamFloor.timer = 0;
    };
    if (immediate || !streamFloor.textEl) { clear(); return; }
    streamFloor.timer = W.setTimeout(clear, 260);
  }
  function pinStreamHeight(textEl) {
    if (!textEl || !textEl.isConnected) return;
    if (streamFloor.timer) { W.clearTimeout(streamFloor.timer); streamFloor.timer = 0; }
    if (streamFloor.textEl && streamFloor.textEl !== textEl) releaseStreamFloor(true);
    const h = Math.ceil(textEl.offsetHeight || 0);
    if (h <= 0) return;
    if (streamFloor.textEl !== textEl) { streamFloor.textEl = textEl; streamFloor.maxH = h; }
    else if (h > streamFloor.maxH) streamFloor.maxH = h;
    const px = streamFloor.maxH + 'px';
    if (textEl.style.minHeight !== px) textEl.style.minHeight = px;
    if (textEl.dataset.dlStreamLock !== '1') textEl.dataset.dlStreamLock = '1';
  }
  function hasExtLive(n) {
    return !!(n && n.nodeType === 1 && ((n.matches && n.matches(EXT_LIVE_SEL)) || (n.querySelector && n.querySelector(EXT_LIVE_SEL))));
  }
  function ensureFirstDivGuard(textEl) {
    if (!textEl) return;
    const firstDiv = textEl.querySelector(':scope > div');
    if (!firstDiv || firstDiv.classList.contains('dl-first-guard')) return;
    if (firstDiv.matches(SLOT_CONTENT + ', [data-dl-zone]') || firstDiv.querySelector(SLOT_CONTENT + ', [data-dl-zone]')) {
      const guard = textEl.querySelector(':scope > .dl-first-guard') || el('div', { class: 'dl-first-guard', hidden: true, 'aria-hidden': 'true' });
      textEl.prepend(guard);
    }
  }
  function resetStaleChatu8Markers(textEl) {
    if (!textEl || textEl.querySelector('.image-tag-button, .st-chatu8-image-button, .st-chatu8-image-container')) return;
    if (textEl.dataset) {
      if ('chatu8Processed' in textEl.dataset) delete textEl.dataset.chatu8Processed;
      if ('chatu8ContentLength' in textEl.dataset) delete textEl.dataset.chatu8ContentLength;
    }
    for (const attr of [...(textEl.attributes || [])]) {
      if (attr.name && attr.name.startsWith('data-tag-inserted-')) textEl.removeAttribute(attr.name);
    }
  }
  function syncSayPreservingBubble(a, b) {
    let changed = false;
    if (a.dataset.side !== b.dataset.side) { a.dataset.side = b.dataset.side; changed = true; }
    if (a.dataset.dlpTone !== b.dataset.dlpTone) { a.dataset.dlpTone = b.dataset.dlpTone; changed = true; }
    const fa = a.querySelector(':scope > .dlp-face'), fb = b.querySelector(':scope > .dlp-face');
    if (fa && fb && fa.outerHTML !== fb.outerHTML) { fa.replaceWith(fb); changed = true; }
    const na = a.querySelector(':scope > .dlp-col > .dlp-name'), nb = b.querySelector(':scope > .dlp-col > .dlp-name');
    if (na && nb && na.outerHTML !== nb.outerHTML) { na.replaceWith(nb); changed = true; }
    if (b.__dlKey) a.__dlKey = b.__dlKey;
    if (b.__dlSayKey) a.__dlSayKey = b.__dlSayKey;
    return changed;
  }
  function nodeMatch(a, b) {
    if (a === b) return true;
    if (a.__dlKey && b.__dlKey && a.__dlKey === b.__dlKey) return true;
    if (!a.__dlKey && !b.__dlKey && a.nodeType === b.nodeType) {
      if (a.nodeType === 3) return a.nodeValue === b.nodeValue;
      if (a.nodeType === 1) return a.outerHTML === b.outerHTML;
    }
    return false;
  }
  function patchFlow(container, newNodes, preserveExt) {
    const cur = [...container.childNodes];
    if (preserveExt && container.querySelector(EXT_LIVE_SEL)) {
      let changed = false;
      if (cur.length === newNodes.length) {
        for (let i = 0; i < cur.length; i += 1) {
          const a = cur[i], b = newNodes[i];
          if (nodeMatch(a, b)) continue;
          const rb = realReuseNode(b, container);
          if (hasExtLive(a)) {
            if (a.nodeType === 1 && rb.nodeType === 1 && a.classList.contains('dlp-say') && rb.classList.contains('dlp-say')) {
              if (syncSayPreservingBubble(a, rb)) changed = true;
            }
            continue;
          }
          a.replaceWith(rb);
          changed = true;
        }
        return changed;
      }
      for (const cls of ['dlp-story', 'dlp-skill', 'dlp-qy', 'dlp-voice', 'dlp-say']) {
        const curList = cur.filter((n) => n.nodeType === 1 && n.classList.contains(cls));
        const nextList = newNodes.filter((n) => n.nodeType === 1 && n.classList.contains(cls));
        if (curList.length !== nextList.length) continue;
        for (let i = 0; i < curList.length; i += 1) {
          const a = curList[i], b = nextList[i];
          if (nodeMatch(a, b)) continue;
          const rb = realReuseNode(b, container);
          if (hasExtLive(a)) {
            if (cls === 'dlp-say' && syncSayPreservingBubble(a, rb)) changed = true;
            continue;
          }
          a.replaceWith(rb);
          changed = true;
        }
      }
      return changed;
    }
    let changed = false;
    const minLen = Math.min(cur.length, newNodes.length);
    for (let i = 0; i < minLen; i++) {
      const oldN = cur[i], newN = newNodes[i];
      if (nodeMatch(oldN, newN)) continue;
      const realN = realReuseNode(newN, container);
      if (oldN.__dlSayKey && oldN.__dlSayKey === realN.__dlSayKey && oldN.querySelector && (!oldN.querySelector('.dlp-face') || oldN.querySelector('.dlp-face[data-dl-face]'))) {
        const oldB = oldN.querySelector('.dlp-bubble');
        const newB = realN.querySelector && realN.querySelector('.dlp-bubble');
        if (oldB && newB) {
          oldB.replaceWith(newB);
          oldN.__dlKey = realN.__dlKey;
          changed = true;
          continue;
        }
      }
      oldN.replaceWith(realN);
      changed = true;
    }
    for (let i = minLen; i < newNodes.length; i++) { container.append(realReuseNode(newNodes[i], container)); changed = true; }
    for (let i = cur.length - 1; i >= newNodes.length; i--) { cur[i].remove(); changed = true; }
    return changed;
  }
  const patchChildren = (c, n) => patchFlow(c, n, false);
  function slotBucket(mes) {
    let m = slotFlowCache.get(mes);
    if (!m) { m = new Map(); slotFlowCache.set(mes, m); }
    return m;
  }

  function cloneOneWithKey(n) {
    const c = n.cloneNode(true);
    if (n.__dlKey) c.__dlKey = n.__dlKey;
    if (n.__dlSayKey) c.__dlSayKey = n.__dlSayKey;
    return c;
  }
  function realReuseNode(b, container) {
    const r = b && b.__dlReuse;
    if (!r) return b;
    return r.parentNode === container ? cloneOneWithKey(r) : r;
  }

  function formatted(text, msg, id, noCache) {
    const t = String(text || '').replace(PLACEHOLDER, '');
    if (!t.trim()) return '';
    const key = `${id}\u0001${chat().length}\u0001${msg.name || ''}\u0001${msg.is_system ? 1 : 0}${msg.is_user ? 1 : 0}\u0001${t}`;
    const hit = fmtCache.get(key);
    if (hit !== undefined) return hit;
    const out = formattedRaw(text, msg, id);
    if (noCache) return out;
    fmtCache.set(key, out);
    fmtSize += key.length + out.length;
    while (fmtSize > 1500000 && fmtCache.size > 1) { // Giới hạn ~1.5M ký tự, xóa cái cũ nhất trước
      const k = fmtCache.keys().next().value;
      fmtSize -= k.length + fmtCache.get(k).length;
      fmtCache.delete(k);
    }
    return out;
  }
  function formattedRaw(text, msg, id) {
    const t = String(text || '').replace(PLACEHOLDER, '');
    if (!t.trim()) return '';
    const c = ctx();
    inInnerFormat = true;
    try {
    try { if (c && typeof c.messageFormatting === 'function') return c.messageFormatting(t, msg.name, !!msg.is_system, !!msg.is_user, id); } catch (_) { /* Lùi về định dạng của Trợ lý Tửu Quán */ }
    try { if (typeof formatAsDisplayedMessage === 'function') return formatAsDisplayedMessage(t, { message_id: id }); } catch (_) { /* Lùi về văn bản thuần */ }
    return t.trim().split(/\r?\n(?:\s*\r?\n)+/u).map((para) => {
      const p = D.createElement('p');
      para.split(/\r?\n/u).forEach((line, idx) => {
        if (idx > 0) p.append(D.createElement('br'));
        p.append(D.createTextNode(line));
      });
      return p.outerHTML;
    }).join('');
    } finally { inInnerFormat = false; }
  }
  function ensureSlot(textEl, id) {
    if (textEl.querySelector(':scope > [data-dl-snap]')) return;
    textEl.append(el('div', { class: 'dl-snap-slot', 'data-dl-snap': String(id) }));
  }
  const userName = () => { try { const c = ctx(); return (c && c.name1) || null; } catch (_) { return null; } };
  // Một đoạn chính văn → node. Có bản thể chính văn thì giao cho nó (thẻ màn, đối thoại, chuyển cảnh, thẻ kỹ năng, tô màu tên người), không có thì dàn trang theo nguyên mẫu Tửu Quán
  function proseNodes(text, msg, id, partNo, look, streaming, reuse) {
    const clean = String(text || '').replace(PLACEHOLDER, '');
    if (!clean.trim()) return [];
    if (Prose) {
      try {
        patchAvatarLib();
        const base = `${chatKey()}:${id}:${msg.swipe_id || 0}:${partNo}`;
        return Prose.build(clean, {
          format: (src, noCache) => formatted(src, msg, id, noCache), stat: statFor(id), acts: ACTS, avatars: W.DLAvatars || null, chosen: chosen(), persona: persona(),
          userName: userName(), floor: base, playAt: (key) => playAt(key, id), streaming: !!streaming, reuse: reuse || null,
        });
      } catch (e) { console.error(`[${NAME}] Chính văn tầng ${id} vẽ không ra, hiển thị theo nguyên mẫu Tửu Quán`, e); }
    }
    const box = D.createElement('div');
    box.innerHTML = formatted(clean, msg, id);
    return [...box.childNodes];
  }
  function syncFlowMirror(sFlow, mFlow) {
    const src = [...sFlow.childNodes];
    const cur = [...mFlow.childNodes];
    const min = Math.min(cur.length, src.length);
    for (let i = 0; i < min; i++) {
      const mN = cur[i], sN = src[i];
      if (nodeMatch(mN, sN)) continue;
      if (hasExtLive(mN)) {
        if (mN.nodeType === 1 && sN.nodeType === 1 && mN.classList.contains('dlp-say') && sN.classList.contains('dlp-say')) {
          syncSayPreservingBubble(mN, cloneOneWithKey(sN));
        }
        continue;
      }
      if (mN.__dlSayKey && mN.__dlSayKey === sN.__dlSayKey && mN.querySelector && (!mN.querySelector('.dlp-face') || mN.querySelector('.dlp-face[data-dl-face]'))) {
        const oldB = mN.querySelector('.dlp-bubble');
        const newB = sN.querySelector && sN.querySelector('.dlp-bubble');
        if (oldB && newB) {
          oldB.replaceWith(newB.cloneNode(true));
          mN.__dlKey = sN.__dlKey;
          continue;
        }
      }
      mN.replaceWith(cloneOneWithKey(sN));
    }
    for (let i = min; i < src.length; i++) mFlow.append(cloneOneWithKey(src[i]));
    for (let i = cur.length - 1; i >= src.length; i--) cur[i].remove();
  }
  function syncStreamingMirror(mes, textEl, now) {
    if (!mes || !textEl || !Prose) return;
    const streamEl = mes.querySelector('.TH-streaming');
    if (!streamEl) return;
    const srcSlots = [...textEl.querySelectorAll(SLOT_CONTENT)];
    const dstSlots = [...streamEl.querySelectorAll(SLOT_CONTENT)];
    dstSlots.forEach((mSlot, i) => {
      const sSlot = srcSlots[i];
      if (!sSlot) return;
      if (sSlot.dataset.dlpKey && mSlot.dataset.dlpKey !== sSlot.dataset.dlpKey) mSlot.dataset.dlpKey = sSlot.dataset.dlpKey;
      const sFlow = sSlot.querySelector(':scope > .dlp-flow');
      if (sFlow) {
        let mFlow = mSlot.querySelector(':scope > .dlp-flow');
        if (!mFlow) {
          mFlow = D.createElement('div');
          mFlow.className = 'dlp-flow';
          mSlot.append(mFlow);
        }
        syncFlowMirror(sFlow, mFlow);
      }
      Prose.look(mSlot, sSlot.dataset.dlpFb ? Object.assign({}, now, { fbTheme: sSlot.dataset.dlpFb }) : now);
    });
    const srcUpds = [...textEl.querySelectorAll(SLOT_UPD)];
    const dstUpds = [...streamEl.querySelectorAll(SLOT_UPD)];
    dstUpds.forEach((mUpd, i) => {
      const sUpd = srcUpds[i];
      if (!sUpd || mUpd.__dlSrc === sUpd.__dlSrc) return;
      mUpd.replaceChildren(...[...sUpd.childNodes].map((n) => n.cloneNode(true)));
      mUpd.__dlSrc = sUpd.__dlSrc;
    });
  }
  // Kiểm tra xem regex hiển thị giữ chỗ trong thẻ đã bật hoặc đã tạo slot ở bất kỳ tầng nào chưa (tránh báo giả khi 1 tầng bọc thẻ hoặc đang ở fallback)
  function ownRegexEnabled() {
    try {
      if (D.querySelector('#chat [data-dl-content]')) return true;
    } catch (_) {}
    if (typeof getTavernRegexes !== 'function') return false;
    for (const opt of [{ type: 'character', name: 'current' }, { scope: 'all', enable_state: 'enabled' }]) {
      try {
        const res = getTavernRegexes(opt);
        if (Array.isArray(res) && res.some((r) => r && r.enabled !== false && OWN_REGEX.test(String(r.script_name || '')) && (!r.destination || r.destination.display !== false))) return true;
      } catch (_) {}
    }
    return false;
  }
  // Chế độ khu chính văn: chỉ điền ô giữ chỗ. Ô giữ chỗ không có (regex hiển thị chưa bật) trả về false, giao cho chế độ toàn tầng
  let warnedNoSlot = false;
  function fillSlots(mes, textEl, raw, shown, msg, id, look) {
    const slots = [...textEl.querySelectorAll(SLOT_CONTENT)];
    if (!slots.length) {
      if (!warnedNoSlot && !textEl.querySelector('[data-dl-zone]') && /^<content>[ \t]*(?:\r?\n|$)/im.test(String(raw || '')) && !ownRegexEnabled()) {
        warnedNoSlot = true;
        const text = `Trong phản hồi có <content>, nhưng regex hiển thị "Khu chính văn Đấu La" trong thẻ không có hiệu lực (regex nhân vật chưa được cho phép, hoặc đã bị tắt). Tầng này tạm thời chỉ cắt vùng <content>, frontend khác cùng tầng có thể bị vẽ lại; vui lòng cho phép regex nhân vật trong cài đặt regex.`;
        console.warn(`[${NAME}]`, text);
        try { if (W.toastr && W.toastr.warning) W.toastr.warning(text, NAME, { timeOut: 12000 }); } catch (_) {}
      }
      return false;
    }
    const keeps = currentKeeps();
    const keepsKey = keeps ? `${+!!keeps.think}${+!!keeps.interleave}${+!!keeps.type}` : '';
    let inners = [...raw.matchAll(CONTENT_ALL)].map((m) => ({ body: m[1], closed: !!m[2] }));
    if (!inners.length) inners = [...shown.matchAll(CONTENT_ALL)].map((m) => ({ body: m[1], closed: !!m[2] }));
    if (!inners.length) return false;
    const offset = inners.length > slots.length ? inners.length - slots.length : 0;
    const now = look || currentLook();
    const live = id >= chat().length - 2 ? statVersion : 0;
    const isLast = id === chat().length - 1;
    const genNow = isHostGenerating();
    const bucket = isLast ? slotBucket(mes) : null;
    let textRebuilt = false;
    let domChanged = false;
    slots.forEach((slot, i) => {
      const seg = inners[i + offset] || { body: '', closed: true };
      const inner = cleanPresetTags(excludeFloorText(seg.body, exclusion), keeps).replace(REVIEW_ALL, '');
      const isStreaming = genNow && isLast && !seg.closed;
      const textKey = [inner, msg.swipe_id || 0, keepsKey, isStreaming ? 1 : 0].join('\u0000');
      const src = [textKey, now.key, live].join('\u0000');
      const sKey = `${id}:${i}`;
      if (slot.dataset.dlpKey !== sKey) slot.dataset.dlpKey = sKey;
      const cached = bucket && bucket.get(sKey);
      let flow = slot.querySelector(':scope > .dlp-flow');
      const restored = !flow && cached && cached.flow;
      if (restored) {
        if (cached.orn && !slot.querySelector(':scope > .dlp-orn')) slot.append(cached.orn);
        flow = cached.flow;
        slot.append(flow);
        if (cached.ctrl && !slot.querySelector(':scope > .dlp-ctrl')) slot.append(cached.ctrl);
        slot.setAttribute('data-dl-filled', '1');
        domChanged = true;
      }
      if (slot.__dlSrc !== src || !flow) {
        const sameText = slot.__dlTextKey === textKey && !!flow && flow.childNodes.length > 0;
        if (!flow) {
          flow = D.createElement('div');
          flow.className = 'dlp-flow';
          slot.append(flow);
          domChanged = true;
        }
        let reuse = null;
        if (isStreaming && flow.childNodes.length) {
          reuse = new Map();
          for (const c of flow.childNodes) if (c.__dlKey && !reuse.has(c.__dlKey)) reuse.set(c.__dlKey, c);
        }
        const built = proseNodes(inner, msg, id, i, now, isStreaming, reuse);
        if (sameText && flow.querySelector(EXT_LIVE_SEL)) {
          if (patchFlow(flow, built, true)) domChanged = true;
        } else if (patchFlow(flow, built, false)) {
          domChanged = true;
        }
        if (!sameText) textRebuilt = true;
        slot.__dlTextKey = textKey;
        slot.__dlSrc = src;
        slot.setAttribute('data-dl-filled', '1');
      }
      if (Prose) {
        const fbTheme = typeof Prose.fallbackBubbleTheme === 'function' ? Prose.fallbackBubbleTheme(statFor(id)) : 'shouzha';
        Prose.look(slot, Object.assign({}, now, { fbTheme }));
      }
      if (bucket) {
        bucket.set(sKey, {
          flow,
          orn: slot.querySelector(':scope > .dlp-orn'),
          ctrl: slot.querySelector(':scope > .dlp-ctrl'),
        });
      }
    });
    const blocks = [...raw.matchAll(UPD_ALL)].map((m) => ({ block: m[1], closed: !!m[2] }));
    [...textEl.querySelectorAll(SLOT_UPD)].forEach((slot, i) => {
      const part = blocks[i];
      const src = part ? `${part.closed}\u0000${part.block}` : '';
      if (slot.__dlSrc !== src) {
        slot.replaceChildren(...(part ? [card(part)] : []));
        slot.__dlSrc = src;
        domChanged = true;
      }
    });
    if (textEl.dataset.dlpTheme && Prose) Prose.look(textEl, null);
    ensureFirstDivGuard(textEl);
    if (textRebuilt) resetStaleChatu8Markers(textEl);
    syncReview(textEl, raw);
    if (!genNow || !isLast) {
      syncBattleWidgets(textEl, id);
      ensureSlot(textEl, id);
    }
    if (isLast && genNow) { if (domChanged) pinStreamHeight(textEl); }
    else if (streamFloor.textEl === textEl && !isStreamActive()) releaseStreamFloor(true);
    syncStreamingMirror(mes, textEl, now);
    return true;
  }
  function plainNodes(text, msg, id) {
    const clean = String(text || '').replace(PLACEHOLDER, '');
    if (!clean.trim()) return [];
    const box = D.createElement('div');
    box.innerHTML = formatted(clean, msg, id);
    return [...box.childNodes];
  }
  const sameKey = (a, b) => !!a && !!b && a.length === b.length && a.every((v, i) => v === b[i]);
  function process(mes, look) {
    try { processInner(mes, look); } finally {
      if (flushMo) { try { flushMo.takeRecords(); } catch (_) {} }
    }
  }
  function processInner(mes, look) {
    if (!mes || !mes.isConnected) return;
    const id = Number(mes.getAttribute('mesid'));
    if (!Number.isInteger(id) || mes.getAttribute('is_system') === 'true') return;
    const textEl = mes.querySelector('.mes_text');
    if (!textEl || textEl.querySelector('textarea')) return;
    const cList = chat();
    const msg = cList[id] || { mes: textEl.textContent || '', is_user: mes.getAttribute('is_user') === 'true', is_system: false, name: '' };
    if (msg.is_system) return;
    const isUser = !!msg.is_user || mes.getAttribute('is_user') === 'true';
    const raw = String(msg.extra && typeof msg.extra.display_text === 'string' && msg.extra.display_text.trim() ? msg.extra.display_text : msg.mes == null ? '' : msg.mes);
    if (id === 0 && (raw.includes('<Tạo nhân vật mở đầu>') || raw.includes('\u5f00\u5c40\u521b\u5efa\u89d2\u8272'))) return;
    const now = look || currentLook();
    const keeps = currentKeeps();
    const keepsKey = keeps ? `${+!!keeps.think}${+!!keeps.interleave}${+!!keeps.type}` : '';
    const live = id >= cList.length - 2 ? statVersion : 0;
    const isLast = id === cList.length - 1;
    const genNow = isHostGenerating();
    const fastKey = [raw, msg.swipe_id || 0, now.key, live, exclusion.start, exclusion.end, keepsKey];
    const unfilledSlot = !isUser && textEl.querySelector('[data-dl-content]:not([data-dl-filled])');
    if (!unfilledSlot && sameKey(seen.get(textEl), fastKey) && (isUser || genNow || textEl.querySelector(':scope > [data-dl-snap]'))) {
      if (!isUser && textEl.querySelector(SLOT_CONTENT)) syncStreamingMirror(mes, textEl, now);
      return;
    }
    rendering = true;
    try {
      const shown = cleanPresetTags(excludeFloorText(raw, exclusion), keeps).replace(REVIEW_ALL, '');
      if (!isUser && (unfilledSlot || textEl.querySelector(SLOT_CONTENT) || HAS_CONTENT.test(shown) || HAS_CONTENT.test(raw)) && fillSlots(mes, textEl, raw, shown, msg, id, now)) {
        seen.set(textEl, fastKey);
        return;
      }
      const zoned = HAS_CONTENT.test(shown);
      if (zoned || shown !== raw || shown.includes(OPEN) || HAS_PLACEHOLDER.test(shown) || seen.has(textEl)) {
        const bucket = zoned && isLast ? slotBucket(mes) : null;
        const nodes = [];
        splitBlocks(shown).forEach((part, i) => {
          if (part.block != null) {
            const c = card(part);
            c.__dlKey = `upd:${part.closed}:${part.block}`;
            nodes.push(c);
          } else if (!zoned) {
            nodes.push(...plainNodes(part.text, msg, id));
          } else {
            let pos = 0, k = 0;
            for (const m of part.text.matchAll(CONTENT_ALL)) {
              nodes.push(...plainNodes(part.text.slice(pos, m.index), msg, id));
              const isStreaming = genNow && isLast && !m[2];
              const zKey = `${id}:z${i}.${k}`;
              const cached = bucket && bucket.get(zKey);
              let flow, box;
              let reuse = null;
              if (isStreaming && cached && cached.flow && cached.flow.childNodes.length) {
                reuse = new Map();
                for (const c of cached.flow.childNodes) if (c.__dlKey && !reuse.has(c.__dlKey)) reuse.set(c.__dlKey, c);
              }
              const nextNodes = proseNodes(m[1], msg, id, `${i}.${k}`, now, isStreaming, reuse);
              if (cached && cached.box && cached.flow) {
                box = cached.box;
                flow = cached.flow;
                patchFlow(flow, nextNodes, flow.querySelector(EXT_LIVE_SEL) != null);
              } else {
                flow = el('div', { class: 'dlp-flow' }, ...nextNodes);
                box = el('div', { 'data-dl-zone': '', 'data-dlp-key': zKey }, flow);
              }
              box.__dlKey = `zone:${i}.${k}:${m[1]}`;
              k += 1;
              if (Prose) Prose.look(box, Object.assign({}, now, { fbTheme: typeof Prose.fallbackBubbleTheme === 'function' ? Prose.fallbackBubbleTheme(statFor(id)) : 'shouzha' }));
              if (bucket) bucket.set(zKey, { box, flow });
              nodes.push(box);
              pos = m.index + m[0].length;
            }
            nodes.push(...plainNodes(part.text.slice(pos), msg, id));
          }
        });
        const snapEl = !isUser && (!genNow || !isLast) ? textEl.querySelector(':scope > [data-dl-snap]') : null;
        if (snapEl) nodes.push(snapEl);
        patchFlow(textEl, nodes, false);
        if (textEl.dataset.dlpTheme && Prose) Prose.look(textEl, null);
        if (zoned) { ensureFirstDivGuard(textEl); resetStaleChatu8Markers(textEl); }
        const thPre = [...textEl.querySelectorAll('pre')].filter((p) => !p.__dlThPoke && !p.closest('.TH-render') && IS_FRONTEND.test(p.textContent || ''));
        if (thPre.length) {
          thPre.forEach((p) => { p.__dlThPoke = true; });
          W.setTimeout(() => {
            try {
              const c = ctx();
              if (c && c.eventSource && c.event_types && c.event_types.CHARACTER_MESSAGE_RENDERED) {
                c.eventSource.emit(c.event_types.CHARACTER_MESSAGE_RENDERED, id);
              }
            } catch (_) {}
          }, 30);
        }
        if (!isUser) { syncReview(textEl, raw); syncBattleWidgets(textEl, id); if (!genNow || !isLast) ensureSlot(textEl, id); }
        if (zoned && isLast && genNow) pinStreamHeight(textEl);
        else if (streamFloor.textEl === textEl && (!zoned || !isStreamActive())) releaseStreamFloor(true);
        seen.set(textEl, fastKey);
      } else {
        if (textEl.dataset.dlpTheme && Prose) Prose.look(textEl, null);
        if (streamFloor.textEl === textEl && !isStreamActive()) releaseStreamFloor(true);
        if (!isUser) { syncReview(textEl, raw); syncBattleWidgets(textEl, id); ensureSlot(textEl, id); }
      }
    } finally {
      rendering = false;
    }
  }
    let afterRescan = null;
  function rescan(tailOnly) {
    keepsCache = undefined;
    showReview = readReview();
    relock();
    const look = currentLook();
    const list = D.querySelectorAll('#chat .mes');
    for (let i = tailOnly ? Math.max(0, list.length - 2) : 0; i < list.length; i++) process(list[i], look);
    if (afterRescan) afterRescan();
  }// ───────── Cắt bớt trước khi gửi cho AI ─────────
  function keepCount() {
    try {
      const v = getVariables({ type: 'script' })[KEEP_KEY];
      const n = Number(v);
      return Number.isFinite(n) && n >= 0 ? Math.floor(n) : DEFAULT_KEEP;
    } catch (_) { return DEFAULT_KEEP; }
  }
  const textOf = (m) => (typeof m.content === 'string' ? m.content : Array.isArray(m.content) ? m.content.filter((p) => p && p.type === 'text').map((p) => p.text).join('\n') : '');
  function mapText(m, fn) {
    if (typeof m.content === 'string') m.content = fn(m.content);
    else if (Array.isArray(m.content)) m.content.forEach((p) => { if (p && p.type === 'text' && typeof p.text === 'string') p.text = fn(p.text); });
  }
  // Nguyên văn các khối cập nhật "ngoài N tầng gần nhất" trong lịch sử trò chuyện (xóa chính xác theo nguyên văn, tránh chạm vào khối ví dụ trong hướng dẫn định dạng)
  function oldBlocks(n) {
    const floors = [], unclosed = [];
    const c = chat();
    for (let i = c.length - 1; i >= 0; i -= 1) {
      const m = c[i];
      if (!m || m.is_user || m.is_system) continue;
      const text = String(m.mes || '');
      const found = text.match(BLOCKS);
      if (found) floors.push(found);
      const cut = text.match(UNCLOSED);
      if (cut) unclosed.push(cut[0]);
    }
    return floors.slice(n).flat().concat(unclosed);
  }
  const dropExact = (text, blocks, blockSet) => {
    if (!blocks || !blocks.length || typeof text !== 'string' || !text.includes(OPEN)) return text;
    const set = blockSet || new Set(blocks);
    let out = text.replace(BLOCKS, (m) => (set.has(m) ? '' : m));
    if (out.includes(OPEN)) out = out.replace(UNCLOSED, (m) => (set.has(m) ? '' : m));
    return out;
  };
  function trimChat(list, n) {
    let removed = 0;
    const withBlock = [];
    list.forEach((m, i) => { if (m && m.role === 'assistant' && HAS_BLOCK.test(textOf(m))) withBlock.push(i); });
    const keep = new Set(withBlock.slice(Math.max(0, withBlock.length - n)));
    for (const i of withBlock) {
      if (keep.has(i)) continue;
      mapText(list[i], (t) => t.replace(BLOCKS, () => { removed += 1; return ''; }));
    }
    list.forEach((m) => { if (m && m.role === 'assistant') mapText(m, (t) => t.replace(UNCLOSED, () => { removed += 1; return ''; })); });
    const old = oldBlocks(n);
    const oldSet = old.length ? new Set(old) : null;
    for (const m of list) {
      if (!m) continue;
      mapText(m, (t) => {
        let out = oldSet ? dropExact(t, old, oldSet) : t;
        if (out !== t) removed += 1;
        if (m.role === 'assistant') out = out.replace(PLACEHOLDER, '');
        return out;
      });
    }
    return removed;
  }
  function trimText(prompt, n) {
    const old = oldBlocks(n);
    const oldSet = old.length ? new Set(old) : null;
    let removed = 0;
    let out = prompt;
    if (oldSet && typeof prompt === 'string' && prompt.includes(OPEN)) {
      out = out.replace(BLOCKS, (m) => (oldSet.has(m) ? (removed += 1, '') : m));
      if (out.includes(OPEN)) out = out.replace(UNCLOSED, (m) => (oldSet.has(m) ? (removed += 1, '') : m));
    }
    out = out.replace(PLACEHOLDER, '');
    return { out, removed };
  }

  /* CSS .dl-review-b giữ định dạng cho thẻ thẩm tra cốt lõi */

  // ───────── Thẩm tra cốt lõi & BEFORE_REGEX hook ─────────
  let showReview = false;
  let inInnerFormat = false;
  let keepsCache;
  let selfEmitDepth = 0;
  const pendingNotify = new Map();
  function readReview() {
    try {
      const vars = getVariables({ type: 'script' }) || {};
      for (const k of [REVIEW_KEY, ...REVIEW_KEY_ALT]) {
        const v = vars[k];
        if (v === true || v === 'true') return true;
      }
      return false;
    } catch (_) { return false; }
  }
  function syncReview(textEl, raw) {
    const old = textEl.querySelector('.dl-review');
    const all = showReview ? [...raw.matchAll(new RegExp(REVIEW.source, 'gimu'))] : [];
    const body = all.map((m) => `【${m[1]}】\n${(m[2] || '').trim()}`).filter(Boolean).join('\n\n');
    if (!body) { if (old) old.remove(); return; }
    if (old && old.__dlSrc === body) return;
    const node = el('details', { class: 'dl-upd dl-review' },
      el('summary', null, el('b', { text: 'Hồ sơ thẩm tra (Cốt lõi / Chiến đấu)' }), el('span', { class: 'dl-upd-n', text: 'Hiển thị gỡ lỗi (biến kịch bản "Hiển thị thẩm tra cốt lõi"); AI không thấy đoạn này' })),
      el('div', { class: 'dl-upd-b dl-review-b', text: body }));
    node.__dlSrc = body;
    if (old) { old.replaceWith(node); return; }
    const slot = textEl.querySelector(SLOT_CONTENT);
    if (slot && slot.parentNode) slot.parentNode.insertBefore(node, slot); else textEl.prepend(node);
  }

  // ───────── Xúc xắc đối kháng 2d10 & Thẻ giao phong (chỉ chạy khi đang giao chiến hoặc có chiến thuật, không chống bốc phét khi thường ngày) ─────────
  const ESCAPE_INTENT_RE = /(?:rút lui|bỏ chạy|thoát chiến|thoát thân|đột vây|chạy trốn|rời đi|đình chiến|hòa giải|thu tay|lùi bước)/iu;

  function latestUserMessage() {
    const c = chat();
    for (let i = c.length - 1; i >= 0; i -= 1) {
      const m = c[i];
      if (!m || m.is_system) continue;
      if (m.is_user) return String(m.mes || '');
      break;
    }
    for (let i = c.length - 1; i >= 0; i -= 1) {
      const m = c[i];
      if (m && m.is_user && !m.is_system) return String(m.mes || '');
    }
    return '';
  }

  function prepareBattleVerdict(stat, userText, rand = Math.random) {
    if (!stat || !stat['Nhân vật chính'] || typeof rollBattleVerdict !== 'function') return null;
    const B = stat['Chiến đấu'] || {};
    const hasOpps = Object.keys(B['Đối thủ'] || {}).length > 0;
    const hasTactic = !!(B['Chiến thuật'] && B['Chiến thuật']['Chỉ lệnh']);
    if (!B['Đang giao chiến'] && !hasTactic) return null;
    if (!hasOpps && !(B['Chiến thuật'] && B['Chiến thuật']['Mục tiêu'] && stat['Nhân vật'] && stat['Nhân vật'][B['Chiến thuật']['Mục tiêu']])) return null;
    const txt = String(userText || '');
    const forceEscape = !hasTactic && ESCAPE_INTENT_RE.test(txt);
    return rollBattleVerdict(stat, { userText: txt, forceEscape, rand });
  }

  function syncBattleWidgets(textEl, id) {
    const oldCard = textEl.querySelector('.dl-verdict');
    const ownStat = statAt(id);
    const v = ownStat && ownStat['Chiến đấu'] && ownStat['Chiến đấu']['Phán quyết'];
    if (!v || typeof v !== 'object') {
      if (oldCard) oldCard.remove();
      return;
    }
    const bad = /^(?:Bị đẩy lùi trúng thương|Thất bại trọng thương|Đột vây trúng thương|Phá phòng chệch hướng)$/u.test(v['Mức độ'] || '');
    const dH = v['Xúc xắc phe ta'], dF = v['Xúc xắc đối phương'];
    const net = Number(v['Điểm thắng ròng']) || 0;
    const diceTxt = dH && dF
      ? `2d10 [${dH.d1}+${dH.d2}] vs [${dF.d1}+${dF.d2}] (Ròng ${net >= 0 ? '+' + net : net})`
      : (v['Chế độ'] || 'Đối kháng');
    const pMe = typeof fmtPower === 'function' ? fmtPower(v['Chiến lực phe ta']) : v['Chiến lực phe ta'];
    const pFoe = v['Chiến lực đối phương'] ? (typeof fmtPower === 'function' ? fmtPower(v['Chiến lực đối phương']) : v['Chiến lực đối phương']) : '';
    const sumText = `${v['Tên phe ta'] || 'Nhân vật chính'} ${pMe}${pFoe ? ` vs ${v['Tên đối phương']} ${pFoe} (${v['Văn bản tỷ lệ'] || ''})` : ` vs ${v['Tên đối phương'] || ''}`}`;
    const vKey = JSON.stringify([v['Hiệp'], v['Mức độ'], v['Điểm thắng ròng']]);

    if (!oldCard || oldCard.__dlKey !== vKey) {
      const cardNode = el('details', { class: 'dl-verdict', 'data-bad': bad ? '1' : null },
        el('summary', null,
          el('b', { text: `⚔️ Hiệp ${v['Hiệp'] || 1} giao phong` }),
          el('span', { class: 'dl-verdict-tag', text: v['Mức độ'] || 'Giằng co' }),
          el('span', { class: 'dl-upd-n', text: `${sumText} ｜ ${diceTxt}` })),
        el('div', { class: 'dl-verdict-b' },
          el('div', { text: `Chiến thuật: ${v['Chiến thuật'] || 'Giao phong thường quy'} ｜ Chế độ: ${v['Chế độ'] || 'Đối kháng trực diện'}` }),
          (v['Chi tiết hiệu chỉnh'] && v['Chi tiết hiệu chỉnh'].length) ? el('div', { text: `Hiệu chỉnh: ${v['Chi tiết hiệu chỉnh'].join('; ')}` }) : null,
          el('div', { text: `Tổn thất tham khảo: Địch khoảng ${v['Trừ máu địch'] ? v['Trừ máu địch'].join('%～') + '%' : '—'} ｜ Phe ta khoảng ${v['Trừ máu phe ta'] ? v['Trừ máu phe ta'].join('%～') + '%' : '—'}` })));
      cardNode.__dlKey = vKey;
      if (oldCard) oldCard.replaceWith(cardNode);
      else {
        const anchor = textEl.querySelector(SLOT_CONTENT) || textEl.firstChild;
        if (anchor && anchor.parentNode) anchor.parentNode.insertBefore(cardNode, anchor);
        else textEl.prepend(cardNode);
      }
    }
  }
  function beforeRegex(mes, info) {
    if (inInnerFormat || typeof mes !== 'string' || !mes) return mes;
    if (info && (info.isSystem || info.isUser || info.isReasoning)) return mes;
    if (info && Number(info.messageId) === 0 && (mes.includes('<Tạo nhân vật mở đầu>') || mes.includes('\u5f00\u5c40\u521b\u5efa\u89d2\u8272'))) return mes;
    const s = typeof unwrapProtocolFences === 'function' && /(`{3,}|~{3,})/u.test(mes) ? unwrapProtocolFences(mes) : mes;
    if (!HAS_CONTENT.test(s)) return mes;
    return s
      .replace(REVIEW_ALL, '')
      .replace(CONTENT_ALL, '<div data-dl-content="1"></div>')
      .replace(UPD_ALL, '<div data-dl-upd="1"></div>');
  }
  function ensureFormatHook() {
    const c = ctx(), mf = c && c.messageFormatter;
    if (!mf || typeof mf.addHook !== 'function' || W[FMT_HOOK]) return;
    const stage = (mf.stage && mf.stage.BEFORE_REGEX) || 'beforeRegex';
    const order = mf.order && typeof mf.order.EARLIEST === 'number' ? mf.order.EARLIEST : 0;
    try {
      mf.addHook((mes, info) => {
        const cur = W[GLOBAL];
        return cur && typeof cur._beforeRegex === 'function' ? cur._beforeRegex(mes, info) : mes;
      }, { stage, order });
      W[FMT_HOOK] = true;
    } catch (_) {}
  }
  function currentKeeps() {
    if (keepsCache !== undefined) return keepsCache;
    const list = activeDisplayRegexes();
    if (!list.length) { keepsCache = null; return null; }
    let think = false, interleave = false, type = false;
    for (const r of list) {
      const f = String(r.find_regex || '');
      if (!think && /think/iu.test(f)) think = true;
      if (!interleave && /interleaving/iu.test(f)) interleave = true;
      if (!type && /<\\?\/?type\b/iu.test(f)) type = true;
    }
    keepsCache = think || interleave || type ? { think, interleave, type } : null;
    return keepsCache;
  }
  function activeDisplayRegexes() {
    if (typeof getTavernRegexes !== 'function') return [];
    const all = [];
    let ok = false;
    for (const opt of [{ type: 'global' }, { type: 'preset', name: 'in_use' }, { type: 'character', name: 'current' }]) {
      try {
        const res = getTavernRegexes(opt);
        if (Array.isArray(res)) { ok = true; all.push(...res); }
      } catch (_) {}
    }
    if (!ok) {
      try { const res = getTavernRegexes({ scope: 'all', enable_state: 'enabled' }); if (Array.isArray(res)) all.push(...res); } catch (_) { return []; }
    }
    return all.filter((r) => r && r.enabled !== false && !OWN_REGEX.test(String(r.script_name || '')) && !/^(?:Đấu La\s*·\s*Ẩn thẩm tra cốt lõi|\u6597\u7f57\u6838\u5fc3\u5ba1\u67e5)/iu.test(String(r.script_name || ''))
      && (!r.destination || r.destination.display !== false) && (!r.source || r.source.ai_output !== false));
  }

  // ───────── Khóa kết cục tử kiếp khí vận (dùng chung W.__DL_END_LOCK__ với các script Cốt lõi) ─────────
  const LOCK_ATTR = 'data-dlc-ended';
  const LOCK_BTNS = ['#send_but', '#mes_continue', '#mes_impersonate', '#option_regenerate', '#option_continue', '#option_impersonate', '#chat .last_mes .swipe_right'];
  const LOCK_TIP = 'Ván này đã khép lại. Muốn chơi lại, hãy xóa tầng kết cục cuối cùng.';
  const LOCK_STYLE = 'dl-end-lock';
  function createEndingLock(win, owner, label) {
    const doc = win.document;
    let mine = null;
    const table = () => {
      const m = win.__DL_END_LOCK__;
      if (m && typeof m.get === 'function' && typeof m.set === 'function') return m;
      return (win.__DL_END_LOCK__ = new win.Map());
    };
    function paint() {
      const m = table(), root = doc.documentElement, ta = doc.getElementById('send_textarea');
      const first = m.size ? m.keys().next().value : null;
      if (first) {
        if (root.getAttribute(LOCK_ATTR) !== first) root.setAttribute(LOCK_ATTR, first);
        let st = doc.getElementById(LOCK_STYLE);
        if (!st) { st = doc.createElement('style'); st.id = LOCK_STYLE; doc.head.appendChild(st); }
        const css = `html[${LOCK_ATTR}] :is(${LOCK_BTNS.join(',')}){display:none !important}`;
        if (st.textContent !== css) st.textContent = css;
        if (ta && !('dlcPlaceholder' in ta.dataset)) { ta.dataset.dlcPlaceholder = ta.placeholder || ''; ta.placeholder = LOCK_TIP; ta.readOnly = true; }
        return;
      }
      root.removeAttribute(LOCK_ATTR);
      const st = doc.getElementById(LOCK_STYLE);
      if (st) st.remove();
      if (ta && 'dlcPlaceholder' in ta.dataset) { ta.placeholder = ta.dataset.dlcPlaceholder; delete ta.dataset.dlcPlaceholder; ta.readOnly = false; }
    }
    function set(ending) {
      const m = table();
      if (ending) {
        const why = ending['Nguyên nhân tử vong'] || ending['\u6b7b\u56e0'] || '';
        mine = { cause: why };
        m.set(owner, { 'Nguyên nhân tử vong': why });
      } else { mine = null; m.delete(owner); }
      paint();
    }
    function note() {
      try {
        const why = mine && mine.cause ? ` (${String(mine.cause).slice(0, 40)})` : '';
        if (win.toastr && win.toastr.warning) win.toastr.warning(`Ván này đã kết thúc${why}, không thể đẩy tiếp cốt truyện. Muốn làm lại, hãy xóa tầng kết cục.`, label, { preventDuplicates: true, timeOut: 6000 });
      } catch (_) {}
    }
    function blockKeys(e) {
      if (!mine || e.key !== 'Enter' || e.isComposing) return;
      const ta = doc.getElementById('send_textarea');
      if (e.ctrlKey && doc.querySelector('#chat .mes_edit_done, #chat .mes_reasoning_edit_done')) {
        const btn = doc.querySelector('#chat .mes_edit_done, #chat .mes_reasoning_edit_done');
        if (btn && btn.offsetParent) return;
      }
      if (e.ctrlKey || e.altKey || (doc.activeElement === ta && !e.shiftKey)) { e.preventDefault(); e.stopImmediatePropagation(); note(); }
    }
    function blockClicks(e) {
      if (!mine || !e.target || !e.target.closest) return;
      if (e.target.closest(LOCK_BTNS.join(','))) { e.preventDefault(); e.stopImmediatePropagation(); note(); }
    }
    const stopper = (isEnded) => (type, _opt, dry) => {
      if (dry || type === 'quiet' || !isEnded()) return;
      try { const c = ctx(); if (c && typeof c.stopGeneration === 'function') c.stopGeneration(); } catch (e) { console.warn(`[${label}] Không dừng được lượt tạo`, e); }
      note();
    };
    let attached = false;
    function attach(listen, isEnded) {
      listen((window.tavern_events || win.tavern_events || {}).GENERATION_AFTER_COMMANDS || 'GENERATION_AFTER_COMMANDS', stopper(isEnded));
      win.addEventListener('keydown', blockKeys, true);
      doc.addEventListener('click', blockClicks, true);
      attached = true;
    }
    function detach() {
      if (attached) { win.removeEventListener('keydown', blockKeys, true); doc.removeEventListener('click', blockClicks, true); attached = false; }
      try { set(null); } catch (_) {}
    }
    return { set, attach, detach, locked: () => !!mine };
  }
  const luckEnding = (st) => {
    const h = st && (st['Nhân vật chính'] || st['\u4e3b\u89d2']);
    const q = h && (h['Khí vận'] || h['\u6c14\u8fd0']);
    const e = q && (q['Kết cục'] || q['\u7ed3\u5c40']);
    return e && typeof e === 'object' && (e['Đã kết thúc'] === true || e['\u5df2\u7ec8\u7ed3'] === true) ? e : null;
  };
  function latestStat() {
    for (let i = chat().length - 1; i >= 0; i -= 1) { const st = statAt(i); if (st) return st; }
    return null;
  }
  const luckLock = createEndingLock(W, 'Khí vận', NAME);
  function relock() { try { luckLock.set(luckEnding(latestStat())); } catch (e) { console.warn(`[${NAME}] Cập nhật khóa kết cục thất bại`, e); } }

  // ───────── Hộp thoại cài đặt "Loại trừ kết xuất" ─────────
  let exDialog = null;
  function closeExclusion() { if (exDialog) { try { if (exDialog.open) exDialog.close(); } catch (_) { /* Đã đóng */ } exDialog.remove(); exDialog = null; } }
  function openExclusion(onSaved) {
    if (exDialog && exDialog.isConnected) { const first = exDialog.querySelector('input'); if (first) first.focus(); return; }
    const saved = readExclusion();
    const input = (id, value, hint) => el('input', { id, type: 'text', value, maxlength: '200', autocomplete: 'off', spellcheck: 'false', placeholder: hint });
    const start = input('dl-ex-start', saved.start, '<thinking>'), end = input('dl-ex-end', saved.end, '</thinking>');
    const status = el('p', { role: 'status', 'aria-live': 'polite' });
    const button = (text, type) => el('button', { type: type || 'button', text });
    const save = button('Lưu và áp dụng', 'submit'), clear = button('Xóa trống và tắt'), cancel = button('Hủy bỏ');
    const form = el('form', null,
      el('h2', { id: 'dl-ex-title', text: 'Loại trừ kết xuất' }),
      el('p', { text: 'Điền hai thẻ để ẩn nội dung bên trong và chính các thẻ đó. Khi chỉ điền thẻ kết thúc, sẽ ẩn toàn bộ chữ từ đầu tầng này đến thẻ kết thúc.' }),
      el('label', { for: 'dl-ex-start', text: 'Thẻ bắt đầu (có thể để trống)' }), start,
      el('label', { for: 'dl-ex-end', text: 'Thẻ kết thúc' }), end,
      el('p', { text: 'Chỉ ảnh hưởng đến hiển thị tầng, không sửa lịch sử trò chuyện và cũng không sửa nội dung gửi cho AI. Sau khi lưu sẽ có hiệu lực với cả tầng hiện có và tầng sau này.' }),
      status, el('footer', null, clear, cancel, save));
    const dialog = el('dialog', { id: 'dl-ex', 'aria-labelledby': 'dl-ex-title' }, form);
    let busy = false;
    async function apply(disable) {
      if (busy) return;
      const next = disable ? { start: '', end: '' } : { start: start.value.trim(), end: end.value.trim() };
      if (next.start && !next.end) { status.textContent = 'Vui lòng điền thẻ kết thúc; khi chỉ loại trừ theo thẻ kết thúc, hãy để trống thẻ bắt đầu.'; end.focus(); return; }
      if (next.start && next.start === next.end) { status.textContent = 'Thẻ bắt đầu và thẻ kết thúc phải khác nhau.'; end.focus(); return; }
      busy = true;
      status.textContent = 'Đang lưu…';
      try {
        if (typeof insertOrAssignVariables !== 'function') throw new Error('Không tìm thấy giao diện lưu biến kịch bản, vui lòng xác nhận Trợ lý Tửu Quán đã được bật');
        await insertOrAssignVariables({ [EX_START]: next.start, [EX_END]: next.end }, { type: 'script' });
        closeExclusion();
        onSaved();
      } catch (e) { status.textContent = 'Lưu thất bại: ' + ((e && e.message) || 'Vui lòng thử lại'); } finally { busy = false; }
    }
    form.addEventListener('submit', (e) => { e.preventDefault(); apply(false); });
    clear.addEventListener('click', () => apply(true));
    cancel.addEventListener('click', closeExclusion);
    dialog.addEventListener('close', closeExclusion);
    exDialog = dialog;
    D.body.append(dialog);
    try { dialog.showModal(); } catch (_) { dialog.setAttribute('open', ''); }
    start.focus();
  }
  // Nhắc một lần khi regex đang bật cũng đang xử lý cùng thứ đó: làm cả hai bên sẽ bị trùng lặp hoặc xung đột lẫn nhau
  function warnRegexes() {
    const list = activeDisplayRegexes();
    const hit = list.filter((r) => {
      const find = String(r.find_regex || '');
      if (!W[FMT_HOOK] && /UpdateVariable/iu.test(find)) return true;
      return /StatusPlaceHolder|<\\?\/?(?:story|scene|skill)\b/iu.test(find) || (/\\\{|\{\(/u.test(find) && /[「“]/u.test(find));
    }).map((r) => `「${r.script_name || 'Chưa đặt tên'}」`);
    if (!hit.length) return;
    const text = `Các regex đang bật này cũng đang xử lý khối cập nhật biến, thẻ màn, chuyển cảnh, thẻ kỹ năng hoặc lời thoại: ${hit.join(', ')}. Những thứ này hiện do kịch bản "${NAME}" hiển thị, làm cả hai bên sẽ bị trùng lặp hoặc xung đột lẫn nhau, nên tắt chúng đi.`;
    console.warn(`[${NAME}]`, text);
    try { if (W.toastr && W.toastr.warning) W.toastr.warning(text, NAME, { timeOut: 15000 }); } catch (_) { /* Không có toastr */ }
  }

  // ───────── Khung ảnh nhân vật bên trái (bấm avatar hộp thoại để mở/đóng) ─────────
  const PORTRAIT_DB = 'dl_portraits_v1';
  const PORTRAIT_STORE = 'portraits';
  const portraitStore = (() => {
    const mem = new Map();
    let dbPromise = null;
    function openDb() {
      if (dbPromise) return dbPromise;
      dbPromise = new Promise((resolve) => {
        let settled = false;
        const done = (db) => { if (!settled) { settled = true; resolve(db); } };
        let t = 0;
        try {
          if (!W.indexedDB) { done(null); return; }
          t = W.setTimeout(() => done(null), 1500);
          const req = W.indexedDB.open(PORTRAIT_DB, 1);
          req.onupgradeneeded = () => {
            const db = req.result;
            if (!db.objectStoreNames.contains(PORTRAIT_STORE)) db.createObjectStore(PORTRAIT_STORE, { keyPath: 'key' });
          };
          req.onsuccess = () => { if (t) W.clearTimeout(t); done(req.result); };
          req.onerror = () => { if (t) W.clearTimeout(t); done(null); };
          req.onblocked = () => { if (t) W.clearTimeout(t); done(null); };
        } catch (_) { if (t) try { W.clearTimeout(t); } catch (__) {} done(null); }
      });
      return dbPromise;
    }
    async function get(key) {
      if (!key) return null;
      const db = await openDb();
      if (!db) return mem.get(key) || null;
      return new Promise((resolve) => {
        let settled = false;
        const done = (v) => { if (!settled) { settled = true; resolve(v); } };
        let t = 0;
        try {
          t = W.setTimeout(() => done(mem.get(key) || null), 1500);
          const tx = db.transaction(PORTRAIT_STORE, 'readonly');
          const req = tx.objectStore(PORTRAIT_STORE).get(key);
          req.onsuccess = () => { if (t) W.clearTimeout(t); done(req.result || mem.get(key) || null); };
          req.onerror = () => { if (t) W.clearTimeout(t); done(mem.get(key) || null); };
        } catch (_) { if (t) try { W.clearTimeout(t); } catch (__) {} done(mem.get(key) || null); }
      });
    }
    async function set(key, blob) {
      if (!key || !blob) return;
      const record = { key, blob, updatedAt: Date.now() };
      mem.set(key, record);
      const db = await openDb();
      if (!db) return;
      return new Promise((resolve) => {
        try {
          const tx = db.transaction(PORTRAIT_STORE, 'readwrite');
          tx.objectStore(PORTRAIT_STORE).put(record);
          tx.oncomplete = () => resolve();
          tx.onerror = () => resolve();
        } catch (_) { resolve(); }
      });
    }
    async function del(key) {
      if (!key) return;
      mem.delete(key);
      const db = await openDb();
      if (!db) return;
      return new Promise((resolve) => {
        try {
          const tx = db.transaction(PORTRAIT_STORE, 'readwrite');
          tx.objectStore(PORTRAIT_STORE).delete(key);
          tx.oncomplete = () => resolve();
          tx.onerror = () => resolve();
        } catch (_) { resolve(); }
      });
    }
    return { get, set, del };
  })();

  function preparePortraitBlob(file) {
    if (!file) return Promise.resolve(null);
    if (file.type === 'image/gif' || file.size <= 3 * 1024 * 1024) return Promise.resolve(file);
    return new Promise((resolve) => {
      const url = W.URL && W.URL.createObjectURL ? W.URL.createObjectURL(file) : null;
      if (!url) { resolve(file); return; }
      const img = new W.Image();
      img.onload = () => {
        try {
          const maxSide = 1600;
          const scale = Math.min(1, maxSide / Math.max(img.naturalWidth || 1, img.naturalHeight || 1));
          const w = Math.max(1, Math.round((img.naturalWidth || 1) * scale));
          const h = Math.max(1, Math.round((img.naturalHeight || 1) * scale));
          const c = D.createElement('canvas');
          c.width = w; c.height = h;
          const ctx2d = c.getContext('2d');
          ctx2d.drawImage(img, 0, 0, w, h);
          W.URL.revokeObjectURL(url);
          if (typeof c.toBlob === 'function') {
            c.toBlob((b) => {
              if (b) { resolve(b); return; }
              c.toBlob((b2) => resolve(b2 || file), 'image/jpeg', 0.9);
            }, 'image/webp', 0.9);
          } else resolve(file);
        } catch (_) {
          try { W.URL.revokeObjectURL(url); } catch (__) {}
          resolve(file);
        }
      };
      img.onerror = () => {
        try { W.URL.revokeObjectURL(url); } catch (_) {}
        resolve(file);
      };
      img.src = url;
    });
  }

  // Làm nét đường viền anime bằng bộ lọc CAS (Contrast Adaptive Sharpening)
  function createPortraitController() {
    const state = {
      open: false,
      key: '',
      rawName: '',
      displayName: '',
      part: '',
      rim: '',
      faceImgSrc: '',
      items: [],
      index: 0,
      objectUrl: null,
      reqId: 0,
    };

    const backdrop = el('div', { id: 'dl-portrait-backdrop', 'data-open': '0', 'aria-hidden': 'true' });
    const imgEl = el('img', { class: 'dl-p-img', alt: '', decoding: 'async', draggable: 'false', hidden: true });
    const emblemEl = el('div', { class: 'dl-p-emblem', text: '?' });
    const emptyCta = el('button', { type: 'button', class: 'dl-p-empty-cta', text: 'Tải ảnh nhân vật' });
    const emptyEl = el('div', { class: 'dl-p-empty', hidden: true },
      emblemEl,
      el('div', { class: 'dl-p-empty-txt', text: 'Chưa có ảnh nhân vật' }),
      emptyCta);

    const stageEl = el('div', { class: 'dl-p-stage' }, imgEl, emptyEl);

    const nameEl = el('div', { class: 'dl-p-name', text: '' });
    const uploadActionBtn = el('button', { type: 'button', class: 'dl-p-act', title: 'Tải ảnh đứng HD sắc nét cho nhân vật này', text: 'Đổi ảnh' });
    const delActionBtn = el('button', { type: 'button', class: 'dl-p-act', title: 'Xóa ảnh riêng, quay về ảnh mặc định', text: 'Xóa', hidden: true });
    const actionsEl = el('div', { class: 'dl-p-actions' }, uploadActionBtn, delActionBtn);
    const headEl = el('div', { class: 'dl-p-head' }, nameEl, actionsEl);

    const prevBtn = el('button', { type: 'button', class: 'dl-p-step', title: 'Ảnh trước', text: '‹' });
    const labelEl = el('div', { class: 'dl-p-label', text: '' });
    const applyBtn = el('button', { type: 'button', class: 'dl-p-act', title: 'Đặt làm avatar khung thoại', text: 'Dùng', hidden: true });
    const nextBtn = el('button', { type: 'button', class: 'dl-p-step', title: 'Ảnh sau', text: '›' });
    const navEl = el('div', { class: 'dl-p-nav', hidden: true }, prevBtn, labelEl, applyBtn, nextBtn);

    const barEl = el('div', { class: 'dl-p-bar' }, headEl, navEl);
    const panel = el('aside', { id: 'dl-portrait-panel', role: 'dialog', 'aria-label': 'Ảnh nhân vật', 'data-open': '0', 'data-mode': 'dock', 'data-layout': 'tall', 'data-empty': '0' }, stageEl, barEl);
    const fileInput = el('input', { type: 'file', accept: 'image/*', hidden: true });

    let dead = false;
    let closeRevokeTimer = 0;
    function mountDom() {
      if (!D.body) return;
      if (!D.getElementById('dl-portrait-backdrop')) D.body.append(backdrop);
      if (!D.getElementById('dl-portrait-panel')) D.body.append(panel);
      if (!fileInput.isConnected) D.body.append(fileInput);
    }

    function revokeUrl() {
      if (closeRevokeTimer) {
        try { W.clearTimeout(closeRevokeTimer); } catch (_) {}
        closeRevokeTimer = 0;
      }
      if (state.objectUrl) {
        try { W.URL.revokeObjectURL(state.objectUrl); } catch (_) {}
        state.objectUrl = null;
      }
    }

    function clearActiveFaces() {
      try {
        D.querySelectorAll('#chat .dlp-face[data-dl-face-active]').forEach((n) => n.removeAttribute('data-dl-face-active'));
      } catch (_) {}
    }

    function faceMatchesCurrent(n) {
      const k = n.getAttribute('data-dl-face-key');
      if (k) return k === state.key;
      const sayEl = n.closest ? n.closest('.dlp-say') : null;
      const nmEl = sayEl ? sayEl.querySelector('.dlp-col > .dlp-name') : null;
      const nm = nmEl ? String(nmEl.textContent || '').trim() : '';
      return !!nm && (nm === state.key || nm === state.displayName || nm === state.rawName);
    }

    function syncActiveFacesIn(scope) {
      if (!state.open || !state.key) return;
      try {
        (scope || D).querySelectorAll('.dlp-face').forEach((n) => {
          if (faceMatchesCurrent(n)) n.setAttribute('data-dl-face-active', '1');
          else n.removeAttribute('data-dl-face-active');
        });
      } catch (_) {}
    }

    function syncActiveFaces() {
      clearActiveFaces();
      const chatRoot = D.getElementById('chat');
      if (chatRoot) syncActiveFacesIn(chatRoot);
    }

    function readStoreRaw() {
      try { return JSON.parse(W.localStorage.getItem(STORE_KEY) || '{}') || {}; } catch (_) { return {}; }
    }

    function currentSavedPick(key, rawName) {
      const av = readStoreRaw().avatars || {};
      const canon = W.DLAvatars && typeof W.DLAvatars.canon === 'function' ? W.DLAvatars.canon(rawName, state.part) : null;
      const entry = av[key] || (canon && av[canon]) || av[rawName] || null;
      return entry && entry.pick ? entry.pick : '';
    }

    function resolveItems(key, rawName, part, faceImgSrc, customRec) {
      const items = [];
      const seenSrc = new Set();
      const pushItem = (item) => {
        if (!item || !item.src || seenSrc.has(item.src)) return;
        seenSrc.add(item.src);
        items.push(item);
      };
      revokeUrl();
      if (customRec && customRec.blob && W.URL && W.URL.createObjectURL) {
        state.objectUrl = W.URL.createObjectURL(customRec.blob);
        pushItem({ kind: 'custom', key: 'custom', label: 'Ảnh riêng (HD)', src: state.objectUrl, isCustom: true });
      }
      const ch = chosen();
      const canon = W.DLAvatars && typeof W.DLAvatars.canon === 'function' ? W.DLAvatars.canon(rawName, part) : null;
      const mine = ch[key] || (canon && ch[canon]) || ch[rawName] || null;
      if (mine && mine.src) {
        pushItem({ kind: 'chosen', key: 'chosen', label: 'Ảnh tùy chỉnh (Thanh trạng thái)', src: mine.src });
      }
      if (W.DLAvatars && typeof W.DLAvatars.variants === 'function') {
        try {
          patchAvatarLib();
          const list = W.DLAvatars.variants(key, part);
          const vars = list && list.length ? list : W.DLAvatars.variants(rawName, part);
          for (const v of vars || []) {
            if (v && v.src) pushItem({ kind: 'variant', key: v.key, label: v.label || 'Mặc định', src: v.src });
          }
        } catch (_) {}
      }
      if (faceImgSrc) {
        pushItem({ kind: 'face', key: 'face', label: 'Ảnh hiện tại', src: faceImgSrc });
      }
      return items;
    }

    function isMobileDevice() {
      try {
        if (W.matchMedia && (W.matchMedia('(pointer: coarse)').matches || W.matchMedia('(hover: none)').matches)) return true;
        if (W.navigator && /Android|iPhone|iPad|iPod|Mobile/i.test(W.navigator.userAgent || '')) return true;
      } catch (_) {}
      return false;
    }

    function positionPanel() {
      if (!state.open || dead) return;
      mountDom();
      const sheld = D.getElementById('sheld');
      const chatEl = D.getElementById('chat');
      const topBar = D.getElementById('top-settings-holder') || D.getElementById('top-bar');
      const topRect = topBar ? topBar.getBoundingClientRect() : null;
      const topOffset = topRect && topRect.bottom > 0 && topRect.bottom < 120 ? Math.round(topRect.bottom) : 44;
      let anchorRect = sheld ? sheld.getBoundingClientRect() : null;
      if ((!anchorRect || anchorRect.left < 176) && chatEl) {
        const cr = chatEl.getBoundingClientRect();
        if (cr && cr.left >= 176) anchorRect = cr;
      }
      const sheldRect = anchorRect || (chatEl ? chatEl.getBoundingClientRect() : null);
      const gutter = sheldRect ? Math.floor(sheldRect.left) : 0;

      const vv = W.visualViewport;
      const vw = Math.max(240, Math.round((vv && vv.width) || W.innerWidth || (D.documentElement && D.documentElement.clientWidth) || 360));
      const vh = Math.max(240, Math.round((vv && vv.height) || W.innerHeight || (D.documentElement && D.documentElement.clientHeight) || 640));
      const vLeft = Math.round((vv && vv.offsetLeft) || 0);
      const vTop = Math.round((vv && vv.offsetTop) || 0);
      const isOverlay = isMobileDevice() || gutter < 176 || vw < 820;

      const natW = imgEl.naturalWidth || 0;
      const natH = imgEl.naturalHeight || 0;
      const maxW = isOverlay ? Math.min(420, Math.max(168, vw - 28)) : Math.min(380, Math.max(168, gutter - 12));
      const availH = isOverlay ? Math.min(Math.round(vh * 0.82), Math.max(240, vh - 56)) : Math.max(240, W.innerHeight - topOffset - 16);

      let w, h;
      if (!state.items.length || !natW || !natH) {
        w = Math.min(maxW, 240);
        h = w;
      } else {
        const limW = natW < 360 ? Math.min(maxW, Math.max(192, Math.round(natW * 1.25))) : maxW;
        const limH = natH < 360 ? Math.min(availH, Math.max(192, Math.round(natH * 1.25))) : availH;
        const scale = Math.min(limW / natW, limH / natH);
        w = Math.max(160, Math.round(natW * scale));
        h = Math.max(160, Math.round(natH * scale));
      }

      if (isOverlay) {
        panel.dataset.mode = 'overlay';
        panel.dataset.layout = 'tall';
        backdrop.dataset.open = '1';

        backdrop.style.left = vLeft + 'px';
        backdrop.style.top = vTop + 'px';
        backdrop.style.width = vw + 'px';
        backdrop.style.height = vh + 'px';

        let fixDx = 0, fixDy = 0;
        const br = backdrop.getBoundingClientRect ? backdrop.getBoundingClientRect() : null;
        if (br && br.width > 40 && br.height > 40 && Math.abs(br.width - vw) <= 4 && Math.abs(br.height - vh) <= 4) {
          const dx = Math.round(br.left - vLeft);
          const dy = Math.round(br.top - vTop);
          if (Math.abs(dx) > 1) fixDx = dx;
          if (Math.abs(dy) > 1) fixDy = dy;
          if (fixDx || fixDy) {
            backdrop.style.left = (vLeft - fixDx) + 'px';
            backdrop.style.top = (vTop - fixDy) + 'px';
          }
        }

        const cx = Math.round(vLeft + vw / 2) - fixDx;
        const cy = Math.round(vTop + vh / 2) - fixDy;
        panel.style.left = cx + 'px';
        panel.style.top = cy + 'px';
        panel.style.width = w + 'px';
        panel.style.height = h + 'px';
        return;
      }

      panel.dataset.mode = 'dock';
      panel.dataset.layout = 'tall';
      backdrop.dataset.open = '0';
      const left = Math.max(6, Math.floor(sheldRect.left - w - 8));
      const top = Math.max(topOffset + 4, Math.floor(W.innerHeight - h - 14));

      panel.style.left = left + 'px';
      panel.style.top = top + 'px';
      panel.style.width = w + 'px';
      panel.style.height = h + 'px';
    }

    function renderView() {
      const item = state.items[state.index] || null;
      const rim = state.rim || '';
      if (rim) panel.style.setProperty('--dl-p-rim', rim);
      else panel.style.removeProperty('--dl-p-rim');

      nameEl.textContent = state.displayName || state.rawName || 'Nhân vật';
      const initial = ([...(state.displayName || state.rawName || '?')].find((ch) => !/[\s·•・._-]/u.test(ch)) || '?').toUpperCase();
      emblemEl.textContent = initial;

      if (item && item.src) {
        imgEl.hidden = false;
        emptyEl.hidden = true;
        panel.dataset.empty = '0';
        if (imgEl.getAttribute('src') !== item.src) imgEl.src = item.src;
      } else {
        imgEl.hidden = true;
        imgEl.removeAttribute('src');
        emptyEl.hidden = false;
        panel.dataset.empty = '1';
      }

      delActionBtn.hidden = !(item && item.isCustom);

      const savedPick = currentSavedPick(state.key, state.rawName);
      if (item && item.kind === 'variant' && item.key && state.items.length > 1) {
        const isCurrent = savedPick === item.key;
        applyBtn.hidden = false;
        applyBtn.dataset.active = isCurrent ? '1' : '0';
        applyBtn.textContent = isCurrent ? '✓' : 'Dùng';
        applyBtn.title = isCurrent ? 'Đang dùng làm avatar' : 'Đặt làm avatar khung thoại';
      } else {
        applyBtn.hidden = true;
      }

      if (state.items.length > 1) {
        navEl.hidden = false;
        prevBtn.hidden = false;
        nextBtn.hidden = false;
        labelEl.textContent = `${item.label || 'Biến thể'} · ${state.index + 1}/${state.items.length}`;
      } else {
        navEl.hidden = true;
      }

      positionPanel();
    }

    function applyVariantToChat(variantKey, variantSrc) {
      if (!variantKey) return;
      try {
        const obj = readStoreRaw();
        if (!obj.avatars || typeof obj.avatars !== 'object') obj.avatars = {};
        const canon = W.DLAvatars && typeof W.DLAvatars.canon === 'function' ? W.DLAvatars.canon(state.rawName, state.part) : null;
        const target = canon || state.key || state.rawName;
        if (!target) return;
        obj.avatars[target] = { pick: variantKey };
        W.localStorage.setItem(STORE_KEY, JSON.stringify(obj));
        chosenCache = obj.avatars;
        if (variantSrc) state.faceImgSrc = variantSrc;
        W.dispatchEvent(new W.CustomEvent('dl-settings-changed'));
        if (W.DLStatusBar && typeof W.DLStatusBar.reload === 'function') W.DLStatusBar.reload();
        renderView();
      } catch (_) {}
    }

    function step(delta) {
      if (state.items.length < 2) return;
      state.index = (state.index + delta + state.items.length) % state.items.length;
      renderView();
    }

    function close() {
      if (!state.open) return;
      state.open = false;
      state.reqId += 1;
      panel.dataset.open = '0';
      backdrop.dataset.open = '0';
      clearActiveFaces();
      if (closeRevokeTimer) { try { W.clearTimeout(closeRevokeTimer); } catch (_) {} }
      closeRevokeTimer = W.setTimeout(() => { closeRevokeTimer = 0; if (!state.open) revokeUrl(); }, 250);
    }

    function pickInitialIndex(items, isNewOpen, prevItem, preferItemKey, faceImgSrc) {
      if (preferItemKey) {
        const hit = items.findIndex((it) => it.key === preferItemKey);
        if (hit >= 0) return hit;
      }
      if (!isNewOpen && prevItem) {
        const hit = items.findIndex((it) => (prevItem.key && it.key === prevItem.key) || it.src === prevItem.src);
        if (hit >= 0) return hit;
      }
      if (items.length) {
        if (items[0].isCustom) return 0;
        if (faceImgSrc) {
          const hit = items.findIndex((it) => it.src === faceImgSrc);
          if (hit >= 0) return hit;
        }
      }
      return 0;
    }

    function loadCharacter(info, isNewOpen, preferItemKey) {
      const reqId = ++state.reqId;
      const prevItem = !isNewOpen ? state.items[state.index] : null;
      state.key = info.key;
      state.rawName = info.rawName;
      state.displayName = info.displayName;
      state.part = info.part;
      state.rim = info.rim;
      state.faceImgSrc = info.faceImgSrc || '';
      // Mở đồng bộ ngay lập tức từ ảnh có sẵn, không chờ IndexedDB
      state.items = resolveItems(info.key, info.rawName, info.part, state.faceImgSrc, null);
      state.index = pickInitialIndex(state.items, isNewOpen, prevItem, preferItemKey, state.faceImgSrc);
      if (isNewOpen) state.open = true;
      mountDom();
      renderView();
      panel.dataset.open = state.open ? '1' : '0';
      syncActiveFaces();

      portraitStore.get(info.key).then((customRec) => {
        if (dead || reqId !== state.reqId || !state.open) return;
        if (!customRec || !customRec.blob) return;
        state.items = resolveItems(info.key, info.rawName, info.part, state.faceImgSrc, customRec);
        state.index = pickInitialIndex(state.items, isNewOpen, prevItem, preferItemKey || (isNewOpen ? 'custom' : ''), state.faceImgSrc);
        renderView();
      }).catch(() => {});
    }

    function extractFaceInfo(faceEl) {
      const sayEl = faceEl.closest ? faceEl.closest('.dlp-say') : null;
      const nameTagEl = sayEl ? sayEl.querySelector('.dlp-col > .dlp-name') : null;
      const domName = nameTagEl ? String(nameTagEl.textContent || '').trim() : '';
      const rawAttr = faceEl.getAttribute('data-dl-face-raw') || '';
      const nameAttr = faceEl.getAttribute('data-dl-face-name') || '';
      const keyAttr = faceEl.getAttribute('data-dl-face-key') || '';
      let part = faceEl.getAttribute('data-dl-face-part') || '';
      if (!part) {
        try {
          const lastStat = statFor(chat().length - 1);
          part = (lastStat && lastStat['Thời không'] && lastStat['Thời không']['Phần hiện tại']) || '';
        } catch (_) {}
      }
      const rawName = rawAttr || domName || nameAttr || keyAttr;
      const displayName = nameAttr || domName || rawName;
      const canon = rawName && W.DLAvatars && typeof W.DLAvatars.canon === 'function' ? W.DLAvatars.canon(rawName, part) : null;
      const key = keyAttr || canon || rawName || displayName;
      let rim = faceEl.getAttribute('data-dl-face-rim') || '';
      if (!rim && faceEl.style && typeof faceEl.style.getPropertyValue === 'function') {
        rim = faceEl.style.getPropertyValue('--dlp-rim').trim();
      }
      const img = faceEl.querySelector ? faceEl.querySelector('img') : null;
      const faceImgSrc = img ? (img.getAttribute('src') || '') : '';
      return { key, rawName, displayName, part, rim, faceImgSrc };
    }

    function openOrToggle(faceEl) {
      if (!faceEl || dead) return;
      const info = extractFaceInfo(faceEl);
      if (!info.key) return;
      if (state.open && state.key === info.key) { close(); return; }
      loadCharacter(info, true);
    }

    function refreshIfOpen(preferItemKey) {
      if (!state.open || !state.key || dead) return;
      loadCharacter({
        key: state.key,
        rawName: state.rawName,
        displayName: state.displayName,
        part: state.part,
        rim: state.rim,
        faceImgSrc: state.faceImgSrc,
      }, false, preferItemKey);
    }

    imgEl.addEventListener('load', () => positionPanel());
    imgEl.addEventListener('error', () => {
      imgEl.hidden = true;
      emptyEl.hidden = false;
      panel.dataset.empty = '1';
    });

    backdrop.addEventListener('click', close);
    prevBtn.addEventListener('click', () => step(-1));
    nextBtn.addEventListener('click', () => step(1));
    applyBtn.addEventListener('click', () => {
      const item = state.items[state.index];
      if (item && item.kind === 'variant' && item.key) applyVariantToChat(item.key, item.src);
    });
    const triggerUpload = () => {
      if (!state.key) return;
      fileInput.value = '';
      fileInput.click();
    };
    uploadActionBtn.addEventListener('click', triggerUpload);
    emptyCta.addEventListener('click', triggerUpload);
    fileInput.addEventListener('change', async () => {
      const file = fileInput.files && fileInput.files[0];
      if (!file || !state.key || dead) return;
      const targetKey = state.key;
      const blob = await preparePortraitBlob(file);
      if (!blob || dead) return;
      await portraitStore.set(targetKey, blob);
      if (dead || state.key !== targetKey) return;
      refreshIfOpen('custom');
    });
    delActionBtn.addEventListener('click', async () => {
      if (!state.key || dead) return;
      await portraitStore.del(state.key);
      if (!dead) refreshIfOpen();
    });

    let sheldRo = null;
    if (W.ResizeObserver) {
      const target = D.getElementById('sheld');
      if (target) {
        sheldRo = new W.ResizeObserver(() => positionPanel());
        sheldRo.observe(target);
      }
    }
    const onResize = () => positionPanel();
    W.addEventListener('resize', onResize);
    const vv = W.visualViewport;
    if (vv && typeof vv.addEventListener === 'function') {
      vv.addEventListener('resize', onResize);
      vv.addEventListener('scroll', onResize);
    }

    return {
      isOpen: () => state.open,
      openOrToggle,
      close,
      positionPanel,
      refreshIfOpen,
      syncActiveFaces,
      syncActiveFacesIn,
      isPanelNode: (node) => !!(node && (panel.contains(node) || node === backdrop)),
      destroy() {
        dead = true;
        close();
        revokeUrl();
        W.removeEventListener('resize', onResize);
        if (vv && typeof vv.removeEventListener === 'function') {
          vv.removeEventListener('resize', onResize);
          vv.removeEventListener('scroll', onResize);
        }
        if (sheldRo) sheldRo.disconnect();
        panel.remove();
        backdrop.remove();
        fileInput.remove();
      },
    };
  }

  // ───────── Vòng đời ─────────
  function start() {
    try { if (W[GLOBAL] && typeof W[GLOBAL].destroy === 'function') W[GLOBAL].destroy(); } catch (_) { /* Phiên bản cũ đã hết hiệu lực */ }
    const style = D.createElement('style');
    style.id = 'dl-floor-style';
    style.textContent = CSS;
    const old = D.getElementById(style.id);
    if (old) old.remove();
    D.head.append(style);
    const proseStyle = D.createElement('style');
    proseStyle.id = 'dlp-style';
    proseStyle.textContent = PROSE_CSS;
    const oldProse = D.getElementById(proseStyle.id);
    if (oldProse) oldProse.remove();
    D.head.append(proseStyle);
    loadProse();
    patchAvatarLib();
    exclusion = readExclusion();
    const portrait = createPortraitController();

    const stops = [];
    const on = (name, fn) => { if (!name) return; try { const r = eventOn(name, fn); if (r && typeof r.stop === 'function') stops.push(() => r.stop()); } catch (e) { console.warn(`[${NAME}] Lắng nghe ${name} thất bại`, e); } };
    let timer = 0;
    let fullNext = false;
    const later = (clearStat, full, dropFmt) => {
      if (clearStat) statCache.clear();
      if (dropFmt) clearFmt();
      if (clearStat || full) fullNext = true;
      if (!timer) timer = W.setTimeout(() => { timer = 0; const f = fullNext || !generating; fullNext = false; rescan(!f); }, 40);
    };
    // Ảnh đại diện, cài đặt, chủ đề đã thay đổi: vẽ lại toàn bộ các tầng đã vẽ
    const restyle = () => { version += 1; chosenCache = null; surfaceCache = null; later(false, true); };
    const syncProseLook = () => {
      if (!Prose) return;
      const now = currentLook();
      D.documentElement.dataset.dlpRoot = now.theme;
      D.documentElement.dataset.dlpHost = now.hostSurface;
      if (now.theme === 'classic' && now.classicTheme) D.documentElement.dataset.dlpClassic = now.classicTheme;
      else delete D.documentElement.dataset.dlpClassic;
      if (now.theme !== 'classic' && now.nativeBg) D.documentElement.dataset.dlpBg = 'native';
      else delete D.documentElement.dataset.dlpBg;
      D.querySelectorAll('#chat [data-dlp-theme]').forEach((s) => Prose.look(s, s.dataset.dlpFb ? Object.assign({}, now, { fbTheme: s.dataset.dlpFb }) : now));
    };
    syncProseLook();
    const E = typeof tavern_events === 'object' && tavern_events ? tavern_events : {};
    ['CHARACTER_MESSAGE_RENDERED', 'USER_MESSAGE_RENDERED', 'MESSAGE_UPDATED', 'MORE_MESSAGES_LOADED', 'GENERATION_ENDED'].forEach((k) => on(E[k], () => later(false)));
    ['MESSAGE_EDITED', 'MESSAGE_SWIPED'].forEach((k) => on(E[k], () => later(true)));
    ['MESSAGE_DELETED', 'CHAT_CHANGED'].forEach((k) => on(E[k], () => later(true, true, true)));
    let activeMainGen = null;
    on(E.GENERATION_STARTED, (_type, _opt, dryRun) => {
      if (dryRun) return;
      generating = true;
      streamGuardUntil = W.performance.now() + 600;
      if (_type !== 'quiet') {
        userScrolledUp = false;
        lastUserUpAt = -1e9;
        scrollTrack.atBottom = true;
        activeMainGen = { at: Date.now(), injected: false, promptText: '' };
      }
    });
    const ended = () => {
      activeMainGen = null;
      if (generating) {
        generating = false;
        generatedAt = W.performance.now();
        streamGuardUntil = generatedAt + 300;
        releaseStreamFloor(false);
        flushQueue();
        later(true);
      }
    };
    on(E.GENERATION_ENDED, ended);
    on(E.GENERATION_STOPPED, ended);
    on(E.CHAT_CHANGED, () => {
      generating = false; generatedAt = -1e9; streamGuardUntil = 0; activeMainGen = null;
      played.clear(); statCache.clear(); releaseStreamFloor(true); resetScrollTrack(); portrait.close();
    });
    afterRescan = () => portrait.syncActiveFaces();
    const FACE_SEL = '.dlp-face[data-dl-face], .dlp-say .dlp-face, .dlp-face';
    const onDocClick = (e) => {
      const t = e.target;
      const elTarget = t && t.nodeType === 1 ? t : (t && t.parentElement ? t.parentElement : null);
      const faceEl = elTarget && elTarget.closest ? elTarget.closest(FACE_SEL) : null;
      if (!faceEl) return;
      e.preventDefault();
      e.stopPropagation();
      try { portrait.openOrToggle(faceEl); } catch (err) { console.error(`[${NAME}] Mở khung ảnh thất bại`, err); }
    };
    const onDocKeydown = (e) => {
      if (e.key === 'Escape' && portrait.isOpen()) {
        portrait.close();
        return;
      }
      if (portrait.isOpen() && (e.key === 'ArrowLeft' || e.key === 'ArrowRight') && portrait.isPanelNode(e.target)) {
        e.preventDefault();
        if (e.key === 'ArrowLeft') D.querySelector('#dl-portrait-panel .dl-p-step[title="Ảnh trước"]')?.click();
        else D.querySelector('#dl-portrait-panel .dl-p-step[title="Ảnh sau"]')?.click();
        return;
      }
      if ((e.key === 'Enter' || e.key === ' ') && e.target && e.target.closest) {
        const faceEl = e.target.closest(FACE_SEL);
        if (faceEl) {
          e.preventDefault();
          portrait.openOrToggle(faceEl);
        }
      }
    };
    D.addEventListener('click', onDocClick, true);
    D.addEventListener('keydown', onDocKeydown);
    // Cập nhật biến xong: thẻ kỹ năng cần dùng đến hồn hoàn mới ghi vào, vẽ lại vài tầng cuối
    (async () => {
      try {
        await waitGlobalInitialized('Mvu');
        const bump = () => { statVersion += 1; later(true); };
        const gfQuiet = () => !!(W.__DL_GF_QUIET_UNTIL__ && Date.now() < W.__DL_GF_QUIET_UNTIL__);
        on(Mvu.events.VARIABLE_INITIALIZED, bump);
        on(Mvu.events.VARIABLE_UPDATE_ENDED, () => {
          if (gfQuiet()) return;
          bump();
          W.setTimeout(() => { if (!gfQuiet()) bump(); }, 900);
        });
      } catch (_) { /* Khi không có MVU thì thẻ kỹ năng chỉ dùng dữ liệu ghi bổ sung trong chính văn */ }
    })();
    let lastAvatarsSig = '';
    try { lastAvatarsSig = JSON.stringify(chosen()); } catch (_) { lastAvatarsSig = ''; }
    const onAvatarsChanged = () => { patchAvatarLib(); try { lastAvatarsSig = JSON.stringify(chosen()); } catch (_) {} restyle(); portrait.refreshIfOpen(); };
    const scheduleSyncProseLook = () => {
      syncProseLook();
      if (W.requestAnimationFrame) W.requestAnimationFrame(syncProseLook);
      else W.setTimeout(syncProseLook, 0);
    };
    const onSettingsChanged = () => {
      chosenCache = null;
      let sig = '';
      try { sig = JSON.stringify(chosen()); } catch (_) { sig = ''; }
      if (sig === lastAvatarsSig) { scheduleSyncProseLook(); return; }
      lastAvatarsSig = sig;
      patchAvatarLib(); restyle(); portrait.refreshIfOpen();
    };
    W.addEventListener('dl-avatars-ready', onAvatarsChanged);
    W.addEventListener('dl-settings-changed', onSettingsChanged);
    W.addEventListener('dl-ext-changed', restyle);
    W.addEventListener('dl-ext-registry-changed', restyle);
    W.addEventListener('dl-luck-changed', restyle);
    W.addEventListener('dl-prose-prefs-changed', syncProseLook);
    W.addEventListener('dlp-prefs-changed', syncProseLook);
    const onStorage = (e) => { if (!e || e.key === STORE_KEY) restyle(); else if (e.key === PROSE_KEY) syncProseLook(); };
    W.addEventListener('storage', onStorage);
    let lookMo = null;
    if (W.MutationObserver && D.documentElement) {
      lookMo = new W.MutationObserver(() => {
        if (D.documentElement.dataset.dlpRoot === 'classic') syncProseLook();
      });
      lookMo.observe(D.documentElement, { attributes: true, attributeFilter: ['data-dl-theme'] });
    }
    try { if (typeof getButtonEvent === 'function') on(getButtonEvent('Loại trừ kết xuất'), () => openExclusion(() => { exclusion = readExclusion(); restyle(); })); } catch (e) { console.warn(`[${NAME}] Nút "Loại trừ kết xuất" chưa được kết nối`, e); }
    function ensureGenVerdict() {
      if (!activeMainGen || Date.now() - activeMainGen.at > 45000) return '';
      if (activeMainGen.promptText) return activeMainGen.promptText;
      const st = latestStat();
      const uText = latestUserMessage();
      const v = prepareBattleVerdict(st, uText);
      if (!v) return '';
      W.__DL_BATTLE_VERDICT__ = { at: Date.now(), verdict: v };
      const out = formatVerdictPrompt(v);
      activeMainGen.promptText = out;
      return out;
    }
    on(E.CHAT_COMPLETION_PROMPT_READY, (data) => {
      if (!data || !Array.isArray(data.chat)) return;
      const removed = trimChat(data.chat, keepCount());
      if (removed && !data.dryRun) console.info(`[${NAME}] Đã xóa ${removed} khối cập nhật biến cũ trước khi gửi cho AI, giữ lại ${keepCount()} tầng gần nhất`);
      if (!data.dryRun) {
        const vp = ensureGenVerdict();
        if (vp && !activeMainGen.injected) {
          activeMainGen.injected = true;
          const insertAt = Math.max(0, data.chat.length - 1);
          data.chat.splice(insertAt, 0, { role: 'system', content: vp });
          console.info(`[${NAME}] Đã chèn kết quả xúc xắc đối kháng 2d10 cho lượt này`);
        }
      }
    });
    on(E.GENERATE_AFTER_COMBINE_PROMPTS, (data) => {
      if (!data || typeof data.prompt !== 'string') return;
      const r = trimText(data.prompt, keepCount());
      data.prompt = r.out;
      if (r.removed && !data.dryRun) console.info(`[${NAME}] Đã xóa ${r.removed} khối cập nhật biến cũ trước khi gửi cho AI`);
      if (!data.dryRun && activeMainGen && !activeMainGen.injected) {
        const vp = ensureGenVerdict();
        if (vp) {
          activeMainGen.injected = true;
          data.prompt = data.prompt + '\n' + vp + '\n';
        }
      }
    });

    // Khi tạo luồng trực tiếp: nếu đang trong khoảng nghỉ giữa 2 nhịp phân tích mà Tửu Quán xóa trắng .mes_text, khôi phục ngay bản chụp DOM trong microtask để chống giật khung hình
    let io = null;
    const observedMes = new WeakSet();
    function watchOffscreen(mes) {
      if (!io || !mes || observedMes.has(mes)) return;
      observedMes.add(mes);
      io.observe(mes);
    }
    if (W.IntersectionObserver) {
      io = new W.IntersectionObserver((entries) => {
        const lastIdx = chat().length - 1;
        for (const ent of entries) {
          const mes = ent.target;
          const id = Number(mes.getAttribute('mesid'));
          const recent = Number.isInteger(id) && lastIdx >= 0 && id >= lastIdx - 1;
          if (ent.isIntersecting || recent) mes.removeAttribute('data-dl-offscreen');
          else mes.setAttribute('data-dl-offscreen', '1');
        }
      }, { rootMargin: '200px 0px' });
    }
    const baseRescan = rescan;
    rescan = (tailOnly) => {
      baseRescan(tailOnly);
      if (io) {
        const list = D.querySelectorAll('#chat .mes');
        for (let i = tailOnly ? Math.max(0, list.length - 2) : 0; i < list.length; i++) watchOffscreen(list[i]);
      }
    };

    const queue = new Set();
    let mo = null;
    const root = D.getElementById('chat');
    let lastUserInputAt = -1e9;
    let lastUserUpAt = -1e9;
    let userScrolledUp = false;
    let scrollGuardRaf = 0;
    const scrollTrack = { top: 0, atBottom: true, valid: false };
    function resetScrollTrack() {
      scrollTrack.top = 0; scrollTrack.atBottom = true; scrollTrack.valid = false;
      userScrolledUp = false; lastUserUpAt = -1e9;
      if (scrollGuardRaf && W.cancelAnimationFrame) { W.cancelAnimationFrame(scrollGuardRaf); scrollGuardRaf = 0; }
    }
    const onUserInput = (e) => {
      const nowT = W.performance.now();
      lastUserInputAt = nowT;
      if (e && e.type === 'wheel') {
        if (e.deltaY < 0) {
          userScrolledUp = true;
          lastUserUpAt = nowT;
          if (scrollGuardRaf && W.cancelAnimationFrame) { W.cancelAnimationFrame(scrollGuardRaf); scrollGuardRaf = 0; }
        } else if (e.deltaY > 0 && root) {
          const maxTop = Math.max(0, root.scrollHeight - root.clientHeight);
          if (maxTop - root.scrollTop < 120) {
            userScrolledUp = false;
            scrollTrack.atBottom = true;
          }
        }
        return;
      }
      if (e && e.type === 'keydown') {
        if (e.key === 'PageUp' || e.key === 'ArrowUp' || e.key === 'Home') {
          userScrolledUp = true;
          lastUserUpAt = nowT;
          if (scrollGuardRaf && W.cancelAnimationFrame) { W.cancelAnimationFrame(scrollGuardRaf); scrollGuardRaf = 0; }
        }
        return;
      }
      if (scrollGuardRaf && W.cancelAnimationFrame) { W.cancelAnimationFrame(scrollGuardRaf); scrollGuardRaf = 0; }
    };
    const USER_EVENTS = ['wheel', 'touchstart', 'touchmove', 'pointerdown', 'keydown'];
    USER_EVENTS.forEach((ev) => D.addEventListener(ev, onUserInput, { capture: true, passive: true }));
    const onChatScroll = () => {
      if (!root) return;
      const nowT = W.performance.now();
      const top = root.scrollTop;
      const maxTop = Math.max(0, root.scrollHeight - root.clientHeight);
      const userRecent = nowT - lastUserInputAt < 400;
      if (userRecent && scrollTrack.valid) {
        if (top < scrollTrack.top - 6) {
          userScrolledUp = true;
          lastUserUpAt = nowT;
        } else if (maxTop - top < 48) {
          userScrolledUp = false;
        }
      }
      if (!userRecent && !userScrolledUp && isStreamActive() && scrollTrack.valid && scrollTrack.top > 80 && top < scrollTrack.top - 60 && maxTop > 80) {
        const target = scrollTrack.atBottom ? maxTop : Math.min(scrollTrack.top, maxTop);
        if (target > top + 40) {
          root.scrollTop = target;
          return;
        }
      }
      scrollTrack.top = top;
      scrollTrack.atBottom = !userScrolledUp && (maxTop - top < 48);
      scrollTrack.valid = true;
    };
    if (root) {
      root.addEventListener('scroll', onChatScroll, { passive: true });
      const initMax = Math.max(0, root.scrollHeight - root.clientHeight);
      scrollTrack.top = root.scrollTop;
      scrollTrack.atBottom = initMax - root.scrollTop < 48;
      scrollTrack.valid = true;
    }
    const runBatchWithScrollGuard = (batch, look) => {
      const nowT = W.performance.now();
      const activeStream = isStreamActive();
      const streamGuard = root && activeStream && (nowT - lastUserUpAt >= 400);
      const beforeTop = root ? root.scrollTop : 0;
      const beforeMax = root ? Math.max(0, root.scrollHeight - root.clientHeight) : 0;
      const jumpedBefore = streamGuard && scrollTrack.valid && scrollTrack.top > 80 && beforeTop < scrollTrack.top - 60;
      const anchorTop = jumpedBefore ? scrollTrack.top : beforeTop;
      const anchorBottom = jumpedBefore ? scrollTrack.atBottom : (beforeMax - beforeTop < 48);
      const wantFollowBottom = !!(root && activeStream && !userScrolledUp && (anchorBottom || scrollTrack.atBottom));
      batch.forEach((mes) => {
        if (mes.isConnected) {
          process(mes, look);
          watchOffscreen(mes);
          if (portrait.isOpen()) portrait.syncActiveFacesIn(mes);
        }
      });
      if (wantFollowBottom) {
        const snapBottom = () => {
          if (dead || !root.isConnected || userScrolledUp || W.performance.now() - lastUserUpAt < 400) return;
          const curMax = Math.max(0, root.scrollHeight - root.clientHeight);
          if (curMax > root.scrollTop) {
            root.scrollTop = curMax;
            scrollTrack.top = curMax;
            scrollTrack.atBottom = true;
            scrollTrack.valid = true;
          }
        };
        snapBottom();
        if (W.requestAnimationFrame) {
          if (scrollGuardRaf && W.cancelAnimationFrame) W.cancelAnimationFrame(scrollGuardRaf);
          scrollGuardRaf = W.requestAnimationFrame(() => { scrollGuardRaf = 0; snapBottom(); });
        }
      } else if (streamGuard && anchorTop > 40) {
        const restore = () => {
          if (dead || !root.isConnected || W.performance.now() - lastUserUpAt < 400) return;
          const curMax = Math.max(0, root.scrollHeight - root.clientHeight);
          if (curMax <= 40) return;
          const curTop = root.scrollTop;
          if (curTop < anchorTop - 40) root.scrollTop = Math.min(anchorTop, curMax);
        };
        restore();
        if (W.requestAnimationFrame) {
          if (scrollGuardRaf && W.cancelAnimationFrame) W.cancelAnimationFrame(scrollGuardRaf);
          scrollGuardRaf = W.requestAnimationFrame(() => { scrollGuardRaf = 0; restore(); });
        }
      }
    };
    const flushQueue = () => {
      if (!queue.size || dead) return;
      const batch = [...queue];
      queue.clear();
      runBatchWithScrollGuard(batch, currentLook());
    };
    if (root && W.MutationObserver) {
      mo = new W.MutationObserver((records) => {
        if (rendering) return;
        for (const r of records) {
          const t = r.target.nodeType === 1 ? r.target : r.target.parentElement;
          const thStream = t && t.closest ? t.closest('.TH-streaming') : null;
          if (thStream) {
            if (thStream.querySelector('[data-dl-content]:not([data-dlp-theme])')) {
              const m = thStream.closest('.mes');
              if (m) queue.add(m);
            }
            continue;
          }
          if (t && t.closest && (t.closest('.dl-snap-slot') || t.closest('.dl-upd') || t.closest('.dl-verdict') || t.closest(EXT_WIDGET_SEL))) continue;
          const changed = [...(r.addedNodes || []), ...(r.removedNodes || [])];
          if (r.type === 'childList' && changed.length && changed.every((n) => n.nodeType === 1 && n.matches && n.matches(EXT_WIDGET_SEL))) {
            for (const n of r.addedNodes || []) {
              if (n.nodeType === 1 && n.matches && n.matches('.TH-streaming') && n.querySelector('[data-dl-content]:not([data-dlp-theme])')) {
                const m = n.closest('.mes');
                if (m) queue.add(m);
              }
            }
            continue;
          }
          const mes = t && t.closest ? t.closest('.mes') : null;
          if (mes) queue.add(mes);
          for (const n of r.addedNodes || []) if (n.nodeType === 1) { if (n.matches && n.matches('.mes')) queue.add(n); else if (n.querySelectorAll) n.querySelectorAll('.mes').forEach((m) => queue.add(m)); }
        }
        flushQueue();
      });
      mo.observe(root, { childList: true, subtree: true, characterData: true });
      flushMo = mo;
    }
    ensureFormatHook();
    rescan();
    warnRegexes();
    try { luckLock.attach(on, () => !!luckEnding(latestStat())); relock(); } catch (e) { console.warn(`[${NAME}] Khóa kết cục chưa nối được`, e); }

    let dead = false;
    const api = {
      rescan,
      _beforeRegex: beforeRegex,
      destroy() {
        if (dead) return;
        dead = true;
        stops.splice(0).forEach((f) => { try { f(); } catch (_) {} });
        if (mo) { mo.disconnect(); flushMo = null; }
        if (io) io.disconnect();
        if (lookMo) lookMo.disconnect();
        if (timer) W.clearTimeout(timer);
        releaseStreamFloor(true);
        resetScrollTrack();
        USER_EVENTS.forEach((ev) => D.removeEventListener(ev, onUserInput, { capture: true }));
        if (root) root.removeEventListener('scroll', onChatScroll);
        pendingNotify.forEach((tid) => W.clearTimeout(tid));
        pendingNotify.clear();
        luckLock.detach();
        W.removeEventListener('dl-avatars-ready', onAvatarsChanged);
        W.removeEventListener('dl-settings-changed', onSettingsChanged);
        W.removeEventListener('dl-ext-changed', restyle);
        W.removeEventListener('dl-ext-registry-changed', restyle);
        W.removeEventListener('dl-luck-changed', restyle);
        W.removeEventListener('dl-prose-prefs-changed', syncProseLook);
        W.removeEventListener('dlp-prefs-changed', syncProseLook);
        W.removeEventListener('storage', onStorage);
        D.removeEventListener('click', onDocClick, true);
        D.removeEventListener('keydown', onDocKeydown);
        afterRescan = null;
        portrait.destroy();
        closeExclusion();
        style.remove();
        proseStyle.remove();
        D.querySelectorAll('#chat .dl-first-guard').forEach((g) => g.remove());
        D.querySelectorAll('#chat [data-dl-content], #chat [data-dl-upd]').forEach((s) => { delete s.__dlSrc; delete s.__dlTextKey; });
        D.querySelectorAll('#chat [data-dlp-theme]').forEach((t) => {
          if (Prose && typeof Prose.look === 'function') Prose.look(t, null);
          else { delete t.dataset.dlpTheme; delete t.dataset.dlpClassic; delete t.dataset.dlpMotion; delete t.dataset.dlpSurface; delete t.dataset.dlpHost; delete t.dataset.dlpFont; delete t.dataset.dlpBg; delete t.dataset.dlpOpen; delete t.dataset.dlpQuote; delete t.dataset.dlpHero; delete t.dataset.dlpSay; delete t.dataset.dlpFb; t.style.removeProperty('--dlp-fs'); t.style.removeProperty('--dlp-av'); }
        });
        delete D.documentElement.dataset.dlpRoot;
        delete D.documentElement.dataset.dlpClassic;
        delete D.documentElement.dataset.dlpHost;
        delete D.documentElement.dataset.dlpBg;
        try { if (Prose && typeof Prose.detach === 'function') Prose.detach(); } catch (_) {}
        try { if (Prose && W.DLProse === Prose) delete W.DLProse; } catch (_) {}
        if (W[GLOBAL] === api) delete W[GLOBAL];
      },
      // Dùng để kiểm thử
      pure: { splitBlocks, parseBlock, trimChat, trimText, acts: ACTS, playAt, prepareBattleVerdict },
    };
    W[GLOBAL] = api;
    window.addEventListener('pagehide', () => api.destroy(), { once: true });
  }

  try { start(); } catch (e) { console.error(`[${NAME}] Khởi động thất bại`, e); }
})();

;(function () {
  const W = (() => { try { if (window.parent && window.parent !== window && window.parent.document) return window.parent; } catch (_) {} return window; })();
  if (W.__DL_SB_LOADED__ || W.__DL_SB_BOOTING__) return;
  W.__DL_SB_BOOTING__ = true;
  W.setTimeout(async function () {
    try {
      if (W.__DL_SB_LOADED__) return;
      const reg = W.__DL_VN_REMOTE_V1__;
      const info = reg && reg.repos && reg.repos["Adidadad/douluo-vn-scripts"];
      const ver = (info && info.version) || "2.5.2";
      const cdns = (info && Array.isArray(info.cdns) && info.cdns.length) ? info.cdns : ["https://cdn.jsdelivr.net/gh/","https://fastly.jsdelivr.net/gh/","https://raw.githubusercontent.com/","https://testingcf.jsdelivr.net/gh/"];
      const cdnUrl = (reg && typeof reg.cdnUrl === 'function')
        ? reg.cdnUrl
        : (cdn, r, v, rel) => (cdn.includes('raw.githubusercontent.com') ? cdn + r + '/' + v + '/' + rel : cdn + r + '@' + v + '/' + rel);
      let code = '';
      for (const cdn of cdns) {
        const url = cdnUrl(cdn, "Adidadad/douluo-vn-scripts", ver, 'dist/sect-bloodline.js');
        try {
          const ac = new AbortController();
          const timer = setTimeout(() => ac.abort(), 12000);
          const r = await fetch(url, { cache: 'no-cache', signal: ac.signal });
          clearTimeout(timer);
          if (!r.ok) continue;
          const txt = await r.text();
          if (txt.startsWith('// DL-VN-REMOTE sect-bloodline.js ') && txt.trimEnd().endsWith('// DL-VN-REMOTE-END')) {
            code = txt;
            break;
          }
        } catch (_) {}
      }
      if (!code || W.__DL_SB_LOADED__) return;
      const scrubbed = code.replace(/^\s*import\s+[\s\S]*?;\s*$/gm, '');
      const fn = new Function(scrubbed);
      fn();
      if (reg && typeof reg.note === 'function') reg.note('Đấu La Tông Môn Huyết Mạch', { version: ver, source: 'bootstrap' });
    } catch (e) {
      console.warn('[DL Remote Bootstrap] sect-bloodline.js load failed:', e);
    } finally {
      W.__DL_SB_BOOTING__ = false;
    }
  }, 150);
})();

;(function () {
  const W = (() => { try { if (window.parent && window.parent !== window && window.parent.document) return window.parent; } catch (_) {} return window; })();
  if (W.__DL_GF_CHU_THIEN__ || W.__DL_GF_CHU_THIEN_LOADED__ || W.__DL_GF_CHU_THIEN_BOOTING__) return;
  W.__DL_GF_CHU_THIEN_BOOTING__ = true;
  W.setTimeout(async function () {
    try {
      if (W.__DL_GF_CHU_THIEN__ || W.__DL_GF_CHU_THIEN_LOADED__) return;
      const reg = W.__DL_VN_REMOTE_V1__;
      const info = reg && reg.repos && reg.repos["Adidadad/douluo-vn-scripts"];
      const ver = (info && info.version) || "2.5.2";
      const cdns = (info && Array.isArray(info.cdns) && info.cdns.length) ? info.cdns : ["https://cdn.jsdelivr.net/gh/","https://fastly.jsdelivr.net/gh/","https://raw.githubusercontent.com/","https://testingcf.jsdelivr.net/gh/"];
      const cdnUrl = (reg && typeof reg.cdnUrl === 'function')
        ? reg.cdnUrl
        : (cdn, r, v, rel) => (cdn.includes('raw.githubusercontent.com') ? cdn + r + '/' + v + '/' + rel : cdn + r + '@' + v + '/' + rel);
      let code = '';
      for (const cdn of cdns) {
        const url = cdnUrl(cdn, "Adidadad/douluo-vn-scripts", ver, 'dist/gf-chu-thien.js');
        try {
          const ac = new AbortController();
          const timer = setTimeout(() => ac.abort(), 12000);
          const r = await fetch(url, { cache: 'no-cache', signal: ac.signal });
          clearTimeout(timer);
          if (!r.ok) continue;
          const txt = await r.text();
          if (txt.startsWith('// DL-VN-REMOTE gf-chu-thien.js ') && txt.trimEnd().endsWith('// DL-VN-REMOTE-END')) {
            code = txt;
            break;
          }
        } catch (_) {}
      }
      if (!code || W.__DL_GF_CHU_THIEN__ || W.__DL_GF_CHU_THIEN_LOADED__) return;
      const scrubbed = code.replace(/^\s*import\s+[\s\S]*?;\s*$/gm, '');
      const fn = new Function(scrubbed);
      fn();
      if (reg && typeof reg.note === 'function') reg.note('Đấu La Bàn Tay Vàng · Nhóm Chat Chư Thiên', { version: ver, source: 'bootstrap' });
    } catch (e) {
      console.warn('[DL Remote Bootstrap] gf-chu-thien.js load failed:', e);
    } finally {
      W.__DL_GF_CHU_THIEN_BOOTING__ = false;
    }
  }, 180);
})();

;(function () {
  const W = (() => { try { if (window.parent && window.parent !== window && window.parent.document) return window.parent; } catch (_) {} return window; })();
  const hasCore = () => !!(W.__DL_EXT_SCHEMAS__ && W.__DL_EXT_SCHEMAS__.core && W.__DL_EXT_SCHEMAS__.core['Tiền Trần Hồi Hưởng']);
  if (hasCore() || W['__DL_CORE_Tiền Trần Hồi Hưởng__'] || W.__DL_CORE_TIEN_TRAN_BOOTING__) return;
  W.__DL_CORE_TIEN_TRAN_BOOTING__ = true;
  W.setTimeout(async function () {
    try {
      if (hasCore() || W['__DL_CORE_Tiền Trần Hồi Hưởng__']) return;
      const reg = W.__DL_VN_REMOTE_V1__;
      const info = reg && reg.repos && reg.repos["Adidadad/douluo-vn-scripts"];
      const ver = (info && info.version) || "2.5.2";
      const cdns = (info && Array.isArray(info.cdns) && info.cdns.length) ? info.cdns : ["https://cdn.jsdelivr.net/gh/","https://fastly.jsdelivr.net/gh/","https://raw.githubusercontent.com/","https://testingcf.jsdelivr.net/gh/"];
      const cdnUrl = (reg && typeof reg.cdnUrl === 'function')
        ? reg.cdnUrl
        : (cdn, r, v, rel) => (cdn.includes('raw.githubusercontent.com') ? cdn + r + '/' + v + '/' + rel : cdn + r + '@' + v + '/' + rel);
      let code = '';
      let pickedUrl = '';
      for (const cdn of cdns) {
        const url = cdnUrl(cdn, "Adidadad/douluo-vn-scripts", ver, 'dist/core-tien-tran.js');
        try {
          const ac = new AbortController();
          const timer = setTimeout(() => ac.abort(), 12000);
          const r = await fetch(url, { cache: 'no-cache', signal: ac.signal });
          clearTimeout(timer);
          if (!r.ok) continue;
          const txt = await r.text();
          if (txt.startsWith('// DL-VN-REMOTE core-tien-tran.js ') && txt.trimEnd().endsWith('// DL-VN-REMOTE-END')) {
            code = txt;
            pickedUrl = url;
            break;
          }
        } catch (_) {}
      }
      if (!code || hasCore() || W['__DL_CORE_Tiền Trần Hồi Hưởng__']) return;
      const blob = URL.createObjectURL(new Blob([code, '\n//# sourceURL=' + pickedUrl + '\n'], { type: 'text/javascript' }));
      try {
        await import(blob);
      } finally {
        URL.revokeObjectURL(blob);
      }
      if (reg && typeof reg.note === 'function') reg.note('Đấu La Cốt Lõi · Tiền Trần Hồi Hưởng', { version: ver, source: 'bootstrap' });
    } catch (e) {
      console.warn('[DL Remote Bootstrap] core-tien-tran.js load failed:', e);
    } finally {
      W.__DL_CORE_TIEN_TRAN_BOOTING__ = false;
    }
  }, 450);
})();
// DL-VN-REMOTE-END
