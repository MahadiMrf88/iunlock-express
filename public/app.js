// Order Submit Handler Inside app.js
const orderForm = document.getElementById('orderForm');

if (orderForm) {
    orderForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        const phoneInput = document.getElementById('userPhone')?.value.trim();
        const bdPhoneRegex = /^(?:\+88)?01[3-9]\d{8}$/;

        // ১. ফোন নম্বর চেক
        if (!phoneInput || !bdPhoneRegex.test(phoneInput)) {
            alert('❌ অনুগ্রহ করে একটি সঠিক ১১ ডিজিটের বাংলাদেশি মোবাইল নম্বর দিন (যেমন: 017xxxxxxxx)।');
            return;
        }

        // বাকি ফর্ম ডাটা কালেকশন ও সাবমিট API কল...
        const formData = {
            model: document.getElementById('selectedModel')?.value,
            imei: document.getElementById('userImei')?.value,
            phone: phoneInput,
            trxId: document.getElementById('userTrxId')?.value
        };

        try {
            const res = await fetch('/api/orders', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            });

            if (res.ok) {
                alert('✅ Order Submitted Successfully!');
                orderForm.reset();
            } else {
                alert('❌ Failed to submit order.');
            }
        } catch (err) {
            console.error(err);
            alert('❌ Server Error! Try again later.');
        }
    });
}// ==========================================
// 1. GLOBAL VARIABLES & CONFIG
// ==========================================
let currentOrderData = {};

const bgWallpapers = [
    'https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?auto=format&fit=crop&w=1600&q=80',
    'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?auto=format&fit=crop&w=1600&q=80',
    'https://images.unsplash.com/photo-1565849904461-04a58ad377e0?auto=format&fit=crop&w=1600&q=80',
    'https://images.unsplash.com/photo-1530319067432-f2a729c03db5?auto=format&fit=crop&w=1600&q=80',
    'https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&w=1600&q=80'
];

// Set Random Background on Load
window.addEventListener('DOMContentLoaded', () => {
    const randomImg = bgWallpapers[Math.floor(Math.random() * bgWallpapers.length)];
    const body = document.getElementById('dynamicBody');
    if (body) {
        body.style.backgroundImage = `url('${randomImg}')`;
    }
});

// ==========================================
// 2. UI NAVIGATION & PREVIEW CONTROLS
// ==========================================

// Mobile Menu Toggle
function toggleMobileMenu() {
    const mobileMenu = document.getElementById('mobileMenu');
    const menuIcon = document.getElementById('menuIcon');
    if (!mobileMenu || !menuIcon) return;
    
    if (mobileMenu.classList.contains('hidden')) {
        mobileMenu.classList.remove('hidden');
        menuIcon.className = "fa-solid fa-xmark";
    } else {
        mobileMenu.classList.add('hidden');
        menuIcon.className = "fa-solid fa-bars";
    }
}

// Phone Price & Image Preview Update
function updatePhonePreview() {
    const selector = document.getElementById('modelSelector');
    if (!selector) return;

    const selectedOption = selector.options[selector.selectedIndex];
    const card = document.getElementById('previewCard');
    const img = document.getElementById('previewImg');
    const title = document.getElementById('previewTitle');
    const price = document.getElementById('previewPrice');

    if (selector.value === "") {
        card.classList.add('hidden');
    } else {
        img.src = selectedOption.getAttribute('data-img');
        title.textContent = selectedOption.textContent.split(' : ')[0];
        price.textContent = selectedOption.getAttribute('data-price');
        card.classList.remove('hidden');
    }
}

// ==========================================
// 3. MODAL CONTROLS (Open / Close / Switch)
// ==========================================

function openDashboardModal() {
    document.getElementById('dashboardModal')?.classList.remove('hidden');
    loadUserOrders(); // Load orders from backend if logged in
}

function closeDashboardModal() {
    document.getElementById('dashboardModal')?.classList.add('hidden');
}

function openAuthModal(tab) {
    document.getElementById('authModal')?.classList.remove('hidden');
    switchTab(tab);
}

