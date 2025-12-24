// ============================================
// DEFER ALL INITIALIZATION UNTIL DOM IS READY
// ============================================
(function() {
    'use strict';
    
    // Critical elements only - loaded immediately
    let projectModal, startProjectBtn, modalClose, cancelBtn, projectForm;
    let navbar, menuToggle, navMenu, navLinks;
    
    // Close modal functions
    function closeModal() {
        if (projectModal) {
            projectModal.classList.remove('active');
            document.body.style.overflow = '';
        }
    }

    // Navigation variables (already declared above)

// Throttle function for performance
function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// Navbar scroll effect - throttled for better performance
let lastScroll = 0;
let ticking = false;
const handleScroll = () => {
    const currentScroll = window.pageYOffset;

    if (currentScroll > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }

    lastScroll = currentScroll;
    ticking = false;
};

window.addEventListener('scroll', () => {
    if (!ticking) {
        window.requestAnimationFrame(handleScroll);
        ticking = true;
    }
}, { passive: true });

    // Initialize navigation handlers
    function initNavigation() {
        if (!navbar || !menuToggle || !navMenu) return;
        
        // Mobile menu toggle
        menuToggle.addEventListener('click', () => {
            requestAnimationFrame(() => {
                menuToggle.classList.toggle('active');
                navMenu.classList.toggle('active');
            });
        });

        // Close menu when clicking on a link
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                requestAnimationFrame(() => {
                    if (menuToggle) menuToggle.classList.remove('active');
                    if (navMenu) navMenu.classList.remove('active');
                });
            });
        });

        // Smooth scroll for navigation links
        navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const targetId = link.getAttribute('href');
                const targetSection = document.querySelector(targetId);

                if (targetSection) {
                    const offsetTop = targetSection.offsetTop - 80;
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                }
            });
        });
    }

// ============================================
// SCROLL ANIMATIONS
// ============================================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

// Optimized observer callback - batch DOM updates
const observer = new IntersectionObserver((entries) => {
    // Use requestAnimationFrame to batch DOM updates
    requestAnimationFrame(() => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate');
                // Remove observer after animation to improve performance
                observer.unobserve(entry.target);
            }
        });
    });
}, observerOptions);

// Defer observer setup to avoid blocking initial render
if ('requestIdleCallback' in window) {
    requestIdleCallback(() => {
        document.querySelectorAll('[data-animation]').forEach(el => {
            observer.observe(el);
        });
        document.querySelectorAll('.fade-in, .fade-in-up').forEach(el => {
            observer.observe(el);
        });
    });
} else {
    // Fallback for browsers without requestIdleCallback
    setTimeout(() => {
        document.querySelectorAll('[data-animation]').forEach(el => {
            observer.observe(el);
        });
        document.querySelectorAll('.fade-in, .fade-in-up').forEach(el => {
            observer.observe(el);
        });
    }, 100);
}

// ============================================
// COUNTER ANIMATION
// ============================================
function animateCounter(element, target, duration = 2000) {
    let start = 0;
    const increment = target / (duration / 16);
    const startTime = performance.now();
    
    const animate = (currentTime) => {
        const elapsed = currentTime - startTime;
        if (elapsed < duration) {
            start = (elapsed / duration) * target;
            element.textContent = Math.floor(start) + '+';
            requestAnimationFrame(animate);
        } else {
            element.textContent = target + '+';
        }
    };
    
    requestAnimationFrame(animate);
}

const statNumbers = document.querySelectorAll('.stat-number');
const statsObserver = new IntersectionObserver((entries) => {
    requestAnimationFrame(() => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
                entry.target.classList.add('counted');
                const target = parseInt(entry.target.getAttribute('data-target'));
                animateCounter(entry.target, target);
                statsObserver.unobserve(entry.target);
            }
        });
    });
}, { threshold: 0.5 });

statNumbers.forEach(stat => {
    statsObserver.observe(stat);
});

// ============================================
// FAQ SECTION
// ============================================
const faqItems = document.querySelectorAll('.faq-item');

faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    if (!question) return;

    question.addEventListener('click', () => {
        requestAnimationFrame(() => {
            const isActive = item.classList.contains('active');

            // Close all other FAQ items
            faqItems.forEach(otherItem => {
                if (otherItem !== item) {
                    otherItem.classList.remove('active');
                }
            });

            // Toggle current item
            item.classList.toggle('active', !isActive);
        });
    });
});

