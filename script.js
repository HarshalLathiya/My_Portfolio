// ===== DOM ELEMENTS =====
const loadingOverlay = document.getElementById('loading');
const darkModeToggle = document.getElementById('darkModeToggle');
const scrollTopBtn = document.getElementById('scrollTop');
const navLinks = document.querySelectorAll('.nav-link');
const contactForm = document.getElementById('contactForm');
const heroName = document.getElementById('hero-name');
const heroTagline = document.getElementById('hero-tagline');
const heroCta = document.getElementById('hero-cta');

// ===== LOADING ANIMATION =====
// Reveal animations start once the overlay is gone, so they are actually seen
document.addEventListener('DOMContentLoaded', () => {
    loadingOverlay.style.opacity = '0';
    setTimeout(() => {
        loadingOverlay.style.display = 'none';
        initScrollAnimations();
    }, 300);
});

// ===== DARK MODE TOGGLE =====
// The saved theme is applied by the inline script in <head>; light is the default
updateDarkModeIcon(document.documentElement.getAttribute('data-theme') === 'dark');

darkModeToggle.addEventListener('click', () => {
    const isDark = document.documentElement.getAttribute('data-theme') !== 'dark';

    if (isDark) {
        document.documentElement.setAttribute('data-theme', 'dark');
    } else {
        document.documentElement.removeAttribute('data-theme');
    }
    updateDarkModeIcon(isDark);

    try {
        localStorage.setItem('theme', isDark ? 'dark' : 'light');
    } catch (e) { /* storage unavailable: theme lasts for this visit only */ }
});

function updateDarkModeIcon(isDark) {
    const icon = darkModeToggle.querySelector('i');
    icon.className = isDark ? 'fas fa-sun' : 'fas fa-moon';
}

// ===== SCROLL ANIMATIONS =====
function initScrollAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.fade-in, .slide-in-left, .slide-in-right').forEach(el => {
        observer.observe(el);
    });
}

// ===== NAVIGATION SCROLL & HIGHLIGHT =====
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);

        if (targetSection) {
            const headerOffset = 80;
            const elementPosition = targetSection.offsetTop;
            const offsetPosition = elementPosition - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });

            updateActiveNavLink(targetId);
        }
    });
});

function updateActiveNavLink(targetId) {
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === targetId) {
            link.classList.add('active');
        }
    });
}

window.addEventListener('scroll', () => {
    let current = '';
    const sections = document.querySelectorAll('section');
    const scrollPosition = window.scrollY + 100;

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;

        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
            current = section.getAttribute('id');
        }
    });

    if (current) {
        updateActiveNavLink(`#${current}`);
    }
});

// ===== SCROLL TO TOP BUTTON =====
window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
        scrollTopBtn.classList.add('visible');
    } else {
        scrollTopBtn.classList.remove('visible');
    }
});

scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// ===== PARTICLES BACKGROUND =====
function createParticles() {
    const particlesContainer = document.getElementById('particles');
    if (!particlesContainer) return;

    const particleCount = 25;

    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.classList.add('particle');

        const size = Math.random() * 4 + 1;
        const posX = Math.random() * 100;
        const posY = Math.random() * 100;
        const delay = Math.random() * 5;
        const duration = Math.random() * 10 + 10;

        particle.style.cssText = `
            position: absolute;
            width: ${size}px;
            height: ${size}px;
            background: var(--primary-color);
            border-radius: 50%;
            left: ${posX}%;
            top: ${posY}%;
            opacity: ${Math.random() * 0.3 + 0.1};
            animation: floatParticle ${duration}s linear ${delay}s infinite;
            z-index: -1;
        `;

        particlesContainer.appendChild(particle);
    }

    const style = document.createElement('style');
    style.textContent = `
        @keyframes floatParticle {
            0% {
                transform: translate(0, 0) rotate(0deg);
            }
            25% {
                transform: translate(${Math.random() * 50 - 25}px, ${Math.random() * 50 - 25}px) rotate(90deg);
            }
            50% {
                transform: translate(${Math.random() * 50 - 25}px, ${Math.random() * 50 - 25}px) rotate(180deg);
            }
            75% {
                transform: translate(${Math.random() * 50 - 25}px, ${Math.random() * 50 - 25}px) rotate(270deg);
            }
            100% {
                transform: translate(0, 0) rotate(360deg);
            }
        }
    `;
    document.head.appendChild(style);
}

