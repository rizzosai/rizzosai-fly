// RizzosAI Stripe Payment Integration
// This file handles all payment processing for RizzosAI.com

class RizzosAIPayments {
    constructor(stripePublicKey) {
        this.stripe = Stripe(stripePublicKey);
        this.priceId = 'price_1234567890'; // Replace with your actual Stripe price ID
        this.setupEventListeners();
    }
    
    setupEventListeners() {
        // Payment button event listeners
        document.addEventListener('DOMContentLoaded', () => {
            const paymentBanner = document.querySelector('.payment-banner');
            if (paymentBanner) {
                paymentBanner.addEventListener('click', () => this.openPaymentModal());
            }
        });
    }
    
    openPaymentModal() {
        const modal = document.getElementById('paymentModal');
        if (modal) {
            modal.classList.add('show');
            this.trackEvent('payment_modal_opened');
        }
    }
    
    closePaymentModal() {
        const modal = document.getElementById('paymentModal');
        if (modal) {
            modal.classList.remove('show');
        }
    }
    
    async createCheckoutSession() {
        try {
            const response = await fetch('/api/create-checkout-session', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    priceId: this.priceId,
                    successUrl: `${window.location.origin}/success`,
                    cancelUrl: `${window.location.origin}/cancel`,
                    customerEmail: this.getCustomerEmail(),
                    metadata: {
                        product: 'RizzosAI Pro',
                        version: '1.0'
                    }
                })
            });
            
            const session = await response.json();
            return session;
            
        } catch (error) {
            console.error('Error creating checkout session:', error);
            throw error;
        }
    }
    
    async initiatePayment() {
        try {
            this.showLoadingState();
            
            const session = await this.createCheckoutSession();
            
            const result = await this.stripe.redirectToCheckout({
                sessionId: session.id
            });
            
            if (result.error) {
                this.showError(result.error.message);
            }
            
        } catch (error) {
            this.showError('Payment failed. Please try again.');
            console.error('Payment error:', error);
        } finally {
            this.hideLoadingState();
        }
    }
    
    showLoadingState() {
        const button = document.querySelector('.stripe-button');
        if (button) {
            button.disabled = true;
            button.innerHTML = '🔄 Processing...';
        }
    }
    
    hideLoadingState() {
        const button = document.querySelector('.stripe-button');
        if (button) {
            button.disabled = false;
            button.innerHTML = '💳 Pay with Stripe (Card/PayPal)';
        }
    }
    
    showError(message) {
        // Create error toast
        const toast = document.createElement('div');
        toast.style.cssText = `
            position: fixed;
            top: 20px;
            left: 50%;
            transform: translateX(-50%);
            background: #ef4444;
            color: white;
            padding: 15px 25px;
            border-radius: 10px;
            z-index: 2000;
            animation: slideDown 0.3s ease;
        `;
        toast.innerHTML = `❌ ${message}`;
        document.body.appendChild(toast);
        
        setTimeout(() => {
            toast.remove();
        }, 5000);
    }
    
    getCustomerEmail() {
        // Try to get email from various sources
        const urlParams = new URLSearchParams(window.location.search);
        return urlParams.get('email') || localStorage.getItem('userEmail') || '';
    }
    
    trackEvent(eventName, properties = {}) {
        // Google Analytics tracking
        if (typeof gtag !== 'undefined') {
            gtag('event', eventName, {
                event_category: 'payment',
                ...properties
            });
        }
        
        // Facebook Pixel tracking
        if (typeof fbq !== 'undefined') {
            fbq('track', eventName, properties);
        }
        
        // Custom analytics
        console.log(`RizzosAI Event: ${eventName}`, properties);
    }
}

// Initialize payments when Stripe is loaded
document.addEventListener('DOMContentLoaded', () => {
    if (typeof Stripe !== 'undefined') {
        window.rizzosAIPayments = new RizzosAIPayments('pk_test_YOUR_STRIPE_PUBLISHABLE_KEY');
    }
});

// Export for module systems
if (typeof module !== 'undefined' && module.exports) {
    module.exports = RizzosAIPayments;
}