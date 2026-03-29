/* ========================================
   SureShotFX Website - JavaScript
   GSAP Animations & Interactivity
   ======================================== */

// Register GSAP ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

// ========================================
// DOM Content Loaded
// ========================================
document.addEventListener('DOMContentLoaded', function() {
    initNavbar();
    initCountdown();
    initScrollAnimations();
    initChatWidget();
    initCryptoModal();
    initMobileMenu();
    initSmoothScroll();
    initParallaxEffects();
    initCounterAnimations();
    initFloatingCards();
    initChart();
    initTabs();
    initForms();
    initTestimonialCarousel();
    initChartTabs();
});

// ========================================
// Navbar Scroll Effect
// ========================================
function initNavbar() {
    const navbar = document.getElementById('navbar');
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    }, { passive: true });
}

// ========================================
// Countdown Timer
// ========================================
function initCountdown() {
    const hoursEl = document.getElementById('hours');
    const minutesEl = document.getElementById('minutes');
    const secondsEl = document.getElementById('seconds');
    
    if (!hoursEl || !minutesEl || !secondsEl) return;
    
    let totalSeconds = (1 * 3600) + (34 * 60) + 28;
    
    function updateCountdown() {
        const hours = Math.floor(totalSeconds / 3600);
        const minutes = Math.floor((totalSeconds % 3600) / 60);
        const seconds = totalSeconds % 60;
        
        hoursEl.textContent = hours.toString().padStart(2, '0');
        minutesEl.textContent = minutes.toString().padStart(2, '0');
        secondsEl.textContent = seconds.toString().padStart(2, '0');
        
        if (totalSeconds > 0) {
            totalSeconds--;
        } else {
            totalSeconds = (2 * 3600) + (0 * 60) + 0;
        }
    }
    
    updateCountdown();
    setInterval(updateCountdown, 1000);
}

