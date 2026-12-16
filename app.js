// =========================================================================
// 1. FOOD CATALOG (WITH TAGS FOR STRICT ALLERGY + NOTE FILTERING)
// =========================================================================
const FOOD_CATALOG = [
  { id: 'pho', sfx: 'soup', vi: 'Phở Bò', en: 'Beef Pho', img: './assets/pho.jpg', allergens: [], tags: ['nuoc', 'soup', 'bo', 'beef', 'noodle', 'nhanh'], keywords: ['pho', 'phở', 'bo', 'bò', 'nuoc', 'nước', 'noodle', 'beef'] },
  { id: 'comtam', sfx: 'grill', vi: 'Cơm Tấm Sườn Bì Chả', en: 'Broken Rice & Pork Chop', img: './assets/comtam.jpg', allergens: ['egg'], tags: ['kho', 'dry', 'com', 'rice', 'heo', 'pork', 'nuong', 'grill'], keywords: ['com', 'cơm', 'tam', 'tấm', 'suon', 'sườn', 'rice', 'pork'] },
  { id: 'hutieu', sfx: 'soup', vi: 'Hủ Tiếu Nam Vang', en: 'Nam Vang Noodle Soup', img: './assets/hutieu.jpg', allergens: ['shellfish', 'egg'], tags: ['nuoc', 'soup', 'heo', 'pork', 'tom', 'seafood', 'noodle'], keywords: ['hu tieu', 'hủ tiếu', 'mi', 'mì', 'tom', 'tôm', 'soup'] },
  { id: 'banhcanh', sfx: 'soup', vi: 'Bánh Canh Cua', en: 'Crab Tapioca Noodle', img: './assets/banhcanh.jpg', allergens: ['shellfish', 'egg'], tags: ['nuoc', 'soup', 'seafood', 'cua', 'crab', 'noodle'], keywords: ['banh canh', 'bánh canh', 'cua', 'crab', 'hai san', 'hải sản'] },
  { id: 'bundau', sfx: 'fried', vi: 'Bún Đậu Mắm Tôm', en: 'Vermicelli & Fried Tofu', img: './assets/bundau.jpg', allergens: ['soy', 'shellfish', 'shrimppaste'], tags: ['kho', 'dry', 'chien', 'fried', 'heo', 'pork', 'tofu'], keywords: ['bun dau', 'bún đậu', 'mam tom', 'mắm tôm', 'dau hu', 'tofu'] },
  { id: 'banhmi', sfx: 'crunchy', vi: 'Bánh Mì Thịt Nướng', en: 'Vietnamese Banh Mi', img: './assets/banhmi.jpg', allergens: ['gluten'], tags: ['kho', 'dry', 'nhanh', 'fast', 'heo', 'pork', 'nuong', 're', 'cheap'], keywords: ['banh mi', 'bánh mì', 'pate', 'sandwich', 'bread', 'burger'] },
  { id: 'goicuon', sfx: 'crunchy', vi: 'Gỏi Cuốn Tôm Thịt', en: 'Fresh Spring Rolls', img: './assets/goicuon.jpg', allergens: ['shellfish', 'peanuts'], tags: ['kho', 'healthy', 'salad', 'nhe', 'light', 'tom', 'heo', 'seafood'], keywords: ['goi cuon', 'gỏi cuốn', 'cuon', 'cuốn', 'spring roll', 'healthy', 'salad'] },
  { id: 'bunbohue', sfx: 'soup', vi: 'Bún Bò Huế', en: 'Spicy Hue Beef Noodle', img: './assets/bunbohue.jpg', allergens: ['spicy', 'shrimppaste'], tags: ['nuoc', 'soup', 'bo', 'beef', 'cay', 'spicy', 'noodle'], keywords: ['bun bo', 'bún bò', 'hue', 'huế', 'cay', 'spicy'] },
  { id: 'lauthai', sfx: 'hotpot', vi: 'Lẩu Thái Hải Sản', en: 'Thai Seafood Hotpot', img: './assets/lauthai.jpg', allergens: ['shellfish', 'spicy'], tags: ['nuoc', 'soup', 'lau', 'hotpot', 'seafood', 'cay', 'spicy'], keywords: ['lau', 'lẩu', 'hotpot', 'thai', 'thái', 'muc', 'mực', 'seafood'] },
  { id: 'garan', sfx: 'fried', vi: 'Gà Rán & Khoai Tây', en: 'Crispy Fried Chicken', img: './assets/garan.jpg', allergens: ['gluten', 'dairy'], tags: ['kho', 'dry', 'chien', 'fried', 'ga', 'chicken', 'fastfood'], keywords: ['ga', 'gà', 'ran', 'rán', 'chicken', 'khoai', 'fries', 'fastfood', 'pizza'] },
  { id: 'sushi', sfx: 'sushi', vi: 'Sushi & Sashimi', en: 'Sushi & Sashimi Platter', img: './assets/sushi.jpg', allergens: ['soy', 'shellfish'], tags: ['kho', 'healthy', 'seafood', 'ca', 'fish', 'nhat', 'japanese'], keywords: ['sushi', 'sashimi', 'ca hoi', 'cá hồi', 'nhat', 'nhật', 'japanese', 'fish'] },
  { id: 'comchay', sfx: 'vegan', vi: 'Cơm Chay Thập Cẩm', en: 'Vietnamese Vegan Rice', img: './assets/comchay.jpg', allergens: ['soy'], tags: ['kho', 'com', 'rice', 'chay', 'vegan', 'vegetarian', 'healthy'], keywords: ['chay', 'vegan', 'vegetarian', 'rau', 'nam', 'nấm', 'mushroom'] }
];

const ALLERGY_OPTIONS = [
  { id: 'peanuts', vi: 'Đậu phộng', en: 'Peanuts' },
  { id: 'shellfish', vi: 'Hải sản vỏ cứng', en: 'Shellfish' },
  { id: 'dairy', vi: 'Sữa / Phô mai', en: 'Milk / Dairy' },
  { id: 'gluten', vi: 'Gluten / Bột mì', en: 'Gluten' },
  { id: 'egg', vi: 'Trứng', en: 'Egg' },
  { id: 'soy', vi: 'Đậu nành', en: 'Soy' },
  { id: 'spicy', vi: 'Đồ ăn cay', en: 'Spicy food' },
  { id: 'shrimppaste', vi: 'Mắm tôm / Mắm ruốc', en: 'Shrimp paste' }
];

const FUNNY_FOODIE_NAMES = [
  { emoji: '🍜', vi: 'Phở Tái Không Hành', en: 'Pho-get Me Not' },
  { emoji: '🧋', vi: 'Trà Sữa Full Topping', en: 'Boba Fett-ish' },
  { emoji: '🥖', vi: 'Bánh Mì Giòn Tan', en: 'Banh Mi-nator' },
  { emoji: '🌶️', vi: 'Bún Đậu Không Mắm', en: 'Soy Rebel' },
  { emoji: '🍗', vi: 'Đùi Gà Khổng Lồ', en: 'Wingman Supreme' },
  { emoji: '🍤', vi: 'Tôm Hùm Sợ Nước', en: 'Shrimply The Best' },
  { emoji: '🍚', vi: 'Cơm Tấm Sườn Cháy', en: 'Rice To Meet You' },
  { emoji: '🥟', vi: 'Há Cảo Đêm Khuya', en: 'Dim Sum-body' },
  { emoji: '🍣', vi: 'Cá Hồi Trượt Băng', en: 'Roll Model' },
  { emoji: '🍲', vi: 'Nồi Lẩu Sôi Sục', en: 'Wok This Way' },
  { emoji: '🌮', vi: 'Bánh Xèo Giòn Rụm', en: "Taco 'Bout It" },
  { emoji: '🍢', vi: 'Cá Viên Chiên Xả Láng', en: 'Skewer-ious' },
  { emoji: '🦀', vi: 'Cua Hoàng Đế Mắc Cỡ', en: 'Shell-fish Diva' },
  { emoji: '🍳', vi: 'Ốp La Lòng Đào', en: 'Egg-cellent One' },
  { emoji: '🍧', vi: 'Chè Thái Sầu Riêng', en: 'Sweet Tooth Fairy' },
  { emoji: '🥨', vi: 'Bánh Tráng Trộn Bơ', en: 'Knot Your Pretzel' },
  { emoji: '🥩', vi: 'Bò Né Chảo Gang', en: 'Grill Thrill' },
  { emoji: '🍍', vi: 'Nước Mía Siêu To', en: 'Pine-apple of My Eye' },
  { emoji: '🍕', vi: 'Pizza Phô Mai Kéo Sợi', en: 'Cheesy Does It' },
  { emoji: '🍔', vi: 'Burger Hai Tầng', en: 'Patty Cake Boss' },
  { emoji: '🥗', vi: 'Gỏi Cuốn Chấm Tương', en: 'Lettuce Turnip' },
  { emoji: '🍦', vi: 'Kem Bơ Đà Lạt', en: 'Avo-cuddle' },
  { emoji: '🧆', vi: 'Bánh Bèo Chén Nhỏ', en: 'Snack Attack' },
  { emoji: '🍛', vi: 'Cà Ri Gà Béo Ngậy', en: 'Curry On Wayward' }
];

const PILL_COLORS = ['#FFD23F', '#F26E38', '#FAF6EC', '#D92B3A', '#A7F3D0'];

const SECTION_LABELS = {
  P1: { vi: 'P1: Phòng chờ & QR', en: 'P1: Lobby & QR' },
  P2: { vi: 'P2: Dị ứng & Ghi chú', en: 'P2: Allergies & Notes' },
  P3: { vi: 'P3: Chọn & Thêm món', en: 'P3: Pick & Pitch Dishes' },
  P4: { vi: 'P4: Chờ chọn món', en: 'P4: Waiting (Pick)' },
  P5: { vi: 'P5: Đấu trường Chém', en: 'P5: Slash Arena' },
  P6: { vi: 'P6: Chờ chém xong', en: 'P6: Waiting (Slash)' },
  P7: { vi: 'P7: Kết quả & Map', en: 'P7: Winner & Map' }
};

// =========================================================================
// 2. I18N DICTIONARY (BRAND NAME "Ăn't" KEPT IDENTICAL)
// =========================================================================
const I18N = {
  vi: {
    page_title: "Ăn't — Gamify what you get to eat",
    reroll_title: 'Đổi tên foodie ngẫu nhiên',
    hook: 'Gamify what you get to eat',
    s1_sub: 'Hết cảnh "ăn gì cũng được" — <span class="kw-highlight">Lọc dị ứng</span>, <span class="kw-highlight">Thả món</span> rồi <span class="kw-highlight">Chém loại trừ</span> trong 60 giây!',
    loc_title: 'Vị trí tìm quán (Chủ phòng)',
    loc_gps_btn: 'Chia sẻ vị trí hiện tại (GPS)',
    loc_manual_ph: 'Hoặc nhập khu vực (VD: Quận 7, Bình Thạnh)...',
    loc_save_btn: 'Lưu',
    loc_guest_hint: 'Chủ phòng sẽ chia sẻ vị trí để cả nhóm mở Google Maps tìm quán gần nhất.',
    sim_join: '+ Thêm bạn',
    qr_hint: 'Quét QR để vào phòng cùng hội bạn',
    copy_btn: 'Copy',
    s1_start: 'Đủ người rồi — Bắt đầu!',
    s1_wait_host: 'Đang chờ chủ phòng (Host) bấm Bắt đầu...',
    s1_waiting_more: 'Đang chờ thêm người tham gia...',
    s1_waiting_more_sub: 'Rủ thêm hội bạn quét mã QR trên màn hình Chủ phòng nhé!',
    step2_tag: 'BƯỚC 1/3 • LỌC AN TOÀN',
    s2_title: 'Bạn có <span class="text-[#D92B3A]">DỊ ỨNG</span> hoặc <span class="text-[#D92B3A]">KIÊNG</span> gì không?',
    s2_desc: 'Hệ thống sẽ tự loại bỏ món dính dị ứng & lọc theo ghi chú ở bước sau.',
    s2_dropdown_placeholder: 'Chọn dị ứng / món kiêng...',
    s2_other_label: 'Khác (tự nhập thêm)',
    s2_other_ph: 'VD: Hành lá, rau mùi, mè...',
    s2_notes_title: 'Ghi chú sở thích / kiêng cữ',
    s2_notes_ph: 'VD: Thèm đồ nước, không ăn bò, không ăn cay, ăn chay...',
    back: 'Quay lại',
    s2_next_skip: 'Đi tiếp / Không chọn ➔',
    step3_tag: 'BƯỚC 2/3 • THẢ MÓN BẠN THÈM',
    s3_hero_title: 'Chọn ít nhất <span class="text-[#D92B3A]">1 MÓN</span> bạn muốn ăn!',
    s3_suggestions: 'Gợi ý phù hợp cho bạn',
    s3_custom_title: 'Hoặc tự nhập món bạn thèm',
    s3_custom_ph: 'VD: Bún bò, Gà rán, Lẩu...',
    s3_upload_img: '📷 Tải ảnh',
    add: 'Thêm',
    s3_done: 'Chốt món — Đi tiếp ➔',
    s4_sub: 'Chờ cả nhóm chọn xong sẽ tự động sang vòng Chém!',
    skip_wait: '⚡ Đủ người ngay (Demo)',
    step5_tag: 'BƯỚC 3/3 • VÒNG CHÉM LOẠI TRỪ',
    s5_title: 'CHÉM món bạn KHÔNG thích!',
    s5_desc: 'Bấm SLASH để loại món bạn ghét. Chừa lại ít nhất 1 món nhé!',
    s5_done: 'Chém xong — Chốt!',
    s6_sub: 'Đang tính HP còn lại — tự mở kết quả khi đủ người!',
    s7_badge: '🏆 KẾT QUẢ CHUNG CUỘC',
    s7_ranking_title: 'Top 3 món ít bị chém nhất',
    go_to_map: 'Go to Map',
    play_again: '🔄 Chơi vòng mới',
    view_telemetry: '📊 MVP Analytics',
    view_ranking: '🏆 Xem xếp hạng & Bản đồ',
    jumpscare_banner: '💥 CHỐT ĐƠN KHÔNG CÃI 💥',
    mvp_title: "📊 Ăn't MVP Analytics & Telemetry",
    luna_title: '⚡ ChatGPT-Luna6 Token Optimization',
    luna_raw: 'Prompt thô',
    luna_opt: "Ăn't Pipeline",
    luna_save: 'Tiết kiệm ~88.6% chi phí token mỗi phiên Free!',
    rt_modal_desc: 'Đã gắn sẵn Supabase Project của bạn. Khi mở qua link HTTPS (GitHub Pages / Netlify), bạn bè quét QR sẽ vào chung phòng realtime.',
    rt_connect_btn: '🟢 Kết nối Live'
  },
  en: {
    page_title: "Ăn't — Gamify what you get to eat",
    reroll_title: 'Reroll funny foodie nickname',
    hook: 'Gamify what you get to eat',
    s1_sub: 'End "anything is fine" — <span class="kw-highlight">Filter allergies</span>, <span class="kw-highlight">Pitch dishes</span>, and <span class="kw-highlight">Slash dislikes</span> in 60s!',
    loc_title: 'Search Area (Host Location)',
    loc_gps_btn: 'Share Current Location (GPS)',
    loc_manual_ph: 'Or type area (e.g. District 7, HCMC)...',
    loc_save_btn: 'Save',
    loc_guest_hint: 'Host shares location so everyone gets accurate nearby spots on Google Maps.',
    sim_join: '+ Sim Friend',
    qr_hint: 'Scan QR to join your squad room',
    copy_btn: 'Copy',
    s1_start: 'Squad ready — Start!',
    s1_wait_host: 'Waiting for the Host to start...',
    s1_waiting_more: 'Waiting for more people...',
    s1_waiting_more_sub: "Tell your squad to scan the QR on the Host's screen!", 
    step2_tag: 'STEP 1/3 • SAFETY FILTER',
    s2_title: 'Any <span class="text-[#D92B3A]">ALLERGIES</span> or <span class="text-[#D92B3A]">DISLIKES</span>?',
    s2_desc: 'We automatically filter out conflicting dishes & match your notes next.',
    s2_dropdown_placeholder: 'Select allergies / dislikes...',
    s2_other_label: 'Other (type custom)',
    s2_other_ph: 'e.g. Scallions, cilantro, sesame...',
    s2_notes_title: 'Cravings / Diet Notes',
    s2_notes_ph: 'e.g. Craving soup, no beef, no spicy, vegan...',
    back: 'Back',
    s2_next_skip: 'Next / None ➔',
    step3_tag: 'STEP 2/3 • PITCH YOUR CRAVINGS',
    s3_hero_title: 'Pick at least <span class="text-[#D92B3A]">1 DISH</span> you want!',
    s3_suggestions: 'Smart Picks for You',
    s3_custom_title: 'Or pitch your own dish',
    s3_custom_ph: 'e.g. Ramen, Fried Chicken, Hotpot...',
    s3_upload_img: '📷 Photo',
    add: 'Add',
    s3_done: 'Lock Picks — Next ➔',
    s4_sub: 'Waiting for everyone — auto-advances to Slash Arena!',
    skip_wait: '⚡ Complete Now (Demo)',
    step5_tag: 'STEP 3/3 • SLASH ARENA',
    s5_title: "SLASH dishes you DON'T want!",
    s5_desc: 'Tap SLASH to veto dislikes. Leave at least 1 dish alive!',
    s5_done: 'Done Slashing!',
    s6_sub: 'Calculating remaining HP — auto-opening results!',
    s7_badge: '🏆 FINAL VERDICT',
    s7_ranking_title: 'Top 3 Survivors (Least Slashed)',
    go_to_map: 'Go to Map',
    play_again: '🔄 Play Again',
    view_telemetry: '📊 MVP Analytics',
    view_ranking: '🏆 View Ranking & Map',
    jumpscare_banner: "💥 NO ARGUING — IT'S DECIDED 💥",
    mvp_title: "📊 Ăn't MVP Analytics & Telemetry",
    luna_title: '⚡ ChatGPT-Luna6 Token Optimization',
    luna_raw: 'Raw Prompt',
    luna_opt: "Ăn't Pipeline",
    luna_save: 'Saves ~88.6% token cost per Free session!',
    rt_modal_desc: 'Your Supabase Project is pre-configured. When hosted on HTTPS (GitHub Pages / Netlify), friends scanning the QR join the same live room.',
    rt_connect_btn: '🟢 Connect Live'
  }
};