// ===== TYPING EFFECT =====
function initTypingEffect() {
    const taglines = [
        "MCA Student",
        "Freelance Full Stack Developer",
        "Tech Enthusiast",
        "Continuous Learner"
    ];

    let currentTaglineIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 100;

    function type() {
        const currentTagline = taglines[currentTaglineIndex];

        if (isDeleting) {
            heroTagline.textContent = currentTagline.substring(0, charIndex - 1);
            charIndex--;
            typingSpeed = 50;
        } else {
            heroTagline.textContent = currentTagline.substring(0, charIndex + 1);
            charIndex++;
            typingSpeed = 100;
        }

        if (!isDeleting && charIndex === currentTagline.length) {
            typingSpeed = 2000;
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            currentTaglineIndex = (currentTaglineIndex + 1) % taglines.length;
            typingSpeed = 500;
        }

        setTimeout(type, typingSpeed);
    }

    setTimeout(type, 1500);
}

// ===== CONTACT FORM HANDLING WITH FORMSPREE =====
if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        const submitBtn = contactForm.querySelector('.submit-btn');
        const originalText = submitBtn.innerHTML;

        const formData = new FormData(contactForm);

        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
        submitBtn.disabled = true;

        try {
            const response = await fetch('https://formspree.io/f/xeopzvgq', {
                method: 'POST',
                body: formData,
                headers: {
                    'Accept': 'application/json'
                }
            });

            if (response.ok) {
                showNotification('Message sent successfully! I\'ll get back to you soon.', 'success');
                contactForm.reset();
            } else {
                throw new Error('Form submission failed');
            }

        } catch (error) {
            showNotification('Failed to send message. Please try again or email me directly.', 'error');
            console.error('Form submission error:', error);
        } finally {
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
        }
    });
}

// Notification function
function showNotification(message, type = 'info') {
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }

    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i>
        <span>${message}</span>
        <button class="notification-close"><i class="fas fa-times"></i></button>
    `;

    let backgroundColor;
    if (type === 'success') {
        backgroundColor = '#10b981';
    } else if (type === 'error') {
        backgroundColor = '#ef4444';
    } else {
        backgroundColor = '#3b82f6';
    }

    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${backgroundColor};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        display: flex;
        align-items: center;
        gap: 0.75rem;
        box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
        z-index: 10000;
        animation: slideInRight 0.3s ease-out;
        max-width: 400px;
    `;

    document.body.appendChild(notification);

    const closeBtn = notification.querySelector('.notification-close');
    closeBtn.addEventListener('click', () => {
        notification.style.animation = 'slideOutRight 0.3s ease-out';
        setTimeout(() => notification.remove(), 300);
    });

    setTimeout(() => {
        if (notification.parentNode) {
            notification.style.animation = 'slideOutRight 0.3s ease-out';
            setTimeout(() => notification.remove(), 300);
        }
    }, 5000);
}

// ===== SKILLS PROGRESS ANIMATION =====
function animateSkills() {
    const skillItems = document.querySelectorAll('.skill-item');

    skillItems.forEach((skill, index) => {
        const progressBar = document.createElement('div');
        progressBar.className = 'skill-progress';
        progressBar.style.cssText = `
            position: absolute;
            bottom: 0;
            left: 0;
            height: 3px;
            background: var(--primary-color);
            width: 0%;
            transition: width 1.5s ease ${index * 0.05}s;
            border-radius: 0 0 12px 12px;
        `;

        const skillCategory = skill.closest('.skill-category');
        if (skillCategory && !skillCategory.querySelector('.skill-progress')) {
            skillCategory.style.position = 'relative';
            skillCategory.style.overflow = 'hidden';
            skillCategory.appendChild(progressBar);

            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        setTimeout(() => {
                            progressBar.style.width = `${Math.random() * 30 + 70}%`;
                        }, 300);
                    }
                });
            }, { threshold: 0.5 });

            observer.observe(skillCategory);
        }
    });
}

