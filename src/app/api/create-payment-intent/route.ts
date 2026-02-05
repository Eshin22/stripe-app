import { NextResponse } from 'next/server';
import Stripe from 'stripe';

const stripe = process.env.STRIPE_SECRET_KEY
    ? new Stripe(process.env.STRIPE_SECRET_KEY.trim(), {
        apiVersion: '2023-10-16' as any,
    })
    : null;

export async function POST(request: Request) {
    try {
        if (!stripe) {
            console.error('------- Error: Stripe Secret Key is missing in .env.local -------');
            return NextResponse.json(
                { error: 'Stripe Secret Key is missing' },
                { status: 500 }
            );
        }

        if (process.env.STRIPE_SECRET_KEY?.includes('PLACEHOLDER')) {
            console.error('------- Error: You are using placeholder keys in .env.local. Please replace them with actual Stripe keys. -------');
            return NextResponse.json(
                { error: 'Invalid API Configuration: You are still using placeholder keys. Please check .env.local' },
                { status: 500 }
            );
        }

        const { amount } = await request.json();

        const paymentIntent = await stripe.paymentIntents.create({
            amount: amount || 2000, // Default to $20.00 if not specified
            currency: 'usd',
            automatic_payment_methods: {
                enabled: true,
            },
        });

        return NextResponse.json({ clientSecret: paymentIntent.client_secret });
    } catch (error: any) {
        console.error('Internal Error:', error);
        return NextResponse.json(
            { error: `Internal Server Error: ${error.message}` },
            { status: 500 }
        );
    }
}
