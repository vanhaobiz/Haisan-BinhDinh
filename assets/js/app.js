/* =========================================================
   HẢI SẢN BÌNH ĐỊNH — INTERACTIVE MENU, MINI ORDER & A-/A+
   100% Local Images (assets/images/) — Zero External CDN
   ========================================================= */

const ZALO_URL = "https://zalo.me/0968144142";
const FB_URL = "https://www.facebook.com/pham.nhi.96155";
const ORDER_EMAIL = "phamthidi142@gmail.com";
const FORMSUBMIT_AJAX_URL = `https://formsubmit.co/ajax/${ORDER_EMAIL}`;
const GOOGLE_FORM_VIEW_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLScFQLWHMVEBSHnYH_R0ztxqsWTPyPUa2C0Qv3zAxmiFtdvqZA/viewform";
const GOOGLE_FORM_SUBMIT_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLScFQLWHMVEBSHnYH_R0ztxqsWTPyPUa2C0Qv3zAxmiFtdvqZA/formResponse";
const GFORM_ENTRIES = {
  name: "entry.99529137",
  phone: "entry.1227214770",
  address: "entry.1276181198",
  items: "entry.958679889",
  note: "entry.920180444"
};
const HOTLINE_DISPLAY = "0968.144.142";

const CATEGORIES = [
  { id: "all", label: "Tất cả" },
  { id: "tuoi-song", label: "Hải sản tươi sống" },
  { id: "kho-mot-nang", label: "Hải sản khô - 1 nắng" },
  { id: "dac-san", label: "Đặc sản Bình Định" }
];

