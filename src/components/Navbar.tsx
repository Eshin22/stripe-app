'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Navbar() {
    const pathname = usePathname();

    const isActive = (path: string) => pathname === path;

    return (
        <nav style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '1.5rem 2rem',
            maxWidth: '1200px',
            margin: '0 auto',
            width: '100%',
            boxSizing: 'border-box'
        }}>
            <Link href="/" style={{ textDecoration: 'none' }}>
                <div style={{ fontSize: '1.5rem', fontWeight: 800, background: 'linear-gradient(to right, #6366f1, #a855f7)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', letterSpacing: '-0.025em' }}>
                    Nexus<span style={{ color: '#fff' }}>Prime</span>
                </div>
            </Link>

            <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
                <Link href="/products" style={{
                    color: isActive('/products') ? '#fff' : '#94a3b8',
                    textDecoration: 'none',
                    fontWeight: 500,
                    transition: 'color 0.2s'
                }}>
                    Products
                </Link>
                <Link href="/about" style={{
                    color: isActive('/about') ? '#fff' : '#94a3b8',
                    textDecoration: 'none',
                    fontWeight: 500,
                    transition: 'color 0.2s'
                }}>
                    About
                </Link>
                <Link href="/contact" style={{
                    color: isActive('/contact') ? '#fff' : '#94a3b8',
                    textDecoration: 'none',
                    fontWeight: 500,
                    transition: 'color 0.2s'
                }}>
                    Contact
                </Link>
            </div>

            <Link href="/products" className="btn-primary" style={{ textDecoration: 'none', padding: '0.6rem 1.2rem', fontSize: '0.9rem' }}>
                Buy Now
            </Link>
        </nav>
    );
}