// ============================================
// FORM HANDLING
// ============================================
const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // Form validation
        if (!contactForm.checkValidity()) {
            contactForm.reportValidity();
            return;
        }

        // Show success modal
        showSuccessModal('Mesajınız başarıyla alındı! En kısa sürede size dönüş yapacağız.');
        
        // Reset form
        contactForm.reset();
    });
}

// Color Preference Handling
const colorRadios = document.querySelectorAll('input[name="colorPreference"]');
const customColorGroup = document.getElementById('customColorGroup');

if (colorRadios.length > 0 && customColorGroup) {
    colorRadios.forEach(radio => {
        radio.addEventListener('change', () => {
            if (radio.value === 'custom') {
                customColorGroup.style.display = 'block';
                // Smooth scroll to custom color input
                setTimeout(() => {
                    customColorGroup.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
                }, 100);
            } else {
                customColorGroup.style.display = 'none';
            }
        });
    });
}

// Project Form Handling
if (projectForm) {
    projectForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // Form validation
        if (!projectForm.checkValidity()) {
            projectForm.reportValidity();
            return;
        }

        // Show success modal
        showSuccessModal('Proje teklif talebiniz başarıyla alındı! En kısa sürede size özel teklifimizi hazırlayıp iletişime geçeceğiz.');
        
        // Close project modal and reset form
        closeModal();
        projectForm.reset();
    });
}

// ============================================
// SUCCESS MODAL SYSTEM
// ============================================
function showSuccessModal(message) {
    const successModal = document.getElementById('successModal');
    const successModalMessage = document.getElementById('successModalMessage');
    const successModalClose = document.getElementById('successModalClose');
    const successModalOkBtn = document.getElementById('successModalOkBtn');
    
    if (!successModal || !successModalMessage) return;
    
    // Set message
    successModalMessage.textContent = message;
    
    // Show modal with animation
    successModal.style.display = 'flex';
    requestAnimationFrame(() => {
        successModal.classList.add('active');
    });
    document.body.style.overflow = 'hidden';
    
    // Close handlers
    const closeSuccessModal = () => {
        successModal.classList.remove('active');
        setTimeout(() => {
            successModal.style.display = 'none';
            document.body.style.overflow = '';
        }, 300);
    };
    
    if (successModalClose) {
        successModalClose.onclick = closeSuccessModal;
    }
    
    if (successModalOkBtn) {
        successModalOkBtn.onclick = closeSuccessModal;
    }
    
    // Close on overlay click
    successModal.onclick = (e) => {
        if (e.target === successModal) {
            closeSuccessModal();
        }
    };
}

// ============================================
// NOTIFICATION SYSTEM
// ============================================
function showNotification(message, type = 'success') {
    // Lazy load styles on first use
    loadNotificationStyles();
    
    // Remove existing notification if any
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }

    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    const borderColor = type === 'error' ? '#ef4444' : '#10b981';
    notification.style.borderLeftColor = borderColor;
    notification.innerHTML = `
        <div class="notification-content">
            <span>${message}</span>
            <button class="notification-close">&times;</button>
        </div>
    `;

    document.body.appendChild(notification);

    // Animate in
    setTimeout(() => {
        notification.classList.add('show');
    }, 10);

    // Close button
    notification.querySelector('.notification-close').addEventListener('click', () => {
        closeNotification(notification);
    });

    // Auto close after 5 seconds
    setTimeout(() => {
        closeNotification(notification);
    }, 5000);
}

function closeNotification(notification) {
    notification.classList.remove('show');
    setTimeout(() => {
        notification.remove();
    }, 300);
}

// Add notification styles dynamically
const notificationStyles = `
    .notification {
        position: fixed;
        top: 100px;
        right: 20px;
        background: white;
        padding: 1rem 1.5rem;
        border-radius: 12px;
        box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
        z-index: 10000;
        transform: translateX(400px);
        opacity: 0;
        transition: all 0.3s ease;
        max-width: 400px;
        border-left: 4px solid #10b981;
    }
    
    .notification.show {
        transform: translateX(0);
        opacity: 1;
    }
    
    .notification-content {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 1rem;
    }
    
    .notification-close {
        background: none;
        border: none;
        font-size: 1.5rem;
        cursor: pointer;
        color: #64748b;
        line-height: 1;
        padding: 0;
        width: 24px;
        height: 24px;
        display: flex;
        align-items: center;
        justify-content: center;
    }
    
    .notification-close:hover {
        color: #1e293b;
    }
    
    @media (max-width: 640px) {
        .notification {
            right: 10px;
            left: 10px;
            max-width: none;
            transform: translateY(-100px);
        }
        
        .notification.show {
            transform: translateY(0);
        }
    }
`;

