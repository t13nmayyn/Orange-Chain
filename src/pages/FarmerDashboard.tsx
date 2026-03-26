import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Upload,
    CheckCircle2,
    TrendingUp,
    MapPin,
    Wallet,
    ChevronRight,
    ShieldCheck,
    BarChart3,
    Activity,
    Scan,
    Truck,
    Clock,
    Zap,
    Thermometer,
    Info,
    ArrowRight,
    IndianRupee,
    MonitorCheck
} from 'lucide-react';
import {
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    AreaChart,
    Area
} from 'recharts';
import { useLang } from '../context/LanguageContext';

const generateChartData = () => [
    { name: '08:00', price: 4200 },
    { name: '10:00', price: 4350 },
    { name: '12:00', price: 4100 },
    { name: '14:00', price: 4400 },
    { name: '16:00', price: 4600 },
    { name: '18:00', price: 4800 },
    { name: '20:00', price: 4750 },
];

const FarmerDashboard = () => {
    const { t, farmerMode, agentMode } = useLang();
    const [step, setStep] = useState(1);
    const [isUploading, setIsUploading] = useState(false);
    const [chartData, setChartData] = useState(generateChartData());
    const [distanceKm, setDistanceKm] = useState(200);
    const [uploadedImage, setUploadedImage] = useState<string | null>(null);
    const [spoilageResult, setSpoilageResult] = useState<any>(null);

    const [dIndex, setDIndex] = useState(84.2);
    const [sFlow, setSFlow] = useState(12.8);

    // High-Frequency System Telemetry Simulation
    useEffect(() => {
        const interval = setInterval(() => {
            // Price Velocity Update
            setChartData(prev => {
                const lastPrice = prev[prev.length - 1].price;
                const change = (Math.random() * 60 - 30);
                const newData = [...prev.slice(1), { 
                    name: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }), 
                    price: Math.max(3500, lastPrice + change)
                }];
                return newData;
            });

            // Grid Metrics Update
            setDIndex(prev => Math.min(100, Math.max(70, prev + (Math.random() * 0.4 - 0.2))));
            setSFlow(prev => Math.min(25, Math.max(5, prev + (Math.random() * 0.2 - 0.1))));
        }, 3000);
        return () => clearInterval(interval);
    }, []);

    const handleUpload = async () => {
        setIsUploading(true);
        await new Promise(r => setTimeout(r, 2800));
        
        // Mock Analysis Logic (same as QualityAnalysis.tsx)
        const combined = 60 + Math.random() * 35;
        let grade, safeH, safeD, rec, spoilH;

        if (combined >= 85 && distanceKm < 400) {
            grade = 'premium'; safeH = 12; spoilH = 18; safeD = 800;
            rec = 'Store at 8–12°C. Ideal for export.';
        } else if (combined >= 70 && distanceKm < 700) {
            grade = 'good'; safeH = 8; spoilH = 14; safeD = 600;
            rec = 'Store at 10–15°C. Sell within 3 days.';
        } else {
            grade = 'risk'; safeH = 4; spoilH = 8; safeD = 300;
            rec = 'Sell immediately at local mandi.';
        }

        setSpoilageResult({
            grade,
            safeTransportHours: safeH,
            spoilageAfterHours: spoilH,
            safeDistanceKm: safeD,
            storageRec: rec,
            colorScore: Math.round(combined),
            textureScore: Math.round(combined - 5)
        });
        
        setIsUploading(false);
        setStep(2);
    };

    return (
        <div style={{ padding: '2rem', height: 'calc(100vh - 70px)', overflowY: 'auto', background: '#f8fafc' }}>
            <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
                {agentMode ? (
                    <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
                        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
                            <div style={{ 
                                display: 'inline-flex', alignItems: 'center', gap: '1rem', 
                                background: 'rgba(99, 102, 241, 0.1)', padding: '1rem 2rem', 
                                borderRadius: '50px', border: '1px solid rgba(99, 102, 241, 0.3)', marginBottom: '1.5rem' 
                            }}>
                                <MonitorCheck size={28} color="#6366f1" />
                                <span style={{ fontWeight: 900, color: '#6366f1', fontSize: '1.4rem', letterSpacing: '1px' }}>{t('agent.mode')}</span>
                            </div>
                            <h1 style={{ fontSize: '4rem', fontWeight: 950, color: '#1e293b', letterSpacing: '-2px', marginBottom: '1rem' }}>Welcome, Village Agent</h1>
                            <p style={{ fontSize: '1.5rem', color: '#64748b', fontWeight: 600 }}>Center ID: VSC-MAH-420 • Assisting farmers with digital logistics.</p>
                        </div>

                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '2.5rem' }}>
                            <AgentTaskCard icon={<IndianRupee size={48} />} label={t('agent.checkPrice')} color="#10b981" />
                            <AgentTaskCard icon={<Truck size={48} />} label={t('agent.bookTransport')} color="#0ea5e9" />
                            <AgentTaskCard icon={<Scan size={48} />} label={t('agent.checkQuality')} color="#8b5cf6" />
                            <AgentTaskCard icon={<Wallet size={48} />} label={t('agent.viewPayments')} color="#6366f1" />
                        </div>

                        <div style={{ marginTop: '5rem', padding: '3rem', background: 'white', borderRadius: '40px', border: '1px solid #e2e8f0', boxShadow: '0 20px 60px rgba(0,0,0,0.05)' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2.5rem' }}>
                                <h2 style={{ fontSize: '2rem', fontWeight: 900 }}>Center Terminal Log</h2>
                                <button style={{ background: '#f8fafc', border: '1px solid #e2e8f0', padding: '1rem 2rem', borderRadius: '18px', fontWeight: 850 }}>VIEW ALL RECORDS</button>
                            </div>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                                {[1, 2, 3].map(i => (
                                    <div key={i} style={{ padding: '2rem', background: '#f8fafc', borderRadius: '25px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                        <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
                                            <div style={{ width: '60px', height: '60px', background: 'white', border: '1px solid #e2e8f0', borderRadius: '15px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                                <TrendingUp size={24} color="#10b981" />
                                            </div>
                                            <div>
                                                <p style={{ fontWeight: 900, fontSize: '1.2rem' }}>Farmer: Ravindra Deshmukh ({i})</p>
                                                <p style={{ fontSize: '1rem', color: '#64748b', fontWeight: 600 }}>Action: Market Rate Inquiry • Local Mandi</p>
                                            </div>
                                        </div>
                                        <div style={{ textAlign: 'right' }}>
                                            <span style={{ color: '#10b981', fontWeight: 900, fontSize: '1.1rem' }}>VERIFIED</span>
                                            <p style={{ fontSize: '0.8rem', color: '#94a3b8', fontWeight: 700 }}>BLOCK #2847291</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                ) : (
                    <>
                        <header style={{ marginBottom: '2.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', marginBottom: '0.5rem' }}>
                            <span style={{ padding: '6px 12px', background: '#fff', border: '1px solid #e2e8f0', borderRadius: '50px', fontSize: '0.7rem', fontWeight: 800, color: '#64748b' }}>
                                {t('status.farmerPortal')} • ID: OC-982
                            </span>
                        </div>
                        <h1 style={{ fontSize: farmerMode ? '3rem' : '2.5rem', fontWeight: 900, letterSpacing: '-1.5px', color: '#1a202c' }}>
                            {t('dashboard.title')}
                        </h1>
                    </div>
                    
                    <div style={{ display: 'flex', gap: '1rem' }}>
                        <div className="glass" style={{ padding: farmerMode ? '1.5rem 2rem' : '1rem 1.5rem', background: '#fff', border: '1px solid #e2e8f0', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                            <div style={{ padding: '10px', background: 'rgba(249, 115, 22, 0.1)', borderRadius: '12px' }}>
                                <Wallet size={farmerMode ? 28 : 20} color="var(--accent-orange)" />
                            </div>
                            <div>
                                <p style={{ fontSize: '0.65rem', fontWeight: 800, color: '#94a3b8', textTransform: 'uppercase' }}>{t('dashboard.availableCapital')}</p>
                                <p style={{ fontSize: farmerMode ? '1.6rem' : '1.25rem', fontWeight: 900 }}>420.85 <span style={{ color: 'var(--accent-orange)', fontSize: '0.9rem' }}>POL</span></p>
                            </div>
                        </div>
                    </div>
                </header>

                <div style={{ display: 'grid', gridTemplateColumns: farmerMode ? '1fr' : '1fr 400px', gap: '2rem' }}>
                    {/* Main Workflow Area */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                        
                        <AnimatePresence mode="wait">
                            {step === 1 && (
                                <motion.div 
                                    initial={{ opacity: 0, y: 20 }} 
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, scale: 0.95 }}
                                    className="glass" 
                                    style={{ padding: farmerMode ? '5rem 2rem' : '4rem 2rem', textAlign: 'center', background: '#fff', border: '1px solid #e2e8f0' }}
                                >
                                    <div style={{ position: 'relative', width: '100px', height: '100px', margin: '0 auto 2rem' }}>
                                        <div style={{ position: 'absolute', inset: 0, border: '2px dashed var(--accent-orange)', borderRadius: '50%' }} className="glow-pulse" />
                                        <div style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                            <Upload size={40} color="var(--accent-orange)" />
                                        </div>
                                    </div>
                                    <h2 style={{ fontSize: farmerMode ? '2.5rem' : '1.8rem', fontWeight: 900, marginBottom: '1rem' }}>{t('dashboard.analyzeProduct')}</h2>
                                    <p style={{ color: '#64748b', maxWidth: '600px', margin: '0 auto 2.5rem', lineHeight: 1.6, fontWeight: 600, fontSize: farmerMode ? '1.2rem' : '1rem' }}>
                                        {t('ai.explanation')}
                                    </p>

                                    {/* Transport Distance Input for AI Analysis */}
                                    <div style={{ maxWidth: '400px', margin: '0 auto 2.5rem', textAlign: 'left', background: '#f8fafc', padding: '1.5rem', borderRadius: '20px', border: '1px solid #e2e8f0' }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
                                            <Truck size={20} color="var(--accent-orange)" />
                                            <span style={{ fontWeight: 800, fontSize: '0.9rem' }}>{t('dashboard.transportDistance')}</span>
                                        </div>
                                        <input 
                                            type="range" min="50" max="1000" step="50" 
                                            value={distanceKm} 
                                            onChange={(e) => setDistanceKm(parseInt(e.target.value))}
                                            style={{ width: '100%', accentColor: 'var(--accent-orange)', marginBottom: '0.5rem' }}
                                        />
                                        <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 900, color: 'var(--accent-orange)' }}>
                                            <span>50 km</span>
                                            <span>{distanceKm} km</span>
                                            <span>1000 km</span>
                                        </div>
                                    </div>
                                    
                                    <label style={{
                                        position: 'relative',
                                        display: 'inline-flex',
                                        alignItems: 'center',
                                        gap: '0.8rem',
                                        background: 'var(--accent-orange)',
                                        color: 'white',
                                        padding: farmerMode ? '1.5rem 4rem' : '1.25rem 3rem',
                                        borderRadius: '20px',
                                        fontWeight: 900,
                                        cursor: 'pointer',
                                        fontSize: farmerMode ? '1.2rem' : '1rem',
                                        boxShadow: '0 15px 30px -10px rgba(249, 115, 22, 0.4)',
                                        transition: 'all 0.2s'
                                    }} className="glass-hover">
                                        <Scan size={24} />
                                        {isUploading ? t('dashboard.scanning') : t('dashboard.startAiGrading')}
                                        <input type="file" accept="image/*" style={{ display: 'none' }} 
                                            onChange={(e) => {
                                                if(e.target.files?.[0]) {
                                                    setUploadedImage(URL.createObjectURL(e.target.files[0]));
                                                    handleUpload();
                                                }
                                            }} 
                                        />
                                    </label>
                                </motion.div>
                            )}

                            {step >= 2 && spoilageResult && (
                                <motion.div 
                                    initial={{ opacity: 0, x: -20 }} 
                                    animate={{ opacity: 1, x: 0 }} 
                                    className="glass" 
                                    style={{ padding: '2.5rem', background: '#fff', border: '1px solid #e2e8f0' }}
                                >
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2.5rem' }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
                                            <div style={{ padding: '10px', background: '#10b981', borderRadius: '12px' }}>
                                                <Activity size={22} color="white" />
                                            </div>
                                            <h3 style={{ fontSize: farmerMode ? '1.8rem' : '1.3rem', fontWeight: 900 }}>{t('dashboard.spoilageTitle')}</h3>
                                        </div>
                                        <div style={{ display: 'flex', gap: '0.5rem' }}>
                                            <span style={{ padding: '6px 14px', background: 'rgba(16, 185, 129, 0.1)', color: '#10b981', borderRadius: '50px', fontSize: '0.75rem', fontWeight: 800 }}>AI CERTIFIED</span>
                                            <button onClick={() => setStep(1)} style={{ padding: '6px 14px', background: '#f1f5f9', color: '#64748b', borderRadius: '50px', border: 'none', fontSize: '0.75rem', fontWeight: 800, cursor: 'pointer' }}>RE-SCAN</button>
                                        </div>
                                    </div>

                                    <div style={{ display: 'grid', gridTemplateColumns: farmerMode ? '1fr' : '200px 1fr', gap: '3rem', alignItems: 'center' }}>
                                        {!farmerMode && (
                                            <div style={{
                                                height: '240px',
                                                borderRadius: '30px',
                                                background: `url("${uploadedImage || 'https://images.unsplash.com/photo-1557800636-894a64c1696f?auto=format&fit=crop&w=400&q=80'}")`,
                                                backgroundSize: 'cover',
                                                backgroundPosition: 'center',
                                                border: '6px solid #fff',
                                                boxShadow: '0 25px 50px rgba(0,0,0,0.1)'
                                            }} />
                                        )}
                                        
                                        <div style={{ display: 'grid', gridTemplateColumns: farmerMode ? '1fr 1fr' : '1fr 1fr', gap: '1.5rem' }}>
                                            <div style={{ padding: '1.5rem', background: '#f8fafc', borderRadius: '24px', border: '1px solid #e2e8f0' }}>
                                                <p style={{ fontSize: '0.75rem', fontWeight: 800, color: '#94a3b8', textTransform: 'uppercase', marginBottom: '0.5rem' }}>{t('dashboard.qualityGrade')}</p>
                                                <p style={{ fontSize: farmerMode ? '2rem' : '1.8rem', fontWeight: 950, color: 'var(--accent-orange)', lineHeight: 1 }}>{t(`ai.${spoilageResult.grade}`)}</p>
                                            </div>
                                            <div style={{ padding: '1.5rem', background: '#f0fdf4', borderRadius: '24px', border: '1px solid #dcfce7' }}>
                                                <p style={{ fontSize: '0.75rem', fontWeight: 800, color: '#10b981', textTransform: 'uppercase', marginBottom: '0.5rem' }}>{t('dashboard.safeTransportTime')}</p>
                                                <p style={{ fontSize: farmerMode ? '2rem' : '1.8rem', fontWeight: 950, color: '#166534', lineHeight: 1 }}>{spoilageResult.safeTransportHours} Hrs</p>
                                            </div>
                                            <div style={{ padding: '1.5rem', background: '#eff6ff', borderRadius: '24px', border: '1px solid #dbeafe' }}>
                                                <p style={{ fontSize: '0.75rem', fontWeight: 800, color: '#3b82f6', textTransform: 'uppercase', marginBottom: '0.5rem' }}>{t('dashboard.safeDistance')}</p>
                                                <p style={{ fontSize: farmerMode ? '2rem' : '1.8rem', fontWeight: 950, color: '#1e40af', lineHeight: 1 }}>{spoilageResult.safeDistanceKm} Km</p>
                                            </div>
                                            <div style={{ padding: '1.5rem', background: '#fff7ed', borderRadius: '24px', border: '1px solid #ffedd5' }}>
                                                <p style={{ fontSize: '0.75rem', fontWeight: 800, color: '#f97316', textTransform: 'uppercase', marginBottom: '0.5rem' }}>{t('dashboard.storageRec')}</p>
                                                <p style={{ fontSize: farmerMode ? '1.1rem' : '0.95rem', fontWeight: 800, color: '#9a3412', lineHeight: 1.4 }}>{spoilageResult.storageRec}</p>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Explanation Panel */}
                                    <div style={{ marginTop: '2rem', padding: '1.5rem', background: 'rgba(249,115,22,0.04)', border: '1px solid rgba(249,115,22,0.1)', borderRadius: '20px', display: 'flex', gap: '1rem', alignItems: 'center' }}>
                                        <Info size={20} color="var(--accent-orange)" />
                                        <p style={{ fontSize: '0.9rem', fontWeight: 600, color: '#475569' }}>{t('ai.explanation')}</p>
                                    </div>
                                </motion.div>
                            )}

                            {step === 2 && (
                                <motion.div 
                                    initial={{ opacity: 0, y: 10 }} 
                                    animate={{ opacity: 1, y: 0 }} 
                                    className="glass" 
                                    style={{ padding: '2.5rem', background: 'linear-gradient(135deg, #fff 0%, #fefcfb 100%)', border: '1px solid #e2e8f0' }}
                                >
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1.5rem' }}>
                                        <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
                                            <div style={{ width: '64px', height: '64px', background: '#fff', borderRadius: '20px', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 10px 20px rgba(0,0,0,0.05)' }}>
                                                <MapPin size={30} color="var(--accent-orange)" />
                                            </div>
                                            <div>
                                                <h4 style={{ fontSize: farmerMode ? '1.5rem' : '1.2rem', fontWeight: 900 }}>Nagpur Central Hub</h4>
                                                <p style={{ color: '#64748b', fontWeight: 700, fontSize: farmerMode ? '1.1rem' : '1rem' }}>Optimal Trading Destination • Surging Demand</p>
                                            </div>
                                        </div>
                                        <button
                                            onClick={() => setStep(3)}
                                            style={{
                                                background: '#1a202c',
                                                color: 'white',
                                                padding: farmerMode ? '1.5rem 3rem' : '1rem 2rem',
                                                borderRadius: '16px',
                                                fontWeight: 900,
                                                fontSize: farmerMode ? '1.2rem' : '1rem',
                                                display: 'flex',
                                                alignItems: 'center',
                                                gap: '0.8rem',
                                                cursor: 'pointer',
                                                border: 'none',
                                                boxShadow: '0 10px 25px rgba(0,0,0,0.1)'
                                            }}
                                        >
                                            {t('btn.acceptAllocation')} <ChevronRight size={20} />
                                        </button>
                                    </div>
                                </motion.div>
                            )}

                            {step >= 3 && (
                                <motion.div 
                                    initial={{ opacity: 0, y: 10 }} 
                                    animate={{ opacity: 1, y: 0 }} 
                                    className="glass" 
                                    style={{ padding: '2.5rem', background: '#fff', border: '1px solid #e2e8f0' }}
                                >
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '3rem' }}>
                                        <h3 style={{ fontSize: farmerMode ? '1.7rem' : '1.2rem', fontWeight: 900 }}>{t('blockchain.escrow')}</h3>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', color: '#10b981', fontWeight: 900, fontSize: '0.85rem' }}>
                                            <ShieldCheck size={20} /> {t('blockchain.verified')}
                                        </div>
                                    </div>

                                    <div style={{ display: 'flex', justifyContent: 'space-between', position: 'relative', padding: farmerMode ? '0' : '0 2rem', overflowX: 'auto' }}>
                                        {!farmerMode && <div style={{ position: 'absolute', top: '16px', left: '4rem', right: '4rem', height: '2px', background: '#f1f5f9', zIndex: 0 }} />}
                                        <TimelineNode label="Buyer Deposit" active={step >= 3} completed={step > 3} farmerMode={farmerMode} />
                                        <TimelineNode label="Auction Close" active={step >= 3} completed={step > 3} farmerMode={farmerMode} />
                                        <TimelineNode label="Logistics Pick" active={step >= 4} completed={step > 4} farmerMode={farmerMode} />
                                        <TimelineNode label="Node Release" active={step >= 5} completed={step > 5} farmerMode={farmerMode} />
                                    </div>

                                    {step === 3 && (
                                        <div style={{ marginTop: '3.5rem', padding: '2rem', background: 'rgba(16, 185, 129, 0.03)', borderRadius: '24px', border: '1px solid rgba(16, 185, 129, 0.1)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1.5rem' }}>
                                            <div>
                                                <p style={{ fontSize: '0.8rem', fontWeight: 900, color: '#10b981', textTransform: 'uppercase', marginBottom: '0.5rem' }}>Funds Locked in Contract</p>
                                                <p style={{ fontSize: farmerMode ? '2.5rem' : '2rem', fontWeight: 950 }}>₹52,500 <span style={{ fontSize: '1rem', color: '#64748b', fontWeight: 700 }}>INR PEGGED</span></p>
                                            </div>
                                            <button 
                                                onClick={() => setStep(4)}
                                                style={{ background: '#10b981', border: 'none', padding: farmerMode ? '1.5rem 3rem' : '1.1rem 2.5rem', borderRadius: '16px', fontWeight: 900, color: 'white', fontSize: farmerMode ? '1.2rem' : '1rem', cursor: 'pointer', boxShadow: '0 10px 20px rgba(16,185,129,0.2)' }}
                                            >
                                                {t('btn.confirmDispatch')}
                                            </button>
                                        </div>
                                    )}
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>

                    {/* Right Side Intelligence (Simplified in Farmer Mode) */}
                    {!farmerMode ? (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                            <div className="glass" style={{ padding: '2rem', background: '#fff', border: '1px solid #e2e8f0' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                                    <h3 style={{ fontSize: '1rem', fontWeight: 900, display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                                        <BarChart3 size={18} color="var(--accent-orange)" /> {t('dashboard.spotPrice')}
                                    </h3>
                                    <div style={{ padding: '4px 10px', background: 'rgba(16, 185, 129, 0.1)', color: '#10b981', borderRadius: '50px', fontSize: '0.7rem', fontWeight: 900 }}>
                                        +12% LIVE
                                    </div>
                                </div>
                                
                                <div style={{ height: '220px', width: '100%' }}>
                                    <ResponsiveContainer width="100%" height="100%">
                                        <AreaChart data={chartData}>
                                            <defs>
                                                <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                                                    <stop offset="5%" stopColor="var(--accent-orange)" stopOpacity={0.1}/>
                                                    <stop offset="95%" stopColor="var(--accent-orange)" stopOpacity={0}/>
                                                </linearGradient>
                                            </defs>
                                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                                            <XAxis dataKey="name" hide />
                                            <YAxis hide domain={['dataMin - 100', 'dataMax + 100']} />
                                            <Tooltip 
                                                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 20px rgba(0,0,0,0.05)', fontWeight: 800 }}
                                            />
                                            <Area type="monotone" dataKey="price" stroke="var(--accent-orange)" strokeWidth={3} fillOpacity={1} fill="url(#colorPrice)" />
                                        </AreaChart>
                                    </ResponsiveContainer>
                                </div>

                                <div style={{ marginTop: '1.5rem', display: 'flex', gap: '1rem' }}>
                                    <div style={{ flex: 1, padding: '1rem', background: '#f8fafc', borderRadius: '16px', textAlign: 'center' }}>
                                        <p style={{ fontSize: '0.65rem', fontWeight: 900, color: '#94a3b8', letterSpacing: '0.5px' }}>D-INDEX</p>
                                        <p style={{ fontWeight: 950, fontSize: '1.2rem', color: '#1e293b' }}>{dIndex.toFixed(1)}</p>
                                    </div>
                                    <div style={{ flex: 1, padding: '1rem', background: '#f8fafc', borderRadius: '16px', textAlign: 'center' }}>
                                        <p style={{ fontSize: '0.65rem', fontWeight: 900, color: '#94a3b8', letterSpacing: '0.5px' }}>S-FLOW</p>
                                        <p style={{ fontWeight: 950, fontSize: '1.2rem', color: '#1e293b' }}>{sFlow.toFixed(1)}t/h</p>
                                    </div>
                                </div>
                            </div>

                            <div className="glass" style={{ padding: '2rem', background: '#fff', border: '1px solid #e2e8f0' }}>
                                <h3 style={{ fontSize: '1rem', fontWeight: 900, marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                                    <TrendingUp size={18} color="#10b981" /> {t('dashboard.predictedGains')}
                                </h3>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                    <OptimizerRow label="Local Mandi" value="₹46,200" sub="Immediate" />
                                    <OptimizerRow label="Regional Hub" value="₹52,500" sub="Next 24h" highlight />
                                    <OptimizerRow label="Export Terminal" value="₹64,800" sub="Next 120h" />
                                </div>
                            </div>

                            <div className="glass" style={{ padding: '2rem', background: '#fff', border: '1px solid #e2e8f0' }}>
                                <h3 style={{ fontSize: '1rem', fontWeight: 900, marginBottom: '1.5rem' }}>{t('dashboard.operationHistory')}</h3>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                                    <HistoryItem date="14 MAR" qty="1.8 Tons" value="₹92K" />
                                    <HistoryItem date="10 MAR" qty="2.4 Tons" value="₹124K" />
                                    <HistoryItem date="02 MAR" qty="0.9 Tons" value="₹42K" />
                                </div>
                            </div>
                        </div>
                    ) : (
                        /* Simple Farmer Mode Cards */
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
                            <div className="glass" style={{ padding: '2rem', background: '#fff', border: '1px solid #e2e8f0', display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                                <div style={{ padding: '15px', background: 'rgba(16, 185, 129, 0.1)', borderRadius: '16px' }}>
                                    <TrendingUp size={32} color="#10b981" />
                                </div>
                                <div style={{ flex: 1 }}>
                                    <p style={{ fontSize: '1rem', fontWeight: 800, color: '#64748b' }}>Current Market Price</p>
                                    <p style={{ fontSize: '2.5rem', fontWeight: 950, color: '#1e293b' }}>₹4,600 <span style={{ fontSize: '0.9rem', color: '#10b981' }}>▲ High</span></p>
                                </div>
                                <ArrowRight size={24} color="#cbd5e1" />
                            </div>

                            <div className="glass" style={{ padding: '2rem', background: '#fff', border: '1px solid #e2e8f0', display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                                <div style={{ padding: '15px', background: 'rgba(139, 92, 246, 0.1)', borderRadius: '16px' }}>
                                    <Truck size={32} color="#8b5cf6" />
                                </div>
                                <div style={{ flex: 1 }}>
                                    <p style={{ fontSize: '1rem', fontWeight: 800, color: '#64748b' }}>Active Shipments</p>
                                    <p style={{ fontSize: '2.5rem', fontWeight: 950, color: '#1e293b' }}>2 <span style={{ fontSize: '0.9rem', color: '#8b5cf6' }}>In Transit</span></p>
                                </div>
                                <ArrowRight size={24} color="#cbd5e1" />
                            </div>
                        </div>
                    )}
                    </div>

                    {/* Floating Voice Assistant Button for Dashboard */}
                    <div style={{ position: 'fixed', bottom: '2rem', right: '2rem', zIndex: 100 }}>
                        <button
                          onClick={() => document.getElementById('voice-assistant-btn')?.click()}
                          style={{
                            width: '70px', height: '70px', borderRadius: '24px',
                            background: 'var(--accent-orange)', color: 'white',
                            border: 'none', boxShadow: '0 20px 40px rgba(249,115,22,0.4)',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            cursor: 'pointer', transition: 'all 0.3s'
                          }}
                          onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.1)'}
                          onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
                        >
                            <Activity size={32} />
                        </button>
                    </div>
                </>
                )}
            </div>
        </div>
    );
};

const AgentTaskCard = ({ icon, label, color }: { icon: any, label: string, color: string }) => (
    <motion.button
        whileHover={{ scale: 1.05, translateY: -8 }}
        whileTap={{ scale: 0.95 }}
        style={{
            background: 'white', padding: '4rem 2rem', borderRadius: '40px',
            border: `1px solid #e2e8f0`, boxShadow: '0 20px 50px rgba(0,0,0,0.03)',
            display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '2rem',
            cursor: 'pointer', outline: 'none', transition: 'all 0.3s'
        }}
    >
        <div style={{ 
            width: '120px', height: '120px', background: `${color}15`, 
            borderRadius: '35px', display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: color
        }}>
            {icon}
        </div>
        <span style={{ fontSize: '2.2rem', fontWeight: 950, color: '#1e293b', letterSpacing: '-1px' }}>{label}</span>
    </motion.button>
);

const TimelineNode = ({ label, active, completed, farmerMode }: any) => (
    <div style={{ display: 'flex', flexDirection: farmerMode ? 'row' : 'column', alignItems: 'center', gap: '1rem', zIndex: 1, marginBottom: farmerMode ? '1.5rem' : '0' }}>
        <div style={{
            width: farmerMode ? '48px' : '32px', height: farmerMode ? '48px' : '32px',
            background: completed ? '#10b981' : (active ? 'var(--accent-orange)' : '#f1f5f9'),
            borderRadius: '50%', border: '4px solid #fff',
            boxShadow: active ? '0 0 20px rgba(249, 115, 22, 0.3)' : 'none',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: 'white', transition: 'all 0.3s', flexShrink: 0
        }}>
            {completed ? <CheckCircle2 size={farmerMode ? 24 : 16} /> : <div style={{ width: '8px', height: '8px', background: 'white', borderRadius: '50%' }} />}
        </div>
        <span style={{ fontSize: farmerMode ? '1.1rem' : '0.65rem', fontWeight: 900, color: active ? '#1a202c' : '#94a3b8' }}>{label}</span>
    </div>
);

const OptimizerRow = ({ label, value, sub, highlight }: any) => (
    <div style={{ 
        display: 'flex', justifyContent: 'space-between', alignItems: 'center', 
        padding: '0.75rem 1rem', background: highlight ? 'rgba(16, 185, 129, 0.05)' : '#f8fafc',
        borderRadius: '12px', border: highlight ? '1px solid rgba(16, 185, 129, 0.1)' : '1px solid transparent'
    }}>
        <div>
            <p style={{ fontSize: '0.85rem', fontWeight: 800 }}>{label}</p>
            <p style={{ fontSize: '0.7rem', color: '#94a3b8', fontWeight: 600 }}>{sub}</p>
        </div>
        <p style={{ fontWeight: 900, color: highlight ? '#10b981' : '#1a202c' }}>{value}</p>
    </div>
);

const HistoryItem = ({ date, qty, value }: any) => (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
            <p style={{ fontSize: '0.85rem', fontWeight: 800 }}>{qty}</p>
            <p style={{ fontSize: '0.7rem', color: '#94a3b8', fontWeight: 600 }}>{date} • PROCESSED</p>
        </div>
        <p style={{ fontWeight: 900 }}>{value}</p>
    </div>
);


export default FarmerDashboard;
