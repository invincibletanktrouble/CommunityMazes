// === 1. CONFIG ===
const SUPABASE_URL = "https://wofiryhopyfcupdkwyec.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_iA3GdEtzS0JwqHzyz_MW0A_hWyUCR4L";
const FORUM_THREAD_URL = "https://tanktrouble.com/forum?threadId=476402&id=1225254";

const db = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// === 2. EXACT TANKTROUBLE CUSTOM_MAZE CONSTANTS ===
const TT_COLOURS = [
  13487565, 8421504, 4013373, 1052688, 8522298,
  15078442, 16740352, 16770586, 7657994, 1024020,
  45982, 1627391, 1015034, 662666, 7151560,
  13385960, 16744644, 9653273, 13807192, 5664262,
];
const MAZE_TILE_SIZE = 200;
const MAZE_WALL_WIDTH = 16;
const FLOOR_COLOUR_LIGHTNESS = 0.5;
const WALL_COLOUR_BRIGHTNESS = 0.8;
const THUMBNAIL_MARGIN = 0.25;

const CODE_PREFIX = "TTMAZE1:";
const LIKED_KEY = "tt_gallery_liked_ids";
const COPIED_KEY = "tt_gallery_copied_ids";
const REPORTED_KEY = "tt_gallery_reported_ids";
const THEME_KEY = "tt_gallery_theme";
const LANG_KEY = "tt_gallery_lang";
const LAST_IGN_KEY = "tt_gallery_last_ign";
const LATEST_LIMIT = 5;
const LATEST_MIN_TOTAL = 6;
const PAGE_SIZE = 20;
const MAX_BATCH_SIZE = 50;
const SHOW_HEADER_ENGAGEMENT = false; // Header me sirf "32 Mazes" dikhega
const CATEGORIES = ["2P", "4P", "6P", "8P", "Art / Fun"];

// === 3. MULTI-LANGUAGE UI (EN / 中文 / VI / RU) ===
const LANG_OPTIONS = [
  { code: "en", short: "EN", label: "English" },
  { code: "zh", short: "中文", label: "中文" },
  { code: "vi", short: "VI", label: "Tiếng Việt" },
  { code: "ru", short: "RU", label: "Русский" },
];

const I18N = {
  en: {
    siteTitle: "TankTrouble Community Mazes",
    statMazes: (n) => `${n} Maze${n === 1 ? "" : "s"}`,
    statLikes: (n) => `${n} Like${n === 1 ? "" : "s"}`,
    statCopies: (n) => `${n} Cop${n === 1 ? "y" : "ies"}`,
    themeLight: "☀ Light",
    themeDark: "☾ Dark",
    forumNav: "Forum Thread ↗",
    goToThread: "Go to Thread ↗",
    getExtension: "Get Extension",
    submitMazeBtn: "+ Submit Maze",
    backToGallery: "← Back to Gallery",
    copyLinkBtn: "🔗 Copy Link",
    copyPackLinkBtn: "🔗 Copy Pack Link",
    latestHeading: "Latest Mazes",
    viewAllBtn: "View All ↓",
    galleryHeading: "Community Mazes",
    sortTrending: "Trending",
    sortLikes: "Most Liked",
    sortNewest: "Newest",
    searchPlaceholder: "Search map name or player...",
    catAll: "All",
    catArt: "Art / Fun",
    authorFilter: (name, n) => `Creator: ${name} (${n} map${n === 1 ? "" : "s"})`,
    clearBtn: "✕ Clear",
    emptyFirst: "No mazes yet. Click '+ Submit Maze' to add the first one!",
    emptyFilter: "No mazes match your search or filter.",
    loadFail: "Failed to load mazes. Check Supabase config.",
    copyCode: "Copy Code",
    copyFullCode: "Copy TTMAZE1 Code",
    shareBtn: "Link",
    pngBtn: "PNG",
    jsonBtn: ".JSON",
    byAuthor: (a) => `by ${a}`,
    deleteAdmin: "Delete Maze (Admin)",
    editAdminBtn: "Edit Author",
    copyAdminLineBtn: "Copy Line",
    statSizeLbl: "Size",
    statTanksLbl: "Tanks",
    statCratesLbl: "Crates",
    statLikesLbl: "Likes",
    statCopiesLbl: "Copies",
    statCatLbl: "Type",
    prevPage: "← Prev",
    nextPage: "Next →",
    pageOf: (p, total) => `Page ${p} of ${total}`,
    adminLogin: "Admin Login",
    adminActive: "Admin Active",
    reportsHeading: "Reported Mazes",
    refreshBtn: "Refresh",
    logoutBtn: "Logout",
    noReports: "No pending reports. Everything looks clean!",
    dismissBtn: "Dismiss",
    deleteMaze: "Delete Maze",
    submitTitle: "Submit Custom Maze(s)",
    dropTitle: "Drop .JSON / .TXT files here",
    dropSub: "Supports 1 maze, multiple files, library packs, or multi-line TTMAZE1 codes",
    chooseFiles: "Choose Files",
    pasteLabel: "Paste Single or Multiple TTMAZE1 Codes / JSON",
    pastePlaceholder: "Paste 1 code, multiple TTMAZE1:... codes (one per line), or a JSON pack...",
    clearAll: "Clear All",
    previewHintBad: "No valid TankTrouble maze data found",
    validMaze: (info) => `Valid maze • ${info}`,
    mapNameLabel: "Map Name",
    authorLabel: "Your Name (IGN)",
    categoryLabel: "Category",
    bulkAuthorLabel: "Your Name (IGN for all maps in this batch)",
    publishOne: "Publish Maze",
    publishMany: (n) => `Publish All (${n} Mazes)`,
    publishing: "Publishing...",
    publishingMany: (n) => `Publishing ${n} Mazes...`,
    detectedReady: (n, dup, sk) => {
      const parts = [`${n} ready`];
      if (dup) parts.push(`${dup} duplicate${dup === 1 ? "" : "s"} skipped`);
      if (sk) parts.push(`${sk} invalid`);
      return parts.join(" • ");
    },
    dupFoundSingle: (name, author) => `Duplicate map! Already uploaded as "${name}" by ${author}.`,
    dupAllSkipped: (n) => `All ${n} maze(s) are already in the gallery.`,
    viewExisting: "View Existing",
    sharePackTitle: (n) => `Maze Pack (${n})`,
    reportTitle: "Report Maze",
    reportingPrefix: "Reporting:",
    reasonLabel: "Reason",
    reportNoteLabel: "Extra details (optional)",
    reportSubmit: "Submit Report",
    adminTitle: "Admin Login",
    adminEmailLbl: "Admin Email",
    adminPassLbl: "Password",
    signInBtn: "Sign In",
    toastCopiedCode: (n) => `Copied "${n}" code!`,
    toastCopiedAdminLine: "Copied: Name By Author | Link!",
    toastCopiedLink: "Short maze link copied!",
    toastCopiedPack: "Short pack link copied!",
    toastPngDone: (n) => `Downloaded ${n}.png`,
    toastJsonDone: (n) => `Downloaded ${n}.json`,
    toastAlreadyLiked: "Already liked this maze!",
    toastAlreadyReported: "You already reported this maze",
    toastReportSent: "Report sent to admin. Thanks!",
    toastPublishedOne: "Maze published!",
    toastPublishedMany: (n) => `Published ${n} mazes!`,
    toastDupDb: "This exact maze is already in the gallery!",
    errNoInput: "Paste a TTMAZE1 code or drop a .JSON / .TXT file first.",
    errNoValid: "No valid TankTrouble maze found in input.",
    errNeedIgn: "Please enter your Name (IGN).",
    errNeedName: "Please enter a Map Name.",
    errMaxBatch: (n) => `Max ${n} mazes allowed per upload.`,
    justNow: "Just now",
    footerBrand: "TankTrouble Community Mazes",
    footerExt: "Maze Import/Export by Invincible",
  },
  zh: {
    siteTitle: "TankTrouble 社区地图",
    statMazes: (n) => `${n} 张地图`,
    statLikes: (n) => `${n} 赞`,
    statCopies: (n) => `${n} 次复制`,
    themeLight: "☀ 浅色",
    themeDark: "☾ 深色",
    forumNav: "论坛帖子 ↗",
    goToThread: "前往论坛帖子 ↗",
    getExtension: "获取插件",
    submitMazeBtn: "+ 发布地图",
    backToGallery: "← 返回地图广场",
    copyLinkBtn: "🔗 复制链接",
    copyPackLinkBtn: "🔗 复制合集链接",
    latestHeading: "最新发布",
    viewAllBtn: "查看全部 ↓",
    galleryHeading: "社区地图",
    sortTrending: "热门趋势",
    sortLikes: "最多点赞",
    sortNewest: "最新上传",
    searchPlaceholder: "搜索地图名或作者...",
    catAll: "全部",
    catArt: "艺术 / 趣味",
    authorFilter: (name, n) => `作者：${name}（共 ${n} 张）`,
    clearBtn: "✕ 清除",
    emptyFirst: "暂无地图，点击「+ 发布地图」上传第一张吧！",
    emptyFilter: "没有符合条件的地图。",
    loadFail: "加载失败，请检查 Supabase 配置。",
    copyCode: "复制代码",
    copyFullCode: "复制 TTMAZE1 分享码",
    shareBtn: "链接",
    pngBtn: "PNG",
    jsonBtn: ".JSON",
    byAuthor: (a) => `作者：${a}`,
    deleteAdmin: "删除地图（管理员）",
    editAdminBtn: "编辑作者",
    copyAdminLineBtn: "复制信息",
    statSizeLbl: "尺寸",
    statTanksLbl: "坦克",
    statCratesLbl: "武器箱",
    statLikesLbl: "点赞",
    statCopiesLbl: "复制",
    statCatLbl: "分类",
    prevPage: "← 上一页",
    nextPage: "下一页 →",
    pageOf: (p, total) => `第 ${p} / ${total} 页`,
    adminLogin: "管理员登录",
    adminActive: "管理员模式",
    reportsHeading: "被举报地图",
    refreshBtn: "刷新",
    logoutBtn: "退出登录",
    noReports: "暂无待处理举报。",
    dismissBtn: "忽略",
    deleteMaze: "删除地图",
    submitTitle: "发布自定义地图",
    dropTitle: "拖拽 .JSON / .TXT 文件到这里",
    dropSub: "支持单张地图、多文件、地图库备份包或多行 TTMAZE1 分享码",
    chooseFiles: "选择文件",
    pasteLabel: "粘贴单个或多个 TTMAZE1 分享码 / JSON",
    pastePlaceholder: "粘贴 1 个代码、多行 TTMAZE1:... 代码或 JSON 备份包...",
    clearAll: "清空",
    previewHintBad: "未找到有效的 TankTrouble 地图数据",
    validMaze: (info) => `地图有效 • ${info}`,
    mapNameLabel: "地图名称",
    authorLabel: "你的游戏名 (IGN)",
    categoryLabel: "分类",
    bulkAuthorLabel: "你的游戏名（应用于本批全部地图）",
    publishOne: "发布地图",
    publishMany: (n) => `全部发布（${n} 张）`,
    publishing: "发布中...",
    publishingMany: (n) => `正在发布 ${n} 张地图...`,
    detectedReady: (n, dup, sk) => {
      const parts = [`${n} 张就绪`];
      if (dup) parts.push(`跳过 ${dup} 张重复`);
      if (sk) parts.push(`${sk} 个无效`);
      return parts.join(" • ");
    },
    dupFoundSingle: (name, author) => `检测到重复地图！已存在：「${name}」（作者：${author}）。`,
    dupAllSkipped: (n) => `这 ${n} 张地图都已存在于广场中。`,
    viewExisting: "查看已有地图",
    sharePackTitle: (n) => `地图合集（${n} 张）`,
    reportTitle: "举报地图",
    reportingPrefix: "正在举报：",
    reasonLabel: "原因",
    reportNoteLabel: "补充说明（可选）",
    reportSubmit: "提交举报",
    adminTitle: "管理员登录",
    adminEmailLbl: "管理员邮箱",
    adminPassLbl: "密码",
    signInBtn: "登录",
    toastCopiedCode: (n) => `已复制「${n}」分享码！`,
    toastCopiedAdminLine: "已复制名称、作者和短链接！",
    toastCopiedLink: "短链接已复制！",
    toastCopiedPack: "合集短链接已复制！",
    toastPngDone: (n) => `已下载 ${n}.png`,
    toastJsonDone: (n) => `已下载 ${n}.json`,
    toastAlreadyLiked: "你已经点过赞了！",
    toastAlreadyReported: "你已经举报过这张地图了",
    toastReportSent: "举报已提交，谢谢！",
    toastPublishedOne: "地图发布成功！",
    toastPublishedMany: (n) => `已发布 ${n} 张地图！`,
    toastDupDb: "这张地图已经存在于广场中！",
    errNoInput: "请先粘贴 TTMAZE1 分享码或拖入 .JSON / .TXT 文件。",
    errNoValid: "未检测到有效的 TankTrouble 地图。",
    errNeedIgn: "请输入你的游戏名 (IGN)。",
    errNeedName: "请输入地图名称。",
    errMaxBatch: (n) => `单次最多上传 ${n} 张地图。`,
    justNow: "刚刚",
    footerBrand: "TankTrouble 社区地图",
    footerExt: "Maze Import/Export 插件（Invincible 制作）",
  },
  vi: {
    siteTitle: "TankTrouble Community Mazes",
    statMazes: (n) => `${n} Map`,
    statLikes: (n) => `${n} Thích`,
    statCopies: (n) => `${n} Lượt chép`,
    themeLight: "☀ Sáng",
    themeDark: "☾ Tối",
    forumNav: "Topic Diễn Đàn ↗",
    goToThread: "Mở Topic ↗",
    getExtension: "Tải Tiện Ích",
    submitMazeBtn: "+ Đăng Map",
    backToGallery: "← Quay lại Thư viện",
    copyLinkBtn: "🔗 Chép Link",
    copyPackLinkBtn: "🔗 Chép Link Bộ Map",
    latestHeading: "Map Mới Nhất",
    viewAllBtn: "Xem tất cả ↓",
    galleryHeading: "Map Cộng Đồng",
    sortTrending: "Xu hướng",
    sortLikes: "Nhiều thích",
    sortNewest: "Mới nhất",
    searchPlaceholder: "Tìm tên map hoặc người tạo...",
    catAll: "Tất cả",
    catArt: "Nghệ thuật / Vui",
    authorFilter: (name, n) => `Tác giả: ${name} (${n} map)`,
    clearBtn: "✕ Xóa lọc",
    emptyFirst: "Chưa có map nào. Bấm '+ Đăng Map' để thêm map đầu tiên!",
    emptyFilter: "Không tìm thấy map phù hợp.",
    loadFail: "Không tải được map. Kiểm tra cấu hình Supabase.",
    copyCode: "Chép Mã",
    copyFullCode: "Chép Mã TTMAZE1",
    shareBtn: "Link",
    pngBtn: "PNG",
    jsonBtn: ".JSON",
    byAuthor: (a) => `bởi ${a}`,
    deleteAdmin: "Xóa Map (Admin)",
    editAdminBtn: "Sửa Tác Giả",
    copyAdminLineBtn: "Chép Dòng",
    statSizeLbl: "Kích thước",
    statTanksLbl: "Xe tăng",
    statCratesLbl: "Hộp",
    statLikesLbl: "Thích",
    statCopiesLbl: "Lượt chép",
    statCatLbl: "Loại",
    prevPage: "← Trước",
    nextPage: "Sau →",
    pageOf: (p, total) => `Trang ${p} / ${total}`,
    adminLogin: "Đăng nhập Admin",
    adminActive: "Admin đang bật",
    reportsHeading: "Map Bị Báo Cáo",
    refreshBtn: "Làm mới",
    logoutBtn: "Đăng xuất",
    noReports: "Không có báo cáo nào đang chờ.",
    dismissBtn: "Bỏ qua",
    deleteMaze: "Xóa Map",
    submitTitle: "Đăng Map Tùy Chỉnh",
    dropTitle: "Kéo thả file .JSON / .TXT vào đây",
    dropSub: "Hỗ trợ 1 map, nhiều file, gói thư viện hoặc nhiều dòng mã TTMAZE1",
    chooseFiles: "Chọn File",
    pasteLabel: "Dán 1 hoặc nhiều mã TTMAZE1 / JSON",
    pastePlaceholder: "Dán 1 mã, nhiều mã TTMAZE1:... (mỗi dòng 1 mã) hoặc file JSON...",
    clearAll: "Xóa hết",
    previewHintBad: "Không tìm thấy dữ liệu map TankTrouble hợp lệ",
    validMaze: (info) => `Map hợp lệ • ${info}`,
    mapNameLabel: "Tên Map",
    authorLabel: "Tên của bạn (IGN)",
    categoryLabel: "Danh mục",
    bulkAuthorLabel: "Tên của bạn (áp dụng cho cả gói)",
    publishOne: "Đăng Map",
    publishMany: (n) => `Đăng tất cả (${n} Map)`,
    publishing: "Đang đăng...",
    publishingMany: (n) => `Đang đăng ${n} map...`,
    detectedReady: (n, dup, sk) => {
      const parts = [`${n} sẵn sàng`];
      if (dup) parts.push(`bỏ qua ${dup} trùng`);
      if (sk) parts.push(`${sk} lỗi`);
      return parts.join(" • ");
    },
    dupFoundSingle: (name, author) => `Map trùng lặp! Đã tồn tại với tên "${name}" của ${author}.`,
    dupAllSkipped: (n) => `Tất cả ${n} map này đã có trong thư viện.`,
    viewExisting: "Xem Map Cũ",
    sharePackTitle: (n) => `Bộ Map (${n})`,
    reportTitle: "Báo Cáo Map",
    reportingPrefix: "Báo cáo:",
    reasonLabel: "Lý do",
    reportNoteLabel: "Ghi chú thêm (tùy chọn)",
    reportSubmit: "Gửi Báo Cáo",
    adminTitle: "Đăng Nhập Admin",
    adminEmailLbl: "Email Admin",
    adminPassLbl: "Mật khẩu",
    signInBtn: "Đăng nhập",
    toastCopiedCode: (n) => `Đã chép mã "${n}"!`,
    toastCopiedAdminLine: "Đã chép Tên | Tác giả | Link!",
    toastCopiedLink: "Đã chép link rút gọn!",
    toastCopiedPack: "Đã chép link bộ map!",
    toastPngDone: (n) => `Đã tải ${n}.png`,
    toastJsonDone: (n) => `Đã tải ${n}.json`,
    toastAlreadyLiked: "Bạn đã thích map này rồi!",
    toastAlreadyReported: "Bạn đã báo cáo map này rồi",
    toastReportSent: "Đã gửi báo cáo cho admin!",
    toastPublishedOne: "Đăng map thành công!",
    toastPublishedMany: (n) => `Đã đăng ${n} map!`,
    toastDupDb: "Map này đã có sẵn trong thư viện!",
    errNoInput: "Hãy dán mã TTMAZE1 hoặc chọn file .JSON / .TXT trước.",
    errNoValid: "Không tìm thấy map TankTrouble hợp lệ.",
    errNeedIgn: "Vui lòng nhập tên người chơi (IGN).",
    errNeedName: "Vui lòng nhập tên Map.",
    errMaxBatch: (n) => `Tối đa ${n} map mỗi lần đăng.`,
    justNow: "Vừa xong",
    footerBrand: "TankTrouble Community Mazes",
    footerExt: "Maze Import/Export bởi Invincible",
  },
  ru: {
    siteTitle: "TankTrouble Community Mazes",
    statMazes: (n) => `Карт: ${n}`,
    statLikes: (n) => `Лайков: ${n}`,
    statCopies: (n) => `Копий: ${n}`,
    themeLight: "☀ Светлая",
    themeDark: "☾ Тёмная",
    forumNav: "Тема форума ↗",
    goToThread: "На форум ↗",
    getExtension: "Расширение",
    submitMazeBtn: "+ Добавить",
    backToGallery: "← Назад в галерею",
    copyLinkBtn: "🔗 Ссылка",
    copyPackLinkBtn: "🔗 Ссылка на набор",
    latestHeading: "Новые карты",
    viewAllBtn: "Смотреть все ↓",
    galleryHeading: "Карты сообщества",
    sortTrending: "В тренде",
    sortLikes: "По лайкам",
    sortNewest: "Сначала новые",
    searchPlaceholder: "Поиск по названию или автору...",
    catAll: "Все",
    catArt: "Арт / Фан",
    authorFilter: (name, n) => `Автор: ${name} (карт: ${n})`,
    clearBtn: "✕ Сброс",
    emptyFirst: "Карт пока нет. Нажмите «+ Добавить», чтобы загрузить первую!",
    emptyFilter: "Нет карт, подходящих под фильтр.",
    loadFail: "Не удалось загрузить карты. Проверьте Supabase.",
    copyCode: "Копировать",
    copyFullCode: "Копировать код TTMAZE1",
    shareBtn: "Ссылка",
    pngBtn: "PNG",
    jsonBtn: ".JSON",
    byAuthor: (a) => `от ${a}`,
    deleteAdmin: "Удалить карту (Админ)",
    editAdminBtn: "Изм. автора",
    copyAdminLineBtn: "Копир. строку",
    statSizeLbl: "Размер",
    statTanksLbl: "Танки",
    statCratesLbl: "Ящики",
    statLikesLbl: "Лайки",
    statCopiesLbl: "Копии",
    statCatLbl: "Тип",
    prevPage: "← Назад",
    nextPage: "Далее →",
    pageOf: (p, total) => `Стр. ${p} из ${total}`,
    adminLogin: "Вход для админа",
    adminActive: "Админ активен",
    reportsHeading: "Жалобы на карты",
    refreshBtn: "Обновить",
    logoutBtn: "Выйти",
    noReports: "Активных жалоб нет.",
    dismissBtn: "Скрыть",
    deleteMaze: "Удалить карту",
    submitTitle: "Добавить карту(ы)",
    dropTitle: "Перетащите файлы .JSON / .TXT сюда",
    dropSub: "Поддержка 1 карты, нескольких файлов, бэкапов или строк TTMAZE1",
    chooseFiles: "Выбрать файлы",
    pasteLabel: "Вставьте один или несколько кодов TTMAZE1 / JSON",
    pastePlaceholder: "Вставьте 1 код, несколько кодов TTMAZE1:... построчно или JSON...",
    clearAll: "Очистить",
    previewHintBad: "Корректные данные карты TankTrouble не найдены",
    validMaze: (info) => `Карта готова • ${info}`,
    mapNameLabel: "Название карты",
    authorLabel: "Ваш ник (IGN)",
    categoryLabel: "Категория",
    bulkAuthorLabel: "Ваш ник (для всех карт в пакете)",
    publishOne: "Опубликовать",
    publishMany: (n) => `Опубликовать все (${n})`,
    publishing: "Публикация...",
    publishingMany: (n) => `Публикация (${n})...`,
    detectedReady: (n, dup, sk) => {
      const parts = [`готово: ${n}`];
      if (dup) parts.push(`дубликатов: ${dup}`);
      if (sk) parts.push(`ошибок: ${sk}`);
      return parts.join(" • ");
    },
    dupFoundSingle: (name, author) => `Дубликат! Карта уже загружена как «${name}» (${author}).`,
    dupAllSkipped: (n) => `Все ${n} карт(ы) уже есть в галерее.`,
    viewExisting: "Открыть карту",
    sharePackTitle: (n) => `Набор карт (${n})`,
    reportTitle: "Пожаловаться на карту",
    reportingPrefix: "Карта:",
    reasonLabel: "Причина",
    reportNoteLabel: "Подробности (необязательно)",
    reportSubmit: "Отправить жалобу",
    adminTitle: "Вход для админа",
    adminEmailLbl: "Email админа",
    adminPassLbl: "Пароль",
    signInBtn: "Войти",
    toastCopiedCode: (n) => `Код «${n}» скопирован!`,
    toastCopiedAdminLine: "Скопирована строка с ссылкой!",
    toastCopiedLink: "Короткая ссылка скопирована!",
    toastCopiedPack: "Ссылка на набор скопирована!",
    toastPngDone: (n) => `Скачан ${n}.png`,
    toastJsonDone: (n) => `Скачан ${n}.json`,
    toastAlreadyLiked: "Вы уже лайкнули эту карту!",
    toastAlreadyReported: "Вы уже пожаловались на эту карту",
    toastReportSent: "Жалоба отправлена админу!",
    toastPublishedOne: "Карта опубликована!",
    toastPublishedMany: (n) => `Опубликовано карт: ${n}!`,
    toastDupDb: "Точно такая же карта уже есть в галерее!",
    errNoInput: "Сначала вставьте код TTMAZE1 или выберите файл .JSON / .TXT.",
    errNoValid: "Корректные карты TankTrouble не найдены.",
    errNeedIgn: "Введите ваш игровой ник (IGN).",
    errNeedName: "Введите название карты.",
    errMaxBatch: (n) => `Максимум ${n} карт за одну загрузку.`,
    justNow: "Только что",
    footerBrand: "TankTrouble Community Mazes",
    footerExt: "Maze Import/Export от Invincible",
  },
};