const PRODUCTS = [
  {
    id: "muc-ong-cau-vip",
    name: "Mực Ống Câu VIP (Mi-nơ Đỏ Ánh)",
    category: "tuoi-song",
    categoryLabel: "Hải sản tươi sống",
    pack: "0,5kg (size 2–3 con/kg hoặc 4–6 con/kg)",
    price: "220.000đ – 240.000đ / 0,5kg",
    image: "assets/images/muc-ong-cau-vip.jpg",
    desc: "Mực ống câu đêm ghe Hoài Nhơn, da còn óng ánh chớp mi-nơ, cấp đông sâu tại bến không chất bảo quản. Thịt dày giòn ngọt tự nhiên, hấp gừng hay xào đều chuẩn vị."
  },
  {
    id: "muc-la-cau-vip",
    name: "Mực Lá Câu Đại Dương Loại 1",
    category: "tuoi-song",
    categoryLabel: "Hải sản tươi sống",
    pack: "0,5kg – 1kg (đủ size gia đình & tiệc)",
    price: "175.000đ – 219.000đ / 0,5kg",
    image: "assets/images/muc-la-cau-vip.jpg",
    desc: "Mực lá câu chuẩn loại 1, thân dày cùi, mắt trong veo, thịt giòn sần sật. Nướng sa tế, xào cần tỏi hay làm sashimi bao ngọt giòn, không ngậm nước."
  },
  {
    id: "ca-du-vang-bien-cau",
    name: "Cá Đù Vàng Biển Câu (Cá Ướp Tươi)",
    category: "tuoi-song",
    categoryLabel: "Hải sản tươi sống",
    pack: "Con từ 500g – 1,3kg (nguyên con / làm sạch)",
    price: "149.000đ – 169.000đ / kg",
    image: "assets/images/ca-du-vang-bien-cau.jpg",
    desc: "Cá đù vàng câu tự nhiên vùng biển Bình Định, thịt béo bùi, giàu Omega-3, không tanh. Nấu ngót, kho nghệ hay chiên sả ớt đều cực kỳ hao cơm."
  },
  {
    id: "ca-be-dang-tuoi",
    name: "Cá Bè Dâng Biển Tươi (Cá Bè Diễn)",
    category: "tuoi-song",
    categoryLabel: "Hải sản tươi sống",
    pack: "1kg (tươi rói lên ghe trong ngày)",
    price: "210.000đ / kg",
    image: "assets/images/ca-be-dang-tuoi.jpg",
    desc: "Cá bè dâng biển câu tươi rói, thịt trắng béo bùi, ít xương dăm. Nướng muối ớt xanh hoặc nấu canh chua, nấu ngót cực kỳ thanh mát cho cả nhà."
  },
  {
    id: "ca-bac-ma-nuc-gai",
    name: "Cá Bạc Má & Cá Nục Gai Tươi Sạch",
    category: "tuoi-song",
    categoryLabel: "Hải sản tươi sống",
    pack: "1kg (hút chân không / ướp đá thùng xốp)",
    price: "90.000đ – 130.000đ / kg",
    image: "assets/images/ca-bac-ma-nuc-gai.jpg",
    desc: "Cá nục gai lớn (90K/kg) và cá bạc má mắt trong veo (130K/kg) lên từ ghe thúng trong ngày. Kho tiêu, kho cà hay chiên giòn chấm mắm gừng cực bắt cơm."
  },
  {
    id: "ca-ho-cat-khuc",
    name: "Cá Hố Cắt Khúc & Cá Ngừ Cắt Lát",
    category: "tuoi-song",
    categoryLabel: "Hải sản tươi sống",
    pack: "Khay 0,5kg – 1kg (làm sạch cắt khúc tiện nấu)",
    price: "99.000đ / 0,5kg (Hố) • 130.000đ / kg (Ngừ)",
    image: "assets/images/ca-ho-cat-khuc.jpg",
    desc: "Cá hố bạc óng cắt khúc sạch sẽ, thịt trắng mềm ngọt và cá ngừ đại dương cắt lát hút chân không, tiện lợi chiên giòn hoặc kho thơm đậm đà."
  },
  {
    id: "cua-ghe-bien-que",
    name: "Cua – Ghẹ Biển Quê Tươi Chắc Thịt",
    category: "tuoi-song",
    categoryLabel: "Hải sản tươi sống",
    pack: "1kg (tầm 5–6 con/kg, hàng theo chuyến ghe)",
    price: "Liên hệ báo giá",
    image: "assets/images/cua-ghe-bien-que.jpg",
    desc: "Ghẹ biển Bình Định đánh bắt ghe thúng gần bờ, chắc thịt, ngọt lịm tự nhiên. Hấp bia sả hay nấu bún riêu đều thơm ngon đúng điệu biển quê."
  },
  {
    id: "ca-quan-chi-kho-tam",
    name: "Cá Quẩn Chỉ Khô Tẩm Gia Vị Bình Định",
    category: "kho-mot-nang",
    categoryLabel: "Hải sản khô - 1 nắng",
    pack: "Bịch 0,5kg (tẩm mè ớt đậm đà)",
    price: "129.000đ / 0,5kg",
    image: "assets/images/ca-quan-chi-kho-tam.jpg",
    desc: "Cá quẩn chỉ phơi khô tẩm gia vị mặn ngọt cay nhẹ chuẩn miền Trung, thơm mùi mè rang. Chiên sơ hoặc nướng nhanh ăn cơm nóng hay làm mồi nhậu đều hết sảy."
  },
  {
    id: "ruoc-kho-bien-que",
    name: "Ruốc Khô Biển Quê (Tép Phơi Nắng)",
    category: "kho-mot-nang",
    categoryLabel: "Hải sản khô - 1 nắng",
    pack: "Túi zip sạch 0,5kg",
    price: "99.000đ / 0,5kg",
    image: "assets/images/ruoc-kho-bien-que.jpg",
    desc: "Ruốc biển phơi nắng tự nhiên màu hồng đẹp mắt, sạch cát, vị ngọt dịu không mặn gắt. Nấu canh bầu bí, rang khế chua hay làm bánh tráng nướng đều thơm nức."
  },
  {
    id: "muc-cau-mot-nang",
    name: "Mực Câu 1 Nắng & Khô Mực Lá Câu VIP",
    category: "kho-mot-nang",
    categoryLabel: "Hải sản khô - 1 nắng",
    pack: "0,5kg – 1kg (1 nắng size 3 con/kg)",
    price: "420.000đ / kg (1 nắng) • 450.000đ / 0,5kg (Khô)",
    image: "assets/images/muc-cau-mot-nang.jpg",
    desc: "Mực câu tươi lên bờ xẻ làm sạch, phơi đúng nắng gió biển Hoài Nhơn. Thịt dẻo ngọt, thơm nức khi nướng than hoặc chiên nước mắm tỏi ớt."
  },
  {
    id: "cha-ca-do-binh-dinh",
    name: "Chả Cá Đỏ Bình Định Chính Gốc",
    category: "dac-san",
    categoryLabel: "Đặc sản Bình Định",
    pack: "Bịch 0,5kg hút chân không (sống / chiên)",
    price: "80.000đ (sống) • 85.000đ / 0,5kg (chiên)",
    image: "assets/images/cha-ca-do-binh-dinh.jpg",
    desc: "Làm từ cá biển tươi nguyên chất quết dai tự nhiên, thơm tiêu tỏi, chiên vàng ươm hấp dẫn. Ăn bún chả cá, bánh canh hay sốt cà chua đều ghiền."
  },
  {
    id: "cha-ram-tom-dat",
    name: "Chả Ram Tôm Đất Bình Định (Út Nhị)",
    category: "dac-san",
    categoryLabel: "Đặc sản Bình Định",
    pack: "Khay 0,5kg hút chân không (loại nhỏ & lớn)",
    price: "80.000đ – 90.000đ / bịch 0,5kg",
    image: "assets/images/cha-ram-tom-dat.jpg",
    desc: "Đặc sản trứ danh xứ Nẫu với lớp bánh tráng phơi sương giòn rụm, nhân tôm đất tươi ngọt đậm đà. Chiên nhanh 5 phút là có ngay món ngon đãi khách."
  },
  {
    id: "cha-bo-vip-gan-bo",
    name: "Chả Bò VIP & Chả Gân Bò Lá Chuối",
    category: "dac-san",
    categoryLabel: "Đặc sản Bình Định",
    pack: "Cây 0,5kg gói lá chuối tươi truyền thống",
    price: "120.000đ (Gân bò) • 135.000đ – 145.000đ (VIP)",
    image: "assets/images/cha-bo-vip-gan-bo.jpg",
    desc: "Thịt bò tươi chọn lọc, gói lá chuối thơm lừng, vị tiêu đen cay nhẹ, dai giòn tự nhiên không hàn the. Thích hợp ăn gia đình và làm quà biếu sang trọng."
  },
  {
    id: "nam-tram-tu-nhien",
    name: "Nấm Tràm Tự Nhiên Bình Định (Đã Gọt Sạch)",
    category: "dac-san",
    categoryLabel: "Đặc sản Bình Định",
    pack: "Túi 0,5kg / 1kg (hàng hái rừng theo mùa)",
    price: "75.000đ – 90.000đ / kg (38K / 0,5kg)",
    image: "assets/images/nam-tram-tu-nhien.jpg",
    desc: "Nấm tràm hái rừng tự nhiên, tai búp mập giòn, đã cạo sạch chân cát tỉ mỉ. Vị đắng nhẹ đầu lưỡi, ngọt thanh cổ họng — nấu canh hải sản hay xào tôm thịt cực bổ."
  }
];

const GALLERY = [
  {
    image: "assets/images/hang-ve-muc-khay.jpg",
    caption: "Mực ống & mực lá câu tươi rói đóng khay sạch sẽ sẵn sàng giao tận tay"
  },
  {
    image: "assets/images/hang-ve-thung-da-ca-tuoi.jpg",
    caption: "Cá nục gai, cá bạc má ướp đá thùng xốp gửi thẳng từ biển Hoài Nhơn"
  },
  {
    image: "assets/images/hang-ve-ca-ngu-hut-chan-khong.jpg",
    caption: "Cá ngừ đại dương cắt lát hút chân không xếp thùng đá bảo quản chuẩn lạnh"
  },
  {
    image: "assets/images/hang-ve-cha-bo-la-chuoi.jpg",
    caption: "Chuyến hàng chả bò, chả gân bò, chả thẻ lá chuối Bình Định về đầy bàn"
  },
  {
    image: "assets/images/hang-ve-dong-goi-hut-chan-khong.jpg",
    caption: "Hải sản sơ chế chia phần hút chân không gọn gàng, sạch sẽ, dễ bảo quản"
  },
  {
    image: "assets/images/hang-ve-cha-ram-ut-nhi.jpg",
    caption: "Chả ram tôm đất Bình Định Út Nhị đóng khay tem nhãn chỉnh chu giao khách"
  }
];