// ========================================
// GSAP Scroll Animations - FIXED
// ========================================
function initScrollAnimations() {
    // Hero section animations
    gsap.from('.hero-title', {
        opacity: 0,
        y: 60,
        duration: 1,
        ease: 'power3.out',
        delay: 0.2
    });
    
    gsap.from('.hero-description', {
        opacity: 0,
        y: 40,
        duration: 0.8,
        ease: 'power3.out',
        delay: 0.4
    });
    
    gsap.from('.hero-buttons', {
        opacity: 0,
        y: 40,
        duration: 0.8,
        ease: 'power3.out',
        delay: 0.6
    });
    
    // Floating cards animation
    gsap.from('.floating-card', {
        opacity: 0,
        scale: 0.8,
        duration: 0.8,
        stagger: 0.15,
        ease: 'back.out(1.7)',
        delay: 0.8
    });
    
    // Signal cards scroll animation
    if (document.querySelector('.signal-card-h')) {
        gsap.from('.signal-card-h', {
            scrollTrigger: {
                trigger: '.signal-results',
                start: 'top 85%',
                toggleActions: 'play none none reverse'
            },
            opacity: 0,
            y: 30,
            duration: 0.5,
            stagger: 0.1,
            ease: 'power3.out'
        });
    }
    
    // Performance section
    if (document.querySelector('.performance-header')) {
        gsap.from('.performance-header', {
            scrollTrigger: {
                trigger: '.performance',
                start: 'top 85%',
                toggleActions: 'play none none reverse'
            },
            opacity: 0,
            y: 30,
            duration: 0.6,
            ease: 'power3.out'
        });
    }
    
    if (document.querySelector('.chart-container')) {
        gsap.from('.chart-container', {
            scrollTrigger: {
                trigger: '.performance-content',
                start: 'top 85%',
                toggleActions: 'play none none reverse'
            },
            opacity: 0,
            x: -30,
            duration: 0.6,
            ease: 'power3.out'
        });
    }
    
    if (document.querySelector('.circular-progress-container')) {
        gsap.from('.circular-progress-container', {
            scrollTrigger: {
                trigger: '.stats-section',
                start: 'top 85%',
                toggleActions: 'play none none reverse'
            },
            opacity: 0,
            scale: 0.9,
            duration: 0.6,
            ease: 'back.out(1.7)'
        });
    }
    
    if (document.querySelector('.stat-card')) {
        gsap.from('.stat-card', {
            scrollTrigger: {
                trigger: '.stats-grid',
                start: 'top 85%',
                toggleActions: 'play none none reverse'
            },
            opacity: 0,
            y: 20,
            duration: 0.5,
            stagger: 0.1,
            ease: 'power3.out'
        });
    }
    
    // Feature cards - FIXED to always be visible
    if (document.querySelector('.feature-card')) {
        gsap.from('.feature-card', {
            scrollTrigger: {
                trigger: '.features-grid',
                start: 'top 90%',
                toggleActions: 'play none none reverse'
            },
            opacity: 0.8,
            y: 20,
            duration: 0.5,
            stagger: 0.1,
            ease: 'power3.out'
        });
    }
    
    // Service cards - FIXED to always be visible
    if (document.querySelector('.service-card')) {
        gsap.from('.service-card', {
            scrollTrigger: {
                trigger: '.services-grid',
                start: 'top 90%',
                toggleActions: 'play none none reverse'
            },
            opacity: 0.8,
            y: 20,
            duration: 0.5,
            stagger: 0.1,
            ease: 'power3.out'
        });
    }
    
    // Blueprint section
    if (document.querySelector('.blueprint-card')) {
        gsap.from('.blueprint-card', {
            scrollTrigger: {
                trigger: '.blueprint-diagram',
                start: 'top 85%',
                toggleActions: 'play none none reverse'
            },
            opacity: 0,
            y: 30,
            duration: 0.5,
            stagger: 0.15,
            ease: 'power3.out'
        });
    }
    
    // Blog cards
    if (document.querySelector('.blog-card')) {
        gsap.from('.blog-card', {
            scrollTrigger: {
                trigger: '.blog-grid',
                start: 'top 85%',
                toggleActions: 'play none none reverse'
            },
            opacity: 0,
            y: 30,
            duration: 0.5,
            stagger: 0.15,
            ease: 'power3.out'
        });
    }
    
    // Stats section - FIXED
    if (document.querySelector('.stat-item')) {
        gsap.from('.stat-item', {
            scrollTrigger: {
                trigger: '.stats-grid-large',
                start: 'top 90%',
                toggleActions: 'play none none reverse'
            },
            opacity: 0.8,
            y: 20,
            duration: 0.5,
            stagger: 0.08,
            ease: 'power3.out'
        });
    }
    
    // Media logos
    if (document.querySelector('.media-logo')) {
        gsap.from('.media-logo', {
            scrollTrigger: {
                trigger: '.media-logos',
                start: 'top 90%',
                toggleActions: 'play none none reverse'
            },
            opacity: 0,
            y: 15,
            duration: 0.4,
            stagger: 0.1,
            ease: 'power3.out'
        });
    }
    
    // Broker section
    if (document.querySelector('.broker-content')) {
        gsap.from('.broker-content', {
            scrollTrigger: {
                trigger: '.broker-partner',
                start: 'top 85%',
                toggleActions: 'play none none reverse'
            },
            opacity: 0,
            y: 30,
            duration: 0.6,
            ease: 'power3.out'
        });
    }
    
    // Currency pairs
    if (document.querySelector('.pair-item')) {
        gsap.from('.pair-item', {
            scrollTrigger: {
                trigger: '.pairs-grid',
                start: 'top 90%',
                toggleActions: 'play none none reverse'
            },
            opacity: 0,
            scale: 0.95,
            duration: 0.3,
            stagger: 0.05,
            ease: 'back.out(1.7)'
        });
    }
    
    // Newsletter
    if (document.querySelector('.newsletter-content')) {
        gsap.from('.newsletter-content', {
            scrollTrigger: {
                trigger: '.newsletter',
                start: 'top 85%',
                toggleActions: 'play none none reverse'
            },
            opacity: 0,
            y: 30,
            duration: 0.6,
            ease: 'power3.out'
        });
    }
    
    // Footer columns
    if (document.querySelector('.footer-column')) {
        gsap.from('.footer-column', {
            scrollTrigger: {
                trigger: '.footer-grid',
                start: 'top 95%',
                toggleActions: 'play none none reverse'
            },
            opacity: 0,
            y: 20,
            duration: 0.5,
            stagger: 0.1,
            ease: 'power3.out'
        });
    }
}

