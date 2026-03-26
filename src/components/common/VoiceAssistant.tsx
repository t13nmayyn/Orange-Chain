import { useState, useRef, useEffect, useCallback } from 'react';
import { Mic, MicOff, X, Volume2 } from 'lucide-react';
import { useLang } from '../../context/LanguageContext';
import { LANGUAGES, type Language } from '../../context/LanguageContext';

interface VoiceAssistantProps {
    onNavigate?: (tab: string) => void;
}

// Speech Recognition type augmentation
declare global {
    interface Window {
        SpeechRecognition: any;
        webkitSpeechRecognition: any;
    }
}

const LANG_CODES: Record<Language, string> = {
    en: 'en-IN',
    hi: 'hi-IN',
    mr: 'mr-IN',
    ta: 'ta-IN',
    te: 'te-IN',
    ml: 'ml-IN',
    bn: 'bn-IN',
};

const COMMAND_RESPONSES: { patterns: string[]; response: string; tab?: string }[] = [
    {
        patterns: ['market price', 'mandi price', 'price today', 'बाजार भाव', 'मंडी भाव', 'किंमत', 'விலை', 'ధర', 'वाजार'],
        response: 'The Nagpur mandi price today is ₹4200 per quintal. Trending upward by 3.2%.',
        tab: 'forecast',
    },
    {
        patterns: ['book transport', 'transport booking', 'truck', 'vehicle', 'परिवहन', 'वाहतूक', 'போக்குவரத்து', 'రవాణా'],
        response: 'Opening transport booking. You can book a truck for your produce right away.',
        tab: 'transport',
    },
    {
        patterns: ['shipment', 'my shipments', 'delivery', 'tracking', 'ट्रैकिंग', 'ट्रॅकिंग'],
        response: 'Showing your active shipments. You have 2 shipments currently in transit.',
        tab: 'transport',
    },
    {
        patterns: ['orange quality', 'quality check', 'analyze', 'scan', 'गुणवत्ता', 'गुणवत्ता जांच', 'தரம்'],
        response: 'Opening AI quality analysis. Please upload your orange image for spoilage prediction.',
        tab: 'quality',
    },
    {
        patterns: ['mandi forecast', 'price forecast', 'market forecast', 'पूर्वानुमान', 'forecast'],
        response: 'Showing mandi price forecast. Expected prices will rise next week by 5 to 8 percent.',
        tab: 'forecast',
    },
    {
        patterns: ['dashboard', 'overview', 'home', 'मुख्य', 'मुखपृष्ठ'],
        response: 'Going to the main dashboard.',
        tab: 'farmer',
    },
    {
        patterns: ['blockchain', 'payment', 'wallet', 'escrow', 'भुगतान'],
        response: 'Opening blockchain payments. Your smart escrow status is verified.',
        tab: 'wallet',
    },
    {
        patterns: ['market map', 'mandi map', 'map', 'नक्शा', 'नकाशा'],
        response: 'Opening the market map showing all mandi locations.',
        tab: 'mission',
    },
];

