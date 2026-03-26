import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone, PhoneOff, Mic, Volume2, Grid, Clock, CheckCircle2, AlertCircle } from 'lucide-react';
import { useLang } from '../context/LanguageContext';

const VoiceService = () => {
    const { t, language } = useLang();
    const [isCalling, setIsCalling] = useState(false);
    const [callStatus, setCallStatus] = useState('');
    const [lastAction, setLastAction] = useState('');
    const [transcript, setTranscript] = useState<string[]>([]);

    const speak = (text: string) => {
        if ('speechSynthesis' in window) {
            window.speechSynthesis.cancel();
            const utterance = new window.SpeechSynthesisUtterance(text);
            
            // Map our lang codes to BCP 47
            const langMap: any = {
                en: 'en-IN',
                hi: 'hi-IN',
                mr: 'mr-IN',
                ta: 'ta-IN',
                te: 'te-IN',
                ml: 'ml-IN',
                bn: 'bn-IN'
            };
            utterance.lang = langMap[language] || 'en-IN';
            utterance.rate = 0.9;
            window.speechSynthesis.speak(utterance);
        }
    };

    const handleCall = () => {
        setIsCalling(true);
        setCallStatus(t('ivr.simulating'));
        const welcome = "Welcome to OrangeChain Voice Service. Please listen carefully.";
        // In a real localized app, we'd have localized audio or TTS
        // For demo, we use the translated keys
        speak(t('ivr.title'));
        setTimeout(() => {
            speak(`${t('ivr.press1')}. ${t('ivr.press2')}. ${t('ivr.press3')}. ${t('ivr.press4')}.`);
        }, 1500);
    };

    const handleKeyPress = (key: string) => {
        if (!isCalling) return;
        
        let response = "";
        let action = "";

        switch (key) {
            case '1':
                action = t('ivr.press1');
                response = "Currently, Nagpur Mandi is trading at 5200 Rupees per quintal. Prices are Expected to rise by 5 percent next week.";
                break;
            case '2':
                action = t('ivr.press2');
                response = "Fleet booking initiated. A driver will be assigned to your location within 4 hours. You will receive an SMS confirmation.";
                break;
            case '3':
                action = t('ivr.press3');
                response = "Your shipment of 50 crates is currently in transit to Mumbai. Estimated arrival is tomorrow morning at 8 AM.";
                break;
            case '4':
                action = t('ivr.press4');
                response = "Please describe the color and texture of your fruit. Based on your last report, shelf life is estimated at 72 hours.";
                break;
            default:
                return;
        }

        setLastAction(action);
        setTranscript(prev => [...prev, `${action}: ${response}`]);
        speak(response);
    };

    const endCall = () => {
        setIsCalling(false);
        window.speechSynthesis.cancel();
        setCallStatus('');
        setLastAction('');
    };

    return (
        <div style={{ padding: '2rem', maxWidth: '1200px', margin: '0 auto' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <div>
                    <h1 style={{ fontSize: '2.5rem', fontWeight: 900, color: '#1e293b', marginBottom: '0.5rem' }}>
                        {t('ivr.title')}
                    </h1>
                    <p style={{ color: '#64748b', fontWeight: 600 }}>Offline Access for Farmers without Smartphones</p>
                </div>
                <div style={{ 
                    background: 'white', padding: '1rem 2rem', borderRadius: '20px', 
                    boxShadow: '0 10px 30px rgba(0,0,0,0.05)', border: '1px solid #e2e8f0',
                    textAlign: 'right'
                }}>
                    <p style={{ fontSize: '0.8rem', color: '#94a3b8', fontWeight: 800, textTransform: 'uppercase' }}>{t('ivr.tollFree')}</p>
                    <p style={{ fontSize: '1.5rem', fontWeight: 900, color: 'var(--accent-orange)' }}>1800-ORANGE-CHAIN</p>
                </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
                {/* Visual Phone Simulation */}
                <div style={{ 
                    background: 'linear-gradient(135deg, #1e293b 0%, #0f172a 100%)', 
                    borderRadius: '40px', padding: '3rem', color: 'white',
                    display: 'flex', flexDirection: 'column', alignItems: 'center',
                    boxShadow: '0 30px 60px rgba(0,0,0,0.2)', position: 'relative',
                    overflow: 'hidden'
                }}>
                    {/* Background Glow */}
                    <div style={{ 
                        position: 'absolute', top: '-10%', left: '-10%', width: '120%', height: '120%',
                        background: 'radial-gradient(circle, rgba(249, 115, 22, 0.1) 0%, transparent 70%)',
                        zIndex: 0
                    }} />

                    <div style={{ position: 'relative', zIndex: 1, width: '100%', textAlign: 'center' }}>
                        <div style={{ 
                            width: '80px', height: '80px', background: isCalling ? 'rgba(16, 185, 129, 0.2)' : 'rgba(255,255,255,0.05)',
                            borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
                            margin: '0 auto 2rem'
                        }}>
                            {isCalling ? <Phone size={40} color="#10b981" /> : <PhoneOff size={40} color="#94a3b8" />}
                        </div>

                        <h2 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '1rem' }}>
                            {isCalling ? 'IN CALL' : 'READY TO CALL'}
                        </h2>
                        <p style={{ color: 'rgba(255,255,255,0.6)', fontWeight: 600, minHeight: '1.5rem' }}>
                            {callStatus}
                        </p>

                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem', marginTop: '3rem', maxWidth: '300px', margin: '3rem auto' }}>
                            {['1', '2', '3', '4', '5', '6', '7', '8', '9', '*', '0', '#'].map(key => (
                                <button
                                    key={key}
                                    onClick={() => handleKeyPress(key)}
                                    disabled={!isCalling}
                                    style={{
                                        width: '60px', height: '60px', borderRadius: '50%',
                                        background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)',
                                        color: 'white', fontSize: '1.5rem', fontWeight: 700,
                                        cursor: isCalling ? 'pointer' : 'not-allowed',
                                        transition: 'all 0.2s'
                                    }}
                                    onMouseEnter={e => isCalling && (e.currentTarget.style.background = 'rgba(255,255,255,0.1)')}
                                    onMouseLeave={e => isCalling && (e.currentTarget.style.background = 'rgba(255,255,255,0.05)')}
                                >
                                    {key}
                                </button>
                            ))}
                        </div>

                        {!isCalling ? (
                            <button
                                onClick={handleCall}
                                style={{
                                    background: 'var(--accent-orange)', color: 'white',
                                    border: 'none', padding: '1.2rem 3rem', borderRadius: '50px',
                                    fontWeight: 800, fontSize: '1.1rem', cursor: 'pointer',
                                    boxShadow: '0 15px 30px rgba(249, 115, 22, 0.4)',
                                    display: 'flex', alignItems: 'center', gap: '0.75rem', margin: '0 auto'
                                }}
                            >
                                <Phone size={20} /> START SIMULATION
                            </button>
                        ) : (
                            <button
                                onClick={endCall}
                                style={{
                                    background: '#ef4444', color: 'white',
                                    border: 'none', padding: '1.2rem 3rem', borderRadius: '50px',
                                    fontWeight: 800, fontSize: '1.1rem', cursor: 'pointer',
                                    boxShadow: '0 15px 30px rgba(239, 68, 68, 0.4)',
                                    display: 'flex', alignItems: 'center', gap: '0.75rem', margin: '0 auto'
                                }}
                            >
                                <PhoneOff size={20} /> {t('ivr.endCall')}
                            </button>
                        )}
                    </div>
                </div>

                {/* Status & Log */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    <div style={{ 
                        background: 'white', padding: '2rem', borderRadius: '30px', 
                        boxShadow: '0 10px 40px rgba(0,0,0,0.03)', border: '1px solid #e2e8f0',
                        flex: 1
                    }}>
                        <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#1e293b', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                            <Volume2 size={20} color="var(--accent-orange)" /> Voice Feedback Log
                        </h3>
                        
                        <AnimatePresence>
                            {lastAction && (
                                <motion.div 
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    style={{ 
                                        padding: '1rem', background: 'rgba(249, 115, 22, 0.05)', 
                                        borderRadius: '15px', borderLeft: '4px solid var(--accent-orange)',
                                        marginBottom: '1rem'
                                    }}
                                >
                                    <p style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--accent-orange)', textTransform: 'uppercase', marginBottom: '0.25rem' }}>Current Prompt</p>
                                    <p style={{ fontWeight: 700, color: '#1e293b' }}>{lastAction}</p>
                                </motion.div>
                            )}
                        </AnimatePresence>

                        <div style={{ marginTop: '2rem' }}>
                            <p style={{ fontSize: '0.85rem', fontWeight: 800, color: '#94a3b8', textTransform: 'uppercase', marginBottom: '1rem' }}>Call History / Transcript</p>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', maxHeight: '300px', overflowY: 'auto', paddingRight: '0.5rem' }}>
                                {transcript.length === 0 ? (
                                    <p style={{ color: '#94a3b8', fontStyle: 'italic' }}>No call activity yet.</p>
                                ) : (
                                    transcript.map((item, i) => (
                                        <div key={i} style={{ padding: '0.75rem', background: '#f8fafc', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
                                            <p style={{ fontSize: '0.9rem', color: '#475569', lineHeight: 1.5 }}>{item}</p>
                                        </div>
                                    ))
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Quick Info */}
                    <div style={{ 
                        background: 'rgba(16, 185, 129, 0.05)', padding: '1.5rem', borderRadius: '24px', 
                        border: '1px solid rgba(16, 185, 129, 0.2)', display: 'flex', gap: '1rem'
                    }}>
                        <CheckCircle2 color="#10b981" size={24} style={{ flexShrink: 0 }} />
                        <div>
                            <p style={{ fontWeight: 800, color: '#065f46', fontSize: '0.95rem' }}>Demonstration Mode</p>
                            <p style={{ fontSize: '0.85rem', color: '#047857', marginTop: '0.25rem' }}>
                                This simulator uses the Browser Web Speech API to demonstrate the IVR flow. In production, this would be handled by a cloud telephony system (Twilio/Plivo) integrated with our orange-supply-chain API.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default VoiceService;
