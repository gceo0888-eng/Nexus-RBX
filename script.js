// STATE MANAGEMENT
let currentUser = "";
let selectedNominal = 0;
let isAfkActive = false;
let afkInterval;
let afkSeconds = 0;

// ELEMEN DOM
const screens = document.querySelectorAll('.screen');
const overlay = document.getElementById('overlay');
const progressBar = document.getElementById('progressBar');
const loadingLog = document.getElementById('loadingLog');

// 1. FUNGSI PINDAH LAYAR (SPA)
function showScreen(id) {
    screens.forEach(s => s.classList.remove('active'));
    document.getElementById(id).classList.add('active');
}

// 2. LOGIKA LOGIN
function login() {
    const user = document.getElementById('usernameInput').value;
    if(!user) return alert("Masukkan Username!");
    
    currentUser = user;
    document.getElementById('dashUsername').innerText = user;
    
    // Animasi Loading 2 detik
    overlay.classList.remove('hidden');
    document.getElementById('loadingTitle').innerText = "Autentikasi...";
    loadingLog.innerText = "> Membaca data akun...";
    
    setTimeout(() => {
        overlay.classList.add('hidden');
        showScreen('screen-dashboard');
    }, 2000);
}

// 3. FUNGSI NAVIGASI MENU
function openMenu(menu) {
    if(menu === 'robux') showScreen('screen-robux');
    if(menu === 'grind') showScreen('screen-grind');
    if(menu === 'afk') showScreen('screen-afk');
    if(menu === 'skin') showScreen('screen-skin');
    if(menu === 'boost') alert("Fitur Boost akan hadir segera!");
}

function goBack() {
    showScreen('screen-dashboard');
}

// 4. LOGIKA ROBUX GENERATOR
function selectNominal(el, amount) {
    document.querySelectorAll('.nominal-item').forEach(item => item.classList.remove('selected'));
    el.classList.add('selected');
    selectedNominal = amount;
    document.getElementById('customRobux').value = "";
}

function selectCustom() {
    document.querySelectorAll('.nominal-item').forEach(item => item.classList.remove('selected'));
    let val = document.getElementById('customRobux').value;
    if(val > 10000) {
        document.getElementById('customRobux').value = 10000;
        selectedNominal = 10000;
    } else {
        selectedNominal = val;
    }
}

function processRobux() {
    if(!selectedNominal || selectedNominal <= 0) return alert("Pilih nominal atau masukkan custom amount!");
    
    // Jalankan Overlay
    overlay.classList.remove('hidden');
    document.getElementById('loadingTitle').innerText = "Memproses...";
    
    let currentProgress = 0;
    progressBar.style.width = "0%";
    
    // Log Terminal Palsu
    const logs = [
        "[SYS] Menghubungkan ke Server Roblox...",
        "[AUTH] Memverifikasi akun " + currentUser + "...",
        "[API] Bypassing Firewall Garena...", // Garena? biar aja keliatan hacker
        "[MEM] Menyuntikkan " + selectedNominal + " R$...",
        "[OK] Proses Selesai. Membuka akses."
    ];
    
    let logIndex = 0;
    
    const interval = setInterval(() => {
        currentProgress += 4; // Naik 4% tiap 200ms (Total 5 detik)
        progressBar.style.width = currentProgress + "%";
        
        // Ganti teks log tiap 20%
        if(currentProgress % 20 === 0 && logIndex < logs.length) {
            loadingLog.innerText = logs[logIndex];
            logIndex++;
        }
        
        if(currentProgress >= 100) {
            clearInterval(interval);
            setTimeout(() => {
                document.getElementById('loadingTitle').innerText = "BERHASIL!";
                loadingLog.style.color = "var(--neon-green)";
                loadingLog.innerText = selectedNominal + " R$ Telah Dikirim!";
                
                setTimeout(() => {
                    overlay.classList.add('hidden');
                    loadingLog.style.color = "var(--neon-cyan)";
                    showScreen('screen-dashboard');
                    selectedNominal = 0;
                }, 2000);
            }, 500);
        }
    }, 200);
}

// 5. LOGIKA AUTO-GRIND
function toggleSwitch(el) {
    el.classList.toggle('active');
}

function startGrind() {
    overlay.classList.remove('hidden');
    document.getElementById('loadingTitle').innerText = "Menginjeksi Script...";
    progressBar.style.width = "0%";
    
    const grindLogs = [
        "[HOOK] Membaca Memory Address...",
        "[EXEC] Loading Auto-Farm Script...",
        "[BYPASS] Mematikan Anti-Cheat...",
        "[OK] Grinding Berjalan di Background!"
    ];
    
    let p = 0;
    let l = 0;
    const intv = setInterval(() => {
        p += 5;
        progressBar.style.width = p + "%";
        if(p % 25 === 0 && l < grindLogs.length) {
            loadingLog.innerText = grindLogs[l];
            l++;
        }
        if(p >= 100) {
            clearInterval(intv);
            setTimeout(() => {
                document.getElementById('loadingTitle').innerText = "GRINDING AKTIF!";
                loadingLog.innerText = "> Anda bisa menutup aplikasi ini.";
                setTimeout(() => {
                    overlay.classList.add('hidden');
                    showScreen('screen-dashboard');
                }, 2000);
            }, 500);
        }
    }, 100); // Sedikit lebih cepat dari robux
}

// 6. LOGIKA AFK & BOOSTER
function toggleAfk() {
    const btn = document.getElementById('btnAfk');
    const clock = document.getElementById('afkClock');
    
    if(!isAfkActive) {
        isAfkActive = true;
        btn.innerText = "MATIKAN AFK";
        btn.style.color = "var(--roblox-red)";
        btn.style.borderColor = "var(--roblox-red)";
        
        afkInterval = setInterval(() => {
            afkSeconds++;
            let h = Math.floor(afkSeconds / 3600).toString().padStart(2, '0');
            let m = Math.floor((afkSeconds % 3600) / 60).toString().padStart(2, '0');
            let s = (afkSeconds % 60).toString().padStart(2, '0');
            clock.innerText = `${h}:${m}:${s}`;
        }, 1000);
    } else {
        isAfkActive = false;
        btn.innerText = "AKTIFKAN AFK";
        btn.style.color = "var(--neon-cyan)";
        btn.style.borderColor = "var(--neon-cyan)";
        clearInterval(afkInterval);
    }
}

function boostSystem() {
    const fill = document.getElementById('boostFill');
    fill.style.width = "0%";
    setTimeout(() => fill.style.width = "100%", 500); // Animasi naik
    setTimeout(() => {
        alert("Sistem Berhasil Dioptimalkan!\nPing: 15ms\nRAM: 2GB Freed");
        fill.style.width = "0%";
    }, 2000);
}
