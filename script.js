import './style.css';

// ================= APPLICATION STATE =================
const state = {
  currentView: 'home',
  activeCategory: 'nails', // 'nails' or 'mani-pedi'
  activeServiceCategory: 'Manicure', // default inside Start Work modal
  theme: 'light',

  settings: {
    minAmount: 30,
    swapsCount: 2,
    applyStart: 'Thứ Hai',
    applyEnd: 'Chủ nhật',
    categories: ['Nails', 'Manicure/Pedicure'],
    // Turn Point Configuration per Service Category
    turnPoints: {
      'Manicure': 1.0,
      'Pedicure': 1.0,
      'Combo': 1.5,
      'Full set': 2.0,
      'Fill': 1.5,
      'Dipping': 1.5,
      'Kid': 0.5
    }
  },

  // Quick Actions Employee Index / ID
  activeEmployeeIndex: null,
  activeEmployeeId: null,

  // Selected services inside Start Work Modal
  selectedServices: [],

  // Default workers data
  workers: {
    nails: [
      { id: '001', name: 'ZOEY', order: 1, action: 'Lựa chọn', supply: false, totalCustomers: 5, turns: 4, swaps: 1, lastTurn: 0, status: 'CHỜ KHÁCH', jobs: [
        { name: 'Gel Mani', turnPoints: 1.0, price: 30.0, category: 'Manicure' },
        { name: 'Regular Mani', turnPoints: 1.0, price: 15.0, category: 'Manicure' },
        { name: 'Combo Regular Mani & Pedi', turnPoints: 1.5, price: 45.0, category: 'Combo' },
        { name: 'Kid Mani', turnPoints: 0.5, price: 10.0, category: 'Kid' }
      ] },
      { id: '002', name: 'KEVIN', order: '', action: 'Hoàn thành', supply: false, totalCustomers: 4, turns: 3, swaps: 1, lastTurn: 0.5, status: 'LÀM VIỆC', jobs: [
        { name: 'Gel Pedi', turnPoints: 1.0, price: 45.0, category: 'Pedicure' },
        { name: 'Regular Pedi', turnPoints: 1.0, price: 25.0, category: 'Pedicure' },
        { name: 'Gel Mani', turnPoints: 1.0, price: 30.0, category: 'Manicure' }
      ], currentJob: { serviceName: 'Regular Mani & Kid Nail', price: 30, duration: 40, turnPoints: 1.5 } },
      { id: '003', name: 'SILVIA', order: '', action: 'Hoàn thành', supply: false, totalCustomers: 5, turns: 4, swaps: 1, lastTurn: 1.0, status: 'LÀM VIỆC', jobs: [
        { name: 'Cnd Gel Fset', turnPoints: 2.0, price: 65.0, category: 'Full set' },
        { name: 'Regular Mani', turnPoints: 1.0, price: 15.0, category: 'Manicure' },
        { name: 'Gel Mani', turnPoints: 1.0, price: 30.0, category: 'Manicure' }
      ], currentJob: { serviceName: 'Gel Mani', price: 30, duration: 25, turnPoints: 1.0 } },
      { id: '004', name: 'LISA', order: 2, action: 'Lựa chọn', supply: false, totalCustomers: 5, turns: 4, swaps: 0, lastTurn: 0, status: 'CHỜ KHÁCH', jobs: [
        { name: 'Combo Gel Mani & Pedi', turnPoints: 1.5, price: 70.0, category: 'Combo' },
        { name: 'Cnd Gel Fill', turnPoints: 1.5, price: 50.0, category: 'Fill' },
        { name: 'Regular Mani', turnPoints: 1.0, price: 15.0, category: 'Manicure' }
      ] },
      { id: '005', name: 'HANA', order: 3, action: 'Lựa chọn', supply: false, totalCustomers: 4, turns: 4, swaps: 0, lastTurn: 0, status: 'CHỜ KHÁCH', jobs: [
        { name: 'Organic Spa Pedi', turnPoints: 1.0, price: 55.0, category: 'Pedicure' },
        { name: 'Regular Mani', turnPoints: 1.0, price: 15.0, category: 'Manicure' },
        { name: 'Gel Mani', turnPoints: 1.0, price: 30.0, category: 'Manicure' },
        { name: 'Regular Pedi', turnPoints: 1.0, price: 25.0, category: 'Pedicure' }
      ] },
      { id: '006', name: 'AMY', order: '', action: 'Hoàn thành', supply: false, totalCustomers: 5, turns: 4, swaps: 2, lastTurn: 1.5, status: 'LÀM VIỆC', jobs: [
        { name: 'Dip Powder', turnPoints: 1.5, price: 45.0, category: 'Dipping' },
        { name: 'Cnd Gel Fill', turnPoints: 1.5, price: 50.0, category: 'Fill' },
        { name: 'Regular Mani', turnPoints: 1.0, price: 15.0, category: 'Manicure' }
      ], currentJob: { serviceName: 'Dip Powder', price: 45, duration: 35, turnPoints: 1.5 } },
      { id: '007', name: 'ADAM', order: '', action: 'Hoàn thành', supply: false, totalCustomers: 3, turns: 3, swaps: 0, lastTurn: 2.0, status: 'LÀM VIỆC', jobs: [
        { name: 'Cnd Gel Fset', turnPoints: 2.0, price: 65.0, category: 'Full set' },
        { name: 'Regular Mani', turnPoints: 1.0, price: 15.0, category: 'Manicure' }
      ], currentJob: { serviceName: 'Cnd Gel Fset', price: 65, duration: 55, turnPoints: 2.0 } },
      { id: '008', name: 'TRACY', order: 4, action: 'Lựa chọn', supply: false, totalCustomers: 4, turns: 4, swaps: 0, lastTurn: 0, status: 'CHỜ KHÁCH', jobs: [
        { name: 'Organic Spa Pedi', turnPoints: 1.0, price: 55.0, category: 'Pedicure' },
        { name: 'Gel Mani', turnPoints: 1.0, price: 30.0, category: 'Manicure' },
        { name: 'Combo Regular Mani & Pedi', turnPoints: 1.5, price: 45.0, category: 'Combo' },
        { name: 'Kid Pedi', turnPoints: 0.5, price: 15.0, category: 'Kid' }
      ] }
    ],
    'mani-pedi': [
      { id: '026', name: 'ALICE', order: 1, action: 'Lựa chọn', supply: false, totalCustomers: 5, turns: 4, swaps: 1, lastTurn: 0, status: 'CHỜ KHÁCH', jobs: [
        { name: 'Gel Mani', turnPoints: 1.0, price: 30.0, category: 'Manicure' },
        { name: 'Regular Mani', turnPoints: 1.0, price: 15.0, category: 'Manicure' },
        { name: 'Combo Regular Mani & Pedi', turnPoints: 1.5, price: 45.0, category: 'Combo' },
        { name: 'Kid Pedi', turnPoints: 0.5, price: 15.0, category: 'Kid' }
      ] },
      { id: '027', name: 'JOHN', order: 2, action: 'Lựa chọn', supply: false, totalCustomers: 4, turns: 4, swaps: 0, lastTurn: 0, status: 'CHỜ KHÁCH', jobs: [
        { name: 'Organic Spa Pedi', turnPoints: 1.0, price: 55.0, category: 'Pedicure' },
        { name: 'Regular Mani', turnPoints: 1.0, price: 15.0, category: 'Manicure' },
        { name: 'Gel Mani', turnPoints: 1.0, price: 30.0, category: 'Manicure' },
        { name: 'Regular Pedi', turnPoints: 1.0, price: 25.0, category: 'Pedicure' }
      ] },
      { id: '028', name: 'RYAN', order: 3, action: 'Lựa chọn', supply: false, totalCustomers: 3, turns: 3, swaps: 0, lastTurn: 0, status: 'CHỜ KHÁCH', jobs: [
        { name: 'Cnd Gel Fill', turnPoints: 1.5, price: 50.0, category: 'Fill' },
        { name: 'Dip Powder', turnPoints: 1.5, price: 45.0, category: 'Dipping' }
      ] },
      { id: '029', name: 'MARY', order: 4, action: 'Lựa chọn', supply: false, totalCustomers: 5, turns: 3, swaps: 3, lastTurn: 0, status: 'CHỜ KHÁCH', jobs: [
        { name: 'Gel Mani', turnPoints: 1.0, price: 30.0, category: 'Manicure' },
        { name: 'Combo Regular Mani & Pedi', turnPoints: 1.5, price: 45.0, category: 'Combo' },
        { name: 'Kid Mani', turnPoints: 0.5, price: 10.0, category: 'Kid' }
      ] },
      { id: '030', name: 'MIKE', order: '', action: 'Hoàn thành', supply: false, totalCustomers: 5, turns: 3, swaps: 3, lastTurn: 1.0, status: 'LÀM VIỆC', jobs: [
        { name: 'Gel Pedi', turnPoints: 1.0, price: 45.0, category: 'Pedicure' },
        { name: 'Regular Pedi', turnPoints: 1.0, price: 25.0, category: 'Pedicure' },
        { name: 'Gel Mani', turnPoints: 1.0, price: 30.0, category: 'Manicure' }
      ], currentJob: { serviceName: 'Gel Pedi', price: 45, duration: 40, turnPoints: 1.0 } },
      { id: '031', name: 'MYA', order: 5, action: 'Lựa chọn', supply: false, totalCustomers: 7, turns: 3, swaps: 7, lastTurn: 0, status: 'CHỜ KHÁCH', jobs: [
        { name: 'Combo Gel Mani & Pedi', turnPoints: 1.5, price: 70.0, category: 'Combo' },
        { name: 'Cnd Gel Fill', turnPoints: 1.5, price: 50.0, category: 'Fill' }
      ] },
      { id: '032', name: 'JUSTIN', order: 6, action: 'Lựa chọn', supply: false, totalCustomers: 4, turns: 4, swaps: 0, lastTurn: 0, status: 'CHỜ KHÁCH', jobs: [
        { name: 'Organic Spa Pedi', turnPoints: 1.0, price: 55.0, category: 'Pedicure' },
        { name: 'Regular Mani', turnPoints: 1.0, price: 15.0, category: 'Manicure' },
        { name: 'Gel Mani', turnPoints: 1.0, price: 30.0, category: 'Manicure' },
        { name: 'Regular Pedi', turnPoints: 1.0, price: 25.0, category: 'Pedicure' }
      ] }
    ]
  },

  services: [
    { name: 'Regular Mani', category: 'Manicure', duration: 20, price: 15.0, favorite: true },
    { name: 'Gel Mani', category: 'Manicure', duration: 25, price: 30.0, favorite: true },
    { name: 'Gel Pedi Man', category: 'Manicure', duration: 35, price: 40.0, favorite: false },
    { name: 'Regular Pedi', category: 'Pedicure', duration: 30, price: 25.0, favorite: false },
    { name: 'Gel Pedi', category: 'Pedicure', duration: 40, price: 45.0, favorite: false },
    { name: 'Organic Spa Pedi', category: 'Pedicure', duration: 45, price: 55.0, favorite: false },
    { name: 'Combo Regular Mani & Pedi', category: 'Combo', duration: 45, price: 45.0, favorite: true },
    { name: 'Combo Gel Mani & Pedi', category: 'Combo', duration: 60, price: 70.0, favorite: true },
    { name: 'Cnd Gel Fset', category: 'Full set', duration: 55, price: 65.0, favorite: false },
    { name: 'Cnd Gel Fill', category: 'Fill', duration: 40, price: 50.0, favorite: false },
    { name: 'Dip Powder', category: 'Dipping', duration: 35, price: 45.0, favorite: false },
    { name: 'Kid Mani', category: 'Kid', duration: 15, price: 10.0, favorite: false },
    { name: 'Kid Pedi', category: 'Kid', duration: 20, price: 15.0, favorite: false }
  ],

  managerLogs: [
    { stt: 1, date: '2026/06/19', checkin: 'Chưa checkin', checkout: 'Chưa checkout' },
    { stt: 2, date: '2026/06/18', checkin: 'Đã Checkin (09:00 SA)', checkout: 'Đã Checkout (07:00 CH)' }
  ],

  // Inventory / Products data
  warehouse: [
    { name: 'Nước rửa móng Acetone', unit: 'chai', qty: 2, threshold: 5 },
    { name: 'Sơn bóng Top Coat OPI', unit: 'lọ', qty: 12, threshold: 3 },
    { name: 'Dũa móng giấy nhám', unit: 'cái', qty: 45, threshold: 10 },
    { name: 'Kềm cắt da Nghĩa', unit: 'cái', qty: 4, threshold: 5 },
    { name: 'Gel đắp IBD Clear', unit: 'hũ', qty: 8, threshold: 2 },
    { name: 'Kem dưỡng tay Organic', unit: 'tuýp', qty: 1, threshold: 5 }
  ],

  // Notes data
  notes: [
    { date: '2026/06/19', author: 'Quản lý', text: 'Hôm nay tiệm đông khách vào khung giờ 14:00 - 17:00. Ưu tiên thợ nails.' }
  ],

  // History logs for jobs done today
  history: [
    { workerName: 'ZOEY', serviceName: 'Combo Regular Mani & Pedi', price: 45.0, turnPoints: 1.5, time: '10:30 SA' },
    { workerName: 'ALICE', serviceName: 'Gel Mani', price: 30.0, turnPoints: 1.0, time: '11:15 SA' }
  ]
};

