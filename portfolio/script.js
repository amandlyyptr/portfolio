/* ===== BAHASA (default: Inggris) ===== */
let lang = "en";
const T = {
  en: {
    "curtain.welcome":"Welcome", "skip":"Skip",
    "nav.home":"Home","nav.about":"About","nav.skills":"Skills","nav.projects":"Projects","nav.exp":"Experience","nav.research":"Research & IPR","nav.certs":"Certificates","nav.contact":"Contact",
    "hero.hi":"Hi, I'm",
    "hero.sub":"Information Systems student at the Faculty of Engineering, Universitas Trunojoyo Madura. Turning problems into solutions through analysis, data, and technology.",
    "hero.cta1":"View Projects","hero.cta2":"Contact Me","hero.bubble":"Hi! I'm Amanda",
    "stat.projects":"Projects","stat.journal":"Journal","stat.ipr":"IPR","stat.certs":"Certificates",
    "about.title":"About Me",
    "about.lead":"Hello, I'm <b>Amanda Aulia Putri</b>, an Information Systems student at Universitas Trunojoyo Madura. To me, every project is a chance to understand a problem and turn an idea into a solution people can actually use.",
    "about.interests":"Interests",
    "int1.d":"Understanding business needs and turning them into solutions.",
    "int2.d":"Processing and visualizing data into insights.",
    "int3.d":"Designing systems that fit users' needs.",
    "int4.d":"Building websites and apps that are ready to use.",
    "edu.title":"Education","edu.utm.d":"Bachelor of Information Systems — Faculty of Engineering","edu.utm.y":"2023 – Present","edu.ma.d":"Science Track — Information Technology",
    "skills.title":"Skills",
    "me.title":"Let's turn ideas into <span class=\"grad\">solutions.</span>",
    "me.p":"A curious learner who enjoys analyzing problems, working with data, and building systems that people actually use.",
    "projects.title":"Projects",
    "projects.more":"Full project details & repositories are available on <a href=\"https://github.com/amandlyyptr\" target=\"_blank\" rel=\"noopener\">github.com/amandlyyptr ↗</a>",
    "all":"All","gh":"View details on GitHub",
    "exp.title":"Experience","exp.tag":"Internship · 1 month","exp.org":"Lamongan Regency Education Office",
    "exp.p":"Helped redesign the website of one division of the Lamongan Regency Education Office — the <b>PAUD Division</b> — and developed it through to completion.",
    "exp.proj":"Project: PAUD Division Website Redesign",
    "res.title":"Research & IPR","res.tag":"Journal Publication · Published",
    "res.journal":"Journal: <b>JGK (Jurnal Guru Kita)</b>","res.vol":"Vol. 10 · Issue 3","res.pages":"Pp. 1209–1220","res.date":"June 30, 2026",
    "hki1.tag":"IPR · Artwork · 2026","hki1.t":"\"COOGIL\" Packaging Label Design",
    "hki1.d":"Visual identity for an organic growing-media product based on cocopeat and cocofiber made from coconut husk.",
    "hki1.no":"Registration No.: 001367185 · Creator #2",
    "hki2.tag":"IPR · Computer Program · 2026","hki2.d":"Pond indicator and control prototype for integrated aquaculture systems.","hki2.no":"Registration No.: 001439327 · Creator #5",
    "hki.view":"View IPR","hki.dl":"Download PDF",
    "certs.title":"Certifications & Training",
    "foot.title":"Let's collaborate<span class=\"grad\">.</span>","foot.p":"Reach me through any of the channels below.",
    "end.thanks":"Thank you for visiting","end.sub":"See you soon!","end.top":"Back to top","end.stay":"Stay here"
  },
  id: {
    "curtain.welcome":"Selamat Datang", "skip":"Lewati",
    "nav.home":"Beranda","nav.about":"Tentang","nav.skills":"Skills","nav.projects":"Projects","nav.exp":"Pengalaman","nav.research":"Riset & HKI","nav.certs":"Sertifikat","nav.contact":"Kontak",
    "hero.hi":"Halo, saya",
    "hero.sub":"Mahasiswa Sistem Informasi, Fakultas Teknik, Universitas Trunojoyo Madura. Mengubah masalah menjadi solusi lewat analisis, data, dan teknologi.",
    "hero.cta1":"Lihat Projects","hero.cta2":"Hubungi Saya","hero.bubble":"Hai! Aku Amanda",
    "stat.projects":"Projects","stat.journal":"Jurnal","stat.ipr":"HKI","stat.certs":"Sertifikat",
    "about.title":"Tentang Saya",
    "about.lead":"Hallo, saya <b>Amanda Aulia Putri</b>, mahasiswa Sistem Informasi Universitas Trunojoyo Madura. Bagi saya, setiap project adalah kesempatan untuk memahami masalah dan mengubah ide menjadi solusi yang bisa digunakan.",
    "about.interests":"Ketertarikan",
    "int1.d":"Memahami kebutuhan bisnis dan menerjemahkannya menjadi solusi.",
    "int2.d":"Mengolah dan memvisualisasikan data menjadi insight.",
    "int3.d":"Merancang sistem yang sesuai kebutuhan pengguna.",
    "int4.d":"Membangun website dan aplikasi yang siap dipakai.",
    "edu.title":"Pendidikan","edu.utm.d":"S1 Sistem Informasi — Fakultas Teknik","edu.utm.y":"2023 – Sekarang","edu.ma.d":"Jurusan MIPA Teknologi Informasi",
    "skills.title":"Skills",
    "me.title":"Mari ubah ide menjadi <span class=\"grad\">solusi.</span>",
    "me.p":"Pembelajar yang senang menganalisis masalah, mengolah data, dan membangun sistem yang benar-benar dipakai.",
    "projects.title":"Projects",
    "projects.more":"Detail project & repository lengkap ada di <a href=\"https://github.com/amandlyyptr\" target=\"_blank\" rel=\"noopener\">github.com/amandlyyptr ↗</a>",
    "all":"Semua","gh":"Lihat detail di GitHub",
    "exp.title":"Pengalaman","exp.tag":"Magang · 1 bulan","exp.org":"Dinas Pendidikan Kabupaten Lamongan",
    "exp.p":"Membantu merancang ulang website salah satu bidang di Dinas Pendidikan Kabupaten Lamongan, yaitu <b>Bidang PAUD</b>, serta mengembangkan website tersebut sampai selesai.",
    "exp.proj":"Project: Redesign Website Bidang PAUD",
    "res.title":"Riset & HKI","res.tag":"Publikasi Jurnal · Published",
    "res.journal":"Jurnal: <b>JGK (Jurnal Guru Kita)</b>","res.vol":"Vol. 10 · No. 3","res.pages":"Hal. 1209–1220","res.date":"30 Juni 2026",
    "hki1.tag":"HKI · Seni Gambar · 2026","hki1.t":"Desain Label Kemasan \"COOGIL\"",
    "hki1.d":"Identitas visual produk media tanam organik berbasis cocopeat dan cocofiber hasil pemanfaatan serabut kelapa.",
    "hki1.no":"No. Pencatatan: 001367185 · Pencipta ke-2",
    "hki2.tag":"HKI · Program Komputer · 2026","hki2.d":"Prototype indikator dan kontrol kolam untuk sistem akuakultur terintegrasi.","hki2.no":"No. Pencatatan: 001439327 · Pencipta ke-5",
    "hki.view":"Lihat HKI","hki.dl":"Unduh PDF",
    "certs.title":"Sertifikasi & Training",
    "foot.title":"Mari berkolaborasi<span class=\"grad\">.</span>","foot.p":"Hubungi saya lewat salah satu kanal berikut.",
    "end.thanks":"Terima kasih sudah berkunjung","end.sub":"Sampai jumpa lagi!","end.top":"Kembali ke atas","end.stay":"Tetap di sini"
  }
};
const L = k => T[lang][k];