// State
let activeCategory = "all";
let searchTerm = "";
const cart = new Map(); // productId -> quantity
const ORDER_HISTORY_KEY = "hsbd_order_history_v1";

function loadOrderHistory() {
  try {
    const raw = localStorage.getItem(ORDER_HISTORY_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch (_) {
    return [];
  }
}

function saveOrderHistory(list) {
  try {
    localStorage.setItem(ORDER_HISTORY_KEY, JSON.stringify(list.slice(0, 30)));
  } catch (_) {}
}

function generateOrderCode() {
  const now = new Date();
  const dd = String(now.getDate()).padStart(2, "0");
  const mm = String(now.getMonth() + 1).padStart(2, "0");
  const rnd = String(Math.floor(1000 + Math.random() * 9000));
  return `HSBD-${dd}${mm}-${rnd}`;
}

function buildPrefilledGFormUrl({ name = "", phone = "", address = "", items = "", note = "" }) {
  const params = new URLSearchParams({ usp: "pp_url" });
  if (name) params.set(GFORM_ENTRIES.name, name);
  if (phone) params.set(GFORM_ENTRIES.phone, phone);
  if (address) params.set(GFORM_ENTRIES.address, address);
  if (items) params.set(GFORM_ENTRIES.items, items);
  if (note) params.set(GFORM_ENTRIES.note, note);
  return `${GOOGLE_FORM_VIEW_URL}?${params.toString()}`;
}

function addOrderRecord(record) {
  const list = loadOrderHistory();
  list.unshift(record);
  saveOrderHistory(list);
  renderOrderHistory();
}

function switchOrderTab(tabName) {
  const tabNew = document.getElementById("tabNewOrder");
  const tabHist = document.getElementById("tabOrderHistory");
  const panelNew = document.getElementById("panelNewOrder");
  const panelHist = document.getElementById("panelOrderHistory");
  const isHist = tabName === "history";
  if (tabNew) {
    tabNew.classList.toggle("active", !isHist);
    tabNew.setAttribute("aria-selected", String(!isHist));
  }
  if (tabHist) {
    tabHist.classList.toggle("active", isHist);
    tabHist.setAttribute("aria-selected", String(isHist));
  }
  if (panelNew) panelNew.hidden = isHist;
  if (panelHist) panelHist.hidden = !isHist;
}

function renderOrderHistory() {
  const listEl = document.getElementById("orderHistoryList");
  const countEl = document.getElementById("orderHistoryCount");
  const list = loadOrderHistory();
  if (countEl) countEl.textContent = String(list.length);
  if (!listEl) return;

  if (list.length === 0) {
    listEl.innerHTML = `
      <div class="cart-empty-msg" style="grid-column:1/-1;">
        Chưa có đơn hàng nào được lưu trên thiết bị này. Khi bạn gửi đơn ở mục <strong>"Tạo đơn mới"</strong>, mã đơn và chi tiết sẽ tự động xuất hiện tại đây để bạn theo dõi hoặc gửi lại bất cứ lúc nào.
      </div>
    `;
    return;
  }

  listEl.innerHTML = list
    .map((ord) => {
      const gformBadge = ord.gformSent
        ? `<span class="ch-badge ok">✓ Google Form: Đã ghi nhận</span>`
        : `<span class="ch-badge warn">! Google Form: Chưa gửi</span>`;
      const emailBadge =
        ord.emailStatus === "sent"
          ? `<span class="ch-badge ok">✓ Email: Đã gửi</span>`
          : ord.emailStatus === "needs_activation"
          ? `<span class="ch-badge warn">⏳ Email: Chờ kích hoạt hộp thư shop</span>`
          : `<span class="ch-badge warn">! Email: Gửi dự phòng</span>`;

      const prefillUrl = buildPrefilledGFormUrl({
        name: ord.name,
        phone: ord.phone,
        address: ord.address,
        items: ord.items,
        note: ord.note
      });
      const mailtoUrl = `mailto:${ORDER_EMAIL}?subject=${encodeURIComponent(
        `Đơn Hàng ${ord.code} — Hải Sản Bình Định`
      )}&body=${encodeURIComponent(ord.fullMessage)}`;

      return `
        <article class="history-card" data-code="${escapeHtml(ord.code)}">
          <div class="history-card-top">
            <span class="history-code">Mã đơn: ${escapeHtml(ord.code)}</span>
            <span class="history-time">${escapeHtml(ord.createdAt)}</span>
          </div>
          <div class="history-badges">
            ${gformBadge}
            ${emailBadge}
          </div>
          <p class="history-customer">
            <strong>${escapeHtml(ord.name || "Khách đặt nhanh")}</strong>
            ${ord.phone ? ` • ${escapeHtml(ord.phone)}` : ""}
            ${ord.address ? `<br />📍 ${escapeHtml(ord.address)}` : ""}
          </p>
          <div class="history-items">${escapeHtml(ord.items || ord.fullMessage)}</div>
          <div class="history-actions">
            <button type="button" class="history-btn" data-hist-copy="${escapeHtml(ord.code)}">📋 Copy đơn</button>
            <button type="button" class="history-btn" data-hist-zalo="${escapeHtml(ord.code)}">💬 Gửi Zalo</button>
            <a href="${prefillUrl}" target="_blank" rel="noopener noreferrer" class="history-btn">📝 Mở Google Form</a>
            <a href="${mailtoUrl}" class="history-btn">✉️ Gửi Email</a>
            <button type="button" class="history-btn del" data-hist-del="${escapeHtml(ord.code)}">Xóa</button>
          </div>
        </article>
      `;
    })
    .join("");

  listEl.querySelectorAll("[data-hist-copy]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const ord = loadOrderHistory().find((x) => x.code === btn.dataset.histCopy);
      if (!ord) return;
      try {
        await navigator.clipboard.writeText(ord.fullMessage);
      } catch (_) {}
      showToast(`Đã copy nội dung đơn ${ord.code}!`);
    });
  });

  listEl.querySelectorAll("[data-hist-zalo]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const ord = loadOrderHistory().find((x) => x.code === btn.dataset.histZalo);
      if (!ord) return;
      try {
        await navigator.clipboard.writeText(ord.fullMessage);
      } catch (_) {}
      showToast(`Đã copy đơn ${ord.code}! Đang mở Zalo ${HOTLINE_DISPLAY}...`);
      window.open(ZALO_URL, "_blank", "noopener,noreferrer");
    });
  });

  listEl.querySelectorAll("[data-hist-del]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const filtered = loadOrderHistory().filter((x) => x.code !== btn.dataset.histDel);
      saveOrderHistory(filtered);
      renderOrderHistory();
      showToast("Đã xóa đơn khỏi lịch sử thiết bị");
    });
  });
}

