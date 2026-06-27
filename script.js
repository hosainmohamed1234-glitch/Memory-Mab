/* =====================================================
   ذاكرة السودان — script.js
   كل المنطق البرمجي للمشروع
   ===================================================== */

// ──── بيانات وهمية للمستخدمين ────
const MOCK_USERS = [
  { id: 1, name: 'الحسين محمد فاضل', email: 'hosainmohamed1234@gmail.com', role: 'admin', password: 'admin123', memories: 5, active: true },
  { id: 2, name: 'أحمد محمد',         email: 'ahmed@example.com',           role: 'user',  password: '123456',   memories: 3, active: true  },
  { id: 3, name: 'فاطمة علي',         email: 'fatima@example.com',          role: 'user',  password: '123456',   memories: 2, active: true  },
  { id: 4, name: 'يوسف إبراهيم',      email: 'yousuf@example.com',          role: 'user',  password: '123456',   memories: 4, active: false }
];

// ──── ألوان متدرجة (مختلطة) ────
const GRADIENT_COLORS = [
  { id: 'c1',  label: 'غروب النيل',      gradient: 'linear-gradient(135deg,#ff7c5c,#ffba57)' },
  { id: 'c2',  label: 'ليل السودان',     gradient: 'linear-gradient(135deg,#1a1c4e,#6a3fa5)' },
  { id: 'c3',  label: 'صحراء النوبة',    gradient: 'linear-gradient(135deg,#c49a37,#8b5e00)' },
  { id: 'c4',  label: 'النيل الأزرق',    gradient: 'linear-gradient(135deg,#1e88e5,#26c6da)' },
  { id: 'c5',  label: 'أخضر السافانا',   gradient: 'linear-gradient(135deg,#4caf50,#a5d610)' },
  { id: 'c6',  label: 'وردة الجبل',      gradient: 'linear-gradient(135deg,#e91e8c,#f48fb1)' },
  { id: 'c7',  label: 'رمال كردفان',     gradient: 'linear-gradient(135deg,#d2a679,#7a4b2b)' },
  { id: 'c8',  label: 'سماء بورتسودان',  gradient: 'linear-gradient(135deg,#00bcd4,#0077b6)' },
  { id: 'c9',  label: 'تراب دارفور',     gradient: 'linear-gradient(135deg,#b34700,#e07c39)' },
  { id: 'c10', label: 'ذهب الخرطوم',     gradient: 'linear-gradient(135deg,#ffd700,#ff8c00)' },
  { id: 'c11', label: 'بنفسج المرتفعات', gradient: 'linear-gradient(135deg,#7b2d8b,#c77dff)' },
  { id: 'c12', label: 'فيروز البحر الأحمر',gradient:'linear-gradient(135deg,#00897b,#b2dfdb)' },
  { id: 'c13', label: 'أحمر الشهيد',     gradient: 'linear-gradient(135deg,#b71c1c,#ff5252)' },
  { id: 'c14', label: 'فجر الجزيرة',     gradient: 'linear-gradient(135deg,#ff6f00,#ffecb3)' },
  { id: 'c15', label: 'ليمون النيل الأبيض',gradient:'linear-gradient(135deg,#8bc34a,#f9fbe7)' },
  { id: 'c16', label: 'قمر الصحراء',     gradient: 'linear-gradient(135deg,#607d8b,#cfd8dc)' },
];

// ──── حالة التطبيق (Session) ────
let currentUser = null;
let selectedState = null;
let selectedColor = null;
let firstClick = {};   // تتبع الضغط الأول على كل ولاية
let currentRating = 0;
let currentDetailId = null;
let quoteIndex = 0;

// ──── تهيئة الصفحة ────
document.addEventListener('DOMContentLoaded', () => {
  loadSession();
  const page = getPage();

  if (page === 'login') {
    initLoginPage();
  } else if (page === 'index') {
    guardPage(); initMapPage();
  } else if (page === 'memories') {
    guardPage(); initMemoriesPage();
  } else if (page === 'admin') {
    initAdminPage();
  } else if (page === 'contact') {
    guardPage(); initContactPage();
  }

  updateNavUser();
});

// ──── تحديد الصفحة الحالية ────
function getPage() {
  const path = window.location.pathname.split('/').pop().replace('.html', '');
  if (!path || path === '' || path === 'index') return 'index';
  return path;
}

