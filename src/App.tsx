import { useState } from 'react';
import { Language, Product, CartItem, Order, CouponCode, UserSession } from './types';
import { productsList, couponCodesList } from './data/appData';
import annapurnaLogo from './assets/images/annapurna_logo_1779593695403.png';

// Subcomponents import
import Home from './components/Home';
import Shop from './components/Shop';
import Subscription from './components/Subscription';
import AboutFarmers from './components/AboutFarmers';
import DeliveryTracker from './components/DeliveryTracker';
import RecipeAssistant from './components/RecipeAssistant';
import Policies from './components/Policies';
import Dashboard from './components/Dashboard';
import AuthModal from './components/AuthModal';
import UserProfileModal from './components/UserProfileModal';

import { 
  Sprout, Globe, ShoppingCart, User, AlertCircle, 
  Menu, X, Sparkles, ChefHat, HelpCircle, 
  Settings, Award, HelpCircle as HelpIcon, Heart,
  Languages, Landmark, Lock, Key, LogOut, ShieldCheck,
  Bell
} from 'lucide-react';

export default function App() {
  const [language, setLanguage] = useState<Language>('en');
  const [activeTheme, setActiveTheme] = useState<'emerald' | 'amber' | 'rose' | 'dark'>('emerald');
  const [activeTab, setActiveTab] = useState<'home' | 'shop' | 'subscription' | 'farmers' | 'tracker' | 'recipes' | 'policies' | 'admin'>('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [showCartPanel, setShowCartPanel] = useState(false);

  // User Authentication State
  const [currentUser, setCurrentUser] = useState<UserSession | null>(null);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);

  // Global dynamic databases
  const [products, setProducts] = useState<Product[]>(productsList);
  const [orders, setOrders] = useState<Order[]>([]);
  const [coupons, setCoupons] = useState<CouponCode[]>(couponCodesList);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);

  // Helpers
  const handleAddToCart = (product: Product) => {
    const existing = cartItems.find(it => it.product.id === product.id);
    if (existing) {
      setCartItems(cartItems.map(it => it.product.id === product.id ? { ...it, quantity: it.quantity + 1 } : it));
    } else {
      setCartItems([...cartItems, { product, quantity: 1, subscriptionFrequency: 'once' }]);
    }
    // Automatically open the cart panel on adding for that seamless quick-commerce "Blinkit" popup experience!
    setShowCartPanel(true);
    setActiveTab('shop'); 
  };

  const arrivalsList = products.filter(p => p.arrivalsToday);

  const t = {
    en: {
      siteName: 'Annapurna Organic Foods',
      tagline: 'Bridging chemical-free, healthy food confidence directly from farmers.',
      navHome: 'Home',
      navShop: 'Shop Market',
      navSub: 'Family Subscriptions',
      navFarmers: 'Farmers & Sourcing',
      navTracker: 'Delivery Tracker',
      navRecipes: 'AI Smart Recipe',
      navPolicies: 'Trust & Safety',
      navAdmin: 'Admin Control',
      alertBanner: '🌻 Live harvesting finished at 04:00 AM! Fresh, certified unpolished grains, greens and unrefined wood-pressed oils are now open for express delivery runs.',
      mobileSupport: 'Sourcing Support line: +91 98480 22334',
      fssaiBadge: 'FSSAI License No: 13626122000492 • GST Registered Enterprise',
      rights: '© Annapurna Organic Sourcing Private Limited. Sourced with absolute confidence.',
      cartBtn: 'Basket Check'
    },
    te: {
      siteName: 'అన్నపూర్ణ ఆర్గానిక్ ఫుడ్స్',
      tagline: 'రసాయన రహిత సేంద్రీయ ఆహార విశ్వాసం - నేరుగా రైతుల నుండి.',
      navHome: 'హోమ్',
      navShop: 'తాజా మార్కెట్',
      navSub: 'కుటుంబ ప్యాకేజీలు',
      navFarmers: 'రైతుల జీవన వృత్తాంతాలు',
      navTracker: 'డెలివరీ ట్రాకర్',
      navRecipes: 'ఏఐ వేద రెసిపీ సహాయకుడు',
      navPolicies: 'నిబంధనలు & భద్రత',
      navAdmin: 'అడ్మిన్ గేట్',
      alertBanner: '🌻 ఈరోజు ఉదయం 4 గంటలకే తాజా పంటల సేకరణ పూర్తయింది! ఎటువంటి రసాయనాలు లేని పప్పుధాన్యాలు మరియు నూనెలు సిద్ధంగా ఉన్నాయి.',
      mobileSupport: 'రైతు మద్దతు వాట్సాప్ నంబర్: +91 98480 22334',
      fssaiBadge: 'కేంద్ర ఆహార భద్రత లైసెన్స్: 13626122000492 • జీఎస్టీ గుర్తింపు కల企業',
      rights: '© అన్నపూర్ణ ఆర్గానిక్ సాగు ప్రైవేట్ లిమిటెడ్. రైతుల భాగస్వామ్యంతో పండించబడినది.',
      cartBtn: 'కార్ట్ బుట్ట'
    }
  }[language];

  const handleNavigate = (tab: any) => {
    setActiveTab(tab);
    setMobileMenuOpen(false);
  };

  return (
    <div className={`min-h-screen bg-stone-50 flex flex-col justify-between theme-${activeTheme} transition-colors duration-300`} id="annapurna-site-root">
      
      {/* 1. SEAMLESS TOP ALERTS NOTIFICATIONS BANNER */}
      <div className="bg-emerald-950 text-emerald-100 py-2 px-4 border-b border-emerald-900 text-xxs font-sans font-medium">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2">
          <span className="text-center sm:text-left leading-relaxed">
            {t.alertBanner}
          </span>
          <span className="font-mono text-[10px] bg-emerald-900/40 border border-emerald-800 text-emerald-300 font-bold px-2 py-0.5 rounded-sm">
            {t.mobileSupport}
          </span>
        </div>
      </div>

      {/* 2. LOGO AND NAVIGATION DUAL LANGUAGE HEADER */}
      <header className="bg-white border-b border-stone-200 sticky top-0 z-30 shadow-xs shrink-0 font-sans">
        {/* Main header bar (Blinkit Yellow highlights) */}
        <div className="bg-amber-500 text-stone-950 py-1.5 px-4 text-center text-[10px] font-extrabold tracking-wider uppercase flex items-center justify-center gap-1.5 blink-speed">
          <Sparkles className="w-3.5 h-3.5 text-stone-950" />
          <span>{language === 'en' ? 'Quick commerce delivery active • Sourced fresh from farms at 04:00 AM today' : 'త్వరిత రవాణా సక్రియం • ఈ రోజు ఉదయం 4 గంటలకు సేకరించిన తాజా పంటలు'}</span>
          <Sparkles className="w-3.5 h-3.5 text-stone-950" />
        </div>

        <div className="max-w-7xl mx-auto px-4 md:px-6 py-4 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
          
          {/* Brand Logo & Location Hub Container */}
          <div className="flex items-center justify-between gap-4 shrink-0">
            {/* Theme Support Sourcing Option on Left Top */}
            <div className="flex items-center gap-1 bg-stone-100 p-1.5 rounded-xl border border-stone-200 shrink-0 shadow-2xs select-none">
              <span className="text-[9px] font-black uppercase tracking-wider text-stone-500 px-1 hidden sm:inline">Theme</span>
              <div className="flex gap-1">
                {[
                  { id: 'emerald', color: 'bg-emerald-600', label: '🌿', title: 'Farm Fresh' },
                  { id: 'amber', color: 'bg-amber-500', label: '🌾', title: 'Amber Harvest' },
                  { id: 'rose', color: 'bg-rose-600', label: '🍇', title: 'Berry Orchard' },
                  { id: 'dark', color: 'bg-stone-900', label: '🌙', title: 'Midnight Carbon' }
                ].map((th) => (
                  <button
                    key={th.id}
                    onClick={() => setActiveTheme(th.id as any)}
                    title={th.title}
                    className={`w-6 h-6 rounded-lg flex items-center justify-center text-[10px] transition cursor-pointer hover:scale-110 active:scale-95 border ${
                      activeTheme === th.id 
                        ? 'border-stone-900 scale-105 shadow-xs ring-2 ring-amber-500 ring-offset-1' 
                        : 'border-transparent opacity-75 hover:opacity-100'
                    } ${th.color}`}
                  >
                    <span>{th.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Separator for Theme Selector */}
            <div className="h-10 w-[1px] bg-stone-200 hidden sm:block" />

            {/* Blinkit Branded Block */}
            <div 
              onClick={() => handleNavigate('home')} 
              className="flex items-center gap-3 cursor-pointer select-none"
            >
              <div className="w-14 h-14 bg-white rounded-full border-2 border-stone-950 shadow-[2px_2px_0px_#1c1c1c] flex items-center justify-center overflow-hidden shrink-0">
                <img 
                  src={annapurnaLogo} 
                  alt="Annapurna Organic Foods Logo" 
                  className="w-full h-full object-cover scale-105"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="flex flex-col">
                <h1 className="text-2xl font-serif font-black tracking-tight text-stone-900 leading-none">
                  Annapurna
                </h1>
                <span className="text-[10px] text-emerald-800 font-extrabold block mt-1 tracking-widest uppercase bg-emerald-100 px-1.5 py-0.5 rounded-sm w-max font-sans">
                  {language === 'en' ? 'ORGANIC FOODS' : 'సేంద్రీయ ఆహారాలు'}
                </span>
              </div>
            </div>

            {/* Separator */}
            <div className="h-10 w-[1px] bg-stone-200 hidden sm:block" />

            {/* Live Location & Quick Delivery Badge */}
            <div className="flex items-center gap-2 bg-amber-50 border border-amber-200 p-1.5 rounded-xl">
              <span className="text-xl animate-bounce">⚡</span>
              <div>
                <div className="text-[11px] font-black text-stone-900 flex items-center gap-1">
                  <span>{language === 'en' ? '12 MINS DELIVERY' : '12 నిమిషాల్లో డెలివరీ'}</span>
                </div>
                <div className="text-[9px] text-stone-500 font-bold flex items-center gap-0.5">
                  <span>{language === 'en' ? 'Kondapur, Hyd Sourcing Hub' : 'కొండాపూర్ హబ్, హైదరాబాద్'}</span>
                  <span>📍</span>
                </div>
              </div>
            </div>
          </div>

          {/* Central Search Bar Mockup that is fully reactive */}
          <div className="flex-1 relative max-w-xl">
            <div className="relative">
              <svg className="w-4 h-4 text-stone-400 absolute left-4.5 top-1/2 -translate-y-1/2 font-bold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  if (activeTab !== 'shop') {
                    setActiveTab('shop');
                  }
                }}
                placeholder={language === 'en' ? 'Search organic millets, wood-pressed oils, leafy spinach, spices...' : 'సేంద్రీయ బియ్యం, గానుగ నూనెలు, తోటకూరలు శోధించండి...'}
                className="w-full bg-[#f4f6f8] border border-stone-200 hover:border-stone-300 focus:border-emerald-500 focus:bg-white text-xs font-semibold rounded-2xl pl-11 pr-4 py-3 placeholder-stone-400 focus:outline-none transition-all shadow-xs"
              />
            </div>
            {/* Quick searches tags underneath */}
            <div className="flex gap-2.5 mt-1.5 text-[10px] text-stone-500 overflow-x-auto no-scrollbar whitespace-nowrap px-1">
              <span className="font-semibold text-stone-400 uppercase tracking-wider">{language === 'en' ? 'Try:' : 'శోధించు:'}</span>
              {['Rice', 'Oil', 'Spices', 'Fruits', 'Snacks'].map((tag) => {
                const tagTe = { 'Rice': 'వరి', 'Oil': 'నూనె', 'Spices': 'మసాలాలు', 'Fruits': 'ఆకుకూరలు', 'Snacks': 'స్నాక్స్' }[tag];
                return (
                  <button
                    key={tag}
                    onClick={() => {
                      setSearchQuery(tag);
                      if (activeTab !== 'shop') setActiveTab('shop');
                    }}
                    className="hover:text-emerald-900 font-semibold hover:underline cursor-pointer"
                  >
                    #{tag} ({tagTe})
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Area: Language Switch, Toggle, Cart Capsule */}
          <div className="flex items-center gap-2.5 justify-end">
            {/* User Account / Sourcing Credentials Widget */}
            {currentUser ? (
              <div className="flex items-center bg-stone-100 rounded-xl border border-stone-200 select-none p-0.5">
                <div 
                  onClick={() => setIsProfileModalOpen(true)}
                  className="flex items-center gap-1.5 px-2 py-1.5 cursor-pointer hover:bg-stone-200/60 rounded-lg transition"
                  title={language === 'en' ? 'View Profile & Notifications Settings' : 'ప్రొఫైల్ మరియు నోటిఫికేషన్ అమరికలను చూడండి'}
                >
                  <div className={`p-1.5 rounded-lg text-white shrink-0 ${currentUser.type === 'admin' ? 'bg-amber-500 text-stone-950 px-1.5' : 'bg-emerald-600'}`}>
                    {currentUser.type === 'admin' ? <ShieldCheck className="w-3.5 h-3.5" /> : <User className="w-3.5 h-3.5" />}
                  </div>
                  <div className="hidden sm:block text-left leading-none font-sans pr-1">
                    <span className="block font-black text-[8px] uppercase text-emerald-800 tracking-widest leading-none">
                      {currentUser.type === 'admin' ? (language === 'en' ? 'SYS ADMIN' : 'వ్యవస్థ అడ్మిన్') : (language === 'en' ? 'CUSTOMER' : 'వినియోగదారు')}
                    </span>
                    <span className="block font-black text-[10px] text-stone-900 mt-0.5 max-w-[70px] truncate uppercase font-mono hover:underline flex items-center gap-0.5">
                      {currentUser.userId}
                      <span className="text-[9px] text-emerald-600">⚙️</span>
                    </span>
                  </div>
                </div>
                
                {/* Visual tiny vertical line divider */}
                <div className="h-4 w-px bg-stone-200/80 mx-1" />

                <button 
                  onClick={() => {
                    setCurrentUser(null);
                    if (activeTab === 'admin') setActiveTab('home');
                  }}
                  title={language === 'en' ? 'Sign out' : 'నిష్క్రమించు'}
                  className="p-1.5 mr-1 hover:text-rose-600 text-stone-400 hover:bg-stone-200/50 rounded-md transition cursor-pointer"
                >
                  <LogOut className="w-3.5 h-3.5" />
                </button>
              </div>
            ) : (
              <button
                onClick={() => setIsAuthModalOpen(true)}
                className="bg-stone-100 hover:bg-stone-200 text-stone-800 text-[10px] font-extrabold py-2.5 px-3 rounded-xl flex items-center gap-1.5 transition cursor-pointer border border-stone-200 active:scale-95"
              >
                <User className="w-3.5 h-3.5 text-stone-500" />
                <span className="uppercase tracking-wider">{language === 'en' ? 'Sign In' : 'లోగిన్'}</span>
              </button>
            )}

            {/* Language switch */}
            <button
              onClick={() => setLanguage(language === 'en' ? 'te' : 'en')}
              className="bg-white hover:bg-stone-50 border text-stone-700 text-[10px] font-bold py-2.5 px-3 rounded-xl flex items-center gap-1.5 transition cursor-pointer"
            >
              <Languages className="w-3.5 h-3.5 text-emerald-600" />
              <span>{language === 'en' ? 'తెలుగు' : 'English'}</span>
            </button>

            {/* Giant Blinkit Green Shopping Cart Counter Pill button */}
            {(() => {
              const cartQty = cartItems.reduce((sum, item) => sum + item.quantity, 0);
              const cartTotal = cartItems.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
              return (
                <button
                  onClick={() => {
                    setActiveTab('shop');
                    setShowCartPanel(true);
                  }}
                  className="bg-emerald-600 hover:bg-emerald-700 text-white font-black py-2.5 px-3.5 rounded-xl flex items-center gap-2.5 transition duration-200 cursor-pointer shadow-sm active:scale-95"
                >
                  <ShoppingCart className="w-4 h-4 text-emerald-100" />
                  <div className="text-left font-sans">
                    <span className="block text-[10px] uppercase tracking-wider font-extrabold text-emerald-100">
                      {language === 'en' ? 'My Cart' : 'నా బుట్ట'}
                    </span>
                    <span className="block text-[9px] font-bold text-white mt-0.5">
                      {cartQty > 0 ? `${cartQty} item(s) • ₹${cartTotal}` : (language === 'en' ? 'Empty' : 'ఖాళీ')}
                    </span>
                  </div>
                </button>
              );
            })()}

            {/* Mobile menu toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-stone-600 bg-stone-100 hover:bg-stone-200 rounded-xl cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>

        </div>

        {/* Secondary Navigation Row - Clean Tabs Row */}
        <div className="border-t border-stone-100 bg-stone-50/50">
          <div className="max-w-7xl mx-auto px-4 md:px-6 py-2 flex items-center justify-between overflow-x-auto no-scrollbar scroll-smooth">
            <nav className="flex items-center gap-1.5 text-xs font-bold text-stone-600 tracking-wide whitespace-nowrap">
              <button
                onClick={() => handleNavigate('home')}
                className={`py-1.5 px-3.5 rounded-lg transition hover:text-emerald-700 cursor-pointer ${activeTab === 'home' ? 'bg-[#FFF200]/25 text-stone-900 border border-amber-300' : ''}`}
              >
                {t.navHome}
              </button>
              <button
                onClick={() => handleNavigate('shop')}
                className={`py-1.5 px-3.5 rounded-lg transition hover:text-emerald-700 cursor-pointer ${activeTab === 'shop' ? 'bg-[#FFF200]/25 text-stone-900 border border-amber-300' : ''}`}
              >
                {t.navShop}
              </button>
              <button
                onClick={() => handleNavigate('subscription')}
                className={`py-1.5 px-3.5 rounded-lg transition hover:text-emerald-700 cursor-pointer ${activeTab === 'subscription' ? 'bg-[#FFF200]/25 text-stone-900 border border-amber-300' : ''}`}
              >
                {t.navSub}
              </button>
              <button
                onClick={() => handleNavigate('farmers')}
                className={`py-1.5 px-3.5 rounded-lg transition hover:text-emerald-700 cursor-pointer ${activeTab === 'farmers' ? 'bg-[#FFF200]/25 text-stone-900 border border-amber-300' : ''}`}
              >
                {t.navFarmers}
              </button>
              <button
                onClick={() => handleNavigate('tracker')}
                className={`py-1.5 px-3.5 rounded-lg transition hover:text-emerald-700 cursor-pointer ${activeTab === 'tracker' ? 'bg-[#FFF200]/25 text-stone-900 border border-amber-300' : ''}`}
              >
                {t.navTracker}
              </button>
              <button
                onClick={() => handleNavigate('recipes')}
                className={`py-1.5 px-3.5 rounded-lg transition hover:text-emerald-700 cursor-pointer ${activeTab === 'recipes' ? 'bg-[#FFF200]/25 text-stone-900 border border-amber-300' : ''}`}
              >
                {t.navRecipes}
              </button>
              <button
                onClick={() => handleNavigate('policies')}
                className={`py-1.5 px-3.5 rounded-lg transition hover:text-emerald-700 cursor-pointer ${activeTab === 'policies' ? 'bg-[#FFF200]/25 text-stone-900 border border-amber-300' : ''}`}
              >
                {t.navPolicies}
              </button>
              <button
                onClick={() => handleNavigate('admin')}
                className={`py-1.5 px-3.5 rounded-lg transition hover:text-emerald-700 cursor-pointer flex items-center gap-1 ${activeTab === 'admin' ? 'bg-[#FFF200]/25 text-stone-900 border border-amber-300 font-extrabold' : ''}`}
              >
                <Settings className="w-3.5 h-3.5" />
                {t.navAdmin}
              </button>
            </nav>

            <div className="text-[10px] font-mono font-bold text-stone-400 select-none hidden lg:block uppercase tracking-wider bg-stone-100 px-2 py-0.5 rounded border">
              {language === 'en' ? 'FSSAI CERTIFIED • 10 MINS ZONE' : 'కేంద్ర ఆహార భద్రత ధృవీకరణ • 10 ని॥ రవాణా'}
            </div>
          </div>
        </div>
      </header>

      {/* MOBILE DRAWER OVERLAY PANEL */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-black/50 backdrop-blur-xs lg:hidden" onClick={() => setMobileMenuOpen(false)}>
          <div className="w-64 bg-white h-full p-5 space-y-6 flex flex-col justify-between shadow-2xl animate-slideLeft font-semibold text-stone-700" onClick={(e) => e.stopPropagation()}>
            <div className="space-y-6">
              <div className="flex items-center gap-2 pb-4 border-b">
                <div className="p-2 bg-emerald-900 text-white rounded-lg">
                  <Sprout className="w-4 h-4" />
                </div>
                <h4 className="font-serif text-amber-950 font-bold text-sm">Annapurna Nav</h4>
              </div>

              <div className="flex flex-col gap-2.5 text-xs">
                <button
                  onClick={() => handleNavigate('home')}
                  className={`w-full text-left py-2.5 px-3 rounded-lg transition cursor-pointer ${activeTab === 'home' ? 'bg-amber-50 text-amber-950' : 'hover:bg-stone-100'}`}
                >
                  {t.navHome}
                </button>
                <button
                  onClick={() => handleNavigate('shop')}
                  className={`w-full text-left py-2.5 px-3 rounded-lg transition cursor-pointer ${activeTab === 'shop' ? 'bg-amber-50 text-amber-950' : 'hover:bg-stone-100'}`}
                >
                  {t.navShop}
                </button>
                <button
                  onClick={() => handleNavigate('subscription')}
                  className={`w-full text-left py-2.5 px-3 rounded-lg transition cursor-pointer ${activeTab === 'subscription' ? 'bg-amber-50 text-amber-950' : 'hover:bg-stone-100'}`}
                >
                  {t.navSub}
                </button>
                <button
                  onClick={() => handleNavigate('farmers')}
                  className={`w-full text-left py-2.5 px-3 rounded-lg transition cursor-pointer ${activeTab === 'farmers' ? 'bg-amber-50 text-amber-950' : 'hover:bg-stone-100'}`}
                >
                  {t.navFarmers}
                </button>
                <button
                  onClick={() => handleNavigate('tracker')}
                  className={`w-full text-left py-2.5 px-3 rounded-lg transition cursor-pointer ${activeTab === 'tracker' ? 'bg-amber-50 text-amber-950' : 'hover:bg-stone-100'}`}
                >
                  {t.navTracker}
                </button>
                <button
                  onClick={() => handleNavigate('recipes')}
                  className={`w-full text-left py-2.5 px-3 rounded-lg transition cursor-pointer ${activeTab === 'recipes' ? 'bg-amber-50 text-amber-950' : 'hover:bg-stone-100'}`}
                >
                  {t.navRecipes}
                </button>
                <button
                  onClick={() => handleNavigate('policies')}
                  className={`w-full text-left py-2.5 px-3 rounded-lg transition cursor-pointer ${activeTab === 'policies' ? 'bg-amber-50 text-amber-950' : 'hover:bg-stone-100'}`}
                >
                  {t.navPolicies}
                </button>
                <button
                  onClick={() => handleNavigate('admin')}
                  className={`w-full text-left py-2.5 px-3 rounded-lg transition cursor-pointer flex items-center gap-1 text-emerald-900 ${activeTab === 'admin' ? 'bg-amber-50 text-amber-950' : 'hover:bg-stone-100'}`}
                >
                  <Settings className="w-3.5 h-3.5" />
                  {t.navAdmin}
                </button>
              </div>

              {currentUser && (
                <div className="border-t pt-4 space-y-2.5">
                  <span className="text-[9px] font-black tracking-widest uppercase text-stone-400 block px-3">
                    {language === 'en' ? 'My Settings' : 'శిఖర అమరికలు'}
                  </span>
                  <button
                    onClick={() => {
                      setMobileMenuOpen(false);
                      setIsProfileModalOpen(true);
                    }}
                    className="w-full text-left py-2.5 px-3 rounded-xl hover:bg-emerald-50 text-emerald-950 font-bold transition flex items-center gap-2.5 text-xs text-stone-800"
                  >
                    <Bell className="w-4 h-4 text-emerald-600 shrink-0" />
                    <div>
                      <div className="font-extrabold uppercase leading-none text-stone-900 text-[11px] hover:underline">
                        {currentUser.userId} ⚙️
                      </div>
                      <span className="text-[9px] text-emerald-800 font-semibold block mt-1">
                        {language === 'en' ? 'Harvest Notifications' : 'పంట తాజా అలర్ట్లు'}
                      </span>
                    </div>
                  </button>
                </div>
              )}
            </div>

            <div className="pt-4 border-t text-[10px] text-stone-400 font-mono text-center">
              FSSAI No: 13626122000492
            </div>
          </div>
        </div>
      )}

      {/* 3. CORE SUBSECTIONS RENDER ROUTING */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 md:px-6 py-6 pb-20">
        
        {activeTab === 'home' && (
          <Home 
            language={language} 
            arrivals={arrivalsList}
            onAddToCart={handleAddToCart}
            onNavigateTab={handleNavigate}
            currentUser={currentUser}
            onOpenAuth={() => setIsAuthModalOpen(true)}
            onOpenProfile={() => setIsProfileModalOpen(true)}
          />
        )}

        {activeTab === 'shop' && (
          <Shop 
            language={language}
            products={products}
            cartItems={cartItems}
            coupons={coupons}
            onUpdateCart={setCartItems}
            onPlaceOrder={(newOrder) => {
              setOrders([newOrder, ...orders]);
              setActiveTab('tracker'); // Route instantly to tracker for real-time validation feedback!
              alert(language === 'en' 
                ? `Order ${newOrder.id} placed successfully! Sourcing tracking initiated.` 
                : `ఆర్డర్ ${newOrder.id} విజయవంతంగా బుక్ చేయబడింది! వివరాలు ట్రాక్ చేయవచ్చు.`);
            }}
            onRequestAISuggestionsTab={() => setActiveTab('recipes')}
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            showCartPanel={showCartPanel}
            setShowCartPanel={setShowCartPanel}
          />
        )}

        {activeTab === 'subscription' && (
          <Subscription 
            language={language}
            onSubscribe={(pack, frequency) => {
              alert(language === 'en'
                ? `Wonderful! Sincere subscription to ${pack.nameEn} (${frequency === 'weekly' ? 'Weekly Drop' : 'Monthly Drop'}) is now active. We will harvest and dispatch seasonally.`
                : `అద్భుతం! ${pack.nameTe} కొరకు మీ సబ్‌స్క్రిప్షన్ (${frequency === 'weekly' ? 'వారానికొకసారి' : 'నెలకొకసారి'}) విజయవంతంగా బుక్ చేయబడింది. ప్రతి నెలా తాజా పంటలను నేరుగా మీ ఇంటికి పంపిస్తాము.`);
            }}
          />
        )}

        {activeTab === 'farmers' && (
          <AboutFarmers 
            language={language}
          />
        )}

        {activeTab === 'tracker' && (
          <DeliveryTracker 
            language={language}
            currentOrder={orders[0] || null} // Passes down latest active customer order if any exists
          />
        )}

        {activeTab === 'recipes' && (
          <RecipeAssistant 
            language={language}
            cartItems={cartItems}
            onAddIngredientToCart={handleAddToCart}
          />
        )}

        {activeTab === 'policies' && (
          <Policies 
            language={language}
          />
        )}

        {activeTab === 'admin' && (
          currentUser?.type === 'admin' ? (
            <Dashboard 
              language={language}
              products={products}
              orders={orders}
              coupons={coupons}
              onUpdateProducts={setProducts}
              onUpdateOrders={setOrders}
              onUpdateCoupons={setCoupons}
            />
          ) : (
            <div className="bg-white rounded-3xl p-8 max-w-lg mx-auto border border-stone-200/80 shadow-xl text-center space-y-6 my-10 animate-fadeIn font-sans">
              <div className="w-16 h-16 bg-amber-100 rounded-2xl flex items-center justify-center mx-auto text-amber-600 shadow-sm border border-amber-200">
                <ShieldCheck className="w-8 h-8 text-amber-600 animate-pulse" />
              </div>
              <div className="space-y-2">
                <span className="bg-stone-900 text-[#FFF200] text-[9px] font-black px-2.5 py-1 rounded font-mono uppercase tracking-widest inline-block">
                  {language === 'en' ? 'RESTRICTED AREA' : 'రక్షిత ప్రాంతం'}
                </span>
                <h2 className="text-xl font-extrabold text-stone-900 tracking-tight mt-2">
                  {language === 'en' ? 'Admin 2-Factor Authentication Required' : 'అడ్మిన్ 2-దశల రక్షణ ధృవీకరణ'}
                </h2>
                <p className="text-xs text-stone-500 leading-relaxed max-w-xs mx-auto font-medium">
                  {language === 'en' 
                    ? 'In compliance with quick-commerce security guidelines, accessing the systems systems dashboard requires Admin credentials and 2FA OTP.'
                    : 'ఉత్పత్తుల వ్యవస్థలు మరియు నిల్వల వివరాల నియంత్రణ కొరకు అడ్మిన్ లాగిన్ మరియు 2-దశల ఒటిపి ధృవీకరణ అవసరం.'}
                </p>
              </div>

              <div className="bg-stone-50 rounded-xl p-4 border border-stone-200 text-left space-y-1.5 text-[11px] font-mono leading-relaxed text-stone-700">
                <div className="font-bold text-stone-900 pb-1 border-b border-stone-200 flex items-center gap-1 uppercase tracking-wide text-[9px]">
                  <span>🔑</span> {language === 'en' ? 'Demo Admin Credentials:' : 'డెమో అడ్మిన్ లోగిన్ విలువలు:'}
                </div>
                <div><span className="font-extrabold text-stone-900">ID:</span> admin77</div>
                <div><span className="font-extrabold text-stone-900">Phone:</span> 9999999999</div>
                <div><span className="font-extrabold text-stone-900">Password:</span> secureadmin</div>
                <div className="text-[9px] text-stone-400 italic pt-1 border-t border-dashed border-stone-200">
                  {language === 'en' ? '• 2FA OTP is dispatched to email & mobile simultaneously' : '• ఈమెయిల్ మరియు మొబైల్ కు ఒటిపి పంపబడుతుంది'}
                </div>
              </div>

              <button
                onClick={() => setIsAuthModalOpen(true)}
                className="w-full bg-[#FFF200] hover:bg-amber-400 text-stone-950 font-black text-xs py-3 rounded-2xl flex items-center justify-center gap-1.5 shadow-sm border border-stone-950/80 cursor-pointer transition active:scale-95"
              >
                <Key className="w-4 h-4" />
                <span>{language === 'en' ? 'Authorize with 2-Factor Auth' : '2-దశల రక్షణతో అన్‌లాక్ చేయండి'}</span>
              </button>
            </div>
          )
        )}

      </main>

      {/* 4. HIGH CONTRAST FOOTER & LOCAL BADGES */}
      <footer className="bg-stone-900 text-stone-400 py-10 px-6 border-t border-stone-850 text-xs shrink-0 block" id="annapurna-site-footer">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6 text-center md:text-left">
          
          <div className="space-y-1.5">
            <div className="flex items-center justify-center md:justify-start gap-2.5 text-white">
              <div className="w-8 h-8 rounded-full bg-white overflow-hidden border border-stone-700 flex items-center justify-center">
                <img 
                  src={annapurnaLogo} 
                  alt="Annapurna Logo" 
                  className="w-full h-full object-cover scale-105"
                  referrerPolicy="no-referrer"
                />
              </div>
              <span className="font-serif font-black text-sm tracking-wide">{t.siteName}</span>
            </div>
            <p className="max-w-sm text-stone-500 text-[11px] leading-relaxed">
              Grown organically without synthetics. Unpolished foodgrains, cold-pressed oils, and farm fresh vegetables delivered safe to dynamic Telugu homes.
            </p>
          </div>

          <div className="text-stone-500 font-mono text-[10px] space-y-1">
            <span className="block text-stone-400">{t.fssaiBadge}</span>
            <span className="block mt-1">{t.rights}</span>
          </div>

        </div>
      </footer>

      {/* RENDER THE USER 2-FACTOR AUTH MODAL OVERLAY */}
      <AuthModal 
        language={language}
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        onLoginSuccess={(session) => {
          setCurrentUser(session);
          if (session.type === 'admin') {
            setActiveTab('admin');
          }
        }}
      />

      {/* RENDER THE USER PROFILE MODAL OVERLAY */}
      {currentUser && (
        <UserProfileModal 
          isOpen={isProfileModalOpen}
          onClose={() => setIsProfileModalOpen(false)}
          currentUser={currentUser}
          language={language}
        />
      )}

    </div>
  );
}
