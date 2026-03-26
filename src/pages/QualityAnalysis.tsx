import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Upload, Scan, AlertTriangle, CheckCircle2, Star, Zap, Thermometer, Truck, Info, RotateCcw } from 'lucide-react';
import { useLang } from '../context/LanguageContext';

type QualityGrade = 'premium' | 'good' | 'risk' | 'highRisk' | null;

interface SpoilageResult {
    grade: QualityGrade;
    safeTransportHours: number;
    safeDistanceKm: number;
    storageRec: string;
    spoilageAfterHours: number;
    colorScore: number;
    textureScore: number;
    explanation: string;
}

const gradeConfig = {
    premium: {
        label: '🌟 Premium Quality',
        labelKey: 'ai.premium',
        color: '#10b981',
        bg: 'rgba(16, 185, 129, 0.08)',
        border: 'rgba(16, 185, 129, 0.3)',
        icon: Star,
    },
    good: {
        label: '✅ Good Quality',
        labelKey: 'ai.good',
        color: '#0ea5e9',
        bg: 'rgba(14, 165, 233, 0.08)',
        border: 'rgba(14, 165, 233, 0.3)',
        icon: CheckCircle2,
    },
    risk: {
        label: '⚠️ Risk of Spoilage',
        labelKey: 'ai.risk',
        color: '#f59e0b',
        bg: 'rgba(245, 158, 11, 0.08)',
        border: 'rgba(245, 158, 11, 0.3)',
        icon: AlertTriangle,
    },
    highRisk: {
        label: '🚨 High Spoilage Risk',
        labelKey: 'ai.highRisk',
        color: '#ef4444',
        bg: 'rgba(239, 68, 68, 0.08)',
        border: 'rgba(239, 68, 68, 0.3)',
        icon: AlertTriangle,
    },
};

function analyzeSpoilage(imageUrl: string, distanceKm: number): SpoilageResult {
    // Simulated AI analysis based on image brightness/randomness + distance
    // In a real system this would be a ML model call
    const seed = imageUrl.length + distanceKm;
    const rand = (offset: number) => Math.abs(Math.sin(seed * 9301 + offset * 49297) * 233280) % 1;

    const colorScore = Math.round(60 + rand(1) * 40); // 60–100
    const textureScore = Math.round(55 + rand(2) * 45);
    const combined = (colorScore * 0.6 + textureScore * 0.4);

    let grade: QualityGrade;
    let safeTransportHours: number;
    let spoilageAfterHours: number;
    let storageRec: string;
    let safeDistanceKm: number;

    if (combined >= 85 && distanceKm < 400) {
        grade = 'premium';
        safeTransportHours = 12;
        spoilageAfterHours = 18;
        storageRec = 'Store at 8–12°C in ventilated cold room. Ideal for export.';
        safeDistanceKm = Math.min(800, Math.round((combined / 100) * 1000));
    } else if (combined >= 70 && distanceKm < 700) {
        grade = 'good';
        safeTransportHours = 8;
        spoilageAfterHours = 14;
        storageRec = 'Store at 10–15°C. Sell within 3 days. Suitable for regional markets.';
        safeDistanceKm = Math.min(600, Math.round((combined / 100) * 700));
    } else if (combined >= 55 || distanceKm < 1000) {
        grade = 'risk';
        safeTransportHours = 4;
        spoilageAfterHours = 8;
        storageRec = 'Sell immediately at local mandi. Keep in shade. Do not refrigerate with other batches.';
        safeDistanceKm = Math.min(300, Math.round((combined / 100) * 400));
    } else {
        grade = 'highRisk';
        safeTransportHours = 2;
        spoilageAfterHours = 4;
        storageRec = 'Process immediately for juice or pulp. Do not transport long distance.';
        safeDistanceKm = 100;
    }

    return {
        grade,
        safeTransportHours,
        safeDistanceKm,
        storageRec,
        spoilageAfterHours,
        colorScore,
        textureScore,
        explanation: 'Analysis based on color detection, texture patterns, and estimated transport distance.',
    };
}

