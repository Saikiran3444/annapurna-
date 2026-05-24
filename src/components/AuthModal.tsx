import React, { useState, useEffect } from 'react';
import { 
  ShieldCheck, Mail, Phone, Lock, User as UserIcon, 
  AlertCircle, X, ShieldAlert, Sparkles, CheckCircle, 
  ArrowRight, Key, RefreshCw, UserPlus, Smartphone
} from 'lucide-react';
import { Language, UserSession } from '../types';

interface AuthModalProps {
  language: Language;
  isOpen: boolean;
  onClose: () => void;
  onLoginSuccess: (session: UserSession) => void;
}

interface SavedUser {
  userId: string;
  mobile: string;
  password: string;
  email: string;
  type: 'customer' | 'admin';
}

export default function AuthModal({ language, isOpen, onClose, onLoginSuccess }: AuthModalProps) {
  const [activeType, setActiveType] = useState<'customer' | 'admin'>('customer');
  const [authMode, setAuthMode] = useState<'signin' | 'signup'>('signin');
  
  // Primary Form Fields
  const [userId, setUserId] = useState('');
  const [mobile, setMobile] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(true);
  
  // State for system messages
  const [error, setError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  
  // Dynamic User Memory Database (persisted in LocalStorage)
  const [registeredUsers, setRegisteredUsers] = useState<SavedUser[]>([]);

  // OTP Verification Step States
  // Supports Customer Mobile verification & Admin Dual-Factor (Mobile & Email) verification
  const [verificationStep, setVerificationStep] = useState<'none' | 'customer_mobile' | 'admin_2fa'>('none');
  const [generatedMobileOtp, setGeneratedMobileOtp] = useState<string>('');
  const [generatedEmailOtp, setGeneratedEmailOtp] = useState<string>('');
  const [userMobileOtpInput, setUserMobileOtpInput] = useState('');
  const [userEmailOtpInput, setUserEmailOtpInput] = useState('');
  const [otpTimer, setOtpTimer] = useState(0);

  // Buffer holding details while waiting for security OTP verification
  const [pendingUserSession, setPendingUserSession] = useState<SavedUser | null>(null);

  // Load database from LocalStorage
  useEffect(() => {
    const defaultAccounts: SavedUser[] = [
      {
        userId: 'cust123',
        mobile: '9848022334',
        password: 'customerpass',
        email: 'customer@annapurna.org',
        type: 'customer'
      },
      {
        userId: 'admin77',
        mobile: '9999999999',
        password: 'secureadmin',
        email: 'admin@annapurna.org',
        type: 'admin'
      }
    ];

    try {
      const saved = localStorage.getItem('annapurna_registered_users');
      if (saved) {
        setRegisteredUsers(JSON.parse(saved));
      } else {
        localStorage.setItem('annapurna_registered_users', JSON.stringify(defaultAccounts));
        setRegisteredUsers(defaultAccounts);
      }
    } catch (e) {
      setRegisteredUsers(defaultAccounts);
    }
  }, [isOpen]);

  // Resend OTP countdown timer
  useEffect(() => {
    let timerRef: any;
    if (otpTimer > 0) {
      timerRef = setInterval(() => {
        setOtpTimer(prev => prev - 1);
      }, 1000);
    }
    return () => clearInterval(timerRef);
  }, [otpTimer]);

  // Auto-fill convenience triggers
  const handleLoadDemoCreds = (type: 'customer' | 'admin') => {
    setError(null);
    setSuccessMsg(null);
    setAuthMode('signin');
    if (type === 'customer') {
      setUserId('cust123');
      setMobile('9848022334');
      setPassword('customerpass');
    } else {
      setUserId('admin77');
      setMobile('9999999999');
      setPassword('secureadmin');
    }
  };

  if (!isOpen) return null;

  // Bilingual UI Dictionary
  const t = {
    en: {
      title: authMode === 'signin' ? 'Sign In to Annapurna' : 'Register Annapurna Account',
      subtitle: 'Sourced with absolute clean-food confidence.',
      customerTab: 'Customer Role',
      adminTab: 'Admin Gateway',
      userIdPlaceholder: 'Pick a unique User ID (e.g. cust123)',
      mobilePlaceholder: 'Enter 10-digit mobile number',
      emailPlaceholder: 'Enter email address for critical alerts',
      passwordPlaceholder: 'Choose safety password',
      confirmPasswordPlaceholder: 'Re-type safety password',
      userIdLabel: 'User ID / Username',
      mobileLabel: 'Mobile Number',
      emailLabel: 'Email Address',
      passwordLabel: 'Secret Password',
      confirmPasswordLabel: 'Confirm Password',
      remember: 'Remember my credentials',
      signinBtn: 'Step 1: Verify & Dispatch OTP',
      signupBtn: 'Verify Mobile with OTP to Register',
      demoCredTitle: '💡 QUICK DEMO OR TEST ACCOUNTS:',
      customerDemo: 'Customer: ID = cust123, Mobile = 9848022334, Pass = customerpass',
      adminDemo: 'Admin: ID = admin77, Mobile = 9999999999, Pass = secureadmin',
      errorFill: 'Please enter a valid User ID, 10-digit mobile number, and password.',
      errorInvalid: 'Invalid Credentials! If you don\'t have an account, switch to "Register / Sign Up" below.',
      errorConfirmPass: 'Passwords do not match. Please verify.',
      errorUserExists: 'This User ID is already taken. Choose a different unique ID!',
      errorMobileExists: 'This mobile number is already registered under another account.',
      errorEmailRequiredForAdmin: 'Admins MUST provide a valid email address for two-factor verification OTPs.',
      registerSuccess: '🎉 Account verified and registered successfully! Signing you in...',
      
      toggleToSignup: 'New to Annapurna? Register / Sign Up',
      toggleToSignin: 'Already have an account? Sign In / Login',
      autofillBtn: 'AUTOFILL',

      // OTP Verification Screen
      otpHeader: 'Security Code Verification',
      otpMobileSent: '📬 SMS DISPATCHED! A 6-digit verification code has been generated and sent to',
      otpEmailSent: '📧 SECURE EMAIL SENT! 2-factor authorization code has been dispatched to',
      simulatedSms: '📱 SIMULATED SMS RECEIVED AT +91 ',
      simulatedEmail: '📥 SECURITY OTP EMAIL AT ',
      mobileOtpLabel: 'Enter 6-Digit Mobile OTP PIN',
      emailOtpLabel: 'Enter 6-Digit Email OTP PIN',
      otpMismatch: 'Incorrect verification code. Please check and try again.',
      otpLengthError: 'Code must be exactly 6 digits.',
      verifySubmitBtn: 'Confirm & Verify Code',
      resendLabel: 'Resend Codes in {{seconds}}s',
      resendTrigger: 'Resend OTP to Mobile',
      backToLogin: 'Back to Sign In Form',
      authSuccess: 'Secure Session Verified! Opening console...',
      changeTabHelp: 'Changing roles resets local inputs.'
    },
    te: {
      title: authMode === 'signin' ? 'అన్నపూర్ణ ఖాతా లోగిన్' : 'అన్నపూర్ణ నూతన ఖాతా నమోదు',
      subtitle: 'రసాయన రహిత నమ్మకమైన తాజా నిత్యావసర విక్రయం.',
      customerTab: 'వినియోగదారుల ఖాతా',
      adminTab: 'అడ్మిన్ నియంత్రణ ద్వారం',
      userIdPlaceholder: 'యూజర్ ఐడీ ఎంచుకోండి (ఉదా: cust123)',
      mobilePlaceholder: 'మీ 10 అంకెల మొబైల్ నంబర్',
      emailPlaceholder: 'మీ ఇమెయిల్ చిరునామాను టైప్ చేయండి',
      passwordPlaceholder: 'రహస్య సురక్షిత పాస్‌వర్డ్',
      confirmPasswordPlaceholder: 'పాస్ వర్డ్ ని మరొకసారి టైప్ చేయండి',
      userIdLabel: 'యూజర్ ఐడీ / యూజర్‌నేమ్',
      mobileLabel: 'మొబైల్ నంబర్',
      emailLabel: 'ఈమెయిల్ చిరునామా',
      passwordLabel: 'రహస్య పాస్‌వర్డ్',
      confirmPasswordLabel: 'పాస్‌వర్డ్ ధృవీకరణ',
      remember: 'నన్ను గుర్తుంచుకో',
      signinBtn: 'మొదటి దశ: ధృవీకరించి OTP పంపండి',
      signupBtn: 'మొబైల్ OTP తో రిజిస్టర్ చేయండి',
      demoCredTitle: '💡 సులభమైన డెమో లోగిన్ విలువలు:',
      customerDemo: 'కస్టమర్: ID = cust123, మొబైల్ = 9848022334, ప్యాస్ = customerpass',
      adminDemo: 'అడ్మిన్: ID = admin77, మొబైల్ = 9999999999, పాస్‌వర్డ్ = secureadmin',
      errorFill: 'దయచేసి సరైన యూజర్ ఐడీ, 10 అంకెల మొబైల్ నంబర్ మరియు పాస్ వర్డ్ నమోదు చేయండి.',
      errorInvalid: 'తప్పుడు యూజర్ ఐడీ లేదా పాస్‌వర్డ్! నూతన ఖాతాను సృష్టించుకోవటానికి పైన ఉన్న "రిజిస్టర్" క్లిక్ చేయండి.',
      errorConfirmPass: 'రెండు పాస్‌వర్డ్‌లు వేరుగా ఉన్నాయి. దయచేసి తనిఖీ చేయండి.',
      errorUserExists: 'ఈ యూజర్ ఐడీ ఇప్పటికే తీసుకోబడింది. దయచేసి మరొకటి ఎంచుకోండి!',
      errorMobileExists: 'ఈ మొబైల్ నంబర్ ఇప్పటికే మరొక ఖాతాతో నమోదు చేయబడింది.',
      errorEmailRequiredForAdmin: 'అడ్మిన్‌ల కొరకు ఈమెయిల్ ఖచ్చితంగా అవసరం (భద్రతా ఒటిపి కొరకు).',
      registerSuccess: '🎉 నమోదు విజయవంతమైంది! సిస్టమ్ లోగిన్ అవుతోంది...',
      
      toggleToSignup: 'ఖాతా లేదా? ఇప్పుడే రిజిస్టర్ చేసుకోండి',
      toggleToSignin: 'ఇప్పటికే ఖాతా ఉందా? లోగిన్ అవ్వండి',
      autofillBtn: 'ఆటోఫిల్',

      // OTP Verification Screen
      otpHeader: 'సెక్యూరిటీ పిన్ ధృవీకరణ',
      otpMobileSent: '📬 SMS పంపబడింది! 6 అంకెల ధృవీకరణ కోడ్ విజయవంతంగా పంపబడిన మొబైల్',
      otpEmailSent: '📧 ఇమెయిల్ పంపబడింది! 2-దశల భద్రతా కోడ్ పంపబడిన ఇమెయిల్',
      simulatedSms: '📱 మొబైల్ SMS కి పంపబడిన డెమో OTP: ',
      simulatedEmail: '📥 ఇమెయిల్ కి పంపబడిన డెమో OTP: ',
      mobileOtpLabel: 'మొబైల్ OTP నమోదు చేయండి',
      emailOtpLabel: 'ఇమెయిల్ OTP నమోదు చేయండి',
      otpMismatch: 'తప్పుడు ధృవీకరణ కోడ్. దయచేసి మళ్ళీ ప్రయత్నించండి.',
      otpLengthError: 'కోడ్ ఖచ్చితంగా 6 అంకెలు ఉండాలి.',
      verifySubmitBtn: 'కోడ్‌ను ధృవీకరించండి',
      resendLabel: '{{seconds}} సెకన్లలో తిరిగి పంపవచ్చు',
      resendTrigger: 'మొబైల్ కు OTP ని తిరిగి పంపండి',
      backToLogin: 'లాగిన్ పేజీకి వెళ్ళండి',
      authSuccess: 'రక్షణ ధృవీకరణ విజయవంతమైంది! వ్యవస్థలు తెరవబడుతున్నాయి...',
      changeTabHelp: 'వినియోగదారు రకం మారితే ఖాతా వివరాలు రీసెట్ అవుతాయి.'
    }
  }[language];

  // Helper code to handle triggering OTP dispatch
  const handleTriggerOtpDispatch = (recipientMobile: string, recipientEmail: string, isAdmin: boolean) => {
    // Generate secure 6-digit codes
    const mobCode = (Math.floor(Math.random() * 900000) + 100000).toString();
    setGeneratedMobileOtp(mobCode);
    
    if (isAdmin) {
      const emCode = (Math.floor(Math.random() * 900000) + 100000).toString();
      setGeneratedEmailOtp(emCode);
      setVerificationStep('admin_2fa');
    } else {
      setGeneratedEmailOtp('');
      setVerificationStep('customer_mobile');
    }

    setOtpTimer(30);
    setUserMobileOtpInput('');
    setUserEmailOtpInput('');
  };

  // Step 1: Handle submit of either Login or Sign Up
  const handlePrimaryAuthSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccessMsg(null);

    // Initial fields validation
    if (!userId.trim() || mobile.length !== 10 || !password.trim()) {
      setError(t.errorFill);
      return;
    }

    // 1. SIGN UP DISPATCH FLOW
    if (authMode === 'signup') {
      if (activeType === 'admin' && !email.trim()) {
        setError(t.errorEmailRequiredForAdmin);
        return;
      }

      if (password !== confirmPassword) {
        setError(t.errorConfirmPass);
        return;
      }

      // Check if User ID forms collision
      const takenUser = registeredUsers.some(
        u => u.userId.toLowerCase() === userId.trim().toLowerCase() && u.type === activeType
      );
      if (takenUser) {
        setError(t.errorUserExists);
        return;
      }

      // Check if phone is already taken
      const takenPhone = registeredUsers.some(u => u.mobile === mobile && u.type === activeType);
      if (takenPhone) {
        setError(t.errorMobileExists);
        return;
      }

      // Buffer details temporarily
      const registerPayload: SavedUser = {
        userId: userId.trim(),
        mobile,
        password,
        email: email.trim() || `${userId}@annapurna.org`,
        type: activeType
      };

      setPendingUserSession(registerPayload);
      handleTriggerOtpDispatch(mobile, registerPayload.email, activeType === 'admin');

    } 
    // 2. SIGN IN DISPATCH FLOW
    else {
      // Look for credentials matches
      const matched = registeredUsers.find(
        u => u.userId.toLowerCase() === userId.trim().toLowerCase() && 
             u.mobile === mobile && 
             u.password === password &&
             u.type === activeType
      );

      if (matched) {
        setPendingUserSession(matched);
        handleTriggerOtpDispatch(mobile, matched.email, activeType === 'admin');
      } else {
        setError(t.errorInvalid);
      }
    }
  };

  // Step 2: Handle verifying the OTP inputs (sent to mobile / email)
  const handleVerifyOtpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    // Assert correct lengths
    if (userMobileOtpInput.trim().length !== 6) {
      setError(t.otpLengthError);
      return;
    }

    // Checks for Customer OTP flow
    if (verificationStep === 'customer_mobile') {
      if (userMobileOtpInput.trim() === generatedMobileOtp) {
        finalizeAuthentication();
      } else {
        setError(t.otpMismatch);
      }
    } 
    // Checks for Admin 2-Factor OTP flow
    else if (verificationStep === 'admin_2fa') {
      if (userEmailOtpInput.trim().length !== 6) {
        setError(t.otpLengthError);
        return;
      }

      if (userMobileOtpInput.trim() === generatedMobileOtp && userEmailOtpInput.trim() === generatedEmailOtp) {
        finalizeAuthentication();
      } else {
        setError(t.otpMismatch);
      }
    }
  };

  // Common finalize credentials function
  const finalizeAuthentication = () => {
    if (!pendingUserSession) return;

    setSuccessMsg(t.authSuccess);

    // Save user if we are coming from registration flow
    if (authMode === 'signup') {
      const updatedList = [...registeredUsers, pendingUserSession];
      try {
        localStorage.setItem('annapurna_registered_users', JSON.stringify(updatedList));
        setRegisteredUsers(updatedList);
      } catch (err) {
        console.error(err);
      }
    }

    // Login straight
    setTimeout(() => {
      onLoginSuccess({
        type: pendingUserSession.type,
        userId: pendingUserSession.userId,
        mobile: pendingUserSession.mobile,
        email: pendingUserSession.email
      });
      
      // Clean up local modal inputs state variables
      setVerificationStep('none');
      setPendingUserSession(null);
      setGeneratedMobileOtp('');
      setGeneratedEmailOtp('');
      setUserMobileOtpInput('');
      setUserEmailOtpInput('');
      setError(null);
      setSuccessMsg(null);
      onClose();
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-900/60 backdrop-blur-sm animate-fadeIn">
      <div 
        className="bg-white w-full max-w-md rounded-3xl overflow-hidden border border-stone-200 hover:border-emerald-600/80 transition-all duration-300 shadow-2xl relative flex flex-col justify-between"
        onClick={(e) => e.stopPropagation()}
        id="blinkit-auth-modal"
      >
        {/* Banner Top Ribbon Head */}
        <div className="bg-amber-500 text-stone-950 px-6 py-4 flex items-center justify-between relative shadow-sm shrink-0">
          <div>
            <div className="flex items-center gap-1.5">
              <span className="bg-stone-950 text-[#FFF200] text-[9px] font-black px-1.5 py-0.5 rounded font-mono uppercase tracking-wide">
                {activeType === 'admin' ? 'SECURE CO' : 'CLIENT'}
              </span>
              <h3 className="font-sans font-black text-sm uppercase tracking-wide flex items-center gap-1.5">
                {verificationStep !== 'none' ? <Smartphone className="w-4 h-4 text-stone-950" /> : <ShieldCheck className="w-4 h-4 text-stone-950" />}
                {verificationStep !== 'none' ? t.otpHeader : t.title}
              </h3>
            </div>
            <p className="text-[10px] opacity-90 font-medium mt-1">{t.subtitle}</p>
          </div>
          
          <button 
            type="button"
            onClick={onClose}
            className="p-1 rounded-full bg-stone-900/10 hover:bg-stone-900/20 text-stone-950 transition cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Inner Main Content Area */}
        <div className="p-6 overflow-y-auto max-h-[72vh] space-y-4">
          
          {/* Active Error & Success Messages Box */}
          {error && (
            <div className="bg-rose-50 border border-rose-200 text-rose-700 rounded-xl p-3 flex items-start gap-2.5 text-xs font-semibold animate-shake">
              <AlertCircle className="w-4 h-4 shrink-0 text-rose-500 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          {successMsg && (
            <div className="bg-emerald-50 border border-emerald-300 text-emerald-850 rounded-xl p-3 flex items-start gap-2.5 text-xs font-black animate-fadeIn">
              <CheckCircle className="w-4 h-4 shrink-0 text-emerald-500 mt-0.5" />
              <span>{successMsg}</span>
            </div>
          )}

          {/* VIEW A: VERIFIED OTP ENTRY SCREEN (CUSTOMER OR ADMIN TWO-FACTOR) */}
          {verificationStep !== 'none' ? (
            <div className="space-y-4 animate-fadeIn">
              
              {/* Recipient Details & Dispatch Explanation */}
              <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-4 space-y-2 text-stone-800">
                <div className="flex items-center gap-1.5 text-emerald-950 font-black text-xs uppercase tracking-wide">
                  <Smartphone className="w-4 h-4 text-emerald-600 animate-pulse" />
                  <span>{language === 'en' ? 'Verifying Mobile OTP Link' : 'మొబైల్ OTP పిన్ వెరిఫికేషన్'}</span>
                </div>
                
                <p className="text-[11px] text-stone-600 leading-relaxed font-semibold">
                  {t.otpMobileSent} <strong className="text-emerald-800 font-bold block mt-0.5">+91 {mobile}</strong>
                </p>

                {verificationStep === 'admin_2fa' && (
                  <div className="pt-2 border-t border-dashed border-emerald-150 text-[11px] text-stone-600 space-y-1">
                    <p className="font-semibold text-stone-505">
                      {t.otpEmailSent} <strong className="text-emerald-800 font-bold block mt-0.5">{pendingUserSession?.email}</strong>
                    </p>
                  </div>
                )}
              </div>

              {/* LIVE SIMULATED DEVICE CARRIERS SIMULATION NOTIFICATION SCREEN */}
              <div className="space-y-2">
                <div className="bg-stone-950 text-[#FFF200] border-2 border-stone-800 p-3 rounded-2xl flex items-start gap-2 animate-bounce shadow-md">
                  <span className="text-sm shrink-0 mt-0.5">💬</span>
                  <div className="font-mono text-[10px] text-stone-100 flex-1 leading-normal">
                    <div className="text-[#FFF200] font-black text-[9px] uppercase tracking-wide flex items-center gap-1">
                      <span>SMS INTERCEPT</span>
                      <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-ping"></span>
                    </div>
                    <span>{t.simulatedSms}</span>
                    <strong className="text-white font-bold block mt-0.5">
                      +91 {mobile}
                    </strong>
                    <div className="mt-1 flex items-center">
                      <span className="bg-[#FFF200] text-stone-950 px-2 py-0.5 rounded font-black text-[12px] select-all tracking-widest animate-pulse">
                        {generatedMobileOtp}
                      </span>
                    </div>
                  </div>
                </div>

                {verificationStep === 'admin_2fa' && (
                  <div className="bg-stone-900 text-emerald-400 border border-stone-850 p-3 rounded-2xl flex items-start gap-2 shadow-sm">
                    <span className="text-sm shrink-0 mt-0.5">📩</span>
                    <div className="font-mono text-[10px] text-stone-100 flex-1 leading-normal">
                      <div className="text-emerald-400 font-black text-[9px] uppercase tracking-wide">
                        EMAIL INTERCEPT G-GATE
                      </div>
                      <span>{t.simulatedEmail}</span>
                      <strong className="text-white font-bold block mt-0.5">
                        {pendingUserSession?.email}
                      </strong>
                      <div className="mt-1 flex items-center">
                        <span className="bg-emerald-500 text-stone-950 px-2 py-0.5 rounded font-black text-[12px] select-all tracking-widest animate-pulse">
                          {generatedEmailOtp}
                        </span>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Verification form submission */}
              <form onSubmit={handleVerifyOtpSubmit} className="space-y-4">
                
                {/* 1. Mobile OTP Field */}
                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase text-stone-500 tracking-wider block">
                    {t.mobileOtpLabel}
                  </label>
                  <input
                    type="text"
                    required
                    maxLength={6}
                    value={userMobileOtpInput}
                    onChange={(e) => setUserMobileOtpInput(e.target.value.replace(/\D/g, ''))}
                    placeholder="e.g. 102938"
                    className="w-full text-center bg-stone-50 border-2 border-stone-200 focus:border-emerald-600 focus:bg-white text-lg font-mono font-bold tracking-widest rounded-xl py-2.5 placeholder-stone-300 focus:outline-none transition-all"
                  />
                </div>

                {/* 2. Email OTP Field (Shown for Admin Two-Factor) */}
                {verificationStep === 'admin_2fa' && (
                  <div className="space-y-1 animate-fadeIn">
                    <label className="text-[10px] font-black uppercase text-stone-550 tracking-wider block">
                      {t.emailOtpLabel}
                    </label>
                    <input
                      type="text"
                      required
                      maxLength={6}
                      value={userEmailOtpInput}
                      onChange={(e) => setUserEmailOtpInput(e.target.value.replace(/\D/g, ''))}
                      placeholder="e.g. 583921"
                      className="w-full text-center bg-stone-50 border-2 border-stone-250 focus:border-amber-500 focus:bg-white text-lg font-mono font-bold tracking-widest rounded-xl py-2.5 placeholder-stone-300 focus:outline-none transition-all"
                    />
                  </div>
                )}

                {/* Resend and back triggers */}
                <div className="flex items-center justify-between gap-4 text-xs font-bold pt-1">
                  <button
                    type="button"
                    disabled={otpTimer > 0}
                    onClick={() => handleTriggerOtpDispatch(mobile, pendingUserSession?.email || '', activeType === 'admin')}
                    className="text-emerald-700 hover:text-emerald-800 disabled:text-stone-400 flex items-center gap-1 cursor-pointer transition select-none font-bold"
                  >
                    <RefreshCw className={`w-3.5 h-3.5 ${otpTimer > 0 ? 'animate-spin' : ''}`} />
                    <span>
                      {otpTimer > 0 
                        ? t.resendLabel.replace('{{seconds}}', otpTimer.toString())
                        : t.resendTrigger
                      }
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setVerificationStep('none');
                      setGeneratedMobileOtp('');
                      setGeneratedEmailOtp('');
                      setError(null);
                    }}
                    className="text-stone-500 hover:text-stone-700 select-none cursor-pointer"
                  >
                    {t.backToLogin}
                  </button>
                </div>

                <button
                  type="submit"
                  className="w-full bg-stone-950 hover:bg-stone-900 text-white font-black text-xs py-3.5 rounded-xl flex items-center justify-center gap-2 shadow-sm transition active:scale-95 cursor-pointer uppercase"
                >
                  <ShieldCheck className="w-4 h-4 text-amber-500" />
                  <span>{t.verifySubmitBtn}</span>
                </button>
              </form>

            </div>
          ) : (
            
            /* VIEW B: PRIMARY SIGN-IN / ACCOUNT CREATION FORM */
            <div className="space-y-4">
              
              {/* Optional Segment Tabs Selector */}
              <div className="grid grid-cols-2 gap-1 bg-stone-100 p-1 rounded-xl shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    setActiveType('customer');
                    setError(null);
                    setSuccessMsg(null);
                  }}
                  className={`py-2 px-3 text-xs font-black rounded-lg transition-all cursor-pointer ${activeType === 'customer' ? 'bg-white text-emerald-700 shadow-xs' : 'text-stone-500 hover:text-stone-800'}`}
                >
                  {t.customerTab}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setActiveType('admin');
                    setError(null);
                    setSuccessMsg(null);
                  }}
                  className={`py-2 px-3 text-xs font-black rounded-lg transition-all cursor-pointer ${activeType === 'admin' ? 'bg-emerald-600 text-white shadow-xs' : 'text-stone-500 hover:text-stone-800'}`}
                >
                  <span className="flex items-center justify-center gap-1.5">
                    <ShieldAlert className="w-3.5 h-3.5" />
                    {t.adminTab}
                  </span>
                </button>
              </div>

              {/* Login/Signup Input fields */}
              <form onSubmit={handlePrimaryAuthSubmit} className="space-y-3.5">
                
                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase text-stone-500 tracking-wider block flex items-center justify-between">
                    <span>{t.userIdLabel}</span>
                    <span className="text-[8px] text-stone-400 font-bold lowercase">({language === 'en' ? 'required' : 'అవసరం'})</span>
                  </label>
                  <div className="relative">
                    <UserIcon className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      required
                      value={userId}
                      onChange={(e) => setUserId(e.target.value)}
                      placeholder={t.userIdPlaceholder}
                      className="w-full bg-stone-50 border border-stone-200 focus:border-emerald-600 focus:bg-white text-xs font-semibold rounded-xl pl-10 pr-4 py-2.5 placeholder-stone-400 focus:outline-none transition-all"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase text-stone-500 tracking-wider block flex items-center justify-between">
                    <span>{t.mobileLabel}</span>
                    <span className="text-[8px] text-stone-400 font-bold lowercase">(10 {language === 'en' ? 'digits' : 'అంకెలు'})</span>
                  </label>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="tel"
                      required
                      maxLength={10}
                      value={mobile}
                      onChange={(e) => setMobile(e.target.value.replace(/\D/g, ''))}
                      placeholder={t.mobilePlaceholder}
                      className="w-full bg-stone-50 border border-stone-200 focus:border-emerald-600 focus:bg-white text-xs font-semibold rounded-xl pl-10 pr-4 py-2.5 placeholder-stone-400 focus:outline-none transition-all"
                    />
                  </div>
                </div>

                {authMode === 'signup' && (
                  <div className="space-y-1 animate-fadeIn">
                    <label className="text-[10px] font-black uppercase text-stone-500 tracking-wider block flex items-center justify-between">
                      <span>{t.emailLabel}</span>
                      <span className="text-[8px] text-stone-400 font-bold lowercase">
                        {activeType === 'admin' ? (language === 'en' ? 'essential' : 'తప్పనిసరి') : (language === 'en' ? 'optional' : 'ఐచ్ఛికం')}
                      </span>
                    </label>
                    <div className="relative">
                      <Mail className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="email"
                        required={activeType === 'admin'}
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder={t.emailPlaceholder}
                        className="w-full bg-stone-50 border border-stone-200 focus:border-emerald-600 focus:bg-white text-xs font-semibold rounded-xl pl-10 pr-4 py-2.5 placeholder-stone-400 focus:outline-none transition-all"
                      />
                    </div>
                  </div>
                )}

                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase text-stone-500 tracking-wider block">
                    {t.passwordLabel}
                  </label>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="password"
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder={t.passwordPlaceholder}
                      className="w-full bg-stone-50 border border-stone-200 focus:border-emerald-600 focus:bg-white text-xs font-semibold rounded-xl pl-10 pr-4 py-2.5 placeholder-stone-450 focus:outline-none transition-all"
                    />
                  </div>
                </div>

                {authMode === 'signup' && (
                  <div className="space-y-1 animate-fadeIn">
                    <label className="text-[10px] font-black uppercase text-rose-600 tracking-wider block">
                      {t.confirmPasswordLabel}
                    </label>
                    <div className="relative">
                      <Lock className="w-4 h-4 text-rose-400 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="password"
                        required
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        placeholder={t.confirmPasswordPlaceholder}
                        className="w-full bg-stone-50 border-rose-200 border focus:border-rose-500 text-xs font-semibold rounded-xl pl-10 pr-4 py-2.5 placeholder-stone-300 focus:outline-none transition-all"
                      />
                    </div>
                  </div>
                )}

                {authMode === 'signin' && (
                  <div className="flex items-center justify-between pt-1 text-[10px] font-semibold text-stone-500">
                    <label className="flex items-center gap-1 cursor-pointer select-none">
                      <input
                        type="checkbox"
                        checked={rememberMe}
                        onChange={(e) => setRememberMe(e.target.checked)}
                        className="rounded border-stone-300 text-emerald-600 focus:ring-0"
                      />
                      <span>{t.remember}</span>
                    </label>
                  </div>
                )}

                {/* Confirm Action Button */}
                <button
                  type="submit"
                  className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs py-3 rounded-xl flex items-center justify-center gap-1.5 shadow-sm hover:shadow transition duration-200 cursor-pointer active:scale-95"
                >
                  <span>{authMode === 'signin' ? t.signinBtn : t.signupBtn}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                {/* Toggle to other signup option */}
                <div className="pt-2 border-t border-dashed border-stone-200 text-center">
                  <button
                    type="button"
                    onClick={() => {
                      setAuthMode(authMode === 'signin' ? 'signup' : 'signin');
                      setError(null);
                      setSuccessMsg(null);
                    }}
                    className="text-xs text-emerald-700 hover:text-emerald-900 font-extrabold text-center underline cursor-pointer hover:neon-light transition"
                  >
                    {authMode === 'signin' ? t.toggleToSignup : t.toggleToSignin}
                  </button>
                </div>

              </form>

              {/* DEMO ACCOUNTS HELP GUIDE BOX */}
              <div className="bg-stone-50 rounded-2xl p-4 border border-stone-150 space-y-2 text-stone-550 select-none shrink-0">
                <div className="flex items-center gap-1.5 font-bold text-[10px] uppercase text-stone-600 tracking-wide">
                  <Sparkles className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                  <span>{t.demoCredTitle}</span>
                </div>
                
                <div className="space-y-1.5 text-[9px] font-mono leading-relaxed">
                  <button 
                    type="button"
                    onClick={() => handleLoadDemoCreds('customer')}
                    className="w-full text-left bg-white hover:bg-emerald-50 border p-2 rounded-lg text-emerald-800 font-semibold cursor-pointer transition flex items-center justify-between group active:scale-98"
                  >
                    <span>{t.customerDemo}</span>
                    <span className="text-[8px] bg-emerald-100 text-emerald-700 px-1.5 py-0.5 rounded font-black shrink-0 ml-1 group-hover:scale-105 uppercase">
                      {t.autofillBtn}
                    </span>
                  </button>

                  <button 
                    type="button"
                    onClick={() => handleLoadDemoCreds('admin')}
                    className="w-full text-left bg-white hover:bg-amber-50 border p-2 rounded-lg text-stone-700 font-semibold cursor-pointer transition flex items-center justify-between group active:scale-98"
                  >
                    <span>{t.adminDemo}</span>
                    <span className="text-[8px] bg-amber-100 text-stone-600 px-1.5 py-0.5 rounded font-black shrink-0 ml-1 group-hover:scale-105 uppercase">
                      {t.autofillBtn}
                    </span>
                  </button>
                </div>
                
                <p className="text-[9px] text-stone-450 italic font-medium leading-tight">
                  {t.changeTabHelp}
                </p>
              </div>

            </div>
          )}

        </div>

        {/* Modal Decorative System Footer */}
        <div className="bg-stone-50 px-6 py-2.5 border-t text-[10px] text-stone-400 font-mono text-center shrink-0">
          <span>{language === 'en' ? 'Annapurna Verification Server v2.4-OTP' : 'అన్నపూర్ణ ధృవీకరణ సర్వర్ v2.4-OTP'}</span>
        </div>
      </div>
    </div>
  );
}
