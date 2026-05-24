import { useState, useEffect } from 'react';
import { X, User, Bell, BellOff, Settings, ShieldCheck, Mail, Smartphone, Sparkles, CheckCircle2, AlertCircle } from 'lucide-react';
import { Language, UserSession } from '../types';

interface UserProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentUser: UserSession;
  language: Language;
}

export default function UserProfileModal({ isOpen, onClose, currentUser, language }: UserProfileModalProps) {
  const [subscribed, setSubscribed] = useState<boolean>(false);
  const [permissionStatus, setPermissionStatus] = useState<string>('default');
  const [showToast, setShowToast] = useState<{ show: boolean; msg: string; type: 'success' | 'info' | 'error' } | null>(null);

  // Load subscription preference from localStorage on mount or when currentUser changes
  useEffect(() => {
    if (currentUser) {
      const savedPref = localStorage.getItem(`annapurna_notifications_subscribed_${currentUser.userId}`);
      setSubscribed(savedPref === 'true');
    }
  }, [currentUser]);

  // Sync with standard desktop notification permission state if supported
  useEffect(() => {
    if (typeof window !== 'undefined' && 'Notification' in window) {
      setPermissionStatus(Notification.permission);
    }
  }, [isOpen]);

  if (!isOpen || !currentUser) return null;

  // Language mapping
  const t = {
    en: {
      title: 'Customer Profile Settings',
      subtitle: 'Manage your Annapurna identity & crop arrival alerts.',
      accountType: 'Account Status',
      customer: 'Certified Customer',
      admin: 'Systems Administrator',
      userId: 'User Identification ID',
      mobile: 'Registered Mobile',
      email: 'Registered Email',
      sectionPreferences: 'Notification Preferences',
      prefTitle: "Today's Farm Arrivals",
      prefDesc: 'Get instant, daily real-time browser push notifications as soon as our organic farm harvested truck arrives at the Kondapur Sourcing Hub.',
      subscribedStatus: 'Subscribed to harvests',
      unsubscribedStatus: 'Harvest updates muted',
      testBtn: 'Test Arrival Alert',
      saveBtn: 'Save Preferences',
      permissionStatus: 'System Permission Status',
      permissionGranted: 'Active (Now authorized to receive real-time push alerts)',
      permissionDefault: 'Awaiting permission approval',
      permissionDenied: 'Blocked by browser. Please enable notifications in your browser address bar.',
      close: 'Done',
      notSupported: 'Browser notifications are restricted with standard sandboxed previews.',
      toastSubscribed: 'Subscribed! You will now receive alerts for "Today\'s Farm Arrivals".',
      toastUnsubscribed: 'Unsubscribed! Crop arrival notifications have been disabled.',
      toastNativeBlocked: 'Notice: Standard browser notifications are restricted by the workspace sandboxed iframe. Don\'t worry! We will notify you in our real-time in-app dashboard.',
      toastTestSent: '🚜 Push alert testing fired! Check your screen/browser for current fresh crop updates!'
    },
    te: {
      title: 'ఖాతా వివరాల అమరికలు',
      subtitle: 'మీ అన్నపూర్ణ ప్రొఫైల్ మరియు వ్యవసాయ తాజా రాక అప్‌డేట్‌లను ఇక్కడ నిర్వహించండి.',
      accountType: 'ఖాతా స్థితి',
      customer: 'సర్టిఫైడ్ కస్టమర్',
      admin: 'సిస్టమ్స్ అడ్మినిస్ట్రేటర్',
      userId: 'యూజర్ ఐడెంటిఫికేషన్ ఐడీ',
      mobile: 'నమోదిత మొబైల్ సంఖ్య',
      email: 'నమోదిత ఈమెయిల్',
      sectionPreferences: 'నోటిఫికేషన్ ప్రాధాన్యతలు',
      prefTitle: 'నేటి వ్యవసాయ తాజా సరుకుల రాక',
      prefDesc: 'కొండాపూర్ సోర్సింగ్ హబ్‌కు మా ఆర్గానిక్ పొలం నుండి తాజా హార్వెస్ట్ ట్రక్ రాగానే రోజువారీ రియల్ టైమ్ నోటిఫికేషన్‌లను పొందండి.',
      subscribedStatus: 'సరుకుల రాక పర్యవేక్షణ యాక్టివ్',
      unsubscribedStatus: 'నోటిఫికేషన్లు నిలిపివేయబడ్డాయి',
      testBtn: 'అలర్ట్ పరీక్షించండి',
      saveBtn: 'ప్రాధాన్యతలను సేవ్ చేయి',
      permissionStatus: 'సిస్టమ్ అనుమతి స్థితి',
      permissionGranted: 'అనుమతి ఇవ్వబడింది (రియల్ టైమ్ అలర్ట్స్ సిద్ధంగా ఉన్నాయి)',
      permissionDefault: 'అనుమతి కోసం వేచి ఉంది',
      permissionDenied: 'బ్రౌజర్ ద్వారా బ్లాక్ చేయబడింది. దయచేసి అడ్రస్ బార్‌లో నోటిఫికేషన్‌లను ఎనేబుల్ చేయండి.',
      close: 'పూర్తయింది',
      notSupported: 'బ్రౌజర్ నోటిఫికేషన్‌లు సాండ్‌బాక్స్ ప్రెవ్యూ వల్ల పరిమితం కావచ్చు.',
      toastSubscribed: 'అద్భుతం! "నేటి వ్యవసాయ తాజా సరుకుల అలర్ట్ల" సబ్‌స్క్రిప్షన్ పూర్తయింది.',
      toastUnsubscribed: 'సబ్‌స్క్రిప్షన్ విజయవంతంగా రద్దు చేయబడింది.',
      toastNativeBlocked: 'గమనిక: సాండ్‌బాక్స్ ఐఫ్రేమ్ వల్ల సిస్టమ్ నోటిఫికేషన్లు పరిమితం కావొచ్చు. అయితే మా రియల్ టైమ్ ఇన్-యాప్ డ్యాష్‌బోర్డ్ ద్వారా మీకు అలర్ట్స్ అందుతాయి.',
      toastTestSent: '🚜 నోటిఫికేషన్ పరీక్ష రన్ అమలు చేయబడింది! మీ స్క్రీన్‌ను పరిశీలించండి.'
    }
  }[language];

  // Request browser Notification Permission and toggle
  const handleToggleSubscription = async () => {
    const nextSubscribed = !subscribed;
    
    // Save to state & LocalStorage immediately
    setSubscribed(nextSubscribed);
    localStorage.setItem(`annapurna_notifications_subscribed_${currentUser.userId}`, nextSubscribed ? 'true' : 'false');

    // Trigger standard custom event so that other components can listen to changes
    window.dispatchEvent(new CustomEvent('annapurna_notifications_changed', { 
      detail: { userId: currentUser.userId, subscribed: nextSubscribed } 
    }));

    if (nextSubscribed) {
      if (typeof window !== 'undefined' && 'Notification' in window) {
        try {
          // Ask for browser permission
          const permission = await Notification.requestPermission();
          setPermissionStatus(permission);

          if (permission === 'granted') {
            triggerNativeNotification(
              language === 'en' ? "Annapurna Organic Foods 🌾" : "అన్నపూర్ణ ఆర్గానిక్ ఫుడ్స్ 🌾",
              language === 'en' 
                ? "Subscribed! We will notify you when today's fresh harvests arrive!" 
                : "సబ్‌స్క్రిప్షన్ పూర్తయింది! నేటి తాజా పంటల రాకపై మీకు తెలియజేస్తాము!"
            );
            showNotificationToast(t.toastSubscribed, 'success');
          } else {
            // Permission denied or dismissed
            showNotificationToast(t.toastNativeBlocked, 'info');
          }
        } catch (error) {
          console.warn('Notification permission request locked/denied inside iframe:', error);
          showNotificationToast(t.toastNativeBlocked, 'info');
        }
      } else {
        showNotificationToast(t.toastNativeBlocked, 'info');
      }
    } else {
      showNotificationToast(t.toastUnsubscribed, 'info');
    }
  };

  // Helper to fire standard browser notification
  const triggerNativeNotification = (title: string, body: string) => {
    if (typeof window !== 'undefined' && 'Notification' in window && Notification.permission === 'granted') {
      try {
        new Notification(title, {
          body: body,
          icon: '/src/assets/images/annapurna_logo_1779593695403.png',
        });
      } catch (e) {
        console.warn('Running in iframe prevented native Notification construction. Showing in-app fallback.', e);
      }
    }
  };

  // Display simulated toast helper
  const showNotificationToast = (msg: string, type: 'success' | 'info' | 'error' = 'success') => {
    setShowToast({ show: true, msg, type });
    setTimeout(() => {
      setShowToast(null);
    }, 4500);
  };

  // Trigger test notification
  const handleTriggerTest = () => {
    if (subscribed) {
      const isEnglish = language === 'en';
      const testTitle = isEnglish ? "🚜 Today's Fresh Harvest Arrived!" : "🚜 నేటి తాజా పంటల రాక!";
      const testBody = isEnglish 
        ? "Morning harvested Sona Masuri, wood-pressed coconut oil, and freshly plucked leaf spinach have entered our hub!"
        : "ఈ ఉదయం లభించిన సోనా మసూరి వరి బియ్యం, గానుగ కొబ్బరి నూనె, మరియు తాజా పాలకూర మన సోర్సింగ్ హబ్‌కు చేరుకుంది!";

      // 1. Try Native browser push Notification
      triggerNativeNotification(testTitle, testBody);

      // 2. Also trigger custom toast so they can visualize it immediately inside the preview bounds
      showNotificationToast(
        isEnglish 
          ? `🔔 PUSH ALERT: "Today's Farm Arrivals" — Fresh Sona Masuri, wood-pressed oil, & spinach are now in stock!`
          : `🔔 అలర్ట్: "నేటి తాజా పంటలు" — తాజా వరి బియ్యం, నూనె, మరియు పాలకూర స్టాక్‌లో సిద్ధంగా ఉన్నాయి!`, 
        'success'
      );
    } else {
      showNotificationToast(
        language === 'en' 
          ? "Please toggle 'Subscribe' first to enable updates and run test notifications!"
          : "నోటిఫికేషన్ పరీక్షించడానికి దయచేసి 'సబ్‌స్క్రైబ్' ముందుగా ఆన్ చేయండి!", 
        'error'
      );
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-900/75 backdrop-blur-sm animate-fadeIn">
      {/* Toast Alert overlay bounding container inside modal */}
      {showToast && (
        <div className="absolute top-4 left-1/2 -translate-x-1/2 z-50 w-full max-w-sm px-4 animate-bounce">
          <div className={`p-3.5 rounded-2xl shadow-xl border flex items-start gap-2.5 text-xs font-bold leading-relaxed transition-all ${
            showToast.type === 'success' 
              ? 'bg-emerald-50 border-emerald-300 text-emerald-950 shadow-emerald-900/10' 
              : showToast.type === 'error'
              ? 'bg-rose-50 border-rose-300 text-rose-950 shadow-rose-900/10'
              : 'bg-amber-50 border-amber-300 text-amber-950 shadow-amber-900/10'
          }`}>
            {showToast.type === 'success' ? (
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
            ) : (
              <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
            )}
            <div>{showToast.msg}</div>
          </div>
        </div>
      )}

      <div 
        className="bg-white w-full max-w-lg rounded-3xl overflow-hidden border border-stone-200 transition-all duration-300 shadow-2xl relative flex flex-col font-sans"
        onClick={(e) => e.stopPropagation()}
        id="user-profile-modal-container"
      >
        {/* Header Ribbon bar */}
        <div className="bg-emerald-800 text-white px-6 py-4 flex items-center justify-between relative shadow-md">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-emerald-700/50 rounded-xl">
              <Settings className="w-5 h-5 text-emerald-300" />
            </div>
            <div>
              <h3 className="font-serif font-black text-base tracking-wide">{t.title}</h3>
              <p className="text-[10px] text-emerald-200/90 font-medium m-0">{t.subtitle}</p>
            </div>
          </div>
          <button 
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-full bg-emerald-900/30 hover:bg-emerald-900/60 text-emerald-100 hover:text-white transition cursor-pointer"
            id="close-profile-modal-btn"
          >
            <X className="w-4.5 h-4.5" />
          </button>
        </div>

        {/* Modal body Content container */}
        <div className="p-6 overflow-y-auto max-h-[75vh] space-y-6">
          
          {/* Section A: Customer Identity Info Card */}
          <div className="bg-stone-50 rounded-2xl p-5 border border-stone-150 space-y-4">
            <div className="flex items-center gap-3 border-b border-stone-150 pb-3">
              <div className="w-11 h-11 bg-emerald-100 rounded-full flex items-center justify-center font-bold text-emerald-800 text-lg">
                {currentUser.userId.slice(0, 2).toUpperCase()}
              </div>
              <div>
                <span className="text-[9px] font-black tracking-widest uppercase text-stone-400 block">
                  {t.accountType}
                </span>
                <span className="flex items-center gap-1.5 text-stone-800 font-bold text-sm">
                  {currentUser.type === 'admin' ? (
                    <>
                      <ShieldCheck className="w-4 h-4 text-amber-500" />
                      {t.admin}
                    </>
                  ) : (
                    <>
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                      {t.customer}
                    </>
                  )}
                </span>
              </div>
            </div>

            {/* Fields List */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-semibold">
              <div className="space-y-1">
                <span className="text-stone-400 text-[10px] block uppercase tracking-wider">{t.userId}</span>
                <div className="flex items-center gap-1.5 text-stone-900 font-mono">
                  <User className="w-3.5 h-3.5 text-stone-400" />
                  <span>{currentUser.userId}</span>
                </div>
              </div>

              <div className="space-y-1">
                <span className="text-stone-400 text-[10px] block uppercase tracking-wider">{t.mobile}</span>
                <div className="flex items-center gap-1.5 text-stone-900">
                  <Smartphone className="w-3.5 h-3.5 text-stone-400" />
                  <span>+91 {currentUser.mobile}</span>
                </div>
              </div>

              {currentUser.email && (
                <div className="space-y-1 sm:col-span-2">
                  <span className="text-stone-400 text-[10px] block uppercase tracking-wider">{t.email}</span>
                  <div className="flex items-center gap-1.5 text-stone-900 font-mono text-[11px]">
                    <Mail className="w-3.5 h-3.5 text-stone-400" />
                    <span>{currentUser.email}</span>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Section B: Today's Farm Arrivals Subscription Toggle Panel */}
          <div className="space-y-3">
            <h4 className="text-[10px] font-black uppercase tracking-wider text-stone-400 font-sans flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
              {t.sectionPreferences}
            </h4>
            
            <div className="bg-lime-50/50 border-2 border-emerald-900/10 rounded-2xl p-5 hover:border-emerald-600/30 transition-all duration-300">
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-1.5 flex-1">
                  <h5 className="text-stone-900 font-extrabold text-sm flex items-center gap-2">
                    {subscribed ? (
                      <Bell className="w-4 h-4 text-emerald-600 animate-swing" />
                    ) : (
                      <BellOff className="w-4 h-4 text-stone-400" />
                    )}
                    {t.prefTitle}
                  </h5>
                  <p className="text-[11px] leading-relaxed text-stone-500 font-medium">
                    {t.prefDesc}
                  </p>
                </div>

                {/* Nice Switch Toggle Control */}
                <button
                  type="button"
                  onClick={handleToggleSubscription}
                  className={`w-14 h-8 rounded-full transition-colors duration-300 relative shrink-0 p-1 cursor-pointer focus:outline-none ${
                    subscribed ? 'bg-emerald-600' : 'bg-stone-300'
                  }`}
                  aria-checked={subscribed}
                  role="switch"
                  id="notifications-subscription-switch"
                >
                  <div
                    className={`w-6 h-6 bg-white rounded-full shadow-md transform transition-transform duration-300 ${
                      subscribed ? 'translate-x-6' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>

              {/* Status Indicator Bar */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between border-t border-stone-200/50 mt-4 pt-3.5 gap-3">
                <div className="flex items-center gap-2">
                  <span className={`text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-full ${
                    subscribed 
                      ? 'bg-emerald-100 text-emerald-800 border border-emerald-300' 
                      : 'bg-stone-100 text-stone-500 border border-stone-200'
                  }`}>
                    {subscribed ? t.subscribedStatus : t.unsubscribedStatus}
                  </span>
                </div>

                {/* Test notification trigger */}
                <button
                  type="button"
                  onClick={handleTriggerTest}
                  disabled={!subscribed}
                  className={`text-[10px] font-black px-4 py-2 rounded-xl transition-all duration-200 border cursor-pointer flex items-center gap-1.5 shadow-xs ${
                    subscribed 
                      ? 'bg-amber-400 hover:bg-amber-500 text-stone-950 border-amber-500 active:scale-95' 
                      : 'bg-stone-100 text-stone-400 border-stone-200 cursor-not-allowed'
                  }`}
                  id="test-arrival-notification-btn"
                >
                  <Bell className="w-3.5 h-3.5" />
                  <span>{t.testBtn}</span>
                </button>
              </div>
            </div>
          </div>

          {/* Details about System Notification permission state */}
          <div className="text-[10px] leading-relaxed text-stone-400 font-medium bg-stone-50 p-3.5 rounded-xl border border-stone-150 space-y-1">
            <span className="font-extrabold text-stone-500 text-[9px] uppercase tracking-wide block">
              💡 {t.permissionStatus}
            </span>
            <div className="flex items-center gap-1.5 font-mono">
              <div className={`w-1.5 h-1.5 rounded-full ${
                permissionStatus === 'granted' ? 'bg-emerald-500 animate-pulse' : permissionStatus === 'denied' ? 'bg-rose-500' : 'bg-amber-500'
              }`} />
              <span>
                {permissionStatus === 'granted' ? t.permissionGranted : permissionStatus === 'denied' ? t.permissionDenied : t.permissionDefault}
              </span>
            </div>
            <p className="mt-1 text-[9px] text-stone-400">
              {t.notSupported}
            </p>
          </div>

        </div>

        {/* Footer actions */}
        <div className="border-t border-stone-150 p-4 bg-stone-50 flex justify-end gap-2.5">
          <button
            type="button"
            onClick={onClose}
            className="bg-stone-900 hover:bg-stone-800 text-white font-black text-xs px-6 py-2.5 rounded-xl transition duration-200 cursor-pointer shadow-sm active:scale-95"
            id="user-profile-modal-save-btn"
          >
            {t.close}
          </button>
        </div>
      </div>
    </div>
  );
}