const styleSheet = document.createElement('style');
styleSheet.textContent = notificationStyles;
document.head.appendChild(styleSheet);

// ============================================
// PARALLAX EFFECT FOR HERO
// ============================================
const heroOrbs = document.querySelectorAll('.gradient-orb');
let parallaxTicking = false;

const updateParallax = () => {
    const scrolled = window.pageYOffset;
    const rate = scrolled * 0.5;

    heroOrbs.forEach((orb, index) => {
        const speed = (index + 1) * 0.3;
        orb.style.transform = `translateY(${rate * speed}px)`;
    });
    parallaxTicking = false;
};

window.addEventListener('scroll', () => {
    if (!parallaxTicking) {
        window.requestAnimationFrame(updateParallax);
        parallaxTicking = true;
    }
}, { passive: true });

// ============================================
// CURSOR EFFECT (Optional - can be removed if not needed)
// ============================================
let cursor = null;
let cursorFollower = null;

function initCursor() {
    cursor = document.createElement('div');
    cursor.className = 'custom-cursor';
    cursorFollower = document.createElement('div');
    cursorFollower.className = 'custom-cursor-follower';

    document.body.appendChild(cursor);
    document.body.appendChild(cursorFollower);

    let mouseX = 0;
    let mouseY = 0;
    let followerX = 0;
    let followerY = 0;

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;

        cursor.style.left = mouseX + 'px';
        cursor.style.top = mouseY + 'px';
    });

    function animateFollower() {
        followerX += (mouseX - followerX) * 0.1;
        followerY += (mouseY - followerY) * 0.1;

        cursorFollower.style.left = followerX + 'px';
        cursorFollower.style.top = followerY + 'px';

        requestAnimationFrame(animateFollower);
    }

    animateFollower();

    // Hover effects
    const interactiveElements = document.querySelectorAll('a, button, .service-card, .info-item');
    interactiveElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursor.classList.add('hover');
            cursorFollower.classList.add('hover');
        });
        el.addEventListener('mouseleave', () => {
            cursor.classList.remove('hover');
            cursorFollower.classList.remove('hover');
        });
    });
}

// Uncomment to enable custom cursor (optional feature)
// initCursor();

// ============================================
// LOADING ANIMATION (Optional)
// ============================================
window.addEventListener('load', () => {
    // Use requestIdleCallback to defer non-critical animations
    const initAnimations = () => {
        document.body.classList.add('loaded');

        // Trigger initial animations
        const heroElements = document.querySelectorAll('.hero .fade-in-up');
        heroElements.forEach((el, index) => {
            requestAnimationFrame(() => {
                setTimeout(() => {
                    el.style.opacity = '1';
                    el.style.transform = 'translateY(0)';
                }, index * 100);
            });
        });
    };

    if ('requestIdleCallback' in window) {
        requestIdleCallback(initAnimations, { timeout: 2000 });
    } else {
        setTimeout(initAnimations, 100);
    }
});

// ============================================
// SERVICE CARD INTERACTIONS
// ============================================
// Defer non-critical interactions
const initServiceCardInteractions = () => {
    const allServiceCards = document.querySelectorAll('.service-card');
    if (allServiceCards && allServiceCards.length > 0) {
        allServiceCards.forEach(card => {
            if (card) {
                card.addEventListener('mouseenter', function () {
                    requestAnimationFrame(() => {
                        if (this) {
                            this.style.transform = 'translateY(-10px) scale(1.02)';
                        }
                    });
                }, { passive: true });

                card.addEventListener('mouseleave', function () {
                    requestAnimationFrame(() => {
                        if (this) {
                            this.style.transform = 'translateY(0) scale(1)';
                        }
                    });
                }, { passive: true });
            }
        });
    }
};

if ('requestIdleCallback' in window) {
    requestIdleCallback(initServiceCardInteractions);
} else {
    setTimeout(initServiceCardInteractions, 500);
}

// ============================================
// ACTIVE NAVIGATION LINK
// ============================================
const sections = document.querySelectorAll('section[id]');
let navLinkTicking = false;

