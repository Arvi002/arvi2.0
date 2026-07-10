/* =========================================================
   DATA
   All repeated content lives in arrays/objects here so the
   HTML stays minimal and the page is generated dynamically.
   ========================================================= */

// Navigation links: { label, href }
const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

// Skills array (simple strings, as requested)
const skills = ["HTML", "CSS", "JavaScript", "Python", "Arduino"];

// Projects / hobbies array (objects with title, description, image)
const projects = [
  {
    title: "Portfolio Website",
    description: "A responsive personal portfolio built with HTML, CSS, and JavaScript.",
    image: "images/portfolio.png",
    link: "https://arvi002.github.io/Arvis_portfolio/",
  },
  {
    title: "Arduino Countdown",
    description: "A seven-segment countdown timer built with Arduino and custom circuitry.",
    image: "images/arduino.png",
    link: "https://www.tinkercad.com/things/jxr146J1bse-activity-4",
  },
];

// Contact info data for the contact section
const contactInfo = [
  {
    type: "email",
    label: "Email",
    value: "markcarmelotes34@gmail.com",
    link: "mailto:markcarmelotes34@gmail.com",
    icon: '<path d="M2 5.5A2.5 2.5 0 0 1 4.5 3h15A2.5 2.5 0 0 1 22 5.5v13a2.5 2.5 0 0 1-2.5 2.5h-15A2.5 2.5 0 0 1 2 18.5v-13Zm2.2.5 7.3 5.47a.8.8 0 0 0 .96 0L19.8 6H4.2Zm15.8 1.68-7.02 5.26a2.8 2.8 0 0 1-3.36 0L4.6 7.68V18.5c0 .28.22.5.5.5h15a.5.5 0 0 0 .5-.5V7.68Z"/>',
  },
  {
    type: "phone",
    label: "Phone",
    value: "+63 912 345 6789",
    link: "tel:+639123456789",
    icon: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>',
  },
  {
    type: "location",
    label: "Location",
    value: "Balamban,Philippines",
    link: null,
    icon: '<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>',
  },
  {
    type: "socials",
    label: "Socials",
    value: "Connect with me",
    isSocials: true,
  },
];

// Social links: { name, url, icon } - icon holds inline SVG path data
const socials = [
  {
    name: "Facebook",
    url: "https://www.facebook.com/markarvi.carmelotes.3/",
    icon: '<path d="M18 2h-3a6 6 0 0 0-6 6v3H7v4h2v8h4v-8h3l1-4h-4V8a2 2 0 0 1 2-2h3z"/>',
  },
  
  {
    name: "GitHub",
    url: "https://github.com/Arvi002",
    icon: '<path d="M12 .5C5.73.5.75 5.48.75 11.75c0 5.02 3.26 9.28 7.78 10.78.57.1.78-.25.78-.55 0-.27-.01-1.16-.02-2.1-3.17.69-3.84-1.35-3.84-1.35-.52-1.32-1.27-1.67-1.27-1.67-1.04-.71.08-.7.08-.7 1.15.08 1.75 1.18 1.75 1.18 1.02 1.75 2.68 1.24 3.33.95.1-.74.4-1.24.72-1.53-2.53-.29-5.19-1.27-5.19-5.63 0-1.24.44-2.26 1.17-3.06-.12-.29-.51-1.45.11-3.02 0 0 .96-.31 3.15 1.17a10.9 10.9 0 0 1 5.73 0c2.19-1.48 3.15-1.17 3.15-1.17.62 1.57.23 2.73.11 3.02.73.8 1.17 1.82 1.17 3.06 0 4.37-2.67 5.33-5.21 5.62.41.36.77 1.06.77 2.14 0 1.55-.01 2.79-.01 3.17 0 .3.2.66.79.55A11.26 11.26 0 0 0 23.25 11.75C23.25 5.48 18.27.5 12 .5Z"/>',
  },
];

/* =========================================================
   RENDER: NAVIGATION LINKS
   ========================================================= */
function renderNavLinks() {
  const navList = document.getElementById("nav-links");

  navLinks.forEach((link) => {
    const li = document.createElement("li");
    const a = document.createElement("a");
    a.href = link.href;
    a.textContent = link.label;
    li.appendChild(a);
    navList.appendChild(li);
  });
}

/* =========================================================
   RENDER: SKILL CARDS
   ========================================================= */
function renderSkills() {
  const container = document.getElementById("skills-container");

  skills.forEach((skill) => {
    const card = document.createElement("div");
    card.className = "skill-card";
    card.textContent = skill;
    container.appendChild(card);
  });
}

/* =========================================================
   RENDER: PROJECT CARDS
   ========================================================= */