/* ===== DATA ===== */
const skillGroups = [
  {t:{en:"Programming",id:"Pemrograman"}, ic:"code", items:["HTML","CSS","JavaScript","PHP","Python","Java","Dart","SQL"]},
  {t:{en:"Web Development",id:"Pengembangan Web"}, ic:"globe", items:["React","Laravel","Bootstrap","Tailwind CSS","Node.js"]},
  {t:{en:"Mobile Development",id:"Pengembangan Mobile"}, ic:"phone", items:["Flutter"]},
  {t:{en:"Database & Backend",id:"Database & Backend"}, ic:"database", items:["MySQL","Supabase","Firebase"]},
  {t:{en:"Data & Analysis",id:"Data & Analisis"}, ic:"chart", items:["Microsoft Excel","Google Sheets","Python","Pandas","NumPy","Matplotlib","Power BI","SQL"]}
];
// nama file logo ada di folder img/skills/
const skillLogo = {
  "HTML":"html5","CSS":"css3","JavaScript":"javascript","PHP":"php","Python":"python","Java":"java","Dart":"dart","SQL":"sql",
  "React":"react","Laravel":"laravel","Bootstrap":"bootstrap","Tailwind CSS":"tailwindcss","Node.js":"nodejs","Flutter":"flutter",
  "MySQL":"mysql","Supabase":"supabase","Firebase":"firebase","Microsoft Excel":"excel","Google Sheets":"sheets",
  "Pandas":"pandas","NumPy":"numpy","Matplotlib":"matplotlib","Power BI":"powerbi"
};