// =========================================================================
// 3. SUPABASE CONFIG, MULTI-ROOM ISOLATION & DEVICE/IP TELEMETRY
// =========================================================================
const DEFAULT_SUPABASE_URL = 'https://okmrslcfzaamqxvrbqnr.supabase.co';
const DEFAULT_SUPABASE_ANON_KEY = 'sb_publishable_XTBEcjj09buzW89uWOqGaA_U76HU3wQ';

function generateSecureRoomCode() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let out = 'ANT';
  try {
    const arr = new Uint8Array(5);
    crypto.getRandomValues(arr);
    for (let i = 0; i < 5; i++) out += chars[arr[i] % chars.length];
  } catch (e) {
    for (let i = 0; i < 5; i++) out += chars[Math.floor(Math.random() * chars.length)];
  }
  return out;
}

function getRoomInfoFromUrl() {
  try {
    const params = new URLSearchParams(window.location.search);
    const raw = params.get('room');
    if (raw) {
      const clean = raw.trim().toUpperCase().replace(/[^A-Z0-9_-]/g, '').slice(0, 12);
      if (clean.length >= 4) return { code: clean, fromUrl: true };
    }
  } catch (e) {}
  return { code: generateSecureRoomCode(), fromUrl: false };
}

function detectDeviceInfo() {
  const ua = navigator.userAgent || '';
  let os = 'Desktop';
  if (/iPad|iPhone|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)) os = 'iOS';
  else if (/Android/i.test(ua)) os = 'Android';
  let browser = 'Other';
  if (/CriOS|Chrome/i.test(ua) && !/Edg/i.test(ua)) browser = 'Chrome';
  else if (/Safari/i.test(ua) && !/Chrome/i.test(ua)) browser = 'Safari';
  else if (/Edg/i.test(ua)) browser = 'Edge';
  else if (/Firefox/i.test(ua)) browser = 'Firefox';
  return `${os} ${browser}`;
}

function stripVn(str) {
  return (str || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .trim();
}

const URL_ROOM = getRoomInfoFromUrl();

function loadRoomSession(roomCode, fromUrl) {
  const key = 'ant_v8_sess_' + roomCode;
  try {
    const raw = sessionStorage.getItem(key);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && parsed.clientId) return parsed;
    }
  } catch (e) {}
  const fresh = {
    clientId: 'u_' + Math.random().toString(36).slice(2, 10),
    joinedAt: Date.now(),
    isCreator: !fromUrl,
    me: null
  };
  try { sessionStorage.setItem(key, JSON.stringify(fresh)); } catch (e) {}
  if (!fromUrl && (window.location.protocol === 'http:' || window.location.protocol === 'https:')) {
    try {
      const newUrl = window.location.pathname + '?room=' + encodeURIComponent(roomCode);
      window.history.replaceState({}, '', newUrl);
    } catch (e) {}
  }
  return fresh;
}

const ROOM_SESSION = loadRoomSession(URL_ROOM.code, URL_ROOM.fromUrl);

const state = {
  lang: 'vi',
  soundOn: true,
  currentScreen: 1,
  roomCode: URL_ROOM.code,
  isCreator: ROOM_SESSION.isCreator,
  clientId: ROOM_SESSION.clientId,
  joinedAt: ROOM_SESSION.joinedAt,
  deviceLabel: detectDeviceInfo(),
  ipHash: 'local_' + ROOM_SESSION.clientId.slice(2, 6),
  roundId: null,
  hostId: null,
  hostLocation: null, // { type: 'gps'|'text', lat?, lng?, label }
  isLive: false,
  rtStatus: 'connecting',
  supabaseClient: null,
  channel: null,
  presenceGraceMap: {},
  lastRenderedPillsSig: '',
  lastHostPhase: null,
  lastHostPayload: null,
  reconnecting: false,
  gameParticipants: [],
  liveDishSubmissions: {},
  liveSlashSubmissions: {},
  liveDishReadyIds: [],
  liveSlashReadyIds: [],
  resyncTimer: null,
  lobbyDebounceTimer: null,
  me: null,
  participants: [],
  selectedAllergies: new Set(),
  customAllergies: [],
  notes: '',
  myAddedDishes: [],
  uploadedCustomImg: null,
  poolDishes: [],
  mySlashedIds: new Set(),
  finalRanking: [],
  selectedMapDish: null,
  waitTimer: null,
  // MVP Analytics
  sessionStartTime: Date.now(),
  screenEnterTime: Date.now(),
  sectionDwell: { P1: 0, P2: 0, P3: 0, P4: 0, P5: 0, P6: 0, P7: 0 },
  sectionClicks: { P1: 0, P2: 0, P3: 0, P4: 0, P5: 0, P6: 0, P7: 0 },
  remoteTelemetry: {}, // { [clientId]: { ipHash, deviceLabel, staySec, sectionDwell, sectionClicks, totalClicks, slashedCount, poolCount, usedAllergyFilter, addedCustomDish, clickedMap, tokensUsed } }
  events: [],
  usedAllergyFilter: false,
  addedCustomDish: false,
  clickedMap: false,
  popularDishes: {},
  tokensUsedSession: 0,
  tokensSavedSession: 1450
};

const POPULAR_DISHES_KEY = 'ant_v9_popular_dishes';

function loadPopularDishes() {
  try {
    const raw = localStorage.getItem(POPULAR_DISHES_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object') return parsed;
    }
  } catch (e) {}
  return {};
}

function savePopularDishes() {
  try {
    // Keep top 24 highest-scoring dishes to avoid bloating localStorage
    const entries = Object.values(state.popularDishes || {})
      .sort((a, b) => (b.avgHp * 2 + b.rounds * 10) - (a.avgHp * 2 + a.rounds * 10))
      .slice(0, 24);
    const trimmed = {};
    entries.forEach(e => { trimmed[e.id] = e; });
    state.popularDishes = trimmed;
    localStorage.setItem(POPULAR_DISHES_KEY, JSON.stringify(trimmed));
  } catch (e) {}
}

function mergePopularDishes(incoming) {
  if (!incoming || typeof incoming !== 'object') return;
  Object.values(incoming).forEach(item => {
    if (!item || !item.id || !item.vi) return;
    const existing = state.popularDishes[item.id];
    if (!existing || (item.rounds || 0) > (existing.rounds || 0) || (item.updatedAt || 0) > (existing.updatedAt || 0)) {
      state.popularDishes[item.id] = {
        ...item,
        img: item.img || matchAccurateDishImage(item.vi)
      };
    }
  });
  savePopularDishes();
}

function getCompactPopularDishesForSync() {
  const out = {};
  Object.values(state.popularDishes || {})
    .sort((a, b) => (b.avgHp * 2 + b.rounds * 10) - (a.avgHp * 2 + a.rounds * 10))
    .slice(0, 12)
    .forEach(item => {
      const imgSafe = (item.img && item.img.startsWith('data:') && item.img.length > 22000)
        ? matchAccurateDishImage(item.vi)
        : item.img;
      out[item.id] = { ...item, img: imgSafe };
    });
  return out;
}

function recordLeastSlashedDishes(ranking) {
  if (!Array.isArray(ranking) || ranking.length === 0) return;
  ranking.forEach((dish, idx) => {
    // Record dishes that survived well (HP >= 65% or Top 2 least slashed)
    if (dish.hp < 65 && idx >= 2) return;
    const isCatalog = FOOD_CATALOG.some(c => c.id === dish.id);
    const cat = isCatalog ? FOOD_CATALOG.find(c => c.id === dish.id) : null;
    const normId = isCatalog ? dish.id : ('pop_' + stripVn(dish.vi).replace(/[^a-z0-9]+/g, '_').slice(0, 24));
    const prev = state.popularDishes[normId] || {
      id: normId,
      vi: dish.vi,
      en: dish.en || dish.vi,
      img: dish.img || matchAccurateDishImage(dish.vi),
      allergens: cat ? cat.allergens : [],
      tags: cat ? cat.tags : [],
      keywords: cat ? cat.keywords : [stripVn(dish.vi)],
      sfx: cat ? cat.sfx : detectDishSfxType(dish),
      rounds: 0,
      totalHp: 0,
      avgHp: 0,
      wins: 0,
      leastSlashedCount: 0
    };
    prev.rounds += 1;
    prev.totalHp += (dish.hp || 0);
    prev.avgHp = Math.round(prev.totalHp / prev.rounds);
    if (idx === 0) prev.wins += 1;
    if ((dish.totalSlashes || 0) === 0) prev.leastSlashedCount += 1;
    prev.updatedAt = Date.now();
    state.popularDishes[normId] = prev;
  });
  savePopularDishes();
  if (state.isLive && isHost()) {
    broadcastRoomEvent('popular_dishes_sync', { popularDishes: getCompactPopularDishesForSync() });
  }
}

function saveRoomSession() {
  try {
    sessionStorage.setItem('ant_v8_sess_' + state.roomCode, JSON.stringify({
      clientId: state.clientId,
      joinedAt: state.joinedAt,
      isCreator: state.isCreator,
      me: state.me ? { emoji: state.me.emoji, vi: state.me.vi, en: state.me.en } : null
    }));
  } catch (e) {}
}

function trackMyPresence() {
  if (!state.isLive || !state.channel || !state.me) return;
  try {
    state.channel.track({
      id: state.clientId,
      emoji: state.me.emoji,
      vi: state.me.vi,
      en: state.me.en,
      joinedAt: state.joinedAt,
      isCreator: state.isCreator,
      deviceLabel: state.deviceLabel,
      ipHash: state.ipHash
    });
  } catch (e) {}
}

async function fetchPublicIpHash() {
  try {
    const res = await fetch('https://api.ipify.org?format=json', { cache: 'no-store' });
    if (res.ok) {
      const data = await res.json();
      if (data && data.ip) {
        const parts = data.ip.split('.');
        state.ipHash = parts.length === 4 ? `${parts[0]}.${parts[1]}.${parts[2]}.x` : data.ip.slice(0, 12);
        if (state.isLive && state.channel && state.me) trackMyPresence();
      }
    }
  } catch (e) {}
}

let audioCtx = null;
function getAudioCtx() {
  if (!audioCtx) {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (Ctx) audioCtx = new Ctx();
  }
  if (audioCtx && audioCtx.state === 'suspended') audioCtx.resume();
  return audioCtx;
}

function playSound(type) {
  if (!state.soundOn) return;
  try {
    const ctx = getAudioCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    if (type === 'slash') {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(920, now);
      osc.frequency.exponentialRampToValueAtTime(140, now + 0.16);
      gain.gain.setValueAtTime(0.16, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.17);
      osc.connect(gain); gain.connect(ctx.destination);
      osc.start(now); osc.stop(now + 0.18);
    } else if (type === 'pop') {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(520, now);
      osc.frequency.exponentialRampToValueAtTime(760, now + 0.08);
      gain.gain.setValueAtTime(0.1, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
      osc.connect(gain); gain.connect(ctx.destination);
      osc.start(now); osc.stop(now + 0.1);
    } else if (type === 'jumpscare') {
      [392, 523.25, 659.25, 783.99].forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, now + idx * 0.04);
        gain.gain.setValueAtTime(0.14, now + idx * 0.04);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.55);
        osc.connect(gain); gain.connect(ctx.destination);
        osc.start(now + idx * 0.04); osc.stop(now + 0.6);
      });
    }
  } catch (e) {}
}


const DISH_SFX_LABELS = {
  sushi:   { vi: 'Tiếng đầu bếp cắt sushi!', en: 'Sushi Chef Knife Chops!' },
  soup:    { vi: 'Tiếng húp sụp sụp!', en: 'Noodle Slurp SFX!' },
  hotpot:  { vi: 'Tiếng lẩu sôi sùng sục!', en: 'Bubbling Hotpot SFX!' },
  fried:   { vi: 'Tiếng dầu chiên xèo xèo!', en: 'Sizzling Hot Oil SFX!' },
  crunchy: { vi: 'Tiếng cắn giòn rộp rộp!', en: 'Crispy Crunch SFX!' },
  grill:   { vi: 'Tiếng nướng xèo xèo trên than!', en: 'Charcoal Grill Sizzle!' },
  vegan:   { vi: 'Tiếng chuông thanh tịnh & cắt rau!', en: 'Zen Chime & Fresh Chop!' }
};

function detectDishSfxType(dish) {
  if (!dish) return 'soup';
  if (dish.sfx && DISH_SFX_LABELS[dish.sfx]) return dish.sfx;
  const txt = stripVn((dish.vi || '') + ' ' + (dish.en || ''));
  if (/(sushi|sashimi|ca hoi|salmon|maki|roll|nhat|japanese)/.test(txt)) return 'sushi';
  if (/(lau|hotpot|tokbokki|sukiyaki)/.test(txt)) return 'hotpot';
  if (/(pho|bun|hu tieu|banh canh|mi|ramen|udon|soup|canh|chao|noodle)/.test(txt)) return 'soup';
  if (/(ran|chien|fried|ga ran|khoai|tempura|bun dau|xien|ca vien|donut)/.test(txt)) return 'fried';
  if (/(nuong|bbq|com tam|suon|bo ne|steak|grill)/.test(txt)) return 'grill';
  if (/(chay|vegan|vegetarian|salad|rau|nam)/.test(txt)) return 'vegan';
  if (/(banh mi|goi cuon|banh xeo|banh trang|taco|burger|pizza|sandwich|cuon)/.test(txt)) return 'crunchy';
  return 'crunchy';
}

function createNoiseBuffer(ctx, durationSec) {
  const sampleRate = ctx.sampleRate;
  const length = Math.floor(sampleRate * durationSec);
  const buffer = ctx.createBuffer(1, length, sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < length; i++) data[i] = Math.random() * 2 - 1;
  return buffer;
}

