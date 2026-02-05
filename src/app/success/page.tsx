import Link from 'next/link';

export default function SuccessPage() {
    return (
        <div className="container" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '100vh', textAlign: 'center' }}>
            <div className="card" style={{ padding: '3rem', maxWidth: '500px' }}>
                <div style={{ color: '#10b981', fontSize: '4rem', marginBottom: '1rem' }}>✓</div>
                <h1 style={{ marginBottom: '1rem' }}>Payment Successful!</h1>
                <p style={{ color: '#94a3b8', marginBottom: '2rem' }}>
                    Thank you for your purchase. Your payment has been processed securely.
                </p>
                <Link href="/" className="btn-primary" style={{ textDecoration: 'none', display: 'inline-block' }}>
                    Back to Home
                </Link>
            </div>
        </div>
    );
}