const GH = "https://github.com/amandlyyptr";
const projects = [
  {t:{en:"Online Book Store App",id:"Aplikasi Penjualan Buku Online"},g:GH+"/ProjectPemvis3A_230441100017_AmandaAuliaPutri",c:"Desktop",i:"book",lg:["java"],s:["Java Swing"],
   d:{en:"Online book store app built with Java Swing, featuring an interactive GUI.",id:"Aplikasi penjualan buku online berbasis Java Swing dengan berbagai fitur GUI interaktif."}},
  {t:{en:"Catering Finder App",id:"Aplikasi Pencarian Catering"},g:GH+"/aplikasicatering",c:"Mobile",i:"utensils",lg:["flutter","dart"],s:["Flutter","Dart"],
   d:{en:"Mobile catering search app built with Flutter and Dart, with a modern and responsive design.",id:"Aplikasi mobile pencarian catering menggunakan Flutter dan Dart dengan desain modern dan responsif."}},
  {t:{en:"ERP Website",id:"Website ERP"},g:GH+"/web_erp",c:"Web",i:"factory",s:["ERP","Web"],
   d:{en:"A simple ERP website that helps manage business processes at a shoe company.",id:"Website sistem ERP sederhana yang membantu manajemen proses bisnis perusahaan sepatu."}},
  {t:{en:"FORECAST",id:"FORECAST"},g:GH+"/Forecasting",c:"Data",i:"trend",s:["ARIMA","Forecasting"],
   d:{en:"Sales forecasting system using the ARIMA method.",id:"Sistem peramalan penjualan menggunakan metode ARIMA."}},
  {t:{en:"PAUD Division Website — Lamongan Education Office",id:"Website Bidang PAUD — Dinas Pendidikan Kab. Lamongan"},g:GH+"/WebsitePAUD",c:"Web",i:"school",s:["Web Development","Redesign"],
   d:{en:"Redesigned the PAUD division website of the Lamongan Regency Education Office and developed it through to completion.",id:"Merancang ulang website Bidang PAUD Dinas Pendidikan Kabupaten Lamongan dan mengembangkannya sampai selesai."}},
  {t:{en:"Business Intelligence Dashboard",id:"Dashboard Business Intelligence"},g:GH+"/Business-Intelligence",c:"Data",i:"chart",s:["Business Intelligence","Data Analysis"],
   d:{en:"Business Intelligence dashboard project that presents data visually and clearly.",id:"Project dashboard Business Intelligence untuk menyajikan data secara visual dan mudah dipahami."}},
  {t:{en:"Spice Classification App",id:"Aplikasi Klasifikasi Rempah"},g:GH+"/klasifikasi-rempah-cnn",c:"ML & IoT",i:"leaf",lg:["python"],s:["CNN","Machine Learning","Streamlit"],
   d:{en:"Streamlit app for spice classification using CNN and machine learning methods.",id:"Aplikasi Streamlit untuk klasifikasi rempah menggunakan CNN dan metode machine learning."}},
  {t:{en:"IoT Monitoring & Telegram Notification",id:"IoT Monitoring & Telegram Notification"},g:GH+"/ioT-DHT-dan-Telegram",c:"ML & IoT",i:"wifi",s:["IoT","Telegram","Sensor"],
   d:{en:"Sensor data monitoring with automatic Telegram notifications, including circuit design.",id:"Monitoring data sensor dan notifikasi otomatis ke Telegram, termasuk perancangan rangkaian."}},
  {t:{en:"Decision Support System",id:"Sistem Pendukung Keputusan"},g:GH+"/SpkMoora",c:"Web",i:"scale",s:["MOORA","Web"],
   d:{en:"Decision Support System website using the MOORA method.",id:"Website Sistem Pendukung Keputusan menggunakan metode MOORA."}}
];