let currentLang = (() => {
  try {
    const saved = localStorage.getItem(LANG_KEY);
    return I18N[saved] ? saved : "en";
  } catch {
    return "en";
  }
})();

function t(key, ...args) {
  const dict = I18N[currentLang] || I18N.en;
  const val = dict[key] !== undefined ? dict[key] : I18N.en[key];
  return typeof val === "function" ? val(...args) : val;
}

function setElText(id, text) {
  const el = document.getElementById(id);
  if (el) el.textContent = text;
}

let allMazes = [];
let allReports = [];
let existingHashMap = new Map();
let activeCategory = "ALL";
let activeAuthor = "";
let activeSort = "trending";
let currentPage = 1;
let adminSession = null;
let reportsVisible = false;
let pendingReportMaze = null;
let pendingEntries = [];
let duplicatePreviewMaze = null;
let detailState = null;
let isPublishing = false;
let statValues = { mazes: 0, likes: 0, copies: 0 };

// === STYLED CONFIRM & ADMIN EDIT DIALOGS ===
function ensureConfirmDialogStyles() {
  if (document.getElementById("cm-confirm-styles")) return;
  const st = document.createElement("style");
  st.id = "cm-confirm-styles";
  st.textContent = `
    .cm-confirm-backdrop {
      position: fixed; inset: 0; z-index: 10050;
      background: rgba(8, 12, 20, 0.72);
      backdrop-filter: blur(5px);
      display: flex; align-items: center; justify-content: center;
      padding: 16px;
      animation: cmFadeIn 0.14s ease;
    }
    .cm-confirm-box {
      width: min(420px, 100%);
      background: var(--surface, #1b2230);
      border: 2px solid var(--surface-border, #354158);
      border-radius: 14px;
      overflow: hidden;
      box-shadow: 0 22px 54px rgba(0, 0, 0, 0.56);
      color: var(--text, #edf1f7);
      font-family: inherit;
    }
    .cm-confirm-head {
      display: flex; align-items: center; justify-content: space-between;
      padding: 12px 16px;
      background: var(--header-bg, #232c3d);
      border-bottom: 1.5px solid var(--surface-border, #354158);
      font-weight: 800; font-size: 15px;
    }
    .cm-confirm-close {
      background: transparent; border: none; color: inherit;
      font-size: 18px; line-height: 1; cursor: pointer; opacity: 0.75;
      padding: 2px 7px; border-radius: 6px;
    }
    .cm-confirm-close:hover { opacity: 1; background: rgba(128,128,128,0.18); }
    .cm-confirm-body {
      padding: 16px; font-size: 13.5px; line-height: 1.55;
      color: var(--muted, #c7d0df);
      display: flex; flex-direction: column; gap: 11px;
    }
    .cm-confirm-field {
      display: flex; flex-direction: column; gap: 5px;
      font-size: 12.5px; font-weight: 700; color: var(--muted, #9aa7ba);
    }
    .cm-confirm-input {
      width: 100%;
      background: var(--input-bg, #141821);
      color: var(--text, #eef2f7);
      border: 2px solid var(--input-border, #394356);
      border-radius: 8px;
      padding: 8px 11px;
      font-size: 14px;
      font-weight: 600;
      font-family: inherit;
    }
    .cm-confirm-input:focus {
      outline: none;
      border-color: #3a96ec;
      box-shadow: 0 0 0 3px rgba(58, 150, 236, 0.22);
    }
    .cm-confirm-actions {
      display: flex; justify-content: flex-end; gap: 8px;
      padding: 0 16px 16px;
    }
    .cm-confirm-btn {
      border-radius: 8px; padding: 8px 15px;
      font-weight: 800; font-size: 13px; cursor: pointer;
      border: 2px solid transparent; transition: filter 0.12s ease, transform 0.08s ease;
    }
    .cm-confirm-btn:hover { filter: brightness(1.08); }
    .cm-confirm-btn:active { transform: translateY(1px); }
    .cm-confirm-cancel {
      background: var(--btn-grey-bg, #2c3547);
      border-color: var(--btn-grey-border, #424f68);
      color: var(--btn-grey-text, #e5ebf5);
    }
    .cm-confirm-danger {
      background: linear-gradient(180deg, #f45151 0%, #d32f2f 100%);
      border-color: #a81d1d; color: #ffffff;
      box-shadow: 0 2px 0 #8a1616;
    }
    .cm-confirm-primary {
      background: linear-gradient(180deg, #3a96ec 0%, #1c72c9 100%);
      border-color: #155aa1; color: #ffffff;
      box-shadow: 0 2px 0 #11477f;
    }
    .cm-admin-row {
      display: flex; gap: 6px; margin-bottom: 6px;
    }
    .cm-admin-row .tt-btn { flex: 1; }
    @keyframes cmFadeIn { from { opacity: 0; } to { opacity: 1; } }
  `;
  document.head.appendChild(st);
}

