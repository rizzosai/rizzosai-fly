// AI Money Blog JavaScript
document.addEventListener('DOMContentLoaded', function() {
    
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Email capture form handling
    const emailForms = document.querySelectorAll('.email-capture-form');
    emailForms.forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const email = this.querySelector('input[type="email"]').value;
            const button = this.querySelector('button');
            const originalText = button.textContent;
            
            // Show loading state
            button.textContent = 'Sending...';
            button.disabled = true;
            
            // Simulate API call (replace with actual ConvertKit integration)
            setTimeout(() => {
                // Success state
                button.textContent = 'Success! Check Your Email';
                button.style.background = 'var(--success-color)';
                
                // Track conversion event
                if (typeof gtag !== 'undefined') {
                    gtag('event', 'generate_lead', {
                        'currency': 'USD',
                        'value': 97.00
                    });
                }
                
                // Reset after 3 seconds
                setTimeout(() => {
                    button.textContent = originalText;
                    button.disabled = false;
                    button.style.background = '';
                    this.reset();
                }, 3000);
                
            }, 2000);
        });
    });

    // Counter animation for income amounts
    function animateCounter(element, target, duration = 2000) {
        const start = 0;
        const increment = target / (duration / 16);
        let current = start;
        
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                element.textContent = '$' + target.toLocaleString();
                clearInterval(timer);
            } else {
                element.textContent = '$' + Math.floor(current).toLocaleString();
            }
        }, 16);
    }

    // Trigger counter animations when elements come into view
    const observerOptions = {
        threshold: 0.5,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const element = entry.target;
                
                if (element.classList.contains('income-amount')) {
                    const amount = parseInt(element.dataset.amount || '0');
                    if (amount > 0) {
                        animateCounter(element, amount);
                    }
                }
                
                if (element.classList.contains('result-amount')) {
                    const amount = parseInt(element.dataset.amount || '0');
                    if (amount > 0) {
                        animateCounter(element, amount);
                    }
                }
                
                // Add entrance animation
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
                
                observer.unobserve(element);
            }
        });
    }, observerOptions);

    // Observe all income amounts and result amounts
    document.querySelectorAll('.income-amount, .result-amount, .strategy-card, .result-card').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });

    // Add urgency timer for training section
    const urgencyTimer = document.getElementById('urgency-timer');
    if (urgencyTimer) {
        let timeLeft = 24 * 60 * 60; // 24 hours in seconds
        
        function updateTimer() {
            const hours = Math.floor(timeLeft / 3600);
            const minutes = Math.floor((timeLeft % 3600) / 60);
            const seconds = timeLeft % 60;
            
            urgencyTimer.textContent = `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
            
            if (timeLeft > 0) {
                timeLeft--;
                setTimeout(updateTimer, 1000);
            }
        }
        
        updateTimer();
    }

    // Video placeholder click handler
    const videoPlaceholders = document.querySelectorAll('.video-placeholder');
    videoPlaceholders.forEach(placeholder => {
        placeholder.addEventListener('click', function() {
            // Replace with actual video embed or modal
            const videoModal = document.createElement('div');
            videoModal.innerHTML = `
                <div style="position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.9); z-index: 10000; display: flex; align-items: center; justify-content: center;" onclick="this.remove()">
                    <div style="position: relative; width: 90%; max-width: 800px;">
                        <iframe width="100%" height="450" src="https://www.youtube.com/embed/dQw4w9WgXcQ" frameborder="0" allow="autoplay; encrypted-media" allowfullscreen></iframe>
                        <button onclick="this.parentElement.parentElement.remove()" style="position: absolute; top: -40px; right: 0; background: white; border: none; padding: 10px; border-radius: 50%; cursor: pointer;">✕</button>
                    </div>
                </div>
            `;
            document.body.appendChild(videoModal);
        });
    });

    // Mobile menu toggle
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navMenu = document.querySelector('.nav-menu');
    
    if (mobileMenuBtn && navMenu) {
        mobileMenuBtn.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            this.classList.toggle('active');
        });
    }

    // Sticky header on scroll
    const header = document.querySelector('.header');
    let lastScrollTop = 0;
    
    window.addEventListener('scroll', function() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        if (scrollTop > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
        
        // Hide header on scroll down, show on scroll up
        if (scrollTop > lastScrollTop && scrollTop > 500) {
            header.style.transform = 'translateY(-100%)';
        } else {
            header.style.transform = 'translateY(0)';
        }
        
        lastScrollTop = scrollTop;
    });

    // Social proof notifications (fake but effective)
    const socialProofMessages = [
        "Sarah from Dallas just downloaded the AI Profit Blueprint!",
        "Mike from NYC earned his first $500 with AI this week!",
        "Jessica from Miami just joined the training program!",
        "David from Phoenix made $2,300 this month with AI!",
        "Rachel from Seattle just started her AI income stream!"
    ];

    let proofIndex = 0;
    
    function showSocialProof() {
        const notification = document.createElement('div');
        notification.innerHTML = `
            <div style="position: fixed; bottom: 20px; left: 20px; background: white; padding: 15px 20px; border-radius: 10px; box-shadow: 0 4px 20px rgba(0,0,0,0.1); border-left: 4px solid var(--success-color); z-index: 1000; max-width: 300px; transform: translateX(-400px); transition: transform 0.3s ease;">
                <div style="display: flex; align-items: center; gap: 10px;">
                    <div style="width: 8px; height: 8px; background: var(--success-color); border-radius: 50%; animation: pulse 1.5s infinite;"></div>
                    <span style="font-size: 0.9rem; color: var(--text-dark);">${socialProofMessages[proofIndex]}</span>
                </div>
            </div>
        `;
        
        document.body.appendChild(notification);
        
        // Animate in
        setTimeout(() => {
            notification.firstElementChild.style.transform = 'translateX(0)';
        }, 100);
        
        // Animate out and remove
        setTimeout(() => {
            notification.firstElementChild.style.transform = 'translateX(-400px)';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.remove();
                }
            }, 300);
        }, 4000);
        
        proofIndex = (proofIndex + 1) % socialProofMessages.length;
    }

    // Show social proof every 15 seconds after page load
    setTimeout(() => {
        showSocialProof();
        setInterval(showSocialProof, 15000);
    }, 5000);

    // Add CSS for pulse animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes pulse {
            0% { opacity: 1; }
            50% { opacity: 0.5; }
            100% { opacity: 1; }
        }
        
        .header.scrolled {
            background: rgba(255, 255, 255, 0.95);
            backdrop-filter: blur(10px);
            box-shadow: 0 2px 20px rgba(0, 0, 0, 0.1);
        }
        
        .header {
            transition: all 0.3s ease;
        }
        
        @media (max-width: 768px) {
            .nav-menu {
                position: fixed;
                top: 70px;
                left: -100%;
                width: 100%;
                height: calc(100vh - 70px);
                background: white;
                flex-direction: column;
                justify-content: flex-start;
                align-items: center;
                padding-top: 2rem;
                transition: left 0.3s ease;
                box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
            }
            
            .nav-menu.active {
                left: 0;
            }
            
            .mobile-menu-btn {
                display: flex;
                flex-direction: column;
                gap: 4px;
                cursor: pointer;
                padding: 5px;
            }
            
            .mobile-menu-btn span {
                width: 25px;
                height: 3px;
                background: var(--text-dark);
                transition: 0.3s;
            }
            
            .mobile-menu-btn.active span:nth-child(1) {
                transform: rotate(45deg) translate(5px, 5px);
            }
            
            .mobile-menu-btn.active span:nth-child(2) {
                opacity: 0;
            }
            
            .mobile-menu-btn.active span:nth-child(3) {
                transform: rotate(-45deg) translate(7px, -6px);
            }
        }
    `;
    document.head.appendChild(style);
});