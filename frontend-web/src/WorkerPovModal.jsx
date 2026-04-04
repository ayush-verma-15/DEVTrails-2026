import React, { useEffect } from 'react';
import { X, Bell, Zap, Droplets, ArrowRight, ShieldCheck } from 'lucide-react';

export default function WorkerPovModal({ isOpen, onClose }) {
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
        width: '320px', 
        height: '650px', 
        backgroundColor: '#0a0a0a', 
        borderRadius: '40px', 
        border: '8px solid #27272a',
        boxShadow: '0 25px 50px -12px rgba(0,0,0,0.8), 0 0 20px rgba(56, 189, 248, 0.2)',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        padding: '2rem 1rem'
      }}>
        {/* Phone Speaker Notch */}
        <div style={{ position: 'absolute', top: 0, width: '120px', height: '25px', backgroundColor: '#27272a', borderBottomLeftRadius: '15px', borderBottomRightRadius: '15px' }}></div>

        <button 
          onClick={onClose} 
          style={{ position: 'absolute', top: '15px', right: '-40px', background: 'transparent', border: 'none', color: '#94a3b8', cursor: 'pointer' }}
        >
          <X size={24} />
        </button>

        <div style={{ textAlign: 'center', width: '100%', marginTop: '1rem', marginBottom: '2.5rem', position: 'relative', zIndex: 10 }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', background: 'rgba(34, 197, 94, 0.15)', color: '#4ade80', padding: '6px 12px', borderRadius: '20px', fontSize: '0.75rem', fontWeight: 'bold', border: '1px solid rgba(34, 197, 94, 0.4)', marginBottom: '12px', textTransform: 'uppercase', letterSpacing: '1.5px', boxShadow: '0 0 10px rgba(34,197,94,0.2)' }}>
            <ShieldCheck size={14} /> Full Automation
          </div>
          <h3 style={{ margin: 0, color: 'white', fontSize: '1.7rem', fontWeight: '900', lineHeight: '1.2', textShadow: '0 4px 20px rgba(0,0,0,0.5)' }}>
            <span style={{ display: 'block', background: 'linear-gradient(135deg, #ffffff, #94a3b8)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Zero Paperwork.</span>
            <span style={{ display: 'block', color: 'var(--accent-cyan)', textShadow: '0 0 20px rgba(56, 189, 248, 0.6)' }}>Zero Delay.</span>
          </h3>
        </div>

        {/* Lock Screen Background element */}
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, background: 'radial-gradient(circle at 50% 30%, rgba(56, 189, 248, 0.1), rgba(0,0,0,0))', zIndex: 0 }}></div>

        {/* Push Notification 1: Weather Event */}
        <div style={{ 
          width: '95%', 
          background: 'rgba(255,255,255,0.1)', 
          backdropFilter: 'blur(20px)', 
          borderRadius: '16px', 
          padding: '1rem', 
          marginBottom: '1rem',
          zIndex: 10,
          animation: 'slideDownFade 0.5s ease-out 0.5s both'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem', width: '100%' }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'rgba(255,255,255,0.7)', fontSize: '0.75rem', fontWeight: 'bold' }}>
              <Droplets size={12} color="#38bdf8" /> GIGSHIELD ALERT &nbsp; <span style={{ opacity: 0.5 }}>now</span>
            </span>
          </div>
          <h4 style={{ color: 'white', fontSize: '0.95rem', fontWeight: 'bold', marginBottom: '0.2rem' }}>Severe Weather Detected ⛈️</h4>
          <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '0.85rem', lineHeight: '1.3' }}>
            IMD confirms heavy flooding in your current zone (Andheri East). Stay indoors.
          </p>
        </div>

        {/* Action Arrows Down */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px', margin: '1rem 0', zIndex: 10, animation: 'fadeIn 0.5s ease-out 1.5s both' }}>
           <div style={{ width: '2px', height: '15px', backgroundColor: 'rgba(34,197,94,0.3)'}}></div>
           <div style={{ width: '2px', height: '15px', backgroundColor: 'rgba(34,197,94,0.6)'}}></div>
           <Zap size={16} color="#22c55e" />
        </div>

        {/* Push Notification 2: Payout */}
        <div style={{ 
          width: '95%', 
          background: 'rgba(34, 197, 94, 0.15)', 
          backdropFilter: 'blur(20px)', 
          borderRadius: '16px', 
          padding: '1rem',
          border: '1px solid rgba(34, 197, 94, 0.3)',
          zIndex: 10,
          animation: 'slideUpFade 0.5s ease-out 2.2s both',
          boxShadow: '0 10px 25px -5px rgba(34, 197, 94, 0.3)'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem', width: '100%' }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#86efac', fontSize: '0.75rem', fontWeight: 'bold' }}>
              <Zap size={12} fill="#22c55e" color="#22c55e" /> INSTANT PAYOUT &nbsp; <span style={{ opacity: 0.5 }}>now</span>
            </span>
          </div>
          <h4 style={{ color: 'white', fontSize: '0.95rem', fontWeight: 'bold', marginBottom: '0.2rem' }}>₹400 Credited via Free Paytm UPI ✅</h4>
          <p style={{ color: 'rgba(255,255,255,0.9)', fontSize: '0.85rem', lineHeight: '1.3' }}>
            No claim forms needed. Your trust score is green. We've transferred your day's earnings directly to your bank. Stay safe!
          </p>
        </div>

        <button 
          onClick={onClose}
          style={{
            position: 'absolute',
            bottom: '2rem',
            background: 'var(--accent-cyan)',
            color: 'black',
            border: 'none',
            padding: '0.8rem 2rem',
            borderRadius: '20px',
            fontWeight: 'bold',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            cursor: 'pointer',
            zIndex: 20
          }}
        >
          Exit Worker Demo <ArrowRight size={16} />
        </button>

      </div>

      <style>{`
        @keyframes slideDownFade {
          0% { opacity: 0; transform: translateY(-20px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        @keyframes slideUpFade {
          0% { opacity: 0; transform: translateY(20px); }
          100% { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}
