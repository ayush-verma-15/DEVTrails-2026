import React, { useState, useEffect } from 'react';
import { X, Building2, Users, Receipt, TrendingUp, ShieldCheck, Zap, ArrowUpRight } from 'lucide-react';

export default function PlatformPartnerModal({ isOpen, onClose }) {
  const [fleetSize, setFleetSize] = useState(48200);
  const [protectedRatio, setProtectedRatio] = useState(0);

  useEffect(() => {
    if (isOpen) {
      setProtectedRatio(0);
      const timer = setTimeout(() => {
        setProtectedRatio(92);
      }, 1000);
      return () => clearTimeout(timer);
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
        width: '95%', 
        maxWidth: '650px', 
        backgroundColor: '#0a0a0a', 
        borderRadius: '32px', 
        border: '1px solid rgba(249, 115, 22, 0.2)',
        boxShadow: '0 25px 50px -12px rgba(0,0,0,0.8), 0 0 60px rgba(249, 115, 22, 0.1)',
        overflow: 'hidden'
      }}>
        
        {/* Swiggy/Partner Inspired Header */}
        <div style={{ background: 'linear-gradient(90deg, #ca8a04 0%, #a16207 100%)', padding: '1.2rem 2.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div style={{ background: 'rgba(255, 255, 255, 0.2)', padding: '8px', borderRadius: '12px' }}>
                    <Building2 size={24} color="white" />
                </div>
                <div>
                   <h3 style={{ color: 'white', fontSize: '1.2rem', fontWeight: 'bold', margin:0 }}>B2B SaaS Dashboard</h3>
                   <span style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.8)', fontWeight: 'bold' }}>Partner Simulation: Swiggy / Zomato Fleet</span>
                </div>
            </div>
            <button 
                onClick={onClose} 
                style={{ background: 'rgba(255,255,255,0.1)', border: 'none', color: 'white', borderRadius: '50%', width: '36px', height: '36px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
            >
                <X size={20} />
            </button>
        </div>

        <div style={{ padding: '2.5rem' }}>
            <p style={{ color: '#94a3b8', marginBottom: '2.5rem', fontSize: '1rem', lineHeight: '1.6' }}>
                GigShield integrates via a single API to provide **Auto-Safety** for your entire fleet. We charge a flat B2B SaaS fee to improve rider retention during monsoons.
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem', marginBottom: '2.5rem' }}>
                <div style={{ background: 'rgba(255,255,255,0.03)', padding: '1.5rem', borderRadius: '20px', border: '1px solid rgba(255,255,255,0.05)', position: 'relative', overflow: 'hidden' }}>
                    <div style={{ position: 'absolute', top: 0, right: 0, width: '40px', height: '40px', background: 'rgba(255,255,255,0.02)', borderRadius: '0 0 0 40px' }}></div>
                    <Users size={18} color="#94a3b8" style={{ marginBottom: '10px' }} />
                    <div style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: 'bold' }}>FLEET SIZE</div>
                    <div style={{ fontSize: '1.4rem', color: 'white', fontWeight: 'bold' }}>{fleetSize.toLocaleString()}</div>
                    <div style={{ fontSize: '0.65rem', color: '#22c55e', marginTop: '5px' }}>+3.2% vs last month</div>
                </div>
                <div style={{ background: 'rgba(255,255,255,0.03)', padding: '1.5rem', borderRadius: '20px', border: '1px solid rgba(255,255,255,0.05)', position: 'relative' }}>
                    <ShieldCheck size={18} color="#34d399" style={{ marginBottom: '10px' }} />
                    <div style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: 'bold' }}>MONSOON READY</div>
                    <div style={{ fontSize: '1.4rem', color: '#34d399', fontWeight: 'bold' }}>{protectedRatio}%</div>
                    <div style={{ height: '4px', width: '100%', background: 'rgba(255,255,255,0.05)', borderRadius: '2px', marginTop: '10px', overflow: 'hidden' }}>
                        <div style={{ height: '100%', width: `${protectedRatio}%`, background: '#34d399', transition: 'width 1s cubic-bezier(0.16, 1, 0.3, 1)' }}></div>
                    </div>
                </div>
                <div style={{ background: 'rgba(255,255,255,0.03)', padding: '1.5rem', borderRadius: '20px', border: '1px solid rgba(255,255,255,0.05)' }}>
                    <TrendingUp size={18} color="#f97316" style={{ marginBottom: '10px' }} />
                    <div style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: 'bold' }}>CHURN MITIGATION</div>
                    <div style={{ fontSize: '1.4rem', color: '#f97316', fontWeight: 'bold' }}>-12.4%</div>
                    <div style={{ marginTop: '5px', display: 'flex', gap: '3px' }}>
                        {[4,6,3,8,5,9].map((h, i) => <div key={i} style={{ flex: 1, height: `${h}px`, background: '#f97316', opacity: 0.3 + (i*0.1) }}></div>)}
                    </div>
                </div>
            </div>

            {/* City Heatmap Teaser */}
            <div style={{ marginBottom: '2.5rem', background: 'rgba(255,255,255,0.02)', borderRadius: '20px', padding: '1.2rem', border: '1px solid rgba(255,255,255,0.05)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                    <span style={{ fontSize: '0.75rem', color: '#94a3b8', fontWeight: 'bold' }}>FLEET DENSITY: COV_MUMBAI_METRO</span>
                    <span style={{ fontSize: '0.65rem', color: '#ca8a04', fontWeight: 'bold' }}>LIVE API: CONNECTED</span>
                </div>
                <div style={{ height: '80px', display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)', gap: '4px' }}>
                    {Array.from({length: 24}).map((_, i) => (
                        <div key={i} style={{ 
                            background: Math.random() > 0.4 ? 'rgba(202, 138, 4, 0.2)' : 'rgba(202, 138, 4, 0.05)', 
                            borderRadius: '4px',
                            animation: `pulse ${2 + Math.random()}s infinite`
                        }}></div>
                    ))}
                </div>
            </div>

            {/* SaaS Fee Calculator Block */}
            <div style={{ background: 'rgba(255,255,255,0.02)', padding: '2rem', borderRadius: '24px', border: '1px dashed rgba(255,255,255,0.1)', position: 'relative' }}>
                <div style={{ position: 'absolute', top: -10, left: 20, background: '#0a0a0a', padding: '0 10px', color: '#ca8a04', fontSize: '0.7rem', fontWeight: 'bold', letterSpacing:'1px' }}>MONTHLY UNIT ECONOMICS</div>
                
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <Receipt size={28} color="#94a3b8" />
                        <div>
                            <div style={{ color: 'white', fontWeight: 'bold' }}>Fleet SaaS Fee</div>
                            <div style={{ color: '#64748b', fontSize: '0.8rem' }}>₹50 / rider / month coverage</div>
                        </div>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                        <div style={{ color: 'white', fontSize: '1.6rem', fontWeight: '900', fontFamily: 'monospace' }}>₹24.1L</div>
                        <div style={{ color: '#ca8a04', fontSize: '0.65rem', fontWeight: 'bold' }}>RECURRING REVENUE</div>
                    </div>
                </div>

                <div style={{ height: '1px', background: 'rgba(255,255,255,0.05)', marginBottom: '1.5rem' }}></div>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                   <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#34d399', fontSize: '0.85rem', fontWeight: 'bold' }}>
                       <Zap size={16} fill="#34d399" /> Smart Integration Active
                   </div>
                   <button style={{ background: 'transparent', border: '1px solid rgba(255,255,255,0.1)', color: 'white', padding: '6px 12px', borderRadius: '8px', fontSize: '0.75rem', fontWeight: 'bold', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '5px' }}>
                       Download Invoice <ArrowUpRight size={14} />
                   </button>
                </div>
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
                    fontSize: '1rem'
                }}
            >
                Close Partner View
            </button>
        </div>

      </div>
    </div>
  );
}