function renderProjects() {
  const container = document.getElementById("projects-container");

  projects.forEach((project) => {
    // Card wrapper
    const card = document.createElement("div");
    card.className = "project-card reveal";

    // Image
    const imageWrap = document.createElement("div");
    imageWrap.className = "project-card__image-wrap";
    const img = document.createElement("img");
    img.src = project.image;
    img.alt = project.title;
    imageWrap.appendChild(img);

    // Body (title + description + link)
    const body = document.createElement("div");
    body.className = "project-card__body";

    const title = document.createElement("h3");
    title.textContent = project.title;

    const desc = document.createElement("p");
    desc.textContent = project.description;

    const link = document.createElement("a");
link.href = project.link;
link.target = "_blank";              // Opens in a new tab
link.rel = "noopener noreferrer";    // Security best practice
link.className = "project-card__link";
link.innerHTML = 'View Project <span style="font-size: 1.1em;">→</span>';

    body.appendChild(title);
    body.appendChild(desc);
    body.appendChild(link);

    card.appendChild(imageWrap);
    card.appendChild(body);
    container.appendChild(card);
  });
}

/* =========================================================
   RENDER: CONTACT INFO CARDS
   ========================================================= */
function renderContactInfo() {
  const container = document.getElementById("contact-info-grid");

  contactInfo.forEach((info) => {
    const card = document.createElement("div");
    card.className = "contact__info-card";

    if (info.isSocials) {
      // Socials card
      card.innerHTML = `
        <div class="contact__socials-wrapper">
          <div class="contact__info-label">Socials</div>
          <div class="contact__socials-list" id="contact-socials-list"></div>
        </div>
      `;
      
      // Add social links to this card
      const socialsList = card.querySelector("#contact-socials-list");
      socials.forEach((social) => {
        const a = document.createElement("a");
        a.href = social.url;
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        a.setAttribute("aria-label", social.name);
        
        const svgNS = "http://www.w3.org/2000/svg";
        const svg = document.createElementNS(svgNS, "svg");
        svg.setAttribute("viewBox", "0 0 24 24");
        svg.innerHTML = social.icon;
        
        a.appendChild(svg);
        socialsList.appendChild(a);
      });
    } else {
      // Regular info card
      const icon = document.createElement("div");
      icon.className = "contact__info-icon";
      
      const svgNS = "http://www.w3.org/2000/svg";
      const svg = document.createElementNS(svgNS, "svg");
      svg.setAttribute("viewBox", "0 0 24 24");
      svg.setAttribute("stroke", "currentColor");
      svg.setAttribute("stroke-width", "2");
      svg.setAttribute("stroke-linecap", "round");
      svg.setAttribute("stroke-linejoin", "round");
      svg.setAttribute("fill", "none");
      svg.innerHTML = info.icon;
      
      icon.appendChild(svg);
      
      const label = document.createElement("div");
      label.className = "contact__info-label";
      label.textContent = info.label;
      
      const value = document.createElement("div");
      value.className = "contact__info-value";
      
      if (info.link) {
        const a = document.createElement("a");
        a.href = info.link;
        a.textContent = info.value;
        value.appendChild(a);
      } else {
        value.textContent = info.value;
      }
      
      card.appendChild(icon);
      card.appendChild(label);
      card.appendChild(value);
    }

    container.appendChild(card);
  });
}

/* =========================================================
   RENDER: SOCIAL ICONS
   ========================================================= */
