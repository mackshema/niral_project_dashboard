import React from 'react';
import { Activity, Database, Server, Wifi, Globe, Cpu } from 'lucide-react';

const IoTGateway: React.FC = () => {
  return (
    <div style={{
      backgroundColor: '#0f172a',
      padding: '2rem',
      borderRadius: 'var(--radius)',
      color: 'white',
      marginTop: '2rem',
      position: 'relative',
      overflow: 'hidden'
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', position: 'relative', zIndex: 2 }}>
        <div>
          <h3 style={{ fontSize: '1.25rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <Cpu color="#38bdf8" /> Shuddhikaar IoT Gateway v2.4
          </h3>
          <p style={{ color: '#94a3b8', fontSize: '0.875rem' }}>Edge Computing Node: IND-TN-CH-01</p>
        </div>
        <div style={{ display: 'flex', gap: '1.5rem' }}>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '0.75rem', color: '#94a3b8', marginBottom: '4px' }}>Latency</div>
            <div style={{ fontWeight: 700, color: '#4ade80' }}>14ms</div>
          </div>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '0.75rem', color: '#94a3b8', marginBottom: '4px' }}>Uptime</div>
            <div style={{ fontWeight: 700, color: '#4ade80' }}>99.9%</div>
          </div>
        </div>
      </div>

      <div style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center', 
        padding: '0 2rem',
        position: 'relative',
        zIndex: 2
      }}>
        {/* Sensors Node */}
        <div style={{ textAlign: 'center' }}>
          <div style={{ width: '60px', height: '60px', borderRadius: '50%', backgroundColor: 'rgba(56, 189, 248, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1rem', border: '1px solid #38bdf8' }}>
            <Activity color="#38bdf8" />
          </div>
          <span style={{ fontSize: '0.75rem', fontWeight: 600 }}>Edge Sensors</span>
        </div>

        {/* Data Flow Line 1 */}
        <div style={{ flex: 1, height: '2px', backgroundColor: 'rgba(56, 189, 248, 0.2)', margin: '0 1rem', position: 'relative' }}>
          <svg style={{ position: 'absolute', top: -10, left: 0, width: '100%', height: '20px' }}>
            <line x1="0" y1="10" x2="100%" y2="10" stroke="#38bdf8" strokeWidth="2" className="data-flow" />
          </svg>
        </div>

        {/* Gateway Node */}
        <div style={{ textAlign: 'center' }}>
          <div style={{ width: '80px', height: '80px', borderRadius: '50%', backgroundColor: 'rgba(255, 255, 255, 0.05)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1rem', border: '2px solid white' }}>
            <Server />
          </div>
          <span style={{ fontSize: '0.75rem', fontWeight: 600 }}>Smart Gateway</span>
        </div>

        {/* Data Flow Line 2 */}
        <div style={{ flex: 1, height: '2px', backgroundColor: 'rgba(56, 189, 248, 0.2)', margin: '0 1rem', position: 'relative' }}>
          <svg style={{ position: 'absolute', top: -10, left: 0, width: '100%', height: '20px' }}>
            <line x1="0" y1="10" x2="100%" y2="10" stroke="#38bdf8" strokeWidth="2" className="data-flow" />
          </svg>
        </div>

        {/* Cloud Node */}
        <div style={{ textAlign: 'center' }}>
          <div style={{ width: '60px', height: '60px', borderRadius: '50%', backgroundColor: 'rgba(56, 189, 248, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1rem', border: '1px solid #38bdf8' }}>
            <Globe color="#38bdf8" />
          </div>
          <span style={{ fontSize: '0.75rem', fontWeight: 600 }}>Cloud Backend</span>
        </div>
      </div>

      {/* Decorative Background Elements */}
      <div style={{ position: 'absolute', top: '-50%', left: '-10%', width: '300px', height: '300px', background: 'radial-gradient(circle, rgba(56, 189, 248, 0.1) 0%, rgba(56, 189, 248, 0) 70%)', zIndex: 1 }} />
    </div>
  );
};

export default IoTGateway;
