const NAV_ITEMS = [
      { id: 'dashboard', label: 'Dashboard', icon: 'fa-chart-pie' },
      { id: 'inventory', label: 'Inventory', icon: 'fa-boxes-stacked' },
      { id: 'sales', label: 'Sale Management', icon: 'fa-file-invoice-dollar' },
      { id: 'purchase', label: 'Purchase Management', icon: 'fa-cart-shopping' },
      { id: 'crm', label: 'CRM & AMC', icon: 'fa-handshake' },
      { id: 'accounting', label: 'Accounting', icon: 'fa-book-open' },
      { id: 'reports', label: 'Reports', icon: 'fa-chart-column' },
      { id: 'service', label: 'Service Tickets', icon: 'fa-screwdriver-wrench' },
      { id: 'parties', label: 'Users & Parties', icon: 'fa-users-gear' },
      { id: 'settings', label: 'Settings', icon: 'fa-gear' }
    ];

    const ALL_MENU_PERMISSIONS = NAV_ITEMS.map(n => n.label);

    const DEFAULT_DB = {
      settings: {
        company: 'AGK Business',
        gstin: '',
        phone: '',
        email: 'accounts@agkbusiness.in',
        address: '39, Sector 4, IMT Manesar, Gurugram, Haryana 122052',
        terms: '1. Goods once sold will not be taken back.\n2. Warranty as per manufacturer terms.',
        smtpHost: 'smtp.gmail.com',
        smtpPort: '587',
        smtpEnc: 'TLS',
        smtpUser: 'accounts@agkbusiness.in',
        smtpPass: '',
        otp: 'Enabled',
        prefix: 'INV-',
        currency: '₹',
        cloudSyncLink: ''
      },
      products: [
        { id: 1, sku: 'RAM-1200', name: 'Ram 8GB DDR4', category: 'Hardware', brand: 'Kingston', hsn: '8473', gst: 18, buyPrice: 950, sellPrice: 1200, stock: 20, alertQty: 5, serials: [] },
        { id: 2, sku: 'BAR-1001', name: 'Wireless Barcode Scanner', category: 'Hardware', brand: 'Honeywell', hsn: '8471', gst: 18, buyPrice: 1800, sellPrice: 2650, stock: 18, alertQty: 5, serials: [] },
        { id: 3, sku: 'BAR-1002', name: 'Thermal Receipt Printer 80mm', category: 'Printers', brand: 'Epson', hsn: '8443', gst: 18, buyPrice: 4200, sellPrice: 5900, stock: 3, alertQty: 5, serials: [{ serial: 'SN-EP-9901', status: 'In Stock', docNo: 'PB-2026-00011' }] },
        { id: 4, sku: 'BAR-1004', name: 'Billing Paper Roll (Pack of 10)', category: 'Consumables', brand: 'Generic', hsn: '4823', gst: 12, buyPrice: 280, sellPrice: 450, stock: 42, alertQty: 10, serials: [] }
      ],
      parties: [
        { id: 1, type: 'Customer', name: 'Walk-in Customer', mobile: '0987654321', email: '', gstin: '', address: '39, Sector 4, IMT Manesar, Gurugram, Haryana 122052', shipAddress: '39, Sector 4, IMT Manesar, Gurugram, Haryana 122052', notes: 'Counter sale party' },
        { id: 2, type: 'Customer', name: 'Apex Retail Mart', mobile: '9811122334', email: 'billing@apexretail.in', gstin: '06AAACA1234B1Z1', address: 'Sector 14, Gurugram, Haryana', shipAddress: 'Sector 14, Gurugram, Haryana', notes: '' },
        { id: 3, type: 'Vendor', name: 'Metro Tech Distributors', mobile: '9822233445', email: 'sales@metrotech.in', gstin: '07AABCM9876C1Z2', address: 'Nehru Place, New Delhi', shipAddress: '39, Sector 4, IMT Manesar, Gurugram, Haryana 122052', notes: 'Authorized printer & POS distributor' }
      ],
      sales: [
        {
          id: 101,
          docNo: 'INV-00001',
          type: 'Invoice',
          date: '2026-12-17',
          dueDate: '2026-12-17',
          po: '4567890',
          party: 'Walk-in Customer',
          mobile: '0987654321',
          email: '',
          gstin: '',
          address: '39, Sector 4, IMT Manesar, Gurugram, Haryana 122052',
          shipToName: 'Walk-in Customer',
          shipToAddress: '39, Sector 4, IMT Manesar, Gurugram, Haryana 122052',
          shipToPhone: '0987654321',
          serial: 'ghjkk',
          items: [{ id: 1, name: 'Ram 8GB DDR4', serial: 'ghjkk', hsn: '8473', qty: 1, price: 1200, gst: 18 }],
          taxable: 1200,
          gstAmt: 216,
          total: 1416,
          terms: '1. Goods once sold will not be taken back.\n2. Warranty as per manufacturer terms.',
          status: 'Paid'
        }
      ],
      purchases: [
        {
          id: 201,
          docNo: 'PB-2026-00011',
          type: 'Purchase Bill',
          date: '2026-12-10',
          dueDate: '2026-12-10',
          po: 'BILL-9821',
          party: 'Metro Tech Distributors',
          mobile: '9822233445',
          email: 'sales@metrotech.in',
          gstin: '07AABCM9876C1Z2',
          address: 'Nehru Place, New Delhi',
          shipToName: 'AGK Business',
          shipToAddress: '39, Sector 4, IMT Manesar, Gurugram, Haryana 122052',
          shipToPhone: '',
          serial: 'SN-EP-9901',
          items: [{ id: 3, name: 'Thermal Receipt Printer 80mm', serial: 'SN-EP-9901', hsn: '8443', qty: 5, price: 4200, gst: 18 }],
          taxable: 21000,
          gstAmt: 3780,
          total: 24780,
          terms: '1. Goods once sold will not be taken back.\n2. Warranty as per manufacturer terms.',
          status: 'Paid'
        }
      ],
      leads: [
        { id: 1, name: 'Zenith Pharma', mobile: '9899887766', followup: '2026-12-20', stage: 'Proposal Sent', notes: 'Needs 4 barcode scanners' }
      ],
      amcs: [
        { id: 1, customer: 'Apex Retail Mart', contract: 'AMC-2026-10', start: '2026-01-01', expiry: '2026-12-28', value: 12000, notes: 'POS & CCTV AMC' }
      ],
      accounting: [
        { id: 1, autoRef: 'sale-101', date: '2026-12-17', book: 'Bank', ledger: 'Sales Receipt INV-00001', mode: 'UPI', debit: 0, credit: 1416 },
        { id: 2, autoRef: 'purchase-201', date: '2026-12-10', book: 'Bank', ledger: 'Purchase Payment PB-2026-00011', mode: 'NEFT', debit: 24780, credit: 0 },
        { id: 3, autoRef: null, date: '2026-12-14', book: 'Cash', ledger: 'Office Electricity Bill', mode: 'Cash', debit: 2450, credit: 0 }
      ],
      eCompliance: [],
      tickets: [
        { id: 1, ticketNo: 'TKT-101', customer: 'Apex Retail Mart', mobile: '9811122334', device: 'Honeywell Scanner', serial: 'SN-HW-88412', issue: 'Scanner beep volume low', tech: 'Rahul Sharma', estCost: 450, status: 'Open' }
      ],
      users: [
        { id: 1, name: 'Admin Owner', mobile: '9800000001', email: 'admin@agkbusiness.in', password: '', role: 'Admin', menuPermissions: [...ALL_MENU_PERMISSIONS] },
        { id: 2, name: 'Rahul Sharma', mobile: '9800000002', email: 'rahul@agkbusiness.in', password: '', role: 'Staff', menuPermissions: ['Dashboard', 'Inventory', 'Sale Management', 'Purchase Management', 'Service Tickets'] }
      ],
      logs: [
        'System initialized with serial validation, E-Invoice/E-Way desk & persistent Google Drive sync.'
      ]
    };

    let db = JSON.parse(localStorage.getItem('agk_erp_db')) || JSON.parse(JSON.stringify(DEFAULT_DB));
    if (!Array.isArray(db.products)) db.products = DEFAULT_DB.products;
    db.products = db.products.map(p => ({ ...p, serials: Array.isArray(p.serials) ? p.serials : [] }));
    if (!Array.isArray(db.eCompliance)) db.eCompliance = [];
    if (!Array.isArray(db.users)) db.users = DEFAULT_DB.users;
    db.users = db.users.map(u => ({
      ...u,
      password: u.password || '1234',
      menuPermissions: Array.isArray(u.menuPermissions) ? u.menuPermissions : [...ALL_MENU_PERMISSIONS]
    }));

    let currentUserId = null;
    let cloudReady = false, cloudRevision = 0, cloudBusy = false, cloudDirty = false;
    let currentSalesFilter = 'All';
    let currentPurchFilter = 'All';
    let currentReportType = 'gst';
    let currentGlobalQuery = '';
    let html5QrcodeScanner = null;
    let activeScanTarget = 'global';
    let draftItems = [];
    let editingDocId = null;
    let generatedOTP = null;
    let otpTargetEmail = null;
    let localBackupDirHandle = null;

    function parseSerialList(raw) {
      return String(raw || '')
        .split(/[\n,;]+/)
        .map(s => s.trim())
        .filter(s => s && s !== '-');
    }

    function revertSerialsForDoc(mode, doc) {
      if (!doc || !doc.docNo) return;
      (doc.items || []).forEach(it => {
        const prod = (it.id ? db.products.find(p => p.id === it.id) : null) ||
          db.products.find(p => p.name.toLowerCase() === String(it.name || '').toLowerCase());
        if (!prod || !Array.isArray(prod.serials)) return;
        const sns = parseSerialList(it.serial || doc.serial || '');
        if (!sns.length) return;

        if (mode === 'purchase' && doc.type === 'Purchase Bill') {
          prod.serials = prod.serials.filter(s => !(s.docNo === doc.docNo && sns.some(x => x.toLowerCase() === s.serial.toLowerCase())));
        } else if (mode === 'sale' && ['Invoice', 'Delivery'].includes(doc.type)) {
          prod.serials.forEach(s => {
            if (s.docNo === doc.docNo && sns.some(x => x.toLowerCase() === s.serial.toLowerCase())) {
              s.status = 'In Stock';
              s.docNo = s.prevDocNo || 'Restocked';
            }
          });
        }
      });
    }

    function validateSerialsBeforeSave(mode, type, items, defaultSerial, editingDocNo = null) {
      const seenInCurrentDoc = new Set();

      for (const it of items) {
        const rawSn = it.serial || defaultSerial || '';
        const sns = parseSerialList(rawSn);
        if (!sns.length) continue;

        const prod = (it.id ? db.products.find(p => p.id === it.id) : null) ||
          db.products.find(p => p.name.toLowerCase() === String(it.name || '').toLowerCase());

        for (const sn of sns) {
          const snKey = sn.toLowerCase();

          if (seenInCurrentDoc.has(snKey)) {
            return `Duplicate Serial Number "${sn}" isi bill mein do baar dala gaya hai!`;
          }
          seenInCurrentDoc.add(snKey);

          if (!prod) continue;
          const existingList = Array.isArray(prod.serials) ? prod.serials : [];
          const match = existingList.find(s => String(s.serial || '').toLowerCase() === snKey);

          if (mode === 'purchase' && type === 'Purchase Bill') {
            if (match && match.status === 'In Stock' && match.docNo !== editingDocNo) {
              return `Duplicate Serial Error: "${sn}" pehle se "${prod.name}" ke stock mein maujood hai (Ref: ${match.docNo}).`;
            }
          }

          if (mode === 'sale' && ['Invoice', 'Delivery'].includes(type)) {
            if (!match && existingList.length > 0) {
              return `Invalid Serial: "${sn}" "${prod.name}" ke stock mein nahi mila! Kripya available In-Stock serial chunein.`;
            }
            if (match && match.status === 'Sold' && match.docNo !== editingDocNo) {
              return `Already Sold Error: "${sn}" pehle hi becha ja chuka hai (Invoice: ${match.docNo}).`;
            }
          }
        }
      }
      return null;
    }

    function getActiveUser() {
      return db.users.find(u => u.id === currentUserId) || null;
    }

    function hasMenuAccess(tabId) {
      const user = getActiveUser();
      if (!user) return true;
      if (user.role === 'Admin') return true;
      const item = NAV_ITEMS.find(n => n.id === tabId);
      const perms = Array.isArray(user.menuPermissions) ? user.menuPermissions : [];
      return item ? perms.includes(item.label) : false;
    }

    function showLoginOverlay() {
      const el = document.getElementById('loginOverlay');
      el.classList.remove('hidden');
      el.classList.add('flex');
    }

    function hideLoginOverlay() {
      const el = document.getElementById('loginOverlay');
      el.classList.add('hidden');
      el.classList.remove('flex');
    }

    async function handleLogin() {
      const email = document.getElementById('loginId').value.trim();
      const password = document.getElementById('loginPass').value;
      if (!window.supabaseClient) return cloudStatus(window.agkSupabaseError || 'Supabase connection script not loaded.');
      cloudStatus('Signing in...');
      try {
        const {error} = await supabaseClient.auth.signInWithPassword({email,password});
        if (error) throw error;
        await cloudBoot();
      } catch(error) {cloudStatus('Login failed: '+(error.message || String(error)));}
    }
    async function logoutUser() {
      cloudReady = false;
      await supabaseClient.auth.signOut();
      currentUserId = null;
      document.getElementById('loginPass').value = '';
      showLoginOverlay();
    }
    async function cloudSignup() {
      const email = document.getElementById('loginId').value.trim();
      const password = document.getElementById('loginPass').value;
      const button = document.getElementById('createAccountBtn');
      if (!window.supabaseClient) return cloudStatus(window.agkSupabaseError || 'Supabase connection script not loaded.');
      if (!email || !email.includes('@') || password.length < 8) {
        return cloudStatus('Enter a valid email and password of at least 8 characters.');
      }
      button.disabled = true;
      cloudStatus('Creating account, please wait...');
      try {
        const {data,error} = await supabaseClient.auth.signUp({
          email, password, options: {emailRedirectTo: location.origin + '/'}
        });
        if (error) throw error;
        cloudStatus(data.session ? 'Account created and signed in. Loading ERP...' : 'Signup submitted. Check your email for confirmation.');
        if (data.session) await cloudBoot();
      } catch (error) {
        cloudStatus('Signup failed: ' + (error.message || String(error)));
      } finally { button.disabled = false; }
    }
    async function cloudResetRequest() {
      const email = document.getElementById('loginId').value.trim();
      if (!email || !email.includes('@')) return cloudStatus('Enter a valid email first.');
      if (!window.supabaseClient) return cloudStatus(window.agkSupabaseError || 'Supabase connection script not loaded.');
      cloudStatus('Requesting password reset...');
      try {
        const {error} = await supabaseClient.auth.resetPasswordForEmail(email, {
          redirectTo: location.origin + '/'
        });
        if(error) throw error;
        cloudStatus('If this email is registered, a reset link has been requested. Check inbox and spam.');
      } catch(error) {cloudStatus('Password reset failed: ' + (error.message || String(error)));}
    }
    async function cloudBoot() {
      const {data:{user},error} = await supabaseClient.auth.getUser();
      if (error || !user) { cloudReady=false; showLoginOverlay(); return; }
      cloudReady=false;
      const {data,error:loadError} = await supabaseClient.from('erp_snapshots').select('payload,revision').eq('owner_id',user.id).maybeSingle();
      if(loadError) {showLoginOverlay();alert('Cloud load failed: '+loadError.message);return;}
      if(data) {
        db=data.payload; cloudRevision=data.revision;
        localStorage.setItem('agk_erp_db',JSON.stringify(db));
      } else {
        cloudRevision=0;
        alert('Cloud workspace is empty. Use Import local backup to upload your old ERP data, or start fresh.');
      }
      // Local passwords are never used for authentication or uploaded.
      db.users=[{id:1,name:user.email,email:user.email,role:'Admin',menuPermissions:[...ALL_MENU_PERMISSIONS]}];
      currentUserId=1;
      cloudReady=true;
      initNav(); renderAll(); enforceMenuAccess(); hideLoginOverlay();
      cloudStatus('Cloud ready, revision '+cloudRevision);
    }
    function cloudStatus(msg) { const el=document.getElementById('cloudStatus');if(el)el.textContent=msg; }
    function safePayload() {
      const obj=JSON.parse(JSON.stringify(db));
      delete obj.smtpPassword;
      if(obj.settings) { delete obj.settings.smtpPassword; delete obj.settings.smtpPass; }
      obj.users=[]; // Authentication and roles must be managed server-side.
      return obj;
    }
    async function cloudSave() {
      if(!cloudReady || cloudBusy) return;
      cloudBusy=true;
      const {data,error}=await supabaseClient.rpc('save_erp_snapshot',{expected_revision:cloudRevision,new_payload:safePayload()});
      cloudBusy=false;
      if(error) { cloudReady=false; cloudStatus('NOT SYNCED: '+error.message+'; reload required'); alert('Cloud sync failed. Export a local backup before reloading. '+error.message); return; }
      cloudRevision=data;cloudDirty=false;cloudStatus('Synced revision '+cloudRevision);
    }
    async function cloudImportLocal() {
      if(!cloudReady) return alert('Login first.');
      if(cloudRevision!==0) return alert('Cloud already contains data. Import blocked to prevent overwrite.');
      if(!confirm('Upload this browser data to your empty cloud workspace?'))return;
      const raw=localStorage.getItem('agk_erp_db');
      if(!raw)return alert('No browser data found. Import a JSON backup using the existing restore feature first.');
      try {db=JSON.parse(raw); await cloudSave();renderAll();} catch(e){alert(e.message);}
    }
    function enforceMenuAccess() {
      const user = getActiveUser();
      if (!user) return;
      const badge = document.getElementById('activeUserName');
      if (badge) badge.textContent = `${user.name} (${user.role})`;

      document.querySelectorAll('[data-mobnav]').forEach(btn => {
        const allowed = hasMenuAccess(btn.dataset.mobnav);
        btn.classList.toggle('hidden', !allowed);
      });

      const activeTab = document.querySelector('.tab-content.active');
      const activeId = activeTab ? activeTab.id.replace('tab-', '') : 'dashboard';
      if (!hasMenuAccess(activeId)) {
        const firstAllowed = NAV_ITEMS.find(n => hasMenuAccess(n.id));
        if (firstAllowed) switchTab(firstAllowed.id);
      }
    }

    function saveDB(logMsg) {
      if (logMsg) db.logs.unshift(`${new Date().toLocaleTimeString()} — ${logMsg}`);
      localStorage.setItem('agk_erp_db', JSON.stringify(db));
      renderAll();
      if(cloudReady) {cloudDirty=true; cloudStatus('Saving...'); void cloudSave();}
    }

    const fmt = (n) => `${db.settings.currency || '₹'}${Number(n || 0).toLocaleString('en-IN', { maximumFractionDigits: 2 })}`;

    function initNav() {
      const allowedItems = NAV_ITEMS.filter(item => hasMenuAccess(item.id));
      const html = allowedItems.map(item => `
        <button onclick="switchTab('${item.id}')" data-nav="${item.id}" class="nav-btn w-full flex items-center gap-3 px-3 py-2 rounded-lg text-left transition hover:bg-slate-800 hover:text-white">
          <i class="fa-solid ${item.icon} w-4 text-center"></i>
          <span>${item.label}</span>
        </button>
      `).join('');
      document.getElementById('desktopNav').innerHTML = html;
      document.getElementById('mobileDrawerNav').innerHTML = html;
      const activeTab = document.querySelector('.tab-content.active');
      updateActiveNav(activeTab ? activeTab.id.replace('tab-', '') : 'dashboard');
    }

    function updateActiveNav(id) {
      document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.classList.toggle('bg-blue-600', btn.dataset.nav === id);
        btn.classList.toggle('text-white', btn.dataset.nav === id);
      });
    }

    function switchTab(id) {
      if (!hasMenuAccess(id)) {
        alert('Aapke account ko is menu ki permission nahi hai.');
        return;
      }
      document.querySelectorAll('.tab-content').forEach(sec => sec.classList.remove('active'));
      document.getElementById('tab-' + id).classList.add('active');
      const item = NAV_ITEMS.find(x => x.id === id);
      document.getElementById('pageTitle').textContent = item ? item.label : 'ERP';
      updateActiveNav(id);
      document.getElementById('mobileDrawer').classList.add('hidden');
      if (id === 'reports') renderReport(currentReportType);
      if (id === 'settings') updateBackupStatusUI();
    }

    function toggleMobileDrawer() {
      document.getElementById('mobileDrawer').classList.toggle('hidden');
    }

    function handleGlobalSearch(q) {
      currentGlobalQuery = (q || '').trim().toLowerCase();
      document.getElementById('globalSearch').value = q;
      const mob = document.getElementById('mobileGlobalSearch');
      if (mob && mob.value !== q) mob.value = q;
      document.getElementById('clearSearchBtn').classList.toggle('hidden', !currentGlobalQuery);
      document.getElementById('dashSearchBadge').classList.toggle('hidden', !currentGlobalQuery);

      document.getElementById('invSearch').value = currentGlobalQuery;
      document.getElementById('salesSearch').value = currentGlobalQuery;
      document.getElementById('purchSearch').value = currentGlobalQuery;
      renderDashboard();
      renderInventory();
      renderSales();
      renderPurchase();
    }

    function clearGlobalSearch() {
      handleGlobalSearch('');
    }

    function renderAll() {
      document.getElementById('sidebarCompanyName').textContent = (db.settings.company || 'AGK Business').split(' ')[0] + ' ERP';
      document.getElementById('headerGSTIN').textContent = 'GSTIN: ' + (db.settings.gstin || '');
      renderDashboard();
      renderInventory();
      renderSales();
      renderPurchase();
      renderCRM();
      renderAccounting();
      renderTickets();
      renderParties();
      loadSettingsForm();
      updateBackupStatusUI();
      if (document.getElementById('tab-reports').classList.contains('active')) {
        renderReport(currentReportType);
      }
    }

    function getStockMultiplier(mode, type) {
      if (mode === 'sale') {
        if (['Invoice', 'Delivery'].includes(type)) return -1;
        if (type === 'Sales Return') return +1;
      } else {
        if (type === 'Purchase Bill') return +1;
        if (type === 'Purchase Return') return -1;
      }
      return 0;
    }

    function applyStockDelta(mode, type, items, revert = false) {
      const mult = getStockMultiplier(mode, type) * (revert ? -1 : 1);
      if (!mult) return;
      (items || []).forEach(it => {
        if (!it.id) return;
        const p = db.products.find(x => x.id === it.id);
        if (p) p.stock = Number(p.stock) + (mult * (Number(it.qty) || 0));
      });
    }

    function syncSerialsForDoc(mode, doc) {
      (doc.items || []).forEach(it => {
        const sns = parseSerialList(it.serial || doc.serial || '');
        if (!sns.length) return;
        const prod = (it.id ? db.products.find(p => p.id === it.id) : null) ||
          db.products.find(p => p.name.toLowerCase() === String(it.name || '').toLowerCase());
        if (!prod) return;
        prod.serials = Array.isArray(prod.serials) ? prod.serials : [];

        sns.forEach(sn => {
          const existing = prod.serials.find(s => String(s.serial || '').toLowerCase() === sn.toLowerCase());
          if (mode === 'purchase' && doc.type === 'Purchase Bill') {
            if (!existing) {
              prod.serials.push({ serial: sn, status: 'In Stock', docNo: doc.docNo });
            } else {
              existing.status = 'In Stock';
              existing.docNo = doc.docNo;
            }
          } else if (mode === 'sale' && ['Invoice', 'Delivery'].includes(doc.type)) {
            if (!existing) {
              prod.serials.push({ serial: sn, status: 'Sold', docNo: doc.docNo, prevDocNo: 'Manual' });
            } else {
              existing.prevDocNo = existing.docNo;
              existing.status = 'Sold';
              existing.docNo = doc.docNo;
            }
          } else if (mode === 'sale' && doc.type === 'Sales Return') {
            if (existing) {
              existing.status = 'In Stock';
              existing.docNo = doc.docNo;
            }
          }
        });
      });
    }

    function syncAccountingForDoc(mode, doc) {
      const refKey = `${mode}-${doc.id}`;
      db.accounting = db.accounting.filter(a => a.autoRef !== refKey);
      if (doc.status !== 'Paid') return;

      if (mode === 'sale' && ['Invoice', 'Debit Note'].includes(doc.type)) {
        db.accounting.unshift({
          id: Date.now() + Math.floor(Math.random() * 1000),
          autoRef: refKey,
          date: doc.date,
          book: 'Bank',
          ledger: `${doc.type} Receipt ${doc.docNo} (${doc.party})`,
          mode: 'Paid',
          debit: 0,
          credit: doc.total
        });
      } else if (mode === 'sale' && ['Credit Note', 'Sales Return'].includes(doc.type)) {
        db.accounting.unshift({
          id: Date.now() + Math.floor(Math.random() * 1000),
          autoRef: refKey,
          date: doc.date,
          book: 'Bank',
          ledger: `${doc.type} Refund ${doc.docNo} (${doc.party})`,
          mode: 'Paid',
          debit: doc.total,
          credit: 0
        });
      } else if (mode === 'purchase' && doc.type === 'Purchase Bill') {
        db.accounting.unshift({
          id: Date.now() + Math.floor(Math.random() * 1000),
          autoRef: refKey,
          date: doc.date,
          book: 'Bank',
          ledger: `Purchase Payment ${doc.docNo} (${doc.party})`,
          mode: 'Paid',
          debit: doc.total,
          credit: 0
        });
      } else if (mode === 'purchase' && doc.type === 'Purchase Return') {
        db.accounting.unshift({
          id: Date.now() + Math.floor(Math.random() * 1000),
          autoRef: refKey,
          date: doc.date,
          book: 'Bank',
          ledger: `Purchase Return Credit ${doc.docNo} (${doc.party})`,
          mode: 'Paid',
          debit: 0,
          credit: doc.total
        });
      }
    }

    // 1. DASHBOARD
    function renderDashboard() {
      const totalSales = db.sales.filter(s => ['Invoice', 'Delivery', 'Debit Note'].includes(s.type)).reduce((a, b) => a + b.total, 0)
                       - db.sales.filter(s => ['Credit Note', 'Sales Return'].includes(s.type)).reduce((a, b) => a + b.total, 0);
      const totalPurch = db.purchases.filter(p => p.type === 'Purchase Bill').reduce((a, b) => a + b.total, 0)
                       - db.purchases.filter(p => p.type === 'Purchase Return').reduce((a, b) => a + b.total, 0);
      const totalExp = db.accounting.filter(a => !a.autoRef).reduce((a, b) => a + b.debit, 0);
      const stockVal = db.products.reduce((a, b) => a + (b.buyPrice * Math.max(0, b.stock)), 0);
      const lowStock = db.products.filter(p => p.stock <= p.alertQty);
      const profit = totalSales - totalPurch - totalExp;

      document.getElementById('dashSales').textContent = fmt(totalSales);
      document.getElementById('dashSalesCount').textContent = `${db.sales.length} sale docs`;
      document.getElementById('dashPurchase').textContent = fmt(totalPurch);
      document.getElementById('dashPurchaseCount').textContent = `${db.purchases.length} purch docs`;
      document.getElementById('dashProfit').textContent = fmt(profit);
      document.getElementById('dashExpenses').textContent = fmt(totalExp);
      document.getElementById('dashStockVal').textContent = fmt(stockVal);
      document.getElementById('dashLowStock').textContent = `${lowStock.length} low stock alerts`;

      let recent = [
        ...db.sales.map(s => ({ id: s.id, mode: 'sale', docNo: s.docNo, type: s.type, party: s.party, date: s.date, total: s.total, status: s.status, po: s.po || '', serial: s.serial || '' })),
        ...db.purchases.map(p => ({ id: p.id, mode: 'purchase', docNo: p.docNo, type: p.type, party: p.party, date: p.date, total: p.total, status: p.status, po: p.po || '', serial: p.serial || '' }))
      ].sort((a, b) => b.date.localeCompare(a.date));

      if (currentGlobalQuery) {
        recent = recent.filter(r =>
          r.docNo.toLowerCase().includes(currentGlobalQuery) ||
          r.type.toLowerCase().includes(currentGlobalQuery) ||
          r.party.toLowerCase().includes(currentGlobalQuery) ||
          r.po.toLowerCase().includes(currentGlobalQuery) ||
          r.serial.toLowerCase().includes(currentGlobalQuery)
        );
      } else {
        recent = recent.slice(0, 8);
      }

      document.getElementById('dashRecentTable').innerHTML = recent.length ? recent.map(r => `
        <tr class="hover:bg-slate-50 cursor-pointer" onclick="openDocDetail('${r.mode}', ${r.id})">
          <td class="px-4 py-2 font-semibold text-blue-600 underline">${r.docNo}</td>
          <td class="px-4 py-2">${r.type}</td>
          <td class="px-4 py-2">${r.party}</td>
          <td class="px-4 py-2 text-slate-500">${r.date}</td>
          <td class="px-4 py-2 text-right font-semibold">${fmt(r.total)}</td>
          <td class="px-4 py-2"><span class="px-2 py-0.5 rounded-full text-[10px] ${r.status==='Paid'?'bg-emerald-100 text-emerald-700':'bg-amber-100 text-amber-700'}">${r.status}</span></td>
        </tr>
      `).join('') : `<tr><td colspan="6" class="px-4 py-6 text-center text-slate-400">No matching transactions found.</td></tr>`;

      const lastMeta = getLastBackupMeta();
      const daysAgo = lastMeta ? Math.floor((Date.now() - lastMeta.timestamp) / 86400000) : 999;
      const backupAlert = daysAgo >= 7
        ? [`<div class="p-2 rounded-lg bg-rose-50 border border-rose-200 text-rose-800 flex items-center justify-between gap-2"><span><i class="fa-solid fa-database mr-1"></i> Backup pending (${lastMeta ? daysAgo + 'd ago' : 'Never'})</span><button onclick="switchTab('settings')" class="bg-rose-600 text-white px-2 py-0.5 rounded text-[10px] font-medium">Open</button></div>`]
        : [];

      const alerts = [
        ...backupAlert,
        ...lowStock.map(p => `<div class="p-2 rounded-lg bg-amber-50 border border-amber-200 text-amber-800"><i class="fa-solid fa-triangle-exclamation mr-1"></i> Low Stock: <b>${p.name}</b> (${p.stock} left)</div>`),
        ...db.amcs.map(a => `<div class="p-2 rounded-lg bg-blue-50 border border-blue-200 text-blue-800"><i class="fa-solid fa-clock mr-1"></i> AMC Expiry: <b>${a.customer}</b> on ${a.expiry}</div>`),
        ...db.tickets.filter(t => t.status === 'Open').map(t => `<div class="p-2 rounded-lg bg-rose-50 border border-rose-200 text-rose-800"><i class="fa-solid fa-wrench mr-1"></i> Open Ticket: <b>${t.ticketNo}</b> (${t.customer})</div>`)
      ];
      document.getElementById('dashAlertsBox').innerHTML = alerts.length ? alerts.join('') : '<p class="text-slate-400">No active alerts.</p>';
    }

    // 2. INVENTORY
    function renderInventory() {
      const q = (document.getElementById('invSearch').value || '').toLowerCase();
      const cat = document.getElementById('invCatFilter').value;
      const lowOnly = document.getElementById('invLowFilter').checked;

      const cats = [...new Set(db.products.map(p => p.category))];
      const catSelect = document.getElementById('invCatFilter');
      const curCat = catSelect.value;
      catSelect.innerHTML = `<option value="">All Categories</option>` + cats.map(c => `<option value="${c}">${c}</option>`).join('');
      catSelect.value = curCat;

      const rows = db.products.filter(p => {
        const serials = Array.isArray(p.serials) ? p.serials : [];
        const serialMatch = serials.some(s => String(s.serial || '').toLowerCase().includes(q));
        const matchQ = !q || p.name.toLowerCase().includes(q) || p.sku.toLowerCase().includes(q) || (p.brand || '').toLowerCase().includes(q) || serialMatch;
        const matchCat = !cat || p.category === cat;
        const matchLow = !lowOnly || p.stock <= p.alertQty;
        return matchQ && matchCat && matchLow;
      });

      document.getElementById('inventoryTable').innerHTML = rows.map(p => {
        const margin = p.buyPrice ? (((p.sellPrice - p.buyPrice) / p.buyPrice) * 100).toFixed(1) : 0;
        const isLow = p.stock <= p.alertQty;
        const serialList = Array.isArray(p.serials) ? p.serials : [];
        const inStockCount = serialList.filter(s => s.status !== 'Sold').length;
        const latestSn = serialList.length ? serialList[serialList.length - 1].serial : '';
        return `
          <tr class="hover:bg-slate-50">
            <td class="px-3 py-2 font-mono text-[11px] text-slate-600">${p.sku}</td>
            <td class="px-3 py-2 font-medium text-slate-800">${p.name}</td>
            <td class="px-3 py-2 text-slate-600">${p.category} • <span class="text-slate-400">${p.brand}</span></td>
            <td class="px-3 py-2">${p.hsn || '-'} <span class="text-blue-600 font-semibold">${p.gst}%</span></td>
            <td class="px-3 py-2 text-right">${fmt(p.buyPrice)}</td>
            <td class="px-3 py-2 text-right font-semibold">${fmt(p.sellPrice)} <span class="text-[10px] text-emerald-600">(${margin}%)</span></td>
            <td class="px-3 py-2 text-center"><span class="px-2 py-0.5 rounded-full text-[11px] font-semibold ${isLow ? 'bg-rose-100 text-rose-700' : 'bg-emerald-100 text-emerald-700'}">${p.stock}</span></td>
            <td class="px-3 py-2">
              ${serialList.length
                ? `<button type="button" onclick="viewProductSerials(${p.id})" class="px-2 py-0.5 rounded bg-indigo-50 text-indigo-700 border border-indigo-200 text-[11px] font-medium hover:bg-indigo-100">${inStockCount}/${serialList.length} S/N (${latestSn})</button>`
                : `<span class="text-slate-400">-</span>`}
            </td>
            <td class="px-3 py-2 text-right space-x-2">
              <button onclick="openProductModal(${p.id})" class="text-blue-600 hover:underline"><i class="fa-solid fa-pen"></i></button>
              <button onclick="deleteProduct(${p.id})" class="text-rose-600 hover:underline"><i class="fa-solid fa-trash"></i></button>
            </td>
          </tr>
        `;
      }).join('');
    }

    function viewProductSerials(id) {
      const p = db.products.find(x => x.id === id);
      if (!p) return;
      const serials = Array.isArray(p.serials) ? p.serials : [];
      showModal(`Serial Numbers — ${p.name} (${p.sku})`, `
        <div class="space-y-3 text-xs">
          <div class="flex items-center justify-between">
            <span class="text-slate-600">Total linked serials: <b>${serials.length}</b> • In Stock: <b>${serials.filter(s => s.status !== 'Sold').length}</b></span>
            <button onclick="openProductModal(${p.id})" class="bg-blue-600 text-white px-3 py-1 rounded-lg font-medium">Edit Serials</button>
          </div>
          <div class="overflow-x-auto border rounded-xl">
            <table class="w-full text-left">
              <thead class="bg-slate-50 uppercase text-[10px] text-slate-500">
                <tr><th class="px-3 py-2">Serial #</th><th class="px-3 py-2">Status</th><th class="px-3 py-2">Doc #</th></tr>
              </thead>
              <tbody class="divide-y">
                ${serials.length ? serials.map(s => `
                  <tr>
                    <td class="px-3 py-2 font-mono font-semibold">${s.serial}</td>
                    <td class="px-3 py-2"><span class="px-2 py-0.5 rounded-full text-[10px] ${s.status === 'Sold' ? 'bg-amber-100 text-amber-800' : 'bg-emerald-100 text-emerald-800'}">${s.status || 'In Stock'}</span></td>
                    <td class="px-3 py-2 text-slate-500">${s.docNo || '-'}</td>
                  </tr>
                `).join('') : `<tr><td colspan="3" class="px-3 py-4 text-center text-slate-400">No serials linked yet.</td></tr>`}
              </tbody>
            </table>
          </div>
        </div>
      `);
    }

    function openProductModal(id = null) {
      const p = id ? db.products.find(x => x.id === id) : { sku: 'BAR-' + Math.floor(1000 + Math.random() * 9000), name: '', category: 'General', brand: '', hsn: '8471', gst: 18, buyPrice: 0, sellPrice: 0, stock: 0, alertQty: 5, serials: [] };
      const serialText = (p.serials || []).map(s => s.serial).join(', ');
      showModal(id ? 'Edit Product' : 'Add Product', `
        <div class="grid grid-cols-2 gap-3">
          <div><label class="font-medium block mb-1">Barcode / SKU</label><input id="pSku" value="${p.sku}" class="w-full border rounded-lg px-2.5 py-1.5" /></div>
          <div><label class="font-medium block mb-1">Product Name</label><input id="pName" value="${p.name}" class="w-full border rounded-lg px-2.5 py-1.5" /></div>
          <div><label class="font-medium block mb-1">Category</label><input id="pCat" value="${p.category}" class="w-full border rounded-lg px-2.5 py-1.5" /></div>
          <div><label class="font-medium block mb-1">Brand</label><input id="pBrand" value="${p.brand}" class="w-full border rounded-lg px-2.5 py-1.5" /></div>
          <div><label class="font-medium block mb-1">HSN Code</label><input id="pHsn" value="${p.hsn}" class="w-full border rounded-lg px-2.5 py-1.5" /></div>
          <div><label class="font-medium block mb-1">GST %</label><input id="pGst" type="number" value="${p.gst}" class="w-full border rounded-lg px-2.5 py-1.5" /></div>
          <div><label class="font-medium block mb-1">Purchase Price</label><input id="pBuy" type="number" value="${p.buyPrice}" class="w-full border rounded-lg px-2.5 py-1.5" /></div>
          <div><label class="font-medium block mb-1">Sale Price</label><input id="pSell" type="number" value="${p.sellPrice}" class="w-full border rounded-lg px-2.5 py-1.5" /></div>
          <div><label class="font-medium block mb-1">Current Stock</label><input id="pStock" type="number" value="${p.stock}" class="w-full border rounded-lg px-2.5 py-1.5" /></div>
          <div><label class="font-medium block mb-1">Low Stock Alert Qty</label><input id="pAlert" type="number" value="${p.alertQty}" class="w-full border rounded-lg px-2.5 py-1.5" /></div>
          <div class="col-span-2">
            <label class="font-medium block mb-1">Serial Numbers (comma or new-line separated)</label>
            <textarea id="pSerials" rows="2" placeholder="SN-001, SN-002" class="w-full border rounded-lg px-2.5 py-1.5 font-mono text-[11px]">${serialText}</textarea>
          </div>
        </div>
        <button onclick="saveProduct(${id || 'null'})" class="w-full bg-blue-600 text-white py-2 rounded-lg font-medium mt-2">Save Product</button>
      `);
    }

    function saveProduct(id) {
      const existing = id ? db.products.find(x => x.id === id) : null;
      const rawSerials = parseSerialList(document.getElementById('pSerials').value || '');
      const uniqueSerials = [...new Set(rawSerials)];
      const mergedSerials = uniqueSerials.map(sn => {
        const prev = (existing?.serials || []).find(x => String(x.serial || '').toLowerCase() === sn.toLowerCase());
        return prev || { serial: sn, status: 'In Stock', docNo: 'Manual' };
      });
      const obj = {
        id: id || Date.now(),
        sku: document.getElementById('pSku').value,
        name: document.getElementById('pName').value,
        category: document.getElementById('pCat').value,
        brand: document.getElementById('pBrand').value,
        hsn: document.getElementById('pHsn').value,
        gst: Number(document.getElementById('pGst').value),
        buyPrice: Number(document.getElementById('pBuy').value),
        sellPrice: Number(document.getElementById('pSell').value),
        stock: Number(document.getElementById('pStock').value),
        alertQty: Number(document.getElementById('pAlert').value),
        serials: mergedSerials
      };
      if (!obj.name) return alert('Product name required');
      if (id) {
        const idx = db.products.findIndex(x => x.id === id);
        db.products[idx] = obj;
      } else {
        db.products.unshift(obj);
      }
      closeModal();
      saveDB(`Saved product: ${obj.name}`);
    }

    function deleteProduct(id) {
      if (!confirm('Delete this product?')) return;
      db.products = db.products.filter(x => x.id !== id);
      saveDB('Deleted a product');
    }

    // 3. SALES & 4. PURCHASE
    function setSalesFilter(f) {
      currentSalesFilter = f;
      document.querySelectorAll('.sales-chip').forEach(btn => {
        const isMatch = btn.textContent.trim() === f;
        btn.className = isMatch
          ? 'sales-chip px-3 py-1.5 rounded-lg bg-blue-600 text-white font-medium'
          : 'sales-chip px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-slate-700';
      });
      renderSales();
    }

    function renderSales() {
      const q = (document.getElementById('salesSearch').value || '').toLowerCase();
      const rows = db.sales.filter(s => {
        const matchF = currentSalesFilter === 'All' || s.type === currentSalesFilter;
        const matchQ = !q || s.docNo.toLowerCase().includes(q) || s.party.toLowerCase().includes(q) || (s.serial || '').toLowerCase().includes(q) || (s.po || '').toLowerCase().includes(q);
        return matchF && matchQ;
      });

      document.getElementById('salesTable').innerHTML = rows.length ? rows.map(s => `
        <tr class="hover:bg-slate-50 cursor-pointer" onclick="openDocDetail('sale', ${s.id})">
          <td class="px-3 py-2"><div class="font-semibold text-blue-600 underline">${s.docNo}</div><div class="text-[10px] text-slate-500">${s.type}</div></td>
          <td class="px-3 py-2"><div class="font-medium">${s.party}</div><div class="text-[10px] text-slate-400">${s.mobile || ''}</div></td>
          <td class="px-3 py-2"><div>${s.date}</div><div class="text-[10px] text-slate-400">PO: ${s.po || '-'}</div></td>
          <td class="px-3 py-2 text-[11px]">${s.items.length} item(s)<div class="text-slate-400">S/N: ${s.serial || '-'}</div></td>
          <td class="px-3 py-2 text-right">${fmt(s.taxable)}<div class="text-[10px] text-slate-400">+${fmt(s.gstAmt)} GST</div></td>
          <td class="px-3 py-2 text-right font-bold">${fmt(s.total)}</td>
          <td class="px-3 py-2"><span class="px-2 py-0.5 rounded-full text-[10px] ${s.status==='Paid'?'bg-emerald-100 text-emerald-700':'bg-amber-100 text-amber-700'}">${s.status}</span></td>
          <td class="px-3 py-2 text-right space-x-2 text-sm" onclick="event.stopPropagation()">
            <button onclick="openDocDetail('sale', ${s.id})" title="Open Tax Invoice" class="text-blue-600 hover:text-blue-800"><i class="fa-solid fa-eye"></i></button>
            <button onclick="openDocBuilder('sale', '${s.type}', ${s.id})" title="Edit / Modify" class="text-amber-600 hover:text-amber-800"><i class="fa-solid fa-pen-to-square"></i></button>
            <button onclick="shareWhatsApp('sale', ${s.id})" title="WhatsApp" class="text-emerald-600 hover:text-emerald-700"><i class="fa-brands fa-whatsapp"></i></button>
            <button onclick="shareEmail('sale', ${s.id})" title="Email" class="text-indigo-600 hover:text-indigo-700"><i class="fa-solid fa-envelope"></i></button>
          </td>
        </tr>
      `).join('') : `<tr><td colspan="8" class="px-3 py-6 text-center text-slate-400">No ${currentSalesFilter} records found. Click "Create Sale Doc" to add one.</td></tr>`;
    }

    function setPurchaseFilter(f) {
      currentPurchFilter = f;
      document.querySelectorAll('.purch-chip').forEach(btn => {
        const isMatch = btn.textContent.trim() === f;
        btn.className = isMatch
          ? 'purch-chip px-3 py-1.5 rounded-lg bg-blue-600 text-white font-medium'
          : 'purch-chip px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-slate-700';
      });
      renderPurchase();
    }

    function renderPurchase() {
      const q = (document.getElementById('purchSearch').value || '').toLowerCase();
      const rows = db.purchases.filter(p =>
        (currentPurchFilter === 'All' || p.type === currentPurchFilter) &&
        (!q || p.docNo.toLowerCase().includes(q) || p.party.toLowerCase().includes(q) || (p.po || '').toLowerCase().includes(q))
      );
      document.getElementById('purchaseTable').innerHTML = rows.length ? rows.map(p => `
        <tr class="hover:bg-slate-50 cursor-pointer" onclick="openDocDetail('purchase', ${p.id})">
          <td class="px-3 py-2"><div class="font-semibold text-blue-600 underline">${p.docNo}</div><div class="text-[10px] text-slate-500">${p.type}</div></td>
          <td class="px-3 py-2 font-medium">${p.party}</td>
          <td class="px-3 py-2"><div>${p.date}</div><div class="text-[10px] text-slate-500">Bill No: ${p.po || '-'}</div></td>
          <td class="px-3 py-2">${p.items.length} item(s) • S/N: ${p.serial || '-'}</td>
          <td class="px-3 py-2 text-right font-bold">${fmt(p.total)}</td>
          <td class="px-3 py-2"><span class="px-2 py-0.5 rounded-full text-[10px] ${p.status==='Paid'?'bg-emerald-100 text-emerald-700':'bg-amber-100 text-amber-700'}">${p.status}</span></td>
          <td class="px-3 py-2 text-right space-x-2 text-sm" onclick="event.stopPropagation()">
            <button onclick="openDocDetail('purchase', ${p.id})" title="Open Bill Format" class="text-blue-600 hover:text-blue-800"><i class="fa-solid fa-eye"></i></button>
            <button onclick="openDocBuilder('purchase', '${p.type}', ${p.id})" title="Edit / Modify" class="text-amber-600 hover:text-amber-800"><i class="fa-solid fa-pen-to-square"></i></button>
            <button onclick="shareWhatsApp('purchase', ${p.id})" title="WhatsApp" class="text-emerald-600"><i class="fa-brands fa-whatsapp"></i></button>
          </td>
        </tr>
      `).join('') : `<tr><td colspan="7" class="px-3 py-6 text-center text-slate-400">No ${currentPurchFilter} records found. Click "Create Purchase Doc" to add one.</td></tr>`;
    }

    function buildDocInvoiceHTML(mode, doc) {
      const companyName = db.settings.company || 'AGK Business';
      const companyPhone = db.settings.phone || '';
      const companyGstin = db.settings.gstin || '';
      const headingLabel = mode === 'sale' && doc.type === 'Invoice' ? 'TAX INVOICE' : (doc.type || 'TAX INVOICE').toUpperCase();
      const docNumLabel = mode === 'sale' ? 'Doc#:' : 'Ref#:';
      const refBadgeLabel = mode === 'sale' ? 'PO#' : 'Bill No#';
      const rawTerms = doc.terms || db.settings.terms || '1. Goods once sold will not be taken back.\n2. Warranty as per manufacturer terms.';
      const termsList = rawTerms.split('\n').map(t => t.trim()).filter(Boolean);

      const shipName = doc.shipToName || doc.party || 'Walk-in Customer';
      const shipAddress = doc.shipToAddress || doc.address || '';
      const shipPhone = doc.shipToPhone || doc.mobile || '';

      return `
        <div class="invoice-sheet bg-white text-slate-900 p-4 sm:p-7 rounded-xl border border-slate-200 max-w-4xl mx-auto" style="font-family: system-ui, -apple-system, sans-serif;">
          <div class="flex flex-col sm:flex-row justify-between items-start gap-3 pb-3 border-b-[3px] border-[#0b4f8a]">
            <div class="space-y-0.5 text-xs">
              <div class="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">${companyName}</div>
              <div class="text-slate-700"><span class="font-semibold">Ph:</span> ${companyPhone}</div>
              <div class="text-slate-700"><span class="font-semibold">GSTIN:</span> ${companyGstin}</div>
            </div>
            <div class="sm:text-right space-y-1 text-xs w-full sm:w-auto">
              <div class="text-lg sm:text-xl font-extrabold text-[#165b96] tracking-wide uppercase">${headingLabel}</div>
              <div class="text-slate-800"><span class="text-slate-600">${docNumLabel}</span> <span class="font-bold text-slate-950">${doc.docNo}</span></div>
              ${doc.po && doc.po !== '-' ? `<div><span class="inline-block bg-[#e6f3fa] text-[#0c5d8a] border border-[#9fd4ee] font-bold px-2.5 py-0.5 rounded text-xs">${refBadgeLabel}: ${doc.po}</span></div>` : ''}
              <div class="text-slate-700"><span class="text-slate-500">Date:</span> ${doc.date || ''}</div>
              <div class="text-slate-700"><span class="text-slate-500">Due Date:</span> ${doc.dueDate || doc.date || ''}</div>
            </div>
          </div>

          <div class="grid sm:grid-cols-2 gap-4 my-4 text-xs">
            <div class="border border-slate-200 rounded-lg p-3.5 bg-white">
              <div class="text-[11px] font-bold text-[#165b96] uppercase tracking-wider pb-1.5 mb-2 border-b border-slate-200">BILL TO</div>
              <div class="font-bold text-slate-900 text-sm mb-1">${doc.party || 'Walk-in Customer'}</div>
              ${doc.address ? `<div class="text-slate-700 leading-snug">${doc.address}</div>` : ''}
              ${doc.mobile ? `<div class="text-slate-700 mt-0.5">Phone: ${doc.mobile}</div>` : ''}
              ${doc.gstin ? `<div class="text-slate-600 mt-0.5">GSTIN: ${doc.gstin}</div>` : ''}
            </div>

            <div class="border border-slate-200 rounded-lg p-3.5 bg-white">
              <div class="text-[11px] font-bold text-[#165b96] uppercase tracking-wider pb-1.5 mb-2 border-b border-slate-200">SHIP TO</div>
              <div class="font-bold text-slate-900 text-sm mb-1">${shipName}</div>
              ${shipAddress ? `<div class="text-slate-700 leading-snug">${shipAddress}</div>` : ''}
              ${shipPhone ? `<div class="text-slate-700 mt-0.5">Phone: ${shipPhone}</div>` : ''}
            </div>
          </div>

          <div class="overflow-x-auto mt-3">
            <table class="w-full text-left border-collapse text-xs">
              <thead>
                <tr class="border-b-2 border-slate-300 text-[11px] font-bold text-slate-800 uppercase">
                  <th class="py-2.5 px-2 w-8">#</th>
                  <th class="py-2.5 px-2">ITEM DETAILS</th>
                  <th class="py-2.5 px-2">HSN</th>
                  <th class="py-2.5 px-2 text-left">RATE</th>
                  <th class="py-2.5 px-2 text-left">QTY</th>
                  <th class="py-2.5 px-2 text-left">GST</th>
                  <th class="py-2.5 px-2 text-left">AMOUNT</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-200">
                ${(doc.items || []).map((it, i) => {
                  const qty = Number(it.qty) || 1;
                  const rate = Number(it.price) || 0;
                  const lineBase = qty * rate;
                  const sn = it.serial || doc.serial || '';
                  return `
                    <tr>
                      <td class="py-3 px-2 align-top text-slate-700">${i + 1}</td>
                      <td class="py-3 px-2 align-top">
                        <div class="font-bold text-slate-900 text-[13px]">${it.name}</div>
                        ${sn && sn !== '-' ? `<div class="text-[11px] text-slate-600 mt-0.5">S/N: ${sn}</div>` : ''}
                      </td>
                      <td class="py-3 px-2 align-top text-slate-700">${it.hsn || ''}</td>
                      <td class="py-3 px-2 align-top text-slate-800">${fmt(rate)}</td>
                      <td class="py-3 px-2 align-top text-slate-800">${qty}</td>
                      <td class="py-3 px-2 align-top text-slate-800">${it.gst || 0}%</td>
                      <td class="py-3 px-2 align-top text-slate-900 font-medium">${fmt(lineBase)}</td>
                    </tr>
                  `;
                }).join('')}
              </tbody>
            </table>
          </div>

          <div class="border-t border-slate-300 pt-3 mt-1 flex flex-col items-end space-y-1.5 text-xs">
            <div class="text-slate-700">Taxable Amount: <span class="font-medium text-slate-900">${fmt(doc.taxable)}</span></div>
            <div class="text-slate-700">GST: <span class="font-medium text-slate-900">${fmt(doc.gstAmt)}</span> <span class="text-[11px] text-slate-600">(IGST/CGST/SGST subject to place-of-supply verification)</span></div>
            <div class="text-base sm:text-lg font-extrabold text-[#165b96] pt-1">Total Amount: ${fmt(doc.total)}</div>
          </div>

          <div class="border-b border-slate-300 my-4"></div>
          <div class="border-b border-dashed border-slate-300 my-4"></div>

          <div class="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-6 pt-1 text-xs">
            <div class="space-y-1 text-slate-700">
              <div class="font-semibold text-slate-800 mb-1">Terms &amp; Conditions:</div>
              ${termsList.map(line => `<div class="text-[11px] text-slate-600">${line}</div>`).join('')}
            </div>

            <div class="w-full sm:w-56 sm:text-right flex flex-col sm:items-end justify-between space-y-10">
              <div class="font-semibold text-slate-800 text-xs">For ${companyName}</div>
              <div class="w-44 border-t border-slate-700 pt-1 text-center text-[11px] text-slate-700">Authorized Signatory</div>
            </div>
          </div>
        </div>
      `;
    }

    function openDocDetail(mode, id) {
      const list = mode === 'sale' ? db.sales : db.purchases;
      const doc = list.find(x => x.id === id);
      if (!doc) return;

      showModal(`${doc.type} Details — ${doc.docNo}`, `
        <div class="flex flex-wrap gap-2 pb-2 border-b border-slate-100">
          <button onclick="openDocBuilder('${mode}', '${doc.type}', ${doc.id})" class="bg-amber-500 hover:bg-amber-600 text-white px-3 py-1.5 rounded-lg font-medium flex items-center gap-1">
            <i class="fa-solid fa-pen-to-square"></i> Edit / Modify
          </button>
          <button onclick="printDocById('${mode}', ${doc.id})" class="bg-slate-800 hover:bg-slate-900 text-white px-3 py-1.5 rounded-lg font-medium flex items-center gap-1">
            <i class="fa-solid fa-print"></i> Print / Save A4 PDF
          </button>
          ${mode === 'sale' ? `
            <button onclick="closeModal();switchTab('accounting');openEInvoiceModal(null, ${doc.id});" class="bg-indigo-600 hover:bg-indigo-700 text-white px-3 py-1.5 rounded-lg font-medium flex items-center gap-1">
              <i class="fa-solid fa-file-shield"></i> E-Invoice
            </button>
            <button onclick="closeModal();switchTab('accounting');openEWayModal(null, ${doc.id});" class="bg-teal-600 hover:bg-teal-700 text-white px-3 py-1.5 rounded-lg font-medium flex items-center gap-1">
              <i class="fa-solid fa-truck-fast"></i> E-Way Bill
            </button>
          ` : ''}
          <button onclick="shareWhatsApp('${mode}', ${doc.id})" class="bg-emerald-600 hover:bg-emerald-700 text-white px-3 py-1.5 rounded-lg font-medium flex items-center gap-1">
            <i class="fa-brands fa-whatsapp"></i> WhatsApp
          </button>
          <button onclick="shareEmail('${mode}', ${doc.id})" class="bg-indigo-600 hover:bg-indigo-700 text-white px-3 py-1.5 rounded-lg font-medium flex items-center gap-1">
            <i class="fa-solid fa-envelope"></i> Email
          </button>
          <button onclick="deleteDocById('${mode}', ${doc.id})" class="bg-rose-600 hover:bg-rose-700 text-white px-3 py-1.5 rounded-lg font-medium flex items-center gap-1 ml-auto">
            <i class="fa-solid fa-trash"></i> Delete
          </button>
        </div>
        ${buildDocInvoiceHTML(mode, doc)}
      `);
    }

    function printDocById(mode, id) {
      const list = mode === 'sale' ? db.sales : db.purchases;
      const doc = list.find(x => x.id === id);
      if (!doc) return;
      document.getElementById('printArea').innerHTML = buildDocInvoiceHTML(mode, doc);
      window.print();
    }

    function deleteDocById(mode, id) {
      if (!confirm('Delete this document permanently? (Stock, Serials & Accounting will also auto-sync)')) return;
      const list = mode === 'sale' ? db.sales : db.purchases;
      const doc = list.find(x => x.id === id);
      if (doc) {
        applyStockDelta(mode, doc.type, doc.items, true);
        revertSerialsForDoc(mode, doc);
        db.accounting = db.accounting.filter(a => a.autoRef !== `${mode}-${doc.id}`);
      }
      if (mode === 'sale') db.sales = db.sales.filter(x => x.id !== id);
      else db.purchases = db.purchases.filter(x => x.id !== id);
      closeModal();
      saveDB(`Deleted ${mode} document #${id} & synced stock/serials/accounts`);
    }

    function filterBuilderProducts(mode, query) {
      const q = (query || '').trim().toLowerCase();
      const sel = document.getElementById('addProdSelect');
      if (!sel) return;
      const isSale = mode === 'sale';
      const matches = db.products.filter(p =>
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q) ||
        (p.brand || '').toLowerCase().includes(q)
      );
      sel.innerHTML = matches.length
        ? matches.map(p => `<option value="${p.id}">[${p.sku}] ${p.name} — Stock: ${p.stock} — ${fmt(isSale ? p.sellPrice : p.buyPrice)} (${p.gst}% GST)</option>`).join('')
        : `<option value="">No matching stock item</option>`;
    }

    function openDocBuilder(mode, defaultType, editId = null) {
      editingDocId = editId;
      const isSale = mode === 'sale';
      const existing = editId ? (isSale ? db.sales : db.purchases).find(x => x.id === editId) : null;
      draftItems = existing ? JSON.parse(JSON.stringify(existing.items || [])) : [];

      const types = isSale
        ? ['Invoice', 'Quotation', 'Sales Order', 'Delivery', 'Credit Note', 'Debit Note', 'Sales Return']
        : ['Purchase Bill', 'Purchase Order', 'Purchase Return'];

      const partyOpts = db.parties.map(p => `<option value="${p.name}" ${existing && existing.party === p.name ? 'selected' : ''}>${p.name} (${p.type})</option>`).join('');
      const refLabel = isSale ? 'PO#' : 'Bill No#';
      const refPlaceholder = isSale ? 'PO-4567890' : 'Vendor Bill No';

      showModal(existing ? `Edit ${existing.type} — ${existing.docNo}` : (isSale ? 'Create Sale Document' : 'Create Purchase Document'), `
        <div class="grid grid-cols-2 sm:grid-cols-4 gap-2">
          <div>
            <label class="font-medium block mb-1">Type</label>
            <select id="docType" class="w-full border rounded-lg px-2 py-1.5">
              ${types.map(t => `<option ${(existing ? existing.type : defaultType) === t ? 'selected' : ''}>${t}</option>`).join('')}
            </select>
          </div>
          <div>
            <label class="font-medium block mb-1">Date</label>
            <input id="docDate" type="date" value="${existing ? existing.date : new Date().toISOString().split('T')[0]}" class="w-full border rounded-lg px-2 py-1.5" />
          </div>
          <div>
            <label class="font-medium block mb-1">Due Date</label>
            <input id="docDueDate" type="date" value="${existing ? (existing.dueDate || existing.date) : new Date().toISOString().split('T')[0]}" class="w-full border rounded-lg px-2 py-1.5" />
          </div>
          <div>
            <label class="font-medium block mb-1">Payment Status</label>
            <select id="docStatus" class="w-full border rounded-lg px-2 py-1.5">
              <option ${(existing?.status || 'Paid') === 'Paid' ? 'selected' : ''}>Paid</option>
              <option ${existing?.status === 'Pending' ? 'selected' : ''}>Pending</option>
              <option ${existing?.status === 'Partial' ? 'selected' : ''}>Partial</option>
            </select>
          </div>
          <div>
            <label class="font-medium block mb-1">Party / Walk-in</label>
            <select id="docParty" onchange="fillPartyDetails()" class="w-full border rounded-lg px-2 py-1.5">${partyOpts}</select>
          </div>
          <div>
            <label class="font-medium block mb-1">Phone / Mobile</label>
            <input id="docMobile" value="${existing?.mobile || ''}" class="w-full border rounded-lg px-2 py-1.5" />
          </div>
          <div>
            <label class="font-medium block mb-1">${refLabel}</label>
            <input id="docPO" value="${existing?.po && existing.po !== '-' ? existing.po : ''}" placeholder="${refPlaceholder}" class="w-full border rounded-lg px-2 py-1.5" />
          </div>
          <div>
            <label class="font-medium block mb-1">Default S/N</label>
            <input id="docSerial" value="${existing?.serial && existing.serial !== '-' ? existing.serial : ''}" placeholder="Serial / IMEI" class="w-full border rounded-lg px-2 py-1.5" />
          </div>
          <div class="col-span-2">
            <label class="font-medium block mb-1">BILL TO Address</label>
            <input id="docAddress" value="${existing?.address || ''}" placeholder="Billing address" class="w-full border rounded-lg px-2 py-1.5" />
          </div>
          <div class="col-span-2">
            <label class="font-medium block mb-1">SHIP TO Address</label>
            <input id="docShipAddress" value="${existing?.shipToAddress || existing?.address || ''}" placeholder="Shipping address" class="w-full border rounded-lg px-2 py-1.5" />
          </div>
        </div>

        <div class="border-t pt-3 mt-2 space-y-2">
          <div class="flex flex-wrap gap-2 items-center">
            <input id="builderProdSearch" type="text" placeholder="Search stock item by name, SKU, brand..." oninput="filterBuilderProducts('${mode}', this.value)" class="flex-1 min-w-[170px] border border-blue-300 bg-blue-50/40 rounded-lg px-2.5 py-1.5 outline-none focus:border-blue-600" />
            <select id="addProdSelect" class="flex-1 min-w-[200px] border rounded-lg px-2 py-1.5"></select>
            <button type="button" onclick="addDraftItem('${mode}')" class="bg-slate-800 hover:bg-slate-900 text-white px-3 py-1.5 rounded-lg"><i class="fa-solid fa-plus"></i> Add Stock Item</button>
            <button type="button" onclick="openCameraScanner('draft-${mode}')" class="bg-indigo-600 hover:bg-indigo-700 text-white px-3 py-1.5 rounded-lg"><i class="fa-solid fa-camera"></i> Scan</button>
          </div>

          <div class="bg-blue-50/70 border border-blue-200 rounded-xl p-2.5 space-y-2">
            <div class="text-[11px] font-bold text-blue-900"><i class="fa-solid fa-keyboard mr-1"></i> Manual Item Entry (Item Details, S/N, HSN, Rate, Qty, GST)</div>
            <div class="grid grid-cols-2 sm:grid-cols-7 gap-2">
              <input id="manName" placeholder="Item name *" class="col-span-2 border bg-white rounded-lg px-2 py-1" />
              <input id="manSerial" placeholder="S/N" class="border bg-white rounded-lg px-2 py-1" />
              <input id="manHsn" placeholder="HSN" class="border bg-white rounded-lg px-2 py-1" />
              <input id="manPrice" type="number" min="0" step="0.01" placeholder="Rate ₹ *" class="border bg-white rounded-lg px-2 py-1" />
              <input id="manQty" type="number" min="1" value="1" placeholder="Qty" class="border bg-white rounded-lg px-2 py-1" />
              <div class="flex gap-1">
                <input id="manGst" type="number" min="0" value="18" placeholder="GST%" class="w-full border bg-white rounded-lg px-2 py-1" />
                <button type="button" onclick="addManualDraftItem()" class="bg-blue-600 hover:bg-blue-700 text-white px-2.5 py-1 rounded-lg font-medium shrink-0">Add</button>
              </div>
            </div>
          </div>

          <div id="draftItemsList" class="bg-slate-50 rounded-lg p-2 space-y-1.5 min-h-[54px] text-xs"></div>
        </div>

        <div class="flex items-center justify-between pt-2 border-t font-bold text-sm">
          <span>Total Amount (incl. GST):</span>
          <span id="draftTotal" class="text-blue-900">₹0</span>
        </div>
        <button type="button" onclick="saveDoc('${mode}')" class="w-full bg-blue-600 hover:bg-blue-700 text-white py-2.5 rounded-lg font-semibold">
          ${existing ? 'Update & Sync Stock/Serials/Accounts' : 'Save & Generate Document'}
        </button>
      `);

      filterBuilderProducts(mode, '');
      if (!existing) fillPartyDetails();
      renderDraftItems();
    }

    function fillPartyDetails() {
      const name = document.getElementById('docParty').value;
      const p = db.parties.find(x => x.name === name);
      if (p) {
        document.getElementById('docMobile').value = p.mobile || '';
        document.getElementById('docAddress').value = p.address || '';
        document.getElementById('docShipAddress').value = p.shipAddress || p.address || '';
      }
    }

    function addDraftItem(mode, productId = null) {
      const id = productId || Number(document.getElementById('addProdSelect').value);
      if (!id) return alert('Please select a valid stock item.');
      const prod = db.products.find(p => p.id === id);
      if (!prod) return;
      draftItems.push({
        id: prod.id,
        name: prod.name,
        serial: document.getElementById('docSerial')?.value || '',
        hsn: prod.hsn || '',
        qty: 1,
        price: mode === 'sale' ? prod.sellPrice : prod.buyPrice,
        gst: prod.gst
      });
      renderDraftItems();
    }

    function addManualDraftItem() {
      const name = (document.getElementById('manName').value || '').trim();
      const serial = (document.getElementById('manSerial').value || '').trim();
      const hsn = (document.getElementById('manHsn').value || '').trim();
      const price = Number(document.getElementById('manPrice').value) || 0;
      const qty = Math.max(1, Number(document.getElementById('manQty').value) || 1);
      const gst = Number(document.getElementById('manGst').value) || 0;
      if (!name) return alert('Please enter an item name.');

      draftItems.push({ id: null, name, serial, hsn, qty, price, gst });
      document.getElementById('manName').value = '';
      document.getElementById('manSerial').value = '';
      document.getElementById('manPrice').value = '';
      document.getElementById('manQty').value = '1';
      renderDraftItems();
    }

    function renderDraftItems() {
      const box = document.getElementById('draftItemsList');
      if (!box) return;
      let total = 0;
      box.innerHTML = draftItems.length ? draftItems.map((it, idx) => {
        const qty = Number(it.qty) || 1;
        const rate = Number(it.price) || 0;
        const gst = Number(it.gst) || 0;
        const line = qty * rate * (1 + gst / 100);
        total += line;

        const prod = it.id ? db.products.find(p => p.id === it.id) : null;
        const inStockSerials = (prod && Array.isArray(prod.serials))
          ? prod.serials.filter(s => s.status !== 'Sold').map(s => s.serial)
          : [];
        const dlId = `sn-list-${idx}`;

        return `
          <div class="flex flex-wrap items-center justify-between gap-2 bg-white px-2.5 py-1.5 rounded border">
            <div class="flex-1 min-w-[160px]">
              <div class="font-semibold text-slate-900">${it.name} <span class="text-[10px] text-slate-500">(${gst}% GST)</span></div>
              <div class="flex flex-wrap gap-2 mt-1">
                <input type="text" list="${dlId}" placeholder="S/N (comma separated)" value="${it.serial || ''}" onchange="draftItems[${idx}].serial=this.value" class="w-40 border rounded px-1.5 py-0.5 text-[11px] font-mono" />
                <datalist id="${dlId}">
                  ${inStockSerials.map(sn => `<option value="${sn}"></option>`).join('')}
                </datalist>
                <input type="text" placeholder="HSN" value="${it.hsn || ''}" onchange="draftItems[${idx}].hsn=this.value" class="w-16 border rounded px-1.5 py-0.5 text-[11px]" />
              </div>
              ${inStockSerials.length ? `<div class="text-[10px] text-emerald-700 mt-0.5">In Stock S/N: ${inStockSerials.slice(0, 4).join(', ')}${inStockSerials.length > 4 ? '...' : ''}</div>` : ''}
            </div>
            <div class="flex items-center gap-1">
              <span class="text-[10px] text-slate-400">Rate:</span>
              <input type="number" min="0" step="0.01" value="${rate}" onchange="draftItems[${idx}].price=Number(this.value)||0;renderDraftItems()" class="w-20 border rounded px-1 py-0.5 text-right" />
              <span class="text-[10px] text-slate-400">Qty:</span>
              <input type="number" min="1" value="${qty}" onchange="draftItems[${idx}].qty=Math.max(1,Number(this.value)||1);renderDraftItems()" class="w-12 border rounded px-1 py-0.5 text-center" />
            </div>
            <span class="font-semibold w-20 text-right">${fmt(line)}</span>
            <button type="button" onclick="draftItems.splice(${idx},1);renderDraftItems()" class="text-rose-500 hover:text-rose-700"><i class="fa-solid fa-xmark"></i></button>
          </div>
        `;
      }).join('') : '<p class="text-slate-400 text-center py-2">No items added yet. Search stock item, scan barcode, or add manual item above.</p>';
      document.getElementById('draftTotal').textContent = fmt(total);
    }

    function getDocPrefix(mode, type) {
      if (mode === 'sale') {
        const map = { 'Invoice': db.settings.prefix || 'INV-', 'Quotation': 'QTN-', 'Sales Order': 'SO-', 'Delivery': 'DEL-', 'Credit Note': 'CN-', 'Debit Note': 'DN-', 'Sales Return': 'SR-' };
        return map[type] || 'INV-';
      } else {
        const map = { 'Purchase Bill': 'PB-2026-', 'Purchase Order': 'PO-2026-', 'Purchase Return': 'PR-2026-' };
        return map[type] || 'PB-2026-';
      }
    }

    function saveDoc(mode) {
      if (!draftItems.length) return alert('Add at least one item.');
      const type = document.getElementById('docType').value;
      const date = document.getElementById('docDate').value;
      const dueDate = document.getElementById('docDueDate').value || date;
      const status = document.getElementById('docStatus').value;
      const party = document.getElementById('docParty').value;
      const mobile = document.getElementById('docMobile').value;
      const po = document.getElementById('docPO').value || '-';
      const serial = document.getElementById('docSerial').value || (draftItems[0]?.serial || '-');
      const address = document.getElementById('docAddress').value || '';
      const shipToAddress = document.getElementById('docShipAddress').value || address;
      const partyObj = db.parties.find(p => p.name === party);

      const list = mode === 'sale' ? db.sales : db.purchases;
      const existingDoc = editingDocId ? list.find(x => x.id === editingDocId) : null;

      const serialErr = validateSerialsBeforeSave(mode, type, draftItems, serial, existingDoc ? existingDoc.docNo : null);
      if (serialErr) {
        alert(serialErr);
        return;
      }

      let taxable = 0, gstAmt = 0;
      draftItems.forEach(it => {
        const t = (Number(it.qty) || 1) * (Number(it.price) || 0);
        taxable += t;
        gstAmt += t * ((Number(it.gst) || 0) / 100);
      });

      if (editingDocId) {
        const idx = list.findIndex(x => x.id === editingDocId);
        if (idx !== -1) {
          applyStockDelta(mode, list[idx].type, list[idx].items, true);
          revertSerialsForDoc(mode, list[idx]);

          list[idx] = {
            ...list[idx],
            type, date, dueDate, status, party, mobile,
            email: partyObj?.email || list[idx].email || '',
            gstin: partyObj?.gstin || list[idx].gstin || '',
            po, serial, address,
            shipToName: party,
            shipToAddress,
            shipToPhone: mobile,
            items: JSON.parse(JSON.stringify(draftItems)),
            taxable, gstAmt, total: taxable + gstAmt
          };
          applyStockDelta(mode, type, list[idx].items, false);
          syncSerialsForDoc(mode, list[idx]);
          syncAccountingForDoc(mode, list[idx]);
          const updatedId = list[idx].id;
          const updatedNo = list[idx].docNo;
          editingDocId = null;
          saveDB(`Updated ${type} ${updatedNo} & synced stock/serials/accounts`);
          openDocDetail(mode, updatedId);
          return;
        }
      }

      const prefix = getDocPrefix(mode, type);
      const nextNum = String(list.length + 1).padStart(5, '0');
      const doc = {
        id: Date.now(),
        docNo: prefix + nextNum,
        type, date, dueDate, status, party, mobile,
        email: partyObj?.email || '',
        gstin: partyObj?.gstin || '',
        po, serial, address,
        shipToName: party,
        shipToAddress,
        shipToPhone: mobile,
        items: JSON.parse(JSON.stringify(draftItems)),
        taxable, gstAmt, total: taxable + gstAmt
      };

      list.unshift(doc);
      applyStockDelta(mode, type, doc.items, false);
      syncSerialsForDoc(mode, doc);
      syncAccountingForDoc(mode, doc);
      saveDB(`Created ${type} ${doc.docNo} (${fmt(doc.total)}) & synced stock/serials/accounts`);
      openDocDetail(mode, doc.id);
    }

    function shareWhatsApp(mode, id) {
      const doc = (mode === 'sale' ? db.sales : db.purchases).find(x => x.id === id);
      if (!doc) return;
      const msg = encodeURIComponent(`Hello ${doc.party},\n${doc.type} #${doc.docNo}\nDate: ${doc.date}\nTotal Amount: ${fmt(doc.total)}\nThank you — ${db.settings.company || 'AGK Business'}`);
      window.open(`https://wa.me/${(doc.mobile || '').replace(/\D/g, '')}?text=${msg}`, '_blank');
    }

    function shareEmail(mode, id) {
      const doc = (mode === 'sale' ? db.sales : db.purchases).find(x => x.id === id);
      if (!doc) return;
      window.location.href = `mailto:${doc.email || ''}?subject=${encodeURIComponent(doc.type + ' ' + doc.docNo)}&body=${encodeURIComponent('Total Amount: ' + fmt(doc.total))}`;
    }

    // 5. CRM & AMC
    function renderCRM() {
      document.getElementById('leadsTable').innerHTML = db.leads.map(l => `
        <tr class="hover:bg-slate-50">
          <td class="px-3 py-2"><div class="font-medium">${l.name}</div><div class="text-slate-400">${l.mobile || '-'}</div></td>
          <td class="px-3 py-2">${l.followup || '-'}</td>
          <td class="px-3 py-2"><span class="px-2 py-0.5 rounded-full text-[10px] bg-blue-100 text-blue-700">${l.stage}</span></td>
          <td class="px-3 py-2 text-right space-x-2">
            <button onclick="openLeadModal(${l.id})" class="text-blue-600"><i class="fa-solid fa-pen-to-square"></i></button>
            <button onclick="deleteLead(${l.id})" class="text-rose-600"><i class="fa-solid fa-trash"></i></button>
            <a href="https://wa.me/${(l.mobile || '').replace(/\D/g, '')}" target="_blank" class="text-emerald-600 text-sm"><i class="fa-brands fa-whatsapp"></i></a>
          </td>
        </tr>
      `).join('');
      document.getElementById('amcTable').innerHTML = db.amcs.map(a => `
        <tr class="hover:bg-slate-50">
          <td class="px-3 py-2"><div class="font-medium">${a.customer}</div><div class="text-slate-400">${a.contract}</div></td>
          <td class="px-3 py-2 text-amber-700 font-medium">${a.expiry}</td>
          <td class="px-3 py-2 text-right">${fmt(a.value)}</td>
          <td class="px-3 py-2 text-right space-x-2">
            <button onclick="openAmcModal(${a.id})" class="text-blue-600"><i class="fa-solid fa-pen-to-square"></i></button>
            <button onclick="deleteAmc(${a.id})" class="text-rose-600"><i class="fa-solid fa-trash"></i></button>
            <a href="https://wa.me/?text=${encodeURIComponent('Reminder: AMC ' + a.contract + ' expires on ' + a.expiry)}" target="_blank" class="text-emerald-600 text-sm"><i class="fa-brands fa-whatsapp"></i></a>
          </td>
        </tr>
      `).join('');
    }
    function openLeadModal(id = null) {
      const l = id ? db.leads.find(x => x.id === id) : { name: '', mobile: '', followup: new Date().toISOString().split('T')[0], stage: 'New', notes: '' };
      showModal(id ? 'Edit Lead' : 'Add New Lead', `
        <div class="grid sm:grid-cols-2 gap-3 text-xs">
          <div><label class="font-medium block mb-1">Lead Name *</label><input id="ldName" value="${l.name}" class="w-full border rounded-lg px-2.5 py-2" /></div>
          <div><label class="font-medium block mb-1">Mobile / WhatsApp</label><input id="ldMobile" value="${l.mobile || ''}" class="w-full border rounded-lg px-2.5 py-2" /></div>
          <div><label class="font-medium block mb-1">Follow-up Date</label><input id="ldDate" type="date" value="${l.followup || ''}" class="w-full border rounded-lg px-2.5 py-2" /></div>
          <div><label class="font-medium block mb-1">Stage</label>
            <select id="ldStage" class="w-full border rounded-lg px-2.5 py-2">
              ${['New', 'Contacted', 'Proposal Sent', 'Negotiation', 'Won', 'Lost'].map(s => `<option ${l.stage === s ? 'selected' : ''}>${s}</option>`).join('')}
            </select>
          </div>
          <div class="sm:col-span-2"><label class="font-medium block mb-1">Requirement / Notes</label><textarea id="ldNotes" rows="2" class="w-full border rounded-lg px-2.5 py-2">${l.notes || ''}</textarea></div>
        </div>
        <button onclick="saveLead(${id || 'null'})" class="w-full bg-blue-600 text-white py-2 rounded-lg font-semibold mt-2">${id ? 'Update Lead' : 'Save Lead'}</button>
      `);
    }
    function saveLead(id) {
      const name = (document.getElementById('ldName').value || '').trim();
      if (!name) return alert('Lead name is required.');
      const obj = { id: id || Date.now(), name, mobile: document.getElementById('ldMobile').value.trim(), followup: document.getElementById('ldDate').value, stage: document.getElementById('ldStage').value, notes: document.getElementById('ldNotes').value.trim() };
      if (id) { const idx = db.leads.findIndex(x => x.id === id); if (idx !== -1) db.leads[idx] = obj; }
      else db.leads.unshift(obj);
      closeModal();
      saveDB(`Saved lead: ${name}`);
    }
    function deleteLead(id) { if (!confirm('Delete this lead?')) return; db.leads = db.leads.filter(x => x.id !== id); saveDB('Deleted a lead'); }

    function openAmcModal(id = null) {
      const a = id ? db.amcs.find(x => x.id === id) : { customer: '', contract: 'AMC-' + Math.floor(100+Math.random()*900), start: new Date().toISOString().split('T')[0], expiry: '2027-12-31', value: 0, notes: '' };
      showModal(id ? 'Edit AMC Contract' : 'Add AMC Contract', `
        <div class="grid sm:grid-cols-2 gap-3 text-xs">
          <div><label class="font-medium block mb-1">Customer Name *</label><input id="amcCust" value="${a.customer}" class="w-full border rounded-lg px-2.5 py-2" /></div>
          <div><label class="font-medium block mb-1">Contract #</label><input id="amcNo" value="${a.contract}" class="w-full border rounded-lg px-2.5 py-2" /></div>
          <div><label class="font-medium block mb-1">Start Date</label><input id="amcStart" type="date" value="${a.start || ''}" class="w-full border rounded-lg px-2.5 py-2" /></div>
          <div><label class="font-medium block mb-1">Expiry Date</label><input id="amcExp" type="date" value="${a.expiry}" class="w-full border rounded-lg px-2.5 py-2" /></div>
          <div><label class="font-medium block mb-1">Contract Value (₹)</label><input id="amcVal" type="number" value="${a.value}" class="w-full border rounded-lg px-2.5 py-2" /></div>
          <div><label class="font-medium block mb-1">Scope / Notes</label><input id="amcNotes" value="${a.notes || ''}" class="w-full border rounded-lg px-2.5 py-2" /></div>
        </div>
        <button onclick="saveAmc(${id || 'null'})" class="w-full bg-emerald-600 text-white py-2 rounded-lg font-semibold mt-2">${id ? 'Update AMC' : 'Save AMC'}</button>
      `);
    }
    function saveAmc(id) {
      const customer = (document.getElementById('amcCust').value || '').trim();
      if (!customer) return alert('Customer name is required.');
      const obj = { id: id || Date.now(), customer, contract: document.getElementById('amcNo').value.trim(), start: document.getElementById('amcStart').value, expiry: document.getElementById('amcExp').value, value: Number(document.getElementById('amcVal').value) || 0, notes: document.getElementById('amcNotes').value.trim() };
      if (id) { const idx = db.amcs.findIndex(x => x.id === id); if (idx !== -1) db.amcs[idx] = obj; }
      else db.amcs.unshift(obj);
      closeModal();
      saveDB(`Saved AMC for ${customer}`);
    }
    function deleteAmc(id) { if (!confirm('Delete this AMC?')) return; db.amcs = db.amcs.filter(x => x.id !== id); saveDB('Deleted an AMC'); }

    // 6. ACCOUNTING + E-INVOICE & E-WAY BILL
    function renderAccounting() {
      const f = document.getElementById('accTypeFilter').value;
      const rows = db.accounting.filter(a => !f || a.book === f);
      const totalIn = db.accounting.reduce((a, b) => a + b.credit, 0);
      const totalOut = db.accounting.reduce((a, b) => a + b.debit, 0);
      document.getElementById('accSummaryCards').innerHTML = `
        <div class="bg-white p-3 rounded-xl border shadow-sm"><div class="text-[11px] text-slate-500">Total Receipts (In)</div><div class="font-bold text-emerald-600 text-lg">${fmt(totalIn)}</div></div>
        <div class="bg-white p-3 rounded-xl border shadow-sm"><div class="text-[11px] text-slate-500">Total Payments (Out)</div><div class="font-bold text-rose-600 text-lg">${fmt(totalOut)}</div></div>
        <div class="bg-white p-3 rounded-xl border shadow-sm"><div class="text-[11px] text-slate-500">Net Cash/Bank</div><div class="font-bold text-blue-600 text-lg">${fmt(totalIn - totalOut)}</div></div>
        <div class="bg-white p-3 rounded-xl border shadow-sm"><div class="text-[11px] text-slate-500">E-Docs Generated</div><div class="font-bold text-indigo-700 text-lg">${db.eCompliance.length}</div></div>
      `;
      renderEComplianceTable();
      document.getElementById('accTable').innerHTML = rows.map(a => `
        <tr class="hover:bg-slate-50">
          <td class="px-3 py-2">${a.date}</td>
          <td class="px-3 py-2 font-medium">${a.book}</td>
          <td class="px-3 py-2">${a.ledger} ${a.autoRef ? '<span class="ml-1 px-1.5 py-0.5 rounded text-[9px] bg-blue-50 text-blue-600">Synced</span>' : ''}</td>
          <td class="px-3 py-2">${a.mode}</td>
          <td class="px-3 py-2 text-right text-rose-600">${a.debit ? fmt(a.debit) : '-'}</td>
          <td class="px-3 py-2 text-right text-emerald-600">${a.credit ? fmt(a.credit) : '-'}</td>
          <td class="px-3 py-2 text-right">${a.autoRef ? '<span class="text-[10px] text-slate-400">Auto</span>' : `<button onclick="deleteAccEntry(${a.id})" class="text-rose-500"><i class="fa-solid fa-trash"></i></button>`}</td>
        </tr>
      `).join('');
    }

    function renderEComplianceTable() {
      const box = document.getElementById('eComplianceTable');
      if (!box) return;
      if (!db.eCompliance.length) {
        box.innerHTML = `<tr><td colspan="7" class="px-3 py-5 text-center text-slate-400">Abhi koi E-Invoice ya E-Way Bill generate nahi hua. Upar buttons se create karein.</td></tr>`;
        return;
      }
      box.innerHTML = db.eCompliance.map(rec => {
        const isEinv = rec.kind === 'E-Invoice';
        const codeLabel = isEinv ? (rec.irn ? rec.irn.slice(0, 18) + '...' : '-') : (rec.ewbNo || '-');
        const transportInfo = isEinv
          ? `Ack: ${rec.ackNo || '-'} • ${rec.supplyType || 'B2B'}`
          : `${rec.vehicleNo || '-'} • ${rec.mode || 'Road'} • ${rec.distanceKm || 0} km`;
        return `
          <tr class="hover:bg-slate-50">
            <td class="px-3 py-2"><span class="px-2 py-0.5 rounded-full text-[10px] font-semibold ${isEinv ? 'bg-indigo-100 text-indigo-800' : 'bg-emerald-100 text-emerald-800'}">${rec.kind}</span><div class="text-[10px] text-slate-400 mt-0.5">${rec.date}</div></td>
            <td class="px-3 py-2"><div class="font-semibold text-slate-900">${rec.docNo}</div><div class="text-[10px] text-slate-500">${rec.party}</div></td>
            <td class="px-3 py-2 font-mono text-[11px] text-slate-700" title="${rec.irn || rec.ewbNo || ''}">${codeLabel}</td>
            <td class="px-3 py-2 text-[11px] text-slate-600">${transportInfo}</td>
            <td class="px-3 py-2 text-right font-bold">${fmt(rec.total)}</td>
            <td class="px-3 py-2"><span class="px-2 py-0.5 rounded-full text-[10px] bg-blue-50 text-blue-700 border border-blue-200">${rec.status}</span></td>
            <td class="px-3 py-2 text-right space-x-2">
              <button onclick="downloadEComplianceJSON(${rec.id})" title="Download NIC JSON" class="text-indigo-600 hover:underline"><i class="fa-solid fa-file-code"></i></button>
              <button onclick="printECompliance(${rec.id})" title="Print Summary" class="text-slate-700 hover:underline"><i class="fa-solid fa-print"></i></button>
              <button onclick="${isEinv ? `openEInvoiceModal(${rec.id})` : `openEWayModal(${rec.id})`}" title="Edit" class="text-amber-600 hover:underline"><i class="fa-solid fa-pen"></i></button>
              <button onclick="deleteECompliance(${rec.id})" title="Delete" class="text-rose-600 hover:underline"><i class="fa-solid fa-trash"></i></button>
            </td>
          </tr>
        `;
      }).join('');
    }

    function generatePseudoIRN(seedStr) {
      let h1 = 0x811c9dc5, h2 = 0x01000193;
      for (let i = 0; i < seedStr.length; i++) {
        const c = seedStr.charCodeAt(i);
        h1 = Math.imul(h1 ^ c, 0x01000193) >>> 0;
        h2 = Math.imul(h2 ^ (c + i), 0x85ebca6b) >>> 0;
      }
      const part = (h1.toString(16).padStart(8, '0') + h2.toString(16).padStart(8, '0')).repeat(4).slice(0, 64);
      return part;
    }

    function openEInvoiceModal(editId = null, prefillSaleId = null) {
      const existing = editId ? db.eCompliance.find(x => x.id === editId) : null;
      const preSale = prefillSaleId ? db.sales.find(s => s.id === prefillSaleId) : null;
      const saleOpts = db.sales.map(s => {
        const selected = (existing?.docNo === s.docNo) || (preSale?.docNo === s.docNo);
        return `<option value="${s.docNo}" ${selected ? 'selected' : ''}>${s.docNo} — ${s.party} (${fmt(s.total)})</option>`;
      }).join('');

      showModal(existing ? `Edit E-Invoice — ${existing.docNo}` : 'Create E-Invoice (IRN / NIC JSON)', `
        <div class="space-y-3 text-xs">
          <div class="grid sm:grid-cols-2 gap-3">
            <div>
              <label class="font-medium block mb-1">Select Sale Invoice *</label>
              <select id="einvDocSelect" onchange="syncEInvoiceFromSale()" class="w-full border rounded-lg px-2.5 py-2">
                ${saleOpts || '<option value="">No sale invoice found</option>'}
              </select>
            </div>
            <div>
              <label class="font-medium block mb-1">Supply Type</label>
              <select id="einvSupplyType" class="w-full border rounded-lg px-2.5 py-2">
                ${['B2B', 'SEZWP', 'SEZWOP', 'EXPWP', 'EXPWOP', 'DEXP'].map(t => `<option ${(existing?.supplyType || 'B2B') === t ? 'selected' : ''}>${t}</option>`).join('')}
              </select>
            </div>
            <div><label class="font-medium block mb-1">Invoice Date</label><input id="einvDate" type="date" value="${existing?.date || preSale?.date || new Date().toISOString().split('T')[0]}" class="w-full border rounded-lg px-2.5 py-2" /></div>
            <div><label class="font-medium block mb-1">Buyer GSTIN</label><input id="einvGstin" value="${existing?.buyerGstin || preSale?.gstin || 'URP'}" placeholder="URP for unregistered" class="w-full border rounded-lg px-2.5 py-2 uppercase" /></div>
            <div><label class="font-medium block mb-1">Ack No.</label><input id="einvAckNo" value="${existing?.ackNo || ''}" placeholder="Auto-generated if blank" class="w-full border rounded-lg px-2.5 py-2 font-mono" /></div>
            <div><label class="font-medium block mb-1">Status</label>
              <select id="einvStatus" class="w-full border rounded-lg px-2.5 py-2">
                ${['Draft JSON', 'IRN Generated', 'Uploaded to GSP', 'Cancelled'].map(st => `<option ${(existing?.status || 'IRN Generated') === st ? 'selected' : ''}>${st}</option>`).join('')}
              </select>
            </div>
            <div class="sm:col-span-2"><label class="font-medium block mb-1">IRN (64-char hash)</label><input id="einvIrn" value="${existing?.irn || ''}" placeholder="Auto-generated on save if blank" class="w-full border rounded-lg px-2.5 py-2 font-mono text-[11px]" /></div>
          </div>
          <div class="flex flex-wrap gap-2 pt-2">
            <button onclick="saveEInvoice(${editId || 'null'})" class="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white py-2.5 rounded-lg font-semibold">
              <i class="fa-solid fa-floppy-disk mr-1"></i> ${existing ? 'Update E-Invoice' : 'Generate & Save E-Invoice'}
            </button>
            <button onclick="saveEInvoice(${editId || 'null'}, true)" class="bg-slate-800 hover:bg-slate-900 text-white px-4 py-2.5 rounded-lg font-semibold">
              <i class="fa-solid fa-download mr-1"></i> Save &amp; JSON
            </button>
          </div>
        </div>
      `);
      if (!existing && !preSale) syncEInvoiceFromSale();
    }

    function syncEInvoiceFromSale() {
      const docNo = document.getElementById('einvDocSelect')?.value;
      const sale = db.sales.find(s => s.docNo === docNo);
      if (!sale) return;
      document.getElementById('einvDate').value = sale.date || new Date().toISOString().split('T')[0];
      document.getElementById('einvGstin').value = sale.gstin || 'URP';
    }

    function saveEInvoice(editId = null, downloadAfter = false) {
      const docNo = document.getElementById('einvDocSelect')?.value;
      const sale = db.sales.find(s => s.docNo === docNo);
      if (!sale) return alert('Kripya pehle ek valid Sale Invoice chunein.');

      const date = document.getElementById('einvDate').value || sale.date;
      const buyerGstin = (document.getElementById('einvGstin').value || 'URP').trim().toUpperCase();
      const supplyType = document.getElementById('einvSupplyType').value;
      const status = document.getElementById('einvStatus').value;
      const ackNo = (document.getElementById('einvAckNo').value || '').trim() || String(Math.floor(100000000000 + Math.random() * 899999999999));
      const irn = (document.getElementById('einvIrn').value || '').trim() || generatePseudoIRN(`${db.settings.gstin || 'SELLER'}|${sale.docNo}|${date}|${sale.total}`);

      const record = {
        id: editId || Date.now(),
        kind: 'E-Invoice',
        docNo: sale.docNo,
        party: sale.party,
        buyerGstin,
        sellerGstin: db.settings.gstin || 'URP',
        supplyType,
        date,
        ackNo,
        irn,
        taxable: sale.taxable || 0,
        gstAmt: sale.gstAmt || 0,
        total: sale.total || 0,
        status
      };

      if (editId) {
        const idx = db.eCompliance.findIndex(x => x.id === editId);
        if (idx !== -1) db.eCompliance[idx] = record;
      } else {
        db.eCompliance.unshift(record);
      }

      closeModal();
      saveDB(`Saved ${record.kind} for ${record.docNo}`);
      if (downloadAfter) downloadEComplianceJSON(record.id);
    }

    function openEWayModal(editId = null, prefillSaleId = null) {
      const existing = editId ? db.eCompliance.find(x => x.id === editId) : null;
      const preSale = prefillSaleId ? db.sales.find(s => s.id === prefillSaleId) : null;
      const saleOpts = db.sales.map(s => {
        const selected = (existing?.docNo === s.docNo) || (preSale?.docNo === s.docNo);
        return `<option value="${s.docNo}" ${selected ? 'selected' : ''}>${s.docNo} — ${s.party} (${fmt(s.total)})</option>`;
      }).join('');

      showModal(existing ? `Edit E-Way Bill — ${existing.docNo}` : 'Create E-Way Bill (Part-A & Part-B)', `
        <div class="space-y-3 text-xs">
          <div class="grid sm:grid-cols-2 gap-3">
            <div>
              <label class="font-medium block mb-1">Select Sale Invoice *</label>
              <select id="ewbDocSelect" onchange="syncEWayFromSale()" class="w-full border rounded-lg px-2.5 py-2">
                ${saleOpts || '<option value="">No sale invoice found</option>'}
              </select>
            </div>
            <div>
              <label class="font-medium block mb-1">Transport Mode</label>
              <select id="ewbMode" class="w-full border rounded-lg px-2.5 py-2">
                ${['Road', 'Rail', 'Air', 'Ship'].map(m => `<option ${(existing?.mode || 'Road') === m ? 'selected' : ''}>${m}</option>`).join('')}
              </select>
            </div>
            <div><label class="font-medium block mb-1">Vehicle Number</label><input id="ewbVehicle" value="${existing?.vehicleNo || ''}" placeholder="e.g. HR55AN1234" class="w-full border rounded-lg px-2.5 py-2 uppercase font-mono" /></div>
            <div><label class="font-medium block mb-1">Approx. Distance (KM) *</label><input id="ewbDist" type="number" min="1" value="${existing?.distanceKm || 25}" class="w-full border rounded-lg px-2.5 py-2" /></div>
            <div><label class="font-medium block mb-1">Transporter Name</label><input id="ewbTransName" value="${existing?.transporterName || ''}" placeholder="Transport agency" class="w-full border rounded-lg px-2.5 py-2" /></div>
            <div><label class="font-medium block mb-1">Transporter GSTIN / ID</label><input id="ewbTransId" value="${existing?.transporterId || ''}" placeholder="15-digit GSTIN" class="w-full border rounded-lg px-2.5 py-2 uppercase font-mono" /></div>
            <div><label class="font-medium block mb-1">E-Way Bill No.</label><input id="ewbNo" value="${existing?.ewbNo || ''}" placeholder="Auto-generated if blank" class="w-full border rounded-lg px-2.5 py-2 font-mono" /></div>
            <div><label class="font-medium block mb-1">Status</label>
              <select id="ewbStatus" class="w-full border rounded-lg px-2.5 py-2">
                ${['Draft JSON', 'Generated', 'In Transit', 'Extended', 'Cancelled'].map(st => `<option ${(existing?.status || 'Generated') === st ? 'selected' : ''}>${st}</option>`).join('')}
              </select>
            </div>
          </div>
          <div class="flex flex-wrap gap-2 pt-2">
            <button onclick="saveEWay(${editId || 'null'})" class="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white py-2.5 rounded-lg font-semibold">
              <i class="fa-solid fa-truck-fast mr-1"></i> ${existing ? 'Update E-Way Bill' : 'Generate & Save E-Way Bill'}
            </button>
            <button onclick="saveEWay(${editId || 'null'}, true)" class="bg-slate-800 hover:bg-slate-900 text-white px-4 py-2.5 rounded-lg font-semibold">
              <i class="fa-solid fa-download mr-1"></i> Save &amp; JSON
            </button>
          </div>
        </div>
      `);
    }

    function syncEWayFromSale() {
      const docNo = document.getElementById('ewbDocSelect')?.value;
      const sale = db.sales.find(s => s.docNo === docNo);
      if (!sale) return;
    }

    function saveEWay(editId = null, downloadAfter = false) {
      const docNo = document.getElementById('ewbDocSelect')?.value;
      const sale = db.sales.find(s => s.docNo === docNo);
      if (!sale) return alert('Kripya pehle ek valid Sale Invoice chunein.');

      const mode = document.getElementById('ewbMode').value;
      const vehicleNo = (document.getElementById('ewbVehicle').value || '').trim().toUpperCase();
      const distanceKm = Math.max(1, Number(document.getElementById('ewbDist').value) || 1);
      const transporterName = (document.getElementById('ewbTransName').value || '').trim();
      const transporterId = (document.getElementById('ewbTransId').value || '').trim().toUpperCase();
      const status = document.getElementById('ewbStatus').value;
      const ewbNo = (document.getElementById('ewbNo').value || '').trim() || String(Math.floor(100000000000 + Math.random() * 899999999999));

      const record = {
        id: editId || Date.now(),
        kind: 'E-Way Bill',
        docNo: sale.docNo,
        party: sale.party,
        buyerGstin: sale.gstin || 'URP',
        sellerGstin: db.settings.gstin || 'URP',
        date: sale.date || new Date().toISOString().split('T')[0],
        mode,
        vehicleNo,
        distanceKm,
        transporterName,
        transporterId,
        ewbNo,
        taxable: sale.taxable || 0,
        gstAmt: sale.gstAmt || 0,
        total: sale.total || 0,
        status
      };

      if (editId) {
        const idx = db.eCompliance.findIndex(x => x.id === editId);
        if (idx !== -1) db.eCompliance[idx] = record;
      } else {
        db.eCompliance.unshift(record);
      }

      closeModal();
      saveDB(`Saved ${record.kind} for ${record.docNo}`);
      if (downloadAfter) downloadEComplianceJSON(record.id);
    }

    function downloadEComplianceJSON(id) {
      const rec = db.eCompliance.find(x => x.id === id);
      if (!rec) return;
      const sale = db.sales.find(s => s.docNo === rec.docNo);
      const payload = rec.kind === 'E-Invoice'
        ? {
            version: '1.1',
            TranDtls: { SupTyp: rec.supplyType || 'B2B' },
            DocDtls: { Typ: 'INV', No: rec.docNo, Dt: rec.date },
            SellerDtls: { Gstin: rec.sellerGstin, LglNm: db.settings.company },
            BuyerDtls: { Gstin: rec.buyerGstin, LglNm: rec.party },
            ValDtls: { AssVal: rec.taxable, TaxVal: rec.gstAmt, TotInvVal: rec.total },
            ComplianceRef: { IRN: rec.irn, AckNo: rec.ackNo, Status: rec.status },
            ItemList: (sale?.items || []).map((it, i) => ({ SlNo: i + 1, PrdDesc: it.name, HsnCd: it.hsn || '', Qty: it.qty, UnitPrice: it.price, GstRt: it.gst || 0 }))
          }
        : {
            version: '1.0.0421',
            billLists: [{
              userGstin: rec.sellerGstin,
              supplyType: 'O',
              subSupplyType: '1',
              docType: 'INV',
              docNo: rec.docNo,
              docDate: rec.date,
              toGstin: rec.buyerGstin,
              toTrdName: rec.party,
              transMode: rec.mode === 'Rail' ? '2' : rec.mode === 'Air' ? '3' : rec.mode === 'Ship' ? '4' : '1',
              transDistance: String(rec.distanceKm || 1),
              transporterName: rec.transporterName || '',
              transporterId: rec.transporterId || '',
              vehicleNo: rec.vehicleNo || '',
              ewbNo: rec.ewbNo,
              totalValue: rec.taxable,
              cgstValue: Number(((rec.gstAmt || 0) / 2).toFixed(2)),
              sgstValue: Number(((rec.gstAmt || 0) / 2).toFixed(2)),
              status: rec.status
            }]
          };
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
      triggerDownloadBlob(blob, `${rec.kind.toLowerCase().replace(/\s+/g, '-')}-${rec.docNo}.json`);
    }

    function printECompliance(id) {
      const rec = db.eCompliance.find(x => x.id === id);
      if (!rec) return;
      document.getElementById('printArea').innerHTML = `
        <div class="invoice-sheet bg-white text-slate-900 p-6 border border-slate-300 max-w-3xl mx-auto text-xs space-y-3">
          <div class="flex justify-between border-b-2 border-slate-800 pb-2">
            <div><div class="text-xl font-extrabold">${rec.kind.toUpperCase()} SUMMARY</div><div class="text-slate-600">${db.settings.company} • GSTIN: ${rec.sellerGstin || '-'}</div></div>
            <div class="text-right"><div><b>Doc #:</b> ${rec.docNo}</div><div><b>Date:</b> ${rec.date}</div><div><b>Status:</b> ${rec.status}</div></div>
          </div>
          <div class="grid grid-cols-2 gap-3 bg-slate-50 p-3 rounded border">
            <div><b>Party:</b> ${rec.party}</div>
            <div><b>Buyer GSTIN:</b> ${rec.buyerGstin || 'URP'}</div>
            ${rec.kind === 'E-Invoice'
              ? `<div class="col-span-2 break-all"><b>IRN:</b> ${rec.irn}</div><div><b>Ack No.:</b> ${rec.ackNo}</div>`
              : `<div><b>E-Way No.:</b> ${rec.ewbNo}</div><div><b>Vehicle:</b> ${rec.vehicleNo || '-'} (${rec.mode})</div><div><b>Distance:</b> ${rec.distanceKm} km</div><div><b>Transporter:</b> ${rec.transporterName || '-'}</div>`}
          </div>
          <div class="text-right text-sm font-bold">Taxable: ${fmt(rec.taxable)} | GST: ${fmt(rec.gstAmt)} | Total: ${fmt(rec.total)}</div>
        </div>
      `;
      window.print();
    }

    function deleteECompliance(id) {
      if (!confirm('Delete this E-Invoice / E-Way record?')) return;
      db.eCompliance = db.eCompliance.filter(x => x.id !== id);
      saveDB('Deleted an E-Invoice / E-Way record');
    }

    function openAccEntryModal() {
      showModal('Add Accounting Entry', `
        <div class="grid sm:grid-cols-2 gap-3 text-xs">
          <div><label class="font-medium block mb-1">Date</label><input id="accDate" type="date" value="${new Date().toISOString().split('T')[0]}" class="w-full border rounded-lg px-2.5 py-2" /></div>
          <div><label class="font-medium block mb-1">Book / Account</label>
            <select id="accBook" class="w-full border rounded-lg px-2.5 py-2"><option>Cash</option><option>Bank</option><option>Expense</option></select>
          </div>
          <div><label class="font-medium block mb-1">Entry Type</label>
            <select id="accDir" class="w-full border rounded-lg px-2.5 py-2"><option value="debit">Debit (Expense / Money Out)</option><option value="credit">Credit (Receipt / Money In)</option></select>
          </div>
          <div><label class="font-medium block mb-1">Amount (₹) *</label><input id="accAmt" type="number" min="0" step="0.01" class="w-full border rounded-lg px-2.5 py-2" /></div>
          <div><label class="font-medium block mb-1">Payment Mode</label><input id="accMode" value="Cash/UPI" class="w-full border rounded-lg px-2.5 py-2" /></div>
          <div><label class="font-medium block mb-1">Particulars / Ledger *</label><input id="accLedger" placeholder="e.g. Office Rent, Electricity" class="w-full border rounded-lg px-2.5 py-2" /></div>
        </div>
        <button onclick="saveAccEntry()" class="w-full bg-blue-600 text-white py-2 rounded-lg font-semibold mt-2">Save Entry</button>
      `);
    }
    function saveAccEntry() {
      const ledger = (document.getElementById('accLedger').value || '').trim();
      const amt = Number(document.getElementById('accAmt').value) || 0;
      if (!ledger || amt <= 0) return alert('Enter valid particulars and amount.');
      const isCredit = document.getElementById('accDir').value === 'credit';
      db.accounting.unshift({ id: Date.now(), autoRef: null, date: document.getElementById('accDate').value, book: document.getElementById('accBook').value, ledger, mode: document.getElementById('accMode').value, debit: isCredit ? 0 : amt, credit: isCredit ? amt : 0 });
      closeModal();
      saveDB(`Accounting entry: ${ledger}`);
    }
    function deleteAccEntry(id) {
      if (!confirm('Delete this manual entry?')) return;
      db.accounting = db.accounting.filter(a => a.id !== id);
      saveDB('Deleted manual accounting entry');
    }

    // 7. REPORTS
    let activeReportRows = [];
    function renderReport(type) {
      currentReportType = type;
      document.querySelectorAll('.rep-btn').forEach(btn => {
        const active = btn.dataset.rep === type;
        btn.className = active
          ? 'rep-btn px-3 py-1.5 rounded-lg bg-slate-900 text-white'
          : 'rep-btn px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200';
      });
      const box = document.getElementById('reportContainer');
      if (type === 'gst') {
        activeReportRows = db.sales.map(s => ({ Doc: s.docNo, Type: s.type, Party: s.party, Taxable: s.taxable, CGST: (s.gstAmt / 2).toFixed(2), SGST: (s.gstAmt / 2).toFixed(2), Total: s.total }));
      } else if (type === 'stock') {
        activeReportRows = db.products.map(p => ({ SKU: p.sku, Product: p.name, Stock: p.stock, Serials: (p.serials || []).map(s => s.serial).join(', '), BuyRate: p.buyPrice, Value: p.stock * p.buyPrice }));
      } else if (type === 'purchase') {
        activeReportRows = db.purchases.map(p => ({ Doc: p.docNo, Type: p.type, BillNo: p.po || '-', Date: p.date, Vendor: p.party, Total: p.total, Status: p.status }));
      } else if (type === 'customer') {
        activeReportRows = db.parties.filter(p => p.type === 'Customer').map(c => {
          const spent = db.sales.filter(s => s.party === c.name).reduce((a, b) => a + b.total, 0);
          return { Customer: c.name, Mobile: c.mobile || '-', GSTIN: c.gstin || '-', Total_Billed: spent };
        });
      } else {
        activeReportRows = db.sales.map(s => ({ Doc: s.docNo, Type: s.type, Date: s.date, Party: s.party, Total: s.total, Status: s.status }));
      }
      const cols = Object.keys(activeReportRows[0] || { Info: 'No data' });
      box.innerHTML = `<table class="w-full text-left text-xs"><thead class="bg-slate-50 uppercase"><tr>${cols.map(c => `<th class="px-3 py-2">${c}</th>`).join('')}</tr></thead><tbody class="divide-y">${activeReportRows.map(r => `<tr>${cols.map(c => `<td class="px-3 py-2">${r[c]}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
    }
    function exportReportCSV() {
      if (!activeReportRows.length) return;
      const cols = Object.keys(activeReportRows[0]);
      const csv = [cols.join(','), ...activeReportRows.map(r => cols.map(c => `"${r[c]}"`).join(','))].join('\n');
      const a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv' }));
      a.download = `erp-${currentReportType}-report.csv`;
      a.click();
    }

    // 8. SERVICE TICKETS
    function renderTickets() {
      document.getElementById('ticketsTable').innerHTML = db.tickets.map(t => `
        <tr class="hover:bg-slate-50">
          <td class="px-3 py-2 font-semibold text-blue-600">${t.ticketNo}</td>
          <td class="px-3 py-2">${t.customer} <div class="text-[10px] text-slate-400">${t.mobile || '-'}</div></td>
          <td class="px-3 py-2">${t.device || '-'} <div class="text-[10px] text-slate-400">S/N: ${t.serial || '-'}</div></td>
          <td class="px-3 py-2">${t.issue}</td>
          <td class="px-3 py-2 text-right font-medium">${t.estCost ? fmt(t.estCost) : '-'}</td>
          <td class="px-3 py-2"><span class="px-2 py-0.5 rounded-full text-[10px] ${t.status==='Open'?'bg-amber-100 text-amber-700':t.status==='In Progress'?'bg-blue-100 text-blue-700':'bg-emerald-100 text-emerald-700'}">${t.status}</span></td>
          <td class="px-3 py-2 text-right space-x-2">
            <button onclick="openTicketModal(${t.id})" class="text-blue-600"><i class="fa-solid fa-pen-to-square"></i></button>
            <button onclick="deleteTicket(${t.id})" class="text-rose-600"><i class="fa-solid fa-trash"></i></button>
            <a href="https://wa.me/${(t.mobile || '').replace(/\D/g, '')}?text=${encodeURIComponent('Ticket ' + t.ticketNo + ' status: ' + t.status)}" target="_blank" class="text-emerald-600"><i class="fa-brands fa-whatsapp"></i></a>
          </td>
        </tr>
      `).join('');
    }
    function openTicketModal(id = null) {
      const t = id ? db.tickets.find(x => x.id === id) : { ticketNo: 'TKT-' + Math.floor(100+Math.random()*900), customer: '', mobile: '', device: '', serial: '', issue: '', tech: '', estCost: 0, status: 'Open' };
      showModal(id ? `Edit Ticket — ${t.ticketNo}` : 'Create Service Ticket', `
        <div class="grid sm:grid-cols-2 gap-3 text-xs">
          <div><label class="font-medium block mb-1">Ticket #</label><input id="tkNo" value="${t.ticketNo}" class="w-full border rounded-lg px-2.5 py-2" /></div>
          <div><label class="font-medium block mb-1">Status</label>
            <select id="tkStatus" class="w-full border rounded-lg px-2.5 py-2">
              ${['Open', 'In Progress', 'Waiting Parts', 'Closed'].map(s => `<option ${t.status === s ? 'selected' : ''}>${s}</option>`).join('')}
            </select>
          </div>
          <div><label class="font-medium block mb-1">Customer Name *</label><input id="tkCust" value="${t.customer}" class="w-full border rounded-lg px-2.5 py-2" /></div>
          <div><label class="font-medium block mb-1">Mobile</label><input id="tkMob" value="${t.mobile || ''}" class="w-full border rounded-lg px-2.5 py-2" /></div>
          <div><label class="font-medium block mb-1">Device / Product</label><input id="tkDev" value="${t.device || ''}" placeholder="e.g. Epson Thermal Printer" class="w-full border rounded-lg px-2.5 py-2" /></div>
          <div><label class="font-medium block mb-1">Serial #</label><input id="tkSer" value="${t.serial || ''}" class="w-full border rounded-lg px-2.5 py-2" /></div>
          <div><label class="font-medium block mb-1">Assigned Technician</label><input id="tkTech" value="${t.tech || ''}" class="w-full border rounded-lg px-2.5 py-2" /></div>
          <div><label class="font-medium block mb-1">Estimated Cost (₹)</label><input id="tkCost" type="number" value="${t.estCost || 0}" class="w-full border rounded-lg px-2.5 py-2" /></div>
          <div class="sm:col-span-2"><label class="font-medium block mb-1">Issue Description *</label><textarea id="tkIssue" rows="2" class="w-full border rounded-lg px-2.5 py-2">${t.issue || ''}</textarea></div>
        </div>
        <button onclick="saveTicket(${id || 'null'})" class="w-full bg-blue-600 text-white py-2 rounded-lg font-semibold mt-2">${id ? 'Update Ticket' : 'Save Ticket'}</button>
      `);
    }
    function saveTicket(id) {
      const customer = (document.getElementById('tkCust').value || '').trim();
      const issue = (document.getElementById('tkIssue').value || '').trim();
      if (!customer || !issue) return alert('Customer name and issue are required.');
      const obj = { id: id || Date.now(), ticketNo: document.getElementById('tkNo').value.trim(), customer, mobile: document.getElementById('tkMob').value.trim(), device: document.getElementById('tkDev').value.trim(), serial: document.getElementById('tkSer').value.trim(), issue, tech: document.getElementById('tkTech').value.trim(), estCost: Number(document.getElementById('tkCost').value) || 0, status: document.getElementById('tkStatus').value };
      if (id) { const idx = db.tickets.findIndex(x => x.id === id); if (idx !== -1) db.tickets[idx] = obj; }
      else db.tickets.unshift(obj);
      closeModal();
      saveDB(`Saved ticket ${obj.ticketNo}`);
    }
    function deleteTicket(id) { if (!confirm('Delete this ticket?')) return; db.tickets = db.tickets.filter(x => x.id !== id); saveDB('Deleted a service ticket'); }

    // 9. PARTIES & USERS
    function renderParties() {
      document.getElementById('partiesTable').innerHTML = db.parties.map(p => `
        <tr class="hover:bg-slate-50">
          <td class="px-3 py-2.5">
            <div class="font-semibold text-slate-900">${p.name}</div>
            <span class="inline-block mt-0.5 px-1.5 py-0.2 rounded text-[10px] font-medium ${p.type === 'Vendor' ? 'bg-purple-100 text-purple-700' : 'bg-blue-100 text-blue-700'}">${p.type}</span>
          </td>
          <td class="px-3 py-2.5"><div class="text-slate-800">${p.mobile || '-'}</div><div class="text-[11px] text-slate-400">${p.email || '-'}</div></td>
          <td class="px-3 py-2.5"><div class="font-mono text-[11px] text-slate-700">${p.gstin || '-'}</div><div class="text-[11px] text-slate-500 max-w-[200px] truncate" title="${p.address || ''}">${p.address || '-'}</div></td>
          <td class="px-3 py-2.5 text-right whitespace-nowrap space-x-2 text-sm">
            <button onclick="viewPartyModal(${p.id})" title="View Full Details" class="text-slate-600 hover:text-slate-900"><i class="fa-solid fa-eye"></i></button>
            <button onclick="openPartyModal(${p.id})" title="Edit Party / Vendor" class="text-blue-600 hover:text-blue-800"><i class="fa-solid fa-pen-to-square"></i></button>
            <button onclick="deleteParty(${p.id})" title="Delete Party / Vendor" class="text-rose-600 hover:text-rose-800"><i class="fa-solid fa-trash"></i></button>
          </td>
        </tr>
      `).join('');

      document.getElementById('usersTable').innerHTML = db.users.map(u => {
        const perms = Array.isArray(u.menuPermissions) ? u.menuPermissions : ALL_MENU_PERMISSIONS;
        const permText = perms.length === ALL_MENU_PERMISSIONS.length
          ? '<span class="text-emerald-700 font-semibold">All Menus (10/10)</span>'
          : perms.join(', ') || '<span class="text-slate-400">No Menus</span>';
        return `
          <tr class="hover:bg-slate-50">
            <td class="px-3 py-2.5"><div class="font-semibold text-slate-900">${u.name}</div><div class="text-[10px] text-slate-500">${u.role} • ${u.email || u.mobile || ''}</div></td>
            <td class="px-3 py-2.5 text-[11px] text-slate-700">${permText}</td>
            <td class="px-3 py-2.5 text-right whitespace-nowrap space-x-2 text-sm">
              <button onclick="openUserModal(${u.id})" title="Edit User & Menu Permissions" class="text-blue-600 hover:text-blue-800"><i class="fa-solid fa-sliders"></i></button>
              <button onclick="deleteUser(${u.id})" title="Delete Staff" class="text-rose-600 hover:text-rose-800"><i class="fa-solid fa-trash"></i></button>
            </td>
          </tr>
        `;
      }).join('');

      document.getElementById('activityLogBox').innerHTML = db.logs.slice(0, 10).map(l => `<div>• ${l}</div>`).join('');
    }

    function viewPartyModal(id) {
      const p = db.parties.find(x => x.id === id);
      if (!p) return;
      showModal(`${p.type} Details — ${p.name}`, `
        <div class="grid sm:grid-cols-2 gap-3 bg-slate-50 p-3.5 rounded-xl border border-slate-200 text-xs">
          <div><span class="text-slate-400 block">Party Type</span><b class="text-slate-900">${p.type}</b></div>
          <div><span class="text-slate-400 block">Name</span><b class="text-slate-900">${p.name}</b></div>
          <div><span class="text-slate-400 block">Mobile / Phone</span><b class="text-slate-900">${p.mobile || '-'}</b></div>
          <div><span class="text-slate-400 block">Email</span><b class="text-slate-900">${p.email || '-'}</b></div>
          <div><span class="text-slate-400 block">GSTIN</span><b class="font-mono text-slate-900">${p.gstin || '-'}</b></div>
          <div><span class="text-slate-400 block">Notes</span><span class="text-slate-700">${p.notes || '-'}</span></div>
          <div class="sm:col-span-2"><span class="text-slate-400 block">Billing Address</span><p class="text-slate-800 mt-0.5">${p.address || '-'}</p></div>
          <div class="sm:col-span-2"><span class="text-slate-400 block">Shipping Address</span><p class="text-slate-800 mt-0.5">${p.shipAddress || p.address || '-'}</p></div>
        </div>
        <div class="flex justify-end gap-2 pt-2">
          <button onclick="openPartyModal(${p.id})" class="bg-blue-600 text-white px-3 py-1.5 rounded-lg font-medium"><i class="fa-solid fa-pen-to-square mr-1"></i> Edit ${p.type}</button>
          <button onclick="deleteParty(${p.id})" class="bg-rose-600 text-white px-3 py-1.5 rounded-lg font-medium"><i class="fa-solid fa-trash mr-1"></i> Delete</button>
        </div>
      `);
    }

    function openPartyModal(id = null) {
      const p = id ? db.parties.find(x => x.id === id) : { type: 'Vendor', name: '', mobile: '', email: '', gstin: '', address: '', shipAddress: '', notes: '' };
      showModal(id ? `Edit ${p.type} — ${p.name}` : 'Add Customer / Vendor', `
        <div class="grid sm:grid-cols-2 gap-3 text-xs">
          <div><label class="font-medium block mb-1">Party Type *</label><select id="ptType" class="w-full border rounded-lg px-2.5 py-2"><option value="Vendor" ${p.type === 'Vendor' ? 'selected' : ''}>Vendor</option><option value="Customer" ${p.type === 'Customer' ? 'selected' : ''}>Customer</option></select></div>
          <div><label class="font-medium block mb-1">Party / Company Name *</label><input id="ptName" value="${p.name || ''}" class="w-full border rounded-lg px-2.5 py-2" /></div>
          <div><label class="font-medium block mb-1">Mobile / Phone</label><input id="ptMobile" value="${p.mobile || ''}" class="w-full border rounded-lg px-2.5 py-2" /></div>
          <div><label class="font-medium block mb-1">Email</label><input id="ptEmail" value="${p.email || ''}" class="w-full border rounded-lg px-2.5 py-2" /></div>
          <div><label class="font-medium block mb-1">GSTIN</label><input id="ptGstin" value="${p.gstin || ''}" class="w-full border rounded-lg px-2.5 py-2 uppercase" /></div>
          <div><label class="font-medium block mb-1">Notes / Remarks</label><input id="ptNotes" value="${p.notes || ''}" class="w-full border rounded-lg px-2.5 py-2" /></div>
          <div class="sm:col-span-2"><label class="font-medium block mb-1">Billing Address</label><input id="ptAddress" value="${p.address || ''}" class="w-full border rounded-lg px-2.5 py-2" /></div>
          <div class="sm:col-span-2"><label class="font-medium block mb-1">Shipping Address</label><input id="ptShipAddress" value="${p.shipAddress || ''}" class="w-full border rounded-lg px-2.5 py-2" /></div>
        </div>
        <button onclick="saveParty(${id || 'null'})" class="w-full bg-blue-600 text-white py-2.5 rounded-lg font-semibold mt-2">${id ? 'Update Party / Vendor' : 'Save Party / Vendor'}</button>
      `);
    }

    function saveParty(id) {
      const name = (document.getElementById('ptName').value || '').trim();
      if (!name) return alert('Party / Vendor name is required.');
      const obj = { id: id || Date.now(), type: document.getElementById('ptType').value, name, mobile: document.getElementById('ptMobile').value.trim(), email: document.getElementById('ptEmail').value.trim(), gstin: document.getElementById('ptGstin').value.trim().toUpperCase(), address: document.getElementById('ptAddress').value.trim(), shipAddress: document.getElementById('ptShipAddress').value.trim(), notes: document.getElementById('ptNotes').value.trim() };
      if (id) { const idx = db.parties.findIndex(x => x.id === id); if (idx !== -1) db.parties[idx] = obj; }
      else db.parties.unshift(obj);
      closeModal();
      saveDB(`Saved ${obj.type}: ${obj.name}`);
    }

    function deleteParty(id) {
      const p = db.parties.find(x => x.id === id);
      if (!p || !confirm(`Delete ${p.type} "${p.name}"?`)) return;
      db.parties = db.parties.filter(x => x.id !== id);
      closeModal();
      saveDB(`Deleted ${p.type}: ${p.name}`);
    }

    function openUserModal(id = null) {
      const u = id ? db.users.find(x => x.id === id) : { name: '', mobile: '', email: '', password: '', role: 'Staff', menuPermissions: ['Dashboard', 'Inventory', 'Sale Management'] };
      const selectedMenus = Array.isArray(u.menuPermissions) ? u.menuPermissions : ALL_MENU_PERMISSIONS;
      showModal(id ? `Edit Staff & Permissions — ${u.name}` : 'Add Staff & Menu Permissions', `
        <div class="grid sm:grid-cols-2 gap-3 text-xs">
          <div><label class="font-medium block mb-1">Full Name *</label><input id="usrName" value="${u.name || ''}" class="w-full border rounded-lg px-2.5 py-2" /></div>
          <div><label class="font-medium block mb-1">Role</label>
            <select id="usrRole" class="w-full border rounded-lg px-2.5 py-2">
              ${['Admin', 'Manager', 'Accountant', 'Staff'].map(r => `<option value="${r}" ${u.role === r ? 'selected' : ''}>${r}</option>`).join('')}
            </select>
          </div>
          <div><label class="font-medium block mb-1">Mobile</label><input id="usrMobile" value="${u.mobile || ''}" class="w-full border rounded-lg px-2.5 py-2" /></div>
          <div><label class="font-medium block mb-1">Email (for OTP Reset) *</label><input id="usrEmail" value="${u.email || ''}" class="w-full border rounded-lg px-2.5 py-2" /></div>
          <div class="sm:col-span-2"><label class="font-medium block mb-1">Password</label><input id="usrPass" type="text" value="${u.password || '1234'}" class="w-full border rounded-lg px-2.5 py-2" /></div>
        </div>
        <div class="border-t pt-3 mt-2 space-y-2">
          <div class="flex items-center justify-between">
            <label class="font-semibold text-slate-800">Editable Menu Permissions (All 10 Menus)</label>
            <div class="space-x-2 text-[11px]">
              <button type="button" onclick="toggleAllMenuChecks(true)" class="text-blue-600 hover:underline font-medium">Select All</button>
              <button type="button" onclick="toggleAllMenuChecks(false)" class="text-slate-500 hover:underline">Clear All</button>
            </div>
          </div>
          <div class="grid grid-cols-2 sm:grid-cols-3 gap-2 bg-slate-50 p-3 rounded-xl border border-slate-200">
            ${ALL_MENU_PERMISSIONS.map(menuName => `
              <label class="flex items-center gap-2 bg-white px-2.5 py-2 rounded-lg border border-slate-200 cursor-pointer hover:border-blue-400">
                <input type="checkbox" class="menu-perm-chk rounded text-blue-600" value="${menuName}" ${selectedMenus.includes(menuName) ? 'checked' : ''} />
                <span class="font-medium text-slate-800">${menuName}</span>
              </label>
            `).join('')}
          </div>
        </div>
        <button onclick="saveUser(${id || 'null'})" class="w-full bg-indigo-600 text-white py-2.5 rounded-lg font-semibold mt-2">${id ? 'Update Staff & Permissions' : 'Save Staff & Permissions'}</button>
      `);
    }

    function toggleAllMenuChecks(state) {
      document.querySelectorAll('.menu-perm-chk').forEach(chk => { chk.checked = state; });
    }

    function saveUser(id) {
      const name = (document.getElementById('usrName').value || '').trim();
      if (!name) return alert('Staff name is required.');
      const menuPermissions = [...document.querySelectorAll('.menu-perm-chk:checked')].map(chk => chk.value);
      const obj = { id: id || Date.now(), name, role: document.getElementById('usrRole').value, mobile: document.getElementById('usrMobile').value.trim(), email: document.getElementById('usrEmail').value.trim(), password: document.getElementById('usrPass').value.trim() || '1234', menuPermissions };
      if (id) { const idx = db.users.findIndex(x => x.id === id); if (idx !== -1) db.users[idx] = obj; }
      else db.users.push(obj);
      closeModal();
      saveDB(`Updated permissions for ${obj.name}`);
      initNav();
      enforceMenuAccess();
    }

    function deleteUser(id) {
      if (id === currentUserId) return alert('You cannot delete the currently logged-in user.');
      if (!confirm('Delete this staff user?')) return;
      db.users = db.users.filter(u => u.id !== id);
      saveDB('Removed staff user');
    }

    // 10. SETTINGS, SMTP, CLOUD LINK & FORGOT PASSWORD OTP FLOW
    function loadSettingsForm() {
      document.getElementById('setCompany').value = db.settings.company || '';
      document.getElementById('setGSTIN').value = db.settings.gstin || '';
      document.getElementById('setPhone').value = db.settings.phone || '';
      document.getElementById('setEmail').value = db.settings.email || '';
      document.getElementById('setAddress').value = db.settings.address || '';
      document.getElementById('setTerms').value = db.settings.terms || '';
      document.getElementById('setPrefix').value = db.settings.prefix || 'INV-';
      document.getElementById('setCurrency').value = db.settings.currency || '₹';
      document.getElementById('setSmtpHost').value = db.settings.smtpHost || 'smtp.gmail.com';
      document.getElementById('setSmtpPort').value = db.settings.smtpPort || '587';
      document.getElementById('setSmtpEnc').value = db.settings.smtpEnc || 'TLS';
      document.getElementById('setSmtpUser').value = db.settings.smtpUser || '';
      document.getElementById('setSmtpPass').value = db.settings.smtpPass || '';
      document.getElementById('setOTP').value = db.settings.otp || 'Enabled';
      const clEl = document.getElementById('cloudSyncLink');
      if (clEl) clEl.value = db.settings.cloudSyncLink || '';
    }

    function saveCloudSyncLink() {
      const url = (document.getElementById('cloudSyncLink').value || '').trim();
      db.settings.cloudSyncLink = url;
      saveDB('Updated OneDrive/Google Drive sync link');
      alert(url ? 'Cloud sync link saved!' : 'Cloud sync link cleared.');
    }

    function copyCloudSyncLink() {
      const url = (db.settings.cloudSyncLink || document.getElementById('cloudSyncLink')?.value || '').trim();
      if (!url) return alert('Pehle apna OneDrive ya Google Drive link enter karein.');
      navigator.clipboard?.writeText(url).then(() => alert('Link copied to clipboard!')).catch(() => prompt('Copy link:', url));
    }

    function openCloudSyncLink() {
      const url = (db.settings.cloudSyncLink || document.getElementById('cloudSyncLink')?.value || '').trim();
      if (!url) return alert('Pehle apna OneDrive ya Google Drive folder link save karein.');
      window.open(url, '_blank', 'noopener');
    }

    function saveSettings() {
      db.settings = {
        ...db.settings,
        company: document.getElementById('setCompany').value,
        gstin: document.getElementById('setGSTIN').value,
        phone: document.getElementById('setPhone').value,
        email: document.getElementById('setEmail').value,
        address: document.getElementById('setAddress').value,
        terms: document.getElementById('setTerms').value,
        prefix: document.getElementById('setPrefix').value,
        currency: document.getElementById('setCurrency').value,
        smtpHost: document.getElementById('setSmtpHost').value,
        smtpPort: document.getElementById('setSmtpPort').value,
        smtpEnc: document.getElementById('setSmtpEnc').value,
        smtpUser: document.getElementById('setSmtpUser').value,
        smtpPass: document.getElementById('setSmtpPass').value,
        otp: document.getElementById('setOTP').value
      };
      saveDB('Updated company & SMTP settings');
      alert('Settings & SMTP Configuration saved!');
    }

    function testSmtpConfig() {
      const host = document.getElementById('setSmtpHost').value.trim();
      const user = document.getElementById('setSmtpUser').value.trim();
      if (!host || !user) return alert('Please enter SMTP Host and Sender Email first.');
      alert(`SMTP Config verified locally:\nHost: ${host}:${document.getElementById('setSmtpPort').value} (${document.getElementById('setSmtpEnc').value})\nUser: ${user}\n\nNote: Live email sending requires connecting a backend API endpoint (Node.js/PHP).`);
    }

    function openForgotPasswordModal() {
      showModal('Forgot Password — Reset via Email OTP', `
        <div id="otpStep1" class="space-y-3 text-xs">
          <p class="text-slate-600">Enter your registered staff email to receive a 6-digit OTP via SMTP (<b>${db.settings.smtpHost || 'SMTP'}</b>).</p>
          <div><label class="font-medium block mb-1">Registered Email *</label><input id="fpEmail" type="email" placeholder="e.g. admin@agkbusiness.in" class="w-full border rounded-lg px-3 py-2" /></div>
          <button onclick="sendResetOTP()" class="w-full bg-amber-500 hover:bg-amber-600 text-white py-2 rounded-lg font-semibold">Send 6-Digit OTP</button>
        </div>
        <div id="otpStep2" class="hidden space-y-3 text-xs">
          <div class="p-2.5 bg-emerald-50 border border-emerald-200 rounded-lg text-emerald-800" id="otpDemoBanner"></div>
          <div><label class="font-medium block mb-1">Enter 6-Digit OTP *</label><input id="fpOtpInput" maxlength="6" placeholder="123456" class="w-full border rounded-lg px-3 py-2 font-mono tracking-widest text-center text-sm" /></div>
          <div><label class="font-medium block mb-1">New Password *</label><input id="fpNewPass" type="password" placeholder="Enter new password" class="w-full border rounded-lg px-3 py-2" /></div>
          <button onclick="verifyAndResetPassword()" class="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-2 rounded-lg font-semibold">Verify OTP &amp; Reset Password</button>
        </div>
      `);
    }

    function sendResetOTP() {
      const email = (document.getElementById('fpEmail').value || '').trim().toLowerCase();
      const user = db.users.find(u => (u.email || '').toLowerCase() === email);
      if (!user) return alert('No user found with this email. Check Users & Parties tab.');
      generatedOTP = String(Math.floor(100000 + Math.random() * 900000));
      otpTargetEmail = email;
      document.getElementById('otpStep1').classList.add('hidden');
      document.getElementById('otpStep2').classList.remove('hidden');
      document.getElementById('otpDemoBanner').innerHTML = `OTP generated for <b>${user.name}</b> (${email}).<br/>Demo Mode OTP: <b class="font-mono text-base">${generatedOTP}</b>`;
      saveDB(`Generated password reset OTP for ${email}`);
    }

    function verifyAndResetPassword() {
      const entered = (document.getElementById('fpOtpInput').value || '').trim();
      const newPass = (document.getElementById('fpNewPass').value || '').trim();
      if (entered !== generatedOTP) return alert('Invalid OTP! Please check and try again.');
      if (!newPass) return alert('Please enter a new password.');
      const user = db.users.find(u => (u.email || '').toLowerCase() === otpTargetEmail);
      if (user) {
        user.password = newPass;
        generatedOTP = null;
        otpTargetEmail = null;
        closeModal();
        saveDB(`Password reset successfully for ${user.name}`);
        alert(`Password updated successfully for ${user.name}!`);
      }
    }

    // BACKUP SUITE
    function getLastBackupMeta() {
      try { return JSON.parse(localStorage.getItem('agk_last_backup_meta') || 'null'); }
      catch { return null; }
    }

    function recordBackupMeta(type, sizeBytes) {
      const meta = {
        timestamp: Date.now(),
        dateStr: new Date().toLocaleString('en-IN', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' }),
        type,
        sizeKB: (sizeBytes / 1024).toFixed(1)
      };
      localStorage.setItem('agk_last_backup_meta', JSON.stringify(meta));
      updateBackupStatusUI();
    }

    function saveAutoBackupPrefs() {
      const freq = document.getElementById('autoBackupFreq')?.value || 'daily';
      const alsoExcel = document.getElementById('alsoSaveExcelChk')?.checked ?? true;
      localStorage.setItem('agk_backup_prefs', JSON.stringify({ freq, alsoExcel }));
      scheduleAutoDriveSync();
    }

    function updateBackupStatusUI() {
      const meta = getLastBackupMeta();
      const line = document.getElementById('lastBackupStatusLine');
      const pill = document.getElementById('backupStatusPill');
      if (line) {
        line.innerHTML = meta
          ? `Last backup: <b>${meta.dateStr}</b> • <b>${meta.sizeKB} KB</b> • <span class="text-emerald-700 font-semibold"><i class="fa-solid fa-check"></i> checked (${meta.type})</span>`
          : `Last backup: <span class="text-rose-600 font-semibold">Never</span> — please download a backup.`;
      }
      if (pill) {
        if (meta) {
          pill.className = 'px-2.5 py-1 rounded-full text-[11px] font-semibold bg-emerald-100 text-emerald-800 border border-emerald-200';
          pill.textContent = 'Synced / Backed Up';
        } else {
          pill.className = 'px-2.5 py-1 rounded-full text-[11px] font-semibold bg-amber-100 text-amber-800 border border-amber-200';
          pill.textContent = 'Backup Recommended';
        }
      }
      const prefs = JSON.parse(localStorage.getItem('agk_backup_prefs') || '{"freq":"daily","alsoExcel":true}');
      const freqEl = document.getElementById('autoBackupFreq');
      const exEl = document.getElementById('alsoSaveExcelChk');
      if (freqEl) freqEl.value = prefs.freq;
      if (exEl) exEl.checked = !!prefs.alsoExcel;
      if (typeof updateDriveStatusUI === 'function') updateDriveStatusUI();
    }

    function triggerDownloadBlob(blob, filename) {
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = filename;
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 1500);
    }

    function downloadFullJSONBackup() {
      const jsonStr = JSON.stringify(db, null, 2);
      const blob = new Blob([jsonStr], { type: 'application/json' });
      const dateTag = new Date().toISOString().split('T')[0];
      triggerDownloadBlob(blob, `agk-erp-backup-${dateTag}.json`);
      recordBackupMeta('JSON', blob.size);
    }

    function buildExcelWorkbookArrayBuffer() {
      if (typeof XLSX === 'undefined') {
        alert('Excel library (SheetJS) load nahi hui. Internet connection check karein.');
        return null;
      }
      const wb = XLSX.utils.book_new();
      const salesRows = db.sales.map(s => ({ DocNo: s.docNo, Type: s.type, Date: s.date, Party: s.party, Mobile: s.mobile, PO: s.po, Taxable: s.taxable, GST: s.gstAmt, Total: s.total, Status: s.status }));
      const purchRows = db.purchases.map(p => ({ DocNo: p.docNo, Type: p.type, Date: p.date, Vendor: p.party, BillNo: p.po, Taxable: p.taxable, GST: p.gstAmt, Total: p.total, Status: p.status }));
      const invRows = db.products.map(p => ({ SKU: p.sku, Name: p.name, Category: p.category, Brand: p.brand, HSN: p.hsn, GST_Pct: p.gst, BuyPrice: p.buyPrice, SellPrice: p.sellPrice, Stock: p.stock, AlertQty: p.alertQty, Serial_Numbers: (p.serials || []).map(s => s.serial).join(', ') }));
      const partyRows = db.parties.map(p => ({ Type: p.type, Name: p.name, Mobile: p.mobile, Email: p.email, GSTIN: p.gstin, Address: p.address }));
      const accRows = db.accounting.map(a => ({ Date: a.date, Book: a.book, Ledger: a.ledger, Mode: a.mode, Debit_Out: a.debit, Credit_In: a.credit }));
      const eCompRows = db.eCompliance.map(e => ({ Kind: e.kind, DocNo: e.docNo, Party: e.party, Date: e.date, IRN_or_EWB: e.irn || e.ewbNo || '', Vehicle: e.vehicleNo || '', Mode: e.mode || '', Total: e.total, Status: e.status }));
      const amcRows = db.amcs.map(a => ({ Customer: a.customer, Contract: a.contract, Start: a.start, Expiry: a.expiry, Value: a.value }));
      const tktRows = db.tickets.map(t => ({ TicketNo: t.ticketNo, Customer: t.customer, Mobile: t.mobile, Device: t.device, Serial: t.serial, Issue: t.issue, EstCost: t.estCost, Status: t.status }));

      const sheets = [
        ['Sales', salesRows],
        ['Purchases', purchRows],
        ['Items_Stock', invRows],
        ['Parties', partyRows],
        ['Accounts', accRows],
        ['E_Invoice_EWB', eCompRows],
        ['AMC', amcRows],
        ['Service_Tickets', tktRows]
      ];
      sheets.forEach(([name, rows]) => {
        const ws = XLSX.utils.json_to_sheet(rows.length ? rows : [{ Info: 'No records' }]);
        XLSX.utils.book_append_sheet(wb, ws, name);
      });
      return XLSX.write(wb, { bookType: 'xlsx', type: 'array' });
    }

    function downloadExcelBackup() {
      const buf = buildExcelWorkbookArrayBuffer();
      if (!buf) return;
      const blob = new Blob([buf], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
      const dateTag = new Date().toISOString().split('T')[0];
      triggerDownloadBlob(blob, `agk-erp-data-${dateTag}.xlsx`);
      recordBackupMeta('Excel .xlsx', blob.size);
    }

    async function encryptStringWithPassword(plainText, password) {
      const enc = new TextEncoder();
      const salt = crypto.getRandomValues(new Uint8Array(16));
      const iv = crypto.getRandomValues(new Uint8Array(12));
      const baseKey = await crypto.subtle.importKey('raw', enc.encode(password), 'PBKDF2', false, ['deriveKey']);
      const key = await crypto.subtle.deriveKey(
        { name: 'PBKDF2', salt, iterations: 100000, hash: 'SHA-256' },
        baseKey,
        { name: 'AES-GCM', length: 256 },
        false,
        ['encrypt']
      );
      const cipherBuf = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, enc.encode(plainText));
      const toB64 = (arr) => btoa(String.fromCharCode(...new Uint8Array(arr)));
      return JSON.stringify({
        agk_encrypted: true,
        algo: 'AES-GCM-256',
        salt: toB64(salt),
        iv: toB64(iv),
        data: toB64(cipherBuf)
      }, null, 2);
    }

    async function decryptEnvelopeWithPassword(envelope, password) {
      const fromB64 = (b64) => Uint8Array.from(atob(b64), c => c.charCodeAt(0));
      const dec = new TextDecoder();
      const salt = fromB64(envelope.salt);
      const iv = fromB64(envelope.iv);
      const cipherData = fromB64(envelope.data);
      const enc = new TextEncoder();
      const baseKey = await crypto.subtle.importKey('raw', enc.encode(password), 'PBKDF2', false, ['deriveKey']);
      const key = await crypto.subtle.deriveKey(
        { name: 'PBKDF2', salt, iterations: 100000, hash: 'SHA-256' },
        baseKey,
        { name: 'AES-GCM', length: 256 },
        false,
        ['decrypt']
      );
      const plainBuf = await crypto.subtle.decrypt({ name: 'AES-GCM', iv }, key, cipherData);
      return dec.decode(plainBuf);
    }

    function openLockedBackupModal() {
      showModal('Download Password-Locked Backup', `
        <div class="space-y-3 text-xs">
          <p class="text-slate-600">Your entire database will be encrypted with <b>AES-GCM 256-bit</b> before download.</p>
          <div>
            <label class="font-semibold block mb-1">Choose Backup Password *</label>
            <input id="lockBakPass1" type="password" placeholder="Enter strong password" class="w-full border rounded-lg px-3 py-2" />
          </div>
          <div>
            <label class="font-semibold block mb-1">Confirm Password *</label>
            <input id="lockBakPass2" type="password" placeholder="Re-enter password" class="w-full border rounded-lg px-3 py-2" />
          </div>
          <button onclick="executeLockedBackup()" class="w-full bg-slate-900 hover:bg-slate-800 text-white py-2.5 rounded-lg font-semibold flex items-center justify-center gap-2">
            <i class="fa-solid fa-lock"></i> Encrypt &amp; Download Locked Backup
          </button>
        </div>
      `);
    }

    async function executeLockedBackup() {
      const p1 = (document.getElementById('lockBakPass1').value || '').trim();
      const p2 = (document.getElementById('lockBakPass2').value || '').trim();
      if (p1.length < 4) return alert('Password must be at least 4 characters.');
      if (p1 !== p2) return alert('Passwords do not match!');
      try {
        const encryptedJson = await encryptStringWithPassword(JSON.stringify(db), p1);
        const blob = new Blob([encryptedJson], { type: 'application/json' });
        const dateTag = new Date().toISOString().split('T')[0];
        triggerDownloadBlob(blob, `agk-locked-backup-${dateTag}.json`);
        recordBackupMeta('Locked AES-256', blob.size);
        closeModal();
      } catch (err) {
        alert('Encryption failed. Ensure you are on HTTPS or localhost.');
      }
    }

    async function chooseLocalBackupFolder() {
      if (!('showDirectoryPicker' in window)) {
        alert('Direct folder backup works on Chrome or Edge desktop browsers.');
        return;
      }
      try {
        localBackupDirHandle = await window.showDirectoryPicker({ mode: 'readwrite' });
        document.getElementById('selectedFolderLabel').innerHTML = `<span class="text-emerald-700 font-semibold"><i class="fa-solid fa-folder-check mr-1"></i> Selected: ${localBackupDirHandle.name}</span>`;
        saveDB(`Selected backup folder: ${localBackupDirHandle.name}`);
      } catch (e) {}
    }

    // GOOGLE DRIVE OAUTH AUTO-BACKUP + PERSISTENT AUTO-SYNC
    const AGK_DRIVE_CLIENT_ID = '717972630755-nehiguec2c5qm2gq67qmo5ga55iqrpih.apps.googleusercontent.com';
    const getAgkDriveClientId = () => localStorage.getItem('agk_drive_client_id') || AGK_DRIVE_CLIENT_ID;
    function saveAgkDriveClientId() {
      const id = document.getElementById('agkDriveClientId').value.trim();
      if (!/^[0-9]+-[a-z0-9]+\.apps\.googleusercontent\.com$/.test(id)) return alert('Valid Google OAuth Web Client ID enter karein.');
      localStorage.setItem('agk_drive_client_id', id);
      agkDriveToken = null; agkDriveTokenExp = 0;
      updateDriveStatusUI();
      alert('Client ID saved. Connect Google Drive click karein.');
    }
    const AGK_DRIVE_SCOPE = 'https://www.googleapis.com/auth/drive.file';
    const AGK_DRIVE_STORAGE_KEY = 'agk_drive_session_v1';
    const AGK_DRIVE_FOLDER_NAME = 'AGK ERP Backup';

    let agkDriveToken = null;
    let agkDriveTokenExp = 0;
    let agkDriveAccountEmail = '';
    let agkDriveFolderId = '';
    let agkAutoSyncTimer = null;
    let agkDriveUploadInFlight = false;

    function readDriveSession() {
      try {
        return JSON.parse(localStorage.getItem(AGK_DRIVE_STORAGE_KEY) || 'null');
      } catch {
        return null;
      }
    }

    function writeDriveSession(session) {
      if (!session) {
        localStorage.removeItem(AGK_DRIVE_STORAGE_KEY);
        localStorage.removeItem('agk_drive_connected');
        return;
      }
      localStorage.setItem(AGK_DRIVE_STORAGE_KEY, JSON.stringify(session));
      localStorage.setItem('agk_drive_connected', '1');
    }

    function hasValidDriveToken() {
      return !!(agkDriveToken && Date.now() < (agkDriveTokenExp - 60000));
    }

    function updateDriveStatusUI() {
      const el = document.getElementById('driveConnStatus');
      const discBtn = document.getElementById('disconnectDriveBtn');
      const openBtn = document.getElementById('openDriveFolderBtn');
      const saved = readDriveSession();
      const clientInput = document.getElementById('agkDriveClientId');
      if (clientInput && document.activeElement !== clientInput) clientInput.value = getAgkDriveClientId();

      if (!el) return;

      if (hasValidDriveToken()) {
        el.textContent = agkDriveAccountEmail ? `Drive connected (${agkDriveAccountEmail})` : 'Drive connected';
        el.className = 'text-[11px] font-semibold text-emerald-700 px-1';
        discBtn?.classList.remove('hidden');
        openBtn?.classList.toggle('hidden', !agkDriveFolderId);
      } else if (saved?.connected) {
        el.textContent = saved.email ? `Session saved (${saved.email}) — Reconnect to sync` : 'Reconnect needed';
        el.className = 'text-[11px] font-semibold text-amber-700 px-1';
        discBtn?.classList.remove('hidden');
        openBtn?.classList.toggle('hidden', !saved.folderId);
      } else {
        el.textContent = 'Not connected';
        el.className = 'text-[11px] font-medium text-slate-600 px-1';
        discBtn?.classList.add('hidden');
        openBtn?.classList.add('hidden');
      }
    }

    async function fetchDriveUserEmail(token) {
      try {
        const res = await fetch('https://www.googleapis.com/oauth2/v3/userinfo', {
          headers: { Authorization: `Bearer ${token}` }
        });
        if (!res.ok) return '';
        const info = await res.json();
        return info.email || '';
      } catch {
        return '';
      }
    }

    function requestGoogleDriveToken({ prompt = '', onDone = null } = {}) {
      if (!window.google?.accounts?.oauth2) {
        if (prompt !== '') {
          alert('Google login script abhi load nahi hua. Page refresh karke try karein.');
        }
        return;
      }

      const client = google.accounts.oauth2.initTokenClient({
        client_id: getAgkDriveClientId(),
        scope: AGK_DRIVE_SCOPE,
        callback: async (resp) => {
          if (resp.error || !resp.access_token) {
            if (prompt !== '') {
              alert('Google Drive connect nahi ho paya: ' + (resp.error || 'Cancelled'));
            }
            updateDriveStatusUI();
            return;
          }

          agkDriveToken = resp.access_token;
          agkDriveTokenExp = Date.now() + ((Number(resp.expires_in) || 3500) * 1000);
          const email = await fetchDriveUserEmail(agkDriveToken);
          const prev = readDriveSession() || {};
          agkDriveAccountEmail = email || prev.email || db.settings.email || '';
          agkDriveFolderId = prev.folderId || '';

          writeDriveSession({
            connected: true,
            email: agkDriveAccountEmail,
            folderId: agkDriveFolderId,
            expiresAt: agkDriveTokenExp
          });

          updateDriveStatusUI();
          scheduleAutoDriveSync();
          if (typeof onDone === 'function') await onDone();
        }
      });

      client.requestAccessToken({ prompt });
    }

    function connectGoogleDrive(onDone) {
      const saved = readDriveSession();
      const promptMode = saved?.connected ? '' : 'consent';
      requestGoogleDriveToken({ prompt: promptMode, onDone });
    }

    function disconnectGoogleDrive() {
      if (!confirm('Google Drive auto-backup disconnect karna hai?')) return;
      const tokenToRevoke = agkDriveToken;
      agkDriveToken = null;
      agkDriveTokenExp = 0;
      agkDriveAccountEmail = '';
      agkDriveFolderId = '';
      writeDriveSession(null);
      if (agkAutoSyncTimer) {
        clearInterval(agkAutoSyncTimer);
        agkAutoSyncTimer = null;
      }
      if (tokenToRevoke && window.google?.accounts?.oauth2?.revoke) {
        google.accounts.oauth2.revoke(tokenToRevoke, () => {});
      }
      updateDriveStatusUI();
    }

    async function ensureDriveFolderId() {
      if (agkDriveFolderId) return agkDriveFolderId;
      const q = encodeURIComponent(`name='${AGK_DRIVE_FOLDER_NAME}' and mimeType='application/vnd.google-apps.folder' and trashed=false`);
      const searchRes = await fetch(`https://www.googleapis.com/drive/v3/files?q=${q}&fields=files(id,name)`, {
        headers: { Authorization: `Bearer ${agkDriveToken}` }
      });
      if (searchRes.ok) {
        const data = await searchRes.json();
        if (data.files && data.files.length) {
          agkDriveFolderId = data.files[0].id;
        }
      }
      if (!agkDriveFolderId) {
        const createRes = await fetch('https://www.googleapis.com/drive/v3/files', {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${agkDriveToken}`,
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            name: AGK_DRIVE_FOLDER_NAME,
            mimeType: 'application/vnd.google-apps.folder'
          })
        });
        if (createRes.ok) {
          const created = await createRes.json();
          agkDriveFolderId = created.id;
        }
      }
      const prev = readDriveSession() || {};
      writeDriveSession({
        connected: true,
        email: agkDriveAccountEmail || prev.email || '',
        folderId: agkDriveFolderId,
        expiresAt: agkDriveTokenExp
      });
      updateDriveStatusUI();
      return agkDriveFolderId;
    }

    function openDriveBackupFolder() {
      const folderId = agkDriveFolderId || readDriveSession()?.folderId;
      if (!folderId) return alert('Drive folder abhi create nahi hua.');
      window.open(`https://drive.google.com/drive/folders/${folderId}`, '_blank', 'noopener');
    }

    async function uploadMultipartToDrive(blob, filename, mimeType, folderId) {
      const metadata = { name: filename, mimeType };
      if (folderId) metadata.parents = [folderId];
      const boundary = 'agk_upload_' + Math.random().toString(36).slice(2);
      const body = new Blob([
        `--${boundary}\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n${JSON.stringify(metadata)}\r\n`,
        `--${boundary}\r\nContent-Type: ${mimeType}\r\n\r\n`,
        blob,
        `\r\n--${boundary}--\r\n`
      ]);
      const res = await fetch('https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart&fields=id,name', {
        method: 'POST',
        headers: { Authorization: `Bearer ${agkDriveToken}`, 'Content-Type': `multipart/related; boundary=${boundary}` },
        body
      });
      if (!res.ok) throw new Error('Drive upload failed: HTTP ' + res.status + ' ' + (await res.text()).slice(0, 200));
      const result = await res.json();
      if (!result.id) throw new Error('Drive file ID missing after upload');
      return result;
    }

    async function uploadBackupToGoogleDrive({ silent = false } = {}) {
      if (agkDriveUploadInFlight) return;
      if (!hasValidDriveToken()) {
        if (!silent) connectGoogleDrive(() => uploadBackupToGoogleDrive({ silent: false }));
        return;
      }

      agkDriveUploadInFlight = true;
      try {
        const folderId = await ensureDriveFolderId();
        const dateTag = new Date().toISOString().split('T')[0];
        const jsonStr = JSON.stringify(db, null, 2);
        const jsonBlob = new Blob([jsonStr], { type: 'application/json' });
        await uploadMultipartToDrive(jsonBlob, `agk-erp-backup-${dateTag}.json`, 'application/json', folderId);

        const prefs = JSON.parse(localStorage.getItem('agk_backup_prefs') || '{"freq":"daily","alsoExcel":true}');
        const alsoExcel = document.getElementById('alsoSaveExcelChk')?.checked ?? prefs.alsoExcel;
        if (alsoExcel) {
          const buf = buildExcelWorkbookArrayBuffer();
          if (buf) {
            const xlBlob = new Blob([buf], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
            await uploadMultipartToDrive(xlBlob, `agk-erp-data-${dateTag}.xlsx`, 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', folderId);
          }
        }

        recordBackupMeta(alsoExcel ? 'Google Drive (JSON+XLSX)' : 'Google Drive', jsonBlob.size);
        if (!silent) alert(`Backup Google Drive ("${AGK_DRIVE_FOLDER_NAME}") mein upload ho gaya!`);
      } catch (err) {
        if (!silent) alert('Google Drive upload failed: ' + err.message);
      } finally {
        agkDriveUploadInFlight = false;
      }
    }

    function scheduleAutoDriveSync() {
      if (agkAutoSyncTimer) clearInterval(agkAutoSyncTimer);
      const prefs = JSON.parse(localStorage.getItem('agk_backup_prefs') || '{"freq":"daily","alsoExcel":true}');
      if (prefs.freq === 'manual') return;

      const intervalMs = prefs.freq === 'weekly' ? 6 * 60 * 60 * 1000 : 60 * 60 * 1000;
      const targetGapMs = prefs.freq === 'weekly' ? 7 * 86400000 : 86400000;

      const checkAndRun = () => {
        const lastMeta = getLastBackupMeta();
        const due = !lastMeta || (Date.now() - lastMeta.timestamp) >= targetGapMs;
        if (due && hasValidDriveToken()) {
          uploadBackupToGoogleDrive({ silent: true });
        }
      };

      checkAndRun();
      agkAutoSyncTimer = setInterval(checkAndRun, intervalMs);
    }

    function restoreDriveSessionOnBoot() {
      const saved = readDriveSession();
      if (!saved?.connected) {
        updateDriveStatusUI();
        return;
      }
      agkDriveAccountEmail = saved.email || '';
      agkDriveFolderId = saved.folderId || '';
      if (saved.token && saved.expiresAt && Date.now() < (saved.expiresAt - 60000)) {
        agkDriveToken = saved.token;
        agkDriveTokenExp = saved.expiresAt;
        updateDriveStatusUI();
        scheduleAutoDriveSync();
        return;
      }
      updateDriveStatusUI();
      window.addEventListener('load', () => {
        setTimeout(() => requestGoogleDriveToken({ prompt: '' }), 1200);
      }, { once: true });
    }

    async function runFolderBackupNow() {
      const alsoExcel = document.getElementById('alsoSaveExcelChk')?.checked ?? true;
      const dateTag = new Date().toISOString().split('T')[0];
      const timeTag = new Date().toTimeString().slice(0, 5).replace(':', '');

      if (localBackupDirHandle) {
        try {
          const jsonStr = JSON.stringify(db, null, 2);
          const jsonName = `agk-backup-${dateTag}-${timeTag}.json`;
          const fh = await localBackupDirHandle.getFileHandle(jsonName, { create: true });
          const writable = await fh.createWritable();
          await writable.write(jsonStr);
          await writable.close();

          if (alsoExcel) {
            const buf = buildExcelWorkbookArrayBuffer();
            if (buf) {
              const xlName = `agk-backup-${dateTag}-${timeTag}.xlsx`;
              const xfh = await localBackupDirHandle.getFileHandle(xlName, { create: true });
              const xw = await xfh.createWritable();
              await xw.write(buf);
              await xw.close();
            }
          }
          recordBackupMeta(`Folder: ${localBackupDirHandle.name}`, new Blob([jsonStr]).size);
          if (hasValidDriveToken()) await uploadBackupToGoogleDrive({ silent: true });
          alert(`Backup saved to folder "${localBackupDirHandle.name}"!`);
          return;
        } catch {
          alert('Folder permission expired or failed. Trying Google Drive / download.');
        }
      }

      if (hasValidDriveToken()) {
        await uploadBackupToGoogleDrive({ silent: false });
        return;
      }

      const saved = readDriveSession();
      if (saved?.connected) {
        connectGoogleDrive(() => uploadBackupToGoogleDrive({ silent: false }));
        return;
      }

      downloadFullJSONBackup();
      if (alsoExcel) downloadExcelBackup();
    }

    function handleRestoreFileSelect(e) {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = async () => {
        try {
          const parsed = JSON.parse(reader.result);
          if (parsed && parsed.agk_encrypted) {
            const pwd = prompt('This is a password-locked backup. Enter password to unlock and restore:');
            if (!pwd) return;
            try {
              const decryptedStr = await decryptEnvelopeWithPassword(parsed, pwd);
              db = JSON.parse(decryptedStr);
              saveDB('Restored from password-locked backup');
              alert('Locked backup unlocked & restored successfully!');
            } catch {
              alert('Incorrect password or corrupted encrypted backup!');
            }
          } else {
            db = parsed;
            saveDB('Restored from JSON backup');
            alert('Backup restored successfully!');
          }
        } catch {
          alert('Invalid backup file.');
        }
        e.target.value = '';
      };
      reader.readAsText(file);
    }

    // Camera Barcode Scanner
    function openCameraScanner(target) {
      activeScanTarget = target;
      document.getElementById('scannerModal').classList.remove('hidden');
      document.getElementById('scannerModal').classList.add('flex');
      html5QrcodeScanner = new Html5Qrcode('reader');
      html5QrcodeScanner.start(
        { facingMode: 'environment' },
        { fps: 10, qrbox: 220 },
        (decodedText) => {
          stopCameraScanner();
          const prod = db.products.find(p => p.sku.toLowerCase() === decodedText.toLowerCase());
          if (activeScanTarget.startsWith('draft-')) {
            if (prod) addDraftItem(activeScanTarget.split('-')[1], prod.id);
            else alert(`No product found for barcode: ${decodedText}`);
          } else {
            handleGlobalSearch(decodedText);
            switchTab('inventory');
          }
        }
      ).catch(() => {
        stopCameraScanner();
        alert('Camera permission denied or unavailable. Ensure you are on HTTPS or localhost.');
      });
    }
    function stopCameraScanner() {
      document.getElementById('scannerModal').classList.add('hidden');
      document.getElementById('scannerModal').classList.remove('flex');
      if (html5QrcodeScanner) { html5QrcodeScanner.stop().catch(() => {}); html5QrcodeScanner = null; }
    }

    function showModal(title, html) {
      document.getElementById('modalTitle').textContent = title;
      document.getElementById('modalBody').innerHTML = html;
      document.getElementById('modalOverlay').classList.remove('hidden');
      document.getElementById('modalOverlay').classList.add('flex');
    }
    function closeModal() {
      editingDocId = null;
      document.getElementById('modalOverlay').classList.add('hidden');
      document.getElementById('modalOverlay').classList.remove('flex');
    }

    // Boot Sequence: cloud login required, never trust cached local user ID.
    showLoginOverlay();
    if (window.supabaseClient) window.supabaseClient.auth.onAuthStateChange((event) => {
      if(event==='PASSWORD_RECOVERY') setTimeout(async()=>{
        const password=prompt('New password (minimum 8 characters):');
        if(!password)return;
        if(password.length<8)return alert('Password too short.');
        const {error}=await supabaseClient.auth.updateUser({password});
        alert(error?error.message:'Password updated.');
      },0);
    });
    if (window.supabaseClient) void cloudBoot();
    else cloudStatus(window.agkSupabaseError || 'Supabase client missing: deploy public/supabase-config.js and check script loading.');
    if ('serviceWorker' in navigator) window.addEventListener('load',()=>navigator.serviceWorker.register('/sw.js').catch(console.warn));
