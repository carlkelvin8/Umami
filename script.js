// Enhanced Mobile Navigation Toggle with Animation
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
    
    // Add ripple effect
    createRipple(hamburger);
});

// Create ripple effect function
function createRipple(element) {
    const ripple = document.createElement('div');
    ripple.className = 'ripple-effect';
    ripple.style.cssText = `
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 107, 53, 0.6);
        transform: scale(0);
        animation: ripple 0.6s linear;
        pointer-events: none;
        width: 20px;
        height: 20px;
        top: 50%;
        left: 50%;
        margin-top: -10px;
        margin-left: -10px;
    `;
    
    element.style.position = 'relative';
    element.appendChild(ripple);
    
    setTimeout(() => {
        ripple.remove();
    }, 600);
}

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Enhanced Navbar scroll effect with parallax
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    const scrolled = window.pageYOffset;
    
    if (scrolled > 100) {
        navbar.style.background = 'rgba(255, 255, 255, 0.98)';
        navbar.style.boxShadow = '0 2px 20px rgba(139, 69, 19, 0.1)';
        navbar.style.transform = 'translateY(0)';
    } else {
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        navbar.style.boxShadow = 'none';
    }
    
    // Parallax effect for floating particles
    const particles = document.querySelectorAll('.floating-particle');
    particles.forEach((particle, index) => {
        const speed = (index + 1) * 0.1;
        particle.style.transform = `translateY(${scrolled * speed}px)`;
    });
});

// Advanced smooth scrolling with easing
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const targetPosition = target.offsetTop - 80;
            const startPosition = window.pageYOffset;
            const distance = targetPosition - startPosition;
            const duration = 1000;
            let start = null;
            
            function animation(currentTime) {
                if (start === null) start = currentTime;
                const timeElapsed = currentTime - start;
                const run = easeInOutQuad(timeElapsed, startPosition, distance, duration);
                window.scrollTo(0, run);
                if (timeElapsed < duration) requestAnimationFrame(animation);
            }
            
            function easeInOutQuad(t, b, c, d) {
                t /= d / 2;
                if (t < 1) return c / 2 * t * t + b;
                t--;
                return -c / 2 * (t * (t - 2) - 1) + b;
            }
            
            requestAnimationFrame(animation);
        }
    });
});

// Enhanced scroll animations with Intersection Observer
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate');
            
            // Add staggered animation for child elements
            const children = entry.target.querySelectorAll('.slide-in-text, .fade-in-text');
            children.forEach((child, index) => {
                setTimeout(() => {
                    child.style.animationDelay = `${index * 0.1}s`;
                    child.classList.add('animate');
                }, index * 100);
            });
        }
    });
}, observerOptions);