function playDishJumpscareSound(dish) {
  const sfxType = detectDishSfxType(dish);
  if (!state.soundOn) return sfxType;
  try {
    const ctx = getAudioCtx();
    if (!ctx) return sfxType;
    const now = ctx.currentTime;

    if (sfxType === 'sushi') {
      // 4 crisp sushi chef knife chops on wooden cutting board + wooden clack
      [0, 0.14, 0.27, 0.40].forEach((offset, idx) => {
        const t0 = now + offset;
        // Sharp blade swish
        const noise = ctx.createBufferSource();
        noise.buffer = createNoiseBuffer(ctx, 0.06);
        const hp = ctx.createBiquadFilter();
        hp.type = 'highpass';
        hp.frequency.setValueAtTime(3200 + idx * 300, t0);
        const ng = ctx.createGain();
        ng.gain.setValueAtTime(0.18, t0);
        ng.gain.exponentialRampToValueAtTime(0.001, t0 + 0.05);
        noise.connect(hp); hp.connect(ng); ng.connect(ctx.destination);
        noise.start(t0); noise.stop(t0 + 0.055);

        // Wooden board "tok!" thud
        const osc = ctx.createOscillator();
        const og = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(290 + (idx % 2) * 35, t0 + 0.015);
        osc.frequency.exponentialRampToValueAtTime(95, t0 + 0.08);
        og.gain.setValueAtTime(0.28, t0 + 0.015);
        og.gain.exponentialRampToValueAtTime(0.001, t0 + 0.09);
        osc.connect(og); og.connect(ctx.destination);
        osc.start(t0 + 0.015); osc.stop(t0 + 0.095);
      });
      // Finishing wooden hyoshigi clack
      const clack = ctx.createOscillator();
      const cg = ctx.createGain();
      clack.type = 'sine';
      clack.frequency.setValueAtTime(1480, now + 0.56);
      clack.frequency.exponentialRampToValueAtTime(1120, now + 0.64);
      cg.gain.setValueAtTime(0.2, now + 0.56);
      cg.gain.exponentialRampToValueAtTime(0.001, now + 0.68);
      clack.connect(cg); cg.connect(ctx.destination);
      clack.start(now + 0.56); clack.stop(now + 0.7);

    } else if (sfxType === 'soup') {
      // Two expressive noodle slurps ("sụp... sụppppp!")
      [0, 0.30].forEach((offset, idx) => {
        const t0 = now + offset;
        const dur = idx === 0 ? 0.24 : 0.42;
        const noise = ctx.createBufferSource();
        noise.buffer = createNoiseBuffer(ctx, dur);
        const bp = ctx.createBiquadFilter();
        bp.type = 'bandpass';
        bp.Q.setValueAtTime(6.5, t0);
        bp.frequency.setValueAtTime(420, t0);
        bp.frequency.exponentialRampToValueAtTime(1950, t0 + dur * 0.85);
        bp.frequency.exponentialRampToValueAtTime(900, t0 + dur);
        const g = ctx.createGain();
        g.gain.setValueAtTime(0.01, t0);
        g.gain.linearRampToValueAtTime(0.32, t0 + dur * 0.45);
        g.gain.exponentialRampToValueAtTime(0.001, t0 + dur);
        noise.connect(bp); bp.connect(g); g.connect(ctx.destination);
        noise.start(t0); noise.stop(t0 + dur);
      });
      // Satisfied liquid lip-smack pop at the end
      const pop = ctx.createOscillator();
      const pg = ctx.createGain();
      pop.type = 'sine';
      pop.frequency.setValueAtTime(320, now + 0.74);
      pop.frequency.exponentialRampToValueAtTime(860, now + 0.81);
      pg.gain.setValueAtTime(0.18, now + 0.74);
      pg.gain.exponentialRampToValueAtTime(0.001, now + 0.84);
      pop.connect(pg); pg.connect(ctx.destination);
      pop.start(now + 0.74); pop.stop(now + 0.85);

    } else if (sfxType === 'hotpot') {
      // Bubbling hotpot boil + steam hiss
      const steam = ctx.createBufferSource();
      steam.buffer = createNoiseBuffer(ctx, 0.9);
      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(1800, now);
      const sg = ctx.createGain();
      sg.gain.setValueAtTime(0.09, now);
      sg.gain.exponentialRampToValueAtTime(0.001, now + 0.9);
      steam.connect(bp); bp.connect(sg); sg.connect(ctx.destination);
      steam.start(now); steam.stop(now + 0.92);

      for (let i = 0; i < 9; i++) {
        const t0 = now + i * 0.085 + Math.random() * 0.03;
        const b = ctx.createOscillator();
        const bg = ctx.createGain();
        b.type = 'sine';
        const f0 = 200 + Math.random() * 240;
        b.frequency.setValueAtTime(f0, t0);
        b.frequency.exponentialRampToValueAtTime(f0 * 2.4, t0 + 0.065);
        bg.gain.setValueAtTime(0.14, t0);
        bg.gain.exponentialRampToValueAtTime(0.001, t0 + 0.07);
        b.connect(bg); bg.connect(ctx.destination);
        b.start(t0); b.stop(t0 + 0.075);
      }

    } else if (sfxType === 'fried') {
      // Hot oil sizzling ("xèo xèo") + random crackle pops
      const sizzle = ctx.createBufferSource();
      sizzle.buffer = createNoiseBuffer(ctx, 0.95);
      const hp = ctx.createBiquadFilter();
      hp.type = 'highpass';
      hp.frequency.setValueAtTime(3600, now);
      const sg = ctx.createGain();
      sg.gain.setValueAtTime(0.24, now);
      sg.gain.exponentialRampToValueAtTime(0.01, now + 0.95);
      sizzle.connect(hp); hp.connect(sg); sg.connect(ctx.destination);
      sizzle.start(now); sizzle.stop(now + 0.96);

      for (let i = 0; i < 16; i++) {
        const t0 = now + Math.random() * 0.82;
        const crack = ctx.createBufferSource();
        crack.buffer = createNoiseBuffer(ctx, 0.02);
        const bp = ctx.createBiquadFilter();
        bp.type = 'bandpass';
        bp.frequency.setValueAtTime(2200 + Math.random() * 3500, t0);
        const cg = ctx.createGain();
        cg.gain.setValueAtTime(0.28, t0);
        cg.gain.exponentialRampToValueAtTime(0.001, t0 + 0.018);
        crack.connect(bp); bp.connect(cg); cg.connect(ctx.destination);
        crack.start(t0); crack.stop(t0 + 0.02);
      }

    } else if (sfxType === 'grill') {
      // Charcoal grill sizzle + warm flame crackle
      const sizzle = ctx.createBufferSource();
      sizzle.buffer = createNoiseBuffer(ctx, 0.9);
      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(2100, now);
      bp.Q.setValueAtTime(0.9, now);
      const sg = ctx.createGain();
      sg.gain.setValueAtTime(0.25, now);
      sg.gain.exponentialRampToValueAtTime(0.008, now + 0.9);
      sizzle.connect(bp); bp.connect(sg); sg.connect(ctx.destination);
      sizzle.start(now); sizzle.stop(now + 0.92);

      for (let i = 0; i < 10; i++) {
        const t0 = now + Math.random() * 0.75;
        const pop = ctx.createOscillator();
        const pg = ctx.createGain();
        pop.type = 'square';
        pop.frequency.setValueAtTime(900 + Math.random() * 1400, t0);
        pg.gain.setValueAtTime(0.06, t0);
        pg.gain.exponentialRampToValueAtTime(0.001, t0 + 0.02);
        pop.connect(pg); pg.connect(ctx.destination);
        pop.start(t0); pop.stop(t0 + 0.025);
      }

    } else if (sfxType === 'vegan') {
      // Clean Zen bell chime + crisp veggie chop
      [528, 1056].forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now);
        g.gain.setValueAtTime(idx === 0 ? 0.18 : 0.08, now);
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.85);
        osc.connect(g); g.connect(ctx.destination);
        osc.start(now); osc.stop(now + 0.88);
      });
      const chop = ctx.createBufferSource();
      chop.buffer = createNoiseBuffer(ctx, 0.05);
      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(1600, now + 0.25);
      const cg = ctx.createGain();
      cg.gain.setValueAtTime(0.22, now + 0.25);
      cg.gain.exponentialRampToValueAtTime(0.001, now + 0.30);
      chop.connect(bp); bp.connect(cg); cg.connect(ctx.destination);
      chop.start(now + 0.25); chop.stop(now + 0.31);

    } else {
      // Crunchy bite ("rộp rộp rộp!")
      [0, 0.19, 0.38].forEach((offset) => {
        const t0 = now + offset;
        const bite = ctx.createBufferSource();
        bite.buffer = createNoiseBuffer(ctx, 0.13);
        const bp = ctx.createBiquadFilter();
        bp.type = 'bandpass';
        bp.frequency.setValueAtTime(1500, t0);
        bp.frequency.exponentialRampToValueAtTime(3400, t0 + 0.06);
        bp.frequency.exponentialRampToValueAtTime(950, t0 + 0.12);
        const g = ctx.createGain();
        g.gain.setValueAtTime(0.32, t0);
        g.gain.exponentialRampToValueAtTime(0.001, t0 + 0.125);
        bite.connect(bp); bp.connect(g); g.connect(ctx.destination);
        bite.start(t0); bite.stop(t0 + 0.13);
      });
    }

    // Subtle celebratory sparkle chord underneath
    [523.25, 659.25, 783.99].forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now + 0.05 + idx * 0.04);
      gain.gain.setValueAtTime(0.07, now + 0.05 + idx * 0.04);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.45);
      osc.connect(gain); gain.connect(ctx.destination);
      osc.start(now + 0.05 + idx * 0.04); osc.stop(now + 0.48);
    });
  } catch (e) {}
  return sfxType;
}

function trackEvent(eventName, meta = {}) {
  const secKey = `P${state.currentScreen}`;
  if (state.sectionClicks[secKey] !== undefined) state.sectionClicks[secKey]++;
  const entry = {
    ts: new Date().toLocaleTimeString('vi-VN', { hour12: false }),
    screen: secKey,
    event: eventName,
    meta
  };
  state.events.unshift(entry);
  if (state.events.length > 120) state.events.pop();
  const mvpEl = document.getElementById('mvpModal');
  if (mvpEl && !mvpEl.classList.contains('hidden')) renderTelemetry();
}

function buildMyTelemetrySnapshot() {
  const now = Date.now();
  const curKey = `P${state.currentScreen}`;
  const curElapsed = Math.max(0, (now - state.screenEnterTime) / 1000);
  const dwellCopy = { ...state.sectionDwell };
  dwellCopy[curKey] = Number(((dwellCopy[curKey] || 0) + curElapsed).toFixed(1));
  const totalClicks = Object.values(state.sectionClicks).reduce((a, b) => a + b, 0);
  return {
    clientId: state.clientId,
    ipHash: state.ipHash,
    deviceLabel: state.deviceLabel,
    staySec: Math.max(1, Math.round((now - state.sessionStartTime) / 1000)),
    sectionDwell: dwellCopy,
    sectionClicks: { ...state.sectionClicks },
    totalClicks,
    slashedCount: state.mySlashedIds.size,
    poolCount: state.poolDishes.length,
    usedAllergyFilter: state.usedAllergyFilter,
    addedCustomDish: state.addedCustomDish,
    clickedMap: state.clickedMap,
    tokensUsed: state.tokensUsedSession
  };
}

function broadcastMyTelemetry() {
  if (!state.isLive || !state.channel) return;
  broadcastRoomEvent('telemetry_ping', buildMyTelemetrySnapshot());
}

function showToast(msg) {
  const bar = document.getElementById('toastBar');
  bar.textContent = msg;
  bar.classList.add('show');
  clearTimeout(bar._t);
  bar._t = setTimeout(() => bar.classList.remove('show'), 2200);
}

function t(key) { return (I18N[state.lang] && I18N[state.lang][key]) || key; }
function dishName(dish) { return state.lang === 'vi' ? dish.vi : (dish.en || dish.vi); }
function memberName(m) { return state.lang === 'vi' ? m.vi : m.en; }

// =========================================================================
// 4. QR CODE RENDERER
// =========================================================================
function getRoomShareUrl() {
  try {
    if (window.location.protocol === 'http:' || window.location.protocol === 'https:') {
      return `${window.location.origin}${window.location.pathname}?room=${encodeURIComponent(state.roomCode)}`;
    }
  } catch (e) {}
  return `https://ant-eat.app/?room=${encodeURIComponent(state.roomCode)}`;
}

let lastRenderedQrText = '';
function drawRoomQR(text) {
  const container = document.getElementById('roomQrContainer');
  if (!container) return;
  if (lastRenderedQrText === text && container.children.length > 0) return;
  lastRenderedQrText = text;
  container.innerHTML = '';

  const img = document.createElement('img');
  img.id = 'roomQrImg';
  img.alt = 'Room QR Code';
  img.width = 164;
  img.height = 164;
  img.className = 'w-[164px] h-[164px] block rounded-lg';
  img.referrerPolicy = 'no-referrer';
  const encoded = encodeURIComponent(text);
  img.src = `https://api.qrserver.com/v1/create-qr-code/?size=220x220&margin=6&color=221814&bgcolor=ffffff&data=${encoded}`;
  img.onerror = () => {
    if (!img.dataset.qrFb) {
      img.dataset.qrFb = '1';
      img.src = `https://quickchart.io/qr?size=220&margin=2&dark=221814&light=ffffff&text=${encoded}`;
    }
  };
  container.appendChild(img);
}

// =========================================================================
// 4.5 SUPABASE REALTIME ENGINE (MULTI-ROOM ISOLATED + HOST-AUTHORITATIVE)
// =========================================================================
function updateRealtimeBadge() {
  const btn = document.getElementById('realtimeStatusBadge');
  if (!btn) return;
  if (state.rtStatus === 'live') {
    btn.textContent = '🟢 Live Realtime';
    btn.style.background = '#BBF7D0';
    btn.style.color = '#14532D';
  } else if (state.rtStatus === 'connecting') {
    btn.textContent = '🟡 Connecting...';
    btn.style.background = '#FEF08A';
    btn.style.color = '#221814';
  } else if (state.rtStatus === 'error') {
    btn.textContent = '🔴 Offline (Demo)';
    btn.style.background = '#FECACA';
    btn.style.color = '#7F1D1D';
  } else {
    btn.textContent = '🟠 Demo Mode';
    btn.style.background = '#FAF6EC';
    btn.style.color = '#221814';
  }
}

function getSupabaseCreds() {
  let url = DEFAULT_SUPABASE_URL;
  let key = DEFAULT_SUPABASE_ANON_KEY;
  try {
    const savedUrl = localStorage.getItem('ant_sb_url');
    const savedKey = localStorage.getItem('ant_sb_key');
    if (savedUrl && savedKey) { url = savedUrl; key = savedKey; }
  } catch (e) {}
  return { url: (url || '').trim(), key: (key || '').trim() };
}

function serializeDishesForBroadcast(dishes) {
  return (dishes || []).map(d => {
    const isCatalog = FOOD_CATALOG.some(c => c.id === d.id);
    if (isCatalog) return { id: d.id, isCatalog: true };
    return { id: d.id, isCatalog: false, vi: d.vi, en: d.en || d.vi, img: d.img };
  });
}

function hydrateDishesFromBroadcast(items) {
  return (items || []).map(d => {
    if (d.isCatalog) {
      const found = FOOD_CATALOG.find(c => c.id === d.id);
      if (found) return { ...found };
    }
    return {
      id: d.id,
      vi: d.vi || 'Món lạ',
      en: d.en || d.vi || 'Dish',
      img: d.img || matchAccurateDishImage(d.vi || '')
    };
  });
}

function serializeRankingForBroadcast(ranking) {
  return (ranking || []).map(d => {
    const isCatalog = FOOD_CATALOG.some(c => c.id === d.id);
    if (isCatalog) return { id: d.id, isCatalog: true, totalSlashes: d.totalSlashes, hp: d.hp };
    return { id: d.id, isCatalog: false, vi: d.vi, en: d.en || d.vi, img: d.img, totalSlashes: d.totalSlashes, hp: d.hp };
  });
}

function hydrateRankingFromBroadcast(items) {
  return (items || []).map(d => {
    const base = hydrateDishesFromBroadcast([d])[0];
    return { ...base, totalSlashes: d.totalSlashes || 0, hp: typeof d.hp === 'number' ? d.hp : 100 };
  });
}

function broadcastRoomEvent(eventName, payload = {}) {
  if (!state.isLive || !state.channel) return;
  try {
    state.channel.send({
      type: 'broadcast',
      event: eventName,
      payload: { ...payload, roomCode: state.roomCode, senderId: state.clientId, ts: Date.now() }
    });
  } catch (e) {
    console.warn('Broadcast failed:', e);
  }
}

function getActiveRoster() {
  if (state.isLive && state.gameParticipants && state.gameParticipants.length > 0) {
    return state.gameParticipants;
  }
  return state.participants;
}

function pickUniqueFoodieName(takenViSet) {
  const available = FUNNY_FOODIE_NAMES.filter(n => !takenViSet.has(n.vi));
  if (available.length > 0) {
    return available[Math.floor(Math.random() * available.length)];
  }
  const base = FUNNY_FOODIE_NAMES[Math.floor(Math.random() * FUNNY_FOODIE_NAMES.length)];
  let n = 2;
  while (takenViSet.has(`${base.vi} #${n}`)) n++;
  return { emoji: base.emoji, vi: `${base.vi} #${n}`, en: `${base.en} #${n}` };
}

function syncPresenceParticipants() {
  if (!state.channel) return;
  const now = Date.now();
  const pState = state.channel.presenceState();
  const activeIds = new Set();

  Object.keys(pState).forEach(key => {
    const metas = pState[key];
    if (metas && metas.length > 0) {
      const m = metas[metas.length - 1];
      const pid = m.id || key;
      activeIds.add(pid);
      state.presenceGraceMap[pid] = {
        lastSeen: now,
        member: {
          id: pid,
          emoji: m.emoji || '🍜',
          vi: m.vi || 'Foodie Ẩn Danh',
          en: m.en || 'Mystery Foodie',
          joinedAt: m.joinedAt || 0,
          isCreator: !!m.isCreator,
          deviceLabel: m.deviceLabel || 'Mobile',
          ipHash: m.ipHash || ('p_' + pid.slice(2, 6)),
          isMe: pid === state.clientId
        }
      };
    }
  });

  // 25-second Presence grace window prevents iOS Safari tab sleep from flickering player count
  const GRACE_MS = 25000;
  const list = [];
  Object.keys(state.presenceGraceMap).forEach(pid => {
    const entry = state.presenceGraceMap[pid];
    if (activeIds.has(pid) || (now - entry.lastSeen) < GRACE_MS || pid === state.clientId) {
      list.push(entry.member);
    } else {
      delete state.presenceGraceMap[pid];
    }
  });

  if (list.length > 0) {
    list.sort((a, b) => (b.isCreator ? 1 : 0) - (a.isCreator ? 1 : 0) || a.joinedAt - b.joinedAt || a.id.localeCompare(b.id));

    // Prevent duplicate foodie names automatically
    const myIdx = list.findIndex(p => p.id === state.clientId);
    if (myIdx > 0 && state.me) {
      const earlierNames = new Set(list.slice(0, myIdx).map(p => p.vi));
      if (earlierNames.has(state.me.vi)) {
        const allTaken = new Set(list.map(p => p.vi));
        const unique = pickUniqueFoodieName(allTaken);
        state.me.emoji = unique.emoji;
        state.me.vi = unique.vi;
        state.me.en = unique.en;
        list[myIdx].emoji = unique.emoji;
        list[myIdx].vi = unique.vi;
        list[myIdx].en = unique.en;
        saveRoomSession();
        document.getElementById('userAvatarEmoji').textContent = state.me.emoji;
        document.getElementById('userNicknameLabel').textContent = memberName(state.me);
        trackMyPresence();
      }
    }

    state.participants = list;

    // Debounce Screen 1 re-render by 220ms so rapid joins don't flicker count
    if (state.currentScreen === 1) {
      clearTimeout(state.lobbyDebounceTimer);
      state.lobbyDebounceTimer = setTimeout(() => {
        if (state.currentScreen === 1) renderScreen1();
      }, 220);
    }
    if (state.currentScreen === 4) refreshLiveWaitingUI(4);
    if (state.currentScreen === 6) refreshLiveWaitingUI(6);
  }
}