// ===== PROJECT CARD INTERACTIONS =====
function initProjectCards() {
    const projectCards = document.querySelectorAll('.project-card');

    projectCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            const overlay = document.createElement('div');
            overlay.className = 'project-overlay';
            overlay.style.cssText = `
                position: absolute;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: linear-gradient(45deg, 
                    rgba(37, 99, 235, 0.1) 0%, 
                    rgba(124, 58, 237, 0.1) 100%);
                opacity: 0;
                transition: opacity 0.3s ease;
                border-radius: var(--border-radius);
                pointer-events: none;
            `;
            card.appendChild(overlay);

            setTimeout(() => {
                overlay.style.opacity = '1';
            }, 50);
        });

        card.addEventListener('mouseleave', () => {
            const overlay = card.querySelector('.project-overlay');
            if (overlay) {
                overlay.style.opacity = '0';
                setTimeout(() => overlay.remove(), 300);
            }
        });
    });
}

// ===== PROJECT DESCRIPTION "READ MORE" =====
// Long descriptions scroll inside their own box, so every card keeps the same size
function initProjectReadMore() {
    const items = Array.from(document.querySelectorAll('.project-description')).map(text => {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'project-read-more';
        text.after(button);

        function setExpanded(isExpanded) {
            text.classList.toggle('expanded', isExpanded);
            text.scrollTop = 0;
            text.tabIndex = isExpanded ? 0 : -1;
            button.textContent = isExpanded ? 'Show less' : 'Read more';
            button.setAttribute('aria-expanded', String(isExpanded));
        }

        button.addEventListener('click', () => setExpanded(!text.classList.contains('expanded')));
        return { text, button, setExpanded };
    });

    function update() {
        items.forEach(({ text, button, setExpanded }) => {
            setExpanded(false);
            button.hidden = text.scrollHeight <= text.clientHeight + 2;
        });
    }

    let lastWidth = window.innerWidth;
    update();
    window.addEventListener('resize', () => {
        if (window.innerWidth === lastWidth) return;
        lastWidth = window.innerWidth;
        update();
    });
}

// ===== COPYRIGHT YEAR UPDATE =====
function updateCopyrightYear() {
    const footerText = document.getElementById('footer-text');
    if (footerText) {
        const currentYear = new Date().getFullYear();
        footerText.textContent = `© ${currentYear} Harshal Lathiya. All rights reserved.`;
    }
}

// ===== HERO NAME RANDOM COLOR EFFECT =====
function initHeroNameEffect() {
    if (!heroName) return;

    const colors = [
        'var(--primary-color)',
        'var(--secondary-color)',
        'var(--accent-color)',
        '#f59e0b',
        '#ec4899'
    ];

    let currentColorIndex = 0;

    setInterval(() => {
        currentColorIndex = (currentColorIndex + 1) % colors.length;
        heroName.style.color = colors[currentColorIndex];
        heroName.style.transition = 'color 0.5s ease';
    }, 3000);

    heroName.addEventListener('mouseenter', () => {
        heroName.style.textShadow = '0 0 20px rgba(37, 99, 235, 0.3)';
    });

    heroName.addEventListener('mouseleave', () => {
        heroName.style.textShadow = 'none';
    });
}

// ===== MOBILE MENU =====
// The hamburger is always in the DOM; CSS shows it only on small screens
function initMobileMenu() {
    const navMenu = document.querySelector('.nav-menu');
    const navRight = document.querySelector('.nav-right');
    if (!navMenu || !navRight) return;

    const hamburger = document.createElement('button');
    hamburger.type = 'button';
    hamburger.className = 'hamburger';
    hamburger.setAttribute('aria-label', 'Toggle navigation menu');
    navRight.appendChild(hamburger);

    function setOpen(isOpen) {
        navMenu.classList.toggle('active', isOpen);
        hamburger.innerHTML = `<i class="fas fa-${isOpen ? 'times' : 'bars'}" aria-hidden="true"></i>`;
        hamburger.setAttribute('aria-expanded', String(isOpen));
        document.body.style.overflow = isOpen ? 'hidden' : '';
    }

    setOpen(false);
    hamburger.addEventListener('click', () => setOpen(!navMenu.classList.contains('active')));
    navLinks.forEach(link => link.addEventListener('click', () => setOpen(false)));
    window.addEventListener('resize', () => {
        if (window.innerWidth > 768 && navMenu.classList.contains('active')) setOpen(false);
    });
}

