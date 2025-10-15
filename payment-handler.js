// Stripe Payment Processing Backend
// Save this as payment-handler.js and deploy to a server (Vercel, Netlify, etc.)

const stripe = require('stripe')('sk_live_YOUR_SECRET_KEY_HERE'); // Replace with your actual Stripe secret key

// Product configuration
const products = {
    'price_1Secret97': {
        name: '1 Money-Making Secret',
        price: 9700, // $97.00 in cents
        description: 'One complete method to make money overnight'
    },
    'price_2Secrets149': {
        name: '2 Money-Making Secrets',
        price: 14900, // $149.00 in cents
        description: 'Two proven methods for serious implementers'
    },
    'price_3Secrets190': {
        name: '3 Money-Making Secrets',
        price: 19000, // $190.00 in cents
        description: 'Three methods with scaling strategies'
    },
    'price_5Secrets295': {
        name: '5 Money-Making Secrets',
        price: 29500, // $295.00 in cents
        description: 'Five methods with advanced automation'
    },
    'price_CompleteBundle495': {
        name: 'Complete Money-Making Bundle',
        price: 49500, // $495.00 in cents
        description: 'Everything - All methods plus personal mentorship'
    }
};

// Create checkout session endpoint
export default async function handler(req, res) {
    if (req.method === 'POST') {
        try {
            const { price_id, product_name } = req.body;
            
            if (!products[price_id]) {
                return res.status(400).json({ error: 'Invalid product' });
            }
            
            const product = products[price_id];
            
            const session = await stripe.checkout.sessions.create({
                payment_method_types: ['card'],
                line_items: [{
                    price_data: {
                        currency: 'usd',
                        product_data: {
                            name: product.name,
                            description: product.description,
                        },
                        unit_amount: product.price,
                    },
                    quantity: 1,
                }],
                mode: 'payment',
                success_url: `${req.headers.origin}/success?session_id={CHECKOUT_SESSION_ID}`,
                cancel_url: `${req.headers.origin}/cancel`,
                metadata: {
                    product_id: price_id,
                    customer_email: req.body.email || 'not-provided'
                },
                customer_email: req.body.email,
                billing_address_collection: 'required',
            });
            
            res.json({ id: session.id });
        } catch (err) {
            console.error('Stripe error:', err);
            res.status(500).json({ error: 'Payment processing failed' });
        }
    } else {
        res.setHeader('Allow', 'POST');
        res.status(405).end('Method Not Allowed');
    }
}

// Webhook handler for successful payments
export const webhookHandler = async (req, res) => {
    const sig = req.headers['stripe-signature'];
    let event;

    try {
        event = stripe.webhooks.constructEvent(req.body, sig, 'whsec_YOUR_WEBHOOK_SECRET');
    } catch (err) {
        console.log(`Webhook signature verification failed.`, err.message);
        return res.status(400).send(`Webhook Error: ${err.message}`);
    }

    if (event.type === 'checkout.session.completed') {
        const session = event.data.object;
        
        // Handle successful payment
        console.log('Payment successful for session:', session.id);
        
        // Here you would:
        // 1. Send the purchased content to the customer
        // 2. Add them to your email list
        // 3. Grant access to private communities
        // 4. Send welcome emails
        
        await handleSuccessfulPayment(session);
    }

    res.json({ received: true });
};

async function handleSuccessfulPayment(session) {
    // Add your logic here to deliver the product
    // For example:
    // - Send email with download links
    // - Add customer to database
    // - Grant access to private content
    // - Add to ConvertKit or other email service
    
    console.log('Processing successful payment for:', session.customer_email);
    console.log('Product purchased:', session.metadata.product_id);
}