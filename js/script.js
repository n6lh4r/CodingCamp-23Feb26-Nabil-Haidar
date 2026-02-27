
/* ─── 1. CONFIG & WELCOMING MESSAGE ─── */
const CONFIG = {
  name: "Nabil Haidar",
  role: "Mahasiswa Teknik Informatika",
  footer: "Nabil Haidar"
};

(function initWelcome() {
  const set = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
  set("heroName",     CONFIG.name);
  set("welcomeMsg",   `Hi ${CONFIG.name}, Welcome To Website 👋`);
  set("aboutName",    CONFIG.name);
  set("logoNameText", CONFIG.name);
  set("footerName",   CONFIG.footer);

  // Set Role & Bio Mahasiswa IT
  const roleEl = document.querySelector(".about-role");
  if (roleEl) roleEl.textContent = CONFIG.role;

  const bioEl = document.querySelector(".about-bio-text");
  if (bioEl) {
    bioEl.textContent = "Mahasiswa Teknik Informatika yang sedang mendalami dunia software development dengan fokus pada clean code dan arsitektur yang efisien. Gue percaya bahwa menjadi developer bukan cuma soal ngetik kode, tapi soal gimana kita belajar memecahkan masalah kompleks menjadi solusi digital yang bermakna bagi orang banyak.";
  }

  document.title = `${CONFIG.name} | Portfolio`;
})();

/* ─── 2. NAVBAR & SCROLL ─── */
(function initNav() {
  const navbar   = document.getElementById("navbar");
  const sections = document.querySelectorAll("section[id]");
  const links    = document.querySelectorAll(".nav-link");
  
  window.addEventListener("scroll", () => {
    if (navbar) navbar.classList.toggle("scrolled", window.scrollY > 30);
    let cur = "";
    sections.forEach(s => { if (window.scrollY >= s.offsetTop - 110) cur = s.id; });
    links.forEach(a => a.classList.toggle("active", a.dataset.s === cur));
  }, { passive: true });
})();

/* ─── 3. HAMBURGER MENU ─── */
(function initHamburger() {
  const btn  = document.getElementById("hamburger");
  const menu = document.getElementById("navLinks");
  if (!btn) return;
  btn.addEventListener("click", () => menu.classList.toggle("open"));
  document.querySelectorAll(".nav-link").forEach(a => {
    a.addEventListener("click", () => menu.classList.remove("open"));
  });
})();

/* ─── 4. SKILL BARS ANIMATION ─── */
(function initSkillBars() {
  const section = document.getElementById("skillBars");
  if (!section) return;
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.querySelectorAll(".sb-fill").forEach((bar, i) => {
          setTimeout(() => { bar.style.width = bar.dataset.w + "%"; }, i * 150);
        });
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.3 });
  obs.observe(section);
})();

/* ─── 5. PORTFOLIO  ─── */
const PROJECTS = [
  {
    tag: "ui",
    title: "Coffee Shop App UI",
    desc: "UI mobile app pemesanan kopi dengan desain yang user-friendly.",
    img: "project1.png" 
  },
  {
    tag: "web",
    title: "PAMATA (Platform Mahasiswa Talenta).",
    desc: "Sebuah platform digital yang bertujuan menjadi media pusat pengelolaan dan publikasi event kampus.", 
    img: "project.2.png"
  },
];

const TAG_EMOJI = { ui: "🎨", web: "🌐" };
let currentItems = [];

function renderPortfolio(filter) {
  const grid = document.getElementById("portGrid");
  if (!grid) return;

  currentItems = filter === "all" ? PROJECTS : PROJECTS.filter(p => p.tag === filter);

  grid.innerHTML = currentItems.map((p, i) => {
    const thumb = p.img 
      ? `<img src="${p.img}" alt="${p.title}" loading="lazy" style="width:100%; height:100%; object-fit:cover;">`
      : `<div style="width:100%; height:100%; display:flex; align-items:center; justify-content:center; font-size:3rem; background:#222;">${TAG_EMOJI[p.tag]}</div>`;

    return `
      <div class="port-card reveal" onclick="openLightbox(${i})" style="cursor:pointer;">
        <div class="port-thumb" style="height:200px; overflow:hidden; position:relative; background:#111;">
          ${thumb}
          <div class="port-thumb-overlay" style="position:absolute; top:0; left:0; width:100%; height:100%; background:rgba(0,0,0,0.5); display:flex; align-items:center; justify-content:center; opacity:0; transition:0.3s;">
            <div style="color:#fff; border:1px solid #fff; padding:5px 15px; border-radius:20px;">👁 View</div>
          </div>
        </div>
        <div class="port-body" style="padding:15px;">
          <div class="port-tag" style="font-size:0.7rem; color:#ff6b00; text-transform:uppercase; margin-bottom:5px;">${p.tag === 'ui' ? 'UI/UX' : 'WEB DESIGN'}</div>
          <div class="port-name" style="font-weight:700; font-size:1.1rem; margin-bottom:5px;">${p.title}</div>
          <div class="port-desc" style="font-size:0.85rem; opacity:0.7;">${p.desc}</div>
        </div>
      </div>
    `;
  }).join("");

  document.querySelectorAll(".reveal").forEach(el => el.classList.add("visible"));
}

