import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Shield, LogIn, UserPlus } from 'lucide-react';

interface AuthProps {
  onSuccess: () => void;
}

const ROLES = ['Farmer', 'Trader', 'Transporter', 'Buyer'];

const Auth = ({ onSuccess }: AuthProps) => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [role, setRole] = useState('Farmer');
  const { login } = useAuth();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Universal Access Mode: Accept any input
    const userData: any = {
      id: 'demo-' + Date.now(),
      name: isLogin ? (email.split('@')[0] || 'Demo User') : name,
      email: email,
      // Fix: Ensure role is lowercase string, assuming AuthContext expects this format
      role: isLogin ? 'farmer' : role.toLowerCase()
    };

    // Simulate login without API call
    login(userData, 'demo-token-' + Date.now());
    onSuccess();
  };

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      backgroundColor: 'white'
    }}>
      {/* Left side image section */}
      {/* Left side info section */}
      <div style={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        padding: '6rem',
        background: 'linear-gradient(135deg, #1e293b 0%, #0f172a 100%)',
        color: 'white',
        position: 'relative',
        overflow: 'hidden'
      }}>
        {/* Subtle geometric pattern overlay */}
        <div style={{
            position: 'absolute',
            inset: 0,
            backgroundImage: `radial-gradient(circle at 2px 2px, rgba(255,255,255,0.05) 1px, transparent 0)`,
            backgroundSize: '40px 40px',
            opacity: 0.5
        }} />

        <div style={{ maxWidth: '580px', position: 'relative', zIndex: 1 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem', marginBottom: '3.5rem' }}>
                <div style={{ 
                    width: '48px', height: '48px', 
                    background: 'var(--accent-orange)', 
                    borderRadius: '12px', 
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    boxShadow: '0 10px 20px rgba(249, 115, 22, 0.3)'
                }}>
                    <Shield size={28} color="white" />
                </div>
                <h1 style={{ fontSize: '2.5rem', fontWeight: 950, letterSpacing: '-2px' }}>Orange<span style={{ color: 'var(--accent-orange)' }}>Chain</span></h1>
            </div>
            
            <h2 style={{ fontSize: '4.5rem', fontWeight: 950, lineHeight: 1, marginBottom: '2.5rem', letterSpacing: '-4px' }}>
                The Future of <br />
                <span style={{ 
                    background: 'linear-gradient(to right, #f97316, #fb923c)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent'
                }}>Agri-Finance.</span>
            </h2>
            
            <p style={{ fontSize: '1.4rem', color: '#94a3b8', lineHeight: 1.6, fontWeight: 500, borderLeft: '3px solid var(--accent-orange)', paddingLeft: '2rem' }}>
                Access the nation's most advanced node-based market stabilization protocol. Secure, transparent, and autonomous.
            </p>

            <div style={{ marginTop: '5rem', display: 'flex', gap: '3rem' }}>
                <div>
                    <p style={{ fontSize: '2rem', fontWeight: 900, marginBottom: '0.2rem' }}>14K+</p>
                    <p style={{ fontSize: '0.85rem', color: '#64748b', fontWeight: 800, textTransform: 'uppercase' }}>Active Nodes</p>
                </div>
                <div>
                    <p style={{ fontSize: '2rem', fontWeight: 900, marginBottom: '0.2rem' }}>$4.2M</p>
                    <p style={{ fontSize: '0.85rem', color: '#64748b', fontWeight: 800, textTransform: 'uppercase' }}>Locked Value</p>
                </div>
            </div>
        </div>
      </div>

      {/* Right side login card */}
      <div style={{
        flex: 0.8,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '2rem',
        background: '#f8fafc'
      }}>
        <div className="glass" style={{
          width: '100%',
          maxWidth: '500px',
          padding: '4rem',
          backgroundColor: '#ffffff',
          borderRadius: '40px',
          boxShadow: '0 40px 80px -20px rgba(0, 0, 0, 0.08)',
          border: '1px solid #e2e8f0'
        }}>
          <h2 style={{ fontSize: '2.5rem', fontWeight: 950, marginBottom: '0.8rem', color: '#1e293b', letterSpacing: '-1.5px' }}>
            {isLogin ? 'Sign In' : 'Join Protocol'}
          </h2>
          <p style={{ color: '#64748b', fontSize: '1.1rem', marginBottom: '3rem', fontWeight: 600 }}>
            {isLogin ? 'Access your operations hub' : 'Initialize your secure node'}
          </p>

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.8rem' }}>
            {!isLogin && (
              <>
                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 900, color: '#94a3b8', marginBottom: '0.6rem', textTransform: 'uppercase', letterSpacing: '1px' }}>Full Identity Name</label>
                  <input
                    type="text"
                    placeholder="e.g. Nagpur Hub A1"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    style={{
                      width: '100%', padding: '1.2rem',
                      backgroundColor: '#f8fafc',
                      border: '1px solid #e2e8f0',
                      borderRadius: '16px', color: '#1e293b',
                      fontWeight: 700,
                      outline: 'none', transition: 'all 0.3s',
                    }}
                    onFocus={(e) => {
                        e.target.style.borderColor = 'var(--accent-orange)';
                        e.target.style.backgroundColor = 'white';
                        e.target.style.boxShadow = '0 10px 20px rgba(249, 115, 22, 0.05)';
                    }}
                    onBlur={(e) => {
                        e.target.style.borderColor = '#e2e8f0';
                        e.target.style.backgroundColor = '#f8fafc';
                        e.target.style.boxShadow = 'none';
                    }}
                  />
                </div>
                
                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 900, color: '#94a3b8', marginBottom: '0.6rem', textTransform: 'uppercase', letterSpacing: '1px' }}>Operations Role</label>
                  <select
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                    style={{
                      width: '100%', padding: '1.2rem',
                      backgroundColor: '#f8fafc',
                      border: '1px solid #e2e8f0',
                      borderRadius: '16px', color: '#1e293b',
                      fontWeight: 700,
                      outline: 'none', cursor: 'pointer'
                    }}
                  >
                    {ROLES.map(r => (
                      <option key={r} value={r}>{r}</option>
                    ))}
                  </select>
                </div>
              </>
            )}

            <div>
              <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 900, color: '#94a3b8', marginBottom: '0.6rem', textTransform: 'uppercase', letterSpacing: '1px' }}>Network ID</label>
              <input
                type="text"
                placeholder="identity@node.chain"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                style={{
                  width: '100%', padding: '1.2rem',
                  backgroundColor: '#f8fafc',
                  border: '1px solid #e2e8f0',
                  borderRadius: '16px', color: '#1e293b',
                  fontWeight: 700,
                  outline: 'none'
                }}
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 900, color: '#94a3b8', marginBottom: '0.6rem', textTransform: 'uppercase', letterSpacing: '1px' }}>Private Access Key</label>
              <input
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                style={{
                  width: '100%', padding: '1.2rem',
                  backgroundColor: '#f8fafc',
                  border: '1px solid #e2e8f0',
                  borderRadius: '16px', color: '#1e293b',
                  fontWeight: 700,
                  outline: 'none'
                }}
              />
            </div>

            <button
              type="submit"
              style={{
                width: '100%', padding: '1.25rem',
                backgroundColor: 'var(--accent-orange)',
                color: 'white', border: 'none', borderRadius: '16px',
                fontWeight: 900, fontSize: '1.1rem',
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.8rem',
                cursor: 'pointer',
                marginTop: '1.5rem',
                boxShadow: '0 20px 40px rgba(249, 115, 22, 0.3)',
                transition: 'all 0.3s'
              }}
              onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-2px)'}
              onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
            >
              {isLogin ? <LogIn size={22} /> : <UserPlus size={22} />}
              {isLogin ? 'Initialize Session' : 'Create Node'}
            </button>
          </form>

          <p style={{ marginTop: '3rem', fontSize: '1.1rem', color: '#64748b', textAlign: 'center', fontWeight: 600 }}>
            {isLogin ? "New to the network? " : "Active node? "}
            <button
              onClick={() => setIsLogin(!isLogin)}
              style={{
                color: 'var(--accent-orange)',
                fontWeight: 800,
                backgroundColor: 'transparent',
                border: 'none',
                cursor: 'pointer'
              }}
            >
              {isLogin ? 'Register Hub' : 'Enter Portal'}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Auth;