function renderSocials() {
  const container = document.getElementById("social-container");

  socials.forEach((social) => {
    const a = document.createElement("a");
    a.href = social.url;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    a.setAttribute("aria-label", social.name);

    // Build inline SVG icon
    const svgNS = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(svgNS, "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.innerHTML = social.icon;

    a.appendChild(svg);
    container.appendChild(a);
  });
}

/* =========================================================
   FOOTER YEAR
   ========================================================= */
function renderYear() {
  document.getElementById("year").textContent = new Date().getFullYear();
}

/* =========================================================
   MOBILE SLIDESHOW / SWIPE DETECTION
   ========================================================= */
let currentSlide = 0;
let slides = [];
let touchStartX = 0;
let touchEndX = 0;

function initializeSlideshow() {
  const isMobile = window.innerWidth <= 768;
  if (!isMobile) return;

  const slideshowContainer = document.getElementById("slideshow");
  slides = document.querySelectorAll(".slideshow-slide");

  if (slides.length === 0) return;

  // Create navigation dots
  createSlideshowDots();

  // Setup mobile nav link navigation
  setupMobileNavSlideNavigation();

  // Add touch listeners
  slideshowContainer.addEventListener("touchstart", (e) => {
    touchStartX = e.changedTouches[0].screenX;
  }, false);

  slideshowContainer.addEventListener("touchend", (e) => {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
  }, false);

  // Handle keyboard navigation
  document.addEventListener("keydown", (e) => {
    if (window.innerWidth <= 768) {
      if (e.key === "ArrowLeft") goToPreviousSlide();
      if (e.key === "ArrowRight") goToNextSlide();
    }
  });

  // Update dots on load
  updateSlideshowDots();
}

function createSlideshowDots() {
  const dotsContainer = document.getElementById("slideshow-dots");
  dotsContainer.innerHTML = ""; // Clear existing dots

  slides.forEach((slide, index) => {
    const dot = document.createElement("div");
    dot.className = "dot-indicator";
    dot.addEventListener("click", () => {
      currentSlide = index;
      goToSlide(index);
    });
    dotsContainer.appendChild(dot);
  });
}

function updateSlideshowDots() {
  const dots = document.querySelectorAll(".dot-indicator");
  dots.forEach((dot, index) => {
    dot.classList.remove("active");
    if (index === currentSlide) {
      dot.classList.add("active");
    }
  });
}

function goToSlide(index) {
  if (index < 0 || index >= slides.length) return;

  const slideshowContainer = document.getElementById("slideshow");
  currentSlide = index;

  // Scroll to slide
  const scrollPosition = index * window.innerWidth;
  slideshowContainer.scrollLeft = scrollPosition;

  updateSlideshowDots();
}

function goToNextSlide() {
  if (currentSlide < slides.length - 1) {
    goToSlide(currentSlide + 1);
  }
}

function goToPreviousSlide() {
  if (currentSlide > 0) {
    goToSlide(currentSlide - 1);
  }
}

function handleSwipe() {
  const swipeThreshold = 50; // Minimum distance to trigger swipe
  const diff = touchStartX - touchEndX;

  if (Math.abs(diff) > swipeThreshold) {
    if (diff > 0) {
      // Swiped left, go to next slide
      goToNextSlide();
    } else {
      // Swiped right, go to previous slide
      goToPreviousSlide();
    }
  }
}

/* =========================================================
   UPDATE SLIDESHOW ON RESIZE
   ========================================================= */
window.addEventListener("resize", () => {
  if (window.innerWidth <= 768) {
    initializeSlideshow();
  }
});

/* =========================================================
   MOBILE NAV LINK CLICK HANDLING FOR SLIDES
   ========================================================= */
function setupMobileNavSlideNavigation() {
  const isMobile = window.innerWidth <= 768;
  if (!isMobile) return;

  const navLinks = document.querySelectorAll(".nav__links a");
  const navToggle = document.getElementById("nav-toggle");
  const slideMapping = {
    "#home": 0,
    "#about": 1,
    "#projects": 2,
    "#contact": 3,
  };

  navLinks.forEach((link) => {
    link.addEventListener("click", (e) => {
      const href = link.getAttribute("href");
      if (slideMapping.hasOwnProperty(href)) {
        e.preventDefault();
        const slideIndex = slideMapping[href];
        goToSlide(slideIndex);

        // Close mobile menu
        navToggle.classList.remove("active");
        document.getElementById("nav-links").classList.remove("open");
      }
    });
  });
}

/* =========================================================
   MOBILE NAV TOGGLE
   ========================================================= */
function setupMobileNav() {
  const toggle = document.getElementById("nav-toggle");
  const links = document.getElementById("nav-links");

  toggle.addEventListener("click", () => {
    toggle.classList.toggle("active");
    links.classList.toggle("open");
  });

  // Close menu when a link is tapped (mobile UX)
  links.addEventListener("click", (e) => {
    if (e.target.tagName === "A") {
      toggle.classList.remove("active");
      links.classList.remove("open");
    }
  });
}

/* =========================================================
   NAVBAR BACKGROUND ON SCROLL
   ========================================================= */
function setupNavbarScrollEffect() {
  const navbar = document.getElementById("navbar");

  window.addEventListener("scroll", () => {
    if (window.scrollY > 40) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  });
}

/* =========================================================
   CONTACT FORM SUBMISSION
   ========================================================= */
function setupContactForm() {
  const form = document.getElementById("contact-form");
  const successMsg = document.getElementById("form-success");

  form.addEventListener("submit", (e) => {
    e.preventDefault(); // prevent page reload / backend call

    // Basic sanity check (native "required" already validates on submit)
    const name = form.name.value.trim();
    if (!name) return;

    // Show success message
    successMsg.textContent = "Thank you! Your message has been sent.";
    successMsg.classList.add("visible");

    // Reset the form fields
    form.reset();

    // Hide the success message again after a few seconds
    setTimeout(() => {
      successMsg.classList.remove("visible");
    }, 4000);
  });
}

/* =========================================================
   SCROLL REVEAL ANIMATION (IntersectionObserver)
   Adds a subtle fade/slide-in effect as project cards enter
   the viewport.
   ========================================================= */
function setupScrollReveal() {
  const revealEls = document.querySelectorAll(".reveal");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  revealEls.forEach((el) => observer.observe(el));
}

/* =========================================================
   INIT
   ========================================================= */
document.addEventListener("DOMContentLoaded", () => {
  renderNavLinks();
  renderSkills();
  renderProjects();
  renderSocials();
  renderContactInfo();
  renderYear();

  setupMobileNav();
  setupNavbarScrollEffect();
  setupContactForm();
  setupScrollReveal(); // must run after renderProjects() creates .reveal elements
  initializeSlideshow(); // Initialize mobile slideshow for swipe navigation
});