import { useState } from 'react';
import { 
    Wallet as WalletIcon, 
    ArrowUpRight, 
    ArrowDownLeft, 
    History as HistoryIcon, 
    ShieldCheck, 
    Activity, 
    Lock as LockIcon,
    ExternalLink,
    Coins,
    RefreshCcw
} from 'lucide-react';

const Wallet = () => {
    const [balance, setBalance] = useState('0.0000');
    const [isConnected, setIsConnected] = useState(false);
    const [walletAddress, setWalletAddress] = useState('');
    const [transactions, setTransactions] = useState<{ id: string, type: 'Send' | 'Receive', amount: string, date: string, status: string, hash: string }[]>([]);

    const connectWallet = async () => {
        setIsConnected(true);
        setWalletAddress('0x8E1c...F81D');
        setBalance('420.85');
        setTransactions([
            { id: '1', type: 'Receive', amount: '52,500 INR', date: 'Just now', status: 'Locked in Escrow', hash: '0x3a4...f2e' },
            { id: '2', type: 'Receive', amount: '84.5', date: '14 MAR 2026', status: 'Completed', hash: '0x9b1...d4a' },
            { id: '3', type: 'Send', amount: '12.4', date: '10 MAR 2026', status: 'Completed', hash: '0x7c2...e9b' },
        ]);
    };

    return (
        <div style={{ padding: '2rem', height: 'calc(100vh - 70px)', overflowY: 'auto', background: '#f8fafc' }}>
            <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
                <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '4rem' }}>
                    <div>
                        <h1 style={{ fontSize: '3.5rem', fontWeight: 950, letterSpacing: '-3px', color: '#1e293b', lineHeight: 1 }}>
                            Capital <br />
                            <span style={{ color: 'var(--accent-orange)' }}>Operations.</span>
                        </h1>
                        <p style={{ color: '#64748b', fontWeight: 600, fontSize: '1.2rem', marginTop: '1rem' }}>Autonomous escrow and liquidity management for the agri-stack.</p>
                    </div>

                    {!isConnected ? (
                        <button 
                            onClick={connectWallet}
                            className="glass-hover"
                            style={{
                                display: 'flex', alignItems: 'center', gap: '1rem',
                                padding: '1.2rem 2.5rem', background: '#1e293b', color: 'white',
                                border: 'none', borderRadius: '20px', fontWeight: 900, fontSize: '1rem',
                                cursor: 'pointer', boxShadow: '0 20px 40px -10px rgba(0,0,0,0.2)',
                                transition: 'all 0.3s'
                            }}>
                            <WalletIcon size={22} color="var(--accent-orange)" />
                            Initialize MetaMask
                        </button>
                    ) : (
                        <div style={{ display: 'flex', gap: '1rem' }}>
                            <div style={{ padding: '1rem 2rem', background: '#fff', border: '1px solid #e2e8f0', borderRadius: '20px', display: 'flex', alignItems: 'center', gap: '1rem', boxShadow: '0 10px 20px rgba(0,0,0,0.02)' }}>
                                <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#10b981' }} className="glow-pulse" />
                                <span style={{ fontFamily: 'monospace', fontWeight: 800, fontSize: '1rem' }}>{walletAddress}</span>
                            </div>
                            <button style={{ padding: '1rem', background: '#fff', border: '1px solid #e2e8f0', borderRadius: '20px' }}>
                                <RefreshCcw size={20} color="#64748b" />
                            </button>
                        </div>
                    )}
                </header>

                <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.8fr 0.8fr', gap: '2rem', marginBottom: '3rem' }}>
                    {/* Main Balance Card */}
                    <div className="glass" style={{ 
                        padding: '3rem', 
                        background: 'linear-gradient(135deg, #1e293b 0%, #0f172a 100%)', 
                        color: 'white', 
                        border: 'none',
                        borderRadius: '40px',
                        boxShadow: '0 30px 60px -15px rgba(15, 23, 42, 0.4)',
                        position: 'relative',
                        overflow: 'hidden'
                    }}>
                        {/* Decorative Glow */}
                        <div style={{ position: 'absolute', top: '-50px', right: '-50px', width: '200px', height: '200px', background: 'var(--accent-orange)', filter: 'blur(100px)', opacity: 0.2 }} />
                        
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '3rem', position: 'relative' }}>
                            <div style={{ padding: '12px', background: 'rgba(255,255,255,0.05)', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.1)' }}>
                                <Coins size={24} color="var(--accent-orange)" />
                            </div>
                            <span style={{ fontSize: '0.8rem', fontWeight: 900, color: 'rgba(255,255,255,0.4)', letterSpacing: '2px', textTransform: 'uppercase' }}>POL PROTOCOL LIQUIDITY</span>
                        </div>
                        <h2 style={{ fontSize: '4.5rem', fontWeight: 950, margin: 0, letterSpacing: '-3px' }}>
                            {balance} <span style={{ fontSize: '1.5rem', color: 'var(--accent-orange)', opacity: 0.8 }}>POL</span>
                        </h2>
                        <div style={{ marginTop: '3.5rem', display: 'flex', gap: '1.5rem', position: 'relative' }}>
                            <button style={{ flex: 1, padding: '1.2rem', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '16px', color: 'white', fontWeight: 800, fontSize: '0.9rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.8rem', transition: 'all 0.3s' }}>
                                <ArrowUpRight size={18} /> Settlements
                            </button>
                            <button style={{ flex: 1, padding: '1.2rem', background: 'var(--accent-orange)', border: 'none', borderRadius: '16px', color: 'white', fontWeight: 950, fontSize: '0.9rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.8rem', boxShadow: '0 10px 20px rgba(249, 115, 22, 0.3)' }}>
                                Add Capital
                            </button>
                        </div>
                    </div>

                    {/* Trust Analytics */}
                    <div className="glass" style={{ padding: '3rem', background: '#fff', border: '1px solid #e2e8f0', borderRadius: '40px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2.5rem' }}>
                             <div style={{ padding: '12px', background: 'rgba(16, 185, 129, 0.1)', borderRadius: '16px' }}>
                                <ShieldCheck size={24} color="#10b981" />
                            </div>
                            <span style={{ fontSize: '0.8rem', fontWeight: 900, color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '1px' }}>Protocol Trust</span>
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', alignItems: 'center', textAlign: 'center' }}>
                            <div style={{ width: '120px', height: '120px', borderRadius: '50%', background: 'white', border: '12px solid #f1f5f9', borderTopColor: '#10b981', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: 'inset 0 0 20px rgba(0,0,0,0.02)' }}>
                                <span style={{ fontSize: '2.5rem', fontWeight: 950, color: '#10b981' }}>98</span>
                                <span style={{ fontSize: '0.8rem', color: '#94a3b8', marginLeft: '2px', marginTop: '10px' }}>/100</span>
                            </div>
                            <div>
                                <p style={{ fontWeight: 950, fontSize: '1.4rem', color: '#1e293b' }}>Tier 1 Trustee</p>
                                <p style={{ fontSize: '0.9rem', color: '#64748b', fontWeight: 600, marginTop: '0.3rem' }}>0% Default • 142 BATCHES</p>
                            </div>
                        </div>
                    </div>

                    {/* Network Intelligence */}
                    <div className="glass" style={{ padding: '3rem', background: '#fff', border: '1px solid #e2e8f0', borderRadius: '40px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2.5rem' }}>
                             <div style={{ padding: '12px', background: 'rgba(14, 165, 233, 0.1)', borderRadius: '16px' }}>
                                <Activity size={24} color="#0ea5e9" />
                            </div>
                            <span style={{ fontSize: '0.8rem', fontWeight: 900, color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '1px' }}>Network Ops</span>
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '1rem 0', borderBottom: '1px solid #f1f5f9' }}>
                                <span style={{ fontSize: '0.95rem', fontWeight: 700, color: '#64748b' }}>Chain</span>
                                <span style={{ fontSize: '0.95rem', fontWeight: 950, color: '#1e293b' }}>Polygon Main</span>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '1rem 0', borderBottom: '1px solid #f1f5f9' }}>
                                <span style={{ fontSize: '0.95rem', fontWeight: 700, color: '#64748b' }}>Nodes</span>
                                <span style={{ fontSize: '0.95rem', fontWeight: 950, color: '#1e293b' }}>14,208 Online</span>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '1rem 0' }}>
                                <span style={{ fontSize: '0.95rem', fontWeight: 700, color: '#64748b' }}>TVL</span>
                                <span style={{ fontSize: '0.95rem', fontWeight: 950, color: '#1e293b' }}>$4,205,120</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Ledger */}
                <div className="glass" style={{ padding: '2.5rem', background: '#fff', border: '1px solid #e2e8f0' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2.5rem' }}>
                        <h3 style={{ fontSize: '1.2rem', fontWeight: 900, display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
                            <History size={20} /> Transaction Ledger
                        </h3>
                        <button style={{ padding: '0.6rem 1.2rem', background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '10px', fontSize: '0.75rem', fontWeight: 800 }}>EXPORT CSV</button>
                    </div>

                    <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                        <thead>
                            <tr style={{ textAlign: 'left', borderBottom: '1px solid #f1f5f9' }}>
                                <th style={{ padding: '1rem', color: '#94a3b8', fontSize: '0.7rem', fontWeight: 800, textTransform: 'uppercase' }}>Transaction Path</th>
                                <th style={{ padding: '1rem', color: '#94a3b8', fontSize: '0.7rem', fontWeight: 800, textTransform: 'uppercase' }}>Value Flow</th>
                                <th style={{ padding: '1rem', color: '#94a3b8', fontSize: '0.7rem', fontWeight: 800, textTransform: 'uppercase' }}>Timestamp</th>
                                <th style={{ padding: '1rem', color: '#94a3b8', fontSize: '0.7rem', fontWeight: 800, textTransform: 'uppercase' }}>Protocol Status</th>
                                <th style={{ padding: '1rem', color: '#94a3b8', fontSize: '0.7rem', fontWeight: 800, textTransform: 'uppercase' }}>Ref Hash</th>
                            </tr>
                        </thead>
                        <tbody>
                            {transactions.length > 0 ? transactions.map((tx) => (
                                <tr key={tx.id} style={{ borderBottom: '1px solid #f8fafc' }}>
                                    <td style={{ padding: '1.5rem 1rem' }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
                                            <div style={{ padding: '6px', background: tx.status === 'Locked in Escrow' ? 'rgba(249, 115, 22, 0.1)' : 'rgba(16, 185, 129, 0.1)', borderRadius: '8px' }}>
                                                {tx.status === 'Locked in Escrow' ? <Lock size={14} color="var(--accent-orange)" /> : <RefreshCcw size={14} color="#10b981" />}
                                            </div>
                                            <span style={{ fontWeight: 800, fontSize: '0.9rem' }}>{tx.type === 'Receive' ? 'Node Settlement' : 'Capital Export'}</span>
                                        </div>
                                    </td>
                                    <td style={{ padding: '1.5rem 1rem' }}>
                                        <span style={{ fontWeight: 900, fontSize: '1rem' }}>{tx.amount}</span>
                                    </td>
                                    <td style={{ padding: '1.5rem 1rem', color: '#64748b', fontSize: '0.85rem', fontWeight: 600 }}>{tx.date}</td>
                                    <td style={{ padding: '1.5rem 1rem' }}>
                                        <span style={{ 
                                            padding: '6px 14px', 
                                            background: tx.status === 'Completed' ? '#10b981' : (tx.status === 'Locked in Escrow' ? 'var(--accent-orange)' : '#f1f5f9'),
                                            color: '#fff',
                                            borderRadius: '50px',
                                            fontSize: '0.7rem',
                                            fontWeight: 800
                                        }}>
                                            {tx.status.toUpperCase()}
                                        </span>
                                    </td>
                                    <td style={{ padding: '1.5rem 1rem' }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: '#0ea5e9' }}>
                                            <span style={{ fontFamily: 'monospace', fontWeight: 700 }}>{tx.hash}</span>
                                            <ExternalLink size={12} />
                                        </div>
                                    </td>
                                </tr>
                            )) : (
                                <tr>
                                    <td colSpan={5} style={{ padding: '4rem', textAlign: 'center' }}>
                                        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
                                            <History size={48} color="#e2e8f0" />
                                            <p style={{ color: '#94a3b8', fontWeight: 800 }}>No encrypted records found.</p>
                                        </div>
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default Wallet;