// ──── حماية الصفحة: إعادة التوجيه إذا لم يكن مسجل ────
function guardPage() {
  if (!currentUser) {
    window.location.href = 'login.html';
  }
}

// ──── تحميل الجلسة من localStorage ────
function loadSession() {
  const stored = localStorage.getItem('sudan_session');
  if (stored) {
    currentUser = JSON.parse(stored);
  }
}

// ──── تحديث اسم المستخدم في الشريط ────
function updateNavUser() {
  const el = document.getElementById('nav-username');
  if (el && currentUser) {
    el.textContent = (currentUser.role === 'admin' ? '🛡️ ' : '👤 ') + currentUser.name;
  }
}

// ──── تسجيل الخروج ────
function logout() {
  localStorage.removeItem('sudan_session');
  currentUser = null;
  window.location.href = 'login.html';
}

// =====================================================
//  صفحة تسجيل الدخول
// =====================================================
function initLoginPage() {
  // إذا مسجل بالفعل، اذهب للخريطة
  if (currentUser) { window.location.href = 'index.html'; return; }
  // دوران الاقتباسات
  setInterval(() => {
    const quotes = document.querySelectorAll('.quote');
    if (!quotes.length) return;
    quotes[quoteIndex].classList.remove('active');
    quoteIndex = (quoteIndex + 1) % quotes.length;
    quotes[quoteIndex].classList.add('active');
  }, 3500);
}

function switchTab(tab) {
  document.getElementById('form-login').classList.toggle('active', tab === 'login');
  document.getElementById('form-register').classList.toggle('active', tab === 'register');
  document.getElementById('tab-login').classList.toggle('active', tab === 'login');
  document.getElementById('tab-register').classList.toggle('active', tab === 'register');
}

function togglePass(id) {
  const inp = document.getElementById(id);
  inp.type = inp.type === 'password' ? 'text' : 'password';
}

function doLogin() {
  const email = document.getElementById('login-email').value.trim();
  const pass  = document.getElementById('login-password').value;
  const msg   = document.getElementById('login-msg');

  if (!email || !pass) {
    showMsg(msg, 'يرجى تعبئة جميع الحقول', 'error'); return;
  }

  // البحث في المستخدمين
  const users = getUsers();
  const user = users.find(u => u.email === email && u.password === pass);

  if (!user) {
    showMsg(msg, 'بريد إلكتروني أو كلمة مرور غير صحيحة', 'error'); return;
  }
  if (!user.active) {
    showMsg(msg, 'الحساب معطّل، تواصل مع الأدمن', 'error'); return;
  }

  localStorage.setItem('sudan_session', JSON.stringify(user));
  showMsg(msg, `مرحباً ${user.name}! جاري الدخول...`, 'success');
  setTimeout(() => { window.location.href = 'index.html'; }, 1000);
}

function demoLogin() {
  const demoUser = { id: 99, name: 'ضيف', email: 'guest@demo.com', role: 'user', memories: 0, active: true };
  localStorage.setItem('sudan_session', JSON.stringify(demoUser));
  window.location.href = 'index.html';
}

function adminLogin() {
  const adminUser = MOCK_USERS[0];
  localStorage.setItem('sudan_session', JSON.stringify(adminUser));
  window.location.href = 'index.html';
}

function doRegister() {
  const name    = document.getElementById('reg-name').value.trim();
  const email   = document.getElementById('reg-email').value.trim();
  const pass    = document.getElementById('reg-password').value;
  const confirm = document.getElementById('reg-confirm').value;
  const agreed  = document.getElementById('agree-terms').checked;
  const msg     = document.getElementById('reg-msg');

  if (!name || !email || !pass || !confirm) {
    showMsg(msg, 'يرجى تعبئة جميع الحقول', 'error'); return;
  }
  if (pass.length < 6) {
    showMsg(msg, 'كلمة المرور يجب أن تكون 6 أحرف على الأقل', 'error'); return;
  }
  if (pass !== confirm) {
    showMsg(msg, 'كلمتا المرور غير متطابقتين', 'error'); return;
  }
  if (!agreed) {
    showMsg(msg, 'يرجى الموافقة على شروط الاستخدام', 'error'); return;
  }

  const users = getUsers();
  if (users.find(u => u.email === email)) {
    showMsg(msg, 'هذا البريد الإلكتروني مسجل مسبقاً', 'error'); return;
  }

  const newUser = {
    id: Date.now(), name, email, password: pass,
    role: 'user', memories: 0, active: true
  };
  users.push(newUser);
  saveUsers(users);

  localStorage.setItem('sudan_session', JSON.stringify(newUser));
  showMsg(msg, 'تم إنشاء الحساب بنجاح! جاري التحويل...', 'success');
  setTimeout(() => { window.location.href = 'index.html'; }, 1200);
}

