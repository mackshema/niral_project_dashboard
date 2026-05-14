import React, { useState } from 'react';
import {
    MapPin,
    Navigation,
    Star,
    Accessibility,
    ShieldCheck,
    Users,
    Clock,
    Search,
    Filter,
    MessageSquare,
    QrCode,
    ArrowRight,
    Droplets,
    Zap,
    Info
} from 'lucide-react';
import { useIoTSystem } from '../hooks/useIoTSystem';

const UserDashboard: React.FC = () => {
    const { toilets } = useIoTSystem();
    const [selectedCategory, setSelectedCategory] = useState('all');

    return (
        <div className="fade-in" style={{ backgroundColor: 'var(--bg-deep)', minHeight: '100vh', padding: '1.5rem' }}>
            <header style={{ marginBottom: '2.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                    <h1 style={{ fontSize: '1.75rem', fontWeight: 900 }}>Nearby Facilities</h1>
                    <p style={{ color: 'var(--text-muted)' }}>Smart hygiene tracking for your safety</p>
                </div>
                <div className="glass-panel" style={{ padding: '0.75rem', borderRadius: '50%' }}>
                    <Users size={24} color="var(--primary)" />
                </div>
            </header>

            {/* Search & Filter */}
            <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem' }}>
                <div className="glass-panel" style={{ flex: 1, display: 'flex', alignItems: 'center', gap: '1rem', padding: '0.75rem 1.5rem' }}>
                    <Search size={18} color="var(--text-muted)" />
                    <input placeholder="Search area or building..." style={{ background: 'none', border: 'none', outline: 'none', color: 'white', width: '100%' }} />
                </div>
                <button className="glass-panel" style={{ padding: '0.75rem 1.25rem' }}>
                    <Filter size={20} />
                </button>
            </div>

            {/* Quick Filters */}
            <div style={{ display: 'flex', gap: '0.75rem', marginBottom: '2rem', overflowX: 'auto', paddingBottom: '0.5rem' }}>
                <FilterChip label="All Units" active={selectedCategory === 'all'} onClick={() => setSelectedCategory('all')} />
                <FilterChip label="Accessible" icon={<Accessibility size={14} />} active={selectedCategory === 'acc'} onClick={() => setSelectedCategory('acc')} />
                <FilterChip label="Women-Friendly" active={selectedCategory === 'women'} onClick={() => setSelectedCategory('women')} />
                <FilterChip label="High Safety" icon={<ShieldCheck size={14} />} active={selectedCategory === 'safe'} onClick={() => setSelectedCategory('safe')} />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                {/* Mock Map with glowing markers */}
                <div className="glass-panel" style={{
                    height: '600px',
                    position: 'relative',
                    overflow: 'hidden',
                    backgroundImage: 'url("https://api.placeholder.com/800/600")',
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    border: '2px solid rgba(34, 211, 238, 0.1)'
                }}>
                    <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(5, 11, 24, 0.4)' }} />

                    {/* Map Markers */}
                    <div style={{ position: 'absolute', top: '30%', left: '40%' }}><MapMarker status="clean" /></div>
                    <div style={{ position: 'absolute', top: '50%', left: '70%' }}><MapMarker status="busy" /></div>
                    <div style={{ position: 'absolute', top: '20%', left: '60%' }}><MapMarker status="maintenance" /></div>

                    <div style={{ position: 'absolute', bottom: '1.5rem', left: '1.5rem', right: '1.5rem' }}>
                        <div className="glass-panel" style={{ padding: '1.25rem', background: 'rgba(15, 23, 42, 0.9)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <div>
                                <h4 style={{ fontWeight: 700 }}>Nearest: Hub Unit 01</h4>
                                <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>2 min walk • Very Clean</p>
                            </div>
                            <button className="btn-primary" style={{ padding: '8px 16px', fontSize: '0.8rem' }}>Go Now</button>
                        </div>
                    </div>
                </div>

                {/* List View */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', overflowY: 'auto', maxHeight: '600px', paddingRight: '0.5rem' }}>
                    {toilets.map(toilet => (
                        <UserToiletCard key={toilet.id} toilet={toilet} />
                    ))}
                </div>
            </div>

            {/* Floating Action Button */}
            <button style={{
                position: 'fixed',
                bottom: '2rem',
                right: '2rem',
                width: '64px',
                height: '64px',
                borderRadius: '50%',
                backgroundColor: 'var(--accent)',
                color: 'white',
                border: 'none',
                boxShadow: '0 0 20px rgba(139, 92, 246, 0.4)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                zIndex: 50
            }}>
                <QrCode size={30} />
            </button>
        </div>
    );
};

const FilterChip = ({ label, icon, active, onClick }: any) => (
    <button
        onClick={onClick}
        style={{
            padding: '0.6rem 1.25rem',
            borderRadius: '50px',
            border: '1px solid var(--border-glass)',
            backgroundColor: active ? 'var(--primary)' : 'rgba(255,255,255,0.03)',
            color: active ? 'white' : 'var(--text-muted)',
            fontSize: '0.8rem',
            fontWeight: 600,
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            whiteSpace: 'nowrap',
            cursor: 'pointer',
            transition: 'all 0.2s'
        }}
    >
        {icon} {label}
    </button>
);

const MapMarker = ({ status }: any) => (
    <div className="animate-float" style={{ position: 'relative' }}>
        <div style={{
            width: '24px',
            height: '24px',
            backgroundColor: status === 'clean' ? 'var(--success)' : status === 'busy' ? 'var(--warning)' : 'var(--danger)',
            borderRadius: '50%',
            border: '3px solid white',
            boxShadow: '0 0 15px rgba(255,255,255,0.5)'
        }} />
        <div className="pulse-node" style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: '40px',
            height: '40px',
            borderRadius: '50%',
            backgroundColor: status === 'clean' ? 'rgba(16, 185, 129, 0.3)' : 'rgba(245, 158, 11, 0.3)',
            zIndex: -1
        }} />
    </div>
);

const UserToiletCard = ({ toilet }: { toilet: any }) => (
    <div className="glass-panel" style={{ padding: '1.25rem', transition: 'all 0.3s' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
            <div>
                <h4 style={{ fontSize: '1.1rem', fontWeight: 800 }}>{toilet.location}</h4>
                <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.25rem' }}>
                    <span style={{ fontSize: '0.7rem', color: 'var(--success)', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '2px' }}>
                        <ShieldCheck size={12} /> High Hygiene
                    </span>
                    <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '2px' }}>
                        <Accessibility size={12} /> Accessible
                    </span>
                </div>
            </div>
            <div style={{ textAlign: 'right' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '4px', justifyContent: 'flex-end' }}>
                    <Star size={14} fill="var(--warning)" color="var(--warning)" />
                    <span style={{ fontWeight: 800 }}>4.8</span>
                </div>
                <div style={{ fontSize: '0.6rem', color: 'var(--text-muted)' }}>1.2 km away</div>
            </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.75rem', marginBottom: '1.25rem' }}>
            <SmallStat icon={<Clock size={12} />} label="Wait" value="2 min" />
            <SmallStat icon={<Users size={12} />} label="Crowd" value="Low" />
            <SmallStat icon={<Zap size={12} />} label="Status" value={toilet.status} />
        </div>

        <div style={{ display: 'flex', gap: '0.75rem' }}>
            <button className="btn-primary" style={{ flex: 1, padding: '10px', fontSize: '0.8rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
                <Navigation size={14} /> Navigate
            </button>
            <button className="glass-panel" style={{ flex: 1, padding: '10px', fontSize: '0.8rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
                <MessageSquare size={14} /> Feedback
            </button>
        </div>
    </div>
);

const SmallStat = ({ icon, label, value }: any) => (
    <div style={{ backgroundColor: 'rgba(255,255,255,0.03)', padding: '0.5rem', borderRadius: '10px', textAlign: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '4px', marginBottom: '2px' }}>
            {icon} <span style={{ fontSize: '0.6rem', color: 'var(--text-muted)' }}>{label}</span>
        </div>
        <div style={{ fontSize: '0.75rem', fontWeight: 800 }}>{value}</div>
    </div>
);

export default UserDashboard;