const certs = [
  {t:"Python 101 for Data Science",p:{en:"Cognitive Class — IBM Developer Skills Network",id:"Cognitive Class — IBM Developer Skills Network"},
   w:{en:"September 11, 2025 · Code PY0101EN · Passing grade",id:"11 September 2025 · Kode PY0101EN · Passing grade"},b:"code"},
  {t:"Study Case Bootcamp — Data Analyst with SQL & Python",p:{en:"DQLab × XERATIC × UMN",id:"DQLab × XERATIC × UMN"},w:{en:"2025",id:"2025"},b:"chart"},
  {t:"Study Case Bootcamp — Machine Learning & AI for Beginner",p:{en:"DQLab × XERATIC × UMN",id:"DQLab × XERATIC × UMN"},w:{en:"2025",id:"2025"},b:"chip"},
  {t:"Mini Bootcamp — Introduction to Data Analytics Batch 8",p:{en:"DQLab × XERATIC × UMN",id:"DQLab × XERATIC × UMN"},w:{en:"2025 · Participation",id:"2025 · Partisipasi"},b:"trend"},
  {t:{en:"SMA Double Track — Computer Operator",id:"SMA Double Track — Operator Komputer"},p:{en:"East Java Provincial Education Office × ITS",id:"Dinas Pendidikan Prov. Jawa Timur × ITS"},
   w:{en:"May 8, 2023 · Grade: Very Good",id:"8 Mei 2023 · Predikat: Sangat Baik"},b:"monitor"}
];

const $ = s => document.querySelector(s);
const fine = matchMedia("(hover:hover) and (pointer:fine)").matches;
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ===== ILUSTRASI SAMPUL PROJECT ===== */
function art(c){
  const W = "rgba(255,255,255,";
  const a = {
    "Web": `<rect x="50" y="26" width="220" height="116" rx="10" fill="${W}.1)" stroke="${W}.5)"/><rect x="50" y="26" width="220" height="20" rx="10" fill="${W}.18)"/><circle cx="64" cy="36" r="3" fill="${W}.8)"/><circle cx="75" cy="36" r="3" fill="${W}.5)"/><circle cx="86" cy="36" r="3" fill="${W}.3)"/><rect x="64" y="58" width="90" height="10" rx="5" fill="${W}.55)"/><rect x="64" y="77" width="140" height="6" rx="3" fill="${W}.25)"/><rect x="64" y="89" width="118" height="6" rx="3" fill="${W}.25)"/><rect x="64" y="108" width="54" height="18" rx="9" fill="${W}.75)"/><rect x="200" y="58" width="56" height="68" rx="8" fill="${W}.2)"/>`,
    "Mobile": `<rect x="120" y="10" width="80" height="140" rx="16" fill="${W}.1)" stroke="${W}.55)" stroke-width="2"/><rect x="146" y="16" width="28" height="5" rx="3" fill="${W}.4)"/><rect x="130" y="32" width="60" height="30" rx="8" fill="${W}.25)"/><rect x="130" y="70" width="60" height="9" rx="4" fill="${W}.5)"/><rect x="130" y="86" width="44" height="6" rx="3" fill="${W}.25)"/><rect x="130" y="102" width="60" height="9" rx="4" fill="${W}.5)"/><rect x="130" y="118" width="44" height="6" rx="3" fill="${W}.25)"/><circle cx="70" cy="50" r="14" fill="${W}.15)"/><circle cx="256" cy="110" r="18" fill="${W}.15)"/>`,
    "Data": `<line x1="50" y1="136" x2="270" y2="136" stroke="${W}.4)"/><line x1="50" y1="24" x2="50" y2="136" stroke="${W}.4)"/><rect x="66" y="92" width="26" height="44" rx="4" fill="${W}.35)"/><rect x="104" y="70" width="26" height="66" rx="4" fill="${W}.5)"/><rect x="142" y="82" width="26" height="54" rx="4" fill="${W}.35)"/><rect x="180" y="48" width="26" height="88" rx="4" fill="${W}.65)"/><rect x="218" y="36" width="26" height="100" rx="4" fill="${W}.85)"/><polyline points="79,80 117,58 155,70 193,36 231,24" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`,
    "ML & IoT": `<rect x="120" y="50" width="80" height="60" rx="10" fill="${W}.15)" stroke="${W}.7)" stroke-width="2"/><rect x="142" y="68" width="36" height="24" rx="4" fill="${W}.55)"/><g stroke="${W}.55)" stroke-width="3" stroke-linecap="round"><line x1="132" y1="50" x2="132" y2="36"/><line x1="160" y1="50" x2="160" y2="36"/><line x1="188" y1="50" x2="188" y2="36"/><line x1="132" y1="110" x2="132" y2="124"/><line x1="160" y1="110" x2="160" y2="124"/><line x1="188" y1="110" x2="188" y2="124"/><line x1="120" y1="80" x2="64" y2="80"/><line x1="200" y1="80" x2="256" y2="80"/></g><circle cx="60" cy="80" r="8" fill="${W}.8)"/><circle cx="260" cy="80" r="8" fill="${W}.8)"/><circle cx="132" cy="30" r="5" fill="${W}.5)"/><circle cx="188" cy="30" r="5" fill="${W}.5)"/>`,
    "Desktop": `<rect x="44" y="22" width="232" height="120" rx="8" fill="${W}.1)" stroke="${W}.5)"/><rect x="44" y="22" width="232" height="18" rx="8" fill="${W}.2)"/><rect x="44" y="40" width="52" height="102" fill="${W}.12)"/><rect x="54" y="52" width="32" height="6" rx="3" fill="${W}.5)"/><rect x="54" y="66" width="32" height="6" rx="3" fill="${W}.3)"/><rect x="54" y="80" width="32" height="6" rx="3" fill="${W}.3)"/><rect x="108" y="52" width="44" height="34" rx="6" fill="${W}.3)"/><rect x="160" y="52" width="44" height="34" rx="6" fill="${W}.3)"/><rect x="212" y="52" width="52" height="34" rx="6" fill="${W}.3)"/><rect x="108" y="96" width="156" height="34" rx="6" fill="${W}.2)"/>`
  };
  return `<svg class="art" viewBox="0 0 320 160" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${a[c] || a.Web}</svg>`;
}

