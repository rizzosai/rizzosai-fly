// 🔥 RizzosAI Configuration File
// Replace these with your actual API keys

const CONFIG = {
    // Stripe Configuration
    stripe: {
        publishableKey: 'YOUR_STRIPE_PUBLISHABLE_KEY_HERE', // pk_test_... or pk_live_...
        // Create these price IDs in your Stripe Dashboard
        priceIds: {
            bronze: 'price_bronze_100',     // $100 tier
            gold: 'price_gold_150',         // $150 tier  
            platinum: 'price_platinum_200', // $200 tier
            ultimate: 'price_ultimate_500'  // $500 tier
        }
    },
    
    // Google AdSense Configuration
    adsense: {
        publisherId: 'ca-pub-YOUR_PUBLISHER_ID', // ca-pub-1234567890123456
        adSlots: {
            banner: 'YOUR_BANNER_AD_SLOT_ID',   // 1234567890
            square: 'YOUR_SQUARE_AD_SLOT_ID'    // 0987654321
        }
    },
    
    // Analytics Configuration
    analytics: {
        googleAnalyticsId: 'GA_MEASUREMENT_ID', // G-XXXXXXXXXX
        facebookPixelId: 'FB_PIXEL_ID'          // 123456789012345
    },
    
    // App Configuration
    app: {
        name: 'RizzosAI',
        domain: 'rizzosai.com',
        supportEmail: 'support@rizzosai.com',
        version: '1.0.0'
    }
};

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = CONFIG;
}