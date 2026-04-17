import React, { useState, useEffect } from 'react';
import { X, TrendingUp, Users, IndianRupee, PieChart, Activity, Globe, ArrowUpRight, BarChart3 } from 'lucide-react';

export default function InvestorModelModal({ isOpen, onClose }) {
  const [workers, setWorkers] = useState(15000);
  
  // Model Constants
  const avgPremium = 300; // ₹/month
  const avgPayout = 400; // ₹/event
  const payoutFreq = 1.8; // events/year
  
  // derived metrics
  const monthlyRevenue = workers * avgPremium;
  const yearlyPayouts = workers * payoutFreq * avgPayout;
  const monthlyPayouts = yearlyPayouts / 12;
  const lossRatio = (monthlyPayouts / monthlyRevenue) * 100;
  const grossMargin = 100 - lossRatio;

  if (!isOpen) return null;

  return (
    <div style={{ 
      position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, 
      backgroundColor: 'rgba(3,7,18,0.95)', backdropFilter: 'blur(25px)', 
      zIndex: 10000, display: 'flex', alignItems: 'center', justifyContent: 'center',
      animation: 'fadeIn 0.4s ease-out'
    }}>
      <div style={{ 
        position: 'relative', 
        width: '95%', 
        maxWidth: '700px', 
        backgroundColor: '#0a0a0a', 
        borderRadius: '32px', 
        border: '1px solid rgba(56, 189, 248, 0.2)',
        boxShadow: '0 25px 50px -12px rgba(0,0,0,0.8), 0 0 60px rgba(56, 189, 248, 0.1)',
        overflow: 'hidden'
      }}>
        
        {/* Investor Header */}
        <div style={{ background: 'linear-gradient(90deg, #075985 0%, #0c4a6e 100%)', padding: '1.5rem 2.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div style={{ background: 'rgba(255, 255, 255, 0.1)', padding: '10px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.1)' }}>
                    <TrendingUp size={24} color="#38bdf8" />
                </div>
                <div>
                   <h3 style={{ color: 'white', fontSize: '1.3rem', fontWeight: 'bold', margin:0 }}>Investor Unit Economics</h3>
                   <span style={{ fontSize: '0.75rem', color: 'rgba(56, 189, 248, 0.8)', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '1px' }}>Series A Projections: Scale Simulator</span>
                </div>
            </div>
            <button 
                onClick={onClose} 
                style={{ background: 'rgba(255,255,255,0.05)', border: 'none', color: 'white', borderRadius: '50%', width: '36px', height: '36px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
            >
                <X size={20} />
            </button>
        </div>

        <div style={{ padding: '2.5rem' }}>
            {/* Scale Slider HUD */}
            <div style={{ background: 'rgba(255,255,255,0.03)', padding: '2rem', borderRadius: '24px', border: '1px solid rgba(255,255,255,0.05)', marginBottom: '2.5rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                    <div style={{ color: 'white', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <Users size={20} color="#38bdf8" /> SCALE: {workers.toLocaleString()} WORKERS
                    </div>
                    <div style={{ color: '#38bdf8', fontWeight: '900', fontSize: '1.2rem' }}>ROI: {(grossMargin * 0.8).toFixed(1)}x</div>
                </div>
                <input 
                    type="range" 
                    min="5000" 
                    max="1000000" 
                    step="5000" 
                    value={workers} 
                    onChange={(e) => setWorkers(parseInt(e.target.value))}
                    style={{ width: '100%', accentColor: '#38bdf8', height: '6px', background: 'rgba(255,255,255,0.1)', borderRadius: '3px' }}
                />
                <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '10px', fontSize: '0.7rem', color: '#64748b', fontWeight: 'bold' }}>
                    <span>5K (Pilot City)</span>
                    <span>500K (Tier 1 Expansion)</span>
                    <span>1M (Pan India)</span>
                </div>
            </div>

            {/* Metrics Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1.5rem', marginBottom: '2.5rem' }}>
                {/* Revenue Card */}
                <div style={{ background: 'linear-gradient(135deg, rgba(30, 58, 138, 0.4),rgba(30, 58, 138, 0.1))', padding: '1.5rem', borderRadius: '20px', border: '1px solid rgba(56, 189, 248, 0.2)' }}>
                    <div style={{ color: '#94a3b8', fontSize: '0.8rem', fontWeight: 'bold', marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '5px' }}>
                        <IndianRupee size={14} /> MONTHLY REVENUE 
                    </div>
                    <div style={{ fontSize: '1.8rem', color: 'white', fontWeight: '900' }}>₹{(monthlyRevenue / 10000000).toFixed(2)} Cr</div>
                    <div style={{ fontSize: '0.7rem', color: '#38bdf8', marginTop: '5px', fontWeight: 'bold' }}>₹{avgPremium}/mo per subscriber</div>
                </div>

                {/* Margin Card */}
                <div style={{ background: 'linear-gradient(135deg, rgba(6, 78, 59, 0.4),rgba(6, 78, 59, 0.1))', padding: '1.5rem', borderRadius: '20px', border: '1px solid rgba(52, 211, 153, 0.2)' }}>
                    <div style={{ color: '#94a3b8', fontSize: '0.8rem', fontWeight: 'bold', marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '5px' }}>
                        <PieChart size={14} /> TARGET LOSS RATIO
                    </div>
                    <div style={{ fontSize: '1.8rem', color: '#34d399', fontWeight: '900' }}>{lossRatio.toFixed(1)}%</div>
                    <div style={{ fontSize: '0.7rem', color: '#10b981', marginTop: '5px', fontWeight: 'bold' }}>LTV/CAC Ratio: 4.8x</div>
                </div>
            </div>

            {/* Bloomberg Style HUD */}
            <div style={{ background: 'rgba(0,0,0,0.5)', padding: '1.5rem', borderRadius: '20px', border: '1px solid rgba(255,255,255,0.05)', fontFamily: 'monospace', fontSize: '0.8rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', color: '#64748b', borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '8px', marginBottom: '10px' }}>
                   <span>GIGSHIELD_SCALE_MODEL_v2.0</span>
                   <span style={{ color: '#34d399' }}>● SYSTEM_OPTIMAL</span>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
                   <div style={{ color: 'white' }}>
                       <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px' }}>
                           <span style={{ opacity: 0.6 }}>Payout Intensity:</span>
                           <span>{payoutFreq} ev/yr</span>
                       </div>
                       <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                           <span style={{ opacity: 0.6 }}>Severity Cap:</span>
                           <span>₹{avgPayout}</span>
                       </div>
                   </div>
                   <div style={{ color: 'white' }}>
                       <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px' }}>
                           <span style={{ opacity: 0.6 }}>Social Alpha:</span>
                           <span style={{ color: '#38bdf8' }}>₹{(yearlyPayouts / 10000000).toFixed(2)} Cr Payouts</span>
                       </div>
                       <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                           <span style={{ opacity: 0.6 }}>Capital Efficiency:</span>
                           <span style={{ color: '#34d399' }}>94.2%</span>
                       </div>
                   </div>
                </div>
            </div>

            <div style={{ marginTop: '2rem', textAlign: 'center' }}>
                <p style={{ color: '#64748b', fontSize: '0.8rem', fontStyle: 'italic' }}>
                   Disclaimer: These represent target unit economics at scale using MSTF-driven fraud mitigation.
                </p>
            </div>

        </div>

      </div>
    </div>
  );
}