window.filterPort = function(type, btn) {
  document.querySelectorAll(".pf").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
  renderPortfolio(type);
};

/* ─── 6. LIGHTBOX ─── */
window.openLightbox = function(index) {
  const p = currentItems[index];
  const lb = document.getElementById("lightbox");
  const img = document.getElementById("lbImg");
  
  if (p.img) {
    img.src = p.img;
    img.style.display = "block";
  } else {
    img.style.display = "none";
  }

  document.getElementById("lbTag").textContent   = p.tag === "ui" ? "UI/UX" : "Web Design";
  document.getElementById("lbTitle").textContent = p.title;
  document.getElementById("lbDesc").textContent  = p.desc;
  
  lb.classList.add("open");
  document.body.style.overflow = "hidden";
};

window.closeLightbox = function() {
  document.getElementById("lightbox").classList.remove("open");
  document.body.style.overflow = "";
};

/* ─── 7. FORM SUBMISSION  ─── */
function initFormHandler() {
  const form = document.getElementById("contactForm");
  const resultPanel = document.getElementById("resultPanel");

  if (!form || !resultPanel) return;

  form.addEventListener("submit", function(e) {
    e.preventDefault(); 
    // Ambil input
    const nameInput = document.getElementById("fname");
    const tglInput  = document.getElementById("ftgl");
    const pesanInput = document.getElementById("fpesan");
    const genderInput = document.querySelector('input[name="gender"]:checked');

    // Reset error
    document.querySelectorAll(".err").forEach(el => el.classList.remove("show"));
    let isValid = true;

    // Validasi sederhana
    if (!nameInput.value.trim()) { document.getElementById("fnameErr").classList.add("show"); isValid = false; }
    if (!tglInput.value) { document.getElementById("ftglErr").classList.add("show"); isValid = false; }
    if (!genderInput) { document.getElementById("fgenderErr").classList.add("show"); isValid = false; }
    if (!pesanInput.value.trim()) { document.getElementById("fpesanErr").classList.add("show"); isValid = false; }

    if (!isValid) return;

    // Format Tanggal dan Waktu Sekarang
    const now = new Date();
    const timeString = now.toLocaleDateString('id-ID', { 
        weekday: 'long', year: 'numeric', month: 'long', day: 'numeric', 
        hour: '2-digit', minute: '2-digit' 
    });

    // Masukkan data ke Result Panel sebelah kanan
    resultPanel.innerHTML = `
      <div style="background: rgba(255,255,255,0.05); padding: 20px; border-radius: 12px; border-left: 4px solid #ff6b00;">
        <h4 style="margin-bottom: 15px; color: #ff6b00;">✅ Pesan Berhasil Terkirim</h4>
        <p style="margin-bottom: 10px; font-size: 0.9rem; opacity: 0.7;">Waktu: ${timeString}</p>
        <hr style="opacity: 0.1; margin-bottom: 15px;">
        <p><strong>Nama:</strong> ${nameInput.value}</p>
        <p><strong>Tgl Lahir:</strong> ${tglInput.value}</p>
        <p><strong>Gender:</strong> ${genderInput.value}</p>
        <p style="margin-top: 10px;"><strong>Pesan:</strong></p>
        <p style="font-style: italic; opacity: 0.8;">"${pesanInput.value}"</p>
      </div>
    `;

    // Reset form setelah submit
    form.reset();
  });
}

/* ─── 8. INITIALIZE ALL ─── */
document.addEventListener("DOMContentLoaded", () => {
  renderPortfolio("all");
  initFormHandler(); // Jalankan fungsi form

  // Photo 3D Tilt
  const blob = document.getElementById("photoBlob");
  if (blob) {
    blob.addEventListener("mousemove", e => {
      const r = blob.getBoundingClientRect();
      const dx = (e.clientX - r.left - r.width/2) / (r.width/2);
      const dy = (e.clientY - r.top - r.height/2) / (r.height/2);
      blob.style.transform = `perspective(700px) rotateX(${dy * -10}deg) rotateY(${dx * 10}deg) scale(1.02)`;
    });
    blob.addEventListener("mouseleave", () => {
      blob.style.transform = "perspective(700px) rotateX(0) rotateY(0) scale(1)";
    });
  }
});