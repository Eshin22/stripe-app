export default function AboutPage() {
    return (
        <div className="container" style={{ padding: '4rem 2rem', maxWidth: '800px' }}>
            <h1 style={{ fontSize: '3rem', marginBottom: '2rem', textAlign: 'center', background: 'linear-gradient(to right, #6366f1, #a855f7)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                About NexusPrime
            </h1>

            <div className="card" style={{ marginBottom: '3rem' }}>
                <p style={{ fontSize: '1.2rem', lineHeight: 1.8, color: '#94a3b8', marginBottom: '1.5rem' }}>
                    At NexusPrime, we believe in delivering excellence. Our mission is to provide cutting-edge digital solutions that empower individuals and businesses to achieve more.
                </p>
                <p style={{ fontSize: '1.2rem', lineHeight: 1.8, color: '#94a3b8' }}>
                    Founded in 2024, we started with a simple idea: make premium technology accessible. Today, we serve thousands of happy customers worldwide, constantly pushing the boundaries of innovation.
                </p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '2rem' }}>
                <div className="card" style={{ textAlign: 'center', padding: '2rem' }}>
                    <div style={{ fontSize: '2.5rem', fontWeight: 700, color: '#6366f1', marginBottom: '0.5rem' }}>10k+</div>
                    <div style={{ color: '#94a3b8' }}>Happy Users</div>
                </div>
                <div className="card" style={{ textAlign: 'center', padding: '2rem' }}>
                    <div style={{ fontSize: '2.5rem', fontWeight: 700, color: '#10b981', marginBottom: '0.5rem' }}>99.9%</div>
                    <div style={{ color: '#94a3b8' }}>Uptime</div>
                </div>
                <div className="card" style={{ textAlign: 'center', padding: '2rem' }}>
                    <div style={{ fontSize: '2.5rem', fontWeight: 700, color: '#a855f7', marginBottom: '0.5rem' }}>24/7</div>
                    <div style={{ color: '#94a3b8' }}>Support</div>
                </div>
            </div>
        </div>
    );
}