function showConfirmDialog({ title, message, confirmText = "Confirm", cancelText = "Cancel", danger = false }) {
  ensureConfirmDialogStyles();
  return new Promise((resolve) => {
    const backdrop = document.createElement("div");
    backdrop.className = "cm-confirm-backdrop";

    const box = document.createElement("div");
    box.className = "cm-confirm-box";
    box.setAttribute("role", "dialog");
    box.setAttribute("aria-modal", "true");

    const head = document.createElement("div");
    head.className = "cm-confirm-head";
    const titleSpan = document.createElement("span");
    titleSpan.textContent = title;
    const closeX = document.createElement("button");
    closeX.type = "button";
    closeX.className = "cm-confirm-close";
    closeX.textContent = "×";
    head.append(titleSpan, closeX);

    const body = document.createElement("div");
    body.className = "cm-confirm-body";
    body.textContent = message;

    const actions = document.createElement("div");
    actions.className = "cm-confirm-actions";

    const cancelBtn = document.createElement("button");
    cancelBtn.type = "button";
    cancelBtn.className = "cm-confirm-btn cm-confirm-cancel";
    cancelBtn.textContent = cancelText;

    const okBtn = document.createElement("button");
    okBtn.type = "button";
    okBtn.className = `cm-confirm-btn ${danger ? "cm-confirm-danger" : "cm-confirm-primary"}`;
    okBtn.textContent = confirmText;

    actions.append(cancelBtn, okBtn);
    box.append(head, body, actions);
    backdrop.appendChild(box);

    let settled = false;
    const done = (val) => {
      if (settled) return;
      settled = true;
      document.removeEventListener("keydown", onKey, true);
      backdrop.remove();
      resolve(val);
    };
    const onKey = (e) => {
      if (e.key === "Escape") {
        e.preventDefault();
        e.stopImmediatePropagation();
        done(false);
      }
    };

    closeX.addEventListener("click", () => done(false));
    cancelBtn.addEventListener("click", () => done(false));
    okBtn.addEventListener("click", () => done(true));
    backdrop.addEventListener("click", (e) => { if (e.target === backdrop) done(false); });

    document.addEventListener("keydown", onKey, true);
    document.body.appendChild(backdrop);
    okBtn.focus();
  });
}

function showAdminEditDialog(maze) {
  ensureConfirmDialogStyles();
  return new Promise((resolve) => {
    const backdrop = document.createElement("div");
    backdrop.className = "cm-confirm-backdrop";

    const box = document.createElement("form");
    box.className = "cm-confirm-box";
    box.setAttribute("role", "dialog");
    box.setAttribute("aria-modal", "true");

    const head = document.createElement("div");
    head.className = "cm-confirm-head";
    const titleSpan = document.createElement("span");
    titleSpan.textContent = "Edit Maze Info (Admin)";
    const closeX = document.createElement("button");
    closeX.type = "button";
    closeX.className = "cm-confirm-close";
    closeX.textContent = "×";
    head.append(titleSpan, closeX);

    const body = document.createElement("div");
    body.className = "cm-confirm-body";

    const authorField = document.createElement("label");
    authorField.className = "cm-confirm-field";
    authorField.textContent = "Author Username (IGN)";
    const authorInp = document.createElement("input");
    authorInp.type = "text";
    authorInp.className = "cm-confirm-input";
    authorInp.maxLength = 25;
    authorInp.required = true;
    authorInp.value = maze.author_name || "";
    authorField.appendChild(authorInp);

    const nameField = document.createElement("label");
    nameField.className = "cm-confirm-field";
    nameField.textContent = "Map Name";
    const nameInp = document.createElement("input");
    nameInp.type = "text";
    nameInp.className = "cm-confirm-input";
    nameInp.maxLength = 40;
    nameInp.required = true;
    nameInp.value = maze.map_name || "";
    nameField.appendChild(nameInp);

    body.append(authorField, nameField);

    const actions = document.createElement("div");
    actions.className = "cm-confirm-actions";

    const cancelBtn = document.createElement("button");
    cancelBtn.type = "button";
    cancelBtn.className = "cm-confirm-btn cm-confirm-cancel";
    cancelBtn.textContent = "Cancel";

    const saveBtn = document.createElement("button");
    saveBtn.type = "submit";
    saveBtn.className = "cm-confirm-btn cm-confirm-primary";
    saveBtn.textContent = "Save Changes";

    actions.append(cancelBtn, saveBtn);
    box.append(head, body, actions);
    backdrop.appendChild(box);

    let settled = false;
    const done = (val) => {
      if (settled) return;
      settled = true;
      document.removeEventListener("keydown", onKey, true);
      backdrop.remove();
      resolve(val);
    };
    const onKey = (e) => {
      if (e.key === "Escape") {
        e.preventDefault();
        e.stopImmediatePropagation();
        done(null);
      }
    };

    closeX.addEventListener("click", () => done(null));
    cancelBtn.addEventListener("click", () => done(null));
    backdrop.addEventListener("click", (e) => { if (e.target === backdrop) done(null); });
    box.addEventListener("submit", (e) => {
      e.preventDefault();
      const author_name = authorInp.value.trim().slice(0, 25);
      const map_name = nameInp.value.trim().slice(0, 40);
      if (!author_name || !map_name) return;
      done({ author_name, map_name });
    });

    document.addEventListener("keydown", onKey, true);
    document.body.appendChild(backdrop);
    authorInp.focus();
    authorInp.select();
  });
}

// === THEME & LANGUAGE CONTROLS ===
const themeToggleBtn = document.getElementById("themeToggleBtn");
const langBtn = document.getElementById("langBtn");
const langMenu = document.getElementById("langMenu");

function applyHeaderStatsVisibility() {
  const likesEl = document.getElementById("statLikes");
  const copiesEl = document.getElementById("statCopies");
  if (likesEl) likesEl.classList.toggle("hidden", !SHOW_HEADER_ENGAGEMENT);
  if (copiesEl) copiesEl.classList.toggle("hidden", !SHOW_HEADER_ENGAGEMENT);
  document.querySelectorAll(".brand-sub .dot").forEach((dot) => {
    dot.classList.toggle("hidden", !SHOW_HEADER_ENGAGEMENT);
  });
}

function applyTheme(theme) {
  const mode = theme === "light" ? "light" : "dark";
  document.documentElement.dataset.theme = mode;
  themeToggleBtn.textContent = mode === "dark" ? t("themeLight") : t("themeDark");
  try { localStorage.setItem(THEME_KEY, mode); } catch {}
}

themeToggleBtn.addEventListener("click", () => {
  const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  applyTheme(next);
});

function renderLangMenu() {
  const optCur = LANG_OPTIONS.find((o) => o.code === currentLang) || LANG_OPTIONS[0];
  langBtn.textContent = `${optCur.short} ▾`;
  langMenu.replaceChildren();
  for (const opt of LANG_OPTIONS) {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "lang-opt" + (opt.code === currentLang ? " active" : "");
    b.setAttribute("role", "menuitemradio");
    b.setAttribute("aria-checked", String(opt.code === currentLang));
    const left = document.createElement("span");
    left.textContent = opt.label;
    const right = document.createElement("span");
    right.textContent = opt.code === currentLang ? "✓" : opt.short;
    b.append(left, right);
    b.addEventListener("click", () => {
      langMenu.classList.add("hidden");
      langBtn.setAttribute("aria-expanded", "false");
      if (opt.code === currentLang) return;
      currentLang = opt.code;
      try { localStorage.setItem(LANG_KEY, currentLang); } catch {}
      applyI18n();
      if (detailState) renderDetailPage();
      else {
        renderLatestSection();
        renderGallery();
      }
      renderReportsSection();
    });
    langMenu.appendChild(b);
  }
}

langBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  const willOpen = langMenu.classList.contains("hidden");
  if (willOpen) renderLangMenu();
  langMenu.classList.toggle("hidden", !willOpen);
  langBtn.setAttribute("aria-expanded", String(willOpen));
});

document.addEventListener("click", () => {
  if (!langMenu.classList.contains("hidden")) {
    langMenu.classList.add("hidden");
    langBtn.setAttribute("aria-expanded", "false");
  }
});

function applyI18n() {
  document.documentElement.lang = currentLang;
  setElText("navTitle", t("siteTitle"));
  setElText("forumNavBtn", t("forumNav"));
  setElText("getExtBtn", t("getExtension"));
  setElText("openSubmitBtn", t("submitMazeBtn"));
  setElText("backToGalleryBtn", t("backToGallery"));
  setElText("detailThreadLink", t("goToThread"));
  setElText("detailCopyCodeBtn", t("copyFullCode"));
  setElText("detailPngBtn", t("pngBtn"));
  setElText("detailJsonBtn", t("jsonBtn"));
  setElText("detailAdminDelBtn", t("deleteAdmin"));
  setElText("latestHeading", t("latestHeading"));
  setElText("viewAllLatestBtn", t("viewAllBtn"));
  setElText("galleryHeading", t("galleryHeading"));
  setElText("clearAuthorFilterBtn", t("clearBtn"));
  setElText("reportsHeading", t("reportsHeading"));
  setElText("refreshReportsBtn", t("refreshBtn"));
  setElText("adminLogoutBtn", t("logoutBtn"));
  setElText("footerBrand", t("footerBrand"));
  setElText("footerThreadLink", t("forumNav"));
  setElText("footerExtLink", t("footerExt"));
  setElText("adminEntryBtn", adminSession ? t("adminActive") : t("adminLogin"));

  const searchInp = document.getElementById("searchInput");
  if (searchInp) searchInp.placeholder = t("searchPlaceholder");

  const sortLabels = { trending: t("sortTrending"), likes: t("sortLikes"), newest: t("sortNewest") };
  document.querySelectorAll("#sortToggle .sort-btn").forEach((b) => {
    if (sortLabels[b.dataset.sort]) b.textContent = sortLabels[b.dataset.sort];
  });

  document.querySelectorAll("#categoryPills .tt-pill").forEach((b) => {
    if (b.dataset.cat === "ALL") b.textContent = t("catAll");
    else if (b.dataset.cat === "Art / Fun") b.textContent = t("catArt");
  });

  setElText("modalTitle", t("submitTitle"));
  setElText("dropzoneTitle", t("dropTitle"));
  setElText("dropzoneSub", t("dropSub"));
  setElText("chooseFilesBtn", t("chooseFiles"));
  setElText("codeLabelText", t("pasteLabel"));
  const codeInp = document.getElementById("codeInput");
  if (codeInp) codeInp.placeholder = t("pastePlaceholder");
  setElText("clearBatchBtn", t("clearAll"));
  setElText("viewDupBtn", t("viewExisting"));
  setElText("mapNameLabel", t("mapNameLabel"));
  setElText("authorLabel", t("authorLabel"));
  setElText("categoryLabel", t("categoryLabel"));
  setElText("bulkAuthorLabel", t("bulkAuthorLabel"));
  setElText("reportTitle", t("reportTitle"));
  setElText("reportingPrefix", t("reportingPrefix"));
  setElText("reasonLabel", t("reasonLabel"));
  setElText("reportNoteLabel", t("reportNoteLabel"));
  setElText("reportSubmitBtn", t("reportSubmit"));
  setElText("adminTitle", t("adminTitle"));
  setElText("adminEmailLbl", t("adminEmailLbl"));
  setElText("adminPassLbl", t("adminPassLbl"));
  setElText("adminSubmitBtn", t("signInBtn"));

  applyTheme(document.documentElement.dataset.theme || "dark");
  applyHeaderStatsVisibility();
  renderLangMenu();
  updateHeaderStats(true);
  if (!isPublishing && submitBtn) {
    submitBtn.textContent = pendingEntries.length > 1 ? t("publishMany", pendingEntries.length) : t("publishOne");
  }
}

// === BASE64, DUPLICATE FINGERPRINT & PARSER ===
function toBase64(str) {
  const bytes = new TextEncoder().encode(str);
  let bin = "";
  for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
  return btoa(bin);
}

function fromBase64(b64) {
  const clean = b64.replace(/-/g, "+").replace(/_/g, "/");
  const padded = clean + "=".repeat((4 - (clean.length % 4)) % 4);
  const bin = atob(padded);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return new TextDecoder().decode(bytes);
}

function encodeShareCode(name, data) {
  return CODE_PREFIX + toBase64(JSON.stringify({ v: 1, name: name || "Untitled", data }));
}

function computeMazeHash(data) {
  const sortSpawns = (arr) =>
    (Array.isArray(arr) ? arr : [])
      .filter((s) => typeof s?.x === "number" && typeof s?.y === "number")
      .map((s) => `${s.x},${s.y}`)
      .sort();

  const canonical = JSON.stringify({
    t: data.tiles || [],
    c: data.colours || [],
    f: data.floorImages || [],
    ts: sortSpawns(data.tankSpawns),
    cs: sortSpawns(data.crateSpawns),
  });

  let h1 = 0x811c9dc5;
  let h2 = 0x9e3779b9;
  let h3 = 0x85ebca6b;
  let h4 = 0xc2b2ae35;
  for (let i = 0; i < canonical.length; i++) {
    const ch = canonical.charCodeAt(i);
    h1 = Math.imul(h1 ^ ch, 0x01000193);
    h2 = Math.imul(h2 ^ (ch + i), 0x27d4eb2d);
    h3 = Math.imul(h3 ^ (ch * 31), 0x165667b1);
    h4 = Math.imul(h4 ^ (ch + (i << 3)), 0x85ebca77);
  }
  const hex = (n) => (n >>> 0).toString(16).padStart(8, "0");
  return `m1_${canonical.length}_${hex(h1)}${hex(h2)}${hex(h3)}${hex(h4)}`;
}

function rebuildExistingHashMap() {
  existingHashMap = new Map();
  for (const m of allMazes) {
    let h = m.maze_hash;
    if (!h) {
      try { h = computeMazeHash(parseMazeCode(m.code).parsed.data); } catch { continue; }
    }
    if (h && !existingHashMap.has(h)) existingHashMap.set(h, m);
  }
}

function detectCategory(data) {
  const n = Array.isArray(data?.tankSpawns) ? data.tankSpawns.length : 0;
  if (n <= 0 || n > 8) return "Art / Fun";
  if (n <= 2) return "2P";
  if (n <= 4) return "4P";
  if (n <= 6) return "6P";
  return "8P";
}

function sanitizeMazeEntry(obj, fallbackName = "Untitled", originalCode = null) {
  if (!obj || typeof obj !== "object") return null;
  let name = fallbackName;
  let data = null;

  if (obj.data && Array.isArray(obj.data.tiles)) {
    name = typeof obj.name === "string" && obj.name.trim() ? obj.name.trim() : fallbackName;
    data = obj.data;
  } else if (Array.isArray(obj.tiles)) {
    name = typeof obj.name === "string" && obj.name.trim() ? obj.name.trim() : fallbackName;
    data = obj;
  } else {
    return null;
  }

  if (!data.tiles.length || !Array.isArray(data.tiles[0]) || !data.tiles[0].length) return null;

  const normalizedData = {
    tiles: data.tiles,
    tankSpawns: Array.isArray(data.tankSpawns) ? data.tankSpawns : [],
    crateSpawns: Array.isArray(data.crateSpawns) ? data.crateSpawns : [],
    colours: Array.isArray(data.colours) ? data.colours : [],
    floorImages: Array.isArray(data.floorImages) ? data.floorImages : [],
  };

  const cleanName = name.slice(0, 40) || "Untitled";
  const code = originalCode || encodeShareCode(cleanName, normalizedData);
  const hash = computeMazeHash(normalizedData);

  return { name: cleanName, category: detectCategory(normalizedData), data: normalizedData, code, hash };
}

