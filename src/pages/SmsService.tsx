import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Smartphone, MessageSquare, ShieldCheck, HelpCircle, History, User, CheckCircle2 } from 'lucide-react';
import { useLang } from '../context/LanguageContext';

const SmsService = () => {
    const { t } = useLang();
    const [mobileNumber, setMobileNumber] = useState('');
    const [command, setCommand] = useState('');
    const [verificationStep, setVerificationStep] = useState<'input' | 'otp' | 'verified'>('input');
    const [userOtp, setUserOtp] = useState('');
    const [generatedOtp, setGeneratedOtp] = useState('');
    const [messages, setMessages] = useState<{ id: string, type: 'user' | 'system', text: string, time: string }[]>([
        { id: '1', type: 'system', text: 'Welcome to OrangeChain SMS Service. Type HELP for commands.', time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }
    ]);
    const scrollRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [messages]);

    const handleStartVerification = () => {
        if (!mobileNumber.trim()) return;
        const otp = Math.floor(1000 + Math.random() * 9000).toString();
        setGeneratedOtp(otp);
        setVerificationStep('otp');
        
        // Simulate OTP SMS arrival
        setTimeout(() => {
            const otpMsg = {
                id: Date.now().toString(),
                type: 'system' as const,
                text: `[ORANGECHAIN] Your verification code is ${otp}. Do not share this with anyone.`,
                time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
            };
            setMessages(prev => [...prev, otpMsg]);
        }, 1000);
    };

    const handleVerifyOtp = () => {
        if (userOtp === generatedOtp) {
            setVerificationStep('verified');
        } else {
            alert('Invalid OTP. Please try again.');
        }
    };

    const handleSend = (e: React.FormEvent) => {
        e.preventDefault();
        if (!command.trim()) return;
        if (verificationStep !== 'verified') {
            alert('Please verify your mobile number first.');
            return;
        }

        const userMsg = {
            id: Date.now().toString(),
            type: 'user' as const,
            text: command,
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };

        setMessages(prev => [...prev, userMsg]);
        
        // Simulate System Processing
        setTimeout(() => {
            const replyText = getReply(command.toUpperCase());
            const systemMsg = {
                id: (Date.now() + 1).toString(),
                type: 'system' as const,
                text: replyText,
                time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
            };
            setMessages(prev => [...prev, systemMsg]);
        }, 800);

        setCommand('');
    };

    const getReply = (cmd: string) => {
        if (cmd.includes('PRICE')) {
            const mandi = cmd.split(' ')[1] || 'NAGPUR';
            return `[ORANGECHAIN] Mandi: ${mandi}. Rate: ₹5,200/qtl. Trend: STABLE. Reply BOOK for transport.`;
        }
        if (cmd.includes('BOOK')) {
            return `[ORANGECHAIN] Fleet booking request received for ID 0x8E1...C3A. Driver assigned: Rajesh (MH-31-AA-4201). Arrival in 3h 20m.`;
        }
        if (cmd.includes('STATUS')) {
            return `[ORANGECHAIN] Shipment ID #4829 in transit. Current location: Amravati. Temp: 8°C (Optimal). ETA: 08:30 AM tomorrow.`;
        }
        if (cmd.includes('QUALITY')) {
            return `[ORANGECHAIN] Last Analysis: Grade A (Premium). Estimated Spoilage: 72 hours. Recommended Storage: <10°C.`;
        }
        if (cmd.includes('HELP')) {
            return `[ORANGECHAIN] Available Commands: PRICE [Mandi], BOOK TRUCK, STATUS, QUALITY. Data updated every 30m.`;
        }
        return `[ORANGECHAIN] Unknown command. Reply HELP for more info.`;
    };

    return (
        <div style={{ padding: '2rem', maxWidth: '1200px', margin: '0 auto' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <div>
                    <h1 style={{ fontSize: '2.5rem', fontWeight: 900, color: '#1e293b', marginBottom: '0.5rem' }}>
                        {t('sms.title')}
                    </h1>
                    <p style={{ color: '#64748b', fontWeight: 600 }}>Protocol-to-Handset Communication Simulation</p>
                </div>
                <div style={{ display: 'flex', gap: '1rem' }}>
                    <div style={{ 
                        background: 'white', padding: '0.75rem 1.5rem', borderRadius: '15px', 
                        border: '1px solid #e2e8f0', display: 'flex', alignItems: 'center', gap: '0.75rem'
                    }}>
                        <div style={{ width: '8px', height: '8px', background: '#10b981', borderRadius: '50%' }} />
                        <span style={{ fontSize: '0.85rem', fontWeight: 800, color: '#1e293b' }}>GATEWAY ACTIVE</span>
                    </div>
                </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'minmax(350px, 400px) 1fr', gap: '3rem' }}>
                {/* Visual Smartphone Simulator */}
                <div style={{ 
                    width: '100%', maxWidth: '380px', height: '700px', background: '#0f172a',
                    borderRadius: '50px', border: '12px solid #1e293b', padding: '1rem',
                    position: 'relative', display: 'flex', flexDirection: 'column',
                    boxShadow: '0 50px 100px -20px rgba(0,0,0,0.5)', overflow: 'hidden'
                }}>
                    {/* Speaker/Camera Notch */}
                    <div style={{ 
                        width: '120px', height: '30px', background: '#1e293b', 
                        borderRadius: '0 0 20px 20px', position: 'absolute', top: 0, left: '50%',
                        transform: 'translateX(-50%)', zIndex: 10
                    }} />

                    {/* App Header */}
                    <div style={{ padding: '2rem 1rem 1rem', borderBottom: '1px solid rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        <div style={{ width: '40px', height: '40px', background: 'var(--accent-orange)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <MessageSquare size={20} color="white" />
                        </div>
                        <div>
                            <p style={{ color: 'white', fontWeight: 800, fontSize: '1rem' }}>OrangeChain Protocol</p>
                            <p style={{ color: '#10b981', fontSize: '0.7rem', fontWeight: 900 }}>OFFICIAL GATEWAY</p>
                        </div>
                    </div>

                    {/* Messages Area */}
                    <div 
                        ref={scrollRef}
                        style={{ 
                            flex: 1, padding: '1.5rem 1rem', display: 'flex', flexDirection: 'column', 
                            gap: '1rem', overflowY: 'auto', scrollBehavior: 'smooth'
                        }}
                    >
                        <AnimatePresence>
                            {messages.map((msg) => (
                                <motion.div
                                    key={msg.id}
                                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                                    animate={{ opacity: 1, y: 0, scale: 1 }}
                                    style={{
                                        alignSelf: msg.type === 'user' ? 'flex-end' : 'flex-start',
                                        maxWidth: '85%',
                                    }}
                                >
                                    <div style={{
                                        padding: '0.8rem 1.2rem',
                                        borderRadius: msg.type === 'user' ? '20px 20px 4px 20px' : '20px 20px 20px 4px',
                                        background: msg.type === 'user' ? 'var(--accent-orange)' : 'rgba(255,255,255,0.1)',
                                        color: 'white',
                                        boxShadow: msg.type === 'user' ? '0 8px 16px rgba(249, 115, 22, 0.2)' : 'none'
                                    }}>
                                        <p style={{ fontSize: '0.95rem', fontWeight: 500, lineHeight: 1.4 }}>{msg.text}</p>
                                    </div>
                                    <p style={{ 
                                        fontSize: '0.65rem', color: 'rgba(255,255,255,0.4)', 
                                        fontWeight: 800, marginTop: '4px', textAlign: msg.type === 'user' ? 'right' : 'left'
                                    }}>
                                        {msg.time}
                                    </p>
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </div>

                    {/* Input Area */}
                    <form onSubmit={handleSend} style={{ padding: '1rem', borderTop: '1px solid rgba(255,255,255,0.1)', display: 'flex', gap: '0.5rem' }}>
                        <input
                            type="text"
                            value={command}
                            onChange={(e) => setCommand(e.target.value)}
                            placeholder="Type command..."
                            style={{
                                flex: 1, background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.2)',
                                borderRadius: '25px', padding: '0.75rem 1.2rem', color: 'white', fontSize: '0.9rem', outline: 'none'
                            }}
                        />
                        <button
                            type="submit"
                            style={{
                                width: '45px', height: '45px', background: 'var(--accent-orange)',
                                borderRadius: '50%', border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', 
                                color: 'white', cursor: 'pointer', transition: 'all 0.2s'
                            }}
                        >
                            <Send size={20} />
                        </button>
                    </form>
                </div>

                {/* Information Panel */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    <div style={{ background: 'white', padding: '2rem', borderRadius: '30px', border: '1px solid #e2e8f0', boxShadow: '0 10px 40px rgba(0,0,0,0.03)' }}>
                        <h3 style={{ fontSize: '1.5rem', fontWeight: 900, color: '#1e293b', marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                            <Smartphone size={24} color="var(--accent-orange)" /> Operator Configuration
                        </h3>

                        <div style={{ marginBottom: '2rem' }}>
                            <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 900, color: '#94a3b8', textTransform: 'uppercase', marginBottom: '0.75rem' }}>{t('sms.mobileNumber')}</label>
                            
                            <AnimatePresence mode="wait">
                                {verificationStep === 'input' && (
                                    <motion.div 
                                        key="input"
                                        initial={{ opacity: 0, x: -10 }} 
                                        animate={{ opacity: 1, x: 0 }} 
                                        exit={{ opacity: 0, x: 10 }}
                                        style={{ display: 'flex', gap: '1rem' }}
                                    >
                                        <input
                                            type="tel"
                                            placeholder="+91 XXXXX XXXXX"
                                            value={mobileNumber}
                                            onChange={(e) => setMobileNumber(e.target.value)}
                                            style={{
                                                flex: 1, padding: '1rem 1.5rem', borderRadius: '15px', border: '1px solid #e2e8f0',
                                                background: '#f8fafc', fontSize: '1rem', fontWeight: 600, outline: 'none'
                                            }}
                                        />
                                        <button 
                                            onClick={handleStartVerification}
                                            style={{ 
                                                background: '#1e293b', color: 'white', padding: '0 2rem', borderRadius: '15px', 
                                                fontWeight: 800, border: 'none', cursor: 'pointer' 
                                            }}
                                        >
                                            VERIFY
                                        </button>
                                    </motion.div>
                                )}

                                {verificationStep === 'otp' && (
                                    <motion.div 
                                        key="otp"
                                        initial={{ opacity: 0, x: -10 }} 
                                        animate={{ opacity: 1, x: 0 }} 
                                        exit={{ opacity: 0, x: 10 }}
                                        style={{ display: 'flex', gap: '1rem' }}
                                    >
                                        <input
                                            type="text"
                                            placeholder="ENTER OTP"
                                            value={userOtp}
                                            onChange={(e) => setUserOtp(e.target.value)}
                                            maxLength={4}
                                            style={{
                                                flex: 1, padding: '1rem 1.5rem', borderRadius: '15px', border: '1px solid var(--accent-orange)',
                                                background: 'rgba(249, 115, 22, 0.05)', fontSize: '1.2rem', fontWeight: 900, 
                                                outline: 'none', textAlign: 'center', letterSpacing: '8px'
                                            }}
                                        />
                                        <button 
                                            onClick={handleVerifyOtp}
                                            style={{ 
                                                background: 'var(--accent-orange)', color: 'white', padding: '0 2rem', borderRadius: '15px', 
                                                fontWeight: 800, border: 'none', cursor: 'pointer',
                                                boxShadow: '0 4px 12px rgba(249, 115, 22, 0.3)'
                                            }}
                                        >
                                            CONFIRM
                                        </button>
                                    </motion.div>
                                )}

                                {verificationStep === 'verified' && (
                                    <motion.div 
                                        key="verified"
                                        initial={{ opacity: 0, scale: 0.95 }} 
                                        animate={{ opacity: 1, scale: 1 }} 
                                        style={{ 
                                            background: '#f0fdf4', border: '1px solid #dcfce7', padding: '1rem 1.5rem', 
                                            borderRadius: '15px', display: 'flex', alignItems: 'center', gap: '1rem' 
                                        }}
                                    >
                                        <div style={{ background: '#10b981', padding: '6px', borderRadius: '50%' }}>
                                            <CheckCircle2 color="white" size={20} />
                                        </div>
                                        <div>
                                            <p style={{ fontWeight: 900, color: '#166534', fontSize: '0.95rem' }}>MOBILE NUMBER VERIFIED</p>
                                            <p style={{ fontWeight: 600, color: '#14532d', fontSize: '0.8rem' }}>{mobileNumber} connected to Blockchain Wallet</p>
                                        </div>
                                        <button 
                                            onClick={() => setVerificationStep('input')}
                                            style={{ marginLeft: 'auto', background: 'transparent', border: 'none', color: '#166534', fontWeight: 800, cursor: 'pointer', fontSize: '0.75rem' }}
                                        >
                                            CHANGE
                                        </button>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>

                        <div style={{ marginBottom: '2rem' }}>
                            <p style={{ fontSize: '0.85rem', fontWeight: 900, color: '#94a3b8', textTransform: 'uppercase', marginBottom: '1rem' }}>Command Dictionary</p>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                                <CommandItem cmd="PRICE [MANDI]" desc="Get live commodity rates" />
                                <CommandItem cmd="BOOK TRUCK" desc="Request fleet dispatch" />
                                <CommandItem cmd="STATUS" desc="Track active shipments" />
                                <CommandItem cmd="QUALITY" desc="Get last analysis report" />
                                <CommandItem cmd="HELP" desc="List available services" />
                            </div>
                        </div>

                        <div style={{ padding: '1.5rem', background: '#f8fafc', borderRadius: '20px', border: '1px solid #e2e8f0' }}>
                            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', marginBottom: '1rem' }}>
                                <div style={{ width: '40px', height: '40px', background: 'rgba(99, 102, 241, 0.1)', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                    <ShieldCheck size={20} color="#6366f1" />
                                </div>
                                <p style={{ fontWeight: 800, color: '#1e293b' }}>Blockchain Integration</p>
                            </div>
                            <p style={{ fontSize: '0.9rem', color: '#64748b', lineHeight: 1.6 }}>
                                All SMS requests are signed with the farmer's registered mobile number, which maps to their **Polygon Blockchain Address**. Successful bookings trigger automated smart-contracts on the backend.
                            </p>
                        </div>
                    </div>

                    <div style={{ 
                        background: 'linear-gradient(135deg, rgba(249,115,22,0.1), rgba(249,115,22,0.02))', 
                        padding: '1.5rem', borderRadius: '24px', border: '1px solid rgba(249,115,22,0.2)',
                        display: 'flex', gap: '1rem'
                    }}>
                        <HelpCircle color="var(--accent-orange)" size={24} style={{ flexShrink: 0 }} />
                        <div>
                            <p style={{ fontWeight: 800, color: '#9a3412', fontSize: '0.95rem' }}>How it works?</p>
                            <p style={{ fontSize: '0.85rem', color: '#c2410c', marginTop: '0.25rem' }}>
                                For simulation, type commands in the phone simulator on the left. In real-world usage, farmers use basic feature-phones to send these commands to our short-code <b>55667</b>.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

const CommandItem = ({ cmd, desc }: { cmd: string, desc: string }) => (
    <div style={{ padding: '1rem', border: '1px solid #e2e8f0', borderRadius: '15px', background: 'white' }}>
        <p style={{ fontWeight: 800, color: 'var(--accent-orange)', fontSize: '0.85rem', marginBottom: '0.2rem' }}>{cmd}</p>
        <p style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: 500 }}>{desc}</p>
    </div>
);

export default SmsService;