// =====================================================
//  صفحة الخريطة
// =====================================================
function initMapPage() {
  renderColorGrid();    // توليد شبكة الألوان في النافذة المنبثقة
  applyStoredColors();  // تطبيق الألوان المحفوظة
  updateLegend();       // تحديث المفتاح
}

// ──── الضغط على ولاية ────
function stateClick(groupEl) {
  const stateName = groupEl.getAttribute('data-state');
  const stateId   = groupEl.querySelector('.state-path').getAttribute('data-id');

  // الضغط الأول: عرض التلميح
  if (!firstClick[stateId]) {
    firstClick[stateId] = true;
    showTooltip(stateName, groupEl);
    // إعادة ضبط بعد 3 ثواني
    setTimeout(() => { firstClick[stateId] = false; }, 3000);
    return;
  }

  // الضغط الثاني: فتح نافذة الذكريات
  firstClick[stateId] = false;
  hideTooltip();
  openMemoryModal(stateName, stateId);
}

// ──── التلميح ────
function showTooltip(name, groupEl) {
  const tooltip = document.getElementById('state-tooltip');
  const bbox = groupEl.getBoundingClientRect();
  document.getElementById('tooltip-name').textContent = '📍 ' + name;
  tooltip.style.top  = (bbox.top + bbox.height / 2 - 40 + window.scrollY) + 'px';
  tooltip.style.right = (window.innerWidth - bbox.right + 20) + 'px';
  tooltip.classList.remove('hidden');
  setTimeout(hideTooltip, 2800);
}
function hideTooltip() {
  document.getElementById('state-tooltip').classList.add('hidden');
}

// ──── توليد شبكة الألوان في المودال ────
function renderColorGrid() {
  const grid = document.getElementById('color-grid');
  if (!grid) return;
  grid.innerHTML = '';
  GRADIENT_COLORS.forEach(c => {
    const chip = document.createElement('div');
    chip.className = 'color-chip';
    chip.style.background = c.gradient;
    chip.setAttribute('data-id', c.id);
    chip.setAttribute('data-label', c.label);
    chip.title = c.label;
    chip.onclick = () => selectColor(c);
    grid.appendChild(chip);
  });
}

// ──── اختيار لون ────
function selectColor(c) {
  selectedColor = c;
  // تمييز الشريحة المختارة
  document.querySelectorAll('.color-chip').forEach(el => el.classList.remove('selected'));
  document.querySelector(`.color-chip[data-id="${c.id}"]`).classList.add('selected');
  // معاينة
  const preview = document.getElementById('selected-color-preview');
  const swatch  = document.getElementById('preview-swatch');
  const label   = document.getElementById('preview-label');
  swatch.style.background = c.gradient;
  label.textContent = c.label;
  preview.classList.remove('hidden');
}

// ──── فتح نافذة الذكريات ────
function openMemoryModal(name, id) {
  selectedState = { name, id };
  selectedColor = null;
  document.getElementById('modal-state-name').textContent = name;
  // تعبئة الذكرى السابقة إن وجدت
  const memories = getMemories();
  const existing = memories.find(m => m.stateId === id && m.userId === (currentUser?.id || 99));
  const textarea = document.getElementById('memory-text');
  textarea.value = existing ? existing.text : '';
  updateCharCount();
  // إزالة اختيار الألوان السابق
  document.querySelectorAll('.color-chip').forEach(el => el.classList.remove('selected'));
  document.getElementById('selected-color-preview').classList.add('hidden');
  if (existing) {
    const prev = GRADIENT_COLORS.find(c => c.id === existing.colorId);
    if (prev) selectColor(prev);
  }
  document.getElementById('memory-modal').classList.remove('hidden');

  // عداد الأحرف
  textarea.addEventListener('input', updateCharCount);
}

