import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
    Search,
    Filter,
    MapPin,
    Star,
    Gavel,
    ShieldCheck,
    Lock,
    X,
    CreditCard
} from 'lucide-react'

const BuyerDashboard = () => {
    const [lots, setLots] = useState<any[]>([]);
    const [selectedLot, setSelectedLot] = useState<any>(null);
    const [showEscrowModal, setShowEscrowModal] = useState(false);
    const [marketTrend, setMarketTrend] = useState('BULLISH');

    // Fetch and Real-time Simulation
    useEffect(() => {
        const fetchProduce = async () => {
            try {
                const res = await fetch('http://localhost:5000/api/buyer/produce');
                const data = await res.json();
                const initialLots = (res.ok && data.length > 0) ? data.map((item: any) => ({
                    id: item._id,
                    origin: item.location || 'Maharashtra',
                    qty: `${item.quantity} Tons`,
                    grade: item.aiGrade || 'A',
                    price: item.pricePerKg * 1000, // Normalized to ton
                    trust: item.farmerId?.trustScore || 98,
                    img: 'https://images.unsplash.com/photo-1611080626919-7cf5a9dbab5b?auto=format&fit=crop&w=300&q=80',
                    farmerId: item.farmerId?._id
                })) : [
                    { id: '1', origin: 'Wardha, MH', qty: '4.2 Tons', grade: 'A', price: 45000, trust: 98, img: 'https://images.unsplash.com/photo-1611080626919-7cf5a9dbab5b?auto=format&fit=crop&w=300&q=80' },
                    { id: '2', origin: 'Nagpur, MH', qty: '8.5 Tons', grade: 'B+', price: 41200, trust: 94, img: 'https://images.unsplash.com/photo-1594481073801-443b7bac78fd?auto=format&fit=crop&w=300&q=80' },
                    { id: '3', origin: 'Amravati, MH', qty: '2.1 Tons', grade: 'A+', price: 48500, trust: 99, img: 'https://images.unsplash.com/photo-1557800636-894a64c1696f?auto=format&fit=crop&w=300&q=80' },
                ];
                setLots(initialLots);
            } catch (err) {
                setLots([
                    { id: '1', origin: 'Wardha, MH', qty: '4.2 Tons', grade: 'A', price: 45000, trust: 98, img: 'https://images.unsplash.com/photo-1611080626919-7cf5a9dbab5b?auto=format&fit=crop&w=300&q=80' },
                    { id: '2', origin: 'Nagpur, MH', qty: '8.5 Tons', grade: 'B+', price: 41200, trust: 94, img: 'https://images.unsplash.com/photo-1594481073801-443b7bac78fd?auto=format&fit=crop&w=300&q=80' },
                ]);
            }
        };
        fetchProduce();

        const interval = setInterval(() => {
            setLots(prev => prev.map(lot => ({
                ...lot,
                price: lot.price + (Math.random() * 200 - 100)
            })));
            if (Math.random() > 0.8) setMarketTrend(prev => prev === 'BULLISH' ? 'BEARISH' : 'BULLISH');
        }, 4000);

        return () => clearInterval(interval);
    }, []);

    return (
        <div style={{ padding: '2rem', maxWidth: '1400px', margin: '0 auto', background: '#f8fafc', minHeight: '100vh' }}>
            <header style={{ marginBottom: '3rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                    <h1 style={{ fontSize: '2.5rem', fontWeight: 950, letterSpacing: '-2px', color: '#1e293b' }}>Global Procurement Terminal</h1>
                    <p style={{ color: 'var(--text-secondary)', fontWeight: 600, fontSize: '1.1rem', marginTop: '0.4rem' }}>Real-time spatial auctioning with autonomous escrow guarantees.</p>
                </div>
                <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
                    <div style={{ textAlign: 'right', padding: '0.5rem 1.5rem', background: 'white', borderRadius: '15px', border: '1px solid #e2e8f0' }}>
                        <p style={{ fontSize: '0.75rem', color: '#94a3b8', fontWeight: 800, letterSpacing: '1px', marginBottom: '0.2rem' }}>SENTIMENT</p>
                        <p style={{ fontSize: '1.4rem', fontWeight: 950, color: marketTrend === 'BULLISH' ? '#10b981' : '#ef4444' }}>{marketTrend}</p>
                    </div>
                </div>
            </header>

            {/* Search & Filter */}
            <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem' }}>
                <div className="glass" style={{ flex: 1, padding: '0.75rem 1.25rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <Search size={20} color="var(--text-secondary)" />
                    <input
                        type="text"
                        placeholder="Search by location, grade, or lot size..."
                        style={{
                            background: 'transparent',
                            border: 'none',
                            color: 'var(--text-primary)',
                            fontSize: '1rem',
                            width: '100%',
                            outline: 'none'
                        }}
                    />
                </div>
                <button className="glass" style={{ padding: '0.75rem 1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <Filter size={18} /> Filters
                </button>
            </div>

            {/* Grid of Lots */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '20px' }}>
                {lots.map(lot => (
                    <motion.div
                        key={lot.id}
                        whileHover={{ y: -5 }}
                        className="glass glass-hover"
                        style={{ overflow: 'hidden', padding: '0', cursor: 'pointer' }}
                        onClick={() => setSelectedLot(lot)}
                    >
                        <div style={{
                            height: '160px',
                            background: `url("${lot.img}")`,
                            backgroundSize: 'cover',
                            backgroundPosition: 'center',
                            position: 'relative'
                        }}>
                            <div style={{
                                position: 'absolute',
                                top: '12px',
                                right: '12px',
                                background: 'rgba(0,0,0,0.6)',
                                backdropFilter: 'blur(4px)',
                                padding: '4px 10px',
                                borderRadius: '20px',
                                fontSize: '0.75rem',
                                fontWeight: 600,
                                color: 'var(--accent-orange)',
                                border: '1px solid var(--accent-orange)'
                            }}>
                                Grade {lot.grade}
                            </div>
                        </div>
                        <div style={{ padding: '1.25rem' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                                <h3 style={{ fontSize: '1.1rem' }}>{lot.qty}</h3>
                                <p style={{ fontWeight: 700, color: 'var(--accent-orange)' }}>₹{lot.price}</p>
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: '1.25rem' }}>
                                <MapPin size={14} /> {lot.origin}
                            </div>

                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid var(--glass-border)', paddingTop: '1rem' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                                    <Star size={14} fill="#f59e0b" color="#f59e0b" />
                                    <span style={{ fontSize: '0.85rem', fontWeight: 600 }}>{lot.trust}% Trust Score</span>
                                </div>
                                <Gavel size={18} color="var(--text-secondary)" />
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>

            {/* Detailed View Modal (Simple overlay for now) */}
            <AnimatePresence>
                {selectedLot && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        style={{
                            position: 'fixed',
                            top: 0,
                            left: 0,
                            right: 0,
                            bottom: 0,
                            background: 'rgba(0,0,0,0.4)',
                            backdropFilter: 'blur(8px)',
                            zIndex: 1000,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            padding: '2rem'
                        }}
                    >
                        <motion.div
                            initial={{ scale: 0.9, y: 20 }}
                            animate={{ scale: 1, y: 0 }}
                            className="glass"
                            style={{ width: '100%', maxWidth: '800px', maxHeight: '90vh', overflow: 'auto', position: 'relative' }}
                        >
                            <button
                                onClick={() => setSelectedLot(null)}
                                style={{ position: 'absolute', top: '20px', right: '20px', color: 'var(--text-primary)', zIndex: 10 }}
                            >
                                <X size={24} />
                            </button>

                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr' }}>
                                <div style={{
                                    height: '400px',
                                    background: `url("${selectedLot.img}")`,
                                    backgroundSize: 'cover',
                                    backgroundPosition: 'center'
                                }} />
                                <div style={{ padding: '2.5rem' }}>
                                    <span style={{ color: 'var(--accent-orange)', fontSize: '0.8rem', fontWeight: 700, textTransform: 'uppercase' }}>Available Parcel</span>
                                    <h2 style={{ fontSize: '2rem', marginTop: '0.5rem', marginBottom: '1rem' }}>{selectedLot.qty} of Oranges</h2>

                                    <div style={{ display: 'flex', gap: '2rem', marginBottom: '2rem' }}>
                                        <div>
                                            <p style={{ color: 'var(--text-secondary)', fontSize: '0.8rem' }}>Grade</p>
                                            <p style={{ fontSize: '1.25rem', fontWeight: 700 }}>{selectedLot.grade}</p>
                                        </div>
                                        <div>
                                            <p style={{ color: 'var(--text-secondary)', fontSize: '0.8rem' }}>Base Price</p>
                                            <p style={{ fontSize: '1.25rem', fontWeight: 700 }}>₹{selectedLot.price}/T</p>
                                        </div>
                                        <div>
                                            <p style={{ color: 'var(--text-secondary)', fontSize: '0.8rem' }}>Origin</p>
                                            <p style={{ fontSize: '1.25rem', fontWeight: 700 }}>MH</p>
                                        </div>
                                    </div>

                                    <div className="glass" style={{ padding: '1.25rem', background: 'rgba(16, 185, 129, 0.05)', borderColor: 'rgba(16, 185, 129, 0.2)', marginBottom: '2rem' }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                                            <ShieldCheck color="#10b981" />
                                            <div>
                                                <p style={{ fontSize: '0.9rem', fontWeight: 600 }}>Verified by OrangeChain AI</p>
                                                <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Quality detected via CNN scan with 99% accuracy.</p>
                                            </div>
                                        </div>
                                    </div>

                                    <button
                                        onClick={() => setShowEscrowModal(true)}
                                        className="glow-pulse"
                                        style={{
                                            width: '100%',
                                            background: 'var(--accent-orange)',
                                            color: 'white',
                                            padding: '1.25rem',
                                            borderRadius: '12px',
                                            fontWeight: 700,
                                            fontSize: '1.1rem',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            gap: '0.75rem'
                                        }}
                                    >
                                        <Lock size={20} /> Initiate Secure Escrow
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Escrow Deposit Modal */}
            <AnimatePresence>
                {showEscrowModal && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        style={{
                            position: 'fixed',
                            top: 0,
                            left: 0,
                            right: 0,
                            bottom: 0,
                            background: 'rgba(0,0,0,0.5)',
                            backdropFilter: 'blur(12px)',
                            zIndex: 1100,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                        }}
                    >
                        <motion.div
                            initial={{ scale: 0.9, y: 20 }}
                            animate={{ scale: 1, y: 0 }}
                            className="glass"
                            style={{ width: '100%', maxWidth: '450px', padding: '2.5rem' }}
                        >
                            <h2 style={{ fontSize: '1.5rem', marginBottom: '1.5rem', textAlign: 'center' }}>Smart Contract Escrow</h2>

                            <div style={{ marginBottom: '2rem' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                                    <span style={{ color: 'var(--text-secondary)' }}>Lot ID</span>
                                    <span style={{ fontWeight: 600 }}>#OC-4281</span>
                                </div>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                                    <span style={{ color: 'var(--text-secondary)' }}>Total Amount</span>
                                    <span style={{ fontWeight: 600 }}>₹{selectedLot.price}</span>
                                </div>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                                    <span style={{ color: 'var(--text-secondary)' }}>Gas Fee (MATIC)</span>
                                    <span style={{ fontWeight: 600 }}>0.0024</span>
                                </div>
                                <div style={{ height: '1px', background: 'var(--glass-border)', margin: '1rem 0' }} />
                                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                    <span style={{ fontWeight: 700 }}>To be Locked</span>
                                    <span style={{ fontWeight: 800, color: 'var(--accent-orange)' }}>₹{selectedLot.price}</span>
                                </div>
                            </div>

                            <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', textAlign: 'center', marginBottom: '2rem' }}>
                                Funds will be held in the <b>OrangeEscrow.sol</b> contract and released only upon verified delivery confirmation.
                            </p>

                            <div style={{ display: 'flex', gap: '1rem' }}>
                                <button
                                    onClick={() => setShowEscrowModal(false)}
                                    style={{ flex: 1, padding: '1rem', borderRadius: '12px', border: '1px solid var(--glass-border)', color: 'var(--text-primary)', fontWeight: 600 }}
                                >
                                    Cancel
                                </button>
                                <button
                                    onClick={async () => {
                                        try {
                                             const token = localStorage.getItem('token');
                                             if (token && selectedLot?.id) {
                                                await fetch(`http://localhost:5000/api/buyer/buy/${selectedLot.id}`, {
                                                    method: 'POST',
                                                    headers: {
                                                        'Content-Type': 'application/json',
                                                        'x-auth-token': token
                                                    }
                                                });
                                             }
                                        } catch (e) {
                                            console.error("Buy error", e);
                                        }

                                        alert('MetaMask Opening... Calling OrangeEscrow.deposit()');
                                        setShowEscrowModal(false);
                                        setSelectedLot(null);
                                    }}
                                    style={{
                                        flex: 2,
                                        background: 'var(--accent-orange)',
                                        color: 'white',
                                        padding: '1rem',
                                        borderRadius: '12px',
                                        fontWeight: 700,
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        gap: '0.5rem'
                                    }}
                                >
                                    <CreditCard size={18} /> Confirm Deposit
                                </button>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    )
}

export default BuyerDashboard
