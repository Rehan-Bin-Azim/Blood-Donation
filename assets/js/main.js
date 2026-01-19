// Main JavaScript File for Blood Donation Platform

// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    init();
});

function init() {
    // Show loading state
    showPageLoading();

    // Initialize components after a brief delay for smooth loading
    setTimeout(() => {
        setupSmoothScroll();
        setupScrollAnimations();
        setupFormValidations();
        setupCounters();
        setupMobileMenu();
        setupThemeToggle();
        setupHeaderScroll();
        checkLoginStatus();
        loadLanguage();
        initializeSampleData();

        // Hide loading and show content
        hidePageLoading();

        // Scroll storytelling is initialized automatically
    }, 100);
}

function showPageLoading() {
    const loader = document.createElement('div');
    loader.className = 'loading-overlay';
    loader.innerHTML = `
        <div class="loading-content">
            <div class="loading-spinner"></div>
            <p>Loading Blood Donation BD...</p>
        </div>
    `;
    document.body.appendChild(loader);
}

function hidePageLoading() {
    const loader = document.querySelector('.loading-overlay');
    if (loader) {
        loader.style.opacity = '0';
        setTimeout(() => loader.remove(), 300);
    }
}

// Theme Management
function setupThemeToggle() {
    const themeToggle = document.getElementById('theme-toggle');
    if (!themeToggle) return;

    // Load saved theme preference
    const savedTheme = localStorage.getItem('theme') || 'light';
    setTheme(savedTheme);

    // Add click handler
    themeToggle.addEventListener('click', () => {
        const currentTheme = document.body.classList.contains('dark') ? 'dark' : 'light';
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';
        setTheme(newTheme);
    });
}

function setTheme(theme) {
    const themeToggle = document.getElementById('theme-toggle');

    if (theme === 'dark') {
        document.body.classList.add('dark');
        themeToggle.classList.add('dark');
        localStorage.setItem('theme', 'dark');
    } else {
        document.body.classList.remove('dark');
        themeToggle.classList.remove('dark');
        localStorage.setItem('theme', 'light');
    }
}

// LocalStorage Helpers
const Storage = {
    get: (key) => {
        try {
            return JSON.parse(localStorage.getItem(key)) || [];
        } catch {
            return [];
        }
    },
    set: (key, value) => {
        localStorage.setItem(key, JSON.stringify(value));
    },
    remove: (key) => {
        localStorage.removeItem(key);
    }
};

// Data Keys
const DATA_KEYS = {
    USERS: 'blood_donation_users',
    DONORS: 'blood_donation_donors',
    REQUESTS: 'blood_donation_requests',
    ADMIN: 'blood_donation_admin',
    SESSION: 'blood_donation_session',
    LANGUAGE: 'blood_donation_language'
};

// Form Validation
function setupFormValidations() {
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
        form.addEventListener('submit', function(e) {
            if (!validateForm(this)) {
                e.preventDefault();
            }
        });
    });
}

function validateForm(form) {
    let isValid = true;
    const inputs = form.querySelectorAll('input[required], select[required], textarea[required]');
    
    inputs.forEach(input => {
        if (!input.value.trim()) {
            showError(input, 'This field is required');
            isValid = false;
        } else {
            clearError(input);
            
            // Email validation
            if (input.type === 'email' && !isValidEmail(input.value)) {
                showError(input, 'Please enter a valid email');
                isValid = false;
            }
            
            // Phone validation
            if (input.name === 'phone' && !isValidPhone(input.value)) {
                showError(input, 'Please enter a valid phone number');
                isValid = false;
            }
            
            // Password validation
            if (input.name === 'password' && input.value.length < 6) {
                showError(input, 'Password must be at least 6 characters');
                isValid = false;
            }
        }
    });
    
    return isValid;
}

function showError(input, message) {
    clearError(input);
    const errorDiv = document.createElement('div');
    errorDiv.className = 'error-message';
    errorDiv.textContent = message;
    errorDiv.style.color = '#e74c3c';
    errorDiv.style.fontSize = '0.8rem';
    errorDiv.style.marginTop = '0.25rem';
    input.parentNode.appendChild(errorDiv);
    input.style.borderColor = '#e74c3c';
}

function clearError(input) {
    const error = input.parentNode.querySelector('.error-message');
    if (error) error.remove();
    input.style.borderColor = '';
}

function isValidEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function isValidPhone(phone) {
    const re = /^(\+880|880|0)?1[3-9]\d{8}$/; // Bangladesh phone regex
    return re.test(phone.replace(/\s/g, ''));
}

// Advanced Scroll Storytelling System
class ScrollStorytelling {
    constructor() {
        this.scrollY = 0;
        this.isScrolling = false;
        this.init();
    }

    init() {
        this.bindEvents();
        this.updateScroll();
    }

    bindEvents() {
        window.addEventListener('scroll', this.onScroll.bind(this), { passive: true });
    }

    onScroll() {
        this.scrollY = window.pageYOffset;
        if (!this.isScrolling) {
            requestAnimationFrame(this.updateScroll.bind(this));
        }
        this.isScrolling = true;
    }

