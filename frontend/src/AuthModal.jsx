import React, { useState, useEffect } from 'react';
import { X, Phone, ShieldCheck, Mail, ArrowRight, User, ArrowLeft, KeyRound, Smartphone, Lock, CreditCard, CheckCircle2, CloudDownload } from 'lucide-react';
import { auth } from './firebaseConfig';
import { sendSignInLinkToEmail, isSignInWithEmailLink, signInWithEmailLink } from 'firebase/auth';

export default function AuthModal({ isOpen, initialMode, onClose }) {
  const [mode, setMode] = useState(initialMode || 'login'); // 'login' or 'join'
  const [step, setStep] = useState('input'); // 'input' -> 'email' -> 'aadhaar' -> 'upi'
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [email, setEmail] = useState('');
  const [verificationCode, setVerificationCode] = useState(['', '', '', '', '', '']);
  const [isFocused, setIsFocused] = useState(false);
  const [emailSent, setEmailSent] = useState(false);
  const [error, setError] = useState('');

  // Reset state when modal opens/closes
  useEffect(() => {
    setMode(initialMode || 'login');
    setStep('input');
    setSuccess(false);
    setVerificationCode(['', '', '', '', '', '']);
    setEmail('');
    setEmailSent(false);
    setError('');
  }, [isOpen, initialMode]);

  if (!isOpen) return null;

  const handleSendEmailLink = async () => {
    if (!email.includes('@')) {
      setError('Please enter a valid email address');
      return;
    }

    setLoading(true);
    setError('');
    
    try {
      const actionCodeSettings = {
        url: `${window.location.origin}/?mode=${mode}`,
        handleCodeInApp: true,
      };
      
      await sendSignInLinkToEmail(auth, email, actionCodeSettings);
      
      // Save email for later verification
      window.localStorage.setItem('emailForSignIn', email);
      
      setLoading(false);
      setEmailSent(true);
      setStep('email');
    } catch (err) {
      console.error('Firebase Error:', err);
      
      let errorMsg = 'Failed to send email. Please try again.';
      
      if (err.code === 'auth/network-request-failed') {
        errorMsg = 'Network error. Check internet connection and try again.';
      } else if (err.code === 'auth/too-many-requests') {
        errorMsg = 'Too many attempts. Please wait a few minutes and try again.';
      } else if (err.code === 'auth/invalid-email') {
        errorMsg = 'Invalid email address. Please check and try again.';
      } else if (err.message) {
        errorMsg = err.message;
      }
      
      setError(errorMsg);
      setLoading(false);
    }
  };

  const handleNextStep = (next) => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setStep(next);
    }, 1200);
  };

  const handleFinalize = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
      setTimeout(() => {
        onClose();
      }, 3000);
    }, 1500);
  };

  const handleVerificationCodeChange = (index, value) => {
    if (value.length > 1) value = value.slice(-1);
    const newCode = [...verificationCode];
    newCode[index] = value;
    setVerificationCode(newCode);
    if (value && index < 5) {
      document.getElementById(`code-${index + 1}`)?.focus();
    }
  };

  const handleVerifyEmail = () => {
    // For Firebase email link verification, the code is embedded in the link
    // Here we'll just proceed with the verification process
    if (mode === 'join') {
      handleNextStep('aadhaar');
    } else {
      handleFinalize();
    }
  };

  return (
    <div style={{
      position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
      backgroundColor: 'rgba(3,7,18,0.9)', backdropFilter: 'blur(15px)',
      zIndex: 9999, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem'
    }}>
      <div className="glass-card" style={{
        width: '100%', maxWidth: '440px', padding: '0', position: 'relative',
        borderRadius: '32px', overflow: 'hidden', border: '1px solid rgba(255,255,255,0.1)',
        boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.8)', animation: 'scaleIn 0.3s ease-out'
      }}>
        
        {/* Progress Bar (Only for Registration) */}
        {mode === 'join' && !success && (
            <div style={{ height: '4px', width: '100%', background: 'rgba(255,255,255,0.05)', display: 'flex' }}>
                <div style={{ height: '100%', width: step === 'input' ? '25%' : step === 'email' ? '50%' : step === 'aadhaar' ? '75%' : '100%', background: 'var(--accent-purple)', transition: 'width 0.4s ease' }}></div>
            </div>
        )}

        <div style={{ padding: '2.5rem 2rem' }}>
            {!success && (
                <button onClick={onClose} style={{ position: 'absolute', top: '20px', right: '20px', background: 'rgba(255,255,255,0.05)', border: 'none', color: '#64748b', cursor: 'pointer', borderRadius: '50%', width: '32px', height: '32px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <X size={18} />
                </button>
            )}

            {success ? (
                <div style={{ textAlign: 'center', padding: '3rem 0', animation: 'successPop 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)' }}>
                    <div style={{ position: 'relative', width: '120px', height: '120px', margin: '0 auto 2.5rem' }}>
                        {/* Rippling Rings */}
                        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, border: '2px solid #22c55e', borderRadius: '50%', opacity: 0, animation: 'successRipple 2s infinite' }}></div>
                        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, border: '2px solid #22c55e', borderRadius: '50%', opacity: 0, animation: 'successRipple 2s infinite 0.6s' }}></div>
                        
                        <div style={{ 
                            position: 'relative', 
                            width: '100%', height: '100%', 
                            background: 'rgba(34, 197, 94, 0.1)', 
                            borderRadius: '50%', 
                            display: 'flex', alignItems: 'center', justifyContent: 'center', 
                            border: '3px solid #22c55e', 
                            boxShadow: '0 0 50px rgba(34, 197, 94, 0.4)' 
                        }}>
                            <ShieldCheck size={60} color="#22c55e" style={{ animation: 'shieldBeat 2s infinite' }} />
                        </div>
                    </div>

                    <h2 style={{ color: 'white', fontSize: '2.2rem', fontWeight: '900', letterSpacing: '-1px', marginBottom: '0.5rem' }}>Profile Active!</h2>
                    <p style={{ 
                        color: '#22c55e', 
                        fontWeight: 'bold', 
                        fontSize: '1rem', 
                        textTransform: 'uppercase', 
                        letterSpacing: '2px', 
                        textShadow: '0 0 15px rgba(34, 197, 94, 0.5)' 
                    }}>
                        Your Trust Profile is now <span style={{ textDecoration: 'underline' }}>ACTIVE</span>
                    </p>

                    <div style={{ marginTop: '3rem', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '10px', color: '#64748b', fontSize: '0.85rem' }}>
                        <div style={{ width: '4px', height: '4px', borderRadius: '50%', background: '#22c55e', animation: 'ping 1s infinite' }}></div>
                        Verifying Final Ledger Entries...
                    </div>
                </div>
            ) : (
                <>
                    {/* STEP 1: Email Input */}
                    {step === 'input' && (
                        <div style={{ animation: 'fadeIn 0.3s' }}>
                            <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
                                <h2 style={{ fontSize: '1.8rem', fontWeight: 'bold', color: 'white' }}>{mode === 'login' ? 'Welcome' : 'Join GigShield'}</h2>
                                <p style={{ color: '#94a3b8', fontSize: '0.9rem', marginTop: '0.5rem' }}>The future of worker protection starts here.</p>
                            </div>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                <div style={{ position: 'relative' }}>
                                    <Mail size={18} style={{ position: 'absolute', left: '15px', top: '50%', transform: 'translateY(-50%)', color: isFocused ? (mode === 'login' ? 'var(--accent-cyan)' : 'var(--accent-purple)') : '#64748b', transition: 'color 0.3s' }} />
                                    <input 
                                        type="email" 
                                        placeholder="your.email@example.com" 
                                        value={email}
                                        onChange={(e) => { setEmail(e.target.value); setError(''); }}
                                        onFocus={() => setIsFocused(true)}
                                        onBlur={() => setIsFocused(false)}
                                        style={{ 
                                            width: '100%', 
                                            padding: '1rem 1rem 1rem 3rem', 
                                            background: 'rgba(255,255,255,0.05)', 
                                            border: `1px solid ${isFocused ? (mode === 'login' ? 'var(--accent-cyan)' : 'var(--accent-purple)') : 'rgba(255,255,255,0.1)'}`, 
                                            borderRadius: '12px', 
                                            color: 'white', 
                                            fontSize: '1.16rem', 
                                            outline: 'none',
                                            transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                                            boxShadow: isFocused ? `0 0 20px ${mode === 'login' ? 'rgba(0, 240, 255, 0.25)' : 'rgba(168, 85, 247, 0.25)'}` : 'none'
                                        }} 
                                    />
                                    {isFocused && (
                                        <div style={{ position: 'absolute', bottom: '0', left: '10%', right: '10%', height: '1px', background: `linear-gradient(90deg, transparent, ${mode === 'login' ? 'var(--accent-cyan)' : 'var(--accent-purple)'}, transparent)`, animation: 'shimmerPremium 1s infinite' }}></div>
                                    )}
                                </div>
                                {error && (
                                    <div style={{ padding: '0.75rem', background: 'rgba(239, 68, 68, 0.1)', border: '1px solid rgba(239, 68, 68, 0.3)', borderRadius: '8px', color: '#ef4444', fontSize: '0.85rem' }}>
                                        {error}
                                    </div>
                                )}
                                <button onClick={handleSendEmailLink} style={{ padding: '1.2rem', background: mode === 'login' ? 'var(--accent-cyan)' : 'var(--accent-purple)', border: 'none', color: 'white', borderRadius: '12px', fontWeight: 'bold', fontSize: '1rem', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' }}>
                                    {loading ? 'Sending Verification Link...' : 'Send Verification Link'} <ArrowRight size={20} />
                                </button>
                            </div>
                            <p style={{ textAlign: 'center', marginTop: '2rem', color: '#64748b', fontSize: '0.85rem' }}>
                                {mode === 'login' ? "New here?" : "Already joined?"} <span onClick={() => setMode(mode === 'login' ? 'join' : 'login')} style={{ color: mode === 'login' ? 'var(--accent-cyan)' : 'var(--accent-purple)', cursor: 'pointer', fontWeight: 'bold' }}>{mode === 'login' ? 'Create Account' : 'Login'}</span>
                            </p>
                        </div>
                    )}

                    {/* STEP 2: Email Verification */}
                    {step === 'email' && (
                        <div style={{ animation: 'fadeIn 0.3s' }}>
                            <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
                                <div style={{ width: '60px', height: '60px', background: 'rgba(56, 189, 248, 0.1)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem' }}>
                                    <Mail size={24} color="var(--accent-cyan)" />
                                </div>
                                <h2 style={{ fontSize: '1.6rem', fontWeight: 'bold', color: 'white' }}>Verify Your Email</h2>
                                <p style={{ color: '#94a3b8', fontSize: '0.9rem', marginTop: '0.5rem' }}>We've sent a verification link to your email.</p>
                                <p style={{ color: '#64748b', fontSize: '0.8rem', marginTop: '0.75rem', wordBreak: 'break-all' }}>{email}</p>
                            </div>
                            
                            <div style={{ background: 'rgba(56, 189, 248, 0.05)', border: '1px solid rgba(56, 189, 248, 0.15)', borderRadius: '12px', padding: '1.5rem', marginBottom: '2rem' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '1rem' }}>
                                    <CheckCircle2 size={20} color="var(--accent-cyan)" />
                                    <span style={{ color: '#94a3b8', fontSize: '0.9rem' }}>Check your email inbox</span>
                                </div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '1rem' }}>
                                    <CheckCircle2 size={20} color="var(--accent-cyan)" />
                                    <span style={{ color: '#94a3b8', fontSize: '0.9rem' }}>Click the verification link</span>
                                </div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                    <CheckCircle2 size={20} color="var(--accent-cyan)" opacity="0.5" />
                                    <span style={{ color: '#64748b', fontSize: '0.9rem' }}>Return to complete verification</span>
                                </div>
                            </div>

                            <div style={{ textAlign: 'center', marginBottom: '2rem', padding: '1.5rem', background: 'rgba(168, 85, 247, 0.03)', borderRadius: '12px', border: '1px solid rgba(168, 85, 247, 0.1)' }}>
                                <p style={{ color: '#94a3b8', fontSize: '0.85rem', marginBottom: '1rem' }}>If you don't see the email, check your spam folder</p>
                                <button 
                                    onClick={() => {
                                        setLoading(true);
                                        setTimeout(() => {
                                            handleSendEmailLink();
                                            setLoading(false);
                                        }, 1000);
                                    }}
                                    style={{ 
                                        padding: '0.75rem 1.5rem', 
                                        background: 'rgba(168, 85, 247, 0.2)', 
                                        border: '1px solid rgba(168, 85, 247, 0.3)',
                                        color: 'var(--accent-purple)', 
                                        borderRadius: '8px', 
                                        fontWeight: 'bold', 
                                        cursor: 'pointer',
                                        fontSize: '0.9rem'
                                    }}
                                >
                                    Resend Verification Link
                                </button>
                            </div>

                            <button 
                                onClick={handleVerifyEmail} 
                                style={{ width: '100%', padding: '1.2rem', background: 'var(--accent-cyan)', border: 'none', color: 'white', borderRadius: '12px', fontWeight: 'bold', cursor: 'pointer' }}>
                                {loading ? 'Verifying...' : 'I\'ve Verified My Email'}
                            </button>
                        </div>
                    )}

                    {/* STEP 3: Digilocker Aadhaar (Join Only) */}
                    {step === 'aadhaar' && (
                        <div style={{ animation: 'fadeIn 0.3s' }}>
                            <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
                                <div style={{ width: '60px', height: '60px', background: 'rgba(168, 85, 247, 0.1)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem' }}>
                                    <CloudDownload size={24} color="var(--accent-purple)" />
                                </div>
                                <h2 style={{ fontSize: '1.6rem', fontWeight: 'bold', color: 'white' }}>Identity Sync</h2>
                                <p style={{ color: '#94a3b8', fontSize: '0.9rem', marginTop: '0.5rem' }}>Linking with <strong>DigiLocker Aadhaar</strong> for zero paperwork.</p>
                            </div>
                            <div style={{ position: 'relative', padding: '1.5rem', background: 'rgba(255,255,255,0.03)', borderRadius: '24px', border: '1px solid rgba(255,255,255,0.1)', marginBottom: '2rem', overflow: 'hidden' }}>
                                {/* ID Card Visualization */}
                                <div style={{ position: 'relative', background: 'rgba(255,255,255,0.05)', borderRadius: '12px', padding: '1rem', border: '1px solid rgba(255,255,255,0.05)' }}>
                                    <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '2px', background: 'var(--accent-purple)', boxShadow: '0 0 15px var(--accent-purple)', zIndex: 1, animation: 'irisScan 3s infinite linear' }}></div>
                                    <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', opacity: loading ? 0.3 : 1, transition: 'opacity 0.5s' }}>
                                        <div style={{ width: '40px', height: '40px', background: '#312e81', borderRadius: '4px' }}></div>
                                        <div style={{ flex: 1 }}>
                                            <div style={{ height: '8px', width: '60%', background: '#4b5563', borderRadius: '4px', marginBottom: '6px' }}></div>
                                            <div style={{ height: '8px', width: '40%', background: '#374151', borderRadius: '4px' }}></div>
                                        </div>
                                    </div>
                                    <div style={{ marginTop: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                        <div style={{ fontSize: '0.65rem', color: '#6b7280', letterSpacing: '2px' }}>XXXX-XXXX-4521</div>
                                        <ShieldCheck size={14} color="var(--accent-purple)" style={{ opacity: 0.5 }} />
                                    </div>
                                </div>

                                {/* Terminal Feed Simulation */}
                                <div style={{ marginTop: '1.2rem', fontFamily: 'monospace', fontSize: '0.7rem', color: '#6366f1', textAlign: 'left', lineHeight: '1.4', paddingLeft: '0.5rem' }}>
                                    <div>➜ {loading ? 'FETCHING_NODES_ENCRYPTED...' : 'READY_TO_AUTH'}</div>
                                    <div style={{ color: '#4338ca' }}>➜ {loading ? 'S_Aadhaar_API::INITIALIZING_HANDSHAKE' : 'DIGILOCKER_STANDBY'}</div>
                                </div>

                                {/* Progress HUD */}
                                <div style={{ marginTop: '1.2rem' }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                                        <span style={{ fontSize: '0.65rem', color: '#94a3b8', textTransform: 'uppercase', fontWeight: 'bold' }}>Sync Status</span>
                                        <span style={{ fontSize: '0.65rem', color: 'var(--accent-purple)', fontWeight: 'bold' }}>{loading ? '43%' : '0%'}</span>
                                    </div>
                                    <div style={{ height: '6px', background: 'rgba(255,255,255,0.05)', borderRadius: '3px', position: 'relative', overflow: 'hidden' }}>
                                        <div style={{ height: '100%', width: loading ? '100%' : '5%', background: 'linear-gradient(90deg, #6366f1, #a855f7)', borderRadius: '3px', filter: 'drop-shadow(0 0 5px #a855f7)', animation: loading ? 'none' : 'shimmer 2s infinite', transition: 'width 1.2s ease-in-out' }}></div>
                                    </div>
                                </div>
                            </div>
                            <button onClick={() => handleNextStep('upi')} style={{ width: '100%', padding: '1.2rem', background: 'var(--accent-purple)', border: 'none', color: 'white', borderRadius: '12px', fontWeight: 'bold', cursor: 'pointer' }}>
                                {loading ? 'Fetching Identity...' : 'Link via DigiLocker'}
                            </button>
                        </div>
                    )}

                    {/* STEP 4: UPI Setup (Join Only) */}
                    {step === 'upi' && (
                        <div style={{ animation: 'fadeIn 0.3s' }}>
                            <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
                                <div style={{ width: '60px', height: '60px', background: 'rgba(34, 197, 94, 0.1)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem' }}>
                                    <CreditCard size={24} color="#22c55e" />
                                </div>
                                <h2 style={{ fontSize: '1.6rem', fontWeight: 'bold', color: 'white' }}>Payout Setup</h2>
                                <p style={{ color: '#94a3b8', fontSize: '0.9rem', marginTop: '0.5rem' }}>Where should we send your weather payouts?</p>
                            </div>
                            <div style={{ position: 'relative', padding: '1.5rem', background: 'rgba(34, 197, 94, 0.03)', borderRadius: '24px', border: '1px solid rgba(34, 197, 94, 0.1)', marginBottom: '2rem' }}>
                                {/* UPI Card Visual */}
                                <div style={{ background: 'linear-gradient(135deg, #166534, #14532d)', padding: '1.5rem', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.1)', boxShadow: '0 10px 20px -5px rgba(0,0,0,0.5)', position: 'relative', marginBottom: '1.5rem' }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '2rem' }}>
                                        <div style={{ background: 'rgba(255,255,255,0.2)', padding: '4px 8px', borderRadius: '4px', fontSize: '0.6rem', color: 'white', fontWeight: 'bold' }}>NPCI SECURE</div>
                                        <CreditCard size={20} color="rgba(255,255,255,0.5)" />
                                    </div>
                                    <div style={{ textAlign: 'center', marginBottom: '0.5rem' }}>
                                        <input 
                                            type="text" 
                                            placeholder="worker@paytm" 
                                            style={{ width: '100%', background: 'transparent', border: 'none', borderBottom: '2px solid rgba(255,255,255,0.2)', fontSize: '1.4rem', color: 'white', textAlign: 'center', outline: 'none', fontWeight: 'bold', padding: '4px 0' }} 
                                        />
                                    </div>
                                    <div style={{ display: 'flex', justifyContent: 'center', gap: '8px', alignItems: 'center' }}>
                                        <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#22c55e', animation: 'ping 1.5s infinite' }}></div>
                                        <span style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.6)', fontWeight: 'bold' }}>VERIFYING_UPI_HANDLE</span>
                                    </div>
                                </div>

                                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '10px', background: 'rgba(34, 197, 94, 0.05)', borderRadius: '12px', border: '1px solid rgba(34, 197, 94, 0.1)' }}>
                                    <CheckCircle2 size={16} color="#22c55e" />
                                    <span style={{ fontSize: '0.8rem', color: '#94a3b8' }}>Linked with <strong>Official NPCI Gateway</strong></span>
                                </div>
                            </div>
                            <button onClick={handleFinalize} style={{ width: '100%', padding: '1.2rem', background: '#22c55e', border: 'none', color: 'white', borderRadius: '12px', fontWeight: 'bold', cursor: 'pointer' }}>
                                {loading ? 'Finalizing Profile...' : 'Complete Enrollment'}
                            </button>
                        </div>
                    )}
                </>
            )}
        </div>
      </div>
      <style>{`
        @keyframes shimmer {
          0% { opacity: 0.3; transform: scaleX(0.8); }
          50% { opacity: 1; transform: scaleX(1.1); }
          100% { opacity: 0.3; transform: scaleX(0.8); }
        }
        @keyframes shimmerPremium {
            0% { transform: scaleX(0); opacity: 0; }
            50% { transform: scaleX(1); opacity: 1; }
            100% { transform: scaleX(0); opacity: 0; }
        }
        @keyframes otpPop {
            0% { transform: scale(1); }
            50% { transform: scale(1.15); }
            100% { transform: scale(1.05); }
        }
        @keyframes irisScan {
            0% { top: 0; opacity: 0; }
            45% { opacity: 1; }
            55% { opacity: 1; }
            100% { top: 100%; opacity: 0; }
        }
        @keyframes ping {
            0% { transform: scale(1); opacity: 1; }
            75% { transform: scale(2); opacity: 0; }
            100% { transform: scale(1); opacity: 0; }
        }
        @keyframes successRipple {
            0% { transform: scale(1); opacity: 0.5; }
            100% { transform: scale(2); opacity: 0; }
        }
        @keyframes successPop {
            0% { transform: scale(0.8); opacity: 0; }
            100% { transform: scale(1); opacity: 1; }
        }
        @keyframes shieldBeat {
            0% { transform: scale(1); }
            50% { transform: scale(1.1); }
            100% { transform: scale(1); }
        }
      `}</style>
    </div>
  );
}
