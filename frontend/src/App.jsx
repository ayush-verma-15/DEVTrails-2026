import React, { useState, useEffect } from 'react';
import { Shield, Zap, MapPin, Brain, WifiOff, IndianRupee, BarChart3, ChevronRight, Play, CheckCircle, Smartphone, Briefcase, User } from 'lucide-react';
import './App.css';
import LiveDemo from './LiveDemo';
import AuthModal from './AuthModal';
import WorkerPovModal from './WorkerPovModal';
import PremiumDeductModal from './PremiumDeductModal';
import PlatformPartnerModal from './PlatformPartnerModal';
import InvestorModelModal from './InvestorModelModal';
import PayoutTimelineModal from './PayoutTimelineModal';
import GeofenceMapModal from './GeofenceMapModal';
import OfflineProtocolModal from './OfflineProtocolModal';
import TrustAuditModal from './TrustAuditModal';
import UserProfileModal from './UserProfileModal';
import { auth } from './firebaseConfig';
import { onAuthStateChanged, signOut } from 'firebase/auth';

function App() {
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [workerModalOpen, setWorkerModalOpen] = useState(false);
  const [platformModalOpen, setPlatformModalOpen] = useState(false);
  const [investorModalOpen, setInvestorModalOpen] = useState(false);
  const [premiumModalOpen, setPremiumModalOpen] = useState(false);
  const [payoutModalOpen, setPayoutModalOpen] = useState(false);
  const [geofenceModalOpen, setGeofenceModalOpen] = useState(false);
  const [offlineModalOpen, setOfflineModalOpen] = useState(false);
  const [trustModalOpen, setTrustModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState('login');
  const [user, setUser] = useState(null);
  const [profileModalOpen, setProfileModalOpen] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  const openAuth = (mode) => {
    setAuthMode(mode);
    setAuthModalOpen(true);
  };

  const handleLogout = () => {
    signOut(auth);
  };

  return (
    <>
      <nav className="navbar">
        <div className="container nav-content">
          <div className="logo">
            <Shield className="logo-icon" size={32} />
            <span>Gig<span className="text-gradient">Shield</span></span>
          </div>
          <div>
            {!user ? (
              <>
                <button className="btn btn-secondary" style={{ marginRight: '1rem' }} onClick={() => openAuth('login')}>Login</button>
                <button className="btn btn-primary" onClick={() => openAuth('join')}>Join Platform</button>
              </>
            ) : (
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div 
                  onClick={() => setProfileModalOpen(true)}
                  style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', background: 'rgba(255,255,255,0.1)', padding: '6px 12px', borderRadius: '20px', border: '1px solid rgba(255,255,255,0.2)' }}
                >
                  <User size={18} />
                  <span>{user.email?.split('@')[0] || 'Profile'}</span>
                </div>
                <button className="btn btn-secondary" onClick={handleLogout}>Logout</button>
              </div>
            )}
          </div>
        </div>
      </nav>

      <main>
        {/* Hero */}
        <section className="hero container">
          <div className="hero-badge">🚀 The GigShield Project</div>
          <h1>Instant, Fair, and Fraud-Resistant <span className="text-gradient">Weather Insurance</span></h1>
          <p>For India's 15 million gig workers. Paid out in minutes, not months. Zero paperwork, powered by AI.</p>
          <div className="hero-actions">
            <button className="btn btn-primary">
              See How It Works <ChevronRight size={18} />
            </button>
            <button className="btn btn-secondary">
              <Play size={18} /> View Demo
            </button>
          </div>
        </section>

        {/* Live AI Demo integration */}
        <section className="container" id="ai-demo-section">
          <LiveDemo />
        </section>

        {/* Problem vs Solution */}
        <section className="split-section container">
          <div className="split-grid">
            <div className="glass-card red-tint">
              <div className="card-icon red-icon">
                <svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
              </div>
              <h3>The Broken System</h3>
              <p>Gig workers absorb 100% of weather risk with zero safety net.</p>
              <ul>
                <li><span>❌</span> Weeks to months for claim processing</li>
                <li><span>❌</span> Impossible field documentation required</li>
                <li><span>❌</span> Unaffordable premiums on daily income</li>
                <li><span>❌</span> Payouts subject to manual delays</li>
              </ul>
            </div>
            
            <div className="glass-card green-tint">
              <div className="card-icon green-icon">
                <Shield size={24} />
              </div>
              <h3>The GigShield Solution</h3>
              <p>Real-time parametric insurance triggered by environmental events.</p>
              <ul>
                <li 
                  onClick={() => setPayoutModalOpen(true)} 
                  style={{ cursor: 'pointer', background: 'rgba(34, 197, 94, 0.1)', border: '1px solid rgba(34, 197, 94, 0.3)', padding: '0.6rem 0.8rem', borderRadius: '0.5rem', display: 'flex', alignItems: 'center', transition: 'all 0.2s', margin: '0.5rem 0' }}
                  onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(34, 197, 94, 0.2)'; e.currentTarget.style.transform = 'translateX(5px)'; }}
                  onMouseLeave={(e) => { e.currentTarget.style.background = 'rgba(34, 197, 94, 0.1)'; e.currentTarget.style.transform = 'translateX(0)'; }}
                >
                  <span style={{ marginRight: '8px' }}>✅</span> <span style={{ flexGrow: 1 }}>Auto-payout triggered within 8 minutes</span>
                  <span style={{ color: 'var(--accent-green)', fontSize: '0.8rem', fontWeight: 'bold' }}>See POV →</span>
                </li>
                <li 
                  onClick={() => setWorkerModalOpen(true)} 
                  style={{ cursor: 'pointer', background: 'rgba(56, 189, 248, 0.1)', border: '1px solid rgba(56, 189, 248, 0.3)', padding: '0.6rem 0.8rem', borderRadius: '0.5rem', display: 'flex', alignItems: 'center', transition: 'all 0.2s', margin: '0.5rem 0' }}
                  onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(56, 189, 248, 0.2)'; e.currentTarget.style.transform = 'translateX(5px)'; }}
                  onMouseLeave={(e) => { e.currentTarget.style.background = 'rgba(56, 189, 248, 0.1)'; e.currentTarget.style.transform = 'translateX(0)'; }}
                >
                  <span style={{ marginRight: '8px' }}>✅</span> <span style={{ flexGrow: 1 }}>No claim forms or paperwork ever</span>
                  <span style={{ color: 'var(--accent-cyan)', fontSize: '0.8rem', fontWeight: 'bold' }}>See POV →</span>
                </li>
                <li 
                  onClick={() => setPremiumModalOpen(true)} 
                  style={{ cursor: 'pointer', background: 'rgba(168, 85, 247, 0.1)', border: '1px solid rgba(168, 85, 247, 0.3)', padding: '0.6rem 0.8rem', borderRadius: '0.5rem', display: 'flex', alignItems: 'center', transition: 'all 0.2s', margin: '0.5rem 0' }}
                  onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(168, 85, 247, 0.2)'; e.currentTarget.style.transform = 'translateX(5px)'; }}
                  onMouseLeave={(e) => { e.currentTarget.style.background = 'rgba(168, 85, 247, 0.1)'; e.currentTarget.style.transform = 'translateX(0)'; }}
                >
                  <span style={{ marginRight: '8px' }}>✅</span> <span style={{ flexGrow: 1 }}>Micro-premium (₹5-₹15/day) auto-deducted</span>
                  <span style={{ color: 'var(--accent-purple)', fontSize: '0.8rem', fontWeight: 'bold' }}>See POV →</span>
                </li>
                <li 
                  onClick={() => document.getElementById('ai-demo-section')?.scrollIntoView({ behavior: 'smooth' })}
                  style={{ cursor: 'pointer', background: 'rgba(239, 68, 68, 0.1)', border: '1px solid rgba(239, 68, 68, 0.3)', padding: '0.6rem 0.8rem', borderRadius: '0.5rem', display: 'flex', alignItems: 'center', transition: 'all 0.2s', margin: '0.5rem 0' }}
                  onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(239, 68, 68, 0.2)'; e.currentTarget.style.transform = 'translateX(5px)'; }}
                  onMouseLeave={(e) => { e.currentTarget.style.background = 'rgba(239, 68, 68, 0.1)'; e.currentTarget.style.transform = 'translateX(0)'; }}
                >
                  <span style={{ marginRight: '8px' }}>✅</span> <span style={{ flexGrow: 1 }}>Anti-fraud AI neutralizes spoofing</span>
                  <span style={{ color: '#ef4444', fontSize: '0.8rem', fontWeight: 'bold' }}>Run Test →</span>
                </li>
                <li 
                  onClick={() => setTrustModalOpen(true)} 
                  style={{ cursor: 'pointer', background: 'rgba(244, 63, 94, 0.1)', border: '1px solid rgba(244, 63, 94, 0.3)', padding: '0.6rem 0.8rem', borderRadius: '0.5rem', display: 'flex', alignItems: 'center', transition: 'all 0.2s', margin: '0.5rem 0' }}
                  onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(244, 63, 94, 0.2)'; e.currentTarget.style.transform = 'translateX(5px)'; }}
                  onMouseLeave={(e) => { e.currentTarget.style.background = 'rgba(244, 63, 94, 0.1)'; e.currentTarget.style.transform = 'translateX(0)'; }}
                >
                  <span style={{ marginRight: '8px' }}>✅</span> <span style={{ flexGrow: 1 }}>Transparent Scoring & Audits</span>
                  <span style={{ color: '#f43f5e', fontSize: '0.8rem', fontWeight: 'bold' }}>See Dashboard →</span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* Features Grid */}
        <section className="features container">
          <div className="section-header">
            <h2>Platform <span className="text-gradient">Capabilities</span></h2>
            <p>Designed for the harsh realities of gig-economy fieldwork.</p>
          </div>
          <div className="features-grid">
            <div 
              className="glass-card feature-card" 
              onClick={() => setPayoutModalOpen(true)}
              style={{ cursor: 'pointer', position: 'relative', overflow: 'hidden', transition: 'all 0.3s' }}
              onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-10px)'; e.currentTarget.style.boxShadow = '0 20px 40px -10px rgba(56, 189, 248, 0.3)'; }}
              onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none'; }}
            >
              <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '4px', background: 'linear-gradient(90deg, var(--accent-cyan), var(--accent-blue))' }}></div>
              <Zap className="icon-wrapper" size={32} style={{ color: 'var(--accent-cyan)' }} />
              <h3>Auto-Payout Engine</h3>
              <p>Free Paytm UPI transfer triggered instantly upon verified weather events matching active delivery zones.</p>
              <div style={{ marginTop: '1.5rem', display: 'flex', alignItems: 'center', color: 'var(--accent-cyan)', fontSize: '0.9rem', fontWeight: 'bold' }}>
                View Auto-Payout Flow <ChevronRight size={16} style={{ marginLeft: '4px' }} />
              </div>
            </div>
            <div 
              className="glass-card feature-card"
              onClick={() => setGeofenceModalOpen(true)}
              style={{ cursor: 'pointer', position: 'relative', overflow: 'hidden', transition: 'all 0.3s' }}
              onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-10px)'; e.currentTarget.style.boxShadow = '0 20px 40px -10px rgba(59, 130, 246, 0.3)'; }}
              onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none'; }}
            >
              <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '4px', background: 'linear-gradient(90deg, #3b82f6, #8b5cf6)' }}></div>
              <MapPin className="icon-wrapper" size={32} style={{ color: '#3b82f6' }} />
              <h3>Smart Geofencing</h3>
              <p>Real-time zone mapping backed by official Indian Meteorological Department (IMD) API data.</p>
              <div style={{ marginTop: '1.5rem', display: 'flex', alignItems: 'center', color: '#3b82f6', fontSize: '0.9rem', fontWeight: 'bold' }}>
                View Live Radar <ChevronRight size={16} style={{ marginLeft: '4px' }} />
              </div>
            </div>
            <div 
              className="glass-card feature-card"
              onClick={() => document.getElementById('ai-demo-section')?.scrollIntoView({ behavior: 'smooth' })}
              style={{ cursor: 'pointer', position: 'relative', overflow: 'hidden', transition: 'all 0.3s' }}
              onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-10px)'; e.currentTarget.style.boxShadow = '0 20px 40px -10px rgba(168, 85, 247, 0.3)'; }}
              onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none'; }}
            >
              <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '4px', background: 'linear-gradient(90deg, #a855f7, #ec4899)' }}></div>
              <Brain className="icon-wrapper" size={32} style={{ color: '#a855f7' }} />
              <h3>AI Fraud Detection</h3>
              <p>Multi-Signal Trust Fusion (MSTF) continuously evaluates 6 independent layers to block spoofing.</p>
              <div style={{ marginTop: '1.5rem', display: 'flex', alignItems: 'center', color: '#a855f7', fontSize: '0.9rem', fontWeight: 'bold' }}>
                Run Live Demo <ChevronRight size={16} style={{ marginLeft: '4px' }} />
              </div>
            </div>
            <div 
              className="glass-card feature-card"
              onClick={() => setOfflineModalOpen(true)}
              style={{ cursor: 'pointer', position: 'relative', overflow: 'hidden', transition: 'all 0.3s' }}
              onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-10px)'; e.currentTarget.style.boxShadow = '0 20px 40px -10px rgba(234, 179, 8, 0.3)'; }}
              onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none'; }}
            >
              <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '4px', background: 'linear-gradient(90deg, #eab308, #f59e0b)' }}></div>
              <WifiOff className="icon-wrapper" size={32} style={{ color: '#eab308' }} />
              <h3>Offline-First Protocol</h3>
              <p>A 20-minute buffer allows offline operation in deep flood zones, provisioning immediate 50% payout.</p>
              <div style={{ marginTop: '1.5rem', display: 'flex', alignItems: 'center', color: '#eab308', fontSize: '0.9rem', fontWeight: 'bold' }}>
                View Grace Protocol <ChevronRight size={16} style={{ marginLeft: '4px' }} />
              </div>
            </div>
            <div 
              className="glass-card feature-card"
              onClick={() => setPremiumModalOpen(true)}
              style={{ cursor: 'pointer', position: 'relative', overflow: 'hidden', transition: 'all 0.3s' }}
              onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-10px)'; e.currentTarget.style.boxShadow = '0 20px 40px -10px rgba(16, 185, 129, 0.3)'; }}
              onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none'; }}
            >
              <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '4px', background: 'linear-gradient(90deg, #10b981, #34d399)' }}></div>
              <IndianRupee className="icon-wrapper" size={32} style={{ color: '#10b981' }} />
              <h3>Micro-Premiums</h3>
              <p>Sustainable model automatically deducting ₹5-₹15 daily—eliminating heavy out-of-pocket burdens.</p>
              <div style={{ marginTop: '1.5rem', display: 'flex', alignItems: 'center', color: '#10b981', fontSize: '0.9rem', fontWeight: 'bold' }}>
                View Auto-Deduction UI <ChevronRight size={16} style={{ marginLeft: '4px' }} />
              </div>
            </div>
            <div 
              className="glass-card feature-card"
              onClick={() => setTrustModalOpen(true)}
              style={{ cursor: 'pointer', position: 'relative', overflow: 'hidden', transition: 'all 0.3s' }}
              onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-10px)'; e.currentTarget.style.boxShadow = '0 20px 40px -10px rgba(244, 63, 94, 0.3)'; }}
              onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none'; }}
            >
              <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '4px', background: 'linear-gradient(90deg, #f43f5e, #fda4af)' }}></div>
              <BarChart3 className="icon-wrapper" size={32} style={{ color: '#f43f5e' }} />
              <h3>Transparent Scoring</h3>
              <p>Immutable audit logs show workers their underlying trust score with one-tap appeals.</p>
              <div style={{ marginTop: '1.5rem', display: 'flex', alignItems: 'center', color: '#f43f5e', fontSize: '0.9rem', fontWeight: 'bold' }}>
                See Trust Dashboard <ChevronRight size={16} style={{ marginLeft: '4px' }} />
              </div>
            </div>
          </div>
        </section>

        {/* Architecture & MSTF */}
        <section className="architecture container">
          <div className="section-header">
            <h2>Multi-Layer <span className="text-gradient">Adversarial Defense</span></h2>
            <p>Defeating GPS spoofing syndicates with 6 layers of verifiable telemetry.</p>
          </div>
          
          <div className="mstf-grid">
            <div className="glass-card layer-card">
              <div className="layer-num">Layer 1</div>
              <h3>Physical Plausibility</h3>
              <p>IMU (accelerometer/gyro) telemetry distinguishes stranded workers from flat-line desk spoofers.</p>
            </div>
            <div className="glass-card layer-card">
              <div className="layer-num">Layer 2</div>
              <h3>Network Triangulation</h3>
              <p>Verifying cell tower & WiFi signals against the forged GPS locations to detect VPN usage.</p>
            </div>
            <div className="glass-card layer-card">
              <div className="layer-num">Layer 3</div>
              <h3>Behavioral Biometrics</h3>
              <p>Edge inference LSTM detecting stress signals vs relaxed browser behavior.</p>
            </div>
            <div className="glass-card layer-card">
              <div className="layer-num">Layer 4</div>
              <h3>History Graph</h3>
              <p>Cross-checking mobility anomaly relative to the worker's 90-day operation heatmap.</p>
            </div>
            <div className="glass-card layer-card">
              <div className="layer-num">Layer 5</div>
              <h3>Ground Truth</h3>
              <p>Integration with flood sensors and official satellites ensuring true event occurrence.</p>
            </div>
            <div className="glass-card layer-card">
              <div className="layer-num">Layer 6</div>
              <h3>Peer Clustering</h3>
              <p>Statistical monitoring neutralizing mass coordinated Telegram attacks with immediate blocks.</p>
            </div>
          </div>
        </section>

        {/* Deep Data Signals & Risk Score Bands */}
        <section className="features container" style={{ paddingTop: '2rem' }}>
          <div className="section-header">
            <h2>Deep <span className="text-gradient">Data Signals</span></h2>
            <p>Moving beyond basic GPS coordinates to evaluate genuine risk.</p>
          </div>
          
          <div className="data-table-wrapper">
            <table className="glass-table">
              <thead>
                <tr>
                  <th>Data Category</th>
                  <th>Specific Signals</th>
                  <th>Fraud Indicator</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Device Telemetry</strong></td>
                  <td>Accelerometer, gyroscope, barometer, battery drain rate</td>
                  <td>Static sensor readings despite claimed severe weather movement</td>
                </tr>
                <tr>
                  <td><strong>Network Fingerprint</strong></td>
                  <td>Cell tower ID, signal strength, WiFi BSSID, IP geolocation</td>
                  <td>Home WiFi/cell tower contradicts claimed storm-zone GPS</td>
                </tr>
                <tr>
                  <td><strong>Behavioral Biometrics</strong></td>
                  <td>App interaction patterns, screen-on time, scroll velocity</td>
                  <td>Relaxed app usage inconsistent with distress behavior</td>
                </tr>
                <tr>
                  <td><strong>Historical Graph</strong></td>
                  <td>Usual work zones, avg claim frequency, past route density</td>
                  <td>Claim from zone with zero delivery history</td>
                </tr>
                <tr>
                  <td><strong>Peer Clustering</strong></td>
                  <td>Simultaneous claims from same zone, timing patterns</td>
                  <td>500 claims in 15 min from identical coordinates = syndicate flag</td>
                </tr>
                <tr>
                  <td><strong>Environmental Correlation</strong></td>
                  <td>IMD/API weather data, flood sensor feeds, official alerts</td>
                  <td>Claimed GPS zone shows no official severe weather event</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div style={{ marginTop: '5rem' }}>
            <h3 style={{ textAlign: 'center', marginBottom: '3rem', fontSize: '2rem' }}>Risk Score Action Bands</h3>
            <div className="features-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))' }}>
              <div className="glass-card green-tint" style={{ textAlign: 'center' }}>
                <h4 style={{ color: '#55ff77', fontSize: '1.2rem', marginBottom: '1rem' }}>Score: 0 – 35 (Trusted)</h4>
                <p><strong>✅ Auto-approve & Payout</strong></p>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginTop: '0.5rem' }}>No human review required.</p>
              </div>
              <div className="glass-card" style={{ background: 'rgba(255, 200, 0, 0.05)', borderColor: 'rgba(255, 200, 0, 0.2)', textAlign: 'center' }}>
                <h4 style={{ color: '#ffcc00', fontSize: '1.2rem', marginBottom: '1rem' }}>Score: 36 – 65 (Under Review)</h4>
                <p><strong>🟡 Provisional 50% Payout</strong></p>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginTop: '0.5rem' }}>Soft verification (1-tap photo) within 2 hrs.</p>
              </div>
              <div className="glass-card red-tint" style={{ textAlign: 'center' }}>
                <h4 style={{ color: '#ff5555', fontSize: '1.2rem', marginBottom: '1rem' }}>Score: 66 – 85 (High Risk)</h4>
                <p><strong>🔴 Hold Payout & Notify Worker</strong></p>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginTop: '0.5rem' }}>Analyst review + optional video check-in.</p>
              </div>
              <div className="glass-card" style={{ background: 'rgba(255, 0, 0, 0.1)', borderColor: '#ff0000', textAlign: 'center' }}>
                <h4 style={{ color: '#ff0000', fontSize: '1.2rem', marginBottom: '1rem' }}>Score: 86 – 100 (Syndicate)</h4>
                <p><strong>🚫 Block & Freeze Pool</strong></p>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginTop: '0.5rem' }}>Immediate operational alert & fraud investigation.</p>
              </div>
            </div>
          </div>
        </section>

        {/* UX Experience / Protections */}
        <section className="container split-section">
          <div className="section-header">
            <h2>UX Balance: <span className="text-gradient">Protecting Honest Workers</span></h2>
            <p>"Default to worker trust; escalate with dignity."</p>
          </div>
          <div className="split-grid">
            <div className="glass-card">
              <WifiOff className="icon-wrapper" size={32} style={{ color: 'var(--accent-cyan)' }} />
              <h3 style={{ marginBottom: '1rem', fontSize: '1.5rem' }}>Network-Drop Grace Protocol</h3>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>Bad weather degrades network quality. A worker genuinely stranded in a flood zone may experience intermittent connectivity.</p>
              <ul style={{ listStyle: 'none', paddingLeft: 0 }}>
                <li style={{ padding: '0.5rem 0', color: 'var(--text-secondary)' }}><strong style={{ color: 'var(--text-primary)' }}>1.</strong> 20-minute grace buffer on severe alerts</li>
                <li style={{ padding: '0.5rem 0', color: 'var(--text-secondary)' }}><strong style={{ color: 'var(--text-primary)' }}>2.</strong> Immediate provisional 50% payout deployed</li>
                <li style={{ padding: '0.5rem 0', color: 'var(--text-secondary)' }}><strong style={{ color: 'var(--text-primary)' }}>3.</strong> Remainder released upon signal validation</li>
              </ul>
            </div>
            
            <div className="glass-card">
              <CheckCircle className="icon-wrapper" size={32} style={{ color: 'var(--accent-purple)' }} />
              <h3 style={{ marginBottom: '1rem', fontSize: '1.5rem' }}>Soft Verification & Appeals</h3>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>No permanent penalty for a single disputed flag. We request a 1-tap ambient photo for amber-band scores.</p>
              <ul style={{ listStyle: 'none', paddingLeft: 0 }}>
                <li style={{ padding: '0.5rem 0', color: 'var(--text-secondary)' }}><strong style={{ color: 'var(--text-primary)' }}>1.</strong> 1-Tap appeal button resolving within 4 hours</li>
                <li style={{ padding: '0.5rem 0', color: 'var(--text-secondary)' }}><strong style={{ color: 'var(--text-primary)' }}>2.</strong> "Cannot take photo" option avoids penalties</li>
                <li style={{ padding: '0.5rem 0', color: 'var(--text-secondary)' }}><strong style={{ color: 'var(--text-primary)' }}>3.</strong> 10% goodwill credit if rejection overturned</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Business Model & UX */}
        <section className="architecture container" style={{ padding: '2rem 0 6rem 0' }}>
          <div className="split-grid">
            <div className="glass-card" style={{ borderTop: '4px solid var(--accent-purple)' }}>
               <h3 style={{ fontSize: '2rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                 <Briefcase size={28} color="var(--accent-purple)"/> Business Model
               </h3>
               <div style={{ marginBottom: '2rem' }}>
                 <h4 onClick={() => setPremiumModalOpen(true)} style={{ color: 'white', marginBottom: '0.2rem', fontSize: '1.1rem', cursor: 'pointer' }}>Worker Premiums →</h4>
                 <p style={{ color: 'var(--text-secondary)' }}>₹5–₹15/day micro-premium; auto-deducted from earnings.</p>
               </div>
               <div style={{ marginBottom: '2rem' }}>
                 <h4 onClick={() => setPlatformModalOpen(true)} style={{ color: 'white', marginBottom: '0.2rem', fontSize: '1.2rem', cursor: 'pointer' }}>Platform Partnerships →</h4>
                 <p style={{ color: 'var(--text-secondary)' }}>B2B SaaS fee to Swiggy/Zomato/Blinkit for bundled coverage.</p>
               </div>
               <div style={{ marginBottom: '2rem' }}>
                 <h4 onClick={() => setInvestorModalOpen(true)} style={{ color: 'white', marginBottom: '0.2rem', fontSize: '1.2rem', cursor: 'pointer' }}>Unit Economics (Target) →</h4>
                 <p style={{ color: 'var(--text-secondary)' }}>Avg premium: ₹300/mo per worker. Payout frequency: 1.8 events/yr. Avg payout: ₹400/event. Target loss ratio: &lt;65%.</p>
               </div>
            </div>
            
            <div className="glass-card" style={{ borderTop: '4px solid var(--accent-cyan)' }}>
               <h3 style={{ fontSize: '2rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                 <Smartphone size={32} color="var(--accent-cyan)"/> Worker Experience
               </h3>
               <div style={{ paddingBottom: '1.5rem', borderBottom: '1px solid var(--glass-border)', marginBottom: '1.5rem' }}>
                 <h4 onClick={() => openAuth('join')} style={{ color: 'var(--accent-cyan)', cursor: 'pointer' }}>1. Enrollment (3 Mins) →</h4>
                 <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', marginTop: '0.5rem' }}>Download app &rarr; OTP &rarr; Digilocker Aadhaar linking &rarr; UPI handle setup.</p>
               </div>
               <div style={{ paddingBottom: '1.5rem', borderBottom: '1px solid var(--glass-border)', marginBottom: '1.5rem' }}>
                 <h4 onClick={() => setGeofenceModalOpen(true)} style={{ color: 'var(--accent-cyan)', cursor: 'pointer' }}>2. During a Weather Event →</h4>
                 <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', marginTop: '0.5rem' }}>Worker receives notification: <span style={{ color: 'white' }}>"🌧️ Red alert in your zone. Your coverage is active."</span> App shows real-time payout status.</p>
               </div>
               <div>
                 <h4 onClick={() => setPayoutModalOpen(true)} style={{ color: 'var(--accent-cyan)', cursor: 'pointer' }}>3. Payout Notification →</h4>
                 <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', marginTop: '0.5rem' }}>"<span style={{ color: 'white' }}>✅ ₹250 has been credited to your account. Stay safe — GigShield has you covered.</span>"</p>
               </div>
            </div>
          </div>
        </section>

        {/* Team */}
        <section className="team-section container">
          <div className="section-header">
            <h2>The <span className="text-gradient">Loop Troop</span></h2>
            <p>Passionate engineers building India's safety net.</p>
          </div>
          <div className="team-grid">
            <div className="glass-card team-card">
              <div className="avatar">A</div>
              <h3>Ayush Verma</h3>
              <p>Engineer</p>
            </div>
            <div className="glass-card team-card">
              <div className="avatar">R</div>
              <h3>Rohan Daksh</h3>
              <p>Engineer</p>
            </div>
            <div className="glass-card team-card">
              <div className="avatar">A</div>
              <h3>Arjun</h3>
              <p>Engineer</p>
            </div>
            <div className="glass-card team-card">
              <div className="avatar">M</div>
              <h3>Manish Pali</h3>
              <p>Engineer</p>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="cta container">
          <div className="cta-box">
            <div className="cta-content">
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: 'rgba(255,255,255,0.1)', padding: '6px 16px', borderRadius: '20px', fontSize: '0.8rem', fontWeight: 'bold', color: 'white', marginBottom: '1.5rem', border: '1px solid rgba(255,255,255,0.2)' }}>
                🚀 15,000+ Workers Protected Soon
              </div>
              <h2>Because every worker deserves a <span className="text-gradient">safety net.</span></h2>
              <p style={{ color: 'rgba(255,255,255,0.7)', maxWidth: '600px', margin: '0 auto 2.5rem', fontSize: '1.1rem' }}>
                Join the decentralized mutual pool today. Protect your daily earnings from the unpredictability of Indian weather.
              </p>
              <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
                <button 
                  onClick={() => openAuth('join')}
                  className="btn btn-primary" 
                  style={{ padding: '1.2rem 3.5rem', fontSize: '1.2rem', boxShadow: '0 20px 40px -10px rgba(0, 240, 255, 0.5)' }}
                >
                  Join the Network
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <AuthModal isOpen={authModalOpen} initialMode={authMode} onClose={() => setAuthModalOpen(false)} />
      <WorkerPovModal isOpen={workerModalOpen} onClose={() => setWorkerModalOpen(false)} />
      <PremiumDeductModal isOpen={premiumModalOpen} onClose={() => setPremiumModalOpen(false)} />
      <PlatformPartnerModal isOpen={platformModalOpen} onClose={() => setPlatformModalOpen(false)} />
      <InvestorModelModal isOpen={investorModalOpen} onClose={() => setInvestorModalOpen(false)} />
      <PayoutTimelineModal isOpen={payoutModalOpen} onClose={() => setPayoutModalOpen(false)} />
      <GeofenceMapModal isOpen={geofenceModalOpen} onClose={() => setGeofenceModalOpen(false)} />
      <OfflineProtocolModal isOpen={offlineModalOpen} onClose={() => setOfflineModalOpen(false)} />
      <TrustAuditModal isOpen={trustModalOpen} onClose={() => setTrustModalOpen(false)} />
      {user && <UserProfileModal isOpen={profileModalOpen} onClose={() => setProfileModalOpen(false)} userType="worker" />}

      <footer>
        <div className="container">
          <Shield className="logo-icon" size={24} style={{ margin: '0 auto 1rem' }} />
          <p>Built with ❤️ for India's 15 million gig workers.</p>
          <p style={{ marginTop: '0.5rem', opacity: 0.6, fontSize: '0.9rem' }}>&copy; 2026 GigShield Inc. All Rights Reserved.</p>
        </div>
      </footer>
    </>
  );
}

export default App;
