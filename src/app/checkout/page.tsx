'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { loadStripe } from '@stripe/stripe-js';
import { Elements } from '@stripe/react-stripe-js';
import CheckoutForm from '../../components/CheckoutForm';
import { useSearchParams } from 'next/navigation';

// Make sure to call loadStripe outside of a component’s render to avoid
// recreating the Stripe object on every render.
const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY as string);

function CheckoutContent() {
    const searchParams = useSearchParams();
    const priceParam = searchParams.get('price');
    const nameParam = searchParams.get('name');

    const amount = priceParam ? parseInt(priceParam, 10) : 2000;
    const productName = nameParam ? decodeURIComponent(nameParam) : 'Premium Product';

    const [clientSecret, setClientSecret] = useState('');
    const [errorMessage, setErrorMessage] = useState('');

    useEffect(() => {
        // Create PaymentIntent as soon as the page loads
        fetch('/api/create-payment-intent', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ amount }),
        })
            .then((res) => res.json())
            .then((data) => {
                if (data.error) {
                    setErrorMessage(data.error);
                } else {
                    setClientSecret(data.clientSecret);
                }
            })
            .catch((err) => setErrorMessage('Failed to load checkout protocols.'));
    }, [amount]);

    const appearance: any = {
        theme: 'night',
        variables: {
            colorPrimary: '#6366f1',
            colorBackground: '#1e293b',
            colorText: '#e2e8f0',
            colorDanger: '#ef4444',
            fontFamily: 'Inter, system-ui, sans-serif',
            spacingUnit: '4px',
            borderRadius: '8px',
        },
    };
    const options = {
        clientSecret,
        appearance,
    };

    return (
        <div className="container" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh' }}>
            <div className="card" style={{ width: '100%', maxWidth: '500px' }}>
                <h1 style={{ marginBottom: '0.5rem', textAlign: 'center' }}>Secure Checkout</h1>
                <div style={{ marginBottom: '1.5rem', textAlign: 'center', color: '#94a3b8' }}>
                    Purchasing: <span style={{ color: '#fff', fontWeight: '500' }}>{productName}</span>
                </div>
                <div style={{ marginBottom: '2rem', textAlign: 'center', fontSize: '2rem', fontWeight: 'bold' }}>
                    ${(amount / 100).toFixed(2)}
                </div>

                {clientSecret && (
                    <Elements options={options} stripe={stripePromise}>
                        <CheckoutForm />
                    </Elements>
                )}
                {errorMessage && (
                    <div style={{ padding: '1rem', background: 'rgba(239, 68, 68, 0.1)', border: '1px solid #ef4444', borderRadius: '8px', color: '#ef4444', textAlign: 'center' }}>
                        Error: {errorMessage}
                    </div>
                )}

                {!clientSecret && !errorMessage && (
                    <div style={{ textAlign: 'center' }}>Loading payment details...</div>
                )}
            </div>
        </div>
    );
}

export default function CheckoutPage() {
    return (
        <Suspense fallback={<div className="container" style={{ textAlign: 'center', padding: '4rem' }}>Loading checkout...</div>}>
            <CheckoutContent />
        </Suspense>
    );
}