function disconnectSupabase(switchToDemo = false) {
  if (state.resyncTimer) { clearInterval(state.resyncTimer); state.resyncTimer = null; }
  if (state.channel && state.supabaseClient) {
    try { state.supabaseClient.removeChannel(state.channel); } catch (e) {}
  }
  state.channel = null;
  state.isLive = false;
  if (switchToDemo) {
    state.rtStatus = 'demo';
    state.gameParticipants = [];
    state.roundId = null;
    state.hostId = null;
    initParticipants(true);
    updateRealtimeBadge();
    renderScreen1();
  }
}

function hostCheckAndAdvance(phaseScreen) {
  if (!state.isLive || !isHost()) return;
  const roster = getActiveRoster();
  const total = Math.max(1, roster.length);

  if (phaseScreen === 4) {
    const readyIds = Object.keys(state.liveDishSubmissions);
    state.liveDishReadyIds = readyIds;
    broadcastRoomEvent('progress_sync', { roundId: state.roundId, phase: 4, readyIds });
    const doneCount = roster.filter(p => readyIds.includes(p.id)).length;
    if (doneCount >= total && state.currentScreen <= 4) {
      clearTimeout(state._liveAdvanceTimeout);
      state._liveAdvanceTimeout = setTimeout(() => {
        if (!isHost() || state.currentScreen > 4) return;
        buildAggregatedDishPool();
        const payload = {
          roundId: state.roundId,
          poolDishes: serializeDishesForBroadcast(state.poolDishes)
        };
        state.lastHostPhase = 'phase_slash';
        state.lastHostPayload = payload;
        broadcastRoomEvent('phase_slash', payload);
      }, 350);
    }
  } else if (phaseScreen === 6) {
    const readyIds = Object.keys(state.liveSlashSubmissions);
    state.liveSlashReadyIds = readyIds;
    broadcastRoomEvent('progress_sync', { roundId: state.roundId, phase: 6, readyIds });
    const doneCount = roster.filter(p => readyIds.includes(p.id)).length;
    if (doneCount >= total && state.currentScreen <= 6) {
      clearTimeout(state._liveAdvanceTimeout);
      state._liveAdvanceTimeout = setTimeout(() => {
        if (!isHost() || state.currentScreen > 6) return;
        computeFinalRanking();
        const payload = {
          roundId: state.roundId,
          finalRanking: serializeRankingForBroadcast(state.finalRanking)
        };
        state.lastHostPhase = 'phase_results';
        state.lastHostPayload = payload;
        broadcastRoomEvent('phase_results', payload);
      }, 350);
    }
  }
}

function connectSupabaseRealtime(customUrl, customKey) {
  const creds = (customUrl && customKey) ? { url: customUrl, key: customKey } : getSupabaseCreds();
  if (!creds.url || !creds.key || typeof window.supabase === 'undefined') {
    state.isLive = false;
    state.rtStatus = 'demo';
    updateRealtimeBadge();
    return;
  }

  disconnectSupabase(false);
  state.rtStatus = 'connecting';
  updateRealtimeBadge();

  try {
    state.supabaseClient = window.supabase.createClient(creds.url, creds.key);
    const channelName = `ant-room-v8-${state.roomCode}`;
    const ch = state.supabaseClient.channel(channelName, {
      config: {
        broadcast: { self: true },
        presence: { key: state.clientId }
      }
    });

    const isSameRoom = (payload) => !payload || !payload.roomCode || payload.roomCode === state.roomCode;

    ch.on('presence', { event: 'sync' }, () => {
      syncPresenceParticipants();
    });

    // Host location update
    ch.on('broadcast', { event: 'host_location' }, ({ payload }) => {
      if (!isSameRoom(payload) || !payload || !payload.location) return;
      state.hostLocation = payload.location;
      updateLocationUI();
      if (state.currentScreen === 7 && state.selectedMapDish) updateMapTarget(state.selectedMapDish);
    });

    // 1. Host starts the round with locked roster, roundId, and hostLocation
    ch.on('broadcast', { event: 'start_game' }, ({ payload }) => {
      if (!isSameRoom(payload) || !payload || !payload.roundId) return;
      if (state.roundId === payload.roundId && state.currentScreen >= 2) return;
      state.roundId = payload.roundId;
      state.hostId = payload.hostId || null;
      if (payload.hostLocation) state.hostLocation = payload.hostLocation;
      if (payload.popularDishes) mergePopularDishes(payload.popularDishes);
      state.gameParticipants = Array.isArray(payload.roster) && payload.roster.length > 0
        ? payload.roster.map(p => ({ ...p, isMe: p.id === state.clientId }))
        : [...state.participants];
      state.liveDishSubmissions = {};
      state.liveSlashSubmissions = {};
      state.liveDishReadyIds = [];
      state.liveSlashReadyIds = [];
      state.myAddedDishes = [];
      state.poolDishes = [];
      state.mySlashedIds.clear();
      state.finalRanking = [];
      if (state.currentScreen === 1) {
        playSound('pop');
        goToScreen(2);
      }
    });

    // 2. Player submits dishes -> Host collects ALL dishes & broadcasts progress_sync
    ch.on('broadcast', { event: 'submit_dishes' }, ({ payload }) => {
      if (!isSameRoom(payload) || !payload || !payload.clientId) return;
      if (state.roundId && payload.roundId && payload.roundId !== state.roundId) return;
      const alreadyHad = !!state.liveDishSubmissions[payload.clientId];
      state.liveDishSubmissions[payload.clientId] = hydrateDishesFromBroadcast(payload.dishes);
      if (!state.liveDishReadyIds.includes(payload.clientId)) {
        state.liveDishReadyIds.push(payload.clientId);
      }
      if (isHost()) hostCheckAndAdvance(4);
      if (state.currentScreen === 4) {
        if (!alreadyHad) playSound('pop');
        refreshLiveWaitingUI(4);
      }
    });

    // 3. Player submits slashes -> Host collects & broadcasts progress_sync
    ch.on('broadcast', { event: 'submit_slashes' }, ({ payload }) => {
      if (!isSameRoom(payload) || !payload || !payload.clientId) return;
      if (state.roundId && payload.roundId && payload.roundId !== state.roundId) return;
      const alreadyHad = !!state.liveSlashSubmissions[payload.clientId];
      state.liveSlashSubmissions[payload.clientId] = Array.isArray(payload.slashedIds) ? payload.slashedIds : [];
      if (!state.liveSlashReadyIds.includes(payload.clientId)) {
        state.liveSlashReadyIds.push(payload.clientId);
      }
      if (isHost()) hostCheckAndAdvance(6);
      if (state.currentScreen === 6) {
        if (!alreadyHad) playSound('pop');
        refreshLiveWaitingUI(6);
      }
    });

    // 4. Waiting room progress sync
    ch.on('broadcast', { event: 'progress_sync' }, ({ payload }) => {
      if (!isSameRoom(payload) || !payload || (state.roundId && payload.roundId !== state.roundId)) return;
      if (payload.phase === 4 && Array.isArray(payload.readyIds)) {
        state.liveDishReadyIds = payload.readyIds;
        if (state.currentScreen === 4) refreshLiveWaitingUI(4);
      } else if (payload.phase === 6 && Array.isArray(payload.readyIds)) {
        state.liveSlashReadyIds = payload.readyIds;
        if (state.currentScreen === 6) refreshLiveWaitingUI(6);
      }
    });

    // 5. Canonical dish pool -> ALL players enter Screen 5 together
    ch.on('broadcast', { event: 'phase_slash' }, ({ payload }) => {
      if (!isSameRoom(payload) || !payload || (state.roundId && payload.roundId !== state.roundId)) return;
      if (state.currentScreen >= 5) return;
      state.poolDishes = hydrateDishesFromBroadcast(payload.poolDishes);
      state.mySlashedIds = new Set();
      playSound('pop');
      goToScreen(5);
    });

    // 6. Canonical final ranking -> ALL players enter Screen 7 together
    ch.on('broadcast', { event: 'phase_results' }, ({ payload }) => {
      if (!isSameRoom(payload) || !payload || (state.roundId && payload.roundId !== state.roundId)) return;
      if (state.currentScreen >= 7) return;
      state.finalRanking = hydrateRankingFromBroadcast(payload.finalRanking);
      state.selectedMapDish = state.finalRanking[0] || null;
      recordLeastSlashedDishes(state.finalRanking);
      goToScreen(7);
    });

    // 6.5 Sync request for waking / late-reconnecting iOS & Android clients
    ch.on('broadcast', { event: 'sync_request' }, ({ payload }) => {
      if (!isSameRoom(payload) || !isHost()) return;
      if (payload && payload.senderId === state.clientId) return;
      if (state.hostLocation) broadcastRoomEvent('host_location', { location: state.hostLocation });
      if (Object.keys(state.popularDishes || {}).length > 0) {
        broadcastRoomEvent('popular_dishes_sync', { popularDishes: getCompactPopularDishesForSync() });
      }
      if (state.roundId && state.lastHostPhase && state.lastHostPayload) {
        broadcastRoomEvent(state.lastHostPhase, state.lastHostPayload);
        if (state.currentScreen === 4 && state.liveDishReadyIds.length > 0) {
          broadcastRoomEvent('progress_sync', { roundId: state.roundId, phase: 4, readyIds: state.liveDishReadyIds });
        } else if (state.currentScreen === 6 && state.liveSlashReadyIds.length > 0) {
          broadcastRoomEvent('progress_sync', { roundId: state.roundId, phase: 6, readyIds: state.liveSlashReadyIds });
        }
      }
    });

    // 6.7 Popular least-slashed dishes sync across players
    ch.on('broadcast', { event: 'popular_dishes_sync' }, ({ payload }) => {
      if (!isSameRoom(payload) || !payload || !payload.popularDishes) return;
      mergePopularDishes(payload.popularDishes);
      if (state.currentScreen === 3) renderScreen3();
    });

    // 6.8 Telemetry aggregation across room
    ch.on('broadcast', { event: 'telemetry_ping' }, ({ payload }) => {
      if (!isSameRoom(payload) || !payload || !payload.clientId) return;
      state.remoteTelemetry[payload.clientId] = payload;
      const mvpEl = document.getElementById('mvpModal');
      if (mvpEl && !mvpEl.classList.contains('hidden')) renderTelemetry();
    });

    ch.on('broadcast', { event: 'telemetry_request' }, ({ payload }) => {
      if (!isSameRoom(payload)) return;
      if (payload && payload.senderId === state.clientId) return;
      broadcastMyTelemetry();
    });

    // 7. Host resets room for a new round
    ch.on('broadcast', { event: 'play_again' }, ({ payload }) => {
      if (!isSameRoom(payload)) return;
      state.lastHostPhase = null;
      state.lastHostPayload = null;
      state.roundId = null;
      state.gameParticipants = [];
      state.selectedAllergies.clear();
      state.customAllergies = [];
      state.notes = '';
      state.myAddedDishes = [];
      state.poolDishes = [];
      state.mySlashedIds.clear();
      state.finalRanking = [];
      state.liveDishSubmissions = {};
      state.liveSlashSubmissions = {};
      state.liveDishReadyIds = [];
      state.liveSlashReadyIds = [];
      const notesEl = document.getElementById('dietaryNotesInput');
      if (notesEl) notesEl.value = '';
      const jModal = document.getElementById('jumpscareModal');
      if (jModal) jModal.classList.add('hidden');
      if (state.currentScreen !== 1) goToScreen(1);
    });

    ch.subscribe(async (status) => {
      if (status === 'SUBSCRIBED') {
        state.isLive = true;
        state.rtStatus = 'live';
        updateRealtimeBadge();
        trackMyPresence();
        if (state.roundId || !state.isCreator) {
          broadcastRoomEvent('sync_request', { clientId: state.clientId });
        }
        broadcastMyTelemetry();
        trackEvent('supabase_realtime_connected', { room: state.roomCode });
      } else if (status === 'CHANNEL_ERROR' || status === 'TIMED_OUT' || status === 'CLOSED') {
        state.rtStatus = 'connecting';
        updateRealtimeBadge();
        if (!state.reconnecting && document.visibilityState === 'visible') {
          state.reconnecting = true;
          setTimeout(() => {
            state.reconnecting = false;
            if (state.rtStatus !== 'live' && state.rtStatus !== 'demo') {
              connectSupabaseRealtime();
            }
          }, 2500);
        }
      }
    });

    state.channel = ch;
  } catch (e) {
    console.warn('Supabase init error:', e);
    state.isLive = false;
    state.rtStatus = 'error';
    updateRealtimeBadge();
  }
}

// =========================================================================
// 5. NAVIGATION & SCREEN RENDERING
// =========================================================================
function goToScreen(num) {
  const now = Date.now();
  const dwellSec = Math.max(0.5, (now - state.screenEnterTime) / 1000);
  const prevKey = `P${state.currentScreen}`;
  if (state.currentScreen !== num) {
    state.sectionDwell[prevKey] = Number(((state.sectionDwell[prevKey] || 0) + dwellSec).toFixed(1));
    trackEvent('screen_transition', { from: prevKey, to: `P${num}`, dwell_s: Number(dwellSec.toFixed(1)) });
  }
  state.screenEnterTime = now;
  state.currentScreen = num;

  if (state.waitTimer) { clearInterval(state.waitTimer); state.waitTimer = null; }
  if (state.resyncTimer) { clearInterval(state.resyncTimer); state.resyncTimer = null; }

  document.querySelectorAll('.screen-container').forEach(el => el.classList.remove('active'));
  const target = document.getElementById(`screen-${num}`);
  if (target) target.classList.add('active');

  document.querySelectorAll('[data-step-dot]').forEach(dot => {
    const step = Number(dot.getAttribute('data-step-dot'));
    dot.style.background = step < num ? 'var(--accent)' : (step === num ? 'var(--ink)' : '#FAF6EC');
  });

  window.scrollTo(0, 0);
  broadcastMyTelemetry();

  if (num === 1) renderScreen1();
  if (num === 2) renderScreen2();
  if (num === 3) renderScreen3();
  if (num === 4) startWaitingRoom(4);
  if (num === 5) renderScreen5();
  if (num === 6) startWaitingRoom(6);
  if (num === 7) renderScreen7(true);
}

function applyTranslations() {
  document.documentElement.lang = state.lang;
  document.title = t('page_title');

  document.querySelectorAll('[data-i18n]').forEach(el => {
    el.textContent = t(el.getAttribute('data-i18n'));
  });
  document.querySelectorAll('[data-i18n-html]').forEach(el => {
    el.innerHTML = t(el.getAttribute('data-i18n-html'));
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    el.setAttribute('placeholder', t(el.getAttribute('data-i18n-placeholder')));
  });
  document.querySelectorAll('[data-i18n-title]').forEach(el => {
    el.setAttribute('title', t(el.getAttribute('data-i18n-title')));
  });

  document.getElementById('langToggleBtn').textContent = state.lang === 'vi' ? 'VI 🇻🇳' : 'EN 🇬🇧';
  document.getElementById('userAvatarEmoji').textContent = state.me.emoji;
  document.getElementById('userNicknameLabel').textContent = memberName(state.me);

  if (state.currentScreen === 1) renderScreen1();
  if (state.currentScreen === 2) renderScreen2();
  if (state.currentScreen === 3) renderScreen3();
  if (state.currentScreen === 4 && state.isLive) refreshLiveWaitingUI(4);
  if (state.currentScreen === 5) renderScreen5();
  if (state.currentScreen === 6 && state.isLive) refreshLiveWaitingUI(6);
  if (state.currentScreen === 7) renderScreen7(false);
}

