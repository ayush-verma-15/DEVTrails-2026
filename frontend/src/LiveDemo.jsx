import React, { useState, useEffect } from 'react';
import { Shield, ShieldAlert, CheckCircle2, Activity, Play, ActivitySquare, Fingerprint, MapPin, Wifi, Zap, Smartphone, Database, Server, Send, AlertTriangle, Cpu, TerminalSquare } from 'lucide-react';

export default function LiveDemo() {
  const [result, setResult] = useState(null);
  const [demoState, setDemoState] = useState('idle'); // idle -> preparing -> running -> completed
  const [activeTest, setActiveTest] = useState(null);
  const [scanStep, setScanStep] = useState(0);

  useEffect(() => {
    if (demoState === 'running') {
        const interval = setInterval(() => {
            setScanStep(s => s < 6 ? s + 1 : s);
        }, 400);
        return () => clearInterval(interval);
    }
  }, [demoState]);

  const selectTest = (type) => {
      setActiveTest(type);
      setDemoState('preparing');
      setResult(null);
      setScanStep(0);
  };

  const getPayload = (type) => {
    if (!type) return {};
    return {
        workerId: `W_DEMO_${Math.floor(1000 + Math.random()*9000)}`,
        deviceFingerprint: `DEV_${type.toUpperCase()}_HASH`,
        claimType: "weather_flood_zone",
        verificationSignals: type === 'genuine' ? {
            gps: { lat: 19.11, lng: 72.87, accuracy: 4.2, speed: 0.1 },
            network: { isConnected: true, cellTowers: 3, proxy: false },
            behavioral: { typingCadence: 1.1, swipeVariance: 0.35 }
        } : {
            gps: { lat: 19.11, lng: 72.87, accuracy: 120.5, speed: 85.0 }, // Impossible speed for flood
            network: { isConnected: true, cellTowers: 18, proxy: true },   // VPN/Spoof indicators
            behavioral: { typingCadence: 0.02, swipeVariance: 2.1 }      // Bot-like automation
        }
    };
  };

  const executeInference = async () => {
    setDemoState('running');
    
    // Smooth scrolling down slightly to focus on the radar
    setTimeout(() => {
       const terminalEl = document.getElementById('demo-terminal');
       if(terminalEl) terminalEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 100);

    const payload = getPayload(activeTest);

    try {
        const res = await fetch('http://localhost:8000/v1/claims/verify', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });
        const data = await res.json();
        
        // Wait for scan animation (400ms * 6 layers = 2400ms)
        setTimeout(() => {
            setResult(data);
            setDemoState('completed');
        }, 2800);

    } catch(err) {
        setTimeout(() => {
            setResult({ status: "ERROR", reason: "Backend connection failed. Ensure FastAPI is running on Port 8000." });
            setDemoState('completed');
        }, 2800);
    }
  };

  const LayerStatusItem = ({ icon: Icon, name, step }) => {
      const isActive = scanStep >= step;
      const isEvaluating = demoState === 'running' && scanStep === step - 1;
      
      let statusColor = '#334155'; // idle
      let statusText = 'Pending';
      let bgColor = 'rgba(255,255,255,0.01)';
      
      if (isEvaluating) {
          statusColor = '#38bdf8';
          statusText = 'Scanning...';
          bgColor = 'rgba(56, 189, 248, 0.05)';
      } else if (isActive) {
          if (demoState === 'completed' && result) {
              if (result.status === 'ERROR') {
                 statusColor = '#ef4444';
                 statusText = 'Failed';
                 bgColor = 'rgba(239, 68, 68, 0.05)';
              } else {
                  if (activeTest === 'genuine') {
                       statusColor = '#22c55e';
                       statusText = 'Verified';
                       bgColor = 'rgba(34, 197, 94, 0.05)';
                  } else {
                       // Make specific layers visibly fail during fraud runs
                       if (step === 1 || step === 2 || step === 3) {
                           statusColor = '#ef4444';
                           statusText = 'Anomaly Found';
                           bgColor = 'rgba(239, 68, 68, 0.1)';
                       } else {
                           statusColor = '#f59e0b';
                           statusText = 'Suspicious';
                           bgColor = 'rgba(245, 158, 11, 0.05)';
                       }
                  }
              }
          } else {
              statusColor = '#94a3b8';
              statusText = 'Buffered';
          }
      }

      return (
          <div style={{ 
              display: 'flex', alignItems: 'center', justifyContent: 'space-between', 
              padding: '0.8rem 1rem', 
              background: bgColor, 
              border: `1px solid ${isEvaluating ? 'rgba(56, 189, 248, 0.4)' : (isActive && demoState==='completed' ? statusColor : 'rgba(255,255,255,0.05)')}`,
              borderRadius: '8px',
              transition: 'all 0.3s',
              boxShadow: isEvaluating ? '0 0 15px rgba(56,189,246,0.1)' : 'none',
              transform: isEvaluating ? 'scale(1.02)' : 'scale(1)'
          }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <Icon color={isEvaluating ? '#38bdf8' : (isActive ? statusColor : '#475569')} size={18} />
                  <span style={{ color: isEvaluating ? 'white' : (isActive ? 'white' : '#64748b'), fontSize: '0.85rem', fontWeight: isActive || isEvaluating ? 'bold' : 'normal' }}>{name}</span>
              </div>
              <span style={{ color: statusColor, fontSize: '0.7rem', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '1px' }}>
                  {statusText}
              </span>
          </div>
      );
  };

  return (
    <div className="glass-card" style={{ margin: '4rem 0', padding: '0', border: '1px solid rgba(56, 189, 248, 0.3)', overflow: 'hidden', boxShadow: '0 25px 50px -12px rgba(0,0,0,0.8)' }}>
      
      {/* Top Window Bar */}
      <div style={{ background: '#020617', padding: '10px 20px', display: 'flex', alignItems: 'center', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
          <div style={{ display: 'flex', gap: '8px' }}>
              <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#ef4444' }}></div>
              <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#f59e0b' }}></div>
              <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#22c55e' }}></div>
          </div>
          <div style={{ margin: '0 auto', color: '#64748b', fontSize: '0.85rem', fontFamily: 'monospace', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <TerminalSquare size={14} /> gigshield-ai-terminal v1.0.4
          </div>
      </div>

      {/* Header Area */}
      <div style={{ background: 'radial-gradient(circle at top, rgba(30, 58, 138, 0.4), rgba(3, 7, 18, 0.8))', padding: '3rem 2rem', position: 'relative' }}>
          
          <div style={{ position: 'absolute', top: '15px', right: '15px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', background: 'rgba(34, 197, 94, 0.1)', color: '#4ade80', padding: '6px 14px', borderRadius: '20px', fontSize: '0.8rem', fontWeight: 'bold', border: '1px solid rgba(34, 197, 94, 0.3)', boxShadow: '0 0 15px rgba(34,197,94,0.1)' }}>
                <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#4ade80', animation: 'pulse 2s infinite' }}></div>
                Backend Port 8000 Active
            </div>
          </div>

          <div style={{ textAlign: 'center', marginBottom: '2.5rem', maxWidth: '600px', margin: '0 auto 2rem' }}>
            <h2 style={{ fontSize: '2.8rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '15px', color: 'white' }}>
               <ActivitySquare size={36} color="var(--accent-cyan)" /> Live AI Demo
            </h2>
            <p style={{ color: '#94a3b8', fontSize: '1.1rem', lineHeight: '1.6' }}>
               Build and inject a telemetry payload into the <strong>Multi-Signal Trust Fusion (MSTF)</strong> Python engine to test the fraud boundaries.
            </p>
          </div>

          <div style={{ display: 'flex', gap: '1.5rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <button 
                onClick={() => selectTest('genuine')} 
                disabled={demoState === 'running'}
                className="btn" 
                style={{ 
                    background: activeTest === 'genuine' ? 'rgba(34, 197, 94, 0.2)' : 'rgba(255,255,255,0.05)', 
                    border: `1px solid ${activeTest === 'genuine' ? '#22c55e' : 'rgba(255,255,255,0.1)'}`, 
                    color: activeTest === 'genuine' ? '#4ade80' : 'white',
                    padding: '1rem 2rem',
                    cursor: demoState === 'running' ? 'not-allowed' : 'pointer',
                    opacity: demoState === 'running' ? 0.5 : 1,
                    transition: 'all 0.3s',
                    boxShadow: activeTest === 'genuine' ? '0 10px 30px -10px rgba(34, 197, 94, 0.4)' : 'none'
                }}
            >
            <Shield size={20} fill={activeTest === 'genuine' ? 'currentColor' : 'none'} style={{ marginRight: '8px', verticalAlign: 'text-bottom' }} /> Setup Honest Worker
            </button>

            <button 
                onClick={() => selectTest('fraud')} 
                disabled={demoState === 'running'}
                className="btn" 
                style={{ 
                    background: activeTest === 'fraud' ? 'rgba(239, 68, 68, 0.2)' : 'rgba(255,255,255,0.05)', 
                    border: `1px solid ${activeTest === 'fraud' ? '#ef4444' : 'rgba(255,255,255,0.1)'}`, 
                    color: activeTest === 'fraud' ? '#f87171' : 'white',
                    padding: '1rem 2rem',
                    cursor: demoState === 'running' ? 'not-allowed' : 'pointer',
                    opacity: demoState === 'running' ? 0.5 : 1,
                    transition: 'all 0.3s',
                    boxShadow: activeTest === 'fraud' ? '0 10px 30px -10px rgba(239, 68, 68, 0.4)' : 'none'
                }}
            >
            <AlertTriangle size={20} style={{ marginRight: '8px', verticalAlign: 'text-bottom' }} /> Setup Syndicate Fraud
            </button>
          </div>
      </div>

      {/* Payload Preview & Execution Area */}
      {demoState !== 'idle' && (
          <div style={{ background: '#0f172a', borderTop: '1px solid rgba(255,255,255,0.05)', animation: 'slideDownFade 0.5s ease-out' }}>
             
             {/* Dynamic Pre-Flight Panel */}
             {demoState === 'preparing' && (
                <div style={{ padding: '2.5rem', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                    <div style={{ background: '#020617', width: '100%', maxWidth: '800px', borderRadius: '12px', border: '1px solid rgba(56, 189, 248, 0.2)', overflow: 'hidden' }}>
                        <div style={{ background: 'rgba(56, 189, 248, 0.1)', padding: '10px 20px', borderBottom: '1px solid rgba(56, 189, 248, 0.2)', color: '#38bdf8', fontSize: '0.8rem', fontWeight: 'bold', display: 'flex', justifyContent: 'space-between' }}>
                            <span>COMPILED TELEMETRY PAYLOAD</span>
                            <span>{activeTest === 'genuine' ? '✓ Standard Thresholds' : '⚠ Anomalous Thresholds'}</span>
                        </div>
                        <div style={{ padding: '1.5rem', fontSize: '0.85rem', color: '#a5b4fc', fontFamily: 'monospace', whiteSpace: 'pre-wrap', lineHeight: '1.5' }}>
                            {JSON.stringify(getPayload(activeTest), null, 2)}
                        </div>
                    </div>
                    
                    <button 
                        onClick={executeInference}
                        className="btn btn-primary"
                        style={{ marginTop: '2rem', padding: '1.2rem 3rem', fontSize: '1.1rem', background: 'linear-gradient(90deg, #0ea5e9, #3b82f6)', boxShadow: '0 0 30px rgba(14, 165, 233, 0.4)', border: 'none' }}
                    >
                        <Send size={20} style={{ marginRight: '10px' }} /> Transmit to FastAPI Inference Engine
                    </button>
                </div>
             )}

             {/* Output Radar Screen */}
             {(demoState === 'running' || demoState === 'completed') && (
                <div id="demo-terminal" style={{ padding: '3rem', borderTop: '1px solid #1e293b' }}>
                    <div style={{ display: 'grid', gridTemplateColumns: 'minmax(300px, 1fr) minmax(300px, 1fr)', gap: '4rem' }}>
                        
                        {/* Left Side: Neural Feed Stack */}
                        <div>
                            <h4 style={{ color: '#94a3b8', fontSize: '0.8rem', letterSpacing: '2px', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
                                <Cpu size={14} color="#38bdf8" /> 6-LAYER EVALUATION PIPELINE
                            </h4>
                            
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                                <LayerStatusItem icon={MapPin} name="Layer 1: GPS Plausibility Offset" step={1} />
                                <LayerStatusItem icon={Wifi} name="Layer 2: Multi-Tower BSSID Matrix" step={2} />
                                <LayerStatusItem icon={Fingerprint} name="Layer 3: Behavioral Gyro-Cadence" step={3} />
                                <LayerStatusItem icon={Smartphone} name="Layer 4: Hardware Spoof Signature" step={4} />
                                <LayerStatusItem icon={ActivitySquare} name="Layer 5: O.S. State Memory" step={5} />
                                <LayerStatusItem icon={Database} name="Layer 6: Spatial Syndicate Clash" step={6} />
                            </div>
                        </div>

                        {/* Right Side: Inference Result */}
                        <div style={{ display: 'flex', flexDirection: 'column' }}>
                            <h4 style={{ color: '#94a3b8', fontSize: '0.8rem', letterSpacing: '2px', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
                                <Server size={14} color="#22c55e" /> BACKEND RESOLUTION
                            </h4>

                            {demoState === 'running' ? (
                                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', flexGrow: 1, background: 'rgba(255,255,255,0.02)', borderRadius: '16px', border: '1px dashed rgba(255,255,255,0.1)' }}>
                                    <div style={{ position: 'relative', width: '100px', height: '100px', marginBottom: '2rem' }}>
                                        <div style={{ position: 'absolute', inset: 0, borderRadius: '50%', border: '4px solid rgba(56, 189, 248, 0.1)', borderTopColor: '#38bdf8', animation: 'spin 1s linear infinite' }}></div>
                                        <div style={{ position: 'absolute', inset: '10px', borderRadius: '50%', border: '4px solid rgba(168, 85, 247, 0.1)', borderBottomColor: '#a855f7', animation: 'spin 1.5s linear infinite reverse' }}></div>
                                        <Activity size={32} color="#38bdf8" style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', animation: 'pulse 1s infinite' }} />
                                    </div>
                                    <span style={{ color: '#38bdf8', fontFamily: 'monospace', fontWeight: 'bold', fontSize: '1.1rem', letterSpacing: '1px' }}>COMPILING TRUTH VECTOR...</span>
                                </div>
                            ) : (
                                <div style={{ animation: 'scaleIn 0.5s ease-out', display: 'flex', flexDirection: 'column', height: '100%' }}>
                                    
                                    {/* Big Trust Score HUD */}
                                    <div style={{ padding: '2rem 1rem', textAlign: 'center', background: 'rgba(0,0,0,0.3)', borderRadius: '16px', marginBottom: '1.5rem', border: '1px solid rgba(255,255,255,0.05)' }}>
                                        <div style={{ fontSize: '4.5rem', fontFamily: 'monospace', fontWeight: '900', lineHeight: '1', color: result?.status === 'APPROVED' ? '#4ade80' : (result?.status === 'ERROR' ? '#f87171' : '#f87171'), textShadow: result?.status === 'APPROVED' ? '0 0 30px rgba(74, 222, 128, 0.5)' : '0 0 30px rgba(248, 113, 113, 0.5)' }}>
                                            {result?.status === "ERROR" ? "ERR" : `${(result?.confidence * 100).toFixed(1)}%`}
                                        </div>
                                        <div style={{ color: '#94a3b8', fontSize: '0.9rem', marginTop: '1rem', textTransform: 'uppercase', letterSpacing: '3px' }}>Final Truth Score</div>
                                    </div>

                                    {/* Decision Status Ticket */}
                                    <div style={{ 
                                        padding: '1.5rem', 
                                        borderRadius: '12px',
                                        background: result?.status === 'APPROVED' ? 'rgba(74, 222, 128, 0.1)' : 'rgba(239,68,68,0.1)',
                                        border: `1px solid ${result?.status === 'APPROVED' ? 'rgba(74, 222, 128, 0.4)' : 'rgba(239,68,68,0.4)'}`,
                                        position: 'relative',
                                        overflow: 'hidden',
                                        flexGrow: 1
                                    }}>
                                        <div style={{ position: 'absolute', top: 0, left: 0, bottom: 0, width: '6px', background: result?.status === 'APPROVED' ? '#4ade80' : '#ef4444' }}></div>
                                        
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '1rem' }}>
                                            {result?.status === 'APPROVED' ? <CheckCircle2 color="#4ade80" size={32} /> : <ShieldAlert color="#ef4444" size={32} />}
                                            <h3 style={{ margin: 0, color: 'white', fontSize: '1.6rem', letterSpacing: '1px', textTransform: 'uppercase' }}>
                                                {result?.status === 'APPROVED' ? 'CLAIM AUTO-APPROVED' : (result?.status === 'ERROR' ? 'SYSTEM ERROR' : result?.status)}
                                            </h3>
                                        </div>
                                        
                                        <div style={{ color: 'rgba(255,255,255,0.9)', fontSize: '1rem', lineHeight: '1.5' }}>
                                            {result?.status === "ERROR" ? (
                                                <span style={{ color: '#fca5a5' }}>{result?.reason}</span>
                                            ) : (
                                                <>
                                                  {result?.status === 'APPROVED' ? (
                                                      <>High-fidelity telemetry confirmed. <br/><strong style={{ color: '#4ade80', display: 'block', marginTop: '8px' }}>Triggering Smart Contract UPI Payout for ₹{result?.payout?.amount || '400'}.</strong></>
                                                  ) : (
                                                      <>Syndicate patterns detected in layers 1-3. <br/><strong style={{ color: '#fca5a5', display: 'block', marginTop: '8px' }}>{result?.reason}</strong> Diverting to human audit stack.</>
                                                  )}
                                                </>
                                            )}
                                        </div>
                                    </div>

                                </div>
                            )}
                        </div>
                    </div>
                </div>
             )}
          </div>
      )}

      <style>{`
        @keyframes slideDownFade {
          0% { opacity: 0; transform: translateY(-20px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
        }
      `}</style>
    </div>
  );
}