// Enhanced floating elements with mouse interaction
document.addEventListener('DOMContentLoaded', () => {
    const animateElements = document.querySelectorAll('.morphing-card, .feature-card, .step, .chain-node');
    animateElements.forEach(el => {
        el.classList.add('scroll-animate');
        observer.observe(el);
    });
    
    // Mouse tracking for 3D tilt effect
    const tiltElements = document.querySelectorAll('[data-tilt]');
    tiltElements.forEach(element => {
        element.addEventListener('mousemove', handleTilt);
        element.addEventListener('mouseleave', resetTilt);
    });
    
    function handleTilt(e) {
        const element = e.currentTarget;
        const rect = element.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = (y - centerY) / 10;
        const rotateY = (centerX - x) / 10;
        
        element.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-15px)`;
    }
    
    function resetTilt(e) {
        const element = e.currentTarget;
        element.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)';
    }
});

// Enhanced floating elements animation with physics
document.addEventListener('DOMContentLoaded', () => {
    const floatingElements = document.querySelectorAll('.float-element');
    
    floatingElements.forEach((element, index) => {
        // Add magnetic effect on hover
        element.addEventListener('mouseenter', () => {
            element.style.transform = 'scale(1.2) rotate(10deg)';
            element.style.boxShadow = '0 15px 40px rgba(139, 69, 19, 0.3)';
            
            // Create particle burst effect
            createParticleBurst(element);
        });
        
        element.addEventListener('mouseleave', () => {
            element.style.transform = 'scale(1) rotate(0deg)';
            element.style.boxShadow = '0 8px 25px rgba(139, 69, 19, 0.1)';
        });
        
        // Add random orbital movement
        let angle = 0;
        setInterval(() => {
            angle += 0.02;
            const radius = 5;
            const x = Math.cos(angle + index) * radius;
            const y = Math.sin(angle + index) * radius;
            element.style.transform += ` translate(${x}px, ${y}px)`;
        }, 50);
    });
});

// Particle burst effect
function createParticleBurst(element) {
    const rect = element.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    for (let i = 0; i < 8; i++) {
        const particle = document.createElement('div');
        particle.className = 'burst-particle';
        particle.style.cssText = `
            position: fixed;
            width: 4px;
            height: 4px;
            background: linear-gradient(45deg, var(--accent-color), var(--gold));
            border-radius: 50%;
            pointer-events: none;
            z-index: 10000;
            left: ${centerX}px;
            top: ${centerY}px;
        `;
        
        document.body.appendChild(particle);
        
        const angle = (i / 8) * Math.PI * 2;
        const velocity = 100;
        const vx = Math.cos(angle) * velocity;
        const vy = Math.sin(angle) * velocity;
        
        let x = 0, y = 0;
        const animate = () => {
            x += vx * 0.02;
            y += vy * 0.02;
            particle.style.transform = `translate(${x}px, ${y}px) scale(${1 - Math.abs(x) / 100})`;
            particle.style.opacity = 1 - Math.abs(x) / 100;
            
            if (Math.abs(x) < 100) {
                requestAnimationFrame(animate);
            } else {
                particle.remove();
            }
        };
        
        requestAnimationFrame(animate);
    }
}

// Enhanced QR Code Scanner with Advanced Modal
document.querySelectorAll('.btn-secondary, .qr-code').forEach(element => {
    element.addEventListener('click', () => {
        showQRModal();
    });
});

function showQRModal() {
    // Create modal overlay with advanced animations
    const modal = document.createElement('div');
    modal.className = 'qr-modal';
    modal.innerHTML = `
        <div class="qr-modal-content">
            <div class="qr-modal-header">
                <h3 class="modal-title-animated">Product Traceability</h3>
                <button class="close-modal">&times;</button>
            </div>
            <div class="qr-modal-body">
                <div class="qr-code-display">
                    <div class="qr-scanner-frame">
                        <div class="scanner-line"></div>
                        <i class="fas fa-qrcode qr-icon-animated"></i>
                    </div>
                </div>
                <div class="product-info">
                    <h4 class="product-title-glow">Filipino Umami - Batch #FU2026051</h4>
                    <div class="info-grid">
                        <div class="info-item animated-info" data-delay="0">
                            <span class="label">Production Date:</span>
                            <span class="value">May 10, 2026</span>
                        </div>
                        <div class="info-item animated-info" data-delay="100">
                            <span class="label">Expiry Date:</span>
                            <span class="value">May 10, 2028</span>
                        </div>
                        <div class="info-item animated-info" data-delay="200">
                            <span class="label">Origin:</span>
                            <span class="value">Philippines 🇵🇭</span>
                        </div>
                        <div class="info-item animated-info" data-delay="300">
                            <span class="label">FSSAI License:</span>
                            <span class="value">12345678901234</span>
                        </div>
                        <div class="info-item animated-info" data-delay="400">
                            <span class="label">Quality Score:</span>
                            <span class="value quality-score">A+ (98/100)</span>
                        </div>
                        <div class="info-item animated-info" data-delay="500">
                            <span class="label">Supply Chain:</span>
                            <span class="value verified">Verified ✓</span>
                        </div>
                    </div>
                    <div class="blockchain-verification">
                        <div class="blockchain-icon">
                            <i class="fas fa-link"></i>
                        </div>
                        <span>Blockchain Verified</span>
                        <div class="verification-pulse"></div>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    // Enhanced modal styles with animations
    const modalStyles = `
        .qr-modal {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.9);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 10000;
            animation: fadeIn 0.5s ease;
            backdrop-filter: blur(10px);
        }
        
        .qr-modal-content {
            background: linear-gradient(135deg, white 0%, #fafafa 100%);
            border-radius: 20px;
            padding: 40px;
            max-width: 600px;
            width: 90%;
            max-height: 80vh;
            overflow-y: auto;
            animation: modalSlideIn 0.6s cubic-bezier(0.23, 1, 0.320, 1);
            box-shadow: 0 25px 50px rgba(0, 0, 0, 0.3);
            position: relative;
        }
        
        .qr-modal-content::before {
            content: '';
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            height: 4px;
            background: linear-gradient(90deg, var(--accent-color), var(--gold));
            border-radius: 20px 20px 0 0;
        }
        
        .qr-modal-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 30px;
            padding-bottom: 20px;
            border-bottom: 2px solid #eee;
        }
        
        .modal-title-animated {
            color: var(--text-dark);
            margin: 0;
            animation: slideInLeft 0.6s ease-out 0.2s both;
        }
        
        .close-modal {
            background: none;
            border: none;
            font-size: 28px;
            cursor: pointer;
            color: #999;
            padding: 0;
            width: 40px;
            height: 40px;
            display: flex;
            align-items: center;
            justify-content: center;
            border-radius: 50%;
            transition: all 0.3s ease;
        }
        
        .close-modal:hover {
            color: var(--accent-color);
            background: rgba(255, 107, 53, 0.1);
            transform: rotate(90deg);
        }
        
        .qr-code-display {
            text-align: center;
            margin-bottom: 30px;
        }
        
        .qr-scanner-frame {
            position: relative;
            display: inline-block;
            padding: 20px;
            border: 3px solid var(--accent-color);
            border-radius: 15px;
            background: linear-gradient(45deg, rgba(255, 107, 53, 0.1), rgba(218, 165, 32, 0.1));
        }
        
        .scanner-line {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 2px;
            background: linear-gradient(90deg, transparent, var(--accent-color), transparent);
            animation: scannerMove 2s ease-in-out infinite;
        }
        
        .qr-icon-animated {
            font-size: 100px;
            color: var(--primary-color);
            animation: pulse 2s ease-in-out infinite;
        }
        
        .product-title-glow {
            text-align: center;
            color: var(--text-dark);
            margin-bottom: 25px;
            animation: textGlow 3s ease-in-out infinite;
        }
        
        .info-grid {
            display: grid;
            gap: 15px;
            margin-bottom: 25px;
        }
        
        .animated-info {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 15px;
            background: white;
            border-radius: 10px;
            box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
            animation: slideInUp 0.6s ease-out both;
            transition: all 0.3s ease;
            border-left: 4px solid var(--accent-color);
        }
        
        .animated-info:hover {
            transform: translateX(10px);
            box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
        }
        
        .animated-info[data-delay="100"] { animation-delay: 0.1s; }
        .animated-info[data-delay="200"] { animation-delay: 0.2s; }
        .animated-info[data-delay="300"] { animation-delay: 0.3s; }
        .animated-info[data-delay="400"] { animation-delay: 0.4s; }
        .animated-info[data-delay="500"] { animation-delay: 0.5s; }
        
        .info-item .label {
            font-weight: 600;
            color: var(--text-light);
        }
        
        .info-item .value {
            font-weight: 700;
            color: var(--text-dark);
        }
        
        .quality-score {
            color: #28a745;
            animation: pulse 2s ease-in-out infinite;
        }
        
        .verified {
            color: #28a745;
            animation: bounce 2s ease-in-out infinite;
        }
        
        .blockchain-verification {
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 10px;
            padding: 15px;
            background: linear-gradient(135deg, var(--accent-color), var(--gold));
            color: white;
            border-radius: 10px;
            position: relative;
            overflow: hidden;
        }
        
        .blockchain-icon {
            animation: rotate 3s linear infinite;
        }
        
        .verification-pulse {
            position: absolute;
            top: 0;
            left: -100%;
            width: 100%;
            height: 100%;
            background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.3), transparent);
            animation: shimmer 2s ease-in-out infinite;
        }
        
        @keyframes modalSlideIn {
            from { transform: translateY(-50px) scale(0.9); opacity: 0; }
            to { transform: translateY(0) scale(1); opacity: 1; }
        }
        
        @keyframes scannerMove {
            0%, 100% { top: 0; }
            50% { top: calc(100% - 2px); }
        }
        
        @keyframes textGlow {
            0%, 100% { text-shadow: 0 0 10px rgba(255, 107, 53, 0.3); }
            50% { text-shadow: 0 0 20px rgba(255, 107, 53, 0.6), 0 0 30px rgba(255, 107, 53, 0.4); }
        }
        
        @keyframes bounce {
            0%, 20%, 50%, 80%, 100% { transform: translateY(0); }
            40% { transform: translateY(-5px); }
            60% { transform: translateY(-3px); }
        }
        
        @keyframes shimmer {
            0% { left: -100%; }
            100% { left: 100%; }
        }
    `;
    
    // Add styles to head if not already added
    if (!document.querySelector('#qr-modal-styles')) {
        const styleSheet = document.createElement('style');
        styleSheet.id = 'qr-modal-styles';
        styleSheet.textContent = modalStyles;
        document.head.appendChild(styleSheet);
    }
    
    document.body.appendChild(modal);
    
    // Add entrance animation to info items
    setTimeout(() => {
        const infoItems = modal.querySelectorAll('.animated-info');
        infoItems.forEach((item, index) => {
            setTimeout(() => {
                item.style.animationDelay = `${index * 0.1}s`;
            }, index * 100);
        });
    }, 300);
    
    // Close modal functionality with animation
    const closeBtn = modal.querySelector('.close-modal');
    closeBtn.addEventListener('click', () => {
        modal.style.animation = 'fadeOut 0.3s ease';
        setTimeout(() => modal.remove(), 300);
    });
    
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.style.animation = 'fadeOut 0.3s ease';
            setTimeout(() => modal.remove(), 300);
        }
    });
    
    // Close on escape key
    document.addEventListener('keydown', function escapeHandler(e) {
        if (e.key === 'Escape') {
            modal.style.animation = 'fadeOut 0.3s ease';
            setTimeout(() => modal.remove(), 300);
            document.removeEventListener('keydown', escapeHandler);
        }
    });
}