// ================= DOM ELEMENTS =================
const elements = {
  // Navigation / Sidebar
  sidebar: document.getElementById('sidebar'),
  sidebarToggle: document.getElementById('sidebarToggle'),
  sidebarClose: document.getElementById('sidebarClose'),
  sidebarOverlay: document.getElementById('sidebarOverlay'),
  navLinks: document.querySelectorAll('.nav-link'),

  // Views
  views: document.querySelectorAll('.view'),

  // Toolbars
  currentDate: document.getElementById('currentDate'),
  themeToggle: document.getElementById('themeToggle'),
  fullscreenToggle: document.getElementById('fullscreenToggle'),

  // Home View
  filterTabs: document.querySelectorAll('.filter-tab'),
  employeeTableBody: document.getElementById('employeeTableBody'),
  btnNote: document.getElementById('btnNote'),
  btnHistory: document.getElementById('btnHistory'),
  btnAlertProducts: document.getElementById('btnAlertProducts'),
  alertBadgeCount: document.getElementById('alertBadgeCount'),

  // Manager View
  btnCheckin: document.getElementById('btnCheckin'),
  managerTableBody: document.getElementById('managerTableBody'),

  // Services View
  servicesCategoriesContainer: document.getElementById('servicesCategoriesContainer'),
  servicesTableBody: document.getElementById('servicesTableBody'),
  btnAddService: document.getElementById('btnAddService'),
  btnDeleteCategory: document.getElementById('btnDeleteCategory'),

  // Employees View (Management)
  employeesMgmtBody: document.getElementById('employeesMgmtBody'),
  btnAddEmployee: document.getElementById('btnAddEmployee'),
  modalEmployee: document.getElementById('modalEmployee'),
  modalEmployeeTitle: document.getElementById('modalEmployeeTitle'),
  empEditIndex: document.getElementById('empEditIndex'),
  empId: document.getElementById('empId'),
  empName: document.getElementById('empName'),
  empGroup: document.getElementById('empGroup'),
  empStatus: document.getElementById('empStatus'),
  btnSaveEmployee: document.getElementById('btnSaveEmployee'),

  // Warehouse View
  warehouseBody: document.getElementById('warehouseBody'),
  btnAddProduct: document.getElementById('btnAddProduct'),
  warehouseStatsRow: document.getElementById('warehouseStatsRow'),
  modalProduct: document.getElementById('modalProduct'),
  modalProductTitle: document.getElementById('modalProductTitle'),
  productEditIndex: document.getElementById('productEditIndex'),
  productName: document.getElementById('productName'),
  productUnit: document.getElementById('productUnit'),
  productQty: document.getElementById('productQty'),
  productThreshold: document.getElementById('productThreshold'),
  btnSaveProduct: document.getElementById('btnSaveProduct'),

  // Settings Modal
  modalSettings: document.getElementById('modalSettings'),
  btnSaveSettings: document.getElementById('btnSaveSettings'),
  settingMinAmount: document.getElementById('settingMinAmount'),
  settingSwapsCount: document.getElementById('settingSwapsCount'),
  settingApplyStart: document.getElementById('settingApplyStart'),
  settingApplyEnd: document.getElementById('settingApplyEnd'),
  settingCategoriesTags: document.getElementById('settingCategoriesTags'),
  turnPointsBody: document.getElementById('turnPointsBody'),

  // Start Work Modal
  modalStartWork: document.getElementById('modalStartWork'),
  swEmployeeId: document.getElementById('swEmployeeId'),
  swEmployeeName: document.getElementById('swEmployeeName'),
  swDelayMinutes: document.getElementById('swDelayMinutes'),
  swClientRequired: document.getElementById('swClientRequired'),
  swServicesCount: document.getElementById('swServicesCount'),
  swTotalPrice: document.getElementById('swTotalPrice'),
  swTotalDuration: document.getElementById('swTotalDuration'),
  swTurnPoints: document.getElementById('swTurnPoints'),
  swCategoriesContainer: document.getElementById('swCategoriesContainer'),
  swServicesGrid: document.getElementById('swServicesGrid'),
  btnConfirmStartWork: document.getElementById('btnConfirmStartWork'),

  // Complete Work Modal
  modalCompleteWork: document.getElementById('modalCompleteWork'),
  cwNameBadge: document.getElementById('cwNameBadge'),
  cwServiceName: document.getElementById('cwServiceName'),
  cwTurnPoints: document.getElementById('cwTurnPoints'),
  btnConfirmComplete: document.getElementById('btnConfirmComplete'),
  btnAddMoreService: document.getElementById('btnAddMoreService'),

  // Note Modal
  modalNote: document.getElementById('modalNote'),
  noteContent: document.getElementById('noteContent'),
  notesList: document.getElementById('notesList'),
  btnSaveNote: document.getElementById('btnSaveNote'),

  // History Modal
  modalHistory: document.getElementById('modalHistory'),
  historyTableBody: document.getElementById('historyTableBody'),

  // Dropdown Menu
  actionDropdownMenu: document.getElementById('actionDropdownMenu'),
  dropdownBackdrop: document.getElementById('dropdownBackdrop'),
  dropdownQuickServices: document.getElementById('dropdownQuickServices'),

  // Edit Job Modal
  modalEditJob: document.getElementById('modalEditJob'),
  ejWorkerId: document.getElementById('ejWorkerId'),
  ejJobIndex: document.getElementById('ejJobIndex'),
  ejJobName: document.getElementById('ejJobName'),
  ejJobPrice: document.getElementById('ejJobPrice'),
  ejJobTurnPoints: document.getElementById('ejJobTurnPoints'),
  btnSaveJob: document.getElementById('btnSaveJob'),
  btnDeleteJob: document.getElementById('btnDeleteJob'),
  modalSelectSubService: document.getElementById('modalSelectSubService'),
  subServicesGrid: document.getElementById('subServicesGrid')
};