function isHost() {
  if (!state.isLive) return true;
  if (state.roundId && state.hostId) return state.hostId === state.clientId;
  if (!state.participants || state.participants.length === 0) return state.isCreator;
  return state.participants[0].id === state.clientId;
}

function updateLocationUI() {
  const hostNow = isHost();
  const controls = document.getElementById('hostLocationControls');
  const guestHint = document.getElementById('guestLocationHint');
  const badge = document.getElementById('roomLocationStatusBadge');
  if (controls) controls.classList.toggle('hidden', !hostNow);
  if (guestHint) guestHint.classList.toggle('hidden', hostNow);
  if (badge) {
    if (state.hostLocation && state.hostLocation.label) {
      badge.textContent = '✓ ' + state.hostLocation.label;
      badge.style.background = '#E4F1C3';
    } else {
      badge.textContent = state.lang === 'vi' ? 'Chưa chọn' : 'Not set';
      badge.style.background = '#FAF6EC';
    }
  }
}

// --- SCREEN 1 ---
function renderScreen1() {
  const count = state.participants.length;
  const hostNow = isHost();
  document.getElementById('roomCodeBadge').textContent = `ROOM #${state.roomCode}`;
  const url = getRoomShareUrl();
  document.getElementById('roomLinkText').textContent = url;
  if (hostNow) drawRoomQR(url);
  updateRealtimeBadge();
  updateLocationUI();

  const hostQrSection = document.getElementById('hostQrSection');
  const guestWaitCard = document.getElementById('guestWaitingMoreCard');
  if (hostQrSection) hostQrSection.classList.toggle('hidden', !hostNow);
  if (guestWaitCard) guestWaitCard.classList.toggle('hidden', hostNow);

  const simBtn = document.getElementById('simJoinBtn');
  if (simBtn) {
    simBtn.classList.toggle('hidden', state.isLive && !hostNow);
    simBtn.textContent = state.isLive
      ? (state.lang === 'vi' ? '🔗 Mời bạn' : '🔗 Invite')
      : t('sim_join');
  }

  document.getElementById('participantCountHeading').textContent =
    state.lang === 'vi' ? `Đã có ${count} người tham gia` : `${count} foodies in the room`;

  const pillsSig = state.lang + '|' + state.participants.map((p, idx) => `${idx}:${p.id}:${p.emoji}:${p.vi}:${p.en}`).join(',');
  if (state.lastRenderedPillsSig !== pillsSig) {
    state.lastRenderedPillsSig = pillsSig;
    const container = document.getElementById('participantPills');
    container.innerHTML = '';
    state.participants.forEach((p, idx) => {
      const bg = PILL_COLORS[idx % PILL_COLORS.length];
      const textColor = (bg === '#D92B3A' || bg === '#F26E38') ? '#FFFFFF' : '#221814';
      const pill = document.createElement('span');
      pill.className = 'neo-pill px-3 py-1.5 text-xs inline-flex items-center gap-1';
      pill.style.background = bg;
      pill.style.color = textColor;
      const hostTag = idx === 0 ? '👑 ' : '';
      const youTag = p.isMe ? (state.lang === 'vi' ? ' (Bạn)' : ' (You)') : '';
      pill.textContent = `${hostTag}${p.emoji} ${memberName(p)}${youTag}`;
      container.appendChild(pill);
    });
  }

  const startBtn = document.getElementById('startRoomBtn');
  const waitBanner = document.getElementById('guestWaitingHostBanner');
  if (startBtn) startBtn.classList.toggle('hidden', !hostNow);
  if (waitBanner) waitBanner.classList.toggle('hidden', hostNow);
}

// --- SCREEN 2 ---
function renderScreen2() {
  const s2Back = document.getElementById('s2BackBtn');
  if (s2Back) s2Back.classList.toggle('hidden', state.isLive);

  const grid = document.getElementById('allergyOptionsGrid');
  grid.innerHTML = '';
  ALLERGY_OPTIONS.forEach(opt => {
    const checked = state.selectedAllergies.has(opt.id);
    const label = document.createElement('label');
    label.className = 'flex items-center gap-2 p-2.5 rounded-xl border-2 border-[#221814] cursor-pointer text-sm font-extrabold transition-colors ' + (checked ? 'bg-[#FFD23F]' : 'bg-[#FAF6EC]');
    label.innerHTML = `<input type="checkbox" class="w-4 h-4 accent-[#D92B3A]" ${checked ? 'checked' : ''} data-allergy-id="${opt.id}" /><span>${state.lang === 'vi' ? opt.vi : opt.en}</span>`;
    label.querySelector('input').addEventListener('change', (e) => {
      playSound('pop');
      if (e.target.checked) {
        state.selectedAllergies.add(opt.id);
        state.usedAllergyFilter = true;
      } else {
        state.selectedAllergies.delete(opt.id);
      }
      trackEvent('toggle_allergy', { allergy: opt.id, selected: e.target.checked });
      renderScreen2();
    });
    grid.appendChild(label);
  });

  const tagsWrap = document.getElementById('selectedAllergyTags');
  tagsWrap.innerHTML = '';
  const allChosen = [
    ...Array.from(state.selectedAllergies).map(id => {
      const found = ALLERGY_OPTIONS.find(o => o.id === id);
      return { key: id, type: 'std', label: found ? (state.lang === 'vi' ? found.vi : found.en) : id };
    }),
    ...state.customAllergies.map((txt, i) => ({ key: i, type: 'custom', label: txt }))
  ];

  allChosen.forEach(item => {
    const chip = document.createElement('span');
    chip.className = 'neo-pill px-3 py-1 text-xs bg-[#D92B3A] text-white inline-flex items-center gap-1.5';
    chip.innerHTML = `<span>${item.label}</span><button type="button" class="font-black">×</button>`;
    chip.querySelector('button').addEventListener('click', () => {
      if (item.type === 'std') state.selectedAllergies.delete(item.key);
      else state.customAllergies.splice(item.key, 1);
      renderScreen2();
    });
    tagsWrap.appendChild(chip);
  });

  const ddLabel = document.getElementById('allergyDropdownLabel');
  const nextLabel = document.getElementById('s2NextBtnLabel');
  if (allChosen.length === 0) {
    ddLabel.textContent = t('s2_dropdown_placeholder');
    nextLabel.textContent = t('s2_next_skip');
  } else {
    ddLabel.textContent = state.lang === 'vi'
      ? `Đã chọn ${allChosen.length} mục dị ứng/kiêng`
      : `${allChosen.length} restriction(s) selected`;
    nextLabel.textContent = state.lang === 'vi'
      ? `Đi tiếp (${allChosen.length} mục) ➔`
      : `Continue (${allChosen.length}) ➔`;
  }
}

// --- SCREEN 3: STRICT ALLERGY + NOTE FILTERING ---
function matchAccurateDishImage(text) {
  const normalized = stripVn(text);
  if (!normalized) return FOOD_CATALOG[0].img;
  for (const dish of FOOD_CATALOG) {
    if (stripVn(dish.vi).includes(normalized) || stripVn(dish.en).includes(normalized)) return dish.img;
    for (const kw of dish.keywords) {
      if (normalized.includes(stripVn(kw))) return dish.img;
    }
  }
  let hash = 0;
  for (let i = 0; i < normalized.length; i++) hash = (hash * 31 + normalized.charCodeAt(i)) % FOOD_CATALOG.length;
  return FOOD_CATALOG[Math.abs(hash)].img;
}

function getFilteredSuggestions() {
  const noteNorm = stripVn(state.notes);

  // Extract negative constraints from notes (VI & EN)
  const negRules = [
    { patterns: ['khong an bo', 'ko an bo', 'khong bo', 'ko bo', 'kieng bo', 'tranh bo', 'no beef'], tag: 'bo' },
    { patterns: ['khong an heo', 'ko an heo', 'khong heo', 'ko heo', 'kieng heo', 'no pork'], tag: 'heo' },
    { patterns: ['khong an ga', 'ko an ga', 'khong ga', 'ko ga', 'no chicken'], tag: 'ga' },
    { patterns: ['khong an cay', 'ko an cay', 'khong cay', 'ko cay', 'it cay', 'no spicy', 'not spicy'], tag: 'cay' },
    { patterns: ['khong hai san', 'ko hai san', 'khong an hai san', 'ko tom', 'khong tom', 'no seafood', 'no shellfish'], tag: 'seafood' },
    { patterns: ['khong chien', 'ko chien', 'tranh chien', 'khong dau mo', 'ko dau mo', 'no fried'], tag: 'chien' },
    { patterns: ['khong nuoc', 'ko nuoc', 'khong an nuoc', 'no soup'], tag: 'nuoc' },
    { patterns: ['khong kho', 'ko kho', 'khong an kho', 'no dry'], tag: 'kho' },
    { patterns: ['khong com', 'ko com', 'no rice'], tag: 'com' },
    { patterns: ['khong ca', 'ko ca', 'no fish'], tag: 'ca' }
  ];

  const excludedTags = new Set();
  negRules.forEach(rule => {
    if (rule.patterns.some(p => noteNorm.includes(p))) excludedTags.add(rule.tag);
  });

  const wantsVegan = (noteNorm.includes('an chay') || noteNorm.includes('do chay') || noteNorm.includes('vegan') || noteNorm.includes('vegetarian'))
    && !noteNorm.includes('khong an chay') && !noteNorm.includes('ko an chay');

  // Positive preference tags in notes for ranking
  const prefChecks = [
    { patterns: ['do nuoc', 'mon nuoc', 'soup', 'broth', 'noodle', 'bun', 'pho', 'lau'], tag: 'nuoc' },
    { patterns: ['mon kho', 'do kho', 'dry', 'com', 'rice'], tag: 'kho' },
    { patterns: ['healthy', 'nhe', 'salad', 'eat clean', 'it beo', 'light'], tag: 'healthy' },
    { patterns: ['nhanh', 'fast', 'gon', 'quick', 're', 'cheap'], tag: 'nhanh' },
    { patterns: ['lau', 'hotpot'], tag: 'lau' },
    { patterns: ['cay', 'spicy'], tag: 'cay' },
    { patterns: ['hai san', 'seafood'], tag: 'seafood' }
  ];
  const preferredTags = new Set();
  prefChecks.forEach(p => {
    if (!excludedTags.has(p.tag) && p.patterns.some(k => noteNorm.includes(k))) preferredTags.add(p.tag);
  });

  // Merge catalog + popular least-slashed custom dishes from previous rounds
  const catalogIds = new Set(FOOD_CATALOG.map(d => d.id));
  const popularExtra = Object.values(state.popularDishes || {})
    .filter(p => !catalogIds.has(p.id) && (p.avgHp || 0) >= 65)
    .map(p => ({
      id: p.id,
      vi: p.vi,
      en: p.en || p.vi,
      img: p.img || matchAccurateDishImage(p.vi),
      allergens: p.allergens || [],
      tags: p.tags || [],
      keywords: p.keywords || [stripVn(p.vi)],
      sfx: p.sfx || detectDishSfxType(p)
    }));

  const combinedCatalog = [...FOOD_CATALOG, ...popularExtra];

  const safe = combinedCatalog.filter(dish => {
    // 1. Standard allergies
    for (const a of state.selectedAllergies) {
      if (dish.allergens.includes(a)) return false;
    }
    // 2. Custom allergies
    for (const custom of state.customAllergies) {
      const c = stripVn(custom);
      if (!c) continue;
      if (stripVn(dish.vi).includes(c) || stripVn(dish.en).includes(c)) return false;
      if (dish.keywords.some(k => stripVn(k).includes(c) || c.includes(stripVn(k)))) return false;
      if (dish.tags.some(tg => tg === c)) return false;
    }
    // 3. Vegan filter
    if (wantsVegan && !dish.tags.includes('chay')) return false;
    // 4. Negative constraints in note
    for (const ex of excludedTags) {
      if (dish.tags.includes(ex)) return false;
    }
    return true;
  });

  // Sort safe dishes: note preference first, then least-slashed crowd popularity
  safe.sort((a, b) => {
    const prefA = preferredTags.size > 0 ? a.tags.filter(tg => preferredTags.has(tg)).length : 0;
    const prefB = preferredTags.size > 0 ? b.tags.filter(tg => preferredTags.has(tg)).length : 0;
    if (prefB !== prefA) return prefB - prefA;
    const popA = state.popularDishes[a.id];
    const popB = state.popularDishes[b.id];
    const scoreA = popA ? (popA.avgHp + popA.rounds * 12 + popA.wins * 15) : 0;
    const scoreB = popB ? (popB.avgHp + popB.rounds * 12 + popB.wins * 15) : 0;
    return scoreB - scoreA;
  });

  return safe;
}

function renderMyAddedListDropdown() {
  const count = state.myAddedDishes.length;
  document.getElementById('myListCountLabel').textContent = state.lang === 'vi'
    ? `Món bạn đã thêm (${count})`
    : `Your picked dishes (${count})`;

  const panel = document.getElementById('myListDropdownPanel');
  if (count === 0) {
    panel.innerHTML = `<div class="text-xs font-bold text-[#5C504A] text-center py-2">${state.lang === 'vi' ? 'Chưa có món nào — bấm Add + bên dưới nhé!' : 'No dishes yet — tap Add + below!'}</div>`;
    return;
  }
  panel.innerHTML = '';
  state.myAddedDishes.forEach(d => {
    const row = document.createElement('div');
    row.className = 'flex items-center justify-between gap-2 p-2 rounded-xl border-2 border-[#221814] bg-[#FAF6EC]';
    row.innerHTML = `
      <div class="flex items-center gap-2 min-w-0">
        <img src="${d.img}" alt="${dishName(d)}" class="w-11 h-9 rounded-lg object-cover border border-[#221814] shrink-0" />
        <span class="text-sm font-black truncate">${dishName(d)}</span>
      </div>
      <button type="button" class="w-7 h-7 rounded-full bg-[#D92B3A] text-white font-black text-sm shrink-0">×</button>
    `;
    row.querySelector('button').addEventListener('click', () => {
      state.myAddedDishes = state.myAddedDishes.filter(x => x.id !== d.id);
      trackEvent('remove_dish_from_list', { dish: d.vi });
      renderScreen3();
    });
    panel.appendChild(row);
  });
}

function renderScreen3() {
  renderMyAddedListDropdown();

  const suggestions = getFilteredSuggestions();
  const filteredOut = FOOD_CATALOG.length - suggestions.length;
  const badge = document.getElementById('filterStatusBadge');
  if (filteredOut > 0) {
    badge.textContent = state.lang === 'vi' ? `Đã lọc ${filteredOut} món không hợp` : `Filtered ${filteredOut} unsafe`;
    badge.style.background = '#FFD23F';
  } else {
    badge.textContent = state.lang === 'vi' ? 'An toàn 100% • 0 token' : '100% Safe • 0 token';
    badge.style.background = '#E4F1C3';
  }

  const hasFreeText = (state.notes.trim().length > 0 || state.customAllergies.length > 0);
  state.tokensUsedSession = hasFreeText ? 165 : 0;
  state.tokensSavedSession = 1450 - state.tokensUsedSession;
  const liveTokenEl = document.getElementById('liveTokenCount');
  if (liveTokenEl) liveTokenEl.textContent = `~${state.tokensUsedSession} tokens`;

  const grid = document.getElementById('suggestedDishesGrid');
  grid.innerHTML = '';

  if (suggestions.length === 0) {
    grid.innerHTML = `
      <div class="col-span-2 p-4 rounded-xl border-2 border-dashed border-[#D92B3A] bg-[#FEE2E2] text-center space-y-1">
        <div class="text-sm font-black text-[#991B1B]">
          ${state.lang === 'vi' ? '⚠️ Không còn món gợi ý nào khớp điều kiện dị ứng & ghi chú!' : '⚠️ No default dishes match all allergies & notes!'}
        </div>
        <div class="text-xs font-bold text-[#7F1D1D]">
          ${state.lang === 'vi' ? 'Hãy tự nhập món an toàn bạn muốn ăn ở ô bên dưới nhé.' : 'Please pitch your own safe dish in the box below.'}
        </div>
      </div>
    `;
  } else {
    suggestions.slice(0, 6).forEach(dish => {
      const isAdded = state.myAddedDishes.some(x => x.id === dish.id);
      const card = document.createElement('div');
      card.className = 'neo-card-sm overflow-hidden bg-white flex flex-col justify-between';
      card.innerHTML = `
        <div>
          <div class="relative h-24 overflow-hidden border-b-2 border-[#221814] bg-[#E4F1C3]">
            <img src="${dish.img}" alt="${dishName(dish)}" class="w-full h-full object-cover" />
            ${state.popularDishes[dish.id] && state.popularDishes[dish.id].avgHp >= 65
              ? `<span class="absolute top-1.5 left-1.5 px-1.5 py-0.5 rounded-full border border-[#221814] bg-[#FFD23F] text-[10px] font-black text-[#221814]">🔥 ${state.lang === 'vi' ? 'Ít bị chém' : 'Crowd Fave'} ${state.popularDishes[dish.id].avgHp}%</span>`
              : ''}
          </div>
          <div class="p-2 pb-1.5">
            <div class="text-sm font-black leading-tight line-clamp-2">${dishName(dish)}</div>
          </div>
        </div>
        <div class="p-2 pt-0">
          <button type="button" class="w-full py-2 rounded-lg border-2 border-[#221814] text-xs font-black transition-colors ${isAdded ? 'bg-[#E4F1C3] text-[#166534]' : 'bg-[#FFD23F] text-[#221814]'}">
            ${isAdded ? (state.lang === 'vi' ? 'Đã thêm ✓' : 'Added ✓') : 'Add +'}
          </button>
        </div>
      `;
      card.querySelector('button').addEventListener('click', () => {
        playSound('pop');
        if (isAdded) {
          state.myAddedDishes = state.myAddedDishes.filter(x => x.id !== dish.id);
          trackEvent('unpick_suggestion', { dish: dish.vi });
        } else {
          state.myAddedDishes.push({ ...dish });
          trackEvent('pick_suggestion', { dish: dish.vi });
        }
        renderScreen3();
      });
      grid.appendChild(card);
    });
  }

  const preview = document.getElementById('customDishPreviewImg');
  if (!state.uploadedCustomImg) {
    preview.src = matchAccurateDishImage(document.getElementById('customDishNameInput').value);
  } else {
    preview.src = state.uploadedCustomImg;
  }
}

