/* ===== DOM Elements ===== */
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');
const navbar = document.getElementById('navbar');
const loadingScreen = document.getElementById('loadingScreen');
const floatingBtn = document.getElementById('floatingBtn');
const reserveBtn = document.getElementById('reserveBtn');
const menuBtn = document.getElementById('menuBtn');
const menuTabBtns = document.querySelectorAll('.menu-tab-btn');
const menuCategories = document.querySelectorAll('.menu-category');
const reservationForm = document.getElementById('reservationForm');
const modalReservationForm = document.getElementById('modalReservationForm');
const modal = document.getElementById('reservationModal');
const modalClose = document.querySelector('.modal-close');
const navLinks = document.querySelectorAll('.nav-link');

/* ===== Loading Screen ===== */
window.addEventListener('load', () => {
    setTimeout(() => {
        if (loadingScreen) {
            loadingScreen.style.display = 'none';
        }
    }, 2000);
});

/* ===== Hamburger Menu Toggle ===== */
hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    hamburger.classList.toggle('active');
});

/* ===== Close Menu on Link Click ===== */
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    });
});

/* ===== Navbar Background on Scroll ===== */
window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
        navbar.style.background = 'rgba(10, 10, 10, 0.98)';
    } else {
        navbar.style.background = 'rgba(10, 10, 10, 0.95)';
    }
});

/* ===== Floating Button & Reservation Modal ===== */
floatingBtn.addEventListener('click', openReservationModal);
reserveBtn.addEventListener('click', openReservationModal);
modalClose.addEventListener('click', closeReservationModal);
modal.addEventListener('click', (e) => {
    if (e.target === modal) {
        closeReservationModal();
    }
});

function openReservationModal() {
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeReservationModal() {
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
}

/* ===== Menu Section Switching ===== */
menuTabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Remove active class from all buttons and categories
        menuTabBtns.forEach(b => b.classList.remove('active'));
        menuCategories.forEach(cat => cat.classList.remove('active'));

        // Add active class to clicked button
        btn.classList.add('active');

        // Show corresponding category
        const category = btn.getAttribute('data-category');
        const activeCategory = document.querySelector(`.menu-category[data-category="${category}"]`);
        if (activeCategory) {
            activeCategory.classList.add('active');
        }
    });
});

/* ===== Smooth Scroll to Menu ===== */
menuBtn.addEventListener('click', () => {
    const menuSection = document.getElementById('menu');
    menuSection.scrollIntoView({ behavior: 'smooth' });
});

/* ===== Form Submissions ===== */
reservationForm.addEventListener('submit', handleReservationSubmit);
modalReservationForm.addEventListener('submit', handleModalReservationSubmit);

function handleReservationSubmit(e) {
    e.preventDefault();
    const formData = new FormData(reservationForm);
    const reservation = {
        name: formData.get('name'),
        email: formData.get('email'),
        phone: formData.get('phone'),
        date: formData.get('date'),
        time: formData.get('time'),
        guests: formData.get('guests'),
        requests: formData.get('requests')
    };

    console.log('Reservation submitted:', reservation);
    
    // Show success message
    showSuccessMessage('Reservation request received! We will contact you shortly.');
    reservationForm.reset();
}

function handleModalReservationSubmit(e) {
    e.preventDefault();
    const formData = new FormData(modalReservationForm);
    const reservation = {
        name: formData.get('name'),
        email: formData.get('email'),
        phone: formData.get('phone'),
        date: formData.get('date'),
        time: formData.get('time'),
        guests: formData.get('guests'),
        requests: formData.get('requests')
    };

    console.log('Modal reservation submitted:', reservation);
    
    // Show success message
    showSuccessMessage('Reservation request received! We will contact you shortly.');
    modalReservationForm.reset();
    closeReservationModal();
}

function showSuccessMessage(message) {
    const messageDiv = document.createElement('div');
    messageDiv.style.cssText = `
        position: fixed;
        top: 100px;
        left: 50%;
        transform: translateX(-50%);
        background: linear-gradient(135deg, #d4af37, #e6c200);
        color: #0a0a0a;
        padding: 20px 40px;
        border-radius: 50px;
        font-weight: 600;
        z-index: 3000;
        animation: slideInDown 0.5s ease-out;
        box-shadow: 0 10px 40px rgba(212, 175, 55, 0.3);
    `;
    messageDiv.textContent = message;
    document.body.appendChild(messageDiv);

    setTimeout(() => {
        messageDiv.style.animation = 'fadeOut 0.5s ease-out forwards';
        setTimeout(() => messageDiv.remove(), 500);
    }, 3000);
}

/* ===== Scroll Animations ===== */
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeInUp 0.8s ease-out forwards';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe all sections
document.querySelectorAll('section').forEach(section => {
    section.style.opacity = '0';
    observer.observe(section);
});

/* ===== Parallax Effect ===== */
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const parallaxElements = document.querySelectorAll('.hero-background');
    
    parallaxElements.forEach(element => {
        element.style.transform = `translateY(${scrolled * 0.5}px)`;
    });
});

/* ===== Gallery Lightbox Effect ===== */
const galleryItems = document.querySelectorAll('.gallery-item');
galleryItems.forEach(item => {
    item.addEventListener('click', () => {
        // Could add lightbox functionality here
        console.log('Gallery item clicked');
    });
});

/* ===== Smooth Scroll to Anchor Links ===== */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && document.querySelector(href)) {
            e.preventDefault();
            document.querySelector(href).scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

/* ===== Hover Effects for Cards ===== */
const cards = document.querySelectorAll('.menu-card, .experience-card, .testimonial-card');
cards.forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-10px)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0)';
    });
});