function closeAuthModal() {
    document.getElementById('authModal')?.classList.add('hidden');
}

function switchTab(tab) {
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');
    const loginBtn = document.getElementById('loginTabBtn');
    const registerBtn = document.getElementById('registerTabBtn');

    if (tab === 'login') {
        loginForm?.classList.remove('hidden');
        registerForm?.classList.add('hidden');
        if (loginBtn) loginBtn.className = "flex-1 py-2 font-bold text-sm border-b-2 border-cyan-400 text-cyan-400";
        if (registerBtn) registerBtn.className = "flex-1 py-2 font-bold text-sm border-b-2 border-transparent text-slate-400 hover:text-slate-200";
    } else {
        loginForm?.classList.add('hidden');
        registerForm?.classList.remove('hidden');
        if (registerBtn) registerBtn.className = "flex-1 py-2 font-bold text-sm border-b-2 border-cyan-400 text-cyan-400";
        if (loginBtn) loginBtn.className = "flex-1 py-2 font-bold text-sm border-b-2 border-transparent text-slate-400 hover:text-slate-200";
    }
}

function openOrderModal() {
    document.getElementById('orderModal')?.classList.remove('hidden');
}

function closeOrderModal() {
    document.getElementById('orderModal')?.classList.add('hidden');
}

function openPaymentModal() {
    document.getElementById('paymentModal')?.classList.remove('hidden');
}

function closePaymentModal() {
    document.getElementById('paymentModal')?.classList.add('hidden');
}

// ==========================================
// 4. PAYMENT METHOD INSTRUCTION SWITCHER
// ==========================================

function selectPaymentMethod(method) {
    const btns = document.querySelectorAll('.pay-method-btn');
    btns.forEach(btn => btn.className = "pay-method-btn border border-slate-800 bg-slate-950 text-slate-400 rounded-xl p-2.5 text-center text-xs font-bold transition flex flex-col items-center gap-1");

    const selectedBtn = document.getElementById(`btn-${method}`);
    const instructions = document.getElementById('paymentInstructions');
    if (!instructions) return;

    if (method === 'bkash') {
        if (selectedBtn) selectedBtn.className = "pay-method-btn border border-pink-500/50 bg-pink-500/10 text-pink-300 rounded-xl p-2.5 text-center text-xs font-bold transition flex flex-col items-center gap-1";
        instructions.innerHTML = `
            <p class="font-bold text-pink-400 mb-1 flex items-center gap-1.5"><i class="fa-solid fa-circle-info"></i> bKash Payment Instructions:</p>
            <p>1. Go to your bKash Mobile Menu or App</p>
            <p>2. Select <strong class="text-white">"Send Money"</strong></p>
            <p>3. Number: <span class="font-mono text-cyan-300 font-bold bg-slate-900 px-2 py-0.5 rounded">01700000000</span></p>
            <p>4. Enter exact model price and submit TrxID below.</p>
        `;
    } else if (method === 'nagad') {
        if (selectedBtn) selectedBtn.className = "pay-method-btn border border-orange-500/50 bg-orange-500/10 text-orange-300 rounded-xl p-2.5 text-center text-xs font-bold transition flex flex-col items-center gap-1";
        instructions.innerHTML = `
            <p class="font-bold text-orange-400 mb-1 flex items-center gap-1.5"><i class="fa-solid fa-circle-info"></i> Nagad Payment Instructions:</p>
            <p>1. Open your Nagad App or Dial *167#</p>
            <p>2. Select <strong class="text-white">"Send Money"</strong></p>
            <p>3. Number: <span class="font-mono text-cyan-300 font-bold bg-slate-900 px-2 py-0.5 rounded">01700000000</span></p>
            <p>4. Enter amount and submit Transaction ID.</p>
        `;
    } else if (method === 'rocket') {
        if (selectedBtn) selectedBtn.className = "pay-method-btn border border-purple-500/50 bg-purple-500/10 text-purple-300 rounded-xl p-2.5 text-center text-xs font-bold transition flex flex-col items-center gap-1";
        instructions.innerHTML = `
            <p class="font-bold text-purple-400 mb-1 flex items-center gap-1.5"><i class="fa-solid fa-circle-info"></i> Rocket Payment Instructions:</p>
            <p>1. Open Rocket App or Dial *322#</p>
            <p>2. Select <strong class="text-white">"Send Money"</strong></p>
            <p>3. Number: <span class="font-mono text-cyan-300 font-bold bg-slate-900 px-2 py-0.5 rounded">017000000004</span></p>
        `;
    } else if (method === 'usdt') {
        if (selectedBtn) selectedBtn.className = "pay-method-btn border border-emerald-500/50 bg-emerald-500/10 text-emerald-300 rounded-xl p-2.5 text-center text-xs font-bold transition flex flex-col items-center gap-1";
        instructions.innerHTML = `
            <p class="font-bold text-emerald-400 mb-1 flex items-center gap-1.5"><i class="fa-solid fa-circle-info"></i> USDT TRC20 Crypto Payment:</p>
            <p>1. Network: <strong class="text-white">TRC20 (TRON)</strong></p>
            <p>2. Wallet: <span class="font-mono text-cyan-300 font-bold bg-slate-900 px-2 py-0.5 rounded text-[11px] break-all">TYx87A...921KzQ</span></p>
            <p>3. Paste transaction Hash / TXID below after sending.</p>
        `;
    }
}