function updateActiveNavLink() {
    const scrollY = window.pageYOffset;
    
    // Lazy load styles on first scroll
    if (!activeNavStylesLoaded) {
        loadActiveNavStyles();
    }

    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 100;
        const sectionId = section.getAttribute('id');

        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
    navLinkTicking = false;
}

window.addEventListener('scroll', () => {
    if (!navLinkTicking) {
        window.requestAnimationFrame(updateActiveNavLink);
        navLinkTicking = true;
    }
}, { passive: true });

// Defer active nav link styles
let activeNavStylesLoaded = false;
const activeNavLinkStyles = `
    .nav-link.active {
        color: var(--primary-color);
    }
    
    .nav-link.active::after {
        width: 100%;
    }
`;

function loadActiveNavStyles() {
    if (activeNavStylesLoaded) return;
    activeNavStylesLoaded = true;
    const activeNavStyleSheet = document.createElement('style');
    activeNavStyleSheet.textContent = activeNavLinkStyles;
    document.head.appendChild(activeNavStyleSheet);
}

// ============================================
// CUSTOM CURSOR STYLES (if enabled)
// ============================================
const customCursorStyles = `
    .custom-cursor {
        width: 10px;
        height: 10px;
        border-radius: 50%;
        background: var(--primary-color);
        position: fixed;
        pointer-events: none;
        z-index: 9999;
        transform: translate(-50%, -50%);
        transition: transform 0.1s ease;
    }
    
    .custom-cursor.hover {
        transform: translate(-50%, -50%) scale(1.5);
        background: var(--accent-color);
    }
    
    .custom-cursor-follower {
        width: 30px;
        height: 30px;
        border: 2px solid var(--primary-color);
        border-radius: 50%;
        position: fixed;
        pointer-events: none;
        z-index: 9998;
        transform: translate(-50%, -50%);
        opacity: 0.5;
    }
    
    .custom-cursor-follower.hover {
        transform: translate(-50%, -50%) scale(1.5);
        border-color: var(--accent-color);
    }
    
    @media (max-width: 968px) {
        .custom-cursor,
        .custom-cursor-follower {
            display: none;
        }
    }
`;

// Uncomment if using custom cursor
// const cursorStyleSheet = document.createElement('style');
// cursorStyleSheet.textContent = customCursorStyles;
// document.head.appendChild(cursorStyleSheet);

// ============================================
// SMOOTH REVEAL ANIMATIONS ON SCROLL
// ============================================
const revealElements = document.querySelectorAll('.service-card, .info-item, .stat-item');

const revealObserver = new IntersectionObserver((entries) => {
    requestAnimationFrame(() => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                // Use requestAnimationFrame for better performance
                requestAnimationFrame(() => {
                    setTimeout(() => {
                        entry.target.style.opacity = '1';
                        entry.target.style.transform = 'translateY(0)';
                    }, index * 100);
                });
                revealObserver.unobserve(entry.target);
            }
        });
    });
}, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
});

// Defer initial setup
if ('requestIdleCallback' in window) {
    requestIdleCallback(() => {
        revealElements.forEach(el => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(30px)';
            el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            revealObserver.observe(el);
        });
    });
} else {
    setTimeout(() => {
        revealElements.forEach(el => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(30px)';
            el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            revealObserver.observe(el);
        });
    }, 100);
}

// ============================================
// FORM INPUT ANIMATIONS
// ============================================
// Defer form input setup
const initFormInputs = () => {
    const formInputs = document.querySelectorAll('.form-group input, .form-group textarea');
    formInputs.forEach(input => {
        input.addEventListener('focus', function () {
            this.parentElement.classList.add('focused');
        }, { passive: true });

        input.addEventListener('blur', function () {
            if (!this.value) {
                this.parentElement.classList.remove('focused');
            }
        }, { passive: true });

        // Check if input has value on load
        if (input.value) {
            input.parentElement.classList.add('focused');
        }
    });
};

if ('requestIdleCallback' in window) {
    requestIdleCallback(initFormInputs);
} else {
    setTimeout(initFormInputs, 500);
}

// ============================================
// SERVICE DETAIL MODAL - Lazy loaded
// ============================================
let serviceModal, serviceModalClose, serviceModalContent, serviceLinks, serviceCards;

// Service data - lazy loaded to reduce initial parse time
let serviceData = null;