// Order Now Button Functionality
document.querySelectorAll('.btn-primary').forEach(button => {
    if (button.textContent.includes('Order Now')) {
        button.addEventListener('click', () => {
            showOrderModal();
        });
    }
});

function showOrderModal() {
    const modal = document.createElement('div');
    modal.className = 'order-modal';
    modal.innerHTML = `
        <div class="order-modal-content">
            <div class="order-modal-header">
                <h3>Order Filipino Umami</h3>
                <button class="close-modal">&times;</button>
            </div>
            <div class="order-modal-body">
                <div class="order-options">
                    <div class="order-option">
                        <h4>Single Jar</h4>
                        <p class="price">₹899</p>
                        <p class="description">250g Premium Filipino Umami</p>
                        <button class="btn btn-primary order-btn" data-product="single">Order Now</button>
                    </div>
                    <div class="order-option featured">
                        <div class="popular-badge">Most Popular</div>
                        <h4>Family Pack</h4>
                        <p class="price">₹2,399 <span class="original">₹2,697</span></p>
                        <p class="description">3 x 250g jars (Save ₹298)</p>
                        <button class="btn btn-primary order-btn" data-product="family">Order Now</button>
                    </div>
                    <div class="order-option">
                        <h4>Bulk Order</h4>
                        <p class="price">₹7,999</p>
                        <p class="description">12 x 250g jars (Best Value)</p>
                        <button class="btn btn-primary order-btn" data-product="bulk">Order Now</button>
                    </div>
                </div>
                <div class="order-features">
                    <div class="feature">
                        <i class="fas fa-shipping-fast"></i>
                        <span>Free shipping on orders above ₹1,500</span>
                    </div>
                    <div class="feature">
                        <i class="fas fa-shield-alt"></i>
                        <span>100% Quality Guarantee</span>
                    </div>
                    <div class="feature">
                        <i class="fas fa-undo"></i>
                        <span>30-day return policy</span>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    const orderModalStyles = `
        .order-modal {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.8);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 10000;
            animation: fadeIn 0.3s ease;
        }
        
        .order-modal-content {
            background: white;
            border-radius: 15px;
            padding: 30px;
            max-width: 800px;
            width: 90%;
            max-height: 80vh;
            overflow-y: auto;
            animation: slideUp 0.3s ease;
        }
        
        .order-options {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
            gap: 20px;
            margin-bottom: 30px;
        }
        
        .order-option {
            position: relative;
            padding: 25px;
            border: 2px solid #eee;
            border-radius: 12px;
            text-align: center;
            transition: all 0.3s ease;
        }
        
        .order-option:hover {
            border-color: var(--accent-color);
            transform: translateY(-5px);
        }
        
        .order-option.featured {
            border-color: var(--accent-color);
            background: linear-gradient(135deg, var(--background-light), white);
        }
        
        .popular-badge {
            position: absolute;
            top: -10px;
            left: 50%;
            transform: translateX(-50%);
            background: var(--accent-color);
            color: white;
            padding: 5px 15px;
            border-radius: 15px;
            font-size: 12px;
            font-weight: 600;
        }
        
        .order-option h4 {
            margin-bottom: 10px;
            color: var(--text-dark);
        }
        
        .price {
            font-size: 24px;
            font-weight: 700;
            color: var(--accent-color);
            margin-bottom: 10px;
        }
        
        .original {
            font-size: 16px;
            text-decoration: line-through;
            color: #999;
            font-weight: 400;
        }
        
        .description {
            color: var(--text-light);
            margin-bottom: 20px;
        }
        
        .order-features {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
            gap: 15px;
            padding-top: 20px;
            border-top: 1px solid #eee;
        }
        
        .feature {
            display: flex;
            align-items: center;
            gap: 10px;
            color: var(--text-light);
        }
        
        .feature i {
            color: var(--accent-color);
        }
    `;
    
    if (!document.querySelector('#order-modal-styles')) {
        const styleSheet = document.createElement('style');
        styleSheet.id = 'order-modal-styles';
        styleSheet.textContent = orderModalStyles;
        document.head.appendChild(styleSheet);
    }
    
    document.body.appendChild(modal);
    
    // Close modal functionality
    const closeBtn = modal.querySelector('.close-modal');
    closeBtn.addEventListener('click', () => {
        modal.remove();
    });
    
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.remove();
        }
    });
    
    // Order button functionality
    modal.querySelectorAll('.order-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const product = e.target.dataset.product;
            alert(`Thank you for your interest! Redirecting to checkout for ${product} pack...`);
            modal.remove();
        });
    });
}

// Parallax effect for hero section
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const parallaxElements = document.querySelectorAll('.floating-elements');
    
    parallaxElements.forEach(element => {
        const speed = 0.5;
        element.style.transform = `translateY(${scrolled * speed}px)`;
    });
});

// Counter animation for statistics (if added later)
function animateCounter(element, target, duration = 2000) {
    let start = 0;
    const increment = target / (duration / 16);
    
    const timer = setInterval(() => {
        start += increment;
        element.textContent = Math.floor(start);
        
        if (start >= target) {
            element.textContent = target;
            clearInterval(timer);
        }
    }, 16);
}

// Initialize tooltips for badges
document.addEventListener('DOMContentLoaded', () => {
    const badges = document.querySelectorAll('.badge');
    
    badges.forEach(badge => {
        badge.addEventListener('mouseenter', (e) => {
            const tooltip = document.createElement('div');
            tooltip.className = 'tooltip';
            
            const text = e.target.textContent.trim();
            let tooltipText = '';
            
            switch (text) {
                case 'FSSAI Compliant':
                    tooltipText = 'Meets all Food Safety and Standards Authority of India requirements';
                    break;
                case 'Digital Traceability':
                    tooltipText = 'Complete supply chain visibility from production to delivery';
                    break;
                case 'Artisanal Quality':
                    tooltipText = 'Handcrafted using traditional Filipino methods';
                    break;
            }
            
            tooltip.textContent = tooltipText;
            tooltip.style.cssText = `
                position: absolute;
                background: var(--text-dark);
                color: white;
                padding: 8px 12px;
                border-radius: 6px;
                font-size: 12px;
                white-space: nowrap;
                z-index: 1000;
                bottom: 100%;
                left: 50%;
                transform: translateX(-50%);
                margin-bottom: 5px;
                opacity: 0;
                transition: opacity 0.3s ease;
            `;
            
            badge.style.position = 'relative';
            badge.appendChild(tooltip);
            
            setTimeout(() => {
                tooltip.style.opacity = '1';
            }, 10);
        });
        
        badge.addEventListener('mouseleave', () => {
            const tooltip = badge.querySelector('.tooltip');
            if (tooltip) {
                tooltip.remove();
            }
        });
    });
});

console.log('Filipino Umami Landing Page Loaded Successfully! 🇵🇭');

// Advanced Cursor Trail Effect
document.addEventListener('DOMContentLoaded', () => {
    const cursor = document.createElement('div');
    cursor.className = 'cursor-trail';
    cursor.style.cssText = `
        position: fixed;
        width: 20px;
        height: 20px;
        background: radial-gradient(circle, var(--accent-color), transparent);
        border-radius: 50%;
        pointer-events: none;
        z-index: 9999;
        mix-blend-mode: difference;
        transition: transform 0.1s ease;
    `;
    document.body.appendChild(cursor);
    
    document.addEventListener('mousemove', (e) => {
        cursor.style.left = e.clientX - 10 + 'px';
        cursor.style.top = e.clientY - 10 + 'px';
    });
    
    // Hide cursor trail on mobile
    if (window.innerWidth <= 768) {
        cursor.style.display = 'none';
    }
});

// Typewriter Effect for Hero Title
document.addEventListener('DOMContentLoaded', () => {
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle && !heroTitle.classList.contains('typewriter')) {
        const text = heroTitle.textContent;
        heroTitle.textContent = '';
        heroTitle.classList.add('typewriter');
        
        let i = 0;
        const typeWriter = () => {
            if (i < text.length) {
                heroTitle.textContent += text.charAt(i);
                i++;
                setTimeout(typeWriter, 100);
            }
        };
        
        setTimeout(typeWriter, 1000);
    }
});

// Magnetic Button Effect Enhancement
document.addEventListener('DOMContentLoaded', () => {
    const magneticButtons = document.querySelectorAll('.magnetic-btn');
    
    magneticButtons.forEach(button => {
        button.addEventListener('mousemove', (e) => {
            const rect = button.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            
            button.style.transform = `translate(${x * 0.1}px, ${y * 0.1}px)`;
        });
        
        button.addEventListener('mouseleave', () => {
            button.style.transform = 'translate(0px, 0px)';
        });
    });
});

// Scroll Progress Indicator
document.addEventListener('DOMContentLoaded', () => {
    const progressBar = document.createElement('div');
    progressBar.className = 'scroll-progress';
    progressBar.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 0%;
        height: 4px;
        background: linear-gradient(90deg, var(--accent-color), var(--gold));
        z-index: 10001;
        transition: width 0.1s ease;
    `;
    document.body.appendChild(progressBar);
    
    window.addEventListener('scroll', () => {
        const scrolled = (window.pageYOffset / (document.documentElement.scrollHeight - window.innerHeight)) * 100;
        progressBar.style.width = scrolled + '%';
    });
});

