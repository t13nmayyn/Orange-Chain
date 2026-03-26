import { useState, useRef, useEffect } from 'react';
import { Globe, ChevronDown, Check } from 'lucide-react';
import { useLang, LANGUAGES } from '../../context/LanguageContext';

const LanguageSelector = ({ isScrolled = false }: { isScrolled?: boolean }) => {
    const { language, setLanguage, t } = useLang();
    const [isOpen, setIsOpen] = useState(false);
    const ref = useRef<HTMLDivElement>(null);

    const currentLang = LANGUAGES.find(l => l.code === language) || LANGUAGES[0];

    useEffect(() => {
        const handleClickOutside = (e: MouseEvent) => {
            if (ref.current && !ref.current.contains(e.target as Node)) {
                setIsOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    return (
        <div ref={ref} style={{ position: 'relative', zIndex: 200 }}>
            <button
                id="language-selector-btn"
                onClick={() => setIsOpen(!isOpen)}
                style={{
                    display: 'flex', alignItems: 'center', gap: '0.5rem',
                    padding: '0.55rem 1rem', borderRadius: '50px',
                    background: isScrolled ? '#f8fafc' : 'rgba(255,255,255,0.12)',
                    border: isScrolled ? '1px solid #e2e8f0' : '1px solid rgba(255,255,255,0.25)',
                    color: isScrolled ? '#475569' : 'white',
                    cursor: 'pointer', fontWeight: 700, fontSize: '0.85rem',
                    transition: 'all 0.3s',
                    backdropFilter: 'blur(10px)',
                    whiteSpace: 'nowrap',
                }}
            >
                <Globe size={15} />
                <span>{currentLang.native}</span>
                <ChevronDown size={13} style={{ transition: 'transform 0.3s', transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)' }} />
            </button>

            {isOpen && (
                <div style={{
                    position: 'absolute', top: 'calc(100% + 0.75rem)',
                    right: 0, width: '200px',
                    background: 'white', borderRadius: '18px',
                    boxShadow: '0 20px 50px rgba(0,0,0,0.12)',
                    border: '1px solid #f1f5f9',
                    overflow: 'hidden',
                    animation: 'dropdown-in 0.25s ease',
                }}>
                    <div style={{ padding: '0.75rem 1rem', borderBottom: '1px solid #f1f5f9' }}>
                        <p style={{ fontSize: '0.7rem', fontWeight: 800, color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                            {t('nav.language')}
                        </p>
                    </div>
                    {LANGUAGES.map(lang => (
                        <button
                            key={lang.code}
                            onClick={() => { setLanguage(lang.code); setIsOpen(false); }}
                            style={{
                                width: '100%', textAlign: 'left',
                                padding: '0.8rem 1rem',
                                display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                                background: language === lang.code ? 'rgba(249,115,22,0.06)' : 'transparent',
                                border: 'none', cursor: 'pointer',
                                transition: 'background 0.2s',
                                borderBottom: '1px solid #f8fafc',
                            }}
                            onMouseEnter={e => { if (language !== lang.code) e.currentTarget.style.background = '#f8fafc'; }}
                            onMouseLeave={e => { e.currentTarget.style.background = language === lang.code ? 'rgba(249,115,22,0.06)' : 'transparent'; }}
                        >
                            <div>
                                <p style={{ fontSize: '0.9rem', fontWeight: 700, color: language === lang.code ? 'var(--accent-orange)' : '#1e293b' }}>
                                    {lang.native}
                                </p>
                                <p style={{ fontSize: '0.75rem', color: '#94a3b8', fontWeight: 500 }}>{lang.label}</p>
                            </div>
                            {language === lang.code && <Check size={15} color="var(--accent-orange)" />}
                        </button>
                    ))}
                </div>
            )}

            <style>{`
                @keyframes dropdown-in {
                    from { opacity: 0; transform: translateY(-8px); }
                    to { opacity: 1; transform: translateY(0); }
                }
            `}</style>
        </div>
    );
};

export default LanguageSelector;