function getServiceData() {
    if (serviceData) return serviceData;
    
    // Load service data only when needed
    serviceData = {
    'web-tasarim': {
        title: 'Web Tasarım',
        subtitle: 'Modern, responsive ve kullanıcı dostu web siteleri tasarlıyoruz. Markanızın dijital kimliğini yansıtan özgün tasarımlar.',
        icon: `<svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect>
            <line x1="8" y1="21" x2="16" y2="21"></line>
            <line x1="12" y1="17" x2="12" y2="21"></line>
        </svg>`,
        image: 'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=1200&h=600&fit=crop',
        description: 'Profesyonel web tasarım hizmetimiz ile markanızın dijital dünyadaki varlığını güçlendiriyoruz. Modern, kullanıcı dostu ve responsive tasarımlarla işletmenizin hedef kitlesine en etkili şekilde ulaşmasını sağlıyoruz.',
        features: [
            {
                title: 'Responsive Tasarım',
                description: 'Mobil, tablet ve masaüstü cihazlarda mükemmel görünüm'
            },
            {
                title: 'Kullanıcı Deneyimi',
                description: 'Kullanıcı odaklı tasarım ile yüksek dönüşüm oranları'
            },
            {
                title: 'Modern Arayüz',
                description: 'Güncel tasarım trendleri ve en iyi UX/UI pratikleri'
            },
            {
                title: 'Hızlı Yükleme',
                description: 'Optimize edilmiş görseller ve kod ile hızlı sayfa yükleme'
            },
            {
                title: 'Özel Tasarım',
                description: 'Markanıza özel, benzersiz ve özgün tasarımlar'
            },
            {
                title: 'SEO Uyumlu',
                description: 'Arama motorları için optimize edilmiş yapı'
            }
        ],
        process: [
            'İhtiyaç analizi ve proje planlaması',
            'Konsept tasarım ve wireframe oluşturma',
            'Görsel tasarım ve prototip geliştirme',
            'Kodlama ve geliştirme süreci',
            'Test ve optimizasyon',
            'Yayınlama ve destek'
        ]
    },
    'web-gelistirme': {
        title: 'Web Geliştirme',
        subtitle: 'En son teknolojilerle ölçeklenebilir ve performanslı web uygulamaları geliştiriyoruz.',
        icon: `<svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <polyline points="16 18 22 12 16 6"></polyline>
            <polyline points="8 6 2 12 8 18"></polyline>
        </svg>`,
        image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1200&h=600&fit=crop',
        description: 'Modern web teknolojileri kullanarak ölçeklenebilir, güvenli ve yüksek performanslı web uygulamaları geliştiriyoruz. Frontend ve backend geliştirme konusunda uzman ekibimizle projelerinizi hayata geçiriyoruz.',
        features: [
            {
                title: 'Modern Teknolojiler',
                description: 'React, Vue, Node.js, Python ve daha fazlası'
            },
            {
                title: 'Ölçeklenebilir Mimari',
                description: 'Büyüyen ihtiyaçlarınıza uyum sağlayan yapı'
            },
            {
                title: 'Güvenlik',
                description: 'En yüksek güvenlik standartları ve SSL sertifikaları'
            },
            {
                title: 'API Entegrasyonu',
                description: 'Üçüncü parti servislerle sorunsuz entegrasyon'
            },
            {
                title: 'Veritabanı Yönetimi',
                description: 'Optimize edilmiş veritabanı yapıları ve yönetimi'
            },
            {
                title: 'Performans Optimizasyonu',
                description: 'Hızlı yükleme süreleri ve optimize edilmiş kod'
            }
        ],
        process: [
            'Teknik gereksinim analizi',
            'Mimari tasarım ve planlama',
            'Geliştirme ortamı kurulumu',
            'Kodlama ve test süreci',
            'Güvenlik ve performans testleri',
            'Deployment ve yayınlama'
        ]
    },
    'seo': {
        title: 'SEO Optimizasyonu',
        subtitle: 'Arama motorlarında üst sıralarda yer almanızı sağlıyoruz. Organik trafik artışı için SEO stratejileri.',
        icon: `<svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path>
            <polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline>
            <line x1="12" y1="22.08" x2="12" y2="12"></line>
        </svg>`,
        image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&h=600&fit=crop',
        description: 'Arama motoru optimizasyonu ile web sitenizin Google ve diğer arama motorlarında üst sıralarda yer almasını sağlıyoruz. Organik trafik artışı ve dijital görünürlük için kapsamlı SEO hizmetleri sunuyoruz.',
        features: [
            {
                title: 'Anahtar Kelime Analizi',
                description: 'Hedef kitlenizin aradığı kelimeleri belirleme'
            },
            {
                title: 'On-Page SEO',
                description: 'Sayfa içi optimizasyon ve içerik iyileştirme'
            },
            {
                title: 'Off-Page SEO',
                description: 'Backlink oluşturma ve dijital PR stratejileri'
            },
            {
                title: 'Teknik SEO',
                description: 'Site hızı, mobil uyumluluk ve yapısal iyileştirmeler'
            },
            {
                title: 'İçerik Stratejisi',
                description: 'SEO uyumlu içerik üretimi ve optimizasyonu'
            },
            {
                title: 'Raporlama',
                description: 'Düzenli analiz ve performans raporları'
            }
        ],
        process: [
            'SEO audit ve mevcut durum analizi',
            'Anahtar kelime araştırması',
            'Teknik optimizasyon',
            'İçerik optimizasyonu',
            'Link building stratejisi',
            'İzleme ve raporlama'
        ]
    },
    'site-yenileme': {
        title: 'Eski Web Sitelerini Yenileme',
        subtitle: 'Mevcut sitenizi modernize ediyoruz. Kullanıcı dostu tasarım, performans optimizasyonu ve mobil uyumluluk.',
        icon: `<svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <polyline points="15 3 18 6 12 6"></polyline>
            <path d="M3 12a9 9 0 0 1 15-6"></path>
            <polyline points="9 21 6 18 12 18"></polyline>
            <path d="M21 12a9 9 0 0 1-15 6"></path>
        </svg>`,
        image: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?w=1200&h=600&fit=crop',
        description: 'Eski web sitenizi modern standartlara uygun hale getiriyoruz. Kullanıcı deneyimini iyileştirerek, performansı artırarak ve mobil uyumluluğu sağlayarak sitenizi yeniden canlandırıyoruz.',
        features: [
            {
                title: 'Tasarım Modernizasyonu',
                description: 'Güncel tasarım trendlerine uygun yenileme'
            },
            {
                title: 'Mobil Uyumluluk',
                description: 'Tüm cihazlarda mükemmel görünüm'
            },
            {
                title: 'Performans İyileştirme',
                description: 'Hız optimizasyonu ve yükleme sürelerini azaltma'
            },
            {
                title: 'İçerik Güncelleme',
                description: 'Güncel ve SEO uyumlu içerik güncellemeleri'
            },
            {
                title: 'Güvenlik Güncellemeleri',
                description: 'En son güvenlik standartlarına uyum'
            },
            {
                title: 'SEO İyileştirmeleri',
                description: 'Arama motoru optimizasyonu güncellemeleri'
            }
        ],
        process: [
            'Mevcut site analizi',
            'Yenileme planı oluşturma',
            'Tasarım ve geliştirme',
            'İçerik güncelleme',
            'Test ve optimizasyon',
            'Yayınlama ve eğitim'
        ]
    },
    'teknik-destek': {
        title: 'Teknik Destek',
        subtitle: '7/24 teknik destek hizmeti. Web sitenizin sürekli güncel ve güvenli kalması için yanınızdayız.',
        icon: `<svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
        </svg>`,
        image: 'https://images.unsplash.com/photo-1551434678-e076c223a692?w=1200&h=600&fit=crop',
        description: 'Web sitenizin sorunsuz çalışması için 7/24 teknik destek hizmeti sunuyoruz. Güncellemeler, yedeklemeler, güvenlik kontrolleri ve acil müdahaleler ile sitenizin her zaman çalışır durumda kalmasını sağlıyoruz.',
        features: [
            {
                title: '7/24 Destek',
                description: 'Her zaman yanınızda olan teknik destek ekibi'
            },
            {
                title: 'Düzenli Yedekleme',
                description: 'Otomatik yedekleme sistemi ile veri güvenliği'
            },
            {
                title: 'Güvenlik İzleme',
                description: 'Sürekli güvenlik kontrolleri ve tehdit tespiti'
            },
            {
                title: 'Hızlı Müdahale',
                description: 'Acil durumlarda hızlı çözüm ve müdahale'
            },
            {
                title: 'Güncelleme Yönetimi',
                description: 'Yazılım ve eklenti güncellemeleri'
            },
            {
                title: 'Performans İzleme',
                description: 'Sürekli performans takibi ve optimizasyon'
            }
        ],
        process: [
            'Destek paketi seçimi',
            'Sistem kurulumu ve yapılandırma',
            'Düzenli bakım ve güncellemeler',
            '7/24 izleme ve destek',
            'Raporlama ve analiz',
            'Sürekli iyileştirme'
        ]
    },
    'google-haritalar': {
        title: 'Google Haritalar Optimizasyonu',
        subtitle: 'İşletmenizin Google Haritalar’da üst sıralarda çıkmasını sağlıyoruz. Yerel müşterilere daha hızlı ulaşın.',
        icon: `<svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M21 10c0 6-9 13-9 13s-9-7-9-13a9 9 0 0 1 18 0z"></path>
        <circle cx="12" cy="10" r="3"></circle>
    </svg>`,
        image: 'https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?w=1200&h=600&fit=crop',
        description: 'Google Haritalar (Google Maps) kaydınızı profesyonel şekilde optimize ederek işletmenizin yerel aramalarda üst sıralarda görünmesini sağlıyoruz. Daha fazla müşteri, daha fazla görünürlük.',
        features: [
            {
                title: 'Harita Kaydı Oluşturma',
                description: 'Google işletme profiliniz sıfırdan oluşturulur'
            },
            {
                title: 'Konum Optimizasyonu',
                description: 'Doğru kategori, açıklama ve anahtar kelime optimizasyonu'
            },
            {
                title: 'Yorum Yönetimi',
                description: 'Müşteri yorumları ile güven ve otorite oluşturma'
            },
            {
                title: 'Yerel SEO',
                description: 'Bulunduğunuz bölgede üst sıralara çıkma'
            },
            {
                title: 'Fotoğraf & Medya Yönetimi',
                description: 'Profesyonel görsellerle profil güçlendirme'
            },
            {
                title: 'İstatistik ve Raporlama',
                description: 'Görüntülenme, arama ve etkileşim analizleri'
            }
        ],
        process: [
            'Mevcut harita kaydı analizi',
            'İşletme doğrulama işlemleri',
            'Profil ve içerik optimizasyonu',
            'Görsel ve hizmet ekleme',
            'Yorum ve etkileşim yönetimi',
            'Sürekli izleme ve raporlama'
        ]
    }
    
    };
    
    return serviceData;
}