// Dynamic Background Color Change on Scroll
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const rate = scrolled * -0.5;
    const sections = document.querySelectorAll('section');
    
    sections.forEach((section, index) => {
        const rect = section.getBoundingClientRect();
        if (rect.top <= window.innerHeight / 2 && rect.bottom >= window.innerHeight / 2) {
            const colors = [
                'linear-gradient(135deg, #FFF8F3 0%, #FFFFFF 100%)',
                'linear-gradient(135deg, #FFFFFF 0%, #FFF8F3 100%)',
                'linear-gradient(135deg, #FFF8F3 0%, #FFFFFF 100%)',
                'linear-gradient(135deg, #8B4513 0%, #D2691E 100%)'
            ];
            document.body.style.background = colors[index % colors.length];
        }
    });
});

// Tooltip System for Float Elements
document.addEventListener('DOMContentLoaded', () => {
    const floatElements = document.querySelectorAll('.float-element[data-tooltip]');
    
    floatElements.forEach(element => {
        element.addEventListener('mouseenter', (e) => {
            const tooltip = document.createElement('div');
            tooltip.className = 'custom-tooltip';
            tooltip.textContent = e.target.dataset.tooltip;
            tooltip.style.cssText = `
                position: absolute;
                background: var(--text-dark);
                color: white;
                padding: 8px 12px;
                border-radius: 6px;
                font-size: 12px;
                white-space: nowrap;
                z-index: 10000;
                bottom: 120%;
                left: 50%;
                transform: translateX(-50%);
                opacity: 0;
                transition: opacity 0.3s ease;
                pointer-events: none;
            `;
            
            // Add arrow
            const arrow = document.createElement('div');
            arrow.style.cssText = `
                position: absolute;
                top: 100%;
                left: 50%;
                transform: translateX(-50%);
                width: 0;
                height: 0;
                border-left: 5px solid transparent;
                border-right: 5px solid transparent;
                border-top: 5px solid var(--text-dark);
            `;
            tooltip.appendChild(arrow);
            
            element.style.position = 'relative';
            element.appendChild(tooltip);
            
            setTimeout(() => {
                tooltip.style.opacity = '1';
            }, 10);
        });
        
        element.addEventListener('mouseleave', () => {
            const tooltip = element.querySelector('.custom-tooltip');
            if (tooltip) {
                tooltip.style.opacity = '0';
                setTimeout(() => tooltip.remove(), 300);
            }
        });
    });
});

// Performance Optimization: Throttle scroll events
function throttle(func, wait) {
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

// Apply throttling to scroll events
const throttledScrollHandler = throttle(() => {
    // Existing scroll handlers here
}, 16); // ~60fps

window.addEventListener('scroll', throttledScrollHandler);

console.log('🎉 Filipino Umami Enhanced Landing Page Loaded with Advanced Animations! 🇵🇭✨');