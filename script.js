/* ==========================================================================
   ANGGA WIRA LAKSANA — INTERACTIVE PORTFOLIO ENGINE
   ========================================================================== */

(() => {
  "use strict";

  // ------------------------------------------------------------------------
  // 1. BILINGUAL DICTIONARY (ID / EN)
  // ------------------------------------------------------------------------
  let currentLang = "id";

  const i18n = {
    id: {
      "nav.about": "Tentang",
      "nav.experience": "Pengalaman",
      "nav.projects": "Proyek",
      "nav.stack": "Tech Stack",
      "nav.contact": "Kontak",
      "nav.cmd": "Menu",

      "hero.status": "Tersedia untuk Proyek Mobile, Web & IoT • Cirebon, ID",
      "hero.title1": "Merancang",
      "hero.title2": "Mobile, Web",
      "hero.title3": "& Sistem Terkoneksi.",
      "hero.desc":
        "Saya <strong>Angga Wira Laksana</strong>, Sarjana Teknik Elektro Universitas Padjadjaran yang memadukan rekayasa perangkat lunak modern (Mobile &amp; Web) dengan pemahaman mendalam tentang perangkat keras elektronik dan Internet of Things (IoT).",
      "hero.ctaProjects": "Jelajahi Proyek",
      "hero.ctaContact": "Hubungi Saya",
      "hero.m1": "Peran & Proyek IT",
      "hero.m2": "IPK Teknik Elektro Unpad",
      "hero.m3": "Bahasa Pemrograman Inti",

      "about.title": "Menjembatani Perangkat Keras, Backend, hingga Aplikasi Mobile.",
      "about.sub": "Kombinasi latar belakang Teknik Elektro dan pengalaman pengembangan perangkat lunak end-to-end.",
      "about.bioTag": "PROFIL SINGKAT",
      "about.bioHead": "Developer Multi-Disiplin dari Cirebon, Jawa Barat",
      "about.bioText1":
        "Lulusan Sarjana Teknik Elektro Universitas Padjadjaran (IPK 3.22) dengan fokus kuat pada pengembangan aplikasi Mobile dan Web, serta ketertarikan mendalam pada desain perangkat keras elektronik dan ekosistem Internet of Things (IoT).",
      "about.bioText2":
        "Terbiasa membangun sistem dari hulu ke hilir: mulai dari merancang skema database PostgreSQL/MySQL/Firebase, mengembangkan backend Laravel & API, merilis aplikasi Android ke Google Play Store, hingga memprogram mikrokontroler robot riset.",
      "about.hl1Label": "Pendidikan",
      "about.hl2Label": "Akademik",
      "about.gradCaption": "Lulusan Teknik Elektro • IPK 3.22 • Asisten Dosen Pengembangan Aplikasi Mobile",
      "about.galleryTag": "MOMEN & KOLABORASI",
      "about.gal1": "Eksplorasi",
      "about.gal2": "Akademik",
      "about.galCap1": "Adaptif di lapangan maupun di balik layar — siap menghadapi tantangan teknis baru.",
      "about.galCap2": "Kolaborasi aktif dalam kegiatan akademik, asisten dosen, dan organisasi mahasiswa.",
      "about.archTag": "ARSITEKTUR KEAHLIAN",
      "about.archHead": "Full-Spectrum Engineering",
      "about.orgTag": "ORGANISASI & KEPEMIMPINAN",
      "about.orgHead": "Aktif di Riset Robotik & Himpunan Mahasiswa",
      "about.org1": "<strong>Head of Regeneration Department</strong> — Himpunan Mahasiswa Teknik Elektro Unpad",
      "about.org2": "<strong>Staff of R&amp;D Technology (Robotics Division)</strong> — Universitas Padjadjaran",
      "about.org3": "<strong>Staff of COVID Robot Team</strong> — Riset Robot Penanganan COVID-19",
      "about.org4": "<strong>Staff of Regeneration Department</strong> — Himpunan Mahasiswa Teknik Elektro",
      "about.org5": "<strong>Staff of Resource Dev., Students &amp; Organizations</strong> — Ikatan Mahasiswa Cirebon",

      "exp.title": "Riwayat Rekayasa & Pengalaman Kerja",
      "exp.fAll": "Semua",
      "exp.fMob": "Mobile & Web",
      "exp.fBack": "Backend & ERP",
      "exp.fIot": "IoT & IT Infra",
      "exp.1sen1": "Mengembangkan website utama 1Sen serta membuat landing page untuk 1 Sen Wallet.",
      "exp.1sen2": "Membangun aplikasi mobile 1 Sen Wallet untuk pengguna dan aplikasi mobile terpisah untuk admin.",
      "exp.1sen3": "Merancang dan mengelola struktur database 1 Sen Wallet serta melakukan hosting backend di Hostinger.",
      "exp.1sen4": "Menjalankan pengujian di Google Play Store hingga proses deployment aplikasi ke produksi.",
      "exp.tpi1": "Melaksanakan upgrade PC di berbagai cabang OTO Group: penggantian HDD ke SSD baru dan penambahan kapasitas RAM.",
      "exp.tpi2": "Melakukan backup penuh dan migrasi data (Drive C, D, email, bookmarks, favorites) ke SSD baru tanpa kehilangan data.",
      "exp.tpi3": "Mengonfigurasi drive mapping jaringan, shared printers, dan scanners untuk operasional cabang.",
      "exp.tpi4": "Instalasi & aktivasi Windows, Microsoft Office, aplikasi esensial, serta konfigurasi proxy pada Office, Edge, dan Firefox.",
      "exp.pan1": "Membangun aplikasi planning & scheduling multi-company dengan fitur CRUD, login/register, eksplorasi Laravel (Filament, Orchid, Nova, Backpack), dan implementasi layout menggunakan Laravel Filament.",
      "exp.pan2": "Mengintegrasikan FullCalendar.io dan Frappe Gantt JS untuk penjadwalan tugas interaktif (drag-and-drop terinspirasi Frepple) dengan database PostgreSQL via DBeaver.",
      "exp.pan3": "Menangani operasional senior backup: manajemen akun user, input & koreksi data via SQL queries, serta pengelolaan sistem SAP dan MES (Manufacturing Execution System).",
      "exp.pan4": "Mengeksplorasi dan menjalankan Frepple (C & Python + PostgreSQL) di localhost menggunakan WSL dan Docker.",
      "exp.pro1": "Mengembangkan aplikasi mobile Message Board dengan fitur CRUD penuh, registrasi/login, status feed publik, komentar antar pengguna, serta profil & daftar pengguna.",
      "exp.pro2": "Mengintegrasikan Conversa Omnichannel Prosa SDK menggunakan React Native serta membuat Animated Transitions pada modul InApp.",
      "exp.pro3": "Menangani backend import learning package ke dalam chatbot Prosa Conversa.",
      "exp.rob1": "Merancang sistem laci pintar (Smart Drawer) pada robot riset penanganan COVID-19.",
      "exp.rob2": "Mengintegrasikan kontrol laci fisik dengan antarmuka pengguna grafis (GUI) pada robot.",
      "exp.rob3": "Memprogram logika operasi robot menggunakan Arduino IDE dan Visual Studio Code serta menyimpan status laci secara real-time ke Firebase.",
      "exp.lec1": "Menyampaikan materi dan membimbing mahasiswa pada mata kuliah Pengembangan Aplikasi Mobile (Mobile Application Development).",

      "proj.title": "Proyek Pilihan & Studi Kasus",
      "proj.sub": "Klik kartu proyek untuk melihat detail arsitektur, teknologi, dan kontribusi teknis.",
      "proj.p1Desc": "Ekosistem lengkap dompet digital: aplikasi mobile User & Admin, website utama, landing page, perancangan database, hosting backend Hostinger, hingga rilis Google Play Store.",
      "proj.p2Desc": "Aplikasi perencanaan produksi multi-company dengan Laravel Filament, PostgreSQL, FullCalendar.io, dan Frappe Gantt JS drag-and-drop yang terinspirasi dari Frepple.",
      "proj.p3Desc": "Aplikasi social message board (CRUD, status, komentar, profil) serta integrasi Conversa Omnichannel Prosa SDK di React Native dengan animasi transisi & chatbot backend.",
      "proj.p4Desc": "Sistem laci pintar untuk robot riset medis COVID-19 yang menghubungkan mekanisme aktuator Arduino dengan GUI robot serta sinkronisasi state real-time di Firebase.",
      "proj.inspect": "Lihat Arsitektur",

      "stack.title": "Kemampuan Teknis, Tools & Sertifikasi",
      "stack.sub": "Teknologi yang saya gunakan sehari-hari untuk membangun produk yang andal.",
      "stack.c1": "Bahasa & Mobile",
      "stack.c2": "Web Frameworks & UI",
      "stack.c3": "Database & DevOps",
      "stack.c4": "Hardware, IoT & Enterprise",
      "stack.cert1": "Sertifikasi Kompetensi Pengembangan Aplikasi Mobile",
      "stack.cert2": "Sertifikasi Kompetensi Pengembangan Aplikasi Web",
      "stack.cert3": "S1 Teknik Elektro • IPK 3.22 • Cirebon, Jawa Barat",

      "contact.title": "Siap Berkolaborasi untuk Proyek Anda.",
      "contact.desc": "Terbuka untuk peluang Full-Time, Freelance, maupun kolaborasi pengembangan Aplikasi Mobile, Web, Backend, dan Sistem IoT.",
      "contact.locLabel": "LOKASI",
      "contact.fName": "Nama / Perusahaan",
      "contact.fSubj": "Topik Proyek / Posisi",
      "contact.fMsg": "Pesan",
      "contact.sendWa": "Kirim via WhatsApp",
      "contact.sendEmail": "Kirim via Email"
    },
    en: {
      "nav.about": "About",
      "nav.experience": "Experience",
      "nav.projects": "Projects",
      "nav.stack": "Tech Stack",
      "nav.contact": "Contact",
      "nav.cmd": "Menu",

      "hero.status": "Available for Mobile, Web & IoT Projects • Cirebon, ID",
      "hero.title1": "Engineering",
      "hero.title2": "Mobile, Web",
      "hero.title3": "& Connected Hardware.",
      "hero.desc":
        "I am <strong>Angga Wira Laksana</strong>, an Electrical Engineering graduate from Padjadjaran University bridging modern Mobile &amp; Web development with electronic hardware design and Internet of Things (IoT).",
      "hero.ctaProjects": "Explore Projects",
      "hero.ctaContact": "Contact Me",
      "hero.m1": "Engineering & IT Roles",
      "hero.m2": "CGPA Electrical Eng. (Unpad)",
      "hero.m3": "Core Languages",

      "about.title": "Bridging Embedded Hardware, Backends, and Mobile Apps.",
      "about.sub": "Combining Electrical Engineering fundamentals with end-to-end software development experience.",
      "about.bioTag": "ABOUT ME",
      "about.bioHead": "Multi-Disciplinary Developer from Cirebon, West Java",
      "about.bioText1":
        "Bachelor of Electrical Engineering from Padjadjaran University (CGPA 3.22) focused on Mobile and Web development, paired with strong capabilities in electronic hardware design and Internet of Things (IoT) systems.",
      "about.bioText2":
        "Experienced in end-to-end product delivery: designing PostgreSQL/MySQL/Firebase databases, building Laravel backends, shipping Android apps to Google Play Store, and programming microcontroller robotics.",
      "about.hl1Label": "Education",
      "about.hl2Label": "Teaching",
      "about.gradCaption": "Electrical Engineering • CGPA 3.22 • Mobile App Dev Lecturer Assistant",
      "about.galleryTag": "MOMENTS & COLLABORATION",
      "about.gal1": "Fieldwork",
      "about.gal2": "Academic",
      "about.galCap1": "Adaptable both in the field and behind the terminal — ready for new engineering challenges.",
      "about.galCap2": "Active collaboration across academic teaching, robotics research, and student leadership.",
      "about.archTag": "SKILL ARCHITECTURE",
      "about.archHead": "Full-Spectrum Engineering",
      "about.orgTag": "LEADERSHIP & ORGANIZATIONS",
      "about.orgHead": "Robotics Research & Student Association",
      "about.org1": "<strong>Head of Regeneration Department</strong> — Electrical Engineering Student Association (Unpad)",
      "about.org2": "<strong>Staff of R&amp;D Technology (Robotics Division)</strong> — Padjadjaran University",
      "about.org3": "<strong>Staff of COVID Robot Team</strong> — Research Robotics Project",
      "about.org4": "<strong>Staff of Regeneration Department</strong> — Electrical Engineering Student Association",
      "about.org5": "<strong>Staff of Resource Dev., Students &amp; Organizations</strong> — Cirebon Association",

      "exp.title": "Engineering Timeline & Experience",
      "exp.fAll": "All",
      "exp.fMob": "Mobile & Web",
      "exp.fBack": "Backend & ERP",
      "exp.fIot": "IoT & IT Infra",
      "exp.1sen1": "Developed the main 1Sen website and created the landing page for the 1 Sen Wallet website.",
      "exp.1sen2": "Built the 1 Sen Wallet mobile application for users and a dedicated mobile app for administrators.",
      "exp.1sen3": "Designed and managed the 1 Sen Wallet database and hosted the backend infrastructure on Hostinger.",
      "exp.1sen4": "Conducted Google Play Store testing and handled production mobile app deployment.",
      "exp.tpi1": "Deployed PC upgrades across OTO Group branches: replacing HDDs with new SSDs and expanding RAM.",
      "exp.tpi2": "Executed full backups (Drives C, D, email, bookmarks, favorites) and migrated data seamlessly onto SSDs.",
      "exp.tpi3": "Configured network drive mapping, shared printers, and scanners across branch workstations.",
      "exp.tpi4": "Installed and activated Windows, Office, and essential apps; configured proxy settings for Office, Edge, and Firefox.",
      "exp.pan1": "Built a multi-company planning & scheduling app with CRUD and authentication, evaluating Laravel admin frameworks (Filament, Orchid, Nova, Backpack) and crafting layouts with Laravel Filament.",
      "exp.pan2": "Integrated FullCalendar.io and Frappe Gantt JS for drag-and-drop task scheduling inspired by Frepple, backed by PostgreSQL via DBeaver.",
      "exp.pan3": "Executed senior backup operations: user account management, SQL data inputs & corrections, and managing SAP & MES (Manufacturing Execution System).",
      "exp.pan4": "Explored and ran Frepple (C & Python + PostgreSQL) on localhost via WSL and Docker.",
      "exp.pro1": "Built a mobile Message Board app featuring full CRUD, login/register, public status feed, user comments, and personal profile/user directory.",
      "exp.pro2": "Called the Conversa Omnichannel Prosa SDK in React Native and built Animated Transitions in the InApp module.",
      "exp.pro3": "Handled backend learning package imports into the Prosa Conversa chatbot.",
      "exp.rob1": "Developed smart drawer systems for the COVID-19 research robot project.",
      "exp.rob2": "Integrated physical drawer actuators with the robot's Graphical User Interface (GUI).",
      "exp.rob3": "Programmed robot operations using Arduino IDE and Visual Studio Code, storing real-time drawer states in Firebase.",
      "exp.lec1": "Presented mobile development materials and mentored students in Mobile Application Development courses.",

      "proj.title": "Featured Projects & Case Studies",
      "proj.sub": "Click any project card to inspect system architecture, tech stack, and deliverables.",
      "proj.p1Desc": "End-to-end digital wallet ecosystem: User & Admin mobile apps, main website, landing page, database design, Hostinger backend, and Google Play Store deployment.",
      "proj.p2Desc": "Multi-company production planning & scheduling platform built with Laravel Filament, PostgreSQL, FullCalendar.io, and drag-and-drop Frappe Gantt JS.",
      "proj.p3Desc": "Social message board app (CRUD, status, comments, profiles) plus React Native integration of Conversa Omnichannel Prosa SDK with animated transitions & chatbot backend.",
      "proj.p4Desc": "Smart drawer subsystem for a COVID-19 research robot linking Arduino firmware, robot GUI controls, and real-time Firebase drawer state synchronization.",
      "proj.inspect": "Inspect Architecture",

      "stack.title": "Technical Stack, Tools & Certificates",
      "stack.sub": "Core technologies I rely on to ship reliable software and connected systems.",
      "stack.c1": "Languages & Mobile",
      "stack.c2": "Web Frameworks & UI",
      "stack.c3": "Databases & DevOps",
      "stack.c4": "Hardware, IoT & Enterprise",
      "stack.cert1": "Certified Mobile Application Developer",
      "stack.cert2": "Certified Web Application Developer",
      "stack.cert3": "B.Eng Electrical Engineering • CGPA 3.22 • Cirebon, West Java",

      "contact.title": "Ready to Build Your Next Project.",
      "contact.desc": "Open to Full-Time roles, Freelance projects, and collaborations in Mobile Apps, Web Platforms, Backends, and IoT Systems.",
      "contact.locLabel": "LOCATION",
      "contact.fName": "Name / Company",
      "contact.fSubj": "Project Topic / Role",
      "contact.fMsg": "Message",
      "contact.sendWa": "Send via WhatsApp",
      "contact.sendEmail": "Send via Email"
    }
  };

  function applyLanguage(lang) {
    currentLang = lang;
    document.documentElement.lang = lang;
    const dict = i18n[lang];
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key]) {
        el.innerHTML = dict[key];
      }
    });
    const langLabel = document.getElementById("lang-label");
    const langAlt = document.getElementById("lang-alt");
    if (lang === "id") {
      langLabel.textContent = "ID";
      langAlt.textContent = "EN";
    } else {
      langLabel.textContent = "EN";
      langAlt.textContent = "ID";
    }
    updateGalleryCaption();
    renderCmdList("");
  }

  document.getElementById("lang-toggle").addEventListener("click", () => {
    const next = currentLang === "id" ? "en" : "id";
    applyLanguage(next);
    showToast(next === "id" ? "Bahasa diubah ke Indonesia" : "Switched language to English");
  });

  // ------------------------------------------------------------------------
  // 2. TOAST NOTIFICATION
  // ------------------------------------------------------------------------
  let toastTimer;
  function showToast(msg) {
    const toast = document.getElementById("toast");
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
  }

  function copyToClipboard(text, label) {
    navigator.clipboard?.writeText(text).then(() => {
      showToast(`${label || "Copied"}: ${text}`);
    }).catch(() => {
      showToast(text);
    });
  }

  document.getElementById("copy-email-hero").addEventListener("click", () => {
    copyToClipboard("anggawiralaksana001@gmail.com", "Email copied");
  });

  document.querySelectorAll(".copy-mini-btn[data-copy]").forEach((btn) => {
    btn.addEventListener("click", () => {
      copyToClipboard(btn.getAttribute("data-copy"), "Copied");
    });
  });

  // ------------------------------------------------------------------------
  // 3. CIRCUIT CONSTELLATION CANVAS (MAROON & DARK GREY)
  // ------------------------------------------------------------------------
  const canvas = document.getElementById("circuit-canvas");
  if (canvas) {
    const ctx = canvas.getContext("2d");
    let width = 0;
    let height = 0;
    const nodes = [];
    const mouse = { x: -999, y: -999 };

    function resizeCanvas() {
      const hero = document.getElementById("hero");
      width = canvas.width = hero.offsetWidth;
      height = canvas.height = hero.offsetHeight;
    }

    function initNodes() {
      nodes.length = 0;
      const count = Math.min(54, Math.floor((width * height) / 22000));
      for (let i = 0; i < count; i++) {
        nodes.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.45,
          vy: (Math.random() - 0.5) * 0.45,
          r: Math.random() * 1.8 + 1.1,
          maroon: Math.random() > 0.55
        });
      }
    }

    function drawCircuit() {
      ctx.clearRect(0, 0, width, height);
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        a.x += a.vx;
        a.y += a.vy;
        if (a.x < 0 || a.x > width) a.vx *= -1;
        if (a.y < 0 || a.y > height) a.vy *= -1;

        ctx.beginPath();
        ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
        ctx.fillStyle = a.maroon ? "rgba(212, 42, 76, 0.72)" : "rgba(161, 161, 170, 0.38)";
        ctx.fill();

        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 135) {
            const alpha = (1 - dist / 135) * 0.25;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = a.maroon || b.maroon
              ? `rgba(166, 28, 56, ${alpha})`
              : `rgba(113, 113, 122, ${alpha * 0.75})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }

        const mdx = a.x - mouse.x;
        const mdy = a.y - mouse.y;
        const mDist = Math.hypot(mdx, mdy);
        if (mDist < 170) {
          const mAlpha = (1 - mDist / 170) * 0.45;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.strokeStyle = `rgba(212, 42, 76, ${mAlpha})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
      requestAnimationFrame(drawCircuit);
    }

    resizeCanvas();
    initNodes();
    drawCircuit();

    window.addEventListener("resize", () => {
      resizeCanvas();
      initNodes();
    });

    document.getElementById("hero").addEventListener("mousemove", (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    });
    document.getElementById("hero").addEventListener("mouseleave", () => {
      mouse.x = -999;
      mouse.y = -999;
    });
  }

  // ------------------------------------------------------------------------
  // 4. ROLE TYPEWRITER ROTATOR
  // ------------------------------------------------------------------------
  const roleEl = document.getElementById("typed-role");
  const roles = [
    "Mobile Developer • Kotlin · Flutter · React Native",
    "Web Developer • Laravel Filament · JS · PostgreSQL",
    "Electrical Engineer • Hardware & IoT Systems"
  ];
  let roleIdx = 0;
  let charIdx = roles[0].length;
  let deleting = true;

  function tickRole() {
    const current = roles[roleIdx];
    if (deleting) {
      charIdx--;
      roleEl.textContent = current.slice(0, charIdx);
      if (charIdx <= 0) {
        deleting = false;
        roleIdx = (roleIdx + 1) % roles.length;
        setTimeout(tickRole, 320);
        return;
      }
      setTimeout(tickRole, 22);
    } else {
      charIdx++;
      roleEl.textContent = current.slice(0, charIdx);
      if (charIdx >= current.length) {
        deleting = true;
        setTimeout(tickRole, 2200);
        return;
      }
      setTimeout(tickRole, 40);
    }
  }
  setTimeout(tickRole, 2200);

  // ------------------------------------------------------------------------
  // 5. SPOTLIGHT CARDS & MAGNETIC BUTTONS
  // ------------------------------------------------------------------------
  document.querySelectorAll(".spotlight-card").forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
      card.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
    });
  });

  // ------------------------------------------------------------------------
  // 6. IDE TABS & INTERACTIVE DEVELOPER TERMINAL
  // ------------------------------------------------------------------------
  document.querySelectorAll(".ide-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      const target = tab.getAttribute("data-tab");
      document.querySelectorAll(".ide-tab").forEach((t) => {
        t.classList.remove("active");
        t.setAttribute("aria-selected", "false");
      });
      document.querySelectorAll(".ide-panel").forEach((p) => p.classList.remove("active"));
      tab.classList.add("active");
      tab.setAttribute("aria-selected", "true");
      document.getElementById(`tab-${target}`).classList.add("active");
      if (target === "terminal") {
        document.getElementById("terminal-input").focus();
      }
    });
  });

  const termOutput = document.getElementById("terminal-output");
  const termForm = document.getElementById("terminal-form");
  const termInput = document.getElementById("terminal-input");

  const termCommands = {
    help: () => [
      "Available commands:",
      "• whoami     — Profile & education summary",
      "• skills     — Languages, frameworks, databases & IoT",
      "• projects   — Key software & robotics builds",
      "• contact    — Email, WhatsApp & LinkedIn",
      "• clear      — Clear terminal output"
    ],
    whoami: () => [
      "Angga Wira Laksana (B.Eng Electrical Engineering, Unpad — CGPA 3.22)",
      "Base: Cirebon, West Java, Indonesia",
      "Roles: Mobile Developer, Web Developer & IoT Engineer"
    ],
    skills: () => [
      "Languages : Kotlin, JavaScript, PHP, C, C++",
      "Mobile/Web: Flutter, React Native, Laravel (Filament/Orchid/Nova/Backpack), CodeIgniter",
      "Databases : PostgreSQL, MySQL, Firebase (DBeaver)",
      "DevOps/IoT: Docker, WSL, Hostinger, Arduino IDE, GitHub, GitLab, SAP/MES"
    ],
    projects: () => [
      "[2026] 1 Sen Wallet — User & Admin Mobile Apps, Web, Play Store & Hostinger",
      "[2024] PT Panarub Scheduler — Laravel Filament, PostgreSQL, FullCalendar, Gantt JS",
      "[2022] Prosa.Ai — Message Board & React Native Conversa Omnichannel SDK",
      "[2020-2023] COVID Robot — Arduino Smart Drawer + GUI + Firebase Sync"
    ],
    contact: () => [
      "Email   : anggawiralaksana001@gmail.com",
      "Phone   : +62 821-1515-9172",
      "LinkedIn: linkedin.com/in/anggawiralaksana"
    ]
  };

  function runTerminalCmd(raw) {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;

    const echo = document.createElement("div");
    echo.className = "term-line term-cmd-echo";
    echo.textContent = `$ ${cmd}`;
    termOutput.appendChild(echo);

    if (cmd === "clear") {
      termOutput.innerHTML = "";
      return;
    }

    const handler = termCommands[cmd];
    const lines = handler
      ? handler()
      : [`Command not found: '${cmd}'. Ketik 'help' untuk daftar perintah.`];

    lines.forEach((txt) => {
      const line = document.createElement("div");
      line.className = "term-line term-res";
      line.textContent = txt;
      termOutput.appendChild(line);
    });
    termOutput.scrollTop = termOutput.scrollHeight;
  }

  termForm.addEventListener("submit", (e) => {
    e.preventDefault();
    runTerminalCmd(termInput.value);
    termInput.value = "";
  });

  document.querySelectorAll(".quick-cmd").forEach((btn) => {
    btn.addEventListener("click", () => {
      runTerminalCmd(btn.getAttribute("data-cmd"));
    });
  });

  // ------------------------------------------------------------------------
  // 7. GALLERY SWITCHER (OUTDOOR / BATIK)
  // ------------------------------------------------------------------------
  let activePhoto = "outdoor";
  function updateGalleryCaption() {
    const cap = document.getElementById("gal-caption");
    const key = activePhoto === "outdoor" ? "about.galCap1" : "about.galCap2";
    cap.textContent = i18n[currentLang][key];
  }

  document.querySelectorAll(".gal-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      activePhoto = btn.getAttribute("data-photo");
      document.querySelectorAll(".gal-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      document.querySelectorAll(".gal-img").forEach((img) => img.classList.remove("active"));
      document.getElementById(`gal-${activePhoto}`).classList.add("active");
      updateGalleryCaption();
    });
  });

  // ------------------------------------------------------------------------
  // 8. EXPERIENCE CATEGORY FILTER
  // ------------------------------------------------------------------------
  document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.getAttribute("data-filter");
      document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      document.querySelectorAll(".commit-item").forEach((item) => {
        const cats = item.getAttribute("data-category").split(" ");
        if (filter === "all" || cats.includes(filter)) {
          item.classList.remove("hidden");
        } else {
          item.classList.add("hidden");
        }
      });
    });
  });

  // ------------------------------------------------------------------------
  // 9. PROJECT ARCHITECTURE INSPECTOR MODAL
  // ------------------------------------------------------------------------
  const projectDetails = {
    "1sen": {
      tag: "feat/1sen-wallet-2026",
      title: "1 Sen Wallet Ecosystem",
      subtitleId: "Ekosistem finansial digital lengkap dari landing page web, backend database, hingga dua aplikasi mobile terpisah di Play Store.",
      subtitleEn: "Complete digital wallet ecosystem spanning web landing page, database backend, and two separate mobile apps on Play Store.",
      bulletsId: [
        "Membangun website resmi 1Sen serta halaman landing page produk 1 Sen Wallet.",
        "Mengembangkan aplikasi mobile 1 Sen Wallet versi User dan aplikasi mobile terpisah untuk Admin.",
        "Merancang skema database relasional dan mengelola backend di infrastruktur Hostinger.",
        "Menangani pengujian internal/produksi di Google Play Store hingga proses deployment resmi."
      ],
      bulletsEn: [
        "Developed the main 1Sen website and product landing page for 1 Sen Wallet.",
        "Built separate mobile applications for end-users and administrators.",
        "Designed and managed the 1 Sen Wallet database and deployed the backend on Hostinger.",
        "Executed Google Play Store testing cycles and handled full production app release."
      ],
      tags: ["Mobile User App", "Mobile Admin App", "Website & Landing Page", "Database Design", "Hostinger", "Google Play Store"]
    },
    panarub: {
      tag: "feat/panarub-scheduler-2024",
      title: "Multi-Company Planning & Gantt Scheduler",
      subtitleId: "Sistem perencanaan dan penjadwalan produksi di PT Panarub Industry dengan UI interaktif drag-and-drop.",
      subtitleEn: "Multi-company production planning and scheduling system built at PT Panarub Industry with drag-and-drop UX.",
      bulletsId: [
        "Eksplorasi framework admin Laravel (Filament, Orchid, Nova, Backpack) lalu mengimplementasikan antarmuka utama dengan Laravel Filament.",
        "Membangun fitur CRUD penuh, login/register, dan arsitektur multi-company dengan PostgreSQL via DBeaver.",
        "Mengintegrasikan FullCalendar.io dan Frappe Gantt JS untuk penjadwalan tugas interaktif bergaya Frepple.",
        "Mengeksplorasi Frepple (C & Python + PostgreSQL) di localhost via WSL & Docker serta mendukung operasional SAP & MES."
      ],
      bulletsEn: [
        "Evaluated Laravel admin ecosystems (Filament, Orchid, Nova, Backpack) and built layouts using Laravel Filament.",
        "Implemented full CRUD, authentication, and multi-company architecture backed by PostgreSQL via DBeaver.",
        "Integrated FullCalendar.io and Frappe Gantt JS for Frepple-inspired drag-and-drop task scheduling.",
        "Explored Frepple (C, Python, PostgreSQL) via WSL & Docker and supported SAP & MES operations."
      ],
      tags: ["Laravel Filament", "PostgreSQL", "DBeaver", "FullCalendar.io", "Frappe Gantt JS", "Docker", "WSL", "SAP & MES"]
    },
    prosa: {
      tag: "intern/prosa-conversa-2022",
      title: "Message Board & Conversa Omnichannel SDK",
      subtitleId: "Pengembangan aplikasi sosial mobile dan integrasi SDK chatbot omnichannel di Prosa.Ai.",
      subtitleEn: "Social mobile app development and omnichannel chatbot SDK integration at Prosa.Ai.",
      bulletsId: [
        "Membuat aplikasi Message Board dengan fitur registrasi/login, feed status publik, komentar, profil pribadi, dan direktori user.",
        "Mengintegrasikan Conversa Omnichannel Prosa SDK ke dalam aplikasi React Native.",
        "Merancang Animated Transitions pada modul InApp untuk pengalaman navigasi yang mulus.",
        "Menangani backend import learning package ke dalam chatbot Prosa Conversa."
      ],
      bulletsEn: [
        "Built a mobile Message Board supporting account auth, public status posts, comments, personal profiles, and user lists.",
        "Integrated the Conversa Omnichannel Prosa SDK using React Native.",
        "Crafted smooth Animated Transitions inside the Conversa Prosa SDK InApp module.",
        "Implemented backend learning package imports for the Prosa Conversa chatbot."
      ],
      tags: ["React Native", "Conversa Prosa SDK", "Animated Transitions", "CRUD", "Chatbot Backend"]
    },
    robot: {
      tag: "iot/covid-robot-2020-2023",
      title: "COVID Robot Smart Drawer & Firebase GUI",
      subtitleId: "Integrasi sistem laci pintar berbasis mikrokontroler dengan GUI robot dan database real-time.",
      subtitleEn: "Microcontroller-driven smart drawer subsystem integrated with robot GUI and real-time cloud state.",
      bulletsId: [
        "Merancang sistem mekanisme laci pintar (Smart Drawer) pada robot riset penanganan COVID-19.",
        "Menghubungkan aktuator laci dengan antarmuka pengguna grafis (GUI) yang terpasang pada robot.",
        "Menulis firmware operasi robot menggunakan Arduino IDE dan Visual Studio Code (C/C++).",
        "Menyimpan dan memantau status laci secara real-time ke database Firebase."
      ],
      bulletsEn: [
        "Engineered the Smart Drawer hardware-software subsystem for the COVID-19 research robot.",
        "Integrated physical drawer controls directly with the robot's Graphical User Interface (GUI).",
        "Programmed robot logic in C/C++ using Arduino IDE and Visual Studio Code.",
        "Synchronized and persisted real-time drawer states into Firebase."
      ],
      tags: ["Arduino IDE", "C / C++", "VS Code", "Robot GUI", "Firebase Realtime DB", "IoT"]
    }
  };

  const projectModal = document.getElementById("project-modal");
  function openProjectModal(key) {
    const data = projectDetails[key];
    if (!data) return;
    document.getElementById("modal-tag").textContent = data.tag;
    document.getElementById("modal-title").textContent = data.title;
    document.getElementById("modal-subtitle").textContent =
      currentLang === "id" ? data.subtitleId : data.subtitleEn;

    const bullets = currentLang === "id" ? data.bulletsId : data.bulletsEn;
    document.getElementById("modal-body").innerHTML = `<ul>${bullets.map((b) => `<li>${b}</li>`).join("")}</ul>`;
    document.getElementById("modal-tags").innerHTML = data.tags.map((t) => `<span>${t}</span>`).join("");

    projectModal.classList.add("open");
    projectModal.setAttribute("aria-hidden", "false");
  }

  function closeProjectModal() {
    projectModal.classList.remove("open");
    projectModal.setAttribute("aria-hidden", "true");
  }

  document.querySelectorAll(".project-card").forEach((card) => {
    card.addEventListener("click", () => {
      openProjectModal(card.getAttribute("data-project"));
    });
  });

  document.getElementById("modal-close").addEventListener("click", closeProjectModal);
  projectModal.addEventListener("click", (e) => {
    if (e.target === projectModal) closeProjectModal();
  });

  // ------------------------------------------------------------------------
  // 10. COMMAND PALETTE (Ctrl+K / Cmd+K)
  // ------------------------------------------------------------------------
  const cmdModal = document.getElementById("cmd-modal");
  const cmdInput = document.getElementById("cmd-input");
  const cmdList = document.getElementById("cmd-list");

  function getCmdActions() {
    const isId = currentLang === "id";
    return [
      { label: isId ? "Ke Bagian: Tentang & DNA Rekayasa" : "Jump to: About & Engineering DNA", hint: "#about", run: () => scrollToSection("#about") },
      { label: isId ? "Ke Bagian: Pengalaman Kerja (Git Log)" : "Jump to: Experience Timeline", hint: "#experience", run: () => scrollToSection("#experience") },
      { label: isId ? "Ke Bagian: Proyek Pilihan" : "Jump to: Featured Projects", hint: "#projects", run: () => scrollToSection("#projects") },
      { label: isId ? "Ke Bagian: Tech Stack & Sertifikat" : "Jump to: Tech Stack & Certificates", hint: "#stack", run: () => scrollToSection("#stack") },
      { label: isId ? "Ke Bagian: Kontak & Kolaborasi" : "Jump to: Contact & Hire", hint: "#contact", run: () => scrollToSection("#contact") },
      { label: isId ? "Buka Terminal Interaktif di Hero" : "Open Interactive Hero Terminal", hint: "bash", run: () => {
        scrollToSection("#hero");
        document.querySelector('.ide-tab[data-tab="terminal"]').click();
      }},
      { label: isId ? "Salin Alamat Email" : "Copy Email Address", hint: "anggawiralaksana001@gmail.com", run: () => copyToClipboard("anggawiralaksana001@gmail.com", "Email copied") },
      { label: isId ? "Salin Nomor WhatsApp" : "Copy WhatsApp Number", hint: "+6282115159172", run: () => copyToClipboard("+6282115159172", "Phone copied") },
      { label: isId ? "Ganti Bahasa (ID ↔ EN)" : "Toggle Language (EN ↔ ID)", hint: currentLang.toUpperCase(), run: () => document.getElementById("lang-toggle").click() }
    ];
  }

  function scrollToSection(id) {
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  }

  function renderCmdList(query) {
    const q = query.trim().toLowerCase();
    const actions = getCmdActions().filter(
      (a) => a.label.toLowerCase().includes(q) || a.hint.toLowerCase().includes(q)
    );
    cmdList.innerHTML = "";
    actions.forEach((act, idx) => {
      const li = document.createElement("li");
      li.className = "cmd-item" + (idx === 0 ? " selected" : "");
      li.innerHTML = `<span>${act.label}</span><span class="cmd-item-hint">${act.hint}</span>`;
      li.addEventListener("click", () => {
        closeCmdModal();
        act.run();
      });
      cmdList.appendChild(li);
    });
  }

  function openCmdModal() {
    cmdModal.classList.add("open");
    cmdModal.setAttribute("aria-hidden", "false");
    cmdInput.value = "";
    renderCmdList("");
    setTimeout(() => cmdInput.focus(), 40);
  }

  function closeCmdModal() {
    cmdModal.classList.remove("open");
    cmdModal.setAttribute("aria-hidden", "true");
  }

  document.getElementById("cmd-trigger").addEventListener("click", openCmdModal);
  cmdInput.addEventListener("input", () => renderCmdList(cmdInput.value));
  cmdModal.addEventListener("click", (e) => {
    if (e.target === cmdModal) closeCmdModal();
  });

  document.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      if (cmdModal.classList.contains("open")) closeCmdModal();
      else openCmdModal();
    } else if (e.key === "Escape") {
      closeCmdModal();
      closeProjectModal();
    }
  });

  // ------------------------------------------------------------------------
  // 11. CONTACT FORM (WHATSAPP / EMAIL)
  // ------------------------------------------------------------------------
  function getFormValues() {
    return {
      name: document.getElementById("sender-name").value.trim(),
      subject: document.getElementById("sender-subject").value.trim(),
      msg: document.getElementById("sender-msg").value.trim()
    };
  }

  document.getElementById("contact-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const { name, subject, msg } = getFormValues();
    if (!name || !subject || !msg) return;
    const text = encodeURIComponent(
      `Halo Angga,\nSaya ${name}.\nTopik: ${subject}\n\n${msg}`
    );
    window.open(`https://wa.me/6282115159172?text=${text}`, "_blank", "noopener,noreferrer");
    showToast(currentLang === "id" ? "Membuka WhatsApp..." : "Opening WhatsApp...");
  });

  document.getElementById("send-email-btn").addEventListener("click", () => {
    const { name, subject, msg } = getFormValues();
    if (!name || !subject || !msg) {
      showToast(currentLang === "id" ? "Mohon lengkapi nama, topik, dan pesan." : "Please fill in name, topic, and message.");
      return;
    }
    const mailSubj = encodeURIComponent(`[Portfolio] ${subject} — ${name}`);
    const mailBody = encodeURIComponent(`Halo Angga,\n\nNama/Perusahaan: ${name}\n\n${msg}`);
    window.location.href = `mailto:anggawiralaksana001@gmail.com?subject=${mailSubj}&body=${mailBody}`;
    showToast(currentLang === "id" ? "Membuka aplikasi Email..." : "Opening Email client...");
  });

  // ------------------------------------------------------------------------
  // 12. SCROLL PROGRESS, REVEAL OBSERVER, SCROLL-SPY & MOBILE DRAWER
  // ------------------------------------------------------------------------
  const scrollProg = document.getElementById("scroll-progress");
  const navbar = document.getElementById("navbar");
  const sections = document.querySelectorAll("main section[id]");
  const navLinks = document.querySelectorAll(".nav-link");

  window.addEventListener("scroll", () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    scrollProg.style.width = `${pct}%`;

    navbar.classList.toggle("scrolled", scrollTop > 30);

    let currentSection = "";
    sections.forEach((sec) => {
      if (scrollTop >= sec.offsetTop - 160) {
        currentSection = sec.id;
      }
    });
    navLinks.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("data-section") === currentSection);
    });
  }, { passive: true });

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

  // Mobile Menu Drawer
  const mobileBtn = document.getElementById("mobile-menu-btn");
  const mobileDrawer = document.getElementById("mobile-drawer");
  mobileBtn.addEventListener("click", () => {
    const isOpen = mobileDrawer.classList.toggle("open");
    mobileBtn.setAttribute("aria-expanded", String(isOpen));
    mobileDrawer.setAttribute("aria-hidden", String(!isOpen));
  });
  document.querySelectorAll(".mobile-link").forEach((link) => {
    link.addEventListener("click", () => {
      mobileDrawer.classList.remove("open");
      mobileBtn.setAttribute("aria-expanded", "false");
    });
  });

  renderCmdList("");
})();