// ================= STORAGE & LOAD HELPER =================
function saveData() {
  localStorage.setItem('nails_bar_state', JSON.stringify(state));
  updateAlertBadge();
}

function loadData() {
  const local = localStorage.getItem('nails_bar_state');
  if (local) {
    try {
      const parsed = JSON.parse(local);
      if (parsed.settings) state.settings = { ...state.settings, ...parsed.settings };
      if (parsed.workers) state.workers = parsed.workers;
      if (parsed.services) state.services = parsed.services;
      if (parsed.managerLogs) state.managerLogs = parsed.managerLogs;
      if (parsed.warehouse) state.warehouse = parsed.warehouse;
      if (parsed.notes) state.notes = parsed.notes;
      if (parsed.history) state.history = parsed.history;

      // Migration check for worker.jobs to auto-mock legacy records
      ['nails', 'mani-pedi'].forEach(cat => {
        if (state.workers[cat]) {
          state.workers[cat].forEach(w => {
            if (!w.jobs || w.jobs.length === 0) {
              w.jobs = [];
              
              // Generate realistic mock jobs matching the current turns value
              let remainingTurns = parseFloat(w.turns) || 0;
              
              while (remainingTurns > 0) {
                if (remainingTurns >= 2.0) {
                  w.jobs.push({ name: 'Cnd Gel Fset', turnPoints: 2.0, price: 65.0, category: 'Full set' });
                  remainingTurns -= 2.0;
                } else if (remainingTurns >= 1.5) {
                  w.jobs.push({ name: 'Combo Regular Mani & Pedi', turnPoints: 1.5, price: 45.0, category: 'Combo' });
                  remainingTurns -= 1.5;
                } else if (remainingTurns >= 1.0) {
                  w.jobs.push({ name: 'Gel Mani', turnPoints: 1.0, price: 30.0, category: 'Manicure' });
                  remainingTurns -= 1.0;
                } else if (remainingTurns >= 0.5) {
                  w.jobs.push({ name: 'Kid Mani', turnPoints: 0.5, price: 10.0, category: 'Kid' });
                  remainingTurns -= 0.5;
                } else {
                  w.jobs.push({ name: 'Dịch vụ phụ', turnPoints: parseFloat(remainingTurns.toFixed(2)), price: 15.0, category: 'Manicure' });
                  remainingTurns = 0;
                }
              }
            }
          });
        }
      });
    } catch (e) {
      console.error('Error parsing localStorage data:', e);
    }
  }
}

// ================= DATE & TIME HELPER =================
function initDateTime() {
  const updateTime = () => {
    const now = new Date();
    const hrs = now.getHours();
    const mins = String(now.getMinutes()).padStart(2, '0');
    const ampm = hrs >= 12 ? 'CH' : 'SA';
    const dispHrs = hrs % 12 || 12;

    const date = now.getDate();
    const month = now.getMonth() + 1;
    const year = now.getFullYear();

    elements.currentDate.textContent = `${year}/${String(month).padStart(2, '0')}/${String(date).padStart(2, '0')}`;
  };

  updateTime();
  setInterval(updateTime, 60000);
}

// ================= THEME & FULLSCREEN =================
function initTheme() {
  if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
    state.theme = 'dark';
    document.body.classList.add('dark-mode');
    elements.themeToggle.textContent = '🌙';
  }

  elements.themeToggle.addEventListener('click', () => {
    if (state.theme === 'light') {
      state.theme = 'dark';
      document.body.classList.add('dark-mode');
      elements.themeToggle.textContent = '🌙';
    } else {
      state.theme = 'light';
      document.body.classList.remove('dark-mode');
      elements.themeToggle.textContent = '☼';
    }
    saveData();
  });
}

function initFullscreen() {
  elements.fullscreenToggle.addEventListener('click', () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(err => {
        console.error(`Error attempting to enable full-screen: ${err.message}`);
      });
    } else {
      document.exitFullscreen();
    }
  });
}

// ================= SIDEBAR NAVIGATION (SPA ROUTING) =================
function initNavigation() {
  const openSidebar = () => {
    elements.sidebar.classList.add('active');
    elements.sidebarOverlay.classList.add('active');
  };

  const closeSidebar = () => {
    elements.sidebar.classList.remove('active');
    elements.sidebarOverlay.classList.remove('active');
  };

  elements.sidebarToggle.addEventListener('click', openSidebar);
  elements.sidebarClose.addEventListener('click', closeSidebar);
  elements.sidebarOverlay.addEventListener('click', closeSidebar);

  elements.navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();

      const modalId = link.getAttribute('data-modal');
      const viewId = link.getAttribute('data-view');

      if (modalId === 'settings') {
        openSettingsModal();
        closeSidebar();
        return;
      }

      if (viewId) {
        elements.navLinks.forEach(l => l.classList.remove('active'));
        link.classList.add('active');

        elements.views.forEach(view => {
          view.classList.remove('active-view');
        });

        const targetView = document.getElementById(`view-${viewId}`);
        if (targetView) {
          targetView.classList.add('active-view');
          state.currentView = viewId;

          if (viewId === 'home') renderEmployeeTable();
          if (viewId === 'manager') renderManagerLogs();
          if (viewId === 'services') renderServicesView();
          if (viewId === 'employees') renderEmployeesMgmtView();
          if (viewId === 'warehouse') renderWarehouseView();
        }

        closeSidebar();
      }
    });
  });
}

// ================= FAIR QUEUE TURN ALGORITHM =================
/**
 * Thuật toán sắp xếp thứ tự hàng chờ công bằng (Fair Queue):
 * 1. Chỉ thợ có status = "CHỜ KHÁCH" mới tham gia xếp hàng chờ và có số thứ tự (order).
 * 2. Điểm ưu tiên được tính: Turn Score = turns + lastTurn.
 * 3. Điểm càng thấp càng đứng đầu hàng (ưu tiên nhận khách trước).
 * 4. Nếu bằng điểm nhau, ai có thứ tự ban đầu tốt hơn sẽ đứng trước (ổn định queue).
 * 5. Thợ đứng đầu tiên trong danh sách chờ khách sẽ có badge "NEXT" nổi bật.
 */
function reorderQueue() {
  const activeWorkers = state.workers[state.activeCategory];

  // Lọc ra các thợ đang chờ khách
  const waitingWorkers = activeWorkers.filter(w => w.status === 'CHỜ KHÁCH');

  // Sắp xếp theo Turn Score = turns + lastTurn
  waitingWorkers.sort((a, b) => {
    const scoreA = (parseFloat(a.turns) || 0) + (parseFloat(a.lastTurn) || 0);
    const scoreB = (parseFloat(b.turns) || 0) + (parseFloat(b.lastTurn) || 0);

    if (scoreA !== scoreB) {
      return scoreA - scoreB;
    }
    // Nếu điểm bằng nhau, giữ nguyên thứ tự tương đối trước đó
    return (a.order || 99) - (b.order || 99);
  });

  // Đánh lại số thứ tự (order) cho thợ đang chờ, thợ đang làm việc thì để trống
  activeWorkers.forEach(w => {
    if (w.status === 'CHỜ KHÁCH') {
      const idx = waitingWorkers.findIndex(ww => ww.id === w.id);
      w.order = idx !== -1 ? idx + 1 : '';
    } else {
      w.order = '';
    }
  });

  saveData();
}

// Get the turn point value based on service category
function getTurnPointsForService(serviceName) {
  const service = state.services.find(s => s.name === serviceName);
  if (!service) return 1.0;

  // Check settings turnPoints config
  const pts = state.settings.turnPoints[service.category];
  return pts !== undefined ? parseFloat(pts) : 1.0;
}

// ================= HOME VIEW LOGIC (EMPLOYEE GRID) =================
function initHomeView() {
  elements.filterTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      elements.filterTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      state.activeCategory = tab.getAttribute('data-category');
      reorderQueue();
      renderEmployeeTable();
    });
  });

  // Badges Actions Bindings
  elements.btnNote.addEventListener('click', openNoteModal);
  elements.btnHistory.addEventListener('click', openHistoryModal);
  elements.btnAlertProducts.addEventListener('click', () => {
    // Switch to warehouse view and filter or show alert products
    const warehouseLink = document.querySelector('[data-view="warehouse"]');
    if (warehouseLink) warehouseLink.click();
  });

  reorderQueue();
  renderEmployeeTable();
  updateAlertBadge();
}

