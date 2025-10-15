// Dashboard JavaScript
class DashboardManager {
    constructor() {
        this.currentPage = 'dashboard';
        this.init();
    }

    init() {
        this.setupNavigation();
        this.setupCharts();
        this.setupModal();
        this.setupMobileMenu();
        this.loadData();
    }

    setupNavigation() {
        const navItems = document.querySelectorAll('.nav-item');
        const pages = document.querySelectorAll('.page');
        const pageTitle = document.querySelector('.page-title');

        navItems.forEach(item => {
            item.addEventListener('click', (e) => {
                e.preventDefault();
                
                // Remove active class from all nav items and pages
                navItems.forEach(nav => nav.classList.remove('active'));
                pages.forEach(page => page.classList.remove('active'));
                
                // Add active class to clicked item
                item.classList.add('active');
                
                // Show corresponding page
                const pageId = item.getAttribute('data-page');
                const targetPage = document.getElementById(pageId);
                if (targetPage) {
                    targetPage.classList.add('active');
                    pageTitle.textContent = item.textContent.trim();
                }
                
                this.currentPage = pageId;
            });
        });
    }

    setupCharts() {
        // Revenue Chart
        const revenueCtx = document.getElementById('revenueChart');
        if (revenueCtx) {
            new Chart(revenueCtx, {
                type: 'line',
                data: {
                    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep'],
                    datasets: [{
                        label: 'Revenue ($)',
                        data: [850, 1200, 1800, 2100, 2800, 3200, 2900, 3100, 3247],
                        borderColor: '#2563eb',
                        backgroundColor: 'rgba(37, 99, 235, 0.1)',
                        tension: 0.4,
                        fill: true
                    }]
                },
                options: {
                    responsive: true,
                    plugins: {
                        legend: {
                            display: false
                        }
                    },
                    scales: {
                        y: {
                            beginAtZero: true,
                            ticks: {
                                callback: function(value) {
                                    return '$' + value;
                                }
                            }
                        }
                    }
                }
            });
        }

        // Traffic Sources Chart
        const trafficCtx = document.getElementById('trafficChart');
        if (trafficCtx) {
            new Chart(trafficCtx, {
                type: 'doughnut',
                data: {
                    labels: ['Google Search', 'Social Media', 'Direct', 'Email', 'Other'],
                    datasets: [{
                        data: [45, 25, 15, 10, 5],
                        backgroundColor: [
                            '#2563eb',
                            '#10b981',
                            '#f59e0b',
                            '#ef4444',
                            '#8b5cf6'
                        ]
                    }]
                },
                options: {
                    responsive: true,
                    plugins: {
                        legend: {
                            position: 'bottom'
                        }
                    }
                }
            });
        }
    }

    setupModal() {
        const modal = document.getElementById('modal');
        const closeBtn = document.querySelector('.close');

        closeBtn.addEventListener('click', () => {
            modal.style.display = 'none';
        });

        window.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.style.display = 'none';
            }
        });
    }

    setupMobileMenu() {
        const menuToggle = document.querySelector('.menu-toggle');
        const sidebar = document.querySelector('.sidebar');

        if (menuToggle) {
            menuToggle.addEventListener('click', () => {
                sidebar.classList.toggle('open');
            });
        }
    }

    loadData() {
        // Simulate loading data
        this.updateStats();
        this.loadRecentActivity();
    }

    updateStats() {
        // This would typically fetch from an API
        const stats = {
            revenue: '$3,247',
            sales: '127',
            subscribers: '1,834',
            views: '12,456'
        };

        // Update stat cards (this is just demo data)
        console.log('Stats updated:', stats);
    }

    loadRecentActivity() {
        // This would typically fetch from an API
        const activities = [
            {
                type: 'payment',
                title: 'New Payment Received',
                description: '$97 - AI Course Purchase',
                time: '2 minutes ago',
                icon: 'fas fa-dollar-sign'
            },
            {
                type: 'subscriber',
                title: 'New Subscriber',
                description: 'john.doe@email.com joined newsletter',
                time: '15 minutes ago',
                icon: 'fas fa-user-plus'
            }
        ];

        console.log('Recent activity loaded:', activities);
    }
}

