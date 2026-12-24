/* ==========================================================================
   Devendra Singh Rajawat — Website Interactive Logic (v2)
   ========================================================================== */

const LEAD_WEBHOOK_URL = "";

document.addEventListener("DOMContentLoaded", () => {
  const menuBtn = document.getElementById("mobileMenuBtn");
  const navLinks = document.getElementById("navLinks");

  if (menuBtn && navLinks) {
    menuBtn.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        menuBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  const sections = document.querySelectorAll("section[id]");
  const navItems = document.querySelectorAll(".nav-links a[href^='#']");

  const highlightNav = () => {
    const scrollPos = window.scrollY + 130;
    sections.forEach((sec) => {
      const top = sec.offsetTop;
      const height = sec.offsetHeight;
      const id = sec.getAttribute("id");
      if (scrollPos >= top && scrollPos < top + height) {
        navItems.forEach((a) => {
          a.classList.toggle("active", a.getAttribute("href") === `#${id}`);
        });
      }
    });
  };
  window.addEventListener("scroll", highlightNav, { passive: true });

  const expFilterBtns = document.querySelectorAll("[data-exp-filter]");
  const expItems = document.querySelectorAll(".timeline-item");

  expFilterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.getAttribute("data-exp-filter");
      expFilterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      expItems.forEach((item) => {
        const tags = item.getAttribute("data-tags") || "";
        item.style.display = (target === "all" || tags.includes(target)) ? "block" : "none";
      });
    });
  });

  const ebookSearch = document.getElementById("ebookSearch");
  const ebookCategory = document.getElementById("ebookCategory");
  const ebookCards = document.querySelectorAll(".ebook-card");

  const filterEbooks = () => {
    const q = (ebookSearch?.value || "").toLowerCase().trim();
    const cat = ebookCategory?.value || "all";

    ebookCards.forEach((card) => {
      const text = card.textContent.toLowerCase();
      const cardCat = card.getAttribute("data-category") || "";
      const matchesText = !q || text.includes(q);
      const matchesCat = cat === "all" || cardCat === cat;
      card.style.display = matchesText && matchesCat ? "flex" : "none";
    });
  };

  ebookSearch?.addEventListener("input", filterEbooks);
  ebookCategory?.addEventListener("change", filterEbooks);

  const modal = document.getElementById("ebookModal");
  const modalBookTitle = document.getElementById("modalBookTitle");
  const modalBookInput = document.getElementById("modalBookInput");
  const modalClose = document.getElementById("modalClose");

  document.querySelectorAll("[data-book-trigger]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const title = btn.getAttribute("data-book-trigger");
      if (modalBookTitle) modalBookTitle.textContent = title;
      if (modalBookInput) modalBookInput.value = title;
      modal?.classList.add("open");
    });
  });

  modalClose?.addEventListener("click", () => modal?.classList.remove("open"));
  modal?.addEventListener("click", (e) => {
    if (e.target === modal) modal.classList.remove("open");
  });

  const handleLeadForm = async (form, statusEl, subjectPrefix) => {
    const formData = new FormData(form);
    const payload = Object.fromEntries(formData.entries());
    payload.timestamp = new Date().toISOString();
    payload.source = subjectPrefix;

    if (LEAD_WEBHOOK_URL) {
      try {
        await fetch(LEAD_WEBHOOK_URL, {
          method: "POST",
          mode: "no-cors",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
        if (statusEl) {
          statusEl.textContent = "Thank you! Your details have been recorded. I will get back to you shortly.";
        }
        form.reset();
        return;
      } catch (err) {
        console.error("Webhook error:", err);
      }
    }

    const bodyLines = Object.entries(payload)
      .filter(([k]) => k !== "timestamp" && k !== "source")
      .map(([k, v]) => `${k.toUpperCase()}: ${v}`)
      .join("%0D%0A");

    const mailSubject = encodeURIComponent(`${subjectPrefix}: ${payload.subject || payload.book || payload.name || "Website Inquiry"}`);
    if (statusEl) {
      statusEl.textContent = "Opening your email client to deliver your message directly to rajawat.devendra0129@gmail.com...";
    }
    window.location.href = `mailto:rajawat.devendra0129@gmail.com?subject=${mailSubject}&body=${bodyLines}`;
  };

  const contactForm = document.getElementById("contactForm");
  const contactStatus = document.getElementById("contactStatus");
  contactForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    handleLeadForm(contactForm, contactStatus, "Consulting / Portfolio Inquiry");
  });

  const EBOOK_PDF_LINKS = {
    "25 Business Analytics Case Studies That Turn Data Into Decisions": "https://drive.google.com/drive/folders/1yPGYPiQodcSQra_u-OxoKbwZre8CLdMF?usp=drive_link",
    "The 7 FinTech Credit Risk Signals You Can't Afford to Miss": "https://drive.google.com/drive/folders/1yXvLxJ3cH1kPLhq6QfwVtfZLvwTbs9EH?usp=drive_link",
    "One Customer, 5 Systems: 7 Hidden Analytics Opportunities Companies Are Missing": "https://drive.google.com/drive/folders/1SX3SnA2vn-CA2y8ys43gcD-BIGYRD-0z?usp=drive_link",
    "Predictive Analytics: 7 Signals to Predict Customer Churn Before You Lose Revenue": "https://drive.google.com/drive/folders/1BKwDwWSbZmW2C6TuKNijueJpRP5vKTz5?usp=drive_link",
    "Cross-Sell Smarter: 10 Data-Driven Ways to Turn Existing Customers Into New Revenue": "https://drive.google.com/drive/folders/1Jgkn6uRbKCUIX6WUUuumsZWVeuwYq1q_?usp=drive_link",
    "Data-Driven Revenue Growth: 7 Analytics Opportunities Most Companies Are Missing Right Now": "https://drive.google.com/drive/folders/14tyCtPwLsXvuGYYCUsP9LZ_DWhmonNwy?usp=drive_link",
    "From Credit Risk to Business Growth": "https://drive.google.com/drive/folders/1vnLzZkfb4XLskn8KNoMw-pbRlXVUComA?usp=drive_link",
    "From Dashboard to Decision: 7 Ways Data Analysts Turn Reports into Revenue Actions": "https://drive.google.com/drive/folders/1Si_OMleOLGs5XeS1SKsCgtL-EjGtguug?usp=drive_link",
    "A/B Testing Rules That Turn Experiments into Revenue": "https://drive.google.com/drive/folders/18TJTkCQcxoMxz9DJIVT3OKAnp42AoSUu?usp=drive_link",
    "Bonus Playbook — Applied Risk & Analytics Edition": "https://drive.google.com/drive/folders/1hn8yaPCUyOALPx4ltPtInmQ6DfM1BxHz?usp=drive_link"
  };

  const ebookLeadForm = document.getElementById("ebookLeadForm");
  const ebookLeadStatus = document.getElementById("ebookLeadStatus");
  ebookLeadForm?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const formData = new FormData(ebookLeadForm);
    const payload = Object.fromEntries(formData.entries());
    payload.timestamp = new Date().toISOString();
    payload.source = "Limited-Time Free E-Book Access";

    if (LEAD_WEBHOOK_URL) {
      try {
        const params = new URLSearchParams(payload);
        await fetch(LEAD_WEBHOOK_URL, {
          method: "POST",
          body: params,
        });
      } catch (err) {
        console.error("Webhook error:", err);
      }
    }

    const pdfUrl = EBOOK_PDF_LINKS[payload.book];
    if (ebookLeadStatus) {
      if (pdfUrl) {
        ebookLeadStatus.innerHTML = `Unlocked! <a href="${pdfUrl}" target="_blank" rel="noopener noreferrer" style="text-decoration:underline;color:#1d4ed8;">Open &amp; Download This E-Book PDF &rarr;</a>`;
      } else {
        ebookLeadStatus.textContent = "Unlocked! Please select the e-book card again to access its link.";
      }
    }
    ebookLeadForm.reset();
  });
});
