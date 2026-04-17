import React, { useState, useEffect } from 'react';
import { X, WifiOff, MapPin, IndianRupee, ShieldAlert, CloudRain, ShieldCheck, Activity } from 'lucide-react';

export default function OfflineProtocolModal({ isOpen, onClose }) {
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (isOpen) {
      setStep(0);
      const timers = [
        setTimeout(() => setStep(1), 1000), // Step 1: Online Mode
        setTimeout(() => setStep(2), 2500), // Step 2: Weather Event hits, Offline
        setTimeout(() => setStep(3), 4000), // Step 3: Grace Buffer triggers
        setTimeout(() => setStep(4), 5500)  // Step 4: Provisional Payout
      ];
      return () => timers.forEach(clearTimeout);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div style={{ 
      position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, 
      backgroundColor: 'rgba(3,7,18,0.9)', backdropFilter: 'blur(15px)', 
      zIndex: 10000, display: 'flex', alignItems: 'center', justifyContent: 'center',
      animation: 'fadeIn 0.3s ease-out'
    }}>
      <div style={{ 
        position: 'relative', 
        width: '90%', 
        maxWidth: '500px', 
        backgroundColor: '#0a0a0a', 
        borderRadius: '24px', 
        border: '1px solid rgba(255,255,255,0.1)',
        boxShadow: '0 25px 50px -12px rgba(0,0,0,0.8), 0 0 40px rgba(234, 179, 8, 0.1)',
        overflow: 'hidden'
      }}>
        
        {/* Header */}
        <div style={{ background: 'linear-gradient(90deg, rgba(234, 179, 8, 0.2), rgba(161, 98, 7, 0.3))', padding: '1.5rem 2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid rgba(234, 179, 8, 0.3)' }}>
            <div>
                <h2 style={{ color: 'white', fontSize: '1.2rem', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '8px', margin: 0 }}>
                    <WifiOff size={20} color="#facc15" /> Offline-First Protocol
                </h2>
                <span style={{ color: '#fef08a', fontSize: '0.8rem' }}>Protecting honest workers during network drops</span>
            </div>
            <button 
                onClick={onClose} 
                style={{ background: 'rgba(255,255,255,0.1)', border: 'none', color: '#fef08a', cursor: 'pointer', borderRadius: '50%', padding: '6px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
            >
                <X size={20} />
            </button>
        </div>

        <div style={{ padding: '2rem' }}>
            
            <div style={{ position: 'relative', height: '180px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '2rem' }}>
                
                {/* Connecting Line */}
                <div style={{ position: 'absolute', top: '50%', left: '20%', right: '20%', height: '2px', background: step >= 2 ? 'rgba(239, 68, 68, 0.5)' : '#22c55e', borderStyle: step >= 2 ? 'dashed' : 'solid', transition: 'all 0.5s' }}></div>

                {/* Left Node: Worker Phone */}
                <div style={{ position: 'absolute', left: '10%', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px' }}>
                    <div style={{ width: '60px', height: '60px', borderRadius: '50%', background: 'rgba(255,255,255,0.05)', border: `2px solid ${step >= 2 ? '#ef4444' : '#22c55e'}`, display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'all 0.5s', boxShadow: step >= 2 ? '0 0 15px rgba(239,68,68,0.4)' : 'none' }}>
                        {step >= 2 ? <WifiOff color="#ef4444" size={24} /> : <Activity color="#22c55e" size={24} />}
                    </div>
                    <span style={{ color: step >= 2 ? '#ef4444' : '#22c55e', fontSize: '0.8rem', fontWeight: 'bold' }}>Worker Device</span>
                </div>

                {/* Middle Obstacle */}
                {step >= 1 && (
                    <div style={{ position: 'absolute', left: '50%', transform: 'translateX(-50%)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '5px', animation: 'fadeInDown 0.5s', zIndex: 5 }}>
                        <div style={{ background: '#0a0a0a', padding: '5px' }}>
                           <CloudRain color="#38bdf8" size={32} style={{ animation: 'bounce 2s infinite' }} />
                        </div>
                    </div>
                )}

                {/* Right Node: GigShield Server */}
                <div style={{ position: 'absolute', right: '10%', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px' }}>
                    <div style={{ width: '60px', height: '60px', borderRadius: '50%', background: 'rgba(255,255,255,0.05)', border: '2px solid #3b82f6', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <ShieldCheck color="#3b82f6" size={24} />
                    </div>
                    <span style={{ color: '#3b82f6', fontSize: '0.8rem', fontWeight: 'bold' }}>GigShield Engine</span>
                </div>

            </div>

            {/* Diagnostic Logs Box */}
            <div style={{ background: '#020617', padding: '1.5rem', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.1)' }}>
                {step >= 0 && (
                    <div style={{ color: '#94a3b8', fontSize: '0.9rem', marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <MapPin size={14} color="#64748b" /> <span>Worker in <strong style={{ color: 'white' }}>Andheri East (Active Delivery)</strong></span>
                    </div>
                )}
                
                {step >= 1 && (
                    <div style={{ color: '#38bdf8', fontSize: '0.9rem', marginBottom: '10px', animation: 'fadeIn 0.3s' }}>
                        &gt; SYSTEM ALERT: Severe flooding detected in worker's active zone.
                    </div>
                )}

                {step >= 2 && (
                    <div style={{ color: '#ef4444', fontSize: '0.9rem', marginBottom: '10px', animation: 'fadeIn 0.3s' }}>
                        &gt; CONNECTION LOST: App disconnections & delayed GPS pings.
                    </div>
                )}

                {step >= 3 && (
                    <div style={{ color: '#facc15', fontSize: '0.9rem', marginBottom: '10px', animation: 'fadeIn 0.3s' }}>
                        &gt; PROTOCOL ENGAGED: Worker falls into <strong>20-Minute Trust Buffer</strong>. Suspending fraud penalties.
                    </div>
                )}

                {step >= 4 && (
                    <div style={{ background: 'rgba(34, 197, 94, 0.1)', border: '1px solid #22c55e', padding: '10px', borderRadius: '8px', color: '#22c55e', fontSize: '1rem', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '10px', marginTop: '15px', animation: 'scaleIn 0.3s' }}>
                        <IndianRupee size={20} /> 50% Provisional Payout Released Instantly
                    </div>
                )}
            </div>

            <button 
                onClick={onClose}
                style={{
                    width: '100%',
                    padding: '1rem',
                    background: 'rgba(255,255,255,0.05)',
                    border: '1px solid rgba(255,255,255,0.1)',
                    color: 'white',
                    borderRadius: '8px',
                    marginTop: '2rem',
                    cursor: 'pointer',
                    fontWeight: 'bold'
                }}
            >
                Close Protocol Module
            </button>
        </div>
      </div>
      <style>{`
        @keyframes fadeInDown {
          0% { opacity: 0; transform: translateY(-20px) translateX(-50%); }
          100% { opacity: 1; transform: translateY(0) translateX(-50%); }
        }
        @keyframes bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(5px); }
        }
      `}</style>
    </div>
  );
}