/* ===== RENDER ===== */
const chip = s => `<span class="sk"><img src="img/skills/${skillLogo[s]}.svg" alt="" loading="lazy" onerror="this.remove()"></span>${s}`;
const flat = [...new Set(skillGroups.flatMap(g => g.items))];
$("#marquee").innerHTML = [...flat, ...flat].map(s => `<span class="mchip">${chip(s)}</span>`).join("");
const tx = v => typeof v === "string" ? v : v[lang];

function renderSkills(instant){
  $("#skillsGrid").innerHTML = skillGroups.map(g =>
    `<div class="card skill-card tilt reveal${instant?" in":""}"><h3>${icon(g.ic)} ${g.t[lang]}</h3><ul>${g.items.map(x => `<li>${chip(x)}</li>`).join("")}</ul></div>`).join("");
}
const cats = ["all", ...new Set(projects.map(p => p.c))];
let curCat = "all";
function renderFilters(){
  $("#filters").innerHTML = cats.map(c => `<button class="${c===curCat?'on':''}" data-c="${c}">${c==="all" ? L("all") : c}</button>`).join("");
}
function renderProjects(){
  const list = projects.map((p,i)=>({...p,n:i+1})).filter(p => curCat==="all" || p.c===curCat);
  $("#projectsGrid").innerHTML = list.map((p,i) => {
    const num = String(p.n).padStart(2,"0");
    return `
    <a class="prow" href="${p.g}" target="_blank" rel="noopener" style="animation-delay:${i*60}ms" aria-label="${p.t[lang]} — ${L("gh")}">
      <span class="pr-num">${num}</span>
      <div class="pr-main">
        <div class="pr-top"><span class="pr-ico">${icon(p.i)}</span><span class="pr-cat">${p.c}</span></div>
        <h3>${p.t[lang]}</h3>
        <p>${p.d[lang]}</p>
      </div>
      <div class="pr-side">
        <div class="pr-tags">${(p.lg||[]).map(l=>`<span class="pr-logo"><img src="img/skills/${l}.svg" alt="" onerror="this.parentNode.remove()"></span>`).join("")}${p.s.map(x=>`<span class="pr-tag">${x}</span>`).join("")}</div>
        <span class="pr-go">${L("gh")} ${icon("arrow")}</span>
      </div>
    </a>`;}).join("");
  bindTilt();
}
$("#filters").addEventListener("click", e => {
  if(e.target.tagName !== "BUTTON") return;
  curCat = e.target.dataset.c;
  document.querySelectorAll("#filters button").forEach(b => b.classList.toggle("on", b.dataset.c === curCat));
  renderProjects();
});
function renderCerts(instant){
  $("#certsGrid").innerHTML = certs.map(c => `
    <div class="card cert tilt reveal${instant?" in":""}"><span class="badge">${icon(c.b)}</span>
      <h3>${tx(c.t)}</h3><p class="by">${tx(c.p)}</p><p class="when">${tx(c.w)}</p></div>`).join("");
}
renderSkills(); renderFilters(); renderCerts();

