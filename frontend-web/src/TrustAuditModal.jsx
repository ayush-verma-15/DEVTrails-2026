import React, { useState } from 'react';
import { X, BarChart3, AlertCircle, FileText, CheckCircle2, History, ChevronRight, Lock, ShieldCheck } from 'lucide-react';

export default function TrustAuditModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  const logs = [
    { date: 'Today, 10:45 AM', type: 'Verification', status: 'Approved', score: 93.0, event: 'Severe Rain @ Andheri East' },
    { date: 'Yesterday, 04:20 PM', type: 'Audit', status: 'Flagged', score: 42.5, event: 'Suspicious GPS Drift' },
    { date: '30 Mar, 09:12 AM', type: 'Verification', status: 'Approved', score: 88.2, event: 'Flood @ Lower Parel' }
  ];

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
        maxWidth: '550px', 
        backgroundColor: '#0a0a0a', 
        borderRadius: '32px', 
        border: '1px solid rgba(244, 63, 94, 0.2)',
        boxShadow: '0 25px 50px -12px rgba(0,0,0,0.8), 0 0 60px rgba(244, 63, 94, 0.1)',
        padding: '0',
        overflow: 'hidden'
      }}>
        
        {/* Header */}
        <div style={{ background: 'linear-gradient(90deg, #881337 0%, #4c0519 100%)', padding: '1.5rem 2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <div style={{ background: 'rgba(244, 63, 94, 0.2)', padding: '8px', borderRadius: '10px' }}>
                    <BarChart3 size={20} color="#fb7185" />
                </div>
                <div>
                   <h3 style={{ color: 'white', fontSize: '1.1rem', fontWeight: 'bold', margin:0 }}>Immutable Trust Audit</h3>
                   <span style={{ color: '#fb7185', fontSize: '0.75rem', fontWeight: 'bold' }}>Secured by GigShield Ledger</span>
                </div>
            </div>
            <button 
                onClick={onClose} 
                style={{ background: 'rgba(255,255,255,0.1)', border: 'none', color: 'white', borderRadius: '50%', width: '32px', height: '32px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
            >
                <X size={18} />
            </button>
        </div>

        <div style={{ padding: '2rem' }}>
            {/* Main Score Widget */}
            <div style={{ 
                background: 'rgba(255,255,255,0.02)', 
                border: '1px solid rgba(255,255,255,0.05)',
                borderRadius: '24px',
                padding: '2rem',
                textAlign: 'center',
                marginBottom: '2rem',
                position: 'relative'
            }}>
                <div style={{ position: 'absolute', top: 15, right: 15 }}>
                    <ShieldCheck size={20} color="#fb7185" />
                </div>
                <div style={{ color: '#94a3b8', fontSize: '0.8rem', fontWeight: 'bold', letterSpacing: '1.5px', textTransform: 'uppercase', marginBottom: '8px' }}>Lifetime Trust Score</div>
                <div style={{ fontSize: '4rem', fontWeight: '900', color: 'white', fontFamily: 'monospace', textShadow: '0 0 20px rgba(244, 63, 94, 0.4)' }}>91.5<span style={{ fontSize: '1.5rem', color: '#fb7185' }}>%</span></div>
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', background: 'rgba(34, 197, 94, 0.1)', color: '#4ade80', padding: '4px 12px', borderRadius: '20px', fontSize: '0.8rem', fontWeight: 'bold', marginTop: '1rem' }}>
                    <CheckCircle2 size={14} /> Tier: Platinum Reliable
                </div>
            </div>

            {/* Audit Logs */}
            <h4 style={{ color: '#94a3b8', fontSize: '0.8rem', letterSpacing: '2px', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <History size={14} /> RECENT AUDIT LOGS (BLOCKCHAIN VERIFIED)
            </h4>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {logs.map((log, i) => (
                    <div key={i} style={{ 
                        background: 'rgba(255,255,255,0.01)', 
                        border: '1px solid rgba(255,255,255,0.05)',
                        borderRadius: '16px',
                        padding: '1.2rem',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        transition: 'all 0.2s',
                        cursor: 'pointer'
                    }}
                    onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.03)'; e.currentTarget.style.borderColor = 'rgba(244, 63, 94, 0.3)'; }}
                    onMouseLeave={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.01)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.05)'; }}
                    >
                        <div style={{ display: 'flex', gap: '15px', alignItems: 'center' }}>
                            <div style={{ width: '40px', height: '40px', borderRadius: '12px', background: log.status === 'Approved' ? 'rgba(34, 197, 94, 0.1)' : 'rgba(239, 68, 68, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                 {log.status === 'Approved' ? <Lock size={18} color="#4ade80" /> : <AlertCircle size={18} color="#f87171" />}
                            </div>
                            <div>
                                <div style={{ color: 'white', fontWeight: 'bold', fontSize: '0.9rem' }}>{log.event}</div>
                                <div style={{ color: '#64748b', fontSize: '0.75rem' }}>{log.date} • {log.type}</div>
                            </div>
                        </div>
                        <div style={{ textAlign: 'right' }}>
                             <div style={{ color: log.status === 'Approved' ? '#4ade80' : '#f87171', fontWeight: '900', fontSize: '1.1rem' }}>{log.score}%</div>
                             <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: '#64748b', fontSize: '0.7rem' }}>
                                 Detail <ChevronRight size={12} />
                             </div>
                        </div>
                    </div>
                ))}
            </div>

            <div style={{ marginTop: '2rem', display: 'flex', gap: '1rem' }}>
                <button 
                    onClick={onClose}
                    style={{ flex: 1, padding: '1rem', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: 'white', borderRadius: '12px', cursor: 'pointer', fontWeight: 'bold' }}
                >
                    Dismiss Audit
                </button>
                <button 
                    style={{ flex: 1, padding: '1rem', background: '#e11d48', border: 'none', color: 'white', borderRadius: '12px', cursor: 'pointer', fontWeight: 'bold', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', boxShadow: '0 10px 20px -5px rgba(225, 29, 72, 0.4)' }}
                >
                    <FileText size={18} /> Request Appeal
                </button>
            </div>
        </div>

      </div>
    </div>
  );
}