function renderEmployeeTable() {
  const activeWorkers = state.workers[state.activeCategory];
  elements.employeeTableBody.innerHTML = '';

  activeWorkers.forEach((worker, idx) => {
    const tr = document.createElement('tr');
    tr.setAttribute('draggable', 'true');
    tr.setAttribute('data-index', idx);

    setupRowDragAndDrop(tr);

    // Drag handle
    const tdDrag = document.createElement('td');
    tdDrag.className = 'text-center';
    tdDrag.innerHTML = `<span class="drag-handle">⠿</span>`;
    tr.appendChild(tdDrag);

    // Name (Highlight if next in queue)
    const tdName = document.createElement('td');
    const isNext = worker.status === 'CHỜ KHÁCH' && worker.order === 1;
    if (isNext) {
      tdName.innerHTML = `<strong>${worker.name}</strong> <span class="badge-next">NEXT</span>`;
    } else {
      tdName.innerHTML = `<strong>${worker.name}</strong>`;
    }
    tr.appendChild(tdName);

    // Order / Thứ tự
    const tdOrder = document.createElement('td');
    tdOrder.className = 'text-center font-bold';
    tdOrder.textContent = worker.order;
    tr.appendChild(tdOrder);

    // Actions button
    const tdAction = document.createElement('td');
    const isWorking = worker.status === 'LÀM VIỆC';
    const actionBtnClass = isWorking ? 'btn-complete' : 'btn-select';
    tdAction.innerHTML = `<button class="btn-action-outline ${actionBtnClass}">${worker.action}</button>`;

    tdAction.querySelector('button').addEventListener('click', (e) => {
      e.stopPropagation();
      if (worker.status === 'LÀM VIỆC') {
        openCompleteWorkModal(worker);
      } else {
        openActionDropdown(e.currentTarget, idx);
      }
    });
    tr.appendChild(tdAction);

    // Supply
    const tdSupply = document.createElement('td');
    tdSupply.className = 'text-center';
    const supplyChecked = worker.supply ? 'checked-supply' : '';
    tdSupply.innerHTML = `
      <div class="box-checkout-icon ${supplyChecked}">
        <svg viewBox="0 0 24 24"><path d="M19.35 10.04C18.67 6.59 15.64 4 12 4 9.11 4 6.6 5.64 5.35 8.04 2.34 8.36 0 10.91 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96zM17 13l-5 5-5-5h3V9h4v4h3z"/></svg>
      </div>
    `;
    tdSupply.querySelector('.box-checkout-icon').addEventListener('click', () => {
      worker.supply = !worker.supply;
      saveData();
      renderEmployeeTable();
      alert(`Đã ${worker.supply ? 'xuất' : 'hủy'} phiếu Supply cho thợ ${worker.name}`);
    });
    tr.appendChild(tdSupply);

    // Customers count
    const tdCustomers = document.createElement('td');
    tdCustomers.className = 'text-center';
    tdCustomers.textContent = worker.totalCustomers;
    tr.appendChild(tdCustomers);

    // Turns count
    const tdTurns = document.createElement('td');
    tdTurns.className = 'text-center font-bold';
    tdTurns.textContent = worker.turns;
    tr.appendChild(tdTurns);

    // Swaps count
    const tdSwaps = document.createElement('td');
    tdSwaps.className = 'text-center';
    tdSwaps.textContent = worker.swaps;
    tr.appendChild(tdSwaps);

    // Last Turn
    const tdLast = document.createElement('td');
    tdLast.className = 'text-center';
    tdLast.textContent = worker.lastTurn;
    tr.appendChild(tdLast);

    // Status
    const tdStatus = document.createElement('td');
    let statusClass = 'status-waiting';
    if (worker.status === 'LÀM VIỆC') statusClass = 'status-working';
    else if (worker.status === 'BẬN RỘN') statusClass = 'status-busy';
    else if (worker.status === 'OFF') statusClass = 'status-off';

    tdStatus.innerHTML = `<span class="status-cell-badge ${statusClass}">${worker.status}</span>`;
    tr.appendChild(tdStatus);

    // Job tools timeline (Công việc)
    const tdJob = document.createElement('td');
    const timelineContainer = document.createElement('div');
    timelineContainer.className = 'worker-timeline';

    const jobsList = worker.jobs || [];
    if (jobsList.length === 0) {
      const emptyText = document.createElement('span');
      emptyText.className = 'no-jobs-text';
      emptyText.textContent = 'Chưa có turn';
      timelineContainer.appendChild(emptyText);
    } else {
      jobsList.forEach((job, jobIdx) => {
        const card = document.createElement('div');
        const cat = job.category || determineCategoryByName(job.name);
        const cardClass = getCategoryClass(cat, job);
        card.className = `timeline-job-card ${cardClass}`;

        const cardTop = document.createElement('div');
        cardTop.className = 'card-top';
        cardTop.textContent = '✕';
        cardTop.title = 'Xóa ca nhanh';
        cardTop.addEventListener('click', (e) => {
          e.stopPropagation();
          if (confirm(`Bạn có chắc chắn muốn xóa ca làm việc "${job.name}" của thợ ${worker.name}?`)) {
            worker.jobs.splice(jobIdx, 1);
            
            // Recalculate total turns
            const totalTurns = worker.jobs.reduce((sum, j) => sum + j.turnPoints, 0);
            worker.turns = parseFloat(totalTurns.toFixed(2));
            
            // Decrement total customer count if it was a real turn
            if (job.price > 0 || job.turnPoints > 0) {
              worker.totalCustomers = Math.max(0, worker.totalCustomers - 1);
            }
            
            saveData();
            reorderQueue();
            renderEmployeeTable();
            alert(`Đã xóa ca làm việc. Tổng Turn hiện tại của thợ ${worker.name}: ${worker.turns}`);
          }
        });

        const cardBottom = document.createElement('div');
        cardBottom.className = 'card-bottom';
        if (cardClass === 'badge-purple') {
          cardBottom.textContent = '2 KD';
        } else {
          cardBottom.textContent = '✎';
        }
        cardBottom.title = 'Chỉnh sửa nhanh';
        cardBottom.addEventListener('click', (e) => {
          e.stopPropagation();
          openEditJobModal(worker.id, jobIdx);
        });

        card.appendChild(cardTop);
        card.appendChild(cardBottom);
        timelineContainer.appendChild(card);
      });
    }

    tdJob.appendChild(timelineContainer);
    tr.appendChild(tdJob);

    elements.employeeTableBody.appendChild(tr);

  });
}


// Drag and drop logic for table rows
let dragSrcEl = null;
function setupRowDragAndDrop(row) {
  row.addEventListener('dragstart', function (e) {
    dragSrcEl = this;
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/html', this.innerHTML);
    this.style.opacity = '0.4';
  });

  row.addEventListener('dragover', function (e) {
    if (e.preventDefault) e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    return false;
  });

  row.addEventListener('dragenter', function () {
    this.classList.add('over');
  });

  row.addEventListener('dragleave', function () {
    this.classList.remove('over');
  });

  row.addEventListener('drop', function (e) {
    if (e.stopPropagation) e.stopPropagation();

    if (dragSrcEl !== this) {
      const srcIdx = parseInt(dragSrcEl.getAttribute('data-index'));
      const targetIdx = parseInt(this.getAttribute('data-index'));

      const activeWorkers = state.workers[state.activeCategory];
      const temp = activeWorkers[srcIdx];
      activeWorkers.splice(srcIdx, 1);
      activeWorkers.splice(targetIdx, 0, temp);

      reorderQueue();
      renderEmployeeTable();
    }
    return false;
  });

  row.addEventListener('dragend', function () {
    this.style.opacity = '1';
    const rows = elements.employeeTableBody.querySelectorAll('tr');
    rows.forEach(r => r.classList.remove('over'));
  });
}

// ================= FLOATING DROPDOWN MENU LOGIC =================
function openActionDropdown(triggerElement, index) {
  state.activeEmployeeIndex = index;
  const worker = state.workers[state.activeCategory][index];
  state.activeEmployeeId = worker.id;

  const rect = triggerElement.getBoundingClientRect();
  elements.actionDropdownMenu.style.top = `${rect.bottom + window.scrollY + 6}px`;

  // Hiển thị dropdown trước để có kích thước thật của nó
  elements.actionDropdownMenu.style.display = 'flex';
  elements.dropdownBackdrop.style.display = 'block';

  // Điều chỉnh vị trí left của menu nằm trọn trong màn hình (responsive tablet/mobile)
  const dropdownRect = elements.actionDropdownMenu.getBoundingClientRect();
  const viewportWidth = window.innerWidth;
  let leftPos = rect.left + window.scrollX;

  if (rect.left + dropdownRect.width > viewportWidth) {
    leftPos = viewportWidth - dropdownRect.width - 15;
    if (leftPos < 10) leftPos = 10;
  }
  elements.actionDropdownMenu.style.left = `${leftPos}px`;
}

function closeActionDropdown() {
  elements.actionDropdownMenu.style.display = 'none';
  elements.dropdownBackdrop.style.display = 'none';
}

function assignQuickService(worker, service) {
  const pts = getTurnPointsForService(service.name);

  // Lưu job hiện tại vào thợ
  worker.currentJob = {
    serviceName: service.name,
    price: service.price,
    duration: service.duration,
    turnPoints: pts
  };

  worker.status = 'LÀM VIỆC';
  worker.action = 'Hoàn thành';

  closeActionDropdown();
  reorderQueue();
  renderEmployeeTable();

  alert(`Đã nhận dịch vụ nhanh "${service.name}" cho thợ ${worker.name}. Trạng thái thợ chuyển sang LÀM VIỆC.`);
}

// Bind dropdown options
document.querySelectorAll('[data-action]').forEach(btn => {
  btn.addEventListener('click', () => {
    const action = btn.getAttribute('data-action');
    const worker = state.workers[state.activeCategory][state.activeEmployeeIndex];
    if (!worker) return;

    if (action === 'start') {
      closeActionDropdown();
      openStartWorkModal(worker);
    } else if (action === 'skip') {
      worker.status = 'CHỜ KHÁCH';
      worker.action = 'Lựa chọn';
      if (!worker.jobs) worker.jobs = [];
      worker.jobs.push({ name: 'Bỏ qua', turnPoints: 0, price: 0, category: 'Skip' });
      closeActionDropdown();
      reorderQueue();
      renderEmployeeTable();
      alert(`Đã bỏ qua lượt cho thợ ${worker.name}.`);
    } else if (action === 'busy') {
      worker.status = 'BẬN RỘN';
      worker.action = 'Lựa chọn';
      if (!worker.jobs) worker.jobs = [];
      worker.jobs.push({ name: 'Bận rộn', turnPoints: 0, price: 0, category: 'Skip' });
      closeActionDropdown();
      reorderQueue();
      renderEmployeeTable();
      alert(`Thợ ${worker.name} tạm chuyển trạng thái BẬN RỘN.`);
    } else if (action === 'swap') {
      // Cộng khách đổi (swaps) cho thợ
      worker.swaps += 1;
      closeActionDropdown();

      const swapsRule = state.settings.swapsCount;
      if (swapsRule > 0 && worker.swaps >= swapsRule) {
        const extraTurns = Math.floor(worker.swaps / swapsRule);
        worker.turns = parseFloat((worker.turns + extraTurns).toFixed(2));
        worker.swaps = worker.swaps % swapsRule;
        alert(`Đã cộng thêm 1 khách đổi cho thợ ${worker.name}. Đủ ${swapsRule} khách đổi → tự động quy đổi cộng thêm ${extraTurns} Turn.`);
      } else {
        alert(`Đã cộng thêm 1 khách đổi cho thợ ${worker.name}. Hiện tại có ${worker.swaps} khách đổi.`);
      }

      reorderQueue();
      renderEmployeeTable();
    }
  });
});