$("#year").textContent = new Date().getFullYear();

/* ===== 3D TILT ===== */
function bindTilt(){
  if(!fine) return;
  document.querySelectorAll(".tilt:not([data-t])").forEach(el => {
    el.dataset.t = 1;
    el.addEventListener("pointermove", e => {
      const r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      el.style.setProperty("--mx", x*100 + "%"); el.style.setProperty("--my", y*100 + "%");
      el.style.transform = `perspective(900px) rotateX(${(.5-y)*7}deg) rotateY(${(x-.5)*7}deg) translateY(-4px)`;
    });
    el.addEventListener("pointerleave", () => el.style.transform = "");
  });
}
renderProjects();
hydrateIcons();

/* ===== REVEAL + COUNTERS ===== */
const io = new IntersectionObserver(es => es.forEach(e => {
  if(!e.isIntersecting) return;
  e.target.classList.add("in");
  e.target.querySelectorAll?.("[data-count]").forEach(count);
  io.unobserve(e.target);
}), {threshold:.15});
const heroEls = [];
document.querySelectorAll(".reveal").forEach((el,i) => {
  if(el.closest(".hero")){ heroEls.push(el); return; }   // hero muncul setelah tirai terbuka
  el.style.transitionDelay = ((i%3)*.08) + "s";
  io.observe(el);
});
function showHero(){
  heroEls.forEach((el,i) => {
    el.style.transitionDelay = (el.classList.contains("hero-photo") ? .2 : .9 + i*.12) + "s";
    el.classList.add("in");
    el.querySelectorAll("[data-count]").forEach(count);
  });
}
function count(el){
  const to = +el.dataset.count; let n = 0;
  const step = () => { n += Math.max(1, to/40); if(n >= to){ el.textContent = to + "+"; return; } el.textContent = Math.floor(n); requestAnimationFrame(step); };
  step();
}

/* ===== INTRO: TIRAI -> HERO -> AUTO-SCROLL ===== */
history.scrollRestoration = "manual"; scrollTo(0,0);
const root = document.documentElement, curtain = $("#curtain"), autoBtn = $("#autoBtn");
let introStarted = false, timers = [];
const later = (fn, ms) => timers.push(setTimeout(fn, ms));
root.classList.add("locked");

function endIntro(){ curtain.classList.add("gone"); root.classList.remove("locked"); onScroll(); }
function startIntro(){
  if(introStarted) return; introStarted = true;
  $("#loader").classList.add("hide");
  if(reduce){ document.body.classList.add("opening","opened"); showHero(); endIntro(); return; }
  later(() => document.body.classList.add("opening"), 1300);
  later(() => { document.body.classList.add("opened"); showHero(); }, 2900);
  later(() => boing(), 9300);
  later(endIntro, 5200);
  later(startAuto, 10200);
}
function skipIntro(){
  timers.forEach(clearTimeout); timers = [];
  introStarted = true;
  $("#loader").classList.add("hide");
  document.body.classList.add("opening","opened");
  showHero(); endIntro();
}
$("#skip").addEventListener("click", skipIntro);
window.addEventListener("load", () => setTimeout(startIntro, 600));
setTimeout(startIntro, 3000);

/* ===== AUTO-SCROLL ===== */
let auto = false, apos = 0, alast = 0, araf = 0;
function autoUI(){ autoBtn.innerHTML = icon(auto ? "pause" : "play") + " Auto-scroll"; autoBtn.classList.toggle("on", auto); }
function tick(t){
  if(!auto) return;
  const dt = Math.min(50, t - alast) / 1000; alast = t;
  apos += 85 * dt;
  const max = document.documentElement.scrollHeight - innerHeight;
  scrollTo({top: apos, behavior: "instant"});
  if(apos >= max){ stopAuto(); return; }
  araf = requestAnimationFrame(tick);
}
function startAuto(){
  if(auto) return; auto = true; apos = scrollY; alast = performance.now();
  root.classList.add("autoscroll"); root.style.scrollBehavior = "auto";
  autoUI(); araf = requestAnimationFrame(tick);
}
function stopAuto(){ auto = false; cancelAnimationFrame(araf); root.classList.remove("autoscroll"); root.style.scrollBehavior = ""; autoUI(); }
["wheel","touchstart","keydown","mousedown"].forEach(ev => addEventListener(ev, e => {
  if(e.target.closest && e.target.closest("#autoBtn")) return;
  if(auto) stopAuto();
}, {passive:true}));
autoBtn.addEventListener("click", () => auto ? stopAuto() : startAuto());
autoUI();

