import React from 'react';
import {
    ShieldCheck,
    Activity,
    Cpu,
    Globe,
    ArrowRight,
    Zap,
    Database,
    BarChart3,
    Map as MapIcon
} from 'lucide-react';

const LandingPage: React.FC<{ onExplore: () => void }> = ({ onExplore }) => {
    return (
        <div style={{ position: 'relative', overflowX: 'hidden' }}>
            {/* Background Orbs */}
            <div style={{ position: 'absolute', top: '-10%', right: '-5%', width: '600px', height: '600px', background: 'radial-gradient(circle, rgba(14, 165, 233, 0.15) 0%, transparent 70%)', filter: 'blur(80px)', zIndex: -1 }} />
            <div style={{ position: 'absolute', bottom: '20%', left: '-10%', width: '500px', height: '500px', background: 'radial-gradient(circle, rgba(139, 92, 246, 0.1) 0%, transparent 70%)', filter: 'blur(80px)', zIndex: -1 }} />

            <nav className="glass-nav" style={{
                position: 'fixed',
                top: 0,
                left: 0,
                right: 0,
                zIndex: 100,
                padding: '1.25rem 5%',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
            }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <div className="neon-border" style={{ width: '40px', height: '40px', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#0ea5e9' }}>
                        <ShieldCheck color="white" />
                    </div>
                    <span style={{ fontSize: '1.5rem', fontWeight: 800, letterSpacing: '-1px' }}>SHUDDHIKAAR</span>
                </div>
                <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
                    <a href="#" style={{ color: 'var(--text-muted)', textDecoration: 'none', fontWeight: 500 }}>Technology</a>
                    <a href="#" style={{ color: 'var(--text-muted)', textDecoration: 'none', fontWeight: 500 }}>Solutions</a>
                    <button onClick={onExplore} className="btn-primary" style={{ padding: '8px 20px', fontSize: '0.9rem' }}>
                        Launch Console
                    </button>
                </div>
            </nav>

            {/* Hero Section */}
            <section style={{
                padding: '12rem 5% 6rem',
                textAlign: 'center',
                maxWidth: '1200px',
                margin: '0 auto'
            }}>
                <div className="animate-float" style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.75rem',
                    padding: '0.5rem 1.25rem',
                    borderRadius: '50px',
                    backgroundColor: 'rgba(34, 211, 238, 0.1)',
                    border: '1px solid rgba(34, 211, 238, 0.2)',
                    color: 'var(--secondary)',
                    fontSize: '0.875rem',
                    fontWeight: 600,
                    marginBottom: '2.5rem'
                }}>
                    <Zap size={16} fill="currentColor" /> The Future of Public Sanitation is Here
                </div>
                <h1 style={{
                    fontSize: 'clamp(3rem, 8vw, 5rem)',
                    fontWeight: 900,
                    lineHeight: 1.1,
                    letterSpacing: '-2px',
                    marginBottom: '2rem'
                }}>
                    AI-Powered <span className="neon-text">Smart Sanitation</span> <br /> For Modern Cities
                </h1>
                <p style={{
                    fontSize: '1.25rem',
                    color: 'var(--text-muted)',
                    maxWidth: '800px',
                    margin: '0 auto 3.5rem',
                    lineHeight: 1.6
                }}>
                    Shuddhikaar integrates cutting-edge IoT sensors, predictive AI analytics, and cloud-native management to revolutionize public hygiene monitoring in real-time.
                </p>
                <div style={{ display: 'flex', justifyContent: 'center', gap: '1.5rem' }}>
                    <button onClick={onExplore} className="btn-primary" style={{ padding: '1.25rem 2.5rem', fontSize: '1.1rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                        Get Started <ArrowRight size={20} />
                    </button>
                    <button style={{
                        backgroundColor: 'transparent',
                        border: '1px solid var(--border-glass)',
                        color: 'white',
                        padding: '1.25rem 2.5rem',
                        borderRadius: '12px',
                        fontSize: '1.1rem',
                        fontWeight: 600,
                        cursor: 'pointer'
                    }}>
                        Watch Demo
                    </button>
                </div>
            </section>

            {/* Features Grid */}
            <section style={{ padding: '6rem 5%', backgroundColor: 'rgba(255,255,255,0.02)' }}>
                <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
                    <div style={{ textAlign: 'center', marginBottom: '5rem' }}>
                        <h2 style={{ fontSize: '2.5rem', fontWeight: 800, marginBottom: '1rem' }}>Ecosystem Architecture</h2>
                        <p style={{ color: 'var(--text-muted)' }}>From edge nodes to global insights</p>
                    </div>
                    <div className="dashboard-grid">
                        <FeatureCard
                            icon={<Cpu size={32} color="var(--secondary)" />}
                            title="ESP32 Edge Nodes"
                            desc="Real-time telemetry from MQ gas, PIR motion, and float switch sensors."
                        />
                        <FeatureCard
                            icon={<Globe size={32} color="var(--primary)" />}
                            title="Cloud Gateway"
                            desc="Seamless data synchronization with sub-50ms latency across global nodes."
                        />
                        <FeatureCard
                            icon={<BarChart3 size={32} color="var(--accent)" />}
                            title="AI Predictions"
                            desc="Machine learning models predicting cleaning cycles and crowd peaks."
                        />
                    </div>
                </div>
            </section>

            {/* Digital Twin Simulation Visual */}
            <section style={{ padding: '8rem 5%' }}>
                <div className="glass-panel" style={{
                    maxWidth: '1000px',
                    margin: '0 auto',
                    height: '400px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    position: 'relative',
                    overflow: 'hidden'
                }}>
                    <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, opacity: 0.1, backgroundImage: 'radial-gradient(#22d3ee 1px, transparent 1px)', backgroundSize: '20px 20px' }} />
                    <div style={{ textAlign: 'center', zIndex: 1 }}>
                        <Activity className="animate-float" size={80} color="var(--secondary)" style={{ marginBottom: '2rem' }} />
                        <h3 style={{ fontSize: '1.5rem', fontWeight: 700 }}>Real-time Digital Twin Synchronization</h3>
                        <p style={{ color: 'var(--text-muted)' }}>Monitoring 245+ nodes across the city grid</p>
                    </div>
                </div>
            </section>
        </div>
    );
};

const FeatureCard = ({ icon, title, desc }: any) => (
    <div className="glass-panel" style={{ padding: '2.5rem', transition: 'all 0.3s' }}>
        <div style={{ marginBottom: '1.5rem' }}>{icon}</div>
        <h4 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '1rem' }}>{title}</h4>
        <p style={{ color: 'var(--text-muted)', lineHeight: 1.6 }}>{desc}</p>
    </div>
);

export default LandingPage;
