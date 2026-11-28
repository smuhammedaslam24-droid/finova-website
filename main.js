/* ==========================================================================
   Finova Consultancy Services — Interactive Calendar & Form Logic (Flat)
   Zero External Dependencies
   ========================================================================== */

(function () {
  "use strict";

  // 1. Mobile Navigation Toggle
  const navToggle = document.getElementById("navToggle");
  const navMenu = document.getElementById("navMenu");

  if (navToggle && navMenu) {
    navToggle.addEventListener("click", function () {
      const isOpen = navMenu.classList.toggle("active");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navMenu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        navMenu.classList.remove("active");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // 2. Footer Year
  const yearEl = document.getElementById("currentYear");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // 3. Compliance Calendar Data (India & UAE)
  const complianceItems = [
    {
      id: "tds-tcs",
      title: "TDS / TCS Payment",
      region: "india",
      regionLabel: "India",
      frequency: "Deductors & collectors · 7th of next month",
      type: "monthly",
      day: 7,
      who: "Businesses and entities deducting TDS on salaries, contractors, rent, or professional fees.",
      docs: "Deductee PAN details, section-wise deduction ledger, and challan ITNS 281.",
      penalty: "Interest at 1.5% per month from deduction date until deposit."
    },
    {
      id: "gstr-1",
      title: "GSTR-1",
      region: "india",
      regionLabel: "India",
      frequency: "Regular monthly filers · 11th of next month",
      type: "monthly",
      day: 11,
      who: "All regular GST-registered taxpayers reporting outward B2B and B2C supplies.",
      docs: "Sales invoices, debit/credit notes, HSN summary, and e-way bill records.",
      penalty: "Late fee of ₹50/day (₹20/day for Nil returns) and ITC block for recipients."
    },
    {
      id: "esi-epf",
      title: "ESI & EPF Monthly Return",
      region: "india",
      regionLabel: "India",
      frequency: "Registered employers · 15th of next month",
      type: "monthly",
      day: 15,
      who: "Establishments registered under EPFO (20+ staff) and ESIC (10+ staff).",
      docs: "Monthly payroll register, UAN/IP numbers, attendance/LOP sheet, and KYC-verified employee data.",
      penalty: "12% p.a. statutory interest plus 5%–25% p.a. damages for delayed remittance."
    },
    {
      id: "gstr-3b",
      title: "GSTR-3B",
      region: "india",
      regionLabel: "India",
      frequency: "Regular monthly filers · 20th of next month",
      type: "monthly",
      day: 20,
      who: "Regular GST taxpayers summarizing outward tax liability and Input Tax Credit (ITC).",
      docs: "GSTR-1 summary, GSTR-2B purchase reconciliation, and electronic cash/credit ledger balance.",
      penalty: "₹50/day late fee (₹20/day for Nil) plus 18% p.a. interest on net cash tax."
    },
    {
      id: "uae-vat",
      title: "UAE VAT Return (Form 201)",
      region: "uae",
      regionLabel: "UAE",
      frequency: "FTA registered businesses · 28th following tax period",
      type: "monthly",
      day: 28,
      who: "UAE businesses exceeding AED 375,000 mandatory threshold (or AED 187,500 voluntary).",
      docs: "Emirate-wise tax invoices, customs import declarations, zero-rated/exempt sales logs.",
      penalty: "AED 1,000 for first late filing (AED 2,000 on repetition) plus percentage tax penalties."
    },
    {
      id: "itr-non-audit",
      title: "ITR (Non-Audit)",
      region: "india",
      regionLabel: "India",
      frequency: "Individuals & non-audit entities · 31 July",
      type: "annual",
      month: 6,
      day: 31,
      who: "Salaried individuals, freelancers, proprietors, and firms not requiring statutory tax audit.",
      docs: "Form 16/16A, AIS/TIS, 26AS, bank statements, capital gains reports, and deduction proofs.",
      penalty: "Up to ₹5,000 late filing fee under Section 234F plus 1% monthly interest u/s 234A."
    },
    {
      id: "uae-ct",
      title: "UAE Corporate Tax Return",
      region: "uae",
      regionLabel: "UAE",
      frequency: "UAE taxable persons · Within 9 months of FY end",
      type: "annual",
      month: 8,
      day: 30,
      who: "All UAE Mainland and Free Zone juridical persons registered under Federal Decree-Law No. 47.",
      docs: "Audited/unaudited financial statements, trial balance, related-party & Small Business Relief schedules.",
      penalty: "AED 500/month for first 12 months (AED 1,000/month thereafter) on EmaraTax."
    }
  ];

  const monthNamesShort = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const monthNamesFull = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];

  function getNextDueDate(item, todayStart) {
    const y = todayStart.getFullYear();
    const m = todayStart.getMonth();

    if (item.type === "monthly") {
      let candidate = new Date(y, m, item.day);
      if (candidate < todayStart) {
        candidate = new Date(y, m + 1, item.day);
      }
      return candidate;
    } else {
      let candidate = new Date(y, item.month, item.day);
      if (candidate < todayStart) {
        candidate = new Date(y + 1, item.month, item.day);
      }
      return candidate;
    }
  }

  function renderComplianceCalendar(filterRegion) {
    const listEl = document.getElementById("deadlineList");
    const todayEl = document.getElementById("todayDateDisplay");
    if (!listEl) return;

    const now = new Date();
    const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate());

    if (todayEl) {
      todayEl.textContent =
        "Today: " +
        todayStart.getDate() +
        " " +
        monthNamesFull[todayStart.getMonth()] +
        " " +
        todayStart.getFullYear();
    }

    const enriched = complianceItems
      .filter(function (item) {
        return filterRegion === "all" || item.region === filterRegion;
      })
      .map(function (item) {
        const nextDate = getNextDueDate(item, todayStart);
        const diffMs = nextDate.getTime() - todayStart.getTime();
        const daysLeft = Math.round(diffMs / (1000 * 60 * 60 * 24));
        const formattedNext = nextDate.getDate() + " " + monthNamesShort[nextDate.getMonth()];
        return Object.assign({}, item, {
          nextDate: nextDate,
          daysLeft: daysLeft,
          formattedNext: formattedNext
        });
      })
      .sort(function (a, b) {
        return a.daysLeft - b.daysLeft;
      });

    listEl.innerHTML = enriched
      .map(function (item) {
        const dayText = item.daysLeft === 0 ? "TODAY" : item.daysLeft === 1 ? "DAY LEFT" : "DAYS LEFT";
        const countLabel = item.daysLeft === 0 ? "0" : String(item.daysLeft);

        return `
          <article class="deadline-item" data-id="${item.id}">
            <div class="deadline-summary" role="button" tabindex="0" aria-expanded="false">
              <div class="deadline-left">
                <div>
                  <h3>${item.title}</h3>
                  <span class="deadline-jurisdiction">${item.regionLabel}</span>
                </div>
                <p class="deadline-sub">${item.frequency} &middot; next: <strong>${item.formattedNext}</strong></p>
              </div>
              <div class="deadline-right">
                <div class="days-badge">
                  <strong>${countLabel}</strong>
                  <span>${dayText}</span>
                </div>
                <svg class="chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4">
                  <polyline points="6 9 12 15 18 9"></polyline>
                </svg>
              </div>
            </div>
            <div class="deadline-details">
              <div class="detail-grid">
                <div class="detail-block">
                  <strong>Who Needs to File</strong>
                  <p>${item.who}</p>
                </div>
                <div class="detail-block">
                  <strong>Documents Required</strong>
                  <p>${item.docs}</p>
                </div>
                <div class="detail-block">
                  <strong>Late Filing Impact</strong>
                  <p>${item.penalty}</p>
                </div>
              </div>
              <button type="button" class="btn btn-green" onclick="selectServiceAndScroll('${item.title.replace(/'/g, "\'")}')">
                Get Filing Assistance for ${item.title}
              </button>
            </div>
          </article>
        `;
      })
      .join("");

    listEl.querySelectorAll(".deadline-summary").forEach(function (summary) {
      function toggleRow() {
        const parent = summary.closest(".deadline-item");
        const isOpen = parent.classList.toggle("open");
        summary.setAttribute("aria-expanded", String(isOpen));
      }
      summary.addEventListener("click", toggleRow);
      summary.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          toggleRow();
        }
      });
    });
  }

  document.querySelectorAll(".filter-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      document.querySelectorAll(".filter-btn").forEach(function (b) {
        b.classList.remove("active");
      });
      btn.classList.add("active");
      renderComplianceCalendar(btn.getAttribute("data-filter"));
    });
  });

  renderComplianceCalendar("all");

  window.selectServiceAndScroll = function (serviceName) {
    const serviceSelect = document.getElementById("clientService");
    const contactSection = document.getElementById("contact");
    if (serviceSelect) {
      let matched = false;
      for (let i = 0; i < serviceSelect.options.length; i++) {
        if (
          serviceSelect.options[i].value.toLowerCase().indexOf(serviceName.toLowerCase()) !== -1 ||
          serviceName.toLowerCase().indexOf(serviceSelect.options[i].value.toLowerCase()) !== -1
        ) {
          serviceSelect.selectedIndex = i;
          matched = true;
          break;
        }
      }
      if (!matched) {
        const opt = document.createElement("option");
        opt.value = serviceName;
        opt.textContent = serviceName;
        serviceSelect.appendChild(opt);
        serviceSelect.value = serviceName;
      }
    }
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  const form = document.getElementById("consultationForm");
  const feedback = document.getElementById("formFeedback");

  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      const name = document.getElementById("clientName").value.trim();
      const phone = document.getElementById("clientPhone").value.trim();
      const branch = document.getElementById("clientBranch").value;
      const service = document.getElementById("clientService").value;
      const notes = document.getElementById("clientNotes").value.trim();

      const message =
        "Hello Finova Consultancy Services,%0A" +
        "I would like to book a Free Consultation.%0A%0A" +
        "*Name:* " + encodeURIComponent(name) + "%0A" +
        "*Phone:* " + encodeURIComponent(phone) + "%0A" +
        "*Branch:* " + encodeURIComponent(branch) + "%0A" +
        "*Service:* " + encodeURIComponent(service) +
        (notes ? "%0A*Details:* " + encodeURIComponent(notes) : "");

      if (feedback) {
        feedback.textContent =
          "Thank you, " +
          name +
          "! Opening WhatsApp to connect you directly with our " +
          branch +
          " desk...";
      }

      window.open("https://wa.me/917907748857?text=" + message, "_blank", "noopener");
    });
  }
})();