// Quick Action Functions
function showQuickPayment() {
    const modal = document.getElementById('modal');
    const modalBody = document.getElementById('modal-body');
    
    modalBody.innerHTML = `
        <h3>Create Quick Payment Link</h3>
        <form id="paymentForm">
            <div class="form-group">
                <label>Product Name:</label>
                <input type="text" id="productName" placeholder="AI Course Bundle" required>
            </div>
            <div class="form-group">
                <label>Price ($):</label>
                <input type="number" id="productPrice" placeholder="97" required>
            </div>
            <div class="form-group">
                <label>Description:</label>
                <textarea id="productDesc" placeholder="Complete AI money-making course..."></textarea>
            </div>
            <div class="form-actions">
                <button type="button" class="btn btn-secondary" onclick="closeModal()">Cancel</button>
                <button type="submit" class="btn btn-primary">Create Link</button>
            </div>
        </form>
    `;
    
    modal.style.display = 'block';
    
    document.getElementById('paymentForm').addEventListener('submit', (e) => {
        e.preventDefault();
        const productName = document.getElementById('productName').value;
        const productPrice = document.getElementById('productPrice').value;
        
        // Generate payment link (this would integrate with Stripe/PayPal)
        const paymentLink = `https://pay.rizzosgadgets.com/${productName.toLowerCase().replace(/\s+/g, '-')}`;
        
        alert(`Payment link created: ${paymentLink}`);
        closeModal();
    });
}

function showEmailComposer() {
    const modal = document.getElementById('modal');
    const modalBody = document.getElementById('modal-body');
    
    modalBody.innerHTML = `
        <h3>Send Email Blast</h3>
        <form id="emailForm">
            <div class="form-group">
                <label>Email List:</label>
                <select id="emailList" required>
                    <option value="">Select list...</option>
                    <option value="newsletter">AI Money-Making Newsletter (1,456)</option>
                    <option value="buyers">Course Buyers (287)</option>
                    <option value="free">Free Resource Downloads (91)</option>
                </select>
            </div>
            <div class="form-group">
                <label>Subject Line:</label>
                <input type="text" id="emailSubject" placeholder="New AI Strategy Making Me $500/Day" required>
            </div>
            <div class="form-group">
                <label>Email Content:</label>
                <textarea id="emailContent" rows="8" placeholder="Hey [NAME], I just discovered..."></textarea>
            </div>
            <div class="form-actions">
                <button type="button" class="btn btn-secondary" onclick="closeModal()">Cancel</button>
                <button type="submit" class="btn btn-primary">Send Email</button>
            </div>
        </form>
    `;
    
    modal.style.display = 'block';
    
    document.getElementById('emailForm').addEventListener('submit', (e) => {
        e.preventDefault();
        const emailList = document.getElementById('emailList').value;
        const emailSubject = document.getElementById('emailSubject').value;
        
        // Send email (this would integrate with email service)
        alert(`Email "${emailSubject}" scheduled to send to ${emailList} list!`);
        closeModal();
    });
}

function showProductCreator() {
    const modal = document.getElementById('modal');
    const modalBody = document.getElementById('modal-body');
    
    modalBody.innerHTML = `
        <h3>Create New Product</h3>
        <form id="productForm">
            <div class="form-group">
                <label>Product Type:</label>
                <select id="productType" required>
                    <option value="">Select type...</option>
                    <option value="course">Online Course</option>
                    <option value="ebook">E-book</option>
                    <option value="templates">Templates</option>
                    <option value="consulting">Consulting Session</option>
                </select>
            </div>
            <div class="form-group">
                <label>Product Name:</label>
                <input type="text" id="newProductName" placeholder="Advanced AI Strategies Course" required>
            </div>
            <div class="form-group">
                <label>Price ($):</label>
                <input type="number" id="newProductPrice" placeholder="197" required>
            </div>
            <div class="form-group">
                <label>Description:</label>
                <textarea id="newProductDesc" rows="4" placeholder="Comprehensive guide to..."></textarea>
            </div>
            <div class="form-actions">
                <button type="button" class="btn btn-secondary" onclick="closeModal()">Cancel</button>
                <button type="submit" class="btn btn-primary">Create Product</button>
            </div>
        </form>
    `;
    
    modal.style.display = 'block';
    
    document.getElementById('productForm').addEventListener('submit', (e) => {
        e.preventDefault();
        const productName = document.getElementById('newProductName').value;
        const productPrice = document.getElementById('newProductPrice').value;
        
        // Create product (this would integrate with your system)
        alert(`Product "${productName}" created successfully! Price: $${productPrice}`);
        closeModal();
    });
}