    updateScroll() {
        this.updateParallax();
        this.updateProgressLine();
        this.updateScrollDrivenElements();
        this.isScrolling = false;
    }

    updateParallax() {
        const parallaxElements = document.querySelectorAll('.parallax');
        parallaxElements.forEach(element => {
            const rate = parseFloat(element.dataset.rate) || 0.5;
            const transform = `translateY(${this.scrollY * rate}px)`;
            element.style.transform = transform;
        });
    }

    updateProgressLine() {
        const progressLine = document.querySelector('.progress-line');
        if (!progressLine) return;

        const docHeight = document.body.scrollHeight - window.innerHeight;
        const scrollPercent = Math.min((this.scrollY / docHeight) * 100, 100);
        progressLine.style.transform = `scaleX(${scrollPercent / 100})`;
    }

    updateScrollDrivenElements() {
        // Update elements based on scroll position
        this.updateOpacityElements();
        this.updateTransformElements();
        this.updateStepProgression();
    }

    updateOpacityElements() {
        const elements = document.querySelectorAll('[data-scroll-opacity]');
        elements.forEach(element => {
            const rect = element.getBoundingClientRect();
            const elementTop = rect.top + this.scrollY;
            const elementHeight = rect.height;
            const windowHeight = window.innerHeight;

            // Calculate opacity based on scroll position
            const startFade = elementTop - windowHeight;
            const endFade = elementTop + elementHeight;
            const progress = Math.max(0, Math.min(1, (this.scrollY - startFade) / (endFade - startFade)));

            element.style.opacity = progress;
        });
    }

    updateTransformElements() {
        const elements = document.querySelectorAll('[data-scroll-transform]');
        elements.forEach(element => {
            const rect = element.getBoundingClientRect();
            const elementTop = rect.top + this.scrollY;
            const progress = Math.max(0, Math.min(1, (this.scrollY - (elementTop - window.innerHeight)) / window.innerHeight));

            const transform = element.dataset.scrollTransform;
            if (transform) {
                element.style.transform = transform.replace('{{progress}}', progress);
            }
        });
    }

    updateStepProgression() {
        const steps = document.querySelectorAll('.step[data-step]');
        const helpSection = document.querySelector('.help-section');
        if (!helpSection) return;

        const rect = helpSection.getBoundingClientRect();
        const sectionTop = rect.top + this.scrollY;
        const sectionHeight = rect.height;
        const progress = Math.max(0, Math.min(1, (this.scrollY - sectionTop + window.innerHeight * 0.5) / sectionHeight));

        steps.forEach((step, index) => {
            const stepProgress = Math.max(0, Math.min(1, (progress - index * 0.3) * 3));
            step.style.opacity = stepProgress;
            step.style.transform = `translateY(${(1 - stepProgress) * 30}px)`;
        });
    }
}

// Initialize scroll storytelling
const scrollStorytelling = new ScrollStorytelling();

// Smooth Scroll Behavior
function setupSmoothScroll() {
    document.documentElement.style.scrollBehavior = 'smooth';
}

// On-Scroll Animations
function setupScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate');
            }
        });
    }, observerOptions);
    
    const animateElements = document.querySelectorAll('.fade-in-up, .slide-in-left, .slide-in-right, .zoom-in');
    animateElements.forEach(element => {
        observer.observe(element);
    });
}

// Premium Counter Animation with Easing
function setupCounters() {
    const counters = document.querySelectorAll('.counter');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.hasAttribute('data-animated')) {
                entry.target.setAttribute('data-animated', 'true');
                animateCounter(entry.target);
            }
        });
    }, { threshold: 0.5 });

    counters.forEach(counter => observer.observe(counter));
}

function animateCounter(counter) {
    const target = parseInt(counter.dataset.target);
    const duration = 2500; // 2.5 seconds for more premium feel
    const startTime = performance.now();
    const startValue = 0;

    function easeOutCubic(t) {
        return 1 - Math.pow(1 - t, 3);
    }

    function update(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const easedProgress = easeOutCubic(progress);
        const currentValue = Math.floor(startValue + (target - startValue) * easedProgress);

        counter.textContent = currentValue.toLocaleString();

        if (progress < 1) {
            requestAnimationFrame(update);
        } else {
            counter.textContent = target.toLocaleString();
        }
    }

    requestAnimationFrame(update);
}

// Mobile Menu Toggle
function setupMobileMenu() {
    const hamburger = document.querySelector('.hamburger');
    const nav = document.querySelector('.nav ul');

    if (hamburger && nav) {
        hamburger.addEventListener('click', function() {
            nav.classList.toggle('active');
            hamburger.classList.toggle('active');
        });
    }
}

// Header Scroll Effect
function setupHeaderScroll() {
    const header = document.querySelector('.header');

    if (header) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        });
    }
}

// Session Management
function checkLoginStatus() {
    const session = Storage.get(DATA_KEYS.SESSION);
    if (session.length > 0) {
        // User is logged in
        updateNavForLoggedInUser(session[0]);
    }
}