const VoiceAssistant = ({ onNavigate }: VoiceAssistantProps) => {
    const { t, language } = useLang();
    const [isOpen, setIsOpen] = useState(false);
    const [isListening, setIsListening] = useState(false);
    const [transcript, setTranscript] = useState('');
    const [response, setResponse] = useState('');
    const [isSpeaking, setIsSpeaking] = useState(false);
    const [hasSupport, setHasSupport] = useState(true);
    const recognitionRef = useRef<any>(null);
    const synthRef = useRef<SpeechSynthesis | null>(typeof window !== 'undefined' ? window.speechSynthesis : null);

    useEffect(() => {
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        if (!SpeechRecognition) {
            setHasSupport(false);
        }
    }, []);

    const speak = useCallback((text: string) => {
        if (!synthRef.current) return;
        synthRef.current.cancel();
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = LANG_CODES[language] || 'en-IN';
        utterance.rate = 0.9;
        utterance.pitch = 1.0;
        utterance.onstart = () => setIsSpeaking(true);
        utterance.onend = () => setIsSpeaking(false);
        synthRef.current.speak(utterance);
    }, [language]);

    const processCommand = useCallback((text: string) => {
        const lower = text.toLowerCase();
        for (const cmd of COMMAND_RESPONSES) {
            if (cmd.patterns.some(p => lower.includes(p))) {
                setResponse(cmd.response);
                speak(cmd.response);
                if (cmd.tab && onNavigate) {
                    setTimeout(() => onNavigate(cmd.tab!), 1500);
                }
                return;
            }
        }
        const fallback = `I heard: "${text}". Try commands like: Check market price, Book transport, or Check orange quality.`;
        setResponse(fallback);
        speak(fallback);
    }, [speak, onNavigate]);

    const startListening = useCallback(() => {
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        if (!SpeechRecognition) return;

        const recognition = new SpeechRecognition();
        recognition.continuous = false;
        recognition.interimResults = true;
        recognition.lang = LANG_CODES[language] || 'en-IN';

        recognition.onstart = () => setIsListening(true);
        recognition.onresult = (event: any) => {
            const result = Array.from(event.results)
                .map((r: any) => r[0].transcript)
                .join('');
            setTranscript(result);
            if (event.results[event.results.length - 1].isFinal) {
                processCommand(result);
            }
        };
        recognition.onerror = () => setIsListening(false);
        recognition.onend = () => setIsListening(false);

        recognitionRef.current = recognition;
        recognition.start();
    }, [language, processCommand]);

    const stopListening = useCallback(() => {
        recognitionRef.current?.stop();
        setIsListening(false);
    }, []);

    const handleToggleListen = () => {
        if (isListening) {
            stopListening();
        } else {
            setTranscript('');
            setResponse('');
            startListening();
        }
    };

    if (!hasSupport) return null;

    return (
        <>
            {/* Mic Button in Navbar */}
            <button
                onClick={() => setIsOpen(true)}
                id="voice-assistant-btn"
                title={t('voice.assistant')}
                style={{
                    width: '42px',
                    height: '42px',
                    borderRadius: '50%',
                    background: isListening ? 'var(--accent-orange)' : 'rgba(249, 115, 22, 0.08)',
                    border: '2px solid rgba(249, 115, 22, 0.3)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                    transition: 'all 0.3s',
                    color: 'var(--accent-orange)',
                    boxShadow: isListening ? '0 0 20px rgba(249, 115, 22, 0.4)' : 'none',
                    position: 'relative',
                    flexShrink: 0,
                }}
            >
                <Mic size={18} color={isListening ? 'white' : 'var(--accent-orange)'} />
                {isListening && (
                    <span style={{
                        position: 'absolute',
                        top: '-3px', right: '-3px',
                        width: '10px', height: '10px',
                        borderRadius: '50%',
                        background: '#ef4444',
                        animation: 'pulse-ring 1.5s infinite'
                    }} />
                )}
            </button>

            {/* Voice Assistant Modal */}
            {isOpen && (
                <div style={{
                    position: 'fixed', inset: 0, zIndex: 9999,
                    display: 'flex', alignItems: 'flex-end', justifyContent: 'flex-end',
                    padding: '2rem',
                    pointerEvents: 'none',
                }}>
                    <div style={{
                        width: '380px',
                        background: 'white',
                        borderRadius: '28px',
                        boxShadow: '0 40px 80px rgba(0,0,0,0.15)',
                        border: '1px solid rgba(249,115,22,0.15)',
                        overflow: 'hidden',
                        pointerEvents: 'all',
                        animation: 'slideUp 0.3s ease',
                    }}>
                        {/* Header */}
                        <div style={{
                            background: 'linear-gradient(135deg, var(--accent-orange) 0%, #fb923c 100%)',
                            padding: '1.5rem 1.75rem',
                            display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                        }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', color: 'white' }}>
                                <Mic size={22} />
                                <div>
                                    <p style={{ fontWeight: 900, fontSize: '1rem' }}>{t('voice.assistant')}</p>
                                    <p style={{ fontSize: '0.75rem', opacity: 0.85, fontWeight: 600 }}>
                                        {LANGUAGES.find(l => l.code === language)?.native}
                                    </p>
                                </div>
                            </div>
                            <button onClick={() => { setIsOpen(false); stopListening(); synthRef.current?.cancel(); }}
                                style={{ background: 'rgba(255,255,255,0.2)', border: 'none', borderRadius: '50%', width: '32px', height: '32px', cursor: 'pointer', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                <X size={16} />
                            </button>
                        </div>

                        {/* Body */}
                        <div style={{ padding: '1.75rem' }}>
                            {/* Waveform visual */}
                            <div style={{
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                gap: '4px', height: '60px', marginBottom: '1.5rem',
                            }}>
                                {[...Array(12)].map((_, i) => (
                                    <div key={i} style={{
                                        width: '4px',
                                        borderRadius: '4px',
                                        background: isListening ? 'var(--accent-orange)' : '#e2e8f0',
                                        height: isListening ? `${20 + Math.sin(i * 0.8) * 20}px` : '8px',
                                        transition: 'all 0.3s ease',
                                        animation: isListening ? `wave-bar 0.8s ${i * 0.08}s ease-in-out infinite alternate` : 'none',
                                    }} />
                                ))}
                            </div>

                            {/* Status */}
                            <p style={{
                                textAlign: 'center', fontWeight: 800, fontSize: '0.95rem',
                                color: isListening ? 'var(--accent-orange)' : '#64748b',
                                marginBottom: '1.25rem',
                            }}>
                                {isListening ? t('voice.listening') : t('voice.speak')}
                            </p>

                            {/* Transcript */}
                            {transcript && (
                                <div style={{
                                    background: '#f8fafc', borderRadius: '16px', padding: '1rem',
                                    marginBottom: '1rem', border: '1px solid #e2e8f0',
                                }}>
                                    <p style={{ fontSize: '0.8rem', color: '#94a3b8', fontWeight: 700, marginBottom: '0.3rem' }}>You said:</p>
                                    <p style={{ fontSize: '0.95rem', color: '#1e293b', fontWeight: 700 }}>"{transcript}"</p>
                                </div>
                            )}

                            {/* Response */}
                            {response && (
                                <div style={{
                                    background: 'rgba(249,115,22,0.05)', borderRadius: '16px', padding: '1rem',
                                    marginBottom: '1rem', border: '1px solid rgba(249,115,22,0.15)',
                                    display: 'flex', gap: '0.75rem', alignItems: 'flex-start',
                                }}>
                                    {isSpeaking && <Volume2 size={16} color="var(--accent-orange)" style={{ marginTop: '2px', flexShrink: 0 }} />}
                                    <p style={{ fontSize: '0.9rem', color: '#1e293b', fontWeight: 600, lineHeight: 1.5 }}>{response}</p>
                                </div>
                            )}

                            {/* Sample commands */}
                            <div style={{ marginBottom: '1.25rem' }}>
                                <p style={{ fontSize: '0.75rem', color: '#94a3b8', fontWeight: 700, marginBottom: '0.5rem', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Try saying:</p>
                                {[
                                    'Check market price',
                                    'Book transport',
                                    'Check orange quality',
                                    'View mandi forecast',
                                ].map(cmd => (
                                    <button
                                        key={cmd}
                                        onClick={() => { setTranscript(cmd); processCommand(cmd); }}
                                        style={{
                                            display: 'block', width: '100%', textAlign: 'left',
                                            padding: '0.5rem 0.75rem', marginBottom: '0.4rem',
                                            background: '#f8fafc', border: '1px solid #e2e8f0',
                                            borderRadius: '10px', fontSize: '0.85rem', fontWeight: 600,
                                            color: '#475569', cursor: 'pointer', transition: 'all 0.2s',
                                        }}
                                        onMouseEnter={e => {
                                            e.currentTarget.style.background = 'rgba(249,115,22,0.06)';
                                            e.currentTarget.style.borderColor = 'rgba(249,115,22,0.3)';
                                            e.currentTarget.style.color = 'var(--accent-orange)';
                                        }}
                                        onMouseLeave={e => {
                                            e.currentTarget.style.background = '#f8fafc';
                                            e.currentTarget.style.borderColor = '#e2e8f0';
                                            e.currentTarget.style.color = '#475569';
                                        }}
                                    >
                                        "{cmd}"
                                    </button>
                                ))}
                            </div>

                            {/* Mic Toggle Button */}
                            <button
                                onClick={handleToggleListen}
                                style={{
                                    width: '100%', padding: '1rem',
                                    borderRadius: '16px', border: 'none',
                                    background: isListening
                                        ? 'linear-gradient(135deg, #ef4444, #dc2626)'
                                        : 'linear-gradient(135deg, var(--accent-orange), #fb923c)',
                                    color: 'white', fontWeight: 900, fontSize: '1rem',
                                    cursor: 'pointer', display: 'flex', alignItems: 'center',
                                    justifyContent: 'center', gap: '0.75rem',
                                    boxShadow: '0 8px 20px rgba(249,115,22,0.3)',
                                    transition: 'all 0.3s',
                                }}
                            >
                                {isListening ? <MicOff size={20} /> : <Mic size={20} />}
                                {isListening ? 'Stop Listening' : 'Start Listening'}
                            </button>
                        </div>
                    </div>
                </div>
            )}

            <style>{`
                @keyframes wave-bar {
                    from { height: 8px; }
                    to { height: 40px; }
                }
                @keyframes slideUp {
                    from { opacity: 0; transform: translateY(20px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                @keyframes pulse-ring {
                    0% { transform: scale(1); opacity: 1; }
                    100% { transform: scale(2); opacity: 0; }
                }
            `}</style>
        </>
    );
};

export default VoiceAssistant;