// --- SCREEN 4 & 6 WAITING ROOMS ---
function refreshLiveWaitingUI(screenNum) {
  const isAddPhase = screenNum === 4;
  const roster = getActiveRoster();
  const total = Math.max(1, roster.length);
  const localKeys = Object.keys(isAddPhase ? state.liveDishSubmissions : state.liveSlashSubmissions);
  const syncedKeys = isAddPhase ? state.liveDishReadyIds : state.liveSlashReadyIds;
  const readyIds = new Set([...localKeys, ...syncedKeys]);
  const doneCount = roster.filter(p => readyIds.has(p.id)).length;

  const counterEl = document.getElementById(isAddPhase ? 's4CounterText' : 's6CounterText');
  const barEl = document.getElementById(isAddPhase ? 's4ProgressBar' : 's6ProgressBar');
  const listEl = document.getElementById(isAddPhase ? 's4MemberStatus' : 's6MemberStatus');
  const skipBtn = document.getElementById(isAddPhase ? 's4FastForwardBtn' : 's6FastForwardBtn');

  counterEl.textContent = isAddPhase
    ? (state.lang === 'vi' ? `${doneCount} / ${total} người đã thêm món` : `${doneCount} / ${total} players added dishes`)
    : (state.lang === 'vi' ? `${doneCount} / ${total} người đã chém xong` : `${doneCount} / ${total} players finished slashing`);

  barEl.style.width = `${Math.min(100, Math.round((doneCount / total) * 100))}%`;

  listEl.innerHTML = '';
  roster.forEach(p => {
    const ready = readyIds.has(p.id);
    const chip = document.createElement('span');
    chip.className = 'neo-pill px-2.5 py-1 text-xs';
    chip.style.background = ready ? '#E4F1C3' : '#FAF6EC';
    chip.textContent = `${ready ? '✅' : '⏳'} ${memberName(p)}`;
    listEl.appendChild(chip);
  });

  if (skipBtn) {
    if (state.isLive) {
      const hostNow = isHost();
      skipBtn.classList.toggle('hidden', !hostNow);
      skipBtn.textContent = state.lang === 'vi' ? '⚡ Host: Qua bước tiếp luôn' : '⚡ Host: Advance room now';
    } else {
      skipBtn.classList.remove('hidden');
      skipBtn.textContent = t('skip_wait');
    }
  }

  if (state.isLive && isHost() && doneCount >= total && state.currentScreen === screenNum) {
    hostCheckAndAdvance(screenNum);
  }
}

function startWaitingRoom(screenNum) {
  const isAddPhase = screenNum === 4;

  if (state.isLive) {
    const sendMySubmission = () => {
      if (state.currentScreen !== screenNum) return;
      if (isAddPhase) {
        const mySerialized = serializeDishesForBroadcast(state.myAddedDishes);
        state.liveDishSubmissions[state.clientId] = hydrateDishesFromBroadcast(mySerialized);
        if (!state.liveDishReadyIds.includes(state.clientId)) state.liveDishReadyIds.push(state.clientId);
        broadcastRoomEvent('submit_dishes', { roundId: state.roundId, clientId: state.clientId, dishes: mySerialized });
      } else {
        const mySlashes = Array.from(state.mySlashedIds);
        state.liveSlashSubmissions[state.clientId] = mySlashes;
        if (!state.liveSlashReadyIds.includes(state.clientId)) state.liveSlashReadyIds.push(state.clientId);
        broadcastRoomEvent('submit_slashes', { roundId: state.roundId, clientId: state.clientId, slashedIds: mySlashes });
      }
    };

    sendMySubmission();
    refreshLiveWaitingUI(screenNum);
    if (isHost()) hostCheckAndAdvance(screenNum);

    if (state.resyncTimer) clearInterval(state.resyncTimer);
    state.resyncTimer = setInterval(() => {
      if (state.currentScreen !== screenNum) {
        clearInterval(state.resyncTimer);
        state.resyncTimer = null;
        return;
      }
      sendMySubmission();
    }, 2000);
    return;
  }

  // Demo Mode simulation
  const total = state.participants.length;
  let doneCount = 1;

  function updateUI() {
    const counterEl = document.getElementById(isAddPhase ? 's4CounterText' : 's6CounterText');
    const barEl = document.getElementById(isAddPhase ? 's4ProgressBar' : 's6ProgressBar');
    const listEl = document.getElementById(isAddPhase ? 's4MemberStatus' : 's6MemberStatus');
    const skipBtn = document.getElementById(isAddPhase ? 's4FastForwardBtn' : 's6FastForwardBtn');
    if (skipBtn) skipBtn.classList.remove('hidden');

    counterEl.textContent = isAddPhase
      ? (state.lang === 'vi' ? `${doneCount} / ${total} người đã thêm món` : `${doneCount} / ${total} players added dishes`)
      : (state.lang === 'vi' ? `${doneCount} / ${total} người đã chém xong` : `${doneCount} / ${total} players finished slashing`);

    barEl.style.width = `${Math.round((doneCount / total) * 100)}%`;

    listEl.innerHTML = '';
    state.participants.forEach((p, idx) => {
      const ready = idx < doneCount;
      const chip = document.createElement('span');
      chip.className = 'neo-pill px-2.5 py-1 text-xs';
      chip.style.background = ready ? '#E4F1C3' : '#FAF6EC';
      chip.textContent = `${ready ? '✅' : '⏳'} ${memberName(p)}`;
      listEl.appendChild(chip);
    });
  }

  updateUI();

  state.waitTimer = setInterval(() => {
    doneCount++;
    playSound('pop');
    updateUI();
    if (doneCount >= total) {
      clearInterval(state.waitTimer);
      state.waitTimer = null;
      setTimeout(() => {
        if (isAddPhase) { buildAggregatedDishPool(); goToScreen(5); }
        else { computeFinalRanking(); goToScreen(7); }
      }, 450);
    }
  }, 850);
}

function buildAggregatedDishPool() {
  const map = new Map();

  if (state.isLive && Object.keys(state.liveDishSubmissions).length > 0) {
    const sortedIds = Object.keys(state.liveDishSubmissions).sort();
    sortedIds.forEach(cid => {
      const list = state.liveDishSubmissions[cid] || [];
      list.forEach(d => {
        const key = d.id || ('custom_' + stripVn(d.vi));
        if (!map.has(key)) map.set(key, d);
      });
    });
    if (map.size < 2) {
      const safe = getFilteredSuggestions();
      const fallbackPool = safe.length > 0 ? safe : FOOD_CATALOG;
      for (const d of fallbackPool) {
        if (map.size >= 3) break;
        if (!map.has(d.id)) map.set(d.id, { ...d });
      }
    }
    state.poolDishes = Array.from(map.values());
    state.mySlashedIds = new Set();
    return;
  }

  // Demo Mode fallback
  const safe = getFilteredSuggestions();
  const baseSafe = safe.length > 0 ? safe : FOOD_CATALOG;
  const userPicks = state.myAddedDishes.length > 0 ? state.myAddedDishes : baseSafe.slice(0, 2);
  userPicks.forEach(d => map.set(d.id, d));

  for (const d of baseSafe) {
    if (map.size >= 5) break;
    if (!map.has(d.id)) map.set(d.id, { ...d });
  }
  state.poolDishes = Array.from(map.values());
  state.mySlashedIds = new Set();
}

function spawnSlashSparks(card) {
  const colors = ['#FFFFFF', '#FFD23F', '#F26E38', '#D92B3A'];
  const frag = document.createDocumentFragment();
  const created = [];
  for (let i = 0; i < 8; i++) {
    const spark = document.createElement('span');
    spark.className = 'slash-spark';
    const angle = (Math.PI * 2 * i) / 8 + (Math.random() - 0.5) * 0.4;
    const dist = 32 + Math.random() * 64;
    spark.style.setProperty('--sx', Math.round(Math.cos(angle) * dist) + 'px');
    spark.style.setProperty('--sy', Math.round(Math.sin(angle) * dist) + 'px');
    spark.style.background = colors[i % colors.length];
    frag.appendChild(spark);
    created.push(spark);
  }
  card.appendChild(frag);
  setTimeout(() => created.forEach(s => s.remove()), 440);
}

// --- SCREEN 5: SLASH ARENA (NO PROPOSER NAME) ---
function renderScreen5() {
  document.getElementById('slashCountBadge').textContent = `${state.mySlashedIds.size} ⚔️`;
  const list = document.getElementById('slashArenaList');
  list.innerHTML = '';

  state.poolDishes.forEach(dish => {
    const isSlashed = state.mySlashedIds.has(dish.id);
    const card = document.createElement('div');
    card.className = `neo-card-sm dish-slash-card p-3 flex items-center gap-3 bg-[#FAF6EC] ${isSlashed ? 'slashed' : ''}`;
    card.innerHTML = `
      <div class="slash-flash"></div>
      <div class="slash-blade"></div>
      <div class="slash-scar"></div>
      <img src="${dish.img}" alt="${dishName(dish)}" class="w-20 h-16 rounded-xl object-cover border-2 border-[#221814] shrink-0" />
      <div class="flex-1 min-w-0">
        <div class="dish-title text-base font-black leading-snug line-clamp-2">${dishName(dish)}</div>
      </div>
      <button type="button" class="neo-btn px-4 py-2.5 text-sm shrink-0 ${isSlashed ? 'bg-[#FAF6EC] text-[#221814]' : 'bg-[#D92B3A] text-white'}">
        ${isSlashed ? (state.lang === 'vi' ? 'Hoàn tác' : 'Undo') : '⚔️ SLASH'}
      </button>
    `;

    const btn = card.querySelector('button');
    btn.addEventListener('click', () => {
      if (!isSlashed) {
        if (state.mySlashedIds.size >= state.poolDishes.length - 1) {
          showToast(state.lang === 'vi' ? 'Chừa lại ít nhất 1 món để ăn chứ!' : 'Keep at least 1 dish alive!');
          return;
        }
        playSound('slash');
        state.mySlashedIds.add(dish.id);
        trackEvent('slash_dish', { dish: dish.vi });
        spawnSlashSparks(card);
        card.classList.add('slashing', 'shake', 'slashed');
        btn.textContent = state.lang === 'vi' ? 'Hoàn tác' : 'Undo';
        btn.className = 'neo-btn px-4 py-2.5 text-sm shrink-0 bg-[#FAF6EC] text-[#221814]';
        document.getElementById('slashCountBadge').textContent = `${state.mySlashedIds.size} ⚔️`;
        setTimeout(() => {
          card.classList.remove('slashing', 'shake');
          renderScreen5();
        }, 440);
      } else {
        playSound('pop');
        state.mySlashedIds.delete(dish.id);
        trackEvent('unslash_dish', { dish: dish.vi });
        renderScreen5();
      }
    });

    list.appendChild(card);
  });
}

// --- SCREEN 7: WINNER + HOST-LOCATION GOOGLE MAPS ---
function computeFinalRanking() {
  const totalPlayers = Math.max(1, getActiveRoster().length);

  if (state.isLive && Object.keys(state.liveSlashSubmissions).length > 0) {
    const slashCounts = {};
    Object.values(state.liveSlashSubmissions).forEach(arr => {
      (arr || []).forEach(id => { slashCounts[id] = (slashCounts[id] || 0) + 1; });
    });
    const scored = state.poolDishes.map(dish => {
      const totalSlashes = slashCounts[dish.id] || 0;
      const hp = Math.max(5, Math.round(((totalPlayers - totalSlashes) / totalPlayers) * 100));
      return { ...dish, totalSlashes, hp };
    });
    scored.sort((a, b) => a.totalSlashes - b.totalSlashes || b.hp - a.hp || a.id.localeCompare(b.id));
    state.finalRanking = scored;
    state.selectedMapDish = scored[0];
    recordLeastSlashedDishes(scored);
    trackEvent('winner_determined_live', { winner: scored[0].vi, hp: scored[0].hp, slashes: scored[0].totalSlashes });
    return;
  }

  const friendCount = Math.max(1, totalPlayers - 1);
  const scored = state.poolDishes.map((dish, idx) => {
    const mySlash = state.mySlashedIds.has(dish.id) ? 1 : 0;
    const friendSlashes = Math.min(friendCount, (idx === 0 && mySlash === 0) ? 0 : Math.floor(Math.random() * (friendCount + 1)));
    const totalSlashes = mySlash + friendSlashes;
    const hp = Math.max(5, Math.round(((totalPlayers - totalSlashes) / totalPlayers) * 100));
    return { ...dish, totalSlashes, hp };
  });

  scored.sort((a, b) => a.totalSlashes - b.totalSlashes || b.hp - a.hp);
  state.finalRanking = scored;
  state.selectedMapDish = scored[0];
  recordLeastSlashedDishes(scored);
  trackEvent('winner_determined', { winner: scored[0].vi, hp: scored[0].hp, slashes: scored[0].totalSlashes });
}

function openJumpscarePopup() {
  const winner = state.finalRanking[0];
  if (!winner) return;
  const sfxType = playDishJumpscareSound(winner);
  const sfxLabel = DISH_SFX_LABELS[sfxType] || DISH_SFX_LABELS.soup;
  const sfxTextEl = document.getElementById('jumpscareSfxText');
  if (sfxTextEl) sfxTextEl.textContent = state.lang === 'vi' ? sfxLabel.vi : sfxLabel.en;
  document.getElementById('jumpscareTitle').textContent = `${dishName(winner)} is da winner!`;
  document.getElementById('jumpscareImg').src = winner.img;
  document.getElementById('jumpscareSubtitle').textContent = state.lang === 'vi'
    ? `Sống sót với ${winner.hp}% HP (chỉ bị chém ${winner.totalSlashes} lần) — Triển ngay thôi!`
    : `Survived with ${winner.hp}% HP (only ${winner.totalSlashes} slashes) — Let's eat!`;

  document.getElementById('jumpscareModal').classList.remove('hidden');

  if (typeof confetti === 'function') {
    confetti({ particleCount: 45, spread: 68, disableForReducedMotion: true, origin: { y: 0.55 }, colors: ['#D92B3A', '#F26E38', '#FFD23F', '#E4F1C3'] });
  }
}

function updateMapTarget(dish) {
  state.selectedMapDish = dish;
  const label = document.getElementById('mapTargetDishLabel');
  const subLabel = document.getElementById('mapLocationSubLabel');
  const btn = document.getElementById('goToMapBtn');

  label.textContent = state.lang === 'vi'
    ? `Quán ${dishName(dish)} ngon gần đây`
    : `Best ${dishName(dish)} nearby`;

  const dishTerm = state.lang === 'vi' ? dish.vi : dishName(dish);
  if (state.hostLocation && state.hostLocation.type === 'gps' && typeof state.hostLocation.lat === 'number') {
    const lat = state.hostLocation.lat.toFixed(5);
    const lng = state.hostLocation.lng.toFixed(5);
    subLabel.textContent = state.lang === 'vi'
      ? `📍 Theo GPS chủ phòng (${lat}, ${lng})`
      : `📍 Near Host GPS (${lat}, ${lng})`;
    btn.href = `https://www.google.com/maps/search/${encodeURIComponent(dishTerm)}/@${lat},${lng},15z`;
  } else if (state.hostLocation && state.hostLocation.label) {
    subLabel.textContent = state.lang === 'vi'
      ? `📍 Khu vực: ${state.hostLocation.label}`
      : `📍 Area: ${state.hostLocation.label}`;
    btn.href = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${dishTerm} ${state.hostLocation.label}`)}`;
  } else {
    subLabel.textContent = state.lang === 'vi'
      ? 'TP. Hồ Chí Minh • Mở Google Maps'
      : 'Ho Chi Minh City • Open Google Maps';
    const q = state.lang === 'vi' ? `${dish.vi} gần đây Ho Chi Minh City` : `${dishName(dish)} near me Ho Chi Minh City`;
    btn.href = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;
  }
}

