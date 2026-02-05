'use client';

import { useState } from 'react';

export default function ContactPage() {
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitted(true);
    };

    if (submitted) {
        return (
            <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '60vh', textAlign: 'center' }}>
                <div className="card" style={{ maxWidth: '500px', padding: '3rem' }}>
                    <div style={{ color: '#10b981', fontSize: '3rem', marginBottom: '1rem' }}>✓</div>
                    <h2>Message Sent!</h2>
                    <p style={{ color: '#94a3b8' }}>We'll get back to you as soon as possible.</p>
                </div>
            </div>
        );
    }

    return (
        <div className="container" style={{ padding: '4rem 2rem', maxWidth: '600px' }}>
            <h1 style={{ fontSize: '3rem', marginBottom: '1rem', textAlign: 'center' }}>Contact Us</h1>
            <p style={{ color: '#94a3b8', textAlign: 'center', marginBottom: '3rem' }}>
                Have questions? We'd love to hear from you.
            </p>

            <form onSubmit={handleSubmit} className="card" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                <div>
                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>Name</label>
                    <input type="text" required placeholder="John Doe" />
                </div>
                <div>
                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>Email</label>
                    <input type="email" required placeholder="john@example.com" />
                </div>
                <div>
                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>Message</label>
                    <textarea
                        required
                        placeholder="How can we help?"
                        style={{
                            width: '100%',
                            padding: '0.75rem',
                            borderRadius: '8px',
                            border: '1px solid var(--border)',
                            background: 'var(--input-bg)',
                            color: 'var(--foreground)',
                            minHeight: '150px',
                            fontFamily: 'inherit',
                            resize: 'vertical'
                        }}
                    />
                </div>
                <button type="submit" className="btn-primary" style={{ marginTop: '1rem' }}>
                    Send Message
                </button>
            </form>
        </div>
    );
}
