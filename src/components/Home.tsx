import React, { useState } from 'react';
import { Language, Product, Testimonial, UserSession } from '../types';
import { testimonialsList } from '../data/appData';
import { 
  Heart, ShieldCheck, ShoppingBag, MapPin, 
  MessageSquare, Star, ArrowRight, Sparkles, Sprout, Milestone,
  Bell
} from 'lucide-react';

interface HomeProps {
  language: Language;
  arrivals: Product[];
  onAddToCart: (p: Product) => void;
  onNavigateTab: (tab: 'shop' | 'subscription' | 'farmers' | 'tracker') => void;
  currentUser: UserSession | null;
  onOpenAuth: () => void;
  onOpenProfile: () => void;
}

export default function Home({ language, arrivals, onAddToCart, onNavigateTab, currentUser, onOpenAuth, onOpenProfile }: HomeProps) {
  const [activeReviews, setActiveReviews] = useState<Testimonial[]>(testimonialsList);
  
  // Testimonial adder states
  const [newNameEn, setNewNameEn] = useState('');
  const [newCommentEn, setNewCommentEn] = useState('');
  const [newCommentTe, setNewCommentTe] = useState('');
  const [newRating, setNewRating] = useState(5);

  const t = {
    en: {
      heroTitle: 'Farm Fresh Organic Foods Delivered directly to Your Home',
      heroSubtitle: 'No complicated supermarkets. Pure, unpolished grains, cold-pressed wood oils, and morning-harvested vegetables grown with natural love by local farmers.',
      shopBtn: 'Shop Today Sourcing',
      subBtn: 'Explore Family Grocery Packs',
      badgeOneTitle: '100% Chemical-Free',
      badgeOneDesc: 'No synthetic sprays. Certified residue-free foods.',
      badgeTwoTitle: 'Direct Farmer Sourcing',
      badgeTwoDesc: 'Fair wages directly paid. 100% food traceability.',
      badgeThreeTitle: 'Express Local courier',
      badgeThreeDesc: 'Door deliveries within 2-4 hours, fast & cold-packed.',
      badgeFourTitle: 'Residue Lab Tested',
      badgeFourDesc: 'Regular Guntur lab check reports with 0.0% toxic traces.',
      chooseTitle: 'Why Telugu Homes Trust Annapurna',
      chooseSubtitle: 'Bridging chemical-free, healthy food confidence directly from Guntur, Prakasam, & Mahabubnagar rural belts.',
      arrivalsTitle: 'Today’s Dawn Farm Arrivals (04:00 AM)',
      arrivalsSub: 'Fresh out of local soil! Fresh leafy greens, native country vegetables, and unpolished seeds sourced directly at daybreak.',
      testimonialTitle: 'Sincere Sourcing Testimonials',
      testimonialSub: 'Read how organic kitchen ingredients returned real wellness, digestive balance, and smiles to modern families.',
      reviewSubmitTitle: 'Share your sincere sourcing feedback',
      reviewSubmitSub: 'Your words inspire our village marginal farmers to continue zero-chemical natural farming.',
      reviewPlaceholderEn: 'How did our grains or fresh greens taste? Do you feel healthier?',
      reviewPlaceholderTe: 'మన అన్నపూర్ణ సేంద్రీయ వస్తువుల నాణ్యత మరియు రుచిపై మీ సమ్మత అభిప్రాయం రాయండి...',
      submitReviewBtn: 'Post Sincere Review',
      whatsappQuickTitle: 'One-Click WhatsApp Quick Order',
      whatsappQuickDesc: 'No complex catalog scrolling needed! Choose our popular grocery mix, click, and we generate a prefilled draft to our direct WhatsApp dispatcher line.',
      whatsappQuickBtn: 'WhatsApp Quick 1-Click order',
      gstDetails: 'GSTIN Registered Enterprise'
    },
    te: {
      heroTitle: 'తాజా పొలం సేంద్రీయ పంటలు - నేరుగా ప్రైవేట్ మార్కెట్ శ్రమ లేకుండా మీ ఇంటికి',
      heroSubtitle: 'రసాయన రహిత సంప్రదాయ వరి ఆహారాలు, గానుగ నూనెలు, మరియు తెల్లవారుజామున కోసిన తోటకూరలు నేరుగా రైతుల నుండి లక్ష్మీ దేవి నాణ్యతతో పొందండి.',
      shopBtn: 'తాజా వస్తువుల కొనుగోలు',
      subBtn: 'కుటుంబ సబ్స్క్రిప్షన్ ప్యాక్‌లు',
      badgeOneTitle: '100% రసాయన రహితం',
      badgeOneDesc: 'ఎటువంటి విష రసాయన క్రిమినాశకాలు లేకుండా పండించబడినవి.',
      badgeTwoTitle: 'డైరెక్ట్ రైతు భాగస్వామ్యం',
      badgeTwoDesc: 'దళారీలు లేకుండా రైతులకు పూర్తి ప్రతిఫలం లభిస్తుంది.',
      badgeThreeTitle: 'వేగవంతమైన స్థానిక రవాణా',
      badgeThreeDesc: 'కేవలం 2-4 గంటల్లో తాజా సరుకు మీ వంట ఇంటి ముందుకు వస్తుంది.',
      badgeFourTitle: 'ల్యాబ్ సర్టిఫైడ్ నాణ్యత',
      badgeFourDesc: 'ప్రామాణిక ప్రయోగశాలలో 100% సురక్షిత పరీక్షలతో ధృవీకరించబడినది.',
      chooseTitle: 'తెలుగు గృహాలు ఎందుకు అన్నపూర్ణను ఎంచుకుంటారు',
      chooseSubtitle: 'గుంటూరు, ప్రకాశం, మహబూబ్ నగర్ పల్లెల నుండి కల్తీ లేని నిత్య ఆహార విశ్వాసాన్ని అందిస్తున్నాము.',
      arrivalsTitle: 'తెల్లవారుజామునే పొలం నుండి వచ్చిన తాజా పంటలు (04:00 AM)',
      arrivalsSub: 'ఈ రోజు ఉదయమే కోసి తెచ్చిన తోటకూరలు, నాటు టమోటాలు మరియు పాలిష్ చేయని సేంద్రీయ గింజల నిల్వలు.',
      testimonialTitle: 'గృహిణుల మరియు నిపుణుల సమ్మత సాక్ష్యాలు',
      testimonialSub: 'అన్నపూర్ణ ఆహారాలతో మళ్ళీ పాత నాటి కమ్మని పల్లెటూరి రుచులను మరియు రోగనిరోధక శక్తిని పొందిన కుటుంబాల అనుభవాలు.',
      reviewSubmitTitle: 'మీ అమూల్యమైన అనుభవాన్ని పంచుకోండి',
      reviewSubmitSub: 'మీ అందమైన అభిప్రాయాలు మా గ్రామీణ రైతుల ప్రకృతి సాగును మరింత ముందుకు నడిపిస్తాయి.',
      reviewPlaceholderEn: 'How did our grains or fresh greens taste? Do you feel healthier?',
      reviewPlaceholderTe: 'మన అన్నపూర్ణ సేంద్రీయ వస్తువుల నాణ్యత మరియు రుచిపై మీ సమ్మత అభిప్రాయం రాయండి...',
      submitReviewBtn: 'సమీక్షను పంపించు',
      whatsappQuickTitle: 'వాట్సాప్ క్విక్ వన్-క్లిక్ ఆర్డరు విధానం',
      whatsappQuickDesc: 'పెద్ద గందరగోళం లేకుండా, మా పాపులర్ చిరుధాన్యాలు & నూనె ప్యాక్‌ను ఒకే క్లిక్‌తో నేరుగా మా వాట్సాప్ విభాగానికి ఆర్డర్ రూపంలో పంపండి.',
      whatsappQuickBtn: 'వాట్సాప్ వన్-క్లిక్ ఆర్డరు సక్రియం',
      gstDetails: 'జీఎస్టీ రిజిస్టర్డ్ మరియు కేంద్ర లైసెన్స్ కలిగి ఉన్నది'
    }
  }[language];

  const handleAddReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNameEn || !newCommentEn) return;

    const added: Testimonial = {
      id: `t-${Date.now()}`,
      nameEn: newNameEn,
      nameTe: language === 'te' ? 'సమ్మత కస్టమర్' : newNameEn,
      rating: newRating,
      commentEn: newCommentEn,
      commentTe: newCommentTe || newCommentEn,
      date: new Date().toISOString().split('T')[0],
      verifiedOrder: true
    };

    setActiveReviews([added, ...activeReviews]);
    setNewNameEn('');
    setNewCommentEn('');
    setNewCommentTe('');
    alert(language === 'en' ? 'Thank you! Sincere testimonial logged live.' : 'అద్భుతం! మీ సమీక్ష లైవ్ జోడించబడింది.');
  };

  return (
    <div className="space-y-12 my-2 font-sans text-stone-800">
      
      {/* 1. HERO BANNER - BREATHTAKING LANDING */}
      <section className="rounded-3xl overflow-hidden flex flex-col lg:flex-row items-stretch shadow-premium border border-stone-200" id="professional-polish-hero">
        {/* Left Side: Dark Forest Olive Banner */}
        <div className="flex-1 bg-emerald-900 p-8 md:p-12 flex flex-col justify-center text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 p-8 opacity-5 select-none pointer-events-none">
            <Sprout className="w-64 h-64 text-white" />
          </div>
          <div className="z-10 space-y-5">
            <span className="bg-amber-500/20 text-yellow-500 text-xs font-bold tracking-widest uppercase px-3 py-1.5 rounded-full inline-flex items-center gap-1.5 border border-amber-500/30">
              <Sprout className="w-3.5 h-3.5" />
              {language === 'en' ? 'PURE & UNPROCESSED' : 'కల్తీ లేని స్వచ్ఛత'}
            </span>
            
            <h1 className="text-3xl md:text-5xl font-serif font-bold text-stone-50 leading-[1.12] tracking-tight">
              {t.heroTitle}
            </h1>

            <p className="text-stone-200 text-xs md:text-sm max-w-2xl leading-relaxed font-sans">
              {t.heroSubtitle}
            </p>

            <div className="flex flex-wrap gap-3.5 pt-2">
              <button
                onClick={() => onNavigateTab('shop')}
                className="bg-stone-50 hover:bg-white text-emerald-900 font-bold px-6 py-3.5 rounded-xl flex items-center gap-2 transition duration-200 cursor-pointer shadow-lg active:scale-95 text-xs"
              >
                <ShoppingBag className="w-4 h-4 text-emerald-700" />
                {t.shopBtn}
                <ArrowRight className="w-4 h-4 text-emerald-700" />
              </button>
              
              <button
                onClick={() => onNavigateTab('subscription')}
                className="bg-emerald-800/80 hover:bg-emerald-800 text-stone-50 border border-emerald-700/60 font-bold px-6 py-3.5 rounded-xl transition duration-200 cursor-pointer shadow-sm active:scale-95 text-xs"
              >
                {t.subBtn}
              </button>
            </div>
          </div>
        </div>

        {/* Right Side: Family Pack Golden Showcase Card */}
        <div className="w-full lg:w-[380px] bg-[#EAB308] p-8 md:p-10 flex flex-col justify-center text-stone-900 relative">
          <div className="absolute inset-0 bg-radial from-amber-400/20 to-transparent pointer-events-none select-none" />
          
          <div className="border-2 border-dashed border-stone-100/40 p-6 md:p-8 rounded-2xl bg-amber-500/10 backdrop-blur-xs relative z-10 space-y-5 flex flex-col justify-between h-full">
            <div>
              <span className="bg-stone-900 text-white text-[9px] font-bold px-2.5 py-1 rounded-sm tracking-wider uppercase inline-block mb-3">
                {language === 'en' ? 'FAMILY SAVINGS' : 'కుటుంబ పొదుపు'}
              </span>
              <h3 className="text-xl md:text-2xl font-serif font-bold leading-tight text-stone-950">
                {language === 'en' ? 'Monthly Family Pack' : 'నెలవారీ కుటుంబ ప్యాక్'}
              </h3>
              <p className="text-stone-900/90 text-xs leading-relaxed font-medium mt-2">
                {language === 'en' 
                  ? 'All your chemical-free grocery staples curated and shipped to your kitchen every month. Flat 15% discount on standard retail pricing.' 
                  : 'మీ వంటగదికి సరిపోయే రసాయన రహిత నిత్యావసర సరుకులన్నీ ఒకే ప్యాక్ రూపంలో ప్రతి నెలా అందుతాయి. 15% అదనపు పొదుపు.'}
              </p>
            </div>

            <div className="flex items-end justify-between pt-4 gap-2">
              <div>
                <span className="text-[10px] block font-mono text-stone-800/80 uppercase font-bold tracking-wider">
                  {language === 'en' ? 'Starts at' : 'ప్రారంభ ధర'}
                </span>
                <span className="text-2xl md:text-3xl font-serif font-bold text-stone-950 block">₹2,499</span>
              </div>
              
              <button 
                onClick={() => onNavigateTab('subscription')}
                className="bg-stone-950 hover:bg-stone-900 text-white px-5 py-3 rounded-xl text-xs font-bold shadow-md transition-all active:scale-95 cursor-pointer"
              >
                {language === 'en' ? 'Explore Bundles' : 'ప్యాకేజీలను చూడు'}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. DAWN HARVEST ARRIVALS (04:00 AM) Row */}
      {arrivals.length > 0 && (
        <section className="bg-white p-6 md:p-8 border rounded-3xl space-y-6" id="morning-harvest-section">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <span className="bg-emerald-100 text-emerald-800 text-[9px] uppercase tracking-wider font-mono font-bold px-2 py-0.5 rounded-sm">
                Pot to plate updates
              </span>
              <h3 className="text-2xl font-serif font-bold text-stone-900 mt-1.5 flex items-center gap-1.5 flex-wrap">
                {t.arrivalsTitle}
                <Sparkles className="w-4 h-4 text-amber-600 animate-pulse" />
              </h3>
              <p className="text-stone-500 text-xs font-sans mt-0.5">
                {t.arrivalsSub}
              </p>
            </div>
          </div>

          {/* Sincere Production-grade Subscription Callout Banner */}
          <div className="bg-emerald-50/70 border-2 border-emerald-900/10 rounded-2xl p-5 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
            <div className="flex items-start gap-4">
              <div className="p-3 bg-emerald-100 text-emerald-800 rounded-xl flex items-center justify-center shrink-0">
                <Bell className="w-5 h-5 text-emerald-700 animate-pulse" />
              </div>
              <div>
                <h4 className="font-serif font-extrabold text-sm text-stone-900 leading-snug">
                  {language === 'en' 
                    ? "Subscribe to 'Today's Farm Arrivals' Alerts!" 
                    : "నేటి వ్యవసాయ తాజా అలర్ట్లను సబ్స్క్రైబ్ చేసుకోండి!"}
                </h4>
                <p className="text-[11px] text-stone-500 font-medium mt-1 leading-relaxed max-w-xl">
                  {language === 'en'
                    ? "Get instant desktop/browser notification alerts as soon as the daybreak harvested Guntur truck unloads fresh organic crops at our hub."
                    : "గ్రామాల నుండి పంపిన పంటలు కొండాపూర్ సోర్సింగ్ హబ్‌కు రాగానే మీ కంప్యూటర్ లేదా ఫోన్ లో తక్షణ నోటిఫికేషన్లు పొందండి!"}
                </p>
              </div>
            </div>

            <div className="shrink-0 flex items-center">
              {currentUser ? (
                <button
                  type="button"
                  onClick={onOpenProfile}
                  className="w-full sm:w-auto px-5 py-3 bg-emerald-950 hover:bg-stone-900 text-white font-black text-xs rounded-xl transition cursor-pointer flex items-center justify-center gap-1.5 shadow-sm active:scale-95 whitespace-nowrap"
                  id="home-manage-alerts-btn"
                >
                  <Bell className="w-3.5 h-3.5" />
                  <span>
                    {language === 'en' ? 'SET ARRIVAL ALERTS ⚙️' : 'అలర్ట్లను సెట్ చేయి ⚙️'}
                  </span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={onOpenAuth}
                  className="w-full sm:w-auto px-5 py-3 bg-amber-400 hover:bg-amber-500 text-stone-950 font-black text-xs rounded-xl transition cursor-pointer flex items-center justify-center gap-1.5 shadow-sm active:scale-95 whitespace-nowrap"
                  id="home-signin-alerts-btn"
                >
                  <Bell className="w-3.5 h-3.5" />
                  <span>
                    {language === 'en' ? 'SIGN IN TO SUBSCRIBE' : 'సబ్స్క్రైబ్ చేయడానికి సైన్ ఇన్ అవ్వండి'}
                  </span>
                </button>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {arrivals.slice(0, 4).map((p) => {
              const name = language === 'en' ? p.nameEn : p.nameTe;
              return (
                <div key={p.id} className="p-4 rounded-2xl bg-stone-50 border border-stone-200 flex flex-col justify-between hover:border-emerald-500/50 transition">
                  <div className="flex gap-3 items-start">
                    <img src={p.image} alt={name} className="w-12 h-12 rounded-xl object-cover shrink-0 border" />
                    <div>
                      <h4 className="font-serif font-bold text-xs text-stone-900 line-clamp-1">{name}</h4>
                      <span className="text-[10px] text-stone-400 block mt-0.5">{p.category}</span>
                      <span className="text-emerald-900 font-bold text-xs block mt-1">₹{p.price} <span className="text-[10px] text-stone-400 font-mono">/ {language === 'en' ? p.unitEn : p.unitTe}</span></span>
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      onAddToCart(p);
                    }}
                    className="w-full border border-emerald-600 bg-white hover:bg-emerald-50 text-emerald-700 font-black text-[11px] py-1.5 rounded-lg transition mt-4 cursor-pointer uppercase tracking-wider"
                  >
                    {language === 'en' ? 'ADD' : 'చేయి'}
                  </button>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* 3. CORE BENEFITS - why trust Annapurna */}
      <section className="py-6 px-4" id="choose-us-section">
        <div className="max-w-3xl mx-auto text-center mb-10">
          <h2 className="text-2xl md:text-3xl font-serif font-bold text-amber-950">
            {t.chooseTitle}
          </h2>
          <p className="text-stone-600 text-xs md:text-sm font-sans mt-2">
            {t.chooseSubtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-stone-50 p-6 rounded-2xl border text-center space-y-2">
            <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center mx-auto text-emerald-800">
              <Sprout className="w-5 h-5" />
            </div>
            <h4 className="text-stone-900 font-bold text-sm">{t.badgeOneTitle}</h4>
            <p className="text-stone-500 text-xs leading-relaxed font-sans">{t.badgeOneDesc}</p>
          </div>

          <div className="bg-stone-50 p-6 rounded-2xl border text-center space-y-2">
            <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center mx-auto text-emerald-800">
              <Heart className="w-5 h-5 text-rose-600 fill-rose-100" />
            </div>
            <h4 className="text-stone-900 font-bold text-sm">{t.badgeTwoTitle}</h4>
            <p className="text-stone-500 text-xs leading-relaxed font-sans">{t.badgeTwoDesc}</p>
          </div>

          <div className="bg-stone-50 p-6 rounded-2xl border text-center space-y-2">
            <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center mx-auto text-emerald-800">
              <MapPin className="w-5 h-5 text-amber-700" />
            </div>
            <h4 className="text-stone-900 font-bold text-sm">{t.badgeThreeTitle}</h4>
            <p className="text-stone-500 text-xs leading-relaxed font-sans">{t.badgeThreeDesc}</p>
          </div>

          <div className="bg-stone-50 p-6 rounded-2xl border text-center space-y-2">
            <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center mx-auto text-emerald-800">
              <ShieldCheck className="w-5 h-5 text-emerald-700" />
            </div>
            <h4 className="text-stone-900 font-bold text-sm">{t.badgeFourTitle}</h4>
            <p className="text-stone-500 text-xs leading-relaxed font-sans">{t.badgeFourDesc}</p>
          </div>
        </div>
      </section>

      {/* 4. INSTANT ONE-CLICK WHATSAPP REORDER FORM */}
      <section className="bg-emerald-950 text-white rounded-3xl p-6 md:p-10 border border-emerald-900 flex flex-col md:flex-row items-center gap-6 md:gap-10 shadow-sm" id="whatsapp-quick-section">
        <div className="p-4 bg-emerald-900 rounded-2xl shrink-0 text-emerald-400">
          <MessageSquare className="w-10 h-10 animate-bounce" />
        </div>
        <div className="flex-1 space-y-3 text-center md:text-left">
          <h3 className="font-serif font-bold text-xl text-amber-100">
            {t.whatsappQuickTitle}
          </h3>
          <p className="text-emerald-350 text-xs md:text-sm leading-relaxed max-w-2xl font-sans">
            {t.whatsappQuickDesc}
          </p>
        </div>
        <a 
          href="https://wa.me/919848022334?text=Hi%20Annapurna,%20please%20send%20my%20weekly%20small%20organic%20Sona%20Masuri%20rice%2520and%2520Toor%2520Dal%2520pack"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-3.5 px-6 rounded-2xl shadow-md transition whitespace-nowrap cursor-pointer active:scale-95 text-xs inline-flex items-center justify-center gap-1.5"
        >
          {t.whatsappQuickBtn}
        </a>
      </section>

      {/* 5. TESTIMONIALS & SUBSTANTIAL TESTIMONIAL STAR REVIEWER BOX */}
      <section className="space-y-8" id="testimonials-section">
        <div>
          <span className="bg-amber-100 text-amber-950 font-bold text-[9px] uppercase tracking-wider font-mono px-2 py-0.5 rounded-sm">
            Housewife reviews
          </span>
          <h3 className="text-2xl font-serif font-bold text-stone-900 mt-1.5">
            {t.testimonialTitle}
          </h3>
          <p className="text-stone-500 text-xs font-sans mt-0.5">
            {t.testimonialSub}
          </p>
        </div>

        {/* Existing star reviewer list */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {activeReviews.map((r) => {
            const reviewerName = language === 'en' ? r.nameEn : r.nameTe;
            const reviewerComment = language === 'en' ? r.commentEn : r.commentTe;

            return (
              <div key={r.id} className="bg-stone-50 p-6 rounded-2xl border flex flex-col justify-between hover:shadow-xs transition duration-200">
                <div className="space-y-3">
                  <div className="flex gap-0.5 text-amber-500">
                    {Array.from({ length: r.rating }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-500 text-amber-500" />
                    ))}
                  </div>
                  <p className="text-stone-600 text-xs leading-relaxed italic font-sans">
                    &ldquo;{reviewerComment}&rdquo;
                  </p>
                </div>
                <div className="pt-4 border-t border-stone-200 mt-6 flex justify-between text-[11px] text-stone-400 font-sans">
                  <span className="font-bold text-stone-800">{reviewerName}</span>
                  <span>{r.date}</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Review Submission Form - very solid to engage local repeat customers */}
        <div className="bg-amber-50/45 p-6 md:p-8 rounded-3xl border border-amber-100 max-w-2xl mx-auto">
          <h4 className="font-serif font-bold text-amber-950 text-base mb-1">
            {t.reviewSubmitTitle}
          </h4>
          <p className="text-stone-500 text-xs mb-4">
            {t.reviewSubmitSub}
          </p>

          <form onSubmit={handleAddReview} className="space-y-4 text-xs font-sans">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-stone-500 font-serif block mb-0.5">Your Full Name (English)</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Dr. G. Srinivas Goud"
                  value={newNameEn}
                  onChange={(e) => setNewNameEn(e.target.value)}
                  className="w-full p-2 bg-white border rounded-lg"
                />
              </div>

              <div>
                <label className="text-stone-500 font-serif block mb-1">Select Star Rating</label>
                <div className="flex gap-1 items-center">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setNewRating(star)}
                      className="text-amber-500 hover:scale-110 transition cursor-pointer"
                    >
                      <Star className={`w-5 h-5 ${newRating >= star ? 'fill-amber-500' : 'text-stone-300'}`} />
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div>
              <label className="text-stone-500 font-serif block mb-0.5">Testimonial Comment (English)</label>
              <textarea
                required
                rows={2}
                placeholder={t.reviewPlaceholderEn}
                value={newCommentEn}
                onChange={(e) => setNewCommentEn(e.target.value)}
                className="w-full p-2 bg-white border rounded-lg resize-none"
              />
            </div>

            <div>
              <label className="text-stone-500 font-serif block mb-0.5">టెస్టిమోనియల్ అభిప్రాయం (తెలుగు - ఐచ్ఛికం)</label>
              <textarea
                rows={2}
                placeholder={t.reviewPlaceholderTe}
                value={newCommentTe}
                onChange={(e) => setNewCommentTe(e.target.value)}
                className="w-full p-2 bg-white border rounded-lg resize-none"
              />
            </div>

            <button
              type="submit"
              className="bg-amber-900 text-stone-100 font-bold px-5 py-2.5 rounded-xl block ml-auto hover:bg-amber-800 transition cursor-pointer shadow-xs"
            >
              {t.submitReviewBtn}
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
