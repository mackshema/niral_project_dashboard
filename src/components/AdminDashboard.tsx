import React, { useState } from 'react';
import {
    Droplets,
    Wind,
    Users,
    AlertTriangle,
    Cloud,
    Signal,
    MapPin,
    Thermometer,
    Zap,
    CheckCircle2,
    Cpu,
    RefreshCw,
    Activity,
    Bell,
    Search,
    LayoutDashboard,
    Settings,
    MoreVertical,
    History,
    AlertOctagon,
    Wrench,
    BarChart4,
    ArrowUpRight
} from 'lucide-react';
import {
    AreaChart,
    Area,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    BarChart,
    Bar
} from 'recharts';
import { useIoTSystem } from '../hooks/useIoTSystem';
import type { SmartToilet } from '../hooks/useIoTSystem';

const AdminDashboard: React.FC = () => {
    const { toilets, stats } = useIoTSystem();
    const [activeTab, setActiveTab] = useState('live');

    return (
        <div className="fade-in" style={{ display: 'flex', minHeight: '100vh', background: 'var(--bg-deep)' }}>
            {/* Sidebar */}
            <aside className="glass-panel" style={{ width: '280px', height: '100vh', position: 'fixed', borderRadius: 0, borderTop: 0, borderLeft: 0, borderBottom: 0, padding: '2rem 1.5rem', zIndex: 10 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '3rem' }}>
                    <div className="neon-border" style={{ width: '32px', height: '32px', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: 'var(--primary)' }}>
                        <Activity size={18} color="white" />
                    </div>
                    <span style={{ fontSize: '1.25rem', fontWeight: 800, letterSpacing: '-1px' }}>SHUDDHIKAAR</span>
                </div>

                <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    <SidebarItem icon={<LayoutDashboard size={20} />} label="Overview" active={activeTab === 'live'} onClick={() => setActiveTab('live')} />
                    <SidebarItem icon={<Activity size={20} />} label="Live Toilets" badge="4" />
                    <SidebarItem icon={<BarChart4 size={20} />} label="AI Analytics" />
                    <SidebarItem icon={<Wrench size={20} />} label="Maintenance" />
                    <SidebarItem icon={<AlertOctagon size={20} />} label="Incidents" danger />
                    <SidebarItem icon={<MapPin size={20} />} label="Live Map" />
                    <SidebarItem icon={<History size={20} />} label="Logs" />
                </nav>

                <div style={{ marginTop: 'auto', paddingTop: '2rem' }}>
                    <SidebarItem icon={<Settings size={20} />} label="Settings" />
                </div>
            </aside>

            {/* Main Content */}
            <main style={{ flex: 1, marginLeft: '280px', padding: '2rem' }}>
                {/* Header */}
                <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '3rem' }}>
                    <div className="glass-panel" style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '0.5rem 1.5rem', width: '400px' }}>
                        <Search size={18} color="var(--text-muted)" />
                        <input placeholder="Search node IDs, locations..." style={{ background: 'none', border: 'none', outline: 'none', color: 'white', width: '100%' }} />
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                        <div className="glass-panel" style={{ padding: '0.5rem 1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <div className="status-pulse" style={{ backgroundColor: 'var(--success)', width: '8px', height: '8px' }} />
                            <span style={{ fontSize: '0.875rem', fontWeight: 600 }}>Cloud Link: Stable</span>
                        </div>
                        <div style={{ position: 'relative' }}>
                            <Bell size={22} color="var(--text-muted)" style={{ cursor: 'pointer' }} />
                            <div style={{ position: 'absolute', top: '-5px', right: '-5px', width: '10px', height: '10px', backgroundColor: 'var(--danger)', borderRadius: '50%', border: '2px solid var(--bg-deep)' }} />
                        </div>
                        <div style={{ width: '40px', height: '40px', borderRadius: '12px', overflow: 'hidden', border: '2px solid var(--border-glass)' }}>
                            <img src="https://api.placeholder.com/40/40" alt="Admin" />
                        </div>
                    </div>
                </header>

                {/* AI Insight Bar */}
                <div className="glass-panel" style={{
                    padding: '1.5rem',
                    marginBottom: '2rem',
                    background: 'linear-gradient(90deg, rgba(14, 165, 233, 0.1), rgba(139, 92, 246, 0.1))',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    borderLeft: '4px solid var(--secondary)'
                }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        <div style={{ padding: '0.75rem', borderRadius: '12px', backgroundColor: 'rgba(34, 211, 238, 0.1)' }}>
                            <Zap size={24} color="var(--secondary)" />
                        </div>
                        <div>
                            <h4 style={{ fontWeight: 700, fontSize: '1.1rem' }}>AI Maintenance Prediction</h4>
                            <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>Next peak crowd expected at 12:45 PM for Hub-01. Automated cleaning ticket generated.</p>
                        </div>
                    </div>
                    <button className="btn-primary" style={{ padding: '8px 20px', fontSize: '0.875rem' }}>Review Schedule</button>
                </div>

                {/* Global Stats Grid */}
                <div className="dashboard-grid" style={{ marginBottom: '3rem' }}>
                    <StatBox label="Total Units" value="245" sub="Across City Grid" icon={<Signal color="var(--primary)" />} />
                    <StatBox label="Daily Traffic" value="12,450" sub="+14% vs average" icon={<Users color="var(--secondary)" />} />
                    <StatBox label="Hygine Index" value="92%" sub="Global City Avg" icon={<Zap color="var(--success)" />} />
                    <StatBox label="System Uptime" value="99.8%" sub="Cloud Connectivity" icon={<Cloud color="var(--accent)" />} />
                </div>

                {/* Main Content Sections */}
                <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2rem' }}>
                    {/* Live Toilet Grid */}
                    <section>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                            <h3 style={{ fontSize: '1.25rem', fontWeight: 800 }}>Live Node Network</h3>
                            <div style={{ display: 'flex', gap: '0.5rem' }}>
                                <button className="glass-panel" style={{ padding: '6px 12px', fontSize: '0.75rem', fontWeight: 700 }}>All Units</button>
                                <button className="glass-panel" style={{ padding: '6px 12px', fontSize: '0.75rem', fontWeight: 700, opacity: 0.5 }}>Active Only</button>
                            </div>
                        </div>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: '1.5rem' }}>
                            {toilets.map(toilet => (
                                <ToiletCard key={toilet.id} toilet={toilet} />
                            ))}
                        </div>
                    </section>

                    {/* Real-time Telemetry Analytics */}
                    <aside>
                        <h3 style={{ fontSize: '1.25rem', fontWeight: 800, marginBottom: '1.5rem' }}>Predictive Analytics</h3>
                        <div className="glass-panel" style={{ padding: '1.5rem', height: '400px' }}>
                            <h4 style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--text-muted)', marginBottom: '1.5rem' }}>Odor Intensity Trend (PPM)</h4>
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={[
                                    { t: '10:00', v: 12 }, { t: '11:00', v: 45 }, { t: '12:00', v: 85 }, { t: '13:00', v: 32 }, { t: '14:00', v: 15 }
                                ]}>
                                    <defs>
                                        <linearGradient id="colorVal" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="var(--secondary)" stopOpacity={0.3} />
                                            <stop offset="95%" stopColor="var(--secondary)" stopOpacity={0} />
                                        </linearGradient>
                                    </defs>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                                    <XAxis dataKey="t" axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 10 }} />
                                    <YAxis axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 10 }} />
                                    <Tooltip contentStyle={{ background: '#1e293b', border: '1px solid var(--border-glass)', borderRadius: '8px' }} />
                                    <Area type="monotone" dataKey="v" stroke="var(--secondary)" strokeWidth={2} fillOpacity={1} fill="url(#colorVal)" />
                                </AreaChart>
                            </ResponsiveContainer>
                        </div>

                        <div className="glass-panel" style={{ padding: '1.5rem', marginTop: '1.5rem' }}>
                            <h4 style={{ fontSize: '0.9rem', fontWeight: 700, marginBottom: '1rem' }}>Active Alerts</h4>
                            <AlertItem icon={<AlertOctagon color="var(--danger)" />} text="Unit ST-003: Water Overflow" time="2m ago" />
                            <AlertItem icon={<RefreshCw color="var(--warning)" />} text="Unit ST-002: Cleaning Overdue" time="15m ago" />
                            <AlertItem icon={<Signal color="var(--success)" />} text="New Gateway Node Connected" time="1h ago" />
                        </div>
                    </aside>
                </div>
            </main>
        </div>
    );
};