function updateNavForLoggedInUser(user) {
    const nav = document.querySelector('.nav ul');
    if (nav) {
        // Add logout button, remove login
        const loginLink = nav.querySelector('a[href*="login"]');
        if (loginLink) {
            loginLink.parentNode.innerHTML = `<a href="#" onclick="logout()">Logout</a>`;
        }
    }
}

function logout() {
    Storage.remove(DATA_KEYS.SESSION);
    location.reload();
}

// Language Switch
function loadLanguage() {
    const lang = localStorage.getItem(DATA_KEYS.LANGUAGE) || 'en';
    setLanguage(lang);
}

function setLanguage(lang) {
    localStorage.setItem(DATA_KEYS.LANGUAGE, lang);
    // Implement language switching logic here
    // For now, just store the preference
}

// Search and Filter Functions
function searchDonors(bloodGroup, location) {
    const donors = Storage.get(DATA_KEYS.DONORS);
    return donors.filter(donor => {
        const groupMatch = !bloodGroup || donor.bloodGroup === bloodGroup;
        const locationMatch = !location || donor.location.toLowerCase().includes(location.toLowerCase());
        return groupMatch && locationMatch;
    });
}

function displayDonors(donors) {
    const container = document.getElementById('donors-container');
    if (!container) return;
    
    container.innerHTML = '';
    donors.forEach(donor => {
        const card = createDonorCard(donor);
        container.appendChild(card);
    });
}

function createDonorCard(donor) {
    const card = document.createElement('div');
    card.className = 'card fade-in-up';
    card.innerHTML = `
        <h3>${donor.name}</h3>
        <p><strong>Blood Group:</strong> ${donor.bloodGroup}</p>
        <p><strong>Location:</strong> ${donor.location}</p>
        <p><strong>Phone:</strong> ${donor.phone}</p>
        <button class="btn" onclick="contactDonor('${donor.phone}')">Contact</button>
    `;
    return card;
}

function contactDonor(phone) {
    window.location.href = `tel:${phone}`;
}

// Utility Functions
function showLoading() {
    const loader = document.createElement('div');
    loader.className = 'loading-overlay';
    loader.innerHTML = '<div class="loading"></div>';
    document.body.appendChild(loader);
}

function hideLoading() {
    const loader = document.querySelector('.loading-overlay');
    if (loader) loader.remove();
}

function showAlert(message, type = 'info') {
    const alert = document.createElement('div');
    alert.className = `alert alert-${type}`;
    alert.textContent = message;
    alert.style.position = 'fixed';
    alert.style.top = '20px';
    alert.style.right = '20px';
    alert.style.padding = '1rem';
    alert.style.background = type === 'error' ? '#e74c3c' : '#27ae60';
    alert.style.color = 'white';
    alert.style.borderRadius = '8px';
    alert.style.zIndex = '1001';

    document.body.appendChild(alert);
    setTimeout(() => alert.remove(), 3000);
}

// Initialize sample data for demo
function initializeSampleData() {
    // Sample donors
    if (Storage.get(DATA_KEYS.DONORS).length === 0) {
        const sampleDonors = [
            { id: 1, name: 'Rahim Ahmed', bloodGroup: 'A+', location: 'Dhaka', phone: '01712345678', email: 'rahim@example.com' },
            { id: 2, name: 'Fatima Begum', bloodGroup: 'O-', location: 'Chittagong', phone: '01812345678', email: 'fatima@example.com' },
            { id: 3, name: 'Kamal Hossain', bloodGroup: 'B+', location: 'Dhaka', phone: '01912345678', email: 'kamal@example.com' },
            { id: 4, name: 'Sultana Rahman', bloodGroup: 'AB+', location: 'Khulna', phone: '01612345678', email: 'sultana@example.com' },
            { id: 5, name: 'Asif Islam', bloodGroup: 'O+', location: 'Rajshahi', phone: '01512345678', email: 'asif@example.com' }
        ];
        Storage.set(DATA_KEYS.DONORS, sampleDonors);
    }

    // Sample users
    if (Storage.get(DATA_KEYS.USERS).length === 0) {
        const sampleUsers = [
            { id: 1, name: 'Admin User', email: 'admin@example.com', phone: '01912345678', bloodGroup: 'AB+', location: 'Dhaka', password: 'admin123', isDonor: true, dateRegistered: new Date().toISOString() }
        ];
        Storage.set(DATA_KEYS.USERS, sampleUsers);
    }

    // Sample requests
    if (Storage.get(DATA_KEYS.REQUESTS).length === 0) {
        const sampleRequests = [
            { id: 1, patientName: 'John Doe', bloodGroup: 'A+', hospital: 'Dhaka Medical College', urgency: 'high', contactName: 'Jane Doe', contactPhone: '01798765432', contactEmail: 'jane@example.com', notes: 'Emergency surgery', status: 'pending', date: new Date().toISOString() }
        ];
        Storage.set(DATA_KEYS.REQUESTS, sampleRequests);
    }
}

// Emergency Alert
function showEmergencyAlert(message) {
    const alert = document.createElement('div');
    alert.className = 'emergency-alert';
    alert.textContent = message;
    document.body.insertBefore(alert, document.body.firstChild);
    
    setTimeout(() => alert.remove(), 10000);
}