'use client';

import Link from 'next/link';

const products = [
    {
        id: 'starter',
        name: 'Starter Plan',
        price: 1000, // in cents
        description: 'Perfect for hobbyists and personal projects.',
        features: ['1 Project', 'Basic Analytics', 'Community Support'],
        color: '#10b981'
    },
    {
        id: 'pro',
        name: 'Pro Plan',
        popular: true,
        price: 3000, // in cents
        description: 'For professionals who need more power.',
        features: ['Unlimited Projects', 'Advanced Analytics', 'Priority Support', 'Custom Domains'],
        color: '#6366f1'
    },
    {
        id: 'enterprise',
        name: 'Enterprise',
        price: 10000, // in cents
        description: 'Scalable solution for large teams.',
        features: ['Unlimited Everything', '24/7 Dedicated Support', 'SSO & Security', 'SLA Guarantee'],
        color: '#a855f7'
    }
];

export default function ProductsPage() {
    return (
        <div className="container" style={{ padding: '4rem 2rem' }}>
            <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
                <h1 style={{ fontSize: '3rem', marginBottom: '1rem' }}>Choose Your Plan</h1>
                <p style={{ color: '#94a3b8', fontSize: '1.2rem' }}>
                    Select the perfect plan for your needs. Upgrade or downgrade at any time.
                </p>
            </div>

            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                gap: '2rem',
                maxWidth: '1200px',
                margin: '0 auto'
            }}>
                {products.map((product) => (
                    <div key={product.id} className="card" style={{
                        padding: '2rem',
                        position: 'relative',
                        display: 'flex',
                        flexDirection: 'column',
                        border: product.popular ? `2px solid ${product.color}` : '1px solid var(--border)',
                        transform: product.popular ? 'scale(1.05)' : 'none',
                        zIndex: product.popular ? 1 : 0
                    }}>
                        {product.popular && (
                            <div style={{
                                position: 'absolute',
                                top: '-12px',
                                left: '50%',
                                transform: 'translateX(-50%)',
                                background: product.color,
                                padding: '0.25rem 1rem',
                                borderRadius: '20px',
                                fontSize: '0.875rem',
                                fontWeight: 600,
                                color: 'white'
                            }}>
                                Most Popular
                            </div>
                        )}

                        <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>{product.name}</h3>
                        <p style={{ color: '#94a3b8', marginBottom: '2rem' }}>{product.description}</p>

                        <div style={{ marginBottom: '2rem' }}>
                            <span style={{ fontSize: '3rem', fontWeight: 800 }}>${product.price / 100}</span>
                            <span style={{ color: '#64748b' }}>/one-time</span>
                        </div>

                        <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 2rem 0', flex: 1 }}>
                            {product.features.map((feature, i) => (
                                <li key={i} style={{ display: 'flex', alignItems: 'center', marginBottom: '1rem', color: '#cbd5e1' }}>
                                    <span style={{ color: product.color, marginRight: '0.75rem', fontWeight: 'bold' }}>✓</span>
                                    {feature}
                                </li>
                            ))}
                        </ul>

                        <Link
                            href={`/checkout?price=${product.price}&name=${encodeURIComponent(product.name)}`}
                            className="btn-primary"
                            style={{
                                textAlign: 'center',
                                textDecoration: 'none',
                                width: '100%',
                                display: 'block',
                                background: product.popular ? `linear-gradient(135deg, ${product.color}, #818cf8)` : undefined
                            }}
                        >
                            Choose {product.name}
                        </Link>
                    </div>
                ))}
            </div>
        </div>
    );
}