const SidebarItem = ({ icon, label, active, onClick, danger, badge }: any) => (
    <button
        onClick={onClick}
        style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            width: '100%',
            padding: '0.875rem 1rem',
            borderRadius: '12px',
            border: 'none',
            backgroundColor: active ? 'rgba(14, 165, 233, 0.1)' : 'transparent',
            color: active ? 'var(--primary)' : danger ? 'var(--danger)' : 'var(--text-muted)',
            cursor: 'pointer',
            transition: 'all 0.2s',
            textAlign: 'left'
        }}
    >
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            {icon}
            <span style={{ fontWeight: 600 }}>{label}</span>
        </div>
        {badge && <span style={{ fontSize: '0.65rem', backgroundColor: 'var(--danger)', color: 'white', padding: '2px 6px', borderRadius: '6px' }}>{badge}</span>}
    </button>
);

const StatBox = ({ label, value, sub, icon }: any) => (
    <div className="glass-panel" style={{ padding: '1.5rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
            <div style={{ color: 'var(--text-muted)', fontSize: '0.875rem', fontWeight: 600 }}>{label}</div>
            <div style={{ padding: '0.5rem', borderRadius: '10px', backgroundColor: 'rgba(255,255,255,0.03)' }}>{icon}</div>
        </div>
        <div style={{ fontSize: '1.75rem', fontWeight: 800, marginBottom: '0.25rem' }}>{value}</div>
        <div style={{ fontSize: '0.75rem', color: 'var(--success)', fontWeight: 600 }}>{sub}</div>
    </div>
);

const ToiletCard = ({ toilet }: { toilet: SmartToilet }) => {
    const statusColor = toilet.status === 'clean' ? 'var(--success)' : toilet.status === 'busy' ? 'var(--warning)' : 'var(--danger)';

    return (
        <div className="glass-panel" style={{ padding: '1.25rem', position: 'relative', overflow: 'hidden' }}>
            <div style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '4px',
                height: '100%',
                backgroundColor: statusColor
            }} />

            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
                <div>
                    <h4 style={{ fontSize: '1rem', fontWeight: 800 }}>{toilet.id}</h4>
                    <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                        <MapPin size={12} /> {toilet.location}
                    </p>
                </div>
                <div style={{
                    fontSize: '0.625rem',
                    fontWeight: 800,
                    padding: '4px 10px',
                    borderRadius: '50px',
                    backgroundColor: `${statusColor}20`,
                    color: statusColor,
                    textTransform: 'uppercase'
                }}>{toilet.status}</div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1.25rem' }}>
                <SensorValue icon={<Droplets size={14} color="#0ea5e9" />} label="Water Level" value={`${Math.round(toilet.sensors.floatLevel)}%`} />
                <SensorValue icon={<Wind size={14} color="#10b981" />} label="Odor Index" value={`${Math.round(toilet.sensors.mqGas)} ppm`} />
                <SensorValue icon={<Thermometer size={14} color="#f59e0b" />} label="Temp" value={`${Math.round(toilet.sensors.temp)}°C`} />
                <SensorValue icon={<RefreshCw size={14} color="#8b5cf6" />} label="Hygiene" value={`${toilet.cleanlinessScore}%`} />
            </div>

            <div style={{ paddingTop: '1rem', borderTop: '1px solid var(--border-glass)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <div className="status-pulse" style={{ width: '6px', height: '6px', backgroundColor: 'var(--success)' }} />
                    <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)', fontWeight: 600 }}>Gateway Active</span>
                </div>
                <button style={{ background: 'none', border: 'none', color: 'var(--primary)', fontWeight: 700, fontSize: '0.75rem', cursor: 'pointer' }}>Details</button>
            </div>
        </div>
    );
};

const SensorValue = ({ icon, label, value }: any) => (
    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
        <div style={{ padding: '6px', borderRadius: '8px', backgroundColor: 'rgba(255,255,255,0.03)' }}>{icon}</div>
        <div>
            <div style={{ fontSize: '0.6rem', color: 'var(--text-muted)' }}>{label}</div>
            <div style={{ fontSize: '0.875rem', fontWeight: 700 }}>{value}</div>
        </div>
    </div>
);

const AlertItem = ({ icon, text, time }: any) => (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            {icon}
            <span style={{ fontSize: '0.8rem', fontWeight: 600 }}>{text}</span>
        </div>
        <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>{time}</span>
    </div>
);

export default AdminDashboard;