// ===== PHOTO GALLERY SLIDER =====
function initPhotoSlider() {
    const slider = document.querySelector(".slider");
    const slides = document.querySelectorAll(".slide");
    const prevBtn = document.getElementById("prevBtn");
    const nextBtn = document.getElementById("nextBtn");
    const dotsContainer = document.getElementById("sliderDots");

    if (!slider || !slides.length) return;

    let currentIndex = 0;

    // Create dots
    slides.forEach((_, index) => {
        const dot = document.createElement("div");
        dot.classList.add("dot");
        if (index === 0) dot.classList.add("active");
        dot.addEventListener("click", () => goToSlide(index));
        dotsContainer.appendChild(dot);
    });

    const dots = document.querySelectorAll(".dot");

    function updateDots() {
        dots.forEach((dot, index) => {
            dot.classList.toggle("active", index === currentIndex);
        });
    }

    function goToSlide(index) {
        currentIndex = index;
        slider.style.transform = `translateX(-${currentIndex * 100}%)`;
        updateDots();
    }

    function nextSlide() {
        currentIndex = (currentIndex + 1) % slides.length;
        goToSlide(currentIndex);
    }

    function prevSlide() {
        currentIndex = (currentIndex - 1 + slides.length) % slides.length;
        goToSlide(currentIndex);
    }

    // Event listeners
    nextBtn.addEventListener("click", nextSlide);
    prevBtn.addEventListener("click", prevSlide);

    const video = slider.querySelector("video");
    const sliderContainer = document.querySelector(".slider-container");

    // Arrow keys work only while focus is inside the slider
    sliderContainer.addEventListener("keydown", (e) => {
        if (e.target === video) return;
        if (e.key === "ArrowLeft") {
            prevSlide();
        } else if (e.key === "ArrowRight") {
            nextSlide();
        }
    });
}

// ===== CERTIFICATE DETAILS MODAL =====
function initCertificateModal() {
    const modal = document.getElementById('certificateModal');
    if (!modal) return;

    const modalImage = document.getElementById('modalImage');
    const modalTitle = document.getElementById('modalTitle');
    const modalOrg = document.getElementById('modalOrg');
    const modalDescription = document.getElementById('modalDescription');
    const modalVerify = document.getElementById('modalVerifyLink');
    const closeBtn = modal.querySelector('.certificate-modal-close');
    const overlay = modal.querySelector('.certificate-modal-overlay');

    let lastFocused = null;

    // Open modal on any "View Details" button click
    document.addEventListener('click', (e) => {
        const btn = e.target.closest('.certificate-details-btn');
        if (!btn) return;

        const card = btn.closest('.certificate-card');
        if (!card) return;

        const img = card.querySelector('.certificate-thumbnail');
        const title = card.querySelector('.certificate-title');
        const org = card.querySelector('.certificate-org');
        const description = card.dataset.description || '';
        const verifyUrl = card.dataset.verificationUrl || '#';

        modalImage.src = img ? img.src : '';
        modalImage.alt = img ? img.alt : 'Certificate';
        modalTitle.textContent = title ? title.textContent : '';
        modalOrg.textContent = org ? org.textContent : '';
        modalDescription.textContent = description;
        modalVerify.href = verifyUrl;

        // Hide verify link if no real URL
        if (!verifyUrl || verifyUrl === '#' || verifyUrl === 'https://...') {
            modalVerify.style.display = 'none';
        } else {
            modalVerify.style.display = 'inline-flex';
        }

        // Show modal
        modal.removeAttribute('hidden');
        modal.classList.add('open');
        document.body.style.overflow = 'hidden';
        lastFocused = btn;
        closeBtn.focus();
    });

    // Close functions
    function closeModal() {
        modal.classList.remove('open');
        modal.setAttribute('hidden', '');
        document.body.style.overflow = '';
        if (lastFocused) lastFocused.focus({ preventScroll: true });
    }

    closeBtn.addEventListener('click', closeModal);
    overlay.addEventListener('click', closeModal);

    // Escape closes; Tab stays inside the dialog
    document.addEventListener('keydown', (e) => {
        if (!modal.classList.contains('open')) return;

        if (e.key === 'Escape') {
            closeModal();
        } else if (e.key === 'Tab') {
            const hasLink = modalVerify.style.display !== 'none';
            e.preventDefault();
            (hasLink && document.activeElement === closeBtn ? modalVerify : closeBtn).focus();
        }
    });
}