function renderScreen7(triggerJumpscare) {
  if (!state.finalRanking.length) computeFinalRanking();
  const winner = state.finalRanking[0];

  document.getElementById('s7WinnerHeading').textContent = `${dishName(winner)} is da winner!`;
  document.getElementById('s7WinnerImg').src = winner.img;
  document.getElementById('s7WinnerHpPill').textContent = `${winner.hp}% HP`;
  document.getElementById('s7WinnerName').textContent = dishName(winner);
  document.getElementById('s7WinnerMeta').textContent = state.lang === 'vi'
    ? `Bị chém ít nhất (${winner.totalSlashes} lần chém)`
    : `Least slashed (${winner.totalSlashes} slashes)`;

  const rankList = document.getElementById('s7RankingList');
  rankList.innerHTML = '';
  const medals = ['🥇 #1', '🥈 #2', '🥉 #3'];
  state.finalRanking.slice(0, 3).forEach((item, idx) => {
    const isSelected = state.selectedMapDish && state.selectedMapDish.id === item.id;
    const row = document.createElement('button');
    row.type = 'button';
    row.className = `w-full neo-card-sm p-3 flex items-center gap-3 text-left transition-all ${isSelected ? 'bg-[#FFD23F]' : 'bg-[#FAF6EC]'}`;
    row.innerHTML = `
      <img src="${item.img}" alt="${dishName(item)}" class="w-14 h-11 rounded-lg object-cover border-2 border-[#221814] shrink-0" />
      <div class="flex-1 min-w-0">
        <div class="flex items-center justify-between gap-2">
          <span class="text-sm font-black truncate">${medals[idx]} ${dishName(item)}</span>
          <span class="text-xs font-black shrink-0" style="color: var(--primary);">${item.hp}% HP</span>
        </div>
        <div class="mt-1.5 w-full h-2 rounded-full border border-[#221814] bg-white overflow-hidden">
          <div class="h-full" style="width: ${item.hp}%; background: ${idx === 0 ? '#16A34A' : (idx === 1 ? '#F26E38' : '#D92B3A')};"></div>
        </div>
      </div>
    `;
    row.addEventListener('click', () => {
      playSound('pop');
      updateMapTarget(item);
      trackEvent('select_ranked_dish_for_map', { rank: idx + 1, dish: item.vi });
      renderScreen7(false);
    });
    rankList.appendChild(row);
  });

  updateMapTarget(state.selectedMapDish || winner);

  const playAgainBtn = document.getElementById('playAgainBtn');
  if (playAgainBtn) playAgainBtn.classList.toggle('hidden', state.isLive && !isHost());

  if (triggerJumpscare) openJumpscarePopup();
}

// =========================================================================
// 6. FULL MVP ANALYTICS & USER BEHAVIOUR ENGINE
// =========================================================================
function collectAggregatedAnalytics() {
  const mine = buildMyTelemetrySnapshot();
  const snapshotsMap = { ...state.remoteTelemetry, [state.clientId]: mine };

  // Also include presence-only peers who haven't sent a ping yet
  getActiveRoster().forEach(p => {
    if (!snapshotsMap[p.id]) {
      snapshotsMap[p.id] = {
        clientId: p.id,
        ipHash: p.ipHash || ('p_' + p.id.slice(2, 6)),
        deviceLabel: p.deviceLabel || 'Mobile',
        staySec: Math.max(1, Math.round((Date.now() - (p.joinedAt || Date.now())) / 1000)),
        sectionDwell: { P1: 0, P2: 0, P3: 0, P4: 0, P5: 0, P6: 0, P7: 0 },
        sectionClicks: { P1: 0, P2: 0, P3: 0, P4: 0, P5: 0, P6: 0, P7: 0 },
        totalClicks: 0,
        slashedCount: 0,
        poolCount: state.poolDishes.length,
        usedAllergyFilter: false,
        addedCustomDish: false,
        clickedMap: false,
        tokensUsed: 0
      };
    }
  });

  const all = Object.values(snapshotsMap);
  const peopleCount = Math.max(all.length, getActiveRoster().length);
  const uniqueIps = new Set(all.map(s => s.ipHash).filter(Boolean)).size;
  const deviceCounts = {};
  all.forEach(s => {
    const d = s.deviceLabel || 'Unknown';
    deviceCounts[d] = (deviceCounts[d] || 0) + 1;
  });
  const uniqueDevices = Object.keys(deviceCounts).length;
  const avgStaySec = all.length > 0 ? Math.round(all.reduce((acc, s) => acc + (s.staySec || 0), 0) / all.length) : 0;
  const totalClicks = all.reduce((acc, s) => acc + (s.totalClicks || 0), 0);
  const totalTokens = all.reduce((acc, s) => acc + (s.tokensUsed || 0), 0);

  const secDwell = { P1: 0, P2: 0, P3: 0, P4: 0, P5: 0, P6: 0, P7: 0 };
  const secClicks = { P1: 0, P2: 0, P3: 0, P4: 0, P5: 0, P6: 0, P7: 0 };
  all.forEach(s => {
    Object.keys(secDwell).forEach(k => {
      secDwell[k] += (s.sectionDwell && s.sectionDwell[k]) || 0;
      secClicks[k] += (s.sectionClicks && s.sectionClicks[k]) || 0;
    });
  });

  const slashRatioList = all.filter(s => s.poolCount > 0).map(s => s.slashedCount / s.poolCount);
  const slashRate = slashRatioList.length > 0
    ? Math.round((slashRatioList.reduce((a, b) => a + b, 0) / slashRatioList.length) * 100)
    : (state.poolDishes.length > 0 ? Math.round((state.mySlashedIds.size / state.poolDishes.length) * 100) : 0);

  return {
    peopleCount,
    uniqueIps,
    uniqueDevices,
    deviceCounts,
    avgStaySec,
    totalClicks,
    totalTokens,
    slashRate,
    secDwell,
    secClicks,
    allergyUsers: all.filter(s => s.usedAllergyFilter).length,
    customDishUsers: all.filter(s => s.addedCustomDish).length,
    mapClickUsers: all.filter(s => s.clickedMap).length,
    snapshots: all
  };
}

function renderTelemetry() {
  const elPeople = document.getElementById('statPeopleCount');
  if (!elPeople) return;

  const m = collectAggregatedAnalytics();
  elPeople.textContent = String(m.peopleCount);
  document.getElementById('statUniqueIps').textContent = String(m.uniqueIps);
  document.getElementById('statUniqueDevices').textContent = String(m.uniqueDevices);
  document.getElementById('statAvgSession').textContent = `${m.avgStaySec}s`;
  document.getElementById('statTotalClicks').textContent = String(m.totalClicks);
  document.getElementById('statSlashRate').textContent = `${m.slashRate}%`;
  document.getElementById('statTokensUsed').textContent = String(m.totalTokens);

  // Device breakdown pills
  const devWrap = document.getElementById('deviceBreakdownList');
  devWrap.innerHTML = '';
  Object.entries(m.deviceCounts).forEach(([dev, cnt]) => {
    const pill = document.createElement('span');
    pill.className = 'px-2.5 py-1 rounded-full border border-[#221814] bg-[#FAF6EC]';
    pill.textContent = `${dev}: ${cnt}`;
    devWrap.appendChild(pill);
  });

  // Section metrics table (P1..P7)
  const secWrap = document.getElementById('sectionMetricsList');
  secWrap.innerHTML = '';
  const keys = ['P1', 'P2', 'P3', 'P4', 'P5', 'P6', 'P7'];
  const maxDwell = Math.max(1, ...keys.map(k => m.secDwell[k]));

  keys.forEach(k => {
    const dwell = Number(m.secDwell[k].toFixed(1));
    const clicks = m.secClicks[k];
    const pct = Math.min(100, Math.round((dwell / maxDwell) * 100));
    const row = document.createElement('div');
    row.className = 'space-y-0.5';
    const label = state.lang === 'vi' ? SECTION_LABELS[k].vi : SECTION_LABELS[k].en;
    row.innerHTML = `
      <div class="flex justify-between font-bold">
        <span>${label}</span>
        <span>${dwell}s • ${clicks} clicks</span>
      </div>
      <div class="w-full h-2 rounded-full bg-[#FAF6EC] border border-[#221814]/40 overflow-hidden">
        <div class="h-full" style="width: ${pct}%; background: ${k === 'P5' ? '#D92B3A' : (k === 'P3' ? '#F26E38' : '#16A34A')};"></div>
      </div>
    `;
    secWrap.appendChild(row);
  });

  // Automated insights: Most Stayed, Most Used, Most Engaging, Most Boring
  const stayedMostKey = [...keys].sort((a, b) => m.secDwell[b] - m.secDwell[a])[0];
  const usedMostKey = [...keys].sort((a, b) => m.secClicks[b] - m.secClicks[a])[0];

  const getSecName = (k) => state.lang === 'vi' ? SECTION_LABELS[k].vi : SECTION_LABELS[k].en;

  document.getElementById('insightMostUsed').textContent = state.lang === 'vi'
    ? `Ở lâu nhất: ${getSecName(stayedMostKey)} (${m.secDwell[stayedMostKey].toFixed(1)}s) | Tương tác nhiều nhất: ${getSecName(usedMostKey)} (${m.secClicks[usedMostKey]} clicks)`
    : `Stayed most: ${getSecName(stayedMostKey)} (${m.secDwell[stayedMostKey].toFixed(1)}s) | Used most: ${getSecName(usedMostKey)} (${m.secClicks[usedMostKey]} clicks)`;

  // Engagement score = clicks / (dwell + 1) across interactive screens
  const interactiveKeys = ['P1', 'P2', 'P3', 'P5', 'P7'];
  const mostEngagingKey = [...interactiveKeys].sort((a, b) => {
    const scoreA = m.secClicks[a] * 2 + (a === 'P5' ? 1 : 0);
    const scoreB = m.secClicks[b] * 2 + (b === 'P5' ? 1 : 0);
    return scoreB - scoreA;
  })[0];

  const waitingDwell = m.secDwell.P4 + m.secDwell.P6;
  const boringKey = waitingDwell > 3
    ? (m.secDwell.P4 >= m.secDwell.P6 ? 'P4' : 'P6')
    : [...keys].filter(k => m.secDwell[k] > 0).sort((a, b) => (m.secClicks[a] / (m.secDwell[a] + 1)) - (m.secClicks[b] / (m.secDwell[b] + 1)))[0] || 'P4';

  document.getElementById('insightEngaging').textContent = state.lang === 'vi'
    ? `${getSecName(mostEngagingKey)} — ${m.secClicks[mostEngagingKey]} lượt bấm (mức tương tác cao nhất)`
    : `${getSecName(mostEngagingKey)} — ${m.secClicks[mostEngagingKey]} interactions (highest engagement)`;

  document.getElementById('insightBoring').textContent = state.lang === 'vi'
    ? `${getSecName(boringKey)} — ${m.secDwell[boringKey].toFixed(1)}s chờ với ${m.secClicks[boringKey]} tương tác (nguy cơ drop-off nếu chờ lâu)`
    : `${getSecName(boringKey)} — ${m.secDwell[boringKey].toFixed(1)}s idle with ${m.secClicks[boringKey]} clicks (highest drop-off risk)`;

  // Behaviour Signals
  const behWrap = document.getElementById('behaviourSummaryList');
  behWrap.innerHTML = `
    <div>• ${state.lang === 'vi' ? 'Dùng bộ lọc dị ứng' : 'Used allergy filter'}: <b>${m.allergyUsers}/${m.peopleCount}</b></div>
    <div>• ${state.lang === 'vi' ? 'Tự nhập món mới' : 'Pitched custom dish'}: <b>${m.customDishUsers}/${m.peopleCount}</b></div>
    <div>• ${state.lang === 'vi' ? 'Tỷ lệ chém món (Slash Rate)' : 'Average Slash Rate'}: <b>${m.slashRate}%</b></div>
    <div>• ${state.lang === 'vi' ? 'Bấm mở Google Maps' : 'Clicked Go to Map'}: <b>${m.mapClickUsers}/${m.peopleCount}</b></div>
  `;

  // Popular Least-Slashed Dishes
  const popWrap = document.getElementById('popularDishesSummaryList');
  if (popWrap) {
    const topPops = Object.values(state.popularDishes || {})
      .sort((a, b) => (b.avgHp + b.rounds * 10) - (a.avgHp + a.rounds * 10))
      .slice(0, 8);
    if (topPops.length === 0) {
      popWrap.innerHTML = `<span class="text-[#5C504A]">${state.lang === 'vi' ? 'Chưa có dữ liệu — hoàn thành 1 ván để ghi nhận!' : 'No data yet — finish 1 round to record!'}</span>`;
    } else {
      popWrap.innerHTML = '';
      topPops.forEach(p => {
        const chip = document.createElement('span');
        chip.className = 'px-2.5 py-1 rounded-full border border-[#221814] bg-[#FFD23F]';
        chip.textContent = `🔥 ${dishName(p)} (${p.avgHp}% HP • ${p.rounds}x)`;
        popWrap.appendChild(chip);
      });
    }
  }

  // Event Stream
  const logWrap = document.getElementById('telemetryLogList');
  logWrap.innerHTML = '';
  state.events.slice(0, 25).forEach(ev => {
    const line = document.createElement('div');
    line.className = 'p-1.5 rounded bg-[#FAF6EC] border border-[#221814]/20 flex justify-between gap-2';
    line.innerHTML = `<span class="font-bold text-[#D92B3A]">[${ev.screen}] ${ev.event}</span><span class="text-[#5C504A] shrink-0">${ev.ts}</span>`;
    logWrap.appendChild(line);
  });
}

// =========================================================================
// 7. INITIALIZATION & EVENT WIRING
// =========================================================================
function initParticipants(forceDemoBots = false) {
  const shuffled = [...FUNNY_FOODIE_NAMES].sort(() => Math.random() - 0.5);
  if (!state.me) {
    const picked = ROOM_SESSION.me || shuffled[0];
    state.me = {
      id: state.clientId,
      ...picked,
      joinedAt: state.joinedAt,
      isCreator: state.isCreator,
      deviceLabel: state.deviceLabel,
      ipHash: state.ipHash,
      isMe: true
    };
    saveRoomSession();
  }
  if (forceDemoBots || !getSupabaseCreds().url) {
    state.participants = [
      state.me,
      { id: 'bot_1', ...shuffled[1], deviceLabel: 'iOS Safari', ipHash: '14.161.12.x', isMe: false },
      { id: 'bot_2', ...shuffled[2], deviceLabel: 'Android Chrome', ipHash: '113.172.8.x', isMe: false },
      { id: 'bot_3', ...shuffled[3], deviceLabel: 'iOS Safari', ipHash: '171.244.5.x', isMe: false }
    ];
  } else {
    state.participants = [state.me];
  }
}