// ========================================
// Parallax Effects
// ========================================
function initParallaxEffects() {
    // Orbit rings parallax
    if (document.querySelector('.orbit-ring.outer')) {
        gsap.to('.orbit-ring.outer', {
            scrollTrigger: {
                trigger: '.hero',
                start: 'top top',
                end: 'bottom top',
                scrub: 1
            },
            rotation: 180,
            ease: 'none'
        });
    }
    
    if (document.querySelector('.orbit-ring.inner')) {
        gsap.to('.orbit-ring.inner', {
            scrollTrigger: {
                trigger: '.hero',
                start: 'top top',
                end: 'bottom top',
                scrub: 1
            },
            rotation: -180,
            ease: 'none'
        });
    }
}

// ========================================
// Counter Animations
// ========================================
function initCounterAnimations() {
    const statNumbers = document.querySelectorAll('.stat-number');
    
    statNumbers.forEach(stat => {
        const text = stat.textContent;
        const numMatch = text.match(/[\d,]+/);
        if (numMatch) {
            const value = parseInt(numMatch[0].replace(/,/g, ''));
            const suffix = text.replace(/[\d,]+/, '');
            
            ScrollTrigger.create({
                trigger: stat,
                start: 'top 90%',
                onEnter: () => {
                    gsap.to({ val: 0 }, {
                        val: value,
                        duration: 2,
                        ease: 'power2.out',
                        onUpdate: function() {
                            stat.innerHTML = Math.floor(this.targets()[0].val).toLocaleString() + suffix;
                        }
                    });
                },
                once: true
            });
        }
    });
}

// ========================================
// Floating Cards Animation
// ========================================
function initFloatingCards() {
    const cards = document.querySelectorAll('.floating-card');
    
    cards.forEach((card, index) => {
        gsap.to(card, {
            y: '+=8',
            duration: 2.5 + (index * 0.3),
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut'
        });
    });
}

// ========================================
// Chart.js Performance Chart
// ========================================
function initChart() {
    const ctx = document.getElementById('performanceChart');
    if (!ctx) return;
    
    // Forex data (default)
    const forexData = {
        labels: ['Feb-25', 'Mar-25', 'Apr-25', 'May-25', 'Jun-25', 'Jul-25', 'Aug-25', 'Sep-25', 'Oct-25', 'Nov-25', 'Dec-25', 'Jan-26', 'Feb-26'],
        datasets: [
            {
                label: 'Monthly Gain (Pips)',
                data: [3500, 1500, 2800, 1800, 2500, 2600, 1700, 2300, 4000, 3500, 8500, 4200, 1000],
                backgroundColor: 'rgba(0, 208, 132, 0.3)',
                borderColor: 'transparent',
                borderWidth: 0,
                fill: true,
                type: 'bar',
                barThickness: 20,
                order: 2,
                yAxisID: 'y'
            },
            {
                label: 'Estimated Growth (%)',
                data: [15, 8, 14, 10, 13, 13, 9, 12, 20, 18, 35, 20, 5],
                borderColor: '#00d084',
                backgroundColor: 'transparent',
                borderWidth: 3,
                fill: false,
                type: 'line',
                tension: 0.4,
                pointBackgroundColor: '#00d084',
                pointBorderColor: '#000',
                pointBorderWidth: 2,
                pointRadius: 4,
                order: 1,
                yAxisID: 'y1'
            }
        ]
    };
    
    window.performanceChart = new Chart(ctx, {
        type: 'bar',
        data: forexData,
        options: {
            responsive: true,
            maintainAspectRatio: false,
            interaction: {
                mode: 'index',
                intersect: false
            },
            plugins: {
                legend: {
                    display: true,
                    position: 'bottom',
                    labels: {
                        color: '#666',
                        usePointStyle: true,
                        padding: 20
                    }
                },
                tooltip: {
                    backgroundColor: 'rgba(0, 0, 0, 0.9)',
                    titleColor: '#fff',
                    bodyColor: '#00d084',
                    borderColor: '#00d084',
                    borderWidth: 1,
                    padding: 12,
                    displayColors: true
                }
            },
            scales: {
                x: {
                    grid: {
                        display: false
                    },
                    ticks: {
                        color: '#666',
                        font: {
                            size: 11
                        }
                    }
                },
                y: {
                    type: 'linear',
                    display: true,
                    position: 'left',
                    grid: {
                        color: 'rgba(255, 255, 255, 0.05)'
                    },
                    ticks: {
                        color: '#666',
                        callback: function(value) {
                            return value.toLocaleString();
                        }
                    },
                    title: {
                        display: true,
                        text: 'Monthly Gain (Pips)',
                        color: '#00d084',
                        font: {
                            size: 12
                        }
                    }
                },
                y1: {
                    type: 'linear',
                    display: true,
                    position: 'right',
                    grid: {
                        display: false
                    },
                    ticks: {
                        color: '#666',
                        callback: function(value) {
                            return value + '%';
                        }
                    },
                    title: {
                        display: true,
                        text: 'Estimated Growth (%)',
                        color: '#00d084',
                        font: {
                            size: 12
                        }
                    }
                }
            }
        }
    });
}