/* ===== NAV + KURSOR SEMANGKA ===== */
const nav = $("#nav"), prog = $("#progress"), linksEl = $("#links"), melon = $("#melon");
const navLinks = [...document.querySelectorAll(".links a")];
const navSecs = navLinks.map(a => document.querySelector(a.getAttribute("href")));
let curTab = null;
function moveMelon(a, tap){
  if(!a){ melon.classList.remove("show"); return; }
  const lr = linksEl.getBoundingClientRect(), ar = a.getBoundingClientRect();
  melon.style.transform = `translateX(${ar.left - lr.left + ar.width/2 - 5}px)`;
  melon.classList.add("show");
  if(tap){ melon.classList.remove("tap"); void melon.offsetWidth; melon.classList.add("tap"); }
}
function onScroll(){
  // 1) BACA semua dulu
  const y = scrollY, sh = document.documentElement.scrollHeight, max = sh - innerHeight;
  let idx = 0;
  navSecs.forEach((s,i) => { if(s && y >= s.offsetTop - 160) idx = i; });
  if(y + innerHeight >= sh - 6) idx = navLinks.length - 1;
  // 2) baru TULIS
  nav.classList.toggle("scrolled", y > 30);
  prog.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
  if(idx !== curTab){
    const first = curTab === null; curTab = idx;
    navLinks.forEach((a,i) => a.classList.toggle("active", i === idx));
    moveMelon(navLinks[idx], !first);
  }
  checkEnd();
}
let scTick = false;
addEventListener("scroll", () => { if(scTick) return; scTick = true; requestAnimationFrame(() => { scTick = false; onScroll(); }); }, {passive:true});
addEventListener("resize", () => { if(curTab !== null) moveMelon(navLinks[curTab], false); });
$("#burger").onclick = () => { $("#burger").classList.toggle("open"); linksEl.classList.toggle("open"); };
navLinks.forEach(a => a.addEventListener("click", () => { $("#burger").classList.remove("open"); linksEl.classList.remove("open"); }));

/* ===== GANTI BAHASA (EN <-> ID) ===== */
const langBtn = $("#langBtn");
function applyLang(l){
  lang = l;
  document.documentElement.lang = l;
  document.querySelectorAll("[data-k]").forEach(el => { const v = T[l][el.dataset.k]; if(v !== undefined) el.innerHTML = v; });
  renderSkills(true); renderFilters(); renderProjects(); renderCerts(true);
  hydrateIcons();
  langBtn.dataset.l = l;
  requestAnimationFrame(() => { if(curTab !== null) moveMelon(navLinks[curTab], false); });
}
langBtn.addEventListener("click", () => applyLang(lang === "en" ? "id" : "en"));

/* ===== TIRAI PENUTUP SAAT SAMPAI DI BAWAH ===== */
const endC = $("#curtainEnd");
let endState = "idle", endTimer = 0;            // idle | closed | dismissed
const nearBottom = () => scrollY + innerHeight >= document.documentElement.scrollHeight - 6;
function checkEnd(){
  if(!curtain.classList.contains("gone")) return;      // jangan ganggu tirai pembuka
  if(endState === "idle"){
    if(nearBottom()) closeEnd();                        // langsung menutup begitu sampai di dasar
  } else if(endState === "dismissed" && scrollY + innerHeight < document.documentElement.scrollHeight - 300){
    endState = "idle";                                  // boleh menutup lagi kalau kembali ke bawah
  }
}
function closeEnd(){
  endState = "closed"; stopAuto();
  endC.setAttribute("aria-hidden", "false");
  endC.classList.add("show"); void endC.offsetWidth; endC.classList.add("close");
  root.classList.add("locked");
}
function openEnd(toTop){
  endState = toTop ? "idle" : "dismissed";
  endC.classList.remove("close");
  setTimeout(() => { endC.classList.remove("show"); endC.setAttribute("aria-hidden", "true"); }, 3300);
  setTimeout(() => root.classList.remove("locked"), 1200);
  if(toTop) setTimeout(() => scrollTo({top:0, behavior:"smooth"}), 1300);
}
$("#endTop").addEventListener("click", () => openEnd(true));
$("#endStay").addEventListener("click", () => openEnd(false));
addEventListener("keydown", e => { if(e.key === "Escape" && endState === "closed") openEnd(false); });

