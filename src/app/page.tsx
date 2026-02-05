import Link from 'next/link';

export default function Home() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '4rem', paddingBottom: '4rem' }}>

      {/* Hero Section */}
      <section style={{
        textAlign: 'center',
        padding: '6rem 2rem',
        background: 'radial-gradient(ellipse at center, rgba(99, 102, 241, 0.15) 0%, rgba(15, 23, 42, 0) 70%)'
      }}>
        <div className="container">
          <div style={{
            display: 'inline-block',
            padding: '0.5rem 1rem',
            borderRadius: '9999px',
            background: 'rgba(99, 102, 241, 0.1)',
            color: '#818cf8',
            marginBottom: '1.5rem',
            fontSize: '0.875rem',
            fontWeight: 600
          }}>
            New Version 2.0 Released
          </div>
          <h1 style={{
            fontSize: '4rem',
            lineHeight: 1.1,
            marginBottom: '1.5rem',
            background: 'linear-gradient(to right, #fff, #94a3b8)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent'
          }}>
            Unlock Your Potential<br />With NexusPrime
          </h1>
          <p style={{ fontSize: '1.25rem', color: '#94a3b8', maxWidth: '700px', margin: '0 auto 2.5rem auto' }}>
            The ultimate tool for creators, developers, and visionaries. Secure, scalable, and designed for growth. Join thousands of users today.
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
            <Link href="/checkout" className="btn-primary" style={{ padding: '1rem 2rem', fontSize: '1.1rem', textDecoration: 'none' }}>
              Get Started
            </Link>
            <Link href="/about" style={{
              padding: '1rem 2rem',
              fontSize: '1.1rem',
              textDecoration: 'none',
              background: 'rgba(255,255,255,0.05)',
              color: 'white',
              borderRadius: '8px',
              border: '1px solid var(--border)',
              transition: 'background 0.2s',
              fontWeight: 600
            }}>
              Learn More
            </Link>
          </div>
        </div>
      </section>

      {/* Feature Section */}
      <section className="container">
        <h2 style={{ textAlign: 'center', marginBottom: '3rem', fontSize: '2.5rem' }}>Why Choose Us?</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
          {[
            { title: 'Lightning Fast', icon: '⚡', desc: 'Optimized for speed and performance, ensuring your workflow never slows down.' },
            { title: 'Bank-Grade Security', icon: '🔒', desc: 'Your data is protected with state-of-the-art encryption standards.' },
            { title: '24/7 Support', icon: '💬', desc: 'Our team is always here to help you solve any issues, day or night.' }
          ].map((feature, i) => (
            <div key={i} className="card" style={{ padding: '2.5rem' }}>
              <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>{feature.icon}</div>
              <h3 style={{ fontSize: '1.5rem', marginBottom: '0.75rem' }}>{feature.title}</h3>
              <p style={{ color: '#94a3b8', lineHeight: 1.6 }}>{feature.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing Section */}
      <section className="container" style={{ textAlign: 'center' }}>
        <h2 style={{ marginBottom: '1rem', fontSize: '2.5rem' }}>Simple Pricing</h2>
        <p style={{ color: '#94a3b8', marginBottom: '3rem' }}>No hidden fees. One plain price.</p>

        <div className="card" style={{ maxWidth: '400px', margin: '0 auto', padding: '3rem', position: 'relative', overflow: 'hidden' }}>
          <div style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '6px',
            background: 'linear-gradient(to right, #6366f1, #a855f7)'
          }} />

          <h3 style={{ fontSize: '1.5rem', color: '#94a3b8', marginBottom: '0.5rem' }}>Lifetime Access</h3>
          <div style={{ marginBottom: '2rem' }}>
            <span style={{ fontSize: '3.5rem', fontWeight: 800 }}>$20</span>
            <span style={{ color: '#64748b', fontSize: '1.25rem' }}> / once</span>
          </div>

          <ul style={{ textAlign: 'left', marginBottom: '2.5rem', display: 'flex', flexDirection: 'column', gap: '1rem', color: '#cbd5e1' }}>
            {['All Premium Features', 'Unlimited Projects', 'Lifetime Updates', 'Priority Support'].map((item, i) => (
              <li key={i} style={{ display: 'flex', alignItems: 'center' }}>
                <span style={{ color: '#10b981', marginRight: '0.75rem', fontWeight: 'bold' }}>✓</span> {item}
              </li>
            ))}
          </ul>

          <Link href="/checkout" className="btn-primary" style={{ display: 'block', width: '100%', boxSizing: 'border-box', textDecoration: 'none', padding: '1rem' }}>
            Purchase Now
          </Link>
        </div>
      </section>

    </div>
  );
}
