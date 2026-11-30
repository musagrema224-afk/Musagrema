/* =========================================================
   Musa Muhammad Grema — Portfolio Interactions
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
  // 1. Dynamic Year
  const yearEl = document.getElementById("currentYear");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // 2. Mobile Menu Toggle
  const menuToggle = document.getElementById("menuToggle");
  const mobileNav = document.getElementById("mobileNav");

  if (menuToggle && mobileNav) {
    menuToggle.addEventListener("click", () => {
      const isOpen = mobileNav.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    mobileNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mobileNav.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // 3. Active Navigation Highlight on Scroll
  const sections = document.querySelectorAll("main section[id]");
  const navLinks = document.querySelectorAll(".desktop-nav .nav-link");

  const updateActiveNav = () => {
    const scrollPos = window.scrollY + 130;
    sections.forEach((sec) => {
      const top = sec.offsetTop;
      const height = sec.offsetHeight;
      const id = sec.getAttribute("id");
      if (scrollPos >= top && scrollPos < top + height) {
        navLinks.forEach((link) => {
          link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
        });
      }
    });
  };
  window.addEventListener("scroll", updateActiveNav, { passive: true });

  // 4. Project Category Filtering
  const filterBtns = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      const filter = btn.dataset.filter;
      projectCards.forEach((card) => {
        const categories = card.dataset.category || "";
        if (filter === "all" || categories.includes(filter)) {
          card.classList.remove("hidden");
        } else {
          card.classList.add("hidden");
        }
      });
    });
  });

  // 5. Project Case Study Modal
  const projectDetails = [
    {
      category: "SIWES Project • GiiT Computer LTD",
      title: "GiiT Trainee Logbook & Attendance System",
      description:
        "Built during my SIWES industrial training at GiiT Computer LTD to streamline daily activity logging, supervisor feedback tracking, and weekly attendance summaries for web development interns.",
      bullets: [
        "Structured clean semantic HTML5 forms for daily task entries and timestamps.",
        "Styled a distraction-free dashboard using CSS Grid and responsive cards.",
        "Implemented JavaScript filtering and printable weekly summary views."
      ],
      tags: ["HTML5", "CSS3", "JavaScript", "SIWES"]
    },
    {
      category: "Commercial Web Template",
      title: "Maiduguri Commercial Storefront & Booking Site",
      description:
        "A responsive business website crafted for local shops and service providers in Maiduguri, Borno State, enabling customers to browse services and send direct inquiries.",
      bullets: [
        "Mobile-first responsive layout optimized for fast loading on cellular data.",
        "Clear service showcase cards with transparent pricing and call-to-action sections.",
        "Direct email and social inquiry integration for rapid customer conversion."
      ],
      tags: ["Responsive Design", "CSS Grid", "JavaScript"]
    },
    {
      category: "Academic Utility • UNIMAID CS",
      title: "Computer Science CGPA & Study Planner",
      description:
        "Designed for 200 Level Computer Science students at the University of Maiduguri to calculate semester GPAs accurately and track course credit units.",
      bullets: [
        "Dynamic course row addition and real-time grade point computation in vanilla JS.",
        "Persistent browser storage using localStorage so student records stay saved.",
        "Clean tabular layout with instant validation for credit loads and grade scales."
      ],
      tags: ["JavaScript ES6+", "DOM Manipulation", "LocalStorage"]
    },
    {
      category: "SIWES Documentation Hub",
      title: "Interactive Web Development Resource Hub",
      description:
        "A curated reference portal built at GiiT Computer LTD organizing HTML tags, CSS layout patterns, and JavaScript exercises for beginner trainees.",
      bullets: [
        "Instant keyword search across HTML, CSS, and JavaScript topics.",
        "Copy-ready code snippets formatted for clarity and quick practice.",
        "Built without external frameworks for maximum speed and reliability."
      ],
      tags: ["HTML5", "CSS3", "Search Filter"]
    }
  ];

  const modal = document.getElementById("projectModal");
  const closeModalBtn = document.getElementById("closeModalBtn");
  const modalHireBtn = document.getElementById("modalHireBtn");

  document.querySelectorAll(".view-project-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = Number(btn.dataset.project);
      const item = projectDetails[idx];
      if (!item || !modal) return;

      document.getElementById("modalCategory").textContent = item.category;
      document.getElementById("modalTitle").textContent = item.title;
      document.getElementById("modalDescription").textContent = item.description;

      const bulletsEl = document.getElementById("modalBullets");
      bulletsEl.innerHTML = item.bullets.map((b) => `<li>${b}</li>`).join("");

      const tagsEl = document.getElementById("modalTags");
      tagsEl.innerHTML = item.tags.map((t) => `<span>${t}</span>`).join("");

      modal.classList.add("open");
      modal.setAttribute("aria-hidden", "false");
    });
  });

  const closeModal = () => {
    if (!modal) return;
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
  };

  if (closeModalBtn) closeModalBtn.addEventListener("click", closeModal);
  if (modalHireBtn) modalHireBtn.addEventListener("click", closeModal);
  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModal();
    });
  }
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
  });

  // 6. One-Click Email Copy
  const copyEmailBtn = document.getElementById("copyEmailBtn");
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText("Musagrema224@gmail.com");
        copyEmailBtn.textContent = "Copied!";
        setTimeout(() => {
          copyEmailBtn.textContent = "Copy";
        }, 2000);
      } catch {
        copyEmailBtn.textContent = "Musagrema224@gmail.com";
      }
    });
  }

  // 7. Hire Me Contact Form (Opens Pre-filled Email Client)
  const hireForm = document.getElementById("hireForm");
  const formFeedback = document.getElementById("formFeedback");

  if (hireForm) {
    hireForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("clientName").value.trim();
      const email = document.getElementById("clientEmail").value.trim();
      const type = document.getElementById("projectType").value;
      const message = document.getElementById("projectMessage").value.trim();

      const subject = encodeURIComponent(`Website Inquiry: ${type} — from ${name}`);
      const body = encodeURIComponent(
        `Hello Musa Muhammad Grema,

Name: ${name}
Email: ${email}
Project Type: ${type}

Project Details:
${message}
`
      );

      if (formFeedback) {
        formFeedback.textContent =
          "Thank you! Opening your email client to send your message directly to Musagrema224@gmail.com...";
      }

      window.location.href = `mailto:Musagrema224@gmail.com?subject=${subject}&body=${body}`;
      hireForm.reset();
    });
  }

  // 8. Subtle Scroll Reveal
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("visible"));
  }
});


//4. About Me Dropdown
function toggledrop(e){
  e.stopPropagation();
  var menu = document.getElementById('aboutMenu');
  if(menu) menu.classList.toggle('show');
}
document.addEventListener('click',function(){
var menu = document.getElementById('aboutMe');
if(menu) menu.classList.remove('show');
});

function togglecontactDrop(e){
e.stopPropagation();
var menu = document.getElementById('contactMenu')
if(menu) menu.classList.toggle('show')
}
document.addEventListener('click', function(){
var menu = document.getElementById('contactMenu');
if(menu) menu.classList.remove('show');
})