function updateCharCount() {
  const val = document.getElementById('memory-text')?.value || '';
  const el = document.getElementById('char-count');
  if (el) el.textContent = val.length;
}

// ──── إغلاق النافذة ────
function closeModal() {
  document.getElementById('memory-modal').classList.add('hidden');
}

// ──── تأكيد الذكريات وحفظها ────
function confirmMemory() {
  const text = document.getElementById('memory-text').value.trim();
  if (!text) { alert('يرجى كتابة ذكرياتك أولاً'); return; }
  if (!selectedColor) { alert('يرجى اختيار لون'); return; }

  const memories = getMemories();
  const userId = currentUser?.id || 99;

  // حذف الذكرى القديمة لنفس الولاية والمستخدم
  const idx = memories.findIndex(m => m.stateId === selectedState.id && m.userId === userId);
  if (idx > -1) memories.splice(idx, 1);

  // إضافة الذكرى الجديدة
  memories.push({
    id: Date.now(),
    userId,
    stateId:   selectedState.id,
    stateName: selectedState.name,
    text,
    colorId:   selectedColor.id,
    colorLabel:selectedColor.label,
    gradient:  selectedColor.gradient,
    date:      new Date().toLocaleDateString('ar-SA')
  });
  saveMemories(memories);

  closeModal();
  applyStoredColors();
  updateLegend();
  showSuccessPopup(selectedState.name, selectedColor);
}

// ──── تطبيق الألوان المحفوظة على خريطة SVG ────
function applyStoredColors() {
  const memories = getMemories();
  const userId = currentUser?.id || 99;

  // إعادة ضبط كل الولايات
  document.querySelectorAll('.state-path').forEach(p => {
    p.style.fill = '';
  });

  // تطبيق ألوان المستخدم الحالي
  memories.filter(m => m.userId === userId).forEach(m => {
    const path = document.querySelector(`.state-path[data-id="${m.stateId}"]`);
    if (!path) return;
    // نحتاج لون مبسّط من التدرج (أول لون في الـ gradient)
    const solidColor = extractFirstColor(m.gradient);
    path.style.fill = solidColor + 'bb';
    path.style.stroke = solidColor;
  });
}

