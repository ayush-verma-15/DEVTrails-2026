import React, { useState, useEffect } from 'react';
import { X, Wallet, Shield, IndianRupee, ArrowDownCircle, CheckCircle2, History, TrendingDown, Coins, Zap } from 'lucide-react';

export default function PremiumDeductModal({ isOpen, onClose }) {
  const [step, setStep] = useState(0);
  const [balance, setBalance] = useState(850);
  const [poolBalance, setPoolBalance] = useState(0);

  useEffect(() => {
    if (isOpen) {
      setStep(0);
      setBalance(850);
      setPoolBalance(0);
      
      const timers = [
        setTimeout(() => setStep(1), 800), // Scanning earnings
        setTimeout(() => setStep(2), 2200), // Deducting
        setTimeout(() => {
            // Animate number countdown
            const startBalance = 850;
            const targetBalance = 838;
            const duration = 1000;
            const startTime = performance.now();

            const animate = (time) => {
                const progress = Math.min((time - startTime) / duration, 1);
                const currentBalance = Math.floor(startBalance - (progress * (startBalance - targetBalance)));
                const currentPool = Math.floor(progress * 12);
                
                setBalance(currentBalance);
                setPoolBalance(currentPool);

                if (progress < 1) {
                    requestAnimationFrame(animate);
                } else {
                    setStep(3); // Complete
                }
            };
            requestAnimationFrame(animate);
        }, 3200)
      ];
      return () => timers.forEach(clearTimeout);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div style={{ 
      position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, 
      backgroundColor: 'rgba(3,7,18,0.95)', backdropFilter: 'blur(20px)', 
      zIndex: 10000, display: 'flex', alignItems: 'center', justifyContent: 'center',
      animation: 'fadeIn 0.4s cubic-bezier(0.16, 1, 0.3, 1)'
    }}>
      <div style={{ 
        position: 'relative', 
        width: '90%', 
        maxWidth: '480px', 
        backgroundColor: '#0a0a0a', 
        borderRadius: '32px', 
        border: '1px solid rgba(16, 185, 129, 0.2)',
        boxShadow: '0 25px 50px -12px rgba(0,0,0,0.8), 0 0 60px rgba(16, 185, 129, 0.1)',
        overflow: 'hidden',
        padding: '0'
      }}>
        
        {/* Top Header Ribbon */}
        <div style={{ background: 'linear-gradient(90deg, #064e3b 0%, #022c22 100%)', padding: '1.2rem 2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <div style={{ background: 'rgba(16, 185, 129, 0.2)', padding: '8px', borderRadius: '10px' }}>
                    <Shield size={20} color="#34d399" />
                </div>
                <h3 style={{ color: 'white', fontSize: '1.1rem', fontWeight: 'bold', margin:0 }}>Automated Micro-Premiums</h3>
            </div>
            <button 
                onClick={onClose} 
                style={{ background: 'rgba(255,255,255,0.1)', border: 'none', color: 'white', borderRadius: '50%', width: '32px', height: '32px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
            >
                <X size={18} />
            </button>
        </div>

        <div style={{ padding: '2.5rem 2rem' }}>
            <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
                <p style={{ color: '#94a3b8', fontSize: '1rem', lineHeight: '1.5' }}>
                    Our <strong>"Penny-Pledge"</strong> engine automatically secures your day's work by deducting a tiny fraction of your active earnings.
                </p>
            </div>

            {/* Wallet Block */}
            <div style={{ 
                background: 'rgba(255,255,255,0.02)', 
                border: '1px solid rgba(255,255,255,0.05)',
                borderRadius: '24px',
                padding: '1.8rem',
                position: 'relative',
                overflow: 'hidden',
                transition: 'all 0.4s'
            }}>
                <div style={{ position: 'absolute', top: 10, right: 15, fontSize: '0.7rem', color: '#64748b', fontWeight: 'bold', letterSpacing: '1px' }}>SOURCE: DELIVERY APP</div>
                
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.5rem' }}>
                    <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                        <div style={{ width: '45px', height: '45px', borderRadius: '14px', background: 'rgba(59, 130, 246, 0.1)', border: '1px solid rgba(59, 130, 246, 0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <Wallet color="#60a5fa" size={24} />
                        </div>
                        <div>
                            <div style={{ color: '#94a3b8', fontSize: '0.8rem', fontWeight: 'bold' }}>Current Earnings</div>
                            <div style={{ color: 'white', fontSize: '1.8rem', fontWeight: '900', fontFamily: 'monospace' }}>₹{balance}</div>
                        </div>
                    </div>
                    {step >= 2 && (
                        <div style={{ background: 'rgba(239, 68, 68, 0.1)', border: '1px solid rgba(239, 68, 68, 0.2)', color: '#f87171', padding: '4px 10px', borderRadius: '8px', fontSize: '0.75rem', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '5px', animation: 'fadeIn 0.3s' }}>
                            <TrendingDown size={14} /> -₹12.00
                        </div>
                    )}
                </div>

                {/* Progress Bar (Visualizing the 'Tiny' deduction) */}
                <div style={{ background: 'rgba(255,255,255,0.05)', height: '6px', borderRadius: '3px', position: 'relative', overflow: 'hidden' }}>
                    <div style={{ position: 'absolute', top: 0, left: 0, bottom: 0, width: '98%', background: '#3b82f6', transition: 'width 1s ease' }}></div>
                    {step >= 2 && <div style={{ position: 'absolute', top: 0, right: 0, bottom: 0, width: '2%', background: '#10b981', animation: 'widthExpand 0.5s forwards' }}></div>}
                </div>
            </div>

            {/* Transfer Visual */}
            <div style={{ height: '100px', display: 'flex', justifyContent: 'center', alignItems: 'center', position: 'relative' }}>
                {step === 1 && (
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', animation: 'fadeIn 0.3s' }}>
                        <div style={{ color: '#38bdf8', fontSize: '0.8rem', fontWeight: 'bold', marginBottom: '8px', textTransform: 'uppercase', letterSpacing:'1px' }}>Scanning for Payouts...</div>
                        <div style={{ display: 'flex', gap: '8px' }}>
                            <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#38bdf8', animation: 'pulse 1s infinite' }}></div>
                            <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#38bdf8', animation: 'pulse 1s infinite 0.2s' }}></div>
                            <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#38bdf8', animation: 'pulse 1s infinite 0.4s' }}></div>
                        </div>
                    </div>
                )}
                
                {(step === 2 || step === 3) && (
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', position: 'relative' }}>
                         {/* Coin Particle Simulation */}
                         {step === 2 && (
                             <div style={{ position: 'absolute', top: '-40px', left: '50%', transform: 'translateX(-50%)', zIndex: 10 }}>
                                 <div style={{ width: '20px', height: '20px', background: '#fbbf24', borderRadius: '50%', border: '2px solid #b45309', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.6rem', color: '#b45309', fontWeight: 'bold', animation: 'coinDrop 1.2s infinite ease-in' }}>₹</div>
                                 <div style={{ position: 'absolute', top: 0, width: '20px', height: '20px', background: '#fbbf24', borderRadius: '50%', border: '2px solid #b45309', opacity: 0.5, animation: 'coinDrop 1.2s infinite ease-in 0.3s' }}></div>
                                 <div style={{ position: 'absolute', top: 0, width: '20px', height: '20px', background: '#fbbf24', borderRadius: '50%', border: '2px solid #b45309', opacity: 0.3, animation: 'coinDrop 1.2s infinite ease-in 0.6s' }}></div>
                             </div>
                         )}
                         <div style={{ position: 'absolute', top: '-20px', left: '50%', transform: 'translateX(-50%)', opacity: step === 2 ? 1 : 0, transition: 'opacity 0.3s' }}>
                            <ArrowDownCircle size={32} color="#10b981" style={{ animation: 'bouncePremium 1s infinite' }} />
                         </div>
                         {step === 3 && (
                             <div style={{ background: 'rgba(16, 185, 129, 0.1)', border: '1px solid #10b981', padding: '8px 16px', borderRadius: '20px', color: '#34d399', fontSize: '0.85rem', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '8px', animation: 'scaleIn 0.3s' }}>
                                 <CheckCircle2 size={18} /> Daily Stake Locked
                             </div>
                         )}
                    </div>
                )}
            </div>

            {/* GigShield Pool Block */}
            <div style={{ 
                background: step >= 2 ? 'rgba(16, 185, 129, 0.05)' : 'rgba(255,255,255,0.02)', 
                border: `1px solid ${step >= 2 ? 'rgba(16, 185, 129, 0.4)' : 'rgba(255,255,255,0.05)'}`,
                boxShadow: step >= 2 ? '0 0 30px rgba(16, 185, 129, 0.15)' : 'none',
                borderRadius: '24px',
                padding: '1.8rem',
                transition: 'all 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
                position: 'relative',
                overflow: 'hidden'
            }}>
                {/* Pool Fill Animation */}
                {step >= 2 && (
                    <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '40%', background: 'rgba(16, 185, 129, 0.1)', animation: 'waveFill 3s infinite linear', transformOrigin: 'bottom' }}></div>
                )}
                
                <div style={{ position: 'relative', zIndex: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                        <div style={{ width: '45px', height: '45px', borderRadius: '14px', background: step >= 2 ? 'rgba(16, 185, 129, 0.2)' : 'rgba(255,255,255,0.05)', border: `1px solid ${step >= 2 ? 'rgba(16, 185, 129, 0.4)' : 'rgba(255,255,255,0.1)'}`, display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'all 0.5s' }}>
                            <Zap color={step >= 2 ? "#34d399" : "#475569"} size={22} fill={step >= 2 ? "#34d399" : "none"} />
                        </div>
                        <div>
                            <div style={{ color: step >= 2 ? '#34d399' : '#64748b', fontSize: '0.8rem', fontWeight: 'bold', transition: 'color 0.5s' }}>
                                {step >= 2 ? 'PROTECTION LIVE' : 'AWAITING STAKE'}
                            </div>
                            <div style={{ color: 'white', fontSize: '1.4rem', fontWeight: 'bold' }}>GigShield Mutual Pool</div>
                        </div>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                        <div style={{ color: step >= 2 ? 'white' : '#475569', fontSize: '1.8rem', fontWeight: '900', fontFamily: 'monospace', transition: 'color 0.5s' }}>
                           +₹{poolBalance}
                        </div>
                    </div>
                </div>
            </div>

            <div style={{ marginTop: '1.2rem', padding: '10px 15px', borderRadius: '12px', background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '0.75rem', color: '#64748b' }}>Daily Pool Contribution:</span>
                <span style={{ fontSize: '0.75rem', color: 'white', fontWeight: 'bold' }}>₹1,80,000 / day</span>
            </div>

            <button 
                onClick={onClose}
                style={{
                    width: '100%',
                    padding: '1.2rem',
                    background: 'rgba(255,255,255,0.05)',
                    border: '1px solid rgba(255,255,255,0.1)',
                    color: 'white',
                    borderRadius: '16px',
                    marginTop: '2.5rem',
                    cursor: 'pointer',
                    fontWeight: 'bold',
                    fontSize: '1rem',
                    transition: 'all 0.2s'
                }}
                onMouseEnter={(e) => e.target.style.background = 'rgba(255,255,255,0.08)'}
                onMouseLeave={(e) => e.target.style.background = 'rgba(255,255,255,0.05)'}
            >
                Return to Dashboard
            </button>
        </div>

      </div>

      <style>{`
        @keyframes bouncePremium {
          0%, 100% { transform: translate(-50%, 0); }
          50% { transform: translate(-50%, 10px); }
        }
        @keyframes widthExpand {
          from { width: 0; }
          to { width: 2%; }
        }
        @keyframes coinDrop {
            0% { transform: translate(-50%, -100%) scale(0.5); opacity: 0; }
            30% { transform: translate(-50%, -50%) scale(1.2); opacity: 1; }
            100% { transform: translate(-50%, 150%) scale(0.8); opacity: 0; }
        }
        @keyframes waveFill {
            0% { transform: scaleY(0.8) skewX(-5deg); opacity: 0.3; }
            50% { transform: scaleY(1.2) skewX(5deg); opacity: 0.6; }
            100% { transform: scaleY(0.8) skewX(-5deg); opacity: 0.3; }
        }
      `}</style>
    </div>
  );
}
