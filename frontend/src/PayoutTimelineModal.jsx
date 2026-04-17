import React, { useState, useEffect } from 'react';
import { X, Clock, CloudLightning, BrainCircuit, Banknote, CheckCircle2 } from 'lucide-react';

export default function PayoutTimelineModal({ isOpen, onClose }) {
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (isOpen) {
      setStep(0);
      const timers = [
        setTimeout(() => setStep(1), 1000), // Weather event
        setTimeout(() => setStep(2), 2500), // AI check
        setTimeout(() => setStep(3), 4000), // Payout
        setTimeout(() => setStep(4), 5000)  // Done
      ];
      return () => timers.forEach(clearTimeout);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const TimelineItem = ({ currentStep, requiredStep, icon: Icon, title, time, isLast }) => {
    const isActive = currentStep >= requiredStep;
    const isProcessing = currentStep === requiredStep - 1;

    return (
      <div style={{ display: 'flex', gap: '1.5rem', marginBottom: isLast ? '0' : '2rem', position: 'relative' }}>
        {!isLast && (
          <div style={{ 
            position: 'absolute', 
            left: '23px', 
            top: '50px', 
            bottom: '-25px', 
            width: '2px', 
            backgroundColor: 'rgba(255,255,255,0.05)',
            zIndex: 1
          }}>
            {isActive && (
              <div style={{ position: 'absolute', inset: 0, backgroundColor: '#22c55e', transformOrigin: 'top', animation: 'timelineFill 1s ease-out forwards', boxShadow: '0 0 10px #22c55e' }} />
            )}
            {isProcessing && (
              <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '40px', background: 'linear-gradient(to bottom, #22c55e, transparent)', animation: 'timelineStream 1s infinite linear' }} />
            )}
          </div>
        )}
        
        <div style={{ 
          width: '48px', 
          height: '48px', 
          borderRadius: '50%', 
          backgroundColor: isActive ? 'rgba(34, 197, 94, 0.2)' : 'rgba(255,255,255,0.05)',
          border: `2px solid ${isActive ? '#22c55e' : 'rgba(255,255,255,0.1)'}`,
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'center',
          boxShadow: isActive ? '0 0 15px rgba(34, 197, 94, 0.3)' : 'none',
          transition: 'all 0.5s',
          zIndex: 2,
          animation: isProcessing ? 'pulse 1.5s infinite' : 'none'
        }}>
          {isActive ? <CheckCircle2 color="#22c55e" size={24} /> : <Icon color={isProcessing ? '#38bdf8' : '#64748b'} size={24} />}
        </div>
        
        <div style={{ flexGrow: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h4 style={{ 
              color: isActive ? 'white' : (isProcessing ? '#38bdf8' : '#64748b'), 
              fontWeight: 'bold', 
              margin: 0, 
              transition: 'color 0.3s' 
            }}>{title}</h4>
            <span style={{ 
              fontSize: '0.8rem', 
              fontFamily: 'monospace', 
              color: isActive ? '#22c55e' : '#64748b',
              background: isActive ? 'rgba(34, 197, 94, 0.1)' : 'transparent',
              padding: '2px 6px',
              borderRadius: '4px'
            }}>{time}</span>
          </div>
          {isProcessing && (
            <div style={{ fontSize: '0.8rem', color: '#38bdf8', marginTop: '4px', animation: 'fadeIn 0.3s' }}>Processing...</div>
          )}
        </div>
      </div>
    );
  };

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
        maxWidth: '450px', 
        backgroundColor: '#0a0a0a', 
        borderRadius: '24px', 
        border: '1px solid rgba(255,255,255,0.1)',
        boxShadow: '0 25px 50px -12px rgba(0,0,0,0.8), 0 0 40px rgba(34, 197, 94, 0.15)',
        padding: '3rem 2.5rem'
      }}>
        <button 
          onClick={onClose} 
          style={{ position: 'absolute', top: '20px', right: '20px', background: 'transparent', border: 'none', color: '#64748b', cursor: 'pointer' }}
        >
          <X size={24} />
        </button>

        <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: 'rgba(34, 197, 94, 0.1)', color: '#22c55e', padding: '0.5rem 1rem', borderRadius: '20px', fontWeight: 'bold', marginBottom: '1rem', border: '1px solid rgba(34, 197, 94, 0.3)' }}>
            <Clock size={18} /> 8-Minute Guarantee
          </div>
          <h2 style={{ color: 'white', fontSize: '1.5rem', fontWeight: 'bold' }}>Automated Payout Engine</h2>
        </div>

        <div style={{ background: 'rgba(255,255,255,0.02)', padding: '1.5rem', borderRadius: '24px', border: '1px solid rgba(255,255,255,0.05)', position: 'relative', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', top: 0, bottom: 0, left: '23px', width: '2px', background: 'rgba(255,255,255,0.03)' }}></div>
          <TimelineItem 
            currentStep={step} 
            requiredStep={1} 
            icon={CloudLightning} 
            title="Weather API Trigger" 
            time="T+00:00" 
          />
          <TimelineItem 
            currentStep={step} 
            requiredStep={2} 
            icon={BrainCircuit} 
            title="MSTF Fraud Analysis" 
            time="T+01:14" 
          />
          <TimelineItem 
            currentStep={step} 
            requiredStep={3} 
            icon={Banknote} 
            title="Smart Contract Execution" 
            time="T+03:45" 
          />
          <TimelineItem 
            currentStep={step} 
            requiredStep={4} 
            icon={CheckCircle2} 
            title="Paytm UPI Deposit" 
            time="T+07:28" 
            isLast={true}
          />
        </div>

        {/* Status Ticker Simulation */}
        <div style={{ marginTop: '1.5rem', padding: '1rem', background: 'rgba(0,0,0,0.4)', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.05)', fontFamily: 'monospace', fontSize: '0.75rem', color: '#64748b' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                <span style={{ color: '#22c55e' }}>➜ {step === 0 ? 'LISTENING_FOR_ALERTS' : step === 1 ? 'MSTF_INFERENCE_ON_B8' : step === 2 ? 'CONTRACT_AUTH_B6' : step === 3 ? 'PAYMENT_GATEWAY_RELEASE' : 'FINAL_SETTLEMENT_COMPLETE'}</span>
                <span style={{ opacity: 0.5 }}>{step >= 4 ? '100%' : step * 25}%</span>
            </div>
            <div style={{ color: '#38bdf8', opacity: 0.8 }}>TRX_HASH: {step >= 4 ? '0x8f2d...B4e1' : '----------------'}</div>
        </div>

        {step >= 4 && (
          <div style={{ textAlign: 'center', marginTop: '2rem', animation: 'scaleIn 0.5s ease-out' }}>
            <p style={{ color: '#86efac', fontWeight: 'bold', fontSize: '1.1rem' }}>Claim Resolved Without Human Intervention!</p>
          </div>
        )}

      </div>
      <style>{`
        @keyframes pulse {
          0% { box-shadow: 0 0 0 0 rgba(56, 189, 248, 0.4); }
          70% { box-shadow: 0 0 0 10px rgba(56, 189, 248, 0); }
          100% { box-shadow: 0 0 0 0 rgba(56, 189, 248, 0); }
        }
        @keyframes timelineFill {
          from { transform: scaleY(0); }
          to { transform: scaleY(1); }
        }
        @keyframes timelineStream {
          from { transform: translateY(-100%); }
          to { transform: translateY(400%); }
        }
        @keyframes scaleIn {
            0% { transform: scale(0.9); opacity: 0; }
            100% { transform: scale(1); opacity: 1; }
        }
      `}</style>
    </div>
  );
}