// Open service modal
function openServiceModal(serviceId) {
    const service = getServiceData()[serviceId];
    if (!service) return;

    const content = `
        <div class="service-detail-header">
            <div class="service-detail-icon">
                ${service.icon}
            </div>
            <h2 class="service-detail-title">${service.title}</h2>
            <p class="service-detail-subtitle">${service.subtitle}</p>
        </div>

        <img src="${service.image}" alt="${service.title}" class="service-detail-image" loading="lazy" width="1200" height="600" style="aspect-ratio: 4/3; object-fit: cover;" onerror="this.src='https://via.placeholder.com/1200x600/667eea/ffffff?text=${encodeURIComponent(service.title)}'">

        <div class="service-detail-section">
            <h3>Hizmet Hakkında</h3>
            <p>${service.description}</p>
        </div>

        <div class="service-detail-section">
            <h3>Özellikler</h3>
            <div class="service-features">
                ${service.features.map(feature => `
                    <div class="service-feature-item">
                        <h4>${feature.title}</h4>
                        <p>${feature.description}</p>
                    </div>
                `).join('')}
            </div>
        </div>

        <div class="service-detail-section">
            <h3>Çalışma Süreci</h3>
            <ol style="color: var(--text-secondary); line-height: 2; font-size: 1.1rem; padding-left: 1.5rem;">
                ${service.process.map(step => `<li>${step}</li>`).join('')}
            </ol>
        </div>

        <div class="service-detail-cta">
            <h3>Bu Hizmeti İster misiniz?</h3>
            <p>Projeniz için detaylı bilgi almak ve teklif istemek için bizimle iletişime geçin.</p>
            <button class="btn btn-primary" onclick="document.getElementById('startProjectBtn').click(); closeServiceModal();">
                <span>Projeye Başla</span>
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                    <path d="M7.5 15L12.5 10L7.5 5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
            </button>
            <a href="service-${serviceId}.html" class="btn btn-secondary">
                <span>Detaylı Sayfaya Git</span>
            </a>
        </div>
    `;

    serviceModalContent.innerHTML = content;
    serviceModal.classList.add('active');
    document.body.style.overflow = 'hidden';

    // Scroll to top of modal
    const modalContainer = document.querySelector('.service-modal-container');
    if (modalContainer) {
        modalContainer.scrollTop = 0;
    }

    // Also scroll page to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Close service modal
function closeServiceModal() {
    serviceModal.classList.remove('active');
    document.body.style.overflow = '';
}

// Initialize service modal handlers - lazy loaded
function initServiceModal() {
    if (serviceModal && serviceModalClose) return; // Already initialized
    
    serviceModal = document.getElementById('serviceModal');
    serviceModalClose = document.getElementById('serviceModalClose');
    serviceModalContent = document.getElementById('serviceModalContent');
    serviceLinks = document.querySelectorAll('.service-link[data-service]');
    serviceCards = document.querySelectorAll('.service-card[data-service]');
    
    if (!serviceModal) return;
    
    // Event listeners for service links
    serviceLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const serviceId = link.getAttribute('data-service');
            requestAnimationFrame(() => {
                openServiceModal(serviceId);
            });
        });
    });


    // Event listeners for service cards
    serviceCards.forEach(card => {
        card.addEventListener('click', (e) => {
            if (e.target.closest('.service-link')) return;
            const serviceId = card.getAttribute('data-service');
            if (serviceId) {
                requestAnimationFrame(() => {
                    openServiceModal(serviceId);
                });
            }
        });
    });

    if (serviceModalClose) {
        serviceModalClose.addEventListener('click', closeServiceModal);
    }

    serviceModal.addEventListener('click', (e) => {
        if (e.target === serviceModal) {
            closeServiceModal();
        }
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && serviceModal.classList.contains('active')) {
            closeServiceModal();
        }
    });
}

    // Initialize modal handlers
    function initModal() {
        if (!projectModal) return;
        
        // Open modal
        if (startProjectBtn) {
            startProjectBtn.addEventListener('click', () => {
                requestAnimationFrame(() => {
                    projectModal.classList.add('active');
                    document.body.style.overflow = 'hidden';
                    const modalContainer = document.querySelector('.modal-container');
                    if (modalContainer) {
                        modalContainer.scrollTop = 0;
                    }
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                });
            });
        }

        if (modalClose) {
            modalClose.addEventListener('click', closeModal);
        }

        if (cancelBtn) {
            cancelBtn.addEventListener('click', closeModal);
        }

        projectModal.addEventListener('click', (e) => {
            if (e.target === projectModal) {
                closeModal();
            }
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && projectModal.classList.contains('active')) {
                closeModal();
            }
        });
    }

    // Initialize everything when DOM is ready
    function initApp() {
        // Get critical elements
        projectModal = document.getElementById('projectModal');
        startProjectBtn = document.getElementById('startProjectBtn');
        modalClose = document.getElementById('modalClose');
        cancelBtn = document.getElementById('cancelBtn');
        projectForm = document.getElementById('projectForm');
        navbar = document.getElementById('navbar');
        menuToggle = document.getElementById('menuToggle');
        navMenu = document.getElementById('navMenu');
        navLinks = document.querySelectorAll('.nav-link');
        
        // Initialize critical handlers immediately
        initModal();
        initNavigation();
        
        // Initialize service modal handlers lazily
        if ('requestIdleCallback' in window) {
            requestIdleCallback(initServiceModal, { timeout: 3000 });
        } else {
            setTimeout(initServiceModal, 1000);
        }
    }

// Wait for DOM to be ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initApp);
} else {
    // DOM already loaded, but defer initialization
    if ('requestIdleCallback' in window) {
        requestIdleCallback(initApp, { timeout: 100 });
    } else {
        setTimeout(initApp, 0);
    }
}

    // Check for form submission result in URL
    function checkFormResult() {
        const urlParams = new URLSearchParams(window.location.search);
        const success = urlParams.get('success');
        const error = urlParams.get('error');

        if (success === '1') {
            showNotification('Mesajınız başarıyla gönderildi! En kısa sürede size dönüş yapacağız.', 'success');
            // Clean URL
            const cleanUrl = window.location.pathname + (window.location.hash || '');
            window.history.replaceState({}, document.title, cleanUrl);
        } else if (success === '0' && error) {
            showNotification(decodeURIComponent(error), 'error');
            // Clean URL
            const cleanUrl = window.location.pathname + (window.location.hash || '');
            window.history.replaceState({}, document.title, cleanUrl);
        }
    }

    // Check on page load
    checkFormResult();

    console.log('YAYTECH - Website loaded successfully! 🚀');
})(); // End of IIFE
