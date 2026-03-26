import { useState } from 'react'
import { motion } from 'framer-motion'
import {
    Zap,
    Activity,
    AlertTriangle,
    Cpu,
    BarChart,
    Repeat
} from 'lucide-react'

// Mock Transactions
const initialTransactions = [
    { id: '0x4f...a1', type: 'Escrow Created', status: 'Success', value: '45,200', time: 'Just now' },
    { id: '0xe2...9b', type: 'Payment Released', status: 'Success', value: '38,100', time: '2 mins ago' },
    { id: '0x1c...5c', type: 'Quality Verified', status: 'Success', value: '-', time: '5 mins ago' },
];

const MissionControl = () => {
    const [stressIndex, setStressIndex] = useState(24);
    const [isSimulating, setIsSimulating] = useState(false);
    const [transactions] = useState(initialTransactions);

    const simulateOversupply = async () => {
        setIsSimulating(true);
        window.dispatchEvent(new CustomEvent('oc-notification', { detail: 'CRITICAL: Oversupply Event Detected. Rerouting Trucks...' }));
        try {
            await fetch('http://localhost:5000/api/simulation/trigger', { method: 'POST' });
        } catch (e) {
            console.error("Simulation trigger failed", e);
        }

        let interval = setInterval(() => {
            setStressIndex(prev => {
                if (prev >= 85) {
                    clearInterval(interval);
                    setIsSimulating(false);
                    return 85;
                }
                return prev + 2;
            });
        }, 50);
    };

    const resetSimulation = () => {
        setStressIndex(24);
    };

    return (
        <div style={{ padding: '2rem', height: '100vh', display: 'flex', flexDirection: 'column', gap: '20px', overflow: 'hidden' }}>
            <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                    <h1 style={{ fontSize: '1.8rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                        <Cpu color="var(--accent-orange)" /> Mission Control
                    </h1>
                    <p style={{ color: 'var(--text-secondary)' }}>System overview and market stabilization monitoring.</p>
                </div>
                <div style={{ display: 'flex', gap: '1rem' }}>
                    <button
                        onClick={resetSimulation}
                        className="glass"
                        style={{ padding: '0.75rem 1.25rem', fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}
                    >
                        <Repeat size={16} /> Reset
                    </button>
                    <button
                        onClick={simulateOversupply}
                        disabled={isSimulating}
                        className="glow-pulse"
                        style={{
                            background: stressIndex > 60 ? '#ef4444' : 'var(--accent-orange)',
                            color: 'white',
                            padding: '0.75rem 1.25rem',
                            borderRadius: '10px',
                            fontWeight: 700,
                            fontSize: '0.9rem',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.5rem',
                            opacity: isSimulating ? 0.6 : 1,
                            cursor: isSimulating ? 'not-allowed' : 'pointer'
                        }}
                    >
                        <AlertTriangle size={16} /> {isSimulating ? 'System Rerouting...' : 'Simulate Oversupply Event'}
                    </button>
                </div>
            </header>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: '20px', flex: 1, minHeight: 0 }}>

                {/* Main Control Area */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>

                    {/* Real-time Map & Truck Tracking */}
                    <div className="glass" style={{ flex: 1, position: 'relative', overflow: 'hidden' }}>
                        <div style={{ position: 'absolute', top: '20px', left: '20px', zIndex: 10, display: 'flex', gap: '10px' }}>
                            <div className="glass" style={{ padding: '8px 15px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                                <div style={{ width: '8px', height: '8px', background: '#10b981', borderRadius: '50%' }} className="glow-pulse" />
                                <span style={{ fontSize: '0.75rem', fontWeight: 600 }}>142 ACTIVE TRUCKS</span>
                            </div>
                        </div>

                        {/* Simulated Map Background */}
                        <div style={{
                            width: '100%',
                            height: '100%',
                            background: 'radial-gradient(circle at center, #e2e8f0 0%, #f1f5f9 100%)',
                            opacity: 0.5
                        }} />

                        <svg width="100%" height="100%" style={{ position: 'absolute', top: 0, left: 0 }}>
                            <path d="M100,200 L400,100 L700,300 M200,400 L500,250" fill="none" stroke="rgba(249,115,22,0.15)" strokeWidth="2" />
                            {/* Animated Trucks */}
                            <TruckIcon x={200} y={150} delay={0} />
                            <TruckIcon x={450} y={220} delay={1} />
                            <TruckIcon x={600} y={180} delay={2} />
                            <TruckIcon x={150} y={350} delay={0.5} />
                        </svg>

                        {/* Market Heatmap Layer (Faded circles) */}
                        <div style={{ position: 'absolute', top: '30%', left: '40%', width: '150px', height: '150px', background: 'var(--accent-orange)', borderRadius: '50%', filter: 'blur(60px)', opacity: stressIndex / 100 * 0.4 }} />
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                        <div className="glass" style={{ padding: '1.5rem' }}>
                            <h3 style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                <Activity size={16} /> Network Throughput
                            </h3>
                            <div style={{ display: 'flex', alignItems: 'flex-end', gap: '10px' }}>
                                <span style={{ fontSize: '2rem', fontWeight: 800 }}>84.5</span>
                                <span style={{ color: '#10b981', fontSize: '0.9rem', marginBottom: '6px' }}>TPS</span>
                            </div>
                        </div>
                        <div className="glass" style={{ padding: '1.5rem' }}>
                            <h3 style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                <Zap size={16} /> Avg. Settlement Time
                            </h3>
                            <div style={{ display: 'flex', alignItems: 'flex-end', gap: '10px' }}>
                                <span style={{ fontSize: '1.25rem', fontWeight: 800 }}>12.4 SECONDS</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Sidebar Status Area */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>

                    <div className="glass" style={{ padding: '1.5rem' }}>
                        <h3 style={{ fontSize: '0.9rem', marginBottom: '1.5rem' }}>Market Stress Index</h3>
                        <div style={{ height: '10px', width: '100%', background: '#e2e8f0', borderRadius: '5px', overflow: 'hidden', marginBottom: '1rem' }}>
                            <motion.div
                                animate={{ width: `${stressIndex}%` }}
                                style={{
                                    height: '100%',
                                    background: stressIndex > 70 ? '#ef4444' : (stressIndex > 40 ? '#f59e0b' : '#10b981'),
                                    boxShadow: '0 0 10px rgba(0,0,0,0.5)'
                                }}
                            />
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                            <span style={{ fontSize: '1.5rem', fontWeight: 800 }}>{stressIndex}%</span>
                            <span style={{
                                color: stressIndex > 70 ? '#ef4444' : '#10b981',
                                fontSize: '0.8rem',
                                fontWeight: 700,
                                textTransform: 'uppercase'
                            }}>
                                {stressIndex > 70 ? 'CRITICAL OVERFLOW' : 'OPERATIONAL'}
                            </span>
                        </div>
                    </div>

                    <div className="glass" style={{ flex: 1, padding: '1.5rem', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
                        <h3 style={{ fontSize: '0.9rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <BarChart size={16} /> Live Blockchain Ticker
                        </h3>
                        <div style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '15px' }}>
                            {transactions.map(tx => (
                                <div key={tx.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--glass-border)', paddingBottom: '10px' }}>
                                    <div>
                                        <p style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--accent-orange)' }}>{tx.type}</p>
                                        <p style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>{tx.id}</p>
                                    </div>
                                    <div style={{ textAlign: 'right' }}>
                                        <p style={{ fontSize: '0.8rem', fontWeight: 700 }}>₹{tx.value}</p>
                                        <p style={{ fontSize: '0.6rem', color: 'var(--text-secondary)' }}>{tx.time}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                </div>
            </div>
        </div>
    )
}

const TruckIcon = ({ x, y, delay }: any) => (
    <motion.g
        initial={{ x, y, opacity: 0 }}
        animate={{
            x: [x, x + 100, x],
            y: [y, y - 50, y],
            opacity: [0, 1, 1, 0]
        }}
        transition={{ duration: 10, repeat: Infinity, delay, ease: "linear" }}
    >
        <rect width="12" height="6" fill="var(--accent-orange)" rx="1" />
        <circle cx="2" cy="7" r="1.5" fill="#94a3b8" />
        <circle cx="10" cy="7" r="1.5" fill="#94a3b8" />
    </motion.g>
)

export default MissionControl