const QualityAnalysis = () => {
    const { t, farmerMode } = useLang();
    const [uploadedImage, setUploadedImage] = useState<string | null>(null);
    const [distanceKm, setDistanceKm] = useState(200);
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const [result, setResult] = useState<SpoilageResult | null>(null);
    const [step, setStep] = useState<'upload' | 'configure' | 'result'>('upload');

    const handleFileUpload = (file: File) => {
        const url = URL.createObjectURL(file);
        setUploadedImage(url);
        setStep('configure');
        setResult(null);
    };

    const handleAnalyze = async () => {
        if (!uploadedImage) return;
        setIsAnalyzing(true);
        await new Promise(r => setTimeout(r, 2800));
        const res = analyzeSpoilage(uploadedImage, distanceKm);
        setResult(res);
        setIsAnalyzing(false);
        setStep('result');
    };

    const handleReset = () => {
        setUploadedImage(null);
        setResult(null);
        setStep('upload');
        setDistanceKm(200);
    };

    const cfg = result?.grade ? gradeConfig[result.grade] : null;

    return (
        <div style={{ padding: '2rem', minHeight: 'calc(100vh - 70px)', background: '#f8fafc', overflowY: 'auto' }}>
            <div style={{ maxWidth: '900px', margin: '0 auto' }}>
                {/* Header */}
                <div style={{ marginBottom: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                        <span style={{ padding: '5px 12px', background: '#fff', border: '1px solid #e2e8f0', borderRadius: '50px', fontSize: '0.7rem', fontWeight: 800, color: '#64748b' }}>
                            AI SPOILAGE PREDICTION
                        </span>
                        <h1 style={{ fontSize: farmerMode ? '2.2rem' : '1.9rem', fontWeight: 900, letterSpacing: '-1px', color: '#1a202c', marginTop: '0.5rem' }}>
                            {t('ai.title')}
                        </h1>
                    </div>
                    {step !== 'upload' && (
                        <button onClick={handleReset} style={{
                            display: 'flex', alignItems: 'center', gap: '0.5rem',
                            padding: '0.7rem 1.25rem', background: 'white', border: '1px solid #e2e8f0',
                            borderRadius: '12px', cursor: 'pointer', fontWeight: 700, color: '#64748b', fontSize: '0.9rem',
                        }}>
                            <RotateCcw size={16} /> Reset
                        </button>
                    )}
                </div>

                <AnimatePresence mode="wait">
                    {/* STEP 1: Upload */}
                    {step === 'upload' && (
                        <motion.div
                            key="upload"
                            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                            style={{
                                background: 'white', borderRadius: '28px', border: '1px solid #e2e8f0',
                                padding: '4rem 2rem', textAlign: 'center',
                                boxShadow: '0 10px 40px rgba(0,0,0,0.04)',
                            }}
                        >
                            <div style={{
                                width: '90px', height: '90px', margin: '0 auto 2rem',
                                background: 'rgba(249,115,22,0.06)', borderRadius: '50%',
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                border: '2px dashed var(--accent-orange)',
                            }}
                                className="glow-pulse"
                            >
                                <Upload size={36} color="var(--accent-orange)" />
                            </div>

                            <h2 style={{ fontSize: farmerMode ? '1.8rem' : '1.5rem', fontWeight: 900, marginBottom: '0.75rem', color: '#1a202c' }}>
                                {t('ai.uploadImage')}
                            </h2>
                            <p style={{ color: '#64748b', maxWidth: '480px', margin: '0 auto 2.5rem', lineHeight: 1.6, fontWeight: 500, fontSize: farmerMode ? '1.1rem' : '0.95rem' }}>
                                Upload a clear photo of your oranges. Our AI will analyze color, texture, and predict spoilage risk.
                            </p>

                            <label style={{
                                display: 'inline-flex', alignItems: 'center', gap: '0.75rem',
                                background: 'var(--accent-orange)', color: 'white',
                                padding: farmerMode ? '1.3rem 3rem' : '1.1rem 2.5rem',
                                borderRadius: '16px', fontWeight: 900, cursor: 'pointer',
                                fontSize: farmerMode ? '1.1rem' : '0.95rem',
                                boxShadow: '0 12px 25px rgba(249,115,22,0.35)',
                                transition: 'all 0.2s',
                            }}>
                                <Scan size={20} />
                                {t('dashboard.startAiGrading')}
                                <input type="file" accept="image/*" style={{ display: 'none' }}
                                    onChange={e => { if (e.target.files?.[0]) handleFileUpload(e.target.files[0]); }}
                                />
                            </label>

                            {/* Drag hint */}
                            <p style={{ marginTop: '1.5rem', fontSize: '0.85rem', color: '#94a3b8', fontWeight: 600 }}>
                                or drag & drop an orange image here
                            </p>
                            <div
                                onDragOver={e => e.preventDefault()}
                                onDrop={e => { e.preventDefault(); const f = e.dataTransfer.files[0]; if (f) handleFileUpload(f); }}
                                style={{
                                    marginTop: '1rem', padding: '1.5rem', border: '2px dashed #e2e8f0',
                                    borderRadius: '20px', color: '#94a3b8', fontSize: '0.85rem',
                                }}
                            >
                                Drop image here
                            </div>
                        </motion.div>
                    )}

                    {/* STEP 2: Configure Distance */}
                    {step === 'configure' && (
                        <motion.div key="configure" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '1.5rem' }}>
                                {/* Image Preview */}
                                <div style={{
                                    background: 'white', borderRadius: '24px', border: '1px solid #e2e8f0',
                                    overflow: 'hidden', boxShadow: '0 10px 30px rgba(0,0,0,0.05)',
                                }}>
                                    <img src={uploadedImage!} alt="Uploaded oranges" style={{ width: '100%', height: '280px', objectFit: 'cover' }} />
                                    <div style={{ padding: '1.25rem' }}>
                                        <p style={{ fontWeight: 800, color: '#1a202c', marginBottom: '0.25rem' }}>Image Loaded ✓</p>
                                        <p style={{ fontSize: '0.85rem', color: '#64748b' }}>Ready for spoilage analysis</p>
                                    </div>
                                </div>

                                {/* Configure Transport Distance */}
                                <div style={{
                                    background: 'white', borderRadius: '24px', border: '1px solid #e2e8f0',
                                    padding: '2rem', boxShadow: '0 10px 30px rgba(0,0,0,0.05)',
                                }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
                                        <div style={{ padding: '10px', background: 'rgba(249,115,22,0.1)', borderRadius: '12px' }}>
                                            <Truck size={22} color="var(--accent-orange)" />
                                        </div>
                                        <h3 style={{ fontWeight: 900, fontSize: '1.1rem' }}>{t('dashboard.transportDistance')}</h3>
                                    </div>

                                    <div style={{ marginBottom: '2rem' }}>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                                            <span style={{ fontSize: '0.85rem', color: '#64748b', fontWeight: 600 }}>Distance</span>
                                            <span style={{ fontWeight: 900, color: 'var(--accent-orange)', fontSize: '1.2rem' }}>{distanceKm} km</span>
                                        </div>
                                        <input
                                            type="range"
                                            min={50} max={2000} step={50}
                                            value={distanceKm}
                                            onChange={e => setDistanceKm(Number(e.target.value))}
                                            style={{ width: '100%', accentColor: 'var(--accent-orange)', cursor: 'pointer', height: '6px' }}
                                        />
                                        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '0.4rem', fontSize: '0.75rem', color: '#94a3b8' }}>
                                            <span>50 km (Local)</span>
                                            <span>2000 km (Export)</span>
                                        </div>
                                    </div>

                                    <div style={{ marginBottom: '1.5rem' }}>
                                        <label style={{ fontSize: '0.85rem', fontWeight: 700, color: '#475569', display: 'block', marginBottom: '0.5rem' }}>
                                            Or enter exact distance:
                                        </label>
                                        <input
                                            type="number"
                                            min={50} max={3000}
                                            value={distanceKm}
                                            onChange={e => setDistanceKm(Math.max(50, Number(e.target.value)))}
                                            style={{
                                                width: '100%', padding: '0.75rem 1rem', borderRadius: '12px',
                                                border: '1px solid #e2e8f0', fontSize: '1rem', fontWeight: 700, outline: 'none',
                                                boxSizing: 'border-box',
                                            }}
                                        />
                                    </div>

                                    {/* Quick Presets */}
                                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' }}>
                                        {[
                                            { label: '📍 Local', km: 100 },
                                            { label: '🏙️ City', km: 300 },
                                            { label: '🗺️ State', km: 600 },
                                            { label: '✈️ Export', km: 1200 },
                                        ].map(p => (
                                            <button key={p.km} onClick={() => setDistanceKm(p.km)} style={{
                                                padding: '0.6rem', borderRadius: '10px', fontWeight: 700, fontSize: '0.8rem',
                                                cursor: 'pointer', transition: 'all 0.2s',
                                                background: distanceKm === p.km ? 'rgba(249,115,22,0.1)' : '#f8fafc',
                                                border: distanceKm === p.km ? '1px solid rgba(249,115,22,0.4)' : '1px solid #e2e8f0',
                                                color: distanceKm === p.km ? 'var(--accent-orange)' : '#475569',
                                            }}>
                                                {p.label}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            <button
                                onClick={handleAnalyze}
                                disabled={isAnalyzing}
                                style={{
                                    width: '100%', padding: '1.35rem',
                                    background: isAnalyzing ? '#94a3b8' : 'var(--accent-orange)',
                                    color: 'white', border: 'none', borderRadius: '20px',
                                    fontWeight: 900, fontSize: '1.1rem', cursor: isAnalyzing ? 'not-allowed' : 'pointer',
                                    display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.75rem',
                                    boxShadow: isAnalyzing ? 'none' : '0 12px 30px rgba(249,115,22,0.4)',
                                    transition: 'all 0.3s',
                                }}
                            >
                                {isAnalyzing ? (
                                    <>
                                        <div style={{ width: '20px', height: '20px', border: '3px solid rgba(255,255,255,0.3)', borderTopColor: 'white', borderRadius: '50%', animation: 'spin 0.8s linear infinite' }} />
                                        Analyzing Color & Texture...
                                    </>
                                ) : (
                                    <>
                                        <Zap size={20} />
                                        {t('dashboard.analyzeButton')}
                                    </>
                                )}
                            </button>
                        </motion.div>
                    )}

                    {/* STEP 3: Result */}
                    {step === 'result' && result && cfg && (
                        <motion.div key="result" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                            {/* Grade Banner */}
                            <div style={{
                                background: cfg.bg, border: `1px solid ${cfg.border}`,
                                borderRadius: '24px', padding: farmerMode ? '3rem' : '2rem',
                                marginBottom: '1.5rem',
                                display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                                flexWrap: 'wrap', gap: '2rem',
                            }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                                    <div style={{ width: farmerMode ? '80px' : '60px', height: farmerMode ? '80px' : '60px', background: cfg.color, borderRadius: '22px', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: `0 10px 20px ${cfg.bg}` }}>
                                        <cfg.icon size={farmerMode ? 40 : 28} color="white" />
                                    </div>
                                    <div>
                                        <p style={{ fontSize: farmerMode ? '1.1rem' : '0.75rem', fontWeight: 800, color: '#94a3b8', textTransform: 'uppercase', marginBottom: '0.4rem' }}>{t('dashboard.qualityGrade')}</p>
                                        <p style={{ fontSize: farmerMode ? '2.8rem' : '1.7rem', fontWeight: 950, color: cfg.color, lineHeight: 1 }}>{t(`ai.${result.grade}`)}</p>
                                    </div>
                                </div>
                                <img src={uploadedImage!} alt="oranges" style={{ width: farmerMode ? '180px' : '100px', height: farmerMode ? '140px' : '80px', objectFit: 'cover', borderRadius: '20px', border: `4px solid ${cfg.color}` }} />
                            </div>

                            {/* Result Cards Grid */}
                            <div style={{ display: 'grid', gridTemplateColumns: farmerMode ? '1fr' : 'repeat(3, 1fr)', gap: '1.5rem', marginBottom: '1.5rem' }}>
                                <ResultCard
                                    icon={<Truck size={farmerMode ? 32 : 22} color="var(--accent-orange)" />}
                                    label={t('dashboard.safeTransportTime')}
                                    value={`${result.safeTransportHours} hours`}
                                    sub={`Spoilage risk after: ${result.spoilageAfterHours} hours`}
                                    farmerMode={farmerMode}
                                />
                                <ResultCard
                                    icon={<Zap size={farmerMode ? 32 : 22} color="#0ea5e9" />}
                                    label={t('dashboard.safeDistance')}
                                    value={`${result.safeDistanceKm} km`}
                                    sub="Maximum safe transport distance"
                                    farmerMode={farmerMode}
                                />
                                <ResultCard
                                    icon={<Thermometer size={farmerMode ? 32 : 22} color="#10b981" />}
                                    label={t('dashboard.storageRec')}
                                    value={result.storageRec}
                                    sub="Follow for maximum shelf life"
                                    farmerMode={farmerMode}
                                    isText
                                />
                            </div>

                            {/* Score Bars */}
                            {!farmerMode && (
                                <div style={{ background: 'white', borderRadius: '24px', border: '1px solid #e2e8f0', padding: '2rem', marginBottom: '1.5rem' }}>
                                    <h3 style={{ fontWeight: 900, marginBottom: '1.5rem', fontSize: '1rem', color: '#1a202c' }}>AI Detection Scores</h3>
                                    <ScoreBar label="Color Analysis" score={result.colorScore} />
                                    <ScoreBar label="Texture Analysis" score={result.textureScore} />
                                    <ScoreBar label="Transport Suitability" score={Math.max(10, 100 - Math.round(distanceKm / 20))} />
                                </div>
                            )}

                            {/* Explanation Panel */}
                            <div style={{
                                background: 'rgba(249,115,22,0.04)',
                                border: '1px solid rgba(249,115,22,0.2)',
                                borderRadius: '20px', padding: farmerMode ? '2rem' : '1.5rem',
                                display: 'flex', gap: '1rem', alignItems: 'flex-start',
                            }}>
                                <div style={{ padding: '8px', background: 'rgba(249,115,22,0.1)', borderRadius: '10px', flexShrink: 0 }}>
                                    <Info size={farmerMode ? 28 : 18} color="var(--accent-orange)" />
                                </div>
                                <div>
                                    <p style={{ fontWeight: 800, color: '#1a202c', marginBottom: '0.4rem', fontSize: farmerMode ? '1.3rem' : '1.1rem' }}>Analysis Methodology</p>
                                    <p style={{ fontSize: farmerMode ? '1.1rem' : '0.9rem', color: '#64748b', lineHeight: 1.6, fontWeight: 500 }}>{t('ai.explanation')}</p>
                                </div>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
            <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
        </div>
    );
};

const ResultCard = ({ icon, label, value, sub, farmerMode, isText }: any) => (
    <div style={{
        background: 'white', borderRadius: '20px', border: '1px solid #e2e8f0',
        padding: '1.5rem', boxShadow: '0 4px 15px rgba(0,0,0,0.03)',
    }}>
        <div style={{ padding: '10px', background: '#f8fafc', borderRadius: '12px', display: 'inline-flex', marginBottom: '1rem' }}>
            {icon}
        </div>
        <p style={{ fontSize: '0.7rem', fontWeight: 800, color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '0.4rem' }}>{label}</p>
        <p style={{ fontWeight: 900, fontSize: isText ? '0.85rem' : (farmerMode ? '1.5rem' : '1.3rem'), color: '#1a202c', marginBottom: '0.4rem', lineHeight: 1.3 }}>{value}</p>
        <p style={{ fontSize: '0.75rem', color: '#94a3b8', fontWeight: 600 }}>{sub}</p>
    </div>
);

const ScoreBar = ({ label, score }: { label: string; score: number }) => {
    const color = score >= 75 ? '#10b981' : score >= 50 ? '#f59e0b' : '#ef4444';
    return (
        <div style={{ marginBottom: '1rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.4rem' }}>
                <span style={{ fontSize: '0.85rem', fontWeight: 700, color: '#475569' }}>{label}</span>
                <span style={{ fontWeight: 900, color, fontSize: '0.9rem' }}>{score}/100</span>
            </div>
            <div style={{ height: '8px', background: '#f1f5f9', borderRadius: '10px', overflow: 'hidden' }}>
                <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${score}%` }}
                    transition={{ duration: 1, ease: 'easeOut' }}
                    style={{ height: '100%', background: color, borderRadius: '10px' }}
                />
            </div>
        </div>
    );
};

export default QualityAnalysis;
