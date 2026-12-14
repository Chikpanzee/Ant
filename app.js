// =========================================================================
    // 1. ASSETS & REAL ACCURATE FOOD CATALOG
    // =========================================================================
    const FOOD_CATALOG = [
      {
        id: 'pho',
        vi: 'Phở Bò',
        en: 'Beef Pho',
        img: './assets/pho.jpg',
        allergens: [],
        keywords: ['pho', 'phở', 'bo', 'bò', 'nuoc', 'nước', 'noodle', 'beef']
      },
      {
        id: 'comtam',
        vi: 'Cơm Tấm Sườn Bì Chả',
        en: 'Broken Rice & Pork Chop',
        img: './assets/comtam.jpg',
        allergens: ['egg'],
        keywords: ['com', 'cơm', 'tam', 'tấm', 'suon', 'sườn', 'rice', 'pork']
      },
      {
        id: 'hutieu',
        vi: 'Hủ Tiếu Nam Vang',
        en: 'Nam Vang Noodle Soup',
        img: './assets/hutieu.jpg',
        allergens: ['shellfish', 'egg'],
        keywords: ['hu tieu', 'hủ tiếu', 'mi', 'mì', 'tom', 'tôm', 'soup']
      },
      {
        id: 'banhcanh',
        vi: 'Bánh Canh Cua',
        en: 'Crab Tapioca Noodle',
        img: './assets/banhcanh.jpg',
        allergens: ['shellfish', 'egg'],
        keywords: ['banh canh', 'bánh canh', 'cua', 'crab', 'hai san', 'hải sản']
      },
      {
        id: 'bundau',
        vi: 'Bún Đậu Mắm Tôm',
        en: 'Vermicelli & Fried Tofu',
        img: './assets/bundau.jpg',
        allergens: ['soy', 'shellfish', 'shrimppaste'],
        keywords: ['bun dau', 'bún đậu', 'mam tom', 'mắm tôm', 'dau hu', 'tofu']
      },
      {
        id: 'banhmi',
        vi: 'Bánh Mì Thịt Nướng',
        en: 'Vietnamese Banh Mi',
        img: './assets/banhmi.jpg',
        allergens: ['gluten'],
        keywords: ['banh mi', 'bánh mì', 'pate', 'sandwich', 'bread', 'burger']
      },
      {
        id: 'goicuon',
        vi: 'Gỏi Cuốn Tôm Thịt',
        en: 'Fresh Spring Rolls',
        img: './assets/goicuon.jpg',
        allergens: ['shellfish', 'peanuts'],
        keywords: ['goi cuon', 'gỏi cuốn', 'cuon', 'cuốn', 'spring roll', 'healthy', 'salad']
      },
      {
        id: 'bunbohue',
        vi: 'Bún Bò Huế',
        en: 'Spicy Hue Beef Noodle',
        img: './assets/bunbohue.jpg',
        allergens: ['spicy', 'shrimppaste'],
        keywords: ['bun bo', 'bún bò', 'hue', 'huế', 'cay', 'spicy']
      },
      {
        id: 'lauthai',
        vi: 'Lẩu Thái Hải Sản',
        en: 'Thai Seafood Hotpot',
        img: './assets/lauthai.jpg',
        allergens: ['shellfish', 'spicy'],
        keywords: ['lau', 'lẩu', 'hotpot', 'thai', 'thái', 'muc', 'mực', 'seafood']
      },
      {
        id: 'garan',
        vi: 'Gà Rán & Khoai Tây',
        en: 'Crispy Fried Chicken',
        img: './assets/garan.jpg',
        allergens: ['gluten', 'dairy'],
        keywords: ['ga', 'gà', 'ran', 'rán', 'chicken', 'khoai', 'fries', 'fastfood', 'pizza']
      },
      {
        id: 'sushi',
        vi: 'Sushi & Sashimi',
        en: 'Sushi & Sashimi Platter',
        img: './assets/sushi.jpg',
        allergens: ['soy', 'shellfish'],
        keywords: ['sushi', 'sashimi', 'ca hoi', 'cá hồi', 'nhat', 'nhật', 'japanese', 'fish']
      },
      {
        id: 'comchay',
        vi: 'Cơm Chay Thập Cẩm',
        en: 'Vietnamese Vegan Rice',
        img: './assets/comchay.jpg',
        allergens: ['soy'],
        keywords: ['chay', 'vegan', 'vegetarian', 'rau', 'nam', 'nấm', 'mushroom']
      }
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
      { emoji: '🍜', vi: 'Phở Tái Không Hành', en: 'No-Scallion Pho' },
      { emoji: '🧋', vi: 'Trà Sữa Full Topping', en: 'Boba Overload' },
      { emoji: '🥖', vi: 'Bánh Mì Giòn Tan', en: 'Crispy Baguette' },
      { emoji: '🌶️', vi: 'Bún Đậu Không Mắm', en: 'Tofu Rebel' },
      { emoji: '🍗', vi: 'Đùi Gà Khổng Lồ', en: 'Lord of Drumstick' },
      { emoji: '🍤', vi: 'Tôm Hùm Sợ Nước', en: 'Shy Shrimp' },
      { emoji: '🍚', vi: 'Cơm Tấm Sườn Cháy', en: 'Charred Pork Chop' },
      { emoji: '🥟', vi: 'Há Cảo Đêm Khuya', en: 'Midnight Dumpling' },
      { emoji: '🍣', vi: 'Cá Hồi Trượt Băng', en: 'Slippery Salmon' },
      { emoji: '🍲', vi: 'Nồi Lẩu Sôi Sục', en: 'Boiling Hotpot' }
    ];

    const PILL_COLORS = ['#FFD23F', '#F26E38', '#FAF6EC', '#D92B3A', '#A7F3D0'];

    // =========================================================================
    // 2. I18N DICTIONARY (VI / EN)
    // =========================================================================
    const I18N = {
      vi: {
        hook: 'Gamify what you get to eat',
        s1_sub: 'Hết cảnh "ăn gì cũng được" — cả nhóm tự lọc dị ứng, thả món rồi chém loại trừ để tìm chân ái trong 60 giây!',
        sim_join: '+ Thêm bạn',
        qr_hint: 'Quét QR để vào phòng cùng hội bạn',
        copy_btn: 'Copy',
        s1_start: 'Đủ người rồi — Bắt đầu!',
        s1_wait_host: 'Đang chờ chủ phòng (Host) bấm Bắt đầu...',
        s2_title: 'Bạn có dị ứng hoặc không ăn được gì không?',
        s2_desc: 'Hệ thống sẽ tự động loại bỏ các món chứa thành phần bạn chọn ở bước gợi ý.',
        s2_dropdown_placeholder: 'Chọn dị ứng / món kiêng (Dropdown)...',
        s2_other_label: 'Khác (tự nhập nếu menu không có)',
        s2_notes_title: 'Ghi chú thêm cho cả nhóm',
        back: 'Quay lại',
        s2_next_skip: 'Đi tiếp / Không chọn',
        s3_suggestions: 'Gợi ý món cho bạn',
        s3_custom_title: 'Tự đề xuất món bạn thèm',
        s3_upload_img: '📷 Tự tải ảnh',
        add: 'Thêm',
        s3_auto_hint: '*Hệ thống tự khớp ảnh thật chuẩn món theo từ khóa hoặc dùng ảnh bạn tải lên.',
        s3_done: 'Xong — Đi tiếp ➔',
        s4_sub: 'Chờ hội bạn chốt món xíu nbooo... Tự động qua vòng chém khi đủ người!',
        skip_wait: '⚡ Đủ người ngay (Demo)',
        s5_title: 'Chém món bạn KHÔNG thích!',
        s5_desc: 'Món nào bị chém nhiều nhất sẽ tụt HP. Chừa lại ít nhất 1 món nhé!',
        s5_done: 'Chốt món (Done)',
        s6_sub: 'Đang tổng hợp lượng máu HP còn lại của từng món...',
        s7_badge: '🏆 KẾT QUẢ CHUNG CUỘC',
        s7_ranking_title: 'Bảng xếp hạng Top 3 ít bị chém nhất',
        s7_map_sub: 'TP. Hồ Chí Minh • Mở Google Maps',
        go_to_map: 'Go to Map',
        play_again: '🔄 Chơi vòng mới',
        view_telemetry: '📊 Xem Tracking & Tokenomics',
        view_ranking: '🏆 Xem xếp hạng & Bản đồ'
      },
      en: {
        hook: 'Gamify what you get to eat',
        s1_sub: 'End the "anything is fine" loop — filter allergies, pitch dishes, and Fruit-Ninja slash your dislikes in 60 seconds!',
        sim_join: '+ Sim Friend',
        qr_hint: 'Scan QR to join your squad room',
        copy_btn: 'Copy',
        s1_start: 'Squad ready — Start!',
        s1_wait_host: 'Waiting for the Host to start...',
        s2_title: 'Any allergies or foods you avoid?',
        s2_desc: 'We automatically filter out conflicting dishes on the next screen.',
        s2_dropdown_placeholder: 'Select allergies / dislikes (Dropdown)...',
        s2_other_label: 'Other (type if not in menu)',
        s2_notes_title: 'Extra notes for the group',
        back: 'Back',
        s2_next_skip: 'Next / None',
        s3_suggestions: 'Smart Suggestions',
        s3_custom_title: 'Propose your own craving',
        s3_upload_img: '📷 Upload photo',
        add: 'Add',
        s3_auto_hint: '*Auto-matches an accurate real food photo by keyword or uses your uploaded photo.',
        s3_done: 'Done — Continue ➔',
        s4_sub: 'Waiting for everyone to pitch dishes... Auto-advancing to Slash Arena!',
        skip_wait: '⚡ Complete Now (Demo)',
        s5_title: 'Slash dishes you DON\'T want!',
        s5_desc: 'Each slash drains dish HP. Leave at least 1 dish alive!',
        s5_done: 'Lock In (Done)',
        s6_sub: 'Calculating remaining HP across all players...',
        s7_badge: '🏆 FINAL VERDICT',
        s7_ranking_title: 'Top 3 Survivors (Least Slashed)',
        s7_map_sub: 'Ho Chi Minh City • Open Google Maps',
        go_to_map: 'Go to Map',
        play_again: '🔄 Play Again',
        view_telemetry: '📊 View Tracking & Tokenomics',
        view_ranking: '🏆 View Ranking & Map'
      }
    };

    // =========================================================================
    // 3. STATE & TELEMETRY / TOKENOMICS BACK-END ENGINE
    // =========================================================================
    // =========================================================================
    // 2.5 SUPABASE REALTIME CONFIG (PRE-FILLED WITH YOUR PROJECT CREDENTIALS)
    // =========================================================================
    const DEFAULT_SUPABASE_URL = 'https://okmrslcfzaamqxvrbqnr.supabase.co';
    const DEFAULT_SUPABASE_ANON_KEY = 'sb_publishable_XTBEcjj09buzW89uWOqGaA_U76HU3wQ';

    function hasRoomParamInUrl() {
      try {
        const raw = new URLSearchParams(window.location.search).get('room');
        return !!(raw && raw.trim().length >= 3);
      } catch (e) { return false; }
    }

    function getInitialRoomCode() {
      try {
        const params = new URLSearchParams(window.location.search);
        const raw = params.get('room');
        if (raw) {
          const clean = raw.trim().toUpperCase().replace(/[^A-Z0-9_-]/g, '').slice(0, 12);
          if (clean.length >= 3) return clean;
        }
      } catch (e) {}
      return 'ANT' + Math.floor(1000 + Math.random() * 8999);
    }

    const state = {
      lang: 'vi',
      soundOn: true,
      currentScreen: 1,
      roomCode: getInitialRoomCode(),
      isCreator: !hasRoomParamInUrl(),
      clientId: 'u_' + Math.random().toString(36).slice(2, 10),
      joinedAt: Date.now(),
      roundId: null,
      hostId: null,
      isLive: false,
      rtStatus: 'connecting', // 'connecting' | 'live' | 'demo' | 'error'
      supabaseClient: null,
      channel: null,
      gameParticipants: [],     // locked roster when Host starts round
      liveDishSubmissions: {},  // { [clientId]: Array<dish> }
      liveSlashSubmissions: {}, // { [clientId]: Array<dishId> }
      liveDishReadyIds: [],
      liveSlashReadyIds: [],
      resyncTimer: null,
      me: null,
      participants: [],
      selectedAllergies: new Set(),
      customAllergies: [],
      notes: '',
      myAddedDishes: [], // array of { id, vi, en, img, by }
      uploadedCustomImg: null,
      poolDishes: [], // aggregated from me + friends
      mySlashedIds: new Set(),
      finalRanking: [],
      selectedMapDish: null,
      waitTimer: null,
      // Telemetry & Tokenomics
      screenEnterTime: Date.now(),
      dwellTimes: [],
      events: [],
      tokensUsedSession: 0,
      tokensSavedSession: 0
    };

    // Web Audio API Synthesizer (no external audio files needed)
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
          // Sharp Fruit Ninja blade whoosh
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
          // Exciting celebratory fanfare chord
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

    function trackEvent(eventName, meta = {}) {
      const entry = {
        ts: new Date().toLocaleTimeString('vi-VN', { hour12: false }),
        screen: `P${state.currentScreen}`,
        event: eventName,
        meta
      };
      state.events.unshift(entry);
      if (state.events.length > 100) state.events.pop();
      try {
        localStorage.setItem('ant_mvp_events', JSON.stringify(state.events.slice(0, 40)));
      } catch (e) {}
      renderTelemetry();
    }

    function showToast(msg) {
      const bar = document.getElementById('toastBar');
      bar.textContent = msg;
      bar.classList.add('show');
      clearTimeout(bar._t);
      bar._t = setTimeout(() => bar.classList.remove('show'), 2100);
    }

    function t(key) {
      return (I18N[state.lang] && I18N[state.lang][key]) || key;
    }

    function dishName(dish) {
      return state.lang === 'vi' ? dish.vi : (dish.en || dish.vi);
    }

    function memberName(m) {
      return state.lang === 'vi' ? m.vi : m.en;
    }

    // =========================================================================
    // 4. DETERMINISTIC QR CODE CANVAS GENERATOR (100% SELF-CONTAINED)
    // =========================================================================
    function getRoomShareUrl() {
      try {
        if (window.location.protocol === 'http:' || window.location.protocol === 'https:') {
          const base = window.location.origin + window.location.pathname;
          return `${base}?room=${encodeURIComponent(state.roomCode)}`;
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
    // 4.5 SUPABASE REALTIME ENGINE (PRESENCE + BROADCAST — ZERO DB NEEDED)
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
        if (savedUrl && savedKey) {
          url = savedUrl;
          key = savedKey;
        }
      } catch (e) {}
      return { url: (url || '').trim(), key: (key || '').trim() };
    }

    function serializeDishesForBroadcast(dishes) {
      return dishes.map(d => {
        const isCatalog = FOOD_CATALOG.some(c => c.id === d.id);
        if (isCatalog) {
          return { id: d.id, isCatalog: true, by: d.by };
        }
        return { id: d.id, isCatalog: false, vi: d.vi, en: d.en || d.vi, img: d.img, by: d.by };
      });
    }

    function hydrateDishesFromBroadcast(items) {
      return (items || []).map(d => {
        if (d.isCatalog) {
          const found = FOOD_CATALOG.find(c => c.id === d.id);
          if (found) return { ...found, by: d.by };
        }
        return {
          id: d.id,
          vi: d.vi || 'Món lạ',
          en: d.en || d.vi || 'Dish',
          img: d.img || matchAccurateDishImage(d.vi || ''),
          by: d.by || 'Foodie'
        };
      });
    }

    function broadcastRoomEvent(eventName, payload = {}) {
      if (!state.isLive || !state.channel) return;
      try {
        state.channel.send({
          type: 'broadcast',
          event: eventName,
          payload: { ...payload, senderId: state.clientId, ts: Date.now() }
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

    function serializeRankingForBroadcast(ranking) {
      return (ranking || []).map(d => {
        const isCatalog = FOOD_CATALOG.some(c => c.id === d.id);
        if (isCatalog) {
          return { id: d.id, isCatalog: true, by: d.by, totalSlashes: d.totalSlashes, hp: d.hp };
        }
        return { id: d.id, isCatalog: false, vi: d.vi, en: d.en || d.vi, img: d.img, by: d.by, totalSlashes: d.totalSlashes, hp: d.hp };
      });
    }

    function hydrateRankingFromBroadcast(items) {
      return (items || []).map(d => {
        const base = hydrateDishesFromBroadcast([d])[0];
        return { ...base, totalSlashes: d.totalSlashes || 0, hp: typeof d.hp === 'number' ? d.hp : 100 };
      });
    }

    function syncPresenceParticipants() {
      if (!state.channel) return;
      const pState = state.channel.presenceState();
      const list = [];
      Object.keys(pState).forEach(key => {
        const metas = pState[key];
        if (metas && metas.length > 0) {
          const m = metas[metas.length - 1];
          list.push({
            id: m.id || key,
            emoji: m.emoji || '🍜',
            vi: m.vi || 'Foodie Ẩn Danh',
            en: m.en || 'Mystery Foodie',
            joinedAt: m.joinedAt || 0,
            isCreator: !!m.isCreator,
            isMe: (m.id || key) === state.clientId
          });
        }
      });
      if (list.length > 0) {
        // Creator is ALWAYS first regardless of phone clock skew; tie-break by joinedAt then id
        list.sort((a, b) => (b.isCreator ? 1 : 0) - (a.isCreator ? 1 : 0) || a.joinedAt - b.joinedAt || a.id.localeCompare(b.id));
        state.participants = list;
        if (state.currentScreen === 1) renderScreen1();
        if (state.currentScreen === 4) refreshLiveWaitingUI(4);
        if (state.currentScreen === 6) refreshLiveWaitingUI(6);
      }
    }

    function disconnectSupabase(switchToDemo = false) {
      if (state.resyncTimer) {
        clearInterval(state.resyncTimer);
        state.resyncTimer = null;
      }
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
            broadcastRoomEvent('phase_slash', {
              roundId: state.roundId,
              poolDishes: serializeDishesForBroadcast(state.poolDishes)
            });
          }, 500);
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
            broadcastRoomEvent('phase_results', {
              roundId: state.roundId,
              finalRanking: serializeRankingForBroadcast(state.finalRanking)
            });
          }, 500);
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
        const channelName = `ant-room-${state.roomCode}`;
        const ch = state.supabaseClient.channel(channelName, {
          config: {
            broadcast: { self: true },
            presence: { key: state.clientId }
          }
        });

        ch.on('presence', { event: 'sync' }, () => {
          syncPresenceParticipants();
        });

        // 1. Host starts the round with a locked roster & roundId
        ch.on('broadcast', { event: 'start_game' }, ({ payload }) => {
          if (!payload || !payload.roundId) return;
          if (state.roundId === payload.roundId && state.currentScreen >= 2) return;
          state.roundId = payload.roundId;
          state.hostId = payload.hostId || null;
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

        // 2. Player submits dishes -> Host collects & broadcasts progress_sync
        ch.on('broadcast', { event: 'submit_dishes' }, ({ payload }) => {
          if (!payload || !payload.clientId) return;
          if (state.roundId && payload.roundId && payload.roundId !== state.roundId) return;
          const alreadyHad = !!state.liveDishSubmissions[payload.clientId];
          state.liveDishSubmissions[payload.clientId] = hydrateDishesFromBroadcast(payload.dishes);
          if (!state.liveDishReadyIds.includes(payload.clientId)) {
            state.liveDishReadyIds.push(payload.clientId);
          }
          if (isHost()) {
            hostCheckAndAdvance(4);
          }
          if (state.currentScreen === 4) {
            if (!alreadyHad) playSound('pop');
            refreshLiveWaitingUI(4);
          }
        });

        // 3. Player submits slashes -> Host collects & broadcasts progress_sync
        ch.on('broadcast', { event: 'submit_slashes' }, ({ payload }) => {
          if (!payload || !payload.clientId) return;
          if (state.roundId && payload.roundId && payload.roundId !== state.roundId) return;
          const alreadyHad = !!state.liveSlashSubmissions[payload.clientId];
          state.liveSlashSubmissions[payload.clientId] = Array.isArray(payload.slashedIds) ? payload.slashedIds : [];
          if (!state.liveSlashReadyIds.includes(payload.clientId)) {
            state.liveSlashReadyIds.push(payload.clientId);
          }
          if (isHost()) {
            hostCheckAndAdvance(6);
          }
          if (state.currentScreen === 6) {
            if (!alreadyHad) playSound('pop');
            refreshLiveWaitingUI(6);
          }
        });

        // 4. Host broadcasts authoritative waiting-room progress so all 6 phones stay in sync
        ch.on('broadcast', { event: 'progress_sync' }, ({ payload }) => {
          if (!payload || (state.roundId && payload.roundId !== state.roundId)) return;
          if (payload.phase === 4 && Array.isArray(payload.readyIds)) {
            state.liveDishReadyIds = payload.readyIds;
            if (state.currentScreen === 4) refreshLiveWaitingUI(4);
          } else if (payload.phase === 6 && Array.isArray(payload.readyIds)) {
            state.liveSlashReadyIds = payload.readyIds;
            if (state.currentScreen === 6) refreshLiveWaitingUI(6);
          }
        });

        // 5. Host broadcasts canonical dish pool -> ALL players enter Screen 5 together
        ch.on('broadcast', { event: 'phase_slash' }, ({ payload }) => {
          if (!payload || (state.roundId && payload.roundId !== state.roundId)) return;
          if (state.currentScreen >= 5) return; // Never re-jump if already on 5/6/7
          state.poolDishes = hydrateDishesFromBroadcast(payload.poolDishes);
          state.mySlashedIds = new Set();
          playSound('pop');
          goToScreen(5);
        });

        // 6. Host broadcasts canonical final ranking -> ALL players enter Screen 7 together
        ch.on('broadcast', { event: 'phase_results' }, ({ payload }) => {
          if (!payload || (state.roundId && payload.roundId !== state.roundId)) return;
          if (state.currentScreen >= 7) return; // Never re-jump if already on 7
          state.finalRanking = hydrateRankingFromBroadcast(payload.finalRanking);
          state.selectedMapDish = state.finalRanking[0] || null;
          goToScreen(7);
        });

        // 7. Host resets room for a new round
        ch.on('broadcast', { event: 'play_again' }, () => {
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
            await ch.track({
              id: state.clientId,
              emoji: state.me.emoji,
              vi: state.me.vi,
              en: state.me.en,
              joinedAt: state.joinedAt,
              isCreator: state.isCreator
            });
            trackEvent('supabase_realtime_connected', { room: state.roomCode });
          } else if (status === 'CHANNEL_ERROR' || status === 'TIMED_OUT') {
            state.rtStatus = 'error';
            updateRealtimeBadge();
            if (state.currentScreen === 1) {
              state.isLive = false;
              showToast(state.lang === 'vi' ? 'Mất kết nối Supabase — thử tải lại hoặc dùng Demo Mode' : 'Supabase disconnected — retry or use Demo Mode');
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
      if (state.currentScreen !== num) {
        state.dwellTimes.push(dwellSec);
        trackEvent('screen_transition', { from: `P${state.currentScreen}`, to: `P${num}`, dwell_s: Number(dwellSec.toFixed(1)) });
      }
      state.screenEnterTime = now;
      state.currentScreen = num;

      if (state.waitTimer) {
        clearInterval(state.waitTimer);
        state.waitTimer = null;
      }
      if (state.resyncTimer) {
        clearInterval(state.resyncTimer);
        state.resyncTimer = null;
      }

      document.querySelectorAll('.screen-container').forEach(el => el.classList.remove('active'));
      const target = document.getElementById(`screen-${num}`);
      if (target) target.classList.add('active');

      // Update progress strip
      document.querySelectorAll('[data-step-dot]').forEach(dot => {
        const step = Number(dot.getAttribute('data-step-dot'));
        if (step < num) {
          dot.style.background = 'var(--accent)';
        } else if (step === num) {
          dot.style.background = 'var(--ink)';
        } else {
          dot.style.background = '#FAF6EC';
        }
      });

      window.scrollTo({ top: 0, behavior: 'smooth' });

      if (num === 1) renderScreen1();
      if (num === 2) renderScreen2();
      if (num === 3) renderScreen3();
      if (num === 4) startWaitingRoom(4);
      if (num === 5) renderScreen5();
      if (num === 6) startWaitingRoom(6);
      if (num === 7) renderScreen7(true);
    }

    function applyTranslations() {
      document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        el.textContent = t(key);
      });
      document.getElementById('langToggleBtn').textContent = state.lang === 'vi' ? 'VI 🇻🇳' : 'EN 🇬🇧';
      document.getElementById('userAvatarEmoji').textContent = state.me.emoji;
      document.getElementById('userNicknameLabel').textContent = memberName(state.me);

      // Re-render current screen dynamic labels
      if (state.currentScreen === 1) renderScreen1();
      if (state.currentScreen === 2) renderScreen2();
      if (state.currentScreen === 3) renderScreen3();
      if (state.currentScreen === 5) renderScreen5();
      if (state.currentScreen === 7) renderScreen7(false);
    }

    function isHost() {
      if (!state.isLive) return true; // Demo Mode: vẫn là Host để tự test
      if (state.roundId && state.hostId) {
        return state.hostId === state.clientId;
      }
      if (!state.participants || state.participants.length === 0) return state.isCreator;
      return state.participants[0].id === state.clientId;
    }

    // --- SCREEN 1 ---
    function renderScreen1() {
      const count = state.participants.length;
      document.getElementById('roomCodeBadge').textContent = `ROOM #${state.roomCode}`;
      const url = getRoomShareUrl();
      document.getElementById('roomLinkText').textContent = url;
      drawRoomQR(url);
      updateRealtimeBadge();
      const simBtn = document.getElementById('simJoinBtn');
      if (simBtn) {
        simBtn.textContent = state.isLive
          ? (state.lang === 'vi' ? '🔗 Mời bạn' : '🔗 Invite')
          : t('sim_join');
      }

      document.getElementById('participantCountHeading').textContent =
        state.lang === 'vi' ? `Đã có ${count} người tham gia` : `${count} foodies in the room`;

      const container = document.getElementById('participantPills');
      container.innerHTML = '';
      state.participants.forEach((p, idx) => {
        const bg = PILL_COLORS[idx % PILL_COLORS.length];
        const textColor = (bg === '#D92B3A' || bg === '#F26E38') ? '#FFFFFF' : '#221814';
        const pill = document.createElement('span');
        pill.className = 'neo-pill px-3 py-1 text-xs inline-flex items-center gap-1';
        pill.style.background = bg;
        pill.style.color = textColor;
        const hostTag = idx === 0 ? '👑 ' : '';
        const youTag = p.isMe ? (state.lang === 'vi' ? ' (Bạn)' : ' (You)') : '';
        pill.textContent = `${hostTag}${p.emoji} ${memberName(p)}${youTag}`;
        container.appendChild(pill);
      });

      const hostNow = isHost();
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
        label.className = 'flex items-center gap-2 p-2 rounded-lg border-2 border-[#221814] cursor-pointer text-xs font-bold transition-colors ' + (checked ? 'bg-[#FFD23F]' : 'bg-[#FAF6EC]');
        label.innerHTML = `<input type="checkbox" class="w-4 h-4 accent-[#D92B3A]" ${checked ? 'checked' : ''} data-allergy-id="${opt.id}" /><span>${state.lang === 'vi' ? opt.vi : opt.en}</span>`;
        label.querySelector('input').addEventListener('change', (e) => {
          playSound('pop');
          if (e.target.checked) state.selectedAllergies.add(opt.id);
          else state.selectedAllergies.delete(opt.id);
          trackEvent('toggle_allergy', { allergy: opt.id, selected: e.target.checked });
          renderScreen2();
        });
        grid.appendChild(label);
      });

      // Tags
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
        chip.className = 'neo-pill px-2.5 py-0.5 text-[11px] bg-[#D92B3A] text-white inline-flex items-center gap-1';
        chip.innerHTML = `<span>${item.label}</span><button type="button" class="font-black ml-0.5">×</button>`;
        chip.querySelector('button').addEventListener('click', () => {
          if (item.type === 'std') state.selectedAllergies.delete(item.key);
          else state.customAllergies.splice(item.key, 1);
          renderScreen2();
        });
        tagsWrap.appendChild(chip);
      });

      // Update dropdown label & Next button label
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

    // --- SCREEN 3 ---
    function matchAccurateDishImage(text) {
      const normalized = (text || '').toLowerCase().trim();
      if (!normalized) return FOOD_CATALOG[0].img;
      for (const dish of FOOD_CATALOG) {
        if (dish.vi.toLowerCase().includes(normalized) || dish.en.toLowerCase().includes(normalized)) {
          return dish.img;
        }
        for (const kw of dish.keywords) {
          if (normalized.includes(kw)) return dish.img;
        }
      }
      // Deterministic accurate fallback from catalog
      let hash = 0;
      for (let i = 0; i < normalized.length; i++) hash = (hash * 31 + normalized.charCodeAt(i)) % FOOD_CATALOG.length;
      return FOOD_CATALOG[Math.abs(hash)].img;
    }

    function getFilteredSuggestions() {
      const safe = FOOD_CATALOG.filter(dish => {
        for (const a of state.selectedAllergies) {
          if (dish.allergens.includes(a)) return false;
        }
        for (const custom of state.customAllergies) {
          const c = custom.toLowerCase();
          if (dish.vi.toLowerCase().includes(c) || dish.en.toLowerCase().includes(c)) return false;
        }
        return true;
      });
      return safe.length > 0 ? safe : FOOD_CATALOG.slice(0, 4);
    }

    function renderMyAddedListDropdown() {
      const count = state.myAddedDishes.length;
      document.getElementById('myListCountLabel').textContent = state.lang === 'vi'
        ? `Món bạn đã thêm (${count})`
        : `Your picked dishes (${count})`;

      const panel = document.getElementById('myListDropdownPanel');
      if (count === 0) {
        panel.innerHTML = `<div class="text-xs font-semibold text-[#5C504A] text-center py-2">${state.lang === 'vi' ? 'Chưa có món nào — bấm Add + bên dưới nhé!' : 'No dishes yet — tap Add + below!'}</div>`;
        return;
      }
      panel.innerHTML = '';
      state.myAddedDishes.forEach(d => {
        const row = document.createElement('div');
        row.className = 'flex items-center justify-between gap-2 p-1.5 rounded-xl border-2 border-[#221814] bg-[#FAF6EC]';
        row.innerHTML = `
          <div class="flex items-center gap-2 min-w-0">
            <img src="${d.img}" alt="${dishName(d)}" class="w-10 h-8 rounded-lg object-cover border border-[#221814] shrink-0" />
            <span class="text-xs font-extrabold truncate">${dishName(d)}</span>
          </div>
          <button type="button" class="w-6 h-6 rounded-full bg-[#D92B3A] text-white font-black text-xs shrink-0">×</button>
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
        badge.textContent = state.lang === 'vi' ? `Đã lọc ${filteredOut} món dị ứng` : `Filtered ${filteredOut} unsafe`;
        badge.style.background = '#FFD23F';
      } else {
        badge.textContent = state.lang === 'vi' ? 'Gợi ý chuẩn vị • 0 token' : 'Smart Picks • 0 token';
        badge.style.background = '#E4F1C3';
      }

      // Compute Luna6 token optimization metric
      const hasFreeText = (state.notes.trim().length > 0 || state.customAllergies.length > 0);
      state.tokensUsedSession = hasFreeText ? 165 : 0;
      state.tokensSavedSession = 1450 - state.tokensUsedSession;
      const liveTokenEl = document.getElementById('liveTokenCount');
      if (liveTokenEl) liveTokenEl.textContent = `~${state.tokensUsedSession} tokens`;

      const grid = document.getElementById('suggestedDishesGrid');
      grid.innerHTML = '';
      suggestions.slice(0, 6).forEach(dish => {
        const isAdded = state.myAddedDishes.some(x => x.id === dish.id);
        const card = document.createElement('div');
        card.className = 'neo-card-sm overflow-hidden bg-white flex flex-col justify-between';
        card.innerHTML = `
          <div>
            <div class="h-24 overflow-hidden border-b-2 border-[#221814] bg-[#E4F1C3]">
              <img src="${dish.img}" alt="${dishName(dish)}" class="w-full h-full object-cover" />
            </div>
            <div class="p-2 pb-1.5">
              <div class="text-xs font-black leading-tight line-clamp-2">${dishName(dish)}</div>
            </div>
          </div>
          <div class="p-2 pt-0">
            <button type="button" class="w-full py-1.5 rounded-lg border-2 border-[#221814] text-xs font-black transition-colors ${isAdded ? 'bg-[#E4F1C3] text-[#166534]' : 'bg-[#FFD23F] text-[#221814]'}">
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
            state.myAddedDishes.push({ ...dish, by: memberName(state.me) });
            trackEvent('pick_suggestion', { dish: dish.vi });
          }
          renderScreen3();
        });
        grid.appendChild(card);
      });

      // Custom preview init
      const preview = document.getElementById('customDishPreviewImg');
      if (!state.uploadedCustomImg) {
        const val = document.getElementById('customDishNameInput').value;
        preview.src = matchAccurateDishImage(val);
      } else {
        preview.src = state.uploadedCustomImg;
      }
    }

    // --- SCREEN 4 & 6 WAITING ROOMS (HOST-AUTHORITATIVE LIVE + DEMO FALLBACK) ---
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

      if (isAddPhase) {
        counterEl.textContent = state.lang === 'vi'
          ? `${doneCount} / ${total} người đã thêm món`
          : `${doneCount} / ${total} players added dishes`;
      } else {
        counterEl.textContent = state.lang === 'vi'
          ? `${doneCount} / ${total} người đã chém xong`
          : `${doneCount} / ${total} players finished slashing`;
      }

      barEl.style.width = `${Math.min(100, Math.round((doneCount / total) * 100))}%`;

      listEl.innerHTML = '';
      roster.forEach(p => {
        const ready = readyIds.has(p.id);
        const chip = document.createElement('span');
        chip.className = 'neo-pill px-2.5 py-0.5 text-[11px]';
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

      // Only Host decides when all players are done & broadcasts canonical next phase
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

        // Re-broadcast submission periodically (every 3s) in case Host missed a packet on mobile
        if (state.resyncTimer) clearInterval(state.resyncTimer);
        state.resyncTimer = setInterval(() => {
          if (state.currentScreen !== screenNum) {
            clearInterval(state.resyncTimer);
            state.resyncTimer = null;
            return;
          }
          sendMySubmission();
        }, 3000);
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

        if (isAddPhase) {
          counterEl.textContent = state.lang === 'vi'
            ? `${doneCount} / ${total} người đã thêm món`
            : `${doneCount} / ${total} players added dishes`;
        } else {
          counterEl.textContent = state.lang === 'vi'
            ? `${doneCount} / ${total} người đã chém xong`
            : `${doneCount} / ${total} players finished slashing`;
        }

        barEl.style.width = `${Math.round((doneCount / total) * 100)}%`;

        listEl.innerHTML = '';
        state.participants.forEach((p, idx) => {
          const ready = idx < doneCount;
          const chip = document.createElement('span');
          chip.className = 'neo-pill px-2.5 py-0.5 text-[11px]';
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
            if (isAddPhase) {
              buildAggregatedDishPool();
              goToScreen(5);
            } else {
              computeFinalRanking();
              goToScreen(7);
            }
          }, 550);
        }
      }, 900);
    }

    function buildAggregatedDishPool() {
      const map = new Map();

      if (state.isLive && Object.keys(state.liveDishSubmissions).length > 0) {
        // Combine all real players' submitted dishes deterministically
        const sortedIds = Object.keys(state.liveDishSubmissions).sort();
        sortedIds.forEach(cid => {
          const list = state.liveDishSubmissions[cid] || [];
          list.forEach(d => {
            if (!map.has(d.id)) map.set(d.id, d);
          });
        });
        // Ensure at least 3 dishes so slashing is fun even in 1-2 player tests
        if (map.size < 3) {
          for (const d of FOOD_CATALOG) {
            if (map.size >= 4) break;
            if (!map.has(d.id)) map.set(d.id, { ...d, by: 'Ăn\'t Bot' });
          }
        }
        state.poolDishes = Array.from(map.values());
        state.mySlashedIds = new Set();
        return;
      }

      // Demo Mode fallback
      const userPicks = state.myAddedDishes.length > 0
        ? state.myAddedDishes
        : getFilteredSuggestions().slice(0, 2).map(d => ({ ...d, by: memberName(state.me) }));

      userPicks.forEach(d => map.set(d.id, d));

      const safe = getFilteredSuggestions();
      const friends = state.participants.filter(p => !p.isMe);
      friends.forEach((f, i) => {
        const pick = safe[(i + 2) % safe.length];
        if (pick && !map.has(pick.id)) {
          map.set(pick.id, { ...pick, by: memberName(f) });
        }
      });

      for (const d of safe) {
        if (map.size >= 5) break;
        if (!map.has(d.id)) {
          map.set(d.id, { ...d, by: friends[0] ? memberName(friends[0]) : 'Bot Foodie' });
        }
      }

      state.poolDishes = Array.from(map.values());
      state.mySlashedIds = new Set();
    }

    function spawnSlashSparks(card) {
      const colors = ['#FFFFFF', '#FFD23F', '#F26E38', '#D92B3A'];
      for (let i = 0; i < 14; i++) {
        const spark = document.createElement('span');
        spark.className = 'slash-spark';
        const angle = (Math.PI * 2 * i) / 14 + (Math.random() - 0.5) * 0.45;
        const dist = 36 + Math.random() * 72;
        const sx = Math.round(Math.cos(angle) * dist) + 'px';
        const sy = Math.round(Math.sin(angle) * dist) + 'px';
        const size = (4 + Math.random() * 5).toFixed(1) + 'px';
        spark.style.setProperty('--sx', sx);
        spark.style.setProperty('--sy', sy);
        spark.style.width = size;
        spark.style.height = size;
        spark.style.background = colors[i % colors.length];
        spark.style.boxShadow = `0 0 8px ${colors[i % colors.length]}`;
        card.appendChild(spark);
        setTimeout(() => spark.remove(), 500);
      }
    }

    // --- SCREEN 5: FRUIT NINJA SLASH ARENA ---
    function renderScreen5() {
      document.getElementById('slashCountBadge').textContent = `${state.mySlashedIds.size} ⚔️`;
      const list = document.getElementById('slashArenaList');
      list.innerHTML = '';

      state.poolDishes.forEach(dish => {
        const isSlashed = state.mySlashedIds.has(dish.id);
        const card = document.createElement('div');
        card.className = `neo-card-sm dish-slash-card p-2.5 flex items-center gap-3 bg-[#FAF6EC] ${isSlashed ? 'slashed' : ''}`;
        card.innerHTML = `
          <div class="slash-flash"></div>
          <div class="slash-blade"></div>
          <div class="slash-scar"></div>
          <img src="${dish.img}" alt="${dishName(dish)}" class="w-20 h-16 rounded-xl object-cover border-2 border-[#221814] shrink-0" />
          <div class="flex-1 min-w-0">
            <div class="dish-title text-sm font-black leading-tight truncate">${dishName(dish)}</div>
            <div class="text-[11px] font-bold text-[#5C504A] mt-0.5 truncate">
              ${state.lang === 'vi' ? 'Đề xuất bởi' : 'By'}: ${dish.by}
            </div>
          </div>
          <button type="button" class="neo-btn px-3.5 py-2 text-xs shrink-0 ${isSlashed ? 'bg-[#FAF6EC] text-[#221814]' : 'bg-[#D92B3A] text-white'}">
            ${isSlashed ? (state.lang === 'vi' ? 'Hoàn tác' : 'Undo') : '⚔️ SLASH'}
          </button>
        `;

        const btn = card.querySelector('button');
        btn.addEventListener('click', () => {
          if (!isSlashed) {
            // Prevent slashing all dishes
            if (state.mySlashedIds.size >= state.poolDishes.length - 1) {
              showToast(state.lang === 'vi' ? 'Chừa lại ít nhất 1 món để ăn chứ!' : 'Keep at least 1 dish alive!');
              return;
            }
            playSound('slash');
            state.mySlashedIds.add(dish.id);
            trackEvent('slash_dish', { dish: dish.vi });
            // Trigger Fruit Ninja katana slash + 14 spark particles before re-render
            spawnSlashSparks(card);
            card.classList.add('slashing', 'shake', 'slashed');
            btn.textContent = state.lang === 'vi' ? 'Hoàn tác' : 'Undo';
            btn.className = 'neo-btn px-3.5 py-2 text-xs shrink-0 bg-[#FAF6EC] text-[#221814]';
            document.getElementById('slashCountBadge').textContent = `${state.mySlashedIds.size} ⚔️`;
            setTimeout(() => {
              card.classList.remove('slashing', 'shake');
              renderScreen5();
            }, 460);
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

    // --- SCREEN 7: RANKING + JUMPSCARE POP-UP ---
    function computeFinalRanking() {
      const totalPlayers = Math.max(1, getActiveRoster().length);

      if (state.isLive && Object.keys(state.liveSlashSubmissions).length > 0) {
        const slashCounts = {};
        Object.values(state.liveSlashSubmissions).forEach(arr => {
          (arr || []).forEach(id => {
            slashCounts[id] = (slashCounts[id] || 0) + 1;
          });
        });
        const scored = state.poolDishes.map(dish => {
          const totalSlashes = slashCounts[dish.id] || 0;
          const hp = Math.max(5, Math.round(((totalPlayers - totalSlashes) / totalPlayers) * 100));
          return { ...dish, totalSlashes, hp };
        });
        scored.sort((a, b) => a.totalSlashes - b.totalSlashes || b.hp - a.hp || a.id.localeCompare(b.id));
        state.finalRanking = scored;
        state.selectedMapDish = scored[0];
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
      trackEvent('winner_determined', { winner: scored[0].vi, hp: scored[0].hp, slashes: scored[0].totalSlashes });
    }

    function openJumpscarePopup() {
      const winner = state.finalRanking[0];
      if (!winner) return;
      playSound('jumpscare');
      document.getElementById('jumpscareTitle').textContent = `${dishName(winner)} is da winner!`;
      document.getElementById('jumpscareImg').src = winner.img;
      document.getElementById('jumpscareSubtitle').textContent = state.lang === 'vi'
        ? `Sống sót với ${winner.hp}% HP (chỉ bị chém ${winner.totalSlashes} lần) — Triển ngay thôi!`
        : `Survived with ${winner.hp}% HP (only ${winner.totalSlashes} slashes) — Let's eat!`;

      const modal = document.getElementById('jumpscareModal');
      modal.classList.remove('hidden');

      if (typeof confetti === 'function') {
        confetti({ particleCount: 90, spread: 75, origin: { y: 0.55 }, colors: ['#D92B3A', '#F26E38', '#FFD23F', '#E4F1C3'] });
      }
    }

    function updateMapTarget(dish) {
      state.selectedMapDish = dish;
      const label = document.getElementById('mapTargetDishLabel');
      label.textContent = state.lang === 'vi'
        ? `Quán ${dishName(dish)} ngon gần bạn`
        : `Best ${dishName(dish)} near you`;
      const query = encodeURIComponent(`${dish.vi} gần đây Ho Chi Minh City`);
      document.getElementById('goToMapBtn').href = `https://www.google.com/maps/search/?api=1&query=${query}`;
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
        row.className = `w-full neo-card-sm p-2.5 flex items-center gap-3 text-left transition-all ${isSelected ? 'bg-[#FFD23F]' : 'bg-[#FAF6EC]'}`;
        row.innerHTML = `
          <img src="${item.img}" alt="${dishName(item)}" class="w-14 h-11 rounded-lg object-cover border-2 border-[#221814] shrink-0" />
          <div class="flex-1 min-w-0">
            <div class="flex items-center justify-between gap-2">
              <span class="text-xs font-black truncate">${medals[idx]} ${dishName(item)}</span>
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
      if (playAgainBtn) {
        playAgainBtn.classList.toggle('hidden', state.isLive && !isHost());
      }

      if (triggerJumpscare) {
        openJumpscarePopup();
      }
    }

    // =========================================================================
    // 6. MVP TELEMETRY RENDERER
    // =========================================================================
    function renderTelemetry() {
      const clicksEl = document.getElementById('statTotalClicks');
      if (!clicksEl) return;
      clicksEl.textContent = String(state.events.length);

      const slashRate = state.poolDishes.length > 0
        ? Math.round((state.mySlashedIds.size / state.poolDishes.length) * 100)
        : 0;
      document.getElementById('statSlashRate').textContent = `${slashRate}%`;

      const avgDwell = state.dwellTimes.length > 0
        ? (state.dwellTimes.reduce((a, b) => a + b, 0) / state.dwellTimes.length).toFixed(1)
        : '0.0';
      document.getElementById('statAvgDwell').textContent = `${avgDwell}s`;

      const logWrap = document.getElementById('telemetryLogList');
      logWrap.innerHTML = '';
      state.events.slice(0, 20).forEach(ev => {
        const line = document.createElement('div');
        line.className = 'p-1.5 rounded bg-[#FAF6EC] border border-[#221814]/20 flex justify-between gap-2';
        line.innerHTML = `<span class="font-bold text-[#D92B3A]">[${ev.screen}] ${ev.event}</span><span class="text-[#5C504A] shrink-0">${ev.ts}</span>`;
        logWrap.appendChild(line);
      });
    }

    // =========================================================================
    // 7. INITIALIZATION & EVENT LISTENERS
    // =========================================================================
    function initParticipants(forceDemoBots = false) {
      const shuffled = [...FUNNY_FOODIE_NAMES].sort(() => Math.random() - 0.5);
      if (!state.me) {
        state.me = { id: state.clientId, ...shuffled[0], joinedAt: state.joinedAt, isMe: true };
      }
      if (forceDemoBots || !getSupabaseCreds().url) {
        state.participants = [
          state.me,
          { id: 'bot_1', ...shuffled[1], isMe: false },
          { id: 'bot_2', ...shuffled[2], isMe: false },
          { id: 'bot_3', ...shuffled[3], isMe: false }
        ];
      } else {
        state.participants = [state.me];
      }
    }

    function wireEvents() {
      // Reroll funny foodie name
      document.getElementById('rerollNameBtn').addEventListener('click', () => {
        playSound('pop');
        const pick = FUNNY_FOODIE_NAMES[Math.floor(Math.random() * FUNNY_FOODIE_NAMES.length)];
        state.me.emoji = pick.emoji;
        state.me.vi = pick.vi;
        state.me.en = pick.en;
        if (state.isLive && state.channel) {
          state.channel.track({
            id: state.clientId,
            emoji: state.me.emoji,
            vi: state.me.vi,
            en: state.me.en,
            joinedAt: state.joinedAt,
            isCreator: state.isCreator
          });
        }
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

      // Language switch (VI / EN)
      document.getElementById('langToggleBtn').addEventListener('click', () => {
        playSound('pop');
        state.lang = state.lang === 'vi' ? 'en' : 'vi';
        trackEvent('switch_language', { lang: state.lang });
        applyTranslations();
      });

      // Simulate friend join (Demo) or Invite Link (Live)
      document.getElementById('simJoinBtn').addEventListener('click', () => {
        playSound('pop');
        if (state.isLive) {
          document.getElementById('copyRoomLinkBtn').click();
          return;
        }
        if (state.participants.length >= 6) {
          showToast(state.lang === 'vi' ? 'Gói Free tối đa 6 người/phòng! Nâng cấp Pro nhé 👑' : 'Free tier max 6 players! Upgrade to Pro 👑');
          trackEvent('hit_free_tier_room_limit', { count: 6 });
          return;
        }
        const unused = FUNNY_FOODIE_NAMES.filter(n => !state.participants.some(p => p.vi === n.vi));
        const next = unused[0] || FUNNY_FOODIE_NAMES[0];
        state.participants.push({ ...next, isMe: false });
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

      // Screen 1 -> 2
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
            id: p.id, emoji: p.emoji, vi: p.vi, en: p.en, isCreator: !!p.isCreator
          }));
          state.roundId = roundId;
          state.hostId = state.clientId;
          state.gameParticipants = roster.map(p => ({ ...p, isMe: p.id === state.clientId }));
          broadcastRoomEvent('start_game', { roundId, hostId: state.clientId, roster });
        }
        goToScreen(2);
      });

      // Screen 2 Dropdown toggle
      document.getElementById('allergyDropdownTrigger').addEventListener('click', () => {
        playSound('pop');
        const menu = document.getElementById('allergyDropdownMenu');
        const chev = document.getElementById('allergyDropdownChevron');
        const isHidden = menu.classList.toggle('hidden');
        chev.style.transform = isHidden ? 'rotate(0deg)' : 'rotate(180deg)';
      });

      // Screen 2 Other allergy checkbox & add
      document.getElementById('otherAllergyCheck').addEventListener('change', (e) => {
        document.getElementById('otherAllergyInputWrap').classList.toggle('hidden', !e.target.checked);
      });
      document.getElementById('addOtherAllergyBtn').addEventListener('click', () => {
        const inp = document.getElementById('otherAllergyInput');
        const val = inp.value.trim();
        if (!val) return;
        playSound('pop');
        state.customAllergies.push(val);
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

      // Screen 3 Top Dropdown toggle
      document.getElementById('myListDropdownBtn').addEventListener('click', () => {
        playSound('pop');
        const panel = document.getElementById('myListDropdownPanel');
        const chev = document.getElementById('myListChevron');
        const isHidden = panel.classList.toggle('hidden');
        chev.style.transform = isHidden ? 'rotate(0deg)' : 'rotate(180deg)';
      });

      // Screen 3 Custom Dish Auto-Image & File Upload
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
          id: 'custom_' + Date.now(),
          vi: name,
          en: name,
          img,
          by: memberName(state.me)
        };
        state.myAddedDishes.push(newDish);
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
          // Auto-add top suggestion so flow never breaks
          const fallback = getFilteredSuggestions()[0];
          state.myAddedDishes.push({ ...fallback, by: memberName(state.me) });
          showToast(state.lang === 'vi' ? `Tự động thêm ${fallback.vi} cho bạn!` : `Auto-added ${fallback.en}!`);
        }
        trackEvent('finish_picking_dishes', { count: state.myAddedDishes.length });
        goToScreen(4);
      });

      // Waiting fast-forward buttons (Demo & Host-only Live room advance)
      document.getElementById('s4FastForwardBtn').addEventListener('click', () => {
        if (state.isLive && !isHost()) return;
        if (state.waitTimer) clearInterval(state.waitTimer);
        buildAggregatedDishPool();
        if (state.isLive) {
          broadcastRoomEvent('phase_slash', {
            roundId: state.roundId,
            poolDishes: serializeDishesForBroadcast(state.poolDishes)
          });
        } else {
          goToScreen(5);
        }
      });
      document.getElementById('s6FastForwardBtn').addEventListener('click', () => {
        if (state.isLive && !isHost()) return;
        if (state.waitTimer) clearInterval(state.waitTimer);
        computeFinalRanking();
        if (state.isLive) {
          broadcastRoomEvent('phase_results', {
            roundId: state.roundId,
            finalRanking: serializeRankingForBroadcast(state.finalRanking)
          });
        } else {
          goToScreen(7);
        }
      });

      // Screen 5 Done -> Screen 6
      document.getElementById('s5DoneBtn').addEventListener('click', () => {
        playSound('pop');
        trackEvent('finish_slashing', { slashed_count: state.mySlashedIds.size });
        goToScreen(6);
      });

      // Jumpscare modal close & replay
      document.getElementById('closeJumpscareBtn').addEventListener('click', () => {
        playSound('pop');
        document.getElementById('jumpscareModal').classList.add('hidden');
        trackEvent('click_view_ranking');
      });
      document.getElementById('replayJumpscareBtn').addEventListener('click', () => {
        openJumpscarePopup();
      });

      // Go to map tracking
      document.getElementById('goToMapBtn').addEventListener('click', () => {
        trackEvent('click_go_to_map', { dish: state.selectedMapDish ? state.selectedMapDish.vi : '' });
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

      // MVP Modal Drawer
      function openMvp() {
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
          ['tracking', 'tokenomics', 'luna6'].forEach(tName => {
            document.getElementById(`mvp-tab-${tName}`).classList.toggle('hidden', tName !== tab);
          });
        });
      });

      // Palette Theme Switcher (Brioche Toast / Spicy Mango / Pitaya Yuzu)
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

      // Export Telemetry JSON
      document.getElementById('exportTelemetryBtn').addEventListener('click', () => {
        const payload = JSON.stringify({
          room: state.roomCode,
          tokens_used_luna6: state.tokensUsedSession,
          tokens_saved: state.tokensSavedSession,
          events: state.events
        }, null, 2);
        const blob = new Blob([payload], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `ant_telemetry_${state.roomCode}.json`;
        a.click();
        URL.revokeObjectURL(url);
        showToast('Exported telemetry JSON!');
      });
      // Realtime Config Modal events
      const rtModal = document.getElementById('realtimeConfigModal');
      document.getElementById('realtimeStatusBadge').addEventListener('click', () => {
        const creds = getSupabaseCreds();
        document.getElementById('rtUrlInput').value = creds.url;
        document.getElementById('rtKeyInput').value = creds.key;
        rtModal.classList.remove('hidden');
      });
      document.getElementById('closeRtConfigBtn').addEventListener('click', () => {
        rtModal.classList.add('hidden');
      });
      document.getElementById('switchDemoModeBtn').addEventListener('click', () => {
        disconnectSupabase(true);
        rtModal.classList.add('hidden');
        showToast('Đã chuyển sang Demo Mode');
      });
      document.getElementById('saveRtConfigBtn').addEventListener('click', () => {
        const u = document.getElementById('rtUrlInput').value.trim();
        const k = document.getElementById('rtKeyInput').value.trim();
        if (!u || !k) {
          showToast('Vui lòng nhập đủ URL và Key!');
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

    window.addEventListener('DOMContentLoaded', () => {
      initParticipants();
      wireEvents();
      applyTranslations();
      renderScreen1();
      connectSupabaseRealtime();
      trackEvent('session_start', { room: state.roomCode, device_w: window.innerWidth });
    });