function closeModal() {
    document.getElementById('modal').style.display = 'none';
}

// Add form styling
const formStyles = `
    <style>
        .form-group {
            margin-bottom: 1rem;
        }
        .form-group label {
            display: block;
            margin-bottom: 0.5rem;
            font-weight: 500;
        }
        .form-group input,
        .form-group select,
        .form-group textarea {
            width: 100%;
            padding: 0.75rem;
            border: 1px solid #d1d5db;
            border-radius: 0.375rem;
            font-size: 0.875rem;
        }
        .form-group input:focus,
        .form-group select:focus,
        .form-group textarea:focus {
            outline: none;
            border-color: #2563eb;
            box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.1);
        }
        .form-actions {
            display: flex;
            gap: 1rem;
            justify-content: flex-end;
            margin-top: 1.5rem;
        }
    </style>
`;
document.head.insertAdjacentHTML('beforeend', formStyles);

// Payment Integration Functions
class PaymentManager {
    constructor() {
        this.stripeKey = 'pk_test_your_stripe_key'; // Replace with actual key
        this.paypalClientId = 'your_paypal_client_id'; // Replace with actual ID
    }

    createStripePayment(productName, amount, description) {
        // This would integrate with Stripe API
        return `https://checkout.stripe.com/pay/cs_test_${Math.random().toString(36).substr(2, 9)}`;
    }

    createPayPalPayment(productName, amount, description) {
        // This would integrate with PayPal API
        return `https://www.paypal.com/checkoutnow?token=${Math.random().toString(36).substr(2, 9)}`;
    }

    trackPayment(paymentId, amount, productName) {
        // Track payment for analytics
        console.log('Payment tracked:', { paymentId, amount, productName });
    }
}

// Email Marketing Integration
class EmailManager {
    constructor() {
        this.apiKey = 'your_email_service_api_key'; // ConvertKit, Mailchimp, etc.
    }

    sendEmail(listId, subject, content) {
        // This would integrate with your email service
        console.log('Email sent:', { listId, subject, content });
        return Promise.resolve({ success: true, emailsSent: 1234 });
    }

    addSubscriber(email, listId, tags = []) {
        // Add subscriber to email list
        console.log('Subscriber added:', { email, listId, tags });
        return Promise.resolve({ success: true, subscriberId: Math.random().toString(36) });
    }
}

// Analytics Tracking
class AnalyticsManager {
    constructor() {
        this.googleAnalyticsId = 'UA-XXXXXXXXX-X'; // Replace with your GA ID
    }

    trackEvent(category, action, label, value) {
        // Track custom events
        if (typeof gtag !== 'undefined') {
            gtag('event', action, {
                event_category: category,
                event_label: label,
                value: value
            });
        }
        console.log('Event tracked:', { category, action, label, value });
    }

    trackRevenue(amount, transactionId, productName) {
        // Track revenue events
        this.trackEvent('ecommerce', 'purchase', productName, amount);
        console.log('Revenue tracked:', { amount, transactionId, productName });
    }
}

// Initialize Dashboard
document.addEventListener('DOMContentLoaded', () => {
    const dashboard = new DashboardManager();
    const paymentManager = new PaymentManager();
    const emailManager = new EmailManager();
    const analyticsManager = new AnalyticsManager();

    // Make managers globally available
    window.dashboard = dashboard;
    window.paymentManager = paymentManager;
    window.emailManager = emailManager;
    window.analyticsManager = analyticsManager;

    console.log('Dashboard initialized successfully!');
});

// Real-time updates simulation
setInterval(() => {
    // Simulate real-time updates (in production, this would be WebSocket or SSE)
    const notifications = document.querySelector('.notification-count');
    if (notifications && Math.random() > 0.7) {
        const currentCount = parseInt(notifications.textContent);
        notifications.textContent = currentCount + 1;
    }
}, 30000); // Update every 30 seconds