// Font Size Controller (A- / A+)
const FONT_STEPS = [90, 100, 112, 124, 136];
let fontStepIndex = 1; // 100%

function applyFontScale() {
  const pct = FONT_STEPS[fontStepIndex];
  document.documentElement.style.fontSize = `${(16 * pct) / 100}px`;
  const label = document.getElementById("fontScaleLabel");
  if (label) label.textContent = `${pct}%`;
  try {
    localStorage.setItem("hsbd_font_idx", String(fontStepIndex));
  } catch (_) {}
}

function initFontControls() {
  try {
    const saved = parseInt(localStorage.getItem("hsbd_font_idx") || "1", 10);
    if (!Number.isNaN(saved) && saved >= 0 && saved < FONT_STEPS.length) {
      fontStepIndex = saved;
    }
  } catch (_) {}
  applyFontScale();

  const btnDec = document.getElementById("fontDecBtn");
  const btnInc = document.getElementById("fontIncBtn");

  if (btnDec) {
    btnDec.addEventListener("click", () => {
      if (fontStepIndex > 0) {
        fontStepIndex--;
        applyFontScale();
        showToast(`Đã giảm cỡ chữ (${FONT_STEPS[fontStepIndex]}%)`);
      }
    });
  }

  if (btnInc) {
    btnInc.addEventListener("click", () => {
      if (fontStepIndex < FONT_STEPS.length - 1) {
        fontStepIndex++;
        applyFontScale();
        showToast(`Đã tăng cỡ chữ (${FONT_STEPS[fontStepIndex]}%)`);
      }
    });
  }
}

// Vietnamese accent-insensitive normalization for fast search
function normalizeVi(str) {
  return (str || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d");
}

// Toast Notification
let toastTimer = null;
function showToast(msg) {
  const el = document.getElementById("toast");
  if (!el) return;
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    el.classList.remove("show");
  }, 2800);
}

// Render Category Filter Tabs
function renderFilters() {
  const wrap = document.getElementById("filterTabs");
  if (!wrap) return;
  wrap.innerHTML = CATEGORIES.map((cat) => {
    const count =
      cat.id === "all"
        ? PRODUCTS.length
        : PRODUCTS.filter((p) => p.category === cat.id).length;
    const isActive = cat.id === activeCategory;
    return `
      <button
        type="button"
        class="filter-btn ${isActive ? "active" : ""}"
        data-cat="${cat.id}"
        aria-pressed="${isActive}"
      >
        ${cat.label} (${count})
      </button>
    `;
  }).join("");

  wrap.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeCategory = btn.dataset.cat;
      renderFilters();
      renderProducts();
    });
  });
}

// Render Product Cards
function renderProducts() {
  const grid = document.getElementById("productGrid");
  if (!grid) return;

  const q = normalizeVi(searchTerm.trim());
  const filtered = PRODUCTS.filter((p) => {
    const matchCat = activeCategory === "all" || p.category === activeCategory;
    if (!matchCat) return false;
    if (!q) return true;
    const hay = normalizeVi(`${p.name} ${p.desc} ${p.pack} ${p.categoryLabel}`);
    return hay.includes(q);
  });

  if (filtered.length === 0) {
    grid.innerHTML = `
      <div class="empty-state">
        <p><strong>Không tìm thấy món phù hợp với "${escapeHtml(searchTerm)}".</strong></p>
        <p>Thử xóa từ khóa hoặc nhắn Zalo <strong>${HOTLINE_DISPLAY}</strong> để Út Nhị kiểm tra hàng ghe hôm nay nhé!</p>
      </div>
    `;
    return;
  }

  grid.innerHTML = filtered
    .map((p) => {
      const qty = cart.get(p.id) || 0;
      return `
        <article class="product-card ${qty > 0 ? "selected" : ""}" data-id="${p.id}">
          <div class="product-media" data-lightbox-src="${p.image}" data-lightbox-cap="${escapeHtml(p.name)} — ${escapeHtml(p.price)}">
            <img src="${p.image}" alt="${escapeHtml(p.name)}" loading="lazy" />
            <span class="product-cat-badge">${p.categoryLabel}</span>
            ${qty > 0 ? `<span class="product-selected-badge">✓ Đã chọn (${qty})</span>` : ""}
          </div>
          <div class="product-body">
            <h3 class="product-name">${p.name}</h3>
            <span class="product-pack">Quy cách: ${p.pack}</span>
            <p class="product-desc">${p.desc}</p>
            <div class="product-price-row">
              <span class="product-price">${p.price}</span>
            </div>
            <div class="product-actions">
              ${
                qty === 0
                  ? `<button type="button" class="btn-select-item" data-action="add" data-id="${p.id}">🛒 Thêm Vào Giỏ Hàng</button>`
                  : `
                    <div class="qty-control">
                      <button type="button" class="qty-btn" data-action="dec" data-id="${p.id}" aria-label="Giảm số lượng">−</button>
                      <span class="qty-val">Trong giỏ: ${qty} phần</span>
                      <button type="button" class="qty-btn" data-action="inc" data-id="${p.id}" aria-label="Tăng số lượng">+</button>
                    </div>
                  `
              }
            </div>
          </div>
        </article>
      `;
    })
    .join("");

  // Bind product buttons
  grid.querySelectorAll("[data-action]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.id;
      const action = btn.dataset.action;
      updateCart(id, action);
    });
  });

  // Bind image lightbox
  grid.querySelectorAll("[data-lightbox-src]").forEach((el) => {
    el.addEventListener("click", () => {
      openLightbox(el.dataset.lightboxSrc, el.dataset.lightboxCap);
    });
  });
}