// Bind dropdown service buttons
document.querySelectorAll('[data-service]').forEach(btn => {
  btn.addEventListener('click', () => {
    let serviceName = btn.getAttribute('data-service');
    const worker = state.workers[state.activeCategory][state.activeEmployeeIndex];
    if (!worker) return;

    // Map alias shortcut label to standard state services name if needed
    let lookupName = serviceName;
    if (serviceName === 'Gel Pedi Man' || serviceName === 'Gel Pedi Mani') lookupName = 'Gel Pedi Man';
    if (serviceName === 'Cnd Gel Fill') lookupName = 'Cnd Gel Fill';

    const service = state.services.find(s => s.name === lookupName);
    if (service) {
      assignQuickService(worker, service);
    } else {
      alert(`Không tìm thấy dịch vụ: ${serviceName}`);
    }
  });
});

elements.dropdownBackdrop.addEventListener('click', closeActionDropdown);

// Trigger check of 'Lựa chọn' / 'Hoàn thành' action button click
document.addEventListener('click', (e) => {
  if (e.target.classList.contains('btn-action-outline')) {
    const row = e.target.closest('tr');
    if (!row) return;
    const idx = parseInt(row.getAttribute('data-index'));
    const worker = state.workers[state.activeCategory][idx];

    if (worker.status === 'LÀM VIỆC') {
      // Mở modal hoàn thành công việc
      openCompleteWorkModal(worker);
    }
  }
});

// ================= BẮT ĐẦU CÔNG VIỆC MODAL LOGIC =================
function openStartWorkModal(worker) {
  elements.swEmployeeId.textContent = worker.id;
  elements.swEmployeeName.textContent = worker.name;
  elements.swDelayMinutes.value = 0;
  elements.swClientRequired.checked = false;

  state.selectedServices = [];
  updateStartWorkStats();

  renderStartWorkCategories();
  renderStartWorkCards();

  elements.modalStartWork.classList.add('active');
}

function closeStartWorkModal() {
  elements.modalStartWork.classList.remove('active');
}

function renderStartWorkCategories() {
  elements.swCategoriesContainer.innerHTML = '';
  const categories = [...new Set(state.services.map(s => s.category))];

  categories.forEach(cat => {
    const btn = document.createElement('button');
    btn.className = `sw-tab ${state.activeServiceCategory === cat ? 'active' : ''}`;
    btn.textContent = cat;
    btn.addEventListener('click', () => {
      state.activeServiceCategory = cat;
      renderStartWorkCategories();
      renderStartWorkCards();
    });
    elements.swCategoriesContainer.appendChild(btn);
  });
}

function renderStartWorkCards() {
  elements.swServicesGrid.innerHTML = '';
  const filtered = state.services.filter(s => s.category === state.activeServiceCategory);

  filtered.forEach(service => {
    const card = document.createElement('div');
    const isSelected = state.selectedServices.some(s => s.name === service.name);

    card.className = `service-card ${isSelected ? 'selected' : ''}`;
    card.innerHTML = `
      <h4>${service.name}</h4>
      <span>${service.duration} phút</span>
      <div class="price-tag">$${service.price.toFixed(1)}</div>
    `;

    card.addEventListener('click', () => {
      toggleServiceSelection(service);
      renderStartWorkCards();
    });

    elements.swServicesGrid.appendChild(card);
  });
}

function toggleServiceSelection(service) {
  const index = state.selectedServices.findIndex(s => s.name === service.name);
  if (index !== -1) {
    state.selectedServices.splice(index, 1);
  } else {
    state.selectedServices.push(service);
  }
  updateStartWorkStats();
}

function updateStartWorkStats() {
  const count = state.selectedServices.length;
  const totalPrice = state.selectedServices.reduce((sum, s) => sum + s.price, 0);
  const totalDuration = state.selectedServices.reduce((sum, s) => sum + s.duration, 0);

  // Tính tổng điểm turn dự kiến từ các dịch vụ đã chọn
  let totalTurnPoints = 0;
  state.selectedServices.forEach(s => {
    totalTurnPoints += getTurnPointsForService(s.name);
  });

  elements.swServicesCount.textContent = count;
  elements.swTotalPrice.textContent = `$${totalPrice.toFixed(1)}`;
  elements.swTotalDuration.textContent = `${totalDuration} Phút`;
  elements.swTurnPoints.textContent = totalTurnPoints.toFixed(1);
}

elements.btnConfirmStartWork.addEventListener('click', () => {
  if (state.selectedServices.length === 0) {
    alert('Vui lòng chọn ít nhất 1 dịch vụ để bắt đầu công việc!');
    return;
  }

  const worker = state.workers[state.activeCategory].find(w => w.id === elements.swEmployeeId.textContent);
  if (worker) {
    const serviceNames = state.selectedServices.map(s => s.name).join(' & ');
    const totalPrice = state.selectedServices.reduce((sum, s) => sum + s.price, 0);
    const totalDuration = state.selectedServices.reduce((sum, s) => sum + s.duration, 0);

    let totalTurnPoints = 0;
    state.selectedServices.forEach(s => {
      totalTurnPoints += getTurnPointsForService(s.name);
    });

    // Lưu công việc hiện tại vào trạng thái hoạt động của thợ
    worker.currentJob = {
      serviceName: serviceNames,
      price: totalPrice,
      duration: totalDuration,
      turnPoints: totalTurnPoints,
      clientRequired: elements.swClientRequired.checked
    };

    worker.status = 'LÀM VIỆC';
    worker.action = 'Hoàn thành';

    // Nếu khách đòi thì cộng điểm khách đổi (swaps)
    if (elements.swClientRequired.checked) {
      worker.swaps += 1;
    }
  }

  closeStartWorkModal();
  reorderQueue();
  renderEmployeeTable();
  alert(`Đã điều phối công việc cho thợ ${worker.name}. Trạng thái chuyển sang LÀM VIỆC.`);
});

// ================= HOÀN THÀNH CÔNG VIỆC MODAL LOGIC =================
let workerToComplete = null;

function openCompleteWorkModal(worker) {
  workerToComplete = worker;
  elements.cwNameBadge.textContent = worker.name;

  if (worker.currentJob) {
    elements.cwServiceName.textContent = worker.currentJob.serviceName;
    elements.cwTurnPoints.textContent = `+${worker.currentJob.turnPoints.toFixed(1)}`;
  } else {
    elements.cwServiceName.textContent = 'Dịch vụ nhanh';
    elements.cwTurnPoints.textContent = '+1.0';
  }

  elements.modalCompleteWork.classList.add('active');
}

function closeCompleteWorkModal() {
  elements.modalCompleteWork.classList.remove('active');
  workerToComplete = null;
}

elements.btnConfirmComplete.addEventListener('click', () => {
  if (!workerToComplete) return;

  const worker = workerToComplete;
  const job = worker.currentJob || { serviceName: 'Dịch vụ nhanh', price: 30, duration: 30, turnPoints: 1.0 };

  // Cộng dồn điểm turn thực tế và đẩy vào timeline
  if (!worker.jobs) worker.jobs = [];
  const jobCategory = determineCategoryByName(job.serviceName);
  worker.jobs.push({
    name: job.serviceName,
    price: job.price,
    turnPoints: job.turnPoints,
    category: jobCategory,
    clientRequired: job.clientRequired || false
  });

  worker.turns = parseFloat((worker.turns + job.turnPoints).toFixed(2));
  worker.lastTurn = job.turnPoints;
  worker.totalCustomers += 1;

  // Ghi nhận vào lịch sử ngày hôm nay
  const now = new Date();
  const timeStr = now.toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' });
  state.history.unshift({
    workerName: worker.name,
    serviceName: job.serviceName,
    price: job.price,
    turnPoints: job.turnPoints,
    time: timeStr
  });

  // Đặt lại trạng thái thợ về Chờ khách
  worker.status = 'CHỜ KHÁCH';
  worker.action = 'Lựa chọn';
  delete worker.currentJob;

  // Áp dụng quy tắc đổi khách đổi (swaps) sang turn nếu đủ điều kiện
  const swapsRule = state.settings.swapsCount;
  if (swapsRule > 0 && worker.swaps >= swapsRule) {
    const extraTurns = Math.floor(worker.swaps / swapsRule);
    worker.turns = parseFloat((worker.turns + extraTurns).toFixed(2));
    worker.swaps = worker.swaps % swapsRule;
    alert(`Thợ ${worker.name} đã đủ ${swapsRule} khách đòi → quy đổi cộng thêm ${extraTurns} Turn.`);
  }

  closeCompleteWorkModal();
  reorderQueue();
  renderEmployeeTable();
  alert(`Đã hoàn thành công việc cho thợ ${worker.name}. Đã cộng +${job.turnPoints} Turn.`);
});

elements.btnAddMoreService.addEventListener('click', () => {
  if (!workerToComplete) return;
  openSelectSubServiceModal();
});

