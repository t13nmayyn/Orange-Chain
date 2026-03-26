import {
    LayoutDashboard,
    Wallet,
    Rocket,
    Settings,
    ShieldCheck,
    LogOut,
    Map,
    TrendingUp,
    Truck,
    Search,
    PhoneCall,
    MessageSquareMore
} from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import { useLang } from '../../context/LanguageContext'

interface SidebarProps {
    activeTab: string;
    setActiveTab: (tab: string) => void;
}

const Sidebar = ({ activeTab, setActiveTab }: SidebarProps) => {
    const { logout, user } = useAuth()
    const { t, farmerMode, agentMode } = useLang()

    const menuItems = [
        { id: 'farmer', labelKey: 'sidebar.overview', icon: LayoutDashboard, color: '#10b981', bg: 'rgba(16, 185, 129, 0.08)', border: 'rgba(16, 185, 129, 0.3)' },
        { id: 'forecast', labelKey: 'sidebar.priceForecast', icon: TrendingUp, color: '#f59e0b', bg: 'rgba(245, 158, 11, 0.08)', border: 'rgba(245, 158, 11, 0.3)' },
        { id: 'mission', labelKey: 'sidebar.marketMap', icon: Map, color: '#ef4444', bg: 'rgba(239, 68, 68, 0.08)', border: 'rgba(239, 68, 68, 0.3)' },
        { id: 'transport', labelKey: 'sidebar.transportBooking', icon: Truck, color: '#0ea5e9', bg: 'rgba(14, 165, 233, 0.08)', border: 'rgba(14, 165, 233, 0.3)' },
        { id: 'quality', labelKey: 'sidebar.qualityAnalysis', icon: Search, color: '#8b5cf6', bg: 'rgba(139, 92, 246, 0.08)', border: 'rgba(139, 92, 246, 0.3)' },
        { id: 'wallet', labelKey: 'sidebar.blockchainPayments', icon: Wallet, color: '#6366f1', bg: 'rgba(99, 102, 241, 0.08)', border: 'rgba(99, 102, 241, 0.3)' },
        { id: 'voice', labelKey: 'ivr.title', icon: PhoneCall, color: '#f43f5e', bg: 'rgba(244, 63, 94, 0.08)', border: 'rgba(244, 63, 94, 0.3)' },
        { id: 'sms', labelKey: 'sms.title', icon: MessageSquareMore, color: '#e11d48', bg: 'rgba(225, 29, 72, 0.08)', border: 'rgba(225, 29, 72, 0.3)' },
    ]

    return (
        <aside style={{
            width: 'var(--sidebar-width)',
            height: '100vh',
            position: 'fixed',
            left: 0,
            top: 0,
            zIndex: 100,
            padding: '2rem 1.25rem',
            background: 'white',
            borderRight: '1px solid var(--glass-border)',
            display: 'flex',
            flexDirection: 'column'
        }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '3rem' }}>
                <div style={{
                    width: '32px',
                    height: '32px',
                    background: 'var(--accent-orange)',
                    borderRadius: '8px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                }}>
                    <Rocket size={18} color="white" />
                </div>
                <h2 style={{ fontSize: '1.25rem', fontWeight: 800 }}>
                    {agentMode ? 'Center' : 'Farm'}<span style={{ color: agentMode ? '#6366f1' : 'var(--accent-orange)' }}>Chain</span>
                </h2>
            </div>

            <nav style={{ flex: 1 }}>
                <p style={{
                    fontSize: '0.7rem',
                    textTransform: 'uppercase',
                    color: 'var(--text-secondary)',
                    marginBottom: '1rem',
                    fontWeight: 700,
                    letterSpacing: '1px'
                }}>
                    {t('sidebar.operations')}
                </p>
                <ul style={{ listStyle: 'none' }}>
                    {menuItems.map((item) => (
                        <li key={item.id} style={{ marginBottom: '0.25rem' }}>
                            <button
                                onClick={() => setActiveTab(item.id)}
                                style={{
                                    width: '100%',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '0.75rem',
                                    padding: farmerMode ? '1rem 1rem' : '0.85rem 1rem',
                                    borderRadius: '12px',
                                    color: activeTab === item.id ? item.color : '#475569',
                                    background: activeTab === item.id ? item.bg : 'transparent',
                                    border: '1px solid transparent',
                                    borderColor: activeTab === item.id ? item.border : 'transparent',
                                    transition: 'all 0.2s ease',
                                    cursor: 'pointer',
                                }}
                            >
                                <item.icon size={farmerMode ? 22 : 20} strokeWidth={activeTab === item.id ? 2.5 : 2} />
                                <span style={{ fontWeight: activeTab === item.id ? 700 : 500, fontSize: farmerMode ? '1rem' : '0.95rem' }}>
                                    {t(item.labelKey)}
                                </span>
                            </button>
                        </li>
                    ))}
                </ul>
            </nav>

            <div style={{ marginTop: 'auto' }}>
                <button
                    onClick={() => setActiveTab('settings')}
                    style={{
                        width: '100%',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.75rem',
                        padding: '0.85rem 1rem',
                        borderRadius: '12px',
                        color: activeTab === 'settings' ? 'var(--accent-orange)' : '#475569',
                        marginBottom: '1rem',
                        background: 'none',
                        border: 'none',
                        cursor: 'pointer',
                    }}
                >
                    <Settings size={20} />
                    <span style={{ fontWeight: 600 }}>{t('sidebar.settings')}</span>
                </button>

                <div style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '1rem', background: '#f8fafc', borderRadius: '16px' }}>
                    <div style={{ width: '36px', height: '36px', borderRadius: '50%', background: 'var(--accent-orange)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', color: 'white', flexShrink: 0 }}>
                        {user?.name?.charAt(0) || 'D'}
                    </div>
                    <div style={{ flex: 1, overflow: 'hidden' }}>
                        <p style={{ fontSize: '0.9rem', fontWeight: 700, whiteSpace: 'nowrap', textOverflow: 'ellipsis', overflow: 'hidden' }}>{user?.name || 'Demo User'}</p>
                        <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', fontWeight: 600 }}>Official Seal</p>
                    </div>
                    <button onClick={logout} style={{ color: '#ef4444', background: 'none', border: 'none', cursor: 'pointer' }}>
                        <LogOut size={16} />
                    </button>
                </div>

                <div style={{ padding: '1rem', borderRadius: '12px', border: '1px solid #e2e8f0', background: 'rgba(16, 185, 129, 0.03)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.4rem' }}>
                        <ShieldCheck size={14} color="#10b981" />
                        <span style={{ fontSize: '0.75rem', color: '#10b981', fontWeight: 700 }}>VERIFIED NODE</span>
                    </div>
                    <p style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', fontWeight: 500 }}>
                        Polygon Network: 0x8E1...C3A
                    </p>
                </div>
            </div>
        </aside>
    )
}

export default Sidebar