function updateCart(productId, action) {
  const current = cart.get(productId) || 0;
  const prod = PRODUCTS.find((p) => p.id === productId);
  if (action === "add" || action === "inc") {
    cart.set(productId, current + 1);
    if (current === 0 && prod) {
      showToast(`Đã thêm "${prod.name}" vào đơn đặt nhanh`);
    }
  } else if (action === "dec") {
    if (current <= 1) {
      cart.delete(productId);
    } else {
      cart.set(productId, current - 1);
    }
  } else if (action === "remove") {
    cart.delete(productId);
  }
  renderProducts();
  renderMiniOrder();
}

function composeOrderMessage() {
  const nameInput = document.getElementById("customerName");
  const phoneInput = document.getElementById("customerPhone");
  const addrInput = document.getElementById("customerAddress");
  const noteInput = document.getElementById("orderNoteInput");

  const customerName = nameInput ? nameInput.value.trim() : "";
  const customerPhone = phoneInput ? phoneInput.value.trim() : "";
  const customerAddr = addrInput ? addrInput.value.trim() : "";
  const note = noteInput ? noteInput.value.trim() : "";

  const lines = [];
  if (cart.size === 0) {
    lines.push("Chào Hải Sản Bình Định (Út Nhị), mình muốn tư vấn đặt hàng hải sản tươi & đặc sản Bình Định hôm nay.");
  } else {
    lines.push("Chào Hải Sản Bình Định (Út Nhị), mình đặt đơn gồm:");
    let idx = 1;
    cart.forEach((qty, id) => {
      const p = PRODUCTS.find((item) => item.id === id);
      if (p) {
        lines.push(`${idx}. ${p.name} — SL: ${qty} phần (${p.price})`);
        idx++;
      }
    });
  }

  if (customerName) lines.push(`Khách hàng: ${customerName}`);
  if (customerPhone) lines.push(`SĐT / Zalo: ${customerPhone}`);
  if (customerAddr) lines.push(`Địa chỉ giao: ${customerAddr}`);
  if (note) lines.push(`Ghi chú: ${note}`);
  if (cart.size > 0) {
    lines.push("Nhờ shop kiểm tra hàng và xác nhận đơn giúp mình nhé!");
  }
  return lines.join("\n");
}

function getOrderItemsSummary() {
  if (cart.size === 0) return "";
  const lines = [];
  let idx = 1;
  cart.forEach((qty, id) => {
    const p = PRODUCTS.find((item) => item.id === id);
    if (p) {
      lines.push(`${idx}. ${p.name} — SL: ${qty} phần (${p.price})`);
      idx++;
    }
  });
  return lines.join("\n");
}

function updateMailtoHref() {
  const link = document.getElementById("mailtoFallbackLink");
  if (link) {
    const subject = encodeURIComponent("Đơn Đặt Hàng — Hải Sản Bình Định");
    const body = encodeURIComponent(composeOrderMessage());
    link.href = `mailto:${ORDER_EMAIL}?subject=${subject}&body=${body}`;
  }

  // Also dynamically update Google Form pre-fill URL with selected items & customer info!
  const gformLink = document.getElementById("googleFormOrderBtn");
  if (gformLink) {
    gformLink.href = buildPrefilledGFormUrl({
      name: (document.getElementById("customerName")?.value || "").trim(),
      phone: (document.getElementById("customerPhone")?.value || "").trim(),
      address: (document.getElementById("customerAddress")?.value || "").trim(),
      items: getOrderItemsSummary(),
      note: (document.getElementById("orderNoteInput")?.value || "").trim()
    });
  }
}

function renderMiniOrder() {
  const cartList = document.getElementById("cartList");
  const msgBox = document.getElementById("orderMessageBox");
  const navCount = document.getElementById("navCartCount");
  const floatCart = document.getElementById("floatCartBtn");
  const floatCartCount = document.getElementById("floatCartCount");
  const panelCount = document.getElementById("miniOrderCount");
  const drawerCount = document.getElementById("drawerCartCount");

  let totalItems = 0;
  cart.forEach((q) => (totalItems += q));

  if (navCount) navCount.textContent = String(totalItems);
  if (panelCount) panelCount.textContent = String(totalItems);
  if (floatCartCount) floatCartCount.textContent = String(totalItems);
  if (drawerCount) drawerCount.textContent = String(totalItems);
  if (floatCart) {
    floatCart.classList.toggle("has-items", totalItems > 0);
  }
  renderCartDrawer();

  if (cartList) {
    if (cart.size === 0) {
      cartList.innerHTML = `
        <div class="cart-empty-msg">
          Chưa có món nào được chọn. Quý khách bấm <strong>"+ Chọn Đặt Món"</strong> ở thực đơn phía trên để hệ thống tự tổng hợp tin nhắn đơn hàng thật gọn gàng nhé!
        </div>
      `;
    } else {
      const rows = [];
      cart.forEach((qty, id) => {
        const p = PRODUCTS.find((item) => item.id === id);
        if (!p) return;
        rows.push(`
          <div class="cart-row">
            <div class="cart-row-info">
              <strong>${p.name}</strong>
              <span>${p.price} • SL: ${qty}</span>
            </div>
            <div class="cart-row-actions">
              <button type="button" class="mini-qty-btn" data-cart-act="dec" data-id="${p.id}" aria-label="Giảm">−</button>
              <button type="button" class="mini-qty-btn" data-cart-act="inc" data-id="${p.id}" aria-label="Tăng">+</button>
              <button type="button" class="mini-qty-btn del" data-cart-act="remove" data-id="${p.id}" aria-label="Xóa">✕</button>
            </div>
          </div>
        `);
      });
      cartList.innerHTML = rows.join("");
      cartList.querySelectorAll("[data-cart-act]").forEach((btn) => {
        btn.addEventListener("click", () => {
          updateCart(btn.dataset.id, btn.dataset.cartAct);
        });
      });
    }
  }

  if (msgBox) {
    msgBox.value = composeOrderMessage();
  }
  updateMailtoHref();
}