function openSelectSubServiceModal() {
  renderSubServicesGrid();
  elements.modalSelectSubService.classList.add('active');
}

function closeSelectSubServiceModal() {
  elements.modalSelectSubService.classList.remove('active');
}

function renderSubServicesGrid() {
  elements.subServicesGrid.innerHTML = '';
  
  state.services.forEach(service => {
    const card = document.createElement('div');
    card.className = 'service-card';
    card.innerHTML = `
      <h4>${service.name}</h4>
      <span>${service.duration} phút</span>
      <div class="price-tag">$${service.price.toFixed(1)}</div>
    `;

    card.addEventListener('click', () => {
      if (workerToComplete) {
        if (!workerToComplete.currentJob) {
          workerToComplete.currentJob = {
            serviceName: service.name,
            price: service.price,
            duration: service.duration,
            turnPoints: getTurnPointsForService(service.name),
            clientRequired: false
          };
        } else {
          workerToComplete.currentJob.serviceName += ' & ' + service.name;
          workerToComplete.currentJob.price += service.price;
          workerToComplete.currentJob.duration += service.duration;
          workerToComplete.currentJob.turnPoints += getTurnPointsForService(service.name);
        }

        // Cập nhật lại nhãn hiển thị trong modal hoàn thành chính
        elements.cwServiceName.textContent = workerToComplete.currentJob.serviceName;
        elements.cwTurnPoints.textContent = `+${workerToComplete.currentJob.turnPoints.toFixed(1)}`;
      }

      closeSelectSubServiceModal();
      alert(`Đã thêm dịch vụ phụ "${service.name}" cho thợ ${workerToComplete.name}`);
    });

    elements.subServicesGrid.appendChild(card);
  });
}

// ================= NOTE MODAL LOGIC =================
function openNoteModal() {
  renderNotesList();
  elements.modalNote.classList.add('active');
}

function closeNoteModal() {
  elements.modalNote.classList.remove('active');
}

function renderNotesList() {
  elements.notesList.innerHTML = '';
  state.notes.forEach((n, idx) => {
    const div = document.createElement('div');
    div.className = 'note-item';
    div.innerHTML = `
      <div class="note-meta">
        <strong>${n.author}</strong> - <span>${n.date}</span>
        <button class="delete-note-btn" onclick="deleteNote(${idx})">✕</button>
      </div>
      <p class="note-text">${n.text}</p>
    `;
    elements.notesList.appendChild(div);
  });
}

elements.btnSaveNote.addEventListener('click', () => {
  const txt = elements.noteContent.value.trim();
  if (!txt) {
    alert('Vui lòng nhập nội dung ghi chú!');
    return;
  }
  const dateStr = elements.currentDate.textContent;
  state.notes.unshift({
    date: dateStr,
    author: 'Quản lý',
    text: txt
  });
  elements.noteContent.value = '';
  saveData();
  renderNotesList();
});

window.deleteNote = function (idx) {
  if (confirm('Bạn có muốn xóa ghi chú này không?')) {
    state.notes.splice(idx, 1);
    saveData();
    renderNotesList();
  }
};

// ================= HISTORY MODAL LOGIC =================
function openHistoryModal() {
  renderHistoryTable();
  elements.modalHistory.classList.add('active');
}

function closeHistoryModal() {
  elements.modalHistory.classList.remove('active');
}

function renderHistoryTable() {
  elements.historyTableBody.innerHTML = '';
  if (state.history.length === 0) {
    elements.historyTableBody.innerHTML = `<tr><td colspan="5" class="text-center">Chưa có công việc nào hoàn thành hôm nay.</td></tr>`;
    return;
  }
  state.history.forEach(h => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td><strong>${h.workerName}</strong></td>
      <td>${h.serviceName}</td>
      <td class="text-center font-bold">$${h.price.toFixed(1)}</td>
      <td class="text-center font-bold" style="color:var(--primary-accent)">+${h.turnPoints}</td>
      <td class="text-center">${h.time}</td>
    `;
    elements.historyTableBody.appendChild(tr);
  });
}

// ================= CÀI ĐẶT MODAL LOGIC =================
function openSettingsModal() {
  elements.settingMinAmount.value = state.settings.minAmount;
  elements.settingSwapsCount.value = state.settings.swapsCount;
  elements.settingApplyStart.value = state.settings.applyStart;
  elements.settingApplyEnd.value = state.settings.applyEnd;

  renderSettingsCategoriesTags();
  renderTurnPointsConfigTable();

  // Reset active tab in settings modal
  document.querySelectorAll('.settings-tab').forEach(t => t.classList.remove('active'));
  document.querySelector('[data-tab="general"]').classList.add('active');
  document.getElementById('settingsTabGeneral').classList.add('active');
  document.getElementById('settingsTabTurnpoints').classList.remove('active');

  elements.modalSettings.classList.add('active');
}

function closeSettingsModal() {
  elements.modalSettings.classList.remove('active');
}

// Settings Tab Navigation
document.querySelectorAll('.settings-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.settings-tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');

    const target = tab.getAttribute('data-tab');
    if (target === 'general') {
      document.getElementById('settingsTabGeneral').classList.add('active');
      document.getElementById('settingsTabTurnpoints').classList.remove('active');
    } else {
      document.getElementById('settingsTabGeneral').classList.remove('active');
      document.getElementById('settingsTabTurnpoints').classList.add('active');
    }
  });
});

function renderSettingsCategoriesTags() {
  elements.settingCategoriesTags.innerHTML = '';

  state.settings.categories.forEach((cat, idx) => {
    const tag = document.createElement('div');
    tag.className = 'pill-tag';
    tag.textContent = cat;
    tag.addEventListener('click', () => {
      state.settings.categories.splice(idx, 1);
      renderSettingsCategoriesTags();
    });
    elements.settingCategoriesTags.appendChild(tag);
  });

  const addBtn = document.createElement('button');
  addBtn.className = 'add-tag-btn';
  addBtn.textContent = '+';
  addBtn.addEventListener('click', () => {
    const name = prompt('Nhập tên danh mục muốn thêm:');
    if (name && name.trim()) {
      state.settings.categories.push(name.trim());
      renderSettingsCategoriesTags();
    }
  });
  elements.settingCategoriesTags.appendChild(addBtn);
}

function renderTurnPointsConfigTable() {
  elements.turnPointsBody.innerHTML = '';

  // Extract all categories
  const categories = ['Manicure', 'Pedicure', 'Combo', 'Full set', 'Fill', 'Dipping', 'Kid'];

  categories.forEach(cat => {
    const val = state.settings.turnPoints[cat] !== undefined ? state.settings.turnPoints[cat] : 1.0;
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td><strong>${cat}</strong></td>
      <td><input type="number" step="0.1" class="turn-pts-input" data-cat="${cat}" value="${val}"></td>
      <td class="text-center">Turn</td>
    `;
    elements.turnPointsBody.appendChild(tr);
  });
}

elements.btnSaveSettings.addEventListener('click', () => {
  state.settings.minAmount = parseInt(elements.settingMinAmount.value) || 0;
  state.settings.swapsCount = parseInt(elements.settingSwapsCount.value) || 0;
  state.settings.applyStart = elements.settingApplyStart.value;
  state.settings.applyEnd = elements.settingApplyEnd.value;

  // Save Turn Points values
  document.querySelectorAll('.turn-pts-input').forEach(input => {
    const cat = input.getAttribute('data-cat');
    const val = parseFloat(input.value) || 1.0;
    state.settings.turnPoints[cat] = val;
  });

  closeSettingsModal();
  reorderQueue();
  renderEmployeeTable();
  alert('Đã lưu cấu hình cài đặt thành công!');
});

// Modal close bindings
document.querySelectorAll('[data-close-modal]').forEach(btn => {
  btn.addEventListener('click', () => {
    const type = btn.getAttribute('data-close-modal');
    if (type === 'settings') closeSettingsModal();
    if (type === 'startwork') closeStartWorkModal();
    if (type === 'completework') closeCompleteWorkModal();
    if (type === 'note') closeNoteModal();
    if (type === 'history') closeHistoryModal();
    if (type === 'employee') elements.modalEmployee.classList.remove('active');
    if (type === 'product') elements.modalProduct.classList.remove('active');
    if (type === 'editjob') closeEditJobModal();
    if (type === 'selectsubservice') closeSelectSubServiceModal();
  });
});

// Close when clicking overlay
[elements.modalSettings, elements.modalStartWork, elements.modalCompleteWork, elements.modalNote, elements.modalHistory, elements.modalEmployee, elements.modalProduct, elements.modalEditJob, elements.modalSelectSubService].forEach(modal => {
  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      modal.classList.remove('active');
    }
  });
});

// ================= EDIT JOB TIMELINE LOGIC =================
function determineCategoryByName(name) {
  const n = name.toLowerCase();
  if (n.includes('combo')) return 'Combo';
  if (n.includes('fset') || n.includes('full set')) return 'Full set';
  if (n.includes('fill')) return 'Fill';
  if (n.includes('dip')) return 'Dipping';
  if (n.includes('kid')) return 'Kid';
  if (n.includes('mani') && n.includes('pedi')) return 'Combo';
  if (n.includes('mani')) return 'Manicure';
  if (n.includes('pedi')) return 'Pedicure';
  return 'Dịch vụ';
}

function getCategoryClass(category, job) {
  if (category === 'Skip' || category === 'Cancel') return 'badge-red';
  if (job && job.clientRequired) return 'badge-blue';
  if (category === 'Kid' || (job && job.name.toLowerCase().includes('kid'))) return 'badge-purple';
  
  const c = (category || '').toLowerCase();
  if (c.includes('manicure') || c.includes('pedicure') || c.includes('combo') || c.includes('full set') || c.includes('fill') || c.includes('dipping')) {
    return 'badge-green';
  }
  return 'badge-green'; // Default is Green
}

