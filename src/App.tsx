import { useState } from 'react'
import Landing from './pages/Landing'
import FarmerDashboard from './pages/FarmerDashboard'
import Sidebar from './components/layout/Sidebar'
import Auth from './pages/Auth'
import Wallet from './pages/Wallet'
import TransportMap from './pages/TransportMap'
import TransportBooking from './pages/TransportBooking'
import QualityAnalysis from './pages/QualityAnalysis'
import Notifications from './components/common/Notifications'
import VoiceAssistant from './components/common/VoiceAssistant'
import VoiceService from './pages/VoiceService'
import SmsService from './pages/SmsService'
import LanguageSelector from './components/common/LanguageSelector'
import { Search, Bell, User, Sprout, ShieldAlert, MonitorCheck } from 'lucide-react'
import { useLang } from './context/LanguageContext'

function App() {
  const [activeTab, setActiveTab] = useState('landing')
  const { t, farmerMode, setFarmerMode, agentMode, setAgentMode } = useLang()

  const handleLaunch = () => {
    setActiveTab('auth');
  }

  const renderContent = () => {
    switch (activeTab) {
      case 'landing': return <Landing onLaunch={() => handleLaunch()} />
      case 'auth': return <Auth onSuccess={() => setActiveTab('farmer')} />
      case 'farmer': return <FarmerDashboard />
      case 'forecast': return <FarmerDashboard />
      case 'mission': return <TransportMap />
      case 'transport': return <TransportBooking />
      case 'quality': return <QualityAnalysis />
      case 'wallet': return <Wallet />
      case 'voice': return <VoiceService />
      case 'sms': return <SmsService />
      default: return <Landing onLaunch={() => handleLaunch()} />
    }
  }

  const isDashboard = activeTab !== 'landing' && activeTab !== 'auth';

  return (
    <div
      className="app-container"
      style={{
        display: 'flex',
        minHeight: '100vh',
        background: '#f8fafc',
        fontSize: (farmerMode || agentMode) ? '1.1rem' : '1rem',
      }}
    >
      <Notifications />
      {isDashboard && (
        <>
          <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
          <div style={{ flex: 1, marginLeft: 'var(--sidebar-width)', display: 'flex', flexDirection: 'column' }}>
            <header style={{
              height: '85px',
              background: 'rgba(255, 255, 255, 0.9)',
              backdropFilter: 'blur(20px)',
              borderBottom: '1px solid #e2e8f0',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '0 2rem',
              position: 'sticky',
              top: 0,
              zIndex: 90,
              boxShadow: '0 4px 30px rgba(0,0,0,0.03)',
              gap: '1rem',
            }}>
              {/* Left: Search */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', flex: 1 }}>
                <div style={{ position: 'relative', maxWidth: '380px', width: '100%' }}>
                  <Search size={16} style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }} />
                  <input
                    type="text"
                    placeholder={farmerMode ? 'Search...' : 'Search batches, markets, contracts...'}
                    style={{
                      background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '14px',
                      padding: '0.75rem 1rem 0.75rem 2.75rem', width: '100%',
                      fontSize: farmerMode ? '1rem' : '0.88rem', fontWeight: 600, outline: 'none',
                      boxSizing: 'border-box',
                    }}
                  />
                </div>
              </div>

              {/* Right: Controls */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.9rem', flexShrink: 0 }}>
                {/* Nexus Status */}
                <div style={{
                  display: 'flex', alignItems: 'center', gap: '0.6rem',
                  background: 'white', border: '1px solid #e2e8f0',
                  color: '#10b981', padding: '0.55rem 1rem', borderRadius: '14px',
                  fontSize: '0.75rem', fontWeight: 800, letterSpacing: '0.5px',
                  whiteSpace: 'nowrap',
                }}>
                  <div style={{ width: '7px', height: '7px', background: '#10b981', borderRadius: '50%' }} className="glow-pulse" />
                  {t('status.optimal')}
                </div>

                <div style={{ width: '1px', height: '22px', background: '#e2e8f0' }} />

                {/* Language Selector */}
                <LanguageSelector />

                {/* Voice Assistant */}
                <VoiceAssistant onNavigate={setActiveTab} />

                {/* Farmer Mode Toggle */}
                <button
                  id="farmer-mode-toggle"
                  onClick={() => setFarmerMode(!farmerMode)}
                  title={t('nav.farmerMode')}
                  style={{
                    display: 'flex', alignItems: 'center', gap: '0.5rem',
                    padding: '0.55rem 1rem', borderRadius: '14px', cursor: 'pointer',
                    background: farmerMode ? 'rgba(249,115,22,0.1)' : 'white',
                    border: farmerMode ? '1px solid rgba(249,115,22,0.4)' : '1px solid #e2e8f0',
                    color: farmerMode ? 'var(--accent-orange)' : '#64748b',
                    fontWeight: 800, fontSize: '0.8rem', transition: 'all 0.3s',
                    whiteSpace: 'nowrap',
                  }}
                >
                  <Sprout size={15} />
                  {farmerMode ? '🌾 ON' : t('nav.farmerMode')}
                </button>

                {/* Agent Mode Toggle */}
                <button
                  id="agent-mode-toggle"
                  onClick={() => setAgentMode(!agentMode)}
                  title={t('agent.mode')}
                  style={{
                    display: 'flex', alignItems: 'center', gap: '0.5rem',
                    padding: '0.55rem 1rem', borderRadius: '14px', cursor: 'pointer',
                    background: agentMode ? 'rgba(99, 102, 241, 0.1)' : 'white',
                    border: agentMode ? '1px solid rgba(99, 102, 241, 0.4)' : '1px solid #e2e8f0',
                    color: agentMode ? '#6366f1' : '#64748b',
                    fontWeight: 800, fontSize: '0.8rem', transition: 'all 0.3s',
                    whiteSpace: 'nowrap',
                  }}
                >
                  <MonitorCheck size={15} />
                  {agentMode ? '🛡️ AGENT' : 'Agent Mode'}
                </button>

                <div style={{ width: '1px', height: '22px', background: '#e2e8f0' }} />

                {/* Bell */}
                <button style={{ color: '#64748b', transition: 'all 0.2s' }}
                  onMouseEnter={(e) => e.currentTarget.style.color = 'var(--accent-orange)'}
                  onMouseLeave={(e) => e.currentTarget.style.color = '#64748b'}
                >
                  <Bell size={20} />
                </button>

                {/* User Info */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', cursor: 'pointer' }}>
                  <div style={{ textAlign: 'right' }}>
                    <p style={{ fontSize: '0.82rem', fontWeight: 900, color: '#1e293b' }}>Nagpur Regional Hub</p>
                    <p style={{ fontSize: '0.68rem', fontWeight: 700, color: '#94a3b8' }}>ID: 0x8E1...C3A</p>
                  </div>
                  <div style={{
                    width: '40px', height: '40px',
                    background: 'linear-gradient(135deg, #1e293b 0%, #0f172a 100%)',
                    borderRadius: '11px', display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: 'white', boxShadow: '0 8px 15px rgba(0,0,0,0.1)',
                  }}>
                    <User size={20} />
                  </div>
                </div>
              </div>
            </header>

            {/* Mode Banners */}
            {agentMode && (
              <div style={{
                background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.08), rgba(99, 102, 241, 0.03))',
                borderBottom: '1px solid rgba(99, 102, 241, 0.15)',
                padding: '0.6rem 2rem',
                display: 'flex', alignItems: 'center', gap: '0.75rem',
              }}>
                <ShieldAlert size={18} color="#6366f1" />
                <span style={{ color: '#6366f1', fontWeight: 800, fontSize: '0.9rem' }}>
                  {t('agent.mode')} Active — Assisted transactions and kiosks mode enabled.
                </span>
              </div>
            )}

            {farmerMode && !agentMode && (
              <div style={{
                background: 'linear-gradient(135deg, rgba(249,115,22,0.08), rgba(249,115,22,0.03))',
                borderBottom: '1px solid rgba(249,115,22,0.15)',
                padding: '0.6rem 2rem',
                display: 'flex', alignItems: 'center', gap: '0.75rem',
              }}>
                <span style={{ fontSize: '1.2rem' }}>🌾</span>
                <span style={{ color: 'var(--accent-orange)', fontWeight: 800, fontSize: '0.9rem' }}>
                  {t('nav.farmerMode')} Active — Larger text and simplified interface enabled
                </span>
              </div>
            )}

            <main style={{ padding: '0', flex: 1 }}>
              {renderContent()}
            </main>
          </div>
        </>
      )}
      {!isDashboard && (
        <main style={{ flex: 1 }}>
          {renderContent()}
        </main>
      )}
    </div>
  )
}

export default App