// ===== PROJECTS SWIPER SLIDER =====
function initProjectsSlider() {
    const projectsSwiperEl = document.querySelector('.projects-gallery');
    if (!projectsSwiperEl || typeof Swiper === 'undefined') return;

    const swiper = new Swiper(projectsSwiperEl, {
        slidesPerView: 1,
        spaceBetween: 20,
        speed: 500,
        grabCursor: true,
        watchSlidesProgress: true,
        slideVisibleClass: 'swiper-slide-visible',
        slideActiveClass: 'swiper-slide-active',

        // Responsive breakpoints
        breakpoints: {
            480: {
                slidesPerView: 1,
                spaceBetween: 20
            },
            768: {
                slidesPerView: 2,
                spaceBetween: 22
            },
            992: {
                slidesPerView: 2,
                spaceBetween: 24
            },
            1200: {
                slidesPerView: 3,
                spaceBetween: 28
            }
        },

        // Navigation
        navigation: {
            nextEl: '.projects-slider-btn.swiper-button-next',
            prevEl: '.projects-slider-btn.swiper-button-prev',
            disabledClass: 'swiper-button-disabled'
        },

        // Pagination
        pagination: {
            el: '.projects-pagination',
            clickable: true,
            dynamicBullets: false,
            bulletClass: 'swiper-pagination-bullet',
            bulletActiveClass: 'swiper-pagination-bullet-active'
        },

        // No autoplay, no loop
        autoplay: false,
        loop: false,

        // Keyboard navigation
        keyboard: {
            enabled: true,
            onlyInViewport: true
        },

        // Touch
        touchRatio: 1,
        touchAngle: 45,
        simulateTouch: true,

        // Performance
        preloadImages: false,
        lazy: {
            loadPrevNext: true,
            loadPrevNextAmount: 2
        }
    });

    return swiper;
}

// ===== CERTIFICATE SWIPER SLIDER =====
function initCertificateSlider() {
    const certificateSwiperEl = document.querySelector('.certificate-gallery');
    if (!certificateSwiperEl || typeof Swiper === 'undefined') return;

    const swiper = new Swiper(certificateSwiperEl, {
        slidesPerView: 1,
        spaceBetween: 20,
        speed: 500,
        grabCursor: true,
        watchSlidesProgress: true,
        slideVisibleClass: 'swiper-slide-visible',
        slideActiveClass: 'swiper-slide-active',

        // Responsive breakpoints
        breakpoints: {
            480: {
                slidesPerView: 2,
                spaceBetween: 20
            },
            768: {
                slidesPerView: 2,
                spaceBetween: 22
            },
            992: {
                slidesPerView: 3,
                spaceBetween: 24
            },
            1200: {
                slidesPerView: 4,
                spaceBetween: 28
            }
        },

        // Navigation
        navigation: {
            nextEl: '.certificate-slider-btn.swiper-button-next',
            prevEl: '.certificate-slider-btn.swiper-button-prev',
            disabledClass: 'swiper-button-disabled'
        },

        // Pagination
        pagination: {
            el: '.certificate-pagination',
            clickable: true,
            dynamicBullets: false,
            bulletClass: 'swiper-pagination-bullet',
            bulletActiveClass: 'swiper-pagination-bullet-active'
        },

        // No autoplay, no loop
        autoplay: false,
        loop: false,

        // Keyboard navigation
        keyboard: {
            enabled: true,
            onlyInViewport: true
        },

        // Touch
        touchRatio: 1,
        touchAngle: 45,
        simulateTouch: true,

        // Performance
        preloadImages: false,
        lazy: {
            loadPrevNext: true,
            loadPrevNextAmount: 2
        }
    });

    return swiper;
}

// ===== INITIALIZE EVERYTHING =====
document.addEventListener('DOMContentLoaded', () => {
    createParticles();
    initTypingEffect();
    animateSkills();
    initProjectCards();
    updateCopyrightYear();
    initHeroNameEffect();
    initMobileMenu();
    initPhotoSlider();
    initProjectsSlider();
    initProjectReadMore();
    initCertificateSlider();
    initCertificateModal();

    console.log('%c🚀 Harshal Lathiya Portfolio', 'color: #2563eb; font-size: 18px; font-weight: bold;');
    console.log('%cThanks for checking out my portfolio!', 'color: #6b7280;');
    console.log('%cFind the code on GitHub: https://github.com/HarshalLathiya', 'color: #10b981;');
});