function openEditJobModal(workerId, jobIdx) {
  const worker = [...state.workers.nails, ...state.workers['mani-pedi']].find(w => w.id === workerId);
  if (!worker || !worker.jobs || !worker.jobs[jobIdx]) return;
  
  const job = worker.jobs[jobIdx];
  elements.ejWorkerId.value = workerId;
  elements.ejJobIndex.value = jobIdx;
  elements.ejJobName.value = job.name;
  elements.ejJobPrice.value = job.price;
  elements.ejJobTurnPoints.value = job.turnPoints;
  
  elements.modalEditJob.classList.add('active');
}

function closeEditJobModal() {
  elements.modalEditJob.classList.remove('active');
}

elements.btnSaveJob.addEventListener('click', () => {
  const workerId = elements.ejWorkerId.value;
  const jobIdx = parseInt(elements.ejJobIndex.value);
  const worker = [...state.workers.nails, ...state.workers['mani-pedi']].find(w => w.id === workerId);
  
  if (worker && worker.jobs && worker.jobs[jobIdx]) {
    const job = worker.jobs[jobIdx];
    const newPrice = parseFloat(elements.ejJobPrice.value) || 0;
    const newPoints = parseFloat(elements.ejJobTurnPoints.value) || 0;
    
    job.price = newPrice;
    job.turnPoints = newPoints;
    
    // Recalculate total turns
    const totalTurns = worker.jobs.reduce((sum, j) => sum + j.turnPoints, 0);
    worker.turns = parseFloat(totalTurns.toFixed(2));
    
    saveData();
    closeEditJobModal();
    reorderQueue();
    renderEmployeeTable();
    alert(`Đã cập nhật ca làm việc cho thợ ${worker.name}. Tổng Turn hiện tại: ${worker.turns}`);
  }
});

elements.btnDeleteJob.addEventListener('click', () => {
  const workerId = elements.ejWorkerId.value;
  const jobIdx = parseInt(elements.ejJobIndex.value);
  const worker = [...state.workers.nails, ...state.workers['mani-pedi']].find(w => w.id === workerId);
  
  if (worker && worker.jobs && worker.jobs[jobIdx]) {
    if (confirm(`Bạn có chắc chắn muốn xóa ca làm việc "${worker.jobs[jobIdx].name}" của thợ ${worker.name}?`)) {
      worker.jobs.splice(jobIdx, 1);
      
      // Recalculate total turns
      const totalTurns = worker.jobs.reduce((sum, j) => sum + j.turnPoints, 0);
      worker.turns = parseFloat(totalTurns.toFixed(2));
      
      // Decrement total customer count
      worker.totalCustomers = Math.max(0, worker.totalCustomers - 1);
      
      saveData();
      closeEditJobModal();
      reorderQueue();
      renderEmployeeTable();
      alert(`Đã xóa ca làm việc. Tổng Turn hiện tại của thợ ${worker.name}: ${worker.turns}`);
    }
  }
});