// ========================================
// Chart Tabs - Switch between Forex/Gold/Indices
// ========================================
function initChartTabs() {
    const chartTabs = document.querySelectorAll('.chart-tab');
    
    chartTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            // Update active state
            chartTabs.forEach(t => t.classList.remove('active'));
            this.classList.add('active');
            
            // Update chart data based on selection
            const type = this.textContent.trim();
            updateChartData(type);
        });
    });
}

function updateChartData(type) {
    if (!window.performanceChart) return;
    
    const chart = window.performanceChart;
    let newData, newColor;
    
    switch(type) {
        case 'Gold':
            newData = [2000, 4500, 3000, 5200, 4800, 3500, 4200, 5800, 6500, 7200, 11500, 5800, 8500];
            newColor = '#ffc107';
            break;
        case 'Indices':
            newData = [1500, 2800, 2200, 3500, 3200, 2800, 3800, 4200, 4800, 5200, 6800, 4500, 3800];
            newColor = '#2196f3';
            break;
        default: // Forex
            newData = [3500, 1500, 2800, 1800, 2500, 2600, 1700, 2300, 4000, 3500, 8500, 4200, 1000];
            newColor = '#00d084';
    }
    
    // Update bar dataset
    chart.data.datasets[0].data = newData;
    chart.data.datasets[0].backgroundColor = newColor + '4D'; // 30% opacity
    
    // Update line dataset
    const growthData = newData.map(val => (val / 250).toFixed(1));
    chart.data.datasets[1].data = growthData;
    chart.data.datasets[1].borderColor = newColor;
    chart.data.datasets[1].pointBackgroundColor = newColor;
    
    // Update scales color
    chart.options.scales.y.title.color = newColor;
    chart.options.scales.y1.title.color = newColor;
    
    chart.update();
}

// ========================================
// Tabs
// ========================================
function initTabs() {
    // Service tabs
    const serviceTabs = document.querySelectorAll('.service-tab');
    serviceTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            serviceTabs.forEach(t => t.classList.remove('active'));
            this.classList.add('active');
        });
    });
}

// ========================================
// Forms
// ========================================
function initForms() {
    // Newsletter form
    const newsletterForm = document.querySelector('.newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const btn = this.querySelector('.btn-primary');
            const originalText = btn.textContent;
            const input = this.querySelector('input');
            
            btn.textContent = 'Subscribed!';
            btn.style.background = '#00d084';
            input.value = '';
            
            setTimeout(() => {
                btn.textContent = originalText;
                btn.style.background = '';
            }, 2000);
        });
    }
    
    // Modal form
    const modalForm = document.querySelector('.modal-form');
    if (modalForm) {
        modalForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const btn = this.querySelector('.btn-primary');
            const originalText = btn.innerHTML;
            
            btn.innerHTML = '<i class="fas fa-check"></i> Sent!';
            btn.style.background = '#00d084';
            
            setTimeout(() => {
                closeCryptoModal();
                setTimeout(() => {
                    btn.innerHTML = originalText;
                    btn.style.background = '';
                    this.reset();
                }, 300);
            }, 1500);
        });
    }
}

// ========================================
// Testimonial Carousel
// ========================================
function initTestimonialCarousel() {
    const testimonials = document.querySelectorAll('.testimonial-box');
    let currentIndex = 0;
    
    if (testimonials.length === 0) return;
    
    function showNextTestimonial() {
        testimonials[currentIndex].classList.remove('active');
        currentIndex = (currentIndex + 1) % testimonials.length;
        testimonials[currentIndex].classList.add('active');
    }
    
    setInterval(showNextTestimonial, 5000);
}

// ========================================
// Chat Widget
// ========================================
function initChatWidget() {
    window.toggleChat = function() {
        const chatPopup = document.getElementById('chatPopup');
        if (chatPopup) chatPopup.classList.toggle('active');
    };
}

