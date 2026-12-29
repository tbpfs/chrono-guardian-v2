/**
 * web/core/xiaojiayu-avatar.js
 * Native Pure SVG Dynamic Vector Character Engine for "小甲魚" (XiaoJiaYu)
 * Built from character design DNA (chubby round body, #C7CCD1 dorsal grey, #FFFFFF belly,
 * #3B434A thick rounded outline, concentric eyes, inverted triangle beak ▼, double-dash tail fin)
 * without using raw LINE sticker PNGs.
 */
(function () {
  "use strict";

  const REALM_PERSONAS = {
    hub: {
      title: "時空領航員・小甲魚",
      hatName: "時空星冠",
      accent: "#F59E0B",
      quotes: [
        "嗨！我是你的時空守護夥伴小甲魚！今天想先去哪個國度探險呢？",
        "小提醒：切換到「小一」或「小二」時，我會自動幫你打開ㄅㄆㄇ注音跟語音朗讀喔！",
        "進關卡前先看 30 秒「📖 課前攻略本」，不但能 +1 ❤️，我還會張開「🫧 原地隔離防護罩」幫你擋一次答錯！"
      ]
    },
    chinese: {
      title: "書院驛使・小甲魚",
      hatName: "儒生方巾＋竹簡",
      accent: "#E11D48",
      quotes: [
        "書院裡有好多破音字跟成語密碼！看不清楚注音的話，隨時點右上角的「ㄅㄆㄇ」開關喔！",
        "試試看下方的「📮 驛路傳書解碼台」，幫我選出正確讀音跟成語，把信送到收件人手上！",
        "注意喔！「長(ㄓㄤˇ)大」跟「長(ㄔㄤˊ)度」讀音不一樣，小心別被謊言巨獸騙了！"
      ]
    },
    english: {
      title: "海港領航員・小甲魚",
      hatName: "水手船長帽",
      accent: "#0284C7",
      quotes: [
        "Welcome! 歡迎來到英語海港小鎮！點一下題目或選項旁邊的 🔊，就能聽標準英語發音！",
        "先來「🚢 海港聽音辨貨櫃」熱身一下，聽船長廣播把正確的單字貨櫃吊上船吧！",
        "國小必背 300 單字跟生活溝通句型都在這裡，每天闖 10 題就能輕鬆開跳！"
      ]
    },
    math: {
      title: "星際艦長・小甲魚",
      hatName: "太空頭罩＋星際天線",
      accent: "#4F46E5",
      quotes: [
        "報告艦長！數學宇宙的題目每次進來「數字都會自動改變」，背答案是沒用的喔！",
        "如果覺得分數或圖形轉不過來，先用下方的「🍕 星際視覺教具艙」切披薩、撥時鐘看看！",
        "連續答對 3 題，我就會進入「🐡 膨脹 Fever 模式」，金幣獎勵直接變成 1.5 倍！"
      ]
    },
    life: {
      title: "森林探險家・小甲魚",
      hatName: "朝日小黃帽＋放大鏡",
      accent: "#16A34A",
      quotes: [
        "歡迎小一、小二的小探險家！這裡預設幫你開好「ㄅㄆㄇ注音」和「自動唸題目」囉！",
        "快來玩「☀️ 太陽與小甲魚影子實驗場」，拉動太陽看看我的影子會往哪裡跑！",
        "觀察校園動植物、四季變化和生活好習慣，都是未來自然課與社會課的超強根基喔！"
      ]
    },
    biology: {
      title: "生態小隊員・小甲魚",
      hatName: "探險藤帽＋雙葉徽章",
      accent: "#15803D",
      quotes: [
        "自然生態島的生命之環斷掉了！我們一起把植物的「葉脈與根系」還有「昆蟲變態順序」接回來！",
        "記住口訣：平行脈配鬚根（如玉米、稻米），網狀脈配軸根（如榕樹、綠豆）！",
        "每章最後都有一隻「謊言巨獸」，專門講似是而非的生物迷思，張大眼睛戳破牠！"
      ]
    },
    lab: {
      title: "無人島發明家・小甲魚",
      hatName: "科學護目鏡＋閃電扳手",
      accent: "#0D9488",
      quotes: [
        "在自然科學實驗室，我們不死背公式！先拉動下方實驗台的滑桿，看結果自動記進表格再找規律！",
        "試試看增加電磁鐵的「線圈圈數」或「串聯電池數」，觀察看看能吸起幾根迴紋針？",
        "酸性、中性、鹼性水溶液滴入紫色高麗菜汁會變什麼顏色？動手滴一滴就知道！"
      ]
    },
    history: {
      title: "時空史官・小甲魚",
      hatName: "復古史官帽＋黃金羅盤",
      accent: "#D97706",
      quotes: [
        "福爾摩沙時光城的文物散落一地！先到「🧭 時空博物館」把文物放回正確的歷史時代吧！",
        "從史前長濱與十三行文化、荷西時期、明鄭屯田、清領三大水圳到日治現代化，每一步都有前因後果！",
        "看地圖時別忘了四大要素：圖名、方向標、比例尺、圖例！"
      ]
    },
    civics: {
      title: "見習公民・小甲魚",
      hatName: "正義領結＋黃金法槌",
      accent: "#1D4ED8",
      quotes: [
        "糟糕！謊言巨獸把城市的規則吞掉了！快去切換「🏙️ 點亮規則城市」開關，看看沒規則會發生什麼事！",
        "這裡還整合了 108 課綱十九項議題（法治、科技、資訊素養、防災、環境與理財）的段考素養題！",
        "過年遇到親戚不知道怎麼叫？直接使用下方免登入的「親屬稱謂＆零用錢工具箱」吧！"
      ]
    }
  };

  // 40 Collectible Vector Skins & Guardian Badges (No external sticker PNGs)
  const XIAOJIAYU_SKINS = [
    { id: "xjy-01", num: "01", name: "晨光早安・小甲魚", rarity: "N", pose: "greeting", realm: "hub", tint: "classic", desc: "元氣滿滿迎接早晨的第一道陽光，開啟今日學習冒險！" },
    { id: "xjy-02", num: "02", name: "星夜晚安・小甲魚", rarity: "N", pose: "low_battery", realm: "hub", tint: "night", desc: "月亮升起時的溫柔陪伴，提醒小守護者早睡早起精神好。" },
    { id: "xjy-03", num: "03", name: "使命必達・書院驛使", rarity: "R", pose: "ready", realm: "chinese", tint: "classic", desc: "頭戴儒生方巾、背負竹簡，任何字音字形難題都使命必達！" },
    { id: "xjy-04", num: "04", name: "眨眼自信・領航小甲魚", rarity: "N", pose: "greeting", realm: "english", tint: "ocean", desc: "海風吹拂的水手船長，用最標準的英語發音帶領船隊出航。" },
    { id: "xjy-05", num: "05", name: "星眸感謝・小甲魚", rarity: "R", pose: "radiant", realm: "hub", tint: "rose", desc: "雙眼閃耀十字星光，感謝每一次努力思考與家長的溫暖鼓勵。" },
    { id: "xjy-06", num: "06", name: "惜敗擦淚・小甲魚", rarity: "N", pose: "retry", realm: "chinese", tint: "classic", desc: "不小心掉進破音字陷阱也沒關係，擦乾眼淚看懂解析再戰！" },
    { id: "xjy-07", num: "07", name: "攻略懇求・小甲魚", rarity: "R", pose: "plead", realm: "hub", tint: "peach", desc: "水汪汪大眼提醒你：進關前先看 30 秒攻略本，+1 ❤️ 又拿防護罩！" },
    { id: "xjy-08", num: "08", name: "包在我身上・蒼藍鬥志", rarity: "SR", pose: "ready", realm: "math", tint: "cyber", desc: "全身燃起蒼藍星際氣場，面對段考魔王題也毫不退縮！" },
    { id: "xjy-09", num: "09", name: "滿分飛躍・慶典小甲魚", rarity: "SR", pose: "radiant", realm: "hub", tint: "gold", desc: "彩帶與星光齊飛！代表 100% 完美通關的榮耀姿態。" },
    { id: "xjy-10", num: "10", name: "討伐怪獸・氣噗噗小甲魚", rarity: "R", pose: "ready", realm: "biology", tint: "emerald", desc: "看到錯題怪獸出沒就鼓起腮幫子，準備把觀念徹底釐清！" },
    { id: "xjy-11", num: "11", name: "能量歸零・呼救小甲魚", rarity: "N", pose: "retry", realm: "lab", tint: "classic", desc: "愛心用光時的可愛呼救，快翻開課前攻略本補充能量吧！" },
    { id: "xjy-12", num: "12", name: "陷阱預警・縮殼小甲魚", rarity: "R", pose: "shocked", realm: "math", tint: "amber", desc: "偵測到段考常考單位換算陷阱時，瞬間縮起身體發出警報！" },
    { id: "xjy-13", num: "13", name: "科學懷疑・真的假的", rarity: "SR", pose: "curious", realm: "lab", tint: "teal", desc: "單邊挑眉加上大大問號，發揮自然科學實事求是的探究精神！" },
    { id: "xjy-14", num: "14", name: "淡定思考・書院智者", rarity: "N", pose: "curious", realm: "chinese", tint: "classic", desc: "面對長篇閱讀測驗依然保持冷靜，找出文章關鍵主旨。" },
    { id: "xjy-15", num: "15", name: "扭蛋祈願・星光小甲魚", rarity: "SR", pose: "radiant", realm: "hub", tint: "violet", desc: "雙眼閃爍期待光芒，準備轉出傳說級的時空守護徽章！" },
    { id: "xjy-16", num: "16", name: "殘血警報・低電量小甲魚", rarity: "R", pose: "low_battery", realm: "lab", tint: "crimson", desc: "頭頂亮起一格紅電量，提醒你慢下來仔細檢查每個選項！" },
    { id: "xjy-17", num: "17", name: "點頭肯定・好習慣小甲魚", rarity: "N", pose: "greeting", realm: "life", tint: "meadow", desc: "戴著小黃帽肯定你的每一個良好生活習慣與安全常識。" },
    { id: "xjy-18", num: "18", name: "連勝重逢・想你小甲魚", rarity: "R", pose: "plead", realm: "hub", tint: "rose", desc: "連續天數不斷線！每天回來探險都有小甲魚熱情迎接。" },
    { id: "xjy-19", num: "19", name: "成語達人・讚嘆小甲魚", rarity: "R", pose: "bounce", realm: "chinese", tint: "amber", desc: "成功解開千古書信代稱與成語典故，開心地拍動小尾鰭！" },
    { id: "xjy-20", num: "20", name: "驚奇發現・生態觀察家", rarity: "N", pose: "shocked", realm: "biology", tint: "emerald", desc: "在森林裡發現昆蟲完全變態的奇妙瞬間，嚇了一大跳！" },
    { id: "xjy-21", num: "21", name: "空間翻轉・翻身小甲魚", rarity: "R", pose: "dizzy", realm: "math", tint: "cyber", desc: "跟著立體展開圖與對稱圖形一起翻個身，空間幾何瞬間秒懂！" },
    { id: "xjy-22", num: "22", name: "回眸彩蛋・誰叫我小甲魚", rarity: "SR", pose: "curious", realm: "history", tint: "amber", desc: "在時光長廊回頭一望，帶領你穿越福爾摩沙四百年歷史。" },
    { id: "xjy-23", num: "23", name: "正義發聲・公民小甲魚", rarity: "R", pose: "ready", realm: "civics", tint: "royal", desc: "繫上正義領結、手持法槌，守護校園人權與網路資訊安全！" },
    { id: "xjy-24", num: "24", name: "破浪躍起・我彈起來", rarity: "SR", pose: "bounce", realm: "english", tint: "ocean", desc: "答對題目的瞬間躍出水面濺起晶瑩水花，活力一百分！" },
    { id: "xjy-25", num: "25", name: "實驗大爆炸・冒煙小甲魚", rarity: "N", pose: "low_battery", realm: "lab", tint: "teal", desc: "實驗參數調錯也不氣餒，從失敗數據中找出真正的科學規律！" },
    { id: "xjy-26", num: "26", name: "連擊霸體・膨脹了小甲魚", rarity: "SSR", pose: "puffed", realm: "math", tint: "gold", desc: "連續答對 3 題觸發傳說級「膨脹 Fever 型態」，圓滾滾霸氣全開，金幣 1.5 倍！" },
    { id: "xjy-27", num: "27", name: "腦力激盪・轉不過來", rarity: "R", pose: "dizzy", realm: "math", tint: "violet", desc: "遇到雞兔同籠或植樹問題頭昏眼花？打開視覺教具馬上搞定！" },
    { id: "xjy-28", num: "28", name: "嚴格把關・鐵面小甲魚", rarity: "R", pose: "ready", realm: "civics", tint: "royal", desc: "守護家長專區密碼與法治底線，不能隨便亂按喔！" },
    { id: "xjy-29", num: "29", name: "暖心被窩・生活小甲魚", rarity: "SR", pose: "greeting", realm: "life", tint: "violet", desc: "裹著薰衣草紫小被窩，陪伴低年級孩子認識規律作息與四季冷暖。" },
    { id: "xjy-30", num: "30", name: "音符開跳・完賽小甲魚", rarity: "SR", pose: "bounce", realm: "english", tint: "peach", desc: "完成每日 10 題聽力特訓，隨著輕快音符手舞足蹈！" },
    { id: "xjy-31", num: "31", name: "史料沉思・時空史官", rarity: "R", pose: "curious", realm: "history", tint: "amber", desc: "手握黃金羅盤比對清領三大水圳與日治建設，看穿歷史真相。" },
    { id: "xjy-32", num: "32", name: "魔王對決・屏息小甲魚", rarity: "R", pose: "shocked", realm: "biology", tint: "emerald", desc: "面對章末「謊言巨獸」時全神貫注，找出迷思敘述裡的破綻！" },
    { id: "xjy-33", num: "33", name: "絕對防禦・原地隔離泡泡", rarity: "SSR", pose: "shielded", realm: "lab", tint: "ocean", desc: "讀完攻略本啟動的傳說級水藍透明防護罩，完美抵擋一次答錯傷害！" },
    { id: "xjy-34", num: "34", name: "萬丈光芒・極限突破小甲魚", rarity: "SSR", pose: "radiant", realm: "hub", tint: "gold", desc: "背後綻放雙色萬丈光芒！擊破謊言巨獸與段考滿分的最高榮耀象徵！" },
    { id: "xjy-35", num: "35", name: "怪獸滿巢・汗顏小甲魚", rarity: "N", pose: "low_battery", realm: "history", tint: "classic", desc: "地圖上累積太多錯題怪獸啦，快跟小甲魚一起去清剿復仇！" },
    { id: "xjy-36", num: "36", name: "深呼吸放空・森林小甲魚", rarity: "R", pose: "plead", realm: "life", tint: "meadow", desc: "考前緊張時抱著軟枕深呼吸，保持平穩心情才能發揮實力。" },
    { id: "xjy-37", num: "37", name: "烈焰重試・不服輸小甲魚", rarity: "SSR", pose: "ready", realm: "chinese", tint: "crimson", desc: "就算答錯十次也會帶著鬥志火苗重新站起來，真正的時空守護者永不放棄！" },
    { id: "xjy-38", num: "38", name: "壓力測試・科學實驗小甲魚", rarity: "R", pose: "puffed", realm: "lab", tint: "teal", desc: "親身示範力與形變、大氣壓力與浮力的趣味科學狀態！" },
    { id: "xjy-39", num: "39", name: "極速衝刺・衝一波小甲魚", rarity: "SSR", pose: "bounce", realm: "math", tint: "cyber", desc: "化作流線型極速魚雷衝破數學宇宙防線，解題速度與準度雙滿分！" },
    { id: "xjy-40", num: "40", name: "永恆夥伴・最愛你小甲魚", rarity: "SSR", pose: "radiant", realm: "civics", tint: "rose", desc: "八大國度全制霸紀念造型！小甲魚永遠是你最可靠的學習好夥伴！" }
  ];

  const TINT_PALETTES = {
    classic: { dorsal: "#C7CCD1", belly: "#FFFFFF", stroke: "#3B434A", blush: "#FF758F", glow: "rgba(59,67,74,0.12)" },
    gold:    { dorsal: "#FDE68A", belly: "#FFFBEB", stroke: "#451A03", blush: "#FB7185", glow: "rgba(245,158,11,0.35)" },
    ocean:   { dorsal: "#BAE6FD", belly: "#F8FAFC", stroke: "#1E3A8A", blush: "#FF758F", glow: "rgba(14,165,233,0.3)" },
    cyber:   { dorsal: "#C7D2FE", belly: "#FFFFFF", stroke: "#312E81", blush: "#F472B6", glow: "rgba(99,102,241,0.3)" },
    emerald: { dorsal: "#BBF7D0", belly: "#F0FDF4", stroke: "#14532D", blush: "#FB7185", glow: "rgba(34,197,94,0.28)" },
    meadow:  { dorsal: "#D9F99D", belly: "#FFFFF0", stroke: "#365314", blush: "#FF758F", glow: "rgba(132,204,22,0.28)" },
    teal:    { dorsal: "#99F6E4", belly: "#F0FDFA", stroke: "#134E4A", blush: "#FF758F", glow: "rgba(20,184,166,0.28)" },
    amber:   { dorsal: "#FED7AA", belly: "#FFF7ED", stroke: "#431407", blush: "#FB7185", glow: "rgba(249,115,22,0.28)" },
    rose:    { dorsal: "#FECDD3", belly: "#FFF1F2", stroke: "#4C0519", blush: "#F43F5E", glow: "rgba(244,63,94,0.28)" },
    peach:   { dorsal: "#FBCFE8", belly: "#FDF2F8", stroke: "#500724", blush: "#EC4899", glow: "rgba(236,72,153,0.25)" },
    violet:  { dorsal: "#DDD6FE", belly: "#F5F3FF", stroke: "#2E1065", blush: "#FB7185", glow: "rgba(139,92,246,0.28)" },
    crimson: { dorsal: "#FCA5A5", belly: "#FEF2F2", stroke: "#450A0A", blush: "#EF4444", glow: "rgba(239,68,68,0.28)" },
    royal:   { dorsal: "#BFDBFE", belly: "#EFF6FF", stroke: "#172554", blush: "#FF758F", glow: "rgba(37,99,235,0.28)" },
    night:   { dorsal: "#94A3B8", belly: "#F1F5F9", stroke: "#1E293B", blush: "#F472B6", glow: "rgba(100,116,139,0.28)" }
  };

  function renderCostumeAccessory(realm, stroke) {
    switch (realm) {
      case "chinese":
        // Scholar headband (儒生方巾) + bamboo scroll on side
        return `
          <g class="xjy-costume-chinese">
            <rect x="64" y="18" width="72" height="18" rx="6" fill="#1E3A8A" stroke="${stroke}" stroke-width="4.5"/>
            <path d="M74 18 V10 H126 V18" fill="#1D4ED8" stroke="${stroke}" stroke-width="4"/>
            <circle cx="100" cy="27" r="5" fill="#FDE047" stroke="${stroke}" stroke-width="2.5"/>
            <!-- Bamboo scroll on left back -->
            <rect x="24" y="88" width="16" height="44" rx="5" transform="rotate(-18 32 110)" fill="#FDE68A" stroke="${stroke}" stroke-width="4"/>
            <line x1="23" y1="102" x2="39" y2="97" stroke="#B45309" stroke-width="3"/>
            <line x1="26" y1="118" x2="42" y2="113" stroke="#B45309" stroke-width="3"/>
          </g>`;
      case "english":
        // Sailor Captain Hat + Nautical red neckerchief
        return `
          <g class="xjy-costume-english">
            <ellipse cx="100" cy="24" rx="42" ry="12" fill="#FFFFFF" stroke="${stroke}" stroke-width="4.5"/>
            <path d="M66 24 Q100 4 134 24 Z" fill="#FFFFFF" stroke="${stroke}" stroke-width="4.5"/>
            <rect x="70" y="20" width="60" height="8" rx="3" fill="#0284C7" stroke="${stroke}" stroke-width="3"/>
            <circle cx="100" cy="15" r="4.5" fill="#FACC15" stroke="${stroke}" stroke-width="2"/>
            <!-- Red sailor bow under chin -->
            <path d="M84 114 L100 124 L116 114 L110 128 L100 122 L90 128 Z" fill="#EF4444" stroke="${stroke}" stroke-width="3"/>
          </g>`;
      case "math":
        // Astronaut antenna & golden star badge
        return `
          <g class="xjy-costume-math">
            <line x1="100" y1="22" x2="100" y2="6" stroke="${stroke}" stroke-width="5" stroke-linecap="round"/>
            <circle cx="100" cy="6" r="7" fill="#38BDF8" stroke="${stroke}" stroke-width="3.5"/>
            <ellipse cx="100" cy="84" rx="74" ry="66" fill="rgba(186,230,253,0.16)" stroke="#38BDF8" stroke-width="3" stroke-dasharray="10 6"/>
            <polygon points="100,115 104,123 113,124 106,130 108,138 100,134 92,138 94,130 87,124 96,123" fill="#FACC15" stroke="${stroke}" stroke-width="2.5"/>
          </g>`;
      case "life":
        // Elementary Yellow Cap + Magnifying Glass
        return `
          <g class="xjy-costume-life">
            <path d="M64 28 Q100 2 136 28 Z" fill="#FACC15" stroke="${stroke}" stroke-width="4.5"/>
            <path d="M120 25 Q148 25 152 31 Q132 34 116 29 Z" fill="#EAB308" stroke="${stroke}" stroke-width="4"/>
            <circle cx="100" cy="12" r="4" fill="#FFFFFF" stroke="${stroke}" stroke-width="3"/>
            <!-- Magnifying glass near right flipper -->
            <circle cx="164" cy="112" r="14" fill="rgba(186,230,253,0.65)" stroke="${stroke}" stroke-width="4.5"/>
            <line x1="154" y1="122" x2="142" y2="136" stroke="#D97706" stroke-width="6" stroke-linecap="round"/>
          </g>`;
      case "biology":
        // Safari pith hat + twin green leaf sprout
        return `
          <g class="xjy-costume-biology">
            <ellipse cx="100" cy="27" rx="48" ry="10" fill="#FDE68A" stroke="${stroke}" stroke-width="4.5"/>
            <path d="M68 26 Q100 3 132 26 Z" fill="#FEF08A" stroke="${stroke}" stroke-width="4.5"/>
            <path d="M100 10 Q114 -4 122 8 Q110 16 100 10 Z" fill="#22C55E" stroke="${stroke}" stroke-width="3.5"/>
            <path d="M100 10 Q86 -4 78 8 Q90 16 100 10 Z" fill="#4ADE80" stroke="${stroke}" stroke-width="3.5"/>
          </g>`;
      case "lab":
        // Science Goggles on forehead
        return `
          <g class="xjy-costume-lab">
            <path d="M56 36 Q100 28 144 36" fill="none" stroke="${stroke}" stroke-width="6"/>
            <circle cx="82" cy="34" r="14" fill="#67E8F9" stroke="${stroke}" stroke-width="4.5"/>
            <circle cx="118" cy="34" r="14" fill="#67E8F9" stroke="${stroke}" stroke-width="4.5"/>
            <circle cx="78" cy="30" r="4" fill="#FFFFFF"/>
            <circle cx="114" cy="30" r="4" fill="#FFFFFF"/>
          </g>`;
      case "history":
        // Vintage Historian Hat + Golden Compass Badge
        return `
          <g class="xjy-costume-history">
            <ellipse cx="100" cy="26" rx="46" ry="9" fill="#D97706" stroke="${stroke}" stroke-width="4.5"/>
            <path d="M68 25 Q100 4 132 25 Z" fill="#F59E0B" stroke="${stroke}" stroke-width="4.5"/>
            <rect x="74" y="19" width="52" height="6" rx="2" fill="#78350F"/>
            <circle cx="100" cy="126" r="11" fill="#FDE047" stroke="${stroke}" stroke-width="3.5"/>
            <polygon points="100,118 103,126 100,134 97,126" fill="#EF4444"/>
          </g>`;
      case "civics":
        // Civic Bow Tie + Golden Gavel Badge
        return `
          <g class="xjy-costume-civics">
            <polygon points="82,116 100,124 82,132" fill="#E11D48" stroke="${stroke}" stroke-width="3.5"/>
            <polygon points="118,116 100,124 118,132" fill="#E11D48" stroke="${stroke}" stroke-width="3.5"/>
            <circle cx="100" cy="124" r="5.5" fill="#FACC15" stroke="${stroke}" stroke-width="3"/>
            <!-- Small crown/scale crest on head -->
            <path d="M84 22 L92 10 L100 18 L108 10 L116 22 Z" fill="#FACC15" stroke="${stroke}" stroke-width="3.5"/>
          </g>`;
      default:
        // Hub: Time-Space Star Crest
        return `
          <g class="xjy-costume-hub">
            <polygon points="100,6 105,16 116,17 108,24 110,34 100,29 90,34 92,24 84,17 95,16" fill="#FACC15" stroke="${stroke}" stroke-width="3.5"/>
          </g>`;
    }
  }

  function renderEyesAndMouth(pose, stroke, blush) {
    // Signature beak ▼ always between the eyes
    const beak = `<polygon points="94,76 106,76 100,86" fill="${stroke}" stroke="${stroke}" stroke-width="2" stroke-linejoin="round"/>`;
    const cheeks = `
      <ellipse cx="60" cy="82" rx="10" ry="6" fill="${blush}" opacity="0.78"/>
      <ellipse cx="140" cy="82" rx="10" ry="6" fill="${blush}" opacity="0.78"/>
    `;

    switch (pose) {
      case "greeting":
      case "bounce":
        // Happy crescent eyes ^ ^
        return `
          ${cheeks}
          <path d="M64 68 Q75 54 86 68" fill="none" stroke="${stroke}" stroke-width="5.5" stroke-linecap="round"/>
          <path d="M114 68 Q125 54 136 68" fill="none" stroke="${stroke}" stroke-width="5.5" stroke-linecap="round"/>
          ${beak}
          <path d="M93 88 Q100 96 107 88" fill="#FB7185" stroke="${stroke}" stroke-width="3" stroke-linecap="round"/>
        `;
      case "radiant":
        // Starry eyes ✦ ✦
        return `
          ${cheeks}
          <circle cx="75" cy="66" r="13" fill="#FFFFFF" stroke="${stroke}" stroke-width="4.5"/>
          <circle cx="125" cy="66" r="13" fill="#FFFFFF" stroke="${stroke}" stroke-width="4.5"/>
          <circle cx="75" cy="66" r="8" fill="${stroke}"/>
          <circle cx="125" cy="66" r="8" fill="${stroke}"/>
          <polygon points="75,56 77,63 84,66 77,69 75,76 73,69 66,66 73,63" fill="#FDE047"/>
          <polygon points="125,56 127,63 134,66 127,69 125,76 123,69 116,66 123,63" fill="#FDE047"/>
          ${beak}
        `;
      case "ready":
      case "puffed":
        // Determined eyebrows + concentric sharp eyes
        return `
          ${cheeks}
          <circle cx="75" cy="68" r="12" fill="#FFFFFF" stroke="${stroke}" stroke-width="4.5"/>
          <circle cx="125" cy="68" r="12" fill="#FFFFFF" stroke="${stroke}" stroke-width="4.5"/>
          <circle cx="77" cy="68" r="6.5" fill="${stroke}"/>
          <circle cx="123" cy="68" r="6.5" fill="${stroke}"/>
          <circle cx="74" cy="65" r="2.5" fill="#FFFFFF"/>
          <circle cx="120" cy="65" r="2.5" fill="#FFFFFF"/>
          <line x1="62" y1="50" x2="88" y2="57" stroke="${stroke}" stroke-width="5.5" stroke-linecap="round"/>
          <line x1="138" y1="50" x2="112" y2="57" stroke="${stroke}" stroke-width="5.5" stroke-linecap="round"/>
          ${beak}
        `;
      case "plead":
        // Big watery pleading eyes
        return `
          <ellipse cx="58" cy="82" rx="12" ry="7" fill="${blush}" opacity="0.9"/>
          <ellipse cx="142" cy="82" rx="12" ry="7" fill="${blush}" opacity="0.9"/>
          <circle cx="75" cy="66" r="13.5" fill="#FFFFFF" stroke="${stroke}" stroke-width="4.5"/>
          <circle cx="125" cy="66" r="13.5" fill="#FFFFFF" stroke="${stroke}" stroke-width="4.5"/>
          <circle cx="75" cy="66" r="8.5" fill="${stroke}"/>
          <circle cx="125" cy="66" r="8.5" fill="${stroke}"/>
          <circle cx="71" cy="62" r="3.8" fill="#FFFFFF"/>
          <circle cx="121" cy="62" r="3.8" fill="#FFFFFF"/>
          <circle cx="79" cy="70" r="2" fill="#FFFFFF"/>
          <circle cx="129" cy="70" r="2" fill="#FFFFFF"/>
          ${beak}
        `;
      case "curious":
        // One raised brow + concentric eyes
        return `
          ${cheeks}
          <path d="M62 49 Q75 42 88 50" fill="none" stroke="${stroke}" stroke-width="5" stroke-linecap="round"/>
          <line x1="112" y1="54" x2="136" y2="54" stroke="${stroke}" stroke-width="5" stroke-linecap="round"/>
          <circle cx="75" cy="67" r="12" fill="#FFFFFF" stroke="${stroke}" stroke-width="4.5"/>
          <circle cx="125" cy="67" r="12" fill="#FFFFFF" stroke="${stroke}" stroke-width="4.5"/>
          <circle cx="75" cy="65" r="6" fill="${stroke}"/>
          <circle cx="125" cy="67" r="6" fill="${stroke}"/>
          ${beak}
          <text x="152" y="42" font-size="28" font-weight="900" fill="#E11D48" stroke="#FFFFFF" stroke-width="1.5">?</text>
        `;
      case "low_battery":
        // Half-lidded tired eyes ◒ ◒ + red battery icon
        return `
          <circle cx="75" cy="68" r="12" fill="#FFFFFF" stroke="${stroke}" stroke-width="4.5"/>
          <circle cx="125" cy="68" r="12" fill="#FFFFFF" stroke="${stroke}" stroke-width="4.5"/>
          <path d="M63 66 A12 12 0 0 1 87 66 Z" fill="#C7CCD1" stroke="${stroke}" stroke-width="4"/>
          <path d="M113 66 A12 12 0 0 1 137 66 Z" fill="#C7CCD1" stroke="${stroke}" stroke-width="4"/>
          <circle cx="75" cy="71" r="4.5" fill="${stroke}"/>
          <circle cx="125" cy="71" r="4.5" fill="${stroke}"/>
          ${beak}
          <!-- Low Battery Icon -->
          <rect x="138" y="10" width="32" height="16" rx="3" fill="#FFFFFF" stroke="#EF4444" stroke-width="3.5"/>
          <rect x="170" y="14" width="4" height="8" rx="1" fill="#EF4444"/>
          <rect x="142" y="14" width="7" height="8" fill="#EF4444"/>
        `;
      case "shocked":
      case "retry":
        // Surprised eyes + tear drop + determination
        return `
          ${cheeks}
          <circle cx="75" cy="67" r="12.5" fill="#FFFFFF" stroke="${stroke}" stroke-width="4.5"/>
          <circle cx="125" cy="67" r="12.5" fill="#FFFFFF" stroke="${stroke}" stroke-width="4.5"/>
          <circle cx="75" cy="67" r="5" fill="${stroke}"/>
          <circle cx="125" cy="67" r="5" fill="${stroke}"/>
          <path d="M56 76 Q50 88 56 93 Q62 88 56 76 Z" fill="#38BDF8" stroke="${stroke}" stroke-width="2.5"/>
          ${beak}
        `;
      case "dizzy":
        // Spiral / tilted thinking eyes
        return `
          ${cheeks}
          <circle cx="75" cy="67" r="12" fill="#FFFFFF" stroke="${stroke}" stroke-width="4.5"/>
          <circle cx="125" cy="67" r="12" fill="#FFFFFF" stroke="${stroke}" stroke-width="4.5"/>
          <circle cx="71" cy="63" r="5.5" fill="${stroke}"/>
          <circle cx="129" cy="71" r="5.5" fill="${stroke}"/>
          ${beak}
          <text x="146" y="40" font-size="22" fill="#F59E0B">✦</text>
        `;
      default:
        // Standard cute concentric eyes (like #33 shielded)
        return `
          ${cheeks}
          <circle cx="75" cy="67" r="12" fill="#FFFFFF" stroke="${stroke}" stroke-width="4.5"/>
          <circle cx="125" cy="67" r="12" fill="#FFFFFF" stroke="${stroke}" stroke-width="4.5"/>
          <circle cx="75" cy="67" r="6" fill="${stroke}"/>
          <circle cx="125" cy="67" r="6" fill="${stroke}"/>
          <circle cx="73" cy="64" r="2.2" fill="#FFFFFF"/>
          <circle cx="123" cy="64" r="2.2" fill="#FFFFFF"/>
          ${beak}
        `;
    }
  }

  function renderSpecialAura(pose, stroke) {
    if (pose === "shielded") {
      // #33 原地隔離 Bubble Shield
      return `
        <g class="xjy-bubble-shield">
          <circle cx="100" cy="88" r="82" fill="rgba(56, 189, 248, 0.22)" stroke="#0284C7" stroke-width="4" stroke-dasharray="12 6"/>
          <circle cx="100" cy="88" r="78" fill="none" stroke="rgba(255,255,255,0.75)" stroke-width="3"/>
          <path d="M48 48 Q68 28 96 30" fill="none" stroke="#FFFFFF" stroke-width="6" stroke-linecap="round" opacity="0.85"/>
          <circle cx="152" cy="128" r="7" fill="rgba(255,255,255,0.75)"/>
        </g>
      `;
    }
    if (pose === "radiant") {
      // #34 爽啦 Burst Rays
      return `
        <g class="xjy-radiant-rays" opacity="0.85">
          <line x1="100" y1="2" x2="100" y2="18" stroke="#F59E0B" stroke-width="5" stroke-linecap="round"/>
          <line x1="22" y1="30" x2="36" y2="42" stroke="#14B8A6" stroke-width="5" stroke-linecap="round"/>
          <line x1="178" y1="30" x2="164" y2="42" stroke="#14B8A6" stroke-width="5" stroke-linecap="round"/>
          <line x1="8" y1="88" x2="24" y2="88" stroke="#F59E0B" stroke-width="5" stroke-linecap="round"/>
          <line x1="192" y1="88" x2="176" y2="88" stroke="#F59E0B" stroke-width="5" stroke-linecap="round"/>
        </g>
      `;
    }
    if (pose === "bounce") {
      // #24 我彈起來 Water Splash underneath
      return `
        <g class="xjy-water-splash">
          <ellipse cx="100" cy="162" rx="58" ry="9" fill="#BAE6FD" stroke="#0284C7" stroke-width="3"/>
          <path d="M36 148 Q24 134 32 126" fill="none" stroke="#0284C7" stroke-width="4" stroke-linecap="round"/>
          <path d="M164 148 Q176 134 168 126" fill="none" stroke="#0284C7" stroke-width="4" stroke-linecap="round"/>
        </g>
      `;
    }
    if (pose === "ready") {
      // #08 包在我身上 Blue Flame Aura
      return `
        <g class="xjy-ready-aura">
          <path d="M26 112 Q14 82 32 56" fill="none" stroke="#38BDF8" stroke-width="5" stroke-linecap="round"/>
          <path d="M174 112 Q186 82 168 56" fill="none" stroke="#38BDF8" stroke-width="5" stroke-linecap="round"/>
        </g>
      `;
    }
    return "";
  }

  /**
   * Renders a pure SVG string of 小甲魚 (XiaoJiaYu)
   * @param {Object} opts
   * @param {string} opts.pose - greeting | ready | plead | shielded | bounce | puffed | radiant | curious | dizzy | shocked | low_battery | retry
   * @param {string} opts.realm - hub | chinese | english | math | life | biology | lab | history | civics
   * @param {string} opts.tint - palette key in TINT_PALETTES
   * @param {number} opts.size - width/height in px (default 110)
   * @param {boolean} opts.shieldActive - overlay bubble shield if true
   * @param {boolean} opts.isPuffed - scale body for combo fever if true
   */
  function renderSVG(opts = {}) {
    const pose = opts.pose || "greeting";
    const realm = opts.realm || "hub";
    const tintKey = opts.tint || "classic";
    const size = opts.size || 110;
    const palette = TINT_PALETTES[tintKey] || TINT_PALETTES.classic;
    const stroke = palette.stroke;
    const isPuffed = Boolean(opts.isPuffed || pose === "puffed");
    const effectivePose = opts.shieldActive && pose === "greeting" ? "shielded" : pose;

    const rxBody = isPuffed ? 74 : 62;
    const ryBody = isPuffed ? 66 : 56;
    const rxBelly = isPuffed ? 58 : 48;
    const ryBelly = isPuffed ? 46 : 38;
    const animClass = `xjy-svg-root pose-${effectivePose} ${isPuffed ? "is-puffed" : ""}`;

    return `
      <svg class="${animClass}" width="${size}" height="${size}" viewBox="0 0 200 180" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="小甲魚角色立繪">
        <!-- Soft stage shadow -->
        <ellipse cx="100" cy="164" rx="${isPuffed ? 62 : 50}" ry="10" fill="${palette.glow}"/>

        <!-- Signature Cute Tail Fin (with 2 fin lines from reference) -->
        <g class="xjy-tail">
          <path d="M148 118 Q182 114 176 138 Q160 148 142 134 Z" fill="${palette.belly}" stroke="${stroke}" stroke-width="5.5" stroke-linejoin="round"/>
          <line x1="154" y1="125" x2="168" y2="124" stroke="${stroke}" stroke-width="3.5" stroke-linecap="round"/>
          <line x1="152" y1="132" x2="165" y2="133" stroke="${stroke}" stroke-width="3.5" stroke-linecap="round"/>
        </g>

        <!-- Main Chubby Body (Cool Mist-Grey Dorsal Shell/Back) -->
        <ellipse cx="100" cy="90" rx="${rxBody}" ry="${ryBody}" fill="${palette.dorsal}" stroke="${stroke}" stroke-width="6"/>

        <!-- Pure White Round Belly -->
        <ellipse cx="100" cy="100" rx="${rxBelly}" ry="${ryBelly}" fill="${palette.belly}" stroke="${stroke}" stroke-width="4"/>

        <!-- Cute Stubby Flippers / Arms -->
        <path d="M42 92 Q24 104 38 118 Q50 116 52 102" fill="${palette.dorsal}" stroke="${stroke}" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M158 92 Q176 104 162 118 Q150 116 148 102" fill="${palette.dorsal}" stroke="${stroke}" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/>

        <!-- Cute Little Feet -->
        <ellipse cx="74" cy="146" rx="14" ry="8" fill="${palette.belly}" stroke="${stroke}" stroke-width="5"/>
        <ellipse cx="126" cy="146" rx="14" ry="8" fill="${palette.belly}" stroke="${stroke}" stroke-width="5"/>

        <!-- Facial Expression (Eyes, Blush, Inverted Triangle Beak ▼) -->
        ${renderEyesAndMouth(effectivePose, stroke, palette.blush)}

        <!-- Realm-Specific Costume / Hat / Prop -->
        ${renderCostumeAccessory(realm, stroke)}

        <!-- Special Aura / Bubble Shield / Splash -->
        ${renderSpecialAura(effectivePose, stroke)}
        ${opts.shieldActive && effectivePose !== "shielded" ? renderSpecialAura("shielded", stroke) : ""}
      </svg>
    `;
  }

  function getSkinById(skinId) {
    return XIAOJIAYU_SKINS.find((s) => s.id === skinId) || XIAOJIAYU_SKINS[0];
  }

  function getPersona(realmId) {
    return REALM_PERSONAS[realmId] || REALM_PERSONAS.hub;
  }

  window.XiaoJiaYuSVG = {
    REALM_PERSONAS,
    XIAOJIAYU_SKINS,
    TINT_PALETTES,
    renderSVG,
    getSkinById,
    getPersona
  };
})();