// ================= MANAGER VIEW LOGIC =================
function renderManagerLogs() {
  elements.managerTableBody.innerHTML = '';

  state.managerLogs.forEach(log => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${log.stt}</td>
      <td><strong>${log.date}</strong></td>
      <td><span class="status-cell working">${log.checkin}</span></td>
      <td><span class="status-cell waiting">${log.checkout}</span></td>
    `;
    elements.managerTableBody.appendChild(tr);
  });
}

elements.btnCheckin.addEventListener('click', () => {
  const dateStr = elements.currentDate.textContent;
  const time = new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' });

  const todayLogIdx = state.managerLogs.findIndex(log => log.date === dateStr);

  if (todayLogIdx !== -1) {
    const log = state.managerLogs[todayLogIdx];
    if (log.checkin === 'Chưa checkin') {
      log.checkin = `Đã Checkin (${time})`;
      alert(`Checkin thành công lúc ${time}`);
    } else if (log.checkout === 'Chưa checkout') {
      log.checkout = `Đã Checkout (${time})`;
      alert(`Checkout thành công lúc ${time}`);
    } else {
      alert('Bạn đã điểm danh đầy đủ hôm nay.');
    }
  } else {
    state.managerLogs.unshift({
      stt: state.managerLogs.length + 1,
      date: dateStr,
      checkin: `Đã Checkin (${time})`,
      checkout: 'Chưa checkout'
    });
    alert(`Checkin thành công lúc ${time}.`);
  }

  saveData();
  renderManagerLogs();
});

// ================= SERVICES VIEW LOGIC =================
let activeServicesCategory = 'Manicure/Pedicure';

function renderServicesView() {
  renderServicesCategoriesTabs();
  renderServicesTable();
}

function renderServicesCategoriesTabs() {
  elements.servicesCategoriesContainer.innerHTML = '';

  const uniqueGroups = ['Manicure/Pedicure', 'Combo', 'Full set', 'Fill', 'Dipping', 'Kid'];

  uniqueGroups.forEach(cat => {
    const btn = document.createElement('button');
    btn.className = `filter-tab ${activeServicesCategory === cat ? 'active' : ''}`;
    btn.textContent = cat;
    btn.addEventListener('click', () => {
      activeServicesCategory = cat;
      renderServicesCategoriesTabs();
      renderServicesTable();
    });
    elements.servicesCategoriesContainer.appendChild(btn);
  });

  const addBtn = document.createElement('button');
  addBtn.className = 'filter-tab';
  addBtn.textContent = '+';
  addBtn.addEventListener('click', () => {
    const name = prompt('Nhập danh mục dịch vụ mới:');
    if (name && name.trim()) {
      alert(`Đã tạo mới danh mục "${name.trim()}". Điểm mặc định cho danh mục mới là 1.0.`);
      state.settings.turnPoints[name.trim()] = 1.0;
      saveData();
    }
  });
  elements.servicesCategoriesContainer.appendChild(addBtn);
}

function renderServicesTable() {
  elements.servicesTableBody.innerHTML = '';

  const filtered = state.services.filter(s => {
    if (activeServicesCategory === 'Manicure/Pedicure') {
      return s.category === 'Manicure' || s.category === 'Pedicure';
    }
    return s.category === activeServicesCategory;
  });

  filtered.forEach((service, idx) => {
    const tr = document.createElement('tr');

    // Favorite Star
    const tdFav = document.createElement('td');
    tdFav.className = 'text-center';
    tdFav.innerHTML = `<span style="color: #ef4444; font-size: 1.2rem; cursor: pointer;">${service.favorite ? '★' : '☆'}</span>`;
    tdFav.querySelector('span').addEventListener('click', () => {
      service.favorite = !service.favorite;
      saveData();
      renderServicesTable();
    });
    tr.appendChild(tdFav);

    // STT
    const tdStt = document.createElement('td');
    tdStt.textContent = idx + 1;
    tr.appendChild(tdStt);

    // Name
    const tdName = document.createElement('td');
    tdName.innerHTML = `<strong>${service.name}</strong>`;
    tr.appendChild(tdName);

    // Duration
    const tdTime = document.createElement('td');
    tdTime.textContent = `${service.duration} phút`;
    tr.appendChild(tdTime);

    // Price
    const tdPrice = document.createElement('td');
    tdPrice.textContent = `$${service.price.toFixed(1)}`;
    tr.appendChild(tdPrice);

    // Actions
    const tdAction = document.createElement('td');
    tdAction.innerHTML = `
      <div class="action-icon-buttons">
        <button class="btn btn-action-outline btn-edit-srv">Sửa</button>
        <button class="btn btn-danger btn-delete-srv">Xoá</button>
      </div>
    `;
    tdAction.querySelector('.btn-edit-srv').addEventListener('click', () => {
      const newName = prompt(`Sửa tên dịch vụ:`, service.name);
      if (newName && newName.trim()) {
        service.name = newName.trim();
        saveData();
        renderServicesTable();
      }
    });
    tdAction.querySelector('.btn-delete-srv').addEventListener('click', () => {
      if (confirm(`Bạn có chắc chắn muốn xoá dịch vụ "${service.name}"?`)) {
        const sIdx = state.services.indexOf(service);
        if (sIdx > -1) {
          state.services.splice(sIdx, 1);
          saveData();
          renderServicesTable();
        }
      }
    });

    tr.appendChild(tdAction);
    elements.servicesTableBody.appendChild(tr);
  });
}

elements.btnAddService.addEventListener('click', () => {
  const name = prompt('Nhập tên dịch vụ mới:');
  if (!name || !name.trim()) return;
  const duration = parseInt(prompt('Nhập thời gian (phút):', '30')) || 30;
  const price = parseFloat(prompt('Nhập giá thành ($):', '30.0')) || 30.0;

  let category = activeServicesCategory;
  if (category === 'Manicure/Pedicure') {
    category = 'Manicure';
  }

  state.services.push({
    name: name.trim(),
    category: category,
    duration: duration,
    price: price,
    favorite: false
  });

  saveData();
  renderServicesTable();
  alert(`Đã thêm dịch vụ "${name.trim()}" vào ${category}.`);
});

elements.btnDeleteCategory.addEventListener('click', () => {
  if (confirm(`Bạn có chắc chắn muốn xoá danh mục "${activeServicesCategory}" cùng toàn bộ dịch vụ đi kèm?`)) {
    state.services = state.services.filter(s => {
      if (activeServicesCategory === 'Manicure/Pedicure') {
        return s.category !== 'Manicure' && s.category !== 'Pedicure';
      }
      return s.category !== activeServicesCategory;
    });

    activeServicesCategory = 'Combo';
    saveData();
    renderServicesView();
  }
});

// ================= EMPLOYEES MANAGEMENT (CRUD) =================
function renderEmployeesMgmtView() {
  elements.employeesMgmtBody.innerHTML = '';

  // Combine all active workers to view
  const allWorkers = [...state.workers.nails, ...state.workers['mani-pedi']];

  if (allWorkers.length === 0) {
    elements.employeesMgmtBody.innerHTML = `<tr><td colspan="6" class="text-center">Chưa có nhân viên nào.</td></tr>`;
    return;
  }

  allWorkers.forEach((worker, idx) => {
    const tr = document.createElement('tr');

    tr.innerHTML = `
      <td>${idx + 1}</td>
      <td class="text-center font-bold">${worker.id}</td>
      <td><strong>${worker.name}</strong></td>
      <td>${worker.group === 'nails' || state.workers.nails.some(w => w.id === worker.id) ? 'Nails' : 'Manicure/Pedicure'}</td>
      <td><span class="status-cell-badge ${worker.status === 'OFF' ? 'status-off' : 'status-working'}">${worker.status === 'OFF' ? 'Tạm nghỉ' : 'Đang làm việc'}</span></td>
      <td>
        <div class="action-icon-buttons">
          <button class="btn btn-action-outline edit-emp-btn">Sửa</button>
          <button class="btn btn-danger delete-emp-btn">Xóa</button>
        </div>
      </td>
    `;

    tr.querySelector('.edit-emp-btn').addEventListener('click', () => {
      openEmployeeModal(worker);
    });

    tr.querySelector('.delete-emp-btn').addEventListener('click', () => {
      if (confirm(`Bạn có chắc muốn xóa nhân viên ${worker.name}?`)) {
        // Remove from nails
        let nIdx = state.workers.nails.findIndex(w => w.id === worker.id);
        if (nIdx > -1) state.workers.nails.splice(nIdx, 1);

        // Remove from mani-pedi
        let mpIdx = state.workers['mani-pedi'].findIndex(w => w.id === worker.id);
        if (mpIdx > -1) state.workers['mani-pedi'].splice(mpIdx, 1);

        saveData();
        renderEmployeesMgmtView();
      }
    });

    elements.employeesMgmtBody.appendChild(tr);
  });
}

elements.btnAddEmployee.addEventListener('click', () => {
  openEmployeeModal(null);
});

function openEmployeeModal(worker) {
  if (worker) {
    elements.modalEmployeeTitle.textContent = '✏️ Sửa nhân viên';
    elements.empEditIndex.value = worker.id;
    elements.empId.value = worker.id;
    elements.empId.disabled = true;
    elements.empName.value = worker.name;
    elements.empGroup.value = state.workers.nails.some(w => w.id === worker.id) ? 'nails' : 'mani-pedi';
    elements.empStatus.value = worker.status === 'OFF' ? 'inactive' : 'active';
  } else {
    elements.modalEmployeeTitle.textContent = '➕ Thêm nhân viên';
    elements.empEditIndex.value = '';
    elements.empId.value = '';
    elements.empId.disabled = false;
    elements.empName.value = '';
    elements.empGroup.value = 'nails';
    elements.empStatus.value = 'active';
  }
  elements.modalEmployee.classList.add('active');
}

elements.btnSaveEmployee.addEventListener('click', () => {
  const id = elements.empId.value.trim();
  const name = elements.empName.value.trim().toUpperCase();
  const group = elements.empGroup.value;
  const status = elements.empStatus.value === 'inactive' ? 'OFF' : 'CHỜ KHÁCH';

  if (!id || !name) {
    alert('Vui lòng điền đầy đủ ID và Tên nhân viên!');
    return;
  }

  const editId = elements.empEditIndex.value;

  if (editId) {
    // Sửa thông tin thợ đã có
    let worker = state.workers.nails.find(w => w.id === editId) || state.workers['mani-pedi'].find(w => w.id === editId);
    if (worker) {
      worker.name = name;
      worker.status = status === 'OFF' ? 'OFF' : (worker.status === 'OFF' ? 'CHỜ KHÁCH' : worker.status);

      // Di chuyển nhóm nếu đổi group
      const currentGroup = state.workers.nails.some(w => w.id === editId) ? 'nails' : 'mani-pedi';
      if (currentGroup !== group) {
        // Xóa bên cũ
        if (currentGroup === 'nails') {
          state.workers.nails = state.workers.nails.filter(w => w.id !== editId);
        } else {
          state.workers['mani-pedi'] = state.workers['mani-pedi'].filter(w => w.id !== editId);
        }
        // Thêm vào mới
        state.workers[group].push(worker);
      }
    }
  } else {
    // Thêm nhân viên mới
    // Check ID unique
    const idExists = state.workers.nails.some(w => w.id === id) || state.workers['mani-pedi'].some(w => w.id === id);
    if (idExists) {
      alert('Mã ID này đã được sử dụng!');
      return;
    }

    state.workers[group].push({
      id: id,
      name: name,
      order: '',
      action: 'Lựa chọn',
      supply: false,
      totalCustomers: 0,
      turns: 0,
      swaps: 0,
      lastTurn: 0,
      status: status,
      jobs: []
    });
  }

  elements.modalEmployee.classList.remove('active');
  saveData();
  reorderQueue();
  renderEmployeesMgmtView();
});

// ================= WAREHOUSE / INVENTORY MANAGEMENT =================
function updateAlertBadge() {
  const alertItems = state.warehouse.filter(item => item.qty <= item.threshold);
  const count = alertItems.length;

  if (count > 0) {
    elements.alertBadgeCount.textContent = count;
    elements.alertBadgeCount.style.display = 'inline-flex';
    elements.btnAlertProducts.style.borderColor = 'var(--primary-accent)';
  } else {
    elements.alertBadgeCount.style.display = 'none';
    elements.btnAlertProducts.style.borderColor = 'var(--border-color)';
  }
}

function renderWarehouseView() {
  elements.warehouseBody.innerHTML = '';

  // Render stats
  const totalItems = state.warehouse.length;
  const alertItemsCount = state.warehouse.filter(item => item.qty <= item.threshold).length;

  elements.warehouseStatsRow.innerHTML = `
    <div class="warehouse-stat-box">
      <h4>Tổng loại sản phẩm</h4>
      <p>${totalItems}</p>
    </div>
    <div class="warehouse-stat-box alert-box">
      <h4>⚠️ Cần nhập kho gấp</h4>
      <p style="color:var(--primary-accent)">${alertItemsCount}</p>
    </div>
  `;

  state.warehouse.forEach((item, idx) => {
    const isAlert = item.qty <= item.threshold;
    const tr = document.createElement('tr');

    tr.innerHTML = `
      <td>${idx + 1}</td>
      <td><strong>${item.name}</strong></td>
      <td>${item.unit}</td>
      <td class="text-center font-bold ${isAlert ? 'text-alert' : ''}">${item.qty}</td>
      <td class="text-center">${item.threshold}</td>
      <td>
        <span class="status-cell-badge ${isAlert ? 'status-off' : 'status-working'}">
          ${isAlert ? '⚠️ Sắp Hết Hàng' : 'Còn hàng'}
        </span>
      </td>
      <td>
        <div class="action-icon-buttons">
          <button class="btn btn-action-outline edit-product-btn">Sửa</button>
          <button class="btn btn-danger delete-product-btn">Xóa</button>
        </div>
      </td>
    `;

    tr.querySelector('.edit-product-btn').addEventListener('click', () => {
      openProductModal(item, idx);
    });

    tr.querySelector('.delete-product-btn').addEventListener('click', () => {
      if (confirm(`Xóa sản phẩm "${item.name}"?`)) {
        state.warehouse.splice(idx, 1);
        saveData();
        renderWarehouseView();
      }
    });

    elements.warehouseBody.appendChild(tr);
  });
}

elements.btnAddProduct.addEventListener('click', () => {
  openProductModal(null);
});

function openProductModal(item, idx) {
  if (item) {
    elements.modalProductTitle.textContent = '✏️ Sửa sản phẩm';
    elements.productEditIndex.value = idx;
    elements.productName.value = item.name;
    elements.productUnit.value = item.unit;
    elements.productQty.value = item.qty;
    elements.productThreshold.value = item.threshold;
  } else {
    elements.modalProductTitle.textContent = '➕ Thêm sản phẩm';
    elements.productEditIndex.value = '';
    elements.productName.value = '';
    elements.productUnit.value = '';
    elements.productQty.value = '0';
    elements.productThreshold.value = '5';
  }
  elements.modalProduct.classList.add('active');
}

elements.btnSaveProduct.addEventListener('click', () => {
  const name = elements.productName.value.trim();
  const unit = elements.productUnit.value.trim();
  const qty = parseInt(elements.productQty.value) || 0;
  const threshold = parseInt(elements.productThreshold.value) || 0;

  if (!name || !unit) {
    alert('Vui lòng điền đầy đủ tên và đơn vị sản phẩm!');
    return;
  }

  const editIdx = elements.productEditIndex.value;

  if (editIdx !== '') {
    const idx = parseInt(editIdx);
    state.warehouse[idx] = { name, unit, qty, threshold };
  } else {
    state.warehouse.push({ name, unit, qty, threshold });
  }

  elements.modalProduct.classList.remove('active');
  saveData();
  renderWarehouseView();
});

// Change Password submission
const pwdForm = document.getElementById('changePasswordForm');
if (pwdForm) {
  pwdForm.addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Mật khẩu của bạn đã được thay đổi thành công!');
    pwdForm.reset();
  });
}

// ================= INITIALIZATION =================
document.addEventListener('DOMContentLoaded', () => {
  loadData();
  initDateTime();
  initTheme();
  initFullscreen();
  initNavigation();
  initHomeView();
});