function parseMazeCode(raw) {
  const trimmed = (raw || "").trim();
  if (!trimmed.startsWith(CODE_PREFIX)) throw new Error("Code must start with TTMAZE1:");
  const jsonStr = fromBase64(trimmed.slice(CODE_PREFIX.length).trim());
  const parsed = JSON.parse(jsonStr);
  const tiles = parsed?.data?.tiles;
  if (!Array.isArray(tiles) || tiles.length === 0 || !Array.isArray(tiles[0])) {
    throw new Error("Invalid maze tile data");
  }
  return { raw: trimmed, parsed };
}

function parseBulkMazeInput(rawText, fallbackName = "Untitled") {
  const text = (rawText || "").trim();
  if (!text) return { items: [], skipped: 0 };

  if (text.startsWith("{") || text.startsWith("[")) {
    try {
      const parsed = JSON.parse(text);
      if (Array.isArray(parsed)) {
        const items = [];
        let skipped = 0;
        for (const el of parsed) {
          const entry = sanitizeMazeEntry(el, fallbackName);
          if (entry) items.push(entry);
          else skipped++;
        }
        return { items, skipped };
      }
      if (parsed && Array.isArray(parsed.mazes)) {
        const items = [];
        let skipped = 0;
        for (const el of parsed.mazes) {
          const entry = sanitizeMazeEntry(el, fallbackName);
          if (entry) items.push(entry);
          else skipped++;
        }
        return { items, skipped };
      }
      const single = sanitizeMazeEntry(parsed, fallbackName);
      return single ? { items: [single], skipped: 0 } : { items: [], skipped: 1 };
    } catch {}
  }

  const codeMatches = text.match(/TTMAZE1:[A-Za-z0-9+/=_-]+/g);
  if (codeMatches && codeMatches.length > 0) {
    const items = [];
    let skipped = 0;
    for (const code of codeMatches) {
      try {
        const decoded = JSON.parse(fromBase64(code.slice(CODE_PREFIX.length)));
        const entry = sanitizeMazeEntry(decoded, fallbackName, code);
        if (entry) items.push(entry);
        else skipped++;
      } catch {
        skipped++;
      }
    }
    return { items, skipped };
  }

  const lines = text.split(/\r?\n/).map((s) => s.trim()).filter(Boolean);
  const items = [];
  let skipped = 0;
  for (const ln of lines) {
    try {
      const entry = sanitizeMazeEntry(JSON.parse(ln), fallbackName);
      if (entry) items.push(entry);
      else skipped++;
    } catch {
      skipped++;
    }
  }
  return { items, skipped };
}

// === EXACT TANKTROUBLE CANVAS RENDERER (360° SPINNING TANKS & CRISP '?' CRATES) ===
function mapChannels(colourId, fn) {
  const base = TT_COLOURS[(colourId || 1) - 1] ?? TT_COLOURS[0];
  const r = Math.min(255, Math.max(0, Math.round(fn((base >> 16) & 255))));
  const g = Math.min(255, Math.max(0, Math.round(fn((base >> 8) & 255))));
  const b = Math.min(255, Math.max(0, Math.round(fn(base & 255))));
  return `#${((r << 16) | (g << 8) | b).toString(16).padStart(6, "0")}`;
}

function getFloorCss(colourId) {
  return mapChannels(colourId, (c) => c + (255 - c) * FLOOR_COLOUR_LIGHTNESS);
}

function getWallCss(colourId) {
  return mapChannels(colourId, (c) => c * WALL_COLOUR_BRIGHTNESS);
}

function isTilePresent(tiles, x, y) {
  return x >= 0 && x < tiles.length && y >= 0 && y < tiles[0].length && tiles[x]?.[y]?.[0] === 1;
}

function hasTopWall(tiles, x, y) {
  const cur = isTilePresent(tiles, x, y);
  const up = isTilePresent(tiles, x, y - 1);
  return cur !== up || (cur && tiles[x]?.[y]?.[1] === 1);
}

function hasLeftWall(tiles, x, y) {
  const cur = isTilePresent(tiles, x, y);
  const left = isTilePresent(tiles, x - 1, y);
  return cur !== left || (cur && tiles[x]?.[y]?.[2] === 1);
}

function drawSpawn(ctx, type, x, y, t = 0) {
  ctx.save();
  ctx.translate(x + 0.5, y + 0.5);

  const blueFill = "#3367d6";
  const blueInner = "#2855b8";

  if (type === "tank") {
    const startAngle = (x * 1.7 + y * 2.3) % (Math.PI * 2);
    const angle = t > 0 ? startAngle + t * 1.15 : startAngle;
    ctx.rotate(angle);

    ctx.fillStyle = blueFill;
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 0.035;
    ctx.lineJoin = "round";

    ctx.beginPath();
    ctx.roundRect(-0.19, -0.22, 0.38, 0.44, 0.04);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = blueFill;
    ctx.beginPath();
    ctx.roundRect(-0.045, -0.37, 0.09, 0.28, 0.02);
    ctx.fill();
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(0, 0.01, 0.115, 0, Math.PI * 2);
    ctx.fillStyle = blueInner;
    ctx.fill();
    ctx.stroke();
  } else {
    const tilt = Math.PI / 4 + (t > 0 ? Math.sin(t * 2.4 + x + y) * 0.12 : 0);
    ctx.rotate(tilt);

    ctx.fillStyle = blueFill;
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 0.035;
    ctx.lineJoin = "round";

    ctx.beginPath();
    ctx.roundRect(-0.18, -0.18, 0.36, 0.36, 0.03);
    ctx.fill();
    ctx.stroke();

    ctx.strokeStyle = "rgba(255, 255, 255, 0.5)";
    ctx.lineWidth = 0.02;
    ctx.strokeRect(-0.125, -0.125, 0.25, 0.25);

    ctx.fillStyle = "#ffffff";
    ctx.font = '800 0.24px "Arial Rounded MT Bold", Arial, sans-serif';
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("?", 0, 0.015);
  }

  ctx.restore();
}

function renderMaze(canvas, mazeObj, t = 0) {
  const data = mazeObj?.data || mazeObj;
  const tiles = data?.tiles;
  if (!Array.isArray(tiles) || !tiles.length || !Array.isArray(tiles[0])) return;

  const ctx = canvas.getContext("2d");
  const cols = tiles.length;
  const rows = tiles[0].length;
  const margin = 2 * THUMBNAIL_MARGIN;
  const scale = Math.min(canvas.width / (cols + margin), canvas.height / (rows + margin));

  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.setTransform(scale, 0, 0, scale, (canvas.width - cols * scale) / 2, (canvas.height - rows * scale) / 2);

  const colours = Array.isArray(data.colours) ? data.colours : [];
  const overlap = 1 / scale;

  for (let x = 0; x < cols; x++) {
    for (let y = 0; y < rows; y++) {
      if (!isTilePresent(tiles, x, y)) continue;
      const dx = isTilePresent(tiles, x + 1, y) ? overlap : 0;
      const dy = isTilePresent(tiles, x, y + 1) ? overlap : 0;
      const cid = colours[x]?.[y]?.[0] || 1;
      ctx.fillStyle = getFloorCss(cid);
      ctx.fillRect(x, y, 1 + dx, 1 + dy);
    }
  }

  if (Array.isArray(data.tankSpawns)) {
    for (const sp of data.tankSpawns) {
      if (typeof sp?.x === "number" && typeof sp?.y === "number") drawSpawn(ctx, "tank", sp.x, sp.y, t);
    }
  }
  if (Array.isArray(data.crateSpawns)) {
    for (const sp of data.crateSpawns) {
      if (typeof sp?.x === "number" && typeof sp?.y === "number") drawSpawn(ctx, "crate", sp.x, sp.y, t);
    }
  }

  const r = MAZE_WALL_WIDTH / MAZE_TILE_SIZE / 2;
  for (let x = 0; x <= cols; x++) {
    for (let y = 0; y <= rows; y++) {
      if (x < cols && hasTopWall(tiles, x, y)) {
        const cid = colours[x]?.[y]?.[1] || colours[x]?.[y]?.[0] || colours[x]?.[y - 1]?.[0] || 1;
        ctx.fillStyle = getWallCss(cid);
        ctx.fillRect(x - r, y - r, 1 + 2 * r, 2 * r);
      }
      if (y < rows && hasLeftWall(tiles, x, y)) {
        const cid = colours[x]?.[y]?.[2] || colours[x]?.[y]?.[0] || colours[x - 1]?.[y]?.[0] || 1;
        ctx.fillStyle = getWallCss(cid);
        ctx.fillRect(x - r, y - r, 2 * r, 1 + 2 * r);
      }
    }
  }

  ctx.setTransform(1, 0, 0, 1, 0, 0);
}

function stopMazeAnimation(canvas) {
  if (canvas && typeof canvas._ttAnimCleanup === "function") {
    canvas._ttAnimCleanup();
    canvas._ttAnimCleanup = null;
  }
}

function attachMazeAnimation(canvas, mazeObj, alwaysOn = false, hoverTarget = null) {
  stopMazeAnimation(canvas);
  if (!canvas || !mazeObj) return;

  let rafId = null;
  const start = () => {
    if (rafId) return;
    const loop = (now) => {
      if (!canvas.isConnected) {
        rafId = null;
        return;
      }
      renderMaze(canvas, mazeObj, now * 0.001);
      rafId = requestAnimationFrame(loop);
    };
    rafId = requestAnimationFrame(loop);
  };
  const stop = (resetFrame = true) => {
    if (rafId) cancelAnimationFrame(rafId);
    rafId = null;
    if (resetFrame && canvas.isConnected) renderMaze(canvas, mazeObj, 0);
  };

  if (alwaysOn) {
    start();
    canvas._ttAnimCleanup = () => stop(false);
  } else {
    const target = hoverTarget || canvas;
    const onEnter = () => start();
    const onLeave = () => stop(true);
    target.addEventListener("mouseenter", onEnter);
    target.addEventListener("mouseleave", onLeave);
    canvas._ttAnimCleanup = () => {
      target.removeEventListener("mouseenter", onEnter);
      target.removeEventListener("mouseleave", onLeave);
      stop(false);
    };
  }
}

// === BRANDED PNG CARD EXPORT ===
function roundRectPath(ctx, x, y, w, h, r) {
  const rad = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.arcTo(x + w, y, x + w, y + h, rad);
  ctx.arcTo(x + w, y + h, x, y + h, rad);
  ctx.arcTo(x, y + h, x, y, rad);
  ctx.arcTo(x, y, x + w, y, rad);
  ctx.closePath();
}

