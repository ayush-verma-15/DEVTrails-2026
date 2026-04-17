import React, { useState, useEffect } from 'react';
import { X, Map, MapPin, CloudRain, ShieldCheck, Thermometer, Radar, Target } from 'lucide-react';

export default function GeofenceMapModal({ isOpen, onClose }) {
  const [activeZone, setActiveZone] = useState('scanning'); // scanning -> active

  useEffect(() => {
    if (isOpen) {
      setActiveZone('scanning');
      const timer = setTimeout(() => {
        setActiveZone('active');
      }, 2500);
      return () => clearTimeout(timer);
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
        maxWidth: '550px', 
        backgroundColor: '#0a0a0a', 
        borderRadius: '24px', 
        border: '1px solid rgba(255,255,255,0.1)',
        boxShadow: '0 25px 50px -12px rgba(0,0,0,0.8), 0 0 40px rgba(59, 130, 246, 0.15)',
        overflow: 'hidden'
      }}>
        
        {/* Header Ribbon */}
        <div style={{ background: 'linear-gradient(90deg, rgba(30, 58, 138, 0.8), rgba(17, 24, 39, 0.9))', padding: '1.5rem 2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid rgba(59, 130, 246, 0.3)' }}>
            <div>
                <h2 style={{ color: 'white', fontSize: '1.2rem', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '8px', margin: 0 }}>
                    <Map size={20} color="#3b82f6" /> Smart Geofencing
                </h2>
                <span style={{ color: '#94a3b8', fontSize: '0.8rem' }}>Live Indian Meteorological Dept (IMD) Feed</span>
            </div>
            <button 
                onClick={onClose} 
                style={{ background: 'rgba(255,255,255,0.1)', border: 'none', color: '#94a3b8', cursor: 'pointer', borderRadius: '50%', padding: '6px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
            >
                <X size={20} />
            </button>
        </div>

        <div style={{ padding: '2rem' }}>
            {/* The Radar Simulation */}
            <div style={{ 
                height: '250px', 
                background: 'radial-gradient(circle at center, #0f172a, #020617)',
                borderRadius: '16px',
                border: '1px solid rgba(59, 130, 246, 0.2)',
                position: 'relative',
                overflow: 'hidden',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '1.5rem'
            }}>
                {/* Scanner Grid Overlay */}
                <div style={{ position: 'absolute', inset: 0, border: '1px solid rgba(59, 130, 246, 0.4)', borderRadius: '16px', zIndex: 5, pointerEvents: 'none', boxShadow: 'inset 0 0 40px rgba(59, 130, 246, 0.2)' }}></div>
                
                {/* Status Badge Overlays */}
                <div style={{ position: 'absolute', top: '10px', left: '10px', zIndex: 10, background: 'rgba(0,0,0,0.8)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '4px', padding: '4px 8px', fontSize: '0.6rem', color: '#94a3b8', display: 'flex', alignItems: 'center', gap: '5px' }}>
                    <div style={{ width: '4px', height: '4px', borderRadius: '50%', background: '#3b82f6', animation: 'ping 1s infinite' }}></div>
                    SYS_RADAR_NORTH_HUB
                </div>

                {activeZone === 'active' && (
                    <div style={{ position: 'absolute', top: '10px', right: '10px', zIndex: 10, background: 'rgba(34, 197, 94, 0.2)', border: '1px solid #22c55e', borderRadius: '4px', padding: '4px 10px', fontSize: '0.7rem', color: '#22c55e', fontWeight: 'bold', animation: 'successPop 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)' }}>
                        PAYOUT_ACTIVE_₹250
                    </div>
                )}

                {/* Radar Grid */}
                <div style={{ position: 'absolute', inset: 0, backgroundSize: '40px 40px', backgroundImage: 'linear-gradient(to right, rgba(59, 130, 246, 0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(59, 130, 246, 0.05) 1px, transparent 1px)' }}></div>
                
                {/* Radar Circles */}
                <div style={{ position: 'absolute', width: '100px', height: '100px', borderRadius: '50%', border: '1px solid rgba(59, 130, 246, 0.2)' }}></div>
                <div style={{ position: 'absolute', width: '200px', height: '200px', borderRadius: '50%', border: '1px solid rgba(59, 130, 246, 0.1)' }}></div>
                
                {/* Scanner Sweep */}
                <div style={{ 
                    position: 'absolute', 
                    top: '50%', left: '50%', 
                    width: '400px', height: '400px', 
                    background: 'conic-gradient(from 0deg, rgba(59,130,246,0) 0%, rgba(59,130,246,0.2) 5%, rgba(59,130,246,0) 10%)',
                    transformOrigin: 'top left',
                    animation: 'spin 4s linear infinite',
                    zIndex: 2
                }}></div>

                {/* Event Cluster (Shows up when active) */}
                <div style={{ position: 'absolute', top: '35%', left: '35%', opacity: activeZone === 'active' ? 1 : 0.1, transform: activeZone === 'active' ? 'scale(1)' : 'scale(0.8)', transition: 'all 0.8s ease-out', zIndex: 3 }}>
                    <div style={{ position: 'relative' }}>
                        <div style={{ width: '80px', height: '80px', background: 'rgba(239, 68, 68, 0.3)', border: '2px solid #ef4444', borderRadius: '50%', position: 'absolute', top: '-25px', left: '-25px', animation: 'geofencePulse 3s infinite ease-in-out' }}></div>
                        <Target size={32} color="#ef4444" style={{ position: 'absolute' }} />
                        <div style={{ background: '#ef4444', color: 'white', padding: '4px 10px', borderRadius: '20px', fontSize: '0.65rem', position: 'absolute', top: '-45px', left: '20px', whiteSpace: 'nowrap', fontWeight: 'bold', boxShadow: '0 0 15px rgba(239, 68, 68, 0.5)' }}>
                            SEVERE_RAIN_ZONE_B4
                        </div>
                    </div>
                </div>

                {/* Worker Pin */}
                <div style={{ position: 'absolute', top: '48%', left: '42%', zIndex: 10 }}>
                    <div style={{ position: 'relative' }}>
                        <div style={{ position: 'absolute', inset: '-10px', borderRadius: '50%', border: '2px solid white', opacity: 0.5, animation: 'ping 2s infinite' }}></div>
                        <MapPin size={24} fill="#3b82f6" color="white" style={{ position: 'absolute', top: '-12px', left: '-12px' }}/>
                    </div>
                </div>
            </div>

            {/* Diagnostic Output */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div style={{ background: 'rgba(255,255,255,0.03)', padding: '1rem', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.05)' }}>
                    <div style={{ color: '#94a3b8', fontSize: '0.8rem', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '5px' }}>
                       <Radar size={14} /> STATUS
                    </div>
                    {activeZone === 'scanning' ? (
                        <div style={{ color: '#3b82f6', fontWeight: 'bold' }}>Scanning API...</div>
                    ) : (
                        <div style={{ color: '#ef4444', fontWeight: 'bold' }}>Red Alert Active</div>
                    )}
                </div>

                <div style={{ background: 'rgba(255,255,255,0.03)', padding: '1rem', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.05)' }}>
                    <div style={{ color: '#94a3b8', fontSize: '0.8rem', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '5px' }}>
                       <CloudRain size={14} /> CONDITIONS
                    </div>
                    {activeZone === 'scanning' ? (
                        <div style={{ color: 'white', opacity: 0.5 }}>Awaiting Data</div>
                    ) : (
                        <div style={{ color: 'white', fontWeight: 'bold' }}>28mm/hr (Severe)</div>
                    )}
                </div>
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
                    marginTop: '1.5rem',
                    cursor: 'pointer',
                    fontWeight: 'bold'
                }}
            >
                Close Map Feed
            </button>
        </div>
      </div>
      <style>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        @keyframes geofencePulse {
            0% { transform: scale(0.9); opacity: 0.3; }
            50% { transform: scale(1.1); opacity: 0.7; }
            100% { transform: scale(0.9); opacity: 0.3; }
        }
        @keyframes ping {
            0% { transform: scale(1); opacity: 1; }
            75% { transform: scale(2); opacity: 0; }
            100% { transform: scale(1); opacity: 0; }
        }
        @keyframes successPop {
            0% { transform: scale(0.8); opacity: 0; }
            100% { transform: scale(1); opacity: 1; }
        }
      `}</style>
    </div>
  );
}
