// STATE
let currentUser = "";
let selectedNominal = 0;
let isAfkActive = false;
let afkInterval = null;
let afkSeconds = 0;

// DOM ELEMENTS
const views = document.querySelectorAll('.view');
const processOverlay = document.getElementById('processOverlay');
const termProgress = document.getElementById('termProgress');
const termLogs = document.getElementById('termLogs');

// 1. NAVIGASI HALAMAN (SPA)
function navigateTo(viewId) {
    // Sembunyikan semua view
    views.forEach(v => v.classList.remove('active'));
    
    // Tampilkan view target
    const target = document.getElementById('screen-' + viewId);
    if (target) {
        target.classList.add('active');
    }
    
    // Atur visibilitas Bottom Nav
    const nav = document.getElementById('bottomNav');
    if (viewId === 'login') {
        nav.style.display = 'none';
    } else {
        nav.style.display = 'flex';
    }
}

// 2. LOGIKA LOGIN (Anti-Bug)
function handleLogin() {
    const input = document.getElementById('usernameInput').value.trim();
    
    if (!input) {
        alert("Username tidak boleh kosong!");
        return;
    }

    currentUser = input;
    
    // Tampilkan loader
    document.getElementById('loginLoader').classList.remove('hidden');
    
    // Jeda 1.5 detik
    setTimeout(() => {
        // Sembunyikan loader
        document.getElementById('loginLoader').classList.add('hidden');
        
        // Update Username di dashboard
        document.getElementById('homeUsername').innerText = currentUser;
        document.getElementById('profileUsername').innerText = currentUser;
        
        // Arahkan ke Home
        navigateTo('home');
        
        // Reset bottom nav ke tab pertama (Home)
        const navItems = document.querySelectorAll('.nav-item');
        navItems.forEach(n => n.classList.remove('active'));
        if(navItems.length > 0) navItems[0].classList.add('active');
        
    }, 1500);
}

// 3. NAVIGASI TAB BAWAH
function switchTab(tabId, element) {
    // Update class active di tombol
    document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
    element.classList.add('active');
    
    // Pindah halaman
    navigateTo(tabId);
}

// 4. LOGIKA ROBUX
function selectNominal(el, amount) {
    document.querySelectorAll('.nominal-card').forEach(c => c.classList.remove('selected'));
    el.classList.add('selected');
    selectedNominal = amount;
    document.getElementById('customRobux').value = "";
}

function handleCustom() {
    document.querySelectorAll('.nominal-card').forEach(c => c.classList.remove('selected'));
    let val = parseInt(document.getElementById('customRobux').value);
    if (val > 10000) {
        document.getElementById('customRobux').value = 10000;
        val = 10000;
    }
    selectedNominal = val || 0;
}

// 5. LOGIKA TOGGLE (GRIND)
function toggleSwitch(el) {
    el.classList.toggle('active');
}

// 6. LOGIKA PROSES (OVERLAY TERMINAL)
function startProcess(type) {
    if (type === 'robux' && selectedNominal <= 0) {
        alert("Pilih nominal terlebih dahulu!");
        return;
    }

    // Munculkan Overlay
    processOverlay.classList.remove('hidden');
    termProgress.style.width = "0%";
    termProgress.style.background = "var(--neon-cyan)";
    termLogs.innerHTML = "";
    
    const title = document.getElementById('termTitle');
    title.innerText = type === 'robux' ? "MENGHUBUNGKAN KE SERVER..." : "MEMBACA MEMORI GAME...";

    const logs = type === 'robux' ? [
        "> Menginisialisasi koneksi aman...",
        "> Memverifikasi akun " + currentUser + "...",
        "> Bypass Firewall... [OK]",
        "> Menyuntikkan " + selectedNominal + " R$...",
        "> Proses Selesai. Mengirim data."
    ] : [
        "> Menghubungkan ke Memory Game...",
        "> Mencari alamat Script...",
        "> Membaca fungsi Auto-Farm...",
        "> Bypass Anti-Cheat... [OK]",
        "> Injecting Script... Success."
    ];

    let currentLog = 0;
    let progress = 0;
    
    const addLog = () => {
        if (currentLog < logs.length) {
            const p = document.createElement('p');
            p.innerText = logs[currentLog];
            termLogs.appendChild(p);
            currentLog++;
        }
    };

    const interval = setInterval(() => {
        progress += 5;
        termProgress.style.width = progress + "%";
        
        if (progress % 20 === 0) addLog();

        if (progress >= 100) {
            clearInterval(interval);
            title.innerText = "BERHASIL!";
            termProgress.style.background = "var(--neon-green)";
            
            setTimeout(() => {
                processOverlay.classList.add('hidden');
                
                if (type === 'robux') {
                    alert(`Berhasil mengirim ${selectedNominal} Robux ke ${currentUser}!`);
                    selectedNominal = 0;
                } else {
                    alert(`Script Auto-Grind Aktif di Background!`);
                }
                
                // Kembali ke Home
                navigateTo('home');
                const navItems = document.querySelectorAll('.nav-item');
                navItems.forEach(n => n.classList.remove('active'));
                if(navItems.length > 0) navItems[0].classList.add('active');
                
            }, 2000);
        }
    }, 100);
}

// 7. LOGIKA AFK & BOOSTER
function toggleAfk() {
    const btn = document.getElementById('btnAfk');
    const clock = document.getElementById('afkClock');

    if (!isAfkActive) {
        isAfkActive = true;
        btn.innerText = "MATIKAN AFK";
        btn.style.borderColor = "var(--roblox-red)";
        btn.style.color = "var(--roblox-red)";
        
        afkInterval = setInterval(() => {
            afkSeconds++;
            let h = Math.floor(afkSeconds / 3600).toString().padStart(2, '0');
            let m = Math.floor((afkSeconds % 3600) / 60).toString().padStart(2, '0');
            let s = (afkSeconds % 60).toString().padStart(2, '0');
            clock.innerText = `${h}:${m}:${s}`;
        }, 1000);
    } else {
        isAfkActive = false;
        btn.innerText = "MULAI AFK";
        btn.style.borderColor = "var(--text-gray)";
        btn.style.color = "var(--text-white)";
        clearInterval(afkInterval);
    }
}

function runBooster() {
    const bar = document.getElementById('boostBar');
    bar.style.width = "0%";
    
    setTimeout(() => {
        bar.style.width = "100%";
        setTimeout(() => {
            alert("RAM Berhasil Dibersihkan!\nPing: 10ms");
            bar.style.width = "0%";
        }, 1500);
    }, 500);
}
