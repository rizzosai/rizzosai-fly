# Stripe Payment Setup Guide for Rizzo's Riches

## Quick Setup Instructions

### Step 1: Get Your Stripe Keys
1. Go to https://dashboard.stripe.com/apikeys
2. Copy your Publishable key (starts with `pk_live_` or `pk_test_`)
3. Copy your Secret key (starts with `sk_live_` or `sk_test_`)

### Step 2: Update the HTML
Replace `pk_live_51234567890_YOUR_PUBLISHABLE_KEY_HERE` in index.html with your actual publishable key.

### Step 3: Easy Option - Use Stripe Payment Links
1. Go to https://dashboard.stripe.com/payment-links
2. Create payment links for each product:
   - **1 Secret**: $97
   - **2 Secrets**: $149  
   - **3 Secrets**: $190
   - **5 Secrets**: $295
   - **Complete Bundle**: $495

3. Update the `paymentLinks` object in the HTML with your actual links.

### Step 4: Set Up Webhooks (Optional but Recommended)
1. Go to https://dashboard.stripe.com/webhooks
2. Add endpoint: `https://yourdomain.com/webhook`
3. Select events: `checkout.session.completed`
4. Use the webhook to automatically deliver products

## Environment Variables (.env file)
Create a `.env` file with:

```
STRIPE_PUBLISHABLE_KEY=pk_live_your_publishable_key_here
STRIPE_SECRET_KEY=sk_live_your_secret_key_here
STRIPE_WEBHOOK_SECRET=whsec_your_webhook_secret_here
```

## Product Delivery Options

### Option 1: Manual (Easiest)
- Check Stripe dashboard daily
- Email customers their purchases manually
- Use a simple spreadsheet to track orders

### Option 2: Automated (Recommended)
- Use Zapier to connect Stripe to your email service
- Automatically send welcome emails with download links
- Add customers to ConvertKit/Mailchimp automatically

### Option 3: Full Custom (Advanced)
- Deploy the payment-handler.js to Vercel/Netlify
- Set up automatic product delivery
- Integrate with your membership site

## Important Notes

⚠️ **Security**: Never expose your secret key in frontend code
⚠️ **Testing**: Use test keys (pk_test_, sk_test_) before going live
⚠️ **Compliance**: Ensure you comply with local tax and business laws
⚠️ **Support**: Have a plan to handle customer support requests

## Quick Start (Easiest Method)

1. Create Stripe Payment Links for all 5 products
2. Replace the payment URLs in the HTML
3. Test with small amounts first
4. Monitor your Stripe dashboard for orders
5. Manually fulfill orders until you automate

## Customer Support Template

"Hi [Customer Name],

Thank you for your purchase! Here are your money-making secrets:

[Insert download links or content here]

If you have any questions, reply to this email.

Best regards,
Rizzo"