async function copyOrderAndOpen(targetUrl, platformName) {
  const text = composeOrderMessage();
  let copied = false;
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text);
      copied = true;
    }
  } catch (_) {}

  if (!copied) {
    const msgBox = document.getElementById("orderMessageBox");
    if (msgBox) {
      msgBox.select();
      try {
        document.execCommand("copy");
        copied = true;
      } catch (_) {}
    }
  }

  showToast(
    copied
      ? `Đã copy đơn hàng! Đang mở ${platformName} — bạn chỉ cần dán (Paste) để gửi.`
      : `Đang mở ${platformName}...`
  );
  window.open(targetUrl, "_blank", "noopener,noreferrer");
}

// Render Real Shipment Gallery (Section 4)
function renderGallery() {
  const grid = document.getElementById("galleryGrid");
  if (!grid) return;
  grid.innerHTML = GALLERY.map(
    (g) => `
      <figure class="gallery-card" data-lightbox-src="${g.image}" data-lightbox-cap="${escapeHtml(g.caption)}">
        <div class="gallery-img-wrap">
          <img src="${g.image}" alt="${escapeHtml(g.caption)}" loading="lazy" />
        </div>
        <figcaption>${g.caption}</figcaption>
      </figure>
    `
  ).join("");

  grid.querySelectorAll("[data-lightbox-src]").forEach((card) => {
    card.addEventListener("click", () => {
      openLightbox(card.dataset.lightboxSrc, card.dataset.lightboxCap);
    });
  });
}

function openCartDrawer() {
  const bd = document.getElementById("cartDrawerBackdrop");
  const navBtn = document.getElementById("navCartBtn");
  if (!bd) return;
  renderCartDrawer();
  bd.classList.add("open");
  bd.setAttribute("aria-hidden", "false");
  if (navBtn) navBtn.setAttribute("aria-expanded", "true");
}

function closeCartDrawer() {
  const bd = document.getElementById("cartDrawerBackdrop");
  const navBtn = document.getElementById("navCartBtn");
  if (!bd) return;
  bd.classList.remove("open");
  bd.setAttribute("aria-hidden", "true");
  if (navBtn) navBtn.setAttribute("aria-expanded", "false");
}