// ========================================
// Crypto Modal
// ========================================
function initCryptoModal() {
    const modal = document.getElementById('cryptoModal');
    
    // Show modal after 3 seconds
    setTimeout(() => {
        if (modal) modal.classList.add('active');
    }, 3000);
    
    window.closeCryptoModal = function() {
        if (modal) modal.classList.remove('active');
    };
    
    if (modal) {
        modal.addEventListener('click', function(e) {
            if (e.target === modal) {
                closeCryptoModal();
            }
        });
    }
}

// ========================================
// Mobile Menu
// ========================================
function initMobileMenu() {
    const mobileToggle = document.getElementById('mobileToggle');
    const navMenu = document.getElementById('navMenu');
    
    if (!mobileToggle || !navMenu) return;
    
    mobileToggle.addEventListener('click', function() {
        navMenu.classList.toggle('active');
        
        const icon = mobileToggle.querySelector('i');
        if (navMenu.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times');
        } else {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    });
    
    const navLinks = navMenu.querySelectorAll('a');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            mobileToggle.querySelector('i').classList.remove('fa-times');
            mobileToggle.querySelector('i').classList.add('fa-bars');
        });
    });
}

// ========================================
// Smooth Scroll - FIXED
// ========================================
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            // Skip if href is just "#" or empty
            if (!href || href === '#' || href.length <= 1) return;
            
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// ========================================
// Cookie Banner
// ========================================
window.closeCookieBanner = function() {
    const banner = document.getElementById('cookieBanner');
    if (banner) banner.classList.add('hidden');
    localStorage.setItem('cookiesAccepted', 'true');
};

if (localStorage.getItem('cookiesAccepted')) {
    const banner = document.getElementById('cookieBanner');
    if (banner) banner.classList.add('hidden');
}

// ========================================
// Button Ripple Effect
// ========================================
const buttons = document.querySelectorAll('.btn-primary, .btn-outline, .btn-buy-now');

buttons.forEach(button => {
    button.addEventListener('click', function(e) {
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        ripple.style.cssText = `
            position: absolute;
            width: ${size}px;
            height: ${size}px;
            left: ${x}px;
            top: ${y}px;
            background: rgba(255, 255, 255, 0.3);
            border-radius: 50%;
            transform: scale(0);
            animation: ripple 0.6s ease-out;
            pointer-events: none;
        `;
        
        this.style.position = 'relative';
        this.style.overflow = 'hidden';
        this.appendChild(ripple);
        
        setTimeout(() => ripple.remove(), 600);
    });
});

// Add ripple animation keyframes
const style = document.createElement('style');
style.textContent = `
    @keyframes ripple {
        to {
            transform: scale(2);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// ========================================
// Scroll Progress Indicator
// ========================================
const progressBar = document.createElement('div');
progressBar.style.cssText = `
    position: fixed;
    top: 70px;
    left: 0;
    height: 3px;
    background: var(--primary-color);
    z-index: 1001;
    transition: width 0.1s ease;
`;
document.body.appendChild(progressBar);

window.addEventListener('scroll', function() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrollPercent = (scrollTop / docHeight) * 100;
    progressBar.style.width = scrollPercent + '%';
}, { passive: true });

// ========================================
// Hover Effects for Cards
// ========================================
const allCards = document.querySelectorAll('.signal-card-h, .service-card, .feature-card, .blog-card, .stat-card, .blueprint-card');

allCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
        gsap.to(this, {
            scale: 1.02,
            duration: 0.3,
            ease: 'power2.out'
        });
    });
    
    card.addEventListener('mouseleave', function() {
        gsap.to(this, {
            scale: 1,
            duration: 0.3,
            ease: 'power2.out'
        });
    });
});

// ========================================
// Magnetic Button Effect
// ========================================
const magneticButtons = document.querySelectorAll('.btn-primary, .btn-outline');

magneticButtons.forEach(button => {
    button.addEventListener('mousemove', function(e) {
        const rect = this.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        
        gsap.to(this, {
            x: x * 0.2,
            y: y * 0.2,
            duration: 0.3,
            ease: 'power2.out'
        });
    });
    
    button.addEventListener('mouseleave', function() {
        gsap.to(this, {
            x: 0,
            y: 0,
            duration: 0.3,
            ease: 'power2.out'
        });
    });
});

// ========================================
// Console Welcome Message
// ========================================
console.log('%c SureShotFX ', 'background: #00d084; color: #000; font-size: 24px; font-weight: bold; padding: 10px 20px; border-radius: 10px;');
console.log('%c Welcome to SureShotFX - The #1 Forex Signals Service ', 'color: #00d084; font-size: 14px;');