function wireEvents() {
  // Reroll foodie name
  document.getElementById('rerollNameBtn').addEventListener('click', () => {
    playSound('pop');
    const taken = new Set(state.participants.map(p => p.vi));
    const pick = pickUniqueFoodieName(taken);
    state.me.emoji = pick.emoji;
    state.me.vi = pick.vi;
    state.me.en = pick.en;
    saveRoomSession();
    trackMyPresence();
    trackEvent('reroll_foodie_name', { new_name: pick.vi });
    applyTranslations();
    showToast(`${pick.emoji} ${memberName(state.me)}`);
  });

  // Sound toggle
  document.getElementById('soundToggleBtn').addEventListener('click', (e) => {
    state.soundOn = !state.soundOn;
    e.currentTarget.textContent = state.soundOn ? '🔊' : '🔇';
    trackEvent('toggle_sound', { enabled: state.soundOn });
  });

  // Language switch
  document.getElementById('langToggleBtn').addEventListener('click', () => {
    playSound('pop');
    state.lang = state.lang === 'vi' ? 'en' : 'vi';
    trackEvent('switch_language', { lang: state.lang });
    applyTranslations();
  });

  // Host Location: GPS Share
  document.getElementById('shareGpsBtn').addEventListener('click', () => {
    if (!isHost()) return;
    playSound('pop');
    if (!navigator.geolocation) {
      showToast(state.lang === 'vi' ? 'Trình duyệt không hỗ trợ GPS, hãy nhập tay khu vực!' : 'GPS not supported, type area instead!');
      return;
    }
    const btn = document.getElementById('shareGpsBtn');
    const orig = btn.innerHTML;
    btn.disabled = true;
    btn.textContent = state.lang === 'vi' ? '⏳ Đang lấy tọa độ GPS...' : '⏳ Getting GPS...';

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        btn.disabled = false;
        btn.innerHTML = orig;
        const lat = pos.coords.latitude;
        const lng = pos.coords.longitude;
        state.hostLocation = {
          type: 'gps',
          lat,
          lng,
          label: `GPS (${lat.toFixed(3)}, ${lng.toFixed(3)})`
        };
        updateLocationUI();
        broadcastRoomEvent('host_location', { location: state.hostLocation });
        trackEvent('host_share_gps', { lat: Number(lat.toFixed(3)), lng: Number(lng.toFixed(3)) });
        showToast(state.lang === 'vi' ? 'Đã chia sẻ vị trí GPS cho cả phòng! 📍' : 'Shared GPS location with room! 📍');
      },
      () => {
        btn.disabled = false;
        btn.innerHTML = orig;
        showToast(state.lang === 'vi' ? 'Không lấy được GPS — hãy nhập khu vực bên dưới!' : 'GPS denied — type your area below!');
      },
      { enableHighAccuracy: false, timeout: 8000, maximumAge: 60000 }
    );
  });

  // Host Location: Manual Area Input
  document.getElementById('saveManualLocationBtn').addEventListener('click', () => {
    if (!isHost()) return;
    const inp = document.getElementById('manualLocationInput');
    const val = inp.value.trim();
    if (!val) {
      showToast(state.lang === 'vi' ? 'Nhập khu vực trước nhé (VD: Quận 7)!' : 'Enter an area first!');
      return;
    }
    playSound('pop');
    state.hostLocation = { type: 'text', label: val };
    updateLocationUI();
    broadcastRoomEvent('host_location', { location: state.hostLocation });
    trackEvent('host_set_manual_location', { area: val });
    showToast(state.lang === 'vi' ? `Đã đặt khu vực: ${val} 📍` : `Set search area: ${val} 📍`);
  });

  // Simulate join / Invite
  document.getElementById('simJoinBtn').addEventListener('click', () => {
    playSound('pop');
    if (state.isLive) { document.getElementById('copyRoomLinkBtn').click(); return; }
    if (state.participants.length >= 6) {
      showToast(state.lang === 'vi' ? 'Gói Free tối đa 6 người/phòng!' : 'Free tier max 6 players!');
      return;
    }
    const taken = new Set(state.participants.map(p => p.vi));
    const next = pickUniqueFoodieName(taken);
    state.participants.push({ id: 'bot_' + Date.now(), ...next, deviceLabel: 'Android Chrome', ipHash: '14.200.' + state.participants.length + '.x', isMe: false });
    trackEvent('friend_joined_room', { total: state.participants.length });
    renderScreen1();
  });

  // Copy room link
  document.getElementById('copyRoomLinkBtn').addEventListener('click', () => {
    playSound('pop');
    const link = document.getElementById('roomLinkText').textContent;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(link).catch(() => {});
    } else {
      const ta = document.createElement('textarea');
      ta.value = link;
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); } catch (e) {}
      document.body.removeChild(ta);
    }
    trackEvent('copy_room_link', { room: state.roomCode });
    showToast(state.lang === 'vi' ? 'Đã copy link phòng! Gửi hội bạn ngay 🔗' : 'Room link copied! Share with friends 🔗');
  });

  // Screen 1 -> 2 (Host locks roster & roundId)
  document.getElementById('startRoomBtn').addEventListener('click', () => {
    if (!isHost()) return;
    playSound('pop');
    state.liveDishSubmissions = {};
    state.liveSlashSubmissions = {};
    state.liveDishReadyIds = [];
    state.liveSlashReadyIds = [];
    trackEvent('start_game', { players: state.participants.length, live: state.isLive });
    if (state.isLive) {
      const roundId = 'r_' + Date.now();
      const roster = state.participants.map(p => ({
        id: p.id, emoji: p.emoji, vi: p.vi, en: p.en, isCreator: !!p.isCreator, deviceLabel: p.deviceLabel, ipHash: p.ipHash
      }));
      state.roundId = roundId;
      state.hostId = state.clientId;
      state.gameParticipants = roster.map(p => ({ ...p, isMe: p.id === state.clientId }));
      const startPayload = { roundId, hostId: state.clientId, roster, hostLocation: state.hostLocation, popularDishes: getCompactPopularDishesForSync() };
      state.lastHostPhase = 'start_game';
      state.lastHostPayload = startPayload;
      broadcastRoomEvent('start_game', startPayload);
    }
    goToScreen(2);
  });

  // Screen 2 Dropdown & Other
  document.getElementById('allergyDropdownTrigger').addEventListener('click', () => {
    playSound('pop');
    const menu = document.getElementById('allergyDropdownMenu');
    const chev = document.getElementById('allergyDropdownChevron');
    const isHidden = menu.classList.toggle('hidden');
    chev.style.transform = isHidden ? 'rotate(0deg)' : 'rotate(180deg)';
  });
  document.getElementById('otherAllergyCheck').addEventListener('change', (e) => {
    document.getElementById('otherAllergyInputWrap').classList.toggle('hidden', !e.target.checked);
  });
  document.getElementById('addOtherAllergyBtn').addEventListener('click', () => {
    const inp = document.getElementById('otherAllergyInput');
    const val = inp.value.trim();
    if (!val) return;
    playSound('pop');
    state.customAllergies.push(val);
    state.usedAllergyFilter = true;
    inp.value = '';
    trackEvent('add_custom_allergy', { value: val });
    renderScreen2();
  });
  document.getElementById('dietaryNotesInput').addEventListener('input', (e) => {
    state.notes = e.target.value;
  });

  // Screen 2 Nav
  document.getElementById('s2BackBtn').addEventListener('click', () => goToScreen(1));
  document.getElementById('s2NextBtn').addEventListener('click', () => {
    playSound('pop');
    trackEvent('submit_allergies', {
      count: state.selectedAllergies.size + state.customAllergies.length,
      has_notes: state.notes.trim().length > 0
    });
    goToScreen(3);
  });

  // Screen 3 Top Dropdown
  document.getElementById('myListDropdownBtn').addEventListener('click', () => {
    playSound('pop');
    const panel = document.getElementById('myListDropdownPanel');
    const chev = document.getElementById('myListChevron');
    const isHidden = panel.classList.toggle('hidden');
    chev.style.transform = isHidden ? 'rotate(0deg)' : 'rotate(180deg)';
  });

  // Screen 3 Custom Dish & Photo Upload
  document.getElementById('customDishNameInput').addEventListener('input', (e) => {
    if (!state.uploadedCustomImg) {
      document.getElementById('customDishPreviewImg').src = matchAccurateDishImage(e.target.value);
      document.getElementById('customImgTag').textContent = 'Auto';
    }
  });
  document.getElementById('customDishFileInput').addEventListener('change', (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const rawDataUrl = ev.target.result;
      const imgObj = new Image();
      imgObj.onload = () => {
        const maxDim = 220;
        let w = imgObj.width, h = imgObj.height;
        if (w > maxDim || h > maxDim) {
          if (w > h) { h = Math.round(h * maxDim / w); w = maxDim; }
          else { w = Math.round(w * maxDim / h); h = maxDim; }
        }
        const c = document.createElement('canvas');
        c.width = w; c.height = h;
        c.getContext('2d').drawImage(imgObj, 0, 0, w, h);
        state.uploadedCustomImg = c.toDataURL('image/jpeg', 0.55);
        document.getElementById('customDishPreviewImg').src = state.uploadedCustomImg;
        document.getElementById('customImgTag').textContent = 'Custom';
        trackEvent('upload_custom_dish_photo', { size_kb: Math.round(state.uploadedCustomImg.length / 1024) });
      };
      imgObj.onerror = () => {
        state.uploadedCustomImg = rawDataUrl;
        document.getElementById('customDishPreviewImg').src = rawDataUrl;
        document.getElementById('customImgTag').textContent = 'Custom';
      };
      imgObj.src = rawDataUrl;
    };
    reader.readAsDataURL(file);
  });

  document.getElementById('addCustomDishBtn').addEventListener('click', () => {
    const inp = document.getElementById('customDishNameInput');
    const name = inp.value.trim();
    if (!name) {
      showToast(state.lang === 'vi' ? 'Nhập tên món trước nhé!' : 'Enter a dish name first!');
      return;
    }
    playSound('pop');
    const img = state.uploadedCustomImg || matchAccurateDishImage(name);
    const newDish = {
      id: `custom_${state.clientId}_${Date.now()}`,
      vi: name,
      en: name,
      img
    };
    state.myAddedDishes.push(newDish);
    state.addedCustomDish = true;
    inp.value = '';
    state.uploadedCustomImg = null;
    document.getElementById('customDishFileInput').value = '';
    document.getElementById('customImgTag').textContent = 'Auto';
    trackEvent('add_custom_dish', { name });
    showToast(state.lang === 'vi' ? `Đã thêm "${name}" vào list!` : `Added "${name}" to list!`);
    renderScreen3();
  });

  // Screen 3 Nav
  document.getElementById('s3BackBtn').addEventListener('click', () => goToScreen(2));
  document.getElementById('s3NextBtn').addEventListener('click', () => {
    playSound('pop');
    if (state.myAddedDishes.length === 0) {
      const safe = getFilteredSuggestions();
      if (safe.length > 0) {
        state.myAddedDishes.push({ ...safe[0] });
        showToast(state.lang === 'vi' ? `Tự động thêm ${safe[0].vi} cho bạn!` : `Auto-added ${safe[0].en}!`);
      } else {
        showToast(state.lang === 'vi' ? 'Hãy tự nhập ít nhất 1 món an toàn trước khi đi tiếp!' : 'Please pitch at least 1 safe dish first!');
        return;
      }
    }
    trackEvent('finish_picking_dishes', { count: state.myAddedDishes.length });
    goToScreen(4);
  });

  // Waiting fast-forward (Demo & Host-only Live)
  document.getElementById('s4FastForwardBtn').addEventListener('click', () => {
    if (state.isLive && !isHost()) return;
    if (state.waitTimer) clearInterval(state.waitTimer);
    buildAggregatedDishPool();
    if (state.isLive) {
      const payload = { roundId: state.roundId, poolDishes: serializeDishesForBroadcast(state.poolDishes) };
      state.lastHostPhase = 'phase_slash';
      state.lastHostPayload = payload;
      broadcastRoomEvent('phase_slash', payload);
    } else {
      goToScreen(5);
    }
  });
  document.getElementById('s6FastForwardBtn').addEventListener('click', () => {
    if (state.isLive && !isHost()) return;
    if (state.waitTimer) clearInterval(state.waitTimer);
    computeFinalRanking();
    if (state.isLive) {
      const payload = { roundId: state.roundId, finalRanking: serializeRankingForBroadcast(state.finalRanking) };
      state.lastHostPhase = 'phase_results';
      state.lastHostPayload = payload;
      broadcastRoomEvent('phase_results', payload);
    } else {
      goToScreen(7);
    }
  });

  // Screen 5 Done
  document.getElementById('s5DoneBtn').addEventListener('click', () => {
    playSound('pop');
    trackEvent('finish_slashing', { slashed_count: state.mySlashedIds.size });
    goToScreen(6);
  });

  // Jumpscare modal
  document.getElementById('closeJumpscareBtn').addEventListener('click', () => {
    playSound('pop');
    document.getElementById('jumpscareModal').classList.add('hidden');
    trackEvent('click_view_ranking');
  });
  document.getElementById('replayJumpscareBtn').addEventListener('click', openJumpscarePopup);
  document.getElementById('jumpscareSfxBadge').addEventListener('click', () => {
    if (state.finalRanking[0]) playDishJumpscareSound(state.finalRanking[0]);
  });

  // Map click tracking
  document.getElementById('goToMapBtn').addEventListener('click', () => {
    state.clickedMap = true;
    trackEvent('click_go_to_map', { dish: state.selectedMapDish ? state.selectedMapDish.vi : '' });
    broadcastMyTelemetry();
  });

  // Play Again (Host-only in Live mode)
  document.getElementById('playAgainBtn').addEventListener('click', () => {
    if (state.isLive && !isHost()) return;
    playSound('pop');
    state.selectedAllergies.clear();
    state.customAllergies = [];
    state.notes = '';
    state.myAddedDishes = [];
    state.poolDishes = [];
    state.mySlashedIds.clear();
    state.finalRanking = [];
    document.getElementById('dietaryNotesInput').value = '';
    state.liveDishSubmissions = {};
    state.liveSlashSubmissions = {};
    if (state.isLive) broadcastRoomEvent('play_again', {});
    trackEvent('play_again');
    goToScreen(1);
  });

  // MVP Analytics Drawer
  function openMvp() {
    if (state.isLive) broadcastRoomEvent('telemetry_request', {});
    renderTelemetry();
    document.getElementById('mvpModal').classList.remove('hidden');
    trackEvent('open_mvp_dashboard');
  }
  document.getElementById('mvpDrawerBtn').addEventListener('click', openMvp);
  document.getElementById('openMvpFromEndBtn').addEventListener('click', openMvp);
  document.getElementById('closeMvpBtn').addEventListener('click', () => {
    document.getElementById('mvpModal').classList.add('hidden');
  });

  // MVP Tabs
  document.querySelectorAll('.mvp-tab').forEach(btn => {
    btn.addEventListener('click', () => {
      const tab = btn.getAttribute('data-mvp-tab');
      document.querySelectorAll('.mvp-tab').forEach(b => b.classList.remove('bg-[#FFD23F]'));
      btn.classList.add('bg-[#FFD23F]');
      ['tracking', 'behaviour', 'luna6'].forEach(tName => {
        document.getElementById(`mvp-tab-${tName}`).classList.toggle('hidden', tName !== tab);
      });
      renderTelemetry();
    });
  });

  // Palette Theme Switcher
  document.querySelectorAll('.theme-pick-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const theme = btn.getAttribute('data-theme-pick');
      document.body.setAttribute('data-theme', theme);
      document.querySelectorAll('.theme-pick-btn').forEach(b => {
        b.classList.remove('bg-[#FFD23F]');
        b.classList.add('bg-white');
      });
      btn.classList.remove('bg-white');
      btn.classList.add('bg-[#FFD23F]');
      trackEvent('switch_palette_theme', { theme });
    });
  });

  // Export Analytics JSON
  document.getElementById('exportTelemetryBtn').addEventListener('click', () => {
    const analytics = collectAggregatedAnalytics();
    const payload = JSON.stringify({
      room: state.roomCode,
      exported_at: new Date().toISOString(),
      host_location: state.hostLocation,
      summary: {
        people: analytics.peopleCount,
        unique_ips: analytics.uniqueIps,
        unique_devices: analytics.uniqueDevices,
        device_breakdown: analytics.deviceCounts,
        avg_stay_sec: analytics.avgStaySec,
        total_clicks: analytics.totalClicks,
        slash_rate_pct: analytics.slashRate,
        luna6_tokens_used: analytics.totalTokens,
        section_dwell_sec: analytics.secDwell,
        section_clicks: analytics.secClicks,
        behaviour: {
          used_allergy_filter: analytics.allergyUsers,
          pitched_custom_dish: analytics.customDishUsers,
          clicked_map: analytics.mapClickUsers
        }
      },
      events: state.events
    }, null, 2);
    const blob = new Blob([payload], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ant_mvp_analytics_${state.roomCode}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Exported MVP Analytics JSON!');
  });

  // Realtime Config Modal
  const rtModal = document.getElementById('realtimeConfigModal');
  document.getElementById('realtimeStatusBadge').addEventListener('click', () => {
    const creds = getSupabaseCreds();
    document.getElementById('rtUrlInput').value = creds.url;
    document.getElementById('rtKeyInput').value = creds.key;
    rtModal.classList.remove('hidden');
  });
  document.getElementById('closeRtConfigBtn').addEventListener('click', () => rtModal.classList.add('hidden'));
  document.getElementById('switchDemoModeBtn').addEventListener('click', () => {
    disconnectSupabase(true);
    rtModal.classList.add('hidden');
    showToast(state.lang === 'vi' ? 'Đã chuyển sang Demo Mode' : 'Switched to Demo Mode');
  });
  document.getElementById('saveRtConfigBtn').addEventListener('click', () => {
    const u = document.getElementById('rtUrlInput').value.trim();
    const k = document.getElementById('rtKeyInput').value.trim();
    if (!u || !k) {
      showToast(state.lang === 'vi' ? 'Vui lòng nhập đủ URL và Key!' : 'Please enter both URL and Key!');
      return;
    }
    try {
      localStorage.setItem('ant_sb_url', u);
      localStorage.setItem('ant_sb_key', k);
    } catch (e) {}
    rtModal.classList.add('hidden');
    connectSupabaseRealtime(u, k);
  });
}

// iOS Safari & mobile wake-up recovery
function handleMobileWakeUp() {
  if (state.rtStatus === 'demo') return;
  if (!state.channel || state.channel.state !== 'joined') {
    connectSupabaseRealtime();
  } else if (state.isLive) {
    trackMyPresence();
    if (state.roundId || !state.isCreator) {
      broadcastRoomEvent('sync_request', { clientId: state.clientId });
    }
  }
}

document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'visible') handleMobileWakeUp();
});
window.addEventListener('pageshow', (e) => { if (e.persisted) handleMobileWakeUp(); });
window.addEventListener('online', handleMobileWakeUp);
document.addEventListener('touchstart', () => { try { getAudioCtx(); } catch (e) {} }, { once: true, passive: true });

window.addEventListener('DOMContentLoaded', () => {
  state.popularDishes = loadPopularDishes();
  initParticipants();
  wireEvents();
  applyTranslations();
  renderScreen1();
  connectSupabaseRealtime();
  fetchPublicIpHash();
  trackEvent('session_start', { room: state.roomCode, device: state.deviceLabel });
});