// ==========================================
// 5. BACKEND API INTEGRATION (ORDER & PAYMENT)
// ==========================================

// Step 1: Capture Order Form Data
function handleOrderSubmit(e) {
    e.preventDefault();

    const selector = document.getElementById('modelSelector');
    const selectedOption = selector ? selector.options[selector.selectedIndex] : null;

    currentOrderData = {
        modelName: selectedOption ? selectedOption.textContent.split(' : ')[0] : 'Unknown Device',
        amount: selectedOption ? selectedOption.getAttribute('data-price') : '৳0',
        imei: document.getElementById('imeiInput')?.value || '',
        lockMode: e.target.querySelector('select')?.value || 'clean',
        phone: e.target.querySelectorAll('input')[1]?.value || ''
    };

    closeOrderModal();
    openPaymentModal();
}

// Step 2: Submit Final Payment to Node.js Backend API
async function handlePaymentSubmit(e) {
    e.preventDefault();

    const inputs = e.target.querySelectorAll('input');
    const finalOrderPayload = {
        ...currentOrderData,
        userEmail: localStorage.getItem('userEmail') || 'guest@iunlock.com',
        paymentMethod: 'bKash', // Can be dynamic based on selected UI tab
        senderNumber: inputs[0]?.value || '',
        trxId: inputs[1]?.value || ''
    };

    try {
        const response = await fetch('/api/orders', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(finalOrderPayload)
        });

        const result = await response.json();

        if (result.success) {
            alert('🎉 Order & Payment Submitted Successfully!\nCheck status in your Dashboard.');
            closePaymentModal();
            e.target.reset(); // Reset form fields
        } else {
            alert('❌ Failed: ' + (result.message || 'Something went wrong.'));
        }
    } catch (error) {
        console.error('API Error:', error);
        alert('❌ Could not connect to the backend server.');
    }
}

// Fetch Orders for Dashboard UI
async function loadUserOrders() {
    const email = localStorage.getItem('userEmail') || 'guest@iunlock.com';
    try {
        const res = await fetch(`/api/orders/${email}`);
        const data = await res.json();
        if (data.success) {
            console.log('User Orders:', data.orders);
            // Render orders inside Dashboard DOM dynamically if needed
        }
    } catch (err) {
        console.error('Fetch error:', err);
    }
}

// ==========================================
// 6. GLOBAL EVENT LISTENERS
// ==========================================

window.addEventListener('click', (e) => {
    if (e.target.id === 'authModal') closeAuthModal();
    if (e.target.id === 'orderModal') closeOrderModal();
    if (e.target.id === 'dashboardModal') closeDashboardModal();
    if (e.target.id === 'paymentModal') closePaymentModal();
});

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeAuthModal();
        closeOrderModal();
        closeDashboardModal();
        closePaymentModal();
    }
});