/* ===== CURSOR GLOW ===== */
const glow = $("#cursorGlow");
addEventListener("pointermove", e => { glow.style.left = e.clientX + "px"; glow.style.top = e.clientY + "px"; }, {passive:true});

/* ===== FOTO HERO: KLIK UNTUK BOING ===== */
const ph = $("#wiggle");
function boing(){
  ph.classList.remove("pop"); void ph.offsetWidth; ph.classList.add("pop");
  setTimeout(() => ph.classList.remove("pop"), 950);
}
ph.addEventListener("click", boing);

/* ===== TOMBOL MAGNETIK ===== */
if(fine) document.querySelectorAll(".magnetic").forEach(b => {
  b.addEventListener("pointermove", e => {
    const r = b.getBoundingClientRect();
    b.style.transform = `translate(${(e.clientX-r.left-r.width/2)*.25}px,${(e.clientY-r.top-r.height/2)*.35}px)`;
  });
  b.addEventListener("pointerleave", () => b.style.transform = "");
});

/* ===== BACKGROUND: BINTANG & METEOR JATUH ===== */
(function(){
  const cv = $("#bg"), ctx = cv.getContext("2d");
  const dpr = Math.min(devicePixelRatio || 1, 2);
  let W, H, stars = [], mets = [], nextAt = 0;
  function resize(){
    W = innerWidth; H = innerHeight;
    cv.width = W*dpr; cv.height = H*dpr; cv.style.width = W + "px"; cv.style.height = H + "px";
    ctx.setTransform(dpr,0,0,dpr,0,0);
    stars = Array.from({length: Math.floor(W*H/7000)}, () => ({
      x:Math.random()*W, y:Math.random()*H, r:Math.random()*1.3+.3,
      ph:Math.random()*6.283, sp:.4+Math.random()*1.4, rose:Math.random()<.3
    }));
  }
  addEventListener("resize", resize); resize();
  function spawn(){
    const fromTop = Math.random() < .7;
    const x = fromTop ? W*(.25 + Math.random()*.9) : W + 30;
    const y = fromTop ? -30 : Math.random()*H*.5;
    const sp = 6 + Math.random()*7, a = (Math.PI*.5) + (.45 + Math.random()*.35);   // arah jatuh ke kiri-bawah
    mets.push({x, y, vx:Math.cos(a)*sp, vy:Math.sin(a)*sp, len:90 + Math.random()*150, w:1 + Math.random()*1.6, rose:Math.random()<.4});
  }
  function drawStars(t){
    stars.forEach(s => {
      const o = reduce ? .6 : .35 + .65*Math.abs(Math.sin(t*.001*s.sp + s.ph));
      ctx.globalAlpha = o; ctx.fillStyle = s.rose ? "#ffc2cb" : "#ffffff";
      ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, 6.283); ctx.fill();
    });
    ctx.globalAlpha = 1;
  }
  let last = 0;
  function frame(t){
    const k = Math.min(3, (t - last) / 16.7 || 1); last = t;
    ctx.clearRect(0,0,W,H);
    drawStars(t);
    if(!reduce){
      if(t > nextAt && mets.length < 6){ spawn(); nextAt = t + 600 + Math.random()*1600; }
      mets = mets.filter(m => m.x > -m.len - 40 && m.y < H + m.len + 40);
      mets.forEach(m => {
        m.x += m.vx*k; m.y += m.vy*k;
        const d = Math.hypot(m.vx, m.vy), tx = m.x - m.vx/d*m.len, ty = m.y - m.vy/d*m.len;
        const g = ctx.createLinearGradient(m.x, m.y, tx, ty);
        g.addColorStop(0, m.rose ? "rgba(255,194,203,.95)" : "rgba(255,255,255,.95)");
        g.addColorStop(.4, "rgba(212,68,91,.45)");
        g.addColorStop(1, "rgba(212,68,91,0)");
        ctx.strokeStyle = g; ctx.lineWidth = m.w; ctx.lineCap = "round";
        ctx.beginPath(); ctx.moveTo(m.x, m.y); ctx.lineTo(tx, ty); ctx.stroke();
        ctx.fillStyle = "rgba(255,255,255,.18)"; ctx.beginPath(); ctx.arc(m.x, m.y, m.w*3.2, 0, 6.283); ctx.fill();
        ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.arc(m.x, m.y, m.w*1.1, 0, 6.283); ctx.fill();
      });
    }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();

onScroll();