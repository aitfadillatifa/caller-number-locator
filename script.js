/* Caller Number Locator — Interactive Theme, Number DNA Simulator, Video & Support Form */
(function () {
  "use strict";

  // 1. Light / Dark Theme Persistence
  const root = document.documentElement;
  const savedTheme = localStorage.getItem("cnl_theme");
  if (savedTheme === "dark" || savedTheme === "light") {
    root.setAttribute("data-theme", savedTheme);
  } else if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
    root.setAttribute("data-theme", "dark");
  }

  const themeBtn = document.getElementById("theme-toggle");
  function syncThemeIcon() {
    if (!themeBtn) return;
    const isDark = root.getAttribute("data-theme") === "dark";
    themeBtn.setAttribute("aria-label", isDark ? "Switch to Light Theme" : "Switch to Dark Theme");
    themeBtn.textContent = isDark ? "☀️" : "🌙";
  }
  syncThemeIcon();

  if (themeBtn) {
    themeBtn.addEventListener("click", function () {
      const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      localStorage.setItem("cnl_theme", next);
      syncThemeIcon();
    });
  }

  // 2. Mobile Navigation Drawer
  const menuBtn = document.getElementById("menu-toggle");
  const navLinks = document.getElementById("nav-links");
  if (menuBtn && navLinks) {
    menuBtn.addEventListener("click", function () {
      const expanded = navLinks.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", String(expanded));
    });
  }

  // 3. Video Play/Pause & Mute Controls (Respects prefers-reduced-motion)
  const demoVideo = document.getElementById("demo-video");
  const playToggle = document.getElementById("video-play-btn");
  if (demoVideo && playToggle) {
    const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      demoVideo.pause();
      playToggle.textContent = "Play Demo";
    }
    playToggle.addEventListener("click", function () {
      if (demoVideo.paused) {
        demoVideo.play().catch(function () {});
        playToggle.textContent = "Pause Demo";
      } else {
        demoVideo.pause();
        playToggle.textContent = "Play Demo";
      }
    });
  }

  // 4. Interactive Number DNA Risk Preview Widget (Landing Page)
  const simForm = document.getElementById("dna-sim-form");
  const simCountry = document.getElementById("sim-country");
  const simPhone = document.getElementById("sim-phone");

  const presets = {
    clean: {
      country: "+1",
      phone: "415 890 4421",
      title: "Verified Mobile Allocation",
      risk: 14,
      level: "Low Risk",
      rep: 100,
      reports: "0 Reports",
      segments: 5,
      warn: false,
      carrier: "North America Mobile (NANP)",
      location: "Consent Required (~1.5 km)"
    },
    spam: {
      country: "+44",
      phone: "20 7946 0921",
      title: "Flagged Robocall Campaign",
      risk: 82,
      level: "High Risk",
      rep: 18,
      reports: "47 Reports",
      segments: 1,
      warn: true,
      carrier: "VoIP Bulk Origination",
      location: "Not Shared (Privacy Protected)"
    },
    intl: {
      country: "+212",
      phone: "634 752 706",
      title: "Registered Community Profile",
      risk: 15,
      level: "Low Risk",
      rep: 100,
      reports: "0 Reports",
      segments: 5,
      warn: false,
      carrier: "Inwi (Prefix Allocation)",
      location: "Opt-In Request Available"
    }
  };

  function renderDNA(data) {
    const titleEl = document.getElementById("sim-title");
    const numEl = document.getElementById("sim-number");
    const scoreEl = document.getElementById("sim-score");
    const ringEl = document.getElementById("sim-ring");
    const repEl = document.getElementById("sim-rep-text");
    const badgeEl = document.getElementById("sim-badge");
    const carrierEl = document.getElementById("sim-carrier");
    const locEl = document.getElementById("sim-location");
    const segs = document.querySelectorAll("#sim-bars .rep-seg");

    if (!titleEl) return;
    titleEl.textContent = data.title;
    numEl.textContent = data.country + " " + data.phone;
    scoreEl.textContent = String(data.risk);
    ringEl.style.setProperty("--pct", String(Math.max(8, data.risk)));
    ringEl.style.background = data.warn
      ? "conic-gradient(#d63830 " + data.risk + "%, var(--bg-secondary) 0)"
      : "conic-gradient(#52b814 " + Math.max(12, data.risk) + "%, var(--bg-secondary) 0)";
    repEl.textContent = "Community score: " + data.rep + "/100 · " + data.level;
    badgeEl.textContent = data.reports;
    carrierEl.textContent = data.carrier;
    locEl.textContent = data.location;

    segs.forEach(function (seg, idx) {
      seg.classList.remove("active", "warn");
      if (idx < data.segments) {
        seg.classList.add(data.warn ? "warn" : "active");
      }
    });
  }

  document.querySelectorAll("[data-sample]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      const key = btn.getAttribute("data-sample");
      const preset = presets[key];
      if (!preset) return;
      if (simCountry) simCountry.value = preset.country;
      if (simPhone) simPhone.value = preset.phone;
      renderDNA(preset);
    });
  });

  if (simForm && simCountry && simPhone) {
    simForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const digits = simPhone.value.replace(/\D/g, "");
      if (digits.length < 6) {
        simPhone.focus();
        return;
      }
      const country = simCountry.value;
      const hash = digits.split("").reduce(function (a, c) { return a + c.charCodeAt(0); }, 0);
      const isElevated = hash % 5 === 0;
      renderDNA({
        country: country,
        phone: simPhone.value.trim(),
        title: isElevated ? "Suspicious Telemarketing Pattern" : "Standard Carrier Allocation",
        risk: isElevated ? 64 : 18,
        level: isElevated ? "Elevated Risk" : "Low Risk",
        rep: isElevated ? 40 : 96,
        reports: isElevated ? "12 Reports" : "0 Reports",
        segments: isElevated ? 2 : 5,
        warn: isElevated,
        carrier: country === "+1" ? "NANP Wireless Prefix" : (country === "+44" ? "UK Mobile Allocation" : (country === "+212" ? "Morocco GSM Allocation" : "International Mobile Prefix")),
        location: "Consent Required (Never Inferred)"
      });
    });
  }

  // 5. Accessible FAQ Accordion
  document.querySelectorAll(".faq-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      const item = btn.closest(".faq-item");
      const isOpen = item.getAttribute("data-open") === "true";
      item.setAttribute("data-open", isOpen ? "false" : "true");
      btn.setAttribute("aria-expanded", isOpen ? "false" : "true");
    });
  });

  // 6. Contact / Legal Takedown Ticket Builder
  const contactForm = document.getElementById("contact-form");
  const ticketOutput = document.getElementById("ticket-output");
  if (contactForm && ticketOutput) {
    contactForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const category = document.getElementById("c-category").value;
      const name = document.getElementById("c-name").value.trim();
      const email = document.getElementById("c-email").value.trim();
      const phone = document.getElementById("c-phone").value.trim();
      const details = document.getElementById("c-details").value.trim();

      const refId = "CNL-" + Math.random().toString(36).slice(2, 8).toUpperCase();
      const subject = encodeURIComponent("[" + refId + "] " + category + " — Caller Number Locator");
      const bodyText =
        "Reference ID: " + refId + "\n" +
        "Category: " + category + "\n" +
        "Name: " + name + "\n" +
        "Reply Email: " + email + "\n" +
        "Phone Number (if applicable): " + (phone || "Not provided") + "\n\n" +
        "Request Details:\n" + details;

      const mailtoLink = "mailto:support@callernumberlocator.app?subject=" + subject + "&body=" + encodeURIComponent(bodyText);

      ticketOutput.style.display = "block";
      ticketOutput.innerHTML =
        "<strong>Request Prepared · Reference " + refId + "</strong>" +
        "<p style='margin:8px 0 12px;font-size:0.9rem;'>Click below to send this pre-formatted request directly from your mail app, or copy the full structured summary for your records.</p>" +
        "<div style='display:flex;flex-wrap:wrap;gap:10px;'>" +
        "<a class='btn btn-primary btn-sm' href='" + mailtoLink + "'>Open Email App &amp; Send</a>" +
        "<button type='button' class='btn btn-secondary btn-sm' id='copy-ticket-btn'>Copy Summary</button>" +
        "</div>";

      const copyBtn = document.getElementById("copy-ticket-btn");
      if (copyBtn && navigator.clipboard) {
        copyBtn.addEventListener("click", function () {
          navigator.clipboard.writeText(bodyText).then(function () {
            copyBtn.textContent = "Copied!";
          });
        });
      }
    });
  }
})();
