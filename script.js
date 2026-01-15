// Wave Background Animation
const canvas = document.getElementById('waveCanvas');
const ctx = canvas.getContext('2d');

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let mouseX = 0;
let mouseY = 0;
let waves = [];

// Initialize waves
for (let i = 0; i < 3; i++) {
    waves.push({
        y: canvas.height * (0.3 + i * 0.2),
        length: 0.01 + i * 0.002,
        amplitude: 30 + i * 20,
        frequency: 0.01 + i * 0.005,
        phase: i * Math.PI / 2
    });
}

// Mouse move event for ripple effect
document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
});

// Animate waves
function animateWaves() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Gradient background
    const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
    gradient.addColorStop(0, '#FFFBDE');
    gradient.addColorStop(0.5, '#90D1CA');
    gradient.addColorStop(1, '#129990');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // Draw waves
    waves.forEach((wave, index) => {
        ctx.beginPath();
        ctx.moveTo(0, wave.y);
        
        for (let x = 0; x < canvas.width; x++) {
            const distanceToMouse = Math.sqrt(Math.pow(x - mouseX, 2) + Math.pow(wave.y - mouseY, 2));
            const ripple = Math.max(0, 1 - distanceToMouse / 300);
            const y = wave.y + 
                      Math.sin(x * wave.length + wave.phase) * wave.amplitude +
                      Math.sin(ripple * Math.PI) * 50;
            ctx.lineTo(x, y);
        }
        
        ctx.lineTo(canvas.width, canvas.height);
        ctx.lineTo(0, canvas.height);
        ctx.closePath();
        
        const alpha = 0.1 + index * 0.05;
        ctx.fillStyle = `rgba(18, 153, 144, ${alpha})`;
        ctx.fill();
        
        wave.phase += wave.frequency;
    });
    
    requestAnimationFrame(animateWaves);
}

animateWaves();

// Resize canvas on window resize
window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});

// Navbar scroll effect
const navbar = document.getElementById('navbar');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
    
    lastScroll = currentScroll;
});

// Smooth scroll to section
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
    }
}

// Active nav link on scroll
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').substring(1) === current) {
            link.classList.add('active');
        }
    });
});

// 3D Tower Rotation
const chamTower = document.getElementById('chamTower');
let isDragging = false;
let startX = 0;
let startY = 0;
let currentRotationX = 0;
let currentRotationY = 0;

chamTower.addEventListener('mousedown', (e) => {
    isDragging = true;
    startX = e.clientX;
    startY = e.clientY;
});

document.addEventListener('mousemove', (e) => {
    if (!isDragging) return;
    
    const deltaX = e.clientX - startX;
    const deltaY = e.clientY - startY;
    
    currentRotationY += deltaX * 0.5;
    currentRotationX -= deltaY * 0.5;
    
    // Limit rotation on X axis
    currentRotationX = Math.max(-30, Math.min(30, currentRotationX));
    
    rotateTower();
    
    startX = e.clientX;
    startY = e.clientY;
});

document.addEventListener('mouseup', () => {
    isDragging = false;
});

// Touch events for mobile
chamTower.addEventListener('touchstart', (e) => {
    isDragging = true;
    startX = e.touches[0].clientX;
    startY = e.touches[0].clientY;
});

document.addEventListener('touchmove', (e) => {
    if (!isDragging) return;
    
    const deltaX = e.touches[0].clientX - startX;
    const deltaY = e.touches[0].clientY - startY;
    
    currentRotationY += deltaX * 0.5;
    currentRotationX -= deltaY * 0.5;
    
    currentRotationX = Math.max(-30, Math.min(30, currentRotationX));
    
    rotateTower();
    
    startX = e.touches[0].clientX;
    startY = e.touches[0].clientY;
});

document.addEventListener('touchend', () => {
    isDragging = false;
});

function rotateTower() {
    const towerBase = chamTower.querySelector('.tower-base');
    const towerBody = chamTower.querySelector('.tower-body');
    const towerTop = chamTower.querySelector('.tower-top');
    
    towerBase.style.transform = `translateX(-50%) rotateX(${currentRotationX}deg) rotateY(${currentRotationY}deg)`;
    towerBody.style.transform = `translateX(-50%) rotateX(${currentRotationX}deg) rotateY(${currentRotationY}deg)`;
    towerTop.style.transform = `translateX(-50%) rotateX(${currentRotationX}deg) rotateY(${currentRotationY}deg)`;
}

// Auto rotate tower
let autoRotate = true;
setInterval(() => {
    if (!isDragging && autoRotate) {
        currentRotationY += 0.5;
        rotateTower();
    }
}, 50);

chamTower.addEventListener('mouseenter', () => {
    autoRotate = false;
});

chamTower.addEventListener('mouseleave', () => {
    autoRotate = true;
});

// Service Cards Animation
const serviceCards = document.querySelectorAll('.service-card');

serviceCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-15px) rotateY(5deg)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) rotateY(0)';
    });
});

// Booking Modal
const modal = document.getElementById('bookingModal');
let currentTourPrice = 0;

function openBookingModal(tourName, price) {
    modal.style.display = 'block';
    document.getElementById('tourName').value = tourName;
    currentTourPrice = price;
    
    // Set minimum date to today
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('departureDate').setAttribute('min', today);
    
    calculateTotal();
}

function closeBookingModal() {
    modal.style.display = 'none';
    document.getElementById('bookingForm').reset();
}

// Close modal when clicking outside
window.addEventListener('click', (e) => {
    if (e.target === modal) {
        closeBookingModal();
    }
});

// Calculate total price
function calculateTotal() {
    const numPeople = parseInt(document.getElementById('numPeople').value) || 1;
    const total = currentTourPrice * numPeople;
    document.getElementById('totalPrice').textContent = total.toLocaleString('vi-VN') + ' VNĐ';
}

// Handle booking form submission
document.getElementById('bookingForm').addEventListener('submit', (e) => {
    e.preventDefault();
    
    const tourName = document.getElementById('tourName').value;
    const customerName = document.getElementById('customerName').value;
    const customerPhone = document.getElementById('customerPhone').value;
    const numPeople = document.getElementById('numPeople').value;
    const departureDate = document.getElementById('departureDate').value;
    const notes = document.getElementById('notes').value;
    const totalPrice = document.getElementById('totalPrice').textContent;
    
    // Format date
    const dateObj = new Date(departureDate);
    const formattedDate = dateObj.toLocaleDateString('vi-VN', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric'
    });
    
    // Create booking summary
    const bookingSummary = `
=== XÁC NHẬN ĐẶT TOUR ===

Tour: ${tourName}
Khách hàng: ${customerName}
Số điện thoại: ${customerPhone}
Số người: ${numPeople}
Ngày khởi hành: ${formattedDate}
${notes ? 'Ghi chú: ' + notes : ''}
Tổng tiền: ${totalPrice}

Cảm ơn quý khách đã đặt tour!
Chúng tôi sẽ liên hệ xác nhận trong vòng 24h.
    `;
    
    // Show confirmation
    alert(bookingSummary);
    
    // Close modal and reset form
    closeBookingModal();
});

// Scroll animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all cards
document.querySelectorAll('.about-card, .service-card, .care-card, .info-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(50px)';
    card.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
    observer.observe(card);
});

// Timeline animation
const timelineItems = document.querySelectorAll('.timeline-item');
timelineItems.forEach((item, index) => {
    item.style.opacity = '0';
    item.style.transform = 'translateX(-50px)';
    item.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
    item.style.transitionDelay = `${index * 0.2}s`;
    observer.observe(item);
});

// Card hover effects with parallax
document.querySelectorAll('.about-card, .info-card, .care-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = (y - centerY) / 20;
        const rotateY = (centerX - x) / 20;
        
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px) scale(1.02)`;
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0) scale(1)';
    });
});

// Guarantee items animation
const guaranteeItems = document.querySelectorAll('.guarantee-item');
guaranteeItems.forEach((item, index) => {
    item.style.opacity = '0';
    item.style.transform = 'translateX(-30px)';
    item.style.transition = 'opacity 0.5s ease-out, transform 0.5s ease-out';
    item.style.transitionDelay = `${index * 0.1}s`;
    observer.observe(item);
});

// Initialize date input
window.addEventListener('load', () => {
    const today = new Date().toISOString().split('T')[0];
    const dateInput = document.getElementById('departureDate');
    if (dateInput) {
        dateInput.setAttribute('min', today);
    }
});

// Add floating animation to hero elements
const heroContent = document.querySelector('.hero-content');
if (heroContent) {
    let floatDirection = 1;
    let floatPosition = 0;
    
    setInterval(() => {
        floatPosition += 0.5 * floatDirection;
        
        if (floatPosition >= 10 || floatPosition <= -10) {
            floatDirection *= -1;
        }
        
        heroContent.style.transform = `translateY(${floatPosition}px)`;
    }, 50);
}

// Service card 3D tilt effect
serviceCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = (y - centerY) / 15;
        const rotateY = (centerX - x) / 15;
        
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-15px)`;
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
    });
});

// Add glow effect to buttons
document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('mouseenter', function() {
        this.style.boxShadow = '0 0 30px rgba(18, 153, 144, 0.6)';
    });
    
    btn.addEventListener('mouseleave', function() {
        this.style.boxShadow = '';
    });
});

// Console log welcome message
console.log('%c🌊 Chào mừng đến với Quy Nhơn Tourism! 🌊', 'color: #129990; font-size: 20px; font-weight: bold;');
console.log('%cWebsite được thiết kế với ❤️ bởi Frontend Developer', 'color: #096B68; font-size: 14px;');