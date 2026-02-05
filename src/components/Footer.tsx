import Link from 'next/link';

export default function Footer() {
    return (
        <footer style={{
            borderTop: '1px solid var(--border)',
            padding: '3rem 2rem',
            marginTop: 'auto',
            background: '#0f172a'
        }}>
            <div className="container" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1.5rem', textAlign: 'center' }}>
                <div style={{ fontSize: '1.25rem', fontWeight: 700, color: '#e2e8f0' }}>NexusPrime</div>
                <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap', justifyContent: 'center' }}>
                    <Link href="/" style={{ color: '#94a3b8', textDecoration: 'none' }}>Product</Link>
                    <Link href="/about" style={{ color: '#94a3b8', textDecoration: 'none' }}>About</Link>
                    <Link href="/contact" style={{ color: '#94a3b8', textDecoration: 'none' }}>Contact</Link>
                    <Link href="#" style={{ color: '#94a3b8', textDecoration: 'none' }}>Privacy Policy</Link>
                </div>
                <div style={{ color: '#64748b', fontSize: '0.875rem' }}>
                    © {new Date().getFullYear()} NexusPrime Inc. All rights reserved.
                </div>
            </div>
        </footer>
    );
}