function renderCartDrawer() {
  const body = document.getElementById("drawerCartBody");
  if (!body) return;

  if (cart.size === 0) {
    body.innerHTML = `
      <div class="drawer-empty">
        <p><strong>Giỏ hàng của bạn đang trống.</strong><br />Hãy chọn những món hải sản Bình Định tươi ngon từ thực đơn nhé!</p>
        <button type="button" id="drawerBrowseBtn" class="btn btn-ocean">🦐 Xem Thực Đơn Ngay</button>
      </div>
    `;
    const browseBtn = document.getElementById("drawerBrowseBtn");
    if (browseBtn) {
      browseBtn.addEventListener("click", () => {
        closeCartDrawer();
        const menu = document.getElementById("thuc-don");
        if (menu) menu.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    }
    return;
  }

  const html = [];
  cart.forEach((qty, id) => {
    const p = PRODUCTS.find((item) => item.id === id);
    if (!p) return;
    html.push(`
      <div class="drawer-item">
        <img src="${p.image}" alt="${escapeHtml(p.name)}" class="drawer-item-img" />
        <div class="drawer-item-info">
          <strong>${escapeHtml(p.name)}</strong>
          <span>${escapeHtml(p.price)}</span>
          <div class="drawer-item-ctrl">
            <button type="button" class="mini-qty-btn" data-drawer-act="dec" data-id="${p.id}" aria-label="Giảm">−</button>
            <span class="drawer-qty-num">${qty}</span>
            <button type="button" class="mini-qty-btn" data-drawer-act="inc" data-id="${p.id}" aria-label="Tăng">+</button>
            <button type="button" class="mini-qty-btn del" data-drawer-act="remove" data-id="${p.id}" aria-label="Xóa">✕</button>
          </div>
        </div>
      </div>
    `);
  });
  body.innerHTML = html.join("");

  body.querySelectorAll("[data-drawer-act]").forEach((btn) => {
    btn.addEventListener("click", () => {
      updateCart(btn.dataset.id, btn.dataset.drawerAct);
    });
  });
}

// Lightbox
function openLightbox(src, caption) {
  const lb = document.getElementById("lightbox");
  const img = document.getElementById("lightboxImg");
  const cap = document.getElementById("lightboxCaption");
  if (!lb || !img || !cap) return;
  img.src = src;
  img.alt = caption || "Hình ảnh Hải Sản Bình Định";
  cap.textContent = caption || "";
  lb.classList.add("open");
  lb.setAttribute("aria-hidden", "false");
}

function closeLightbox() {
  const lb = document.getElementById("lightbox");
  if (!lb) return;
  lb.classList.remove("open");
  lb.setAttribute("aria-hidden", "true");
}

function escapeHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

// Initialize Everything
document.addEventListener("DOMContentLoaded", () => {
  initFontControls();
  renderFilters();
  renderProducts();
  renderMiniOrder();
  renderOrderHistory();
  renderGallery();

  // Order panel tabs
  const tabNew = document.getElementById("tabNewOrder");
  const tabHist = document.getElementById("tabOrderHistory");
  if (tabNew) tabNew.addEventListener("click", () => switchOrderTab("new"));
  if (tabHist) tabHist.addEventListener("click", () => switchOrderTab("history"));

  const clearHistoryBtn = document.getElementById("clearHistoryBtn");
  if (clearHistoryBtn) {
    clearHistoryBtn.addEventListener("click", () => {
      saveOrderHistory([]);
      renderOrderHistory();
      showToast("Đã xóa lịch sử đơn hàng trên thiết bị");
    });
  }

  // Search box
  const searchInput = document.getElementById("searchInput");
  const searchClear = document.getElementById("searchClear");
  if (searchInput) {
    searchInput.addEventListener("input", () => {
      searchTerm = searchInput.value;
      if (searchClear) searchClear.classList.toggle("visible", searchTerm.length > 0);
      renderProducts();
    });
  }
  if (searchClear) {
    searchClear.addEventListener("click", () => {
      searchTerm = "";
      if (searchInput) {
        searchInput.value = "";
        searchInput.focus();
      }
      searchClear.classList.remove("visible");
      renderProducts();
    });
  }

  // Customer info & order note update live preview + mailto link
  ["customerName", "customerPhone", "customerAddress", "orderNoteInput"].forEach((fieldId) => {
    const el = document.getElementById(fieldId);
    if (el) {
      el.addEventListener("input", () => {
        el.classList.remove("invalid");
        const msgBox = document.getElementById("orderMessageBox");
        if (msgBox) msgBox.value = composeOrderMessage();
        updateMailtoHref();
      });
    }
  });

  // Email Order Form Submit (FormSubmit AJAX -> phamthidi142@gmail.com + mailto fallback)
  const emailForm = document.getElementById("emailOrderForm");
  if (emailForm) {
    emailForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const nameEl = document.getElementById("customerName");
      const phoneEl = document.getElementById("customerPhone");
      const addrEl = document.getElementById("customerAddress");
      const noteEl = document.getElementById("orderNoteInput");
      const statusEl = document.getElementById("orderFormStatus");
      const submitBtn = document.getElementById("sendEmailOrderBtn");

      const setStatus = (type, text) => {
        if (!statusEl) return;
        statusEl.className = `form-status ${type}`;
        statusEl.textContent = text;
      };

      // Validate required fields
      let firstInvalid = null;
      [nameEl, phoneEl, addrEl].forEach((el) => {
        if (el && !el.value.trim()) {
          el.classList.add("invalid");
          if (!firstInvalid) firstInvalid = el;
        }
      });

      if (firstInvalid) {
        setStatus("error", "Vui lòng điền đầy đủ Họ tên, Số điện thoại và Địa chỉ giao hàng trước khi gửi đơn nhé!");
        firstInvalid.focus();
        return;
      }

      if (cart.size === 0 && !(noteEl && noteEl.value.trim())) {
        setStatus("error", "Quý khách vui lòng chọn ít nhất 1 món trong thực đơn (hoặc ghi tên món cần đặt vào ô Ghi chú).");
        return;
      }

      const orderCode = generateOrderCode();
      const customerName = nameEl.value.trim();
      const customerPhone = phoneEl.value.trim();
      const customerAddr = addrEl.value.trim();
      const customerNote = (noteEl && noteEl.value.trim()) || "";
      const fullMessage = `[Mã đơn: ${orderCode}]\n${composeOrderMessage()}`;
      const itemsText = getOrderItemsSummary() || customerNote || "Tư vấn đặt hàng";
      const originalBtnText = submitBtn ? submitBtn.textContent : "";
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = "⏳ Đang gửi đơn về Email & Google Form...";
      }
      if (statusEl) statusEl.className = "form-status";

      // 1. Submit to Google Form using standard application/x-www-form-urlencoded (URLSearchParams)
      const gformParams = new URLSearchParams();
      gformParams.append(GFORM_ENTRIES.name, customerName);
      gformParams.append(GFORM_ENTRIES.phone, customerPhone);
      gformParams.append(GFORM_ENTRIES.address, customerAddr);
      gformParams.append(GFORM_ENTRIES.items, `[${orderCode}]\n${itemsText}`);
      gformParams.append(GFORM_ENTRIES.note, customerNote);
      gformParams.append("fvv", "1");
      gformParams.append("pageHistory", "0");

      const gformPromise = fetch(GOOGLE_FORM_SUBMIT_URL, {
        method: "POST",
        mode: "no-cors",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8"
        },
        body: gformParams.toString()
      })
        .then(() => true)
        .catch(() => false);

      // 2. Submit to Email via FormSubmit with STRICT success verification (never trust HTTP 200 alone!)
      const emailPromise = fetch(FORMSUBMIT_AJAX_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: JSON.stringify({
          _subject: `[${orderCode}] Đơn Đặt Hàng Hải Sản Bình Định — ${customerName} (${customerPhone})`,
          _template: "table",
          _captcha: "false",
          "Mã đơn hàng": orderCode,
          "Khách hàng": customerName,
          "Số điện thoại / Zalo": customerPhone,
          "Địa chỉ giao hàng": customerAddr,
          "Ghi chú": customerNote || "Không có",
          "Chi tiết đơn hàng": fullMessage
        })
      })
        .then(async (resp) => {
          const data = await resp.json().catch(() => ({}));
          const isTrue = data.success === "true" || data.success === true;
          const msg = String(data.message || "");
          if (resp.ok && isTrue) {
            return { ok: true, status: "sent", message: msg };
          }
          if (msg.toLowerCase().includes("activation")) {
            return { ok: false, status: "needs_activation", message: msg };
          }
          return { ok: false, status: "failed", message: msg };
        })
        .catch(() => ({ ok: false, status: "failed", message: "Network error" }));

      try {
        const [emailRes, gformOk] = await Promise.all([emailPromise, gformPromise]);

        // Always save to local "Đơn đã đặt" order history so customer can track/resend immediately
        addOrderRecord({
          code: orderCode,
          createdAt: new Date().toLocaleString("vi-VN"),
          name: customerName,
          phone: customerPhone,
          address: customerAddr,
          items: itemsText,
          note: customerNote,
          fullMessage,
          gformSent: gformOk,
          emailStatus: emailRes.status
        });

        if (emailRes.ok && gformOk) {
          setStatus(
            "success",
            `✅ Đã gửi đơn [${orderCode}] thành công qua Email (${ORDER_EMAIL}) & Google Form! Đơn đã lưu vào mục "Đơn đã đặt". Út Nhị sẽ liên hệ số ${customerPhone} sớm nhất.`
          );
          showToast(`Đã gửi đơn ${orderCode} thành công qua Email & Google Form!`);
          cart.clear();
          emailForm.reset();
          renderProducts();
          renderMiniOrder();
        } else if (gformOk && emailRes.status === "needs_activation") {
          setStatus(
            "warn",
            `✅ Đơn [${orderCode}] đã gửi lưu vào Google Form & mục "Đơn đã đặt"! ⚠️ Riêng kênh Email tự động đang chờ chủ shop bấm nút "Activate Form" trong hộp thư ${ORDER_EMAIL} (kiểm tra cả mục Spam). Quý khách có thể bấm "Copy & Gửi Zalo 0968.144.142" để shop chốt đơn ngay!`
          );
          showToast(`Đơn ${orderCode} đã lưu vào Google Form & mục Đơn đã đặt!`);
          cart.clear();
          emailForm.reset();
          renderProducts();
          renderMiniOrder();
        } else if (emailRes.ok || gformOk) {
          const okLabel = emailRes.ok ? `Email (${ORDER_EMAIL})` : "Google Form";
          setStatus(
            "success",
            `✅ Đơn [${orderCode}] đã gửi thành công qua ${okLabel} và lưu vào mục "Đơn đã đặt"! Út Nhị sẽ liên hệ số ${customerPhone} sớm nhất.`
          );
          showToast(`Đã gửi đơn ${orderCode} qua ${okLabel}!`);
          cart.clear();
          emailForm.reset();
          renderProducts();
          renderMiniOrder();
        } else {
          throw new Error("Cả 2 kênh gửi tự động tạm gián đoạn");
        }
      } catch (_) {
        setStatus(
          "error",
          `⚠️ Kết nối gửi tự động tạm gián đoạn. Đơn [${orderCode}] đã lưu tại mục "Đơn đã đặt" — quý khách bấm "Mở Link Đặt Hàng Google Form" hoặc "Copy & Gửi Zalo 0968.144.142" bên dưới để gửi ngay nhé!`
        );
        updateMailtoHref();
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = originalBtnText;
        }
      }
    });
  }

  // Clear cart
  const clearCartBtn = document.getElementById("clearCartBtn");
  if (clearCartBtn) {
    clearCartBtn.addEventListener("click", () => {
      cart.clear();
      renderProducts();
      renderMiniOrder();
      showToast("Đã làm trống danh sách món đã chọn");
    });
  }

  // Copy & Send Zalo / Facebook buttons
  const copyZaloBtn = document.getElementById("copyZaloBtn");
  if (copyZaloBtn) {
    copyZaloBtn.addEventListener("click", () => {
      copyOrderAndOpen(ZALO_URL, `Zalo ${HOTLINE_DISPLAY}`);
    });
  }

  const copyFbBtn = document.getElementById("copyFbBtn");
  if (copyFbBtn) {
    copyFbBtn.addEventListener("click", () => {
      copyOrderAndOpen(FB_URL, "Facebook chính chủ");
    });
  }

  // Open Cart Drawer from navbar & floating Cart button
  const navCartBtn = document.getElementById("navCartBtn");
  const floatCartBtn = document.getElementById("floatCartBtn");
  if (navCartBtn) navCartBtn.addEventListener("click", openCartDrawer);
  if (floatCartBtn) floatCartBtn.addEventListener("click", openCartDrawer);

  // Cart Drawer actions
  const closeDrawerBtn = document.getElementById("closeCartDrawerBtn");
  const drawerBackdrop = document.getElementById("cartDrawerBackdrop");
  if (closeDrawerBtn) closeDrawerBtn.addEventListener("click", closeCartDrawer);
  if (drawerBackdrop) {
    drawerBackdrop.addEventListener("click", (e) => {
      if (e.target === drawerBackdrop) closeCartDrawer();
    });
  }

  const drawerCheckoutBtn = document.getElementById("drawerCheckoutBtn");
  if (drawerCheckoutBtn) {
    drawerCheckoutBtn.addEventListener("click", () => {
      closeCartDrawer();
      switchOrderTab("new");
      const panel = document.getElementById("gio-hang-nhanh");
      if (panel) panel.scrollIntoView({ behavior: "smooth", block: "start" });
      const nameEl = document.getElementById("customerName");
      if (nameEl) setTimeout(() => nameEl.focus(), 350);
    });
  }

  const drawerZaloBtn = document.getElementById("drawerZaloBtn");
  if (drawerZaloBtn) {
    drawerZaloBtn.addEventListener("click", () => {
      copyOrderAndOpen(ZALO_URL, `Zalo ${HOTLINE_DISPLAY}`);
    });
  }

  const drawerHistoryBtn = document.getElementById("drawerHistoryBtn");
  if (drawerHistoryBtn) {
    drawerHistoryBtn.addEventListener("click", () => {
      closeCartDrawer();
      switchOrderTab("history");
      const panel = document.getElementById("gio-hang-nhanh");
      if (panel) panel.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }

  const drawerClearBtn = document.getElementById("drawerClearBtn");
  if (drawerClearBtn) {
    drawerClearBtn.addEventListener("click", () => {
      cart.clear();
      renderProducts();
      renderMiniOrder();
      showToast("Đã xóa toàn bộ sản phẩm trong giỏ hàng");
    });
  }

  // Mobile menu toggle
  const menuBtn = document.getElementById("mobileMenuBtn");
  const drawer = document.getElementById("mobileDrawer");
  if (menuBtn && drawer) {
    menuBtn.addEventListener("click", () => {
      const isOpen = drawer.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", String(isOpen));
    });
    drawer.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => {
        drawer.classList.remove("open");
        menuBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Lightbox close
  const lb = document.getElementById("lightbox");
  const lbClose = document.getElementById("lightboxClose");
  if (lbClose) lbClose.addEventListener("click", closeLightbox);
  if (lb) {
    lb.addEventListener("click", (e) => {
      if (e.target === lb) closeLightbox();
    });
  }
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeLightbox();
      closeCartDrawer();
    }
  });
});