function downloadBrandedPng(maze, parsedObj) {
  const data = parsedObj?.data || parsedObj;
  const tiles = data?.tiles;
  if (!Array.isArray(tiles) || !tiles.length || !Array.isArray(tiles[0])) return;

  const isDark = document.documentElement.dataset.theme !== "light";
  const cols = tiles.length;
  const rows = tiles[0].length;

  const maxMazeW = 1040;
  const maxMazeH = 680;
  const tilePx = Math.max(16, Math.min(92, Math.floor(Math.min(maxMazeW / (cols + 0.5), maxMazeH / (rows + 0.5)))));
  const mazeW = Math.max(420, Math.round((cols + 0.5) * tilePx));
  const mazeH = Math.max(270, Math.round((rows + 0.5) * tilePx));

  const outerPad = 26;
  const innerPad = 22;
  const headerH = 54;
  const footerH = 68;
  const cardW = Math.max(580, mazeW + innerPad * 2);
  const cardH = headerH + mazeH + innerPad + footerH;
  const outW = cardW + outerPad * 2;
  const outH = cardH + outerPad * 2;

  const mazeCanvas = document.createElement("canvas");
  mazeCanvas.width = mazeW;
  mazeCanvas.height = mazeH;
  renderMaze(mazeCanvas, data, 0);

  const out = document.createElement("canvas");
  out.width = outW;
  out.height = outH;
  const ctx = out.getContext("2d");

  ctx.fillStyle = isDark ? "#11151d" : "#e4e8f0";
  ctx.fillRect(0, 0, outW, outH);

  roundRectPath(ctx, outerPad, outerPad, cardW, cardH, 18);
  ctx.fillStyle = isDark ? "#202633" : "#ffffff";
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = isDark ? "#384357" : "#c5cedb";
  ctx.stroke();

  ctx.save();
  roundRectPath(ctx, outerPad, outerPad, cardW, cardH, 18);
  ctx.clip();
  const grad = ctx.createLinearGradient(outerPad, 0, outerPad + cardW, 0);
  grad.addColorStop(0, "#3a96ec");
  grad.addColorStop(0.5, "#3ac45f");
  grad.addColorStop(1, "#f5a623");
  ctx.fillStyle = grad;
  ctx.fillRect(outerPad, outerPad, cardW, 6);
  ctx.restore();

  const headCenterY = outerPad + 32;
  ctx.fillStyle = isDark ? "#9aa7ba" : "#5a6575";
  ctx.font = '800 15px "Arial Rounded MT Bold", Arial, sans-serif';
  ctx.textBaseline = "middle";
  ctx.textAlign = "left";
  ctx.fillText("TANKTROUBLE COMMUNITY MAZES", outerPad + innerPad, headCenterY);

  const catText = maze.category || "Art / Fun";
  ctx.font = '800 14px "Arial Rounded MT Bold", Arial, sans-serif';
  const catW = Math.max(54, ctx.measureText(catText).width + 24);
  const catX = outerPad + cardW - innerPad - catW;
  const catY = headCenterY - 14;
  roundRectPath(ctx, catX, catY, catW, 28, 14);
  ctx.fillStyle = isDark ? "#20344f" : "#e1edfd";
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = isDark ? "#3b6294" : "#a8cbf7";
  ctx.stroke();
  ctx.fillStyle = isDark ? "#9ac4ff" : "#155aa1";
  ctx.textAlign = "center";
  ctx.fillText(catText, catX + catW / 2, headCenterY);

  const trayX = outerPad + innerPad;
  const trayY = outerPad + headerH;
  const trayW = cardW - innerPad * 2;
  const trayH = mazeH;
  roundRectPath(ctx, trayX, trayY, trayW, trayH, 12);
  ctx.fillStyle = isDark ? "#2c3342" : "#e7ecf3";
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = isDark ? "#414b60" : "#cdd6e3";
  ctx.stroke();

  const drawX = trayX + Math.round((trayW - mazeW) / 2);
  ctx.save();
  ctx.shadowColor = "rgba(0,0,0,0.28)";
  ctx.shadowBlur = 12;
  ctx.shadowOffsetY = 5;
  ctx.drawImage(mazeCanvas, drawX, trayY);
  ctx.restore();

  const footTop = trayY + trayH + 14;
  ctx.textAlign = "left";
  ctx.fillStyle = isDark ? "#eef2f7" : "#1d242e";
  ctx.font = '800 24px "Arial Rounded MT Bold", Arial, sans-serif';
  ctx.fillText(maze.map_name || "Untitled", trayX + 2, footTop + 14, trayW - 260);

  ctx.fillStyle = isDark ? "#6cb4ff" : "#1c72c9";
  ctx.font = '700 15px Arial, sans-serif';
  ctx.fillText(`by ${maze.author_name || "Unknown"}`, trayX + 2, footTop + 40, trayW - 260);

  const tanks = data.tankSpawns?.length || 0;
  const crates = data.crateSpawns?.length || 0;
  ctx.textAlign = "right";
  ctx.fillStyle = isDark ? "#eef2f7" : "#222830";
  ctx.font = '800 16px "Arial Rounded MT Bold", Arial, sans-serif';
  ctx.fillText(`${cols}×${rows}  •  ${tanks}T  •  ${crates}C`, trayX + trayW - 2, footTop + 15);

  ctx.fillStyle = isDark ? "#8e9bb0" : "#5a6575";
  ctx.font = '700 13px Arial, sans-serif';
  ctx.fillText("invincibletanktrouble.github.io/CommunityMazes", trayX + trayW - 2, footTop + 40);

  const safe = (maze.map_name || "maze").replace(/[^a-z0-9_-]+/gi, "_");
  const trigger = (url, revoke) => {
    const a = document.createElement("a");
    a.href = url;
    a.download = `tt-maze-${safe}.png`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    if (revoke) setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  if (typeof out.toBlob === "function") {
    out.toBlob((blob) => {
      if (blob) trigger(URL.createObjectURL(blob), true);
      else trigger(out.toDataURL("image/png"), false);
    }, "image/png");
  } else {
    trigger(out.toDataURL("image/png"), false);
  }

  showToast(t("toastPngDone", safe));
  recordMazeCopy(maze);
}

// === SPARKS, CONFETTI & COUNT-UP FX ===
const confettiLayer = document.getElementById("confettiLayer");
const FX_COLORS = ["#3a96ec", "#3ac45f", "#f5a623", "#f45151", "#6cb4ff", "#ffe066"];

function spawnSparks(x, y, count = 12, radius = 64, palette = FX_COLORS) {
  for (let i = 0; i < count; i++) {
    const el = document.createElement("span");
    el.className = "spark";
    const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.45;
    const dist = radius * (0.55 + Math.random() * 0.75);
    el.style.left = `${x}px`;
    el.style.top = `${y}px`;
    el.style.background = palette[i % palette.length];
    el.style.borderRadius = i % 2 === 0 ? "50%" : "2px";
    el.style.setProperty("--tx", `${Math.round(Math.cos(angle) * dist)}px`);
    el.style.setProperty("--ty", `${Math.round(Math.sin(angle) * dist - 14)}px`);
    el.style.setProperty("--rot", `${Math.round((Math.random() - 0.5) * 420)}deg`);
    el.style.setProperty("--dur", `${650 + Math.round(Math.random() * 350)}ms`);
    confettiLayer.appendChild(el);
    setTimeout(() => el.remove(), 1100);
  }
}

function celebrateBurst() {
  const cx = window.innerWidth / 2;
  const cy = window.innerHeight * 0.3;
  spawnSparks(cx, cy, 26, 175, FX_COLORS);
  setTimeout(() => spawnSparks(cx - 120, cy + 40, 14, 110, FX_COLORS), 120);
  setTimeout(() => spawnSparks(cx + 120, cy + 40, 14, 110, FX_COLORS), 200);
}

function animateNumber(el, from, to, suffixFn, instant = false) {
  if (!el) return;
  if (instant || from === to) {
    el.textContent = suffixFn(to);
    return;
  }
  const start = performance.now();
  const duration = 380;
  function step(now) {
    const p = Math.min(1, (now - start) / duration);
    const val = Math.round(from + (to - from) * (1 - Math.pow(1 - p, 3)));
    el.textContent = suffixFn(val);
    if (p < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

// === STORAGE, SHORT LINKS & COUNTERS ===
function getIdSet(key) {
  try { return new Set(JSON.parse(localStorage.getItem(key) || "[]")); } catch { return new Set(); }
}

function saveIdSet(key, set) {
  try { localStorage.setItem(key, JSON.stringify([...set])); } catch {}
}

async function copyText(str, okMsg) {
  try {
    await navigator.clipboard.writeText(str);
    showToast(okMsg);
    return true;
  } catch {
    showToast("Copy failed — select manually", true);
    return false;
  }
}

function showToast(msg, isErr = false) {
  const el = document.getElementById("toast");
  el.textContent = msg;
  el.classList.toggle("is-err", isErr);
  el.classList.remove("hidden");
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => el.classList.add("hidden"), 2600);
}

function getBaseSiteUrl() {
  const url = new URL(window.location.href);
  url.search = "";
  url.hash = "";
  return url;
}

function getShortMazeId(mazeId) {
  return String(mazeId || "").replace(/-/g, "").slice(0, 8);
}

function findMazeByParam(param) {
  const clean = (param || "").trim().toLowerCase();
  if (!clean) return null;
  const compact = clean.replace(/-/g, "");
  return (
    allMazes.find((m) => String(m.id).toLowerCase() === clean) ||
    allMazes.find((m) => String(m.id).replace(/-/g, "").toLowerCase().startsWith(compact)) ||
    null
  );
}

function getMazeDirectLink(mazeId) {
  const url = getBaseSiteUrl();
  url.searchParams.set("m", getShortMazeId(mazeId));
  return url.toString();
}

function getPackDirectLink(mazeIds) {
  const url = getBaseSiteUrl();
  url.searchParams.set("p", mazeIds.map(getShortMazeId).join(","));
  return url.toString();
}

function buildAdminShareLine(maze) {
  const name = maze.map_name || "Untitled";
  const author = maze.author_name || "Unknown";
  const link = getMazeDirectLink(maze.id);
  return `${name} By ${author} | Link : ${link}`;
}

function getMazeMetaInfo(parsedObj) {
  const data = parsedObj?.data || parsedObj;
  if (!data?.tiles) return "";
  return `${data.tiles.length}×${data.tiles[0].length} • ${data.tankSpawns?.length || 0}T • ${data.crateSpawns?.length || 0}C`;
}

function formatTimeAgo(dateStr) {
  if (!dateStr) return "";
  const diffSec = Math.max(0, Math.floor((Date.now() - new Date(dateStr).getTime()) / 1000));
  if (diffSec < 60) return t("justNow");
  const mins = Math.floor(diffSec / 60);
  if (mins < 60) return `${mins}m`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h`;
  const days = Math.floor(hrs / 24);
  if (days < 30) return `${days}d`;
  return new Date(dateStr).toLocaleDateString();
}

function downloadJsonFile(maze, parsedObj) {
  const data = parsedObj?.data || parsedObj;
  const safe = (maze.map_name || "maze").replace(/[^a-z0-9_-]+/gi, "_");
  const payload = { ttMazeFormat: 1, name: maze.map_name, data };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = `tt-maze-${safe}.json`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  showToast(t("toastJsonDone", safe));
  recordMazeCopy(maze);
}

function updateHeaderStats(instant = false) {
  const nextMazes = allMazes.length;
  const nextLikes = allMazes.reduce((sum, m) => sum + (m.likes || 0), 0);
  const nextCopies = allMazes.reduce((sum, m) => sum + (m.copies || 0), 0);
  animateNumber(document.getElementById("statMazes"), statValues.mazes, nextMazes, (n) => t("statMazes", n), instant);
  if (SHOW_HEADER_ENGAGEMENT) {
    animateNumber(document.getElementById("statLikes"), statValues.likes, nextLikes, (n) => t("statLikes", n), instant);
    animateNumber(document.getElementById("statCopies"), statValues.copies, nextCopies, (n) => t("statCopies", n), instant);
  }
  statValues = { mazes: nextMazes, likes: nextLikes, copies: nextCopies };
}

function syncLikeButtons(mazeId, newCount) {
  document.querySelectorAll(`[data-like-id="${mazeId}"]`).forEach((btn) => {
    btn.classList.add("liked");
    btn.classList.remove("heart-pop");
    void btn.offsetWidth;
    btn.classList.add("heart-pop");
    btn.textContent = `♥ ${newCount}`;
  });
  document.querySelectorAll(`[data-stat-likes="${mazeId}"]`).forEach((el) => {
    el.textContent = String(newCount);
  });
  updateHeaderStats();
}

function syncCopyBadges(mazeId, newCopies) {
  document.querySelectorAll(`[data-copies-id="${mazeId}"]`).forEach((el) => {
    el.textContent = `↓ ${newCopies}`;
  });
  document.querySelectorAll(`[data-stat-copies="${mazeId}"]`).forEach((el) => {
    el.textContent = String(newCopies);
  });
  updateHeaderStats();
}

async function recordMazeCopy(maze) {
  if (!maze?.id) return;
  const copied = getIdSet(COPIED_KEY);
  if (copied.has(maze.id)) return;
  copied.add(maze.id);
  saveIdSet(COPIED_KEY, copied);

  const { data: newCopies, error } = await db.rpc("increment_maze_copy", { target_id: maze.id });
  if (error || typeof newCopies !== "number") return;

  maze.copies = newCopies;
  const inList = allMazes.find((m) => m.id === maze.id);
  if (inList) inList.copies = newCopies;
  syncCopyBadges(maze.id, newCopies);
}

async function handleLikeMaze(maze, triggerBtn) {
  const liked = getIdSet(LIKED_KEY);
  if (liked.has(maze.id)) {
    showToast(t("toastAlreadyLiked"));
    return;
  }
  const rect = triggerBtn.getBoundingClientRect();
  triggerBtn.disabled = true;
  const { data: newCount, error } = await db.rpc("increment_maze_like", { target_id: maze.id });
  triggerBtn.disabled = false;
  if (error) {
    showToast("Could not like right now", true);
    return;
  }
  liked.add(maze.id);
  saveIdSet(LIKED_KEY, liked);
  maze.likes = newCount;
  const inList = allMazes.find((m) => m.id === maze.id);
  if (inList) inList.likes = newCount;
  syncLikeButtons(maze.id, newCount);
  spawnSparks(rect.left + rect.width / 2, rect.top + rect.height / 2, 10, 48, ["#f45151", "#ff8787", "#ffe066"]);
}

function getTrendingScore(maze) {
  const ageHrs = Math.max(0, (Date.now() - new Date(maze.created_at).getTime()) / 3600000);
  const engagement = (maze.likes || 0) * 3 + (maze.copies || 0) * 1.5 + 1;
  return engagement / Math.pow(ageHrs + 6, 1.25);
}

function setSortMode(mode) {
  activeSort = ["trending", "likes", "newest"].includes(mode) ? mode : "trending";
  currentPage = 1;
  document.querySelectorAll("#sortToggle .sort-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.sort === activeSort);
  });
  renderGallery();
}

function setAuthorFilter(authorName) {
  activeAuthor = (authorName || "").trim();
  currentPage = 1;
  if (detailState) {
    stopMazeAnimation(detailCanvas);
    detailState = null;
    document.getElementById("mazeDetailView").classList.add("hidden");
    document.getElementById("gallerySection").classList.remove("hidden");
    document.title = t("siteTitle");
  }
  try {
    const url = getBaseSiteUrl();
    if (activeAuthor) url.searchParams.set("author", activeAuthor);
    window.history.pushState(null, "", url.pathname + url.search);
  } catch {}
  renderLatestSection();
  renderGallery();
  if (activeAuthor) {
    document.getElementById("gallerySection").scrollIntoView({ behavior: "smooth" });
  }
}

// === DEDICATED MAZE / PACK PAGE ===
const mazeDetailView = document.getElementById("mazeDetailView");
const latestSectionEl = document.getElementById("latestSection");
const gallerySectionEl = document.getElementById("gallerySection");
const detailCopyLinkBtn = document.getElementById("detailCopyLinkBtn");
const detailPublishBox = document.getElementById("detailPublishBox");
const detailSingleWrap = document.getElementById("detailSingleWrap");
const detailCanvas = document.getElementById("detailCanvas");
const detailTitle = document.getElementById("detailTitle");
const detailCategory = document.getElementById("detailCategory");
const detailAuthorBtn = document.getElementById("detailAuthorBtn");
const detailTime = document.getElementById("detailTime");
const detailStats = document.getElementById("detailStats");
const detailLikeBtn = document.getElementById("detailLikeBtn");
const detailPngBtn = document.getElementById("detailPngBtn");
const detailJsonBtn = document.getElementById("detailJsonBtn");
const detailFlagBtn = document.getElementById("detailFlagBtn");
const detailAdminDelBtn = document.getElementById("detailAdminDelBtn");
const detailPackWrap = document.getElementById("detailPackWrap");
const detailPackTitle = document.getElementById("detailPackTitle");
const detailPackMeta = document.getElementById("detailPackMeta");
const detailPackGrid = document.getElementById("detailPackGrid");

// Dynamically add Admin "Edit Author" & "Copy Line" row on detail page (no HTML edits needed)
let detailAdminToolsRow = null;
let detailAdminEditBtn = null;
let detailAdminCopyLineBtn = null;

function ensureDetailAdminTools() {
  if (detailAdminToolsRow || !detailAdminDelBtn || !detailAdminDelBtn.parentElement) return;
  ensureConfirmDialogStyles();
  detailAdminToolsRow = document.createElement("div");
  detailAdminToolsRow.className = "cm-admin-row hidden";

  detailAdminEditBtn = document.createElement("button");
  detailAdminEditBtn.type = "button";
  detailAdminEditBtn.className = "tt-btn tt-btn-amber tt-btn-sm";
  detailAdminEditBtn.addEventListener("click", () => {
    const m = detailState?.mazes?.[0];
    if (m) editMazeAsAdmin(m);
  });

  detailAdminCopyLineBtn = document.createElement("button");
  detailAdminCopyLineBtn.type = "button";
  detailAdminCopyLineBtn.className = "tt-btn tt-btn-grey tt-btn-sm";
  detailAdminCopyLineBtn.addEventListener("click", () => {
    const m = detailState?.mazes?.[0];
    if (m) copyText(buildAdminShareLine(m), t("toastCopiedAdminLine"));
  });

  detailAdminToolsRow.append(detailAdminEditBtn, detailAdminCopyLineBtn);
  detailAdminDelBtn.parentElement.insertBefore(detailAdminToolsRow, detailAdminDelBtn);
}

function openMazePage(mazes, { justPublished = false, pushHistory = true } = {}) {
  const list = Array.isArray(mazes) ? mazes.filter(Boolean) : [];
  if (!list.length) return;

  detailState = { mazes: list, justPublished, parsedSingle: null };
  renderDetailPage();

  latestSectionEl.classList.add("hidden");
  gallerySectionEl.classList.add("hidden");
  mazeDetailView.classList.remove("hidden");

  if (pushHistory) {
    try {
      const targetUrl = list.length > 1
        ? `?p=${encodeURIComponent(list.map((m) => getShortMazeId(m.id)).join(","))}`
        : `?m=${encodeURIComponent(getShortMazeId(list[0].id))}`;
      window.history.pushState({ detail: true }, "", targetUrl);
    } catch {}
  }

  window.scrollTo({ top: 0, behavior: "smooth" });
  if (justPublished) celebrateBurst();
}

function closeMazePage({ pushHistory = true } = {}) {
  if (!detailState) return;
  stopMazeAnimation(detailCanvas);
  detailState = null;
  mazeDetailView.classList.add("hidden");
  gallerySectionEl.classList.remove("hidden");
  document.title = t("siteTitle");

  if (pushHistory) {
    try {
      const url = getBaseSiteUrl();
      if (activeAuthor) url.searchParams.set("author", activeAuthor);
      window.history.pushState({}, "", url.pathname + url.search);
    } catch {}
  }

  renderLatestSection();
  renderGallery();
}

function makeStatBox(val, lbl, dataAttr = null) {
  const box = document.createElement("div");
  box.className = "detail-stat-card";
  const v = document.createElement("div");
  v.className = "detail-stat-val";
  v.textContent = String(val);
  if (dataAttr) v.setAttribute(dataAttr.name, dataAttr.val);
  const l = document.createElement("div");
  l.className = "detail-stat-lbl";
  l.textContent = lbl;
  box.append(v, l);
  return box;
}

function renderDetailPage() {
  if (!detailState || !detailState.mazes.length) return;
  const { mazes } = detailState;
  const isMulti = mazes.length > 1;

  detailCopyLinkBtn.textContent = isMulti ? t("copyPackLinkBtn") : t("copyLinkBtn");
  if (detailPublishBox) detailPublishBox.classList.add("hidden");

  if (!isMulti) {
    const maze = mazes[0];
    document.title = `${maze.map_name} — ${t("siteTitle")}`;
    detailSingleWrap.classList.remove("hidden");
    detailPackWrap.classList.add("hidden");

    stopMazeAnimation(detailCanvas);
    const ctx = detailCanvas.getContext("2d");
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, detailCanvas.width, detailCanvas.height);

    let parsed = null;
    try {
      parsed = parseMazeCode(maze.code).parsed;
      renderMaze(detailCanvas, parsed, 0);
      attachMazeAnimation(detailCanvas, parsed, true);
    } catch {
      ctx.fillStyle = "#98a2b8";
      ctx.font = "bold 24px sans-serif";
      ctx.fillText("Invalid maze preview", 28, 56);
    }
    detailState.parsedSingle = parsed;

    detailTitle.textContent = maze.map_name;
    detailCategory.textContent = maze.category === "Art / Fun" ? t("catArt") : maze.category;
    detailAuthorBtn.textContent = t("byAuthor", maze.author_name);
    detailTime.textContent = formatTimeAgo(maze.created_at);

    detailStats.replaceChildren();
    const w = parsed?.data?.tiles?.length || "?";
    const h = parsed?.data?.tiles?.[0]?.length || "?";
    const tanks = parsed?.data?.tankSpawns?.length || 0;
    const crates = parsed?.data?.crateSpawns?.length || 0;
    detailStats.append(
      makeStatBox(`${w}×${h}`, t("statSizeLbl")),
      makeStatBox(tanks, t("statTanksLbl")),
      makeStatBox(crates, t("statCratesLbl")),
      makeStatBox(maze.likes || 0, t("statLikesLbl"), { name: "data-stat-likes", val: maze.id }),
      makeStatBox(maze.copies || 0, t("statCopiesLbl"), { name: "data-stat-copies", val: maze.id }),
      makeStatBox(maze.category === "Art / Fun" ? t("catArt") : maze.category, t("statCatLbl"))
    );

    const liked = getIdSet(LIKED_KEY).has(maze.id);
    const reported = getIdSet(REPORTED_KEY).has(maze.id);
    detailLikeBtn.dataset.likeId = maze.id;
    detailLikeBtn.classList.toggle("liked", liked);
    detailLikeBtn.textContent = `♥ ${maze.likes || 0}`;
    detailPngBtn.classList.toggle("hidden", !parsed);
    detailJsonBtn.classList.toggle("hidden", !parsed);
    detailFlagBtn.classList.toggle("reported", reported);

    ensureDetailAdminTools();
    if (detailAdminToolsRow) {
      detailAdminToolsRow.classList.toggle("hidden", !adminSession);
      detailAdminEditBtn.textContent = t("editAdminBtn");
      detailAdminCopyLineBtn.textContent = t("copyAdminLineBtn");
    }
    detailAdminDelBtn.classList.toggle("hidden", !adminSession);
  } else {
    stopMazeAnimation(detailCanvas);
    document.title = `${t("sharePackTitle", mazes.length)} — ${t("siteTitle")}`;
    detailSingleWrap.classList.add("hidden");
    detailPackWrap.classList.remove("hidden");

    detailPackTitle.textContent = t("sharePackTitle", mazes.length);
    detailPackMeta.textContent = t("byAuthor", mazes[0].author_name);
    detailPackGrid.replaceChildren();
    mazes.forEach((m, idx) => {
      detailPackGrid.appendChild(buildMazeCard(m, { showTime: false, index: idx }));
    });
  }
}

document.getElementById("backToGalleryBtn").addEventListener("click", () => closeMazePage({ pushHistory: true }));
document.getElementById("brandHomeBtn").addEventListener("click", () => {
  if (detailState) closeMazePage({ pushHistory: true });
  else if (activeAuthor) setAuthorFilter("");
  else window.scrollTo({ top: 0, behavior: "smooth" });
});

detailCopyLinkBtn.addEventListener("click", () => {
  if (!detailState) return;
  const isMulti = detailState.mazes.length > 1;
  const link = isMulti
    ? getPackDirectLink(detailState.mazes.map((m) => m.id))
    : getMazeDirectLink(detailState.mazes[0].id);
  copyText(link, isMulti ? t("toastCopiedPack") : t("toastCopiedLink"));
});

detailAuthorBtn.addEventListener("click", () => {
  if (!detailState?.mazes?.[0]) return;
  setAuthorFilter(detailState.mazes[0].author_name);
});

document.getElementById("detailCopyCodeBtn").addEventListener("click", async () => {
  const m = detailState?.mazes?.[0];
  if (!m) return;
  if (await copyText(m.code, t("toastCopiedCode", m.map_name))) recordMazeCopy(m);
});

detailLikeBtn.addEventListener("click", () => {
  const m = detailState?.mazes?.[0];
  if (m) handleLikeMaze(m, detailLikeBtn);
});

detailPngBtn.addEventListener("click", () => {
  const m = detailState?.mazes?.[0];
  if (m && detailState.parsedSingle) downloadBrandedPng(m, detailState.parsedSingle);
});

detailJsonBtn.addEventListener("click", () => {
  const m = detailState?.mazes?.[0];
  if (m && detailState.parsedSingle) downloadJsonFile(m, detailState.parsedSingle);
});

detailFlagBtn.addEventListener("click", () => {
  const m = detailState?.mazes?.[0];
  if (m) openReportModal(m);
});

detailAdminDelBtn.addEventListener("click", async () => {
  const m = detailState?.mazes?.[0];
  if (!m) return;
  const deleted = await deleteMazeAsAdmin(m);
  if (deleted) closeMazePage({ pushHistory: true });
});

// Browser Back / Forward navigation support (Short ?m= / ?p= + Legacy ?maze= / ?pack=)
function openFromUrlParams() {
  const params = new URLSearchParams(window.location.search);
  const packParam = params.get("p") || params.get("pack");
  const singleId = params.get("m") || params.get("maze");
  activeAuthor = (params.get("author") || "").trim();

  if (packParam) {
    const ids = packParam.split(",").map((s) => s.trim()).filter(Boolean);
    const foundPack = ids.map((id) => findMazeByParam(id)).filter(Boolean);
    if (foundPack.length) {
      openMazePage(foundPack, { justPublished: false, pushHistory: false });
      return "pack";
    }
    return "pack_missing";
  }
  if (singleId) {
    const found = findMazeByParam(singleId);
    if (found) {
      openMazePage([found], { justPublished: false, pushHistory: false });
      return "single";
    }
    return "single_missing";
  }
  return "none";
}

window.addEventListener("popstate", () => {
  const status = openFromUrlParams();
  if (status !== "pack" && status !== "single") {
    closeMazePage({ pushHistory: false });
  }
});

// === ADMIN ACTIONS ===
async function editMazeAsAdmin(maze) {
  if (!adminSession || !maze?.id) return false;
  const res = await showAdminEditDialog(maze);
  if (!res) return false;

  const { author_name, map_name } = res;
  if (author_name === maze.author_name && map_name === maze.map_name) return false;

  const { data, error } = await db
    .from("mazes")
    .update({ author_name, map_name })
    .eq("id", maze.id)
    .select("id, author_name, map_name");

  if (error) {
    showToast("Update failed: " + error.message, true);
    console.error(error);
    return false;
  }
  if (!data || data.length === 0) {
    showToast("Update blocked! Add Admin UPDATE RLS policy in Supabase.", true);
    return false;
  }

  maze.author_name = author_name;
  maze.map_name = map_name;
  const inList = allMazes.find((m) => m.id === maze.id);
  if (inList) {
    inList.author_name = author_name;
    inList.map_name = map_name;
  }

  showToast(`Updated "${map_name}" by ${author_name}`);
  if (detailState) renderDetailPage();
  else {
    renderLatestSection();
    renderGallery();
  }
  if (adminSession) renderReportsSection();
  return true;
}

async function deleteMazeAsAdmin(maze) {
  if (!adminSession) return false;
  const ok = await showConfirmDialog({
    title: t("deleteMaze"),
    message: `Permanently delete "${maze.map_name}" by ${maze.author_name}? This cannot be undone.`,
    confirmText: t("deleteMaze"),
    danger: true,
  });
  if (!ok) return false;

  const { data, error } = await db
    .from("mazes")
    .delete()
    .eq("id", maze.id)
    .select("id");

  if (error) {
    showToast("Delete failed: " + error.message, true);
    console.error(error);
    return false;
  }
  if (!data || data.length === 0) {
    showToast("Delete blocked! Update Admin DELETE RLS policy in Supabase.", true);
    return false;
  }

  allMazes = allMazes.filter((m) => m.id !== maze.id);
  rebuildExistingHashMap();
  updateHeaderStats();
  showToast(`Deleted "${maze.map_name}"`);
  await loadMazes();
  await loadReports();
  return true;
}

async function dismissReportsForMaze(mazeId) {
  if (!adminSession) return;
  const { error } = await db.from("maze_reports").delete().eq("maze_id", mazeId);
  if (error) {
    showToast("Could not dismiss reports", true);
    return;
  }
  showToast("Reports dismissed");
  await loadReports();
}

async function loadReports() {
  if (!adminSession) {
    allReports = [];
    renderReportsSection();
    return;
  }

  const { data, error } = await db
    .from("maze_reports")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Failed to load reports:", error);
    return;
  }

  allReports = data || [];
  if (allReports.length > 0 && !reportsVisible) reportsVisible = true;
  renderReportsSection();
}

function renderReportsSection() {
  const section = document.getElementById("reportsSection");
  const listEl = document.getElementById("reportsList");
  const countEl = document.getElementById("reportsCount");
  const toggleBtn = document.getElementById("toggleReportsBtn");

  const grouped = new Map();
  for (const r of allReports) {
    if (!grouped.has(r.maze_id)) grouped.set(r.maze_id, []);
    grouped.get(r.maze_id).push(r);
  }

  const uniqueReportedCount = grouped.size;
  countEl.textContent = uniqueReportedCount;
  toggleBtn.textContent = `⚑ (${uniqueReportedCount})`;

  if (!adminSession || !reportsVisible) {
    section.classList.add("hidden");
    return;
  }

  section.classList.remove("hidden");
  listEl.replaceChildren();

  if (uniqueReportedCount === 0) {
    const empty = document.createElement("div");
    empty.className = "status-msg";
    empty.textContent = t("noReports");
    listEl.appendChild(empty);
    return;
  }

  const mazeById = new Map(allMazes.map((m) => [m.id, m]));

  for (const [mazeId, items] of grouped.entries()) {
    const maze = mazeById.get(mazeId);
    if (!maze) continue;

    const row = document.createElement("div");
    row.className = "report-row";

    const thumb = document.createElement("div");
    thumb.className = "report-thumb";
    thumb.style.cursor = "pointer";
    thumb.addEventListener("click", () => openMazePage([maze]));
    const canvas = document.createElement("canvas");
    canvas.width = 320;
    canvas.height = 200;
    thumb.appendChild(canvas);
    try { renderMaze(canvas, parseMazeCode(maze.code).parsed, 0); } catch {}

    const info = document.createElement("div");
    info.className = "report-info";

    const head = document.createElement("div");
    head.className = "card-title-row";
    const title = document.createElement("strong");
    title.textContent = `${maze.map_name} (${t("byAuthor", maze.author_name)})`;
    const countBadge = document.createElement("span");
    countBadge.className = "report-badge";
    countBadge.textContent = `${items.length}`;
    head.append(title, countBadge);

    const ul = document.createElement("ul");
    ul.className = "report-reasons";
    for (const rep of items) {
      const li = document.createElement("li");
      li.textContent = `${rep.reason} (${formatTimeAgo(rep.created_at)})`;
      ul.appendChild(li);
    }
    info.append(head, ul);

    const actions = document.createElement("div");
    actions.className = "report-actions";

    const dismissBtn = document.createElement("button");
    dismissBtn.type = "button";
    dismissBtn.className = "tt-btn tt-btn-grey tt-btn-sm";
    dismissBtn.textContent = t("dismissBtn");
    dismissBtn.addEventListener("click", () => dismissReportsForMaze(maze.id));

    const delBtn = document.createElement("button");
    delBtn.type = "button";
    delBtn.className = "tt-btn tt-btn-red tt-btn-sm";
    delBtn.textContent = t("deleteMaze");
    delBtn.addEventListener("click", () => deleteMazeAsAdmin(maze));

    actions.append(dismissBtn, delBtn);
    row.append(thumb, info, actions);
    listEl.appendChild(row);
  }
}

function updateAdminUI() {
  const adminBar = document.getElementById("adminBar");
  const emailLbl = document.getElementById("adminEmailLabel");
  const entryBtn = document.getElementById("adminEntryBtn");

  if (adminSession) {
    adminBar.classList.remove("hidden");
    emailLbl.textContent = adminSession.user?.email || "Admin";
    entryBtn.textContent = t("adminActive");
  } else {
    adminBar.classList.add("hidden");
    reportsVisible = false;
    entryBtn.textContent = t("adminLogin");
  }

  renderReportsSection();
  if (detailState) renderDetailPage();
  else {
    renderLatestSection();
    renderGallery();
  }
}

// === CARD BUILDER ===
function buildMazeCard(maze, { showTime = false, index = 0 } = {}) {
  const likedSet = getIdSet(LIKED_KEY);
  const reportedSet = getIdSet(REPORTED_KEY);
  const card = document.createElement("article");
  card.className = "card";
  card.style.setProperty("--i", String(Math.min(index, 12)));

  const canvasWrap = document.createElement("div");
  canvasWrap.className = "card-canvas-wrap";
  canvasWrap.addEventListener("click", () => openMazePage([maze]));

  const canvas = document.createElement("canvas");
  canvas.width = 640;
  canvas.height = 400;
  canvasWrap.appendChild(canvas);

  if (showTime && maze.created_at) {
    const timeChip = document.createElement("span");
    timeChip.className = "time-chip";
    timeChip.textContent = formatTimeAgo(maze.created_at);
    canvasWrap.appendChild(timeChip);
  }

  const copiesChip = document.createElement("span");
  copiesChip.className = "copies-chip";
  copiesChip.dataset.copiesId = maze.id;
  copiesChip.textContent = `↓ ${maze.copies || 0}`;
  canvasWrap.appendChild(copiesChip);

  let parsedMaze = null;
  let sizeInfo = "";
  try {
    parsedMaze = parseMazeCode(maze.code).parsed;
    renderMaze(canvas, parsedMaze, 0);
    attachMazeAnimation(canvas, parsedMaze, false, card);
    sizeInfo = getMazeMetaInfo(parsedMaze);
  } catch {
    const ctx = canvas.getContext("2d");
    ctx.fillStyle = "#98a2b8";
    ctx.font = "bold 20px sans-serif";
    ctx.fillText("Invalid maze preview", 24, 48);
  }

  const body = document.createElement("div");
  body.className = "card-body";

  const titleRow = document.createElement("div");
  titleRow.className = "card-title-row";
  const h3 = document.createElement("h3");
  h3.className = "card-title";
  h3.textContent = maze.map_name;
  h3.title = maze.map_name;
  h3.addEventListener("click", () => openMazePage([maze]));
  const badge = document.createElement("span");
  badge.className = "badge";
  badge.textContent = maze.category === "Art / Fun" ? t("catArt") : maze.category;
  titleRow.append(h3, badge);

  const meta = document.createElement("div");
  meta.className = "card-meta";
  const authorBtn = document.createElement("button");
  authorBtn.type = "button";
  authorBtn.className = "author-btn";
  authorBtn.textContent = t("byAuthor", maze.author_name);
  authorBtn.addEventListener("click", () => setAuthorFilter(maze.author_name));
  const dimsSpan = document.createElement("span");
  dimsSpan.textContent = sizeInfo;
  meta.append(authorBtn, dimsSpan);

  const mainActions = document.createElement("div");
  mainActions.className = "card-actions-main";

  const likeBtn = document.createElement("button");
  likeBtn.type = "button";
  likeBtn.dataset.likeId = maze.id;
  likeBtn.className = `tt-btn tt-btn-grey tt-btn-sm tt-btn-like ${likedSet.has(maze.id) ? "liked" : ""}`;
  likeBtn.textContent = `♥ ${maze.likes || 0}`;
  likeBtn.addEventListener("click", () => handleLikeMaze(maze, likeBtn));

  const copyBtn = document.createElement("button");
  copyBtn.type = "button";
  copyBtn.className = "tt-btn tt-btn-blue tt-btn-sm tt-shine btn-grow";
  copyBtn.textContent = t("copyCode");
  copyBtn.addEventListener("click", async () => {
    if (await copyText(maze.code, t("toastCopiedCode", maze.map_name))) recordMazeCopy(maze);
  });

  mainActions.append(likeBtn, copyBtn);

  const subActions = document.createElement("div");
  subActions.className = "card-actions-sub";

  const shareBtn = document.createElement("button");
  shareBtn.type = "button";
  shareBtn.className = "tt-btn tt-btn-grey tt-btn-xs";
  shareBtn.textContent = `🔗 ${t("shareBtn")}`;
  shareBtn.addEventListener("click", () => copyText(getMazeDirectLink(maze.id), t("toastCopiedLink")));
  subActions.appendChild(shareBtn);

  if (parsedMaze) {
    const pngBtn = document.createElement("button");
    pngBtn.type = "button";
    pngBtn.className = "tt-btn tt-btn-grey tt-btn-xs";
    pngBtn.textContent = t("pngBtn");
    pngBtn.addEventListener("click", () => downloadBrandedPng(maze, parsedMaze));

    const jsonBtn = document.createElement("button");
    jsonBtn.type = "button";
    jsonBtn.className = "tt-btn tt-btn-grey tt-btn-xs";
    jsonBtn.textContent = t("jsonBtn");
    jsonBtn.addEventListener("click", () => downloadJsonFile(maze, parsedMaze));

    subActions.append(pngBtn, jsonBtn);
  }

  const flagBtn = document.createElement("button");
  flagBtn.type = "button";
  flagBtn.className = `tt-btn tt-btn-grey tt-btn-xs tt-btn-flag ${reportedSet.has(maze.id) ? "reported" : ""}`;
  flagBtn.textContent = "⚑";
  flagBtn.title = t("reportTitle");
  flagBtn.addEventListener("click", () => openReportModal(maze));
  subActions.appendChild(flagBtn);

  body.append(titleRow, meta, mainActions, subActions);

  if (adminSession) {
    ensureConfirmDialogStyles();
    const adminWrap = document.createElement("div");
    adminWrap.className = "admin-card-actions";

    const adminRow = document.createElement("div");
    adminRow.className = "cm-admin-row";

    const editBtn = document.createElement("button");
    editBtn.type = "button";
    editBtn.className = "tt-btn tt-btn-amber tt-btn-xs";
    editBtn.textContent = t("editAdminBtn");
    editBtn.addEventListener("click", () => editMazeAsAdmin(maze));

    const copyLineBtn = document.createElement("button");
    copyLineBtn.type = "button";
    copyLineBtn.className = "tt-btn tt-btn-grey tt-btn-xs";
    copyLineBtn.textContent = t("copyAdminLineBtn");
    copyLineBtn.addEventListener("click", () => copyText(buildAdminShareLine(maze), t("toastCopiedAdminLine")));

    adminRow.append(editBtn, copyLineBtn);

    const delBtn = document.createElement("button");
    delBtn.type = "button";
    delBtn.className = "tt-btn tt-btn-red tt-btn-xs full-width";
    delBtn.textContent = t("deleteAdmin");
    delBtn.addEventListener("click", () => deleteMazeAsAdmin(maze));

    adminWrap.append(adminRow, delBtn);
    body.appendChild(adminWrap);
  }

  card.append(canvasWrap, body);
  return card;
}

// === NUMBERED PAGINATION ===
function getPageNumbers(cur, total) {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
  const pages = [1];
  const start = Math.max(2, cur - 1);
  const end = Math.min(total - 1, cur + 1);
  if (start > 2) pages.push("...");
  for (let i = start; i <= end; i++) pages.push(i);
  if (end < total - 1) pages.push("...");
  pages.push(total);
  return pages;
}

function renderPagination(totalItems) {
  const bar = document.getElementById("paginationBar");
  const totalPages = Math.ceil(totalItems / PAGE_SIZE);
  bar.replaceChildren();

  if (totalPages <= 1) {
    bar.classList.add("hidden");
    return;
  }

  const goPage = (p) => {
    currentPage = Math.max(1, Math.min(totalPages, p));
    renderGallery();
    gallerySectionEl.scrollIntoView({ behavior: "smooth" });
  };

  const prev = document.createElement("button");
  prev.type = "button";
  prev.className = "page-btn";
  prev.textContent = t("prevPage");
  prev.disabled = currentPage <= 1;
  prev.addEventListener("click", () => goPage(currentPage - 1));
  bar.appendChild(prev);

  for (const item of getPageNumbers(currentPage, totalPages)) {
    if (item === "...") {
      const dots = document.createElement("span");
      dots.className = "page-dots";
      dots.textContent = "…";
      bar.appendChild(dots);
    } else {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "page-btn" + (item === currentPage ? " active" : "");
      btn.textContent = String(item);
      btn.addEventListener("click", () => goPage(item));
      bar.appendChild(btn);
    }
  }

  const next = document.createElement("button");
  next.type = "button";
  next.className = "page-btn";
  next.textContent = t("nextPage");
  next.disabled = currentPage >= totalPages;
  next.addEventListener("click", () => goPage(currentPage + 1));
  bar.appendChild(next);

  const info = document.createElement("span");
  info.className = "page-info";
  info.textContent = t("pageOf", currentPage, totalPages);
  bar.appendChild(info);

  bar.classList.remove("hidden");
}

// === SHIMMER SKELETON & LOAD ===
function showSkeletons() {
  const gallery = document.getElementById("gallery");
  const status = document.getElementById("statusMsg");
  status.classList.add("hidden");
  document.getElementById("paginationBar").classList.add("hidden");
  gallery.replaceChildren();

  for (let i = 0; i < 4; i++) {
    const sk = document.createElement("div");
    sk.className = "skeleton-card";
    const th = document.createElement("div");
    th.className = "skel-box skel-thumb";
    const lines = document.createElement("div");
    lines.className = "skel-lines";
    const l1 = document.createElement("div");
    l1.className = "skel-box skel-line";
    const l2 = document.createElement("div");
    l2.className = "skel-box skel-line short";
    lines.append(l1, l2);
    sk.append(th, lines);
    gallery.appendChild(sk);
  }
}

async function loadMazes() {
  const status = document.getElementById("statusMsg");
  if (!detailState) showSkeletons();

  const { data, error } = await db
    .from("mazes")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    document.getElementById("gallery").replaceChildren();
    status.textContent = t("loadFail");
    status.classList.remove("hidden");
    console.error(error);
    return;
  }

  allMazes = data || [];
  rebuildExistingHashMap();
  updateHeaderStats();
  if (!detailState) {
    renderLatestSection();
    renderGallery();
  }
  if (adminSession) renderReportsSection();
}

function renderLatestSection() {
  const latestGrid = document.getElementById("latestGrid");
  const q = document.getElementById("searchInput").value.trim();

  if (detailState || allMazes.length < LATEST_MIN_TOTAL || q || activeCategory !== "ALL" || activeAuthor) {
    latestSectionEl.classList.add("hidden");
    return;
  }

  const newest = [...allMazes]
    .sort((a, b) => new Date(b.created_at) - new Date(a.created_at))
    .slice(0, LATEST_LIMIT);

  latestGrid.replaceChildren();
  newest.forEach((maze, idx) => {
    latestGrid.appendChild(buildMazeCard(maze, { showTime: true, index: idx }));
  });
  latestSectionEl.classList.remove("hidden");
}

function renderGallery() {
  if (detailState) return;
  const gallery = document.getElementById("gallery");
  const status = document.getElementById("statusMsg");
  const countEl = document.getElementById("resultsCount");
  const authorBar = document.getElementById("authorFilterBar");
  const authorLbl = document.getElementById("authorFilterLabel");
  const q = document.getElementById("searchInput").value.trim().toLowerCase();

  let list = allMazes.filter((m) => {
    const matchCat = activeCategory === "ALL" || m.category === activeCategory;
    const matchAuthor = !activeAuthor || m.author_name.toLowerCase() === activeAuthor.toLowerCase();
    const matchQ = !q || m.map_name.toLowerCase().includes(q) || m.author_name.toLowerCase().includes(q);
    return matchCat && matchAuthor && matchQ;
  });

  if (activeSort === "newest") {
    list.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
  } else if (activeSort === "likes") {
    list.sort((a, b) => (b.likes || 0) - (a.likes || 0) || (b.copies || 0) - (a.copies || 0) || new Date(b.created_at) - new Date(a.created_at));
  } else {
    list.sort((a, b) => getTrendingScore(b) - getTrendingScore(a));
  }

  if (activeAuthor) {
    authorLbl.textContent = t("authorFilter", activeAuthor, list.length);
    authorBar.classList.remove("hidden");
  } else {
    authorBar.classList.add("hidden");
  }

  countEl.textContent = list.length;
  gallery.replaceChildren();

  if (list.length === 0) {
    status.textContent = allMazes.length === 0 ? t("emptyFirst") : t("emptyFilter");
    status.classList.remove("hidden");
    renderPagination(0);
    return;
  }

  const totalPages = Math.max(1, Math.ceil(list.length / PAGE_SIZE));
  if (currentPage > totalPages) currentPage = totalPages;

  const startIdx = (currentPage - 1) * PAGE_SIZE;
  const pageItems = list.slice(startIdx, startIdx + PAGE_SIZE);

  status.classList.add("hidden");
  pageItems.forEach((maze, idx) => {
    gallery.appendChild(buildMazeCard(maze, { showTime: activeSort === "newest", index: idx }));
  });
  renderPagination(list.length);
}

// === FILTERS & NAVIGATION ===
document.getElementById("categoryPills").addEventListener("click", (e) => {
  const btn = e.target.closest(".tt-pill");
  if (!btn) return;
  activeCategory = btn.dataset.cat;
  currentPage = 1;
  document.querySelectorAll(".tt-pill").forEach((p) => p.classList.toggle("active", p === btn));
  renderLatestSection();
  renderGallery();
});

document.getElementById("sortToggle").addEventListener("click", (e) => {
  const btn = e.target.closest(".sort-btn");
  if (!btn) return;
  setSortMode(btn.dataset.sort);
});

document.getElementById("searchInput").addEventListener("input", () => {
  currentPage = 1;
  renderLatestSection();
  renderGallery();
});

document.getElementById("clearAuthorFilterBtn").addEventListener("click", () => setAuthorFilter(""));

document.getElementById("viewAllLatestBtn").addEventListener("click", () => {
  setSortMode("newest");
  gallerySectionEl.scrollIntoView({ behavior: "smooth" });
});

// === MODALS (SUBMIT, REPORT, ADMIN) ===
const submitModal = document.getElementById("submitModal");
const reportModal = document.getElementById("reportModal");
const adminModal = document.getElementById("adminModal");

function closeAllModals() {
  if (isPublishing) return;
  submitModal.classList.add("hidden");
  reportModal.classList.add("hidden");
  adminModal.classList.add("hidden");
  pendingReportMaze = null;
}

document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeAllModals(); });
[submitModal, reportModal, adminModal].forEach((m) => {
  m.addEventListener("click", (e) => { if (e.target === m) closeAllModals(); });
});

// === SUBMIT SINGLE / MULTI-MAP MODAL ===
const dropzone = document.getElementById("dropzone");
const bulkFileInput = document.getElementById("bulkFileInput");
const codeInput = document.getElementById("codeInput");
const dupBanner = document.getElementById("dupBanner");
const dupText = document.getElementById("dupText");
const viewDupBtn = document.getElementById("viewDupBtn");
const detectedBar = document.getElementById("detectedBar");
const detectedCount = document.getElementById("detectedCount");
const singleFields = document.getElementById("singleFields");
const bulkFields = document.getElementById("bulkFields");
const bulkGrid = document.getElementById("bulkGrid");
const bulkAuthorInput = document.getElementById("bulkAuthorInput");
const bulkProgressWrap = document.getElementById("bulkProgressWrap");
const bulkProgressFill = document.getElementById("bulkProgressFill");
const bulkProgressText = document.getElementById("bulkProgressText");
const mapNameInput = document.getElementById("mapNameInput");
const authorInput = document.getElementById("authorInput");
const categoryInput = document.getElementById("categoryInput");
const previewCanvas = document.getElementById("previewCanvas");
const previewHint = document.getElementById("previewHint");
const formError = document.getElementById("formError");
const submitBtn = document.getElementById("submitBtn");

authorInput.addEventListener("input", () => { bulkAuthorInput.value = authorInput.value; });
bulkAuthorInput.addEventListener("input", () => { authorInput.value = bulkAuthorInput.value; });

viewDupBtn.addEventListener("click", () => {
  const target = duplicatePreviewMaze;
  if (!target) return;
  closeAllModals();
  openMazePage([target], { justPublished: false });
});

function loadSavedIgn() {
  try {
    const saved = localStorage.getItem(LAST_IGN_KEY) || "";
    if (saved) {
      if (!authorInput.value) authorInput.value = saved;
      if (!bulkAuthorInput.value) bulkAuthorInput.value = saved;
    }
  } catch {}
}

function clearCanvas(cv) {
  const ctx = cv.getContext("2d");
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.clearRect(0, 0, cv.width, cv.height);
}

function hideDupBanner() {
  duplicatePreviewMaze = null;
  dupBanner.classList.add("hidden");
}

function resetSubmitModal() {
  pendingEntries = [];
  codeInput.value = "";
  mapNameInput.value = "";
  categoryInput.value = "2P";
  formError.textContent = "";
  hideDupBanner();
  bulkProgressWrap.classList.add("hidden");
  bulkProgressFill.style.width = "0%";
  clearCanvas(previewCanvas);
  renderSubmitState(0, 0);
}

function renderSubmitState(skipped = 0, dupCount = 0) {
  const count = pendingEntries.length;

  if (count === 0) {
    detectedBar.classList.add("hidden");
    singleFields.classList.add("hidden");
    bulkFields.classList.add("hidden");
    submitBtn.classList.add("hidden");
    clearCanvas(previewCanvas);
    if (skipped > 0 && dupBanner.classList.contains("hidden")) {
      formError.textContent = t("previewHintBad");
    }
    return;
  }

  detectedBar.classList.remove("hidden");
  submitBtn.classList.remove("hidden");
  detectedCount.textContent = t("detectedReady", count, dupCount, skipped);

  if (count === 1) {
    const entry = pendingEntries[0];
    singleFields.classList.remove("hidden");
    bulkFields.classList.add("hidden");
    renderMaze(previewCanvas, entry.data, 0);
    previewHint.textContent = t("validMaze", getMazeMetaInfo(entry.data));
    mapNameInput.value = entry.name.slice(0, 40);
    categoryInput.value = entry.category;
    submitBtn.textContent = t("publishOne");
    return;
  }

  singleFields.classList.add("hidden");
  bulkFields.classList.remove("hidden");
  bulkGrid.replaceChildren();

  pendingEntries.forEach((entry, idx) => {
    const card = document.createElement("div");
    card.className = "bulk-card";

    const rmBtn = document.createElement("button");
    rmBtn.type = "button";
    rmBtn.className = "bulk-remove";
    rmBtn.textContent = "×";
    rmBtn.addEventListener("click", () => {
      pendingEntries.splice(idx, 1);
      renderSubmitState(0, 0);
    });

    const cv = document.createElement("canvas");
    cv.width = 280;
    cv.height = 175;
    renderMaze(cv, entry.data, 0);

    const nm = document.createElement("input");
    nm.type = "text";
    nm.className = "tt-input";
    nm.maxLength = 40;
    nm.value = entry.name;
    nm.placeholder = t("mapNameLabel");
    nm.addEventListener("input", () => { entry.name = nm.value; });

    const cat = document.createElement("select");
    cat.className = "tt-select";
    CATEGORIES.forEach((c) => {
      const opt = document.createElement("option");
      opt.value = c;
      opt.textContent = c === "Art / Fun" ? t("catArt") : c;
      cat.appendChild(opt);
    });
    cat.value = entry.category;
    cat.addEventListener("change", () => { entry.category = cat.value; });

    card.append(rmBtn, cv, nm, cat);
    bulkGrid.appendChild(card);
  });

  submitBtn.textContent = t("publishMany", count);
}

function mergeParsedEntries(items, skipped = 0, replace = false) {
  if (replace) pendingEntries = [];
  hideDupBanner();

  const seenHashes = new Set(pendingEntries.map((e) => e.hash));
  let dupCount = 0;
  let firstExistingDup = null;
  let hitCap = false;

  for (const item of items) {
    if (existingHashMap.has(item.hash)) {
      dupCount++;
      if (!firstExistingDup) firstExistingDup = existingHashMap.get(item.hash);
      continue;
    }
    if (seenHashes.has(item.hash)) {
      dupCount++;
      continue;
    }
    if (pendingEntries.length >= MAX_BATCH_SIZE) {
      hitCap = true;
      break;
    }
    seenHashes.add(item.hash);
    pendingEntries.push(item);
  }

  if (dupCount > 0 && pendingEntries.length === 0) {
    if (firstExistingDup && dupCount === 1) {
      duplicatePreviewMaze = firstExistingDup;
      dupText.textContent = t("dupFoundSingle", firstExistingDup.map_name, firstExistingDup.author_name);
      viewDupBtn.classList.remove("hidden");
    } else {
      duplicatePreviewMaze = firstExistingDup;
      dupText.textContent = t("dupAllSkipped", dupCount);
      viewDupBtn.classList.toggle("hidden", !firstExistingDup);
    }
    dupBanner.classList.remove("hidden");
  }

  formError.textContent = hitCap ? t("errMaxBatch", MAX_BATCH_SIZE) : "";
  renderSubmitState(skipped, dupCount);
}

async function handleUploadedFiles(fileList) {
  const files = Array.from(fileList || []);
  if (!files.length) return;
  const allItems = [];
  let totalSkipped = 0;

  for (const f of files) {
    try {
      const txt = await f.text();
      const fallbackName = f.name.replace(/\.(json|txt)$/i, "").replace(/[_-]+/g, " ").trim().slice(0, 40) || "Untitled";
      const res = parseBulkMazeInput(txt, fallbackName);
      allItems.push(...res.items);
      totalSkipped += res.skipped;
    } catch {
      totalSkipped++;
    }
  }

  mergeParsedEntries(allItems, totalSkipped, false);
}

document.getElementById("openSubmitBtn").addEventListener("click", () => {
  loadSavedIgn();
  submitModal.classList.remove("hidden");
});
document.getElementById("closeModalBtn").addEventListener("click", closeAllModals);

document.getElementById("chooseFilesBtn").addEventListener("click", (e) => {
  e.stopPropagation();
  bulkFileInput.click();
});
dropzone.addEventListener("click", () => bulkFileInput.click());
dropzone.addEventListener("keydown", (e) => {
  if (e.key === "Enter" || e.key === " ") {
    e.preventDefault();
    bulkFileInput.click();
  }
});
bulkFileInput.addEventListener("change", () => {
  handleUploadedFiles(bulkFileInput.files);
  bulkFileInput.value = "";
});

dropzone.addEventListener("dragover", (e) => {
  e.preventDefault();
  dropzone.classList.add("is-drag");
});
dropzone.addEventListener("dragleave", () => dropzone.classList.remove("is-drag"));
dropzone.addEventListener("drop", (e) => {
  e.preventDefault();
  dropzone.classList.remove("is-drag");
  if (e.dataTransfer?.files?.length) {
    handleUploadedFiles(e.dataTransfer.files);
  } else {
    const droppedText = e.dataTransfer?.getData("text/plain");
    if (droppedText) {
      codeInput.value = droppedText;
      const res = parseBulkMazeInput(droppedText);
      mergeParsedEntries(res.items, res.skipped, true);
    }
  }
});

codeInput.addEventListener("input", () => {
  const val = codeInput.value.trim();
  if (!val) {
    pendingEntries = [];
    hideDupBanner();
    formError.textContent = "";
    renderSubmitState(0, 0);
    return;
  }
  const res = parseBulkMazeInput(val);
  mergeParsedEntries(res.items, res.skipped, true);
});

document.getElementById("clearBatchBtn").addEventListener("click", resetSubmitModal);

function updateBulkProgress(pct, text) {
  bulkProgressWrap.classList.remove("hidden");
  bulkProgressFill.style.width = `${Math.max(0, Math.min(100, pct))}%`;
  bulkProgressText.textContent = text;
}

document.getElementById("submitForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  if (isPublishing) return;
  formError.textContent = "";

  if (pendingEntries.length === 0) {
    if (!dupBanner.classList.contains("hidden")) return;
    formError.textContent = t("errNoInput");
    return;
  }

  const isMulti = pendingEntries.length > 1;
  const author = (isMulti ? bulkAuthorInput.value : authorInput.value).trim().slice(0, 25);
  if (!author) {
    formError.textContent = t("errNeedIgn");
    (isMulti ? bulkAuthorInput : authorInput).focus();
    return;
  }

  let rows = [];
  if (!isMulti) {
    const cleanName = mapNameInput.value.trim().slice(0, 40);
    if (!cleanName) {
      formError.textContent = t("errNeedName");
      mapNameInput.focus();
      return;
    }
    rows = [{
      map_name: cleanName,
      author_name: author,
      category: CATEGORIES.includes(categoryInput.value) ? categoryInput.value : "Art / Fun",
      code: pendingEntries[0].code,
      maze_hash: pendingEntries[0].hash,
    }];
  } else {
    rows = pendingEntries.map((entry, i) => ({
      map_name: (entry.name || "").trim().slice(0, 40) || `Map ${i + 1}`,
      author_name: author,
      category: CATEGORIES.includes(entry.category) ? entry.category : "Art / Fun",
      code: entry.code,
      maze_hash: entry.hash,
    }));
  }

  try { localStorage.setItem(LAST_IGN_KEY, author); } catch {}

  isPublishing = true;
  submitBtn.disabled = true;
  submitBtn.textContent = isMulti ? t("publishingMany", rows.length) : t("publishing");

  const inserted = [];
  let dupRejected = 0;

  try {
    const chunkSize = 5;
    for (let i = 0; i < rows.length; i += chunkSize) {
      const chunk = rows.slice(i, i + chunkSize);
      if (isMulti) {
        updateBulkProgress(
          Math.round((i / rows.length) * 100),
          `${i + 1}–${Math.min(i + chunk.length, rows.length)} / ${rows.length}`
        );
      }
      const { data, error } = await db.from("mazes").insert(chunk).select();
      if (error) {
        if (error.code === "23505") {
          for (const singleRow of chunk) {
            const singleRes = await db.from("mazes").insert(singleRow).select().single();
            if (singleRes.error) {
              if (singleRes.error.code === "23505") dupRejected++;
              else throw singleRes.error;
            } else if (singleRes.data) {
              inserted.push(singleRes.data);
            }
          }
        } else {
          throw error;
        }
      } else if (Array.isArray(data)) {
        inserted.push(...data);
      }
      if (isMulti) {
        const done = Math.min(i + chunk.length, rows.length);
        updateBulkProgress(Math.round((done / rows.length) * 100), `${done} / ${rows.length}`);
      }
    }
  } catch (err) {
    console.error(err);
    formError.textContent = inserted.length
      ? `Uploaded ${inserted.length}/${rows.length}, then failed: ${err?.message || "Error"}`
      : `Failed: ${err?.message || "Check inputs or Supabase config."}`;
    isPublishing = false;
    submitBtn.disabled = false;
    submitBtn.textContent = isMulti ? t("publishMany", pendingEntries.length) : t("publishOne");
    if (inserted.length) await loadMazes();
    return;
  }

  isPublishing = false;
  submitBtn.disabled = false;

  if (inserted.length === 0 && dupRejected > 0) {
    formError.textContent = t("toastDupDb");
    submitBtn.textContent = isMulti ? t("publishMany", pendingEntries.length) : t("publishOne");
    await loadMazes();
    return;
  }

  resetSubmitModal();
  closeAllModals();
  showToast(inserted.length > 1 ? t("toastPublishedMany", inserted.length) : t("toastPublishedOne"));
  await loadMazes();

  if (inserted.length > 0) {
    openMazePage(inserted, { justPublished: true });
  }
});

// === REPORT MODAL ===
const reportError = document.getElementById("reportError");

function openReportModal(maze) {
  const reported = getIdSet(REPORTED_KEY);
  if (reported.has(maze.id)) {
    showToast(t("toastAlreadyReported"));
    return;
  }
  pendingReportMaze = maze;
  document.getElementById("reportMazeName").textContent = `${maze.map_name} (${t("byAuthor", maze.author_name)})`;
  document.getElementById("reportNote").value = "";
  reportError.textContent = "";
  reportModal.classList.remove("hidden");
}

document.getElementById("closeReportBtn").addEventListener("click", closeAllModals);

document.getElementById("reportForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  if (!pendingReportMaze) return;
  reportError.textContent = "";

  const baseReason = document.getElementById("reportReason").value;
  const extra = document.getElementById("reportNote").value.trim();
  const fullReason = (extra ? `${baseReason} — ${extra}` : baseReason).slice(0, 250);

  const btn = document.getElementById("reportSubmitBtn");
  btn.disabled = true;
  btn.textContent = "...";

  const { error } = await db.from("maze_reports").insert({
    maze_id: pendingReportMaze.id,
    reason: fullReason,
  });

  btn.disabled = false;
  btn.textContent = t("reportSubmit");

  if (error) {
    reportError.textContent = "Failed to submit report.";
    return;
  }

  const reported = getIdSet(REPORTED_KEY);
  reported.add(pendingReportMaze.id);
  saveIdSet(REPORTED_KEY, reported);

  closeAllModals();
  showToast(t("toastReportSent"));
  if (detailState) renderDetailPage();
  else {
    renderLatestSection();
    renderGallery();
  }
  if (adminSession) loadReports();
});

// === ADMIN LOGIN & BAR ===
const adminError = document.getElementById("adminError");

document.getElementById("adminEntryBtn").addEventListener("click", () => {
  if (adminSession) {
    reportsVisible = true;
    renderReportsSection();
    document.getElementById("adminBar").scrollIntoView({ behavior: "smooth" });
    return;
  }
  adminError.textContent = "";
  adminModal.classList.remove("hidden");
});

document.getElementById("closeAdminBtn").addEventListener("click", closeAllModals);
document.getElementById("toggleReportsBtn").addEventListener("click", () => {
  reportsVisible = !reportsVisible;
  renderReportsSection();
});
document.getElementById("refreshReportsBtn").addEventListener("click", loadReports);

document.getElementById("adminLogoutBtn").addEventListener("click", async () => {
  await db.auth.signOut();
  adminSession = null;
  allReports = [];
  updateAdminUI();
  showToast("Logged out");
});

document.getElementById("adminForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  adminError.textContent = "";
  const email = document.getElementById("adminEmail").value.trim();
  const password = document.getElementById("adminPassword").value;

  const btn = document.getElementById("adminSubmitBtn");
  btn.disabled = true;
  btn.textContent = "...";

  const { data, error } = await db.auth.signInWithPassword({ email, password });

  btn.disabled = false;
  btn.textContent = t("signInBtn");

  if (error) {
    adminError.textContent = error.message || "Invalid email or password";
    return;
  }

  e.target.reset();
  adminSession = data.session;
  reportsVisible = true;
  closeAllModals();
  updateAdminUI();
  await loadReports();
  showToast("Admin mode enabled!");
});

// === INIT ===
async function init() {
  applyI18n();
  const { data } = await db.auth.getSession();
  adminSession = data?.session || null;

  const params = new URLSearchParams(window.location.search);
  if (params.get("author")) {
    activeAuthor = params.get("author").trim();
  }

  await loadMazes();
  updateAdminUI();
  if (adminSession) await loadReports();

  const urlResult = openFromUrlParams();
  if (urlResult === "pack_missing") showToast("Maze pack not found or was removed.", true);
  else if (urlResult === "single_missing") showToast("Maze link not found or was removed.", true);
}

init();