/* ===== Mobile Responsive Menu ===== */
function closeMenuOnResize() {
    if (window.innerWidth > 768) {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    }
}

window.addEventListener('resize', closeMenuOnResize);

/* ===== Add Keyboard Navigation ===== */
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeReservationModal();
    }
});

/* ===== Testimonial Stars Animation ===== */
const testimonialStars = document.querySelectorAll('.stars');
testimonialStars.forEach((star, index) => {
    const delay = index * 0.1;
    star.style.animation = `fadeInUp 0.8s ease-out ${delay}s forwards`;
    star.style.opacity = '0';
});

/* ===== Form Input Validation ===== */
const formInputs = document.querySelectorAll('input, select, textarea');
formInputs.forEach(input => {
    input.addEventListener('focus', function() {
        this.style.borderColor = '#d4af37';
        this.style.background = 'rgba(212, 175, 55, 0.05)';
    });

    input.addEventListener('blur', function() {
        this.style.borderColor = 'rgba(212, 175, 55, 0.2)';
        this.style.background = 'rgba(255, 255, 255, 0.05)';
    });
});

/* ===== Counter Animation for Experience Section ===== */
function animateCounters() {
    const counters = document.querySelectorAll('.counter');
    counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-target'));
        const increment = target / 100;
        let current = 0;

        const updateCounter = () => {
            if (current < target) {
                current += increment;
                counter.textContent = Math.ceil(current);
                setTimeout(updateCounter, 30);
            } else {
                counter.textContent = target;
            }
        };

        updateCounter();
    });
}

/* ===== Intersection Observer for Counter Animation ===== */
const experienceSection = document.getElementById('experience');
if (experienceSection) {
    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounters();
                counterObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    counterObserver.observe(experienceSection);
}

/* ===== Add Fade Out Animation ===== */
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeOut {
        from {
            opacity: 1;
            transform: translateY(0);
        }
        to {
            opacity: 0;
            transform: translateY(-20px);
        }
    }

    @keyframes slideInDown {
        from {
            opacity: 0;
            transform: translateY(-20px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;
document.head.appendChild(style);

/* ===== Lazy Load Images ===== */
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                }
                observer.unobserve(img);
            }
        });
    });

    document.querySelectorAll('img[data-src]').forEach(img => imageObserver.observe(img));
}

/* ===== Performance: Debounce Scroll Events ===== */
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

/* ===== Update Active Nav Link on Scroll ===== */
window.addEventListener('scroll', debounce(() => {
    let current = '';
    const sections = document.querySelectorAll('section');

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }
    });
}, 100));

/* ===== Enhance Social Links ===== */
const socialLinks = document.querySelectorAll('.social-link');
socialLinks.forEach(link => {
    link.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-5px) scale(1.1)';
    });
    
    link.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
    });
});

/* ===== Animate Menu Cards on Hover ===== */
document.querySelectorAll('.menu-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.boxShadow = '0 20px 50px rgba(212, 175, 55, 0.15)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.boxShadow = 'none';
    });
});

/* ===== Initialize on Page Load ===== */
document.addEventListener('DOMContentLoaded', () => {
    // Set first menu category as active
    if (menuTabBtns.length > 0) {
        menuTabBtns[0].classList.add('active');
        if (menuCategories.length > 0) {
            menuCategories[0].classList.add('active');
        }
    }

    // Add smooth scroll behavior to all internal links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href !== '#') {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({ behavior: 'smooth' });
                }
            }
        });
    });

    // Display actual images from the images folder in menu cards and gallery
    const menuImages = [
        'images/food-menu-1.png',
        'images/food-menu-2.png',
        'images/food-menu-3.png',
        'images/food-menu-4.png',
        'images/food-menu-5.png',
        'images/food-menu-6.png'
    ];
    const menuCardImages = document.querySelectorAll('.menu-card-image');
    menuCardImages.forEach((card, index) => {
        card.style.backgroundImage = `url('${menuImages[index % menuImages.length]}')`;
        card.style.backgroundSize = 'cover';
        card.style.backgroundPosition = 'center';
    });

    const galleryImages = [
        'images/banner-1.jpg',
        'images/banner-2.jpg',
        'images/banner-3.jpg',
        'images/banner-4.jpg',
        'images/blog-1.jpg',
        'images/blog-2.jpg'
    ];
    const galleryItems = document.querySelectorAll('.gallery-item .gallery-image');
    galleryItems.forEach((item, index) => {
        const imgUrl = galleryImages[index % galleryImages.length];
        item.style.backgroundImage = `url('${imgUrl}')`;
        item.style.backgroundSize = 'cover';
        item.style.backgroundPosition = 'center';
        item.style.backgroundRepeat = 'no-repeat';
    });
});

/* ===== Utility: Format Phone Number ===== */
function formatPhoneNumber(input) {
    const value = input.value.replace(/\D/g, '');
    if (value.length > 0) {
        if (value.length <= 3) {
            input.value = value;
        } else if (value.length <= 6) {
            input.value = value.slice(0, 3) + '-' + value.slice(3);
        } else {
            input.value = value.slice(0, 3) + '-' + value.slice(3, 6) + '-' + value.slice(6, 10);
        }
    }
}

// Apply phone number formatting
const phoneInputs = document.querySelectorAll('input[type="tel"]');
phoneInputs.forEach(input => {
    input.addEventListener('input', function() {
        formatPhoneNumber(this);
    });
});

/* ===== Active Nav Style on Scroll ===== */
window.addEventListener('scroll', () => {
    let current = '';
    const sections = document.querySelectorAll('section');

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        if (pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }
    });
});

console.log('Restaurant Pinkhot website initialized successfully!');