// استخراج أول لون من نص التدرج
function extractFirstColor(gradient) {
  const match = gradient.match(/#[0-9a-fA-F]{6}/);
  return match ? match[0] : '#2a5f8a';
}

// ──── تحديث مفتاح الخريطة ────
function updateLegend() {
  const memories = getMemories();
  const userId = currentUser?.id || 99;
  const items = document.getElementById('legend-items');
  if (!items) return;

  const userMems = memories.filter(m => m.userId === userId);
  if (userMems.length === 0) {
    items.innerHTML = '<p class="legend-empty">لم تُسجَّل ذكريات بعد</p>';
    return;
  }
  items.innerHTML = userMems.map(m => `
    <div class="legend-item">
      <div class="legend-swatch" style="background:${m.gradient}"></div>
      <span>${m.stateName}</span>
    </div>
  `).join('');
}

// ──── نافذة النجاح ────
function showSuccessPopup(stateName, color) {
  const popup = document.getElementById('success-popup');
  document.getElementById('success-msg').textContent = `تم تلوين ${stateName} بـ "${color.label}"`;
  document.getElementById('success-color-dot').style.background = color.gradient;
  popup.classList.remove('hidden');
  setTimeout(() => popup.classList.add('hidden'), 3500);
}

// =====================================================
//  صفحة الذكريات
// =====================================================
let allMemories = [];
let filteredMemories = [];
let activeColorFilter = 'all';

function initMemoriesPage() {
  allMemories = getMemories().filter(m => m.userId === (currentUser?.id || 99));
  filteredMemories = [...allMemories];
  renderMemoriesGrid();
  updateStats();
  renderColorFilters();
}

function renderMemoriesGrid() {
  const grid = document.getElementById('memories-grid');
  const empty = document.getElementById('empty-state');
  if (!grid) return;

  if (filteredMemories.length === 0) {
    grid.innerHTML = '';
    empty.classList.remove('hidden');
    return;
  }
  empty.classList.add('hidden');

  grid.innerHTML = filteredMemories.map(m => `
    <div class="memory-card" onclick="openDetailModal(${m.id})">
      <div class="memory-card-top" style="background:${m.gradient}"></div>
      <div class="memory-card-body">
        <div class="memory-state">📍 ${m.stateName}</div>
        <div class="memory-date">🗓 ${m.date} — ${m.colorLabel}</div>
        <div class="memory-text">${m.text.substring(0, 120)}${m.text.length > 120 ? '...' : ''}</div>
      </div>
      <div class="memory-card-footer">
        <button class="btn-view-memory">عرض التفاصيل ←</button>
      </div>
    </div>
  `).join('');
}

function updateStats() {
  const statTotal  = document.getElementById('stat-total');
  const statStates = document.getElementById('stat-states');
  const statWords  = document.getElementById('stat-words');
  if (!statTotal) return;

  const uniqueStates = new Set(allMemories.map(m => m.stateId)).size;
  const totalWords   = allMemories.reduce((acc, m) => acc + m.text.split(' ').length, 0);

  statTotal.textContent  = allMemories.length;
  statStates.textContent = uniqueStates;
  statWords.textContent  = totalWords;
}

function renderColorFilters() {
  const container = document.getElementById('color-filters');
  if (!container) return;
  const usedColors = [...new Set(allMemories.map(m => m.colorId))];
  container.innerHTML = usedColors.map(cid => {
    const c = GRADIENT_COLORS.find(x => x.id === cid);
    if (!c) return '';
    return `<button class="filter-btn" style="background:${c.gradient};color:#0d1b2a;border:none;"
      onclick="filterByColor('${cid}', this)">${c.label}</button>`;
  }).join('');
}

function filterByColor(colorId, btn) {
  activeColorFilter = colorId;
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  if (btn) btn.classList.add('active');
  applyFilters();
}

function filterMemories() {
  applyFilters();
}

function applyFilters() {
  const query = (document.getElementById('memory-search')?.value || '').trim().toLowerCase();
  filteredMemories = allMemories.filter(m => {
    const matchColor = activeColorFilter === 'all' || m.colorId === activeColorFilter;
    const matchQuery = !query || m.stateName.includes(query) || m.text.toLowerCase().includes(query);
    return matchColor && matchQuery;
  });
  sortMemories();
}

function sortMemories() {
  const val = document.getElementById('sort-select')?.value || 'newest';
  filteredMemories.sort((a, b) => {
    if (val === 'newest') return b.id - a.id;
    if (val === 'oldest') return a.id - b.id;
    if (val === 'alpha')  return a.stateName.localeCompare(b.stateName, 'ar');
    return 0;
  });
  renderMemoriesGrid();
}

function openDetailModal(id) {
  const m = allMemories.find(x => x.id === id);
  if (!m) return;
  currentDetailId = id;
  document.getElementById('detail-color-strip').style.background = m.gradient;
  document.getElementById('detail-state').textContent = '📍 ' + m.stateName;
  document.getElementById('detail-date').textContent = '🗓 ' + m.date;
  document.getElementById('detail-color-label').textContent = '🎨 ' + m.colorLabel;
  document.getElementById('detail-text').textContent = m.text;
  document.getElementById('detail-modal').classList.remove('hidden');
}
function closeDetailModal() {
  document.getElementById('detail-modal').classList.add('hidden');
}

function deleteMemory() {
  if (!confirm('هل أنت متأكد من حذف هذه الذكرى؟')) return;
  let memories = getMemories();
  memories = memories.filter(m => m.id !== currentDetailId);
  saveMemories(memories);
  allMemories = memories.filter(m => m.userId === (currentUser?.id || 99));
  filteredMemories = [...allMemories];
  closeDetailModal();
  renderMemoriesGrid();
  updateStats();
  renderColorFilters();
}

function editMemory() {
  closeDetailModal();
  window.location.href = 'index.html';
}

// =====================================================
//  صفحة الأدمن
// =====================================================
function initAdminPage() {
  // فحص الصلاحيات
  if (!currentUser || currentUser.role !== 'admin') {
    document.getElementById('admin-gate').classList.remove('hidden');
    return;
  }
  document.getElementById('admin-content').classList.remove('hidden');
  loadAdminData();
  updateAdminTime();
  setInterval(updateAdminTime, 60000);
}

function updateAdminTime() {
  const el = document.getElementById('admin-time');
  if (el) el.textContent = new Date().toLocaleString('ar-SA');
}

function loadAdminData() {
  const users = getUsers();
  const memories = getMemories();

  // الإحصائيات
  const statMap = {};
  memories.forEach(m => { statMap[m.stateId] = (statMap[m.stateId] || 0) + 1; });
  const coloredStates = Object.keys(statMap).length;

  document.getElementById('a-users').textContent    = users.length;
  document.getElementById('a-memories').textContent = memories.length;
  document.getElementById('a-colors').textContent   = coloredStates;

  // جدول المستخدمين
  const tbody = document.getElementById('users-tbody');
  if (tbody) {
    tbody.innerHTML = users.map((u, i) => `
      <tr>
        <td>${i + 1}</td>
        <td>${u.name}</td>
        <td>${u.email}</td>
        <td><span class="role-badge role-${u.role}">${u.role === 'admin' ? '🛡️ أدمن' : '👤 مستخدم'}</span></td>
        <td>${memories.filter(m => m.userId === u.id).length}</td>
        <td><span class="status-badge status-${u.active ? 'active' : 'inactive'}">${u.active ? '🟢 نشط' : '🔴 معطّل'}</span></td>
        <td><button class="btn-table-del" onclick="deleteUser(${u.id})">حذف</button></td>
      </tr>
    `).join('');
  }

  // جدول الذكريات
  const mtbody = document.getElementById('memories-tbody');
  if (mtbody) {
    mtbody.innerHTML = memories.map((m, i) => {
      const user = users.find(u => u.id === m.userId);
      const solidColor = extractFirstColor(m.gradient);
      return `
        <tr>
          <td>${i + 1}</td>
          <td>${user ? user.name : 'ضيف'}</td>
          <td>${m.stateName}</td>
          <td>
            <span class="color-dot-small" style="background:${solidColor}"></span>
            ${m.colorLabel}
          </td>
          <td>${m.text.substring(0, 40)}...</td>
          <td>${m.date}</td>
          <td><button class="btn-table-del" onclick="adminDeleteMemory(${m.id})">حذف</button></td>
        </tr>
      `;
    }).join('');
  }

  // الرسم البياني
  renderBarChart(statMap);
}

function renderBarChart(statMap) {
  const chart = document.getElementById('bar-chart');
  if (!chart) return;
  const sorted = Object.entries(statMap).sort((a, b) => b[1] - a[1]).slice(0, 8);
  const max = sorted[0]?.[1] || 1;

  chart.innerHTML = sorted.map(([stateId, count]) => {
    const color = GRADIENT_COLORS[Math.floor(Math.random() * GRADIENT_COLORS.length)];
    const percent = Math.round((count / max) * 100);
    const stateName = getStateName(stateId);
    return `
      <div class="bar-row">
        <div class="bar-label">${stateName}</div>
        <div class="bar-track">
          <div class="bar-fill" style="width:${percent}%;background:${color.gradient}">${count}</div>
        </div>
        <div class="bar-count">${count}</div>
      </div>
    `;
  }).join('');
}

// تحويل id الولاية لاسمها
function getStateName(id) {
  const map = {
    'khartoum':'الخرطوم','gezira':'الجزيرة','sinnar':'سنار',
    'white-nile':'النيل الأبيض','blue-nile':'النيل الأزرق',
    'gedaref':'القضارف','kassala':'كسلا','red-sea':'البحر الأحمر',
    'river-nile':'نهر النيل','northern':'الشمالية',
    'north-darfur':'شمال دارفور','central-darfur':'وسط دارفور',
    'west-darfur':'غرب دارفور','south-darfur':'جنوب دارفور',
    'east-darfur':'شرق دارفور','north-kordofan':'شمال كردفان',
    'south-kordofan':'جنوب كردفان','west-kordofan':'غرب كردفان'
  };
  return map[id] || id;
}

function deleteUser(id) {
  if (!confirm('هل أنت متأكد من حذف هذا المستخدم؟')) return;
  let users = getUsers();
  users = users.filter(u => u.id !== id);
  saveUsers(users);
  loadAdminData();
}

function adminDeleteMemory(id) {
  if (!confirm('هل أنت متأكد من حذف هذه الذكرى؟')) return;
  let memories = getMemories();
  memories = memories.filter(m => m.id !== id);
  saveMemories(memories);
  loadAdminData();
}

function openAddUser() {
  document.getElementById('add-user-modal').classList.remove('hidden');
}
function closeAddUser() {
  document.getElementById('add-user-modal').classList.add('hidden');
}
function addUser() {
  const name  = document.getElementById('new-user-name').value.trim();
  const email = document.getElementById('new-user-email').value.trim();
  const role  = document.getElementById('new-user-role').value;
  if (!name || !email) { alert('يرجى تعبئة الاسم والبريد'); return; }
  const users = getUsers();
  users.push({ id: Date.now(), name, email, password: '123456', role, memories: 0, active: true });
  saveUsers(users);
  closeAddUser();
  loadAdminData();
}

function exportData() {
  const memories = getMemories();
  const users = getUsers();
  let csv = 'المستخدم,الولاية,اللون,الذكرى,التاريخ\n';
  memories.forEach(m => {
    const user = users.find(u => u.id === m.userId);
    csv += `"${user?.name||'ضيف'}","${m.stateName}","${m.colorLabel}","${m.text.replace(/"/g,"'")}","${m.date}"\n`;
  });
  const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'sudan_memories.csv';
  a.click();
}

// =====================================================
//  صفحة التواصل
// =====================================================
function initContactPage() {
  // ملء اسم وبريد المستخدم المسجل تلقائياً
  if (currentUser) {
    const nameEl  = document.getElementById('c-name');
    const emailEl = document.getElementById('c-email');
    if (nameEl)  nameEl.value  = currentUser.name;
    if (emailEl) emailEl.value = currentUser.email;
  }
}

function setRating(val) {
  currentRating = val;
  document.querySelectorAll('.star-r').forEach((s, i) => {
    s.classList.toggle('lit', i < val);
  });
  const labels = ['','ضعيف','مقبول','جيد','جيد جداً','ممتاز! شكراً'];
  document.getElementById('rating-label').textContent = labels[val] || '';
}

function sendContact() {
  const name    = document.getElementById('c-name').value.trim();
  const email   = document.getElementById('c-email').value.trim();
  const message = document.getElementById('c-message').value.trim();
  const msg     = document.getElementById('contact-msg');

  if (!name || !email || !message) {
    showMsg(msg, 'يرجى تعبئة الاسم والبريد والرسالة', 'error'); return;
  }

  // حفظ الرسالة في localStorage (محاكاة)
  const messages = JSON.parse(localStorage.getItem('sudan_messages') || '[]');
  messages.push({ name, email, message, rating: currentRating, date: new Date().toLocaleString('ar-SA') });
  localStorage.setItem('sudan_messages', JSON.stringify(messages));

  // إظهار نافذة النجاح
  const popup = document.getElementById('send-success');
  popup.classList.remove('hidden');
  setTimeout(() => popup.classList.add('hidden'), 3500);
  showMsg(msg, 'تم إرسال رسالتك بنجاح! ✅', 'success');

  // تفريغ النموذج
  document.getElementById('c-message').value = '';
  document.getElementById('c-subject').value = '';
  setRating(0);
}

function toggleFaq(item) {
  item.classList.toggle('open');
}

// =====================================================
//  شريط التنقل المتحرك (الجوال)
// =====================================================
function toggleMenu() {
  document.querySelector('.nav-links').classList.toggle('open');
}

// =====================================================
//  وظائف localStorage
// =====================================================
function getUsers() {
  const stored = localStorage.getItem('sudan_users');
  return stored ? JSON.parse(stored) : [...MOCK_USERS];
}
function saveUsers(users) {
  localStorage.setItem('sudan_users', JSON.stringify(users));
}
function getMemories() {
  const stored = localStorage.getItem('sudan_memories');
  return stored ? JSON.parse(stored) : [];
}
function saveMemories(memories) {
  localStorage.setItem('sudan_memories', JSON.stringify(memories));
}

// =====================================================
//  وظائف مساعدة
// =====================================================
function showMsg(el, text, type) {
  if (!el) return;
  el.textContent = text;
  el.className = 'form-msg ' + type;
  el.style.display = 'block';
  setTimeout(() => { el.style.display = 'none'; }, 4000);
}

function extractFirstColor(gradient) {
  const match = gradient.match(/#[0-9a-fA-F]{6}/);
  return match ? match[0] : '#2a5f8a';
}
